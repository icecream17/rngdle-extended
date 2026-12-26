// Current author-approved coverage, scope guards, and active alternate paths.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {gameFromSource} from './rank-bootstrap.mjs';
const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8'),g=gameFromSource(html),b=new Map(g.BADGES.map(x=>[x.id,x])),ep=Object.fromEntries(g.BADGES.map(x=>[x.id,g.epOf(g.PRECALC,x.id)]));
const rows=fs.readFileSync(new URL('../docs/supersession-decisions-v64.tsv',import.meta.url),'utf8').trim().split('\n').slice(1).map(l=>l.split('\t')).filter(r=>r[9]==='Accepted').map(r=>({a:r[0],b:r[1],scope:r[10],count:+r[4]}));
rows.push({a:'digitquine',b:'feather',scope:'all',count:3});
for(const [a,b,count] of [['fullcircle','clean',2778],['run6','len6',9],['seq6','div3',9]]){assert(!g.SUPERSEDES[a]?.includes(b));rows.push({a,b,scope:'all',count})}
assert(!g.SUPERSEDES.div5280?.includes('clean'));assert(!g.SUPERSEDES.turtle?.includes('neighbors'));
assert(!g.CONDITIONAL_SUPERSEDES.some(([a,b])=>a==='turtle'&&b==='neighbors')&&!g.WITNESS_SUPERSEDES.some(([a,b])=>a==='turtle'&&b==='neighbors'));
const graph=new Map([...b.keys()].map(id=>[id,[]]));const add=(a,b,test)=>graph.get(a).push({b,test});
for(const [a,bs] of Object.entries(g.SUPERSEDES))for(const t of bs)add(a,t);
for(const [a,t] of g.CONDITIONAL_SUPERSEDES)add(a,t);
for(const [a,t,test] of g.WITNESS_SUPERSEDES)add(a,t,test);
for(const a of g.BADGES)for(const t of g.BADGES)if(g.familyPrecedes(a,t,ep))add(a.id,t.id);
const source=[...new Set(rows.map(r=>r.a))],counts=rows.map(()=>0);
for(const r of rows.filter(r=>r.scope==='len6')){
 const guards=g.WITNESS_SUPERSEDES.filter(([a,b])=>a===r.a&&b===r.b);
 assert.equal(guards.length,1);assert(!g.SUPERSEDES[r.a]?.includes(r.b));for(let l=1;l<=6;l++)assert.equal(guards[0][2](g.ctx(10**(l-1))),l===6);
}
for(let n=0;n<g.N;n++){
 const x=g.ctx(n),memo=new Map(),has=id=>{if(!memo.has(id))memo.set(id,!!b.get(id).fn(x));return memo.get(id)};
 if(!source.some(has))continue;
 for(let i=0;i<rows.length;i++){
  const r=rows[i];if(!has(r.a)||r.scope==='len6'&&x.L!==6||r.scope==='co-earned'&&!has(r.b))continue;
  assert(has(r.b),r.a+'→'+r.b+' at '+n);counts[i]++;
  const q=[r.a],seen=new Set(q);while(q.length){for(const e of graph.get(q.pop()))if(!seen.has(e.b)&&has(e.b)&&(!e.test||e.test(x))){seen.add(e.b);q.push(e.b)}}assert(seen.has(r.b),r.a+' has no path to '+r.b+' on '+n);
 }
}
for(let i=0;i<rows.length;i++)assert.equal(counts[i],rows[i].count,rows[i].a+'→'+rows[i].b);
console.log('All approved relationships, length guards, rejections and removed shortcuts verified over '+g.N+' rolls.');
