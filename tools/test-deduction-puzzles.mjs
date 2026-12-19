// Hand-authored puzzle fixtures. Verify all legal completions of each successive
// clue using the actual production badge predicates; this is not a human playtest.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {gameFromSource} from './rank-bootstrap.mjs';
const g=gameFromSource(fs.readFileSync(new URL('../index.html',import.meta.url),'utf8'));
const badges=new Map(g.BADGES.map(b=>[b.id,b]));
const cases=[
 {mask:'????',clues:['complement','zipper','div7'],counts:[9000,90,9,1],answers:[6363]},
 {mask:'????',clues:['complement','balanced'],counts:[9000,90,9],answers:[1818,2727,3636,4545,5454,6363,7272,8181,9090]},
 {mask:'12??',clues:['pal'],counts:[100,1],answers:[1221]},
 {mask:'12??',clues:['complement'],counts:[100,1],answers:[1278]},
 {mask:'120?',clues:['void2'],counts:[10,1],answers:[1200]},
 {mask:'????',clues:['pal','complement'],counts:[9000,90,0],answers:[]},
 {mask:'????',clues:['void2','complement'],counts:[9000,171,1],answers:[9900]},
 {mask:'28??',clues:['zipper'],counts:[100,1],answers:[2828]},
 {mask:'2??8',clues:['evenabs','hills'],counts:[100,2,1],answers:[2828]},
 {mask:'?2?2',clues:['zipper','div3','alternator'],counts:[90,8,3,2],answers:[1212,7272]},
 {mask:'1?4?2?',clues:['balancedpairs','balanced'],counts:[1000,7,1],answers:[174426]},
 {mask:'2?5?',clues:['pitchshiftecho','tenner'],counts:[100,7,1],answers:[2053]},
 {mask:'1??7??',clues:['interleavedseq','complement'],counts:[10000,2,1],answers:[162738]},
 {mask:'?4?',clues:['equation','evensp','grounded'],counts:[90,14,2,1],answers:[246]},
 {mask:'12?4?',clues:['polydiv5','void'],counts:[100,4,1],answers:[12645]},
 {mask:'1?0?0?1',base:2,clues:['binpal','fibbin','prime'],counts:[8,4,2,1],answers:[73]},
 {mask:'1????8',clues:['complement','balanced'],counts:[10000,100,0],answers:[]},
];
for(const p of cases){
 const base=p.base||10;const candidates=[];
 function enumerate(s,i){
  if(i===p.mask.length){candidates.push(parseInt(s,base));return}
  if(p.mask[i]==='?')for(let d=i?0:1;d<base;d++)enumerate(s+d,i+1);
  else enumerate(s+p.mask[i],i+1);
 }
 enumerate('',0);
 let pool=candidates,counts=[pool.length];
 for(const id of p.clues){const b=badges.get(id);assert(b,'unknown badge '+id);pool=pool.filter(n=>b.fn(g.ctx(n)));counts.push(pool.length)}
 assert.deepEqual(counts,p.counts,p.mask+': narrowing');
 assert.deepEqual(pool,p.answers,p.mask+': solutions');
}
console.log('Passed '+cases.length+' curated deduction fixtures using actual badge predicates');
