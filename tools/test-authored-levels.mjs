// Exercise the production authored chapter and its actual browser handlers in a simulated DOM.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {gameFromSource} from './rank-bootstrap.mjs';
const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8'),src=html.split('<script>').pop().split('</script>')[0],g=gameFromSource(html),badges=new Map(g.BADGES.map(b=>[b.id,b]));
const levels=Function(src.match(/const authoredLevels=(\[[\s\S]*?\n\]);/)[1].replace(/^/,'return '))();
assert.equal(levels.length,6);
assert.equal(new Set(levels.map(l=>l.id)).size,levels.length);
assert(levels.every(l=>l.hints.length===2&&l.hints.every(Boolean)));
for(const l of levels){
 const candidates=[];
 const walk=(s,i)=>{if(i===l.mask.length){candidates.push(Number(s));return}if(l.mask[i]==='?')for(let d=i?0:1;d<10;d++)walk(s+d,i+1);else walk(s+l.mask[i],i+1)};
 walk('',0);
 const valid=candidates.filter(n=>l.clues.every(id=>badges.get(id).fn(g.ctx(n))));
 if(!l.choices)assert.deepEqual(valid,[Number(l.answer)],l.id);
 else if(l.id==='forced-echo'){assert.equal(valid.length,9);assert.deepEqual(l.specimens.map(Number),valid);assert(valid.includes(1818));assert(!badges.get('pal').fn(g.ctx(1818)));assert(!badges.get('div7').fn(g.ctx(1818)));assert(valid.every(n=>badges.get('echo').fn(g.ctx(n))));assert(valid.some(n=>!badges.get('pal').fn(g.ctx(n))));assert(valid.some(n=>!badges.get('div7').fn(g.ctx(n))))}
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
open(0);get('levelInput').value='7';get('levelInput').oninput();assert.match(get('levelDigits').innerHTML,/filled-hole">7/);assert.match(get('levelDigits').innerHTML,/empty-hole">\?/);submit('00');assert.match(get('levelFeedback').textContent,/Not quite/);
get('levelHint').onclick();assert.equal(get('levelHintText').hidden,false);assert.equal(get('levelHint').disabled,false);const hint1=get('levelHintText').textContent;get('levelHint').onclick();assert.equal(get('levelHint').disabled,true);assert(get('levelHintText').textContent.length>hint1.length);
submit('78');assert.match(get('levelFeedback').textContent,/Correct/);
get('levelNext').onclick();submit('0099');assert.match(get('levelFeedback').textContent,/no leading zero/);
get('levelReveal').onclick();assert.match(get('levelFeedback').textContent,/not marked solved/);assert.equal(get('levelInput').value,'9900');
assert.deepEqual(JSON.parse(data.get(key+'-levels')).completed,['mirror-intro']);
get('levelRetry').onclick();submit('9900');assert.match(get('levelFeedback').textContent,/Correct/);
get('levelNext').onclick();submit('6363');assert.match(get('levelFeedback').textContent,/Correct/);
get('levelNext').onclick();choose('pal');assert.match(get('levelFeedback').textContent,/1818/);choose('div7');assert.match(get('levelFeedback').textContent,/1813/);choose('echo');assert.equal(get('levelSpecimenLabel').hidden,false);get('levelSpecimen').value='9090';get('levelSpecimen').onchange();assert.match(get('levelWitnesses').innerHTML,/Echo/);
get('levelNext').onclick();submit('6238');assert.match(get('levelFeedback').textContent,/Correct/);
get('levelNext').onclick();choose('no');assert.match(get('levelFeedback').textContent,/Correct/);
assert.equal(get('levelNext').disabled,true);
get('levelBack').onclick();assert.match(get('levelProgress').textContent,/5 \/ 5 levels solved · Bonus solved/);
get('gamesRandom').onclick();assert.equal(get('randomPanel').hidden,false);get('gamesLevels').onclick();assert.equal(get('levelPanel').hidden,false);
assert.equal(data.get(key),classic);assert.equal(data.get(key+'-activities'),random);
get=load();assert.match(get('levelProgress').textContent,/5 \/ 5 levels solved/);
get('reset').onclick();assert.deepEqual(JSON.parse(data.get(key+'-levels')).completed,[]);
assert.match(get('levelProgress').textContent,/0 \/ 5 levels solved/);
console.log('Verified all six authored levels exhaustively, UI navigation, valid/invalid inputs, hint/reveal/retry, save/reload/reset and Classic/random isolation.');
