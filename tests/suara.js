/* Satu suara untuk seluruh laman, dengan suara peranti tiruan: video, nota dan kamus dalam setiap app mesti guna suara yang dipilih.
   Guna: node tests/suara.js [id,id] */
const { B, start, ctx, ok } = require('./lib');
const IDS = process.argv[2] ? process.argv[2].split(',') : 'bm en sn sj rb mz b2 e2 n2 s2 g2 r2 z2 am fz km bi ak ta zh ar de ja'.split(' ');
const PALSU = () => {
  const V = [['Microsoft Yasmin Online (Natural) - Malay (Malaysia)', 'ms-MY', 0], ['Microsoft Osman Online (Natural) - Malay (Malaysia)', 'ms-MY', 0], ['Microsoft Rizwan - Malay (Malaysia)', 'ms-MY', 1], ['Microsoft Gadis Online (Natural) - Indonesian (Indonesia)', 'id-ID', 0],
    ['Microsoft Sonia Online (Natural) - English (United Kingdom)', 'en-GB', 0], ['Microsoft David - English (United States)', 'en-US', 1], ['Microsoft Aria Online (Natural) - English (United States)', 'en-US', 0], ['Microsoft Xiaoxiao Online (Natural) - Chinese (Mainland)', 'zh-CN', 0], ['Microsoft Pallavi Online (Natural) - Tamil (India)', 'ta-IN', 0], ['Microsoft Hamed Online (Natural) - Arabic', 'ar-SA', 0], ['Microsoft Katja Online (Natural) - German', 'de-DE', 0], ['Microsoft Nanami Online (Natural) - Japanese', 'ja-JP', 0]]
    .map(([name, lang, l]) => ({ name, voiceURI: name, lang, localService: !!l }));
  window.LOG = []; class U extends EventTarget { constructor(t) { super(); Object.assign(this, { text: t, lang: '', voice: null, rate: 1, pitch: 1 }); } }
  let kini = null; class S extends EventTarget { get speaking() { return !!kini; } get pending() { return false; } get paused() { return false; } getVoices() { return V.slice(); }
    speak(u) { window.LOG.push({ t: u.text, v: u.voice && u.voice.name, l: u.lang, r: u.rate, p: u.pitch }); kini = u; setTimeout(() => { if (kini === u && u.onstart) u.onstart({}); }, 1); setTimeout(() => { if (kini === u) { kini = null; if (u.onend) u.onend({}); } }, 40); } cancel() { kini = null; } resume() {} pause() {} }
  for (const [k, value] of [['speechSynthesis', new S()], ['SpeechSynthesisUtterance', U]]) Object.defineProperty(window, k, { value, configurable: true, writable: true });
};
(async () => { const b = await start();
  const buka = async (lang) => { const p = await ctx(b, { viewport: { width: 390, height: 844 } }); p.setDefaultTimeout(9000); await p.addInitScript(PALSU); await p.goto(B + 'config.js');
    await p.evaluate((lang) => { const y = new Date().getFullYear(); localStorage.setItem('bmk.sesi', JSON.stringify({ uid: 'tetamu', role: 'student', name: 'Zara', kid: 'k1', lang })); localStorage.setItem('bmk.murid.tetamu', JSON.stringify([{ id: 'k1', name: 'Zara', y: 10, ys: y, groups: [] }]));
      localStorage.setItem('bmk.suara', JSON.stringify({ ms: 'Microsoft Osman Online (Natural) - Malay (Malaysia)', en: 'Microsoft David - English (United States)' })); }, lang); return p; };
  const uji = async (i, lang) => { const p = await buka(lang); try {
    await p.goto(`${B}apps/${i}/index.html`); await p.waitForSelector('#bmbar'); await p.waitForTimeout(500);
    const topik = await p.evaluate(() => { const v = window.PELBAGAI && Object.keys(PELBAGAI.isi)[0]; if (v) return (v.includes('/') ? '#/unit/' : /^t\d/.test(v) ? '#' : '#bab-') + v; const C = typeof CURRICULUM !== 'undefined' && CURRICULUM, t = C && Object.keys(C)[0]; return t ? `#/unit/${t}/${C[t].units[0].id}` : ''; });
    if (topik) { await p.evaluate((h) => { location.hash = h; }, topik); await p.waitForTimeout(500); }
    const tekan = await p.evaluate(async () => { const n = [], z = (t) => new Promise((r) => setTimeout(r, t)), nampak = (x) => x && x.offsetParent;
      for (const q of ['[data-momo=dengar]', '[data-x=say]', '.nv [data-nx=main]', '.vm button', '.vid button', '.momo button', '[class*=momo] button', '.su-kawal .su-utama', '.su-b', '.say', '[data-say]', '[data-act=ksay]']) { const x = [...document.querySelectorAll(q)].find(nampak), a = LOG.length; if (!x) continue; x.click(); await z(250); if (LOG.length > a) n.push(q); } return n; });
    const L = await p.evaluate(() => LOG), salah = L.filter((x) => (/^(ms|id)/.test(x.l) && !/Osman/.test(x.v)) || (/^en/.test(x.l) && !/David/.test(x.v)) || !x.v || (/^(ms|id|en)/.test(x.l) && (x.p !== 1 || ![0.7, 0.92].includes(x.r))));
    const s = await p.locator('.su-kawal .su-lembut').count(); let panel = '-'; if (s && !/^(ta|zh|ar|de|ja)$/.test(i)) { await p.evaluate(() => document.querySelector('.su-kawal .su-lembut').click()); panel = await p.locator('#bmsuara').count(); }
    ok(!salah.length && panel !== 0 && (L.length || /^(ta|zh|ar|de|ja)$/.test(i)), `${i} ${lang}: ${L.length} bacaan [${tekan.join(' ')}] panel ${panel} ${salah.length ? 'SALAH ' + JSON.stringify(salah[0]) : ''}`); const e = [...new Set(p.errs)].filter((x) => !/AudioContext/.test(x)); if (e.length) ok(0, i + ' ' + e.slice(0, 2).join(' | '));
  } catch (e) { ok(0, `${i} ${lang}: ${e.message.split('\n')[0]}`); } await p.context().close(); };
  const q = IDS.flatMap((i) => [[i, 'ms'], ...(/^(bm|b2|en|e2)$/.test(i) ? [] : [[i, 'en']])]); await Promise.all([0, 1, 2, 3].map(async () => { while (q.length) await uji(...q.shift()); }));
  if (!process.argv[2]) { const p = await buka('ms'); await p.goto(B); await p.evaluate(() => BM_SUARA.buka()); ok(await p.locator('#bmsuara input[name=bms-ms]').count() === 3 && await p.locator('#bmsuara input[name=bms-ms]:checked').inputValue().then((v) => /Osman/.test(v)), 'panel menunjukkan 3 suara Melayu dan pilihan semasa');
    await p.locator('#bmsuara label', { hasText: 'Yasmin' }).click(); await p.locator('#bmsuara label', { hasText: 'Perlahan' }).click(); await p.waitForTimeout(150); const L = await p.evaluate(() => LOG); ok(/Yasmin/.test(L[0].v) && L[L.length - 1].r < 0.8, 'suara dan kelajuan baharu dimainkan serta-merta'); await p.reload(); ok(await p.evaluate(() => BM_SUARA.nama('ms')) === 'Yasmin', 'pilihan kekal selepas muat semula');
    ok(await p.evaluate(() => { Object.defineProperty(navigator, 'onLine', { value: false, configurable: true }); return BM_SUARA.nama('ms'); }) === 'Rizwan', 'tanpa Internet, suara dalam peranti digunakan'); ok(await p.evaluate(() => document.documentElement.scrollWidth) <= 390, 'tiada tatal ke sisi'); console.log(p.errs.slice(0, 3)); }
  await b.close(); })();
