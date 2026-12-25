// Optional real-browser regression: npm install playwright in a separate test workspace.
// PLAYWRIGHT_MODULE=/path/to/playwright/index.js CHROMIUM_EXECUTABLE=/path/to/chromium node tools/test-games-browser.mjs
// With a normal Playwright installation (npx playwright install chromium) no overrides are necessary.
import fs from 'node:fs';
import http from 'node:http';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const source=fs.readFileSync(new URL('../index.html',import.meta.url));
const server=http.createServer((req,res)=>{if(req.url.split('?')[0]!=='/'){res.writeHead(404).end();return}res.setHeader('Content-Type','text/html; charset=utf-8');res.end(source)});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
let browser;
const url='http://127.0.0.1:'+server.address().port+'/#games',key='rngdle+v3';
const visible=async (page,id,expected=true)=>assert.equal(await page.locator('#'+id).isVisible(),expected,id);
try{
 browser=await chromium.launch({...(process.env.CHROMIUM_EXECUTABLE?{executablePath:process.env.CHROMIUM_EXECUTABLE}:{}),args:['--no-sandbox']});
 for(const width of [320,390,1280])for(const colorScheme of ['light','dark']){
  const context=await browser.newContext({viewport:{width,height:850},colorScheme,reducedMotion:'reduce'});
  const page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.addInitScript(key=>{if(sessionStorage.getItem('seeded'))return;sessionStorage.setItem('seeded','yes');localStorage.setItem(key,JSON.stringify({rolls:3,ep:40,found:{even:2},top:[],bottom:[],topStart:3,lowStart:3}));localStorage.setItem(key+'-activities',JSON.stringify({earned:{first:true,solution:true,explorer:true},solved:2,perfect:1,attempted:3}))},key);
  await page.goto(url);
  const byId=id=>page.locator('#'+id),click=id=>byId(id).click(),text=id=>byId(id).innerText();
  const save=()=>page.evaluate(key=>[localStorage.getItem(key),localStorage.getItem(key+'-activities')],key);
  const completed=()=>page.evaluate(key=>JSON.parse(localStorage.getItem(key+'-levels')||'{"completed":[]}').completed,key);
  const otherSave=await save();
  const submit=async value=>{await byId('levelInput').fill(value);await click('levelCheck')};
  const checkWidth=async()=>assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Horizontal overflow at '+width+' '+colorScheme);
  await visible(page,'levelSelect');await checkWidth();
  await page.locator('[data-level="0"]').click();
  await page.keyboard.press('Tab');assert.equal(await page.evaluate(()=>document.activeElement.id),'levelInput');await page.keyboard.type('7');assert.equal(await byId('levelDigits').getAttribute('aria-label'),'Number pattern: 1, 2, 7, missing');
  await page.keyboard.press('Enter');assert.match(await text('levelFeedback'),/Enter the missing digits/);await submit('00');assert.match(await text('levelFeedback'),/Not quite/);
  assert.equal(await page.locator('[data-rule="complement"]').getAttribute('data-state'),'missing');
  await byId('levelInput').fill('78');assert.equal(await page.locator('[data-rule="complement"]').getAttribute('data-state'),null);assert.equal(await text('levelFeedback'),'');
  await click('levelHint');assert.match(await text('levelHintText'),/opposite/);await click('levelHint');assert.equal(await byId('levelHint').isDisabled(),true);
  await click('levelCheck');assert.match(await text('levelFeedback'),/Correct/);assert.equal(await byId('levelInput').inputValue(),'1278');
  await visible(page,'levelResult');assert.match(await text('levelWitnesses'),/Complement/);assert.equal(await page.evaluate(()=>document.activeElement.id),'levelExplanation');
  await checkWidth();
  await click('levelContinue');await submit('1278');assert.equal(await page.locator('[data-rule="complement"]').getAttribute('data-state'),'met');assert.equal(await page.locator('[data-rule="void2"]').getAttribute('data-state'),'missing');
  await submit('0099');assert.match(await text('levelFeedback'),/no leading zero/);
  await click('levelReveal');assert.equal(await byId('levelInput').inputValue(),'9900');assert.match(await text('levelFeedback'),/not marked solved/);assert.deepEqual(await completed(),['mirror-intro']);
  await click('levelRetry');assert.equal(await byId('levelInput').inputValue(),'');await visible(page,'levelResult',false);await submit('9900');
  await click('levelContinue');await submit('6363');assert.match(await text('levelWitnesses'),/Zipper/);await checkWidth();
  await click('levelContinue');await page.locator('[data-choice="pal"]').click();assert.match(await text('levelFeedback'),/1818/);
  await page.locator('[data-choice="div7"]').click();assert.match(await text('levelFeedback'),/1813/);
  await page.locator('[data-choice="echo"]').click();await visible(page,'levelSpecimenLabel');assert.equal(await page.locator('#levelSpecimen option').count(),9);
  await byId('levelSpecimen').selectOption('9090');assert.match(await text('levelWitnesses'),/Echo/);assert.match(await text('levelWitnesses'),/9\s*\+\s*0/);
  await checkWidth();
  if(process.env.GAMES_SCREENSHOTS)await page.screenshot({path:process.env.GAMES_SCREENSHOTS+'/games-proof-'+width+'-'+colorScheme+'.png',fullPage:true});
  await click('levelContinue');await byId('levelInput').fill('62');assert.equal(await byId('levelDigits').getAttribute('aria-label'),'Number pattern: 1, 6, 2, 7, missing, missing');
  await submit('6238');assert.match(await text('levelWitnesses'),/Interleaved Sequence/);await checkWidth();
  await click('levelContinue');await page.locator('[data-choice="yes"]').click();assert.match(await text('levelFeedback'),/equal halves/);await page.locator('[data-choice="no"]').click();await visible(page,'levelResult',false);assert.match(await text('levelExplanation'),/27/);
  await click('levelContinue');await visible(page,'levelSelect');assert.match(await text('levelProgress'),/5 \/ 5 levels solved · Bonus solved/);assert.equal(await page.evaluate(()=>document.activeElement.dataset.level),'5');
  await click('gamesRandom');await visible(page,'randomPanel');await click('gamesLevels');await visible(page,'levelPanel');
  assert.deepEqual(await save(),otherSave,'Classic/random save changed during chapter');
  await page.reload();assert.match(await text('levelProgress'),/5 \/ 5 levels solved/);await page.locator('[data-level="0"]').click();
  await click('levelReveal');assert.match(await text('levelFeedback'),/previous completion kept/);
  await click('levelBack');await page.locator('[data-page="settings"]').click();page.once('dialog',d=>d.accept());await click('reset');
  assert.deepEqual(await completed(),[]);await page.locator('[data-page="games"]').click();assert.match(await text('levelProgress'),/0 \/ 5 levels solved/);
  assert.deepEqual(errors,[]);await context.close();console.log('Games browser flow passed: '+width+'px '+colorScheme);
 }
}finally{await browser?.close();server.close()}
