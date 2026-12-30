// Real Chromium checks for exact, stable responsive Classic stats.
// CHROMIUM_EXECUTABLE=/path/to/chromium PLAYWRIGHT_MODULE=/path/to/playwright node tools/test-mobile-stats-browser.mjs
import fs from 'node:fs';
import http from 'node:http';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {gameFromSource} from './rank-bootstrap.mjs';
const require=createRequire(import.meta.url),{chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const root=new URL('../',import.meta.url),html=fs.readFileSync(new URL('index.html',root),'utf8');
const baseline=process.env.BASELINE_HTML&&fs.readFileSync(process.env.BASELINE_HTML,'utf8');
const game=gameFromSource(html),weights=Object.fromEntries(game.BADGES.map(b=>[b.id,game.epOf(game.PRECALC,b.id)]));
const cap=game.singleDigitCap(game.BADGES,weights),roll=123456,ctx=game.ctx(roll),earned=game.BADGES.filter(b=>b.fn(ctx));
const rollEp=game.cappedTotal(roll,game.score(earned,weights,ctx).total,cap);
const secretIds=new Set([...html.match(/const secretIds=new Set\((\[[^\n]+\])\)/)[1].matchAll(/'([^']+)'/g)].map(m=>m[1]));
const ordinary=game.BADGES.filter(b=>!secretIds.has(b.id)),key='rngdle+v3';
const initialFound=Object.fromEntries(ordinary.slice(0,199).map(b=>[b.id,1]));
const server=http.createServer((req,res)=>{const p=req.url?.split('?')[0];if(p==='/'||p==='/baseline'){res.setHeader('Content-Type','text/html');res.end(p==='/baseline'?baseline:html)}else if(/^\/percentiles-v\d+\.json$/.test(p)){res.setHeader('Content-Type','application/json');res.end(fs.readFileSync(new URL(p.slice(1),root)))}else{res.statusCode=404;res.end()}});
await new Promise(ok=>server.listen(0,'127.0.0.1',ok));const url='http://127.0.0.1:'+server.address().port;
const stats=async page=>page.evaluate(()=>{
 const cards=[...document.querySelectorAll('.stats .stat')], values=cards.map(c=>c.querySelector('b'));
 const bbox=e=>{let r=e.getBoundingClientRect();return{x:r.x,y:r.y,w:r.width,h:r.height,right:r.right,bottom:r.bottom}};
 return{doc:document.documentElement.scrollWidth,viewport:innerWidth,header:bbox(document.querySelector('.stats')),roll:bbox(document.querySelector('.roll')),cards:cards.map(bbox),values:values.map(e=>{
  const range=document.createRange();range.selectNodeContents(e);const textRects=Array.from(range.getClientRects(),r=>({x:r.x,y:r.y,right:r.right,bottom:r.bottom}));return{text:e.textContent,rect:bbox(e),textRects,scroll:e.scrollWidth,client:e.clientWidth}})};
});
const checkFits=m=>{
 assert(m.doc<=m.viewport+1,`Document overflow ${m.doc} > ${m.viewport}`);
 for(const [i,v] of m.values.entries()){
  const c=m.cards[i];assert(c.x>=-1&&c.right<=m.viewport+1,`Card ${i} exits viewport`);
  assert(v.scroll<=v.client+1,`Value ${i} overflows element: ${v.scroll}/${v.client}`);
  assert(v.textRects.every(r=>r.x>=c.x-1&&r.right<=c.right+1&&r.y>=c.y-1&&r.bottom<=c.bottom+1),`Value ${i} exits card`);
 }
};
const sameLayout=(a,b)=>{assert.deepEqual(a.header,b.header,'stats header shifted');assert.equal(a.roll.y,b.roll.y,'roll panel top shifted');assert.deepEqual(a.cards,b.cards,'stats cards shifted')};
const fmt=n=>n.toLocaleString('en-US');
let browser;
try{
 for(const [width,colorScheme] of [[320,'dark'],[320,'light'],[360,'dark'],[360,'light'],[390,'dark'],[390,'light'],[1000,'light']]){
  browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_EXECUTABLE,args:['--no-sandbox','--disable-dev-shm-usage','--no-zygote','--single-process']});
  const page=await browser.newPage({viewport:{width,height:800},colorScheme,reducedMotion:'reduce'}),errors=[];page.on('pageerror',e=>errors.push(e.message));
  const initial={rolls:999,ep:99999999,found:initialFound,top:[],bottom:[],topStart:999,lowStart:999};
  const raw=JSON.stringify(initial);await page.addInitScript(({key,raw})=>{if(!localStorage.getItem(key))localStorage.setItem(key,raw)},{key,raw});
  if(baseline){await page.goto(url+'/baseline');await page.waitForFunction(()=>!document.querySelector('#go').disabled);const old=await stats(page);console.log('baseline',width,colorScheme,'doc',old.doc,'cards',old.cards.map(c=>[Math.round(c.w),Math.round(c.right)]),'header',old.header.h);if(process.env.SCREENSHOT_PREFIX&&width===320&&colorScheme==='dark')await page.locator('.stats').screenshot({path:process.env.SCREENSHOT_PREFIX+'-before.png'});}
  await page.goto(url);await page.waitForFunction(()=>!document.querySelector('#go').disabled);let m=await stats(page);checkFits(m);
  assert.deepEqual(m.values.map(v=>v.text),[fmt(initial.ep),fmt(initial.rolls),`199 / ${ordinary.length}`]);
  assert(m.values.every(v=>v.textRects.length===1),'Reported values should fit on one line');
  assert.equal(await page.evaluate(key=>localStorage.getItem(key),key),raw); // loading does not mutate isolated save
  if(process.env.SCREENSHOT_PREFIX&&[320,1000].includes(width))await page.locator('.stats').screenshot({path:process.env.SCREENSHOT_PREFIX+'-'+width+'-'+colorScheme+'.png'});
  await page.evaluate(n=>{Math.random=()=>(n+.5)/1e6;document.querySelector('#revealSpeed').value='instant'},roll);await page.locator('#go').click();
  const after=await stats(page);checkFits(after);sameLayout(m,after);
  const save=JSON.parse(await page.evaluate(key=>localStorage.getItem(key),key));assert.equal(save.rolls,1000);assert.equal(save.ep,initial.ep+rollEp);
  const expectedFound={...initialFound};for(const badge of earned)expectedFound[badge.id]=(expectedFound[badge.id]||0)+1;
  assert.deepEqual(save.found,expectedFound);assert.equal(after.values[0].text,fmt(save.ep));assert.equal(after.values[1].text,'1,000');assert.equal(after.values[2].text,`${ordinary.filter(b=>expectedFound[b.id]).length} / ${ordinary.length}`);
  // Reload with a much larger but valid accumulated total; no abbreviations or value-dependent layout change for plausible counts.
  const large={...save,ep:98765432109,rolls:1234567};await page.evaluate(({key,large})=>localStorage.setItem(key,JSON.stringify(large)),{key,large});await page.reload();await page.waitForFunction(()=>!document.querySelector('#go').disabled);
  const bigger=await stats(page);checkFits(bigger);sameLayout(m,bigger);assert.deepEqual(bigger.values.map(v=>v.text).slice(0,2),[fmt(large.ep),fmt(large.rolls)]);assert(bigger.values.every(v=>v.textRects.length===1));
  // Extreme safe integers may wrap, but never disappear, overlap or push out of the viewport.
  const extreme={...save,ep:Number.MAX_SAFE_INTEGER,rolls:Number.MAX_SAFE_INTEGER};await page.evaluate(({key,extreme})=>localStorage.setItem(key,JSON.stringify(extreme)),{key,extreme});await page.reload();await page.waitForFunction(()=>!document.querySelector('#go').disabled);
  const max=await stats(page);checkFits(max);assert.deepEqual(max.values.map(v=>v.text).slice(0,2),[fmt(extreme.ep),fmt(extreme.rolls)]);assert.deepEqual(errors,[]);
  console.log('fixed',width,colorScheme,'doc',m.doc,'cards',m.cards.map(c=>[Math.round(c.w),Math.round(c.right)]),'header',m.header.h,'roll EP',rollEp,'exact/save/layout OK; extreme height',max.header.h);
  await browser.close();browser=null;
 }
}finally{await browser?.close();server.close()}
