/* Sambungan js/pelbagai.js untuk BahasaMagik Menengah (bahasa Melayu sahaja). Id bab ialah "tingkatan/topik". Soalan rawak daripada bank pilihan (e) dan betul/salah (tf) topik itu. */
(function () {
  const C = window.CURRICULUM, unit = (id) => { const [t, k] = id.split('/'); return C[t].units.find((u) => u.id === k); };
  const acak = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  PELBAGAI.pasang({
    lg: () => 'ms', tajuk: (id) => unit(id).title, warna: (id) => unit(id).color, latihan: (id) => `#/latihan/${id}`,
    soal: (id) => { const d = unit(id).data, bs = ['Betul', 'Salah'], e = (d.e || []).map((x) => ({ q: x[0], choices: acak([x[1], ...acak(x[2]).slice(0, 3)]), answer: x[1], why: x[3] })), s = (d.tf || []).map((x) => ({ q: x[0], choices: bs, answer: bs[x[1] ? 0 : 1], why: x[2] })); return acak(Math.random() < 0.3 && s.length ? s : e.length ? e : s)[0]; },
  });
})();
