// Exercise the production authored chapter and its actual browser handlers in a simulated DOM.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {gameFromSource} from './rank-bootstrap.mjs';
const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8'),src=html.split('<script>').pop().split('</script>')[0],g=gameFromSource(html),badges=new Map(g.BADGES.map(b=>[b.id,b]));
const levels=Function(src.match(/const authoredLevels=(\[[\s\S]*?\n\]);/)[1].replace(/^/,'return '))();
assert.equal(levels.length,11);
const reachableExpected={
 'swap-sequence':{min:1,goals:{'1234':1}},'swap-balance':{min:2,goals:{'1524':2,'2415':2}},
 'swap-protected-pairs':{min:2,goals:{'182736':2}},'swap-two-routes':{min:5,goals:{'746352':5,'473625':6}}
};
function adjacent(s,i){if(s[i]===s[i+1])return null;const t=s.slice(0,i)+s[i+1]+s[i]+s.slice(i+2);return t[0]==='0'?null:t}
const qualifies=(s,ids)=>ids.every(id=>badges.get(id).fn(g.ctx(Number(s))));
for(const l of levels.filter(l=>l.swap)){
 const keep=l.swap.keep||[],dist=new Map([[l.mask,0]]),queue=[l.mask],goals={};assert(qualifies(l.mask,keep));
 assert(!qualifies(l.mask,l.clues));
 for(const s of queue){const d=dist.get(s);if(qualifies(s,l.clues))goals[s]=d;if(d===l.swap.budget)continue;
  for(let i=0;i<s.length-1;i++){const t=adjacent(s,i);if(t&&!dist.has(t)&&qualifies(t,keep)){dist.set(t,d+1);queue.push(t)}}
 }
 assert.deepEqual(goals,reachableExpected[l.id].goals,l.id);
 assert.equal(Math.min(...Object.values(goals)),reachableExpected[l.id].min,l.id);
 let n=l.mask;for(const i of l.swap.route){n=adjacent(n,i);assert(n&&qualifies(n,keep));}assert.equal(n,l.answer);assert(qualifies(n,l.clues));assert(l.swap.route.length<=l.swap.budget);
}
const finale=levels.find(l=>l.id==='swap-two-routes');
const permutations=s=>s.length===1?[s]:[...s].flatMap((c,i)=>permutations(s.slice(0,i)+s.slice(i+1)).map(t=>c+t));
const crossings=t=>[...finale.mask].reduce((k,c,i)=>k+[...finale.mask.slice(i+1)].filter(d=>t.indexOf(c)>t.indexOf(d)).length,0);
assert.deepEqual(Object.fromEntries(permutations(finale.mask).filter(s=>qualifies(s,finale.clues)).map(s=>[s,crossings(s)])),{'746352':5,'473625':6,'526374':9,'253647':10});
// Check the general alternating-sum argument on every four-digit Eleven,
// not just the illustrated specimen.
for(let n=1000;n<10000;n++)if(qualifies(String(n),['div11']))for(let i=0;i<3;i++){const t=adjacent(String(n),i);if(t)assert(!qualifies(t,['div11']),t);}

