// Validate the approved v59 Six Digits coverage, including indirect family paths.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {gameFromSource} from './rank-bootstrap.mjs';
const html=fs.readFileSync(process.argv[2]||new URL('../index.html',import.meta.url),'utf8'),g=gameFromSource(html);
const direct='primemosaic balancedpairs interleavedseq polydiv6 seq6 run6 threepair cthreepair twotriples framed4 frameddouble digitsymphony roller eon heavier colossal refc07734 binaryrainbow multilingual primepermutations'.split(' ');
const indirect='ctwotriples void5 heaviest maximum primeassembly primeconvention primelegion primesupreme'.split(' ');
if(Number(html.match(/const CALC_VERSION=(\d+);/)[1])>=65){direct.splice(direct.indexOf('run6'),1);indirect.push('run6')}
const all=[...direct,...indirect],badges=new Map(g.BADGES.map(b=>[b.id,b])),ep=Object.fromEntries(g.BADGES.map(b=>[b.id,g.epOf(g.PRECALC,b.id)]));
const graph=new Map(g.BADGES.map(b=>[b.id,[]]));
const add=(a,b,test=null)=>graph.get(a).push({b,test});
for(const [a,bs] of Object.entries(g.SUPERSEDES))for(const b of bs)add(a,b);
for(const [a,b] of g.CONDITIONAL_SUPERSEDES)add(a,b);
for(const [a,b,test] of g.WITNESS_SUPERSEDES)add(a,b,test);
for(const a of g.BADGES)for(const b of g.BADGES)if(g.familyPrecedes(a,b,ep))add(a.id,b.id);
for(const a of direct)assert(g.SUPERSEDES[a]?.includes('len6'),a);
for(const a of indirect)assert(!g.SUPERSEDES[a]?.includes('len6'),a);
const counts=Object.fromEntries(all.map(a=>[a,0])),necessary=new Map();
let union=0;
for(let n=0;n<g.N;n++){
 const x=g.ctx(n),memo=new Map();
 const has=id=>{if(!memo.has(id))memo.set(id,!!badges.get(id).fn(x));return memo.get(id)};
 const active=all.filter(has);if(!active.length)continue;union++;
 assert.equal(x.L,6,'qualifies outside six digits');
 function path(a,omitDirect=false){
  const q=[a],seen=new Set(q);while(q.length){const u=q.pop();for(const e of graph.get(u)){if(omitDirect&&u===a&&e.b==='len6'||seen.has(e.b)||!has(e.b)||e.test&&!e.test(x))continue;if(e.b==='len6')return true;seen.add(e.b);q.push(e.b)}}return false;
 }
 for(const a of active){counts[a]++;if(indirect.includes(a))assert(path(a),a+' lacks path at '+n);else if(!necessary.has(a)&&!path(a,true))necessary.set(a,n)}
}
for(const a of all)assert.equal(counts[a],g.PRECALC[a],a+' count');
for(const a of direct)assert(necessary.has(a),a+' has a redundant direct edge');
assert.equal(ep.len6,111);
console.log(JSON.stringify({direct:direct.length,indirect:indirect.length,union,strictNecessary:necessary.size,verifiedBadges:all.length}));
