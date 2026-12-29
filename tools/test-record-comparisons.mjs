// Exercise the actual recordPlacement function independently of the RNG.
import fs from 'node:fs';
import assert from 'node:assert/strict';
const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8'),source=html.split('<script>').pop().split('</script>')[0],version=Number(html.match(/const CALC_VERSION=(\d+);/)[1]),key='rngdle+v3';
const data=new Map(),noop=()=>{},storage={getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v),removeItem:k=>data.delete(k)},el={},get=id=>el[id]??={value:'',style:{setProperty:noop},dataset:{},classList:{add:noop,remove:noop},replaceChildren:noop,focus:noop,querySelectorAll:()=>[]};
const doc={getElementById:get,querySelectorAll:()=>[],documentElement:get('root')},win={addEventListener:noop,matchMedia:()=>({matches:true})};
new Function('document','window','location','localStorage','Math','confirm','setTimeout','clearTimeout',source.replace('function recordPlacement(entry){','window.testPlacement=(entry,state)=>{st=state;return recordPlacement(entry)};function recordPlacement(entry){'))(doc,win,{hash:''},storage,Math,()=>true,noop,noop);
const record=(ep,roll)=>({n:roll,ep,roll,version,tier:1});
for(const {low,values,ep,place,title,detail} of [
 {low:false,values:[20,18,16,14,12,10,8,6,4,2],ep:15,place:4,title:'4th best EP',detail:'+1 EP vs previous #4'},
 {low:true,values:[1,2,3,4,5,6,7,9,10,11],ep:8,place:8,title:'8th lowest EP',detail:'−1 EP vs previous #8'},
 {low:true,values:[0,0,2,3,4,5,6,7,8,9],ep:0,place:3,title:'3rd lowest EP',detail:'−2 EP vs previous #3'},
 {low:false,values:[12,12,10,10,8,8,6,6,4,4],ep:12,place:3,title:'3rd best EP',detail:'+2 EP vs previous #3'},
 {low:false,values:[100,90,80,70,60,50,40,30,20,10],ep:200,place:1,title:'New personal best!',detail:'Previous record stood for 149 rolls.'},
 {low:true,values:[10,20,30,40,50,60,70,80,90,100],ep:0,place:1,title:'New personal worst!',detail:'Previous record stood for 149 rolls.'},
 ]) {
 const list=values.map((v,i)=>record(v,i+1)),state={rolls:149,ep:0,found:{},top:low?[]:list,bottom:low?list:[],topStart:0,lowStart:0};
 const notice=win.testPlacement(record(ep,150),state);
 assert(notice.includes(title+'<small>'+detail+'</small>'));
 const prev=values[place-1],max=Math.max(ep,prev);
 assert.deepEqual([...notice.matchAll(/--bar-width:([^"]+)/g)].map(m=>m[1]),[100*prev/max+'%',100*ep/max+'%']);
 assert.equal(state[low?'bottom':'top'][place-1].roll,150);
 assert.equal(state[low?'bottom':'top'].length,10);
 assert(notice.includes('Previous')&&notice.includes('New'));
 }
 // Ties cannot generate an eligible equal-score placement under current stable
 // ordinal ordering (later ties follow all old equal entries). All-zero records
 // similarly cannot yield an eligible placement; normal silence is preserved.
 const allZero=Array.from({length:10},(_,i)=>record(0,i+1));
 const zeroState={top:allZero,bottom:allZero,topStart:0,lowStart:0};
 assert.equal(win.testPlacement(record(0,150),zeroState),'');
 assert.equal(win.testPlacement(record(0,99),{top:[],bottom:allZero,topStart:0,lowStart:0}),'');
 console.log('Placement notices use previous same-place and new credited EP, preserve rank/title/detail, and handle zero/ties/thresholds.');
