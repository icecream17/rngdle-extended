// Pure indexed scoring and incremental candidate selection. No filesystem dependencies.
export function graphOf(game){
 const edges=[];
 for(const [a,bs] of Object.entries(game.SUPERSEDES))for(const b of bs)edges.push({a,b,kind:'strict'});
 for(const [a,b] of game.CONDITIONAL_SUPERSEDES)edges.push({a,b,kind:'conditional'});
 for(const [a,b,f] of game.WITNESS_SUPERSEDES)edges.push({a,b,kind:'witness',test:String(f)});
 return edges;
}
export function scoreState(game,members){
 return {N:game.N,sourceHash:game.sourceHash,qualificationHash:game.qualificationHash,helperHash:game.helperHash,declarationHash:game.declarationHash,rulesHash:game.rulesHash,coreHash:game.coreHash,members,order:game.BADGES.map(b=>b.id),families:Object.fromEntries(game.BADGES.map(b=>[b.id,b.fam])),edges:graphOf(game)};
}
export function selectCandidates(old,next,oldBits,newBits,{reviewGraph=false,full=false}={}){
 const N=next.N,mask=new Uint8Array(Math.ceil(N/8)),reasons=[],changed=new Set(),markAll=reason=>{mask.fill(255);if(N%8)mask[mask.length-1]=(1<<(N%8))-1;reasons.push(reason);return {mask,reasons,changed:[...changed],full:true}};
 if(full||!old||old.N!==N)return markAll(full?'forced full scoring':'no compatible baseline');
 if(old.coreHash!==next.coreHash)return markAll('scoring core changed');
 if(old.rulesHash!==next.rulesHash&&!reviewGraph)return markAll('unreviewed rule source change');
 const mark=(bits)=>{if(!bits)throw Error('Missing baseline membership');for(let i=0;i<mask.length;i++)mask[i]|=bits[i]};
 const markId=id=>{if(old.members[id])mark(oldBits(id));if(next.members[id])mark(newBits(id))};
 for(const id of new Set([...old.order,...next.order])){
  const a=old.members[id],b=next.members[id];
  if(!a||!b||a.key!==b.key||a.sha256!==b.sha256||a.count!==b.count||old.families[id]!==next.families[id]){changed.add(id);markId(id)}
 }
 // Order matters only for equal-EP family ties. Conservative: compare relative order of
 // surviving members in each family, then mark all members of any reordered family.
 const families=new Set(Object.values(next.families));
 for(const fam of families){
  const a=old.order.filter(id=>old.families[id]===fam&&next.families[id]===fam),b=next.order.filter(id=>old.families[id]===fam&&next.families[id]===fam);
  if(JSON.stringify(a)!==JSON.stringify(b))for(const id of [...a,...b]){changed.add(id);markId(id)}
 }
 const key=e=>JSON.stringify([e.a,e.b,e.kind,e.test||'']),prev=new Map(old.edges.map(e=>[key(e),e])),curr=new Map(next.edges.map(e=>[key(e),e]));
 // A changed edge can affect a score only when both endpoints are earned.
 // Old and new intersections cover added/deleted edges; membership changes are already covered.
 const markEdge=e=>{for(const [st,get] of [[old,oldBits],[next,newBits]])if(st.members[e.a]&&st.members[e.b]){const a=get(e.a),b=get(e.b);if(!a||!b)throw Error('Missing edge membership');for(let i=0;i<mask.length;i++)mask[i]|=a[i]&b[i]}};
 for(const [k,e] of prev)if(!curr.has(k))markEdge(e);
 for(const [k,e] of curr)if(!prev.has(k))markEdge(e);
 // A witness can capture a changed helper even when its text is identical.
 if(old.rulesHash!==next.rulesHash||old.qualificationHash!==next.qualificationHash)for(const e of [...old.edges,...next.edges])if(e.kind==='witness')markEdge(e);
 // Cap can change because of 2..9, even when 0 and 1 have unchanged memberships.
 for(let n=0;n<Math.min(10,N);n++)mask[n>>3]|=1<<(n&7);
 reasons.push('membership/EP/family/order union; changed-edge intersections; cap boundary');
 return {mask,reasons,changed:[...changed],full:false};
}
export function indexedScorer(game,counts,bitsById){
 const {N,BADGES,ctx,score,epOf,cappedTotal,singleDigitCap}=game,M=BADGES.length,ids=new Map(BADGES.map((b,i)=>[b.id,i]));
 if(ids.size!==M)throw Error('Duplicate IDs');
 const ep=Object.fromEntries(BADGES.map(b=>[b.id,epOf(counts,b.id)])),values=BADGES.map(b=>ep[b.id]),families=new Map(),fi=BADGES.map(b=>{if(!families.has(b.fam))families.set(b.fam,families.size);return families.get(b.fam)}),bits=BADGES.map(b=>bitsById.get(b.id));
 if(values.some(v=>!Number.isSafeInteger(v)||v<0))throw Error('Invalid EP policy: require nonnegative safe integer weights');
 if(bits.some(b=>!b||b.length!==Math.ceil(N/8)))throw Error('Missing membership');
 const outgoing=Array.from({length:M},()=>[]);
 const add=(a,b,test,strict)=>{const i=ids.get(a),j=ids.get(b);if(i===undefined||j===undefined||i===j)throw Error('Invalid edge '+a+'→'+b);outgoing[i].push({j,test,strict})};
 // Validate strict subset globally, including source-only rolls outside an edge delta.
 let strictSubsetChecks=0;
 for(const [a,bs] of Object.entries(game.SUPERSEDES))for(const b of bs){add(a,b,null,true);const u=bits[ids.get(a)],v=bits[ids.get(b)];for(let i=0;i<u.length;i++)if(u[i]&~v[i]){const missing=u[i]&~v[i];throw Error('Strict implication '+(8*i+31-Math.clz32(missing&-missing))+' (byte '+i+') '+a+'→'+b)}strictSubsetChecks++}
 for(const [a,b] of game.CONDITIONAL_SUPERSEDES)add(a,b,null,false);
 for(const [a,b,f] of game.WITNESS_SUPERSEDES)add(a,b,f,false);
 const cap=singleDigitCap(BADGES,ep),earned=new Uint8Array(M),supp=new Uint8Array(M),top=new Int32Array(families.size),hit=[],active=Array.from({length:M},()=>[]),degree=new Int32Array(M),queue=[];
 let checks=0,strictChecks=0,cycleChecks=0;
 function at(n,verify=false){
  earned.fill(0);supp.fill(0);top.fill(-1);hit.length=0;const byte=n>>3,flag=1<<(n&7);let x;
  for(let i=0;i<M;i++)if(bits[i][byte]&flag){earned[i]=1;hit.push(i);const f=fi[i],j=top[f];if(j<0||values[i]>values[j])top[f]=i}
  // Validate cycles in the actual earned graph; score semantics use all earned edges.
  for(const i of hit){active[i].length=0;degree[i]=0}
  const edge=(i,j)=>{supp[j]=1;active[i].push(j);degree[j]++};
  for(const i of hit){const leader=top[fi[i]];if(leader!==i)edge(leader,i);
   for(const {j,test,strict} of outgoing[i]){if(strict){strictChecks++;if(!earned[j])throw Error('Strict implication '+n+' '+BADGES[i].id+'→'+BADGES[j].id)}if(earned[j]&&(!test||test(x??=ctx(n))))edge(i,j)}
  }
  queue.length=0;for(const i of hit)if(!degree[i])queue.push(i);
  for(let q=0;q<queue.length;q++)for(const j of active[queue[q]])if(--degree[j]===0)queue.push(j);
  if(queue.length!==hit.length)throw Error('Earned scoring cycle at '+n);
  cycleChecks++;
  let total=0;for(const i of hit)if(!supp[i])total+=values[i];
  total=cappedTotal(n,total,cap);
  if(!Number.isSafeInteger(total)||total<0)throw Error('Bad score at '+n);
  if(verify){x??=ctx(n);const direct=BADGES.filter(b=>b.fn(x));if(direct.length!==hit.length||direct.some((b,i)=>b!==BADGES[hit[i]]))throw Error('Cached predicate mismatch '+n);
   const ref=score(direct,ep,x);if(cappedTotal(n,ref.total,cap)!==total||hit.some(i=>ref.suppressed.has(BADGES[i].id)!==!!supp[i]))throw Error('Reference mismatch '+n);checks++}
  return total;
 }
 return {at,cap,stats:()=>({checks,strictChecks,strictSubsetChecks,cycleChecks})};
}
