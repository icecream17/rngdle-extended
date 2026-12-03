// Local-only content-addressed qualification cache. Node 18+.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {CACHE_IDS,FORMAT,encodeMembership,decodeMembership} from './adaptive-cache.mjs';
export const hash=data=>crypto.createHash('sha256').update(data).digest('hex');
export function loadGame(file='index.html'){
 const html=fs.readFileSync(file,'utf8'),start=html.indexOf('//=== BADGES_START'),end=html.indexOf('const CALC_VERSION',start);
 if(start<0||end<0)throw Error('Missing game markers');
 const code=html.slice(start,end),boundary=code.indexOf('const rarity='),decl=code.indexOf('const BADGES='),core=code.indexOf('function familyPrecedes'),tail=code.indexOf('//=== BADGES_END');
 if(decl<0||boundary<decl||core<boundary||tail<core)throw Error('Missing calibration boundaries');
 const api=new Function(code+'\nreturn {N,BADGES,ctx,PRECALC,epOf,score,singleDigitCap,cappedTotal,cutsOf,familyPrecedes,SUPERSEDES,CONDITIONAL_SUPERSEDES,WITNESS_SUPERSEDES};')();
 return {...api,html,sourceHash:hash(html),qualificationHash:hash(code.slice(0,boundary)),helperHash:hash(code.slice(0,decl)),declarationHash:hash(code.slice(decl,boundary)),rulesHash:hash(code.slice(boundary,core)),coreHash:hash(JSON.stringify([String(api.epOf),code.slice(core,tail)]))};
}
export function atomic(file,data){fs.mkdirSync(path.dirname(file),{recursive:true});fs.writeFileSync(file+'.tmp',data);fs.renameSync(file+'.tmp',file)}
export function readJSON(file){return JSON.parse(fs.readFileSync(file,'utf8'))}
export function badgeFingerprint(b){return hash(JSON.stringify([String(b.fn),b.divisor,b.includeZero,b.referenceMode,b.referenceEntries]));}
// A fingerprint is NOT sufficient for closures: qualification source changes need
// an explicit reviewed dependency manifest or conservative invalidation.
export function planMembership(game,previous,review){
 const old=previous?.members||{},same=previous?.qualificationHash===game.qualificationHash;
 const reviewed=!!review;
 if(reviewed){
  if(!previous||review.base!==previous.sourceHash||review.target!==game.sourceHash)throw Error('Review must bind exact baseline and target source hashes');
  if(!Array.isArray(review.changed)||!review.changed.every(id=>typeof id==='string'))throw Error('Review changed must be an ID array');
  if(game.helperHash!==previous.helperHash&&!review.reviewHelpers)throw Error('Shared helpers changed: explicitly review all transitive dependencies or omit review for safe rebuild');
 }
 const dirty=new Set(review?.changed||[]);
 const ids=new Set(game.BADGES.map(b=>b.id));
 for(const id of dirty)if(!ids.has(id)&&!old[id])throw Error('Unknown reviewed ID '+id);
 return Object.fromEntries(game.BADGES.map(b=>{
  const fingerprint=badgeFingerprint(b),p=old[b.id];
  const reusable=p&&p.fingerprint===fingerprint&&!dirty.has(b.id)&&(same||reviewed);
  return [b.id,{fingerprint,key:reusable?p.key:hash(JSON.stringify([FORMAT,game.N,game.qualificationHash,b.id,fingerprint]))}];
 }));
}
export function readMember(dir,id,entry,N){
 if(!/^[\w-]+$/.test(id)||!/^[a-f0-9]{64}$/.test(entry.key))throw Error('Bad membership key');
 const base=path.join(dir,'members',id,entry.key),meta=readJSON(base+'.json'),bytes=fs.readFileSync(base+'.bin');
 if(meta.id!==id||meta.key!==entry.key||meta.N!==N||meta.format!==FORMAT||meta.bytes!==bytes.length||meta.sha256!==hash(bytes)||meta.fingerprint!==entry.fingerprint)throw Error('Invalid cache '+id);
 if(entry.sha256!==undefined&&entry.sha256!==meta.sha256)throw Error('Baseline payload mismatch '+id);
 if(entry.count!==undefined&&entry.count!==meta.count)throw Error('Count mismatch '+id);
 const get=decodeMembership({...meta,bytes},N);
 // Expand to compact O(1) bit lookups for the scoring pass, not for storage.
 const bits=new Uint8Array(Math.ceil(N/8));
 if(meta.kind==='bits')bits.set(bytes);else{
  if(meta.kind==='inverse24'){bits.fill(255);if(N%8)bits[bits.length-1]=(1<<(N%8))-1}
  for(let i=0;i<bytes.length;i+=3){const n=bytes[i]|bytes[i+1]<<8|bytes[i+2]<<16;if(meta.kind==='inverse24')bits[n>>3]&=~(1<<(n&7));else bits[n>>3]|=1<<(n&7)}
 }
 return {meta,bits,get};
}
export function prepareCache(game,{dir='.rngdle-cache',rebuild=false,verify=false,ids=game.BADGES.map(b=>b.id),plan=planMembership(game,null,null),log=console.log}={}){
 const {N,BADGES,ctx}=game,byId=new Map(BADGES.map(b=>[b.id,b])),lookups=new Map(),bits=new Map(),records=[],missing=[];
 for(const id of ids){
  const b=byId.get(id);if(!b)continue;
  if(!/^[\w-]+$/.test(id))throw Error('Bad ID');
  const entry=plan[id];if(!entry)throw Error('Missing plan '+id);
  if(!rebuild)try{
   const m=readMember(dir,id,entry,N);
   if(verify)for(let n=0;n<N;n++)if(m.get(n)!==!!b.fn(ctx(n)))throw Error('Predicate mismatch '+n);
   lookups.set(id,m.get);bits.set(id,m.bits);records.push({...m.meta,reused:true});continue;
  }catch(e){log('Build '+id+': '+e.message)}
  missing.push({b,entry,list:[]});
 }
 // Checkpoint batches: bounded temporary memory; completed batches survive interruption.
 for(let start=0;start<missing.length;start+=24){
  const batch=missing.slice(start,start+24);log('Building '+batch.length+' memberships ('+start+'/'+missing.length+')');
  for(let n=0;n<N;n++){const x=ctx(n);for(const m of batch)if(m.b.fn(x))m.list.push(n)}
  for(const m of batch){
   const id=m.b.id,{key,fingerprint}=m.entry,e=encodeMembership(m.list,N);
   const base=path.join(dir,'members',id,key),meta={format:FORMAT,id,key,fingerprint,N,kind:e.kind,count:e.count,bytes:e.bytes.length,sha256:hash(e.bytes)};
   atomic(base+'.bin',e.bytes);atomic(base+'.json',JSON.stringify(meta));
   const read=readMember(dir,id,m.entry,N);lookups.set(id,read.get);bits.set(id,read.bits);records.push({...meta,reused:false});
   m.list=null;
  }
 }
 return {lookups,bits,records,bytes:records.reduce((s,m)=>s+m.bytes,0)};
}
export {CACHE_IDS};
