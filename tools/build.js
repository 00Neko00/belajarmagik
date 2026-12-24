/* Salin setiap app ke apps/<id>/, pasang bridge, dan kumpulkan nama topik untuk laporan.
   Guna: node tools/build.js [folder sumber] [folder MateMagik] [id,id]   (perlu playwright). Senarai id: bina app itu sahaja. */
const fs = require('fs'), path = require('path'), http = require('http'), { execFileSync } = require('child_process');
const ROOT = path.join(__dirname, '..'), SRC = process.argv[2] || '/mnt/project-files', MATE = process.argv[3] || '';
const FROM = { bm: 'rendah-duet/bm', en: 'rendah-duet/en', sn: 'rendah-duet/sains', sj: 'rendah-duet/sejarah', rb: 'rendah-duet/reka', mz: 'rendah-duet/muzik', am: 'addmathmagik', fz: 'fizikmagik', km: 'kimiamagik', bi: 'biomagik', ak: 'akaunmagik', b2: 'bahasamagik-menengah', e2: 'english-menengah', n2: 'sainsmenengah', s2: 'sejarah/sejarahmagik-menengah', g2: 'geografi/geografimagik-menengah', r2: 'rekamagik-menengah', z2: 'muzikmagik-menengah',
  ta: 'rendah-duet/asal/tamil', zh: 'rendah-duet/asal/mandarin', ar: 'rendah-duet/asal/arab', de: 'rendah-duet/asal/jerman', ja: 'rendah-duet/asal/jepun' };
