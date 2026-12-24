/* Bina pautan ujian: node tools/uji.js  →  uji/ (salinan laman ini dengan nama dan storan peranti sendiri).
   Versi awam di akar repo tidak berubah. Akaun Firebase sama, tetapi kemajuan pada peranti, log masuk dan cache diasingkan. */
const fs = require('fs'), path = require('path'), R = path.join(__dirname, '..'), OUT = path.join(R, 'uji');
const AMBIL = ['index.html', 'config.js', 'manifest.json', 'sw.js', 'apps', 'css', 'icons', 'js', 'lib', 'main', 'soalan'];
// Rakaman suara ada di uji/suara sahaja sehingga pemilik laman mendengar dan meluluskannya. Folder itu dikekalkan setiap kali uji/ dibina.
const PEK = [{ id: 'aisyah', nama: 'Aisyah', bahasa: 'ms', tahap: 'rendah', app: ['bm', 'sj', 'rb', 'mz', 'sn', 'mm', 'laman'] }, { id: 'aisyah', nama: 'Aisyah', bahasa: 'en', tahap: 'rendah', app: ['en', 'sn', 'mm', 'laman'] },
  { id: 'shahrul', nama: 'Shahrul', bahasa: 'ms', tahap: 'menengah', app: ['b2'] }, { id: 'shahrul', nama: 'Shahrul', bahasa: 'en', tahap: 'menengah', app: ['e2'] }];
// Narrator Blackgate (main/blackgate-suara.js). Untuk laman awam: salin uji/suara/blackgate ke suara/ dan letak baris yang sama dalam config.js.
const NARATOR = { ms: 'Zain', en: 'Callum' };
if (fs.existsSync(OUT)) for (const f of fs.readdirSync(OUT)) if (f !== 'suara') fs.rmSync(path.join(OUT, f), { recursive: true, force: true });
AMBIL.forEach((f) => fs.cpSync(path.join(R, f), path.join(OUT, f), { recursive: true }));
const ubah = (f, l) => { const p = path.join(OUT, f); let s = fs.readFileSync(p, 'utf8'); l.forEach(([a, b]) => { if (!s.includes(a)) throw new Error(`${f}: tiada "${a}"`); s = s.split(a).join(b); }); fs.writeFileSync(p, s); };
ubah('config.js', [["name: 'BelajarMagik'", "name: 'BelajarMagik Uji'"]]);
for (const p of PEK) for (const a of p.app) if (!fs.existsSync(path.join(OUT, 'suara', p.id, a + '.json'))) throw new Error(`tiada uji/suara/${p.id}/${a}.json`);
fs.appendFileSync(path.join(OUT, 'config.js'), `window.BM_SUARA_PEK = ${JSON.stringify(PEK)};\nwindow.BM_NARATOR = ${JSON.stringify(NARATOR)};\n`);
for (const l of Object.keys(NARATOR)) if (!fs.existsSync(path.join(OUT, 'suara/blackgate', l, `bg-rendah-mula-${l}.mp3`))) throw new Error(`tiada uji/suara/blackgate/${l}`);
ubah('manifest.json', [['"name": "BelajarMagik"', '"name": "BelajarMagik Uji"'], ['"short_name": "BelajarMagik"', '"short_name": "BM Uji"']]);
ubah('sw.js', [["'belajarmagik-", "'bmuji-"]]);
ubah('js/album.js', [["buka: '2027-01-04'", "buka: '2026-12-24'"]]); // halaman penggal pertama boleh dicuba sebelum penggal bermula; buang baris ini selepas 4 Januari 2027
ubah('js/bm.js', [['firebase.initializeApp(C.firebase); F.auth = firebase.auth(); F.db = firebase.firestore();', "const fa = firebase.initializeApp(C.firebase, 'bmuji'); F.auth = fa.auth(); F.db = fa.firestore();"]]);
for (const d of ['js', 'main']) for (const f of fs.readdirSync(path.join(OUT, d))) if (f.endsWith('.js')) { const p = path.join(OUT, d, f), s = fs.readFileSync(p, 'utf8'), t = s.replace(/(['"`])bmk([.-])/g, '$1bmu$2'); if (t !== s) fs.writeFileSync(p, t); }
require('./senarai.js').tulis(OUT); // cap jari dikira selepas semua penggantian di atas
console.log('uji/ siap');
