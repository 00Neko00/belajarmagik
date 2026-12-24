/* AddMathMagik: teras. Bahasa, nombor rawak berbenih, pembantu LaTeX, dan bentuk soalan.
   Teks soalan memakai $...$ untuk formula (dipaparkan oleh KaTeX). */
'use strict';
const App = (window.App = { lang: 'ms', chapters: [], long: [] });
const L = (ms, en) => (App.lang === 'en' ? en : ms);
const r = String.raw;

/* ---------- rawak berbenih: kod yang sama memberi soalan yang sama ---------- */
let rnd = Math.random;
const R = {
  seed(s) {
    s = String(s); let h = 1779033703 ^ s.length;
    for (let i = 0; i < s.length; i++) { h = Math.imul(h ^ s.charCodeAt(i), 3432918353); h = (h << 13) | (h >>> 19); }
    let a = h >>> 0;
    rnd = () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  },
  int: (a, b) => a + Math.floor(rnd() * (b - a + 1)),
  nz(a, b) { let x; do x = R.int(a, b); while (!x); return x; },
  pick: (a) => a[Math.floor(rnd() * a.length)],
  sign: () => (rnd() < 0.5 ? -1 : 1),
  shuffle(a) { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; },
  /* ulang fungsi sehingga ia memberi nilai yang sah (bukan null) */
  until(fn) { for (let i = 0; i < 4000; i++) { const v = fn(); if (v) return v; } throw new Error('R.until'); },
};

/* ---------- nombor dan LaTeX ---------- */
const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
const rd = (x, dp) => { const k = 10 ** dp; return Math.round(x * k + 1e-9 * Math.sign(x)) / k; };
/* nombor biasa, buang ralat titik apungan */
const nf = (x, dp = 6) => { const v = rd(x, dp); return Object.is(v, -0) ? '0' : String(v); };
const fx = (x, dp) => { const s = rd(x, dp).toFixed(dp); return /^-0\.?0*$/.test(s) ? s.slice(1) : s; };
const RM = (x, dp = 2) => 'RM' + fx(x, dp).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
const pr = (x) => (typeof x === 'number' && x < 0 ? `(${nf(x)})` : typeof x === 'number' ? nf(x) : x);
/* pecahan termudah dalam LaTeX */
const fr = (n, d = 1) => {
  if (d < 0) { n = -n; d = -d; }
  const g = gcd(n, d) || 1; n /= g; d /= g;
  return d === 1 ? String(n) : (n < 0 ? '-' : '') + r`\frac{${Math.abs(n)}}{${d}}`;
};
/* sebutan: co(3,'x') = 3x, co(-1,'x') = -x, sg(...) sentiasa bertanda */
const co = (c, v = '') => (v === '' ? nf(c) : c === 1 ? v : c === -1 ? '-' + v : nf(c) + v);
const sg = (c, v = '') => (c === 0 ? '' : c < 0 ? ' - ' + co(-c, v) : ' + ' + co(c, v));
/* polinomial: poly([3,-2,1]) = 3x^2 - 2x + 1 */
const poly = (cs, x = 'x') => {
  const n = cs.length - 1; let out = '';
  cs.forEach((c, i) => { if (!c) return; const k = n - i, v = k === 0 ? '' : k === 1 ? x : `${x}^{${k}}`; out += out ? sg(c, v) : co(c, v); });
  return out || '0';
};
/* sebutan pecahan bertanda, contoh sgf(-3,4,'x') = - 3/4 x */
const cof = (n, d, v = '') => { if (d < 0) { n = -n; d = -d; } return n % d === 0 ? co(n / d, v) : fr(n, d) + v; };
const sgf = (n, d, v = '') => { if (d < 0) { n = -n; d = -d; } return n === 0 ? '' : n < 0 ? ' - ' + cof(-n, d, v) : ' + ' + cof(n, d, v); };
const at = (cs, x) => cs.reduce((s, c) => s * x + c, 0);
const diffP = (cs) => { const n = cs.length - 1; return n < 1 ? [0] : cs.slice(0, -1).map((c, i) => c * (n - i)); };
const isSq = (n) => n >= 0 && Number.isInteger(Math.sqrt(n));
const fact = (n) => { let f = 1; for (let i = 2; i <= n; i++) f *= i; return f; };
const nPr = (n, k) => { let f = 1; for (let i = 0; i < k; i++) f *= n - i; return f; };
const nCr = (n, k) => (k < 0 || k > n ? 0 : Math.round(nPr(n, k) / fact(k)));
/* permudahkan √n = a√b */
const surd = (n) => { let a = 1; for (let i = 2; i * i <= n; i++) while (n % (i * i) === 0) { n /= i * i; a *= i; } return [a, n]; };
const sq = (n) => { const [a, b] = surd(n); return b === 1 ? String(a) : co(a, r`\sqrt{${b}}`); };
const deg = (x) => (x * 180) / Math.PI, rad = (x) => (x * Math.PI) / 180;
const D = r`^\circ`;
/* kamiran berangka (Simpson) dan terbitan berangka: dipakai untuk menyemak jawapan sahaja */
const simpson = (f, a, b, n = 400) => { const h = (b - a) / n; let s = f(a) + f(b); for (let i = 1; i < n; i++) s += f(a + i * h) * (i % 2 ? 4 : 2); return (s * h) / 3; };
const dnum = (f, x, h = 1e-4) => (f(x + h) - f(x - h)) / (2 * h);
const near = (a, b, e = 1e-6) => Math.abs(a - b) <= e * Math.max(1, Math.abs(a), Math.abs(b));
/* taburan normal piawai */
const phi = (z) => Math.exp((-z * z) / 2) / Math.sqrt(2 * Math.PI);
const Qz = (z) => (z < 0 ? 1 - Qz(-z) : 0.5 - simpson(phi, 0, z, 400));
const zOf = (q) => { let a = -6, b = 6; for (let i = 0; i < 70; i++) { const m = (a + b) / 2; Qz(m) > q ? (a = m) : (b = m); } return (a + b) / 2; };

