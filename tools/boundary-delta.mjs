// Reviewed optimization: compact a complete candidate recount only when earned
// membership, weights, family order and active edges are all unchanged.
// The merged count pass MUST verify expectedCounts before scoring.
import {rankDigest} from './rank-identity.mjs';
import {rankCandidateChunk} from './rank-update.mjs';
export function compactBoundaryCandidates(plan,chunk,expectedCounts){
 const {checkpointHash,...payload}=chunk;
 if(checkpointHash!==rankDigest(JSON.stringify(payload))||chunk.reviewHash!==plan.reviewHash)throw Error('Candidate identity mismatch');
 if(plan.epChanged.length||plan.oldIds.some(id=>!plan.changed.includes(id))||plan.newIds.some(id=>!plan.changed.includes(id)))throw Error('Unreviewed family/EP change');
 const a=plan.a,b=plan.b,old=plan.old,next=plan.next;
 if(old.BADGES.length!==next.BADGES.length||old.BADGES.some((v,i)=>v.id!==next.BADGES[i].id||v.fam!==next.BADGES[i].fam))throw Error('Changed family/order');
 const repriced=old.BADGES.filter(v=>old.epOf(plan.baseline.counts,v.id)!==next.epOf(expectedCounts,v.id)).map(v=>v.id);
 if(repriced.some(id=>!plan.changed.includes(id)))throw Error('Unreviewed EP difference');
 const active=(edges,earned,x)=>new Set(edges.filter(e=>earned(e.a)&&earned(e.b)&&(!e.test||e.test(x))).map(e=>e.a+'>'+e.b));
 const candidates=[];let omitted=0;
 for(const n of chunk.candidates){
  if(n<16){candidates.push(n);continue}
  const x=old.ctx(n),y=next.ctx(n),om=new Map(),nm=new Map();
  const o=id=>{if(!om.has(id))om.set(id,!!a.get(id).fn(x));return om.get(id)};
  const v=id=>{if(!nm.has(id))nm.set(id,!!b.get(id).fn(y));return nm.get(id)};
  if(plan.changed.some(id=>o(id)!==v(id))||repriced.some(id=>o(id)||v(id))){candidates.push(n);continue}
  const p=active(plan.oldPairs,o,x),q=active(plan.newPairs,v,y);
  if(p.size!==q.size||[...p].some(k=>!q.has(k))){candidates.push(n);continue}
  omitted++;
 }
 const compact={...payload,candidates,proof:{mode:'unchanged-earned-payout',original:chunk.candidates.length,omitted,expectedCountsHash:rankDigest(JSON.stringify(expectedCounts))}};
 return {...compact,checkpointHash:rankDigest(JSON.stringify(compact))};
}
export function boundaryCandidateChunk(plan,from,to,expectedCounts){return compactBoundaryCandidates(plan,rankCandidateChunk(plan,from,to),expectedCounts)}
