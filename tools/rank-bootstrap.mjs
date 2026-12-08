// Bounded connector-friendly cold build of a rank summary, using the production indexed scorer.
// Call from Node or load the pure exported functions in a connector runtime.
import {rankAccumulator,rankWindows,fullRankAccumulator} from './rank-cache.mjs';
import {indexedScorer} from './calibration-core.mjs';
import {rankDigest} from './rank-identity.mjs';
export function gameFromSource(html){
 const start=html.indexOf('//=== BADGES_START'),end=html.indexOf('const CALC_VERSION',start);
 if(start<0||end<0)throw Error('Missing calibration markers');
 const game=new Function(html.slice(start,end)+'\nreturn {N,BADGES,ctx,PRECALC,CUTS,epOf,score,singleDigitCap,cappedTotal,cutsOf,familyPrecedes,SUPERSEDES,CONDITIONAL_SUPERSEDES,WITNESS_SUPERSEDES};')();return {...game,sourceHash:rankDigest(html)};
}
// Explicitly reviewed graph-only path: initialize the unchanged mathematical helpers once.
// Caller must prove the shared prefix never depends on rule-local declarations, and that
// both rule initializers only read shared data (no mutation of membership or helper tables).
export function graphGamePairFromSource(baseHtml,targetHtml){
 const parts=html=>{const start=html.indexOf('//=== BADGES_START'),split=html.indexOf('const rarity=',start),end=html.indexOf('const CALC_VERSION',split);if(start<0||split<0||end<0)throw Error('Missing shared initialization markers');return [html.slice(start,split),html.slice(split,end)]};
 const [prefix,old]=parts(baseHtml),[other,next]=parts(targetHtml);if(prefix!==other)throw Error('Cannot share changed game initialization');
 const scope=s=>'(()=>{'+s+'\nreturn {N,BADGES,ctx,PRECALC,CUTS,epOf,score,singleDigitCap,cappedTotal,cutsOf,familyPrecedes,SUPERSEDES,CONDITIONAL_SUPERSEDES,WITNESS_SUPERSEDES};})()';
 const games=new Function(prefix+'\nreturn ['+scope(old)+','+scope(next)+'];')();
 return games.map((g,i)=>({...g,sourceHash:rankDigest(i?targetHtml:baseHtml)}));
}

export function walkRankChunk(game,sourceIdentity,from,to,visit,{verifyAll=false}={}){
 if(typeof sourceIdentity!=='string'||!sourceIdentity||!Number.isInteger(from)||!Number.isInteger(to)||from<0||to>game.N||to<=from)throw Error('Invalid chunk');
 const len=to-from,bits=new Map(game.BADGES.map(b=>[b.id,new Uint8Array(Math.ceil(len/8))])),counts=Object.fromEntries(game.BADGES.map(b=>[b.id,0]));
 for(let i=0;i<len;i++){const x=game.ctx(from+i);for(const b of game.BADGES)if(b.fn(x)){bits.get(b.id)[i>>3]|=1<<(i&7);counts[b.id]++}}
 const ep=Object.fromEntries(game.BADGES.map(b=>[b.id,game.epOf(game.PRECALC,b.id)])),cap=game.singleDigitCap(game.BADGES,ep);
 // Local bit positions, global numeric predicates, global single-digit cap.
 const chunk={...game,N:len,ctx:n=>game.ctx(n+from),singleDigitCap:()=>cap,cappedTotal:(n,total,c)=>game.cappedTotal(n+from,total,c)};
 const kernel=indexedScorer(chunk,game.PRECALC,bits);
 for(let i=0;i<len;i++)visit(from+i,kernel.at(i,verifyAll||(from+i)%997===0||from+i<10));
 return {sourceIdentity,sourceHash:game.sourceHash,from,to,N:game.N,counts,cap,...kernel.stats()};
}
const sealRankChunk=payload=>({...payload,checkpointHash:rankDigest(JSON.stringify(payload))});
function verifyRankChunk(c){const {checkpointHash,...payload}=c;if(checkpointHash!==rankDigest(JSON.stringify(payload)))throw Error('Full/count checkpoint hash mismatch')}
export function rankChunk(game,sourceIdentity,from,to,bounds=rankWindows(game.CUTS)){
 const a=rankAccumulator(bounds),meta=walkRankChunk(game,sourceIdentity,from,to,(n,v)=>a.add(n,v));return sealRankChunk({...meta,summary:a.snapshot()});
}
function mergeChunks(game,sourceIdentity,chunks,acc,method){
 const ordered=[...chunks].sort((a,b)=>a.from-b.from),counts=Object.fromEntries(game.BADGES.map(b=>[b.id,0])),stats={checks:0,cycleChecks:0,strictChecks:0,strictSubsetChecks:0};
 const ep=Object.fromEntries(game.BADGES.map(b=>[b.id,game.epOf(game.PRECALC,b.id)])),cap=game.singleDigitCap(game.BADGES,ep);
 let pos=0;
 for(const c of ordered){
  verifyRankChunk(c);
  if(c.sourceIdentity!==sourceIdentity||c.sourceHash!==game.sourceHash||c.N!==game.N||c.from!==pos||c.to<=c.from||c.to>game.N||c.summary.size!==c.to-c.from||c.cap!==cap||c.cycleChecks!==c.to-c.from)throw Error('Incomplete or mismatched chunk '+c.from);
  if(c.summary.tail.some(([n])=>n<c.from||n>=c.to))throw Error('Tail outside chunk');
  if(Object.keys(c.counts).length!==game.BADGES.length)throw Error('Missing badge count');
  for(const id of Object.keys(counts)){const v=c.counts[id];if(!Number.isSafeInteger(v)||v<0||v>c.to-c.from)throw Error('Invalid count '+id);counts[id]+=v}
  for(const k of Object.keys(stats)){if(!Number.isSafeInteger(c[k])||c[k]<0)throw Error('Missing validation '+k);stats[k]+=c[k]}
  acc.merge(c.summary);pos=c.to;
 }
 if(pos!==game.N||Object.keys(counts).some(id=>counts[id]!==game.PRECALC[id]))throw Error('Incomplete universe or PRECALC mismatch; recount and rerun');
 const result=acc.result(game.N);return {sourceIdentity,sourceHash:game.sourceHash,summaryHash:rankDigest(JSON.stringify(result.summary)),N:game.N,counts,cap,...result,...stats,method};
}

