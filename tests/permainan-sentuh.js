/* Butang sentuh Piksel dan Kancil Kilat pada telefon yang dipegang tegak (permainan diputar), dengan sentuhan sebenar. Butang mesti dilepaskan walaupun jari terkeluar dari skrin.
   Guna: node tests/permainan-sentuh.js */
const { B, start, ctx, ok } = require('./lib');
const sedia = () => { const s = (k, v) => localStorage.setItem(k, JSON.stringify(v)); s('bmk.sesi', { uid: 'tetamu', role: 'student', name: 'Zara', kid: 'k1', lang: 'ms' }); s('bmk.murid.tetamu', [{ id: 'k1', name: 'Zara', y: 5, ys: new Date().getFullYear(), groups: [] }]); };
(async () => { const b = await start();
  await Promise.all([['piksel', 'pk', 'PIKSEL'], ['kancil', 'kk', 'KANCIL']].map(async ([g, k, G]) => { const p = await ctx(b, { viewport: { width: 392, height: 675 }, screen: { width: 392, height: 851 }, hasTouch: true, isMobile: true }); p.setDefaultTimeout(15000);
    try { await p.goto(B + 'config.js'); await p.evaluate(sedia); await p.goto(`${B}main/index.html#/${g}`); await p.waitForSelector('.pk-root .pk-menu'); for (const [a, sel] of [['map', '.pk-map'], ['play:1', '.pk-touch']]) { await p.locator(`[data-${k}^="${a}"]`).first().dispatchEvent('click'); await p.waitForSelector(sel); } await p.waitForTimeout(500);
      const c = await p.context().newCDPSession(p), T = (type, ...t) => c.send('Input.dispatchTouchEvent', { type, touchPoints: t.map(([x, y, id = 1]) => ({ x, y, id })) }), at = (t) => p.evaluate((t) => { const r = document.querySelector(`.pk-touch [data-t=${t}]`).getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; }, t);
      const tekan = async () => { await p.waitForTimeout(160); return p.evaluate((G) => Object.entries(window[G]._t.TOUCH).filter(([, v]) => v).map(([n]) => n).join(''), G); }, cek = async (mau, n) => { const j = await tekan(); ok(j === mau, `${g}: ${n}${j === mau ? '' : ` (masih "${j}")`}`); };
      const l = await at('l'), r = await at('r'), j = await at('j'), lepas = async () => { await T('touchEnd'); }; ok(l[1] < r[1] && r[1] < j[1], g + ': permainan diputar, ◀ di bahagian atas skrin');
      await T('touchStart', l); await cek('l', 'tekan ◀'); await T('touchMove', r); await cek('r', 'gelongsor ◀ ke ▶'); await lepas(); await cek('', 'lepas');
      await T('touchStart', l); await T('touchMove', [l[0], 3]); await T('touchMove', [l[0], -30]); await lepas(); await cek('', 'jari dari ◀ terkeluar ke bar pelayar di atas');
      await T('touchStart', j); await T('touchMove', [j[0], 672]); await T('touchMove', [j[0], 720]); await lepas(); await cek('', 'jari dari lompat terkeluar ke bar di bawah');
      await T('touchStart', l); await T('touchMove', [2, l[1]]); await T('touchMove', [-20, l[1]]); await lepas(); await cek('', 'jari dari ◀ terkeluar di tepi skrin');
      await T('touchStart', r); await T('touchStart', r, [...j, 2]); await cek('rj', 'dua jari'); await T('touchEnd', r); await cek('j', 'jari ▶ diangkat, lompat kekal'); await lepas(); await cek('', 'kedua-dua diangkat');
      await T('touchStart', l); await T('touchCancel'); await cek('', 'sentuhan dibatalkan');
      await T('touchStart', l); await p.setViewportSize({ width: 392, height: 740 }); await p.waitForTimeout(200); await T('touchMove', [l[0] + 3, l[1] + 3]); await lepas(); await cek('', 'bar pelayar mengecil semasa menekan');
      await p.setViewportSize({ width: 392, height: 675 }); await p.waitForTimeout(200); const tepi = await p.evaluate(() => { const r = document.querySelector('.pk-touch [data-t=r]').getBoundingClientRect(); return [r.right + 8, r.y + r.height / 2]; }); await T('touchStart', tepi); for (let i = 1; i < 6; i++) await T('touchMove', [tepi[0], tepi[1] + i * 5]); await cek('r', 'jari tersasar sedikit dari ▶ masih dikira'); await lepas(); await cek('', 'lepas');
    } catch (e) { ok(0, g + ' ' + e.message.split('\n')[0]); } ok(!p.errs.length, g + ': tiada ralat ' + p.errs.join()); }));
  await b.close(); })();
