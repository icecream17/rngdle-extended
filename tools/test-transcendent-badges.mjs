// Independent full-universe membership, coverage, proof and discovery checks.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {gameFromSource} from './rank-bootstrap.mjs';
const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8'),g=gameFromSource(html);
const ids=['fullspectrum','glassprime','perfectportrait'],names=['Full Spectrum','Glass Prime','Perfect Portrait'];
const byId=new Map(g.BADGES.map(b=>[b.id,b])),b=id=>byId.get(id);
const expected=[
 [69,6534,497375,539019,543447,586476,589629,601575,646479,858609,895688,959097],
 [294001,505447,584141,604171,971767],
 [119,911,1236,3612,13519,14419,19135,19144,129626,261296]
];
const composite=new Uint8Array(g.N);for(let p=2;p*p<g.N;p++)if(!composite[p])for(let m=p*p;m<g.N;m+=p)composite[m]=1;
const prime=n=>n>=2&&!composite[n];
const independent=(n,s)=>{
 const m=BigInt(n),t=String(m*m)+String(m*m*m),c=[...t].sort().join(''),k=t.length/10;
 const spectrum=Number.isInteger(k)&&k>0&&c===Array.from({length:10},(_,i)=>String(i).repeat(k)).join('');
 let glass=prime(n);
 if(glass)outer:for(let i=0;i<s.length;i++)for(const d of '0123456789')if(d!==s[i]){
  const v=Number(s.slice(0,i)+d+s.slice(i+1));if(v<4||!composite[v]){glass=false;break outer}
 }
 const digits=[...s].map(Number),a=digits.reduce((u,v)=>u+v,0),p=digits.reduce((u,v)=>u*v,1);
 const portrait=p>0&&(s===String(a)+p||s===String(p)+a);
 return [spectrum,glass,portrait];
};
const actual=ids.map(()=>[]),ep=Object.fromEntries(g.BADGES.map(b=>[b.id,g.epOf(g.PRECALC,b.id)]));
for(let n=0;n<g.N;n++){
 const x=g.ctx(n),refs=independent(n,x.s);
 for(const [i,id] of ids.entries()){
  const hit=!!b(id).fn(x);assert.equal(hit,refs[i],id+' '+n);if(!hit)continue;
  actual[i].push(n);
  const r=g.score(g.BADGES.filter(b=>b.fn(x)),ep,x);
  if(i===1){assert(b('prime').fn(x));assert(r.suppressed.has('prime'))}
  if(i===2){assert(b('doubleidentity').fn(x));assert(r.suppressed.has('doubleidentity'));assert(r.suppressed.has('void'))}
 }
}
assert.deepEqual(actual,expected);
assert.deepEqual(ids.map(id=>g.PRECALC[id]),expected.map(a=>a.length));
assert(prime(929573)&&prime(29573));assert(!b('glassprime').fn(g.ctx(929573))); // leading zero case
for(const n of [0,10,20,120,99])assert(!b('perfectportrait').fn(g.ctx(n)));
console.log('Complete independent enumeration, strict coverage and boundary checks passed:',expected.map(a=>a.length));
const src=html.split('<script>').pop().split('</script>')[0],key='rngdle+v3',save=new Map(),noop=()=>{},storage={getItem:k=>save.get(k)??null,setItem:(k,v)=>save.set(k,v)};
const el={},get=id=>el[id]??={value:'',style:{setProperty:noop},dataset:{},classList:{add:noop,remove:noop},replaceChildren:noop,focus:noop,querySelectorAll:()=>[]};
const doc={getElementById:get,querySelectorAll:()=>[],documentElement:get('root')},win={addEventListener:noop,matchMedia:()=>({matches:true})},math=Object.create(Math);
new Function('document','window','location','localStorage','Math','confirm','setTimeout','clearTimeout',src.replace('function showPage(', 'window.navigate=page=>showPage(page);function showPage(').replace('function evidenceHTML(', 'window.badgeEvidenceHTML=(id,n)=>evidenceHTML(BADGES.find(b=>b.id===id),ctx(n));function evidenceHTML('))(doc,win,{hash:''},storage,math,()=>true,noop,noop);
win.navigate('collection');for(const name of names)assert(!get('coll').innerHTML.includes(name));
const evidence=(id,n)=>win.badgeEvidenceHTML(id,n);
for(const n of expected[0]){
 const v=BigInt(n),e=evidence(ids[0],n);
 assert(e.includes(String(v*v)));assert(e.includes(String(v*v*v)));assert(e.includes('Each digit occurs'));
}
for(const n of expected[1]){
 const s=String(n),e=evidence(ids[1],n),matches=[...e.matchAll(/title="(\d+) = (\d+) × (\d+)"/g)];
 assert.equal(matches.length,9*s.length);
 const values=matches.map(([,n,f,q])=>{assert(prime(+f));assert(+q>1);assert.equal(+n,+f*+q);return +n});
 const expected=[];for(let i=0;i<s.length;i++)for(const d of '0123456789')if(d!==s[i])expected.push(Number(s.slice(0,i)+d+s.slice(i+1)));
 assert.deepEqual(values,expected);
}
for(const n of expected[2]){
 const s=String(n),e=evidence(ids[2],n).replace(/<[^>]*>/g,'');
 assert(e.includes([...s].join(' + ')));assert(e.includes([...s].join(' × ')));assert(e.includes('→ '+n));
}
for(const [i,id] of ids.entries()){
 const n=expected[i][0],name=names[i];
 get('testNumber').value=String(n);get('testForm').onsubmit({preventDefault:noop});
 win.navigate('collection');assert(!get('coll').innerHTML.includes(name));assert(!get('testResults').innerHTML.includes('secret-hit'));
 win.navigate('classic');math.random=()=>(n+.5)/1e6;get('go').onclick();
 assert(get('got').innerHTML.includes(name));assert(get('got').innerHTML.includes('secret-hit'));
 win.navigate('collection');assert(get('coll').innerHTML.includes(name));assert.equal(JSON.parse(save.get(key)).found[id],1);
}
console.log('All witnesses and Classic-only secret discovery passed simulated UI.');
