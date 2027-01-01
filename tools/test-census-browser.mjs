// Actual browser integration. CHROMIUM_EXECUTABLE and PLAYWRIGHT_MODULE
// can override the usual local Playwright configuration.
import fs from 'node:fs';
import http from 'node:http';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {gameFromSource} from './rank-bootstrap.mjs';
const require=createRequire(import.meta.url),{chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright'),root=new URL('../',import.meta.url);
const html=fs.readFileSync(new URL('index.html',root),'utf8'),g=gameFromSource(html),ep=Object.fromEntries(g.BADGES.map(b=>[b.id,g.epOf(g.PRECALC,b.id)])),cap=g.singleDigitCap(g.BADGES,ep);
const score=n=>{const x=g.ctx(n);return g.cappedTotal(n,g.score(g.BADGES.filter(b=>b.fn(x)),ep,x).total,cap)};
const server=http.createServer((req,res)=>{
 const p=req.url.split('?')[0];
 const target=p==='/'?'index.html':p.slice(1);
 if(target.includes('..')||!(/^(index\.html|percentiles-v\d+\.json|ep-ties-v\d+\/\d+\.json)$/.test(target))){res.statusCode=404;return res.end()}
 res.setHeader('Content-Type',target.endsWith('html')?'text/html':'application/json');
 res.end(fs.readFileSync(new URL(target,root)));
});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));const url='http://127.0.0.1:'+server.address().port+'/',key='rngdle+v3';
let browser;
try{
 for(const [width,colorScheme] of [[320,'dark'],[1000,'light']]){
  browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_EXECUTABLE,args:['--no-sandbox','--disable-dev-shm-usage','--no-zygote','--single-process']});
  const page=await browser.newPage({viewport:{width,height:800},colorScheme,reducedMotion:'reduce'}),errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto(url);await page.waitForFunction(()=>!document.querySelector('#go').disabled);
  const save=await page.evaluate(key=>localStorage.getItem(key),key);
  const showLab=async n=>{
   await page.locator('[data-page=lab]').click();
   await page.locator('#testNumber').fill(String(n));await page.locator('#testForm button[type=submit]').click();
   await page.waitForFunction(n=>document.querySelector('#labNumber')?.textContent===String(n),n);
  };
  await showLab(43);
  let row=page.locator('#testResults [data-badge=census]');
  assert.equal(await row.count(),1);
  let t=await row.textContent();assert(t.includes('2,777,778')&&t.includes('Carmichael')&&t.includes('two positive cubes'),t);
  assert.equal(await page.locator('#labNumber').getAttribute('data-tier'),'6');
  await showLab(216341);t=await row.textContent();assert(t.includes('two nonnegative squares'));
  await showLab(36);
  row=page.locator('#testResults [data-badge=firstcubes]');t=await row.textContent();assert(t.includes('2,222,222')&&t.includes('3³')&&t.includes('6²'),t);
  assert.equal(await row.locator('a[href="https://oeis.org/A000537"]').count(),1);
  assert((await page.locator('#testResults [data-badge=pow2]').textContent()).includes('triangular number'));
  await showLab(0);assert((await row.textContent()).includes('empty sum'));
  await showLab(8192);assert.equal(await page.locator('#testResults [data-badge=census]').count(),0);
  await page.evaluate(()=>location.hash='collection/census');await page.waitForSelector('#coll [data-badge=census]');
  assert((await page.locator('#coll [data-badge=census]').textContent()).includes('Census'));
  await page.locator('#coll [data-example=census]').click();await page.waitForSelector('#testResults [data-badge=census]');
  assert.equal(await page.evaluate(key=>localStorage.getItem(key),key),save,'Lab/Collection altered save');
  await page.locator('[data-page=classic]').click();
  for(const n of [750604,36]){
   await page.evaluate(n=>{Math.random=()=>(n+.5)/1000000;document.querySelector('#revealSpeed').value='instant'},n);
   await page.locator('#go').click();
   await page.waitForFunction(n=>document.querySelector('#num').textContent===String(n),n);
   assert(await page.locator('#got [data-badge='+ (n===36?'firstcubes':'census') +']').count());
  }
  const after=JSON.parse(await page.evaluate(key=>localStorage.getItem(key),key));
  assert.equal(after.rolls,2);assert.equal(after.ep,score(750604)+score(36));assert.equal(after.found.census,1);assert.equal(after.found.firstcubes,1);assert.equal(after.found.pow2,1);
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Page overflow');
  assert.deepEqual(errors,[]);
  await page.reload();assert.equal(JSON.parse(await page.evaluate(key=>localStorage.getItem(key),key)).ep,after.ep);
  console.log(width,colorScheme,'Lab, Collection deep link/example, Classic EP and discoveries, and save reload verified');
  await browser.close();browser=null;
 }
}finally{await browser?.close();server.close()}
