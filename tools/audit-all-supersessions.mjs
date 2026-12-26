// Developer-only exhaustive audit. Outputs every ordered, overlapping badge pair,
// exact counts by decimal length, existing active path and target payout counts.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {gameFromSource} from './rank-bootstrap.mjs';
const g=gameFromSource(fs.readFileSync(new URL('../index.html',import.meta.url),'utf8'));
const B=g.BADGES,M=B.length,idx=new Map(B.map((b,i)=>[b.id,i])),ep=Object.fromEntries(B.map(b=>[b.id,g.epOf(g.PRECALC,b.id)]));
const edges=B.map(()=>[]), staticPairs=new Set();
function edge(a,b,test,kind){const i=idx.get(a),j=idx.get(b);assert(i!==undefined&&j!==undefined);edges[i].push([j,test,kind]);staticPairs.add(i*M+j)}
for(const [a,bs] of Object.entries(g.SUPERSEDES))for(const b of bs)edge(a,b,null,'strict');
for(const [a,b] of g.CONDITIONAL_SUPERSEDES)edge(a,b,null,'conditional');
for(const [a,b,test] of g.WITNESS_SUPERSEDES)edge(a,b,test,'witness');
for(const a of B)for(const b of B)if(g.familyPrecedes(a,b,ep))edge(a.id,b.id,null,'family');
const count=new Uint32Array(M), byLen=new Uint32Array(M*6), overlap=new Uint32Array(M*M*6), path=new Uint32Array(overlap.length), pay=new Uint32Array(overlap.length), first=new Int32Array(M*M).fill(-1);
const active=new Int32Array(M).fill(-1), suppressed=new Int32Array(M).fill(-1), seen=new Int32Array(M).fill(-1), adj=B.map(()=>[]);let stamp=0,checks=0;
for(let n=0;n<g.N;n++){
 const x=g.ctx(n),L=x.L-1,h=[];
 for(let i=0;i<M;i++)if(B[i].fn(x)){h.push(i);active[i]=n;count[i]++;byLen[i*6+L]++;adj[i].length=0;}
 for(const i of h)for(const [j,test] of edges[i])if(active[j]===n&&(!test||test(x))){adj[i].push(j);suppressed[j]=n;}
 for(const i of h){
   for(const j of h)if(i!==j){const k=i*M+j,p=k*6+L;overlap[p]++;if(first[k]<0)first[k]=n;if(suppressed[j]!==n)pay[p]++;}
   const q=[i];seen[i]=++stamp;
   while(q.length)for(const j of adj[q.pop()]){assert(j!==i,'cycle '+n+' '+B[i].id);if(seen[j]!==stamp){seen[j]=stamp;path[(i*M+j)*6+L]++;q.push(j);}}
 }
 if(n<10||n%997===0){const score=g.score(h.map(i=>B[i]),ep,x);for(const i of h)assert.equal(suppressed[i]===n,score.suppressed.has(B[i].id));checks++;}
 if(n%100000===99999)console.error(n+1);
}
for(let i=0;i<M;i++)assert.equal(count[i],g.PRECALC[B[i].id],B[i].id);
const six=(a,k)=>Array.from(a.subarray(k*6,k*6+6)),sum=a=>a.reduce((x,y)=>x+y,0),rows=[];
for(let i=0;i<M;i++)for(let j=0;j<M;j++)if(i!==j){const k=i*M+j,o=six(overlap,k);if(!sum(o))continue;const p=six(path,k),v=six(pay,k);rows.push([B[i].id,B[j].id,o,p,v,first[k],edges[i].filter(e=>e[0]===j).map(e=>e[2])]);}
console.log(JSON.stringify({sourceHash:g.sourceHash,N:g.N,checks,badges:B.map((b,i)=>({id:b.id,name:b.name,desc:b.desc,fam:b.fam,ep:ep[b.id],count:count[i],lengths:six(byLen,i)})),columns:['source','target','overlap by length','active path by length','target paid by length','first overlap','direct edge kinds'],rows}));
