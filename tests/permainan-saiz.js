/* Piksel dan Kancil Kilat mesti muat pada skrin: telefon menegak (permainan diputar), melintang, dan dalam app Android. Guna: node tests/permainan-saiz.js */
const { B, start, ctx, ok } = require('./lib'), S = '/tmp/shots/';
const V = { 'telefon tegak': [360, 740], 'telefon kecil': [360, 620], 'telefon besar': [412, 915], 'telefon melintang': [640, 300], tablet: [800, 1180] };
const sedia = () => { const s = (k, v) => localStorage.setItem(k, JSON.stringify(v)); s('bmk.sesi', { uid: 'tetamu', role: 'student', name: 'Zara', kid: 'k1', lang: 'ms' }); s('bmk.murid.tetamu', [{ id: 'k1', name: 'Zara', y: 5, ys: new Date().getFullYear(), groups: [] }]); };
const muat = (p) => p.evaluate(() => { const r = document.querySelector('.pk-root'); return r.scrollWidth <= r.clientWidth && r.scrollHeight <= r.clientHeight; });
(async () => { const b = await start();
  await Promise.all(Object.entries(V).map(async ([n, [width, height]]) => { const p = await ctx(b, { viewport: { width, height }, screen: { width, height }, hasTouch: true, isMobile: true }), bad = []; p.setDefaultTimeout(15000);
    try { await p.goto(B + 'config.js'); await p.evaluate(sedia);
      for (const [g, k] of [['piksel', 'pk'], ['kancil', 'kk']]) { await p.goto(`${B}main/index.html?${g}#/${g}`); await p.waitForSelector('.pk-root .pk-menu'); await p.waitForTimeout(300); if (!(await muat(p))) bad.push(g + ' menu');
        for (const [a, sel] of [['map', '.pk-map'], ['play:1', '.pk-game']]) { await p.locator(`[data-${k}^="${a}"]`).first().dispatchEvent('click'); await p.waitForSelector(sel); await p.waitForTimeout(300); if (!(await muat(p))) bad.push(`${g} ${a}`); } }
    } catch (e) { bad.push(e.message.split('\n')[0]); } if (bad.length) await p.screenshot({ path: S + 'saiz-gagal.png' }); ok(!bad.length && !p.errs.length, n + ' ' + bad.join(', ') + p.errs.join()); }));
  const p = await ctx(b, { viewport: { width: 360, height: 740 }, screen: { width: 360, height: 740 }, hasTouch: true, isMobile: true }); await p.addInitScript(() => { window.putar = []; window.BMApkNative = { setLandscape: (x) => window.putar.push(x) }; });
  await p.goto(B + 'config.js'); await p.evaluate(sedia); await p.goto(B + 'main/index.html#/piksel'); await p.waitForSelector('.pk-root'); await p.waitForTimeout(300); ok((await p.evaluate(() => putar)).join() === 'true', 'app Android diminta memutar telefon');
  await b.close(); })();
