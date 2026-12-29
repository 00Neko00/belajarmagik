/* Kumpul soalan objektif daripada penjana setiap app ke soalan/<app>-<tahun>-<ms|en>.json, untuk permainan bersama.
   Guna: node tools/soalan.js <folder matemagik> [id,id]   (perlu playwright)
   Setiap fail: { "<topik>": [[soalan, [jawapan betul, salah, salah, ...], sebab], ...] }. Tahun 0 = semua peringkat (bahasa ketiga).
   soalan/senarai.json: { app: { tahun: 1 (satu bahasa sahaja, fail ms) | 2 (ms dan en) } }.
   Soalan yang perlu gambar, audio, jadual besar atau petikan panjang ditinggalkan, kerana ia tidak muat dalam permainan. */
const fs = require('fs'), path = require('path'), http = require('http');
const ROOT = path.join(__dirname, '..'), OUT = path.join(ROOT, 'soalan'), MATE = process.argv[2] || '';
const ONLY = (process.argv[3] || '').split(',').filter(Boolean), PER = 16;
// Subjek satu bahasa: sumber tunggal ialah SATU_BAHASA dalam js/apps.js
const SATU = (0, eval)('(' + /SATU_BAHASA = (\{[^}]*\})/.exec(fs.readFileSync(path.join(ROOT, 'js/apps.js'), 'utf8'))[1] + ')');
const APPS = fs.readdirSync(path.join(ROOT, 'apps')).filter((x) => fs.existsSync(path.join(ROOT, 'apps', x, 'index.html')));

