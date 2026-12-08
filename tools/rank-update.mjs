// Connector-friendly reviewed incremental calibration using a complete exact rank baseline.
// All expensive arrays are local to the invocation; persist only compact summaries.
import {rankDigest} from './rank-identity.mjs';
import {gameFromSource,graphGamePairFromSource} from './rank-bootstrap.mjs';
import {graphOf,indexedScorer} from './calibration-core.mjs';
import {updateRankSummary,accumulatorForSummary} from './rank-cache.mjs';

export function rankSourceSections(html){
 const start=html.indexOf('//=== BADGES_START'),decl=html.indexOf('const BADGES=',start),rules=html.indexOf('const rarity=',decl),core=html.indexOf('function familyPrecedes',rules),end=html.indexOf('//=== BADGES_END',core);
 if(start<0||decl<0||rules<0||core<0||end<0)throw Error('Invalid source markers');
 const policy=html.indexOf('function cutsOf(',core),cap=html.indexOf('function singleDigitCap(',core),capped=html.indexOf('const cappedTotal=',cap);
 if(policy<0||policy>end||cap<core||capped<cap||capped>policy)throw Error('Missing scoring/cap/cutoff policy markers');
 const ruleText=html.slice(rules,core),epLine=ruleText.match(/^const epOf=[^\n]*;$/m)?.[0];
 if(!epLine)throw Error('Missing EP policy marker');
 return {helper:html.slice(start,decl),declaration:html.slice(decl,rules),rules:ruleText.replace(epLine,''),epPolicy:epLine,core:html.slice(core,cap)+html.slice(capped,policy),capPolicy:html.slice(cap,capped),policy:html.slice(policy,end)};
}
const mapBadges=g=>new Map(g.BADGES.map(b=>[b.id,b]));
const fingerprint=b=>JSON.stringify([String(b.fn),b.divisor,b.includeZero,b.referenceMode,b.referenceEntries]);
const key=e=>JSON.stringify([e.a,e.b,e.kind,e.test||'']);
function validCounts(counts,g){
 const ids=mapBadges(g);if(ids.size!==g.BADGES.length||Object.keys(counts).length!==ids.size||[...ids].some(([id])=>!Number.isInteger(counts[id])||counts[id]<0||counts[id]>g.N))throw Error('Invalid qualification counts');
}
function sameCounts(a,b){return Object.keys(a).length===Object.keys(b).length&&Object.keys(a).every(k=>a[k]===b[k])}
function sameArray(a,b){return JSON.stringify(a)===JSON.stringify(b)}
export function prepareRankUpdate(baseHtml,targetHtml,baseline,review,{shareInitialization=false}={}){
 if(!review||review.base!==baseline.sourceIdentity||typeof review.target!=='string'||!review.target||!Array.isArray(review.changed)||review.changed.some(id=>typeof id!=='string'))throw Error('Review must bind baseline and target source identities and changed IDs');
 const p=rankSourceSections(baseHtml),q=rankSourceSections(targetHtml);
 if(shareInitialization&&(!review.reviewGraph||!review.reviewWitnessDependencies||!review.reviewSharedInitialization||review.changed.length||p.helper!==q.helper||p.declaration!==q.declaration))throw Error('Shared initialization requires explicit graph and dependency review');
 const [old,next]=shareInitialization?graphGamePairFromSource(baseHtml,targetHtml):[gameFromSource(baseHtml),gameFromSource(targetHtml)];
 if(old.N!==next.N||old.N!==baseline.N||p.core!==q.core)throw Error('Universe or scoring core changed: full rebuild required');
 const standardCap='(n,total,cap)=>n<2?Math.min(total,cap):total';
 if(String(old.cappedTotal).replace(/\s/g,'')!==standardCap||String(next.cappedTotal).replace(/\s/g,'')!==standardCap)throw Error('Unsupported cap application; update candidate proof and scorer before incremental use');
 if(p.capPolicy!==q.capPolicy&&!review.reviewCapPolicy)throw Error('Cap policy change requires review');
 if((p.epPolicy!==q.epPolicy||String(old.epOf)!==String(next.epOf))&&!review.reviewEPPolicy)throw Error('EP policy change requires review or full rebuild');
 if(p.policy!==q.policy&&(!review.reviewRankPolicy||baseline.summary.format!=='full-rank-v1'))throw Error('Cutoff policy change requires reviewed order-independent seven-cut policy and full histogram');
 if(old.sourceHash!==baseline.sourceHash||next.sourceHash!==review.targetHash||baseline.summaryHash!==rankDigest(JSON.stringify(baseline.summary)))throw Error('Source or baseline summary hash mismatch');
 const a=mapBadges(old),b=mapBadges(next),changed=new Set(review.changed);
 if(changed.size!==review.changed.length)throw Error('Duplicate reviewed ID');
 for(const id of changed)if(!a.has(id)&&!b.has(id))throw Error('Unknown reviewed ID '+id);
 if(p.helper!==q.helper&&!review.reviewHelpers)throw Error('Shared helper changes need a complete dependency review');
 if((p.helper!==q.helper||p.declaration!==q.declaration)&&!review.reviewQualifications)throw Error('Qualification/declaration source changes need explicit review of changed IDs and captures');
 if(p.rules!==q.rules&&!review.reviewGraph)throw Error('Graph source changes need review');
 // Family tie order is currently the declaration order; do not treat a changed
 // BADGE_ORDER construction as an ordinary edge edit.
 const orderDecl=t=>t.match(/^const BADGE_ORDER=[^\n]*;$/m)?.[0];
 if(!orderDecl(p.rules)||orderDecl(p.rules)!==orderDecl(q.rules))throw Error('Family priority implementation changed: audit scorer and use full rebuild');
 validCounts(baseline.counts,old);
 if(!sameCounts(old.PRECALC,baseline.counts)||!sameArray(old.CUTS,baseline.cuts))throw Error('Baseline source/count/cut mismatch');
 const acc=accumulatorForSummary(baseline.summary,old.cutsOf);acc.merge(baseline.summary);const verified=acc.result(old.N);
 if(!sameArray(verified.cuts,baseline.cuts)||!sameArray(verified.top,baseline.top))throw Error('Baseline histogram/report mismatch');
 const oldEP=Object.fromEntries(old.BADGES.map(v=>[v.id,old.epOf(baseline.counts,v.id)])),oldCap=old.singleDigitCap(old.BADGES,oldEP);
 if(oldCap!==baseline.cap)throw Error('Baseline cap mismatch');
 const oldIds=new Set(),newIds=new Set(),oldPairs=[],newPairs=[],strict=[];
 for(const id of new Set([...a.keys(),...b.keys()])){
  const u=a.get(id),v=b.get(id);
  if(!u||!v)changed.add(id);
  else if(fingerprint(u)!==fingerprint(v)&&!changed.has(id))throw Error('Changed predicate metadata missing from review: '+id);
 }
 const markId=id=>{if(a.has(id))oldIds.add(id);if(b.has(id))newIds.add(id)};
 for(const id of changed)markId(id);
 const epChanged=[];
 if(review.reviewEPPolicy){
  if(changed.size)throw Error('Combined EP policy and qualification changes require full rebuild or separate staged updates');
  for(const id of a.keys()){const value=next.epOf(baseline.counts,id);if(!Number.isSafeInteger(value)||value<0)throw Error('Invalid EP for '+id);if(value!==oldEP[id]){epChanged.push(id);markId(id)}}
 }
 for(const [id,u] of a)if(b.has(id)&&u.fam!==b.get(id).fam)markId(id);
 // Relative family order matters for ties. Mark all surviving members if it changes.
 const fams=new Set(next.BADGES.map(v=>v.fam));
 for(const fam of fams){
  const prev=old.BADGES.filter(v=>v.fam===fam&&b.get(v.id)?.fam===fam).map(v=>v.id),curr=next.BADGES.filter(v=>v.fam===fam&&a.get(v.id)?.fam===fam).map(v=>v.id);
  if(!sameArray(prev,curr))for(const id of [...prev,...curr])markId(id);
 }
 const prev=graphOf(old),curr=graphOf(next),pm=new Map(prev.map(e=>[key(e),e])),cm=new Map(curr.map(e=>[key(e),e]));
 for(const e of [...prev,...curr])if(e.a===e.b||!(prev.includes(e)?a:b).has(e.a)||!(prev.includes(e)?a:b).has(e.b))throw Error('Invalid edge '+e.a+'→'+e.b);
 for(const [k,e] of pm)if(!cm.has(k))oldPairs.push(e);
 for(const [k,e] of cm)if(!pm.has(k))newPairs.push(e);
 // Witness functions can capture changed helpers. Skip the conservative witness union
 // only for a proved single-line co-earned-rule edit with all other source unchanged.
 const stripConditional=t=>t.replace(/^const CONDITIONAL_SUPERSEDES=\[[^\n]*\];$/m,'');
 const simpleConditional=p.helper===q.helper&&p.declaration===q.declaration&&stripConditional(p.rules)===stripConditional(q.rules)&&p.rules!==q.rules;
 if((p.helper!==q.helper||p.declaration!==q.declaration||p.rules!==q.rules)&&!simpleConditional&&!review.reviewWitnessDependencies){
  oldPairs.push(...prev.filter(e=>e.kind==='witness'));newPairs.push(...curr.filter(e=>e.kind==='witness'));
 }
 // Validate new/possibly invalid strict edges globally, including source-only rolls.
 for(const e of curr)if(e.kind==='strict'&&(!pm.has(key(e))||changed.has(e.a)||changed.has(e.b)))strict.push(e);
 const reviewHash=rankDigest(JSON.stringify({schema:'rank-review-v3',base:old.sourceHash,target:next.sourceHash,summary:baseline.summaryHash,changed:[...changed].sort(),qualifications:!!review.reviewQualifications,helpers:!!review.reviewHelpers,graph:!!review.reviewGraph,witnessDependencies:!!review.reviewWitnessDependencies,rankPolicy:!!review.reviewRankPolicy,capPolicy:!!review.reviewCapPolicy,epPolicy:!!review.reviewEPPolicy,...(shareInitialization?{sharedInitialization:true}:{})}));
 return {old,next,baseline,review,reviewHash,epChanged,changed:[...changed],oldIds:[...oldIds],newIds:[...newIds],oldPairs,newPairs,strict,oldCap,a,b,sharedQualifications:p.helper===q.helper&&p.declaration===q.declaration&&changed.size===0};
}

