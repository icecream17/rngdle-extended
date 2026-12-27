// Build/check the optional public tie index from the exact source-bound score shards.
// Usage: node tools/generate-ep-ties.mjs PINNED_BASELINE.json SCORE_SHARD_DIRECTORY [--check] [--source PINNED_SOURCE.html]
// --source is for staging a presentation-only edit against the still-published manifest.
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {rankDigest} from './rank-identity.mjs';
import {verifyRankManifest} from './rank-update.mjs';
import {verifyScoreManifestBinding} from './score-cache-connector.mjs';
import {decodeScoreShard} from './score-shards.mjs';
import {unpackHist} from './rank-cache.mjs';
const root=new URL('../',import.meta.url);
const [baselineFile,shardDir]=process.argv.slice(2);
const sourceArg=process.argv.indexOf('--source');
const source=fs.readFileSync(sourceArg<0?new URL('index.html',root):process.argv[sourceArg+1],'utf8');
const rank=JSON.parse(fs.readFileSync(new URL('docs/rank-cache-current.json',root),'utf8'));
const manifest=verifyScoreManifestBinding(JSON.parse(fs.readFileSync(new URL('docs/score-cache-current.json',root),'utf8')),rank);
const {baseline,check}=verifyRankManifest(rank,source,fs.readFileSync(baselineFile,'utf8'));
if(rankDigest(JSON.stringify(baseline.summary))!==manifest.summaryHash)throw Error('Summary mismatch');
const hist=unpackHist(baseline.summary.hist,0,Number.MAX_SAFE_INTEGER);
const groups=new Map(),counts=new Map();
let size=0,max=0,bytes=0;
for(const descriptor of manifest.shards){
 const {shard}=JSON.parse(fs.readFileSync(path.join(shardDir,path.basename(descriptor.path)),'utf8'));
 assert.equal(shard.hash,descriptor.hash);assert.equal(shard.from,descriptor.from);assert.equal(shard.to,descriptor.to);
 const vals=decodeScoreShard(shard);
 for(let i=0;i<vals.length;i++){
  const n=shard.from+i,value=vals[i];size++;max=Math.max(max,value);
  const frequency=hist.get(value);if(frequency===undefined)throw Error('Score missing from pinned histogram');
  counts.set(value,(counts.get(value)||0)+1);
  if(frequency>1){let list=groups.get(value);if(!list)groups.set(value,list=[]);list.push(n)}
 }
 bytes+=shard.data.length;
}
assert.equal(size,manifest.N);assert.equal(max,manifest.max);assert.equal(bytes,manifest.bytes);assert.equal(counts.size,hist.size);
const alphabet='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
function pack(values){
 let last=-1,out='';
 for(const n of values){let delta=n-last;assert(delta>0);while(delta>=32){out+=alphabet[delta%32+32];delta=Math.floor(delta/32)}out+=alphabet[delta];last=n}
 return out;
}
const buckets=Array.from({length:Math.ceil(manifest.N/100000)},(_,bucket)=>({format:'ep-ties-v1',version:check.version,N:manifest.N,cuts:rank.cuts,histHash:rankDigest(baseline.summary.hist),bucket,groups:{}}));
let below=0,tied=0;
for(const [value,frequency] of hist){
 assert.equal(counts.get(value),frequency);
 if(frequency>1){const group=groups.get(value);assert.equal(group.length,frequency);tied+=frequency;buckets[Math.floor(below/100000)].groups[value.toString(36)]=pack(group)}
 below+=frequency;
}
assert.equal(below,manifest.N);
const dir=new URL('ep-ties-v'+check.version+'/',root);
if(!process.argv.includes('--check'))fs.mkdirSync(dir,{recursive:true});
const sizes=[];
for(const data of buckets){const content=JSON.stringify(data)+'\n',file=new URL(data.bucket+'.json',dir);if(process.argv.includes('--check'))assert.equal(fs.readFileSync(file,'utf8'),content);else fs.writeFileSync(file,content);sizes.push(Buffer.byteLength(content))}
console.log(JSON.stringify({version:check.version,groups:groups.size,tiedRolls:tied,bytes:sizes.reduce((a,b)=>a+b,0),bucketBytes:sizes}));
