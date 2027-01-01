import fs from 'node:fs';
import assert from 'node:assert/strict';
import {unpackHist} from './rank-cache.mjs';
const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
const version=Number(html.match(/const CALC_VERSION=(\d+);/)[1]);
const N=1e6,CUTS=JSON.parse(html.match(/const CUTS=(\[[^\n]*\]);/)[1]);
const data=JSON.parse(fs.readFileSync(new URL('../percentiles-v'+version+'.json',import.meta.url),'utf8'));
const createNumberPresentation=new Function(html.slice(html.indexOf('function createNumberPresentation('),html.indexOf('const {formatQuantity,formatPercent,'))+';return createNumberPresentation')();
const format=createNumberPresentation('en-US');
const code=html.slice(html.indexOf('function decodePercentiles('),html.indexOf('let percentileRequest='));
const rank=new Function('CALC_VERSION','N','CUTS','natural','exactPercent','formatQuantity',code+';return {decodePercentiles,percentileCounts,percentileHTML}')(version,N,CUTS,v=>Number.isSafeInteger(v)&&v>=0,v=>format.formatPercent(v/N),format.formatQuantity);
const {decodePercentiles,percentileCounts,percentileHTML}=rank;
const table=decodePercentiles(data),independent=unpackHist(data.hist,0,Number.MAX_SAFE_INTEGER);
let below=0;
for(const [score,equal] of independent){
 const actual=percentileCounts(table,score);
 assert.deepEqual(actual,{below,equal,above:N-below-equal});
 below+=equal;
}
assert.equal(below,N);
assert.equal(percentileCounts(table,-1),null);
assert.throws(()=>decodePercentiles({...data,version:version+1}));
assert.throws(()=>decodePercentiles({...data,hist:data.hist+',0.1'}));
assert.throws(()=>decodePercentiles({...data,hist:'1.1'}));
const lowest=percentileCounts(table,table.scores[0]);
assert.equal(lowest.below,0);assert.match(percentileHTML(lowest),/lowest possible EP/i);
if(version===57){assert.equal(lowest.equal,4);assert.match(percentileHTML(lowest),/Bottom 0\.0004% by EP/);assert.match(percentileHTML(lowest),/<td>0<\/td><td>4<\/td><td>999,996<\/td>/)}
const display=percentileHTML({below:267528,equal:1,above:732471});
assert.match(display,/^<strong>Bottom 26\.7529% by EP<\/strong><details><summary>Exact score comparison<\/summary><table>/);
assert.match(display,/<td>267,528<\/td><td>1<\/td><td>732,471<\/td>/);
assert.doesNotMatch(display,/possible rolls score|Includes ties|scoring|<small>/);
const highest=percentileCounts(table,table.scores.at(-1));
assert.equal(highest.above,0);assert.match(percentileHTML(highest),/highest possible EP/i);
const parse=new Function('N','natural','parseInteger',html.slice(html.indexOf('function parseLabNumber('),html.indexOf('function analyzeNumber('))+';return parseLabNumber')(N,v=>Number.isSafeInteger(v)&&v>=0,format.parseInteger);
for(const [raw,n] of [[' 123,456 ',123456],['0',0],['000010',10],['999 999',999999],['12\u202f345',12345],['1,00',null],['1,000,000',null],['2.3',null],['1e5',null],['-2',null],['1 2',null],['',null]])assert.equal(parse(raw),n,raw);
console.log(independent.size+' score frequencies, all inclusive ranks, malformed data and Lab input passed.');
