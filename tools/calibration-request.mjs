// Parse the main-branch request. Legacy plain-text requests calibrate main.
import fs from 'node:fs';
const raw=fs.readFileSync(process.argv[2],'utf8').trim();
if(!raw.startsWith('{')){console.log('ref=\nsource_hash=');process.exit(0)}
const req=JSON.parse(raw);
if(typeof req.ref!=='string'||!/^calibration\/[A-Za-z0-9][A-Za-z0-9/_-]*$/.test(req.ref)||typeof req.sourceHash!=='string'||! /^[a-f0-9]{64}$/.test(req.sourceHash))throw Error('Invalid staged request: require calibration/* ref and SHA-256 sourceHash');
console.log('ref='+req.ref+'\nsource_hash='+req.sourceHash);
