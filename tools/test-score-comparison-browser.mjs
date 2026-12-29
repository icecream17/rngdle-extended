// Real-browser verification. CHROMIUM_EXECUTABLE=/path/to/chromium
// PLAYWRIGHT_MODULE=/path/to/playwright node tools/test-score-comparison-browser.mjs
import fs from 'node:fs';
import http from 'node:http';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {unpackHist} from './rank-cache.mjs';
import {gameFromSource} from './rank-bootstrap.mjs';
const require=createRequire(import.meta.url),{chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const root=new URL('../',import.meta.url),html=fs.readFileSync(new URL('index.html',root),'utf8');
const version=Number(html.match(/const CALC_VERSION=(\d+);/)[1]);
const game=gameFromSource(html),weights=Object.fromEntries(game.BADGES.map(b=>[b.id,game.epOf(game.PRECALC,b.id)])),cap=game.singleDigitCap(game.BADGES,weights);
const currentScore=n=>{const x=game.ctx(n);return game.cappedTotal(n,game.score(game.BADGES.filter(b=>b.fn(x)),weights,x).total,cap)};
const histogram=JSON.parse(fs.readFileSync(new URL('percentiles-v'+version+'.json',root),'utf8'));
const alphabet='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
let below=0,example;
for(const [ep,count] of unpackHist(histogram.hist,0,Number.MAX_SAFE_INTEGER)){
 if(count>100&&ep>6000&&ep<20000){const bucket=Math.floor(below/100000),lookup=JSON.parse(fs.readFileSync(new URL('ep-ties-v'+version+'/'+bucket+'.json',root),'utf8'));let n=-1,m=1;const list=[];for(const c of lookup.groups[ep.toString(36)]){const d=alphabet.indexOf(c);n+=d%32*m;if(d>=32)m*=32;else{list.push(n);m=1}}example={ep,count,bucket,n:list[0],other:list.slice(1)};break}below+=count
}
assert(example);
const server=http.createServer((req,res)=>{
 const p=req.url?.split('?')[0];
 if(p==='/'){res.setHeader('Content-Type','text/html');res.end(html)}
 else if(p==='/percentiles-v'+version+'.json'||new RegExp('^/ep-ties-v'+version+'/[0-9]+\\.json$').test(p)){res.setHeader('Content-Type','application/json');res.end(fs.readFileSync(new URL(p.slice(1),root)))}
 else{res.statusCode=404;res.end()}
});
await new Promise(ok=>server.listen(0,'127.0.0.1',ok));
const url='http://127.0.0.1:'+server.address().port+'/',key='rngdle+v3';
let browser;
const saved=page=>page.evaluate(k=>localStorage.getItem(k),key);
const nav=(page,id)=>page.locator('[data-page="'+id+'"]').click();
const fits=page=>page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1);
async function historicalFlow(width,colorScheme){
 const page=await browser.newPage({viewport:{width,height:800},colorScheme,reducedMotion:'reduce'}),errors=[];
 const n=4321,ep=currentScore(n),records=Array.from({length:10},(_,i)=>({n:i+1,ep:ep-7+i,roll:i+1,tier:0,version:version-1}));
 const top=records.map((r,i)=>({...r,ep:ep+100-i})),bottom=records;
 const raw=JSON.stringify({rolls:150,ep:1234567,top,bottom,found:{},topStart:0,lowStart:0});
 await page.addInitScript(({key,raw})=>localStorage.setItem(key,raw),{key,raw});
 page.on('pageerror',e=>errors.push(e.message));await page.goto(url);await page.waitForFunction(()=>!document.querySelector('#go').disabled);
 await nav(page,'achievements');await page.locator('.records summary').click();
 for(const [id,list] of [['records',top],['lowRecords',bottom]]){
  const rows=page.locator('#'+id+' .record-row'),max=Math.max(...list.map(r=>r.ep));
  const values=await rows.evaluateAll(els=>els.map(e=>[e.style.getPropertyValue('--bar-width'),e.querySelector('.record-lab').dataset.recordNumber]));
  assert.deepEqual(values,list.map(r=>[100*r.ep/max+'%',String(r.n)]));
 }
 assert(await fits(page));assert.equal(await saved(page),raw);
 await nav(page,'lab');
 for(const [n,id,detail] of [[143,'convergence','Distance from last digit 3: 2 > 1 > 0'],[103,'divergence','Distance from first digit 1: 0 < 1 < 2']]){
  await page.locator('#testNumber').fill(String(n));await page.locator('#testForm [type=submit]').click();
  const badge=page.locator('#testResults [data-badge="'+id+'"]');assert(await badge.count()>0);assert((await badge.textContent()).includes(detail));assert(!((await badge.textContent()).includes('icecream17')));assert(await fits(page));
 }
 assert.equal(await saved(page),raw);
 await nav(page,'classic');
 await page.evaluate(n=>{Math.random=()=>(n+.5)/1e6;document.querySelector('#revealSpeed').value='instant'},n);
 await page.locator('#go').click();
 const placement=page.locator('#got .placement.low');assert.equal(await placement.count(),1);
 assert.match(await placement.textContent(),/9th lowest EP.*−1 EP vs previous #9/);
 const bars=placement.locator('.placement-bars');
 assert.deepEqual(await bars.locator('.track').evaluateAll(els=>els.map(e=>[e.style.getPropertyValue('--bar-width'),getComputedStyle(e).height,e.getBoundingClientRect().width])),[['100%','3px',await bars.locator('.track').first().evaluate(e=>e.getBoundingClientRect().width)],[100*ep/(ep+1)+'%','3px',await bars.locator('.track').first().evaluate(e=>e.getBoundingClientRect().width)]]);
 assert.deepEqual(await bars.locator('.value').allTextContents(),[ep+1,ep].map(v=>v.toLocaleString('en-US')+' EP'));
 assert(await fits(page));
 if(process.env.SCREENSHOT_PREFIX)await placement.screenshot({path:process.env.SCREENSHOT_PREFIX+'-placement-'+width+'-'+colorScheme+'.png'});
 assert.deepEqual(errors,[]);await page.close();console.log(width,colorScheme,'original lists, placement comparison, endpoint evidence and no Lab save mutation');
}
async function flow(width,colorScheme){
 const page=await browser.newPage({viewport:{width,height:800},colorScheme,reducedMotion:'reduce'}),errors=[],tieRequests=[];
 page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>{if(r.url().includes('/ep-ties-v'))tieRequests.push(r.url())});
 let release;const rankGate=new Promise(r=>release=r);await page.route('**/percentiles-v*.json',async route=>{await rankGate;await route.continue()});
 await page.goto(url,{timeout:90000});await page.waitForFunction(()=>!document.querySelector('#go').disabled,{},{timeout:90000});
 const before=await saved(page);
 await nav(page,'lab');await page.locator('#testNumber').fill(String(example.n));await page.locator('#testForm [type=submit]').click();
 const card=page.locator('#testResults [data-percentile]');
 const h0=(await card.boundingBox()).height;
 release();await card.locator('summary').waitFor();const h1=(await card.boundingBox()).height;
 assert(Math.abs(h0-h1)<=4,'Loading headline layout shift: '+h0+' -> '+h1);
 assert.equal(tieRequests.length,0);
 await card.locator('summary').click();
 assert.equal(await card.locator('.ep-distribution span').count(),3);assert.equal(await card.locator('.tie-grid a').count(),0);assert.equal(tieRequests.length,0);
 const button=card.locator('[data-load-ties]');assert.match(await button.textContent(),new RegExp(String(example.count-1)));
 let fail=true;await page.route('**/ep-ties-v*/**',async route=>{if(fail){fail=false;await route.fulfill({status:503,body:'not available'})}else await route.continue()});
 await button.click();await card.locator('.tie-list').getByText('Tied numbers unavailable. Try again.').waitFor();
 assert.equal(tieRequests.length,1);assert.equal(await card.locator('.tie-grid a').count(),0);
 await button.click();await card.locator('.tie-grid a').first().waitFor();
 assert.deepEqual(await card.locator('.tie-grid a').allTextContents(),example.other.slice(0,24).map(String));assert.equal(tieRequests.length,2);
 assert(await fits(page));
 if(process.env.SCREENSHOT_PREFIX)await page.screenshot({path:process.env.SCREENSHOT_PREFIX+'-ties-'+width+'-'+colorScheme+'.png'});
 await card.getByRole('button',{name:'Next'}).click();assert.deepEqual(await card.locator('.tie-grid a').allTextContents(),example.other.slice(24,48).map(String));assert.equal(tieRequests.length,2);
 await button.click();assert.equal(await card.locator('.tie-list').isVisible(),false);
 await button.click();assert.deepEqual(await card.locator('.tie-grid a').allTextContents(),example.other.slice(24,48).map(String));
 await card.locator('.tie-grid a').first().click();await page.waitForFunction(n=>location.hash==='#lab/'+n,example.other[24]);
 await page.waitForFunction(n=>document.querySelector('#labNumber')?.textContent===String(n),example.other[24]);
 assert.equal(await saved(page),before);
 const second=page.locator('#testResults [data-percentile]');await second.locator('summary').click();await second.locator('[data-load-ties]').click();await second.locator('.tie-grid a').first().waitFor();
 assert.equal(tieRequests.length,2);assert(!((await second.locator('.tie-grid a').allTextContents()).includes(String(example.other[24]))));
 // Actual Classic rolls must not request ties merely because they have equal scores.
 await nav(page,'classic');
 await page.evaluate(n=>{Math.random=()=>(n+.5)/1e6;document.querySelector('#revealSpeed').value='instant'},example.n);
 for(let i=0;i<12;i++)await page.locator('#go').click();assert.equal(tieRequests.length,2);
 assert.equal(await second.locator('.tie-list').isVisible(),false);await nav(page,'lab');assert.equal(await second.locator('.tie-list').isVisible(),true);
 await nav(page,'achievements');await page.locator('.records summary').click();assert.equal(await page.locator('#records .score-bar').count(),10);assert.equal(await page.locator('#lowRecords .score-bar').count(),10);
 const widths=await page.locator('#records .score-bar').evaluateAll(els=>els.map(e=>e.style.getPropertyValue('--bar-width')));assert.deepEqual(widths,Array(10).fill('100%'));
 assert(await fits(page));
 if(process.env.SCREENSHOT_PREFIX)await page.screenshot({path:process.env.SCREENSHOT_PREFIX+'-records-'+width+'-'+colorScheme+'.png'});
 await nav(page,'games');await page.locator('#gamesRandom').click();await page.locator('#puzzleMode').selectOption('max');await page.locator('#puzzleReveal').click();
 assert((await page.locator('#puzzleOptions .score-bar').count())>=9);assert.equal(await page.locator('#puzzleOptions .score-bar').first().evaluate(e=>e.style.getPropertyValue('--bar-width')),'100%');assert(await fits(page));
 assert.deepEqual(errors,[]);
 if(process.env.SCREENSHOT_PREFIX)await page.screenshot({path:process.env.SCREENSHOT_PREFIX+'-max-'+width+'-'+colorScheme+'.png'});
 await page.close();console.log(width,colorScheme,'lazy ties, offline retry, paging, Lab navigation, zero-save mutation, inline bars, no overflow; initial height',h0,h1);
}
try{
 for(const [width,theme] of [[320,'dark'],[1000,'light']]){
  browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_EXECUTABLE,args:['--no-sandbox','--disable-dev-shm-usage','--no-zygote','--single-process']});
  await historicalFlow(width,theme);await browser.close();browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_EXECUTABLE,args:['--no-sandbox','--disable-dev-shm-usage','--no-zygote','--single-process']});await flow(width,theme);await browser.close();browser=null;
 }
}finally{await browser?.close();server.close()}
