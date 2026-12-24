/* Snowy menggantikan Momo dalam salinan app (apps/). Dipanggil di hujung tools/build.js, jadi nama dan lukisan kekal walaupun app dibina semula
   daripada sumber yang masih menyebut Momo. Selamat dijalankan berulang kali. Guna sendiri: node tools/snowy.js
   Nama dalaman (window.MOMO, momo.js, MOMO_ISI, data-momo, kunci "momo" rakaman suara) sengaja dikekalkan. */
const fs = require('fs'), path = require('path');
const APPS = path.join(__dirname, '..', 'apps'), TAG = '<link rel="stylesheet" href="../../css/snowy.css"><script src="../../js/snowy.js"></script>';
const MUKA = "SNOWY.badan(tr ? 'fikir' : ['hai', 'gembira', 'kenyit', 'galak'][i % 4])";
// [fail, corak, ganti]: setiap corak mesti ada, atau sudah pun diganti, supaya perubahan dalam sumber disedari
const LUKISAN = [
  [/^(js\/momo\.js)$/, "🐱 ${L('Belajar dengan Snowy'", "${SNOWY.kepala('hai')} ${L('Belajar dengan Snowy'"],
  [/^(js\/momo\.js)$/, "${tr ? '🤔' : ['🐱', '😺', '😸', '😻'][i % 4]}", '${' + MUKA + '}'],
  [/^js\/momo\.js$/, '<div class="k-momo">🐱</div>', `<div class="k-momo">' + SNOWY.badan('hai') + '</div>`],
  [/^js\/aneka\.js$/, "p.split(' ; ').map((x) => `<span>${x}</span>`)", "p.split(' ; ').map((x) => `<span>${x.replace(/🐱/g, SNOWY.kepala('hai'))}</span>`)", 'const gambar'],
];
const MATE = [
  ['js/app.js', "🐱 ${L('Belajar dengan Snowy'", "${SNOWY.kepala('hai')} ${L('Belajar dengan Snowy'"],
  ['js/app.js', "${tr ? '🤔' : ['🐱', '😺', '😸', '😻'][i % 4]}", '${' + MUKA + '}'],
  ['js/kids.js', '<div class="k-momo">🐱</div>', "<div class=\"k-momo\">${SNOWY.badan('hai')}</div>"],
];
/* Video rendah: Snowy menggantikan kucing yang dilukis di situ; mulut dan mata bergerak mengikut masa T */
const VIDEO = `// ---------- Snowy (js/snowy.js) ----------
  /** kepala Snowy di sebelah kapsyen (.vm-m, viewBox -62 -62 124 110) untuk babak penuh */
  function kepala(T, cakap) {
    const st = still.matches, m = cakap && !st ? Math.abs(Math.sin(T * 11) * Math.sin(T * 4.3 + 1)) : 0.3;
    return \`<g transform="translate(0 2) scale(.8)">\${SNOWY.gKepala({ rasa: 'hai', kelip: !st && T % 3.4 > 3.25, mulut: 0.12 + m * 0.88 })}</g>\`;
  }
  /** Snowy penuh, kaki di x,y */
  function momo(x, y, k, T, cakap, warna, lambai) {
    const st = still.matches, m = cakap && !st ? Math.abs(Math.sin(T * 11) * Math.sin(T * 4.3 + 1)) : 0.3;
    return \`<g transform="translate(\${x - 12} \${y}) scale(\${f1(k * 7.7) / 10})">\${SNOWY.gBadan({ rasa: 'hai', kelip: !st && T % 3.4 > 3.25, mulut: 0.12 + m * 0.88, ekor: st ? 0 : Math.sin(T * 1.7) * 5, warna, tangan: !lambai ? null : st ? -122 : -122 + Math.sin(T * 7) * 12 })}</g>\`;
  }

  `;
const semua = (d, o = []) => { for (const f of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, f.name); f.isDirectory() ? semua(p, o) : /\.(js|html|css)$/.test(f.name) && o.push(p); } return o; };
module.exports = function snowy(ids) {
  for (const id of ids || fs.readdirSync(APPS)) {
    const A = path.join(APPS, id); if (id === 'ja' || !fs.existsSync(path.join(A, 'index.html'))) continue; // dalam bahasa Jepun, momo ialah buah pic
    const baca = (f) => fs.readFileSync(path.join(A, f), 'utf8'), ada = (f) => fs.existsSync(path.join(A, f)), tulis = (f, s) => fs.writeFileSync(path.join(A, f), s);
    for (const p of semua(A)) { const s = fs.readFileSync(p, 'utf8'), t = s.replace(/\bMomo\b/g, 'Snowy'); if (t !== s) fs.writeFileSync(p, t); }
    if (!ada('js/momo.js') && id !== 'mm') continue;
    const ganti = (f, a, b) => { const s = baca(f); if (s.includes(b)) return; if (!s.includes(a)) throw new Error(`apps/${id}/${f} telah berubah: semak tools/snowy.js (${a.slice(0, 50)})`); tulis(f, s.split(a).join(b)); };
    if (id === 'mm') MATE.forEach((x) => ganti(...x));
    else LUKISAN.forEach(([r, a, b, jika]) => { const f = r.source.includes('aneka') ? 'js/aneka.js' : 'js/momo.js'; if (ada(f) && (!jika || baca(f).includes(jika))) ganti(f, a, b); });
    if (ada('js/video.js') && baca('js/video.js').includes('function momo(')) {
      let s = baca('js/video.js'); const i = s.indexOf('// ---------- Snowy'), j = s.indexOf('// ---------- latar'); if (i < 0 || j < i) throw new Error(`apps/${id}/js/video.js telah berubah: semak tools/snowy.js`);
      s = s.slice(0, i) + VIDEO + s.slice(j); s = s.replace("!/^momo$/i.test(k)", "!/^snowy$/i.test(k)");
      s = s.replace('const emo = (x, y, e, z, o = 1) => `', "const emo = (x, y, e, z, o = 1) => e === '🐱' ? `<g transform=\"translate(${f1(x)} ${f1(y + z * 0.08)}) scale(${(z / 118).toFixed(3)})\" opacity=\"${cl(o).toFixed(2)}\">${SNOWY.gKepala({ rasa: 'hai' })}</g>` : `"); tulis('js/video.js', s);
    }
    const h = baca('index.html'); if (!h.includes('js/snowy.js')) tulis('index.html', h.replace(/(<script src="\.\.\/\.\.\/config\.js">)/, TAG + '$1'));
  }
};
if (require.main === module) { module.exports(); console.log('Snowy siap'); }
