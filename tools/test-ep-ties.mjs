import fs from 'node:fs';
import assert from 'node:assert/strict';
import {rankDigest} from './rank-identity.mjs';
import {unpackHist} from './rank-cache.mjs';
const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
const version=Number(html.match(/const CALC_VERSION=(\d+);/)[1]);
const N=1e6,CUTS=JSON.parse(html.match(/const CUTS=(\[[^\n]*\]);/)[1]);
const data=JSON.parse(fs.readFileSync(new URL('../percentiles-v'+version+'.json',import.meta.url),'utf8'));
const histogram=unpackHist(data.hist,0,Number.MAX_SAFE_INTEGER),histHash=rankDigest(data.hist);
const buckets=Array.from({length:Math.ceil(N/100000)},(_,b)=>JSON.parse(fs.readFileSync(new URL('../ep-ties-v'+version+'/'+b+'.json',import.meta.url),'utf8')));
const decode=new Function('CALC_VERSION','N','CUTS','record','natural',html.slice(html.indexOf('function decodeTieNumbers('),html.indexOf('function tiePageHTML('))+';return decodeTieNumbers')(version,N,CUTS,v=>v!==null&&typeof v==='object'&&!Array.isArray(v),v=>Number.isSafeInteger(v)&&v>=0);
const pageHTML=new Function('formatQuantity','tiePageSize',html.slice(html.indexOf('function tiePageHTML('),html.indexOf('function renderTiePage('))+';return tiePageHTML')(String,24);
const alphabet='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
const seen=new Uint8Array(N);let below=0,groups=0,rolls=0,sampled=null,large=null;
for(const [ep,count] of histogram){
 const b=Math.floor(below/100000),bucket=buckets[b];
 if(count>1){
  const packed=bucket.groups[ep.toString(36)];
  assert.equal(typeof packed,'string');
  let first=-1,scale=1;
  for(const c of packed){const digit=alphabet.indexOf(c);first+=(digit%32)*scale;if(digit<32)break;scale*=32}
  const other=decode(bucket,b,ep,count,first,histHash);
  assert.equal(other.length,count-1);
  for(const n of [first,...other]){assert.equal(seen[n],0,'Duplicate roll identity');seen[n]=1}
  groups++;rolls+=count;sampled??={ep,count,b,bucket,first,other};
  if(count>25&&!large)large={ep,count,b,bucket,first,other};
  if(count>2)assert.deepEqual(decode(bucket,b,ep,count,other.at(-1),histHash),[first,...other.slice(0,-1)]);
 }else assert(!Object.hasOwn(bucket.groups,ep.toString(36)),'Unexpected singleton identity');
 below+=count;
}
assert.equal(below,N);assert.equal(buckets.reduce((sum,b)=>sum+Object.keys(b.groups).length,0),groups);
assert.equal(seen.reduce((a,b)=>a+b,0),rolls);
const {ep,count,b,bucket,first}=sampled;
for(const changed of [{...bucket,version:version+1},{...bucket,bucket:b+1},{...bucket,histHash:'wrong'},{...bucket,cuts:[]},{...bucket,groups:{...bucket.groups,[ep.toString(36)]:'A'}},{...bucket,groups:{...bucket.groups,[ep.toString(36)]:bucket.groups[ep.toString(36)]+'A'}}])assert.throws(()=>decode(changed,b,ep,count,first,histHash));
assert.throws(()=>decode(bucket,b,ep,count+1,first,histHash));
assert.throws(()=>decode(bucket,b,ep,count,first,'bad'));
const numbers=large.other;
assert.equal((pageHTML(numbers,0).match(/href="#lab\//g)||[]).length,24);
assert.match(pageHTML(numbers,0),/Previous<\/button>/);assert.match(pageHTML(numbers,0),/disabled>Previous/);
assert(!pageHTML(numbers,0).includes('href="#lab/'+numbers[24]+'"'));
assert(pageHTML(numbers,1).includes('href="#lab/'+numbers[24]+'"'));
const last=pageHTML(numbers,999999);assert.match(last,/disabled>Next/);
console.log(JSON.stringify({version,exactGroups:groups,tiedRolls:rolls,allUnique:true,histHash,malformedRejected:true,pagination:true}));
