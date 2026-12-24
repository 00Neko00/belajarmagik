/* Sambungan js/pelbagai.js untuk JepunMagik (dwibahasa). Id bab ialah id topik. Soalan rawak bertanya maksud perkataan daripada senarai kata topik itu.
   Suara membaca teks Melayu atau Inggeris sahaja, jadi tulisan Jepun ditinggalkan dan ejaan rumi yang dibaca. */
(function () {
  const L = (a, b) => (window.LANG() === 'en' ? b : a), unit = (id) => COURSE.unit(id);
  const kata = (x) => `${L('Apakah maksud', 'What does')} <b>${x.t}</b> (${x.r})${L('?', ' mean?')}`, bunyi = (x) => `${L('Apakah bunyi huruf ini?', 'What sound is this letter?')} <b>${x.t}</b>`;
  PELBAGAI.pasang({
    lg: () => window.LANG(), tajuk: (id) => unit(id).title, warna: (id) => unit(id).color, latihan: (id) => `#latih-${id}`,
    rantai: true, fmt: (s) => s.replace(/[\u3040-\u30FF\u4E00-\u9FFF]+(?: [\u3040-\u30FF\u4E00-\u9FFF]+)*/g, '<bdi class="nv-as">$&</bdi>'),
    sebut: (h) => h.replace(/[\u3040-\u30FF\u4E00-\u9FFF]+/g, ' ').replace(/[()]/g, ''),
    soal: (id) => {
      const u = unit(id), W = u.words.map((w) => ({ t: KANA.text(w.jp), r: KANA.romaji(w.jp), m: L(w.ms, w.en) }));
      return u.kana.length ? PELBAGAI.pilihan(u.kana.filter((c) => !ENGINE.NOQUIZ.includes(c)).map((c) => ({ t: c, m: KANA.of(c) })), bunyi) : PELBAGAI.pilihan(W, kata);
    },
  });
})();
