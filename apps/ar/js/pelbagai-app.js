/* Sambungan js/pelbagai.js untuk ArabMagik (dwibahasa). Id bab ialah id topik. Soalan rawak bertanya maksud perkataan daripada senarai kata topik itu.
   Suara membaca teks Melayu atau Inggeris sahaja, jadi tulisan Arab ditinggalkan dan ejaan rumi yang dibaca. */
(function () {
  const L = (a, b) => (window.LANG() === 'en' ? b : a), unit = (id) => SOAL.unit(id);
  const kata = (x) => `${L('Apakah maksud', 'What does')} <b>${x.t}</b> (${x.r})${L('?', ' mean?')}`, bunyi = (x) => `${L('Apakah nama huruf ini?', 'What is this letter called?')} <b>${x.t}</b>`;
  PELBAGAI.pasang({
    lg: () => window.LANG(), tajuk: (id) => L(unit(id).ms, unit(id).en), warna: (id) => unit(id).color, latihan: (id) => `#latihan-${id}`,
    rantai: true, rtl: true, fmt: (s) => s.replace(/[\u0600-\u06FF]+(?: [\u0600-\u06FF]+)*/g, '<bdi class="nv-as">$&</bdi>'),
    sebut: (h) => h.replace(/[\u0600-\u06FF]+/g, ' ').replace(/[()]/g, ''),
    soal: (id) => {
      const u = unit(id);
      if (u.letters) return PELBAGAI.pilihan(LETTERS.slice(...u.letters).map((l) => ({ t: l.c, m: l.r[window.LANG() === 'en' && l.r[1] !== undefined ? 1 : 0] })), bunyi);
      return PELBAGAI.pilihan(SOAL.words(u).map((w) => ({ t: w.ar, r: RUMI(w.ar).replace(/[()]/g, ''), m: L(w.ms, w.en) })), kata);
    },
  });
})();
