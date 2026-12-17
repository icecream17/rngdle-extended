// Execute the actual Classic and Lab handlers with an in-memory DOM and save.
import fs from 'node:fs';
import assert from 'node:assert/strict';
const src=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8').split('<script>').pop().split('</script>')[0];
const key='rngdle+v3',data=new Map();
const noop=()=>{},storage={getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v)};
function load(){
 const el={},get=id=>el[id]??={value:'',style:{setProperty:noop},dataset:{},classList:{add:noop,remove:noop},replaceChildren:noop,querySelectorAll:()=>[]};
 const doc={getElementById:get,querySelectorAll:()=>[],documentElement:get('root')};
 const win={addEventListener:noop,matchMedia:()=>({matches:true})};
 const math=Object.create(Math);
 new Function('document','window','location','localStorage','Math','confirm','setTimeout','clearTimeout',src)(doc,win,{hash:''},storage,math,()=>true,noop,noop);
 return {get,roll:n=>{math.random=()=>(n+.5)/1e6;get('go').onclick();return get('got').innerHTML}};
}
const saved=()=>JSON.parse(data.get(key));
data.set(key,JSON.stringify({rolls:29,ep:123,found:{reverseengineer:1}}));
let app=load();
assert.match(app.get('coll').innerHTML,/Reverse Engineer/);
assert.doesNotMatch(app.get('coll').innerHTML,/Second Bite|Closed Circuit|Return Address|Mutual Admiration/);
assert.match(app.get('sFound').textContent,/^0 \/ /);
assert.match(app.get('records').innerHTML,/next Classic/);
app.get('testNumber').value='125460';
app.get('testForm').onsubmit({preventDefault:noop});
assert.equal(saved().rolls,29);
assert.doesNotMatch(app.get('coll').innerHTML,/Second Bite/);
assert.doesNotMatch(app.get('testResults').innerHTML,/secret-hit/);
const first=app.roll(125460);
assert.match(first,/Second Bite/);
assert.match(first,/secret-hit/);
assert.equal(saved().top[0].roll,30);
assert.equal(saved().top[0].ep,saved().ep-123);
assert.equal(saved().found.vampire,1);
assert.match(app.get('coll').innerHTML,/Second Bite/);
assert.match(app.roll(121011),/10 → 11 → 12/);
for(const [n,id] of [[102564,'returnaddress'],[169,'closedcircuit'],[2178,'mutual'],[142857,'refx142857'],[3435,'munchausen'],[1210,'digitquine'],[1089,'reverseengineer']]){
 const html=app.roll(n);
 assert(html.includes('data-badge="'+id+'"')&&html.includes('secret-hit'),id);
}
for(const n of [169,55432,3434,125460,101,2178])app.roll(n);
const {top}=saved();
assert.equal(top.length,10);
assert(top.every((r,i)=>!i||top[i-1].ep>=r.ep));
assert.equal(top.filter(r=>r.n===125460).length,2);
assert(!JSON.stringify(top).includes('Cursed'));
data.set(key,JSON.stringify({...saved(),top:[null,{n:'bad'},...top]}));
app=load();
assert.match(app.get('records').innerHTML,/125460/);
app.roll(4321);
assert.deepEqual(saved().top,top);
app.get('reset').onclick();
assert.deepEqual(saved().top,[]);
assert.doesNotMatch(app.get('coll').innerHTML,/Second Bite|Reverse Engineer/);
console.log('Classic migration, discovery, Lab, record order, reload and reset passed');
