// Run from repo root: node tools/profile-badges.mjs [sampleSize] [repeats] [individual|marginal|exact]
import fs from 'node:fs';
import {performance} from 'node:perf_hooks';
const html=fs.readFileSync('index.html','utf8');
const start=html.indexOf('//=== BADGES_START'),end=html.indexOf('const CALC_VERSION',start);
if(start<0||end<0)throw Error('Missing source markers');
const size=Number(process.argv[2]||16000),repeats=Number(process.argv[3]||3),mode=process.argv[4]||'individual';
if(!Number.isInteger(size)||size<1||size>1000000||!Number.isInteger(repeats)||repeats<1||!['individual','marginal','exact'].includes(mode))throw Error('Invalid arguments');
const groups={
  "partitions": [
    "ladder",
    "ladderdown",
    "fibchain"
  ],
  "staircases": [
    "basestep4",
    "basestep5",
    "basestep6",
    "basestep7",
    "basestep8",
    "basestep9",
    "basestep16"
  ],
  "weird": [
    "weird"
  ],
  "english": [
    "norepeats",
    "missingvowel",
    "missinge",
    "missingboth",
    "longname"
  ],
  "consecutive": [
    "con2",
    "con2c",
    "con3",
    "con3c",
    "con4",
    "con4c",
    "con2two"
  ],
  "rare": [
    "crescendo",
    "con3",
    "narc",
    "fibchain",
    "euler2",
    "doubleidentity",
    "namedcolor",
    "munchausen",
    "pentomino",
    "ctwotriples",
    "amicable",
    "hexrep",
    "basestep4",
    "basestep5",
    "basestep6",
    "basestep7",
    "basestep8",
    "basestep9",
    "basestep16",
    "norepeats"
  ],
  "top25": [
    "weird",
    "fibchain",
    "metronome",
    "miniscr",
    "crescendo",
    "ladder",
    "ladderdown",
    "con2c",
    "amicable",
    "norepeats",
    "basestep4",
    "pocket",
    "con3c",
    "basestep5",
    "juggler",
    "basestep7",
    "namedcolor",
    "basestep6",
    "basestep8",
    "con4c",
    "smith",
    "ternbalance",
    "basestep9",
    "basestep16",
    "binpal"
  ]
};
const exactGroups={
  "partitions": [
    "ladder",
    "ladderdown",
    "fibchain"
  ],
  "rare": [
    "crescendo",
    "con3",
    "narc",
    "fibchain",
    "euler2",
    "doubleidentity",
    "namedcolor",
    "munchausen",
    "pentomino",
    "ctwotriples",
    "amicable",
    "hexrep",
    "basestep4",
    "basestep5",
    "basestep6",
    "basestep7",
    "basestep8",
    "basestep9",
    "basestep16",
    "norepeats"
  ],
  "top25": [
    "weird",
    "fibchain",
    "metronome",
    "miniscr",
    "crescendo",
    "ladder",
    "ladderdown",
    "con2c",
    "amicable",
    "norepeats",
    "basestep4",
    "pocket",
    "con3c",
    "basestep5",
    "juggler",
    "basestep7",
    "namedcolor",
    "basestep6",
    "basestep8",
    "con4c",
    "smith",
    "ternbalance",
    "basestep9",
    "basestep16",
    "binpal"
  ],
  "combined": [
    "ladder",
    "ladderdown",
    "fibchain",
    "crescendo",
    "con3",
    "narc",
    "euler2",
    "doubleidentity",
    "namedcolor",
    "munchausen",
    "pentomino",
    "ctwotriples",
    "amicable",
    "hexrep",
    "basestep4",
    "basestep5",
    "basestep6",
    "basestep7",
    "basestep8",
    "basestep9",
    "basestep16",
    "norepeats",
    "weird",
    "metronome",
    "miniscr",
    "con2c",
    "pocket",
    "con3c",
    "juggler",
    "con4c",
    "smith",
    "ternbalance",
    "binpal"
  ]
};
const run=new Function('now','size','repeats','mode','groups','exactGroups',html.slice(start,end)+"\nfunction randomizedSample(size,seed){\n let state=seed>>>0;function random(){state=(state+0x6D2B79F5)>>>0;let t=state;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return ((t^t>>>14)>>>0)/4294967296}\n const a=Array.from({length:size},(_,i)=>{const lo=Math.floor(i*N/size),hi=Math.floor((i+1)*N/size);return lo+Math.floor(random()*(hi-lo))});\n for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a;\n}\nfunction individual({size=16000,repeats=3,now=()=>Date.now()}={}){\n const rows=BADGES.map(b=>({id:b.id,name:b.name,count:PRECALC[b.id],cold:[],warm:[],hits:[],bytes:Math.min(125000,3*Math.min(PRECALC[b.id],N-PRECALC[b.id]))}));const trials=[];\n for(let p=0;p<repeats;p++){\n const seed=20261201+p*1013904223,nums=randomizedSample(size,seed),digits=Array(10).fill(0);for(const n of nums)digits[n%10]++;\n let t=now();const warm=nums.map(ctx);const context=now()-t;t=now();let sum=0;for(const x of warm)for(const b of BADGES)sum+=!!b.fn(x);const full=now()-t;\n for(let j=0;j<BADGES.length;j++){const i=(j+137*p)%BADGES.length,b=BADGES[i],row=rows[i],fresh=nums.map(ctx);let h=0,w=0;t=now();for(const x of fresh)h+=!!b.fn(x);row.cold.push(now()-t);t=now();for(const x of warm)w+=!!b.fn(x);row.warm.push(now()-t);if(h!==w)throw Error(b.id);row.hits.push(h)}\n trials.push({seed,digits,context,full,sum});\n }const med=a=>a.slice().sort((a,b)=>a-b)[Math.floor(a.length/2)];\n return {size,repeats,trials,rows:rows.map(r=>({...r,coldMs:med(r.cold),warmMs:med(r.warm)}))};\n}\n\nfunction marginal(groups,{size=16000,repeats=3,now=()=>Date.now()}={}){\n const ids=BADGES.map(b=>b.id),out=[];\n for(const [name,group] of Object.entries(groups)){\n const chosen=new Set(group),selected=BADGES.filter(b=>chosen.has(b.id)),rows=[];\n for(let p=0;p<repeats;p++){\n const nums=randomizedSample(size,987123+p*1013904223);\n // Build exact sampled membership outside timed pass; dense bitset or sorted sparse list, matching proposed encoding.\n const cached=selected.map(b=>{const list=[];for(const n of nums)if(b.fn(ctx(n)))list.push(n);const inv=PRECALC[b.id]>N/2;const dense=3*Math.min(PRECALC[b.id],N-PRECALC[b.id])>=125000;\n if(dense){const a=new Uint8Array(Math.ceil(N/8));for(const n of list)a[n>>3]|=1<<(n&7);return n=>!!(a[n>>3]&(1<<(n&7)))}\n const hits=new Set(list),a=Uint32Array.from((inv?nums.filter(n=>!hits.has(n)):list).sort((a,b)=>a-b));return n=>{let l=0,h=a.length;while(l<h){const m=(l+h)>>>1;if(a[m]<n)l=m+1;else h=m}return (l<a.length&&a[l]===n)!==inv}\n });\n const map=new Map(selected.map((b,i)=>[b.id,cached[i]]));\n const full=BADGES.map(b=>b.fn),skip=BADGES.filter(b=>!chosen.has(b.id)).map(b=>b.fn),replace=BADGES.map(b=>map.has(b.id)?x=>map.get(b.id)(x.n):b.fn);\n function run(fns){const t=now();let h=0;for(const n of nums){const x=ctx(n);for(const f of fns)h+=!!f(x)}return {ms:now()-t,h}}\n const variants={full,skip,replace},order=p%3===0?[\"full\",\"skip\",\"replace\"]:p%3===1?[\"replace\",\"full\",\"skip\"]:[\"skip\",\"replace\",\"full\"],v={};for(const mode of order)v[mode]=run(variants[mode]);if(v.full.h!==v.replace.h)throw Error(\"cache mismatch \"+name);rows.push(v);\n }out.push({name,ids:group,rows});\n }return out;\n}\n\nfunction exactCacheBench(groups,{size=16000,repeats=3,now=()=>Date.now()}={}){\n const selected=BADGES.filter(b=>Object.values(groups).some(g=>g.includes(b.id))),sets=selected.map(()=>[]);let t=now();\n for(let n=0;n<N;n++){const x=ctx(n);for(let i=0;i<selected.length;i++)if(selected[i].fn(x))sets[i].push(n)}\n const buildMs=now()-t,lookup=new Map(),sizes={};for(let i=0;i<selected.length;i++){\n const b=selected[i],list=sets[i];if(list.length!==PRECALC[b.id])throw Error('count mismatch '+b.id+' '+list.length);const inverse=list.length>N/2,small=inverse?N-list.length:list.length;\n if(small*3>=Math.ceil(N/8)){const a=new Uint8Array(Math.ceil(N/8));for(const n of list)a[n>>3]|=1<<(n&7);lookup.set(b.id,n=>!!(a[n>>3]&(1<<(n&7))));sizes[b.id]=a.length}\n else{const a=new Uint8Array(small*3);let j=0;function add(n){a[j++]=n&255;a[j++]=(n>>>8)&255;a[j++]=n>>>16}if(inverse){let p=0;for(let n=0;n<N;n++)if(list[p]===n)p++;else add(n)}else for(const n of list)add(n);lookup.set(b.id,n=>{let l=0,h=small;while(l<h){const m=(l+h)>>>1,j=m*3,v=a[j]|a[j+1]<<8|a[j+2]<<16;if(v<n)l=m+1;else h=m}const j=l*3;return (l<small&&(a[j]|a[j+1]<<8|a[j+2]<<16)===n)!==inverse});sizes[b.id]=a.length}\n const get=lookup.get(b.id);let p=0;for(let n=0;n<N;n++){const expected=list[p]===n;if(expected)p++;if(get(n)!==expected)throw Error('encoding mismatch '+b.id+' '+n)}\n }\n const results=[];for(let p=0;p<repeats;p++){const nums=randomizedSample(size,445912+p*1013904223);const configs=[[\"full\",BADGES.map(b=>b.fn)],...Object.entries(groups).map(([name,ids])=>{const set=new Set(ids);return [name,BADGES.map(b=>set.has(b.id)?x=>lookup.get(b.id)(x.n):b.fn)]})]; // Pre-bind lookup functions outside loop.\n for(let i=1;i<configs.length;i++){const set=new Set(groups[configs[i][0]]);configs[i][1]=BADGES.map(b=>{const get=lookup.get(b.id);return set.has(b.id)?x=>get(x.n):b.fn})}\n const order=configs.slice(p%configs.length).concat(configs.slice(0,p%configs.length));const row={};for(const [name,fns] of order){let h=0;t=now();for(const n of nums){const x=ctx(n);for(const f of fns)h+=!!f(x)}row[name]={ms:now()-t,h}}if(Object.values(row).some(v=>v.h!==row.full.h))throw Error('total mismatch');results.push(row)}\n return {size,repeats,buildMs,sizes,groups,results};\n}\n"+'\nreturn mode==="individual"?individual({size,repeats,now}):mode==="marginal"?marginal(groups,{size,repeats,now}):exactCacheBench(exactGroups,{size,repeats,now});');
const result=run(()=>performance.now(),size,repeats,mode,groups,exactGroups);
fs.writeFileSync('badge-profile-'+mode+'.local.json',JSON.stringify(result,null,2));
console.log('Saved '+mode+' results');
