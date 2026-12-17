// Read-only extrema and exact tie frequencies from a verified score manifest.
// Never return raw shard data. Caller supplies a shard reader (local or connector).
import {decodeScoreShard} from './score-shards.mjs';

export async function summarizeScoreExtremes(manifest,loadShard,{limit=25,distinct=10}={}){
 if(!Number.isSafeInteger(limit)||limit<1||limit>1000||!Number.isSafeInteger(distinct)||distinct<1||distinct>1000)throw Error('Invalid extrema limits');
 if(!Number.isSafeInteger(manifest.N)||manifest.N<1||!Array.isArray(manifest.shards))throw Error('Invalid score manifest');
 const bottom=[],top=[],freq=new Map();
 const low=(a,b)=>a[1]-b[1]||a[0]-b[0],high=(a,b)=>b[1]-a[1]||a[0]-b[0];
 function keep(list,row,cmp){
  if(list.length===limit&&cmp(row,list[list.length-1])>=0)return;
  list.push(row);list.sort(cmp);if(list.length>limit)list.pop();
 }
 let pos=0,bytes=0,max=0;
 for(const d of manifest.shards){
  if(d.from!==pos||!Number.isSafeInteger(d.to)||d.to<=pos||d.to>manifest.N)throw Error('Invalid score shard coverage');
  const shard=await loadShard(d);
  if(shard.from!==d.from||shard.to!==d.to||shard.hash!==d.hash)throw Error('Score descriptor mismatch');
  const scores=decodeScoreShard(shard);
  bytes+=shard.data.length;
  for(let i=0;i<scores.length;i++){
   const n=pos+i,ep=scores[i];
   freq.set(ep,(freq.get(ep)||0)+1);max=Math.max(max,ep);
   keep(bottom,[n,ep],low);keep(top,[n,ep],high);
  }
  pos=d.to;
 }
 if(pos!==manifest.N||bytes!==manifest.bytes||max!==manifest.max)throw Error('Incomplete or inconsistent score cache');
 const frequencies=[...freq].sort((a,b)=>a[0]-b[0]);
 return {N:pos,bottom,top,lowestScores:frequencies.slice(0,distinct),highestScores:frequencies.slice(-distinct).reverse()};
}
