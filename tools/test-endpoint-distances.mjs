import fs from 'node:fs';
import assert from 'node:assert/strict';
import {gameFromSource} from './rank-bootstrap.mjs';
const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8'),g=gameFromSource(html),b=new Map(g.BADGES.map(b=>[b.id,b]));
const counts={convergence:[0,0,0,0,0,0,0],divergence:[0,0,0,0,0,0,0],both:[0,0,0,0,0,0,0]},ep=Object.fromEntries(g.BADGES.map(v=>[v.id,g.epOf(g.PRECALC,v.id)])),overlap=new Set();
for(let n=0;n<g.N;n++){
 const d=Array.from(String(n),Number),L=d.length,x=g.ctx(n);
 const distances=(target)=>d.map(v=>Math.abs(v-target));
 const decreasing=values=>values.every((v,i)=>i===0||v<values[i-1]);
 const c=L>=3&&decreasing(distances(d[L-1])),v=L>=3&&decreasing(distances(d[0]).reverse());
 assert.equal(b.get('convergence').fn(x),c,n);assert.equal(b.get('divergence').fn(x),v,n);
 if(c)counts.convergence[L]++;if(v)counts.divergence[L]++;
 if(c&&v){counts.both[L]++;overlap.add(n);}
 const monotone=L>=3&&(b.get('asc').fn(x)||b.get('dec').fn(x));
 assert.equal(c&&v,monotone,n);
 if(c||v){
  assert.equal(new Set(d).size,L,n);
  const hits=g.BADGES.filter(b=>b.fn(x)),result=g.score(hits,ep,x);
  // The family shares each strictly monotone witness rather than triple-paying.
  assert(c&&v?result.suppressed.has('convergence')&&result.suppressed.has('divergence'):
   result.winners['Monotone digits']===(c?'convergence':'divergence'),n);
 }
}
assert.deepEqual(counts.convergence.slice(3),[288,554,632,450]);
assert.deepEqual(counts.divergence.slice(3),[304,616,734,534]);
assert.deepEqual(counts.both.slice(3),[204,336,378,294]);
assert.equal(g.PRECALC.convergence,1924);
assert.equal(g.PRECALC.divergence,2188);
assert.equal(overlap.size,1212);
console.log('Exact canonical decimal membership, endpoint order, distinct digits and family payout verified over all one million rolls.');
