// Reproduce the approved fixed population counts without relying on current
// badge membership or the game's number-theory tables. Also verify both new
// predicates for every canonical roll and the intended cube-sum coverage.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {gameFromSource} from './rank-bootstrap.mjs';
const N=1000000,spf=new Uint32Array(N+2);
for(let p=2;p<spf.length;p++)if(!spf[p])for(let n=p;n<spf.length;n+=p)if(!spf[n])spf[n]=p;
const prime=n=>n>=2&&n<spf.length&&spf[n]===n;
const palindrome=s=>[...s].reverse().join('')===s;
const digitSum=n=>[...String(n)].reduce((t,d)=>t+Number(d),0);
const squareSums=new Uint8Array(N),cubeSums=new Uint8Array(N);
for(let a=0;a*a<N;a++)for(let b=a;a*a+b*b<N;b++)squareSums[a*a+b*b]=1;
for(let a=1;a**3<N;a++)for(let b=a;a**3+b**3<N;b++)cubeSums[a**3+b**3]++;
const powers=new Set([0,1]);for(let a=2;a*a<N;a++)for(let v=a*a;v<N;v*=a)powers.add(v);
const happyMemo=new Map([[0,false],[1,true],[4,false]]);
function happy(n){
 const trail=[];
 while(!happyMemo.has(n)){trail.push(n);n=[...String(n)].reduce((t,c)=>t+Number(c)**2,0);}
 const result=happyMemo.get(n);for(const v of trail)happyMemo.set(v,result);return result;
}
const counts=Object.fromEntries(['highlyComposite','carmichael','taxicab','homogeneous','palindromicPrime','perfectPower','triangular','palindrome','binaryPalindrome','powerful','twinSandwich','emirp','twin','fibbinary','smith','prime','harshad','practical','happy','heterogeneous','sphenic','semiprime','sumSquares','abundant','primeDigitSum','adjacentEqual','hasZero','evenOmega','oddOmega','noZero','squareFree','hypotenuse','compositeDigitSum','deficient','pair','cubeFree','composite'].map(k=>[k,0]));
let recordDivisors=0;
for(let n=0;n<N;n++){
 const s=String(n),sum=digitSum(n),digits=new Set(s),isPrime=prime(n),isComposite=n>1&&!isPrime;
 const factors=[];
 let m=n;while(m>1){const p=spf[m];let e=0;while(m%p===0){m/=p;e++;}factors.push([p,e]);}
 const omega=factors.reduce((t,[,e])=>t+e,0);
 const squareFree=n>0&&factors.every(([,e])=>e===1),sigma=factors.reduce((t,[p,e])=>t*(p**(e+1)-1)/(p-1),1),divisors=factors.reduce((t,[,e])=>t*(e+1),1);
 let practical=n>0,prefixSigma=1;
 for(const [p,e] of factors){if(p>prefixSigma+1)practical=false;prefixSigma*=((p**(e+1)-1)/(p-1));}
 const highlyComposite=n>0&&divisors>recordDivisors;if(highlyComposite)recordDivisors=divisors;
 const predicates={highlyComposite,carmichael:isComposite&&squareFree&&factors.every(([p])=>(n-1)%(p-1)===0),taxicab:cubeSums[n]>=2,homogeneous:digits.size===1,palindromicPrime:isPrime&&palindrome(s),perfectPower:powers.has(n),triangular:Number.isInteger(Math.sqrt(8*n+1)),palindrome:palindrome(s),binaryPalindrome:palindrome(n.toString(2)),powerful:n>0&&factors.every(([,e])=>e>=2),twinSandwich:prime(n-1)&&prime(n+1),emirp:isPrime&&!palindrome(s)&&prime(Number([...s].reverse().join(''))),twin:isPrime&&(prime(n-2)||prime(n+2)),fibbinary:!(n&(n>>1)),smith:isComposite&&sum===factors.reduce((t,[p,e])=>t+e*digitSum(p),0),prime:isPrime,harshad:n>0&&n%sum===0,practical,happy:happy([...s].reduce((t,c)=>t+Number(c)**2,0)),heterogeneous:digits.size===s.length,sphenic:omega===3&&factors.length===3,semiprime:omega===2,sumSquares:squareSums[n]===1,abundant:n>0&&sigma>2*n,primeDigitSum:prime(sum),adjacentEqual:/(\d)\1/.test(s),hasZero:s.includes('0'),evenOmega:n>0&&omega%2===0,oddOmega:n>0&&omega%2===1,noZero:!s.includes('0'),squareFree,hypotenuse:factors.some(([p])=>p%4===1),compositeDigitSum:sum>1&&!prime(sum),deficient:n>0&&sigma<2*n,pair:digits.size<s.length,cubeFree:n>0&&factors.every(([,e])=>e<=2),composite:isComposite};
 for(const k of Object.keys(counts))if(predicates[k])counts[k]++;
}
const expected={highlyComposite:38,carmichael:43,taxicab:43,homogeneous:55,palindromicPrime:113,perfectPower:1111,triangular:1414,palindrome:1999,binaryPalindrome:2000,powerful:2026,twinSandwich:8169,emirp:11184,twin:16337,fibbinary:17711,smith:29928,prime:78498,harshad:95427,practical:97384,happy:143070,heterogeneous:168571,sphenic:206964,semiprime:210035,sumSquares:216341,abundant:247544,primeDigitSum:249389,adjacentEqual:402129,hasZero:402130,evenOmega:499734,oddOmega:500265,noZero:597870,squareFree:607926,hypotenuse:721371,compositeDigitSum:750604,deficient:752451,pair:831429,cubeFree:831910,composite:921500};
assert.deepEqual(counts,expected);
const census=new Set(Object.values(expected)),cubes=new Set();for(let k=0;(k*(k+1)/2)**2<N;k++)cubes.add((k*(k+1)/2)**2);
assert.equal(census.size,36);assert.equal(cubes.size,45);assert([...cubes].every(n=>!census.has(n)));
const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8'),g=gameFromSource(html),b=new Map(g.BADGES.map(b=>[b.id,b])),ep=Object.fromEntries(g.BADGES.map(b=>[b.id,g.epOf(g.PRECALC,b.id)]));
for(let n=0;n<N;n++){
 assert.equal(b.get('census').fn({n}),census.has(n),n);
 assert.equal(b.get('firstcubes').fn({n}),cubes.has(n),n);
}
assert.equal(g.PRECALC.census,36);assert.equal(g.PRECALC.firstcubes,45);
assert.equal(ep.census,2777778);assert.equal(ep.firstcubes,2222222);
for(const n of [...census,...cubes]){
 const x=g.ctx(n),r=g.score(g.BADGES.filter(b=>b.fn(x)),ep,x);
 if(census.has(n))assert(Object.values(r.winners).includes('census'),n);
 if(cubes.has(n)){
  assert(r.suppressed.has('pow2'),n);
  assert.equal(r.suppressed.has('firstcubes'),n<2,n);
 }
}
console.log('All 37 Census witnesses and 36 distinct hits reproduced independently; all 45 cube sums and coverage checked.');
