/* Sambungan js/pelbagai.js untuk Sains Menengah. Sains tiada soalan kiraan rawak, jadi kad memberi soalan rawak daripada bank bab. */
(function () {
  const bab = (id) => BABS.find((b) => b.key === id), rawak = (a) => a[Math.floor(Math.random() * a.length)];
  PELBAGAI.pasang({
    lg: () => LANG, tajuk: (id) => bab(id).t, warna: (id) => bab(id).c, fig: (k) => diagSvg(k), latihan: (id) => `#latihan-${id}`,
    anim: (id) => { const k = (bab(id).a || [])[0]; return k ? ANIM[k].st.map((s, i) => ({ say: s[0], sec: Math.max(4, s[1] / 700), lukis: (el, p) => { el.innerHTML = animSvg(k, i, p); } })) : []; },
    soal: (id) => { const x = rawak(bab(id).q); return { q: tx(x[0]), choices: shuf(x.slice(1, 5)).map(tx), answer: tx(x[1]), why: tx(x[5]) }; },
  });
})();