// The candidate scan evaluates only changed predicates and graph endpoints.
// Complete scans of disjoint ranges may be checkpointed; counts and source identities travel with them.
export function rankCandidateChunk(plan,from=0,to=plan.old.N){
 const {old,next,a,b,changed,oldIds,newIds,oldPairs,newPairs,strict}=plan;
 if(!Number.isInteger(from)||!Number.isInteger(to)||from<0||to>old.N||from>=to)throw Error('Invalid candidate range');
 const oldCounts=Object.fromEntries(changed.filter(id=>a.has(id)).map(id=>[id,0])),newCounts=Object.fromEntries(changed.filter(id=>b.has(id)).map(id=>[id,0]));
 const candidates=[];let strictChecks=0;
 // With no possible score-affecting dependencies, only the cap boundary is needed.
 const scan=changed.length||oldIds.length||newIds.length||oldPairs.length||newPairs.length||strict.length;
 for(let n=from;n<(scan?to:Math.min(to,10));n++){
  let ox,nx;const om=new Map(),nm=new Map();
  const o=id=>{if(!om.has(id))om.set(id,!!a.get(id).fn(ox??=old.ctx(n)));return om.get(id)};
  const v=id=>{if(!nm.has(id))nm.set(id,!!b.get(id).fn(nx??=next.ctx(n)));return nm.get(id)};
  let affected=n<10;
  for(const id of Object.keys(oldCounts))if(o(id)){oldCounts[id]++;affected=true}
  for(const id of Object.keys(newCounts))if(v(id)){newCounts[id]++;affected=true}
  for(const e of strict)if(v(e.a)){strictChecks++;if(!v(e.b))throw Error('Strict implication failed at '+n+': '+e.a+'→'+e.b)}
  if(!affected)affected=oldIds.some(o)||newIds.some(v)||oldPairs.some(e=>o(e.a)&&o(e.b))||newPairs.some(e=>v(e.a)&&v(e.b));
  if(affected)candidates.push(n);
 }
 const payload={base:plan.review.base,target:plan.review.target,reviewHash:plan.reviewHash,from,to,oldCounts,newCounts,strictChecks,candidates};return {...payload,checkpointHash:rankDigest(JSON.stringify(payload))};
}

