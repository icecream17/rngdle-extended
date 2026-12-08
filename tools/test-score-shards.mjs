import {rankDigest} from './rank-identity.mjs';
import {gameFromSource} from './rank-bootstrap.mjs';
import {fullRankAccumulator} from './rank-cache.mjs';
import {bakeRankUpdate,incrementalRankUpdate,prepareRankUpdate,rankCandidateChunk,mergeRankCandidates,rankScoreCandidates,finalizeRankRelease} from './rank-update.mjs';
import {encodeScoreShard,decodeScoreShard,buildScoreShard,summarizeScoreCheckpoints,verifyScoreGroups,patchScoreShard} from './score-shards.mjs';
import {prepareGraphDelta,graphDeltaChunk,finishGraphDelta,graphPayoutChunk,graphPayoutIdentity,applyGraphPayoutChunk} from './graph-delta.mjs';
import {verifyScoreManifestBinding,makePatchedScoreManifest,prepareRankScorePatch,applyRankScorePatch} from './score-cache-connector.mjs';
export function testScoreShards(productionHtml){
 let passed=0;const assert=(v,m)=>{if(!v)throw Error(m);passed++},eq=(a,b,m)=>assert(JSON.stringify(a)===JSON.stringify(b),m),fail=(f,re)=>{let e;try{f()}catch(x){e=x}assert(e&&re.test(String(e)),'Expected '+re+' got '+e)};
 const v=[0,1,31,32,1023,1024,65535,2**32-1,2**32,Number.MAX_SAFE_INTEGER],sh=encodeScoreShard(10,v);
 eq([...decodeScoreShard(sh)],v,'Codec roundtrip');fail(()=>decodeScoreShard({...sh,data:sh.data+'A'}),/identity/);
 fail(()=>encodeScoreShard(0,[-1]),/Invalid score/);fail(()=>encodeScoreShard(0,[Number.MAX_SAFE_INTEGER+1]),/Invalid score/);
 const patch=patchScoreShard(sh,[[10,0,31],[19,Number.MAX_SAFE_INTEGER,7]]);eq([...decodeScoreShard(patch)],[31,...v.slice(1,-1),7],'Patch exact');
 fail(()=>patchScoreShard(sh,[[10,1,2]]),/Invalid score patch/);fail(()=>patchScoreShard(sh,[[10,0,1],[10,1,2]]),/Invalid score patch/);
 const core=productionHtml.slice(productionHtml.indexOf('function familyPrecedes'),productionHtml.indexOf('//=== BADGES_END'));
 const fixture=({strict='{}',conditional='[]',witness='[]'}={})=>'<script>\n//=== BADGES_START\nconst N=1000;\nconst ctx=n=>({n});\nconst BADGES=[{id:"a",fam:"A",fn:x=>x.n%2===0},{id:"b",fam:"B",fn:x=>x.n%3===0},{id:"c",fam:"A",fn:x=>x.n%4===0},{id:"d",fam:"D",fn:x=>x.n%6===0},{id:"e",fam:"E",fn:x=>x.n===0||x.n===2}];\nconst rarity=c=>0;\nconst epOf=(c,id)=>c[id]?Math.round(100*N/c[id]):0;\nconst SUPERSEDES='+strict+';\nconst CONDITIONAL_SUPERSEDES='+conditional+';\nconst WITNESS_SUPERSEDES='+witness+';\nconst BADGE_ORDER=Object.fromEntries(BADGES.map((b,i)=>[b.id,i]));\n'+core+'\n//=== BADGES_END\nconst PRECALC={};\nconst CUTS=[];\nconst CALC_VERSION=1;\nconst DEFER_ROLL_CALIBRATION=true;\nconst BAKED_VERSION=0;\n</script>';
 function setup(raw){const g=gameFromSource(raw),counts=Object.fromEntries(g.BADGES.map(b=>[b.id,0]));for(let n=0;n<g.N;n++)for(const b of g.BADGES)if(b.fn(g.ctx(n)))counts[b.id]++;
 const ep=Object.fromEntries(g.BADGES.map(b=>[b.id,g.epOf(counts,b.id)])),cap=g.singleDigitCap(g.BADGES,ep),acc=fullRankAccumulator(0,g.cutsOf);
 for(let n=0;n<g.N;n++){const x=g.ctx(n);acc.add(n,g.cappedTotal(n,g.score(g.BADGES.filter(b=>b.fn(x)),ep,x).total,cap))}
 const result=acc.result(g.N),html=bakeRankUpdate(raw,{counts,cuts:result.cuts}),game=gameFromSource(html),baseline={sourceIdentity:game.sourceHash,sourceHash:game.sourceHash,N:game.N,counts,cap,...result,summaryHash:rankDigest(JSON.stringify(result.summary))};return {html,game,baseline}}
 const base=setup(fixture()),cp=[buildScoreShard(base.game,0,400),buildScoreShard(base.game,400,1000)],groups=cp.map(c=>summarizeScoreCheckpoints(base.game,[c],0)),manifest=verifyScoreGroups(base.game,base.baseline,groups);
 eq(manifest.shards.length,2,'Manifest coverage');eq(manifest.cycleChecks,1000,'Build cycles');
 fail(()=>verifyScoreGroups(base.game,base.baseline,[groups[1]]),/group mismatch/);fail(()=>verifyScoreGroups(base.game,base.baseline,[{...groups[0],bytes:0},groups[1]]),/group mismatch/);
 const trials=[
 ['strict add',{}, {strict:"{d:['b']}"}],
 ['conditional add',{}, {conditional:"[['a','b']]"}],
 ['conditional remove',{conditional:"[['a','b']]"},{}],
 ['witness add',{}, {witness:"[['a','b',x=>x.n%12===0]]"}],
 ['witness change',{witness:"[['a','b',x=>x.n%12===0]]"},{witness:"[['a','b',x=>x.n%24===0]]"}],
 ['covered already',{conditional:"[['a','b']]"},{conditional:"[['a','b'],['d','b']]"}],
 ['family covered',{}, {strict:"{c:['a']}"}],
 ['simultaneous',{conditional:"[['a','b']]"},{conditional:"[['d','b'],['b','e']]"}],
 ['cap change',{}, {conditional:"[['e','a']]"}]
 ];
 for(const [label,b,t] of trials){const s=setup(fixture(b)),target=fixture(t),review={base:s.baseline.sourceIdentity,target:rankDigest(target),targetHash:rankDigest(target),changed:[],reviewGraph:true,reviewWitnessDependencies:true},plan=prepareGraphDelta(s.html,target,s.baseline,review),generic=incrementalRankUpdate(s.html,target,s.baseline,review),cold=setup(target);
 const shared=prepareGraphDelta(s.html,target,s.baseline,{...review,reviewSharedInitialization:true});
 const sharedReport=finishGraphDelta(shared,[graphDeltaChunk(shared,0,1000)]);eq(sharedReport.summary,generic.summary,label+' shared init parity');
 const plain=finishGraphDelta(plan,[graphDeltaChunk(plan,0,400),graphDeltaChunk(plan,400,1000)]);eq(plain.summary,generic.summary,label+' plain parity');eq(plain.summary,cold.baseline.summary,label+' cold parity');eq(plain.cap,cold.baseline.cap,label+' cap parity');
 const chunks=[buildScoreShard(s.game,0,400),buildScoreShard(s.game,400,1000)],m=verifyScoreGroups(s.game,s.baseline,chunks.map(c=>summarizeScoreCheckpoints(s.game,[c],0))),parts=chunks.map(c=>graphDeltaChunk(plan,c.shard.from,c.shard.to,{shard:c.shard,verifyEvery:101}));
 const staged=chunks.map(c=>{const p=graphPayoutChunk(plan,c.shard.from,c.shard.to,{verifyEvery:101});return applyGraphPayoutChunk(p,graphPayoutIdentity(plan),{descriptor:c.shard,shard:p.deltas.length?c.shard:null})});eq(staged,parts,label+' deferred fetch parity');
 const cached=finishGraphDelta(plan,parts,{scoreManifest:m});eq(cached.summary,plain.summary,label+' cached parity');
 const patched=chunks.map((c,i)=>patchScoreShard(c.shard,parts[i].changes));const actual=decodeScoreShard(encodeScoreShard(0,[...decodeScoreShard(patched[0]),...decodeScoreShard(patched[1])]));const expect=decodeScoreShard(buildScoreShard(cold.game,0,1000).shard);eq([...actual],[...expect],label+' per-roll parity');
 const repo='fixture/game',oldRank={repository:repo,version:1,ref:'a'.repeat(64),sourceHash:s.baseline.sourceHash,summaryHash:s.baseline.summaryHash,N:1000},newRank={repository:repo,version:2,ref:'b'.repeat(64),sourceHash:cold.baseline.sourceHash,summaryHash:cold.baseline.summaryHash,N:1000};
 const oldManifest={...m,repository:repo,version:1,rankRef:oldRank.ref,manifestRef:'c'.repeat(64),shards:m.shards.map(d=>({...d,ref:oldRank.ref,path:'scores/'+d.from+'.json'}))};
 const receipts=parts.map((part,i)=>({part,descriptor:part.changes.length?{...oldManifest.shards[i],hash:patched[i].hash,ref:newRank.ref}:oldManifest.shards[i],byteDelta:patched[i].data.length-chunks[i].shard.data.length}));
 const nextManifest=makePatchedScoreManifest(oldManifest,oldRank,newRank,s.baseline,{...cold.baseline,changedScores:plain.changedScores,checks:plain.checks,strictChecks:plain.strictChecks,strictSubsetChecks:plain.strictSubsetChecks,cycleChecks:plain.cycleChecks},receipts,cold.game.cutsOf);
 eq(nextManifest.shards.map(d=>d.hash),patched.map(d=>d.hash),label+' patched manifest hashes');eq(nextManifest.bytes,patched.reduce((a,d)=>a+d.data.length,0),label+' patched bytes');eq(nextManifest.max,Math.max(...expect),label+' patched max');
 fail(()=>verifyScoreManifestBinding(oldManifest,newRank),/Stale/);fail(()=>makePatchedScoreManifest(oldManifest,oldRank,newRank,s.baseline,{...cold.baseline,changedScores:plain.changedScores+1},receipts,cold.game.cutsOf),/histogram mismatch/);
 fail(()=>finishGraphDelta(plan,[{...parts[0],checks:0},parts[1]],{scoreManifest:m}),/checkpoint mismatch/);
 }

 const original=fixture(),changedPredicate=original.replace('x.n%3===0','x.n%5===0'),added=original.replace('{id:"e",fam:"E",fn:x=>x.n===0||x.n===2}]','{id:"e",fam:"E",fn:x=>x.n===0||x.n===2},{id:"f",fam:"F",fn:x=>x.n%7===0}]');
 const family=original.replace('id:"b",fam:"B"','id:"b",fam:"A"'),epPolicy=original.replace('Math.round(100*N/c[id])','Math.round(100*N/c[id])+(id==="a"?5:0)'),capPolicy=original.replace('return 2*max;','return Math.floor(max/2);');
 const general=[['predicate',original,changedPredicate,['b'],{reviewQualifications:true}],['add badge',original,added,['f'],{reviewQualifications:true}],['remove badge',added,original,['f'],{reviewQualifications:true}],['family',original,family,[],{reviewQualifications:true}],['EP policy',original,epPolicy,[],{reviewEPPolicy:true}],['cap policy',original,capPolicy,[],{reviewCapPolicy:true}],['presentation',original,original+'\\n<!-- visual only -->',[],{}]];
 for(const [label,raw,target,changed,flags] of general){
  const base=setup(raw),review={base:base.baseline.sourceIdentity,target:rankDigest(target),targetHash:rankDigest(target),changed,...flags},plan=prepareRankUpdate(base.html,target,base.baseline,review);
  const selection=mergeRankCandidates(plan,[rankCandidateChunk(plan,0,333),rankCandidateChunk(plan,333,1000)]),mid=Math.floor(selection.candidates.length/2),parts=[rankScoreCandidates(plan,selection,0,mid),rankScoreCandidates(plan,selection,mid)];
  const cps=[buildScoreShard(base.game,0,400),buildScoreShard(base.game,400,1000)],manifest=verifyScoreGroups(base.game,base.baseline,cps.map(c=>summarizeScoreCheckpoints(base.game,[c],0)));
  const oldRank={repository:'fixture/game',version:1,ref:'a'.repeat(64),sourceHash:base.baseline.sourceHash,summaryHash:base.baseline.summaryHash,N:1000};
  const m={...manifest,repository:oldRank.repository,version:1,rankRef:oldRank.ref,manifestRef:'c'.repeat(64),shards:manifest.shards.map(d=>({...d,ref:oldRank.ref,path:'scores/'+d.from+'.json'}))};
  const p=prepareRankScorePatch(plan,selection,parts,m),release=finalizeRankRelease(target,p.report),cold=setup(target),expected=decodeScoreShard(buildScoreShard(cold.game,0,1000).shard);
  eq(p.report.summary,cold.baseline.summary,label+' general histogram parity');
  const result=p.shardParts.map((part,i)=>applyRankScorePatch(part,p.identity,m.shards[i],part.changes.length?cps[i].shard:null));
  eq(result.flatMap((v,i)=>[...decodeScoreShard(v.patched||cps[i].shard)]),[...expected],label+' general per-roll parity');
  const newRank={...oldRank,ref:'b'.repeat(64),sourceHash:release.baseline.sourceHash,summaryHash:release.baseline.summaryHash};
  const receipts=result.map((v,i)=>({part:v.part,descriptor:v.patched?{...v.descriptor,hash:v.patched.hash,ref:newRank.ref}:v.descriptor,byteDelta:v.byteDelta}));
  const next=makePatchedScoreManifest(m,oldRank,newRank,base.baseline,release.baseline,receipts,cold.game.cutsOf);
  eq(next.proof.mode,'rank-delta',label+' generic mode');eq(next.shards.map(d=>d.hash),result.map((v,i)=>(v.patched||cps[i].shard).hash),label+' manifest parity');
  fail(()=>prepareRankScorePatch(plan,selection,[{...parts[0],cap:parts[0].cap+1},parts[1]],m),/checkpoint hash/);
  fail(()=>applyRankScorePatch({...p.shardParts[0],targetHash:'bad'},p.identity,m.shards[0],null),/identity mismatch/);
  if(label==='presentation')eq(next.shards,m.shards,'Presentation reuses all score shards');
 }
 const bad=fixture({strict:"{a:['b']}"}),badReview={base:base.baseline.sourceIdentity,target:rankDigest(bad),targetHash:rankDigest(bad),changed:[],reviewGraph:true,reviewWitnessDependencies:true};
 fail(()=>graphDeltaChunk(prepareGraphDelta(base.html,bad,base.baseline,badReview),0,1000),/Strict implication/);
 const cyclic=fixture({conditional:"[['a','b'],['b','a']]"});fail(()=>prepareGraphDelta(base.html,cyclic,base.baseline,{...badReview,target:rankDigest(cyclic),targetHash:rankDigest(cyclic)}),/Potential new cycle/);
 fail(()=>prepareGraphDelta(base.html,bad,base.baseline,{...badReview,reviewWitnessDependencies:false}),/reviewed witness/);
 return {passed,trials:trials.map(t=>t[0])};
}
