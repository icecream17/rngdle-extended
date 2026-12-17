// Run with node tools/test-score-extremes.mjs
import {encodeScoreShard} from './score-shards.mjs';
import {summarizeScoreExtremes} from './score-extremes.mjs';
export async function testScoreExtremes(){
 const shards=[encodeScoreShard(0,[3,1,8]),encodeScoreShard(3,[1,2,8,0,0])];
 const manifest={N:8,bytes:shards.reduce((s,x)=>s+x.data.length,0),max:8,shards:shards.map(({from,to,hash})=>({from,to,hash}))};
 const load=d=>shards.find(s=>s.from===d.from);
 let checks=0;
 const eq=(a,b)=>{if(JSON.stringify(a)!==JSON.stringify(b))throw Error('Unexpected extrema '+JSON.stringify(a));checks++};
 const rejects=async fn=>{try{await fn()}catch{checks++;return}throw Error('Expected rejection')};
 const r=await summarizeScoreExtremes(manifest,load,{limit:3,distinct:2});
 eq(r.bottom,[[6,0],[7,0],[1,1]]);eq(r.top,[[2,8],[5,8],[0,3]]);
 eq(r.lowestScores,[[0,2],[1,2]]);eq(r.highestScores,[[8,2],[3,1]]);eq(r.N,8);
 eq((await summarizeScoreExtremes(manifest,load,{limit:20})).bottom.length,8);
 await rejects(()=>summarizeScoreExtremes({...manifest,shards:manifest.shards.slice(0,1)},load));
 await rejects(()=>summarizeScoreExtremes({...manifest,shards:[...manifest.shards].reverse()},load));
 await rejects(()=>summarizeScoreExtremes({...manifest,bytes:1},load));
 await rejects(()=>summarizeScoreExtremes({...manifest,max:7},load));
 await rejects(()=>summarizeScoreExtremes(manifest,d=>({...load(d),data:'A'+load(d).data.slice(1)})));
 await rejects(()=>summarizeScoreExtremes(manifest,load,{limit:0}));
 return checks;
}
console.log('Score extrema checks: '+await testScoreExtremes());
