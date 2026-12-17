// Select examples with actual qualification and payout rules, not only membership.
// Run against a calibrated source: node tools/generate-badge-examples.mjs --write
// Without --write, exhaustively check that no better example is available.
import fs from 'node:fs';
import {gameFromSource} from './rank-bootstrap.mjs';

const path=new URL('../index.html',import.meta.url),html=fs.readFileSync(path,'utf8');
const match=html.match(/^const BADGE_EXAMPLES=(.*);$/m);
if(!match)throw Error('Missing example table');
const old=JSON.parse(match[1]),game=gameFromSource(html),{N,BADGES,ctx,PRECALC,CUTS,score,cappedTotal}=game;
if(!/^const DEFER_ROLL_CALIBRATION=false;$/m.test(html)||html.match(/^const CALC_VERSION=(\d+);$/m)?.[1]!==html.match(/^const BAKED_VERSION=(\d+);$/m)?.[1]||CUTS.length!==7)throw Error('Calibrate scoring before selecting examples');
const hiddenIDs=new Set(JSON.parse(html.match(/const secretIds=new Set\((.*?)\);/)[1].replaceAll("'",'"')));
const ep=Object.fromEntries(BADGES.map(b=>[b.id,game.epOf(PRECALC,b.id)])),cap=game.singleDigitCap(BADGES,ep);
const hidden=BADGES.map(b=>hiddenIDs.has(b.id));
// First avoid Transcendent rolls; then avoid revealing another hidden badge;
// then prefer a main, EP-paying badge rather than a covered discovery.
// In an equal-quality class preserve the existing example when possible.
const statsKey=q=>['direct, non-Transcendent, no unrelated hidden badge','covered, non-Transcendent, no unrelated hidden badge','direct, non-Transcendent, unrelated hidden badge','covered, non-Transcendent, unrelated hidden badge','direct, Transcendent, no unrelated hidden badge','covered, Transcendent, no unrelated hidden badge','direct, Transcendent, unrelated hidden badge','covered, Transcendent, unrelated hidden badge'][q];
const chosen=Array(BADGES.length).fill(null),everDirect=new Uint8Array(BADGES.length);
const marks=new Uint32Array(BADGES.length),truth=new Uint8Array(BADGES.length);
let epoch=0,x,full;
function begin(n){x=ctx(n);epoch++;full=null}
function has(i){if(marks[i]!==epoch){marks[i]=epoch;truth[i]=Number(!!BADGES[i].fn(x))}return !!truth[i]}
function evaluate(i){
 if(!full){
  const hits=BADGES.filter((_,j)=>has(j)),r=score(hits,ep,x);
  full={winners:new Set(Object.values(r.winners)),trans:cappedTotal(x.n,r.total,cap)>CUTS.at(-1),secrets:hits.filter(b=>hiddenIDs.has(b.id)).map(b=>b.id)};
 }
 const id=BADGES[i].id,direct=full.winners.has(id),otherHidden=full.secrets.some(s=>s!==id);
 if(direct)everDirect[i]=1;
 return {n:x.n,quality:Number(full.trans)*4+Number(otherHidden)*2+Number(!direct)};
}
function summary(items){const out={};for(const a of items)if(a){const k=statsKey(a.quality);out[k]=(out[k]||0)+1}return out}
for(const [i,b] of BADGES.entries()){
 const n=old[b.id];
 if(Number.isSafeInteger(n)&&n>=0&&n<N){begin(n);if(has(i))chosen[i]=evaluate(i)}
}
const before=chosen.slice();
const pending=BADGES.map((_,i)=>i).filter(i=>chosen[i]?.quality!==0);
let unresolved=pending.length;
for(let n=0;n<N&&unresolved;n++){
 begin(n);
 for(let k=0;k<pending.length;k++){
  const i=pending[k],prior=chosen[i];if(prior?.quality===0||!has(i))continue;
  const a=evaluate(i);
  if(!prior||a.quality<prior.quality){chosen[i]=a;if(a.quality===0)unresolved--}
 }
 if(n%200000===199999)console.error('Scanned '+(n+1)+' / '+N+'; '+unresolved+' without ideal examples');
}
const out={};
for(const [i,b] of BADGES.entries()){
 const a=chosen[i];if(!a)throw Error('No qualifying example for '+b.id);
 begin(a.n);
 if(!has(i)||evaluate(i).quality!==a.quality)throw Error('Invalid selected example for '+b.id);
 out[b.id]=a.n;
}
const line='const BADGE_EXAMPLES='+JSON.stringify(out)+';';
const ordinary=(items)=>items.filter((_,i)=>!hidden[i]);
console.log(JSON.stringify({badges:BADGES.length,changed:BADGES.filter(b=>out[b.id]!==old[b.id]).length,
 before:summary(ordinary(before)),after:summary(ordinary(chosen)),
 alwaysCovered:BADGES.filter((_,i)=>!hidden[i]&&!everDirect[i]).length,
 coveredPreferredToSpoiler:BADGES.filter((_,i)=>!hidden[i]&&chosen[i].quality%2&&everDirect[i]).length},null,2));
if(process.argv.includes('--write'))fs.writeFileSync(path,html.replace(match[0],line));
// Check by ID rather than property order, allowing older generated tables to
// keep a different insertion order when the examples are already optimal.
else if(BADGES.some(b=>old[b.id]!==out[b.id])||Object.keys(old).length!==BADGES.length)throw Error('Examples need refresh; run with --write on staged source');
