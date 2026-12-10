// Generate the badge-first seed table from actual predicates; no Classic scoring changes.
import fs from 'node:fs';
import {gameFromSource} from './rank-bootstrap.mjs';
const path=new URL('../index.html',import.meta.url),html=fs.readFileSync(path,'utf8');
const match=html.match(/^const puzzleGroups=(.*);$/m);
if(!match)throw Error('Missing puzzle groups');
const ids=JSON.parse(match[1].replace(/'/g,'"')).flat();
const {BADGES,ctx,N}=gameFromSource(html);
const badges=ids.map(id=>{const b=BADGES.find(b=>b.id===id);if(!b)throw Error('Unknown target '+id);return b});
const pools=Object.fromEntries(ids.map(id=>[id,[]])),seen=Object.fromEntries(ids.map(id=>[id,0]));
let seed=20261210;
const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/2**32);
for(let n=10;n<N;n++){
 const x=ctx(n);
 for(const b of badges)if(b.fn(x)){
  const a=pools[b.id],k=++seen[b.id];
  if(a.length<128)a.push(n);else{const j=Math.floor(random()*k);if(j<128)a[j]=n}
 }
}
for(const b of badges){
 pools[b.id]=pools[b.id].filter(n=>{
  const s=String(n);
  return [...s].some((_,i)=>{let k=0;for(let d=i===0?1:0;d<10;d++)if(b.fn(ctx(Number(s.slice(0,i)+d+s.slice(i+1)))))k++;return k>0&&k<(i===0?9:10)});
 });
 if(!pools[b.id].length)throw Error('No nontrivial seeds for '+b.id);
}
const line='const puzzleSeeds='+JSON.stringify(pools)+';';
if(!/^const puzzleSeeds=.*;$/m.test(html))throw Error('Missing puzzle seed table');
if(process.argv.includes('--write'))fs.writeFileSync(path,html.replace(/^const puzzleSeeds=.*;$/m,line));
else if(!html.includes(line))throw Error('Puzzle seed table differs: run with --write on staged source');
console.log('Verified seed counts',Object.fromEntries(ids.map(id=>[id,pools[id].length])));
