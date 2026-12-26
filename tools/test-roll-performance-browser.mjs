// Optional real-browser regression/benchmark. Requires Playwright and Chromium:
// CHROMIUM_EXECUTABLE=/path/to/chromium node tools/test-roll-performance-browser.mjs
// To compare the same 176 deterministic rolls against a previous pinned source:
// BASE_HTML=/path/to/old/index.html CHROMIUM_EXECUTABLE=... node tools/test-roll-performance-browser.mjs
import fs from 'node:fs';
import http from 'node:http';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url),{chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const root=new URL('../',import.meta.url),html=fs.readFileSync(new URL('index.html',root),'utf8');
const version=Number(html.match(/const CALC_VERSION=(\d+);/)[1]);
const base=process.env.BASE_HTML&&fs.readFileSync(process.env.BASE_HTML,'utf8');
const server=http.createServer((req,res)=>{
 const p=req.url.split('?')[0];if(p==='/base'&&base||p==='/candidate'){res.setHeader('Content-Type','text/html');res.end(p==='/base'?base:html)}
 else if(p==='/percentiles-v'+version+'.json'){res.setHeader('Content-Type','application/json');res.end(fs.readFileSync(new URL(p.slice(1),root)))}
 else{res.statusCode=404;res.end()}
});
const stat=x=>({avg:+(x.reduce((a,b)=>a+b,0)/x.length).toFixed(2),p50:+x.slice().sort((a,b)=>a-b)[Math.floor(x.length*.5)].toFixed(2),p95:+x.slice().sort((a,b)=>a-b)[Math.floor(x.length*.95)].toFixed(2),max:+Math.max(...x).toFixed(2)});
await new Promise(ok=>server.listen(0,'127.0.0.1',ok));let browser;
const url='http://127.0.0.1:'+server.address().port+'/';
const key='rngdle+v3';
async function start(page,kind='candidate'){
 await page.goto(url+kind,{timeout:90000});await page.waitForFunction(()=>!document.querySelector('#go').disabled,{},{timeout:90000});
}
function pageErrors(page){const out=[];page.on('pageerror',e=>out.push(e.message));return out}
const saved=page=>page.evaluate(k=>JSON.parse(localStorage.getItem(k)),key);
const nav=(page,id)=>page.locator('[data-page="'+id+'"]').click();
async function lab(page,n){await nav(page,'lab');await page.locator('#testNumber').fill(String(n));await page.locator('#testForm button').first().click();await page.locator('#testResults').waitFor({state:'visible'})}
const choose=(page,n,mode)=>page.evaluate(({n,mode})=>{Math.random=()=>(n+.5)/1e6;document.querySelector('#revealSpeed').value=mode},{n,mode});
async function actualFlow(width,colorScheme){
 const page=await browser.newPage({viewport:{width,height:800},colorScheme,reducedMotion:'no-preference'}),errors=pageErrors(page);
 await start(page);assert.equal(await page.locator('#coll [data-badge]').count(),0);
 // Actual browser default action from repeated keydowns, not programmatic click.
 await choose(page,69,'instant');await page.locator('#go').focus();
 for(let i=0;i<20;i++)await page.keyboard.down('Enter');await page.keyboard.up('Enter');
 const held=await saved(page);assert.equal(held.rolls,20);assert.equal(held.found.fullspectrum,20);
 assert.equal(await page.locator('#coll [data-badge]').count(),0);
 await nav(page,'collection');assert.equal(await page.locator('#coll [data-badge="fullspectrum"]').count(),1);
 assert.equal(await page.locator('#coll [data-badge="glassprime"]').count(),0);
 await nav(page,'classic');assert.equal(await page.locator('#coll [data-badge]').count(),0);
 // Open the large prime in Lab: full block is absent until the disclosure opens.
 await lab(page,999983);
 const large=page.locator('#testResults details[data-reptend="999983"]');
 await large.waitFor({state:'visible'});
 assert.equal(await large.locator('[data-reptend-digits]').textContent(),'');
 assert((await page.locator('#testResults').evaluate(el=>el.innerHTML.length))<100000);
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true);
 const first=await page.locator('#testResults [data-badge="reptend"]').innerText();
 assert(first.includes('period 999982'));
 // Verify actual toggle handler with a moderate case, then a large one.
 await lab(page,97);
 const small=page.locator('#testResults details[data-reptend="97"]');
 await small.locator('summary').click();
 await page.waitForFunction(()=>document.querySelector('[data-reptend="97"] [data-reptend-digits]')?.textContent.length===96);
 const expected=(()=>{let r=1,s='';for(let i=0;i<96;i++){r*=10;s+=Math.floor(r/97);r%=97}return s})();
 assert.equal(await small.locator('[data-reptend-digits]').textContent(),expected);
 await small.locator('summary').click();await small.locator('summary').click();
 assert.equal(await small.locator('[data-reptend-digits]').textContent(),expected);
 // Large expansion really computes the exact block only when requested.
 if(width>600){
  await lab(page,999983);
  await large.locator('summary').click();
  await page.waitForFunction(()=>document.querySelector('[data-reptend="999983"] [data-reptend-digits]')?.textContent.length===999982,{},{timeout:30000});
  const checks=await large.locator('[data-reptend-digits]').evaluate(el=>({length:el.textContent.length,prefix:el.textContent.slice(0,60),suffix:el.textContent.slice(-60)}));
  let rem=1,pre='',tail='';for(let i=0;i<999982;i++){rem*=10;const d=Math.floor(rem/999983);if(i<60)pre+=d;if(i>=999922)tail+=d;rem%=999983}
  assert.deepEqual(checks,{length:999982,prefix:pre,suffix:tail});assert.equal(rem,1);
  await large.locator('summary').click();
 }
 assert.deepEqual(await saved(page),held);
 // Change odds and inspect Collection during a standard pending reveal.
 await nav(page,'classic');await choose(page,294001,'standard');await page.locator('#go').click();
 await nav(page,'collection');assert.equal(await page.locator('#coll [data-badge="glassprime"]').count(),0);
 await nav(page,'settings');await page.locator('#oddsFormat').selectOption('percent');
 await nav(page,'classic');await page.locator('#skipReveal').click();
 assert.match(await page.locator('#got [data-badge="glassprime"] [data-odds]').textContent(),/%/);
 await nav(page,'collection');assert.equal(await page.locator('#coll [data-badge="glassprime"]').count(),1);
 await page.locator('#badgeSearch').fill('Glass Prime');assert.equal(await page.locator('#coll [data-badge]').count(),1);await page.locator('#clearSearch').click();
 await nav(page,'classic');assert.equal(await page.locator('#coll [data-badge]').count(),0);
 await page.reload();await nav(page,'collection');assert.equal(await page.locator('#coll [data-badge="glassprime"]').count(),1);
 await nav(page,'settings');page.once('dialog',d=>d.accept());await page.locator('#reset').click();await nav(page,'collection');assert.equal(await page.locator('#coll [data-badge="glassprime"]').count(),0);
 assert.deepEqual(errors,[]);console.log(width,colorScheme,'hold-Enter, lazy evidence, Collection, Lab isolation, pending odds, reload/reset passed');await page.close();
}
async function benchmark(kind){
 const page=await browser.newPage({viewport:{width:1000,height:800},reducedMotion:'reduce',colorScheme:'light'}),errors=pageErrors(page);
 await start(page,kind);let state=314159;const rng=()=>((state=(1664525*state+1013904223)>>>0)%1000000);
 const random=Array.from({length:160},rng),heavy=[999983,999979,999961,999959,999953,999931,999917,999907,999883,999863,999853,999809,999773,999769,999763,999749];
 const result=await page.evaluate(async ({random,heavy,key})=>{
  document.getElementById('revealSpeed').value='instant';const coll=document.getElementById('coll'),got=document.getElementById('got');
  let collWrites=0;const observer=new MutationObserver(ms=>collWrites+=ms.filter(m=>m.type==='childList').length);observer.observe(coll,{childList:true});
  const timings=[],stress=[],maxHTML=[];
  const run=async (values,out)=>{for(const n of values){Math.random=()=>(n+.5)/1e6;
    const t=performance.now();document.getElementById('go').click();void got.offsetHeight;out.push(performance.now()-t);
    maxHTML.push(got.innerHTML.length);await new Promise(r=>setTimeout(r,0));
  }};
  await run(random.slice(0,20),[]);collWrites=0;maxHTML.length=0;
  await run(random.slice(20),timings);const randomWrites=collWrites,randomHTML=Math.max(...maxHTML);collWrites=0;maxHTML.length=0;
  await run(heavy,stress);const stressWrites=collWrites,stressHTML=Math.max(...maxHTML);observer.disconnect();
  return {timings,stress,randomWrites,stressWrites,randomHTML,stressHTML,save:JSON.parse(localStorage.getItem(key)),collNodes:coll.querySelectorAll('*').length};
 },{random,heavy,key});
 assert.deepEqual(errors,[]);await page.close();
 console.log(JSON.stringify({kind,random:stat(result.timings),stress:stat(result.stress),randomWrites:result.randomWrites,stressWrites:result.stressWrites,randomHTML:result.randomHTML,stressHTML:result.stressHTML,collNodes:result.collNodes,rolls:result.save.rolls,ep:result.save.ep}));
 return result;
}
try{
 browser=await chromium.launch({...(process.env.CHROMIUM_EXECUTABLE?{executablePath:process.env.CHROMIUM_EXECUTABLE}:{}),args:['--no-sandbox','--disable-dev-shm-usage','--disable-gpu']});
 for(const [w,t] of [[360,'dark'],[1024,'light']])await actualFlow(w,t);
 const before=base&&await benchmark('base'),after=await benchmark('candidate');
 assert.equal(after.randomWrites,0);assert.equal(after.stressWrites,0);assert.equal(after.collNodes,0);assert(after.stressHTML<100000);
 if(before)assert.deepEqual(after.save,before.save);
}finally{await browser?.close();server.close()}
