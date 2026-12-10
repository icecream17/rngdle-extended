// Verify (or refresh) the public rarity table using the actual capped scoring engine.
import fs from 'node:fs';
import {gameFromSource} from './rank-bootstrap.mjs';
const source=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
const path=new URL('../info.html',import.meta.url),info=fs.readFileSync(path,'utf8');
const g=gameFromSource(source),version=Number(source.match(/const CALC_VERSION=(\d+);/)[1]);
if(!source.includes('const BAKED_VERSION='+version+';')||!source.includes('const DEFER_ROLL_CALIBRATION=false;'))throw Error('Uncalibrated source');
const ep=Object.fromEntries(g.BADGES.map(b=>[b.id,g.epOf(g.PRECALC,b.id)])),cap=g.singleDigitCap(g.BADGES,ep);
const fmt=n=>n.toLocaleString('en-US');
const score=n=>{const x=g.ctx(n);return g.cappedTotal(n,g.score(g.BADGES.filter(b=>b.fn(x)),ep,x).total,cap)};
const tiers=['trash','common','uncommon','rare','epic','anomaly','mythic'];let i=0;
const next=info.replace(/scoring version \d+/,'scoring version '+version).replace(/<tr><td class="rarity (\w+)">([^<]+)<\/td><td>[^<]+<\/td><td>([\d,]+)<\/td><td>[^<]+<\/td><\/tr>/g,(_,tier,label,roll)=>{
 if(tiers[i]!==tier)throw Error('Unexpected rarity row '+tier);
 const n=Number(roll.replace(/,/g,'')),v=score(n),min=i===0?0:g.CUTS[i-1]+1;
 if(v<min||v>g.CUTS[i])throw Error('Example '+n+' no longer belongs to '+tier+'; select another example');
 i++;return '<tr><td class="rarity '+tier+'">'+label+'</td><td>'+fmt(min)+'</td><td>'+fmt(n)+'</td><td>'+fmt(v)+'</td></tr>';
});
if(i!==tiers.length)throw Error('Missing rarity rows');
if(process.argv.includes('--write'))fs.writeFileSync(path,next);
else if(info!==next)throw Error('Stale public rarity table; run --write on staged source');
console.log('Verified '+i+' public rarity examples and inclusive minima for scoring v'+version);
