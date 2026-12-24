/* Pasangkan lukisan js/lukis-menengah.js pada setiap ayat js/isi-m2.js. Ayat tidak disentuh: rakaman suara merujuk ayat itu. */
(function () {
  for (const id in RAJAH_M2) (PELBAGAI.isi[id] || { v: [] }).v.forEach((b, i) => { if (RAJAH_M2[id][i]) b[1] = `fig:m ${id}.${i}`; });
})();
