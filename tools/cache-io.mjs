import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {CACHE_IDS,FORMAT,encodeMembership,decodeMembership,verifyMembership} from './adaptive-cache.mjs';
export const hash=data=>crypto.createHash('sha256').update(data).digest('hex');
export function loadGame(file='index.html'){
 const html=fs.readFileSync(file,'utf8'),start=html.indexOf('//=== BADGES_START'),end=html.indexOf('const CALC_VERSION',start);
 if(start<0||end<0)throw Error('Missing game markers');
 const code=html.slice(start,end),boundary=code.indexOf('const rarity=');
 if(boundary<0)throw Error('Missing qualification boundary');
 const qualificationHash=hash(code.slice(0,boundary));
 const api=new Function(code+'\nreturn {N,BADGES,ctx,PRECALC,epOf,score,singleDigitCap,cappedTotal,cutsOf,SUPERSEDES,CONDITIONAL_SUPERSEDES,WITNESS_SUPERSEDES};')();
 return {...api,html,qualificationHash,sourceHash:hash(html)};
}
export function atomic(file,data){fs.writeFileSync(file+'.tmp',data);fs.renameSync(file+'.tmp',file)}
export function prepareCache(game,{dir='.rngdle-cache',rebuild=false,verify=false,ids=CACHE_IDS,log=console.log}={}){
 const {N,BADGES,ctx,qualificationHash}=game,byId=new Map(BADGES.map(b=>[b.id,b])),lookups=new Map(),missing=[],records=[];
 fs.mkdirSync(dir,{recursive:true});
 for(const id of ids){
  if(!/^[a-zA-Z0-9_-]+$/.test(id))throw Error('Invalid badge ID');
  const b=byId.get(id);if(!b){log('Skipping removed badge '+id);continue}
  const file=path.join(dir,id+'.bin'),metaFile=path.join(dir,id+'.json');
  const signature=hash(JSON.stringify([FORMAT,N,qualificationHash,id,String(b.fn)]));
  if(!rebuild&&fs.existsSync(file)&&fs.existsSync(metaFile)){
   try{
    const meta=JSON.parse(fs.readFileSync(metaFile,'utf8')),bytes=fs.readFileSync(file);
    if(meta.signature!==signature||meta.id!==id||meta.N!==N||meta.format!==FORMAT||meta.bytes!==bytes.length||meta.sha256!==hash(bytes))throw Error('Stale or damaged entry');
    const get=decodeMembership({...meta,bytes},N);
    if(verify)for(let n=0;n<N;n++)if(get(n)!==!!b.fn(ctx(n)))throw Error('Predicate mismatch '+n);
    lookups.set(id,get);records.push({...meta,reused:true});continue;
   }catch(e){log('Rebuilding '+id+': '+e.message)}
  }
  missing.push({b,file,metaFile,signature,list:[]});
 }
 if(missing.length){
  log('Building '+missing.length+' badge entries');
  for(let n=0;n<N;n++){const x=ctx(n);for(const m of missing)if(m.b.fn(x))m.list.push(n);if(n%100000===99999)log('Cache: '+(n+1)+'/'+N)}
  for(const m of missing){
   const e=encodeMembership(m.list,N),get=decodeMembership(e,N);verifyMembership(m.list,get,N);
   const meta={format:FORMAT,id:m.b.id,N,signature:m.signature,kind:e.kind,count:e.count,bytes:e.bytes.length,sha256:hash(e.bytes)};
   atomic(m.file,e.bytes);atomic(m.metaFile,JSON.stringify(meta,null,2)+'\n');
   lookups.set(m.b.id,get);records.push({...meta,reused:false});
  }
 }
 return {lookups,records,bytes:records.reduce((s,m)=>s+m.bytes,0)};
}
