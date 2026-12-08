import fs from 'node:fs';
import {testRankCache} from './test-rank-cache.mjs';
import {testScoreShards} from './test-score-shards.mjs';
const html=fs.readFileSync(process.argv[2]||'index.html','utf8');
console.log(JSON.stringify({rank:testRankCache(html),scoreShards:testScoreShards(html)},null,2));
