/* Sambungan js/pelbagai.js untuk AkaunMagik. Contoh kiraan datang daripada penjana dalam bab4.js dan bab5.js. */
(function () {
  const A = window.AM, { tx } = A;
  const satu = (id, kira) => { for (let i = 0; i < 40; i++) { const x = A.soalan.set([id], 8, A.newSeed()).find((y) => !!y.calc === kira); if (x) return x; } return null; };
  PELBAGAI.pasang({
    lg: A.lang, tajuk: (id) => A.bab[id].t, warna: (id) => A.bab[id].c, latihan: (id) => `#latih-${id}`,
    contoh: (id) => { if (!(A.bab[id].g || []).length) return null; const x = satu(id, true); return x && { q: tx(x.q), steps: [tx(x.w), `${tx('Jawapan|Answer')}: <b>${tx(x.o[x.a])}</b>`] }; },
    soal: (id) => { const x = satu(id, false); return x && { q: tx(x.q), choices: x.o.map(tx), answer: tx(x.o[x.a]), why: tx(x.w) }; },
  });
})();
