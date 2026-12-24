/* Sambungan js/pelbagai.js untuk MuzikMagik Menengah (Bahasa Melayu dan English). Id bab ialah "tingkatan/topik". Soalan rawak datang daripada bank soalan topik itu; soalan KBAT dan soalan bergambar kekal dalam latihan. */
(function () {
  const C = window.CURRICULUM, E = window.ENGINE, unit = (id) => { const [t, k] = id.split('/'); return C[t].units.find((u) => u.id === k); };
  PELBAGAI.pasang({
    lg: () => window.LANG(), tajuk: (id) => unit(id).title, warna: (id) => unit(id).color, latihan: (id) => `#/latihan/${id}`,
    soal: (id) => {
      const s = unit(id).specs().filter((x) => !x.kb);
      for (let n = 0; n < 40 && s.length; n++) {
        const x = E.R.pick(s).make(), semua = x.q + (x.choices || []).join('');
        if (!x.choices || x.choices.length < 2 || /<(svg|img|button|audio)/.test(semua) || x.q.replace(/<[^>]+>/g, '').length > 170) continue;
        return { q: x.q, choices: x.choices, answer: x.answer, why: (x.steps || []).join(' ') };
      }
      return null;
    },
  });
})();
