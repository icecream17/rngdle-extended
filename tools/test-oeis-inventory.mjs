// Check stable IDs, rendered link targets, summary counts and exact-only policy.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {gameFromSource} from './rank-bootstrap.mjs';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
const html=read('index.html'), lines=read('docs/oeis-badge-status.md').split('\n');
const badges=new Map(gameFromSource(html).BADGES.map(b=>[b.id,b.name]));
const links=JSON.parse(html.match(/^const BADGE_OEIS=(.*);$/m)[1]);
const expected={},seen=new Set(),counts=new Map(['exact','missing boundary','linked','no suitable match','not looked at'].map(s=>[s,0]));
for(const line of lines){
 const m=line.match(/^\| `([^`]+)` \| (.*?) \| ([^|]+) \| (.*?) \| (Yes|No) \| (.+) \|$/);
 if(!m)continue;
 const [,id,name,status,link,enabled]=m;
 assert(badges.has(id)&&!seen.has(id),id);
 seen.add(id);
 assert(counts.has(status),status);
 counts.set(status,counts.get(status)+1);
 assert.equal(enabled,status==='exact'?'Yes':'No',id);
 if(enabled==='Yes'){
  const a=link.match(/^\[(A\d{6})\]\(https:\/\/oeis\.org\/\1\)$/);
  assert(a,id);
  expected[id]=a[1];
 }
}
assert.equal(seen.size,badges.size);
assert.deepEqual(links,expected);
counts.set('Total',seen.size);
for(const [s,n] of counts)assert(lines.includes('| '+s+' | '+n+' |'),s);
console.log(Object.fromEntries(counts));