/* ---------- medan jawapan ----------
   num: nombor | set: beberapa nilai | pairs: pasangan (x, y) | expr: ungkapan setara
   anti: kamiran dengan + c | eq: persamaan setara | range: ketaksamaan | mc: pilihan | self: tanda sendiri */
const F = {
  num: (v, o = {}) => ({ t: 'num', v, ...o }),
  set: (v, o = {}) => ({ t: 'set', v, ...o }),
  pairs: (v, o = {}) => ({ t: 'pairs', v, ...o }),
  expr: (v, a, o = {}) => ({ t: 'expr', v, a, ...o }),
  anti: (v, a, o = {}) => ({ t: 'anti', v, a, ...o }),
  eq: (v, a, o = {}) => ({ t: 'eq', v, a, ...o }),
  range: (v, a, o = {}) => ({ t: 'range', v, a, ...o }),
  /* pilihan pertama ialah jawapan betul; susunan dikocok */
  mc(opts, o = {}) { const ix = R.shuffle(opts.map((_, i) => i)); return { t: 'mc', o: ix.map((i) => opts[i]), v: ix.indexOf(0), ...o }; },
  self: (o = {}) => ({ t: 'self', ...o }),
};
/* satu bahagian soalan: teks, medan, markah, langkah */
const part = (q, f, m, s) => ({ q, f: Array.isArray(f) ? f : [f], m, s });
const one = (q, f, m, s, o = {}) => ({ ...o, parts: [part(q, f, m, s)] });
const DP = (n) => L(`Beri jawapan betul kepada ${n} tempat perpuluhan.`, `Give your answer correct to ${n} decimal places.`);

const chapter = (c) => App.chapters.push(c);
/* bina soalan daripada id penjana dan benih; bentuk soalan sama dalam kedua-dua bahasa */
App.make = (gen, seed) => {
  for (let k = 0; k < 40; k++) {
    R.seed(`${gen.id}|${seed}|${k}`);
    const q = gen.g();
    if (!q.chk || q.chk()) return Object.assign(q, { gen: gen.id, m: q.parts.reduce((s, p) => s + p.m, 0) });
    App.onReject && App.onReject(gen.id, seed);
  }
  throw new Error('Soalan gagal semakan: ' + gen.id);
};
App.gen = (id) => { for (const c of App.chapters) for (const g of c.gens) if (g.id === id) return g; return App.long.find((g) => g.id === id); };

/* ---------- nota ---------- */
const N = {
  h: (ms, en) => `<h3>${L(ms, en)}</h3>`,
  p: (ms, en) => `<p>${L(ms, en ?? ms)}</p>`,
  ul: (a) => `<ul>${a.map((x) => `<li>${x}</li>`).join('')}</ul>`,
  /* [label, formula] */
  f: (rows) => `<div class="fbox">${rows.map(([a, b]) => `<div><span>${a}</span><b>$${b}$</b></div>`).join('')}</div>`,
  fig: (svg, cap = '') => `<figure>${svg}${cap ? `<figcaption>${cap}</figcaption>` : ''}</figure>`,
  figs: (a) => `<div class="figs">${a.map(([s, c]) => N.fig(s, c)).join('')}</div>`,
  bad: (a) => `<div class="note bad"><h4>${L('Kesilapan lazim', 'Common mistakes')}</h4><ul>${a.map((x) => `<li>${x}</li>`).join('')}</ul></div>`,
  tip: (h) => `<div class="note tip"><h4>Tip SPM</h4>${h}</div>`,
  table: (rows) => `<div class="scroll"><table>${rows.map((q, i) => `<tr>${q.map((c) => (i ? `<td>${c}</td>` : `<th>${c}</th>`)).join('')}</tr>`).join('')}</table></div>`,
  /* contoh dikira oleh penjana yang sama dengan latihan, jadi jawapannya turut disemak */
  ex: (id, seed = 'n1') => `<div class="ex" data-ex="${id}" data-seed="${seed}"></div>`,
};
