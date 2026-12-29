import fs from 'node:fs';
import assert from 'node:assert/strict';
import {gameFromSource} from './rank-bootstrap.mjs';
const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8'),g=gameFromSource(html),version=Number(html.match(/const CALC_VERSION=(\d+);/)[1]),ep=Object.fromEntries(g.BADGES.map(v=>[v.id,g.epOf(g.PRECALC,v.id)])),cap=g.singleDigitCap(g.BADGES,ep);
const current=n=>{const x=g.ctx(n);return g.cappedTotal(n,g.score(g.BADGES.filter(b=>b.fn(x)),ep,x).total,cap)};
const key='rngdle+v3',top=[{n:123456,ep:99999,roll:1,version:version-1,tier:4},{n:143,ep:76543,roll:2,version:version-1,tier:3}],bottom=[{n:103,ep:3456,roll:6,version:version-1,tier:0},{n:143,ep:76543,roll:2,version:version-1,tier:3}],initial=JSON.stringify({rolls:6,ep:100000,found:{},top,bottom,topStart:0,lowStart:0});
const data=new Map([[key,initial]]),noop=()=>{},storage={getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v),removeItem:k=>data.delete(k)},el={},get=id=>el[id]??={value:'',style:{setProperty:noop},dataset:{},classList:{add:noop,remove:noop},replaceChildren:noop,focus:noop,querySelectorAll:()=>[]};
const doc={getElementById:get,querySelectorAll:()=>[],documentElement:get('root')},win={addEventListener:noop,matchMedia:()=>({matches:true})};
const src=html.split('<script>').pop().split('</script>')[0];
new Function('document','window','location','localStorage','Math','confirm','setTimeout','clearTimeout',src)(doc,win,{hash:''},storage,Math,()=>true,noop,noop);
for(const [id,list] of [['records',top],['lowRecords',bottom]]){
 const rows=get(id).innerHTML;
 const max=Math.max(...list.flatMap(r=>[r.ep,current(r.n)]));
 const actual=[...rows.matchAll(/--bar-width:([^;]+);--bar-current-width:([^"]+)/g)].map(m=>[m[1],m[2]]);
 assert.deepEqual(actual,list.map(r=>[(100*r.ep/max)+'%',(100*current(r.n)/max)+'%']));
 assert.deepEqual([...rows.matchAll(/data-record-number="(\d+)"/g)].map(m=>+m[1]),list.map(r=>r.n));
 assert(rows.includes('Recorded EP (top bar)')&&rows.includes('Current v'+version+' EP (bottom bar)'));
 for(const r of list)assert(rows.includes('Now '+current(r.n).toLocaleString('en-US')+' EP'));
}
assert.equal(data.get(key),initial,'Pure comparison must not alter stored records');
console.log('Historical and current record EP share the list scale; displayed order and save bytes unchanged.');
