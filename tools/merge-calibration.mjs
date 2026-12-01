// Usage: node tools/merge-calibration.mjs chunk-*.local.json
// Validates contiguous coverage, counts, histogram and boundary identities; does not bake.
import fs from 'node:fs';
import crypto from 'node:crypto';
const html=fs.readFileSync('index.html','utf8'),sourceHash=crypto.createHash('sha256').update(html).digest('hex');
const start=html.indexOf('//=== BADGES_START'),end=html.indexOf('const CALC_VERSION',start);
const {ids,PRECALC,N}=new Function(html.slice(start,end)+'\nreturn {ids:BADGES.map(b=>b.id),PRECALC,N};')();
const chunks=process.argv.slice(2).map(p=>JSON.parse(fs.readFileSync(p,'utf8'))).sort((a,b)=>a.from-b.from);
let next=0,cap,sum=0,refChecks=0,strictChecks=0,edgeChecks=0;const hist=new Map(),counts=new Array(ids.length).fill(0),high=[];
for(const c of chunks){
 if(c.sourceHash!==sourceHash||JSON.stringify(c.ids)!==JSON.stringify(ids)||c.from!==next||!Number.isInteger(c.to)||c.to<=next||c.to>N||c.counts.length!==ids.length)throw Error('Incompatible chunk');
 if(cap!==undefined&&cap!==c.cap)throw Error('Cap mismatch');cap=c.cap;
 let n=0,z=0;for(const [score,count] of c.hist){if(!Number.isSafeInteger(score)||score<0||!Number.isSafeInteger(count)||count<=0)throw Error('Invalid histogram entry');hist.set(score,(hist.get(score)||0)+count);n+=count;z+=score*count}
 if(n!==c.to-c.from||z!==c.sum)throw Error('Histogram mismatch');
 for(let i=0;i<ids.length;i++){if(!Number.isInteger(c.counts[i])||c.counts[i]<0||c.counts[i]>n)throw Error('Invalid count');counts[i]+=c.counts[i]}
 next=c.to;sum+=z;high.push(...c.high);refChecks+=c.refChecks;strictChecks+=c.strictChecks;edgeChecks+=c.edgeChecks;
}
if(next!==N)throw Error('Incomplete coverage');
const changed=ids.filter((id,i)=>counts[i]!==PRECALC[id]);if(changed.length)throw Error('Baked EP invalid; use tools/calibrate.mjs to reprice: '+changed.join(', '));
const sorted=[...hist].sort((a,b)=>a[0]-b[0]),bounds=[.01,.5,.75,.9,.95,.99,.9999].map(p=>{const rank=Math.floor(p*(N-1));let less=0;for(const [cut,n] of sorted){if(less+n>rank)return {p,rank,cut,less,equal:n,greater:N-less-n};less+=n}throw Error('Missing boundary')});
const cuts=bounds.map(b=>b.cut),top=high.filter(([n,z])=>z>cuts[6]).sort((a,b)=>b[1]-a[1]||a[0]-b[0]);if(cuts[6]<25000000||top.length!==bounds[6].greater||new Set(top.map(x=>x[0])).size!==top.length)throw Error('Top list incomplete; use full calibration CLI');
const report={sourceHash,cuts,bounds,cap,sum,refChecks,strictChecks,edgeChecks,top,counts:Object.fromEntries(ids.map((id,i)=>[id,counts[i]]))};
fs.writeFileSync('calibration-merged.local.json',JSON.stringify(report,null,2));console.log({cuts,cap,transcendant:top.length,refChecks,strictChecks});
