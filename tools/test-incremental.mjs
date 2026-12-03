// End-to-end local CLI regression, small deterministic universe; no external dependencies.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {hash} from './cache-io.mjs';
const root=fs.mkdtempSync(path.join(os.tmpdir(),'rngdle-incremental-')),source=path.join(root,'index.html'),dir=path.join(root,'cache'),report=path.join(root,'report.json'),reviewFile=path.join(root,'review.json');
const game=fs.readFileSync('index.html','utf8'),core=game.slice(game.indexOf('function familyPrecedes'),game.indexOf('//=== BADGES_END'));
function fixture({b='x.n%5===0',extra='',family='B',edges='{}',helper='const modulus=5;',order=false}={}){
 const a="{id:'a',fam:'A',fn:x=>x.n%2===0}",q="{id:'b',fam:"+JSON.stringify(family)+",fn:x=>"+b+"}";
 return '<script>\n//=== BADGES_START\nconst N=100;\n'+helper+'\nconst ctx=n=>({n});\nconst BADGES=['+(order?q+','+a:a+','+q)+extra+'];\nconst rarity=c=>0;\nconst epOf=(c,id)=>c[id]?Math.round(100*N/c[id]):0;\nconst SUPERSEDES='+edges+',CONDITIONAL_SUPERSEDES=[],WITNESS_SUPERSEDES=[];\nconst BADGE_ORDER=Object.fromEntries(BADGES.map((b,i)=>[b.id,i]));\n'+core+'\n//=== BADGES_END\nconst PRECALC={};\nconst CUTS=[];\nconst CALC_VERSION=1;\nconst DEFER_ROLL_CALIBRATION=true;\nconst BAKED_VERSION=0;\n</script>';
}
const read=p=>JSON.parse(fs.readFileSync(p,'utf8'));
function run(extra=[]){const p=spawnSync(process.execPath,['tools/calibrate.mjs','--source',source,'--cache-dir',dir,'--report',report,'--bake','--compare-full','--verify-cache',...extra],{encoding:'utf8'});if(p.status!==0)throw Error(p.stdout+'\n'+p.stderr);return read(report)}
function step(label,html,changed,flags={}){
 const old=fs.existsSync(path.join(dir,'baseline.json'))?read(path.join(dir,'baseline.json')):null;
 fs.writeFileSync(source,html);const args=[];
 if(old&&changed){fs.writeFileSync(reviewFile,JSON.stringify({base:old.sourceHash,target:hash(html),changed,...flags}));args.push('--review',reviewFile)}
 const r=run(args);console.log(label,{reused:r.reused,rescored:r.rescored,full:r.full});assert.equal(r.compareFull,true);return r;
}
try{
 let r=step('initial',fixture());assert.equal(r.rescored,100);assert.deepEqual(r.counts,{a:50,b:20});
 r=step('add',fixture({extra:",{id:'c',fam:'C',fn:x=>x.n===97}"}),['c']);assert.equal(r.reused,2);assert.equal(r.rescored,11);
 r=step('delete',fixture(),['c']);assert.equal(r.reused,2);assert.equal(r.rescored,11);
 r=step('modify',fixture({b:'x.n%7===0'}),['b']);assert.equal(r.reused,1);assert.equal(r.counts.b,15);
 r=step('family',fixture({b:'x.n%7===0',family:'A'}),[]);assert.equal(r.reused,2);assert.equal(r.full,false);
 r=step('rule',fixture({b:'x.n%10===0',family:'A',edges:"{b:['a']}"}),['b'],{reviewGraph:true});assert.equal(r.reused,1);
 r=step('remove rule',fixture({b:'x.n%10===0',family:'A'}),[],{reviewGraph:true});assert.equal(r.reused,2);
 r=step('order',fixture({b:'x.n%10===0',family:'A',order:true}),[]);assert.equal(r.reused,2);
 r=step('shared helper',fixture({b:'x.n%modulus===0',helper:'const modulus=3;'}));assert.equal(r.full,false);assert.equal(r.reused,0);assert.equal(r.counts.b,34);
 r=step('reviewed helper',fixture({b:'x.n%modulus===0',helper:'const modulus=4;'}),['b'],{reviewHelpers:true});assert.equal(r.reused,1);assert.equal(r.counts.b,25);
 // An invalid new strict edge must fail even if its source-only rolls are not in the intersection.
 const goodSource=fs.readFileSync(source,'utf8'),base=read(path.join(dir,'baseline.json'));
 const bad=fixture({b:'x.n%modulus===0',helper:'const modulus=4;',edges:"{a:['b']}"});fs.writeFileSync(source,bad);fs.writeFileSync(reviewFile,JSON.stringify({base:base.sourceHash,target:hash(bad),changed:[],reviewGraph:true}));assert.throws(()=>run(['--review',reviewFile]),/Strict implication/);fs.writeFileSync(source,goodSource);
 // Corrupted score baseline must not be trusted.
 fs.writeFileSync(path.join(dir,'scores.f64le'),'broken');r=step('corrupt baseline',fixture({b:'x.n%modulus===0',helper:'const modulus=4;'}));assert.equal(r.full,true);
 // A stale review must fail instead of silently using it.
 fs.writeFileSync(reviewFile,JSON.stringify({base:'wrong',target:hash(fs.readFileSync(source)),changed:[]}));
 assert.throws(()=>run(['--review',reviewFile]),/exact baseline/);
 console.log('Incremental calibration integration tests passed');
}finally{fs.rmSync(root,{recursive:true,force:true})}
