// Hypothetical Accepted-only draft; does not modify files or calibrate a release.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {gameFromSource} from './rank-bootstrap.mjs';
const g=gameFromSource(fs.readFileSync(process.argv[2]??new URL('../index.html',import.meta.url),'utf8'));
assert.equal(g.sourceHash,'5f17a1b81b4d3b8d084b2731cd1bb1538063f89496d59b47e42deaa244866baf','Use the pinned historical v64 source; this is not the current release verifier.');
const strict=[['mersenne','baserep'],['mersenne','binecho'],['keypadopen','hetero'],['keypadopeniconic','hetero'],['threefactors','div3'],['threefactors','even'],['div60','clean'],['heavymetal','digitsdiv3'],['con3','div3'],['con3scr','div3'],['perpetualmotion','void'],['primemosaic','void']];
const conditional=[['turtle','neighbors'],['digitsdiv4','flush']];
const b=new Map(g.BADGES.map(x=>[x.id,x])),ep=Object.fromEntries(g.BADGES.map(x=>[x.id,g.epOf(g.PRECALC,x.id)]));
const before=g.singleDigitCap(g.BADGES,ep),src=[...new Set([...strict,...conditional].map(([a])=>a))].map(a=>b.get(a));
const added=strict.map(([a,t])=>[g.SUPERSEDES[a]??=([]),t]);
for(const [arr,t] of added)assert(!arr.includes(t));
const inject=()=>{for(const [arr,t] of added)arr.push(t);g.CONDITIONAL_SUPERSEDES.push(...conditional)};
const revert=()=>{for(const [arr,t] of added.slice().reverse())assert.equal(arr.pop(),t);g.CONDITIONAL_SUPERSEDES.splice(-conditional.length)};
inject();const after=g.singleDigitCap(g.BADGES,ep);revert();
let candidates=0,changes=0,rawChanges=0,delta=0,biggest=0;
const activeCounts=new Map([...strict,...conditional].map(pair=>[pair.join('→'),0]));
for(let n=0;n<g.N;n++){
 const x=g.ctx(n);if(n>=10&&!src.some(a=>a.fn(x)))continue;
 const hits=g.BADGES.filter(a=>a.fn(x)),earned=new Set(hits.map(a=>a.id));candidates++;
 for(const [a,t] of strict)if(earned.has(a)){assert(earned.has(t),a+'→'+t+' on '+n);activeCounts.set(a+'→'+t,activeCounts.get(a+'→'+t)+1)}
 for(const [a,t] of conditional)if(earned.has(a)&&earned.has(t))activeCounts.set(a+'→'+t,activeCounts.get(a+'→'+t)+1);
 const v=g.score(hits,ep,x);inject();const w=g.score(hits,ep,x);
 const graph=new Map(hits.map(a=>[a.id,[]])),edge=(a,t)=>{if(earned.has(a)&&earned.has(t))graph.get(a).push(t)};
 for(const hit of hits){for(const t of g.SUPERSEDES[hit.id]||[])edge(hit.id,t);for(const t of hits)if(g.familyPrecedes(hit,t,ep))edge(hit.id,t.id)}
 for(const [a,t] of g.CONDITIONAL_SUPERSEDES)edge(a,t);for(const [a,t,test] of g.WITNESS_SUPERSEDES)if(earned.has(a)&&earned.has(t)&&test(x))edge(a,t);
 const done=new Set(),stack=new Set();function visit(a){assert(!stack.has(a),'active cycle '+n+' '+a);if(done.has(a))return;stack.add(a);for(const t of graph.get(a))visit(t);stack.delete(a);done.add(a)}for(const a of hits)visit(a.id);
 // Proposed Mile relationship must inherit through Sexagesimal, not require its own direct edge.
 if(earned.has('div5280')){assert(earned.has('div60')&&earned.has('clean'));const q=['div5280'],seen=new Set(q);while(q.length){for(const t of graph.get(q.pop()))if(!seen.has(t)){seen.add(t);q.push(t)}}assert(seen.has('clean'));}
 revert();const a=g.cappedTotal(n,v.total,before),c=g.cappedTotal(n,w.total,after);assert(c<=a);
 if(v.total!==w.total)rawChanges++;if(a!==c){changes++;delta+=a-c;biggest=Math.max(biggest,a-c)}
}
console.log(JSON.stringify({sourceHash:g.sourceHash,strict:strict.length,conditional:conditional.length,candidates,rawChanges,changes,delta,biggest,before,after,activeCounts:Object.fromEntries(activeCounts)},null,2));
