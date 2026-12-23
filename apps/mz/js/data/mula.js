/* Pembantu data / helpers used by the data files */
(function () {
  const M = window.MZ, L = (a, b) => window.L(a, b), tx = (s) => window.ENGINE.tx(s), V = M.V;
  const fig = (list) => () => `<div class="figs">${list.map(([h, c]) => `<figure>${h()}${tx(c)}</figure>`).join('')}</div>`;
  const N = { fig, not: (d, c) => [() => M.simbol0(d), c || `${M.N1[d]}`], rehat: (d, c) => [() => M.simbol('r' + d), c], sim: (k, c) => [() => M.simbol(k), c], jari: (p) => [() => V.rekoder(p), `${M.nm(p)}${M.midi(p) >= 72 ? '′' : ''}`],
    alat: (ids) => () => `<div class="audg">${ids.map((i) => M.btn(M.dram(i), window.ENGINE.cap(tx(window.ALAT[i].n)), 'sm')).join('')}</div>`,
    aud: (list) => () => `<div class="audg">${list.map(([p, l]) => M.btn(p, tx(l), 'sm')).join('')}</div>`,
    kad: (s, o, p, t) => () => `<div class="mkad">${t ? `<h5>${tx(t)}</h5>` : ''}${M.staf(s, o)}${M.btn({ s, ...(p || {}) })}</div>`,
    lagu: (id) => () => { const g = M.LAGU[id]; return `<div class="mkad"><h5>${g.t}</h5><p>${tx(g.a)}</p>${M.staf(g.p.s, { ...g.o, label: true })}${M.btn(g.p)}</div>`; },
    karya: (id) => () => { const g = M.KARYA[id]; return `<div class="mkad"><h5>${g.t}</h5><p>${g.c}</p>${M.staf(g.p.s, g.o)}${M.btn(g.p)}</div>`; },
    maksud: 'Apakah maksud <b>{x}</b>?|What does <b>{x}</b> mean?', istilah: 'Apakah istilah bagi “{y}”?|What is the term for “{y}”?' };
  window.MD = N;
})();
