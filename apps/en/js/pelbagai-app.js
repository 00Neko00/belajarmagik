/* Sambungan js/pelbagai.js untuk EnglishMagik. Id bab ialah "tahun/topik". Soalan rawak datang daripada penjana soalan app sendiri. */
(function () {
  const C = window.CURRICULUM, E = window.ENGINE, unit = (id) => { const [t, k] = id.split('/'); return C[t].units.find((u) => u.id === k); };
  PELBAGAI.pasang({
    lg: () => 'en', tajuk: (id) => unit(id).title, warna: (id) => unit(id).color, latihan: (id) => `#/latihan/${id}`,
    soal: (id) => {
      const gens = unit(id).gens.filter((g) => g[2] > 0 && !g[0].startsWith('kbat') && !E.G[g[0]].subjOnly);
      for (let n = 0; n < 40 && gens.length; n++) {
        const g = E.R.pick(gens), x = E.G[g[0]](g[1]);
        // soalan yang memerlukan gambar, petikan atau butang bunyi kekal dalam latihan
        if (x.petikan || /<(svg|img|button|audio)/.test(x.q + x.choices.join('')) || x.q.replace(/<[^>]+>/g, '').length > 170 || x.choices.length < 2) continue;
        return { q: x.q, choices: x.choices, answer: x.answer, why: (x.steps || []).join(' ') };
      }
      return null;
    },
  });
})();
