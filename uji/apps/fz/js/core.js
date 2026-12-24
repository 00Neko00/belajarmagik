/* FizikMagik: bahasa, nombor, soalan, SVG. Semua teks ditulis "Bahasa Melayu|English" dan dipilih oleh t(). */
(function () {
  let lang = 'ms';
  try { lang = localStorage.getItem('fz_lang') || 'ms'; } catch (e) { /* storan disekat */ }
  const setHtmlLang = () => { document.documentElement.lang = lang; };
  const t = (s) => { if (typeof s !== 'string' || s.indexOf('|') < 0) return s; return s.split('|')[lang === 'en' ? 1 : 0]; };
  const LANG = { get: () => lang, set(l) { lang = l === 'en' ? 'en' : 'ms'; try { localStorage.setItem('fz_lang', lang); } catch (e) { /* */ } setHtmlLang(); } };
  setHtmlLang();

  // ---------- rawak berbenih ----------
  let rnd = Math.random;
  const hash = (s) => { let h = 1779033703 ^ s.length; for (let i = 0; i < s.length; i++) { h = Math.imul(h ^ s.charCodeAt(i), 3432918353); h = (h << 13) | (h >>> 19); } return h >>> 0; };
  const mulberry = (a) => () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let x = Math.imul(a ^ (a >>> 15), 1 | a); x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return ((x ^ (x >>> 14)) >>> 0) / 4294967296; };
  const R = {
    seed(s) { rnd = s == null ? Math.random : mulberry(hash(String(s))); },
    r: () => rnd(),
    int: (a, b) => Math.floor(rnd() * (b - a + 1)) + a,
    step: (a, b, s) => +(a + s * Math.floor(rnd() * (Math.round((b - a) / s) + 1))).toFixed(6),
    pick: (a) => a[Math.floor(rnd() * a.length)],
    shuffle(a) { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; },
  };

  // ---------- nombor: tepat jika pendek, jika tidak 3 angka bererti ----------
  const MINUS = '−';
  const group = (s) => { const [i, d] = s.split('.'); return (i.length > 4 ? i.replace(/\B(?=(\d{3})+(?!\d))/g, ' ') : i) + (d ? '.' + d : ''); };
  function n(x) {
    if (typeof x !== 'number') return x;
    if (x === 0 || Math.abs(x) < 1e-60) return '0';
    const neg = x < 0 ? MINUS : '', a = Math.abs(x);
    const p4 = +a.toPrecision(4), v = Math.abs(p4 - a) < 1e-9 * a ? p4 : +a.toPrecision(3);
    if (a >= 1e5 || a < 1e-3) { let e = Math.floor(Math.log10(v) + 1e-12), m = +(v / 10 ** e).toPrecision(4); return `${neg}${m === 1 ? '1' : m} × 10<sup>${e < 0 ? MINUS : ''}${Math.abs(e)}</sup>`; }
    if (Math.abs(a - Math.round(a)) < 1e-9) return neg + group(String(Math.round(a)));
    return neg + group(String(v));
  }
  const unit = (u) => String(u || '').replace(/([A-Za-zΩ°])(-?)(\d)/g, (m, a, s, d) => `${a}<sup>${s ? MINUS : ''}${d}</sup>`);
  const q = (x, u) => `${n(x)}${u ? (u === '%' || u === '°' ? '' : ' ') + unit(u) : ''}`;
  const fr = (a, b) => `<span class="fr"><span>${a}</span><span>${b}</span></span>`;
  const rt = (x) => `√<span class="ov">${x}</span>`;
  const rad = (d) => (d * Math.PI) / 180, deg = (r) => (r * 180) / Math.PI;

  // ---------- bank soalan ----------
  const GENS = [], MCQ = [];
  /** penjana berangka: f() → { v: nilai diberi, q, a: jawapan (nombor), u: unit, d: jawapan salah lazim, s: langkah, fig } */
  const G = (id, ch, sub, f, o = {}) => GENS.push({ id, ch, sub, f, ...o });
  /** objektif konsep: pilihan pertama ialah jawapan */
  const M = (ch, sub, text, opts, why, o = {}) => MCQ.push({ id: `${ch}m${MCQ.length}`, ch, sub, text, opts, why, ...o });
  function build(g) {
    const z = g.f(), ans = q(z.a, z.u), seen = [z.a], out = [];
    const far = (x) => isFinite(x) && x !== 0 && seen.every((y) => Math.abs(x - y) > 0.04 * Math.max(Math.abs(x), Math.abs(y)));
    const add = (x) => { if (out.length < 3 && far(x) && q(x, z.u) !== ans) { seen.push(x); out.push(q(x, z.u)); } };
    (z.d || []).forEach(add); [2, 0.5, 1.5, 4, 0.25, 0.75, 3].forEach((k) => add(z.a * k));
    return { gid: g.id, ch: g.ch, sub: g.sub, kb: !!g.kb, q: t(z.q), fig: z.fig || '', choices: R.shuffle([ans, ...out]), answer: ans, num: z.a, unit: z.u, steps: z.s.map(t), v: z.v };
  }
  const buildM = (m) => ({ gid: m.id, ch: m.ch, sub: m.sub, kb: !!m.kb, q: t(m.text), fig: m.fig ? m.fig() : '', choices: R.shuffle(m.opts.map(t)), answer: t(m.opts[0]), steps: [t(m.why)] });
  /** set soalan: campuran berangka dan konsep, tanpa ulangan gid selagi boleh */
  function makeSet(chs, count, o = {}) {
    const by = chs.map((c) => { const g = o.type === 'm' ? [] : R.shuffle(GENS.filter((x) => x.ch === c && (!o.sub || x.sub === o.sub))), m = o.type === 'g' ? [] : R.shuffle(MCQ.filter((x) => x.ch === c && (!o.sub || x.sub === o.sub))); const mix = []; let i = 0, j = 0; while (i < g.length || j < m.length) { if (j < m.length) mix.push([1, m[j++]]); if (i < g.length) mix.push([0, g[i++]]); } return mix; });
    const out = [], keys = new Set(); let k = 0, guard = 0; const at = by.map(() => 0);
    while (out.length < count && guard++ < count * 40) {
      const b = k % by.length, list = by[b]; k++; if (!list.length) continue;
      const round = Math.floor(at[b] / list.length), [isM, item] = list[at[b]++ % list.length];
      if (isM && round > 0) continue;
      const z = isM ? buildM(item) : build(item), key = z.q + z.answer; if (keys.has(key)) continue; keys.add(key); out.push(z);
    }
    return o.keep ? out : R.shuffle(out);
  }

  // ---------- semak jawapan bertaip ----------
  function parseNum(s) {
    s = String(s).trim().replace(/[−–]/g, '-').replace(/,/g, '.').replace(/(\d) (?=\d{3}\b)/g, '$1');
    const m = s.match(/^[^\d.-]*(-?\d*\.?\d+)\s*(?:(?:[x×*]\s*10\s*\^?\s*\(?|e)\s*([+-]?\d+)\)?)?/i);
    return m ? parseFloat(m[1]) * 10 ** (m[2] ? +m[2] : 0) : NaN;
  }
  const near = (x, a) => isFinite(x) && Math.abs(x - a) <= Math.max(Math.abs(a) * 0.012, 1e-60);

  // ---------- SVG ----------
  const C = { ink: '#141a3a', mut: '#5a6386', pri: '#3b3bff', cy: '#00a3d9', red: '#e5383b', or: '#ff8a1f', gr: '#0f9d6b', vi: '#8a3ffc', lt: '#e3e7fb', wa: '#cfeaff', ye: '#ffd23f' };
  const r1 = (x) => Math.round(x * 10) / 10;
  const S = (w, h, body, label = '') => `<svg class="fig" viewBox="0 0 ${w} ${h}" style="max-width:${Math.round(w * 1.55)}px" role="img" aria-label="${String(t(label)).replace(/"/g, '&quot;')}">${body}</svg>`;
  const ln = (x1, y1, x2, y2, c = C.ink, w = 2, x = '') => `<line x1="${r1(x1)}" y1="${r1(y1)}" x2="${r1(x2)}" y2="${r1(y2)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${x}/>`;
  const DASH = 'stroke-dasharray="5 5"';
  const ar = (x1, y1, x2, y2, c = C.ink, w = 2.4, x = '') => { const L = Math.hypot(x2 - x1, y2 - y1); if (L < 1) return ''; const k = Math.min(9, L * 0.6), a = Math.atan2(y2 - y1, x2 - x1), p = (d) => `${r1(x2 - k * Math.cos(a + d))},${r1(y2 - k * Math.sin(a + d))}`; return ln(x1, y1, x2 - k * 0.7 * Math.cos(a), y2 - k * 0.7 * Math.sin(a), c, w, x) + `<polygon points="${r1(x2)},${r1(y2)} ${p(0.42)} ${p(-0.42)}" fill="${c}"/>`; };
  const tx = (x, y, s, o = {}) => `<text x="${r1(x)}" y="${r1(y)}" font-size="${o.s || 12}" text-anchor="${o.a || 'middle'}" fill="${o.c || C.ink}" font-weight="${o.b || 600}" ${o.i ? 'font-style="italic"' : ''} ${o.x || ''}>${t(s)}</text>`;
  const rc = (x, y, w, h, f = '#fff', st = C.ink, r = 4, sw = 2) => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(Math.max(0, w))}" height="${r1(Math.max(0, h))}" rx="${r}" fill="${f}" stroke="${st}" stroke-width="${sw}"/>`;
  const ci = (x, y, r, f = '#fff', st = C.ink, sw = 2) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(Math.max(0, r))}" fill="${f}" stroke="${st}" stroke-width="${sw}"/>`;
  const pa = (d, c = C.pri, w = 2.4, f = 'none', x = '') => `<path d="${d}" fill="${f}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${x}/>`;
  const curve = (pts) => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${r1(x)},${r1(y)}`).join('');
  /** graf: { x,y,w,h kotak; xm,ym maksimum; x0,y0 minimum; xl,yl label; lines:[{p|f,c,d}], xt,yt tanda } */
  function graph(o) {
    const { x = 38, y = 14, w = 180, h = 120, xm = 1, ym = 1, x0 = 0, y0 = 0 } = o;
    const X = (v) => x + ((v - x0) / (xm - x0)) * w, Y = (v) => y + h - ((v - y0) / (ym - y0)) * h;
    let s = o.bg === 0 ? '' : `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#f7f9ff"/>`;
    (o.fill || []).forEach((f) => { s += pa(curve(f.p.map(([a, b]) => [X(a), Y(b)])) + 'Z', 'none', 0, f.c); });
    (o.xt || []).forEach((v) => { s += ln(X(v), y, X(v), y + h, C.lt, 1) + tx(X(v), y + h + 14, n(v), { s: 10, c: C.mut }); });
    (o.yt || []).forEach((v) => { s += ln(x, Y(v), x + w, Y(v), C.lt, 1) + tx(x - 5, Y(v) + 4, n(v), { s: 10, c: C.mut, a: 'end' }); });
    s += ar(x, y + h, x, y - 8, C.ink, 1.8) + ar(x, Y(Math.max(0, y0)), x + w + 10, Y(Math.max(0, y0)), C.ink, 1.8);
    s += tx(x + 6, y - 4 + (o.yl2 || 0), o.yl || 'y', { a: 'start', s: 11, i: 1 }) + tx(x + w + 8, Y(Math.max(0, y0)) + (o.xt ? 26 : 15), o.xl || 'x', { a: 'end', s: 11, i: 1 });
    (o.lines || []).forEach((l) => { const p = l.p || Array.from({ length: 61 }, (_, i) => { const v = (l.a ?? x0) + ((l.b ?? xm) - (l.a ?? x0)) * i / 60; return [v, l.f(v)]; }); s += pa(curve(p.map(([a, b]) => [X(a), Y(b)])), l.c || C.pri, l.w || 2.6, 'none', l.d ? DASH : ''); });
    (o.pts || []).forEach(([a, b, c]) => { s += ci(X(a), Y(b), 3.6, c || C.red, '#fff', 1.2); });
    return { s, X, Y };
  }
  window.FZ = { t, LANG, R, n, q, unit, fr, rt, rad, deg, G, M, GENS, MCQ, build, buildM, makeSet, parseNum, near, C, S, ln, ar, tx, rc, ci, pa, curve, graph, DASH, r1, CH: [], SIM: {}, F: {}, EXP: [], K2: [] };
})();
