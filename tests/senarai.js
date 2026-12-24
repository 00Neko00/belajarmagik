/* Senarai fail dalam sw.js mesti sepadan dengan fail sebenar, di laman utama dan di uji/. Jika gagal: node tools/senarai.js */
const fs=require('fs'),path=require('path'),{senarai}=require('../tools/senarai.js');let gagal=0;
for(const d of['','uji']){const R=path.join(__dirname,'..',d);if(!fs.existsSync(R+'/sw.js'))continue;const m=/\/\*mula\*\/([\s\S]*?)\}\/\*tamat\*\//.exec(fs.readFileSync(R+'/sw.js','utf8'));if(!m){console.log('-    '+(d||'akar')+': sw.js lama, tiada senarai');continue}
const a=new Function('return {'+m[1]+'}')(),b=senarai(R),x=[...new Set([...Object.keys(a),...Object.keys(b)])].filter(f=>a[f]!==b[f]);if(x.length)gagal=1;console.log((x.length?'FAIL ':'ok   ')+(d||'akar')+': '+Object.keys(b).length+' fail'+(x.length?', berbeza: '+x.slice(0,5):''))}
process.exit(gagal);
