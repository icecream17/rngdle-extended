// Exact small order-statistic summaries for connector-only calibration.
// No filesystem or Node dependencies. Summaries contain frequency windows, not roll-score arrays.
export const RANKS=[.01,.5,.75,.9,.95,.99,.9999];
export function rankWindows(cuts){
 if(cuts.length!==RANKS.length||cuts.some(c=>!Number.isSafeInteger(c)||c<0))throw Error('Invalid cuts');
 return cuts.map(c=>[Math.max(0,Math.floor(c*.8)),Math.max(c+1,Math.ceil(c*1.25))]);
}
export function rankAccumulator(bounds){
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
export function packHist(hist,lo){let prev=lo;return [...hist].sort((a,b)=>a[0]-b[0]).map(([v,c])=>{if(!Number.isSafeInteger(v)||v<prev||!Number.isSafeInteger(c)||c<=0)throw Error('Invalid histogram');const t=(v-prev).toString(36)+'.'+c.toString(36);prev=v;return t}).join(',')}
export function unpackHist(text,lo,hi){const hist=new Map();let v=lo;if(typeof text!=='string')throw Error('Invalid histogram encoding');if(!text)return hist;for(const t of text.split(',')){if(!/^[0-9a-z]+\.[0-9a-z]+$/.test(t))throw Error('Invalid histogram token');const [d,c]=t.split('.').map(x=>parseInt(x,36));v+=d;if(!Number.isSafeInteger(v)||v>hi||hist.has(v)||!Number.isSafeInteger(c)||c<1)throw Error('Invalid histogram value');hist.set(v,c)}return hist}
export function updateRankSummary(summary,changes){
 const a=rankAccumulator(summary.windows.map(w=>[w.lo,w.hi]));a.merge(summary);const seen=new Set();for(const [n,oldScore,newScore] of changes){if(!Number.isSafeInteger(n)||n<0||n>=summary.size||seen.has(n)||!Number.isSafeInteger(oldScore)||oldScore<0||!Number.isSafeInteger(newScore)||newScore<0)throw Error('Invalid or duplicate changed roll '+n);seen.add(n);if(oldScore!==newScore){a.add(n,oldScore,-1);a.add(n,newScore,1)}}return a.result(summary.size);
}
