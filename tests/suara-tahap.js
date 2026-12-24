/* Suara mengikut peringkat murid (rendah atau menengah). Guna: node tests/suara-tahap.js */
const { B, start, ctx, ok } = require('./lib');
(async () => { const b = await start();
  const R = [{ id: 'aisyah', nama: 'Aisyah', bahasa: 'ms', tahap: 'rendah', app: ['laman', 'sn', 'main'] }], M = { id: 'mat', nama: 'Matang', bahasa: 'ms', tahap: 'menengah', app: ['laman', 'n2', 'main'] };
  for (const [pek, y, u, mau] of [[R, 3, '', 'Aisyah'], [R, 9, '', 'Aisyah'], [[...R, M], 3, '', 'Aisyah'], [[...R, M], 9, '', 'Matang'], [[...R, M], 0, '', 'Aisyah'], [[...R, M], 9, 'main/index.html', 'Matang'], [[...R, M], 9, 'apps/n2/index.html', 'Matang'], [R, 9, 'apps/n2/index.html', '']]) {
    const p = await ctx(b, {}); await p.addInitScript((r) => { Object.defineProperty(window, 'BM_SUARA_PEK', { value: r }); /* config.js tidak boleh menukarnya */ }, pek); await p.route(/\/suara\//, (r) => r.fulfill({ json: {} })); await p.goto(B + 'config.js');
    if (y) await p.evaluate((y) => { localStorage.setItem('bmk.sesi', JSON.stringify({ uid: 'tetamu', role: 'student', name: 'Z', kid: 'k1', lang: 'ms' })); localStorage.setItem('bmk.murid.tetamu', JSON.stringify([{ id: 'k1', name: 'Z', y, ys: new Date().getFullYear(), groups: [] }])); }, y);
    await p.goto(B + u); await p.waitForFunction(() => window.BM_SUARA && document.body); await p.waitForTimeout(300); const n = await p.evaluate(() => BM_SUARA.nama('ms')); ok(n === mau, `${u || 'laman'} y${y} ${pek.length} pek: "${n}"`); await p.context().close(); }
  process.exit(); })();
