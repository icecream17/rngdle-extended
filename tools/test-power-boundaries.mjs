// Regression checks for the game range and the current family priority policy.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {gameFromSource} from './rank-bootstrap.mjs';
const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
const g=gameFromSource(html);
const ep=Object.fromEntries(g.BADGES.map(b=>[b.id,g.epOf(g.PRECALC,b.id)]));
function roll(n){
 const x=g.ctx(n),hits=g.BADGES.filter(b=>b.fn(x)),ids=new Set(hits.map(b=>b.id)),s=g.score(hits,ep,x);
 return {ids,covered(...keys){for(const id of keys)assert(ids.has(id)&&s.suppressed.has(id),n+' should cover '+id)},pays(id){assert(ids.has(id)&&!s.suppressed.has(id),n+' should pay '+id)},total:s.total};
}
for(let n=0;n<10;n++){
 const r=roll(n);
 r.covered('spy','feather');
 if(n>=2)r.pays('len1');
 r.covered('homog','hetero','asc','dec','steps','slopes','pal','repdigitfactor');
 for(const id of ['cpair','turtle'])assert(!r.ids.has(id));
 if(n<2){
  r.pays('idempotent');
  r.covered('len1','binary','tern01',...[4,5,6,7,8,9,16].map(k=>'base01_'+k));
  r.covered('hexa','tri','tetra','penta','squarepyramidal','octahedral','dodecahedral','icosahedral',...Array.from({length:18},(_,i)=>'pow'+(i+2)));
  if(n)r.covered('starnumber','centeredsquare','base2');
 }
}
for(let d=1;d<=9;d++)for(let k=2;k<=6;k++)roll(Number(String(d).repeat(k))).covered('cpair','turtle','pal','steps','slopes');
for(let e=0;2**e<g.N;e++){
 const r=roll(2**e);
 if(e)r.pays(e>=13?'pow'+e:'base2');
 if(e>=13)r.covered('base2');
 if(e>=2&&e<13)r.pays('pow'+e);
 r.covered('practical');
 if(!e||e%2)r.covered('totsq');
 if(e)r.covered('even');
 if(e>=6)r.covered('div64');
 if(e>=8)r.covered('div256');
 for(const id of r.ids)if(/^(cubesum|powersum)/.test(id))r.covered(id);
}
for(let k=3;k<=18;k++){
 for(let a=1;2*a**k<g.N;a++)for(let b=a;a**k+b**k<g.N;b++){
  const n=a**k+b**k;
  if((n&(n-1))===0)assert.equal(a,b);
 }
 if(k>=13)roll(1+2**k).pays('powersum'+k);
}
console.log('Power and boundary checks passed. Raw EP at 524288',roll(524288).total);
// If removing an edge still leaves a path from its source on every hit,
// the edge is redundant even when other badges also cover its target.
const sources=new Set(['len1','homog','repunit','base2','idempotent']);
const essential=new Map();
const samples=new Set(Array.from({length:10},(_,i)=>i));
for(let d=1;d<=9;d++)for(let k=2;k<=6;k++)samples.add(Number(String(d).repeat(k)));
for(let n=1;n<g.N;n*=2)samples.add(n);
for(const n of samples){
 const x=g.ctx(n),hits=g.BADGES.filter(b=>b.fn(x)),edges=[];
 for(const a of hits)for(const b of hits){
  const u=a.id,v=b.id;
  if(g.familyPrecedes(a,b,ep)||g.SUPERSEDES[u]?.includes(v)||
    g.CONDITIONAL_SUPERSEDES.some(([i,j])=>u===i&&v===j)||
    g.WITNESS_SUPERSEDES.some(([i,j,f])=>i===u&&j===v&&f(x)))edges.push([u,v]);
 }
 for(const edge of edges){
  const [a,b]=edge;
  if(!sources.has(a))continue;
  const reachable=new Set([a]);
  for(const u of reachable)for(const e of edges)if(e!==edge&&e[0]===u)reachable.add(e[1]);
  const key=edge.join(' → ');
  essential.set(key,essential.get(key)||!reachable.has(b));
 }
}
for(const [key,needed] of essential)assert(needed,'Redundant edge '+key);
console.log('Checked active outgoing edges',essential.size);
