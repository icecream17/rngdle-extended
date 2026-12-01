// Developer-only exhaustive calibration; Node 18+.
import fs from 'node:fs';
import path from 'node:path';
import {loadGame,prepareCache,atomic,hash} from './cache-io.mjs';
const args=process.argv.slice(2),has=s=>args.includes(s),option=(s,d)=>{const i=args.indexOf(s);if(i<0)return d;if(!args[i+1]||args[i+1].startsWith('--'))throw Error('Missing value '+s);return args[i+1]};
const source=option('--source','index.html'),dir=option('--cache-dir','.rngdle-cache'),game=loadGame(source);
const {N,BADGES,ctx,PRECALC,epOf,score,singleDigitCap,cappedTotal,cutsOf,SUPERSEDES,CONDITIONAL_SUPERSEDES,WITNESS_SUPERSEDES}=game;
const cache=prepareCache(game,{dir,rebuild:has('--rebuild'),verify:has('--verify-cache')});
console.log('Cache: '+cache.records.length+' badges, '+cache.bytes+' bytes');
if(has('--cache-only'))process.exit(0);
const ids=BADGES.map(b=>b.id),idx=new Map(ids.map((id,i)=>[id,i])),M=ids.length,fsById=BADGES.map(b=>{const get=cache.lookups.get(b.id);return get?x=>get(x.n):b.fn});
const counts=new Uint32Array(M),scores=new Float64Array(N),hits=[],earned=new Uint8Array(M);
const edges=Object.entries(SUPERSEDES).flatMap(([u,vs])=>vs.map(v=>[idx.get(u),idx.get(v)]));
const outgoing=Array.from({length:M},()=>[]);
for(const [u,v] of edges){if(u===undefined||v===undefined)throw Error('Unknown edge');outgoing[u].push(v)}
function pass(ep,collect){
 const cap=singleDigitCap(BADGES,ep);
 for(let n=0;n<N;n++){
  const x=ctx(n);hits.length=0;earned.fill(0);
  for(let i=0;i<M;i++)if(fsById[i](x)){hits.push(BADGES[i]);earned[i]=1;if(collect)counts[i]++}
  if(collect)for(const b of hits)for(const v of outgoing[idx.get(b.id)])if(!earned[v])throw Error('Failed implication '+n+' '+b.id+'→'+ids[v]);
  if(n%997===0||n<10){const direct=BADGES.filter(b=>b.fn(ctx(n)));if(direct.length!==hits.length||direct.some((b,i)=>b!==hits[i]))throw Error('Cached hit mismatch '+n)}
  scores[n]=cappedTotal(n,score(hits,ep,x).total,cap);
  if(!Number.isSafeInteger(scores[n])||scores[n]<0)throw Error('Invalid score '+n);
  if(n%100000===99999)console.log('Calibration '+(n+1)+'/'+N);
 }
}
const makeEp=c=>Object.fromEntries(ids.map(id=>[id,epOf(c,id)]));
pass(makeEp(PRECALC),true);
const actual=Object.fromEntries(ids.map((id,i)=>[id,counts[i]])),changed=ids.filter(id=>actual[id]!==PRECALC[id]);
if(changed.length){console.log('Repricing '+changed.length+' changed badge counts');pass(makeEp(actual),false)}
const cuts=cutsOf(scores),top=[];for(let n=0;n<N;n++)if(scores[n]>cuts[6])top.push([n,scores[n]]);top.sort((a,b)=>b[1]-a[1]||a[0]-b[0]);
const bytes=Buffer.alloc(N*8);for(let n=0;n<N;n++)bytes.writeDoubleLE(scores[n],n*8);
const report={sourceHash:game.sourceHash,qualificationHash:game.qualificationHash,counts:actual,changedCounts:changed,cuts,cap:singleDigitCap(BADGES,makeEp(actual)),top,scoreHash:hash(bytes),cacheBytes:cache.bytes};
atomic(path.join(dir,'scores.f64le'),bytes);atomic(path.join(dir,'report.json'),JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify({cuts,changedCounts:changed,transcendant:top.length,cap:report.cap},null,2));
// Baking remains separate until full independent scoring validation is complete.