export function mergeRankChunks(game,sourceIdentity,chunks,bounds=rankWindows(game.CUTS)){
 return mergeChunks(game,sourceIdentity,chunks,rankAccumulator(bounds),'exact indexed rank windows');
}
export function fullRankChunk(game,sourceIdentity,from,to,tailFloor=game.CUTS[5],options={}){
 const a=fullRankAccumulator(tailFloor),meta=walkRankChunk(game,sourceIdentity,from,to,(n,v)=>a.add(n,v),options);return sealRankChunk({...meta,summary:a.snapshot()});
}
export function mergeFullRankChunks(game,sourceIdentity,chunks,tailFloor=game.CUTS[5]){
 return mergeChunks(game,sourceIdentity,chunks,fullRankAccumulator(tailFloor,game.cutsOf),'complete exact score-frequency histogram');
}
// Separate exhaustive count pass for an unreviewed or incompatible change.
export function recountRankChunk(game,sourceIdentity,from,to){
 if(!sourceIdentity||!Number.isInteger(from)||!Number.isInteger(to)||from<0||to>game.N||to<=from)throw Error('Invalid count range');
 const counts=Object.fromEntries(game.BADGES.map(b=>[b.id,0]));
 for(let n=from;n<to;n++){const x=game.ctx(n);for(const b of game.BADGES)if(b.fn(x))counts[b.id]++}
 return sealRankChunk({sourceIdentity,sourceHash:game.sourceHash,from,to,N:game.N,counts});
}
export function mergeRankCounts(game,sourceIdentity,chunks){
 let pos=0;const counts=Object.fromEntries(game.BADGES.map(b=>[b.id,0]));
 for(const c of [...chunks].sort((a,b)=>a.from-b.from)){
  verifyRankChunk(c);
  if(c.sourceIdentity!==sourceIdentity||c.sourceHash!==game.sourceHash||c.N!==game.N||c.from!==pos||c.to<=pos||c.to>game.N||Object.keys(c.counts).length!==game.BADGES.length)throw Error('Invalid count chunk');
  for(const id of Object.keys(counts)){const v=c.counts[id];if(!Number.isInteger(v)||v<0||v>c.to-c.from)throw Error('Invalid count '+id);counts[id]+=v}pos=c.to;
 }
 if(pos!==game.N)throw Error('Incomplete count scan');return counts;
}
