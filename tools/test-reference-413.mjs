// Homestuck/SBURB placement: verify exact token and inclusive pools using production predicates.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {gameFromSource} from './rank-bootstrap.mjs';
const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8'),g=gameFromSource(html);
const ids=['refhigh','reflow','refslopx'],pool=Object.fromEntries(ids.map(id=>[id,g.BADGES.find(b=>b.id===id)]));
const ep=Object.fromEntries(g.BADGES.map(b=>[b.id,g.epOf(g.PRECALC,b.id)])),n=413,x=g.ctx(n);
assert.equal(pool.reflow.referenceEntries['413'],'SBURB');assert.equal(pool.refslopx.referenceEntries['413'],'SBURB');assert(!pool.refhigh.referenceEntries['413']);
for(const id of ids)assert.equal(pool[id].fn(x),id!=='refhigh');
assert.equal(g.score(g.BADGES.filter(b=>b.fn(x)),ep,x).winners.refselectivex,'reflow');
assert(pool.refslopx.fn(g.ctx(612)));assert(!pool.reflow.fn(g.ctx(612)));
for(const v of [1413,4130,413413])for(const b of g.BADGES.filter(b=>b.referenceMatches))assert(!b.referenceMatches(g.ctx(v)).includes('413'),b.id+' '+v);
assert.equal(g.PRECALC.refhigh,38);assert.equal(g.PRECALC.reflow,109);assert.equal(g.PRECALC.refslopx,251);
assert.equal(Object.keys(pool.refhigh.referenceEntries).length,38);
assert.equal(Object.keys(pool.reflow.referenceEntries).length,109);
assert.equal(Object.keys(pool.refslopx.referenceEntries).length,251);
console.log('413 Low Selective Exact, inclusive Slop, 612 unchanged and no Contains or padded token verified.');
