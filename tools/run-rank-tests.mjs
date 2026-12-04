import fs from 'node:fs';
import {testRankCache} from './test-rank-cache.mjs';
console.log(JSON.stringify(testRankCache(fs.readFileSync(process.argv[2]||'index.html','utf8')),null,2));
