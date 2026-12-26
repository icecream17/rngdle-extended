// Exact finite-universe audit of structurally related decimal digit badges.
// Observe implication, paths and credited targets, not automatic scoring rules.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {gameFromSource} from './rank-bootstrap.mjs';
const html=fs.readFileSync(process.argv[2]&&!process.argv[2].startsWith('--')?process.argv[2]:new URL('../index.html',import.meta.url),'utf8'),g=gameFromSource(html);
const ids=('balancedpairs interleavedseq pitchshiftecho invertedecho balanced echo homog duality trinity quartet hetero firefly zipper snake pair cpair twopair ctwopair threepair cthreepair framedpair frameddouble kind3 kind4 kind5 framed3 framed4 run3 run4 run5 run6 fullhouse cfullhouse hop2 hop3 miniecho rhyme bookends mirrorbook pairedbook pocket pal strobo strobo7seg cascade waterfall asc dec steps slopes mountain valley mesa canyon hills roller dunes seq3 seq4 straight seq6 royal sflush evensp evenabs turtle scramble miniscr dstair sandwich sumpairs complement oddone almostpal almostecho twotriples ctwotriples equilibrium cshift heavymetal repunit flush alternator gapone neighbors neighborchain grounded groundedextreme liftoff liftoffextreme div3 div7 div9 div11 div13 halfdiv sqprod').split(' ');
const byId=new Map(g.BADGES.map(b=>[b.id,b])),ep=Object.fromEntries(g.BADGES.map(b=>[b.id,g.epOf(g.PRECALC,b.id)]));
const bs=ids.map(id=>{assert(byId.has(id),id);return byId.get(id)}),words=Math.ceil(g.N/32),bits=bs.map(()=>new Uint32Array(words)),counts=bs.map(()=>0),ix=new Map(ids.map((id,i)=>[id,i]));
for(let n=0;n<g.N;n++){
 const x=g.ctx(n),w=n>>>5,m=1<<(n&31);
 for(let i=0;i<bs.length;i++)if(bs[i].fn(x)){bits[i][w]|=m;counts[i]++}
}
for(let i=0;i<bs.length;i++)assert.equal(counts[i],g.PRECALC[ids[i]],ids[i]);
const pop=v=>{v-=(v>>>1)&0x55555555;v=(v&0x33333333)+((v>>>2)&0x33333333);return Math.imul((v+(v>>>4))&0x0f0f0f0f,0x01010101)>>>24};
const graph=new Map(g.BADGES.map(b=>[b.id,[]])),incoming=new Map(g.BADGES.map(b=>[b.id,[]]));
const add=(a,b,test=null)=>{graph.get(a).push({a,b,test});incoming.get(b).push({a,b,test})};
for(const [a,bs] of Object.entries(g.SUPERSEDES))for(const b of bs)add(a,b);for(const [a,b] of g.CONDITIONAL_SUPERSEDES)add(a,b);for(const [a,b,test] of g.WITNESS_SUPERSEDES)add(a,b,test);for(const a of g.BADGES)for(const b of g.BADGES)if(g.familyPrecedes(a,b,ep))add(a.id,b.id);
const potential=(a,b)=>{const q=[a],seen=new Set(q);while(q.length)for(const e of graph.get(q.pop())){if(e.b===b)return true;if(!seen.has(e.b)){seen.add(e.b);q.push(e.b)}}return false};
const rows=[];
for(let i=0;i<ids.length;i++)for(let j=0;j<ids.length;j++)if(i!==j){let overlap=0,first=-1,counter=-1;
 for(let w=0;w<words;w++){const both=bits[i][w]&bits[j][w],only=bits[i][w]&~bits[j][w];overlap+=pop(both);if(both&&first<0)first=w*32+31-Math.clz32(both&-both);if(only&&counter<0)counter=w*32+31-Math.clz32(only&-only)}
 if(overlap)rows.push({a:ids[i],b:ids[j],count:counts[i],targetCount:counts[j],overlap,strict:overlap===counts[i],example:first,counter,ep:ep[ids[j]],potential:potential(ids[i],ids[j]),reversePotential:potential(ids[j],ids[i])})
}
const audit=(a,b,filter=()=>true)=>{
 const i=ix.get(a),j=ix.get(b);assert(i!==undefined&&j!==undefined);
 let overlap=0,path=0,reverse=0,paid=0,missingExample=null;const lengths={};let byLen={};
 const f=potential(a,b),r=potential(b,a);
 for(let w=0;w<words;w++){let m=bits[i][w]&bits[j][w];while(m){const bit=m&-m,n=w*32+31-Math.clz32(bit);m^=bit;const x=g.ctx(n);if(!filter(x))continue;
  overlap++;lengths[x.L]=(lengths[x.L]||0)+1;const memo=new Map(),has=id=>{const k=ix.get(id);if(k!==undefined)return !!(bits[k][w]&bit);if(!memo.has(id))memo.set(id,!!byId.get(id).fn(x));return memo.get(id)};
  const edge=e=>has(e.a)&&has(e.b)&&(!e.test||e.test(x));
  const reach=(a,b)=>{const q=[a],seen=new Set(q);while(q.length)for(const e of graph.get(q.pop()))if(!seen.has(e.b)&&edge(e)){if(e.b===b)return true;seen.add(e.b);q.push(e.b)}return false};
  const current=f&&reach(a,b),back=r&&reach(b,a),pays=!incoming.get(b).some(edge);if(current)path++;else missingExample??=n;if(back)reverse++;if(pays)paid++;
  const l=byLen[x.L]??={overlap:0,path:0,reverse:0,paid:0};l.overlap++;if(current)l.path++;if(back)l.reverse++;if(pays)l.paid++;
  // Verify the incoming-edge model against real scoring periodically and for initial hits.
  if(overlap===1||n%997===0){const score=g.score(g.BADGES.filter(t=>has(t.id)),ep,x);assert.equal(pays,!score.suppressed.has(b),a+' '+b+' '+n)}
 }}
 return {a,b,overlap,path,reverse,paid,missingExample,lengths,byLen}
};
const requested=[['ctwotriples','pitchshiftecho'],['ctwotriples','duality'],['ctwotriples','sumpairs'],['ctwotriples','pairedbook']];
const reviewPairs=[["balancedpairs","div3"],["interleavedseq","neighbors"],["interleavedseq","div3"],["firefly","cpair"],["firefly","hop2"],["threepair","trinity"],["cthreepair","div11"],["run6","balancedpairs"],["run6","echo"],["run6","bookends"],["run6","sumpairs"],["run6","flush"],["run6","div3"],["run6","div7"],["run6","div13"],["run6","sqprod"],["seq6","pitchshiftecho"],["seq6","turtle"],["seq6","sumpairs"],["seq6","alternator"],["seq6","neighborchain"],["seq6","div3"],["dstair","grounded"],["dstair","sqprod"],["oddone","pair"],["twotriples","duality"],["ctwotriples","pitchshiftecho"],["ctwotriples","invertedecho"],["ctwotriples","duality"],["ctwotriples","pairedbook"],["ctwotriples","sumpairs"],["equilibrium","pair"],["cshift","pair"],["cshift","twopair"],["heavymetal","pair"],["heavymetal","kind3"],["heavymetal","flush"],["heavymetal","div3"],["heavymetal","div9"],["repunit","strobo"],["repunit","strobo7seg"],["repunit","sqprod"],["echo","pair"],["dstair","twopair"],["kind5","run3"],["kind5","rhyme"],["framed4","rhyme"],["cfullhouse","fullhouse"],["cthreepair","pairedbook"],["cthreepair","pal"],["cthreepair","duality"],["cthreepair","fullhouse"],["cthreepair","kind4"],["cthreepair","threepair"],["cthreepair","mirrorbook"],["cthreepair","bookends"],["pairedbook","pitchshiftecho"],["pairedbook","sumpairs"],["pairedbook","ctwopair"],["homog","echo"],["homog","sumpairs"],["homog","balancedpairs"],["homog","flush"],["homog","bookends"],["evensp","sumpairs"],["evensp","pitchshiftecho"],["seq6","cascade"],["seq6","waterfall"],["echo","threepair"],["dstair","threepair"],["rhyme","threepair"],["cshift","threepair"],["pal","threepair"],["pocket","threepair"],["oddone","cpair"],["oddone","hop2"],["firefly","oddone"],["pal","bookends"],["echo","bookends"],["echo","mirrorbook"],["pitchshiftecho","sumpairs"],["invertedecho","sumpairs"],["twotriples","zipper"],["twotriples","hop3"],["twotriples","cfullhouse"],["threepair","sqprod"],["echo","sqprod"],["echo","div7"],["echo","div13"],["pairedbook","pitchshiftecho","len4"],["pairedbook","sumpairs","len4"],["pairedbook","ctwopair","len4"],["rhyme","threepair","len6"],["echo","threepair","len6"]];
const selected=process.argv.includes('--all-strict')?rows.filter(r=>r.strict&&r.potential&&!graph.get(r.a).some(e=>e.b===r.b&&!e.test)).map(r=>[r.a,r.b]):process.argv.includes('--pairs')?JSON.parse(fs.readFileSync(process.argv[process.argv.indexOf('--pairs')+1],'utf8')):process.argv.includes('--review')?reviewPairs:requested;
const checks=selected.map(([a,b,condition])=>({...audit(a,b,condition==='len4'?x=>x.L===4:condition==='len6'?x=>x.L===6:condition==='distinctEnds'?x=>x.d[0]!==x.d.at(-1):()=>true),condition}));
console.log(JSON.stringify({source:g.sourceHash,ids,counts:Object.fromEntries(ids.map((id,i)=>[id,counts[i]])),rows,checks},null,2));