export function mergeRankCandidates(plan,chunks){
 let pos=0,strictChecks=0;const candidates=[],counts={...plan.baseline.counts},oldCounts={},newCounts={};
 for(const id of plan.changed){delete counts[id];if(plan.a.has(id))oldCounts[id]=0;if(plan.b.has(id))newCounts[id]=0}
 for(const c of [...chunks].sort((a,b)=>a.from-b.from)){
  const {checkpointHash,...payload}=c;if(checkpointHash!==rankDigest(JSON.stringify(payload)))throw Error('Candidate checkpoint hash mismatch');
  if(c.reviewHash!==plan.reviewHash||c.base!==plan.review.base||c.target!==plan.review.target||c.from!==pos||c.to<=pos||c.to>plan.old.N)throw Error('Incomplete or mismatched candidate range');
  let last=c.from-1;for(const n of c.candidates){if(!Number.isInteger(n)||n<=last||n>=c.to)throw Error('Invalid candidate order');candidates.push(n);last=n}
  for(const [totals,actual] of [[oldCounts,c.oldCounts],[newCounts,c.newCounts]]){
   if(Object.keys(actual).length!==Object.keys(totals).length)throw Error('Missing changed count');
   for(const id of Object.keys(totals)){const n=actual[id];if(!Number.isInteger(n)||n<0||n>c.to-c.from)throw Error('Invalid changed count '+id);totals[id]+=n}
  }
  if(!Number.isSafeInteger(c.strictChecks)||c.strictChecks<0)throw Error('Invalid strict check count');
  strictChecks+=c.strictChecks;pos=c.to;
 }
 if(pos!==plan.old.N||Object.keys(oldCounts).some(id=>oldCounts[id]!==plan.baseline.counts[id]))throw Error('Candidate scan incomplete or old count mismatch');
 for(let n=0;n<Math.min(10,plan.old.N);n++)if(candidates[n]!==n)throw Error('Missing cap boundary');
 Object.assign(counts,newCounts);validCounts(counts,plan.next);
 // A future EP formula might couple badges; the affected-union proof is invalid
 // if any unmarked badge's EP changes. Never silently reuse such a baseline.
 for(const id of plan.a.keys())if(plan.b.has(id)&&!plan.changed.includes(id)&&!plan.epChanged.includes(id)&&plan.old.epOf(plan.baseline.counts,id)!==plan.next.epOf(counts,id))throw Error('Unreviewed EP change for '+id+'; full score rebuild required');
 const payload={base:plan.review.base,target:plan.review.target,reviewHash:plan.reviewHash,counts,candidates,strictChecks};return {...payload,selectionHash:rankDigest(JSON.stringify(payload))};
}

