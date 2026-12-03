// One-command local calibration and release preparation. Run in a persistent checkout.
import fs from 'node:fs';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
const args=process.argv.slice(2),has=k=>args.includes(k),get=k=>{const i=args.indexOf(k);if(i<0)return null;if(!args[i+1]||args[i+1].startsWith('--'))throw Error('Missing '+k);return args[i+1]};
const changed=get('--changed'),dir='.rngdle-cache',source='index.html',review=path.join(dir,'review.json');
const allowed=new Set(['--changed','--review-graph','--review-helpers','--compare-full','--verify-cache','--full']);
for(let i=0;i<args.length;i++){if(!allowed.has(args[i]))throw Error('Unknown option '+args[i]);if(args[i]==='--changed')i++}
if((has('--review-graph')||has('--review-helpers'))&&changed===null)throw Error('Specify reviewed --changed IDs or none');
function run(file,more=[],capture=false){
 const p=spawnSync(process.execPath,[file,...more],{encoding:'utf8',stdio:capture?'pipe':'inherit'});
 if(p.status!==0)throw Error(file+' failed: '+(p.stderr||p.error||p.status));return p.stdout;
}
const before=fs.readFileSync(source),inputHash=createHash('sha256').update(before).digest('hex'),version=Number(before.toString().match(/const CALC_VERSION=(\d+);/)?.[1]);
if(!Number.isSafeInteger(version)||version<=0)throw Error('Invalid CALC_VERSION');
run('tools/test-adaptive-cache.mjs');run('tools/test-incremental.mjs');
const statusText=run('tools/calibrate.mjs',['--status'],true),status=JSON.parse(statusText.slice(statusText.indexOf('{')));
console.log(status);
const opts=['--bake','--prune','--report','docs/calibration-v'+version+'.json'];
if(has('--full'))opts.push('--full');
if(has('--compare-full'))opts.push('--compare-full');
if(has('--verify-cache'))opts.push('--verify-cache');
if(status.baseline&&changed!==null){
 const flags=['--changed',changed];if(has('--review-graph'))flags.push('--review-graph');if(has('--review-helpers'))flags.push('--review-helpers');
 run('tools/review-calibration.mjs',flags);opts.push('--review',review);
}else if(changed!==null)console.log('No usable baseline; conservative cold calculation, not incremental.');
run('tools/calibrate.mjs',opts);
run('tools/check-release.mjs',[source,'docs/calibration-v'+version+'.json',inputHash]);
console.log('Release ready locally. Review diff and commit baked index.html and versioned report together; do not publish before success.');
