/* Senarai ayat tetap Snowy untuk skrip rakaman suara: [{ id, kumpulan, ms, en }]. Guna: node tools/snowy-skrip.js <fail.json> */
const fs = require('fs'), path = require('path'), w = {};
new Function('window', fs.readFileSync(path.join(__dirname, '../js/snowy-ayat.js'), 'utf8'))(w);
const l = Object.entries(w.SNOWY_AYAT).map(([id, [kumpulan, ms, en]]) => ({ id, kumpulan, ms, en })), f = process.argv[2];
if (f) { fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, JSON.stringify(l, null, 1)); } console.log(l.length, 'ayat', f || '');
