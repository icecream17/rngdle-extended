// Connector access for the optional score cache. Fail closed if the live rank pointer changed.
import {rankDigest} from './rank-identity.mjs';
import {decodeScoreShard,patchScoreShard} from './score-shards.mjs';
import {applyGraphPayoutChunk} from './graph-delta.mjs';
import {finishRankUpdate} from './rank-update.mjs';
import {updateRankSummary,unpackHist} from './rank-cache.mjs';
const scoreRefOK=s=>typeof s==='string'&&/^[a-f0-9]{40,64}$/.test(s);
const scoreHashOK=s=>typeof s==='string'&&/^[a-f0-9]{64}$/.test(s);
const scorePathOK=s=>typeof s==='string'&&/^scores\/\d+\.json$/.test(s);
export function verifyScoreManifestBinding(m,rank){
 if(!m||m.format!=='score-manifest-v1'||m.repository!==rank.repository||m.version!==rank.version||m.sourceHash!==rank.sourceHash||m.summaryHash!==rank.summaryHash||m.rankRef!==rank.ref||m.N!==rank.N||!scoreHashOK(m.sourceHash)||!scoreHashOK(m.summaryHash)||!scoreRefOK(m.rankRef)||!Number.isSafeInteger(m.N)||m.N<=0||!Number.isSafeInteger(m.bytes)||m.bytes<=0||!Array.isArray(m.shards))throw Error('Stale or invalid score cache: use histogram route');
 let pos=0;for(const s of m.shards){if(s.from!==pos||!Number.isSafeInteger(s.to)||s.to<=pos||s.to>m.N||!scoreHashOK(s.hash)||!scoreRefOK(s.ref)||!scorePathOK(s.path))throw Error('Invalid score shard descriptor');pos=s.to}
 if(pos!==m.N)throw Error('Incomplete score manifest');return m;
}
const scoreFetch=(tools,r,path,ref)=>tools.mcp__GitHub__fetch_file({repository_full_name:r,path,ref}).then(x=>JSON.parse(x.result.content));
export async function loadConnectorScoreManifest(tools,rank,ref='main'){
 const m=await scoreFetch(tools,rank.repository,'docs/score-cache-current.json',ref);
 verifyScoreManifestBinding(m,rank);
 const {manifestRef,...body}=m;if(!scoreRefOK(manifestRef))throw Error('Score manifest must be pinned');
 const pinned=await scoreFetch(tools,rank.repository,'score-manifest.json',manifestRef);
 if(rankDigest(JSON.stringify(pinned))!==rankDigest(JSON.stringify(body)))throw Error('Pinned score manifest mismatch');return m;
}
export async function fetchConnectorScoreShard(tools,m,descriptor){
 const d=m.shards.find(s=>s.from===descriptor.from&&s.to===descriptor.to&&s.hash===descriptor.hash&&s.ref===descriptor.ref&&s.path===descriptor.path);
 if(!d)throw Error('Score descriptor not in verified manifest');
 const value=await scoreFetch(tools,m.repository,d.path,d.ref),shard=value.shard;
 if(!shard||shard.from!==d.from||shard.to!==d.to||shard.hash!==d.hash)throw Error('Fetched score shard mismatch');
 decodeScoreShard(shard);return shard;
}
// Returns only a compact part plus optional patched shard. Do not print the shard to model context.
export async function applyConnectorGraphPayout(tools,m,payout,identity){
 if(m.sourceHash!==identity.baseHash||m.N!==identity.N)throw Error('Graph/score source mismatch');
 const descriptor=m.shards.find(s=>s.from===payout.from&&s.to===payout.to);
 if(!descriptor)throw Error('Missing score descriptor');
 const shard=payout.deltas.length?await fetchConnectorScoreShard(tools,m,descriptor):null;
 const part=applyGraphPayoutChunk(payout,identity,{descriptor,shard});
 const patched=shard?patchScoreShard(shard,part.changes):null;
 return {part,descriptor,patched,byteDelta:patched?patched.data.length-shard.data.length:0};
}
// Persist only changed shards on a NEW cache/work branch. Verify retrieved bytes before returning
// the immutable descriptor. Unchanged ranges reuse the previous ref; no score file is fetched.
export async function persistConnectorGraphScorePatch(tools,m,payout,identity,branch){
 if(!branch||branch==='main')throw Error('Score patches require a separate branch');
 const {part,descriptor,patched,byteDelta}=await applyConnectorGraphPayout(tools,m,payout,identity);
 if(!patched)return {part,descriptor,byteDelta:0};
 const path='scores/'+String(patched.from).padStart(6,'0')+'.json';
 const payload={shard:patched,patch:{baseHash:identity.baseHash,targetHash:identity.targetHash,reviewHash:identity.reviewHash,oldHash:descriptor.hash,partHash:part.checkpointHash,byteDelta}};
 const content=JSON.stringify(payload);
 const ref=(await tools.mcp__GitHub__create_file({repository_full_name:m.repository,branch,path,content,message:'Persist verified graph score patch '+patched.from+'–'+(patched.to-1)})).result.commit_sha;
 const readback=await scoreFetch(tools,m.repository,path,ref);
 if(rankDigest(JSON.stringify(readback))!==rankDigest(content))throw Error('Persisted score patch mismatch');decodeScoreShard(readback.shard);
 return {part,descriptor:{from:patched.from,to:patched.to,hash:patched.hash,path,ref},byteDelta};
}
// After finalizeRankRelease and rank cache persistence, assemble a new score manifest from
// verified persisted patch receipts. Caller must also stage the new pointer atomically (or leave
// the old one stale and unavailable). The rank histogram is the independent consistency guard.
export function makePatchedScoreManifest(m,oldRank,newRank,oldBaseline,newBaseline,patches,cutPolicy=null){
 verifyScoreManifestBinding(m,oldRank);
 if(oldBaseline.sourceHash!==m.sourceHash||oldBaseline.summaryHash!==m.summaryHash||newRank.sourceHash!==newBaseline.sourceHash||newRank.summaryHash!==newBaseline.summaryHash||newRank.N!==m.N||newRank.repository!==m.repository||!Array.isArray(patches)||patches.length!==m.shards.length)throw Error('Score patch baseline/rank mismatch');
 const shards=[],changes=[];let bytes=m.bytes,reviewHash=null;
 const generic=patches.some(x=>x.part.kind==='rank-delta');if(generic&&!patches.every(x=>x.part.kind==='rank-delta'&&x.part.baseHash===oldBaseline.sourceHash&&x.part.targetHash===newBaseline.inputSourceHash&&x.part.summaryHash===newBaseline.summaryHash))throw Error('Generic patch source/summary mismatch');
 for(let i=0;i<patches.length;i++){const old=m.shards[i],{part,descriptor,byteDelta}=patches[i],{checkpointHash,...payload}=part;
  if(checkpointHash!==rankDigest(JSON.stringify(payload))||part.from!==old.from||part.to!==old.to||part.shardHash!==old.hash||descriptor.from!==old.from||descriptor.to!==old.to||!Number.isSafeInteger(byteDelta)||reviewHash!==null&&reviewHash!==part.reviewHash)throw Error('Score patch receipt mismatch');
  reviewHash=part.reviewHash;let last=old.from-1;for(const c of part.changes){if(c[0]<=last||c[0]>=old.to||c[1]===c[2])throw Error('Invalid patch change');last=c[0];changes.push(c)}
  if(!part.changes.length&&(JSON.stringify(descriptor)!==JSON.stringify(old)||byteDelta!==0)||part.changes.length&&descriptor.hash===old.hash)throw Error('Changed/unchanged shard mismatch');
  bytes+=byteDelta;shards.push(descriptor);
 }
 const result=updateRankSummary(oldBaseline.summary,changes,cutPolicy);
 if(rankDigest(JSON.stringify(result.summary))!==newBaseline.summaryHash||JSON.stringify(result.cuts)!==JSON.stringify(newBaseline.cuts)||JSON.stringify(result.top)!==JSON.stringify(newBaseline.top)||newBaseline.changedScores!==changes.length)throw Error('Patched score histogram mismatch');
 const hist=unpackHist(result.summary.hist,0,Number.MAX_SAFE_INTEGER);let max=0;for(const v of hist.keys())max=Math.max(max,v);
 const next={format:'score-manifest-v1',repository:m.repository,version:newRank.version,rankRef:newRank.ref,sourceHash:newRank.sourceHash,summaryHash:newRank.summaryHash,N:m.N,shards,bytes,max,checks:newBaseline.checks,strictChecks:newBaseline.strictChecks,strictSubsetChecks:newBaseline.strictSubsetChecks,cycleChecks:newBaseline.cycleChecks,proof:{mode:patches.every(x=>x.part.kind==='rank-delta')?'rank-delta':'graph-delta',baseManifestRef:m.manifestRef??null,reviewHash,changedScores:changes.length}};
 return verifyScoreManifestBinding(next,newRank);
}

