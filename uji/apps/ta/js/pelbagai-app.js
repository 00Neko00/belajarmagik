/* Sambungan js/pelbagai.js untuk TamilMagik (dwibahasa). Id bab ialah id topik. Soalan rawak bertanya maksud perkataan daripada senarai kata topik itu.
   Suara membaca teks Melayu atau Inggeris sahaja, jadi tulisan Tamil ditinggalkan dan ejaan rumi yang dibaca. */
(function () {
  const L = (a, b) => (window.LANG() === 'en' ? b : a), unit = (id) => COURSE.unit(id);
  const kata = (x) => `${L('Apakah maksud', 'What does')} <b>${x.t}</b> (${x.r})${L('?', ' mean?')}`, bunyi = (x) => `${L('Apakah bunyi huruf ini?', 'What sound is this letter?')} <b>${x.t}</b>`;
  PELBAGAI.pasang({
    lg: () => window.LANG(), tajuk: (id) => L(unit(id).ms, unit(id).en), warna: (id) => unit(id).color, latihan: (id) => `#latih-${id}`,
    rantai: true, fmt: (s) => s.replace(/[\u0B80-\u0BFF]+(?: [\u0B80-\u0BFF]+)*/g, '<bdi class="nv-as">$&</bdi>'),
    sebut: (h) => h.replace(/[\u0B80-\u0BFF]+/g, ' ').replace(/[()]/g, ''),
    soal: (id) => {
      const I = unit(id).items, W = I.filter((i) => i.type === 'word').map((i) => ({ t: i.ta, r: i.ro, m: L(i.ms, i.en) })), H = I.filter((i) => i.type === 'letter' || i.type === 'syll').map((i) => ({ t: i.ta, m: i.ro }));
      return W.length > 2 ? PELBAGAI.pilihan(W, kata) : PELBAGAI.pilihan(H, bunyi);
    },
  });
})();
