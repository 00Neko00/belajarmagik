/* Sambungan js/pelbagai.js untuk KimiaMagik. */
(function () {
  const bab = (id) => BAB.find((b) => b.id === +id), rawak = (a) => a[Math.floor(Math.random() * a.length)];
  const HUJAH = {}; // hujah rajah yang sama seperti dalam nota
  BAB.forEach((b) => b.notes.forEach((n) => n[2].forEach((x) => { if (x && x.fig && !(x.fig in HUJAH)) HUJAH[x.fig] = x.a; })));
  PELBAGAI.pasang({
    lg: LANG, fmt: F, tajuk: (id) => bab(id).t, warna: (id) => bab(id).c, fig: (k) => fig(k, HUJAH[k]), latihan: (id) => `#bab-${id}-latihan`,
    anim: (id) => { const k = bab(id).notes.flatMap((n) => n[2]).map((x) => x && x.anim).filter(Boolean)[0]; return k && ANIMS[k] ? ANIMS[k].steps.map((s, i) => ({ say: s[1], sec: s[0], lukis: (el, p) => { let c = el.querySelector('canvas'); if (!c) { el.innerHTML = '<canvas></canvas>'; c = el.firstChild; } animBingkai(c, k, i, p); } })) : []; },
    contoh: (id) => { const g = GENS.forCh(+id); if (!g.length) return null; const x = GENS.make(rawak(g)); return { q: F(x.q), steps: [F(x.ex), `${T('Jawapan|Answer')}: <b>${F(x.o[0])}</b>`] }; },
    soal: (id) => { const x = rawak(bab(id).q); return { q: F(x[1]), choices: [0, 1, 2, 3].sort(() => Math.random() - 0.5).map((i) => F(x[2][i])), answer: F(x[2][0]), why: F(x[3]) }; },
  });
})();
