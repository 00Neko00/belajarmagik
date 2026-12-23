/* Kertas gaya SPM (3472). Struktur markah: K1 = 12 soalan (64) + 2 daripada 3 (16) = 80;
   K2 = 7 soalan (50) + 3 daripada 4 (30) + 2 daripada 4 (20) = 100. */
'use strict';
const Paper = (() => {
  const marksOf = {}; // markah tetap setiap penjana, dianggar sekali daripada satu contoh
  const mk = (g) => (marksOf[g.id] ??= App.make(g, 'm').m);
  /* gabung penjana daripada satu bab supaya jumlah markah tepat */
  function combo(c, seed, target, used) {
    const gs = shuf(c.gens, seed);
    const go = (i, left, acc) => {
      if (!left && acc.length) return acc;
      for (let k = i; k < gs.length; k++) {
        if (used.has(gs[k].id)) continue;
        for (let t = 0; t < 1; t++) { const q = App.make(gs[k], seed + 'x' + k); if (q.m <= left) { const res = go(k + 1, left - q.m, [...acc, q]); if (res) return res; } }
      }
      return null;
    };
    const qs = go(0, target, []); if (!qs) return null;
    qs.forEach((q) => used.add(q.gen));
    return { ch: c.id, m: target, items: qs };
  }
  const shuf = (a, s) => { R.seed('sh' + s); return R.shuffle(a); };
  function p1(code) {
    const used = new Set(), out = [], T = shuf([5, 5, 5, 5, 5, 5, 5, 5, 6, 6, 6, 6], code), cs = shuf(App.chapters.filter((c) => !c.el), code + 'c');
    let i = 0; for (const c of [...cs, ...cs]) { if (i === 12) break; const q = combo(c, code + 'a' + i, T[i], used); if (q) { out.push(q); i++; } }
    const B = []; for (const c of shuf(App.chapters.filter((x) => !x.el), code + 'b')) { if (B.length === 3) break; const q = combo(c, code + 'b' + c.id, 8, used); if (q) B.push(q); }
    return [{ t: ['Bahagian A', 'Section A'], d: ['Jawab semua soalan.', 'Answer all questions.'], take: 12, m: 64, q: out }, { t: ['Bahagian B', 'Section B'], d: ['Jawab mana-mana dua soalan.', 'Answer any two questions.'], take: 2, m: 16, q: B }];
  }
  function p2(code) {
    const L1 = (sec, m) => shuf(App.long.filter((g) => g.sec === sec && (!m || g.m === m)), code + sec + (m || '')), w = (g) => { const q = App.make(g, code); return { ch: g.ch, m: q.m, items: [q] }; };
    const eight = L1('A', 8)[0], A = shuf([...L1('A', 7).slice(0, 6), eight], code + 'o');
    const B = L1('B').slice(0, 4), C = ['LC1', 'LC2', 'LC3', 'LC4'].map(App.gen);
    return [{ t: ['Bahagian A', 'Section A'], d: ['Jawab semua soalan.', 'Answer all questions.'], take: 7, m: 50, q: A.map(w) }, { t: ['Bahagian B', 'Section B'], d: ['Jawab mana-mana tiga soalan.', 'Answer any three questions.'], take: 3, m: 30, q: B.map(w) }, { t: ['Bahagian C', 'Section C'], d: ['Jawab mana-mana dua soalan.', 'Answer any two questions.'], take: 2, m: 20, q: C.map(w) }];
  }
  /* ujian pendek: 10 soalan campuran daripada tingkatan atau bab yang dipilih */
  function quick(code, form) {
    const cs = App.chapters.filter((c) => !form || c.f === +form), gs = []; let i = 0; const pools = shuf(cs, code).map((c) => shuf(c.gens, code + c.id));
    while (gs.length < 10) { const p = pools[i++ % pools.length]; if (p.length) gs.push(p.pop()); }
    const q = gs.map((g) => { const x = App.make(g, code); return { ch: App.chapters.find((c) => c.gens.includes(g)).id, m: x.m, items: [x] }; });
    return [{ t: ['Ujian pendek', 'Short test'], d: ['Jawab semua soalan.', 'Answer all questions.'], take: 10, m: q.reduce((s, x) => s + x.m, 0), q }];
  }
  const KIND = { k1: { t: ['Kertas 1', 'Paper 1'], min: 120, m: 80 }, k2: { t: ['Kertas 2', 'Paper 2'], min: 150, m: 100 }, u4: { t: ['Ujian pendek Tingkatan 4', 'Short test, Form 4'], min: 40 }, u5: { t: ['Ujian pendek Tingkatan 5', 'Short test, Form 5'], min: 40 } };
  const build = (kind, code) => (kind === 'k1' ? p1(code) : kind === 'k2' ? p2(code) : quick(code, kind[1]));
  return { build, KIND };
})();
