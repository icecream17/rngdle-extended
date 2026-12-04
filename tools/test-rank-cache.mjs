// Pure regression suite, callable in Node or connector V8.
import {rankDigest} from './rank-identity.mjs';
import {gameFromSource,rankChunk,mergeRankChunks,fullRankChunk,mergeFullRankChunks} from './rank-bootstrap.mjs';
import {rankAccumulator,rankWindows,updateRankSummary} from './rank-cache.mjs';
import {incrementalRankUpdate,bakeRankUpdate,prepareRankUpdate,rankCandidateChunk,mergeRankCandidates,rankScoreCandidates,finishRankUpdate,finalizeRankRelease,describeRankChange,verifyRankRelease} from './rank-update.mjs';
export function testRankCache(productionHtml){
 const assert=(v,msg)=>{if(!v)throw Error(msg)},eq=(a,b,msg)=>assert(JSON.stringify(a)===JSON.stringify(b),msg),fail=(f,re)=>{let error;try{f()}catch(e){error=e}assert(error&&re.test(String(error)),'Expected '+re+'; got '+error)};
 const core=productionHtml.slice(productionHtml.indexOf('function familyPrecedes'),productionHtml.indexOf('//=== BADGES_END'));
 const bounds=Array.from({length:7},()=>[0,1000000000]);
 eq(rankDigest('abc'),'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad','SHA-256 vector');
 const fixture=({b='x.n%5===0',extra='',family='B',strict='{}',conditional='[]',witness='[]',helper='const modulus=5;',order=false}={})=>{
  const a="{id:'a',fam:'A',fn:x=>x.n%2===0}",q="{id:'b',fam:"+JSON.stringify(family)+",fn:x=>"+b+"}";
  return '<script>\n//=== BADGES_START\nconst N=1000;\n'+helper+'\nconst ctx=n=>({n});\nconst BADGES=['+(order?q+','+a:a+','+q)+extra+'];\nconst rarity=c=>0;\nconst epOf=(c,id)=>c[id]?Math.round(100*N/c[id]):0;\nconst SUPERSEDES='+strict+';\nconst CONDITIONAL_SUPERSEDES='+conditional+';\nconst WITNESS_SUPERSEDES='+witness+';\nconst BADGE_ORDER=Object.fromEntries(BADGES.map((b,i)=>[b.id,i]));\n'+core+'\n//=== BADGES_END\nconst PRECALC={};\nconst CUTS=[];\nconst CALC_VERSION=1;\nconst DEFER_ROLL_CALIBRATION=true;\nconst BAKED_VERSION=0;\n</script>';
 };
 function full(html,id,boundsOverride=bounds){
  const g=gameFromSource(html),counts=Object.fromEntries(g.BADGES.map(b=>[b.id,0]));
  for(let n=0;n<g.N;n++){const x=g.ctx(n);for(const b of g.BADGES)if(b.fn(x))counts[b.id]++}
  const ep=Object.fromEntries(g.BADGES.map(b=>[b.id,g.epOf(counts,b.id)])),cap=g.singleDigitCap(g.BADGES,ep),scores=[];
  for(let n=0;n<g.N;n++){const x=g.ctx(n);scores.push(g.cappedTotal(n,g.score(g.BADGES.filter(b=>b.fn(x)),ep,x).total,cap))}
  const cuts=g.cutsOf(scores),baked=bakeRankUpdate(html,{counts,cuts}),game=gameFromSource(baked);
  const result=mergeRankChunks(game,id,[rankChunk(game,id,0,400,boundsOverride),rankChunk(game,id,400,game.N,boundsOverride)],boundsOverride);
  eq(result.cuts,cuts,'Full indexed/direct cutoffs');eq(result.top,scores.map((v,n)=>[n,v]).filter(x=>x[1]>cuts[6]).sort((a,b)=>b[1]-a[1]||a[0]-b[0]),'Full indexed/direct top');
  return {html:baked,result};
 }
 let b=full(fixture(),'initial'),transitions=[];
 function step(label,html,changed,flags={}){
  const review={base:b.result.sourceIdentity,target:label,targetHash:rankDigest(html),changed,reviewQualifications:true,reviewGraph:true,...flags};
  const p=prepareRankUpdate(b.html,html,b.result,review),s=mergeRankCandidates(p,[rankCandidateChunk(p,0,333),rankCandidateChunk(p,333,1000)]),mid=Math.floor(s.candidates.length/2);
  const r=finishRankUpdate(p,s,[rankScoreCandidates(p,s,0,mid),rankScoreCandidates(p,s,mid)]),fresh=full(html,label);
  eq(r.cuts,fresh.result.cuts,label+' cutoffs');eq(r.top,fresh.result.top,label+' top');eq(r.summary,fresh.result.summary,label+' summary');
  for(const id of Object.keys(r.counts))eq(r.counts[id],fresh.result.counts[id],label+' count '+id);
  transitions.push({label,candidates:r.candidates,changed:r.changedScores,cutoffsChanged:JSON.stringify(r.cuts)!==JSON.stringify(b.result.cuts)});
  const release=finalizeRankRelease(html,r);b={html:release.html,result:release.baseline};
 }
 step('add',fixture({extra:",{id:'c',fam:'C',fn:x=>x.n%7===0}"}),['c']);
 step('delete',fixture(),['c']);
 step('modify',fixture({b:'x.n%7===0'}),['b']);
 step('family',fixture({b:'x.n%7===0',family:'A'}),[]);
 step('conditional',fixture({b:'x.n%7===0',family:'B',conditional:"[['b','a']]"}),[]);
 step('strict',fixture({b:'x.n%10===0',strict:"{b:['a']}"}),['b']);
 step('remove edge',fixture({b:'x.n%10===0'}),[]);
 step('tie family',fixture({b:'x.n%2===1',family:'A'}),['b']);
 step('tie order',fixture({b:'x.n%2===1',family:'A',order:true}),[]);
 step('helper',fixture({b:'x.n%modulus===0',helper:'const modulus=3;'}),['b'],{reviewHelpers:true});
 step('capture',fixture({b:'x.n%modulus===0',helper:'const modulus=4;'}),['b'],{reviewHelpers:true});
 step('witness',fixture({b:'x.n%modulus===0',helper:'const modulus=4;',witness:"[['b','a',x=>x.n%8===0]]"}),[],{reviewHelpers:false});
 // New strict edges must check source-only rolls, not just intersection.
 fail(()=>incrementalRankUpdate(b.html,fixture({b:'x.n%modulus===0',helper:'const modulus=4;',strict:"{a:['b']}"}),b.result,{base:b.result.sourceIdentity,target:'bad',targetHash:rankDigest(fixture({b:'x.n%modulus===0',helper:'const modulus=4;',strict:"{a:['b']}"})),changed:[],reviewGraph:true}),/Strict implication/);
 fail(()=>prepareRankUpdate(b.html,fixture({b:'x.n%7===0'}),b.result,{base:'stale',target:'bad',changed:[]}),/bind baseline/);
 fail(()=>prepareRankUpdate(b.html,fixture({b:'x.n%modulus===0',helper:'const modulus=9;'}),b.result,{base:b.result.sourceIdentity,target:'bad',targetHash:rankDigest(fixture({b:'x.n%modulus===0',helper:'const modulus=9;'})),changed:[],reviewGraph:true,reviewQualifications:true}),/Shared helper/);
 const p=prepareRankUpdate(b.html,b.html,b.result,{base:b.result.sourceIdentity,target:'bad',targetHash:rankDigest(b.html),changed:[]});
 fail(()=>mergeRankCandidates(p,[rankCandidateChunk(p,0,500)]),/incomplete/i);
 const s=mergeRankCandidates(p,[rankCandidateChunk(p)]);fail(()=>finishRankUpdate(p,s,[rankScoreCandidates(p,s,0,5)]),/Incomplete score/);
 const a=rankAccumulator(Array.from({length:7},()=>[0,10]));for(let i=0;i<100;i++)a.add(i,5);
 const summary=a.result(100).summary;
 fail(()=>updateRankSummary(summary,Array.from({length:100},(_,n)=>[n,5,100])),/Rank above/);
 fail(()=>updateRankSummary(summary,[[0,5,6],[0,5,7]]),/duplicate/);
 fail(()=>updateRankSummary(summary,[[-1,5,5]]),/Invalid/);
 assert(transitions.some(t=>t.cutoffsChanged),'No actual cutoff-change coverage');
 // Complete histogram supports arbitrary rank movement with no fixed windows.
 const original=full(fixture(),'full-start'),g=gameFromSource(original.html);
 const fullBase=mergeFullRankChunks(g,'full-start',[fullRankChunk(g,'full-start',0,500,0),fullRankChunk(g,'full-start',500,1000,0)],0);
 const target=fixture({extra:",{id:'z',fam:'Z',fn:x=>x.n%11===0}"});
 const delta=incrementalRankUpdate(original.html,target,fullBase,{base:fullBase.sourceIdentity,target:'full-add',targetHash:rankDigest(target),changed:['z'],reviewQualifications:true,reviewWitnessDependencies:true});
 const release=finalizeRankRelease(target,delta),next=gameFromSource(release.html);
 const fullNext=mergeFullRankChunks(next,'full-add',[fullRankChunk(next,'full-add',0,1000,0)],0);
 eq(delta.summary,fullNext.summary,'Full histogram incremental parity');eq(delta.cuts,fullNext.cuts,'Full histogram cutoff parity');
 fail(()=>prepareRankUpdate(original.html+' ',target,fullBase,{base:fullBase.sourceIdentity,target:'bad',targetHash:rankDigest(target),changed:['z'],reviewQualifications:true}),/hash mismatch/);
 fail(()=>prepareRankUpdate(original.html,target,{...fullBase,summaryHash:'bad'},{base:fullBase.sourceIdentity,target:'bad',targetHash:rankDigest(target),changed:['z'],reviewQualifications:true}),/hash mismatch/);
 // The full histogram is sufficient for an order-independent change in percentile policy.
 const retier=original.html.replace('[.01,.5,.75,.9,.95,.99,.9999]','[.02,.4,.7,.85,.94,.98,.999]');
 assert(retier!==original.html,'Fixture rank policy marker');
 const rankReview={base:fullBase.sourceIdentity,target:'retier',targetHash:rankDigest(retier),changed:[],reviewRankPolicy:true};
 fail(()=>prepareRankUpdate(original.html,retier,fullBase,{...rankReview,reviewRankPolicy:false}),/Cutoff policy change/);
 const retierReport=incrementalRankUpdate(original.html,retier,fullBase,rankReview),retierRelease=finalizeRankRelease(retier,retierReport),retierGame=gameFromSource(retierRelease.html);
 const directRetier=mergeFullRankChunks(retierGame,'retier-full',[fullRankChunk(retierGame,'retier-full',0,1000,0,{verifyAll:true})],0);
 eq(retierReport.summary,fullBase.summary,'Cutoff-only histogram unchanged');eq(retierReport.cuts,directRetier.cuts,'Retier/full parity');eq(retierReport.top,directRetier.top,'Retier top parity');eq(retierReport.candidates,10,'Retier cap-only candidates');
 assert(describeRankChange(original.html,retier).flags.reviewRankPolicy,'Diagnostic rank policy flag');
 verifyRankRelease(retierRelease.html,retierRelease.baseline);
 const present=original.html+'\n<!-- presentation -->',presentPlan=prepareRankUpdate(original.html,present,fullBase,{base:fullBase.sourceIdentity,target:'present',targetHash:rankDigest(present),changed:[]});
 const c1=rankCandidateChunk(presentPlan,0,500),c2=rankCandidateChunk(presentPlan,500,1000),selected=mergeRankCandidates(presentPlan,[c1,c2]);
 eq(selected.candidates,Array.from({length:10},(_,i)=>i),'Presentation cap-only scan');
 fail(()=>mergeRankCandidates(presentPlan,[{...c1,candidates:[0]},c2]),/checkpoint hash/);
 const otherPlan=prepareRankUpdate(original.html,present,fullBase,{...presentPlan.review,reviewWitnessDependencies:true});
 fail(()=>mergeRankCandidates(otherPlan,[c1,c2]),/mismatched candidate/);
 fail(()=>rankScoreCandidates(presentPlan,{...selected,counts:{...selected.counts,a:1}}),/Selection hash/);
 const scores=rankScoreCandidates(presentPlan,selected);
 fail(()=>finishRankUpdate(presentPlan,selected,[{...scores,changes:[[0,1,2]]}]),/checkpoint hash/);
 const finalPresent=finalizeRankRelease(present,finishRankUpdate(presentPlan,selected,[scores]));
 eq(finalPresent.baseline.summary,fullBase.summary,'Presentation histogram unchanged');
 const changedCore=original.html.replace('return 2*max;','return 3*max;');
 fail(()=>prepareRankUpdate(original.html,changedCore,fullBase,{base:fullBase.sourceIdentity,target:'core',targetHash:rankDigest(changedCore),changed:[]}),/Cap policy change/);
 const priority=original.html.replace('BADGES.map((b,i)=>[b.id,i])','BADGES.map((b,i)=>[b.id,-i])');
 fail(()=>prepareRankUpdate(original.html,priority,fullBase,{base:fullBase.sourceIdentity,target:'priority',targetHash:rankDigest(priority),changed:[],reviewGraph:true}),/priority implementation changed/);
 const capTarget=original.html.replace('return 2*max;','return Math.floor(max/2);');
 assert(capTarget!==original.html,'Cap marker');
 const capReview={base:fullBase.sourceIdentity,target:'cap',targetHash:rankDigest(capTarget),changed:[],reviewCapPolicy:true};
 const capReport=incrementalRankUpdate(original.html,capTarget,fullBase,capReview),capRelease=finalizeRankRelease(capTarget,capReport),capGame=gameFromSource(capRelease.html);
 const capFull=mergeFullRankChunks(capGame,'cap-full',[fullRankChunk(capGame,'cap-full',0,1000,0,{verifyAll:true})],0);
 eq(capReport.candidates,10,'Cap-only candidates');assert(capReport.changedScores>0,'Cap test must change a score');eq(capReport.summary,capFull.summary,'Cap full parity');eq(capReport.cuts,capFull.cuts,'Cap cutoff parity');
 assert(describeRankChange(original.html,capTarget).flags.reviewCapPolicy,'Cap diagnostic');
 const epTarget=original.html.replace('Math.round(100*N/c[id])','Math.round(100*N/c[id])+(id===\'a\'?5:0)');
 assert(epTarget!==original.html,'EP marker');
 const epReview={base:fullBase.sourceIdentity,target:'ep',targetHash:rankDigest(epTarget),changed:[],reviewEPPolicy:true};
 fail(()=>prepareRankUpdate(original.html,epTarget,fullBase,{...epReview,reviewEPPolicy:false}),/EP policy change/);
 const epReport=incrementalRankUpdate(original.html,epTarget,fullBase,epReview),epRelease=finalizeRankRelease(epTarget,epReport),epGame=gameFromSource(epRelease.html);
 const epFull=mergeFullRankChunks(epGame,'ep-full',[fullRankChunk(epGame,'ep-full',0,1000,0,{verifyAll:true})],0);
 eq(epReport.epChangedIds,['a'],'EP dependency IDs');eq(epReport.summary,epFull.summary,'EP full parity');eq(epReport.cuts,epFull.cuts,'EP cut parity');
 assert(describeRankChange(original.html,epTarget).flags.reviewEPPolicy,'EP diagnostic');
 fail(()=>prepareRankUpdate(original.html,epTarget,fullBase,{...epReview,changed:['a']}),/Combined EP policy/);
 const unsupported=original.html.replace('n<2?Math.min(total,cap):total','n<10?Math.min(total,cap):total');
 fail(()=>prepareRankUpdate(original.html,unsupported,fullBase,{base:fullBase.sourceIdentity,target:'unsupported',targetHash:rankDigest(unsupported),changed:[]}),/scoring core changed|Unsupported cap/);
 return {transitions,fullHistogramCutoffParity:true,retierParity:true,presentationFastPath:true,checkpointIntegrity:true,capPolicyParity:true,epPolicyParity:true,passed:transitions.length+36};
}
