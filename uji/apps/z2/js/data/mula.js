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
    /** kad skel dan kad tiga kord primer (sekolah menengah) */
    skel: (k, jenis = 'harmonik', clef) => () => { const mn = /minor/.test(k), n = M.skala(k, jenis), low = clef === 'bass' ? n.map((p) => p.replace(/\d/, (d) => d - (M.midi(n[0]) > 64 ? 2 : 1))) : n, up = low.map((p) => p + 'q').join(' '), t = M.keyName(k) + (mn ? (jenis === 'asli' ? L(' asli', ' (natural)') : L(' harmonik', ' (harmonic)')) : ''); return `<div class="mkad"><h5>${t}</h5>${M.staf(up + ' ||', { key: M.KEYS[k], clef, label: true })}${M.btn({ s: up + ' ' + [...low].reverse().slice(1).map((p) => p + 'q').join(' '), bpm: 150 })}</div>`; },
    primer: (k) => () => { const c = ['I', 'IV', 'V'].map((d) => ({ d, ...M.kord(k, d) })), s = c.map((x) => M.low(x.n).join(',') + 'w').join(' | ') + ' ||'; return `<div class="mkad"><h5>${L('Kord primer', 'Primary chords')}: ${M.keyName(k)}</h5>${M.staf(s, { key: M.KEYS[k] })}<p>${c.map((x) => `<b>${M.roman(k, x.d)}</b> ${x.name} (${x.n.map(M.nm).join(' ')})`).join(' · ')}</p>${M.btn({ s: ['I', 'IV', 'V', 'I'].map((d) => M.low(M.kord(k, d).n).join(',') + 'h').join(' '), bpm: 84 })}</div>`; },
    gitar: (list) => () => `<div class="figs">${list.map((k) => `<figure>${V.kord(k)}${M.KORD[k][2]}${M.btn({ s: M.kordMidi(k).map((m) => ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'][m % 12] + (Math.floor(m / 12) - 1)).join(',') + 'h', i: 'gitar', bpm: 70 }, '', 'sm')}</figure>`).join('')}</div>`,
    maksud: 'Apakah maksud <b>{x}</b>?|What does <b>{x}</b> mean?', istilah: 'Apakah istilah bagi “{y}”?|What is the term for “{y}”?' };
  window.MD = N;
})();
