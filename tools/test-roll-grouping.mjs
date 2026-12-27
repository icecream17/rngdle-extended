// Compare the optimized presentation grouping, complete serialized results,
// and record update behavior to the original direct edge-search algorithm.
// Optional: pass the exact pre-optimization source and/or target source paths
// to compare a complete presentation-only optimization in isolation.
import fs from 'node:fs';
import assert from 'node:assert/strict';
const basePath=process.argv[2];
const candidatePath=process.argv[3]||new URL('../index.html',import.meta.url);
const read=p=>fs.readFileSync(p,'utf8');
const src=s=>s.split('<script>').pop().split('</script>')[0];
const key='rngdle+v3';
function load(html){
 const noop=()=>{},els={},writes={},get=id=>els[id]??=Object.assign({value:'',style:{setProperty:noop},dataset:{},classList:{add:noop,remove:noop},replaceChildren:noop,focus:noop,querySelectorAll:()=>[]},{});
 const originalGet=get;
 const doc={getElementById:id=>{const el=originalGet(id);if(!Object.hasOwn(el,'innerHTML')){let v;Object.defineProperty(el,'innerHTML',{get:()=>v,set:s=>{v=s;writes[id]=(writes[id]||0)+1}})}return el},querySelectorAll:()=>[],documentElement:get('root')};
 const win={addEventListener:noop,matchMedia:()=>({matches:true})},data=new Map(),local={getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v)},math=Object.create(Math);
 const script=src(html).replace('function rollPreview(', 'window.preview=rollPreview;window.state=()=>st;window.badges=BADGES;function rollPreview(');
 new Function('document','window','location','localStorage','Math','confirm','setTimeout','clearTimeout',script)(doc,win,{hash:''},local,math,()=>true,noop,noop);
 return {get,win,writes,roll:n=>{math.random=()=>(n+.5)/1e6;get('go').onclick();return get('got').innerHTML},saved:()=>JSON.parse(data.get(key)),data};
}
const current=read(candidatePath);
function reference(html){
 const replace=(old,next)=>{assert(html.includes(old),'Reference anchor absent: '+old);html=html.replace(old,next)};
 const first=html.indexOf('  // Build the active incoming edges once,');
 const end=html.indexOf('  // Keep the shortest earned path',first);
 assert(first>=0&&end>first,'Incoming graph anchor absent');
 html=html.slice(0,first)+
  '  const covers=(a,b)=>familyPrecedes(a,b,ep)||(SUPERSEDES[a.id]||[]).includes(b.id)||CONDITIONAL_SUPERSEDES.some(([u,v])=>a.id===u&&b.id===v)||WITNESS_SUPERSEDES.some(([u,v,test])=>a.id===u&&b.id===v&&test(x));\n'+html.slice(end);
 replace('for(const c of frontier)for(const a of incomingById.get(c.id))if(!toward.has(a))','for(const c of frontier)for(const a of hits)if(!toward.has(a)&&covers(a,c))');
 replace('incoming=suppressed.has(b.id)?incomingById.get(b.id):[]','incoming=suppressed.has(b.id)?hits.filter(a=>covers(a,b)):[]');
 replace('if(snapshot!==recordRenderSnapshot){renderRecords();recordRenderSnapshot=snapshot}','renderRecords()');
 replace('if(snapshot===achievementRenderSnapshot)return;','');
 return html;
}
const baseline=basePath?read(basePath):reference(current),old=load(baseline),now=load(current);
const examples=JSON.parse(current.match(/^const BADGE_EXAMPLES=(.*);$/m)[1]);
let state=314159;const rng=()=>((state=(1664525*state+1013904223)>>>0)%1000000);
const values=[...new Set([...Array.from({length:1000},(_,i)=>i),...Object.values(examples),...Array.from({length:2000},rng),0,1,999999,111111,987654,123456,999983,101010,200000])];
for(const n of values)assert.deepEqual(now.win.preview(n),old.win.preview(n),'Lab precise grouping '+n);
const rolls=[0,1,999999,111111,987654,123456,999983,101010,200000,...Array.from({length:190},rng),...Array.from({length:50},()=>123456)];
for(const n of rolls){
 assert.equal(now.roll(n),old.roll(n),'Classic precise grouping '+n);
 assert.deepEqual(now.saved(),old.saved(),'Save '+n);
}
assert(now.writes.records<old.writes.records/2,'Records should not rewrite when unchanged');
assert(now.writes.achievementList<old.writes.achievementList/2,'Achievements should not rewrite when unchanged');
console.log(values.length+' Lab and '+rolls.length+' Classic results identical including exact HTML, new markers, records, and saves.');
console.log('Records writes '+old.writes.records+' → '+now.writes.records+'; Achievement writes '+old.writes.achievementList+' → '+now.writes.achievementList);
