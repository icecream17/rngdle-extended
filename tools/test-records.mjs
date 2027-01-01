// Execute the actual Classic and Lab handlers with an in-memory DOM and save.
import fs from 'node:fs';
import assert from 'node:assert/strict';
const src=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8').split('<script>').pop().split('</script>')[0];
const key='rngdle+v3',data=new Map();
const noop=()=>{},storage={getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v)};
function load(timer=noop,hash=''){
 const el={},get=id=>el[id]??={value:'',style:{setProperty:noop},dataset:{},classList:{add:noop,remove:noop},replaceChildren:noop,focus:noop,querySelectorAll:()=>[]};
 const doc={getElementById:get,querySelectorAll:()=>[],documentElement:get('root')};
 const win={addEventListener:noop,matchMedia:()=>({matches:timer===noop})};
 const math=Object.create(Math);
 new Function('document','window','location','localStorage','Math','confirm','setTimeout','clearTimeout',src.replace('function showPage(', 'window.navigate=page=>showPage(page);function showPage(').replace('function evidenceHTML(', 'window.evidence=(id,n)=>evidenceHTML(BADGES.find(b=>b.id===id),ctx(n));function evidenceHTML('))(doc,win,{hash},storage,math,()=>true,timer,noop);
 return {get,navigate:win.navigate,evidence:win.evidence,roll:n=>{win.navigate('classic');math.random=()=>(n+.5)/1e6;get('go').onclick();return get('got').innerHTML}};
}
const saved=()=>JSON.parse(data.get(key));
data.set(key,JSON.stringify({rolls:29,ep:123,found:{reverseengineer:1}}));
let app=load();
app.navigate('collection');
assert.match(app.get('coll').innerHTML,/Reverse Engineer/);
assert.doesNotMatch(app.get('coll').innerHTML,/Second Bite|Closed Circuit|Return Address|Mutual Admiration/);
assert.match(app.get('sFound').textContent,/^0 \/ /);
assert.match(app.get('records').innerHTML,/next Classic/);
app.get('testNumber').value='125460';
app.get('testForm').onsubmit({preventDefault:noop});
assert.equal(saved().rolls,29);
app.navigate('collection');
assert.doesNotMatch(app.get('coll').innerHTML,/Second Bite/);
assert.doesNotMatch(app.get('testResults').innerHTML,/secret-hit/);
const first=app.roll(125460);
assert.match(first,/Second Bite/);
assert.match(first,/secret-hit/);
assert.equal(saved().top[0].roll,30);
assert.equal(saved().top[0].ep,saved().ep-123);
assert.equal(saved().found.vampire,1);
app.navigate('collection');
assert.match(app.get('coll').innerHTML,/Second Bite/);
assert.match(app.roll(121011),/10 → 11 → 12/);
for(const [n,id] of [[102564,'returnaddress'],[169,'closedcircuit'],[2178,'mutual'],[142857,'refx142857'],[3435,'munchausen'],[1210,'digitquine'],[1089,'reverseengineer']]){
 const html=app.roll(n);
 assert(html.includes('data-badge="'+id+'"')&&html.includes('secret-hit'),id);
}
for(const n of [169,55432,3434,125460,101,2178])app.roll(n);
const {top}=saved();
assert.equal(top.length,10);
assert(top.every((r,i)=>!i||top[i-1].ep>=r.ep));
assert.equal(top.filter(r=>r.n===125460).length,2);
assert(!JSON.stringify(top).includes('Cursed'));
data.set(key,JSON.stringify({...saved(),top:[null,{n:'bad'},...top]}));
app=load();
assert.match(app.get('records').innerHTML,/125460/);
app.roll(4321);
assert.deepEqual(saved().top,top);
app.get('reset').onclick();
assert.deepEqual(saved().top,[]);
app.navigate('collection');
assert.doesNotMatch(app.get('coll').innerHTML,/Second Bite|Reverse Engineer/);
console.log('Classic migration, discovery, Lab, record order, reload and reset passed');
assert.deepEqual(saved().bottom,[]);
assert.equal(saved().lowStart,0);
// Simulate a pre-bottom-ten save. Only the high list has an established history.
const event=(roll,ep)=>({roll,ep,n:roll,version:54,tier:1});
const list=Array.from({length:10},(_,i)=>event(i+1,9000000-i));
data.set(key,JSON.stringify({rolls:350,ep:5000000,found:{},top:list}));
app=load();
const high=app.roll(125460);
assert.match(high,/New personal best!/);
assert.match(high,/stood for 350 rolls/);
assert.doesNotMatch(high,/personal worst/);
assert.equal(saved().bottom.length,1);
assert.equal(saved().lowStart,350);
const baseline={...saved(),rolls:448,bottom:list.map((r,i)=>event(351+i,5000000+i)),lowStart:350};
data.set(key,JSON.stringify(baseline));
app=load();
assert.doesNotMatch(app.roll(4321),/personal worst/);
data.set(key,JSON.stringify({...baseline,rolls:449}));
app=load();
const low=app.roll(4321);
assert.match(low,/New personal worst!/);
assert.match(low,/stood for 99 rolls/);
assert.equal(saved().bottom.length,10);
assert.equal(saved().bottom[0].n,4321);
const amount=saved().bottom[0].ep;
const tied=Array.from({length:10},(_,i)=>event(360+i,amount+i));
data.set(key,JSON.stringify({...baseline,rolls:449,bottom:tied,top:list.map((r,i)=>event(i+1,amount+10-i))}));
app=load();
assert.match(app.roll(4321),/2nd lowest EP.*−1 EP vs previous #2/);
assert.equal(saved().bottom[0].roll,360);
assert.equal(saved().bottom[1].roll,450);
assert.equal(saved().bottom.at(-1).roll,368);
app=load();
assert.match(app.get('lowRecords').innerHTML,/4321/);
assert.doesNotMatch(app.get('got').innerHTML||'',/placement/);
app.get('reset').onclick();
assert.deepEqual(saved().bottom,[]);
console.log('Bottom ten, migration, threshold, record ages, ties and reload passed');
// Existing saves earn Tricenturion at 300 ordinary discoveries, excluding secrets.
const ordinary=JSON.parse(src.match(/^const BADGE_EXAMPLES=(.*);$/m)[1]);
const secrets=new Set(JSON.parse(src.match(/const secretIds=new Set\((.*?)\);/)[1].replaceAll("'",'"')));
const ids=Object.keys(ordinary).filter(id=>!secrets.has(id));
for(const count of [299,300]){
 data.clear();
 data.set(key,JSON.stringify({rolls:500,ep:1000000,found:Object.fromEntries([...ids.slice(0,count),...secrets].map(id=>[id,1]))}));
 app=load();
 assert.equal(!!JSON.parse(data.get(key+'-activities')).earned.threehundred,count===300);
}
const champion=app.roll(837799);
assert.match(champion,/The 524-athlon/);
assert.match(champion,/at step 58/);
assert.match(champion,/Previous record · 508/);
const firstRecord=app.roll(1);
assert.match(firstRecord,/Covers Odd via Star Number<\/summary>/);
assert.match(firstRecord,/Bit covers the one-point star/);
assert.match(firstRecord,/Covers Feather via Single Digit<\/summary>/);
assert.match(firstRecord,/A single digit sums to at most 9/);
assert.match(fs.readFileSync(new URL('../index.html',import.meta.url),'utf8'),/\.coverage-why\{[^}]*flex:0 0 100%/);
for(const [n,expected] of [[0,null],[1,'Covers Odd via Star Number'],[5,'Semi-Clean ends in 5'],[13,'Every star number is odd'],[17,'A primitive right triangle']]){
 app.get('testNumber').value=String(n);
 app.get('testForm').onsubmit({preventDefault:noop});
 const result=app.get('testResults').innerHTML;
 if(expected)assert(result.includes(expected),n+' missing '+expected);
 else assert(!result.includes('Covers Odd<')&&!result.includes('Covers Odd via'));
}
assert.match(firstRecord,/0 steps · First record/);
assert.doesNotMatch(firstRecord,/NaN|undefined/);
assert.match(champion,/524 steps · \+16 over 626331 \(508\)/);
assert.match(app.roll(2),/1 steps? · \+1 over 1 \(0\)/);
assert.doesNotMatch(app.roll(19),/data-badge="collatzrecord"/);
console.log('Tricenturion and record evidence passed');

// Drive the real digit timers, then skip before the badge groups.
const queue=[];
app=load((fn,ms)=>{queue.push({fn,ms});return queue.length});
app.get('revealSpeed').value='standard';
for(const [n,expected] of [[837799,[80,80,80,80,80,80]],[12345,[80,92,80,80,80,80]],[1,[80,92,116,152,200,260]],[0,[80,92,116,152,200,260]]]){
 queue.length=0;
 app.roll(n);
 for(let i=0;i<54;i++){
  const task=queue.shift();
  assert.equal(task.ms,expected[Math.floor(i/9)]);
  if(i<53)task.fn();
 }
 app.get('skipReveal').onclick();
 assert.equal(+app.get('num').textContent,n);
}
console.log('Leading-zero suspense and skip passed');
// Compare against the displaced slot, including an equal-score run.
const placement=new Function('st','rankedRolls','formatQuantity',src.match(/^const scoreBarWidth=.*;$/m)[0]+src.slice(src.indexOf('function recordPlacement('),src.indexOf('let st={rolls:'))+';return recordPlacement');
for(const low of [false,true]){
 const list=Array.from({length:10},(_,i)=>event(i+1,low?100+i*10:200-i*10));
 const state={topStart:0,lowStart:0,top:low?[]:list,bottom:low?list:[]};
 const notify=placement(state,(rows,_,asc)=>rows.sort((a,b)=>asc?a.ep-b.ep:b.ep-a.ep).slice(0,10),String);
 const html=notify(event(101,low?158:142));
 assert(html.includes(low?'7th lowest EP':'7th best EP'));
 assert(html.includes((low?'−':'+')+'2 EP vs previous #7'));
 assert(notify(event(102,low?158:142)).includes('8th '));
}

// Consecutive terms keep their hue across the source and sorted rows.
const hues=(id,n)=>Array.from(app.evidence(id,n).matchAll(/--ev:([^;]+)/g),m=>m[1]);
const ordered=hues('con3',101112);
assert.equal(ordered.length,6);
assert.equal(new Set(ordered).size,3);
assert(ordered.every((h,i)=>h.startsWith('light-dark(')&&h===ordered[i-i%2]));
const scrambled=hues('con3scr',121011);
assert.equal(scrambled.length,12);
assert.deepEqual(scrambled.slice(6),[...scrambled.slice(2,6),...scrambled.slice(0,2)]);
assert.equal(hues('con3',91011).length,5);
assert.equal(new Set(hues('con2',1213)).size,2);
assert.equal(new Set(hues('con2c',362745)).size,2);
assert(hues('con2c',362745).every(h=>h.startsWith('light-dark(')));
assert.equal(new Set(hues('con4',891011)).size,4);
assert.deepEqual(hues('con3c',789001).length,3);
assert(!hues('cthreepair',117733).some(h=>h.startsWith('light-dark(')));
const mirrored=hues('pal',123321);
assert.deepEqual(mirrored,[...mirrored].reverse());
console.log('Connected terms, carries, independent pairs and symmetry passed');

// New controls never mutate the existing progress or award discoveries.
data.clear();
app=load(noop,'#lab/497092');
assert.match(app.get('testResults').innerHTML,/data-percentile="\d+"/);
assert.match(app.get('testStatus').textContent,/Preview of 497092/);
assert.equal(app.get('page-lab').hidden,false);
assert.equal(app.get('page-classic').hidden,true);
app.get('testNumber').value=' 123,456 ';app.get('testForm').onsubmit({preventDefault:noop});
assert.match(app.get('testStatus').textContent,/123456/);
const preview=app.get('testResults').innerHTML;
app.get('testNumber').value='1,00';app.get('testForm').onsubmit({preventDefault:noop});
assert.equal(app.get('testResults').innerHTML,preview);
app.get('clearLab').onclick();assert.equal(app.get('testResults').innerHTML,'');
app.get('oddsFormat').value='percent';app.get('oddsFormat').onchange();
assert.equal(data.get(key+'-odds'),'percent');
app.navigate('collection');
assert.match(app.get('coll').innerHTML,/data-odds="even">50%/);
assert.match(app.get('coll').innerHTML,/Standalone badges/);
app.get('collectionSort').value='name';app.get('collectionSort').onchange();
assert.doesNotMatch(app.get('coll').innerHTML,/Standalone badges/);
app.get('badgeSearch').value='light mode';app.get('badgeSearch').oninput({target:app.get('badgeSearch')});
assert.match(app.get('collectionCount').textContent,/matches/);
app.get('clearSearch').onclick();assert.equal(app.get('badgeSearch').value,'');
assert.equal(app.get('clearSearch').hidden,true);
assert.equal(data.has(key),false);
app.roll(497092);
assert.match(app.get('got').innerHTML,/data-percentile="\d+"/);
assert.match(app.get('records').innerHTML,/data-record-number="497092"/);
const savedAfterRoll=JSON.stringify(saved());
app.get('records').onclick({target:{closest:()=>({dataset:{recordNumber:'497092'}})}});
assert.match(app.get('testStatus').textContent,/497092/);
assert.equal(JSON.stringify(saved()),savedAfterRoll);
console.log('Settings, exact rank placeholders, Lab routes, stale preview/clear, sorting, search and record inspection passed');

// Collection Example opens a qualifying result in Lab without crediting it.
// A direct example is normally a root; the two v57 unavoidable fallbacks
// still appear as covered badges, with the existing auto-expand behavior.
const exampleMap=JSON.parse(src.match(/^const BADGE_EXAMPLES=(.*);$/m)[1]);
for(const id of ['pal','heaviest','eon']){
 app.navigate('collection');
 app.get('coll').onclick({target:{closest:()=>({dataset:{example:id}})}});
 assert.match(app.get('testStatus').textContent,new RegExp('Preview of '+exampleMap[id]+' · progress unchanged'));
 const card=app.get('testResults').innerHTML.match(new RegExp('<div class="b ([^"]*)" data-badge="'+id+'"'));
 assert(card,'Example must display '+id);
 if(id==='pal')assert(!card[1].startsWith('sup'));
 if(src.includes('const CALC_VERSION=57;')&&id!=='pal')assert(card[1].startsWith('sup'));
 assert.equal(JSON.stringify(saved()),savedAfterRoll);
}
console.log('Collection direct and covered fallback examples passed');

// Arithmetic witnesses have a stable matching accent in the digit row and expression.
const terms=(id,n)=>Array.from(app.evidence(id,n).matchAll(/class="evterm" style="--term:([^;"]+)(?:;--term-fill:[^"]+)?">([^<]+)<\/span>/g),m=>({hue:m[1],text:m[2]}));
for(const [n,ts,op] of [[123,['1','2','3'],'+'],[312,['3','1','2'],'−'],[236,['2','3','6'],'×'],[632,['6','3','2'],'÷'],[81220,['8','12','20'],'+']]){
 const t=terms('equation',n),h=hues('equation',n);
 assert.deepEqual(t.map(v=>v.text),ts);
 assert.equal(new Set(t.map(v=>v.hue)).size,3);
 assert.deepEqual(h,t.flatMap(v=>Array(v.text.length).fill(v.hue)));
 assert(app.evidence('equation',n).includes('</span> '+op+' <span'));
}
for(const [id,n,ts] of [
 ['powerequation',238,['2','3','8']],
 ['balancedpairs',123021,['1 + 2','3 + 0','2 + 1']],
 ['balanced',1221,['1 + 2','2 + 1']],
 ['halfdiv',1001,['10','01']],
 ['interleavedseq',132435,['1 → 2 → 3','3 → 4 → 5']],
 ['pitchshiftecho',123234,['123','234']],
 ['con2two',1213,['12','13']],
 ['con2near',1009,['10','9']],
 ['rightangle',34,['3²','4²']],
 ['pythtriple',345,['3²','4²','5²']],
 ['sumpairs',123678,['1 + 8','2 + 7','3 + 6']],
 ['complement',123678,['1 + 8','2 + 7','3 + 6']]
]){
 const t=terms(id,n),h=hues(id,n);
 assert.deepEqual(t.map(v=>v.text),ts,id);
 assert.equal(new Set(t.map(v=>v.hue)).size,t.length,id);
 assert.deepEqual([...new Set(h)],[...new Set(t.map(v=>v.hue))],id);
}
assert.match(app.evidence('halfdiv',1001),/\) = 91/);
assert.match(app.evidence('con2near',1009),/<span class="evdigit">0<\/span>/);
console.log('Arithmetic and sequence evidence term colors passed');

