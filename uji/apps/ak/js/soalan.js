/* Membina soalan objektif daripada bank dalam bab4.js dan bab5.js. Benih sama memberi soalan sama. */
(function () {
  'use strict';
  const { bab, fmt, rng, P, G } = window.AM;
  const both = (s) => (s.includes('|') ? s.split('|') : [s, s]);

  /** soalan bank -> {q, o:[4 pilihan], a: indeks jawapan, w, k, bab} */
  function fromBank(id, raw, r) {
    const o = r.shuffle([0, 1, 2, 3]);
    return { bab: id, q: raw[0], o: o.map((i) => raw[1 + i]), a: o.indexOf(0), w: raw[5], k: raw[6] === 'k' };
  }
  /** soalan pengiraan; unit lalai RM, atau akhiran seperti '%' */
  function fromGen(id, f, r) {
    const [q, ans, wrong, w, unit] = f(r), show = (n) => { if (unit == null) return `RM${fmt(n)}|RM${fmt(n)}`; const [a, b] = both(unit); return `${fmt(n)}${a.trimEnd()}|${fmt(n)}${b.trimEnd()}`; };
    const seen = new Set([fmt(ans)]), out = [], step = Math.max(1, Math.pow(10, Math.floor(Math.log10(Math.abs(ans) || 1)) - 1));
    for (const x of wrong) if (Number.isFinite(x) && x >= 0 && !seen.has(fmt(x)) && out.length < 3) { seen.add(fmt(x)); out.push(x); }
    for (let k = 1; out.length < 3; k++) { const x = Math.round((ans + (k % 2 ? 1 : -1) * k * step) * 100) / 100; if (x > 0 && !seen.has(fmt(x))) { seen.add(fmt(x)); out.push(x); } }
    const o = r.shuffle([ans, ...out]);
    return { bab: id, q, o: o.map(show), a: o.indexOf(ans), w, k: false, calc: true };
  }

  /** n soalan daripada senarai bab, diagihkan seimbang. o: {kbat: true} untuk KBAT sahaja */
  function set(ids, n, seed, o = {}) {
    const r = rng(seed), pools = ids.map((id) => {
      const b = bab[id], q = r.shuffle(b.q.filter((x) => !o.kbat || x[6] === 'k')).map((x) => () => fromBank(id, x, r));
      if (!o.kbat) (b.g || []).forEach((f, i) => q.splice(1 + i * 3, 0, () => fromGen(id, f, r)));
      return q;
    });
    const out = []; let guard = 0;
    const order = r.shuffle(pools);
    while (out.length < n && guard++ < 60) for (const p of order) { if (out.length >= n) break; if (p.length) out.push(p.shift()()); }
    // bank habis: tambah soalan pengiraan dengan angka baharu
    const gens = ids.flatMap((id) => (bab[id].g || []).map((f) => [id, f]));
    while (out.length < n && gens.length && !o.kbat) { const [id, f] = r.pick(gens); out.push(fromGen(id, f, r)); }
    return r.shuffle(out);
  }

  /** Soalan 1 Kertas 2: padankan maksud dengan istilah */
  function istilah(r) {
    const all = Object.values(bab).flatMap((b) => b.T), pick = r.some(all, 10), extra = r.some(all.filter((x) => !pick.includes(x)), 4), opts = [...pick, ...extra].map((x) => x[0]).sort((a, b) => a.localeCompare(b));
    return { info: '', sheets: [{ k: 'S', t: 'Pilih istilah yang betul|Choose the correct term', h0: 'Maksud|Meaning', h: ['Istilah|Term'], rows: pick.map(([t, d]) => ({ b: d, c: [P(t, opts)] })) }] };
  }
  window.AM.soalan = { set, istilah };
})();
