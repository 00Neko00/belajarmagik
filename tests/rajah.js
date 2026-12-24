/* Rajah pengajaran (js/rajah.js): setiap rajah muncul dalam nota bab, teksnya muat, tidak bertindih dan cukup besar pada telefon kecil, serta ada dalam video.
   Guna: node tests/rajah.js [s2,g2,bi,km,am] */
const { B, start, ctx, ok } = require('./lib');
const JALAN = { s2: (id) => `#/unit/${id}`, g2: (id) => `#/unit/${id}`, am: (id) => `#${id}` }, SATU = { g2: 'ms', s2: 'ms' }, IDS = (process.argv[2] || 's2,g2,bi,km,am').split(',');
const semak = (id) => {
  const E = [], S = [...document.querySelectorAll('.rj figure svg')]; if (S.length !== RAJAH.isi[id].length) E.push(`${S.length} daripada ${RAJAH.isi[id].length} rajah`);
  if (document.documentElement.scrollWidth > innerWidth + 1) E.push('halaman melebihi skrin');
  for (const s of S) {
    const n = s.closest('figure').querySelector('figcaption').textContent, R = s.getBoundingClientRect(), z = R.width / s.viewBox.baseVal.width; if (R.width < 240) E.push(`${n}: lebar ${R.width}`);
    if (/undefined|NaN|\|/.test(s.outerHTML)) E.push(`${n}: teks rosak`);
    const T = [...s.querySelectorAll('text:not([dominant-baseline])')].map((t) => ({ t: t.textContent, r: t.getBoundingClientRect(), f: parseFloat(getComputedStyle(t).fontSize) * z }));
    for (const { t, r, f } of T) { if (r.left < R.left - 1 || r.right > R.right + 1 || r.top < R.top - 1 || r.bottom > R.bottom + 1) E.push(`${n}: terkeluar "${t}"`); if (f < 9.8) E.push(`${n}: huruf ${f.toFixed(1)}px "${t}"`); }
    for (let i = 0; i < T.length; i++) for (let j = i + 1; j < T.length; j++) { const a = T[i].r, b = T[j].r, m = Math.min(a.right, b.right) - Math.max(a.left, b.left), k = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top); if (m > 2 && k > Math.min(a.height, b.height) * 0.35) E.push(`${n}: bertindih "${T[i].t}" "${T[j].t}"`); }
  }
  const v = document.querySelector('.nv'); if (v) { const V = PELBAGAI.buka(v), n = V.B.filter((b) => b.h.includes('rj-v')); if (n.length !== S.length) E.push('rajah tiada dalam video'); if (n.length) { V.set(V.B.indexOf(n[0]), 1); const a = document.querySelector('.nv-p').getBoundingClientRect(), r = document.querySelector('.nv-p svg').getBoundingClientRect(); if (r.width < 150 || r.right > a.right + 1 || r.bottom > a.bottom + 1) E.push(`video: rajah ${Math.round(r.width)}×${Math.round(r.height)}`); } }
  return E;
};
(async () => {
  const b = await start();
  const run = async (app, lg, w) => {
    const p = await ctx(b, { viewport: { width: w, height: 800 } }), E = []; let n = 0;
    try {
      await p.goto(B + 'config.js'); await p.evaluate((lang) => { localStorage.setItem('bmk.sesi', JSON.stringify({ uid: 'tetamu', role: 'student', name: 'Zara', kid: 'k1', lang })); localStorage.setItem('bmk.murid.tetamu', JSON.stringify([{ id: 'k1', name: 'Zara', y: 10, ys: new Date().getFullYear(), groups: [] }])); }, lg);
      await p.goto(`${B}apps/${app}/#${lg}`); await p.waitForFunction(() => window.RAJAH); await p.waitForTimeout(600); ok((await p.evaluate(() => document.documentElement.lang)) === lg, `${app} bahasa ${lg}`);
      for (const id of await p.evaluate(() => Object.keys(RAJAH.isi))) { await p.evaluate((h) => { location.hash = h; }, (JALAN[app] || ((x) => `#bab-${x}`))(id)); await p.waitForTimeout(120); (await p.evaluate(semak, id)).forEach((x) => E.push(`${id} ${x}`)); n++; }
    } catch (e) { E.push(e.message.split('\n')[0]); }
    ok(n && !E.length, `${app} ${lg} ${w}px ${n} bab ${E.slice(0, 15).join(' ; ')}`); const R = p.errs.filter((x) => !/AudioContext was not allowed/.test(x)); /* bunyi pelekat harian tanpa sentuhan */ ok(!R.length, `${app} ${lg} ralat halaman ${[...new Set(R)].slice(0, 3).join(' ; ')}`); await p.context().close();
  };
  await Promise.all(IDS.flatMap((a) => [run(a, 'ms', 330), ...(SATU[a] ? [] : [run(a, 'en', 390)])])); await b.close();
})();
