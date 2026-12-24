/* Sambungan js/pelbagai.js untuk JermanMagik (dwibahasa). Id bab ialah id topik. Soalan rawak bertanya maksud perkataan daripada senarai kata topik itu. */
(function () {
  const L = (a, b) => (window.LANG() === 'en' ? b : a), unit = (id) => COURSE.units.find((u) => u.id === id);
  const kata = (x) => `${L('Apakah maksud', 'What does')} <b lang="de">${x.t}</b>${L('?', ' mean?')}`;
  PELBAGAI.pasang({
    lg: () => window.LANG(), tajuk: (id) => L(...unit(id).title), warna: (id) => unit(id).color, latihan: (id) => `#l-${id}`,
    rantai: true,
    soal: (id) => PELBAGAI.pilihan(unit(id).words.map((w) => ({ t: w.de, m: L(w.ms, w.en) })), kata),
  });
})();
