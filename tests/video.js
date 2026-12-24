/* Video beranimasi Sains, Sejarah dan Reka Bentuk rendah: buka setiap babak dalam setiap video. Tiada babak boleh gagal dilukis.
   Jika laman ada rakaman (config.js: BM_SUARA_PEK), kira juga ayat yang ada rakamannya. Guna: node tests/video.js [id,id] */
const { B, start, ctx, ok } = require('./lib'), P = B.includes('8092') ? 'bmu' : 'bmk';
const PALSU = () => { const V = [['Yasmin', 'ms-MY'], ['Sonia', 'en-GB']].map(([name, lang]) => ({ name, voiceURI: name, lang, localService: true })); window.LOG = [];
  class U extends EventTarget { constructor(t) { super(); Object.assign(this, { text: t, lang: '', voice: null, rate: 1, pitch: 1 }); } } class S extends EventTarget { getVoices() { return V; } speak(u) { LOG.push(u.text); setTimeout(() => { if (u.onstart) u.onstart({}); if (u.onend) u.onend({}); }, 4); } cancel() {} pause() {} resume() {} }
  for (const [k, value] of [['speechSynthesis', new S()], ['SpeechSynthesisUtterance', U]]) Object.defineProperty(window, k, { value, configurable: true, writable: true }); };
(async () => { const b = await start();
  await Promise.all((process.argv[2] || 'sn,sj,rb').split(',').map(async (i) => { const p = await ctx(b, { viewport: { width: 390, height: 844 } }); await p.addInitScript(PALSU); await p.goto(B + 'config.js');
    await p.evaluate((P) => { localStorage.setItem(P + '.sesi', JSON.stringify({ uid: 'tetamu', role: 'student', name: 'Zara', kid: 'k1', lang: 'ms' })); localStorage.setItem(P + '.murid.tetamu', JSON.stringify([{ id: 'k1', name: 'Zara', y: 4, ys: new Date().getFullYear(), groups: [] }])); }, P);
    await p.goto(`${B}apps/${i}/index.html`); await p.waitForSelector('#bmbar'); await p.waitForTimeout(500);
    const r = await p.evaluate(async (i) => { const z = (t) => new Promise((r) => setTimeout(r, t)), kosong = [], q = Object.entries(MOMO_ISI).flatMap(([t, o]) => Object.keys(o).map((u) => `${t}/${u}`)); let babak = 0, wajah = 0, ada = 0; const tiada = [];
      const pek = (window.BM_SUARA_PEK || []).find((x) => x.app.includes(i)), J = pek ? await (await fetch(`../../suara/${pek.id}/${i}.json`)).json() : null, S = speechSynthesis;
      S.speak = (u) => { if (J) { if (J[BM_SUARA.kunci(u.text)]) ada++; else tiada.push(u.text); } setTimeout(() => { if (u.onstart) u.onstart({}); if (u.onend) u.onend({}); }, 4); }; S.cancel = () => {};
      for (const h of q) { location.hash = '#/unit/' + h; for (let n = 0; n < 40 && !document.querySelector('.vm-big'); n++) await z(25); await z(60); const g = document.querySelector('.vm-big'); if (!g) { kosong.push(h); continue; } const vm = g.closest('.vm'), s = vm.querySelector('.vm-r'); g.click(); await z(60);
        for (let k = 0; k <= +s.max; k++) { s.value = k; s.dispatchEvent(new Event('input', { bubbles: true })); await z(45); babak++; const m = vm.querySelector('.vm-m'); if (m.style.display !== 'none') { if (m.querySelector('path')) wajah++; else kosong.push(`${h} babak ${k + 1}: tiada Snowy`); } } }
      return { video: q.length, babak, wajah, kosong, ada, tiada: [...new Set(tiada)] }; }, i);
    const e = [...new Set(p.errs)].filter((x) => !/AudioContext|404/.test(x)); ok(!e.length && !r.kosong.length && r.babak > r.video, `${i}: ${r.video} video, ${r.babak} babak, ${r.wajah} dengan Snowy di kapsyen${r.ada ? `, ${r.ada} ayat dengan rakaman, ${r.tiada.length} tanpa` : ''} ${e.slice(0, 2).join(' | ')} ${r.kosong.slice(0, 3)}`); if (r.tiada.length) console.log(JSON.stringify(r.tiada.slice(0, 8))); await p.context().close(); }));
  await b.close(); process.exit(); })();
