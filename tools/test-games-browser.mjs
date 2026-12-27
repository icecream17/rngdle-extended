// Real browser regression for the chapter interaction and Missing Digit evidence.
// CHROMIUM_EXECUTABLE=/path/to/chromium PLAYWRIGHT_MODULE=playwright node tools/test-games-browser.mjs
import fs from 'node:fs';
import http from 'node:http';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url),{chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const root=new URL('../',import.meta.url),html=fs.readFileSync(new URL('index.html',root),'utf8');
const server=http.createServer((req,res)=>{const p=req.url.split('?')[0];if(p==='/'){res.setHeader('Content-Type','text/html');res.end(html)}else if(/^\/percentiles-v\d+\.json$/.test(p)){res.setHeader('Content-Type','application/json');res.end(fs.readFileSync(new URL(p.slice(1),root)))}else{res.statusCode=404;res.end()}});
await new Promise(ok=>server.listen(0,'127.0.0.1',ok));
const url='http://127.0.0.1:'+server.address().port+'/#games';
const executablePath=process.env.CHROMIUM_EXECUTABLE;
let browser;
try{
 browser=await chromium.launch({executablePath,args:['--no-sandbox','--disable-dev-shm-usage']});
 for(const [width,colorScheme] of [[375,'dark'],[1200,'light']]){
  const page=await browser.newPage({viewport:{width,height:850},colorScheme,reducedMotion:'reduce'});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto(url,{timeout:90000});
  const loc=id=>page.locator('#'+id),click=id=>loc(id).click(),open=i=>page.locator('[data-level="'+i+'"]').click(),swap=i=>page.locator('[data-swap="'+i+'"]').click();
  const text=id=>loc(id).innerText(),overflow=()=>page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1);
  assert.equal(await page.locator('.level-chapter').count(),2);assert.equal(await page.locator('.level-card').count(),11);assert.equal(await overflow(),false);
  const classic=await page.evaluate(()=>localStorage.getItem('rngdle+v3'));
  await open(6);assert.equal(await loc('levelPrev').isDisabled(),true);assert.equal(await loc('levelForm').isVisible(),false);
  await swap(0);assert.match(await text('levelFeedback'),/Out of swaps/);await click('levelUndo');await page.locator('[data-swap="1"]').focus();await page.keyboard.press('Enter');
  assert.match(await text('levelFeedback'),/Correct/);await click('levelNext');
  await swap(0);await swap(1);assert.match(await text('levelSwapPath'),/2415$/);
  assert.equal(await loc('levelSpecimen').inputValue(),'2415');const before=await loc('levelWitnesses').innerHTML();await loc('levelSpecimen').selectOption('1524');assert.notEqual(await loc('levelWitnesses').innerHTML(),before);
  await click('levelNext');await page.locator('[data-choice="yes"]').click();assert.match(await text('levelFeedback'),/Not quite/);await page.locator('[data-choice="no"]').click();
  await click('levelNext');assert.equal(await page.locator('[data-swap="1"]').isDisabled(),true);assert.equal(await page.locator('[data-swap="3"]').isDisabled(),true);
  await swap(4);await swap(0);assert.match(await text('levelFeedback'),/Correct/);
  await click('levelNext');await click('levelHint');assert.equal(await loc('levelHintText').isVisible(),true);await click('levelReveal');assert.match(await text('levelFeedback'),/not marked solved/);await click('levelRetry');
  await swap(1);await swap(0);await swap(4);await swap(3);await swap(2);await swap(3);assert.match(await text('levelFeedback'),/Correct/);assert.match(await text('levelSwapPath'),/473625$/);assert.equal(await overflow(),false);
  assert.equal(await loc('levelSpecimen').inputValue(),'473625');await click('levelContinue');assert.match(await text('levelProgress'),/^5 \/ 10/);
  await page.reload();assert.match(await text('levelProgress'),/^5 \/ 10/);await open(0);assert.equal(await loc('levelSwapPanel').isVisible(),false);await loc('levelInput').fill('78');await click('levelCheck');assert.match(await text('levelFeedback'),/Correct/);
  await click('gamesRandom');await click('puzzleReveal');assert.match(await text('puzzleOptions'),/Why these completions work/);assert((await loc('puzzleOptions').locator('.level-witness').count())>=1);assert.equal(await overflow(),false);
  await click('puzzleNext');assert.equal(await loc('puzzleOptions').isVisible(),false);
  assert.equal(await page.evaluate(()=>localStorage.getItem('rngdle+v3')),classic);
  assert.deepEqual(errors,[]);await page.close();console.log(width,colorScheme,'chapter selection, swap/undo, keyboard, alternate witnesses, protected moves, reveal, save/reload and random evidence passed');
 }
}finally{if(browser)await browser.close();server.close()}
