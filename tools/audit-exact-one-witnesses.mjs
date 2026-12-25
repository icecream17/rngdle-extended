import fs from 'node:fs';import assert from 'node:assert/strict';import {gameFromSource} from './rank-bootstrap.mjs';
const g=gameFromSource(fs.readFileSync(process.argv[2]||new URL('../index.html',import.meta.url),'utf8')),byId=new Map(g.BADGES.map(b=>[b.id,b])),ep=Object.fromEntries(g.BADGES.map(b=>[b.id,g.epOf(g.PRECALC,b.id)])),id=d=>d?'el'+d:'ghost';
const rows=[['oddone',x=>x.cnt.findIndex(c=>c===1)],['firefly',x=>x.cnt.findIndex(c=>c===1)],['groundedextreme',x=>[x.d[0],x.d.at(-1)]],['liftoffextreme',x=>[x.d[0],x.d.at(-1)]],['mountain',x=>Math.max(...x.d)],['valley',x=>Math.min(...x.d)]].map(([b,fn])=>({b,fn,n:0,m:0,path:0,reverse:0,paid:0,paidEP:0,counts:Array(10).fill(0)}));
const graph=new Map(g.BADGES.map(b=>[b.id,[]]));const add=(a,b,test=null)=>graph.get(a).push({b,test});
for(const [a,bs] of Object.entries(g.SUPERSEDES))for(const b of bs)add(a,b);for(const [a,b] of g.CONDITIONAL_SUPERSEDES)add(a,b);for(const [a,b,test] of g.WITNESS_SUPERSEDES)add(a,b,test);for(const a of g.BADGES)for(const b of g.BADGES)if(g.familyPrecedes(a,b,ep))add(a.id,b.id);
for(let n=0;n<g.N;n++){const x=g.ctx(n),active=rows.filter(r=>byId.get(r.b).fn(x));if(!active.length)continue;const hits=g.BADGES.filter(b=>b.fn(x)),earned=new Set(hits.map(b=>b.id)),score=g.score(hits,ep,x);
 const reaches=(a,b)=>{const q=[a],seen=new Set(q);while(q.length){for(const e of graph.get(q.pop()))if(earned.has(e.b)&&(!e.test||e.test(x))&&!seen.has(e.b)){if(e.b===b)return true;seen.add(e.b);q.push(e.b)}}return false};
 for(const r of active){r.n++;for(const d of [r.fn(x)].flat()){assert.equal(x.cnt[d],1);const t=id(d);r.m++;r.counts[d]++;if(reaches(r.b,t))r.path++;if(reaches(t,r.b))r.reverse++;if(!score.suppressed.has(t)){r.paid++;r.paidEP+=ep[t]}}}
}
for(const r of rows)assert.equal(r.n,g.PRECALC[r.b]);console.log(JSON.stringify(rows.map(({fn,...r})=>r),null,2))
