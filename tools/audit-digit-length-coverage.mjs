import fs from 'node:fs';
import assert from 'node:assert/strict';
import {gameFromSource} from './rank-bootstrap.mjs';
const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8'),g=gameFromSource(html),example=JSON.parse(html.match(/^const BADGE_EXAMPLES=(.*);$/m)[1]),secret=new Set(JSON.parse(html.match(/const secretIds=new Set\((.*?)\);/)[1].replaceAll("'","\"")));
const sizes=[0,10,90,900,9000,90000,900000];
let pending=g.BADGES.filter(b=>!/^len[1-6]$/.test(b.id)).map(b=>{const x=g.ctx(example[b.id]);assert(b.fn(x));return {b,L:x.L,count:g.PRECALC[b.id],example:x.n,secret:secret.has(b.id)}}).filter(t=>t.count<=sizes[t.L]);
const checked=pending.length;
for(let n=0;n<g.N;n++){const x=g.ctx(n);for(let i=pending.length-1;i>=0;i--){const t=pending[i];if(x.L!==t.L&&t.b.fn(x)){pending[i]=pending.at(-1);pending.pop()}}}
const ep=Object.fromEntries(g.BADGES.map(b=>[b.id,g.epOf(g.PRECALC,b.id)]));
const rows=pending.map(({b,L,count,example,secret})=>({id:b.id,name:b.name,desc:b.desc,L,count,example,secret,ep:ep[b.id],direct:(g.SUPERSEDES[b.id]||[]).includes('len'+L),payout:0,path:0,already:0,scanned:0}));
const sets=Object.fromEntries(rows.map(r=>[r.id,r]));
// Evaluate fixed length memberships and precise existing graph coverage/payout on their union.
for(let n=0;n<g.N;n++){
 const x=g.ctx(n),m=pending.filter(t=>t.L===x.L&&t.b.fn(x));if(!m.length)continue;
 const hits=g.BADGES.filter(b=>b.fn(x)),earned=new Set(hits.map(b=>b.id)),score=g.score(hits,ep,x),target='len'+x.L;
 const adj=new Map(hits.map(b=>[b.id,[]])),add=(a,b)=>{if(earned.has(a)&&earned.has(b))adj.get(a).push(b)};
 for(const b of hits){for(const t of g.SUPERSEDES[b.id]||[])add(b.id,t);for(const c of hits)if(g.familyPrecedes(b,c,ep))add(b.id,c.id)}
 for(const [a,b] of g.CONDITIONAL_SUPERSEDES)add(a,b);for(const [a,b,test] of g.WITNESS_SUPERSEDES)if(earned.has(a)&&earned.has(b)&&test(x))add(a,b);
 const reaches=(a,b)=>{const q=[a],seen=new Set(q);while(q.length){for(const v of adj.get(q.pop())||[]){if(v===b)return true;if(!seen.has(v)){seen.add(v);q.push(v)}}}return false};
 for(const t of m){const r=sets[t.b.id];r.scanned++;if(reaches(r.id,target))r.path++;if(score.suppressed.has(target))r.already++;else r.payout++;if(reaches(target,r.id))r.reverse=(r.reverse||0)+1;}
}
for(const r of rows)assert.equal(r.scanned,r.count,r.id);
rows.sort((a,b)=>a.L-b.L||a.id.localeCompare(b.id));
console.log(JSON.stringify({sourceHash:g.sourceHash,checked,hiddenCount:rows.filter(r=>r.secret).length,rows:rows.filter(r=>!r.secret).map(({example,secret,...r})=>r)},null,2));
