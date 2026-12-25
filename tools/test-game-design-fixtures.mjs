// Design experiments only: not shipped levels or evidence of enjoyment.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {gameFromSource} from './rank-bootstrap.mjs';
const g=gameFromSource(fs.readFileSync(new URL('../index.html',import.meta.url),'utf8'));
const badges=new Map(g.BADGES.map(b=>[b.id,b]));
const meets=(n,ids)=>ids.every(id=>{assert(badges.has(id),id);return badges.get(id).fn(g.ctx(n))});
const examples=[
 ['complement',1278,1221],['pal',1221,1278],['sumpairs',1234,1235],
 ['void2',9900,9090],['zipper',6363,9900],['div7',6363,1818],
 ['balanced',1818,1278],['echo',1818,1278],['interleavedseq',162738,162739],
 ['hills',2828,2468],['evenabs',2828,2469],['evensp',2468,2828],
 ['neighborchain',1212,2828],['alternator',1212,2424],['div3',1212,3232],
 ['balancedpairs',174426,174425],['pitchshiftecho',2053,2054],['tenner',2053,2054],
 ['invertedecho',1298,1278],
];
for(const [id,yes,no] of examples){assert(meets(yes,[id]),id+' positive');assert(!meets(no,[id]),id+' negative')}
// One action changes exactly one mirrored pair to another complementary pair.
// The leading digit stays nonzero, both digits change, length stays four.
function pairedEdits(n){
 assert(meets(n,['complement']));
 const s=String(n),results=[];
 for(let i=0;i<s.length/2;i++)for(let d=i===0?1:0;d<=9;d++){
  if(d===Number(s[i]))continue;
  const chars=[...s];chars[i]=String(d);chars[chars.length-1-i]=String(9-d);
  results.push(Number(chars.join('')));
 }
 return results.sort((a,b)=>a-b);
}
for(const [n,expected] of [[1278,[1818,7272]],[9900,[9090]]]){
 const moves=pairedEdits(n);
 assert.equal(moves.length,17);assert.equal(new Set(moves).size,moves.length);
 assert(moves.every(v=>meets(v,['complement'])));
 assert.deepEqual(moves.filter(v=>meets(v,['balanced'])),expected);
 assert.deepEqual(moves.filter(v=>meets(v,['echo'])),expected);
}
assert(meets(9900,['void2']));assert(!meets(9090,['void2']));
// A single decimal-digit substitution cannot preserve Complement.
for(const n of [1278,9900,6363]){
 const s=String(n);
 for(let i=0;i<s.length;i++)for(let d=i?0:1;d<=9;d++){
  if(d===Number(s[i]))continue;
  const altered=Number(s.slice(0,i)+d+s.slice(i+1));
  assert(!meets(altered,['complement']),'single-edit invariant');
 }
}
console.log('Verified '+examples.length+' positive/negative badge examples, 34 legal paired-edit moves, and single-edit counterexample search.');
