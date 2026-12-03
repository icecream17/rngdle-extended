// Run only AFTER reviewing the actual baseline-to-target diff and its dependencies.
import fs from 'node:fs';
import path from 'node:path';
import {hash} from './cache-io.mjs';
const args=process.argv.slice(2),has=s=>args.includes(s),opt=(s,d)=>{const i=args.indexOf(s);if(i<0)return d;if(!args[i+1]||args[i+1].startsWith('--'))throw Error('Missing '+s);return args[i+1]};
const dir=opt('--cache-dir','.rngdle-cache'),source=opt('--source','index.html'),list=opt('--changed',null);
if(list===null)throw Error('Specify --changed id1,id2 or --changed none after inspecting the full source diff');
const changed=list==='none'?[]:[...new Set(list.split(',').map(s=>s.trim()))];
if(changed.some(id=>!/^[\w-]+$/.test(id)))throw Error('Invalid changed IDs');
const baseline=JSON.parse(fs.readFileSync(path.join(dir,'baseline.json'),'utf8'));
if(hash(fs.readFileSync(path.join(dir,'baseline.html')))!==baseline.sourceHash)throw Error('Invalid baseline source');
const review={base:baseline.sourceHash,target:hash(fs.readFileSync(source)),changed,reviewHelpers:has('--review-helpers'),reviewGraph:has('--review-graph')};
const out=opt('--out',path.join(dir,'review.json'));fs.writeFileSync(out,JSON.stringify(review,null,2)+'\n');
console.log(JSON.stringify(review,null,2));console.log('Review bound to source; run node tools/calibrate.mjs --review '+out+' --bake');
