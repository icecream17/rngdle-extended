// Exhaustively identify strict implications and source predicates bounding each
// digit multiplicity, using PRECALC only as a necessary filter. No auto-edges.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {gameFromSource} from './rank-bootstrap.mjs';
const source=process.argv.slice(2).find(p=>!p.startsWith('--'))||new URL('../index.html',import.meta.url),g=gameFromSource(fs.readFileSync(source,'utf8')),ids=['ghost',...Array.from({length:9},(_,i)=>'el'+(i+1))],targets=ids.map(id=>g.BADGES.find(b=>b.id===id));
const html=fs.readFileSync(source,'utf8');
const secretIds= new Set(JSON.parse(html.match(/const secretIds=new Set\((.*?)\);/)[1].replaceAll("'",'"')));
const rows=g.BADGES.filter(b=>!secretIds.has(b.id)&&!ids.includes(b.id)).map(b=>({b,atMost:1023,atLeast:1023,present:0,counts:Array(10).fill(0),scanned:0}));
const outgoing=targets.map((b,d)=>({b,d,pending:g.BADGES.filter(t=>!secretIds.has(t.id)&&t.id!==b.id&&g.PRECALC[t.id]>=g.PRECALC[b.id])}));
function masks(x){let one=0,has=0,more=0;for(let d=0;d<10;d++){if(x.cnt[d])has|=1<<d;if(x.cnt[d]===1)one|=1<<d;if(x.cnt[d]>1)more|=1<<d;}return {one,has,more}}
function narrow(x){const {has,more,one}=masks(x);for(const r of rows)if((r.atMost&more||r.atLeast&~has)&&r.b.fn(x)){r.atMost&=~more;r.atLeast&=has;}for(const o of outgoing)if(one&(1<<o.d))o.pending=o.pending.filter(t=>t.fn(x));}
// Deterministic counterexample prefilter, followed by full-universe scan.
let seed=1234;
for(let i=0;i<16000;i++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;narrow(g.ctx(i<1000?i:seed%g.N))}
const candidates=rows.filter(r=>r.atMost||r.atLeast);
console.error('Surviving source badges after prefilter:',candidates.length);
for(let n=0;n<g.N;n++){const x=g.ctx(n),{has,more,one}=masks(x);
 for(const r of candidates)if((r.atMost||r.atLeast)&&r.b.fn(x)){r.atMost&=~more;r.atLeast&=has;r.present|=has;r.scanned++;for(let d=0;d<10;d++)if(one&(1<<d))r.counts[d]++}
 for(const o of outgoing)if(one&(1<<o.d))o.pending=o.pending.filter(t=>t.fn(x));
}
const ep=Object.fromEntries(g.BADGES.map(b=>[b.id,g.epOf(g.PRECALC,b.id)]));
const result=candidates.filter(r=>r.atMost||r.atLeast).map(r=>{
 assert.equal(r.scanned,g.PRECALC[r.b.id],r.b.id);
 return {id:r.b.id,name:r.b.name,desc:r.b.desc,count:r.scanned,ep:ep[r.b.id],strict:ids.filter((_,d)=>r.atLeast&r.atMost&(1<<d)),atMost:ids.filter((_,d)=>r.atMost&r.present&~r.atLeast&(1<<d)).map((id)=>[id,r.counts[ids.indexOf(id)]]),atLeast:ids.filter((_,d)=>r.atLeast&~r.atMost&(1<<d)).map(id=>[id,r.counts[ids.indexOf(id)]])}
}).filter(r=>r.strict.length||r.atMost.length||r.atLeast.length);
// Optional exact active-path / payout audit for strict candidates. Conditional
// candidates are hypotheses; no graph changes are made.
let strictGraph;
if(process.argv.includes('--graph')){
const byId=new Map(g.BADGES.map(b=>[b.id,b]));
const strictRows=result.filter(r=>r.strict.length).map(r=>({...r,b:byId.get(r.id),stats:r.strict.map(id=>({id,path:0,reverse:0,paid:0})),seen:0}));
const graph=new Map(g.BADGES.map(b=>[b.id,[]]));const add=(a,b,test=null)=>graph.get(a).push({b,test});
for(const [a,bs] of Object.entries(g.SUPERSEDES))for(const b of bs)add(a,b);
for(const [a,b] of g.CONDITIONAL_SUPERSEDES)add(a,b);
for(const [a,b,test] of g.WITNESS_SUPERSEDES)add(a,b,test);
for(const a of g.BADGES)for(const b of g.BADGES)if(g.familyPrecedes(a,b,ep))add(a.id,b.id);
for(let n=0;n<g.N;n++){
 const x=g.ctx(n),active=strictRows.filter(r=>r.strict.every(id=>byId.get(id).fn(x))&&r.b.fn(x));if(!active.length)continue;
 const hits=g.BADGES.filter(b=>b.fn(x)),earned=new Set(hits.map(b=>b.id)),score=g.score(hits,ep,x);
 const reaches=(a,b)=>{const q=[a],seen=new Set(q);while(q.length){for(const e of graph.get(q.pop()))if(earned.has(e.b)&&(!e.test||e.test(x))&&!seen.has(e.b)){if(e.b===b)return true;seen.add(e.b);q.push(e.b)}}return false};
 for(const r of active){r.seen++;for(const s of r.stats){if(reaches(r.id,s.id))s.path++;if(reaches(s.id,r.id))s.reverse++;if(!score.suppressed.has(s.id))s.paid++}}
}
for(const r of strictRows)assert.equal(r.seen,r.count,r.id);
strictGraph=strictRows.map(({b,id,seen,stats})=>({id,seen,stats}));
}
console.log(JSON.stringify({source:g.sourceHash,targets:ids.map((id,d)=>({id,name:targets[d].name,count:g.PRECALC[id],ep:ep[id],outgoing:outgoing[d].pending.map(b=>[b.id,b.name])})),rows:result,strictGraph},null,2));
