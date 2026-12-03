// Verify the exact baked source and report before promotion. No network or writes.
import fs from 'node:fs';
import crypto from 'node:crypto';
import assert from 'node:assert/strict';
const [source='index.html',reportFile,expectedInput]=process.argv.slice(2);
if(!reportFile)throw Error('Usage: node tools/check-release.mjs index.html report.json [expected input SHA-256]');
const html=fs.readFileSync(source,'utf8'),r=JSON.parse(fs.readFileSync(reportFile,'utf8'));
const hash=s=>crypto.createHash('sha256').update(s).digest('hex');
const integer=(re)=>Number(html.match(re)?.[1]);
const version=integer(/const CALC_VERSION=(\d+);/),baked=integer(/const BAKED_VERSION=(\d+);/);
assert(Number.isSafeInteger(version)&&version>0&&version===baked&&r.version===version,'Version mismatch');
assert(html.includes('const DEFER_ROLL_CALIBRATION=false;'),'Rarity deferred');
assert.equal(r.bakedSourceHash,hash(html),'Baked source hash mismatch');
if(expectedInput)assert.equal(r.sourceHash,expectedInput,'Input source hash mismatch');
const counts=JSON.parse(html.match(/const PRECALC=(\{[^\n]*\});/)[1]),cuts=JSON.parse(html.match(/const CUTS=(\[[^\n]*\]);/)[1]);
assert.deepEqual(counts,r.counts);assert.equal(Object.keys(counts).length,r.badgeCount);
assert(Object.values(counts).every(n=>Number.isSafeInteger(n)&&n>=0&&n<=1e6),'Invalid counts');
assert.deepEqual(cuts,r.cuts);assert(cuts.length===7&&cuts.every((n,i)=>Number.isSafeInteger(n)&&n>=0&&(!i||n>=cuts[i-1])),'Invalid cutoffs');
assert(Number.isSafeInteger(r.cap)&&r.cap>=0&&/^[a-f0-9]{64}$/.test(r.scoreHash),'Invalid score metadata');
assert(r.cycleChecks>0&&r.checks>0&&r.strictSubsetChecks>0,'Validation missing');
const seen=new Set();for(const [n,ep] of r.top){assert(Number.isInteger(n)&&n>=0&&n<1e6&&!seen.has(n)&&Number.isSafeInteger(ep)&&ep>cuts[6],'Invalid top entry');seen.add(n)}
new Function(html.match(/<script>([\s\S]*)<\/script>/)[1]);
console.log('Validated release v'+version+'; source '+r.bakedSourceHash+'; '+r.rescored+' rolls rescored; '+r.reused+' memberships reused.');
