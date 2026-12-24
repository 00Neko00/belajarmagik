/* Enjin kimia: baca formula, kira jisim molar, semak dan seimbangkan persamaan, papar formula.
   Dalam teks, tulis formula atau persamaan antara [[ dan ]]:
   [[2Mg(s) + O2(g) -> 2MgO(s)]]  [[Cu^2+(aq) + 2e^- -> Cu(s)]]  [[A ->[Δ] B]]  [[A <-> B]]
   Simbol keadaan bertukar ikut bahasa: (s)(l)(g)(aq) menjadi (p)(ce)(g)(ak) dalam Bahasa Melayu. */
(function () {
  // Jisim atom relatif seperti yang biasa diberi dalam soalan SPM
  const AR = { H: 1, He: 4, Li: 7, Be: 9, B: 11, C: 12, N: 14, O: 16, F: 19, Ne: 20, Na: 23, Mg: 24, Al: 27, Si: 28, P: 31, S: 32, Cl: 35.5, Ar: 40, K: 39, Ca: 40, Cr: 52, Mn: 55, Fe: 56, Ni: 59, Cu: 64, Zn: 65, Br: 80, Ag: 108, Sn: 119, I: 127, Ba: 137, Pb: 207 };
  const VM_ROOM = 24, VM_STP = 22.4, NA = 6.02e23;
  const BIG_N = 1000; // nilai "n" bagi polimer semasa semakan

  function species(str) {
    let s = str.trim(), state = '', charge = 0, coef = 1;
    let m = s.match(/\((s|l|g|aq)\)$/);
    if (m) { state = m[1]; s = s.slice(0, m.index); }
    m = s.match(/\^(\d*)([+-])$/);
    if (m) { charge = (+m[1] || 1) * (m[2] === '+' ? 1 : -1); s = s.slice(0, m.index); }
    m = s.match(/^(\d+\/\d+|\d+|n(?=[A-Z(\s]))\s*/);
    if (m) { coef = m[1] === 'n' ? BIG_N : m[1].includes('/') ? m[1].split('/').reduce((a, b) => a / b) : +m[1]; s = s.slice(m[0].length); }
    return { coef, formula: s, charge, state, atoms: s === 'e' ? {} : atoms(s) };
  }
  function atoms(f) {
    const out = {};
    f.split('·').forEach((part) => {
      const lead = part.match(/^\d+/); const mult = lead ? +lead[0] : 1; let s = lead ? part.slice(lead[0].length) : part;
      s = s.replace(/[=≡–-]/g, '');
      const stack = [{}]; let i = 0;
      const num = () => { if (s[i] === 'n') { i++; return BIG_N; } let d = ''; while (/\d/.test(s[i] || '')) d += s[i++]; return d ? +d : 1; };
      while (i < s.length) {
        if (s[i] === '(') { stack.push({}); i++; }
        else if (s[i] === ')') { i++; if (stack.length < 2) throw new Error('Kurungan tidak sepadan: ' + f); const g = stack.pop(), n = num(), t = stack[stack.length - 1]; for (const k in g) t[k] = (t[k] || 0) + g[k] * n; }
        else { const m = s.slice(i).match(/^[A-Z][a-z]?/); if (!m) throw new Error('Formula tidak sah: ' + f); i += m[0].length; const n = num(), t = stack[stack.length - 1]; t[m[0]] = (t[m[0]] || 0) + n; }
      }
      if (stack.length > 1) throw new Error('Kurungan tidak sepadan: ' + f);
      for (const k in stack[0]) out[k] = (out[k] || 0) + stack[0][k] * mult;
    });
    return out;
  }
  function mass(f) {
    const a = atoms(f); let t = 0;
    for (const k in a) {
      const el = window.ELEMENTS && window.ELEMENTS.find((e) => e.s === k);
      const ar = AR[k] || (el && el.ar);
      if (!ar) throw new Error('Unsur tidak dikenali: ' + k);
      t += ar * a[k];
    }
    return Math.round(t * 100) / 100;
  }
  function split(eq) {
    const m = eq.match(/^(.*?)\s*(->|<->)(?:\[(.*?)\])?\s+(.*)$/);
    if (!m) return null;
    const side = (x) => x.split(/\s\+\s/).map((t) => t.trim()).filter(Boolean);
    return { left: side(m[1]), right: side(m[4]), arrow: m[2], cond: m[3] || '' };
  }
  function tally(list) {
    const t = {}; let q = 0;
    list.map(species).forEach((x) => { q += x.coef * x.charge; for (const k in x.atoms) t[k] = (t[k] || 0) + x.coef * x.atoms[k]; });
    return { t, q };
  }
  function balanced(eq) {
    const p = split(eq); if (!p) return false;
    const a = tally(p.left), b = tally(p.right);
    const keys = new Set([...Object.keys(a.t), ...Object.keys(b.t)]);
    for (const k of keys) if (Math.abs((a.t[k] || 0) - (b.t[k] || 0)) > 1e-9) return false;
    return Math.abs(a.q - b.q) < 1e-9;
  }
  /* Seimbangkan: cari vektor nol matriks atom dengan pecahan tepat */
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
  const fr = (n, d = 1) => { if (d < 0) { n = -n; d = -d; } const g = gcd(n, d); return [n / g, d / g]; };
  function solve(eq) {
    const p = split(eq); if (!p) return null;
    const L = p.left.map(species), R = p.right.map(species), all = [...L, ...R];
    const els = [...new Set(all.flatMap((x) => Object.keys(x.atoms)))];
    const rows = els.map((e) => all.map((x, i) => fr((x.atoms[e] || 0) * (i < L.length ? 1 : -1))));
    if (all.some((x) => x.charge)) rows.push(all.map((x, i) => fr(x.charge * (i < L.length ? 1 : -1))));
    const n = all.length, piv = []; let r = 0;
    for (let c = 0; c < n && r < rows.length; c++) {
      const k = rows.findIndex((row, i) => i >= r && row[c][0] !== 0); if (k < 0) continue;
      [rows[r], rows[k]] = [rows[k], rows[r]];
      const d = rows[r][c]; rows[r] = rows[r].map((x) => fr(x[0] * d[1], x[1] * d[0]));
      rows.forEach((row, i) => { if (i !== r && row[c][0]) { const f = row[c]; rows[i] = row.map((x, j) => { const y = rows[r][j]; return fr(x[0] * f[1] * y[1] - f[0] * y[0] * x[1], x[1] * f[1] * y[1]); }); } });
      piv.push(c); r++;
    }
    const free = [...Array(n).keys()].filter((c) => !piv.includes(c));
    if (free.length !== 1) return null;
    const v = Array(n).fill(null); v[free[0]] = [1, 1];
    piv.forEach((c, i) => { const x = rows[i][free[0]]; v[c] = [-x[0], x[1]]; });
    const l = v.reduce((a, x) => a * x[1] / gcd(a, x[1]), 1); let w = v.map((x) => x[0] * l / x[1]);
    const g = w.reduce((a, x) => gcd(a, x), 0); w = w.map((x) => x / g);
    if (w.some((x) => x <= 0)) return null;
    return { coefs: w, left: L, right: R, parts: p };
  }
  const ST = { ms: { s: 'p', l: 'ce', g: 'g', aq: 'ak' }, en: { s: 's', l: 'l', g: 'g', aq: 'aq' } };
  function show(str) { // satu spesies
    let s = str.trim(), tail = '';
    let m = s.match(/\((s|l|g|aq)\)$/); if (m) { tail = `<i class="st">(${ST[window.LANG()][m[1]]})</i>`; s = s.slice(0, m.index); }
    m = s.match(/\^(\d*[+-]|[a-z0-9]+)$/); let sup = ''; if (m) { sup = `<sup>${m[1].replace('-', '−')}</sup>`; s = s.slice(0, m.index); }
    let lead = ''; m = s.match(/^(\d+\/\d+|\d+|n(?=[A-Z(\s]))\s*/); if (m) { lead = m[1].replace('1/2', '½'); s = s.slice(m[0].length); }
    s = s.replace(/([A-Za-z)])(\d+)/g, "$1<sub>$2</sub>").replace(/\)n(?![a-z])/g, ")<sub>n</sub>").replace(/-/g, '–');
    return lead + s + sup + tail;
  }
  function render(src) {
    const p = split(src);
    if (!p) return `<span class="ch">${show(src)}</span>`;
    const j = (a) => a.map((x) => `<span class="sp">${show(x)}</span>`).join(' + ');
    const ar = p.arrow === '<->' ? '⇌' : '→';
    const cond = p.cond ? `<span class="arr"><small>${p.cond.replace(/([A-Za-z])(\d+)(?!\d*\s*°)/g, '$1<sub>$2</sub>')}</small>${ar}</span>` : ar;
    return `<span class="ch eq">${j(p.left)} ${cond} ${j(p.right)}</span>`;
  }
  const fmt = (s) => window.T(s).replace(/\[\[(.+?)\]\](?!\])/g, (_, x) => render(x)).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  window.Chem = { AR, VM_ROOM, VM_STP, NA, species, atoms, mass, split, balanced, solve, render, fmt };
  window.F = fmt;
})();
