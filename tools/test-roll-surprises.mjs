import fs from 'node:fs';
import assert from 'node:assert/strict';
import {gameFromSource} from './rank-bootstrap.mjs';
const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
const g=gameFromSource(html),echo=g.BADGES.find(b=>b.id==='binecho');
// Generate A121016 independently by concatenating whole unpadded blocks.
const periodic=new Set();
for(let width=1;2*width<=(g.N-1).toString(2).length;width++){
 const radix=2**width;
 for(let block=radix/2;block<radix;block++)
  for(let n=block*radix+block;n<g.N;n=n*radix+block)periodic.add(n);
}
const src=html.slice(html.indexOf('function wordCurse('),html.indexOf('function roll(){'));
const run=new Function('pending','ready','$','stopTimer','presentTier','render','flushAchievements','document','renderPercentiles',
 'let busy=true;'+src+';return {wordCurse,finishReveal}');
const el={},noop=()=>{},get=id=>el[id]??={querySelectorAll:()=>[]};
const {wordCurse}=run(null,true,get,noop,noop,noop,noop,{querySelectorAll:()=>[]},noop);
const triggers=[];
for(let n=0;n<g.N;n++){
 assert.equal(echo.fn({n}),periodic.has(n),'Binary Echo '+n);
 if(wordCurse(n))triggers.push(n);
}
assert.equal(periodic.size,g.PRECALC.binecho);
assert.deepEqual(triggers,[3434,55432]);
for(const n of [...triggers,34340,155432,554320,0]){
 const result=Object.freeze({html:'<p>normal</p>',total:123});
 let tier;
 run({n,result},true,get,noop,(_,v)=>{tier=v},noop,noop,{querySelectorAll:()=>[]},noop).finishReveal();
 assert.equal(tier,result.total);
 assert.equal(el.got.innerHTML,wordCurse(n)+result.html);
 if(!triggers.includes(n))continue;
 const card=wordCurse(n),phrase=card.match(/<strong>(.*?)<\/strong>/)[1];
 assert.equal(phrase.split(' ').map(w=>w.length).join(''),String(n));
 assert.match(card,/0 EP/);
 assert.doesNotMatch(card,/data-badge|class="new"/);
}
assert.equal(html.match(/wordCurse\(/g).length,2);
console.log('Verified Classic reveals, two triggers and '+periodic.size+' Binary Echo hits over '+g.N+' rolls');
