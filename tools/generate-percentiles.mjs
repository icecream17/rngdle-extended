// Generate the public score-frequency payload from an exact, source-bound rank snapshot.
// Usage: node tools/generate-percentiles.mjs path/to/pinned-baseline.json
import fs from 'node:fs';
import {rankDigest} from './rank-identity.mjs';
import {verifyRankManifest} from './rank-update.mjs';
const root=new URL('../',import.meta.url);
const manifest=JSON.parse(fs.readFileSync(new URL('docs/rank-cache-current.json',root),'utf8'));
const source=fs.readFileSync(new URL('index.html',root),'utf8');
const baselineText=fs.readFileSync(process.argv[2],'utf8');
const {baseline,check}=verifyRankManifest(manifest,source,baselineText);
const payload={format:'rank-hist-v1',version:check.version,N:baseline.N,cuts:baseline.cuts,hist:baseline.summary.hist};
if(rankDigest(JSON.stringify(baseline.summary))!==manifest.summaryHash)throw Error('Summary mismatch');
fs.writeFileSync(new URL('percentiles-v'+check.version+'.json',root),JSON.stringify(payload)+'\n');
console.log('Exported exact frequencies for v'+check.version+' (no roll identities).');
