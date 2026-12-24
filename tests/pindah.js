/* Pindah alamat: dua alamat https palsu dilayan daripada folder ini, dengan alamatBaru diisi dalam ujian sahaja. Tidak perlukan emulator. */
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), akar = path.join(__dirname, '..');
const LAMA = 'https://00neko00.github.io/belajarmagik/', BARU = 'https://baharu.example/', JENIS = { html: 'text/html', js: 'text/javascript', css: 'text/css', json: 'application/json', svg: 'image/svg+xml' };
let bad = 0; const ok = (c, m) => { if (!c) bad++; console.log((c ? 'ok   ' : 'FAIL ') + m); };
(async () => {
  const b = await chromium.launch(), buat = async (isi, apk) => { const c = await b.newContext({ serviceWorkers: 'block' }); c.setDefaultTimeout(8000); if (apk) await c.addInitScript(() => { window.BMApkNative = {}; });
    await c.route('**/*', (r) => { const u = r.request().url().split(/[?#]/)[0], d = [LAMA, BARU].find((x) => u.startsWith(x)); if (!d) return r.abort(); const f = path.join(akar, u.slice(d.length) || 'index.html'); if (!fs.existsSync(f)) return r.fulfill({ status: 404 });
      let t = fs.readFileSync(f); if (f.endsWith('config.js')) t = String(t).replace(/alamatBaru: '.*?'/, `alamatBaru: '${isi ? BARU : ''}'`); r.fulfill({ body: t, contentType: JENIS[f.split('.').pop()] || 'application/octet-stream' }); }); return c; };
  const benih = (o) => { for (const [k, v] of Object.entries(o)) localStorage.setItem(k, typeof v === 'string' ? v : JSON.stringify(v)); };
  const T = { 'bmk.sesi': { uid: 'tetamu', role: 'student', name: 'Ali', kid: 'k1', lang: 'ms' }, 'bmk.murid.tetamu': [{ id: 'k1', name: 'Ali', y: 4, ys: 2026, groups: [], at: 5 }], 'bmk.d.tetamu.k1._laman|hari': { '2026-12-20': { bm: 1 } }, 'mm_rahsia': 'milik MateMagik' };
  const semua = (p) => p.evaluate(() => ({ ...localStorage }));

  let c = await buat(false), p = await c.newPage(); await p.goto(LAMA); ok(!(await p.$('#pindah')), 'tidur apabila alamatBaru kosong'); await c.close();
  c = await buat(true, true); p = await c.newPage(); await p.goto(LAMA); ok(!(await p.$('#pindah')), 'app Android lama tidak diganggu'); await c.close();

  c = await buat(true); p = await c.newPage(); await p.goto(LAMA); await p.evaluate(benih, T); await p.reload(); await p.waitForSelector('#pindah[open]');
  const pergi = async () => { const [w] = await Promise.all([c.waitForEvent('page'), p.click('[data-p=ya]')]); await w.waitForURL(BARU + 'index.html*'); await w.waitForTimeout(300); return w; };
  let w = await pergi(), s = await semua(w); ok(JSON.parse(s['bmk.sesi']).kid === 'k1' && JSON.parse(s['bmk.murid.tetamu'])[0].name === 'Ali', 'tetamu dan sesi dibawa'); ok(s['bmk.d.tetamu.k1._laman|hari'].includes('12-20'), 'kemajuan dibawa'); ok(!('mm_rahsia' in s), 'data MateMagik tidak dihantar');
  ok(/Siap/.test(await p.textContent('#pindah .err')), 'alamat lama memberitahu siap'); ok('bmk.d.tetamu.k1._laman|hari' in (await semua(p)), 'data asal kekal');
  await w.evaluate(benih, { 'bmk.d.tetamu.k1._laman|hari': { '2026-12-23': { sn: 1 } } }); await w.close(); w = await pergi(); s = await semua(w); ok(/12-20/.test(s['bmk.d.tetamu.k1._laman|hari']) && /12-23/.test(s['bmk.d.tetamu.k1._laman|hari']), 'ulang: digabung, tidak menggantikan'); await c.close();

  c = await buat(true); p = await c.newPage(); await p.goto(LAMA); await p.evaluate(benih, { 'bmk.sesi': { uid: 'u1', email: 'a@x', role: 'student', kid: 'k9', lang: 'en' }, 'bmk.murid.u1': [{ id: 'k9', name: 'Siti', y: 5, ys: 2026 }], 'bmk.d.u1.k9.bm|x': '{"a":1}', 'bmk.m.u1.k9.bm': { dirty: 1 } }); await p.goto(LAMA + '#privasi'); await p.reload(); await p.waitForSelector('#pindah[open]');
  w = await pergi(); s = await semua(w); ok(!('bmk.sesi' in s), 'akaun: perlu log masuk semula'); ok(/dirty/.test(s['bmk.m.u1.k9.bm']) && s['bmk.d.u1.k9.bm|x'] === '{"a":1}', 'akaun: kemajuan yang belum dihantar dibawa');
  // tapak lain yang membuka pindah.html tidak boleh memasukkan data
  p = await c.newPage(); await c.route('https://jahat.example/**', (r) => r.fulfill({ contentType: 'text/html', body: `<button onclick="w=window.open('${BARU}pindah.html');setInterval(()=>w.postMessage({bmk:{'bmk.jahat':'1'}},'*'),100)">x</button>` })); await p.goto('https://jahat.example/'); const [j] = await Promise.all([c.waitForEvent('page'), p.click('button')]); await j.waitForTimeout(1200); ok(!('bmk.jahat' in (await semua(j))), 'tapak lain ditolak');

  // notis privasi
  c = await buat(false); for (const lang of ['ms', 'en']) for (const [n, width] of [['telefon', 390], ['komputer', 1280]]) { p = await c.newPage(); const e = []; p.on('pageerror', (x) => e.push(x.message)); await p.setViewportSize({ width, height: 900 }); await p.goto(LAMA + '#privasi'); if (lang === 'en') await p.click('[data-a=lang][data-v=en]'); await p.waitForSelector('.doc h2');
    const t = await p.innerText('.doc'), lebar = await p.evaluate(() => document.documentElement.scrollWidth); ok(!/\{n\}|\{e\}|undefined/.test(t) && lebar <= width && !e.length, `notis ${lang} ${n}`); if (process.env.S) await p.screenshot({ path: `${process.env.S}/privasi-${lang}-${n}.png`, fullPage: true }); await p.close(); }
  await b.close(); console.log('bad', bad); process.exit(bad ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
