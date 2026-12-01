// Pure adaptive membership codec.
export const CACHE_IDS=["ladder","ladderdown","fibchain","crescendo","con3","narc","euler2","doubleidentity","namedcolor","munchausen","pentomino","ctwotriples","amicable","hexrep","basestep4","basestep5","basestep6","basestep7","basestep8","basestep9","basestep16","norepeats","weird","metronome","miniscr","con2c","pocket","con3c","juggler","con4c","smith","ternbalance","binpal"];
export const FORMAT=1;
export function encodeMembership(list,N){
 if(!Number.isInteger(N)||N<1||N>0x1000000)throw Error('Invalid universe');
 let last=-1;for(const n of list){if(!Number.isInteger(n)||n<=last||n>=N)throw Error('Invalid membership');last=n}
 const count=list.length,inverse=count>N/2,small=inverse?N-count:count;
 if(small*3>=Math.ceil(N/8)){const bytes=new Uint8Array(Math.ceil(N/8));for(const n of list)bytes[n>>3]|=1<<(n&7);return {kind:'bits',count,bytes}}
 const bytes=new Uint8Array(small*3);let i=0;const add=n=>{bytes[i++]=n&255;bytes[i++]=(n>>>8)&255;bytes[i++]=n>>>16};
 if(inverse){let j=0;for(let n=0;n<N;n++)if(list[j]===n)j++;else add(n)}else for(const n of list)add(n);
 return {kind:inverse?'inverse24':'list24',count,bytes};
}
export function decodeMembership({kind,count,bytes},N){
 if(!Number.isInteger(N)||N<1||N>0x1000000||!Number.isInteger(count)||count<0||count>N||!(bytes instanceof Uint8Array))throw Error('Invalid metadata');
 if(kind==='bits'){
  if(bytes.length!==Math.ceil(N/8))throw Error('Invalid bitset length');
  let hits=0;for(let n=0;n<bytes.length*8;n++)if(bytes[n>>3]&(1<<(n&7))){if(n>=N)throw Error('Nonzero padding');hits++}
  if(hits!==count)throw Error('Bitset count mismatch');
  return n=>!!(bytes[n>>3]&(1<<(n&7)));
 }
 if(kind!=='list24'&&kind!=='inverse24')throw Error('Unknown encoding');
 const inverse=kind==='inverse24',small=inverse?N-count:count,read=i=>{const j=i*3;return bytes[j]|bytes[j+1]<<8|bytes[j+2]<<16};
 if(bytes.length!==small*3)throw Error('Invalid list length');
 let last=-1;for(let i=0;i<small;i++){const n=read(i);if(n<=last||n>=N)throw Error('Invalid list ordering');last=n}
 return n=>{let l=0,h=small;while(l<h){const m=(l+h)>>>1;if(read(m)<n)l=m+1;else h=m}return (l<small&&read(l)===n)!==inverse};
}
export function verifyMembership(list,get,N){
 let p=0;for(let n=0;n<N;n++){const expected=list[p]===n;if(expected)p++;if(get(n)!==expected)throw Error('Membership mismatch at '+n)}
 if(p!==list.length)throw Error('Unconsumed membership');
}
