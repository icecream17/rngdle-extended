// Independent exact witness check of the presentation-only replacement for
// the long-division repdigit loop. No score or qualification changes.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {gameFromSource} from './rank-bootstrap.mjs';
const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8'),source=html.split('<script>').pop().split('</script>')[0];
const game=gameFromSource(html),N=game.N,eligible=game.BADGES.find(b=>b.id==='repdigitunlimited');
// Evaluate the actual evidence helper with a separate sieve; the full
// production-script browser test exercises it with the actual game state.
const spf=new Uint32Array(N);for(let p=2;p<N;p++)if(!spf[p]){for(let v=p;v<N;v+=p)if(!spf[v])spf[v]=p}
const pm=(a,b,m)=>{let r=1;for(;b;b=Math.floor(b/2),a=a*a%m)if(b%2)r=r*a%m;return r};
const {repdigitWitness,reptendDigits}=new Function('N','spf','pm',source.slice(source.indexOf('function repdigitWitness('),source.indexOf('function openReptend('))+'\nreturn {repdigitWitness,reptendDigits}')(N,spf,pm);
// Independent totient sieve for m instead of factoring 9m; phi(9m) equals
// 9*phi(m) if 3|m and 6*phi(m) otherwise. Cache the order for each m.
// A second sieve factors the totient, including values above the roll range.
const phi=Uint32Array.from({length:N},(_,i)=>i);for(let p=2;p<N;p++)if(phi[p]===p)for(let m=p;m<N;m+=p)phi[m]-=phi[m]/p;
const least=new Uint32Array(9*N);for(let p=2;p*p<least.length;p++)if(!least[p])for(let k=p*p;k<least.length;k+=p)if(!least[k])least[k]=p;
const order=new Uint32Array(N);
function refOrder(m){
 if(m%2===0||m%5===0)return 0;
 let k=order[m];if(k)return k;
 let t=k=(m%3===0?9:6)*phi[m],mod=9*m;
 while(t>1){const p=least[t]||t;while(t%p===0)t/=p;
  while(k%p===0&&pm(10,k/p,mod)===1)k/=p;
 }
 return order[m]=k;
}
function ref(n){
 let best=null;
 for(let d=1;d<=9;d++){
  let m=n;for(let p=d;p>0;p--)if(n%p===0&&d%p===0){m=n/p;break}
  const k=refOrder(m);if(k&&(!best||k<best.k)){best={d,k};if(k===1)break}
 }
 return best;
}
function brute(n,limit){
 const rem=Array(10).fill(0);
 for(let k=1;k<=limit;k++)for(let d=1;d<=9;d++){rem[d]=(rem[d]*10+d)%n;if(!rem[d])return {d,k}}
 return null;
}
let count=0;
for(let n=1;n<N;n++){
 const actual=repdigitWitness(n,n+6),expected=ref(n);
 assert.deepEqual(actual,expected,'roll '+n);assert.equal(!!actual,!!eligible.fn({n}));
 if(actual){count++;assert(actual.k<=n)}
 if(n<=4000||n%16381===0){assert.deepEqual(actual,brute(n,n+6),'old witness '+n);assert.deepEqual(repdigitWitness(n,6),brute(n,6),'short witness '+n)}
}
assert.equal(count+1,game.PRECALC.repdigitunlimited);
assert.equal(repdigitWitness(0,6),null);
assert.equal(reptendDigits(7,6),'142857');assert.equal(reptendDigits(17,16),'0588235294117647');
const p=999983,ds=reptendDigits(p,60);assert.equal(ds.length,60);assert.equal(ds,reptendDigits(p,p-1).slice(0,60));
console.log('All',N-1,'positive rolls: exact shortest repdigit witness and eligibility agree; brute reference cases and decimal prefixes passed.');
