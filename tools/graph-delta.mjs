// Exact incoming-edge payout delta. Requires reviewed unchanged membership/EP/families/core.
// With cached old scores, full reference scoring is needed only for samples and cap guards.
import {rankDigest} from './rank-identity.mjs';
import {rankSourceSections,prepareRankUpdate} from './rank-update.mjs';
import {updateRankSummary} from './rank-cache.mjs';
import {decodeScoreShard,patchScoreShard} from './score-shards.mjs';
const payoutKey=e=>JSON.stringify([e.a,e.b,e.kind,e.test?String(e.test):'']);
function payoutEdges(g){return Object.entries(g.SUPERSEDES).flatMap(([a,bs])=>bs.map(b=>({a,b,kind:'strict'}))).concat(g.CONDITIONAL_SUPERSEDES.map(([a,b])=>({a,b,kind:'conditional'})),g.WITNESS_SUPERSEDES.map(([a,b,test])=>({a,b,kind:'witness',test})))}
export function prepareGraphDelta(baseHtml,targetHtml,baseline,review){
 const p=rankSourceSections(baseHtml),q=rankSourceSections(targetHtml),plan=prepareRankUpdate(baseHtml,targetHtml,baseline,review,{shareInitialization:review.reviewSharedInitialization===true});
 if(!plan.sharedQualifications||plan.epChanged.length||plan.oldIds.length||plan.newIds.length||!['helper','declaration','epPolicy','core','capPolicy','policy'].every(k=>p[k]===q[k])||!review.reviewGraph||!review.reviewWitnessDependencies)throw Error('Graph-only delta requires unchanged qualifications/EP/families/core/policies and reviewed witness dependencies');
 const {old,next}=plan,ep=Object.fromEntries(old.BADGES.map(b=>[b.id,old.epOf(baseline.counts,b.id)]));
 if(old.BADGES.some(b=>!Number.isSafeInteger(ep[b.id])||ep[b.id]<0||next.epOf(baseline.counts,b.id)!==ep[b.id]))throw Error('Graph-only EP mismatch');
 const oldEdges=payoutEdges(old),newEdges=payoutEdges(next),prev=new Map(oldEdges.map(e=>[payoutKey(e),e])),curr=new Map(newEdges.map(e=>[payoutKey(e),e]));
 const added=newEdges.filter(e=>!prev.has(payoutKey(e))),removed=oldEdges.filter(e=>!curr.has(payoutKey(e)));
 const targets=[...new Set([...added,...removed].map(e=>e.b))],family=old.BADGES.flatMap(a=>old.BADGES.filter(b=>old.familyPrecedes(a,b,ep)).map(b=>({a:a.id,b:b.id,kind:'family'})));
 const allNew=newEdges.concat(family),allOld=oldEdges.concat(family),out=new Map();
 for(const e of allNew){if(!plan.a.has(e.a)||!plan.a.has(e.b)||e.a===e.b)throw Error('Invalid graph endpoint');if(!out.has(e.a))out.set(e.a,new Set());out.get(e.a).add(e.b)}
 // Any newly active cycle must contain an added/changed edge. Reject a potential return path,
 // even if its actual witnesses are incompatible; generic exact scorer remains the fallback.
 for(const e of added){const seen=new Set([e.b]),stack=[e.b];while(stack.length){const a=stack.pop();if(a===e.a)throw Error('Potential new cycle: use generic scorer '+e.a+'→'+e.b);for(const b of out.get(a)||[])if(!seen.has(b)){seen.add(b);stack.push(b)}}}
 const incoming=(es,id)=>es.filter(e=>e.b===id);
 const affected=targets.map(id=>({id,old:incoming(allOld,id),next:incoming(allNew,id),changed:[...added,...removed].filter(e=>e.b===id)}));
 const cap=next.singleDigitCap(next.BADGES,ep);
 return {plan,ep,added,removed,affected,cap,strict:added.filter(e=>e.kind==='strict')};
}
export function graphDeltaChunk(g,from,to,{shard=null,verifyEvery=997}={}){
 const {plan,ep,affected,strict,cap}=g,{old,next,baseline}=plan;
 if(!Number.isInteger(from)||!Number.isInteger(to)||from<0||to>old.N||from>=to||!Number.isInteger(verifyEvery)||verifyEvery<1)throw Error('Invalid graph delta range');
 const cached=shard?decodeScoreShard(shard):null;if(shard&&(shard.from!==from||shard.to!==to))throw Error('Score shard range mismatch');
 const changes=[];let checks=0,strictChecks=0,payoutChecks=0,changedPayouts=0;
 for(let n=from;n<to;n++){
  let x,y;const hits=new Map(),earned=id=>{if(!hits.has(id))hits.set(id,!!plan.a.get(id).fn(x??=old.ctx(n)));return hits.get(id)};
  for(const e of strict)if(earned(e.a)){strictChecks++;if(!earned(e.b))throw Error('Strict implication failed at '+n+': '+e.a+'→'+e.b)}
  const active=(e,side)=>earned(e.a)&&(!e.test||e.test(side==='old'?(x??=old.ctx(n)):(y??=next.ctx(n))));
  let delta=0;const toggled=new Set();
  for(const t of affected){
   // No incoming change can matter unless a changed edge is co-earned.
   if(!t.changed.some(e=>earned(e.a))||!earned(t.id))continue;
   payoutChecks++;const before=t.old.some(e=>active(e,'old')),after=t.next.some(e=>active(e,'next'));
   if(before!==after){changedPayouts++;toggled.add(t.id);delta+=(before?1:-1)*ep[t.id]}
  }
  // 0/1 may have truncated totals and cap may change due to 2..9. Always compare boundary.
  const verify=n<10||n%verifyEvery===0||(!cached&&delta!==0);
  let a=cached?cached[n-from]:null,b=a===null?null:a+delta;
  if(verify){const oldHits=old.BADGES.filter(v=>earned(v.id)),newHits=next.BADGES.filter(v=>earned(v.id));x??=old.ctx(n);y??=next.ctx(n);
   const before=old.score(oldHits,ep,x),after=next.score(newHits,ep,y),av=old.cappedTotal(n,before.total,baseline.cap),bv=next.cappedTotal(n,after.total,cap);
   if(a!==null&&a!==av||after.total-before.total!==delta||oldHits.some(v=>(before.suppressed.has(v.id)!==after.suppressed.has(v.id))!==toggled.has(v.id)))throw Error('Graph payout/reference mismatch at '+n);
   a=av;b=bv;checks++;
  }
  if(a!==null&&a!==b){if(!Number.isSafeInteger(b)||b<0)throw Error('Invalid changed total');changes.push([n,a,b])}
 }
 const payload={reviewHash:plan.reviewHash,from,to,cap,shardHash:shard?.hash??null,checks,strictChecks,payoutChecks,changedPayouts,changes};return {...payload,checkpointHash:rankDigest(JSON.stringify(payload))};
}
export function finishGraphDelta(g,parts,{scoreManifest=null}={}){
 const {plan,cap}=g;let pos=0,checks=0,strictChecks=0,payoutChecks=0,changedPayouts=0;const changes=[];
 if(scoreManifest&&(scoreManifest.sourceHash!==plan.old.sourceHash||scoreManifest.summaryHash!==plan.baseline.summaryHash||scoreManifest.N!==plan.old.N||scoreManifest.shards.length!==parts.length))throw Error('Score manifest mismatch');
 const ordered=[...parts].sort((a,b)=>a.from-b.from);
 for(let i=0;i<ordered.length;i++){const p=ordered[i],{checkpointHash,...payload}=p;if(checkpointHash!==rankDigest(JSON.stringify(payload))||p.reviewHash!==plan.reviewHash||p.from!==pos||p.to<=pos||p.to>plan.old.N||p.cap!==cap)throw Error('Graph checkpoint mismatch');
  const s=scoreManifest?.shards[i];if(scoreManifest?(!s||s.from!==p.from||s.to!==p.to||s.hash!==p.shardHash):p.shardHash!==null)throw Error('Unverified score shard');
  let last=p.from-1;for(const c of p.changes){if(c[0]<=last||c[0]>=p.to)throw Error('Graph change outside range');last=c[0];changes.push(c)}for(const k of ['checks','strictChecks','payoutChecks','changedPayouts'])if(!Number.isSafeInteger(p[k])||p[k]<0)throw Error('Invalid graph stats');
  pos=p.to;checks+=p.checks;strictChecks+=p.strictChecks;payoutChecks+=p.payoutChecks;changedPayouts+=p.changedPayouts;
 }
 if(pos!==plan.old.N)throw Error('Incomplete graph scan');
 const result=updateRankSummary(plan.baseline.summary,changes,plan.next.cutsOf);
 return {sourceIdentity:plan.review.target,sourceHash:plan.next.sourceHash,summaryHash:rankDigest(JSON.stringify(result.summary)),baseIdentity:plan.review.base,N:plan.next.N,counts:plan.baseline.counts,cap,...result,checks:checks*2,strictChecks,strictSubsetChecks:0,cycleChecks:0,potentialCycleProof:true,payoutChecks,changedPayouts,changedIds:[],epChangedIds:[],candidates:payoutChecks,changedScores:changes.length,method:'reviewed exact graph incoming-payout delta'};
}
