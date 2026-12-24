/* Album bersama sebagai tetamu (tanpa emulator): jumlah daripada beberapa app dan MateMagik, hadiah dalam app tanpa album, dan paparan telefon.
   Guna: node tests/album.js */
const { B, start, ctx, ok } = require('./lib'), S = '/tmp/shots/';
(async () => { const b = await start(), p = await ctx(b, { viewport: { width: 390, height: 844 } }); p.setDefaultTimeout(9000); await p.clock.setFixedTime(new Date(2026, 11, 24, 10)); /* sebelum halaman penggal dibuka; lihat album-halaman.js */ let step = ''; try {
  const all = 'am fz km bi ak n2 ar'.split(' ');
  await p.goto(B + 'config.js'); await p.evaluate(() => { const y = new Date().getFullYear(), s = (k, v) => localStorage.setItem(k, JSON.stringify(v)), d = 'bmk.d.tetamu.k1.';
    s('bmk.sesi', { uid: 'tetamu', role: 'student', name: 'Zara', kid: 'k1', lang: 'ms' }); s('bmk.murid.tetamu', [{ id: 'k1', name: 'Zara', y: 10, ys: y, groups: [] }]);
    s(d + 'bm|bm_p_saya', { name: 'Zara', xp: 9, units: {}, stickers: { kucing: 2, harimau: 1, ayam: 1 } }); s(d + 'de|dm_p_saya', { name: 'Zara', xp: 9, units: {}, stickers: { katze: 1, pferd: 1 } }); s(d + 'ja|jp_p_saya', { name: 'Zara', xp: 9, units: {}, stickers: { robot: 1, constructor: 1 } });
    s('bmk.mate.tetamu.k1', { mm: { t: {}, s: { kucing: 7, harimau: 4 } } }); });
  step = 'kira'; await p.goto(B + '#album'); await p.waitForSelector('.album'); const al = await p.evaluate(() => BM_ALBUM.collect('tetamu', 'k1'));
  ok(al.n.kucing === 10 && al.n.harimau === 5 && al.n.kuda === 1 && al.have === 4 && al.apps.ja === 2, 'jumlah semua subjek ' + JSON.stringify(al.n));
  ok(await p.locator('.stk.g3').count() === 2 && await p.locator('.stk').count() === 64, 'haiwan membesar hingga Legenda');
  await p.screenshot({ path: S + 'album-m.png', fullPage: false });
  step = 'butiran'; await p.click('[data-v=kucing]'); await p.waitForSelector('dialog.stkd'); ok(await p.locator('.stkd li').count() === 3, 'butiran menunjukkan 3 subjek'); await p.screenshot({ path: S + 'album-d.png' }); await p.click('.stkd .btn');
  step = 'tapis'; await p.click('[data-a=alb][data-v=ada]'); ok(await p.locator('.stk').count() === 4, 'tapisan'); ok(await p.evaluate(() => document.documentElement.scrollWidth) <= 390, 'tiada tatal ke sisi');
  for (const a of all) { step = 'hadiah ' + a; await p.goto(B + '#buka-' + a); await p.waitForSelector('#bmbar'); await p.waitForFunction(() => window.BM_ALBUM && Object.keys(BMK.jget('bmk.d.tetamu.k1._laman|hadiah', {})).length);
    const add = (n, c) => p.evaluate(([a, n, c]) => { const m = BM_APPS.SIMPAN[a], o = JSON.parse(localStorage.getItem(m.key)), k = Object.keys(BM_TOPIK[a])[0]; o.xp = (o.xp || 0) + n;
      if (a === 'am') o.pr = { [BM_TOPIK.am[k][3][0]]: [c, n] }; else if (a === 'fz') o.log = { [k]: [n, c] }; else if (a === 'km') o.st = { [k]: [n, c] }; else if (a === 'ar') o.units = { [k]: { n, c, best: 50 } }; else if (a === 'ak') o.ch = { [k]: { n, c, best: 50 } }; else o.ch = { [k]: { n, c, b: 50 } };
      localStorage.setItem(m.key, JSON.stringify(o)); }, [a, n, c]);
    const n = () => p.evaluate((a) => Object.values((BMK.jget('bmk.d.tetamu.k1._laman|pelekat', {})[a]) || {}).reduce((x, y) => x + y, 0), a);
    await add(10, 5); await p.waitForSelector('#bmgift'); const n1 = await n(); if (a === 'fz') await p.screenshot({ path: S + 'gift.png' });
    await add(12, 6); await p.waitForTimeout(1000); const n2 = await n(); await add(50, 25); await p.waitForTimeout(1000); const n3 = await n();
    ok(n1 === 1 && n2 === 1 && n3 === 2, `${a}: hadiah hari pertama, tiada ulangan, 20 betul (${n1} ${n2} ${n3})`); }
  step = 'belajar'; await p.goto(B + '#belajar'); await p.waitForSelector('#bmquick.rumah'); ok(await p.evaluate(() => document.documentElement.scrollWidth) <= 390, 'halaman Belajar tiada tatal ke sisi'); await p.locator('#bmquick.rumah').scrollIntoViewIfNeeded(); await p.screenshot({ path: S + 'strip.png' });
  await p.setViewportSize({ width: 1280, height: 900 }); await p.goto(B + '#album'); await p.waitForSelector('.album'); await p.screenshot({ path: S + 'album-w.png', fullPage: true });
} catch (e) { ok(0, step + ': ' + e.message.split('\n')[0]); await p.screenshot({ path: S + 'gagal.png' }); } console.log([...new Set(p.errs)].slice(0, 5)); await b.close(); })();