// Persist the small manifest after the new rank cache is immutable. A pointer becomes usable
// only when it is staged alongside the matching rank manifest and checked at the final head.
export async function persistConnectorScoreManifest(tools,m,rank,branch){
 verifyScoreManifestBinding(m,rank);
 if(!branch||branch==='main'||'manifestRef' in m)throw Error('Expected new cache manifest on a separate branch');
 const content=JSON.stringify(m,null,2)+'\n',ref=(await tools.mcp__GitHub__create_file({repository_full_name:m.repository,branch,path:'score-manifest.json',content,message:'Seal verified score-cache manifest'})).result.commit_sha;
 const actual=await scoreFetch(tools,m.repository,'score-manifest.json',ref);
 if(rankDigest(JSON.stringify(actual))!==rankDigest(JSON.stringify(m)))throw Error('Persisted score manifest mismatch');
 return {...m,manifestRef:ref};
}
export async function stageConnectorScorePointer(tools,pointer,rank,releaseBranch){
 if(!releaseBranch?.startsWith('calibration/release-'))throw Error('Score pointer must be staged on the rank release branch');
 verifyScoreManifestBinding(pointer,rank);
 const repo=rank.repository,{manifestRef,...body}=pointer;
 if(!scoreRefOK(manifestRef)||rankDigest(JSON.stringify(await scoreFetch(tools,repo,'score-manifest.json',manifestRef)))!==rankDigest(JSON.stringify(body)))throw Error('Pinned new score manifest mismatch');
 const stagedRank=await scoreFetch(tools,repo,'docs/rank-cache-current.json',releaseBranch);
 if(rankDigest(JSON.stringify(stagedRank))!==rankDigest(JSON.stringify(rank)))throw Error('Staged rank pointer mismatch');
 const path='docs/score-cache-current.json',content=JSON.stringify(pointer,null,2)+'\n';
 // v46 established this file on main. If the file is missing, fail closed rather than guess.
 const old=(await tools.mcp__GitHub__fetch_file({repository_full_name:repo,path,ref:releaseBranch})).result;
 const head=(await tools.mcp__GitHub__update_file({repository_full_name:repo,branch:releaseBranch,path,sha:old.sha,content,message:'Stage matching exact roll-to-EP score cache'})).result.commit_sha;
 await loadConnectorScoreManifest(tools,rank,head);return head;
}