function checkSelection(plan,selection){const {selectionHash,...payload}=selection;if(selection.reviewHash!==plan.reviewHash||selectionHash!==rankDigest(JSON.stringify(payload))||selection.base!==plan.review.base||selection.target!==plan.review.target)throw Error('Selection hash/review mismatch');}

// Independent indexed graph validation with real global roll contexts and caps.
// Can score candidate slices independently after the complete count pass.
export function rankScoreCandidates(plan,selection,from=0,to=selection.candidates.length){
 checkSelection(plan,selection);
 if(from<0||to>selection.candidates.length||from>to||!Number.isInteger(from)||!Number.isInteger(to))throw Error('Invalid selection/slice');
 const nums=selection.candidates.slice(from,to),changes=[],stats={checks:0,strictChecks:0,strictSubsetChecks:0,cycleChecks:0};
 const sharedQualifications=plan.sharedQualifications===true;
 let sharedBits=null;
 function calculate(game,counts){
  const ep=Object.fromEntries(game.BADGES.map(b=>[b.id,game.epOf(counts,b.id)])),cap=game.singleDigitCap(game.BADGES,ep),len=nums.length;
  if(!len)return {cap,values:[]};
  const bits=sharedBits||new Map(game.BADGES.map(b=>[b.id,new Uint8Array(Math.ceil(len/8))]));
  if(!sharedBits){for(let i=0;i<len;i++){const x=game.ctx(nums[i]);for(const b of game.BADGES)if(b.fn(x))bits.get(b.id)[i>>3]|=1<<(i&7)}if(sharedQualifications)sharedBits=bits;}
  const chunk={...game,N:len,ctx:i=>game.ctx(nums[i]),singleDigitCap:()=>cap,cappedTotal:(i,t,c)=>game.cappedTotal(nums[i],t,c)};
  const k=indexedScorer(chunk,counts,bits),values=nums.map((n,i)=>k.at(i,true));
  for(const [id,value] of Object.entries(k.stats()))stats[id]+=value;
  return {cap,values};
 }
 const old=calculate(plan.old,plan.baseline.counts),next=calculate(plan.next,selection.counts);
 if(old.cap!==plan.baseline.cap)throw Error('Old cap mismatch');
 for(let i=0;i<nums.length;i++)if(old.values[i]!==next.values[i])changes.push([nums[i],old.values[i],next.values[i]]);
 const payload={base:selection.base,target:selection.target,reviewHash:plan.reviewHash,selectionHash:selection.selectionHash,from,to,cap:next.cap,changes,...stats};return {...payload,checkpointHash:rankDigest(JSON.stringify(payload))};
}
export function finishRankUpdate(plan,selection,parts){
 checkSelection(plan,selection);
 let pos=0,cap=null;const changes=[],stats={checks:0,strictChecks:selection.strictChecks,strictSubsetChecks:0,cycleChecks:0};
 for(const p of [...parts].sort((a,b)=>a.from-b.from)){
  const {checkpointHash,...payload}=p;if(checkpointHash!==rankDigest(JSON.stringify(payload)))throw Error('Score checkpoint hash mismatch');
  if(p.reviewHash!==plan.reviewHash||p.selectionHash!==selection.selectionHash||p.base!==selection.base||p.target!==selection.target||p.from!==pos||p.to<=pos||p.to>selection.candidates.length||p.checks!==2*(p.to-p.from)||p.cycleChecks!==p.checks||!Number.isSafeInteger(p.cap)||p.cap<0||cap!==null&&cap!==p.cap)throw Error('Incomplete/mismatched score slice');
  let last=-1;const allowed=new Set(selection.candidates.slice(p.from,p.to));for(const c of p.changes){if(c[0]<=last||!allowed.has(c[0]))throw Error('Invalid changed score');changes.push(c);last=c[0]}
  for(const id of Object.keys(stats)){if(!Number.isSafeInteger(p[id])||p[id]<0)throw Error('Invalid validation stats');stats[id]+=p[id]}
  cap=p.cap;pos=p.to;
 }
 if(pos!==selection.candidates.length||cap===null)throw Error('Incomplete score slices');
 const result=updateRankSummary(plan.baseline.summary,changes,plan.next.cutsOf);
 return {sourceIdentity:selection.target,sourceHash:plan.next.sourceHash,summaryHash:rankDigest(JSON.stringify(result.summary)),baseIdentity:selection.base,N:plan.next.N,counts:selection.counts,cap,...result,...stats,changedIds:plan.changed,epChangedIds:plan.epChanged,candidates:selection.candidates.length,changedScores:changes.length,method:'reviewed exact rank delta'};
}
// Convenience path for ordinary small changes. Large changes use checkpointed ranges above.
export function incrementalRankUpdate(baseHtml,targetHtml,baseline,review){
 const p=prepareRankUpdate(baseHtml,targetHtml,baseline,review),s=mergeRankCandidates(p,[rankCandidateChunk(p)]);return finishRankUpdate(p,s,[rankScoreCandidates(p,s)]);
}
export function bakeRankUpdate(targetHtml,report){
 let out=targetHtml;
 const ver=Number(out.match(/const CALC_VERSION=(\d+);/)?.[1]);
 if(!Number.isSafeInteger(ver)||ver<=0)throw Error('Missing version');
 const replace=(re,v)=>{if(!re.test(out))throw Error('Missing bake marker');out=out.replace(re,v)};
 replace(/const PRECALC=\{[^\n]*\};/,'const PRECALC='+JSON.stringify(report.counts)+';');
 replace(/const CUTS=\[[^\n]*\];/,'const CUTS='+JSON.stringify(report.cuts)+';');
 replace(/const BAKED_VERSION=\d+;/,'const BAKED_VERSION='+ver+';');
 replace(/const DEFER_ROLL_CALIBRATION=(true|false);/,'const DEFER_ROLL_CALIBRATION=false;');
 new Function(out.match(/<script>([\s\S]*)<\/script>/)[1]);
 if(JSON.stringify(rankSourceSections(out))!==JSON.stringify(rankSourceSections(targetHtml)))throw Error('Bake changed scoring source');
 return out;
}

