import fs from 'node:fs';import http from 'node:http';import assert from 'node:assert/strict';import {createRequire} from 'node:module';
const require=createRequire(import.meta.url),{chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const html=fs.readFileSync(new URL('../index.html',import.meta.url));
const server=http.createServer((req,res)=>res.end(req.url.startsWith('/percentiles')?fs.readFileSync(new URL('../'+req.url.slice(1),import.meta.url)):html));
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));const url='http://127.0.0.1:'+server.address().port;
let browser;
try{
 browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE,args:['--no-sandbox','--disable-gpu','--disable-dev-shm-usage']});
 for(const reducedMotion of ['no-preference','reduce']){
  const page=await browser.newPage({reducedMotion,viewport:{width:1000,height:800}});
  await page.goto(url);await page.waitForFunction(()=>!document.querySelector('#go').disabled);
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  const tiers=await page.evaluate(()=>{
   const el=document.getElementById('num'),go=document.getElementById('go'),roll=n=>{Math.random=()=>(n+.5)/1e6;go.click();return +el.dataset.tier};
   document.getElementById('revealSpeed').value='instant';const picks=new Map();
   for(const n of [0,1,999999,999998,111111,987654,123456,999983,101010,200000,100,69,294001,815578,234567,555555,654321])picks.set(roll(n),n);
   let seed=314159;for(let i=0;i<1000&&!picks.has(0);i++){seed=(1664525*seed+1013904223)>>>0;const n=seed%1000000;picks.set(roll(n),n)}
   const out={};for(const [tier,n] of picks){
    roll(n);const before=el.getAnimations().filter(a=>a.effect.target===el);
    // Synchronously roll the same number so that a same-named CSS animation
    // has not had time to finish. A restart should make a new Animation.
    roll(n);const after=el.getAnimations().filter(a=>a.effect.target===el);
    out[tier]={n,before:before.map(a=>a.animationName),after:after.map(a=>a.animationName),new:after.every(a=>!before.includes(a))};
   }return out;
  });
  assert(Object.hasOwn(tiers,'0'),'Need trash to exercise restart');
  assert(Object.hasOwn(tiers,'6')||Object.hasOwn(tiers,'7'),'Need Mythic or Transcendent');
  for(const [t,v] of Object.entries(tiers)){
   if(reducedMotion==='reduce'||(+t!==0&&+t<6)){assert.equal(v.before.length,0,JSON.stringify(v));assert.equal(v.after.length,0,JSON.stringify(v));}
   else{assert(v.before.length>0,JSON.stringify(v));assert.deepEqual(v.after,v.before);assert(v.new,JSON.stringify(v))}
  }
  assert.deepEqual(errors,[]);console.log(reducedMotion,tiers);await page.close()
 }
}finally{await browser?.close();server.close()}
