/* Sambungan js/pelbagai.js untuk FizikMagik. */
(function () {
  const Z = window.FZ, ch = (id) => Z.CH.find((c) => c.id === id);
  PELBAGAI.pasang({
    lg: Z.LANG.get, tajuk: (id) => ch(id).t, warna: (id) => ch(id).c, fig: (k) => Z.F[k](), latihan: () => '#latihan',
    contoh: (id) => { const g = Z.R.shuffle(Z.GENS.filter((x) => x.ch === id))[0]; if (!g) return null; const z = Z.build(g); return { q: z.q + (z.fig || ''), steps: [...z.steps, `${Z.t('Jawapan|Answer')}: <b>${z.answer}</b>`] }; },
    soal: (id) => { const z = Z.buildM(Z.R.pick(Z.MCQ.filter((x) => x.ch === id))); return z.fig ? null : { q: z.q, choices: z.choices, answer: z.answer, why: z.steps[0] }; },
  });
})();