export function verifyRankRelease(html,baseline){
 if(rankDigest(html)!==baseline.sourceHash||rankDigest(JSON.stringify(baseline.summary))!==baseline.summaryHash)throw Error('Source or summary hash mismatch');
 const g=gameFromSource(html),version=Number(html.match(/const CALC_VERSION=(\d+);/)?.[1]),baked=Number(html.match(/const BAKED_VERSION=(\d+);/)?.[1]);
 if(!Number.isSafeInteger(version)||version<=0||baked!==version||baseline.version!==version||!html.includes('const DEFER_ROLL_CALIBRATION=false;'))throw Error('Unbaked release or version mismatch');
 validCounts(baseline.counts,g);
 if(g.N!==baseline.N||!sameCounts(g.PRECALC,baseline.counts)||!sameArray(g.CUTS,baseline.cuts))throw Error('Baked counts or cutoffs mismatch');
 const acc=accumulatorForSummary(baseline.summary,g.cutsOf);acc.merge(baseline.summary);const r=acc.result(g.N);
 if(!sameArray(r.cuts,baseline.cuts)||!sameArray(r.top,baseline.top))throw Error('Rank summary/report mismatch');
 const ep=Object.fromEntries(g.BADGES.map(v=>[v.id,g.epOf(baseline.counts,v.id)])),cap=g.singleDigitCap(g.BADGES,ep);
 if(cap!==baseline.cap)throw Error('Cap mismatch');
 for(const [n,v] of baseline.top){const x=g.ctx(n);if(g.cappedTotal(n,g.score(g.BADGES.filter(b=>b.fn(x)),ep,x).total,cap)!==v)throw Error('Top reference mismatch '+n)}
 new Function(html.match(/<script>([\s\S]*)<\/script>/)[1]);return {version,sourceHash:baseline.sourceHash,summaryHash:baseline.summaryHash,cuts:r.cuts,topCount:r.top.length,badgeCount:g.BADGES.length,cap};
}
export function finalizeRankRelease(targetHtml,report){
 if(rankDigest(targetHtml)!==report.sourceHash||rankDigest(JSON.stringify(report.summary))!==report.summaryHash)throw Error('Target or summary hash mismatch');
 const html=bakeRankUpdate(targetHtml,report),sourceHash=rankDigest(html),game=gameFromSource(html);
 if(!sameCounts(game.PRECALC,report.counts)||!sameArray(game.CUTS,report.cuts))throw Error('Baked calibration mismatch');
 const baseline={...report,inputIdentity:report.sourceIdentity,inputSourceHash:report.sourceHash,sourceIdentity:sourceHash,sourceHash,version:Number(html.match(/const CALC_VERSION=(\d+);/)[1])};
 verifyRankRelease(html,baseline);return {html,baseline};
}

