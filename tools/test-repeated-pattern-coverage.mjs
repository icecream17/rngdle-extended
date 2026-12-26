// Exhaustive strict memberships and actual graph paths for the approved v63 additions.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {gameFromSource} from './rank-bootstrap.mjs';
const html=fs.readFileSync(process.argv[2]||new URL('../index.html',import.meta.url),'utf8'),g=gameFromSource(html),byId=new Map(g.BADGES.map(b=>[b.id,b]));
const rules={ctwotriples:['pitchshiftecho','sumpairs','pairedbook'],twotriples:['duality'],threepair:['trinity'],firefly:['cpair','hop2'],seq6:['pitchshiftecho','sumpairs','div3'],dstair:['grounded'],cthreepair:['div11'],balancedpairs:['div3'],interleavedseq:['div3','neighbors']};
const ep=Object.fromEntries(g.BADGES.map(b=>[b.id,g.epOf(g.PRECALC,b.id)])),graph=new Map(g.BADGES.map(b=>[b.id,[]]));
const add=(a,b,test=null)=>graph.get(a).push({b,test});
for(const [a,bs] of Object.entries(g.SUPERSEDES))for(const b of bs)add(a,b);
for(const [a,b] of g.CONDITIONAL_SUPERSEDES)add(a,b);
for(const [a,b,test] of g.WITNESS_SUPERSEDES)add(a,b,test);
for(const a of g.BADGES)for(const b of g.BADGES)if(g.familyPrecedes(a,b,ep))add(a.id,b.id);
const inherited=new Set(Number(html.match(/const CALC_VERSION=(\d+);/)[1])>=65?['seq6:div3']:[]);
const sources=Object.keys(rules).map(a=>byId.get(a)),counts=Object.fromEntries(sources.map(b=>[b.id,0])),sample={},needed=new Set(Object.entries(rules).flatMap(([a,bs])=>bs.map(b=>a+':'+b)).filter(k=>!inherited.has(k)));
assert(!g.SUPERSEDES.ctwotriples.includes('duality'));assert(!g.SUPERSEDES.ctwotriples.includes('invertedecho'));
for(let n=0;n<g.N;n++){
 const x=g.ctx(n),active=sources.filter(b=>b.fn(x));if(!active.length)continue;
 const hits=g.BADGES.filter(b=>b.fn(x)),earned=new Set(hits.map(b=>b.id)),score=g.score(hits,ep,x);
 const path=(a,b)=>{const q=[a],seen=new Set(q);while(q.length)for(const e of graph.get(q.pop())){if(!earned.has(e.b)||e.test&&!e.test(x)||seen.has(e.b))continue;if(e.b===b)return true;seen.add(e.b);q.push(e.b)}return false};
 for(const src of active){const a=src.id;counts[a]++;sample[a]??=n;
  for(const b of rules[a]){
   assert(earned.has(b),a+' → '+b);assert(score.suppressed.has(b),a+' did not cover '+b);
   if(inherited.has(a+':'+b)){assert(!g.SUPERSEDES[a].includes(b)&&path(a,b),a+' missing inherited '+b);continue;}
   assert(g.SUPERSEDES[a].includes(b),a+' missing direct '+b);
   const i=graph.get(a).findIndex(e=>e.b===b&&!e.test);assert(i>=0);const [edge]=graph.get(a).splice(i,1);
   if(!path(a,b))needed.delete(a+':'+b);
   graph.get(a).splice(i,0,edge);
  }
  if(a==='ctwotriples'){
   for(const b of ['duality','invertedecho'])assert(path(a,b)&&score.suppressed.has(b),a+' missing inherited '+b);
   if(earned.has('complement'))assert(!path(a,'complement'),'Complement should remain independent');
  }
 }
}
for(const a of Object.keys(rules))assert.equal(counts[a],g.PRECALC[a],a);
assert.equal(needed.size,0,'redundant direct edges: '+[...needed].join(', '));
const coverage=html.slice(html.indexOf('function coverageWhy('),html.indexOf('const BADGE_EXAMPLES='));
const explain=new Function(coverage+';return coverageWhy')();
for(const [a,bs] of Object.entries(rules))for(const b of bs)assert(explain(byId.get(b),[byId.get(a)],g.ctx(sample[a])),a+' missing explanation '+b);
console.log('Verified 15 approved relationships, memberships, necessary direct or proven inherited paths, inherited Duality/Inverted Echo, independent Complement, and explanations.');
