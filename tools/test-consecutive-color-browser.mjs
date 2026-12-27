// Optional real-browser regression for actual evidence cards in both themes.
import fs from 'node:fs';
import http from 'node:http';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url),{chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const root=new URL('../',import.meta.url),html=fs.readFileSync(new URL('index.html',root),'utf8');
const server=http.createServer((req,res)=>{
 const p=req.url.split('?')[0];if(p==='/'){res.setHeader('Content-Type','text/html');res.end(html)}
 else if(/^\/percentiles-v\d+\.json$/.test(p)){res.setHeader('Content-Type','application/json');res.end(fs.readFileSync(new URL(p.slice(1),root)))}
 else{res.statusCode=404;res.end()}
});
await new Promise(ok=>server.listen(0,'127.0.0.1',ok));let browser;
const styles=async card=>card.locator('.evline.evdigits').evaluateAll(rows=>rows.map(row=>[...row.querySelectorAll('.evdigit.active')].map(el=>[el.textContent,getComputedStyle(el).borderTopColor,getComputedStyle(el).backgroundColor])));
try{
 browser=await chromium.launch({...(process.env.CHROMIUM_EXECUTABLE?{executablePath:process.env.CHROMIUM_EXECUTABLE}:{}),args:['--no-sandbox','--disable-dev-shm-usage','--disable-gpu']});
 for(const [width,theme] of [[360,'dark'],[1024,'light']]){
  const page=await browser.newPage({viewport:{width,height:800},colorScheme:theme,reducedMotion:'reduce'}),errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto('http://127.0.0.1:'+server.address().port+'/',{timeout:90000});
  await page.waitForFunction(()=>!document.querySelector('#go').disabled,{},{timeout:90000});
  await page.locator('[data-page="lab"]').click();
  async function lab(n,id){
   await page.locator('#testNumber').fill(String(n));await page.locator('#testForm button').first().click();
   const card=page.locator('#testResults [data-badge="'+id+'"]');await card.waitFor({state:'attached'});
   return card;
  }
  const asc=await lab(101112,'con3'),a=(await styles(asc))[0];
  assert.equal(a.length,6);for(let i=0;i<6;i+=2)assert.deepEqual(a[i].slice(1),a[i+1].slice(1));
  const palette=[a[0],a[2],a[4]].map(x=>x.slice(1).join('/'));assert.equal(new Set(palette).size,3);
  assert.deepEqual(palette,theme==='dark'?[
   'rgb(255, 146, 43)/rgb(83, 60, 41)','rgb(254, 118, 154)/rgb(95, 58, 72)','rgb(210, 116, 239)/rgb(91, 61, 106)'
  ]:[
   'rgb(232, 89, 12)/rgb(250, 217, 199)','rgb(223, 58, 125)/rgb(246, 200, 218)','rgb(180, 61, 199)/rgb(230, 191, 237)'
  ]);
  if(process.env.SCREENSHOT_DIR)await asc.screenshot({path:process.env.SCREENSHOT_DIR+'/ascending-'+theme+'.png'});
  // Compare descending or scrambled witness correspondence to numeric order.
  const scr=await lab(121011,'con3scr'),s=await styles(scr);
  assert.equal(s.length,2);assert.equal(s[0].map(x=>x[0]).join(''),'121011');assert.equal(s[1].map(x=>x[0]).join(''),'101112');
  assert.deepEqual([s[0][2],s[0][4],s[0][0]].map(x=>x.slice(1)),[s[1][0],s[1][2],s[1][4]].map(x=>x.slice(1)));
  if(process.env.SCREENSHOT_DIR)await scr.screenshot({path:process.env.SCREENSHOT_DIR+'/consecutive-'+theme+'.png'});
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true);
  assert.deepEqual(errors,[]);console.log(theme,width,'ascending palette:',palette,'scrambled mapping verified');
  await page.close();
 }
}finally{await browser?.close();server.close()}
