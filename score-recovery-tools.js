// Portable UTF-8 SHA-256, including connector runtimes without Node crypto.
const K=[0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
function rankDigest(s){
 if(typeof s!=='string')throw Error('Expected UTF-8 text');
 const bytes=[];
 for(const c of s){let v=c.codePointAt(0);if(v>=0xd800&&v<=0xdfff)v=0xfffd;
  if(v<0x80)bytes.push(v);
  else if(v<0x800)bytes.push(0xc0|(v>>6),0x80|(v&63));
  else if(v<0x10000)bytes.push(0xe0|(v>>12),0x80|((v>>6)&63),0x80|(v&63));
  else bytes.push(0xf0|(v>>18),0x80|((v>>12)&63),0x80|((v>>6)&63),0x80|(v&63));
 }
 const length=bytes.length*8;bytes.push(128);while(bytes.length%64!==56)bytes.push(0);
 const hi=Math.floor(length/4294967296),lo=length>>>0;for(let i=3;i>=0;i--)bytes.push((hi>>>(i*8))&255);for(let i=3;i>=0;i--)bytes.push((lo>>>(i*8))&255);
 const h=new Uint32Array([0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19]),w=new Uint32Array(64),ror=(v,n)=>(v>>>n)|(v<<(32-n));
 for(let p=0;p<bytes.length;p+=64){
  for(let j=0;j<16;j++){const i=p+j*4;w[j]=(bytes[i]<<24)|(bytes[i+1]<<16)|(bytes[i+2]<<8)|bytes[i+3]}
  for(let j=16;j<64;j++){const a=w[j-15],b=w[j-2];w[j]=w[j-16]+(ror(a,7)^ror(a,18)^(a>>>3))+w[j-7]+(ror(b,17)^ror(b,19)^(b>>>10))}
  let [a,b,c,d,e,f,g,t]=h;
  for(let j=0;j<64;j++){const t1=(t+(ror(e,6)^ror(e,11)^ror(e,25))+((e&f)^(~e&g))+K[j]+w[j])>>>0,t2=((ror(a,2)^ror(a,13)^ror(a,22))+((a&b)^(a&c)^(b&c)))>>>0;t=g;g=f;f=e;e=(d+t1)>>>0;d=c;c=b;b=a;a=(t1+t2)>>>0}
  const state=[a,b,c,d,e,f,g,t];for(let j=0;j<8;j++)h[j]+=state[j];
 }
 return [...h].map(v=>v.toString(16).padStart(8,'0')).join('');
}

// Exact small order-statistic summaries for connector-only calibration.
// No filesystem or Node dependencies. Summaries contain frequency windows, not roll-score arrays.
const RANKS=[.01,.5,.75,.9,.95,.99,.9999];
function rankWindows(cuts){
 if(cuts.length!==RANKS.length||cuts.some(c=>!Number.isSafeInteger(c)||c<0))throw Error('Invalid cuts');
 return cuts.map(c=>[Math.max(0,Math.floor(c*.8)),Math.max(c+1,Math.ceil(c*1.25))]);
}
function rankAccumulator(bounds){
 if(!Array.isArray(bounds)||bounds.length!==RANKS.length)throw Error('Expected seven rank windows');
 const w=bounds.map(([lo,hi])=>{if(!Number.isSafeInteger(lo)||!Number.isSafeInteger(hi)||lo<0||hi<lo)throw Error('Invalid rank window');return {lo,hi,below:0,hist:new Map()}});
 const tail=new Map();let size=0;
 function add(n,score,delta=1){
  if(!Number.isSafeInteger(score)||score<0||!Number.isSafeInteger(n)||n<0||![1,-1].includes(delta))throw Error('Invalid score update');
  for(const a of w){if(score<a.lo)a.below+=delta;else if(score<=a.hi){const count=(a.hist.get(score)||0)+delta;if(count<0)throw Error('Missing old score '+score);if(count)a.hist.set(score,count);else a.hist.delete(score)}}
  if(score>=w.at(-1).lo){if(delta===1){if(tail.has(n))throw Error('Duplicate tail roll '+n);tail.set(n,score)}else{if(tail.get(n)!==score)throw Error('Old tail score mismatch '+n);tail.delete(n)}}
  size+=delta;
 }
 function snapshot(){return {size,windows:w.map(a=>({lo:a.lo,hi:a.hi,below:a.below,hist:packHist(a.hist,a.lo)})),tail:[...tail].sort((a,b)=>a[0]-b[0])}}
 function merge(s){
  if(s.windows.length!==w.length||!Number.isSafeInteger(s.size)||s.size<0)throw Error('Invalid summary');
  const last=s.windows.at(-1),tailHist=new Map();
  if(s.tail.length!==s.size-last.below)throw Error('Incomplete tail');
  for(const [n,v] of s.tail){if(!Number.isSafeInteger(n)||n<0||!Number.isSafeInteger(v)||v<last.lo||tail.has(n))throw Error('Invalid or duplicate tail roll '+n);tail.set(n,v);if(v<=last.hi)tailHist.set(v,(tailHist.get(v)||0)+1)}
  for(let i=0;i<w.length;i++){const a=w[i],b=s.windows[i];if(a.lo!==b.lo||a.hi!==b.hi||!Number.isSafeInteger(b.below)||b.below<0)throw Error('Mismatched window');const hist=unpackHist(b.hist,b.lo,b.hi);let total=b.below;for(const [v,count] of hist){total+=count;a.hist.set(v,(a.hist.get(v)||0)+count)}if(total>s.size)throw Error('Window count exceeds universe');if(i===w.length-1&&(hist.size!==tailHist.size||[...hist].some(([v,c])=>tailHist.get(v)!==c)))throw Error('Tail histogram mismatch');a.below+=b.below}
  size+=s.size;
 }
 function result(N=size){
  if(N!==size||!Number.isSafeInteger(N)||N<=0)throw Error('Incomplete universe');
  for(const a of w){let mass=a.below;if(!Number.isSafeInteger(mass)||mass<0)throw Error('Invalid below-window count');for(const [v,c] of a.hist){if(v<a.lo||v>a.hi||!Number.isSafeInteger(c)||c<=0)throw Error('Invalid histogram');mass+=c}if(mass>N)throw Error('Window count exceeds universe')}
  const last=w.at(-1),tailHist=new Map();for(const [n,v] of tail){if(n>=N||v<last.lo)throw Error('Invalid tail roll');if(v<=last.hi)tailHist.set(v,(tailHist.get(v)||0)+1)}
  if(tailHist.size!==last.hist.size||[...last.hist].some(([v,c])=>tailHist.get(v)!==c))throw Error('Tail histogram mismatch');
  const cuts=w.map((a,i)=>{const rank=Math.floor(RANKS[i]*(N-1));let cumulative=a.below;if(rank<cumulative)throw Error('Rank below stored window '+i);for(const [v,c] of [...a.hist].sort((x,y)=>x[0]-y[0])){cumulative+=c;if(rank<cumulative)return v}throw Error('Rank above stored window '+i)});
  const top=[...tail].filter(x=>x[1]>cuts.at(-1)).sort((a,b)=>b[1]-a[1]||a[0]-b[0]);
  if(cuts.some((c,i)=>i&&c<cuts[i-1]))throw Error('Unordered cutoffs');
  const summary=snapshot();if(summary.tail.length!==N-summary.windows.at(-1).below)throw Error('Invalid tail size');return {cuts,top,summary};
 }
 return {add,merge,result,snapshot};
}
// Compact base-36 delta/count pairs; no binary transfer or external codec required.
function packHist(hist,lo){let prev=lo;return [...hist].sort((a,b)=>a[0]-b[0]).map(([v,c])=>{if(!Number.isSafeInteger(v)||v<prev||!Number.isSafeInteger(c)||c<=0)throw Error('Invalid histogram');const t=(v-prev).toString(36)+'.'+c.toString(36);prev=v;return t}).join(',')}
function unpackHist(text,lo,hi){const hist=new Map();let v=lo;if(typeof text!=='string')throw Error('Invalid histogram encoding');if(!text)return hist;for(const t of text.split(',')){if(!/^[0-9a-z]+\.[0-9a-z]+$/.test(t))throw Error('Invalid histogram token');const [d,c]=t.split('.').map(x=>parseInt(x,36));v+=d;if(!Number.isSafeInteger(v)||v>hi||hist.has(v)||!Number.isSafeInteger(c)||c<1)throw Error('Invalid histogram value');hist.set(v,c)}return hist}
function updateRankSummary(summary,changes,cutPolicy=null){
 const a=accumulatorForSummary(summary,cutPolicy);a.merge(summary);const seen=new Set();for(const [n,oldScore,newScore] of changes){if(!Number.isSafeInteger(n)||n<0||n>=summary.size||seen.has(n)||!Number.isSafeInteger(oldScore)||oldScore<0||!Number.isSafeInteger(newScore)||newScore<0)throw Error('Invalid or duplicate changed roll '+n);seen.add(n);if(oldScore!==newScore){a.add(n,oldScore,-1);a.add(n,newScore,1)}}return a.result(summary.size);
}

// Complete score-frequency histogram. Every score is represented, not just rank windows.
// The tail retains roll identities above a generous floor; no per-roll array is stored.
function fullRankAccumulator(tailFloor,cutPolicy=null){
 if(!Number.isSafeInteger(tailFloor)||tailFloor<0)throw Error('Invalid tail floor');
 const hist=new Map(),tail=new Map();let size=0;
 function add(n,score,delta=1){
  if(!Number.isSafeInteger(n)||n<0||!Number.isSafeInteger(score)||score<0||![1,-1].includes(delta))throw Error('Invalid score update');
  const count=(hist.get(score)||0)+delta;if(count<0)throw Error('Missing old score '+score);
  if(score>=tailFloor){if(delta===1){if(tail.has(n))throw Error('Duplicate tail roll '+n);tail.set(n,score)}else{if(tail.get(n)!==score)throw Error('Old tail score mismatch '+n);tail.delete(n)}}
  if(count)hist.set(score,count);else hist.delete(score);size+=delta;
 }
 function snapshot(){return {format:'full-rank-v1',size,tailFloor,hist:packHist(hist,0),tail:[...tail].sort((a,b)=>a[0]-b[0])}}
 function merge(s){
  if(s.format!=='full-rank-v1'||s.tailFloor!==tailFloor||!Number.isSafeInteger(s.size)||s.size<0)throw Error('Invalid full summary');
  const counts=unpackHist(s.hist,0,Number.MAX_SAFE_INTEGER),tailCounts=new Map();let mass=0,expectedTail=0;
  for(const [v,c] of counts){mass+=c;if(v>=tailFloor)expectedTail+=c}
  if(mass!==s.size||expectedTail!==s.tail.length)throw Error('Full histogram/tail mass mismatch');
  for(const [n,v] of s.tail){if(!Number.isSafeInteger(n)||n<0||!Number.isSafeInteger(v)||v<tailFloor||tail.has(n))throw Error('Invalid or duplicate tail roll '+n);tail.set(n,v);tailCounts.set(v,(tailCounts.get(v)||0)+1)}
  if([...counts].some(([v,c])=>v>=tailFloor&&tailCounts.get(v)!==c)||[...tailCounts].some(([v,c])=>counts.get(v)!==c))throw Error('Tail score-frequency mismatch');
  for(const [v,c] of counts)hist.set(v,(hist.get(v)||0)+c);size+=s.size;
 }
 function result(N=size){
  if(N!==size||!Number.isSafeInteger(N)||N<=0)throw Error('Incomplete universe');
  const sorted=[...hist].sort((a,b)=>a[0]-b[0]),ranks=RANKS.map(p=>Math.floor(p*(N-1))),cuts=[],tailCounts=new Map();
  let cumulative=0,expectedTail=0;
  for(const [v,c] of sorted){if(!Number.isSafeInteger(v)||v<0||!Number.isSafeInteger(c)||c<=0)throw Error('Invalid score frequency');cumulative+=c;if(v>=tailFloor)expectedTail+=c;while(cuts.length<ranks.length&&ranks[cuts.length]<cumulative)cuts.push(v)}
  if(cumulative!==N||cuts.length!==7||expectedTail!==tail.size)throw Error('Full histogram mass mismatch');
  // A reviewed order-independent seven-cut policy can reuse the entire histogram.
  // Expand in memory only; the persistent cache remains frequency-based.
  if(cutPolicy&&String(cutPolicy).replace(/\s/g,'')!=='functioncutsOf(out){consta=Float64Array.from(out).sort();return[.01,.5,.75,.9,.95,.99,.9999].map(p=>a[Math.floor(p*(a.length-1))])}'){const values=new Float64Array(N);let pos=0;for(const [v,c] of sorted){values.fill(v,pos,pos+c);pos+=c}const actual=Array.from(cutPolicy(values));if(actual.length!==7||actual.some((v,i)=>!Number.isSafeInteger(v)||v<0||(i&&v<actual[i-1])))throw Error('Unsupported cut policy: require seven nonnegative integer ordered cutoffs');cuts.splice(0,7,...actual)}
  for(const [n,v] of tail){if(n>=N||v<tailFloor)throw Error('Invalid tail roll');tailCounts.set(v,(tailCounts.get(v)||0)+1)}
  if([...hist].some(([v,c])=>v>=tailFloor&&tailCounts.get(v)!==c))throw Error('Tail score-frequency mismatch');
  if(cuts[6]+1<tailFloor){const error=new Error('Top cutoff below retained tail floor; exact cutoffs known but top identities require tail rebuild');error.cuts=cuts;error.tailFloor=Math.max(1,cuts[5]);throw error}
  const top=[...tail].filter(x=>x[1]>cuts[6]).sort((a,b)=>b[1]-a[1]||a[0]-b[0]);
  const expectedTop=sorted.reduce((sum,[v,c])=>sum+(v>cuts[6]?c:0),0);
  if(top.length!==expectedTop)throw Error('Top count mismatch');
  return {cuts,top,summary:snapshot()};
 }
 return {add,merge,result,snapshot};
}
function accumulatorForSummary(s,cutPolicy=null){
 return s.format==='full-rank-v1'?fullRankAccumulator(s.tailFloor,cutPolicy):rankAccumulator(s.windows.map(w=>[w.lo,w.hi]));
}

// Pure indexed scoring and incremental candidate selection. No filesystem dependencies.
function graphOf(game){
 const edges=[];
 for(const [a,bs] of Object.entries(game.SUPERSEDES))for(const b of bs)edges.push({a,b,kind:'strict'});
 for(const [a,b] of game.CONDITIONAL_SUPERSEDES)edges.push({a,b,kind:'conditional'});
 for(const [a,b,f] of game.WITNESS_SUPERSEDES)edges.push({a,b,kind:'witness',test:String(f)});
 return edges;
}
function scoreState(game,members){
 return {N:game.N,sourceHash:game.sourceHash,qualificationHash:game.qualificationHash,helperHash:game.helperHash,declarationHash:game.declarationHash,rulesHash:game.rulesHash,coreHash:game.coreHash,members,order:game.BADGES.map(b=>b.id),families:Object.fromEntries(game.BADGES.map(b=>[b.id,b.fam])),edges:graphOf(game)};
}
function selectCandidates(old,next,oldBits,newBits,{reviewGraph=false,full=false}={}){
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
function indexedScorer(game,counts,bitsById){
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

// Bounded connector-friendly cold build of a rank summary, using the production indexed scorer.
// Call from Node or load the pure exported functions in a connector runtime.



function gameFromSource(html){
 const start=html.indexOf('//=== BADGES_START'),end=html.indexOf('const CALC_VERSION',start);
 if(start<0||end<0)throw Error('Missing calibration markers');
 const game=new Function(html.slice(start,end)+'\nreturn {N,BADGES,ctx,PRECALC,CUTS,epOf,score,singleDigitCap,cappedTotal,cutsOf,familyPrecedes,SUPERSEDES,CONDITIONAL_SUPERSEDES,WITNESS_SUPERSEDES};')();return {...game,sourceHash:rankDigest(html)};
}
// Explicitly reviewed graph-only path: initialize the unchanged mathematical helpers once.
// Caller must prove the shared prefix never depends on rule-local declarations, and that
// both rule initializers only read shared data (no mutation of membership or helper tables).
function graphGamePairFromSource(baseHtml,targetHtml){
 const parts=html=>{const start=html.indexOf('//=== BADGES_START'),split=html.indexOf('const rarity=',start),end=html.indexOf('const CALC_VERSION',split);if(start<0||split<0||end<0)throw Error('Missing shared initialization markers');return [html.slice(start,split),html.slice(split,end)]};
 const [prefix,old]=parts(baseHtml),[other,next]=parts(targetHtml);if(prefix!==other)throw Error('Cannot share changed game initialization');
 const scope=s=>'(()=>{'+s+'\nreturn {N,BADGES,ctx,PRECALC,CUTS,epOf,score,singleDigitCap,cappedTotal,cutsOf,familyPrecedes,SUPERSEDES,CONDITIONAL_SUPERSEDES,WITNESS_SUPERSEDES};})()';
 const games=new Function(prefix+'\nreturn ['+scope(old)+','+scope(next)+'];')();
 return games.map((g,i)=>({...g,sourceHash:rankDigest(i?targetHtml:baseHtml)}));
}

function walkRankChunk(game,sourceIdentity,from,to,visit,{verifyAll=false}={}){
 if(typeof sourceIdentity!=='string'||!sourceIdentity||!Number.isInteger(from)||!Number.isInteger(to)||from<0||to>game.N||to<=from)throw Error('Invalid chunk');
 const len=to-from,bits=new Map(game.BADGES.map(b=>[b.id,new Uint8Array(Math.ceil(len/8))])),counts=Object.fromEntries(game.BADGES.map(b=>[b.id,0]));
 for(let i=0;i<len;i++){const x=game.ctx(from+i);for(const b of game.BADGES)if(b.fn(x)){bits.get(b.id)[i>>3]|=1<<(i&7);counts[b.id]++}}
 const ep=Object.fromEntries(game.BADGES.map(b=>[b.id,game.epOf(game.PRECALC,b.id)])),cap=game.singleDigitCap(game.BADGES,ep);
 // Local bit positions, global numeric predicates, global single-digit cap.
 const chunk={...game,N:len,ctx:n=>game.ctx(n+from),singleDigitCap:()=>cap,cappedTotal:(n,total,c)=>game.cappedTotal(n+from,total,c)};
 const kernel=indexedScorer(chunk,game.PRECALC,bits);
 for(let i=0;i<len;i++)visit(from+i,kernel.at(i,verifyAll||(from+i)%997===0||from+i<10));
 return {sourceIdentity,sourceHash:game.sourceHash,from,to,N:game.N,counts,cap,...kernel.stats()};
}
const sealRankChunk=payload=>({...payload,checkpointHash:rankDigest(JSON.stringify(payload))});
function verifyRankChunk(c){const {checkpointHash,...payload}=c;if(checkpointHash!==rankDigest(JSON.stringify(payload)))throw Error('Full/count checkpoint hash mismatch')}
function rankChunk(game,sourceIdentity,from,to,bounds=rankWindows(game.CUTS)){
 const a=rankAccumulator(bounds),meta=walkRankChunk(game,sourceIdentity,from,to,(n,v)=>a.add(n,v));return sealRankChunk({...meta,summary:a.snapshot()});
}
function mergeChunks(game,sourceIdentity,chunks,acc,method){
 const ordered=[...chunks].sort((a,b)=>a.from-b.from),counts=Object.fromEntries(game.BADGES.map(b=>[b.id,0])),stats={checks:0,cycleChecks:0,strictChecks:0,strictSubsetChecks:0};
 const ep=Object.fromEntries(game.BADGES.map(b=>[b.id,game.epOf(game.PRECALC,b.id)])),cap=game.singleDigitCap(game.BADGES,ep);
 let pos=0;
 for(const c of ordered){
  verifyRankChunk(c);
  if(c.sourceIdentity!==sourceIdentity||c.sourceHash!==game.sourceHash||c.N!==game.N||c.from!==pos||c.to<=c.from||c.to>game.N||c.summary.size!==c.to-c.from||c.cap!==cap||c.cycleChecks!==c.to-c.from)throw Error('Incomplete or mismatched chunk '+c.from);
  if(c.summary.tail.some(([n])=>n<c.from||n>=c.to))throw Error('Tail outside chunk');
  if(Object.keys(c.counts).length!==game.BADGES.length)throw Error('Missing badge count');
  for(const id of Object.keys(counts)){const v=c.counts[id];if(!Number.isSafeInteger(v)||v<0||v>c.to-c.from)throw Error('Invalid count '+id);counts[id]+=v}
  for(const k of Object.keys(stats)){if(!Number.isSafeInteger(c[k])||c[k]<0)throw Error('Missing validation '+k);stats[k]+=c[k]}
  acc.merge(c.summary);pos=c.to;
 }
 if(pos!==game.N||Object.keys(counts).some(id=>counts[id]!==game.PRECALC[id]))throw Error('Incomplete universe or PRECALC mismatch; recount and rerun');
 const result=acc.result(game.N);return {sourceIdentity,sourceHash:game.sourceHash,summaryHash:rankDigest(JSON.stringify(result.summary)),N:game.N,counts,cap,...result,...stats,method};
}

function mergeRankChunks(game,sourceIdentity,chunks,bounds=rankWindows(game.CUTS)){
 return mergeChunks(game,sourceIdentity,chunks,rankAccumulator(bounds),'exact indexed rank windows');
}
function fullRankChunk(game,sourceIdentity,from,to,tailFloor=game.CUTS[5],options={}){
 const a=fullRankAccumulator(tailFloor),meta=walkRankChunk(game,sourceIdentity,from,to,(n,v)=>a.add(n,v),options);return sealRankChunk({...meta,summary:a.snapshot()});
}
function mergeFullRankChunks(game,sourceIdentity,chunks,tailFloor=game.CUTS[5]){
 return mergeChunks(game,sourceIdentity,chunks,fullRankAccumulator(tailFloor,game.cutsOf),'complete exact score-frequency histogram');
}
// Separate exhaustive count pass for an unreviewed or incompatible change.
function recountRankChunk(game,sourceIdentity,from,to){
 if(!sourceIdentity||!Number.isInteger(from)||!Number.isInteger(to)||from<0||to>game.N||to<=from)throw Error('Invalid count range');
 const counts=Object.fromEntries(game.BADGES.map(b=>[b.id,0]));
 for(let n=from;n<to;n++){const x=game.ctx(n);for(const b of game.BADGES)if(b.fn(x))counts[b.id]++}
 return sealRankChunk({sourceIdentity,sourceHash:game.sourceHash,from,to,N:game.N,counts});
}
function mergeRankCounts(game,sourceIdentity,chunks){
 let pos=0;const counts=Object.fromEntries(game.BADGES.map(b=>[b.id,0]));
 for(const c of [...chunks].sort((a,b)=>a.from-b.from)){
  verifyRankChunk(c);
  if(c.sourceIdentity!==sourceIdentity||c.sourceHash!==game.sourceHash||c.N!==game.N||c.from!==pos||c.to<=pos||c.to>game.N||Object.keys(c.counts).length!==game.BADGES.length)throw Error('Invalid count chunk');
  for(const id of Object.keys(counts)){const v=c.counts[id];if(!Number.isInteger(v)||v<0||v>c.to-c.from)throw Error('Invalid count '+id);counts[id]+=v}pos=c.to;
 }
 if(pos!==game.N)throw Error('Incomplete count scan');return counts;
}

// Connector-friendly reviewed incremental calibration using a complete exact rank baseline.
// All expensive arrays are local to the invocation; persist only compact summaries.




function rankSourceSections(html){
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
function prepareRankUpdate(baseHtml,targetHtml,baseline,review,{shareInitialization=false}={}){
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
function rankCandidateChunk(plan,from=0,to=plan.old.N){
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

function mergeRankCandidates(plan,chunks){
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
function rankScoreCandidates(plan,selection,from=0,to=selection.candidates.length){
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
function finishRankUpdate(plan,selection,parts){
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
function incrementalRankUpdate(baseHtml,targetHtml,baseline,review){
 const p=prepareRankUpdate(baseHtml,targetHtml,baseline,review),s=mergeRankCandidates(p,[rankCandidateChunk(p)]);return finishRankUpdate(p,s,[rankScoreCandidates(p,s)]);
}
function bakeRankUpdate(targetHtml,report){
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

function verifyRankRelease(html,baseline){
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
function finalizeRankRelease(targetHtml,report){
 if(rankDigest(targetHtml)!==report.sourceHash||rankDigest(JSON.stringify(report.summary))!==report.summaryHash)throw Error('Target or summary hash mismatch');
 const html=bakeRankUpdate(targetHtml,report),sourceHash=rankDigest(html),game=gameFromSource(html);
 if(!sameCounts(game.PRECALC,report.counts)||!sameArray(game.CUTS,report.cuts))throw Error('Baked calibration mismatch');
 const baseline={...report,inputIdentity:report.sourceIdentity,inputSourceHash:report.sourceHash,sourceIdentity:sourceHash,sourceHash,version:Number(html.match(/const CALC_VERSION=(\d+);/)[1])};
 verifyRankRelease(html,baseline);return {html,baseline};
}

// Make the small live pointer only after fetching the persisted source/cache from
// the same immutable commit. The caller supplies the actual fetched blob IDs.
function makeRankManifest(location,html,cacheText){
 const {repository,ref,branch,sourcePath,baselinePath,sourceBlob,baselineBlob}=location;
 if([repository,ref,branch,sourcePath,baselinePath,sourceBlob,baselineBlob].some(x=>typeof x!=='string'||!x)||!/^[a-f0-9]{40,64}$/.test(ref))throw Error('Require pinned repository commit and file identities');
 const b=JSON.parse(cacheText),check=verifyRankRelease(html,b),bytes=[...cacheText].reduce((sum,c)=>{const v=c.codePointAt(0);return sum+(v<128?1:v<2048?2:v<65536?3:4)},0);
 return {format:b.summary.format||'rank-windows-v1',version:check.version,repository,ref,branch,sourcePath,baselinePath,sourceBlob,baselineBlob,sourceHash:check.sourceHash,summaryHash:check.summaryHash,fileHash:rankDigest(cacheText),bytes,N:b.N,badgeCount:check.badgeCount,cuts:check.cuts,cap:check.cap,topCount:check.topCount,tailFloor:b.summary.tailFloor??b.summary.windows.at(-1).lo,tailCount:b.summary.tail.length,checks:b.checks,strictChecks:b.strictChecks,cycleChecks:b.cycleChecks};
}
function verifyRankManifest(manifest,html,cacheText){
 if(rankDigest(cacheText)!==manifest.fileHash||rankDigest(html)!==manifest.sourceHash)throw Error('Pinned manifest hash mismatch');
 const b=JSON.parse(cacheText),check=verifyRankRelease(html,b);
 if(check.version!==manifest.version||check.summaryHash!==manifest.summaryHash||check.badgeCount!==manifest.badgeCount||check.cap!==manifest.cap||check.topCount!==manifest.topCount||!sameArray(check.cuts,manifest.cuts)||b.N!==manifest.N)throw Error('Manifest report mismatch');
 return {baseline:b,check};
}

// Diagnostic only: does not infer transitive closure/captured predicate dependencies.
function describeRankChange(baseHtml,targetHtml){
 const p=rankSourceSections(baseHtml),q=rankSourceSections(targetHtml),old=gameFromSource(baseHtml),next=gameFromSource(targetHtml),a=mapBadges(old),b=mapBadges(next);
 const added=[...b.keys()].filter(id=>!a.has(id)),removed=[...a.keys()].filter(id=>!b.has(id)),modified=[...a.keys()].filter(id=>b.has(id)&&fingerprint(a.get(id))!==fingerprint(b.get(id))),families=[...a.keys()].filter(id=>b.has(id)&&a.get(id).fam!==b.get(id).fam);
 const prev=graphOf(old),curr=graphOf(next),pm=new Set(prev.map(key)),cm=new Set(curr.map(key));
 const sections=Object.fromEntries(Object.keys(p).map(k=>[k,p[k]!==q[k]])),core=sections.core||old.N!==next.N;
 const orderChanged=!sameArray(old.BADGES.map(v=>v.id).filter(id=>b.has(id)),next.BADGES.map(v=>v.id).filter(id=>a.has(id)));
 return {baseHash:old.sourceHash,targetHash:next.sourceHash,sections,added,removed,modified,families,orderChanged,addedEdges:curr.filter(e=>!pm.has(key(e))),removedEdges:prev.filter(e=>!cm.has(key(e))),recommendation:core?'full score rebuild; audit scorer compatibility and whether counts can be reused':sections.helper||sections.declaration?'review qualification dependencies (including captured/generated predicates); incremental if complete':sections.rules?'review graph and any non-graph scoring dependencies':sections.epPolicy?'review EP policy; mark old/new memberships of changed weights, full rebuild if broad':sections.capPolicy?'review cap-only policy; check cap boundary':sections.policy?'review order-independent cutoff-only policy; reuse full histogram':'presentation/generated constants only; verify diff before rebinding',minimumChangedIds:[...new Set([...added,...removed,...modified])],flags:{reviewQualifications:sections.helper||sections.declaration,reviewHelpers:sections.helper,reviewGraph:sections.rules,reviewRankPolicy:sections.policy,reviewCapPolicy:sections.capPolicy,reviewEPPolicy:sections.epPolicy},warning:'Diagnostic only. Captured values/helper dependencies and scoring code outside expected markers require human review. Never use suggested IDs/flags blindly.'};
}

// Connector adapter. No network globals: callers supply the authorized GitHub tools.
// Normal usage: load context, inspect full diff, calculate/finalize, persist cache,
// prepare release branch, then explicitly promote the verified final commit.
// Never call promotion until the author has authorized the gameplay change.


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
async function loadConnectorRankContext(tools,repository,{baseRef='main'}={}){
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
function connectorRankReview(context,targetHtml,review){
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
function calculateConnectorRankRelease(context,targetHtml,review){
 connectorRankReview(context,targetHtml,review);
 const report=incrementalRankUpdate(context.source,targetHtml,context.baseline,review);
 if(versionOf(targetHtml)===versionOf(context.live.content)&&(report.changedScores||JSON.stringify(report.cuts)!==JSON.stringify(context.baseline.cuts)||report.cap!==context.baseline.cap||Object.keys(report.counts).length!==Object.keys(context.baseline.counts).length||Object.keys(report.counts).some(id=>report.counts[id]!==context.baseline.counts[id])))throw Error('Calibration changed without CALC_VERSION bump');
 return finalizeRankRelease(targetHtml,report);
}
async function persistConnectorRankCache(tools,context,targetHtml,release,label){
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
async function writeConnectorPromotion(tools,snapshot){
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
async function verifyConnectorPromotion(tools,snapshot,expectedHead=null){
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
async function prepareConnectorPromotion(tools,snapshot){const staged=await writeConnectorPromotion(tools,snapshot);return verifyConnectorPromotion(tools,snapshot,staged.head)}
async function promoteConnectorRelease(tools,staged){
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

// Portable score shards: printable base64 VLQ, no binary APIs or giant model-visible arrays.



const scoreAlphabet='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
const scoreDigits=new Map([...scoreAlphabet].map((c,i)=>[c,i]));
function encodeScoreShard(from,values){
 if(!Number.isSafeInteger(from)||from<0||!values.length||!Number.isSafeInteger(from+values.length))throw Error('Invalid score shard range');
 let data='';for(let v of values){if(!Number.isSafeInteger(v)||v<0)throw Error('Invalid score');while(v>=32){data+=scoreAlphabet[v%32+32];v=Math.floor(v/32)}data+=scoreAlphabet[v]}
 const payload={format:'score-vlq-v1',from,to:from+values.length,data};return {...payload,hash:rankDigest(JSON.stringify(payload))};
}
function decodeScoreShard(shard){
 const {format,from,to,data,hash}=shard;
 if(format!=='score-vlq-v1'||!Number.isSafeInteger(from)||from<0||!Number.isSafeInteger(to)||to<=from||typeof data!=='string'||hash!==rankDigest(JSON.stringify({format,from,to,data})))throw Error('Score shard identity mismatch');
 const scores=new Float64Array(to-from);let pos=0,v=0,mul=1;
 for(const c of data){const d=scoreDigits.get(c);if(d===undefined)throw Error('Invalid score digit');v+=(d%32)*mul;if(!Number.isSafeInteger(v))throw Error('Score overflow');
  if(d>=32){mul*=32;if(!Number.isSafeInteger(mul))throw Error('Score overflow');continue}
  if(pos>=scores.length||mul>1&&d===0)throw Error('Noncanonical score encoding');scores[pos++]=v;v=0;mul=1;
 }
 if(pos!==scores.length||mul!==1)throw Error('Incomplete score shard');return scores;
}
function buildScoreShard(game,from,to,options={}){
 const scores=[];const proof=walkRankChunk(game,game.sourceHash,from,to,(n,v)=>scores.push(v),options);
 const shard=encodeScoreShard(from,scores),payload={shard,proof};return {...payload,checkpointHash:rankDigest(JSON.stringify(payload))};
}
function verifyScoreCheckpoint(checkpoint,game){
 const {checkpointHash,...payload}=checkpoint,{shard,proof}=payload;
 if(checkpointHash!==rankDigest(JSON.stringify(payload))||proof.sourceHash!==game.sourceHash||proof.sourceIdentity!==game.sourceHash||proof.N!==game.N||proof.from!==shard.from||proof.to!==shard.to||proof.to>game.N||proof.cycleChecks!==proof.to-proof.from)throw Error('Score build checkpoint mismatch');
 const scores=decodeScoreShard(shard);if(Object.keys(proof.counts).length!==game.BADGES.length||game.BADGES.some(b=>!Number.isSafeInteger(proof.counts[b.id])||proof.counts[b.id]<0||proof.counts[b.id]>scores.length))throw Error('Invalid checkpoint counts');
 for(const k of ['checks','strictChecks','strictSubsetChecks','cycleChecks'])if(!Number.isSafeInteger(proof[k])||proof[k]<0)throw Error('Invalid validation statistic');
 return scores;
}
// Range-group verification avoids fetching every shard in one invocation.
function summarizeScoreCheckpoints(game,checkpoints,tailFloor){
 if(!checkpoints.length)throw Error('Missing checkpoints');
 const counts=Object.fromEntries(game.BADGES.map(b=>[b.id,0])),stats={checks:0,strictChecks:0,strictSubsetChecks:0,cycleChecks:0};
 const ordered=[...checkpoints].sort((a,b)=>a.shard.from-b.shard.from),from=ordered[0].shard.from,a=fullRankAccumulator(tailFloor);
 const ep=Object.fromEntries(game.BADGES.map(b=>[b.id,game.epOf(game.PRECALC,b.id)])),cap=game.singleDigitCap(game.BADGES,ep);
 let to=from,bytes=0,max=0;const shards=[];
 for(const c of ordered){const values=verifyScoreCheckpoint(c,game);if(c.shard.from!==to||c.proof.cap!==cap)throw Error('Checkpoint range/cap mismatch');for(let i=0;i<values.length;i++){a.add(to+i,values[i]);max=Math.max(max,values[i])}to=c.shard.to;bytes+=c.shard.data.length;shards.push({from:c.shard.from,to:c.shard.to,hash:c.shard.hash});for(const id of Object.keys(counts))counts[id]+=c.proof.counts[id];for(const k of Object.keys(stats))stats[k]+=c.proof[k]}
 const payload={sourceHash:game.sourceHash,from,to,counts,cap,summary:a.snapshot(),shards,bytes,max,...stats};return {...payload,groupHash:rankDigest(JSON.stringify(payload))};
}
function verifyScoreGroups(game,baseline,groups){
 const a=fullRankAccumulator(baseline.summary.tailFloor,game.cutsOf),counts=Object.fromEntries(game.BADGES.map(b=>[b.id,0])),stats={checks:0,strictChecks:0,strictSubsetChecks:0,cycleChecks:0};
 let to=0,bytes=0,max=0;const shards=[];
 for(const g of [...groups].sort((a,b)=>a.from-b.from)){const {groupHash,...p}=g;if(groupHash!==rankDigest(JSON.stringify(p))||g.sourceHash!==game.sourceHash||g.from!==to||g.to<=to||g.to>game.N||g.cap!==baseline.cap||g.summary.size!==g.to-g.from||g.cycleChecks!==g.to-g.from)throw Error('Score group mismatch');
  let pos=g.from;for(const s of g.shards){if(s.from!==pos||s.to<=pos||s.to>g.to||!/^[a-f0-9]{64}$/.test(s.hash))throw Error('Shard coverage mismatch');pos=s.to;shards.push(s)}if(pos!==g.to)throw Error('Shard group gap');
  if(g.summary.tail.some(([n])=>n<g.from||n>=g.to))throw Error('Group tail outside range');a.merge(g.summary);to=g.to;bytes+=g.bytes;max=Math.max(max,g.max);for(const id of Object.keys(counts)){if(!Number.isSafeInteger(g.counts[id])||g.counts[id]<0||g.counts[id]>g.to-g.from)throw Error('Group counts invalid');counts[id]+=g.counts[id]}for(const k of Object.keys(stats)){if(!Number.isSafeInteger(g[k])||g[k]<0)throw Error('Group stats invalid');stats[k]+=g[k]}
 }
 if(to!==game.N||baseline.sourceHash!==game.sourceHash||Object.keys(counts).some(id=>counts[id]!==baseline.counts[id]))throw Error('Incomplete score cache or counts mismatch');
 const result=a.result(game.N);if(rankDigest(JSON.stringify(result.summary))!==baseline.summaryHash||JSON.stringify(result.cuts)!==JSON.stringify(baseline.cuts)||JSON.stringify(result.top)!==JSON.stringify(baseline.top))throw Error('Score cache histogram mismatch');
 return {format:'score-manifest-v1',sourceHash:game.sourceHash,summaryHash:baseline.summaryHash,N:game.N,shards,bytes,max,...stats};
}
function patchScoreShard(shard,changes){
 const values=decodeScoreShard(shard);let last=shard.from-1;
 for(const [n,oldScore,newScore] of changes){if(!Number.isSafeInteger(n)||n<=last||n>=shard.to||values[n-shard.from]!==oldScore||!Number.isSafeInteger(newScore)||newScore<0)throw Error('Invalid score patch');values[n-shard.from]=newScore;last=n}
 return changes.length?encodeScoreShard(shard.from,values):shard;
}

// Exact incoming-edge payout delta. Requires reviewed unchanged membership/EP/families/core.
// With cached old scores, full reference scoring is needed only for samples and cap guards.




const payoutKey=e=>JSON.stringify([e.a,e.b,e.kind,e.test?String(e.test):'']);
function payoutEdges(g){return Object.entries(g.SUPERSEDES).flatMap(([a,bs])=>bs.map(b=>({a,b,kind:'strict'}))).concat(g.CONDITIONAL_SUPERSEDES.map(([a,b])=>({a,b,kind:'conditional'})),g.WITNESS_SUPERSEDES.map(([a,b,test])=>({a,b,kind:'witness',test})))}
function prepareGraphDelta(baseHtml,targetHtml,baseline,review){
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
function scanGraphPayouts(g,from,to,{verifyEvery=997,verifyChanged=false}={}){
 const {plan,ep,affected,strict,cap}=g,{old,next,baseline}=plan;
 if(!Number.isInteger(from)||!Number.isInteger(to)||from<0||to>old.N||from>=to||!Number.isInteger(verifyEvery)||verifyEvery<1)throw Error('Invalid graph delta range');
 const deltas=[],samples=[];let strictChecks=0,payoutChecks=0,changedPayouts=0;
 for(let n=from;n<to;n++){
  let x,y;const hits=new Map(),earned=id=>{if(!hits.has(id))hits.set(id,!!plan.a.get(id).fn(x??=old.ctx(n)));return hits.get(id)};
  for(const e of strict)if(earned(e.a)){strictChecks++;if(!earned(e.b))throw Error('Strict implication failed at '+n+': '+e.a+'→'+e.b)}
  const active=(e,side)=>earned(e.a)&&(!e.test||e.test(side==='old'?(x??=old.ctx(n)):(y??=next.ctx(n))));
  let delta=0;const toggled=new Set();
  for(const t of affected){
   if(!t.changed.some(e=>earned(e.a))||!earned(t.id))continue;
   payoutChecks++;const before=t.old.some(e=>active(e,'old')),after=t.next.some(e=>active(e,'next'));
   if(before!==after){changedPayouts++;toggled.add(t.id);delta+=(before?1:-1)*ep[t.id]}
  }
  if(n<10||n%verifyEvery===0||(verifyChanged&&delta!==0)){
   const oldHits=old.BADGES.filter(v=>earned(v.id)),newHits=next.BADGES.filter(v=>earned(v.id));x??=old.ctx(n);y??=next.ctx(n);
   const before=old.score(oldHits,ep,x),after=next.score(newHits,ep,y),av=old.cappedTotal(n,before.total,baseline.cap),bv=next.cappedTotal(n,after.total,cap);
   if(after.total-before.total!==delta||oldHits.some(v=>(before.suppressed.has(v.id)!==after.suppressed.has(v.id))!==toggled.has(v.id)))throw Error('Graph payout/reference mismatch at '+n);
   samples.push([n,av,bv]);delta=bv-av;
  }
  if(delta!==0){if(!Number.isSafeInteger(delta))throw Error('Invalid payout delta');deltas.push([n,delta])}
 }
 const payload={format:'graph-payout-v1',reviewHash:plan.reviewHash,baseHash:old.sourceHash,targetHash:next.sourceHash,N:old.N,from,to,cap,checks:samples.length,strictChecks,payoutChecks,changedPayouts,deltas,samples};return {...payload,checkpointHash:rankDigest(JSON.stringify(payload))};
}
function graphPayoutChunk(g,from,to,options={}){return scanGraphPayouts(g,from,to,options)}
function graphPayoutIdentity(g){return {reviewHash:g.plan.reviewHash,baseHash:g.plan.old.sourceHash,targetHash:g.plan.next.sourceHash,N:g.plan.old.N,cap:g.cap}}
function verifyPayoutCheckpoint(p,identity){
 const {checkpointHash,...payload}=p;if(p.format!=='graph-payout-v1'||checkpointHash!==rankDigest(JSON.stringify(payload))||['reviewHash','baseHash','targetHash','N','cap'].some(k=>p[k]!==identity[k])||!Number.isInteger(p.from)||!Number.isInteger(p.to)||p.from<0||p.to<=p.from||p.to>p.N||p.checks!==p.samples.length)throw Error('Payout checkpoint mismatch');
 for(const k of ['checks','strictChecks','payoutChecks','changedPayouts'])if(!Number.isSafeInteger(p[k])||p[k]<0)throw Error('Invalid payout statistic');
 let last=p.from-1;const ds=new Map();for(const [n,d] of p.deltas){if(!Number.isSafeInteger(n)||n<=last||n>=p.to||!Number.isSafeInteger(d)||d===0)throw Error('Invalid payout delta');ds.set(n,d);last=n}
 last=p.from-1;for(const [n,a,b] of p.samples){if(!Number.isSafeInteger(n)||n<=last||n>=p.to||!Number.isSafeInteger(a)||a<0||!Number.isSafeInteger(b)||b<0||b-a!==(ds.get(n)||0))throw Error('Invalid payout sample');last=n}
}
function applyGraphPayoutChunk(p,identity,{descriptor=null,shard=null}={}){
 verifyPayoutCheckpoint(p,identity);
 if(descriptor&&(descriptor.from!==p.from||descriptor.to!==p.to||!/^[a-f0-9]{64}$/.test(descriptor.hash)))throw Error('Score descriptor mismatch');
 if(shard&&(!descriptor||shard.hash!==descriptor.hash||shard.from!==p.from||shard.to!==p.to))throw Error('Score shard range/hash mismatch');
 if(descriptor&&p.deltas.length&&!shard)throw Error('Changed payout range needs cached scores');
 const cached=shard?decodeScoreShard(shard):null,refs=new Map(p.samples.map(([n,a,b])=>[n,[a,b]]));
 if(cached)for(const [n,a] of p.samples)if(cached[n-p.from]!==a)throw Error('Cached score/reference mismatch at '+n);
 const changes=p.deltas.map(([n,d])=>{const a=cached?cached[n-p.from]:refs.get(n)?.[0],b=a+d;if(!Number.isSafeInteger(a)||a<0||!Number.isSafeInteger(b)||b<0)throw Error('Missing/invalid old score at '+n);return [n,a,b]});
 const payload={reviewHash:p.reviewHash,from:p.from,to:p.to,cap:p.cap,shardHash:descriptor?.hash??null,checks:p.checks,strictChecks:p.strictChecks,payoutChecks:p.payoutChecks,changedPayouts:p.changedPayouts,changes};return {...payload,checkpointHash:rankDigest(JSON.stringify(payload))};
}
function graphDeltaChunk(g,from,to,{shard=null,verifyEvery=997}={}){
 const p=scanGraphPayouts(g,from,to,{verifyEvery,verifyChanged:!shard});
 return applyGraphPayoutChunk(p,graphPayoutIdentity(g),{descriptor:shard,shard});
}
function finishGraphDelta(g,parts,{scoreManifest=null}={}){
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

// Connector access for the optional score cache. Fail closed if the live rank pointer changed.





const scoreRefOK=s=>typeof s==='string'&&/^[a-f0-9]{40,64}$/.test(s);
const scoreHashOK=s=>typeof s==='string'&&/^[a-f0-9]{64}$/.test(s);
const scorePathOK=s=>typeof s==='string'&&/^scores\/\d+\.json$/.test(s);
function verifyScoreManifestBinding(m,rank){
 if(!m||m.format!=='score-manifest-v1'||m.repository!==rank.repository||m.version!==rank.version||m.sourceHash!==rank.sourceHash||m.summaryHash!==rank.summaryHash||m.rankRef!==rank.ref||m.N!==rank.N||!scoreHashOK(m.sourceHash)||!scoreHashOK(m.summaryHash)||!scoreRefOK(m.rankRef)||!Number.isSafeInteger(m.N)||m.N<=0||!Number.isSafeInteger(m.bytes)||m.bytes<=0||!Array.isArray(m.shards))throw Error('Stale or invalid score cache: use histogram route');
 let pos=0;for(const s of m.shards){if(s.from!==pos||!Number.isSafeInteger(s.to)||s.to<=pos||s.to>m.N||!scoreHashOK(s.hash)||!scoreRefOK(s.ref)||!scorePathOK(s.path))throw Error('Invalid score shard descriptor');pos=s.to}
 if(pos!==m.N)throw Error('Incomplete score manifest');return m;
}
const scoreFetch=(tools,r,path,ref)=>tools.mcp__GitHub__fetch_file({repository_full_name:r,path,ref}).then(x=>JSON.parse(x.result.content));
async function loadConnectorScoreManifest(tools,rank,ref='main'){
 const m=await scoreFetch(tools,rank.repository,'docs/score-cache-current.json',ref);
 verifyScoreManifestBinding(m,rank);
 const {manifestRef,...body}=m;if(!scoreRefOK(manifestRef))throw Error('Score manifest must be pinned');
 const pinned=await scoreFetch(tools,rank.repository,'score-manifest.json',manifestRef);
 if(rankDigest(JSON.stringify(pinned))!==rankDigest(JSON.stringify(body)))throw Error('Pinned score manifest mismatch');return m;
}
async function fetchConnectorScoreShard(tools,m,descriptor){
 const d=m.shards.find(s=>s.from===descriptor.from&&s.to===descriptor.to&&s.hash===descriptor.hash&&s.ref===descriptor.ref&&s.path===descriptor.path);
 if(!d)throw Error('Score descriptor not in verified manifest');
 const value=await scoreFetch(tools,m.repository,d.path,d.ref),shard=value.shard;
 if(!shard||shard.from!==d.from||shard.to!==d.to||shard.hash!==d.hash)throw Error('Fetched score shard mismatch');
 decodeScoreShard(shard);return shard;
}
// Returns only a compact part plus optional patched shard. Do not print the shard to model context.
async function applyConnectorGraphPayout(tools,m,payout,identity){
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
async function persistConnectorGraphScorePatch(tools,m,payout,identity,branch){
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
function makePatchedScoreManifest(m,oldRank,newRank,oldBaseline,newBaseline,patches,cutPolicy=null){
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
async function persistConnectorScoreManifest(tools,m,rank,branch){
 verifyScoreManifestBinding(m,rank);
 if(!branch||branch==='main'||'manifestRef' in m)throw Error('Expected new cache manifest on a separate branch');
 const content=JSON.stringify(m,null,2)+'\n',ref=(await tools.mcp__GitHub__create_file({repository_full_name:m.repository,branch,path:'score-manifest.json',content,message:'Seal verified score-cache manifest'})).result.commit_sha;
 const actual=await scoreFetch(tools,m.repository,'score-manifest.json',ref);
 if(rankDigest(JSON.stringify(actual))!==rankDigest(JSON.stringify(m)))throw Error('Persisted score manifest mismatch');
 return {...m,manifestRef:ref};
}
async function stageConnectorScorePointer(tools,pointer,rank,releaseBranch){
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
function prepareRankScorePatch(plan,selection,parts,manifest){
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
function applyRankScorePatch(part,identity,descriptor,shard=null){
 const {checkpointHash,...payload}=part;
 if(identity.kind!=='rank-delta'||checkpointHash!==rankDigest(JSON.stringify(payload))||Object.keys(identity).some(k=>part[k]!==identity[k])||part.from!==descriptor.from||part.to!==descriptor.to||part.shardHash!==descriptor.hash||!Number.isSafeInteger(part.from)||!Number.isSafeInteger(part.to)||part.from<0||part.to<=part.from||part.to>identity.N)throw Error('Generic score patch identity mismatch');
 if(!part.changes.length){if(shard)throw Error('Unchanged range needs no score transfer');return {part,descriptor,patched:null,byteDelta:0}}
 if(!shard||shard.hash!==descriptor.hash||shard.from!==descriptor.from||shard.to!==descriptor.to)throw Error('Generic old shard mismatch');
 const patched=patchScoreShard(shard,part.changes);
 return {part,descriptor,patched,byteDelta:patched.data.length-shard.data.length};
}
async function persistConnectorRankScorePatch(tools,m,part,identity,branch){
 if(!branch||branch==='main'||m.sourceHash!==identity.baseHash||m.N!==identity.N)throw Error('Generic patch branch/source mismatch');
 const descriptor=m.shards.find(d=>d.from===part.from&&d.to===part.to);if(!descriptor)throw Error('Missing generic score descriptor');
 const shard=part.changes.length?await fetchConnectorScoreShard(tools,m,descriptor):null;
 const result=applyRankScorePatch(part,identity,descriptor,shard);if(!result.patched)return {part,descriptor,byteDelta:0};
 const {patched,byteDelta}=result,path='scores/'+String(patched.from).padStart(6,'0')+'.json',payload={shard:patched,patch:{...identity,oldHash:descriptor.hash,partHash:part.checkpointHash,byteDelta}},content=JSON.stringify(payload);
 const ref=(await tools.mcp__GitHub__create_file({repository_full_name:m.repository,branch,path,content,message:'Persist exact general score patch '+patched.from+'–'+(patched.to-1)})).result.commit_sha;
 const readback=await scoreFetch(tools,m.repository,path,ref);if(rankDigest(JSON.stringify(readback))!==rankDigest(content))throw Error('Persisted general patch mismatch');decodeScoreShard(readback.shard);
 return {part,descriptor:{from:patched.from,to:patched.to,hash:patched.hash,path,ref},byteDelta};
}