// General incremental rank path: the existing exact candidate scorer remains the authority.
// Validate the COMPLETE candidate selection and score slices before assigning any roll to a shard.
// This also supports presentation-only rebinding (zero changed rolls, all descriptors reused).
export function prepareRankScorePatch(plan,selection,parts,manifest){
 if(manifest.sourceHash!==plan.old.sourceHash||manifest.summaryHash!==plan.baseline.summaryHash||manifest.N!==plan.old.N)throw Error('Generic score manifest mismatch');
 const report=finishRankUpdate(plan,selection,parts);
 const identity={kind:'rank-delta',baseHash:plan.old.sourceHash,targetHash:plan.next.sourceHash,reviewHash:plan.reviewHash,selectionHash:selection.selectionHash,summaryHash:report.summaryHash,N:plan.old.N,cap:report.cap};
 const changes=[...parts].sort((a,b)=>a.from-b.from).flatMap(p=>p.changes);
 let pos=0,i=0;const shardParts=[];
 for(const d of manifest.shards){
  if(d.from!==pos||!Number.isSafeInteger(d.to)||d.to<=pos||d.to>identity.N||!scoreHashOK(d.hash))throw Error('Generic score descriptor mismatch');
  const chunk=[];while(i<changes.length&&changes[i][0]<d.to){if(changes[i][0]<d.from)throw Error('Generic changes not ordered');chunk.push(changes[i++])}
  const payload={...identity,from:d.from,to:d.to,shardHash:d.hash,changes:chunk};shardParts.push({...payload,checkpointHash:rankDigest(JSON.stringify(payload))});pos=d.to;
 }
 if(pos!==identity.N||i!==changes.length||i!==report.changedScores)throw Error('Incomplete generic score patch');
 return {report,identity,shardParts};
}
export function applyRankScorePatch(part,identity,descriptor,shard=null){
 const {checkpointHash,...payload}=part;
 if(identity.kind!=='rank-delta'||checkpointHash!==rankDigest(JSON.stringify(payload))||Object.keys(identity).some(k=>part[k]!==identity[k])||part.from!==descriptor.from||part.to!==descriptor.to||part.shardHash!==descriptor.hash||!Number.isSafeInteger(part.from)||!Number.isSafeInteger(part.to)||part.from<0||part.to<=part.from||part.to>identity.N)throw Error('Generic score patch identity mismatch');
 if(!part.changes.length){if(shard)throw Error('Unchanged range needs no score transfer');return {part,descriptor,patched:null,byteDelta:0}}
 if(!shard||shard.hash!==descriptor.hash||shard.from!==descriptor.from||shard.to!==descriptor.to)throw Error('Generic old shard mismatch');
 const patched=patchScoreShard(shard,part.changes);
 return {part,descriptor,patched,byteDelta:patched.data.length-shard.data.length};
}
export async function persistConnectorRankScorePatch(tools,m,part,identity,branch){
 if(!branch||branch==='main'||m.sourceHash!==identity.baseHash||m.N!==identity.N)throw Error('Generic patch branch/source mismatch');
 const descriptor=m.shards.find(d=>d.from===part.from&&d.to===part.to);if(!descriptor)throw Error('Missing generic score descriptor');
 const shard=part.changes.length?await fetchConnectorScoreShard(tools,m,descriptor):null;
 const result=applyRankScorePatch(part,identity,descriptor,shard);if(!result.patched)return {part,descriptor,byteDelta:0};
 const {patched,byteDelta}=result,path='scores/'+String(patched.from).padStart(6,'0')+'.json',payload={shard:patched,patch:{...identity,oldHash:descriptor.hash,partHash:part.checkpointHash,byteDelta}},content=JSON.stringify(payload);
 const ref=(await tools.mcp__GitHub__create_file({repository_full_name:m.repository,branch,path,content,message:'Persist exact general score patch '+patched.from+'–'+(patched.to-1)})).result.commit_sha;
 const readback=await scoreFetch(tools,m.repository,path,ref);if(rankDigest(JSON.stringify(readback))!==rankDigest(content))throw Error('Persisted general patch mismatch');decodeScoreShard(readback.shard);
 return {part,descriptor:{from:patched.from,to:patched.to,hash:patched.hash,path,ref},byteDelta};
}