// Make the small live pointer only after fetching the persisted source/cache from
// the same immutable commit. The caller supplies the actual fetched blob IDs.
export function makeRankManifest(location,html,cacheText){
 const {repository,ref,branch,sourcePath,baselinePath,sourceBlob,baselineBlob}=location;
 if([repository,ref,branch,sourcePath,baselinePath,sourceBlob,baselineBlob].some(x=>typeof x!=='string'||!x)||!/^[a-f0-9]{40,64}$/.test(ref))throw Error('Require pinned repository commit and file identities');
 const b=JSON.parse(cacheText),check=verifyRankRelease(html,b),bytes=[...cacheText].reduce((sum,c)=>{const v=c.codePointAt(0);return sum+(v<128?1:v<2048?2:v<65536?3:4)},0);
 return {format:b.summary.format||'rank-windows-v1',version:check.version,repository,ref,branch,sourcePath,baselinePath,sourceBlob,baselineBlob,sourceHash:check.sourceHash,summaryHash:check.summaryHash,fileHash:rankDigest(cacheText),bytes,N:b.N,badgeCount:check.badgeCount,cuts:check.cuts,cap:check.cap,topCount:check.topCount,tailFloor:b.summary.tailFloor??b.summary.windows.at(-1).lo,tailCount:b.summary.tail.length,checks:b.checks,strictChecks:b.strictChecks,cycleChecks:b.cycleChecks};
}
export function verifyRankManifest(manifest,html,cacheText){
 if(rankDigest(cacheText)!==manifest.fileHash||rankDigest(html)!==manifest.sourceHash)throw Error('Pinned manifest hash mismatch');
 const b=JSON.parse(cacheText),check=verifyRankRelease(html,b);
 if(check.version!==manifest.version||check.summaryHash!==manifest.summaryHash||check.badgeCount!==manifest.badgeCount||check.cap!==manifest.cap||check.topCount!==manifest.topCount||!sameArray(check.cuts,manifest.cuts)||b.N!==manifest.N)throw Error('Manifest report mismatch');
 return {baseline:b,check};
}

