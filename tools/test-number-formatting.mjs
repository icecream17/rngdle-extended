import fs from 'node:fs';
import assert from 'node:assert/strict';
const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
const factory=new Function(html.slice(html.indexOf('function createNumberPresentation('),html.indexOf('const {formatQuantity,formatPercent,'))+';return createNumberPresentation')();
const parseCode=html.slice(html.indexOf('function parseLabNumber('),html.indexOf('function analyzeNumber('));
const cases=[
 ['en-US','123,456','1.234','123,456','0.0001%'],
 ['de-DE','123.456','1,234','123.456','0,0001\u00a0%'],
 ['fr-FR','123\u202f456','1,234','123\u202f456','0,0001\u00a0%'],
 ['hi-IN','1,23,456','1.234','1,23,456','0.0001%'],
 ['ar-EG','١٢٣٬٤٥٦','١٫٢٣٤','١٢٣٬٤٥٦',new Intl.NumberFormat('ar-EG',{style:'percent',maximumFractionDigits:4}).format(.000001)]
];
for(const [locale,grouped,decimal,display,percent] of cases){
 const f=factory(locale),parse=new Function('N','natural','parseInteger',parseCode+';return parseLabNumber')(1e6,n=>Number.isSafeInteger(n)&&n>=0,f.parseInteger);
 assert.equal(f.formatQuantity(123456),display,locale);
 assert.equal(f.formatPercent(.000001),percent,locale);
 for(const count of [0,1,9,10,36,1212,267529,999999,1000000])assert.equal(f.formatPercent(count/1e6),new Intl.NumberFormat(locale,{style:'percent',maximumFractionDigits:4}).format(count/1e6),locale);
 // Fixed evidence preserves the prior rounding and trailing precision.
 assert.equal(f.formatFixedDecimal(1.005,2),new Intl.NumberFormat(locale,{useGrouping:false,minimumFractionDigits:2,maximumFractionDigits:2}).format(Number((1.005).toFixed(2))));
 assert.equal(f.formatPercentPoints(12.345,2),new Intl.NumberFormat(locale,{style:'percent',minimumFractionDigits:2,maximumFractionDigits:2}).format(Number((12.345).toFixed(2))/100));
 for(const [raw,n] of [[grouped,123456],['123456',123456],['000001',1],[' 123456 ',123456],['999999',999999],['0',0],['999 999',999999],['12\u00a0345',12345],[decimal,null],['1e5',null],['-12',null],['+12',null],['12.5',null],['12,5',null],['1 2',null],['1000000',null],['1_234',null],['1,,234',null],['1 23 456',null],['',null]])assert.equal(parse(raw),n,locale+' '+raw);
 if(locale==='hi-IN'){assert.equal(parse('123,456'),null);assert.equal(parse('12,345'),12345)}
 if(locale==='de-DE'){assert.equal(parse('123,456'),null);assert.equal(parse('12.345'),12345)}
 if(locale==='fr-FR'){assert.equal(parse('123,456'),null);assert.equal(parse('12\u202f345'),12345)}
 if(locale==='ar-EG'){assert.equal(parse('١٢٣٤٥٦'),123456);assert.equal(parse('١٢٣٫٤٥٦'),null)}
 // The display string may be larger than a valid roll, but the numeric value
 // is never abbreviated or re-rounded.
 assert.equal(f.formatQuantity(Number.MAX_SAFE_INTEGER),new Intl.NumberFormat(locale).format(Number.MAX_SAFE_INTEGER));
 console.log(locale,'exact quantity, percentage, fixed evidence, valid and invalid grouped inputs');
}
