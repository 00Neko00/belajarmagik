/* Kumpul fakta daripada nota setiap app untuk "Tanya Snowy": js/snowy-tahu-r.json (rendah) dan js/snowy-tahu-m.json (menengah).
   Guna: node tools/snowy-tahu.js   (perlu playwright). Jalankan selepas tools/build.js.
   { app: { t: { "<topik>": [[BM, EN], ...] }, g: [[istilah BM, istilah EN, maksud BM, maksud EN, topik], ...] } }. EN kosong jika app itu satu bahasa. */
const fs = require('fs'), path = require('path'), http = require('http'), ROOT = path.join(__dirname, '..');
const R = ['mm', 'bm', 'en', 'sn', 'sj', 'rb', 'mz'], M = ['b2', 'e2', 'n2', 's2', 'g2', 'am', 'fz', 'km', 'bi', 'ak', 'r2', 'z2'];
function kumpul({ id, topik }) {
  const E = (n) => { try { return (0, eval)(n); } catch (e) { return undefined; } };
  const bersih = (h) => { const d = document.createElement('template'); d.innerHTML = String(h == null ? '' : h).replace(/<br\s*\/?>/g, ' ').replace(/\*\*/g, ''); d.content.querySelectorAll('svg,script,style,button,annotation').forEach((x) => x.remove()); return d.content.textContent.replace(/\s+/g, ' ').trim(); };
  const dua = (s) => { s = String(s == null ? '' : s); const i = s.indexOf('|'); return i < 0 ? [bersih(s), ''] : [bersih(s.slice(0, i)), bersih(s.slice(i + 1))]; };
  const t = {}, g = [], nampak = new Set(), kunci = (k) => (topik.includes(k) ? k : topik.find((x) => x.replace(/\W/g, '') === String(k).replace(/\W/g, '')) || '');
  const fakta = (k, s) => { k = kunci(k); const f = dua(s); if (!k || f[0].length < 15 || f[0].length > 260 || /snowy|momo|giliran kamu|your turn|^(hai|hello|hi)\b|selamat datang|welcome|jom kita|let.s (go|start)/i.test(f[0] + f[1])) return; (t[k] = t[k] || []).push(f); };
  const istilah = (a, b, k) => { const [x, y] = dua(a), [m, n] = dua(b), z = (x + '#' + m).toLowerCase(); if (x.length < 2 || x.length > 45 || m.length < 4 || m.length > 220 || nampak.has(z) || /^[\d\W]+$/.test(m)) return; nampak.add(z); g.push([x, y, m, n, kunci(k)]); };
  // nota app yang berkongsi enjin: isi penting (p) dan jadual istilah (T)
  const C = E('CURRICULUM'); if (C) for (const y in C) for (const u of (C[y] && C[y].units) || []) { const r = u.raw || u, k = `${y}-${u.id}`; if (Array.isArray(r.p)) r.p.forEach((s) => typeof s === 'string' && fakta(k, s)); (Array.isArray(r.T) ? r.T : []).forEach((T) => (T.rows || []).forEach((w) => { if (/maksud|erti|istilah|mean|term|apakah itu|what is/i.test((T.q || '') + (T.h || ''))) istilah(w[0], w[1], k); })); }
  // kad Snowy (rendah) dan skrip video (menengah)
  const I = window.MOMO_ISI || {}; for (const y in I) for (const u in I[y]) I[y][u].forEach((c) => fakta(`${y}-${u}`, c[0]));
  const P = window.PELBAGAI && window.PELBAGAI.isi; if (P) for (const k in P) (P[k].v || []).forEach((c) => fakta(k, c[0]));
  // kad Snowy bagi app yang menyimpannya sebagai fungsi (Bahasa Melayu, English, MateMagik)
  if (typeof window.KIDS === 'function') topik.filter((k) => !t[k]).forEach((k) => { const [y, ...r] = k.split('-'); try { window.KIDS(+y, r.join('-')).forEach((c) => typeof c.say === 'string' && fakta(k, c.say.replace(/<small[\s\S]*?<\/small>/g, ' '))); } catch (e) { /* */ } });
  // takrif dalam nota Fizik
  if (id === 'fz') { const FZ = E('FZ'), x = {}; ['ms', 'en'].forEach((l) => { FZ.LANG.set(l); FZ.CH.forEach((c) => c.subs.forEach((s, i) => { let h = ''; try { h = s.b(); } catch (e) { /* */ } const d = document.createElement('div'); d.innerHTML = h; d.querySelectorAll('.defs > div').forEach((e, j) => { const q = (x[`${c.id}#${i}#${j}`] = x[`${c.id}#${i}#${j}`] || {}); q[l] = [bersih(e.querySelector('dt').innerHTML), bersih(e.querySelector('dd').innerHTML)]; }); })); }); for (const k in x) if (x[k].ms && x[k].en) istilah(x[k].ms[0] + '|' + x[k].en[0], x[k].ms[1] + '|' + x[k].en[1], k.split('#')[0]); }
  // kamus yang ada maksud
  const K = window.KAMUS, KE = window.KAMUS_EN || {};
  if (['s2', 'sj', 'g2'].includes(id) && Array.isArray(K)) K.forEach((w) => istilah(`${w[0]}|${w[1]}`, KE[w[0]] ? `${w[2]}|${KE[w[0]]}` : w[2], `${w[3]}-${w[4]}`));
  return { t, g, k: Array.isArray(K) ? typeof K[0] : typeof K };
}
/* Kamus Bahasa Melayu dan English: dibaca terus daripada baris perkataan|golongan|maksud|contoh */
const baris = (f) => [...fs.readFileSync(path.join(ROOT, f), 'utf8').matchAll(/^([^|\n`]{2,40})\|(n|k|a|t|b|noun|verb|adjective|adverb|connector|preposition|pronoun|phrase)\|([^|\n]{4,200})\|([^|\n]*)/gm)].map((m) => [m[1], '', m[3], '', '', m[4]]);
const suku = (f) => [...fs.readFileSync(path.join(ROOT, f), 'utf8').matchAll(/^([^|\n`]{2,40})\|[^|\n]+\|(?:noun|verb|adjective|adverb|connector|phrase)\|([^|\n]{4,200})\|([^|\n]*)/gm)].map((m) => [m[1], '', m[2], '', '', m[3]]);
(async () => {
  const { chromium } = require('playwright'), TY = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };
  const srv = http.createServer((q, r) => { let p = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (p.endsWith('/')) p += 'index.html'; fs.readFile(p, (e, d) => { r.writeHead(e ? 404 : 200, { 'content-type': TY[path.extname(p)] || 'application/octet-stream' }); r.end(d || ''); }); }).listen(0);
  const w = {}; new Function('window', fs.readFileSync(path.join(ROOT, 'js/topik.js'), 'utf8'))(w); const b = await chromium.launch(), H = {};
  for (const id of [...R, ...M]) {
    const c = await b.newContext(), p = await c.newPage(); await p.route(/^https:/, (r) => r.abort()); await p.route(/js\/(bridge|bm)\.js/, (r) => r.abort());
    await p.goto(`http://localhost:${srv.address().port}/apps/${id}/`); H[id] = await p.evaluate(kumpul, { id, topik: Object.keys(w.BM_TOPIK[id] || {}) }); await c.close();
  }
  await b.close(); srv.close();
  H.bm.g.push(...baris('apps/bm/js/kamus.js')); H.b2.g.push(...baris('apps/b2/js/kamus.js')); H.en.g.push(...baris('apps/en/js/dictionary.js'), ...baris('apps/e2/js/dictbase.js')); H.e2.g.push(...suku('apps/e2/js/dictionary.js'), ...baris('apps/e2/js/dictbase.js'));
  for (const [n, l] of [['r', R], ['m', M]]) { const o = Object.fromEntries(l.map((i) => { console.log(i, 'topik', Object.keys(H[i].t).length, '/', Object.keys(w.BM_TOPIK[i]).length, 'fakta', Object.values(H[i].t).flat().length, 'istilah', H[i].g.length); return [i, { t: H[i].t, g: H[i].g }]; })), f = path.join(ROOT, `js/snowy-tahu-${n}.json`); fs.writeFileSync(f, JSON.stringify(o)); console.log(f, Math.round(fs.statSync(f).size / 1024) + ' KB'); }
})();
