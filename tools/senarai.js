/* Jana senarai fail dan cap jarinya dalam sw.js: node tools/senarai.js [folder]   (lalai: akar repo)
   Jalankan sebelum setiap penyiaran, selepas perubahan terakhir. tools/uji.js menjalankannya sendiri untuk uji/. Semak: node tests/senarai.js */
const fs = require('fs'), path = require('path'), { createHash } = require('crypto');
const DIR = ['apps', 'css', 'icons', 'js', 'lib', 'main', 'soalan'], FAIL = ['index.html', 'config.js', 'manifest.json'];
function senarai(R) { const o = {}, satu = (f) => { o[f] = createHash('sha256').update(fs.readFileSync(path.join(R, f))).digest('hex').slice(0, 10); };
  const jalan = (d) => fs.readdirSync(path.join(R, d), { withFileTypes: true }).sort((a, b) => (a.name < b.name ? -1 : 1)).forEach((x) => { const f = `${d}/${x.name}`; if (x.isDirectory()) jalan(f); else if (!x.name.startsWith('.')) satu(f); });
  FAIL.forEach(satu); DIR.forEach(jalan); return o; }
const RE = /\/\*mula\*\/[\s\S]*?\}\/\*tamat\*\//;
function tulis(R) { const p = path.join(R, 'sw.js'), s = fs.readFileSync(p, 'utf8'); if (!RE.test(s)) throw new Error('sw.js: tanda senarai tiada'); fs.writeFileSync(p, s.replace(RE, () => '/*mula*/\n' + Object.entries(senarai(R)).map(([f, h]) => `'${f}':'${h}'`).join(',\n') + '\n}/*tamat*/')); }
module.exports = { senarai, tulis };
if (require.main === module) { tulis(path.resolve(process.argv[2] || path.join(__dirname, '..'))); console.log('senarai sw.js siap'); }
