/* Sambungan js/pelbagai.js untuk GeografiMagik Menengah (bahasa Melayu sahaja). Id bab ialah "tingkatan/topik". Soalan rawak daripada bank fakta (p) dan betul/salah (tf) topik itu; pilihan salah ialah jawapan lain daripada soalan yang sama. */
(function () {
  const C = window.CURRICULUM, unit = (id) => { const [t, k] = id.split('/'); return C[t].units.find((u) => u.id === k); };
  const acak = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const besar = (s) => s.replace(/^((?:<[^>]+>|[^\p{L}<&])*)(\p{Ll})/u, (m, a, b) => a + b.toUpperCase());
  PELBAGAI.pasang({
    lg: () => 'ms', tajuk: (id) => unit(id).title, warna: (id) => unit(id).color, latihan: (id) => `#/latihan/${id}`,
    soal: (id) => {
      const d = unit(id).data, bs = ['Betul', 'Salah'], satu = (a) => a.split('|')[0]; // jawapan bank ditulis "utama|ejaan lain"; hanya yang utama dipaparkan
      const p = (d.p || []).flatMap((g) => g.i.map(([c, a, why]) => ({ q: besar(g.q.replace('{c}', c)), answer: satu(a), why, lain: [...new Set(g.i.map((x) => satu(x[1])))].filter((x) => x !== satu(a)) }))).filter((x) => x.lain.length).map(({ lain, ...x }) => ({ ...x, choices: acak([x.answer, ...acak(lain).slice(0, 3)]) }));
      const s = (d.tf || []).map(([q, ok, why]) => ({ q, choices: bs, answer: bs[ok ? 0 : 1], why }));
      return acak(Math.random() < 0.3 && s.length ? s : p.length ? p : s)[0];
    },
  });
})();