// Diagnostic only: does not infer transitive closure/captured predicate dependencies.
export function describeRankChange(baseHtml,targetHtml){
 const p=rankSourceSections(baseHtml),q=rankSourceSections(targetHtml),old=gameFromSource(baseHtml),next=gameFromSource(targetHtml),a=mapBadges(old),b=mapBadges(next);
 const added=[...b.keys()].filter(id=>!a.has(id)),removed=[...a.keys()].filter(id=>!b.has(id)),modified=[...a.keys()].filter(id=>b.has(id)&&fingerprint(a.get(id))!==fingerprint(b.get(id))),families=[...a.keys()].filter(id=>b.has(id)&&a.get(id).fam!==b.get(id).fam);
 const prev=graphOf(old),curr=graphOf(next),pm=new Set(prev.map(key)),cm=new Set(curr.map(key));
 const sections=Object.fromEntries(Object.keys(p).map(k=>[k,p[k]!==q[k]])),core=sections.core||old.N!==next.N;
 const orderChanged=!sameArray(old.BADGES.map(v=>v.id).filter(id=>b.has(id)),next.BADGES.map(v=>v.id).filter(id=>a.has(id)));
 return {baseHash:old.sourceHash,targetHash:next.sourceHash,sections,added,removed,modified,families,orderChanged,addedEdges:curr.filter(e=>!pm.has(key(e))),removedEdges:prev.filter(e=>!cm.has(key(e))),recommendation:core?'full score rebuild; audit scorer compatibility and whether counts can be reused':sections.helper||sections.declaration?'review qualification dependencies (including captured/generated predicates); incremental if complete':sections.rules?'review graph and any non-graph scoring dependencies':sections.epPolicy?'review EP policy; mark old/new memberships of changed weights, full rebuild if broad':sections.capPolicy?'review cap-only policy; check cap boundary':sections.policy?'review order-independent cutoff-only policy; reuse full histogram':'presentation/generated constants only; verify diff before rebinding',minimumChangedIds:[...new Set([...added,...removed,...modified])],flags:{reviewQualifications:sections.helper||sections.declaration,reviewHelpers:sections.helper,reviewGraph:sections.rules,reviewRankPolicy:sections.policy,reviewCapPolicy:sections.capPolicy,reviewEPPolicy:sections.epPolicy},warning:'Diagnostic only. Captured values/helper dependencies and scoring code outside expected markers require human review. Never use suggested IDs/flags blindly.'};
}
