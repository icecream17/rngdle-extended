import assert from 'node:assert/strict';
import fs from 'node:fs';
import {gameFromSource} from './rank-bootstrap.mjs';
const g=gameFromSource(fs.readFileSync(new URL('../index.html',import.meta.url),'utf8'));
const family=g.BADGES.filter(b=>b.id.startsWith('collatz'));
const record=family.find(b=>b.id==='collatzrecord');
const ep=Object.fromEntries(g.BADGES.map(b=>[b.id,g.epOf(g.PRECALC,b.id)]));
const records=[1],long=[],steps=new Uint16Array(g.N);
let peak=0;
assert(!record.fn({n:0})&&record.fn({n:1}));
for(let n=2;n<g.N;n++){
 let v=n,k=0;
 // Combine odd step and the subsequent halving, counting both.
 while(v>=n){
  if(v%2){v=(3*v+1)/2;k+=2}
  else{v/=2;k++}
 }
 steps[n]=k+steps[v];
 const best=steps[n]>peak;
 assert.equal(record.fn({n}),best);
 if(best){records.push(n);peak=steps[n]}
 if(steps[n]>500)long.push(n);
 if(!best&&steps[n]<=300)continue;
 const x=g.ctx(n),hits=g.BADGES.filter(b=>b.fn(x)),{winners,suppressed}=g.score(hits,ep,x);
 const pays=id=>Object.values(winners).includes(id);
 const champ=n===837799;
 assert.equal(pays('collatzchamp'),champ);
 assert.equal(pays('collatzrecord'),best&&!champ);
 if(steps[n]>300)assert(suppressed.has('collatzrank100'));
 if(steps[n]>400)assert(suppressed.has('collatzrank7000'));
 if(steps[n]>500){
  assert.equal(pays('collatz500'),!champ);
  assert(suppressed.has('collatzrank7000'));
 }
 if(n>=100)assert(suppressed.has('collatzrank100'));
 if(best&&n>=7000)assert(suppressed.has('collatzrank7000'));
}
assert.equal(records.length,44);
assert.deepEqual(records.slice(-2),[626331,837799]);
assert.deepEqual(long,[626331,704623,837799,939497]);
assert.equal(peak,524);
console.log('Verified strict records and overlapping awards for the full roll range');
