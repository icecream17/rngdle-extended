import assert from 'node:assert/strict';
import {encodeMembership,decodeMembership,verifyMembership} from './adaptive-cache.mjs';
for(const N of [1,7,8,9,31,100,257,1000000])for(const mode of [0,1,2,3,4]){
 const list=[];for(let n=0;n<N;n++)if(mode===0?false:mode===1?true:mode===2?n%2===0:mode===3?n%101===0:n%101!==0)list.push(n);
 const e=encodeMembership(list,N);verifyMembership(list,decodeMembership(e,N),N);
}
assert.throws(()=>encodeMembership([2,1],10));
assert.throws(()=>decodeMembership({kind:'list24',count:1,bytes:new Uint8Array(2)},10));
assert.throws(()=>decodeMembership({kind:'bits',count:0,bytes:new Uint8Array([128])},7));
console.log('Adaptive cache codec tests passed');
