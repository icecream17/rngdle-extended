// Local/CI wrapper for the same portable rank-cache engine used by connector development.
// Never changes the live source. Outputs a complete staged release only on success.
import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {rankDigest} from './rank-identity.mjs';
import {gameFromSource,recountRankChunk,mergeRankCounts,fullRankChunk,mergeFullRankChunks} from './rank-bootstrap.mjs';
import {prepareRankUpdate,rankCandidateChunk,mergeRankCandidates,rankScoreCandidates,finishRankUpdate,finalizeRankRelease,verifyRankRelease} from './rank-update.mjs';
import {testRankCache} from './test-rank-cache.mjs';
const args=process.argv.slice(2),has=k=>args.includes(k),get=(k,d=null)=>{const i=args.indexOf(k);if(i<0)return d;if(!args[i+1]||args[i+1].startsWith('--'))throw Error('Missing '+k);return args[i+1]};
const validOptions=new Set(['--target','--out','--base-source','--baseline','--changed','--full','--reuse-counts','--verify-all','--review-qualifications','--review-helpers','--review-graph','--review-witness-dependencies','--review-rank-policy','--review-cap-policy','--review-ep-policy']);
const valueOptions=new Set(['--target','--out','--base-source','--baseline','--changed']);
for(let i=0;i<args.length;i++){if(!validOptions.has(args[i]))throw Error('Unknown option '+args[i]);if(valueOptions.has(args[i]))i++}
if(has('--reuse-counts')&&!has('--full'))throw Error('--reuse-counts requires --full and reviewed unchanged qualification');
const targetFile=get('--target','index.html'),out=get('--out','rank-release'),target=fs.readFileSync(targetFile,'utf8');
const nativeHash=s=>createHash('sha256').update(s,'utf8').digest('hex');
if(rankDigest(target)!==nativeHash(target))throw Error('Portable hash mismatch');
console.log(JSON.stringify(testRankCache(target)));
let release;
if(has('--full')){
 // General safe fallback: exhaustive recount, then exhaustive score pass with exact histogram.
 const g=gameFromSource(target),identity=g.sourceHash,parts=[];let counts;
 if(has('--reuse-counts')){
  const baseFile=get('--base-source'),cacheFile=get('--baseline');if(!baseFile||!cacheFile)throw Error('--reuse-counts requires verified baseline/source');
  const base=fs.readFileSync(baseFile,'utf8'),baseline=JSON.parse(fs.readFileSync(cacheFile,'utf8'));
  verifyRankRelease(base,baseline);const old=gameFromSource(base);
  if(old.N!==g.N||old.BADGES.length!==g.BADGES.length||g.BADGES.some(b=>!Object.hasOwn(baseline.counts,b.id)))throw Error('Cannot reuse counts across universe/ID changes');
  counts=baseline.counts;console.log('Reviewed count reuse; full score chunks will still verify every count.');
 }else{for(let from=0;from<g.N;from+=100000){parts.push(recountRankChunk(g,identity,from,Math.min(from+100000,g.N)));console.log('Counted '+Math.min(from+100000,g.N)+'/'+g.N)}counts=mergeRankCounts(g,identity,parts)}
 const staged=target.replace(/const PRECALC=\{[^\n]*\};/,'const PRECALC='+JSON.stringify(counts)+';'),next=gameFromSource(staged);
 let floor=Math.max(1,g.CUTS[5]||1),report;
 for(let attempt=0;attempt<2;attempt++){
  const chunks=[];for(let from=0;from<next.N;from+=100000){chunks.push(fullRankChunk(next,next.sourceHash,from,Math.min(from+100000,next.N),floor,{verifyAll:has('--verify-all')}));console.log('Scored '+Math.min(from+100000,next.N)+'/'+next.N)}
  try{report=mergeFullRankChunks(next,next.sourceHash,chunks,floor);break}catch(e){if(attempt||!Number.isSafeInteger(e.tailFloor))throw e;floor=e.tailFloor;console.log('Rebuilding retained top tail at exact new floor '+floor)}
 }
 release=finalizeRankRelease(staged,report);
}else{
 const baseFile=get('--base-source'),cacheFile=get('--baseline'),changed=get('--changed');
 if(!baseFile||!cacheFile||changed===null)throw Error('Require --base-source PATH --baseline PATH --changed none|ID,ID, or --full');
 const base=fs.readFileSync(baseFile,'utf8'),baseline=JSON.parse(fs.readFileSync(cacheFile,'utf8'));
 if(nativeHash(base)!==baseline.sourceHash)throw Error('Baseline source mismatch');
 const review={base:baseline.sourceIdentity,target:rankDigest(target),targetHash:rankDigest(target),changed:changed==='none'?[]:changed.split(','),reviewQualifications:has('--review-qualifications'),reviewHelpers:has('--review-helpers'),reviewGraph:has('--review-graph'),reviewWitnessDependencies:has('--review-witness-dependencies'),reviewRankPolicy:has('--review-rank-policy'),reviewCapPolicy:has('--review-cap-policy'),reviewEPPolicy:has('--review-ep-policy')};
 const p=prepareRankUpdate(base,target,baseline,review),chunks=[];
 for(let from=0;from<p.old.N;from+=100000)chunks.push(rankCandidateChunk(p,from,Math.min(from+100000,p.old.N)));
 const s=mergeRankCandidates(p,chunks),scores=[];console.log('Selected '+s.candidates.length+' candidate rolls');
 for(let from=0;from<s.candidates.length;from+=10000){scores.push(rankScoreCandidates(p,s,from,Math.min(from+10000,s.candidates.length)));console.log('Rescored '+Math.min(from+10000,s.candidates.length)+'/'+s.candidates.length)}
 release=finalizeRankRelease(target,finishRankUpdate(p,s,scores));
}
const check=verifyRankRelease(release.html,release.baseline);
if(nativeHash(release.html)!==check.sourceHash||nativeHash(JSON.stringify(release.baseline.summary))!==check.summaryHash)throw Error('Native hash mismatch');
const {summary,...report}=release.baseline;const parent=path.dirname(path.resolve(out));
fs.mkdirSync(parent,{recursive:true});if(fs.existsSync(out))throw Error('Output exists; choose a new output directory');
const tmp=fs.mkdtempSync(path.join(parent,'.rank-release-'));
try{
 fs.writeFileSync(path.join(tmp,'index.html'),release.html);
 fs.writeFileSync(path.join(tmp,'baseline.json'),JSON.stringify(release.baseline));
 fs.writeFileSync(path.join(tmp,'report.json'),JSON.stringify({...report,verified:check},null,2)+'\n');
 fs.renameSync(tmp,out);
}catch(e){fs.rmSync(tmp,{recursive:true,force:true});throw e}
console.log(JSON.stringify(check));console.log('Staged release ready in '+out+'; publish source, report and cache pointer together only after verified cache storage.');
