// Verify new v61 predicates against separate complete enumerations and the
// published/verified witness data; test actual payout and simulated UI handlers.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {gameFromSource} from './rank-bootstrap.mjs';
const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8'),g=gameFromSource(html);
const byId=new Map(g.BADGES.map(b=>[b.id,b])),b=id=>byId.get(id);
const data=JSON.parse(fs.readFileSync(new URL('../docs/orderly-friedman-numbers.json',import.meta.url),'utf8'));
const ns=new Set(data.numbers);
const expectedDouble=s=>{
 const seen=[];
 for(let i=1;i<s.length-1;i++)for(let j=i+1;j<s.length;j++){
  const parts=[s.slice(0,i),s.slice(i,j),s.slice(j)];if(parts.some(t=>t.startsWith('0')))continue;
  const [a,c,d]=parts.map(Number),possible=[a+c===d,a-c===d,a>1&&c>1&&a*c===d,c>1&&d>1&&a===c*d];
  for(let o=0;o<4;o++)if(possible[o]){if(seen.some(([u,v,k])=>(u!==i||v!==j)&&k!==o))return true;seen.push([i,j,o]);}
 }return false
};
const ep=Object.fromEntries(g.BADGES.map(b=>[b.id,g.epOf(g.PRECALC,b.id)]));
let d=0,i=0,f=0,a=0,shift=0,hom=0;
const secretN=Number(html.match(/const ALTER_EGO_EXPRESSION_WITNESSES=\{'(\d+)'/)[1]);
assert(ns.has(secretN));
for(let n=0;n<g.N;n++){
 const x=g.ctx(n),s=x.s,h=s.length/2,dr=expectedDouble(s),ie=s.length>=4&&Number.isInteger(h)&&new Set([...s.slice(0,h)].map((v,j)=>+v+ +s[h+j])).size===1;
 assert.equal(!!b('doublereading').fn(x),dr);assert.equal(!!b('invertedecho').fn(x),ie);
 assert.equal(!!b('selfexpression').fn(x),ns.has(n));assert.equal(!!b('alterego').fn(x),n===secretN);
 if(dr){d++;assert(b('equation').fn(x));const score=g.score(g.BADGES.filter(t=>t.fn(x)),ep,x);assert(score.suppressed.has('equation'))}
 if(ie){i++;if(b('pitchshiftecho').fn(x)){shift++;assert(g.score(g.BADGES.filter(t=>t.fn(x)),ep,x).suppressed.has('invertedecho'))}if(b('homog').fn(x)){hom++;assert(g.score(g.BADGES.filter(t=>t.fn(x)),ep,x).suppressed.has('invertedecho'))}}
 if(ns.has(n))f++;if(n===secretN){a++;const score=g.score(g.BADGES.filter(t=>t.fn(x)),ep,x);assert(score.suppressed.has('selfexpression'));}
}
assert.deepEqual([d,i,f,a,shift,hom],[32,5280,648,1,162,18]);
console.log('All four memberships, family overlaps, conditional and strict coverage passed exhaustive verification.');
const src=html.split('<script>').pop().split('</script>')[0],key='rngdle+v3',save=new Map(),noop=()=>{},storage={getItem:k=>save.get(k)??null,setItem:(k,v)=>save.set(k,v)};
const el={},get=id=>el[id]??={value:'',style:{setProperty:noop},dataset:{},classList:{add:noop,remove:noop},replaceChildren:noop,focus:noop,querySelectorAll:()=>[]};
const doc={getElementById:get,querySelectorAll:()=>[],documentElement:get('root')},win={addEventListener:noop,matchMedia:()=>({matches:true})},math=Object.create(Math);
new Function('document','window','location','localStorage','Math','confirm','setTimeout','clearTimeout',src.replace('function showPage(', 'window.navigate=page=>showPage(page);function showPage(').replace('function evidenceHTML(', 'window.badgeEvidenceHTML=(id,n)=>evidenceHTML(BADGES.find(b=>b.id===id),ctx(n));function evidenceHTML('))(doc,win,{hash:''},storage,math,()=>true,noop,noop);
win.navigate('collection');assert.doesNotMatch(get('coll').innerHTML,/Alter Ego/);
assert.match(win.badgeEvidenceHTML('doublereading',32266),/Alternative split/);
assert.match(win.badgeEvidenceHTML('invertedecho',473859),/12/);
assert.match(win.badgeEvidenceHTML('selfexpression',343),/evterm/);
// Unary signs are adjacent to their operand; binary subtraction remains spaced.
const detail=n=>win.badgeEvidenceHTML('selfexpression',n).match(/<div class="evdetail">(.*?)<\/div>/)[1].replace(/<[^>]+>/g,'');
assert.equal(detail(127),'−1 + 2^7 = 127');
assert.equal(detail(3864),'3 × (−8 + 6^4) = 3864');
assert.equal(detail(24576),'(2 ÷ 4)^(−5 − 7) × 6 = 24576');
assert.equal(detail(2737),'(2 × 7)^3 − 7 = 2737');

assert.match(win.badgeEvidenceHTML('alterego',secretN),/Alternative:/);
get('testNumber').value=String(secretN);get('testForm').onsubmit({preventDefault:noop});
win.navigate('collection');assert.doesNotMatch(get('coll').innerHTML,/Alter Ego/);assert.doesNotMatch(get('testResults').innerHTML,/secret-hit/);
win.navigate('classic');math.random=()=>(secretN+.5)/1e6;get('go').onclick();
assert.match(get('got').innerHTML,/Alter Ego/);assert.match(get('got').innerHTML,/secret-hit/);
win.navigate('collection');assert.match(get('coll').innerHTML,/Alter Ego/);
assert.equal(JSON.parse(save.get(key)).found.selfexpression,1);
assert.equal(JSON.parse(save.get(key)).found.alterego,1);
console.log('New witnesses and secret discovery, scoring and Lab/Collection separation passed simulated UI.');
