// Exhaustively test v62 approved strict relationships, family propagation and narrow policy.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {gameFromSource} from './rank-bootstrap.mjs';
const html=fs.readFileSync(process.argv[2]||new URL('../index.html',import.meta.url),'utf8'),g=gameFromSource(html),byId=new Map(g.BADGES.map(b=>[b.id,b]));
const id=d=>d?'el'+d:'ghost',targets=Array.from({length:10},(_,d)=>id(d));
const rules=Object.fromEntries(Array.from({length:10},(_,d)=>['dig'+d,[id(d)]]));
Object.assign(rules,{base10:['el1'],refc07734:['ghost'],seq6:['el4','el5'],con4scr:['ghost','el8','el9'],primeconvention:['el1','el3'],primelegion:['el7','el9'],primesupreme:['el2','el4'],pi:['el3'],tau:['el6']});
const direct=Object.entries(rules).flatMap(([a,bs])=>bs.map(b=>a+':'+b)).sort();
assert.deepEqual(Object.entries(g.SUPERSEDES).flatMap(([a,bs])=>bs.filter(b=>targets.includes(b)).map(b=>a+':'+b)).sort(),direct);
assert(!g.CONDITIONAL_SUPERSEDES.some(([,b])=>targets.includes(b)));
assert(!g.WITNESS_SUPERSEDES.some(([,b])=>targets.includes(b)));
const ep=Object.fromEntries(g.BADGES.map(b=>[b.id,g.epOf(g.PRECALC,b.id)])),counts=Object.fromEntries(Object.keys(rules).map(id=>[id,0])),winners={primeconvention:['el1','el3'],primelegion:['el1','el3','el7','el9'],primesupreme:['el1','el2','el3','el4','el7','el9']};
const graph=new Map(g.BADGES.map(b=>[b.id,[]]));
const add=(a,b,test=null)=>graph.get(a).push({b,test});
for(const [a,bs] of Object.entries(g.SUPERSEDES))for(const b of bs)add(a,b);
for(const [a,b] of g.CONDITIONAL_SUPERSEDES)add(a,b);
for(const [a,b,test] of g.WITNESS_SUPERSEDES)add(a,b,test);
for(const a of g.BADGES)for(const b of g.BADGES)if(g.familyPrecedes(a,b,ep))add(a.id,b.id);
const sources=Object.keys(rules).map(a=>byId.get(a)),needed=new Set(direct),sample={};
for(let n=0;n<g.N;n++){
 const x=g.ctx(n),active=sources.filter(b=>b.fn(x));if(!active.length)continue;
 const hits=g.BADGES.filter(b=>b.fn(x)),earned=new Set(hits.map(b=>b.id)),score=g.score(hits,ep,x);
 const path=(a,b)=>{const q=[a],seen=new Set(q);while(q.length)for(const e of graph.get(q.pop())){if(!earned.has(e.b)||e.test&&!e.test(x)||seen.has(e.b))continue;if(e.b===b)return true;seen.add(e.b);q.push(e.b)}return false};
 for(const src of active){const a=src.id;counts[a]++;sample[a]??=n;
  for(const b of rules[a]){
   assert(earned.has(b),a+' → '+b);assert(score.suppressed.has(b),a+' did not cover '+b);
   // Check necessity by removing only this direct arrow temporarily.
   const i=graph.get(a).findIndex(e=>e.b===b&&!e.test);assert(i>=0);const [edge]=graph.get(a).splice(i,1);
   if(!path(a,b))needed.delete(a+':'+b);
   graph.get(a).splice(i,0,edge);
  }
  for(const b of winners[a]||[])assert(path(a,b)&&score.suppressed.has(b),a+' missing propagated '+b);
  for(const b of targets.filter(b=>!rules[a].includes(b)&&!(winners[a]||[]).includes(b)))assert(!path(a,b),a+' unexpected coverage '+b);
 }
}
for(const a of Object.keys(rules))assert.equal(counts[a],g.PRECALC[a],a);
assert.equal(needed.size,0,'redundant direct edges: '+[...needed].join(', '));
const coverage=html.slice(html.indexOf('function coverageWhy('),html.indexOf('const BADGE_EXAMPLES='));
const explain=new Function(coverage+';return coverageWhy')();
for(const [a,bs] of Object.entries(rules))for(const b of bs)assert(explain(byId.get(b),[byId.get(a)],g.ctx(sample[a])),a+' missing explanation '+b);
console.log('Verified 25 strict edges, all memberships, necessary paths, all inherited Prime targets, no extra exact-one relationships, and coverage explanations.');
