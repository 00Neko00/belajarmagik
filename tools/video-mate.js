/* Video pendek untuk Matematik (mm, m2). Repo MateMagik tidak diubah: skrip video disalin dari <sumber>/nota-video-src dan dimuatkan selepas js/app.js.
   Dipanggil oleh tools/build.js sebelum tools/video-soalan.js. Boleh dijalankan sendiri: node tools/video-mate.js [folder sumber] [id,id] */
const fs = require('fs'), path = require('path'), ROOT = path.join(__dirname, '..');
// "RM2." di hujung ayat: titik ialah noktah, bukan sebahagian daripada nombor
const BETUL = (s) => s.split('\\bRM\\s?(\\d[\\d.]*)').join('\\bRM\\s?(\\d+(?:\\.\\d+)?)')
  .replace(".replace(/°/g,", ".replace(/(^|[^\\d.\\/])1 (metre|centimetre|kilometre|gram|kilogram|litre|millilitre)s\\b/g, '$11 $2').replace(/°/g,"); // "1 metre", bukan "1 metres"
const JS = { mm: ['rajah', 'pelbagai', 'mm/lukis-mate', 'mm/lukis-rendah', 'mm/isi-snowy', 'mm/isi-baharu', 'mm/pelbagai-app'],
  m2: ['rajah', 'pelbagai', 'mm/lukis-mate', 'm2/lukis-menengah', 'm2/isi-m2', 'm2/sambung-m2', 'm2/pelbagai-app'] };
const CSS = ['pelbagai', 'rajah', 'mm/video-mate'], TEMA = { mm: 'css/theme.css', m2: 'css/style.css' }; // CSS video dimuatkan selepas fail tema app
module.exports = function (src, ids) {
  for (const id of ids || Object.keys(JS)) { const A = path.join(ROOT, 'apps', id), h = path.join(A, 'index.html'), S = path.join(src, 'nota-video-src'); if (!JS[id] || !fs.existsSync(h)) continue;
    const salin = (L, d) => L.map((f) => { const n = path.basename(f) + '.' + d; fs.writeFileSync(path.join(A, d, n), BETUL(fs.readFileSync(path.join(S, f + '.' + d), 'utf8'))); return `${d}/${n}`; }), css = salin(CSS, 'css'), js = salin(JS[id], 'js');
    fs.copyFileSync(path.join(S, id, `soalan-${id}.js`), path.join(ROOT, 'js/soalan-video', id + '.js'));
    let s = fs.readFileSync(h, 'utf8'); if (s.includes('js/pelbagai-app.js')) continue; const app = '<script src="js/app.js"></script>', tema = `<link rel="stylesheet" href="${TEMA[id]}">`;
    if (s.split(app).length !== 2 || s.split(tema).length !== 2) throw new Error(`apps/${id}/index.html telah berubah: semak tools/video-mate.js`);
    s = s.replace(tema, tema + css.map((f) => `\n  <link rel="stylesheet" href="${f}">`).join('')).replace(app, app + js.map((f) => `\n  <script src="${f}"></script>`).join('')); fs.writeFileSync(h, s); }
};
if (require.main === module) { const ids = process.argv[3] ? process.argv[3].split(',') : undefined; module.exports(process.argv[2] || '/mnt/project-files', ids); require('./video-soalan')(ids || Object.keys(JS)); console.log('video Matematik siap'); }
