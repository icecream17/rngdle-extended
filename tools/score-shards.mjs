// Portable score shards: printable base64 VLQ, no binary APIs or giant model-visible arrays.
import {rankDigest} from './rank-identity.mjs';
import {walkRankChunk} from './rank-bootstrap.mjs';
import {fullRankAccumulator} from './rank-cache.mjs';
const scoreAlphabet='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
const scoreDigits=new Map([...scoreAlphabet].map((c,i)=>[c,i]));
export function encodeScoreShard(from,values){
 if(!Number.isSafeInteger(from)||from<0||!values.length||!Number.isSafeInteger(from+values.length))throw Error('Invalid score shard range');
 let data='';for(let v of values){if(!Number.isSafeInteger(v)||v<0)throw Error('Invalid score');while(v>=32){data+=scoreAlphabet[v%32+32];v=Math.floor(v/32)}data+=scoreAlphabet[v]}
 const payload={format:'score-vlq-v1',from,to:from+values.length,data};return {...payload,hash:rankDigest(JSON.stringify(payload))};
}
export function decodeScoreShard(shard){
 const {format,from,to,data,hash}=shard;
 if(format!=='score-vlq-v1'||!Number.isSafeInteger(from)||from<0||!Number.isSafeInteger(to)||to<=from||typeof data!=='string'||hash!==rankDigest(JSON.stringify({format,from,to,data})))throw Error('Score shard identity mismatch');
 const scores=new Float64Array(to-from);let pos=0,v=0,mul=1;
 for(const c of data){const d=scoreDigits.get(c);if(d===undefined)throw Error('Invalid score digit');v+=(d%32)*mul;if(!Number.isSafeInteger(v))throw Error('Score overflow');
  if(d>=32){mul*=32;if(!Number.isSafeInteger(mul))throw Error('Score overflow');continue}
  if(pos>=scores.length||mul>1&&d===0)throw Error('Noncanonical score encoding');scores[pos++]=v;v=0;mul=1;
 }
 if(pos!==scores.length||mul!==1)throw Error('Incomplete score shard');return scores;
}
export function buildScoreShard(game,from,to,options={}){
 const scores=[];const proof=walkRankChunk(game,game.sourceHash,from,to,(n,v)=>scores.push(v),options);
 const shard=encodeScoreShard(from,scores),payload={shard,proof};return {...payload,checkpointHash:rankDigest(JSON.stringify(payload))};
}
export function verifyScoreCheckpoint(checkpoint,game){
 const {checkpointHash,...payload}=checkpoint,{shard,proof}=payload;
 if(checkpointHash!==rankDigest(JSON.stringify(payload))||proof.sourceHash!==game.sourceHash||proof.sourceIdentity!==game.sourceHash||proof.N!==game.N||proof.from!==shard.from||proof.to!==shard.to||proof.to>game.N||proof.cycleChecks!==proof.to-proof.from)throw Error('Score build checkpoint mismatch');
 const scores=decodeScoreShard(shard);if(Object.keys(proof.counts).length!==game.BADGES.length||game.BADGES.some(b=>!Number.isSafeInteger(proof.counts[b.id])||proof.counts[b.id]<0||proof.counts[b.id]>scores.length))throw Error('Invalid checkpoint counts');
 for(const k of ['checks','strictChecks','strictSubsetChecks','cycleChecks'])if(!Number.isSafeInteger(proof[k])||proof[k]<0)throw Error('Invalid validation statistic');
 return scores;
}
// Range-group verification avoids fetching every shard in one invocation.
export function summarizeScoreCheckpoints(game,checkpoints,tailFloor){
 if(!checkpoints.length)throw Error('Missing checkpoints');
 const counts=Object.fromEntries(game.BADGES.map(b=>[b.id,0])),stats={checks:0,strictChecks:0,strictSubsetChecks:0,cycleChecks:0};
 const ordered=[...checkpoints].sort((a,b)=>a.shard.from-b.shard.from),from=ordered[0].shard.from,a=fullRankAccumulator(tailFloor);
 const ep=Object.fromEntries(game.BADGES.map(b=>[b.id,game.epOf(game.PRECALC,b.id)])),cap=game.singleDigitCap(game.BADGES,ep);
 let to=from,bytes=0,max=0;const shards=[];
 for(const c of ordered){const values=verifyScoreCheckpoint(c,game);if(c.shard.from!==to||c.proof.cap!==cap)throw Error('Checkpoint range/cap mismatch');for(let i=0;i<values.length;i++){a.add(to+i,values[i]);max=Math.max(max,values[i])}to=c.shard.to;bytes+=c.shard.data.length;shards.push({from:c.shard.from,to:c.shard.to,hash:c.shard.hash});for(const id of Object.keys(counts))counts[id]+=c.proof.counts[id];for(const k of Object.keys(stats))stats[k]+=c.proof[k]}
 const payload={sourceHash:game.sourceHash,from,to,counts,cap,summary:a.snapshot(),shards,bytes,max,...stats};return {...payload,groupHash:rankDigest(JSON.stringify(payload))};
}
export function verifyScoreGroups(game,baseline,groups){
 const a=fullRankAccumulator(baseline.summary.tailFloor,game.cutsOf),counts=Object.fromEntries(game.BADGES.map(b=>[b.id,0])),stats={checks:0,strictChecks:0,strictSubsetChecks:0,cycleChecks:0};
 let to=0,bytes=0,max=0;const shards=[];
 for(const g of [...groups].sort((a,b)=>a.from-b.from)){const {groupHash,...p}=g;if(groupHash!==rankDigest(JSON.stringify(p))||g.sourceHash!==game.sourceHash||g.from!==to||g.to<=to||g.to>game.N||g.cap!==baseline.cap||g.summary.size!==g.to-g.from||g.cycleChecks!==g.to-g.from)throw Error('Score group mismatch');
  let pos=g.from;for(const s of g.shards){if(s.from!==pos||s.to<=pos||s.to>g.to||!/^[a-f0-9]{64}$/.test(s.hash))throw Error('Shard coverage mismatch');pos=s.to;shards.push(s)}if(pos!==g.to)throw Error('Shard group gap');
  if(g.summary.tail.some(([n])=>n<g.from||n>=g.to))throw Error('Group tail outside range');a.merge(g.summary);to=g.to;bytes+=g.bytes;max=Math.max(max,g.max);for(const id of Object.keys(counts)){if(!Number.isSafeInteger(g.counts[id])||g.counts[id]<0||g.counts[id]>g.to-g.from)throw Error('Group counts invalid');counts[id]+=g.counts[id]}for(const k of Object.keys(stats)){if(!Number.isSafeInteger(g[k])||g[k]<0)throw Error('Group stats invalid');stats[k]+=g[k]}
 }
 if(to!==game.N||baseline.sourceHash!==game.sourceHash||Object.keys(counts).some(id=>counts[id]!==baseline.counts[id]))throw Error('Incomplete score cache or counts mismatch');
 const result=a.result(game.N);if(rankDigest(JSON.stringify(result.summary))!==baseline.summaryHash||JSON.stringify(result.cuts)!==JSON.stringify(baseline.cuts)||JSON.stringify(result.top)!==JSON.stringify(baseline.top))throw Error('Score cache histogram mismatch');
 return {format:'score-manifest-v1',sourceHash:game.sourceHash,summaryHash:baseline.summaryHash,N:game.N,shards,bytes,max,...stats};
}
export function patchScoreShard(shard,changes){
 const values=decodeScoreShard(shard);let last=shard.from-1;
 for(const [n,oldScore,newScore] of changes){if(!Number.isSafeInteger(n)||n<=last||n>=shard.to||values[n-shard.from]!==oldScore||!Number.isSafeInteger(newScore)||newScore<0)throw Error('Invalid score patch');values[n-shard.from]=newScore;last=n}
 return changes.length?encodeScoreShard(shard.from,values):shard;
}
