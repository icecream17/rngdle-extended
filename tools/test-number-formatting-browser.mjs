// Run the real app with browser locale preferences, not a mocked formatter.
// CHROMIUM_EXECUTABLE and PLAYWRIGHT_MODULE can override local Playwright.
import fs from 'node:fs';
import http from 'node:http';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {gameFromSource} from './rank-bootstrap.mjs';
import {unpackHist} from './rank-cache.mjs';
const require=createRequire(import.meta.url),{chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright'),root=new URL('../',import.meta.url);
const html=fs.readFileSync(new URL('index.html',root),'utf8'),g=gameFromSource(html);
const ep=Object.fromEntries(g.BADGES.map(b=>[b.id,g.epOf(g.PRECALC,b.id)])),cap=g.singleDigitCap(g.BADGES,ep);
const score=n=>{const x=g.ctx(n);return g.cappedTotal(n,g.score(g.BADGES.filter(b=>b.fn(x)),ep,x).total,cap)};
const version=Number(html.match(/const CALC_VERSION=(\d+);/)[1]);
const hist=unpackHist(JSON.parse(fs.readFileSync(new URL('percentiles-v'+version+'.json',root))).hist,0,Number.MAX_SAFE_INTEGER);
const commonRoll=fs.readFileSync(new URL('info.html',root),'utf8').match(/<td class="rarity common">[^<]+<\/td><td data-quantity>\d+<\/td><td>(\d+)<\/td>/)[1];
function frequencies(n){
 const total=score(n);let below=0,equal=0,above=0;
 for(const [value,count] of hist){if(value<total)below+=count;else if(value===total)equal+=count;else above+=count}
 return {below,equal,above};
}
const server=http.createServer((req,res)=>{
 const target=req.url.split('?')[0].slice(1)||'index.html';
 if(!/^(index\.html|info\.html|percentiles-v\d+\.json|ep-ties-v\d+\/\d+\.json)$/.test(target)){res.statusCode=404;return res.end()}
 res.setHeader('Content-Type',target.endsWith('html')?'text/html':'application/json');res.end(fs.readFileSync(new URL(target,root)));
});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));const url='http://127.0.0.1:'+server.address().port+'/',key='rngdle+v3';
const secretIds=new Set([...html.match(/const secretIds=new Set\((\[[^\n]+\])\)/)[1].matchAll(/'([^']+)'/g)].map(m=>m[1]));
const ordinary=g.BADGES.filter(b=>!secretIds.has(b.id)),initialFound=Object.fromEntries(ordinary.slice(0,199).map(b=>[b.id,1]));
const initial={rolls:999,ep:99999999,found:initialFound,top:[],bottom:[],topStart:999,lowStart:999};
const geometry=page=>page.evaluate(()=>{
 const rect=e=>{const r=e.getBoundingClientRect();return [r.x,r.y,r.width,r.height]};
 const cards=[...document.querySelectorAll('.stats .stat')], values=cards.map(c=>c.querySelector('b'));
 return {stats:rect(document.querySelector('.stats')),roll:rect(document.querySelector('.roll')),fits:document.documentElement.scrollWidth<=innerWidth+1&&values.every(v=>v.scrollWidth<=v.clientWidth+1),single:values.every(v=>{const r=document.createRange();r.selectNodeContents(v);const rects=[...r.getClientRects()];return rects.length>0&&rects.every(q=>Math.abs(q.y-rects[0].y)<1)})};
});
let browser;
try{
 for(const [locale,width,colorScheme] of [['en-US',320,'dark'],['de-DE',320,'light'],['fr-FR',320,'dark'],['hi-IN',390,'light'],['ar-EG',320,'dark'],['de-DE',1000,'dark']]){
  browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_EXECUTABLE,args:['--no-sandbox','--disable-dev-shm-usage','--no-zygote','--single-process']});
  const page=await browser.newPage({locale,viewport:{width,height:800},colorScheme,reducedMotion:'reduce'}),errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.addInitScript(({key,initial})=>{if(!localStorage.getItem(key))localStorage.setItem(key,JSON.stringify(initial))},{key,initial});
  await page.goto(url);await page.waitForFunction(()=>!document.querySelector('#go').disabled);
  const format=await page.evaluate(()=>({locale:Intl.NumberFormat().resolvedOptions().locale,number:new Intl.NumberFormat().format(123456),ratio:new Intl.NumberFormat(undefined,{style:'percent',maximumFractionDigits:4}).format(.000001)}));
  const num=new Intl.NumberFormat(locale),pct=new Intl.NumberFormat(locale,{style:'percent',maximumFractionDigits:4});
  assert.equal(format.number,num.format(123456),locale);assert.equal(format.ratio,pct.format(.000001),locale);
  assert.deepEqual(await page.locator('.stats .stat b').allTextContents(),[num.format(initial.ep),num.format(initial.rolls),num.format(199)+' / '+num.format(ordinary.length)]);
  const before=await geometry(page);assert(before.fits&&before.single,locale+' stats overflow');
  const readSave=()=>page.evaluate(key=>localStorage.getItem(key),key),original=await readSave();
  assert.deepEqual(JSON.parse(original),initial);
  const lab=async input=>{await page.locator('[data-page=lab]').click();await page.locator('#testNumber').fill(input);await page.locator('#testForm button[type=submit]').click()};
  await lab(num.format(123456));await page.waitForFunction(()=>document.querySelector('#labNumber')?.textContent==='123456');assert.equal(await page.locator('#testNumber').inputValue(),'123456');assert(page.url().endsWith('#lab/123456'));
  await lab(num.format(1.234));assert((await page.locator('#testStatus').textContent()).includes('Enter an integer'));
  await lab('402129');await page.waitForFunction(()=>document.querySelector('#labNumber')?.textContent==='402129');
  const evidence=await page.locator('#testResults [data-badge=census]').textContent();
  assert(evidence.includes('Exactly 402129 of the one million possible rolls')&&evidence.includes(num.format(2777778)),evidence);
  await page.locator('[data-page=settings]').click();await page.locator('#oddsFormat').selectOption('percent');
  await lab('999999');await page.waitForFunction(()=>document.querySelector('#labNumber')?.textContent==='999999');
  assert.equal(await page.locator('#testResults [data-odds=maximum]').textContent(),pct.format(.000001),locale);
  const {below,equal,above}=frequencies(999999),rank=pct.format(Math.min(below+equal,above+equal)/1e6);
  await page.waitForFunction(()=>document.querySelector('#testResults .percentile table'));
  assert((await page.locator('#testResults .percentile strong').first().textContent()).includes(rank),locale);
  assert.deepEqual(await page.locator('#testResults .percentile td').allTextContents(),[below,equal,above].map(v=>num.format(v)));
  assert.equal(await readSave(),original);
  await page.locator('[data-page=classic]').click();
  const n=750604;await page.evaluate(n=>{Math.random=()=>(n+.5)/1e6;document.querySelector('#revealSpeed').value='instant'},n);await page.locator('#go').click();
  await page.waitForFunction(n=>document.querySelector('#num').textContent===String(n),n);
  const save=JSON.parse(await readSave());assert.equal(save.rolls,1000);assert.equal(save.ep,initial.ep+score(n));assert.equal(save.found.census,(initialFound.census||0)+1);
  const after=await geometry(page);assert(after.fits&&after.single,locale+' post-roll stats overflow');assert.deepEqual(after.stats,before.stats);assert.equal(after.roll[1],before.roll[1]);
  assert.deepEqual(await page.locator('.stats .stat b').allTextContents(),[num.format(save.ep),num.format(save.rolls),num.format(ordinary.filter(b=>save.found[b.id]).length)+' / '+num.format(ordinary.length)]);
  const larger={...save,ep:98765432109,rolls:1234567};await page.evaluate(({key,larger})=>localStorage.setItem(key,JSON.stringify(larger)),{key,larger});await page.reload();await page.waitForFunction(()=>!document.querySelector('#go').disabled);
  const big=await geometry(page);assert(big.fits&&big.single,locale+' larger stats overflow');assert.deepEqual(big.stats,before.stats);assert.deepEqual(await page.locator('.stats .stat b').allTextContents().then(a=>a.slice(0,2)),[num.format(larger.ep),num.format(larger.rolls)]);
  await page.goto(url+'info.html');assert.equal(await page.locator('tbody tr').nth(1).locator('td').nth(1).textContent(),num.format(g.CUTS[0]+1));assert.equal(await page.locator('tbody tr').nth(1).locator('td').nth(2).textContent(),commonRoll);
  assert.deepEqual(errors,[]);console.log(locale,width,colorScheme,'localized exact stats and odds, ASCII rolls, strict Lab, Census, percentile and Info, no layout shift/save drift');
  await browser.close();browser=null;
 }
}finally{await browser?.close();server.close()}
