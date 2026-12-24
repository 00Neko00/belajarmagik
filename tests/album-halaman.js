/* Halaman album setiap penggal, sebagai tetamu: tarikh buka, halaman yang menerima pelekat, murid lewat, trofi, bonus dalam app yang ada album sendiri, dan gabungan dua peranti.
   Guna: node tests/album-halaman.js */
const { B, start, ctx, ok } = require('./lib'), S = '/tmp/shots/'; require('fs').mkdirSync(S, { recursive: true });
(async () => { const b = await start(), p = await ctx(b, { viewport: { width: 390, height: 844 } }); p.setDefaultTimeout(9000); let step = ''; try {
  const pada = (y, m, d) => p.clock.setFixedTime(new Date(y, m - 1, d, 10)), buka = async (h) => { await p.goto(B + 'config.js'); await p.goto(B + '#' + h); }, wide = () => p.evaluate(() => document.documentElement.scrollWidth);
  const isi = (stk, pel = {}) => p.evaluate(([stk, pel]) => { const s = (k, v) => localStorage.setItem(k, JSON.stringify(v)), d = 'bmk.d.tetamu.k1.'; localStorage.clear();
    s('bmk.sesi', { uid: 'tetamu', role: 'student', name: 'Zara', kid: 'k1', lang: 'ms' }); s('bmk.murid.tetamu', [{ id: 'k1', name: 'Zara', y: 5, ys: new Date().getFullYear(), groups: [] }]);
    s(d + 'bm|bm_p_saya', { id: 'saya', name: 'Zara', xp: 9, units: {}, stickers: stk }); s(d + '_laman|pelekat', pel); }, [stk, pel]);
  const beri = (n) => p.evaluate((n) => { const o = []; for (let i = 0; i < n; i++) { const x = BM_ALBUM.award('tetamu', 'k1', 'fz', 0); o.push([x.s.hal, x.siap && x.siap.id]); } return o; }, n);

  step = 'semakan data'; await p.goto(B); const d = await p.evaluate(() => { const l = BM_ALBUM.LIST; return { h: BM_ALBUM.HALAMAN.map((h) => [h.list.length, h.buka]), n: l.length, id: new Set(l.map((x) => x.id)).size, e: new Set(l.map((x) => x.a)).size, elok: l.every((x) => x.id && x.a && x.x && x.r >= 1 && x.r <= 4 && x.snd && x.ms && x.en) }; });
  ok(d.elok && d.id === d.n && d.e === d.n && d.h[0][0] === 64 && d.h.slice(1).every((h) => h[0] === 8) && d.h.every((h, i) => !i || h[1] > d.h[i - 1][1]), 'data halaman: ' + JSON.stringify(d.h));

  step = 'sebelum penggal'; await pada(2027, 1, 3); await isi({ kucing: 2 }); await buka('album'); await p.waitForSelector('.album'); ok(await p.locator('.stk').count() === 64 && await p.locator('.hal button').count() === 1 && /4 Januari/.test(await p.locator('.hal>div').innerText()), '3 Januari: 64 haiwan asal, halaman pertama belum dibuka');
  ok((await beri(30)).every((x) => x[0] === 0), 'pelekat masuk ke haiwan asal sahaja');

  step = 'penggal 1'; await pada(2027, 1, 4); await isi({ kucing: 2 }); await buka('album'); await p.waitForSelector('.album'); ok(await p.locator('.stk').count() === 8 && await p.locator('.hal button').count() === 2 && await wide() <= 390, '4 Januari: halaman Ladang dibuka'); await p.screenshot({ path: S + 'hal-baharu.png' });
  ok(await p.locator('[data-a=alb]').count() === 0, 'tiada penapis pada halaman kecil'); await p.click('[data-a=hal][data-v=asal]'); ok(await p.locator('.stk').count() === 64 && await p.locator('.stk.g0').count() === 1, 'pelekat lama kekal');
  const w = await beri(200), i = w.findIndex((x) => x[1] === 'p271'); ok(i >= 7 && w.slice(0, i + 1).every((x) => x[0] === 1) && w[i + 1][0] === 0 && w.filter((x) => x[1] === 'p271').length === 1, `trofi selepas ${i + 1} pelekat, kemudian haiwan asal`);
  await buka('album'); await p.waitForSelector('.trofi'); await p.screenshot({ path: S + 'hal-trofi.png' }); await p.locator('.stk:is(button)').first().click(); await p.waitForSelector('dialog.stkd'); ok(1, 'butiran haiwan penggal'); await p.click('.stkd .btn');

  step = 'murid lewat'; await pada(2027, 6, 10); await isi({}); await buka('album'); await p.waitForSelector('.album'); const l = (await beri(900)).filter((x) => x[1]).map((x) => x[1]); ok(l.slice(0, 3).join() === 'p273,p272,p271', 'mula pada bulan Jun: semua halaman masih boleh disiapkan (' + l + ')');
  const purata = await p.evaluate(() => { let t = 0; const N = 150, L = localStorage, k = 'bmk.d.tetamu.k1._laman|pelekat'; for (let j = 0; j < N; j++) { L.setItem(k, '{}'); for (let n = 1; ; n++) { if (BM_ALBUM.award('tetamu', 'k1', 'fz', 0).siap) { t += n; break; } } } return t / N; }); ok(purata < 40, 'purata ' + purata.toFixed(1) + ' pelekat untuk satu halaman');

  step = 'app album sendiri'; await pada(2027, 1, 5); await isi({ kucing: 2 }); await buka('buka-bm'); await p.waitForFunction(() => window.BM_ALBUM && document.querySelector('#bmbar'));
  const pel = () => p.evaluate(() => Object.entries((BMK.jget('bmk.d.tetamu.k1._laman|pelekat', {}).bm) || {})), menang = (n) => p.evaluate((n) => { const k = 'bm_p_saya', o = JSON.parse(localStorage.getItem(k)); o.stickers.ayam = (o.stickers.ayam || 0) + n; localStorage.setItem(k, JSON.stringify(o)); }, n);
  // hadiah harian app itu sendiri ialah kemenangan sebenar; 2 pelekat lama tidak dikira
  await p.waitForSelector('.reveal'); await p.waitForTimeout(1200); let q = await pel(); ok(q.length === 1 && q[0][1] === 1 && /^p271_/.test(q[0][0]), 'hadiah harian Bahasa Melayu memberi satu pelekat penggal, pelekat lama tidak dikira');
  ok(await p.locator('#bmgift').count() === 0, 'kad menunggu kad pelekat app ditutup'); await p.click('.reveal [data-r=ok]'); await p.waitForSelector('#bmgift'); await p.screenshot({ path: S + 'hal-bonus.png' });
  await p.evaluate(() => { const o = JSON.parse(localStorage.getItem('bm_p_saya')); o.xp += 5; localStorage.setItem('bm_p_saya', JSON.stringify(o)); }); await p.waitForTimeout(1100); ok(JSON.stringify(await pel()) === JSON.stringify(q), 'tiada ulangan');
  await p.evaluate(() => { const o = { ...BMK.jget('bmk.d.tetamu.k1._laman|pelekat', {}) }, h = BM_ALBUM.HALAMAN[1].list; o.bm = Object.fromEntries(h.slice(1).map((x) => [x.id, 1])); BMK.jset('bmk.d.tetamu.k1._laman|pelekat', o); }); await p.click('#bmgift button').catch(() => {}); await p.waitForTimeout(500);
  await p.evaluate(() => { Math.random = () => 0; }); await menang(1); await p.waitForFunction(() => /Trofi/.test((document.querySelector('#bmgift') || {}).textContent || ''), null, { timeout: 12000 }); ok(1, 'kad trofi'); await p.screenshot({ path: S + 'hal-kad-trofi.png' });

  step = 'gabungan'; ok(await p.evaluate(() => { const a = { fz: { p271_tikus: 2 } }, c = { fz: { p271_hamster: 1, p271_tikus: 1 } }, m = BMK.merge(a, c); return m.fz.p271_tikus === 2 && m.fz.p271_hamster === 1; }), 'dua peranti digabungkan tanpa hilang');
  step = 'komputer'; await pada(2027, 9, 6); await buka('album'); await p.waitForSelector('.album'); await p.setViewportSize({ width: 1280, height: 900 }); await p.screenshot({ path: S + 'hal-w.png' }); ok(await p.locator('.hal button').count() === 5 && await p.locator('.hal>div').count() === 0, 'semua halaman 2027 dibuka');
  await buka('gambar'); await p.click('[data-a=avmode][data-v=e]'); ok(await p.evaluate(() => { const e = [...document.querySelectorAll('.emo button')].map((x) => x.dataset.v).filter(Boolean); return e.includes('🐹'); }), 'watak profil');
} catch (e) { ok(0, step + ': ' + e.message.split('\n')[0]); await p.screenshot({ path: S + 'gagal.png' }); } console.log([...new Set(p.errs)].slice(0, 5)); await b.close(); })();
