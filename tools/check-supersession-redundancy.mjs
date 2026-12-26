import fs from 'node:fs';
import assert from 'node:assert/strict';
import {graphGamePairFromSource} from './rank-bootstrap.mjs';
import {rankSourceSections} from './rank-update.mjs';
// Usage: node tools/check-supersession-redundancy.mjs BASE.html TARGET.html
// Prove removed direct edges simultaneously on their original active witnesses.
// Newly possible alternate paths are candidates, not blanket removal authority.
const [basePath,targetPath]=process.argv.slice(2);if(!basePath||!targetPath)throw Error('Provide base and target HTML.');
const base=fs.readFileSync(basePath,'utf8'),target=fs.readFileSync(targetPath,'utf8');
const p=rankSourceSections(base),q=rankSourceSections(target);for(const k of Object.keys(p))if(k!=='rules')assert.equal(p[k],q[k],k+' changed; use a separate qualification audit');
const [old,g]=graphGamePairFromSource(base,target);
const ep=Object.fromEntries(g.BADGES.map(b=>[b.id,g.epOf(g.PRECALC,b.id)])), B=new Map(g.BADGES.map(b=>[b.id,b]));
function edges(game){let out=[];for(const [a,bs] of Object.entries(game.SUPERSEDES))for(const b of bs)out.push({a,b,kind:'strict'});for(const [a,b] of game.CONDITIONAL_SUPERSEDES)out.push({a,b,kind:'conditional'});for(const [a,b,test] of game.WITNESS_SUPERSEDES)out.push({a,b,kind:'witness',test});for(const a of game.BADGES)for(const b of game.BADGES)if(game.familyPrecedes(a,b,ep))out.push({a:a.id,b:b.id,kind:'family'});return out}
const key=e=>JSON.stringify([e.a,e.b,e.kind,e.test?String(e.test):'']), before=edges(old),after=edges(g),oldKeys=new Set(before.map(key)),newKeys=new Set(after.map(key)),added=after.filter(e=>!oldKeys.has(key(e))),removed=before.filter(e=>!newKeys.has(key(e)));
function getAdj(es){const adj=new Map([...B.keys()].map(k=>[k,[]]));for(const e of es)adj.get(e.a).push(e);return adj}
const oldAdj=getAdj(before),newAdj=getAdj(after);
function reachable(adj,a,b,skip,active=()=>true){const q=[a],seen=new Set(q);while(q.length){for(const e of adj.get(q.pop())){if(key(e)===skip||seen.has(e.b)||!active(e))continue;if(e.b===b)return true;seen.add(e.b);q.push(e.b)}}return false}
const changedCandidates=after.filter(e=>e.kind!=='family'&&reachable(newAdj,e.a,e.b,key(e))&&(!oldKeys.has(key(e))||!reachable(oldAdj,e.a,e.b,key(e))));
const toCheck=[...removed,...changedCandidates], results=toCheck.map(e=>({a:e.a,b:e.b,kind:e.kind,removed:!newKeys.has(key(e)),added:!oldKeys.has(key(e)),active:0,alternate:0,missing:null}));
console.log(JSON.stringify({added:added.map(e=>[e.a,e.b,e.kind]),removed:removed.map(e=>[e.a,e.b,e.kind]),potentialCandidates:results},null,2));
const sources=[...new Set(toCheck.map(e=>e.a))];
for(let n=0;n<g.N;n++){
 const x=g.ctx(n),m=new Map(),has=id=>{if(!m.has(id))m.set(id,!!B.get(id).fn(x));return m.get(id)};
 if(!sources.some(has))continue;
 for(let i=0;i<toCheck.length;i++){const e=toCheck[i],r=results[i];if(!has(e.a)||!has(e.b)||e.test&&!e.test(x))continue;r.active++;
 if(reachable(newAdj,e.a,e.b,key(e),q=>has(q.a)&&has(q.b)&&(!q.test||q.test(x))))r.alternate++;else r.missing??=n;}
}
for(const r of results)if(r.removed)assert.equal(r.active,r.alternate,JSON.stringify(r));
console.log(JSON.stringify(results,null,2));
