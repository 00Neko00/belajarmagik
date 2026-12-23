/* Bina icons/subjek/<id>.svg daripada js/art.js, untuk bar atas dalam setiap app. Guna: node tools/ikon-subjek.js */
const fs = require('fs'), path = require('path'), R = path.join(__dirname, '..'); global.window = {}; require('../js/apps.js'); require('../js/art.js');
const { SUBJEK, IKON, WARNA } = window.BM_APPS, { ICON } = window.BM_ART, out = path.join(R, 'icons/subjek'); fs.mkdirSync(out, { recursive: true });
for (const id of Object.keys(SUBJEK)) { const app = path.join(R, 'apps', id, 'icons/icon.svg'), i = ICON[IKON[id] || id];
  if (WARNA[id] && fs.existsSync(app)) { fs.copyFileSync(app, path.join(out, id + '.svg')); continue; } if (!i) { console.log('tiada ikon', id); continue; }
  const [a, b] = i[0].split(','); fs.writeFileSync(path.join(out, id + '.svg'), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="512" height="512" fill="url(#g)"/>${i[1]}</svg>\n`); }
