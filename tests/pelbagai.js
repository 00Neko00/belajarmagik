/* Nota rawak dan video pendek (js/pelbagai.js): semak data dwibahasa, rajah, susun atur setiap babak dan pemain.
   Guna: node tests/pelbagai.js [fz,km,bi,ak,r2,n2,s2,e2,b2,g2,am,bm,en,mz,z2,ta,zh,ar,de,ja] */
const { B, start, ctx, ok } = require('./lib');
const JALAN = { r2: (id) => `#/unit/${id}`, s2: (id) => `#/unit/${id}`, e2: (id) => `#/unit/${id}`, b2: (id) => `#/unit/${id}`, g2: (id) => `#/unit/${id}`, am: (id) => `#${id}`, bm: (id) => `#/unit/${id}`, en: (id) => `#/unit/${id}`, mz: (id) => `#/unit/${id}`, z2: (id) => `#/unit/${id}`, ta: (id) => `#unit-${id}`, ar: (id) => `#unit-${id}`, ja: (id) => `#unit-${id}`, zh: (id) => `#p-${id}`, de: (id) => `#u-${id}` }; // laluan bab; lazimnya #bab-<id>
const SATU = { e2: 'en', b2: 'ms', g2: 'ms', bm: 'ms', en: 'en', s2: 'ms', r2: 'ms', mz: 'ms', z2: 'ms' }; // app satu bahasa
const IDS = (process.argv[2] || 'fz,km,bi,ak,r2,n2,s2,e2,b2,g2,am,bm,en,mz,z2,ta,zh,ar,de,ja').split(',');
/** dijalankan di dalam app: pulangkan senarai masalah dalam data */
const semakData = (satu) => {
  const E = [], seen = new Map(), I = PELBAGAI.isi, dua = (s, w) => { const a = String(s).split('|'); if (satu ? a.length !== 1 || !a[0].trim() : a.length !== 2 || !a[0].trim() || !a[1].trim()) E.push(`${w}: bilangan bahasa: ${String(s).slice(0, 60)}`); if (/[—]|undefined|NaN/.test(s)) E.push(`${w}: aksara: ${String(s).slice(0, 60)}`); for (const t of ['b', 'i', 'sub', 'sup']) if ((s.split(`<${t}>`).length) !== (s.split(`</${t}>`).length)) E.push(`${w}: tag ${t}: ${s.slice(0, 60)}`); if ((s.split('**').length - 1) % 2) E.push(`${w}: ** ganjil`); if (seen.has(s)) E.push(`${w}: ulangan daripada ${seen.get(s)}`); seen.set(s, w); };
  for (const id in I) { const { v, c } = I[id]; if (v.length < 3) E.push(`${id}: video terlalu pendek`); if (c.length < 6) E.push(`${id}: hanya ${c.length} kad`);
    v.forEach(([a, g], i) => { dua(a, `${id} v${i}`); if (g.includes('|') && g.split('|').length !== 2) E.push(`${id} v${i}: gambar`); if (g.includes('|')) { const n = g.split('|').map((x) => x.split(/ [→⚖;] /).length); if (n[0] !== n[1]) E.push(`${id} v${i}: gambar ms dan en tidak sepadan`); } });
    c.forEach(([k, a, j], i) => { dua(a, `${id} c${i}`); if (!'hpbkj'.includes(k)) E.push(`${id} c${i}: jenis ${k}`); if ((k === 'k') !== !!j) E.push(`${id} c${i}: jawapan`); if (j) dua(j, `${id} c${i}j`); }); }
  return { E, n: Object.keys(I).length, kad: Object.values(I).reduce((a, x) => a + x.c.length, 0) };
};
/** susun atur: setiap butir di dalam pentas, dan simpul sebaris tidak bertindih */
const semakBabak = () => {
  const E = [], el = document.querySelector('.nv'); if (!el || !document.querySelector('.np')) return ['tiada video atau nota']; if (document.querySelectorAll('.np [data-kad] .np-k').length !== 3) E.push('bukan tiga kad');
  const V = PELBAGAI.buka(el), P = el.querySelector('.nv-p'); let akhir = false;
  V.B.forEach((b, i) => { V.set(i, 1); const R = P.getBoundingClientRect(), S = [...P.querySelectorAll('[data-a]')]; akhir = !!b.akhir; const isi = P.querySelector('.nv-f'); if (!isi.textContent.trim() && !isi.querySelector('svg,canvas')) E.push(`babak ${i} kosong`); if (/undefined|\bNaN\b|fig:/.test(isi.textContent)) E.push(`babak ${i} teks`); if ([...isi.querySelectorAll('.pilihan > span')].some((x) => !x.querySelector('.katex') && x.textContent.includes('|'))) E.push(`babak ${i} ejaan lain terpapar`);
    for (const x of S) { const r = x.getBoundingClientRect(); if (r.width && (r.left < R.left - 1 || r.right > R.right + 1 || r.top < R.top - 1 || r.bottom > R.bottom + 1 || (!x.matches('.anak') && x.scrollWidth > x.clientWidth + 2))) { E.push(`babak ${i} terkeluar: ${x.textContent.slice(0, 40)}`); break; } }
    const s = S.filter((x) => x.parentElement.matches('.nv-r')); if (s[0] && s[0].parentElement.dir === 'rtl') s.reverse(); for (let j = 1; j < s.length; j++) if (s[j].getBoundingClientRect().left < s[j - 1].getBoundingClientRect().right - 1) { E.push(`babak ${i} bertindih: ${s[j].textContent}`); break; } });
  if (!akhir) E.push('tiada babak akhir'); return E;
};
(async () => {
  const b = await start();
  const ralat = (p) => p.errs.filter((x) => !/AudioContext was not allowed/.test(x)); // notis Chrome apabila app memainkan bunyi hadiah sebelum skrin disentuh
  const run = async (app, lg) => {
    const p = await ctx(b, { viewport: { width: 390, height: 800 } }); // konteks berasingan: app mengingat bahasa terakhir
    try {
      await p.goto(B + 'config.js');
      await p.evaluate((lang) => { localStorage.setItem('bmk.sesi', JSON.stringify({ uid: 'tetamu', role: 'student', name: 'Zara', kid: 'k1', lang })); localStorage.setItem('bmk.murid.tetamu', JSON.stringify([{ id: 'k1', name: 'Zara', y: 10, ys: new Date().getFullYear(), groups: [] }])); }, lg);
      await p.goto(`${B}apps/${app}/#${lg}`); await p.waitForFunction(() => window.PELBAGAI); await p.waitForTimeout(600); ok((await p.evaluate(() => document.documentElement.lang)) === (SATU[app] || lg), `${app} bahasa ${lg}`);
      if (lg === 'ms') { const d = await p.evaluate(semakData, ['e2', 'b2', 'g2', 'bm', 'en'].includes(app)); ok(!d.E.length, `${app} data ${d.n} bab, ${d.kad} kad ${d.E.slice(0, 8).join(' ; ')}`); }
      const bab = await p.evaluate(() => Object.keys(PELBAGAI.isi)), E = [];
      for (const id of bab) { await p.evaluate((h) => { location.hash = h; }, (JALAN[app] || ((x) => `#bab-${x}`))(id)); await p.waitForTimeout(120); (await p.evaluate(semakBabak)).forEach((x) => E.push(`${id} ${x}`)); }
      ok(!E.length, `${app} ${lg} babak ${E.slice(0, 12).join(' ; ')}`);
      if (lg === 'en') { ok(!ralat(p).length, `${app} en ralat halaman ${ralat(p).slice(0, 3).join(' ; ')}`); await p.context().close(); return; }
      // pemain: main, maju sendiri, jeda, babak akhir, ulang, nota lain
      const t = (q) => p.locator(q); await p.evaluate(() => document.querySelectorAll('.modal,.overlay,[role=dialog]').forEach((x) => x.remove())); // hadiah harian menutup skrin
      await t('.nv-m').click({ force: true }).catch(() => {}); await p.evaluate(() => { const V = document.querySelector('.nv')._v; V.pergi(0); if (!V.on) V.main(); });
      await p.waitForFunction(() => document.querySelector('.nv')._v.i === 1, null, { timeout: 15000 }); await t('.nv-bt [data-nx=main]').click(); ok(await p.evaluate(() => !document.querySelector('.nv')._v.on), `${app} jeda`);
      await p.evaluate(() => { const V = document.querySelector('.nv')._v; V.pergi(V.B.length - 1); }); ok(await t('.nv-l8').isVisible(), `${app} pautan latihan`);
      await t('.nv-bt [data-nx=main]').click(); ok(await p.evaluate(() => { const V = document.querySelector('.nv')._v; return V.on && V.i === 0; }), `${app} ulang`);
      const lama = await t('[data-kad]').innerText(); await t('[data-nx=kad]').click(); ok(await t('[data-kad]').innerText() !== lama, `${app} nota lain`);
      await p.evaluate(() => { location.hash = '#'; }); await p.waitForTimeout(300);
    } catch (e) { ok(0, `${app} ${e.message.split('\n')[0]}`); }
    ok(!ralat(p).length, `${app} ralat halaman ${[...new Set(ralat(p))].slice(0, 3).join(' ; ')}`); await p.context().close();
  };
  await Promise.all(IDS.flatMap((a) => [run(a, 'ms'), run(a, 'en')])); await b.close();
})();