for(const l of levels.filter(l=>!l.chapter)){
 const candidates=[];
 const walk=(s,i)=>{if(i===l.mask.length){candidates.push(Number(s));return}if(l.mask[i]==='?')for(let d=i?0:1;d<10;d++)walk(s+d,i+1);else walk(s+l.mask[i],i+1)};
 walk('',0);
 const valid=candidates.filter(n=>l.clues.every(id=>badges.get(id).fn(g.ctx(n))));
 if(!l.choices)assert.deepEqual(valid,[Number(l.answer)],l.id);
 else if(l.id==='forced-echo'){assert.equal(valid.length,9);assert(valid.every(n=>badges.get('echo').fn(g.ctx(n))));assert(valid.some(n=>!badges.get('pal').fn(g.ctx(n))));assert(valid.some(n=>!badges.get('div7').fn(g.ctx(n))))}
 else assert.equal(valid.length,0);
}
const key='rngdle+v3',data=new Map([[key,JSON.stringify({rolls:3,ep:40,found:{even:2}})]]);
const noop=()=>{},storage={getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v)};
function load(){
 const el={},get=id=>el[id]??={value:'',style:{setProperty:noop},dataset:{},classList:{add:noop,remove:noop},replaceChildren:noop,focus:noop,querySelectorAll:()=>[],setAttribute:noop};
 const doc={getElementById:get,querySelectorAll:()=>[],documentElement:get('root')};
 new Function('document','window','location','localStorage','Math','confirm','setTimeout','clearTimeout',src)(doc,{addEventListener:noop,matchMedia:()=>({matches:true})},{hash:'#games'},storage,Math,()=>true,noop,noop);
 return get;
}
let get=load(),classic=data.get(key),random=data.get(key+'-activities');
assert.equal(get('levelSelect').hidden,false);
assert.equal(get('randomPanel').hidden,true);
const open=i=>get('levelList').onclick({target:{closest:()=>({dataset:{level:String(i)}})}});
const submit=s=>{get('levelInput').value=s;get('levelForm').onsubmit({preventDefault:noop})};
const choose=id=>get('levelChoices').onclick({target:{closest:()=>({dataset:{choice:id}})}});
open(0);submit('00');assert.match(get('levelFeedback').textContent,/Not quite/);
get('levelHint').onclick();assert.equal(get('levelHintText').hidden,false);
submit('78');assert.match(get('levelFeedback').textContent,/Correct/);
get('levelNext').onclick();submit('0099');assert.match(get('levelFeedback').textContent,/no leading zero/);
get('levelReveal').onclick();assert.match(get('levelFeedback').textContent,/not marked solved/);
assert.deepEqual(JSON.parse(data.get(key+'-levels')).completed,['mirror-intro']);
get('levelRetry').onclick();submit('9900');assert.match(get('levelFeedback').textContent,/Correct/);
get('levelNext').onclick();submit('6363');assert.match(get('levelFeedback').textContent,/Correct/);
get('levelNext').onclick();choose('pal');assert.match(get('levelFeedback').textContent,/Not quite/);choose('echo');
get('levelNext').onclick();submit('6238');assert.match(get('levelFeedback').textContent,/Correct/);
get('levelNext').onclick();choose('no');assert.match(get('levelFeedback').textContent,/Correct/);
assert.equal(get('levelNext').disabled,true);
get('levelBack').onclick();assert.match(get('levelProgress').textContent,/5 \/ 10 levels solved · Bonus solved/);
get('gamesRandom').onclick();assert.equal(get('randomPanel').hidden,false);get('gamesLevels').onclick();assert.equal(get('levelPanel').hidden,false);
assert.equal(data.get(key),classic);assert.equal(data.get(key+'-activities'),random);
// The second chapter is unlocked even without chapter 1; its navigation stays local.
const swap=i=>get('levelSwapButtons').onclick({target:{closest:()=>({dataset:{swap:String(i)}})}});
open(6);assert.equal(get('levelPrev').disabled,true);assert.equal(get('levelForm').hidden,true);assert.equal(get('levelSwapPanel').hidden,false);
swap(0);assert.match(get('levelFeedback').textContent,/Out of swaps/);get('levelUndo').onclick();assert.match(get('levelMoveCount').textContent,/0 \/ 1/);swap(1);assert.match(get('levelFeedback').textContent,/Correct/);
get('levelNext').onclick();swap(0);swap(1);assert.match(get('levelFeedback').textContent,/Correct/);assert.match(get('levelSwapPath').textContent,/2415/);
get('levelNext').onclick();choose('yes');assert.match(get('levelFeedback').textContent,/Not quite/);choose('no');
get('levelNext').onclick();swap(1);assert.match(get('levelMoveCount').textContent,/0 \/ 2/);swap(4);swap(0);assert.match(get('levelFeedback').textContent,/Correct/);
get('levelNext').onclick();get('levelReveal').onclick();assert.match(get('levelFeedback').textContent,/not marked solved/);assert.match(get('levelSwapPath').textContent,/746352/);
get('levelRetry').onclick();swap(1);swap(0);swap(4);swap(3);swap(2);swap(3);assert.match(get('levelFeedback').textContent,/Correct/);assert.match(get('levelSwapPath').textContent,/473625/);
assert.equal(get('levelNext').disabled,true);get('levelContinue').onclick();assert.match(get('levelProgress').textContent,/10 \/ 10 levels solved/);
assert.equal(data.get(key),classic);assert.equal(data.get(key+'-activities'),random);
get=load();assert.match(get('levelProgress').textContent,/10 \/ 10 levels solved/);
get('reset').onclick();assert.deepEqual(JSON.parse(data.get(key+'-levels')).completed,[]);
assert.match(get('levelProgress').textContent,/0 \/ 10 levels solved/);
console.log('Verified eleven authored challenges exhaustively, UI navigation, valid/invalid inputs, hint/reveal/retry, save/reload/reset and Classic/random isolation.');
