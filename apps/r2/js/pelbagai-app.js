/* Sambungan js/pelbagai.js untuk RekaMagik Menengah. Id bab ialah "tingkatan/topik". Video dibina daripada isi penting dan urutan topik. */
(function () {
  const C = window.CURRICULUM, tx = (s) => { const [a, b] = String(s).split('|'); return window.LANG() === 'en' && b ? b : a; }, G = PELBAGAI.gambarNota;
  const unit = (id) => { const [t, k] = id.split('/'); return C[t].units.find((u) => u.id === k); }, besar = (s) => s.charAt(0).toUpperCase() + s.slice(1), dua = (f) => `${f(0)}|${f(1)}`;
  const acak = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }, n = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), L = (a, b) => window.L(a, b);
  for (const id in G) { const u = unit(id).raw, O = (u.O || [])[0];
    PELBAGAI.isi[id].v = u.p.map((x, i) => [x, G[id][i] || '']);
    if (O) PELBAGAI.isi[id].v.push([dua((i) => { const h = O.h.split('|'); return `${i ? 'Follow this order' : 'Ikut urutan ini'}: <b>${h[i] || h[0]}</b>.`; }), dua((i) => 'L:' + O.seq.map((s, k) => `${k + 1}. ${besar(s.split('|')[i] || s.split('|')[0])}`).join(' ; '))]); }
  // contoh kiraan dengan angka baharu setiap kali
  const KIRA = {
    '1/projek': () => { const a = n(4, 20), b = n(2, 10), c = n(1, 5), u = n(2, 9), k = a + b + c; return { q: L(`Kos bahan RM${a}, upah RM${b} dan overhed RM${c}. Keuntungan yang dikehendaki RM${u}. Berapakah harga jualan?`, `Materials cost RM${a}, labour RM${b} and overheads RM${c}. The profit wanted is RM${u}. What is the selling price?`), steps: [`${L('Kos', 'Cost')} = ${a} + ${b} + ${c} = RM${k}`, `${L('Harga jualan', 'Selling price')} = ${k} + ${u} = <b>RM${k + u}</b>`] }; },
    '2/mekanikal': () => { const a = n(4, 10) * 2, r = n(2, 5), p = r * n(5, 20); return { q: L(`Gear pemacu ada ${a} gigi dan gear dipacu ada ${a * r} gigi. Gear pemacu berpusing ${p} kali. Berapa kalikah gear dipacu berpusing?`, `The driver gear has ${a} teeth and the driven gear has ${a * r} teeth. The driver turns ${p} times. How many times does the driven gear turn?`), steps: [`${L('Nisbah gear', 'Gear ratio')} = ${a * r} ÷ ${a} = ${r}`, `${L('Putaran gear dipacu', 'Turns of the driven gear')} = ${p} ÷ ${r} = <b>${p / r}</b>`] }; },
    '2/elektrik': () => { if (Math.random() < 0.5) { const i = n(1, 6) / 10, r = n(2, 12) * 5; return { q: L(`Arus ${i} A mengalir melalui perintang ${r} Ω. Berapakah voltannya?`, `A current of ${i} A flows through a ${r} Ω resistor. What is the voltage?`), steps: ['V = I × R', `V = ${i} × ${r} = <b>${+(i * r).toFixed(2)} V</b>`] }; } const w = n(2, 20) * 100, j = n(2, 8); return { q: L(`Alat ${w} W digunakan selama ${j} jam. Berapakah tenaga dalam kWj?`, `A ${w} W appliance is used for ${j} hours. What is the energy in kWh?`), steps: [`${w} ÷ 1000 = ${w / 1000} kW`, `${L('Tenaga', 'Energy')} = ${w / 1000} × ${j} = <b>${+(w * j / 1000).toFixed(2)} ${L('kWj', 'kWh')}</b>`] }; },
  };
  PELBAGAI.pasang({
    lg: window.LANG, tajuk: (id) => unit(id).title, warna: (id) => unit(id).color, fig: (k) => window.V[k](), latihan: (id) => `#/latihan/${id}`,
    contoh: (id) => (KIRA[id] ? KIRA[id]() : null),
    soal: (id) => { const m = acak(unit(id).raw.m || [])[0]; return m && { q: tx(m[0]), choices: acak(m.slice(1, 5)).map((s) => besar(tx(s))), answer: besar(tx(m[1])), why: tx(m[5]) }; },
  });
})();