// Dijalankan dalam halaman app. Memulangkan { tahun: { topik: [[q, [betul, ...salah], sebab]] } }
function kumpul({ id, lang, PER }) {
  const E = (n) => { try { return (0, eval)(n); } catch (e) { return undefined; } }, en = lang === 'en';
  const two = (s) => { s = String(s == null ? '' : s); const i = s.indexOf('|'); return i < 0 ? s : en ? s.slice(i + 1) : s.slice(0, i); };
  if (typeof window.setLang === 'function') window.setLang(lang);
  if (id === 'am') E('App').lang = lang;

  // ---- bersihkan HTML: hanya tag dan kelas yang diperlukan ----
  const OK = new Set('B STRONG I EM U SUB SUP BR P DIV SPAN'.split(' ')), MATH = new Set('math mrow mi mn mo mfrac msqrt mroot msup msub msubsup mtext mspace mover munder munderover mtable mtr mtd mstyle'.split(' '));
  const NO = 'svg,img,canvas,audio,video,table,input,select,textarea,details,.petikan,.passage', KL = { fr: 'fr', ov: 'ov', blank: 'bl', gapbox: 'bl' };
  const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const frac = (s) => (id === 'mm' || id === 'm2' ? s.replace(/(−?\d+(?:\.\d+)?)\/(\d+)(?![\d.]*\s*(?:j|s|h|jam)\b)/g, '<span class="fr"><span>$1</span><span>$2</span></span>') : s);
  function clean(h) {
    const d = document.createElement('template'); d.innerHTML = String(h == null ? '' : h);
    if (d.content.querySelector(NO)) return null;
    d.content.querySelectorAll('button,script,style,annotation').forEach((x) => x.remove());
    const walk = (n) => {
      if (n.nodeType === 3) return frac(esc(n.data.replace(/\s+/g, ' ')));
      if (n.nodeType !== 1) return '';
      const kids = [...n.childNodes].map(walk).join('');
      if (n.namespaceURI.includes('MathML')) { const t = n.localName; if (!MATH.has(t)) return kids; const a = ['display', 'stretchy', 'fence', 'mathvariant', 'linethickness', 'displaystyle'].map((k) => (n.hasAttribute(k) ? ` ${k}="${n.getAttribute(k)}"` : '')).join(''); return `<${t}${a}>${kids}</${t}>`; }
      if (n.classList.contains('mat')) return `<math><mrow><mo>(</mo><mtable>${[...n.children].map((r) => `<mtr>${[...r.children].map((x) => { const v = esc(x.textContent.trim()); return `<mtd><mrow>${v[0] === '−' ? `<mo>−</mo><mn>${v.slice(1)}</mn>` : `<mn>${v}</mn>`}</mrow></mtd>`; }).join('')}</mtr>`).join('')}</mtable><mo>)</mo></mrow></math>`; // matriks Matematik menengah
      if (/^(LI|TR|H[1-6])$/.test(n.tagName)) return kids + (n.nextElementSibling ? '<br>' : ''); // baris senarai tidak bercantum
      if (!OK.has(n.tagName)) return kids;
      const t = n.tagName.toLowerCase(); if (t === 'br') return '<br>';
      const c = [...n.classList].map((x) => KL[x]).find(Boolean), l = n.getAttribute('lang');
      if (t === 'span' && !c && !l && !n.parentNode.classList?.contains('fr')) return kids + (n.nextSibling && n.nextSibling.nodeType === 1 ? (n.parentNode.classList?.contains('kepingan') ? ' / ' : ' ') : '');
      if (l && n.nextSibling && n.nextSibling.nodeType === 1) n.after(' ');
      if (!kids.trim() && !c) return '';
      return `<${t}${c ? ` class="${c}"` : ''}${l && /^[a-zA-Z-]{2,7}$/.test(l) ? ` lang="${l}"${l === 'ar' ? ' dir="rtl"' : ''}` : ''}>${kids}</${t}>`;
    };
    return [...d.content.childNodes].map(walk).join('').replace(/\s+/g, ' ').trim();
  }
  const plain = (h) => { const d = document.createElement('template'); d.innerHTML = h; return d.content.textContent.replace(/\s+/g, ' ').trim(); };

  const out = {}, seen = {};
  /** o: pilihan, a: indeks jawapan. Pulang true jika soalan diterima. */
  function add(lv, topic, q, o, a, why) {
    const T = ((out[lv] = out[lv] || {})[topic] = out[lv][topic] || []); if (T.length >= PER) return false;
    q = clean(q); if (!q) return false; const pq = plain(q); if (pq.length < 2 || pq.length > 300) return false;
    if (/dengar|listen|rajah|diagram|gambar di|picture|jadual di|table (above|below)|graf di|graph (above|below)/i.test(pq)) return false;
    o = o.map(clean); if (o.length < 3 || o.some((x) => !x)) return false;
    const po = o.map((x) => x.replace(/ (lang|dir)="[^"]*"/g, '')); if (new Set(po).size !== o.length || o.some((x) => plain(x).length > 110)) return false;
    const key = q + '#' + o[a], S = (seen[lv + topic] = seen[lv + topic] || new Set()); if (S.has(key)) return false; S.add(key);
    let w = (Array.isArray(why) ? why : [why]).filter(Boolean).map(clean).filter(Boolean); while (w.length > 1 && w.join('').length > 700) w.pop(); if (w.join('').length > 900) w = [];
    T.push([q, [o[a], ...o.filter((_, i) => i !== a)], w.join('<br>')]); return true;
  }
  const addQ = (lv, topic, q) => q && !q.fig && !q.passage && add(lv, topic, q.q, q.choices, q.choices.indexOf(q.answer), q.steps);
  const spin = (n, f) => { for (let i = 0; i < n; i++) { try { f(i); } catch (e) { /* penjana ini tidak sesuai */ } } };
  const full = (lv, t) => ((out[lv] || {})[t] || []).length >= PER;
  const ENG = E('ENGINE'), CUR = E('CURRICULUM');

  if (['bm', 'en', 'e2', 'mm'].includes(id)) {
    for (const t in CUR) for (const u of CUR[t].units) { if (+t > 6) continue; spin(PER * 8, (i) => { if (full(t, u.id)) return; const g = u.gens[i % u.gens.length]; addQ(t, u.id, ENG.G[g[0]](g[1])); }); }
  } else if (['sn', 'rb', 'mz', 'r2', 'z2'].includes(id)) {
    for (const t in CUR) if (+t < 7) for (const u of CUR[t].units) for (let k = 0; k < 4 && !full(t, u.id); k++) spin(1, () => ENG.drawer([u]).set(PER * 2, { share: 0.2, subj: false }).forEach((q) => addQ(t, u.id, q)));
  } else if (['sj', 'b2', 's2', 'g2'].includes(id)) {
    for (const t in CUR) for (const u of CUR[t].units) for (let k = 0; k < 3 && !full(t, u.id); k++) spin(1, () => ENG.build(isNaN(t) ? t : +t, [u.id], PER * 3, { kbatShare: 0.2 }).forEach((q) => addQ(t, u.id, q)));
  } else if (id === 'm2') {
    const MM = E('MM'); for (const f in MM.forms) for (const c of MM.forms[f]) spin(PER * 6, (i) => { if (!full(f, c.id)) addQ(f, c.id, c.gens[i % c.gens.length][0]()); });
  } else if (id === 'fz') {
    const FZ = E('FZ'); FZ.LANG.set(lang);
    for (const c of FZ.CH) { const g = FZ.GENS.filter((x) => x.ch === c.id), m = FZ.MCQ.filter((x) => x.ch === c.id); m.slice(0, 10).forEach((x) => spin(1, () => addQ(c.id[0], c.id, FZ.buildM(x)))); if (g.length) spin(PER * 3, (i) => addQ(c.id[0], c.id, FZ.build(g[i % g.length]))); m.slice(10).forEach((x) => spin(1, () => addQ(c.id[0], c.id, FZ.buildM(x)))); }
  } else if (id === 'km') {
    const f = (s) => E('Chem').fmt(s), G = E('GENS');
    for (const b of E('BAB')) { b.q.slice(0, 12).forEach((x) => spin(1, () => add(b.f, b.id, f(x[1]), x[2].map(f), 0, f(x[3])))); const g = G.forCh(b.id); if (g.length) spin(8, (i) => { const x = G.make(g[i % g.length]); add(b.f, b.id, f(x.q), x.o.map(f), 0, f(x.ex)); }); b.q.slice(12).forEach((x) => spin(1, () => add(b.f, b.id, f(x[1]), x[2].map(f), 0, f(x[3])))); }
  } else if (id === 'ak') {
    const AM = E('AM'); for (const b of Object.values(AM.bab)) for (let k = 0; k < 3; k++) AM.soalan.set([b.id], PER * 2, 'bmk' + k).forEach((x) => add(b.f, b.id, two(x.q), x.o.map(two), x.a, two(x.w)));
  } else if (id === 'bi' || id === 'n2') {
    for (const b of E('BABS')) b.q.forEach((x) => add(b.f, b.key, two(x[0]), x.slice(1, 5).map(two), 0, two(x[5])));
  } else if (id === 'am') {
    const App = E('App'), K = E('katex'), sg = (s) => String(s).replace(/−/g, '-');
    const tex = (s) => String(s).replace(/\$\$?([^$]+)\$\$?/g, (_, t) => K.renderToString(t, { output: 'mathml', throwOnError: true, strict: false }));
    for (const c of App.chapters) spin(PER * 6, (i) => {
      if (full(c.f, c.id)) return; const q = App.make(c.gens[i % c.gens.length], 'bmk' + i); if (q.parts.length !== 1 || q.fig || q.parts[0].f.length !== 1) return;
      const p = q.parts[0], f = p.f[0], show = (v) => (f.p ? `$${sg(f.p)}$` : '') + (f.pre || '') + (typeof v === 'number' ? `$${v}$` : v) + (f.u || f.suf ? ' ' + (f.u || f.suf) : '');
      const stem = [q.q, p.q].filter(Boolean).join(' '), why = (p.s || []).filter(Boolean).map((x) => tex(Array.isArray(x) ? x.join(' ') : x));
      if (f.t === 'mc') { add(c.f, c.id, tex(stem), f.o.map((x) => tex(x)), f.v, why); return; }
      if (f.t !== 'num' || !isFinite(f.v)) return;
      const int = Math.abs(f.v - Math.round(f.v)) < 1e-9, v = f.v; let o;
      if (int) { const n = Math.round(v), d = Math.abs(n) > 20 ? Math.max(2, Math.round(Math.abs(n) * 0.1)) : 1; o = [n, ...[-n, n + d, n - d, 2 * n].sort(() => Math.random() - 0.5).filter((x) => x !== n)]; } else {
        let r = null; for (let k = 2; k <= (f.strict ? 1000 : 60) && !r; k++) if (Math.abs(v * k - Math.round(v * k)) < 1e-9) r = [Math.round(v * k), k];
        const F = (a, b) => { const g = (x, y) => (y ? g(y, x % y) : Math.abs(x)), h = g(a, b); a /= h; b /= h; if (b < 0) { a = -a; b = -b; } return b === 1 ? String(a) : `${a < 0 ? '-' : ''}\\frac{${Math.abs(a)}}{${b}}`; };
        o = r && r[1] !== 10 && (f.strict || r[1] < 41) && !/tempat perpuluhan|decimal place/i.test(plain(stem)) ? [F(r[0], r[1]), F(r[1], r[0]), F(r[0] + 1, r[1]), F(r[0] + r[1], r[1])] : [v, v * 1.1 + 0.01, v * 0.85, v * 1.3 + 0.07].map((x) => x.toFixed(f.dp || (Math.abs(v) < 1 ? 4 : 2)));
      }
      o = [...new Set(o.map(String))].slice(0, 4); add(c.f, c.id, tex(stem), o.map((x) => tex(`${f.p ? `$${sg(f.p)}` : '$'}${x}$${f.u ? ' ' + f.u : ''}`)), 0, why);
    });
  } else if (id === 'de') {
    const X = E('ENGINE'); for (const u of E('COURSE').units) for (let k = 0; k < 6 && !full(0, u.id); k++) spin(1, () => X.set([u], 12).forEach((q) => { if (q.kind !== 'listen' && q.opts) add(0, u.id, q.ask().replace(/class="pron"/g, 'hidden'), q.opts.map((o) => `<span${o.de ? ' lang="de"' : ''}>${o.text()}</span>`), q.opts.findIndex((o) => o.ok), q.why && q.why()); }));
  } else if (id === 'ja') {
    for (const u of E('COURSE').units) for (let k = 0; k < 6 && !full(0, u.id); k++) spin(1, () => ENG.set([u], 12).forEach((q) => { if (q.opts && q.view && !q.audio) add(0, u.id, q.q(), q.opts.map((o) => q.view(o)), q.a, q.why && q.why()); }));
  } else if (id === 'ar') {
    const S = E('SOAL'), i = en ? 1 : 0, tk = (x) => (x.a ? `<b lang="ar">${x.a}</b>` : x.m ? `<b lang="ar">${x.m}</b>` : x.r ? x.r[i] || x.r : x.t ? (x.p ? x.p + ' ' : '') + x.t[i] : x.p || '');
    for (const u of S.UNITS) for (let k = 0; k < 5 && !full(0, u.id); k++) spin(1, () => S.set(u, 14, false).forEach((q) => { if (q.k === 'mc') add(0, u.id, `<p>${q.ask[i]}</p><div>${q.q.map(tk).join(' ')}</div>`, q.c.map(tk), q.ok, (q.why || []).map((w) => [w.a || w.m ? `<b lang="ar">${w.a || w.m}</b>` : '', w.r ? w.r[i] : '', w.t ? w.t[i] : ''].filter(Boolean).join(' = '))); }));
  } else {
    // Tamil dan Mandarin: bina soalan maksud daripada senarai perkataan dan ayat
    const sh = (a) => a.map((x) => [Math.random(), x]).sort((x, y) => x[0] - y[0]).map((x) => x[1]), M = (x) => (en ? x.en : x.ms), L = (a, b) => (en ? b : a), W = E('WORDS'), zh = id === 'zh';
    const units = zh ? E('LESSONS').map((l) => ({ id: l.id, w: l.w.split(' ').map((z) => W[z]).map((w) => ({ s: w.z, r: w.p, ms: w.ms, en: w.en, k: w.ms })), s: l.s.map((s) => ({ s: s[0].replace(/ /g, ''), r: '', ms: s[1], en: s[2] })) }))
      : E('COURSE').UNITS.map((u) => { const m = (t) => u.items.filter((x) => x.type === t).map((x) => ({ s: x.ta, r: x.ro, ms: x.ms, en: x.en })); return { id: u.id, w: m('word'), s: m('sent'), l: m('letter').concat(m('syll')) }; });
    const all = units.flatMap((u) => u.w), alls = units.flatMap((u) => u.s), hs = (x) => `<b lang="${zh ? 'zh-Hans' : 'ta'}">${x.s}</b>`;
    const bits = (s) => s.toLowerCase().replace(/\(.*?\)/g, '').split(/[,;/]/).map((x) => x.trim()).filter(Boolean), clash = (a, b) => a.s === b.s || (a.r && a.r === b.r) || bits(a.ms).some((x) => bits(b.ms).includes(x)) || bits(a.en).some((x) => bits(b.en).includes(x));
    const wrong = (w, p, q) => { const o = []; for (const x of [...sh(p), ...sh(q)]) { if (o.length === 3) break; if (![w, ...o].some((y) => clash(x, y))) o.push(x); } return o; };
    for (const u of units) {
      const Q = [];
      for (const w of u.w) { if (bits(w.ms).length === 0 || /[?…]/.test(w.ms)) continue; const o = [w, ...wrong(w, u.w, all)], y = `${hs(w)}${w.r ? ` (${w.r})` : ''} = ${M(w)}`; Q.push([`<p>${L('Apakah maksudnya?', 'What does it mean?')}</p><div>${hs(w)}${w.r ? ` <i>${w.r}</i>` : ''}</div>`, o.map(M), y], [`<p>${zh ? L('Pilih perkataan Mandarin', 'Choose the Mandarin word') : L('Pilih perkataan Tamil', 'Choose the Tamil word')}</p><div><b>${M(w)}</b></div>`, o.map((x) => hs(x) + (x.r ? ` ${x.r}` : '')), y]); }
      for (const s of u.s) { const o = [s, ...wrong(s, u.s, alls)]; Q.push([`<p>${L('Apakah maksud ayat ini?', 'What does this sentence mean?')}</p><div>${hs(s)}</div>`, o.map(M), `${hs(s)} = ${M(s)}`]); }
      for (const s of u.l || []) { const o = [s, ...wrong(s, u.l, [])]; Q.push([`<p>${L('Bagaimana huruf ini dibaca?', 'How is this letter read?')}</p><div>${hs(s)}</div>`, o.map((x) => x.r), `${hs(s)} = ${s.r}`]); }
      sh(Q).forEach((q) => add(0, u.id, q[0], q[1], 0, q[2]));
    }
  }
  for (const lv in out) { for (const t in out[lv]) if (out[lv][t].length < 3) delete out[lv][t]; if (!Object.keys(out[lv]).length) delete out[lv]; }
  return out;
}

(async () => {
  const { chromium } = require('playwright'), TY = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };
  const srv = http.createServer((q, r) => { let p = decodeURIComponent(q.url.split('?')[0]); p = p.startsWith('/_mate/') ? path.join(MATE, p.slice(6)) : path.join(ROOT, p); if (p.endsWith('/')) p += 'index.html'; fs.readFile(p, (e, d) => { r.writeHead(e ? 404 : 200, { 'content-type': TY[path.extname(p)] || 'application/octet-stream' }); r.end(d || ''); }); }).listen(0);
  const at = `http://localhost:${srv.address().port}`, b = await chromium.launch(), R = {};
  const jobs = [...APPS.map((id) => [id, `/apps/${id}/`]), ...(MATE ? [['mm', '/_mate/rendah/'], ['m2', '/_mate/menengah/']] : [])].filter(([id]) => !ONLY.length || ONLY.includes(id)).flatMap(([id, u]) => ['ms', 'en'].map((l) => [id, u, l]));
  const work = async () => { for (let j; (j = jobs.shift());) {
    const [id, url, lang] = j, c = await b.newContext(), p = await c.newPage();
    await c.addInitScript((l) => { for (const k of ['am', 'mm', 'sm', 'sj', 'rk', 'rt', 'mz', 'zm', 'z2', 'sjm', 'gm', 'arm', 'bio', 'dm', 'fz', 'jp', 'km', 'snm', 'mdr', 'tm']) localStorage.setItem(k + '_lang', l); }, lang);
    await p.route(/^https:/, (r) => r.abort()); await p.route(/js\/(bridge|bm)\.js/, (r) => r.abort());
    await p.goto(at + url); (R[id] = R[id] || {})[lang] = await p.evaluate(kumpul, { id, lang, PER }).catch((e) => { console.log(id, lang, 'GAGAL', e.message.split('\n').slice(0, 2).join(' ')); process.exitCode = 1; return {}; }); await c.close();
  } };
  await Promise.all([1, 2, 3, 4].map(work)); await b.close(); srv.close();
  fs.mkdirSync(OUT, { recursive: true }); const LF = path.join(OUT, 'senarai.json'); let S = {}; try { S = JSON.parse(fs.readFileSync(LF, 'utf8')); } catch (e) { /* baharu */ }
  for (const id of Object.keys(R).sort()) {
    for (const f of fs.readdirSync(OUT)) if (f.startsWith(id + '-')) fs.rmSync(path.join(OUT, f));
    S[id] = {}; const { ms, en } = R[id], mono = !!SATU[id]; let n = 0, k = 0;
    for (const lv in ms) { const two = !mono && en[lv] ? 2 : 1; S[id][lv] = two; for (const [l, d] of [['ms', ms], ['en', en]].slice(0, two)) { const s = JSON.stringify(d[lv]); k += s.length; fs.writeFileSync(path.join(OUT, `${id}-${lv}-${l}.json`), s); } n += Object.values(ms[lv]).reduce((a, x) => a + x.length, 0); }
    console.log(id, 'tahap', Object.keys(ms).join(''), 'topik', Object.values(ms).reduce((a, x) => a + Object.keys(x).length, 0), 'soalan', n, Math.round(k / 1024) + ' KB');
  }
  fs.writeFileSync(LF, JSON.stringify(S));
})();
