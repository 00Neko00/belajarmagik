/* Sambungan js/pelbagai.js untuk MandarinMagik (dwibahasa). Id bab ialah id topik. Soalan rawak bertanya maksud perkataan daripada senarai kata topik itu.
   Suara membaca teks Melayu atau Inggeris sahaja, jadi aksara Cina ditinggalkan dan ejaan rumi yang dibaca. */
(function () {
  const L = (a, b) => (window.LANG() === 'en' ? b : a), unit = (id) => LESSONS.find((l) => l.id === id);
  const kata = (x) => `${L('Apakah maksud', 'What does')} <b>${x.t}</b> (${x.r})${L('?', ' mean?')}`;
  PELBAGAI.pasang({
    lg: () => window.LANG(), tajuk: (id) => L(unit(id).ms, unit(id).en), warna: (id) => unit(id).color, latihan: (id) => `#l-${id}`,
    rantai: true, fmt: (s) => s.replace(/[\u4E00-\u9FFF]+(?: [\u4E00-\u9FFF]+)*/g, '<bdi class="nv-as">$&</bdi>'),
    sebut: (h) => h.replace(/[\u4E00-\u9FFF]+/g, ' ').replace(/[()]/g, ''),
    soal: (id) => PELBAGAI.pilihan(unit(id).w.split(' ').map((z) => { const w = WORDS[z]; return { t: w.z, r: w.p, m: L(w.ms, w.en) }; }), kata),
  });
})();
