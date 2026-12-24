/* Rakaman sebenar dimainkan dalam app yang betul: suara mengikut peringkat, bahasa klip, dan suara peranti untuk app tanpa rakaman.
   Guna: node tests/rakaman.js   (BM_URL=.../uji/ untuk pautan ujian) */
const { B, start, ctx, ok } = require('./lib'), P = /\/uji\/$/.test(B) || B.includes('8092') ? 'bmu' : 'bmk';
const PALSU = () => { const V = [['Yasmin', 'ms-MY'], ['Sonia', 'en-GB']].map(([name, lang]) => ({ name, voiceURI: name, lang, localService: true })); window.LOG = []; class U extends EventTarget { constructor(t) { super(); Object.assign(this, { text: t, lang: '', voice: null, rate: 1, pitch: 1 }); } }
  class S extends EventTarget { getVoices() { return V; } speak(u) { LOG.push(u.text); setTimeout(() => u.onend && u.onend({}), 40); } cancel() {} pause() {} resume() {} }
  for (const [k, value] of [['speechSynthesis', new S()], ['SpeechSynthesisUtterance', U]]) Object.defineProperty(window, k, { value, configurable: true, writable: true }); };
// [app, laluan, bahasa laman, Tahun, corak klip atau null jika suara peranti]
const J = [['bm', 'unit/1-adjektif', 'ms', 1, /^aisyah\/bm\/[^/]+(?<!-en)\.mp3$/], ['en', '', 'ms', 1, /^aisyah\/en\//], ['sn', '', 'ms', 1, /^aisyah\/sn\/.*(?<!-en)\.mp3$/], ['sn', '', 'en', 1, /^aisyah\/sn\/.*-en\.mp3$/], ['mm', 'unit/1/nombor', 'ms', 1, /^aisyah\/mm\/.*(?<!-en)\.mp3$/], ['mm', 'unit/1/nombor', 'en', 1, /^aisyah\/mm\/.*-en\.mp3$/],
  ['b2', '', 'ms', 8, /^shahrul\/b2\//], ['e2', '', 'ms', 8, /^shahrul\/e2\//], ['r2', '', 'ms', 8, null], ['m2', 'bab/1/c1', 'ms', 8, null]];
(async () => { const b = await start();
  await Promise.all(J.map(async ([i, h, lg, y, mau]) => { const n = `${i} ${lg}`, p = await ctx(b, { viewport: { width: 390, height: 844 } }); try { await p.addInitScript(PALSU); const R = []; p.on('response', (r) => { if (/\/suara\/.*mp3/.test(r.url())) R.push([r.status(), r.url().replace(/.*suara\//, '')]); });
    await p.goto(B + 'config.js'); await p.evaluate(([P, lg, y]) => { localStorage.setItem(P + '.sesi', JSON.stringify({ uid: 'tetamu', role: 'student', name: 'Zara', kid: 'k1', lang: lg })); localStorage.setItem(P + '.murid.tetamu', JSON.stringify([{ id: 'k1', name: 'Zara', y, ys: new Date().getFullYear(), groups: [] }])); }, [P, lg, y]);
    await p.goto(`${B}apps/${i}/index.html`); await p.waitForSelector('#bmbar'); await p.waitForTimeout(500);
    const t = h || await p.evaluate(() => { const v = window.PELBAGAI && Object.keys(PELBAGAI.isi)[0]; if (v) return 'unit/' + v; const t = Object.keys(CURRICULUM)[0]; return `unit/${t}/${CURRICULUM[t].units[0].id}`; });
    await p.evaluate((h) => { location.hash = '#/' + h; }, i === 'bm' ? 'unit/1/adjektif' : t); await p.waitForTimeout(900);
    await p.evaluate(() => { document.querySelectorAll('.gover').forEach((x) => x.remove()); const q = ['.vm .vm-big', '.nv [data-nx=main]', '.vm button'].map((q) => [...document.querySelectorAll(q)].find((x) => x.offsetParent)).find(Boolean); q.scrollIntoView(); q.click(); const e = document.querySelector('.nv'); if (e && e._v && /\/apps\/mm\//.test(location.pathname)) e._v.pergi(2); });
    await p.waitForTimeout(6500); const L = await p.evaluate(() => LOG), er = p.errs.filter((e) => !/AudioContext|404/.test(e));
    ok(!er.length && R.every((x) => x[0] < 300) && (mau ? R.length && R.every((x) => mau.test(x[1])) : !R.length && L.length), `${n}: ${R.length} klip ${(R[0] || [])[1] || ''}, ${L.length} dengan suara peranti ${L.slice(0, 2).join(' / ')} ${er.slice(0, 1)}`);
  } catch (e) { ok(false, `${n}: ${e.message.slice(0, 200)}`); } await p.context().close(); }));
  // laman utama: ayat Snowy
  for (const lg of ['ms', 'en']) { const p = await ctx(b); await p.addInitScript(PALSU); const R = []; p.on('response', (r) => { if (/\/suara\/.*mp3/.test(r.url())) R.push(r.url().replace(/.*suara\//, '')); }); await p.goto(B); await p.waitForFunction(() => window.BM_SUARA); await p.click('body', { position: { x: 5, y: 400 } });
    const j = await p.evaluate(async (lg) => { const j = await (await fetch('suara/aisyah/laman.json')).json(), k = Object.keys(j).find((k) => (lg === 'en') === /-en\.mp3$/.test(j[k])); BM_SUARA.baca(k.replace(/^en\|/, ''), lg); return j[k]; }, lg); await p.waitForTimeout(1500); ok(R.length === 1 && R[0].endsWith(j), `laman ${lg}: ${R}`); await p.context().close(); }
  await b.close(); process.exit(); })();
