/* Sambungan js/pelbagai.js untuk SejarahMagik Menengah. Id bab ialah "tingkatan/topik". Soalan rawak daripada KBAT dan betul/salah topik itu. */
(function () {
  const C = window.CURRICULUM, unit = (id) => { const [t, k] = id.split('/'); return C[t].units.find((u) => u.id === k); }, data = (id) => { const [t, k] = id.split('/'); return window.SJ[t].find((u) => u.id === k); };
  const acak = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  PELBAGAI.pasang({
    lg: () => (window.LANG.en ? 'en' : 'ms'), tajuk: (id) => unit(id).title, warna: (id) => unit(id).color, latihan: (id) => `#/latihan/${id}`,
    soal: (id) => { const d = data(id), bs = window.LANG.L(['Betul', 'Salah'], ['True', 'False']), k = (d.k || []).map((x) => ({ q: x[0], choices: acak([x[1], ...x[2]]), answer: x[1], why: x[3] })), s = (d.tf || []).map((x) => ({ q: x[0], choices: bs, answer: bs[x[1] ? 0 : 1], why: x[2] })); return acak(Math.random() < 0.5 && s.length ? s : k.length ? k : s)[0]; },
  });
})();