const ONLY = (process.argv[4] || '').split(',').filter(Boolean), want = (id) => !ONLY.length || ONLY.includes(id);
// Tahan lukisan pertama sehingga halaman siap dibaca, supaya skrin tidak berkelip kosong semasa berpindah halaman (pelayar lama mengabaikannya)
const TAHAN = '<link rel="expect" href="#bm-siap" blocking="render">', SIAP = '<i id="bm-siap" hidden></i>\n</body>';
const SKIP = /^(src|src-kamus|build\.py|extra\.css|README\.md|sw\.js|manifest\.json)$/;
for (const [id, from] of Object.entries(FROM)) {
  if (!want(id)) continue;
  const src = path.join(SRC, from), out = path.join(ROOT, 'apps', id); fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(out, { recursive: true });
  if (from.endsWith('.zip')) execFileSync('unzip', ['-q', '-o', src, '-d', out]); else fs.cpSync(src, out, { recursive: true });
  for (const f of fs.readdirSync(out)) if (SKIP.test(f)) fs.rmSync(path.join(out, f), { recursive: true });
  const ik = path.join(__dirname, 'ikon', id); if (fs.existsSync(ik)) fs.cpSync(ik, path.join(out, 'icons'), { recursive: true }); // ikon terkini yang tiada dalam folder sumber
  // Rakaman suara ElevenLabs tidak dimasukkan: lesennya belum disahkan. App guna suara peranti.
  for (const x of ['suara', 'js/rakaman.js']) fs.rmSync(path.join(out, x), { recursive: true, force: true });
  const f = path.join(out, 'index.html'); let h = fs.readFileSync(f, 'utf8');
  h = h.replace(/\s*<script src="js\/rakaman\.js"><\/script>/, '');
  h = h.replace(/\s*<meta name="claude:search"[^>]*>/, '').replace(/\s*<link rel="manifest"[^>]*>/, '');
  const tags = TAHAN + ['config.js', 'js/apps.js', 'js/topik.js', 'js/bm.js', 'js/bar.js', 'js/suara-laman.js'].map((x) => `<script src="../../${x}"></script>`).join('') + `<script src="../../js/bridge.js" data-app="${id}"></script>`;
  if (!/<link rel="icon"/.test(h)) h = h.replace('</title>', '</title>\n<link rel="icon" href="../../icons/icon.svg" type="image/svg+xml">');
  h = h.replace(/<\/title>/, `</title>\n${tags}`).replace('</body>', SIAP); fs.writeFileSync(f, h);
}
/* MateMagik (rendah → mm, menengah → m2): app yang sama, tanpa log masuk, pemasangan, dan permainan yang sudah dikongsi oleh BelajarMagik. Folder MateMagik hanya dibaca. */
for (const [id, from] of Object.entries(MATE ? { mm: 'rendah', m2: 'menengah' } : {})) {
  if (!want(id)) continue;
  const src = path.join(MATE, from), out = path.join(ROOT, 'apps', id), KONGSI = /<script src="[^"]*js\/(piksel|kancil|landscape|blackgate|live|duel|rduel|mduel)\.js"><\/script>\s*/g;
  fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(out, { recursive: true }); for (const d of ['js', 'css', 'icons']) fs.cpSync(path.join(src, d), path.join(out, d), { recursive: true });
  for (const x of ['piksel', 'kancil', 'landscape', 'blackgate', 'live', 'duel', 'rduel', 'mduel']) fs.rmSync(path.join(out, 'js', x + '.js'), { force: true });
  // tetapan: harga dan had pelan kekal; pautan muat turun, versi dan e-mel dikosongkan
  const w = {}; new Function('window', fs.readFileSync(path.join(src, 'config.js'), 'utf8'))(w); const c = w.MM_CONFIG, m = 'https://00neko00.github.io/matemagik/';
  Object.assign(c, { apkUrl: '', versionUrl: '', webVersion: '', adminEmails: [], contactEmail: '' }, id === 'm2' ? { primaryUrl: m + 'rendah/', premiumUrl: m + 'rendah/index.html#/premium', liveUrl: '../../main/talian.html#/live', joinUrl: '../../main/talian.html#/sertai' } : { secondaryUrl: m + 'menengah/' });
  fs.writeFileSync(path.join(out, 'config.js'), `/* Dijana oleh tools/build.js daripada ${from}/config.js MateMagik */\nwindow.MM_CONFIG = ${JSON.stringify(c, null, 2)};\n`);
  let h = fs.readFileSync(path.join(src, 'index.html'), 'utf8').replace(KONGSI, '').replace(/\s*<meta (?:name="(?:claude:|twitter:)|property="og:)[^>]*>/g, '').replace(/\s*<link rel="manifest"[^>]*>/, '').replace(/\s*<script>\/\* Android app:[\s\S]*?<\/script>/, '');
  const tags = TAHAN + ['config.js', 'js/apps.js', 'js/topik.js', 'js/bm.js', 'js/mate.js', 'js/bar.js', 'js/suara-laman.js'].map((x) => `<script src="../../${x}"></script>`).join('') + `<script src="../../js/bridge.js" data-app="${id}"></script>`;
  h = h.replace(/<\/title>/, `</title>\n${tags}`).replace('</body>', SIAP).replace(/(<script src="js\/sync\.js"><\/script>)/, '$1\n  <script src="../../js/mate-app.js"></script>');
  if (!h.includes('mate-app.js') || /AndroidBridge/.test(h)) throw new Error('index.html MateMagik telah berubah: semak tools/build.js'); fs.writeFileSync(path.join(out, 'index.html'), h);
}
require('./snowy')(ONLY.length ? ONLY : undefined); require('./video-mate')(SRC, ONLY.length ? ONLY : undefined); require('./video-soalan')(ONLY.length ? ONLY : undefined); // Momo → Snowy
(async () => {
  const { chromium } = require('playwright'), TY = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };
  const srv = http.createServer((q, r) => { let p = decodeURIComponent(q.url.split('?')[0]); p = p.startsWith('/_mate/') ? path.join(MATE, p.slice(6)) : path.join(ROOT, p); if (p.endsWith('/')) p += 'index.html'; fs.readFile(p, (e, d) => { r.writeHead(e ? 404 : 200, { 'content-type': TY[path.extname(p)] || 'application/octet-stream' }); r.end(d || ''); }); }).listen(0);
  const at = `http://localhost:${srv.address().port}`, b = await chromium.launch(), T = {};
  const old = path.join(ROOT, 'js/topik.js'); if (!fs.existsSync(old)) fs.writeFileSync(old, 'window.BM_TOPIK = {};\n');
  const jobs = [...Object.keys(FROM).map((id) => [id, `/apps/${id}/`]), ...(MATE ? [['mm', '/_mate/rendah/'], ['m2', '/_mate/menengah/']] : [])].filter(([id]) => want(id));
  await Promise.all(jobs.map(async ([id, url]) => {
    const c = await b.newContext(), p = await c.newPage(); p.on('pageerror', (e) => console.log(id, 'RALAT', e.message)); await p.route(/^https:/, (r) => r.abort()); await p.route(/js\/(bridge|bm)\.js/, (r) => r.abort());
    await p.goto(at + url); T[id] = await p.evaluate((id) => {
      const E = (n) => { try { return (0, eval)(n); } catch (e) { return undefined; } }, o = {}, two = (s) => { const [a, b] = String(s).split('|'); return [a, b || a]; };
      const setL = window.setLang, title = (u) => { if (u.raw && u.raw.n) return two(u.raw.n); return two(u.title); };
      const C = E('CURRICULUM');
      if (['bm', 'en', 'sn', 'sj', 'rb', 'mz', 'b2', 'e2', 's2', 'g2', 'r2', 'z2', 'mm'].includes(id)) for (const t in C) for (const u of C[t].units) { let n = title(u); if (id === 's2' || id === 'sj') { const x = (window.SJE[t] || []).find((v) => v.id === u.id); n = [n[0], x ? x.title : u.id === 'kbat' ? 'HOTS Challenge' : n[1]]; } if (id === 'mm') { const s = (l) => { window.setLang ? window.setLang(l) : 0; const x = window.CURRICULUM[t].units.find((v) => v.id === u.id); return String(x.title); }; if (window.setLang) { const a = s('ms'), e = s('en'); s('ms'); n = [a, e]; } } o[`${t}-${u.id}`] = [...n, +t === 7 ? 1 : +t]; }
      else if (id === 'ta') COURSE.UNITS.forEach((u) => { o[u.id] = [u.ms, u.en, 0]; });
      else if (id === 'ar') SOAL.UNITS.forEach((u) => { o[u.id] = [u.ms, u.en, 0]; });
      else if (id === 'zh') LESSONS.forEach((u) => { o[u.id] = [u.ms, u.en, 0]; });
      else if (id === 'de') COURSE.units.forEach((u) => { o[u.id] = [...u.title, 0]; });
      else if (id === 'ja') { const g = () => COURSE.units.map((u) => u.title); setLang('ms'); const m = g(); setLang('en'); const e = g(); COURSE.units.forEach((u, i) => { o[u.id] = [m[i], e[i], 0]; }); }
      else if (id === 'bi' || id === 'n2') BABS.forEach((u) => { o[u.key] = [...two(u.t), u.f]; });
      else if (id === 'fz') FZ.CH.forEach((u) => { o[u.id] = [...two(u.t), +u.id[0]]; });
      else if (id === 'km') BAB.forEach((u) => { o[u.id] = [...two(u.t), u.f]; });
      else if (id === 'am') App.chapters.forEach((u) => { o[u.id] = [...u.t, u.f, u.gens.map((g) => g.id)]; });
      else if (id === 'ak') Object.values(AM.bab).forEach((u) => { o[u.id] = [...two(u.t), u.f, (AM.drills || []).filter((d) => d.bab === u.id).map((d) => d.id)]; });
      else if (id === 'm2') for (const f in MM.forms) MM.forms[f].forEach((u) => { o[u.key] = [...(Array.isArray(u.t) ? u.t : Array.isArray(u.title) ? u.title : two(typeof u.title === 'string' ? u.title : u.ms || u.t || u.key)), +f]; });
      return o;
    }, id).catch((e) => { console.log(id, 'GAGAL', e.message.split('\n')[0]); return null; }); await c.close();
  }));
  await b.close(); srv.close();
  const prev = {}; try { new Function('window', fs.readFileSync(old, 'utf8'))(prev); } catch (e) { /* */ }
  const all = {}; for (const id of [...Object.keys(FROM), 'mm', 'm2']) all[id] = T[id] || (prev.BM_TOPIK || {})[id] || {};
  fs.writeFileSync(old, '/* Dijana oleh tools/build.js: { app: { topik: [BM, EN, Tahun/Tingkatan (0 = semua), butiran] } } */\nwindow.BM_TOPIK = {\n' + Object.entries(all).map(([k, v]) => `${k}: ${JSON.stringify(v)}`).join(',\n') + '\n};\n');
  for (const k in all) { const v = Object.entries(all[k]); console.log(k, v.length, JSON.stringify(v[0]), JSON.stringify((v[v.length - 1] || []))); }
})();