// Zipper covers Absolute Spacing when the three-position rule is earned.
data.clear();
app=load(noop,'#lab/131');
let zipperPreview=app.get('testResults').innerHTML;
assert.match(zipperPreview,/Covers Even Spacing \(Absolute\)/);
assert.doesNotMatch(zipperPreview,/Zipper: alternating the same two digits/);
assert.match(zipperPreview,/<div class="b sup" data-badge="evenabs"/);
assert.doesNotMatch(app.roll(13),/data-badge="evenabs"/);
const zipperRoll=app.roll(131);
assert.match(zipperRoll,/<div class="b sup" data-badge="evenabs"/);
assert(saved().found.evenabs&&saved().found.zipper,'covered badge and source are both discovered');
app.get('testNumber').value='1353';
app.get('testForm').onsubmit({preventDefault:noop});
assert.match(app.get('testResults').innerHTML,/<div class="b " data-badge="evenabs"/);
console.log('Zipper length boundary, covered discovery, omitted explanation, and direct Absolute Spacing example passed');

// A focused Collection route shows exactly the requested discovered/ordinary badge.
// Unknown and undiscovered secret ids never expose names/definitions.
data.clear();
app=load(noop,'#collection/primemosaic');
assert.equal(app.get('page-collection').hidden,false);
assert.equal(app.get('collectionFilters').hidden,true);
assert.equal(app.get('badgeSearch').hidden,true);
assert.deepEqual([...app.get('coll').innerHTML.matchAll(/data-badge="([^"]+)"/g)].map(m=>m[1]),['primemosaic']);
assert.match(app.get('coll').innerHTML,/Prime Mosaic/);
assert.equal(app.get('closeBadgeFocus').hidden,false);
assert.equal(app.get('returnPuzzleFocus').hidden,true);
assert.equal(data.has(key),false);
app.get('closeBadgeFocus').onclick();
assert.match(app.get('coll').innerHTML,/data-badge="pal"/);
assert.equal(app.get('badgeSearch').hidden,false);
for(const id of ['notarealbadge','secondbite']){
 app=load(noop,'#collection/'+id);
 assert.match(app.get('coll').innerHTML,/Badge unavailable/);
 assert.doesNotMatch(app.get('coll').innerHTML,/data-badge=|Second Bite/);
}
app=load(noop,'#games');
const oldPuzzle=[app.get('puzzleTarget').textContent,app.get('puzzleDigits').textContent];
const badgeID=app.get('puzzleBadgeLink').href.split('/').at(-1);
assert.equal(app.get('puzzleBadgeReference').hidden,false);
app.get('puzzleBadgeLink').onclick({preventDefault:noop});
assert.equal(app.get('page-collection').hidden,false);
assert.equal(app.get('returnPuzzleFocus').hidden,false);
assert.deepEqual([...app.get('coll').innerHTML.matchAll(/data-badge="([^"]+)"/g)].map(m=>m[1]),[badgeID]);
app.get('returnPuzzleFocus').onclick();
assert.equal(app.get('page-games').hidden,false);
assert.deepEqual([app.get('puzzleTarget').textContent,app.get('puzzleDigits').textContent],oldPuzzle);
assert.equal(data.has(key),false);
console.log('Single-badge Collection deep links, secret protection, and non-mutating puzzle return passed');

// Approved length coverage changes EP, not recorded discoveries; a plain six-digit example still pays.
data.clear();
app=load(noop,'#lab/111317');
const lengthPreview=app.get('testResults').innerHTML;
assert.match(lengthPreview,/<div class="b sup" data-badge="len6"/);
assert.match(lengthPreview,/data-badge="primemosaic"/);
assert.match(lengthPreview,/Covers Six Digits/);
assert.equal(data.has(key),false);
const lengthRoll=app.roll(111317);
assert.match(lengthRoll,/<div class="b sup" data-badge="len6"/);
assert(saved().found.len6&&saved().found.primemosaic);
app.get('testNumber').value='100010';
app.get('testForm').onsubmit({preventDefault:noop});
assert.match(app.get('testResults').innerHTML,/<div class="b " data-badge="len6"/);
console.log('Six Digits supersessions, discovery independence, and direct Collection example passed');

// The mirrored hue progression is shared by the digit chips and both glyph
// copies, including 6↔9, 2/5, an odd center, and single-digit witnesses.
const evidenceColors=h=>[...h.matchAll(/--ev:([^;]+)/g)].map(m=>m[1]);
const firstRow=h=>h.match(/<div class="evline evdigits"[^>]*>.*?<\/div>/)?.[0]||'';
const firstColors=h=>evidenceColors(firstRow(h));
const precalc=JSON.parse(src.match(/^const PRECALC=(.*);$/m)[1]);
const rot=c=>c==='6'?'9':c==='9'?'6':c;
let rotationChecks=0;
for(const [id,alphabet] of [['strobo','01689'],['strobo7seg','0125689']]){
 let seen=0;
 for(let length=1;length<=6;length++){
  const half=Math.ceil(length/2);
  function visit(p){
   if(p.length<half){for(const c of alphabet)if(p.length||length===1||c!=='0')visit(p+c);return}
   if(length%2&&rot(p.at(-1))!==p.at(-1))return;
   const n=Number(p+[...p.slice(0,Math.floor(length/2))].reverse().map(rot).join(''));
   const html=app.evidence(id,n),chips=firstColors(html),glyphs=[...html.matchAll(/stroke="currentColor" style="color:([^"]+)" stroke-width="4"/g)].map(m=>m[1]);
   assert.equal(chips.length,length);
   assert.deepEqual(chips,[...chips].reverse());
   assert.deepEqual(glyphs,[...chips,...chips],id+' mirrored SVG palette');
   seen++;rotationChecks++;
  }
  visit('');
 }
 assert.equal(seen,precalc[id],id+' full membership');
}
console.log('All '+rotationChecks+' strobogrammatic renderings share mirrored chip and SVG colors');

// Direction-colored graph lines use the destination digit accent; vertices
// use their matching chip colors, also on flat moves and one-digit rolls.
for(const [id,n] of [['mountain',1352],['valley',5314],['mesa',1552],['canyon',5114],['hills',2828],['dunes',2883],['roller',282828],['asc',123],['dec',321],['cascade',123],['waterfall',321],['steps',112],['slopes',221],['asc',1]]){
 const html=app.evidence(id,n),chip=firstColors(html);
 const edges=[...html.matchAll(/<line x1="[^"]+" y1="[^"]+" x2="[^"]+" y2="[^"]+" stroke="([^"]+)" stroke-width="2"\/>/g)].map(m=>m[1]);
 const vertices=[...html.matchAll(/r="3" fill="([^"]+)" stroke="([^"]+)" stroke-width="2"/g)].map(m=>{assert.equal(m[1],m[2],id+" solid point");return m[1]});
 assert.deepEqual(edges,chip.slice(1),id+' edges');
 assert.deepEqual(vertices,chip,id+' points');
 if(chip.length>1&&!['asc','dec','cascade','waterfall','steps','slopes'].includes(id))assert.equal(chip[0],chip[1]);
}
for(const [id,n] of [['juggler',531],['perpetualmotion',441]]){
 const html=app.evidence(id,n),chip=firstColors(html),demo=html.match(/data-juggle-colors="([^"]+)"/)[1].split(',');
 const labels=[...html.matchAll(/font-weight="bold" fill="([^"]+)">\d<\/text>/g)].map(m=>m[1]);
 assert.deepEqual(chip,labels,id+' timeline');
 assert.deepEqual(chip,demo.slice(0,chip.length),id+' animation');
 assert.equal(new Set(chip).size,String(n).length);
}
const examples=JSON.parse(src.match(/^const BADGE_EXAMPLES=(.*);$/m)[1]);
for(const [id,n] of [['darkmode',1],['darkmode',123],['colorless',0],...['lightmode','darkmode','colorless','namedcolor','purehue'].map(id=>[id,examples[id]])]){
 const html=app.evidence(id,n),all=evidenceColors(html),main=all.slice(0,String(n).length),padded=all.slice(String(n).length);
 assert.deepEqual(padded,['#e5484d','#e5484d','#2eae61','#2eae61','#3689e6','#3689e6']);
 assert.deepEqual(main,padded.slice(-String(n).length),id+' decimal-to-RGB alignment');
}
// Alternate factorization evidence uses a stable accent for each digit value.
{
 const html=app.evidence('secondbite',examples.secondbite),byDigit=new Map();
 for(const [,color,digit] of html.matchAll(/--ev:([^;]+);[^"]*">(\d)<\/span>/g)){
  if(byDigit.has(digit))assert.equal(color,byDigit.get(digit));else byDigit.set(digit,color);
 }
 assert.equal(byDigit.size,new Set(String(examples.secondbite)).size);
}
// Smoke every actual badge's chosen witness for malformed color values.
for(const [id,n] of Object.entries(examples)){
 const html=app.evidence(id,n);
 assert.doesNotMatch(html,/(?:--ev|--term|color|stroke|fill|background):(?:undefined|null|NaN)(?:[;" ]|$)|(?:stroke|fill)="(?:undefined|null|NaN)"/,'invalid color on '+id);
}
console.log('Direction, juggling, RGB, alternative witness colors and '+Object.keys(examples).length+' badge-example color markup checks passed');

// Approved perceptual ramp: verify the exact light/dark preview, reordered
// witnesses, inactive digits, repeated ranks, base representations, and diagrams.
const {gradientStops,gradientRGB,gradientLab,gradientDistance,gradientBases,gradientCards,evidenceGradient}=new Function(src.slice(src.indexOf('const mirrorHueShift='),src.indexOf('function evidencePalette('))+';return {gradientStops,gradientRGB,gradientLab,gradientDistance,gradientBases,gradientCards,evidenceGradient}')();
const approved=evidenceGradient(2,6);
assert.deepEqual(approved.palette,[
 'light-dark(#1c7ed6,#4dabf7)','light-dark(#0182c0,#05b7ef)','light-dark(#0383a7,#0ac0da)',
 'light-dark(#05828e,#10c9c5)','light-dark(#088076,#14d0af)','light-dark(#097e5c,#2cd694)'
]);
assert.deepEqual(approved.fills,[
 'light-dark(#cbe1f6,#2a4258)','light-dark(#c1e1f0,#19475a)','light-dark(#bedfe8,#1a4d58)',
 'light-dark(#b9dcdf,#1b5356)','light-dark(#b3d8d5,#1c5952)','light-dark(#aed4c9,#245d4c)'
]);
// The orange transition was perceptually compressed compared with purple.
for(const theme of [0,1])for(const count of [3,4]){
 const minStep=tier=>{const g=gradientStops(tier,theme,count);return Math.min(...g.slice(1).map((v,i)=>gradientDistance(v.feature,g[i].feature)))};
 assert(minStep(4)>=minStep(3),'orange term separation at least purple '+theme+' / '+count);
}
// Dark orange uses a different gamut-safe path: retain the first anchor,
// avoid the pale middle, and keep the actual rounded colors evenly spaced.
// Pin the user's liked light orange and purple examples as well.
const colorsOf=(tier,theme,count)=>gradientStops(tier,theme,count).map(s=>[s.border,s.fill]);
assert.deepEqual(colorsOf(4,0,3),[['#e8590c','#fad9c7'],['#df3a7d','#f6c8da'],['#b43dc7','#e6bfed']]);
assert.deepEqual(colorsOf(3,0,3),[['#9c36b5','#e8d1ee'],['#5f3fd8','#d2c9f4'],['#055bac','#adc9e3']]);
assert.deepEqual(colorsOf(3,1,3),[['#da77f2','#4b3656'],['#b19cfe','#474362'],['#88bcfe','#42556f']]);
assert.deepEqual(colorsOf(4,1,3),[['#ff922b','#533c29'],['#fe769a','#5f3a48'],['#d274ef','#5b3d6a']]);
const roundedColors=gradientStops(4,1,3).map(s=>({border:gradientLab(gradientRGB(s.border)),fill:gradientLab(gradientRGB(s.fill))}));
const chroma=lab=>Math.hypot(...lab.slice(1)),roundedSteps=roundedColors.slice(1).map((s,i)=>gradientDistance([...s.border,...s.fill],[...roundedColors[i].border,...roundedColors[i].fill]));
assert(chroma(roundedColors[1].border)>=.97*chroma(roundedColors[0].border),'dark orange middle retains chroma');
assert(chroma(roundedColors[2].border)>chroma(roundedColors[0].border),'dark orange endpoint has stronger chroma');
assert(roundedColors.every((s,i)=>!i||s.fill[0]>roundedColors[i-1].fill[0]),'dark orange fill lightness rises');
assert(Math.min(...roundedSteps)>.11 && Math.max(...roundedSteps)/Math.min(...roundedSteps)<1.01,'dark orange final sRGB steps uniform and separated');
const fillColors=h=>[...h.matchAll(/--ev-fill:([^;"]+)/g)].map(m=>m[1]);
const scrambledRanks=[1,4,0,5,2,3],scrambleHTML=app.evidence('scramble',362745);
assert.deepEqual(evidenceColors(scrambleHTML),[...scrambledRanks.map(i=>approved.palette[i]),...approved.palette]);
assert.deepEqual(fillColors(scrambleHTML),[...scrambledRanks.map(i=>approved.fills[i]),...approved.fills]);
const mini=app.evidence('miniscr',992435);
assert.equal((firstRow(mini).match(/class="evdigit">9<\/span>/g)||[]).length,2);
assert.equal(new Set(firstColors(mini)).size,4);
assert.equal(new Set(fillColors(firstRow(mini))).size,4);
assert.deepEqual(firstColors(app.evidence('dstair',123123)).slice(0,3),firstColors(app.evidence('dstair',123123)).slice(3));
const book=firstColors(app.evidence('mirrorbook',129921));
assert.deepEqual(book,[...book].reverse());
assert.equal(new Set(book).size,2);
assert.equal(new Set(evidenceColors(app.evidence('basestep4',228)).slice(-4)).size,4);
for(const id of ['crescendo','metronome','ladder','ladderdown','fibchain','polydiv4','disarium']){
 const h=app.evidence(id,id==='disarium'?135:examples[id]);
 assert(fillColors(firstRow(h)).length>=3,id+' gradient');
 if(['fibchain','ladder','ladderdown'].includes(id)){
  const labels=[...h.matchAll(/font-size="13" fill="([^"]+)">\d+<\/text>/g)].map(m=>m[1]);
  assert.deepEqual(labels,[...new Set(firstColors(h))],id+' diagram terms');
 }
}
for(const id of ['cthreepair','primemosaic','equation','interleavedseq','mountain','juggler','namedcolor']){
 assert(!fillColors(firstRow(app.evidence(id,examples[id]))).length,id+' categorical role preservation');
}
const luminance=rgb=>rgb.map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((a,v,i)=>a+v*[.2126,.7152,.0722][i],0);
const contrast=(a,b)=>{const x=luminance(gradientRGB(a)),y=luminance(gradientRGB(b));return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
let worst=0,minText=100,minBorder=100,gradientChecks=0;
for(let tier=0;tier<6;tier++)for(let theme=0;theme<2;theme++)for(let count=1;count<=10;count++){
 const stops=gradientStops(tier,theme,count);assert.equal(stops.length,count);
 assert.equal(stops[0].border,gradientBases[theme][tier]);
 if(count>1)assert.deepEqual(stops.at(-1),gradientStops(tier,theme,2).at(-1));
 for(const s of stops){
  assert.match(s.border,/^#[0-9a-f]{6}$/);assert.match(s.fill,/^#[0-9a-f]{6}$/);
  minText=Math.min(minText,contrast(s.fill,theme?'#ecebe6':'#1c1b19'));minBorder=Math.min(minBorder,contrast(s.border,gradientCards[theme]));
 }
 const ds=stops.slice(1).map((s,i)=>gradientDistance(stops[i].feature,s.feature));
 if(ds.length){const spread=(Math.max(...ds)-Math.min(...ds))/Math.min(...ds);worst=Math.max(worst,spread);assert(spread<.02,'equal step distance '+[tier,theme,count]);}
 gradientChecks++;
}
assert(minText>=4.5);assert(minBorder>=3);
console.log('Approved perceptual palette, rank/position/diagram consistency and '+gradientChecks+' gamut-safe ramps passed; worst unrounded step spread '+(100*worst).toFixed(2)+'%, minimum text contrast '+minText.toFixed(2)+', border/card contrast '+minBorder.toFixed(2));

// Reference promotion is exact-only; preserve the SBURB proposal credit and Lab isolation.
const before413=JSON.stringify(saved());
app.navigate('lab');
app.get('testNumber').value='413';app.get('testForm').onsubmit({preventDefault:noop});
const homestuck=app.get('testResults').innerHTML;
assert.match(homestuck,/413 — SBURB — Homestuck \(April 13\)/);
assert.match(homestuck,/Suggested by gremlin on RNGdle Discord — SBURB/);
assert.doesNotMatch(homestuck,/Suggested by Milo The Protogen[^<]*Reverse Pi slice/);
assert.equal(JSON.stringify(saved()),before413);
console.log('413 Homestuck evidence and original SBURB credit verified in Lab');
