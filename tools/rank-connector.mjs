// Connector adapter. No network globals: callers supply the authorized GitHub tools.
// Normal usage: load context, inspect full diff, calculate/finalize, persist cache,
// prepare release branch, then explicitly promote the verified final commit.
// Never call promotion until the author has authorized the gameplay change.
import {rankDigest} from './rank-identity.mjs';
import {describeRankChange,verifyRankManifest,verifyRankRelease,makeRankManifest,incrementalRankUpdate,finalizeRankRelease} from './rank-update.mjs';
const pointer='docs/rank-cache-current.json';
const safeLabel=s=>typeof s==='string'&&/^[a-z0-9][a-z0-9-]{0,79}$/.test(s);
const versionOf=s=>Number(s.match(/const CALC_VERSION=(\d+);/)?.[1]);
const normalizedSource=s=>s.replace(/const PRECALC=\{[^\n]*\};/,'const PRECALC={};').replace(/const CUTS=\[[^\n]*\];/,'const CUTS=[];').replace(/const BAKED_VERSION=\d+;/,'const BAKED_VERSION=0;').replace(/const DEFER_ROLL_CALIBRATION=(true|false);/,'const DEFER_ROLL_CALIBRATION=true;');
function connectorAPI(tools,repository){
 const fetch=(path,ref)=>tools.mcp__GitHub__fetch_file({repository_full_name:repository,path,ref}).then(x=>x.result);
 const head=ref=>tools.mcp__GitHub__fetch_commit({repo_full_name:repository,commit_sha:ref}).then(x=>x.result.commit.sha);
 const branch=(branch_name,sha)=>tools.mcp__GitHub__create_branch({repository_full_name:repository,branch_name,sha});
 const create=(branch,path,content,message)=>tools.mcp__GitHub__create_file({repository_full_name:repository,branch,path,content,message}).then(x=>x.result.commit_sha);
 const update=(branch,path,sha,content,message)=>tools.mcp__GitHub__update_file({repository_full_name:repository,branch,path,sha,content,message}).then(x=>x.result.commit_sha);
 return {fetch,head,branch,create,update};
}
export async function loadConnectorRankContext(tools,repository,{baseRef='main'}={}){
 const io=connectorAPI(tools,repository),mainSha=await io.head(baseRef);
 const [live,p]=await Promise.all([io.fetch('index.html',mainSha),io.fetch(pointer,mainSha)]),manifest=JSON.parse(p.content);
 if(manifest.repository!==repository)throw Error('Manifest repository mismatch');
 const [source,cache]=await Promise.all([io.fetch(manifest.sourcePath,manifest.ref),io.fetch(manifest.baselinePath,manifest.ref)]);
 if(source.sha!==manifest.sourceBlob||cache.sha!==manifest.baselineBlob)throw Error('Pinned blob identity mismatch');
 const {baseline,check}=verifyRankManifest(manifest,source.content,cache.content);
 if(versionOf(live.content)!==check.version||!live.content.includes('const BAKED_VERSION='+check.version+';')||!live.content.includes('const DEFER_ROLL_CALIBRATION=false;'))throw Error('Live version differs from calibrated baseline');
 const liveCounts=JSON.parse(live.content.match(/const PRECALC=(\{[^\n]*\});/)[1]),liveCuts=JSON.parse(live.content.match(/const CUTS=(\[[^\n]*\]);/)[1]);
 if(Object.keys(liveCounts).length!==Object.keys(baseline.counts).length||Object.keys(liveCounts).some(id=>liveCounts[id]!==baseline.counts[id])||JSON.stringify(liveCuts)!==JSON.stringify(baseline.cuts))throw Error('Live baked constants differ from pinned calibration');
 return {repository,baseRef,mainSha,live,manifest,pointerBlob:p.sha,source:source.content,baseline,check,liveMatchesPinned:rankDigest(live.content)===manifest.sourceHash};
}
export function connectorRankReview(context,targetHtml,review){
 if(!context.liveMatchesPinned&&!review.reviewLiveDiff)throw Error('Live source differs from pinned source: review complete intervening diff first');
 const diagnosis=describeRankChange(context.source,targetHtml);
 const version=versionOf(targetHtml),old=versionOf(context.live.content);
 if(!Number.isSafeInteger(version)||version<old)throw Error('Invalid target version');
 if(diagnosis.added.length||diagnosis.removed.length||diagnosis.modified.length||diagnosis.families.length||diagnosis.orderChanged||diagnosis.addedEdges.length||diagnosis.removedEdges.length||diagnosis.sections.core||diagnosis.sections.policy||diagnosis.sections.capPolicy||diagnosis.sections.epPolicy||review.reviewEPPolicy||review.changed?.length){
  if(version<=old)throw Error('Scoring/qualification/rank changes require a new CALC_VERSION');
 }
 // Do not fill in review flags from diagnosis: that is not a dependency audit.
 if(review.base!==context.baseline.sourceIdentity||review.targetHash!==diagnosis.targetHash)throw Error('Review does not bind exact source');
 return diagnosis;
}
export function calculateConnectorRankRelease(context,targetHtml,review){
 connectorRankReview(context,targetHtml,review);
 const report=incrementalRankUpdate(context.source,targetHtml,context.baseline,review);
 if(versionOf(targetHtml)===versionOf(context.live.content)&&(report.changedScores||JSON.stringify(report.cuts)!==JSON.stringify(context.baseline.cuts)||report.cap!==context.baseline.cap||Object.keys(report.counts).length!==Object.keys(context.baseline.counts).length||Object.keys(report.counts).some(id=>report.counts[id]!==context.baseline.counts[id])))throw Error('Calibration changed without CALC_VERSION bump');
 return finalizeRankRelease(targetHtml,report);
}
export async function persistConnectorRankCache(tools,context,targetHtml,release,label){
 if(!safeLabel(label))throw Error('Unique lowercase release label required');
 const io=connectorAPI(tools,context.repository);
 if(await io.head(context.baseRef)!==context.mainSha)throw Error('Live head changed; reload and review before persistence');
 if(normalizedSource(targetHtml)!==normalizedSource(release.html))throw Error('Baked output differs from reviewed target beyond calibration constants');
 const check=verifyRankRelease(release.html,release.baseline);
 if(check.version<versionOf(context.live.content))throw Error('Version downgrade');
 if(check.version===versionOf(context.live.content)&&(release.baseline.summaryHash!==context.baseline.summaryHash||JSON.stringify(check.cuts)!==JSON.stringify(context.baseline.cuts)||check.cap!==context.baseline.cap||Object.keys(release.baseline.counts).length!==Object.keys(context.baseline.counts).length||Object.keys(release.baseline.counts).some(id=>release.baseline.counts[id]!==context.baseline.counts[id])))throw Error('Changed calibration requires new version');
 const branch='calibration/cache-'+label,baselinePath='calibration-cache/baseline-v'+check.version+'.json';
 // New dedicated branch: existing pinned snapshots cannot be overwritten.
 await io.branch(branch,context.mainSha);
 if(release.html!==context.live.content)await io.update(branch,'index.html',context.live.sha,release.html,'Store verified baked source for '+label);
 const ref=await io.create(branch,baselinePath,JSON.stringify(release.baseline),'Store exact rank cache for '+label);
 const [source,cache]=await Promise.all([io.fetch('index.html',ref),io.fetch(baselinePath,ref)]);
 if(source.content!==release.html||rankDigest(cache.content)!==rankDigest(JSON.stringify(release.baseline)))throw Error('Persisted cache/source mismatch');
 const manifest=makeRankManifest({repository:context.repository,ref,branch,sourcePath:'index.html',baselinePath,sourceBlob:source.sha,baselineBlob:cache.sha},source.content,cache.content);
 return {manifest,baseSha:context.mainSha,baseRef:context.baseRef,label};
}
export async function writeConnectorPromotion(tools,snapshot){
 const m=snapshot.manifest,io=connectorAPI(tools,m.repository),base=await loadConnectorRankContext(tools,m.repository,{baseRef:snapshot.baseRef});
 if(base.mainSha!==snapshot.baseSha)throw Error('Live head changed; re-review against current base');
 const [source,cache]=await Promise.all([io.fetch(m.sourcePath,m.ref),io.fetch(m.baselinePath,m.ref)]);
 if(source.sha!==m.sourceBlob||cache.sha!==m.baselineBlob)throw Error('Cache snapshot blob mismatch');
 const {baseline,check}=verifyRankManifest(m,source.content,cache.content);
 if(!safeLabel(snapshot.label)||check.version<base.check.version)throw Error('Invalid release snapshot');
 const branch='calibration/release-'+snapshot.label;
 const reportPath='docs/rank-release-v'+check.version+'-'+check.sourceHash.slice(0,12)+'.json';
 const {summary,...report}=baseline;
 const smallReport={...report,cacheRef:m.ref,cachePath:m.baselinePath,fileHash:m.fileHash,verified:check};
 await io.branch(branch,base.mainSha);
 if(source.content!==base.live.content)await io.update(branch,'index.html',base.live.sha,source.content,'Stage baked game '+snapshot.label);
 await io.create(branch,reportPath,JSON.stringify(smallReport,null,2)+'\n','Stage verified small calibration report');
 const head=await io.update(branch,pointer,base.pointerBlob,JSON.stringify(m,null,2)+'\n','Stage exact cache pointer with calibrated game');
 return {branch,head,reportPath};
}
// Read-only recovery: safe after a timeout/tool limit following the staging writes.
export async function verifyConnectorPromotion(tools,snapshot,expectedHead=null){
 const m=snapshot.manifest,io=connectorAPI(tools,m.repository),branch='calibration/release-'+snapshot.label,head=await io.head(branch);
 if(expectedHead&&head!==expectedHead)throw Error('Release head moved');
 if(await io.head(snapshot.baseRef)!==snapshot.baseSha)throw Error('Base head moved; stop');
 const reportPath='docs/rank-release-v'+m.version+'-'+m.sourceHash.slice(0,12)+'.json';
 const [game,p,proof,cache]=await Promise.all([io.fetch('index.html',head),io.fetch(pointer,head),io.fetch(reportPath,head),io.fetch(m.baselinePath,m.ref)]);
 const {baseline,check}=verifyRankManifest(m,game.content,cache.content),{summary,...report}=baseline;
 const expectedReport={...report,cacheRef:m.ref,cachePath:m.baselinePath,fileHash:m.fileHash,verified:check};
 if(rankDigest(p.content)!==rankDigest(JSON.stringify(m,null,2)+'\n')||rankDigest(proof.content)!==rankDigest(JSON.stringify(expectedReport,null,2)+'\n')||game.sha!==m.sourceBlob||cache.sha!==m.baselineBlob)throw Error('Staged release mismatch');
 return {repository:m.repository,baseRef:snapshot.baseRef,baseSha:snapshot.baseSha,branch,head,reportPath,sourceHash:m.sourceHash,summaryHash:m.summaryHash,manifest:m};
}
export async function prepareConnectorPromotion(tools,snapshot){const staged=await writeConnectorPromotion(tools,snapshot);return verifyConnectorPromotion(tools,snapshot,staged.head)}
export async function promoteConnectorRelease(tools,staged){
 // Atomic fast-forward: all three files appear together. Never force-push.
 const io=connectorAPI(tools,staged.repository);
 if(await io.head(staged.baseRef)!==staged.baseSha||await io.head(staged.branch)!==staged.head)throw Error('Base/release head moved; stop');
 const [game,p,proof]=await Promise.all([io.fetch('index.html',staged.head),io.fetch(pointer,staged.head),io.fetch(staged.reportPath,staged.head)]),m=JSON.parse(p.content),report=JSON.parse(proof.content);
 const cache=await io.fetch(m.baselinePath,m.ref);
 const {check}=verifyRankManifest(m,game.content,cache.content);
 if(m.sourceHash!==staged.sourceHash||m.summaryHash!==staged.summaryHash||report.sourceHash!==check.sourceHash||report.summaryHash!==check.summaryHash||report.fileHash!==m.fileHash)throw Error('Release report/pointer mismatch');
 const res=await tools.mcp__GitHub__update_ref({repository_full_name:staged.repository,branch_name:staged.baseRef,sha:staged.head,expected_sha:staged.baseSha,force:false});
 if(!res.result.success||await io.head(staged.baseRef)!==staged.head)throw Error('Atomic promotion not confirmed');
 return {promoted:true,ref:staged.baseRef,head:staged.head,check};
}
