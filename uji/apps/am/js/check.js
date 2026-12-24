/* Penyemak jawapan: membaca apa yang ditaip pelajar dan membandingkannya secara berangka,
   supaya semua bentuk setara diterima (contoh 2(x+3), 2x+6, 6+2x). */
'use strict';
const M = (() => {
  const FN = { sin: Math.sin, cos: Math.cos, tan: Math.tan, sec: (x) => 1 / Math.cos(x), cosec: (x) => 1 / Math.sin(x), csc: (x) => 1 / Math.sin(x), cot: (x) => 1 / Math.tan(x), sqrt: Math.sqrt, log: Math.log10, lg: Math.log10, ln: Math.log, abs: Math.abs };
  const NAMES = ['cosec', 'sqrt', 'sin', 'cos', 'tan', 'sec', 'csc', 'cot', 'log', 'abs', 'lg', 'ln', 'pi', 'theta'];
  const SUP = { '⁰': 0, '¹': 1, '²': 2, '³': 3, '⁴': 4, '⁵': 5, '⁶': 6, '⁷': 7, '⁸': 8, '⁹': 9, '⁻': '-' };
  const clean = (s) => String(s).toLowerCase()
    .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+/g, (m) => '^(' + [...m].map((c) => SUP[c]).join('') + ')')
    .replace(/[−–—]/g, '-').replace(/[×·∙]/g, '*').replace(/÷/g, '/').replace(/√/g, ' sqrt ').replace(/π/g, ' pi ').replace(/θ/g, ' theta ')
    .replace(/\*\*/g, '^').replace(/[[{]/g, '(').replace(/[\]}]/g, ')').replace(/°/g, '').replace(/≤|=<|⩽/g, '<=').replace(/≥|=>|⩾/g, '>=');

  function lex(s) {
    const t = []; let i = 0;
    while (i < s.length) {
      const c = s[i];
      if (/\s/.test(c)) { i++; continue; }
      let m = /^(\d+)\s+(\d+)\s*\/\s*(\d+)/.exec(s.slice(i)); // nombor bercampur 2 1/3
      if (m) { t.push({ k: 'n', v: +m[1] + m[2] / m[3], mx: m }); i += m[0].length; continue; }
      m = /^(\d{1,3}(?: \d{3})+(?:\.\d+)?|\d+\.?\d*|\.\d+)/.exec(s.slice(i));
      if (m) { t.push({ k: 'n', v: parseFloat(m[0].replace(/ /g, '')) }); i += m[0].length; continue; }
      if (/[a-z]/.test(c)) {
        const nm = NAMES.find((n) => s.startsWith(n, i));
        if (nm) { t.push(nm in FN ? { k: 'f', v: nm } : { k: 'v', v: nm }); i += nm.length; } else { t.push({ k: 'v', v: c }); i++; }
        continue;
      }
      if ('+-*/^()|_!'.includes(c)) { t.push({ k: c }); i++; continue; }
      throw new Error('?' + c);
    }
    return t;
  }

  function parse(str) {
    const t = lex(clean(str)); let p = 0, bar = 0;
    const pk = () => (t[p] ? t[p].k : null), eat = (k) => { if (pk() !== k) throw new Error('need ' + k); p++; };
    const sum = () => { let a = term(); while (pk() === '+' || pk() === '-') { const o = t[p++].k; a = [o, a, term()]; } return a; };
    const starts = () => ['n', 'v', 'f', '('].includes(pk()) || (pk() === '|' && !bar);
    const term = () => {
      let a = unary();
      for (;;) {
        if (pk() === '*' || pk() === '/') { const o = t[p++].k; a = [o, a, unary()]; } else if (starts()) a = ['*', a, power(), 1]; else return a;
      }
    };
    const unary = () => (pk() === '-' ? (p++, ['neg', unary()]) : pk() === '+' ? (p++, unary()) : power());
    const power = () => { let a = prim(); while (pk() === '!') { p++; a = ['!', a]; } if (pk() === '^') { p++; a = ['^', a, unary()]; } return a; };
    const farg = () => { // sin 2x: hujah tanpa kurungan
      if (pk() === '-') { p++; return ['neg', farg()]; }
      let a = power(); while (['n', 'v'].includes(pk())) a = ['*', a, power(), 1]; 
      if (pk() === '/' && t[p + 1] && t[p + 1].k === 'n' && a[0] !== '()') { p++; a = ['/', a, prim()]; }
      return a;
    };
    const prim = () => {
      const x = t[p]; if (!x) throw new Error('end');
      if (x.k === 'n') { p++; return ['n', x.v, x.mx]; }
      if (x.k === 'v') { p++; return x.v === 'pi' ? ['pi'] : ['v', x.v]; }
      if (x.k === '(') { p++; const b = bar; bar = 0; const a = sum(); bar = b; eat(')'); return ['()', a]; }
      if (x.k === '|') { p++; bar++; const a = sum(); bar--; eat('|'); return ['f', 'abs', a]; }
      if (x.k === 'f') {
        p++; let pw = null, base = null;
        if (x.v === 'log' && pk() === '_') { p++; base = prim(); }
        if (x.v === 'sqrt') return ['f', 'sqrt', prim()];
        if (pk() === '^') { p++; pw = pk() === '-' ? unary() : prim(); }
        const g = pk() === '(' ? prim() : farg(); const a = ['f', x.v, g, base];
        return pw ? ['^', a, pw, 1] : a;
      }
      throw new Error('?' + x.k);
    };
    const a = sum(); if (p < t.length) throw new Error('extra'); return a;
  }
  const ev = (a, e) => {
    switch (a[0]) {
      case 'n': return a[1];
      case 'pi': return Math.PI;
      case 'v': if (!(a[1] in e)) throw new Error('var ' + a[1]); return e[a[1]];
      case '()': return ev(a[1], e);
      case 'neg': return -ev(a[1], e);
      case '+': return ev(a[1], e) + ev(a[2], e);
      case '-': return ev(a[1], e) - ev(a[2], e);
      case '*': return ev(a[1], e) * ev(a[2], e);
      case '/': return ev(a[1], e) / ev(a[2], e);
      case '^': { const b = ev(a[1], e), x = ev(a[2], e); if (b < 0) for (const q of [3, 5]) if (Math.abs(x * q - Math.round(x * q)) < 1e-9 && x % 1) return (Math.round(x * q) % 2 ? -1 : 1) * Math.pow(-b, x); return Math.pow(b, x); }
      case '!': return fact(ev(a[1], e));
      case 'f': { const v = ev(a[2], e); return a[3] ? Math.log(v) / Math.log(ev(a[3], e)) : FN[a[1]](v); }
    }
  };
  const vars = (a, s = new Set()) => { if (a[0] === 'v') s.add(a[1]); else a.slice(1).forEach((x) => Array.isArray(x) && x[0] && typeof x[0] === 'string' && !x.index && vars(x, s)); return s; };
  /* paparan semula apa yang dibaca, supaya pelajar nampak maksud taipan mereka */
  const strip = (a) => (a[0] === '()' ? a[1] : a);
  const tex = (a) => {
    switch (a[0]) {
      case 'n': return a[2] ? r`${a[2][1]}\tfrac{${a[2][2]}}{${a[2][3]}}` : String(a[1]);
      case 'pi': return r`\pi`;
      case 'v': return a[1] === 'theta' ? r`\theta` : a[1];
      case '()': return r`\left(${tex(a[1])}\right)`;
      case 'neg': return '-' + tex(a[1]);
      case '+': case '-': return tex(a[1]) + a[0] + tex(a[2]);
      case '*': return tex(a[1]) + (a[3] && a[2][0] !== 'n' ? '\\,' : r`\times `) + tex(a[2]);
      case '/': return r`\frac{${tex(strip(a[1]))}}{${tex(strip(a[2]))}}`;
      case '^': return a[3] ? r`\left(${tex(a[1])}\right)^{${tex(strip(a[2]))}}` : `{${tex(a[1])}}^{${tex(strip(a[2]))}}`;
      case '!': return tex(a[1]) + '!';
      case 'f': return a[1] === 'sqrt' ? r`\sqrt{${tex(strip(a[2]))}}` : a[1] === 'abs' ? r`\left|${tex(a[2])}\right|` : (a[1] === 'cosec' || a[1] === 'csc' ? r`\operatorname{cosec}` : '\\' + a[1]) + (a[3] ? `_{${tex(strip(a[3]))}}` : '') + ' ' + tex(a[2]);
    }
  };
  /* ada punca kuasa di bahagian penyebut? (untuk soalan menisbahkan penyebut) */
  const rootBelow = (a, d = false) => (a[0] === 'f' && a[1] === 'sqrt' && d) || (a[0] === '/' ? rootBelow(a[1], d) || rootBelow(a[2], true) : a.slice(1).some((x) => Array.isArray(x) && typeof x[0] === 'string' && !x.index && rootBelow(x, d)));

  const UNIT = /(?:\s*(?:cm|km|mm|m|unit|units|rad|radian|radians|darjah|degrees?|saat|seconds?|s|j|h|tahun|years?|%|kg|g))(?:\s*(?:\^\(?-?\d\)?|\/|s|h|j)*)*\s*$/;
  const bare = (s) => clean(s).replace(/^\s*rm\s*/, '').replace(/^[^=<>]*=\s*(?=[^=])/, '').replace(/,(?=\d{3}(\D|$))/g, '');
  const numOf = (s) => {
    s = bare(s).trim(); let a;
    try { a = parse(s); if (!vars(a).size) return ev(a, {}); } catch (e) { /* cuba buang unit */ }
    a = parse(s.replace(UNIT, '')); if (vars(a).size) throw new Error('var'); return ev(a, {});
  };
  /* had terima: jawapan tepat diterima dalam bentuk perpuluhan sekurang-kurangnya 3 angka bererti */
  const eqNum = (x, f, v = f.v) => {
    if (!isFinite(x)) return false;
    const e = f.tol ?? (f.dp != null ? Math.max(0.6 * 10 ** -f.dp, 0.0012 * Math.abs(v)) : 1e-6 * Math.max(1, Math.abs(v)));
    return Math.abs(x - v) <= e + 1e-12;
  };
  const roundish = (x, v) => v !== 0 && Math.abs(x - v) <= 0.002 * Math.abs(v) && Math.abs(v * 1000 - Math.round(v * 1000)) > 1e-7;
  const splitList = (s) => bareList(s).split(/\s*(?:,|;|\bor\b|\batau\b|\bdan\b|\band\b|&)\s*/).filter((x) => x.trim());
  const bareList = (s) => clean(s).replace(/[a-z]\s*=\s*/g, '');
  const setOf = (s) => splitList(s.replace(/\+\s*\/\s*-/g, '±')).flatMap((x) => {
    const i = x.indexOf('±'); if (i < 0) return [numOf(x)];
    return [numOf(x.replace('±', '+')), numOf(x.replace('±', '-'))];
  });
  const matchSet = (got, want, same) => { if (got.length !== want.length) return false; const w = [...want]; return got.every((g) => { const i = w.findIndex((v) => same(g, v)); if (i < 0) return false; w.splice(i, 1); return true; }); };
  const PTS = [0.37, 0.61, 0.83, 1.29, 1.71, 2.13, 2.77, 3.41];
  const envs = (names) => PTS.map((_, i) => Object.fromEntries(names.map((n, j) => [n, PTS[(i * (j + 1) + 3 * j) % PTS.length] + j * 0.113])));
  const same = (a, b, names) => { let k = 0; for (const e of envs(names)) { const x = ev(a, e), y = ev(b, e); if (!isFinite(y)) { if (isFinite(x)) return false; continue; } if (!near(x, y, 1e-6)) return false; k++; } return k >= 2; };
  const side = (s) => { const i = s.split('='); if (i.length !== 2) throw new Error('='); return ['-', parse(i[0]), parse(i[1])]; };

  /* ketaksamaan: "x < -2 atau x > 3", "-2 <= x < 5" menjadi fungsi ujian */
  function region(s) {
    s = clean(s).replace(/f\s*\(\s*x\s*\)/g, 'y');
    const cl = s.split(/\s*(?:,|;|\bor\b|\batau\b)\s*/).filter(Boolean).map((c) => c.split(/\s*(?:\bdan\b|\band\b|&)\s*/).map((q) => {
      const b = q.split(/(<=|>=|<|>)/).map((x) => x.trim()); if (b.length < 3) throw new Error('<');
      const e = b.filter((_, i) => i % 2 === 0).map((x) => (/^[a-z]$/.test(x) ? null : numOf(x))), o = b.filter((_, i) => i % 2);
      if (e.filter((x) => x === null).length !== 1) throw new Error('var');
      return (x) => o.every((k, i) => { const u = e[i] ?? x, v = e[i + 1] ?? x; return k === '<' ? u < v - 1e-9 : k === '>' ? u > v + 1e-9 : k === '<=' ? u <= v + 1e-9 : u >= v - 1e-9; });
    }));
    const f = (x) => cl.some((c) => c.every((g) => g(x)));
    f.nums = (s.match(/-?\d+(\.\d+)?(\s*\/\s*\d+)?/g) || []).map((x) => { try { return numOf(x); } catch (e) { return 0; } });
    return f;
  }
  const sameRegion = (a, b) => [...a.nums, ...b.nums].flatMap((x) => [x, x - 0.004, x + 0.004, x - 0.4, x + 0.4]).concat([-1e4, 1e4, 0]).every((x) => a(x) === b(x));

  /* pulangkan {ok, note}. ok=null bermaksud taipan tidak dapat dibaca */
  function check(f, s) {
    if (f.t === 'mc') return { ok: +s === f.v };
    if (f.t === 'self') return { ok: false, self: true };
    if (!String(s ?? '').trim()) return { ok: false, blank: true };
    try {
      if (f.t === 'num') {
        const x = numOf(s); if (eqNum(x, f)) return { ok: true };
        if (f.dp == null && f.tol == null && !f.strict && roundish(x, f.v)) return { ok: true, note: L('Diterima. Dalam SPM, tulis nilai tepat jika diminta.', 'Accepted. In SPM, write the exact value if asked.') };
        return { ok: false };
      }
      if (f.t === 'set') return { ok: matchSet(setOf(s), f.v, (a, b) => eqNum(a, f, b) || (f.dp == null && roundish(a, b))) };
      if (f.t === 'pairs') {
        const g = [...clean(s).replace(/[a-z]\s*=\s*/g, '').matchAll(/\(([^(),;]+(?:\([^()]*\)[^(),;]*)?)[,;]([^(),;]+(?:\([^()]*\)[^(),;]*)?)\)/g)].map((m) => [numOf(m[1]), numOf(m[2])]);
        if (!g.length) return { ok: null };
        const ok1 = (a, b) => eqNum(a, f, b) || (f.dp == null && roundish(a, b));
        return { ok: matchSet(g, f.v, (a, b) => ok1(a[0], b[0]) && ok1(a[1], b[1])) };
      }
      if (f.t === 'range') return { ok: sameRegion(region(s), region(f.v)) };
      const names = f.vars || ['x'];
      if (f.t === 'eq') {
        const a = side(clean(s)), b = side(f.v); let k = null;
        for (const x of vars(a)) if (!names.includes(x)) return { ok: null, note: L(`Guna pemboleh ubah ${names.join(', ')} sahaja.`, `Use only the variables ${names.join(', ')}.`) };
        for (const e of envs(names)) { const x = ev(a, e), y = ev(b, e); if (Math.abs(y) < 1e-6) continue; const q = x / y; if (Math.abs(q) < 1e-9 || !isFinite(q)) return { ok: false }; if (k === null) k = q; else if (!near(q, k, 1e-6)) return { ok: false }; }
        return { ok: k !== null };
      }
      const a = parse(bare(s)), b = parse(f.v), vs = [...vars(a)];
      if (f.t === 'anti') {
        const extra = vs.filter((x) => !names.includes(x));
        if (extra.some((x) => x !== 'c' && x !== 'k')) return { ok: null };
        const z = Object.fromEntries(extra.map((x) => [x, 0])), d = envs(names).map((e) => ev(a, { ...e, ...z }) - ev(b, e)).filter(isFinite);
        const ok = d.length > 2 && d.every((x) => near(x, d[0], 1e-6));
        if (ok && !extra.length) return { ok: false, note: L('Hampir betul. Kamiran tak tentu mesti ada pemalar $+\\,c$.', 'Almost. An indefinite integral needs the constant $+\\,c$.') };
        return { ok };
      }
      for (const x of vs) if (!names.includes(x)) return { ok: null, note: L(`Guna pemboleh ubah ${names.join(', ')} sahaja.`, `Use only the variables ${names.join(', ')}.`) };
      if (f.noRoot && rootBelow(a)) return { ok: false, note: L('Penyebut masih ada punca kuasa.', 'The denominator still has a root.') };
      return { ok: same(a, b, names) };
    } catch (e) { return { ok: null }; }
  }
  const preview = (f, s) => {
    try {
      if (['mc', 'self'].includes(f.t) || !s.trim()) return '';
      if (f.t === 'num') return tex(parse(bare(s).replace(/^\s+|\s+$/g, '')));
      if (f.t === 'eq') { const i = clean(s).split('='); return i.length === 2 ? tex(parse(i[0])) + '=' + tex(parse(i[1])) : ''; }
      if (f.t === 'expr' || f.t === 'anti') return tex(parse(bare(s)));
      if (f.t === 'set') return splitList(s).map((x) => tex(parse(x.replace('±', '+').trim())).replace(/^/, x.includes('±') ? r`\pm ` : '')).join(r`,\ `).replace(/\\pm \+/g, r`\pm `);
      if (f.t === 'range') return clean(s).replace(/<=/g, r`\le `).replace(/>=/g, r`\ge `).replace(/\b(or|atau)\b|,/g, r`\ \text{${L('atau', 'or')}}\ `).replace(/pi/g, r`\pi `).replace(/sqrt/g, '');
    } catch (e) { return null; }
    return '';
  };
  return { parse, ev, check, preview, vars, numOf };
})();

/* jawapan contoh dalam LaTeX */
const ansTex = (f) => {
  if (f.a) return f.a;
  if (f.t === 'num') return (f.dp != null ? fx(f.v, f.dp) : Number.isInteger(rd(f.v, 9)) || Math.abs(f.v * 1e4 - Math.round(f.v * 1e4)) < 1e-7 ? nf(f.v) : ratTex(f.v));
  if (f.t === 'set') return f.v.map((v) => ansTex({ ...f, t: 'num', v, a: null })).join(r`,\ `);
  if (f.t === 'pairs') return f.v.map((p) => `(${p.map((v) => ansTex({ ...f, t: 'num', v, a: null })).join(r`,\ `)})`).join(r`,\ `);
  return '';
};
const ratTex = (x) => { for (let d = 2; d <= 2000; d++) { const n = x * d; if (Math.abs(n - Math.round(n)) < 1e-8 * d) return fr(Math.round(n), d); } return nf(x, 4); };
