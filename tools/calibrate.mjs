// Standard calibration entry point. Node 18+, run from repository root.
import fs from 'node:fs';
import path from 'node:path';
import {loadGame,prepareCache,planMembership,readMember,readJSON,atomic,hash} from './cache-io.mjs';
import {scoreState,selectCandidates,indexedScorer} from './calibration-core.mjs';
const args=process.argv.slice(2),has=s=>args.includes(s),option=(s,d)=>{const i=args.indexOf(s);if(i<0)return d;if(!args[i+1]||args[i+1].startsWith('--'))throw Error('Missing value '+s);return args[i+1]};
const source=option('--source','index.html'),dir=option('--cache-dir','.rngdle-cache'),game=loadGame(source),{N,BADGES,PRECALC}=game;
const baselineFile=path.join(dir,'baseline.json'),scoreFile=path.join(dir,'scores.f64le'),baselineSource=path.join(dir,'baseline.html');
let old=null,scores=null;
try{
 old=readJSON(baselineFile);const bytes=fs.readFileSync(scoreFile);
 if(old.N!==N||old.scoreHash!==hash(bytes)||bytes.length!==N*8||hash(fs.readFileSync(baselineSource))!==old.sourceHash)throw Error('baseline integrity');
 scores=new Float64Array(N);for(let n=0;n<N;n++){scores[n]=bytes.readDoubleLE(n*8);if(!Number.isSafeInteger(scores[n])||scores[n]<0)throw Error('invalid old score')}
}catch(e){console.log('No usable score baseline: '+e.message);old=null;scores=null}
if(has('--status')){console.log(JSON.stringify({baseline:old?.sourceHash||null,target:game.sourceHash,helperChanged:old?old.helperHash!==game.helperHash:null,declChanged:old?old.declarationHash!==game.declarationHash:null,rulesChanged:old?old.rulesHash!==game.rulesHash:null,coreChanged:old?old.coreHash!==game.coreHash:null},null,2));process.exit(0)}
const reviewPath=option('--review',null),review=reviewPath?readJSON(reviewPath):null;
const plan=planMembership(game,has('--rebuild')?null:old,has('--rebuild')?null:review),cache=prepareCache(game,{dir,plan,rebuild:has('--rebuild'),verify:has('--verify-cache')});
const members=Object.fromEntries(cache.records.map(m=>[m.id,{key:m.key,fingerprint:m.fingerprint,count:m.count,sha256:m.sha256}]));
const counts=Object.fromEntries(BADGES.map(b=>[b.id,members[b.id].count])),changedCounts=BADGES.filter(b=>PRECALC[b.id]!==counts[b.id]).map(b=>b.id);
console.log(JSON.stringify({cached:cache.records.length,reused:cache.records.filter(m=>m.reused).length,bytes:cache.bytes,changedCounts}));
if(has('--cache-only'))process.exit(0);
const next=scoreState(game,members),oldCache=new Map(),getOld=id=>{
 if(!oldCache.has(id)){const current=members[id],entry=old.members[id];if(current?.key===entry.key&&current?.sha256===entry.sha256)oldCache.set(id,cache.bits.get(id));else oldCache.set(id,readMember(dir,id,entry,N).bits)}
 return oldCache.get(id);
};
let candidates;
try{candidates=selectCandidates(old,next,getOld,id=>cache.bits.get(id),{reviewGraph:!!review?.reviewGraph,full:has('--full')||has('--rebuild')})}
catch(e){console.log('Incremental candidate fallback: '+e.message);candidates=selectCandidates(null,next,()=>null,()=>null,{full:true})}
if(!scores)scores=new Float64Array(N);
const kernel=indexedScorer(game,counts,cache.bits);let rescored=0;
for(let n=0;n<N;n++){
 const affected=!!(candidates.mask[n>>3]&(1<<(n&7))),verify=n%997===0||n<10;
 if(affected){scores[n]=kernel.at(n,verify);rescored++}
 else if(verify&&kernel.at(n,true)!==scores[n])throw Error('Unchanged score mismatch '+n+'; rerun without review and with --full --rebuild');
 if(n%100000===99999)console.log('Scoring '+(n+1)+'/'+N+'; rescored '+rescored);
}
if(has('--compare-full')){for(let n=0;n<N;n++)if(kernel.at(n,n%997===0||n<10)!==scores[n])throw Error('Incremental/full mismatch '+n)}
const cuts=game.cutsOf(scores),top=[];for(let n=0;n<N;n++)if(scores[n]>cuts[6])top.push([n,scores[n]]);top.sort((a,b)=>b[1]-a[1]||a[0]-b[0]);
const bytes=Buffer.alloc(N*8);for(let n=0;n<N;n++)bytes.writeDoubleLE(scores[n],n*8);
const scoreHash=hash(bytes),report={sourceHash:game.sourceHash,qualificationHash:game.qualificationHash,counts,changedCounts,cuts,cap:kernel.cap,top,scoreHash,cacheBytes:cache.bytes,badgeCount:BADGES.length,rescored,full:candidates.full,changedIds:candidates.changed,reasons:candidates.reasons,reused:cache.records.filter(m=>m.reused).length,...kernel.stats(),compareFull:has('--compare-full')};
let baked=game.html;
if(has('--bake')){
 if(hash(fs.readFileSync(source))!==game.sourceHash)throw Error('Source changed during calculation');
 const ver=Number(game.html.match(/const CALC_VERSION=(\d+);/)?.[1]);if(!Number.isSafeInteger(ver))throw Error('Missing calculation version');
 const replace=(re,value)=>{if(!re.test(baked))throw Error('Missing bake marker '+re);baked=baked.replace(re,value)};
 replace(/const PRECALC=\{[^\n]*\};/,'const PRECALC='+JSON.stringify(counts)+';');
 replace(/const CUTS=\[[^\n]*\];/,'const CUTS='+JSON.stringify(cuts)+';');
 replace(/const BAKED_VERSION=\d+;/,'const BAKED_VERSION='+ver+';');
 replace(/const DEFER_ROLL_CALIBRATION=(true|false);/,'const DEFER_ROLL_CALIBRATION=false;');
 new Function(baked.match(/<script>([\s\S]*)<\/script>/)[1]);
 report.bakedSourceHash=hash(baked);report.version=ver;atomic(source,baked);
}
atomic(scoreFile,bytes);atomic(baselineSource,baked);atomic(path.join(dir,'report.json'),JSON.stringify(report,null,2)+'\n');
// Write manifest LAST: interrupted updates are detected by hashes and fall back safely.
atomic(baselineFile,JSON.stringify({...next,sourceHash:hash(baked),scoreHash},null,2)+'\n');
if(has('--prune')){const root=path.join(dir,'members');if(fs.existsSync(root))for(const id of fs.readdirSync(root)){const folder=path.join(root,id);if(!fs.statSync(folder).isDirectory())continue;for(const name of fs.readdirSync(folder))if(/^[a-f0-9]{64}\.(bin|json)$/.test(name)&&name.split('.')[0]!==members[id]?.key)fs.unlinkSync(path.join(folder,name));if(!fs.readdirSync(folder).length)fs.rmdirSync(folder)}}
if(has('--bake'))atomic(option('--report','docs/calibration-v'+report.version+'.json'),JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify({cuts,cap:report.cap,transcendant:top.length,rescored,full:report.full,checks:report.checks,strictChecks:report.strictChecks,cycleChecks:report.cycleChecks,scoreHash},null,2));
