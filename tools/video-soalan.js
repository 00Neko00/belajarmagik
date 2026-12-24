/* Soalan dalam video: murid boleh menekan jawapan, pilihan A hingga D dibaca, dan main semula memberi soalan lain.
   Video pertama setiap topik rendah guna soalan tetap (js/soalan-video/<app>.js) supaya ayatnya boleh dirakam.
   Dipanggil oleh tools/build.js selepas app dibina. Selamat dijalankan berulang kali: node tools/video-soalan.js */
const fs = require('fs'), path = require('path'), ROOT = path.join(__dirname, '..'), APPS = path.join(ROOT, 'apps');
const PELBAGAI = [
  ['  function babak(id) {\n', `  // ---------- soalan dalam video (tools/video-soalan.js) ----------
  const tetap = (id) => ((window.SOALAN_VIDEO || {})[lgS()] || {})[id] || null, lgS = () => (en() ? 'en' : 'ms');
  const noktah = (s) => { s = polos(s).trim(); return /[.!?]$/.test(s) ? s : s + '.'; };
  function babak(id, lagi) {
`],
  ['let q = null; for (let i = 0; i < 30 && !q; i++) { const x = cuba(() => A.soal', 'let q = lagi ? null : tetap(id); for (let i = 0; i < 30 && !q; i++) { const x = cuba(() => A.soal'],
  ["`<b>${'ABCDEF'[i]}</b><span>${o}</span>`, 'pilihan'))", "`<b>${'ABCDEF'[i]}</b><span>${o}</span>`, 'pilihan').replace('<div ', `<div role=\"button\" tabindex=\"0\" data-jw=\"${i}\" `))"],
  ["p(false), { sec: 9, rawak: true });", "p(false), { sec: 9, rawak: true, soal: true, baca: [L('Jeda dan fikir.', 'Pause and think.'), q.sebut || q.q, ...q.choices.map((o, i) => `${'ABCDEF'[i]}: ${noktah(o)}`)] });"],
  ["p(true), { sec: 6, rawak: true });", "p(true), { sec: 6, rawak: true, betul: q.choices.indexOf(q.answer), baca: [`${L('Jawapannya', 'The answer is')} ${noktah(q.answer)}`, ...(polos(q.why || '').trim() ? [q.why] : [])] });"],
  ["polos(b.say).split(' ').length * 0.42 + 1.2)", "polos((b.baca || [b.say]).join(' ')).split(' ').length * 0.42 + 1.2)"],
  ['suara: simpan() !== \'0\', baca: 0,', "suara: simpan() !== '0', pilih: null, baca: 0,"],
  ["const n = V.baca, u = new SpeechSynthesisUtterance(sebutan(V.B[V.i].say)); u.voice = v; u.lang = v.lang; u.rate = V.lambat ? 0.75 : 1; u.onend = u.onerror = () => { if (n === V.baca) V.sebut = false; }; V.sebut = true; V.had = performance.now() + 45000; S.cancel(); S.speak(u); V.u = u; };",
    `const n = V.baca, b = V.B[V.i], depan = b.betul === undefined || V.pilih === null ? [] : [V.pilih === b.betul ? L('Betul!', 'Correct!') : L('Belum tepat.', 'Not quite.')];
      V.sebut = true; V.had = performance.now() + 45000; S.cancel();
      V.u = [...depan, ...(b.baca || [b.say])].map((t, i, semua) => { const u = new SpeechSynthesisUtterance(sebutan(t)); u.voice = v; u.lang = v.lang; u.rate = V.lambat ? 0.75 : 1;
        if (b.soal) u.onstart = () => { if (n === V.baca) papan.querySelectorAll('[data-jw]').forEach((x) => x.classList.toggle('dibaca', +x.dataset.jw === i - 2)); };
        u.onend = u.onerror = () => { if (n === V.baca && i === semua.length - 1) { V.sebut = false; papan.querySelectorAll('.dibaca').forEach((x) => x.classList.remove('dibaca')); } }; return u; }); V.u.forEach((u) => S.speak(u)); };`],
  ["muatkan(); $('.nv-c').innerHTML = b.say;", `muatkan(); $('.nv-c').innerHTML = b.say; if (b.soal) V.pilih = null;
      if (b.betul !== undefined && V.pilih !== null) { const x = papan.querySelectorAll('.pilihan')[V.pilih], ya = V.pilih === b.betul; if (x && !ya) { x.classList.add('salah'); x.insertAdjacentHTML('beforeend', '<i>✗</i>'); } $('.nv-c').innerHTML = \`<b class="\${ya ? 'nv-ya' : 'nv-tak'}">\${ya ? L('Betul!', 'Correct!') : L('Belum tepat.', 'Not quite.')}</b> \${b.say}\`; }`],
  ['V.T += dt; V.p = Math.min(1, V.p + dt / masa(b));', 'V.T += dt; V.p = Math.min(b.soal && V.sebut && now < V.had ? Math.max(V.p, 0.35) : 1, V.p + dt / masa(b)); // masa berfikir bermula selepas pilihan habis dibaca'],
  ['V.B = babak(id); V.i = 0; }', 'V.B = babak(id, true); V.i = 0; }'],
  ['V.pergi = pergi; V.set', "V.jawab = (j) => { if (!V.B[V.i].soal) return; V.pilih = j; const dulu = j; pergi(V.i + 1); V.pilih = dulu; }; V.pergi = pergi; V.set"],
  ["  document.addEventListener('click', (e) => {\n    const b = e.target.closest('[data-nx]');", `  const tekan = (e) => { const x = e.target.closest && e.target.closest('.nv-f [data-jw]'); if (!x || (e.type === 'keydown' && e.key !== 'Enter' && e.key !== ' ')) return; e.preventDefault(); buka(x.closest('.nv')).jawab(+x.dataset.jw); };
  document.addEventListener('click', tekan); document.addEventListener('keydown', tekan);
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-nx]');`],
];
const VIDEO = [
  ['  function soalan(S, u) {\n', `  // ---------- soalan dalam video (tools/video-soalan.js) ----------
  const tetap = (S) => ((window.SOALAN_VIDEO || {})[L('ms', 'en')] || {})[\`\${S.t}/\${S.id}\`] || null, noktah = (s) => (/[.!?]$/.test(s) ? s : s + '.');
  function soalan(S, u, lagi) {
`],
  ['if (!window.ANEKA || !ANEKA.bank) return []; const b = ANEKA.bank(u); let q = null;', 'if (!window.ANEKA || !ANEKA.bank) return []; const b = ANEKA.bank(u); let q = lagi ? null : tetap(S); const st = { j: null };'],
  ['r = sg(p, 0.1 + j * 0.06, 0.22 + j * 0.06); return', 'r = sg(p, 0.1 + j * 0.06, 0.22 + j * 0.06), tak = jwb && st.j === j && j !== a; return'],
  ['(jwb ? (ok ? 1 : 0.4) : r)', '(jwb ? (ok || tak ? 1 : 0.4) : r)'], ["ok ? '#c9f2df' : '#f4f7fb', ok ? '#168a5c' : '#b9c4d6', ok ? 4 : 2, 11)", "ok ? '#c9f2df' : tak ? '#ffe1dc' : '#f4f7fb', ok ? '#168a5c' : tak ? '#c0392b' : '#b9c4d6', ok || tak ? 4 : 2, 11)"],
  ["'✅', 20, sg(p, 0.05, 0.2)) : ''}", "'✅', 20, sg(p, 0.05, 0.2)) : tak ? emo(PX + 366, y + h / 2 - 3.5, '❌', 20, 1) : ''}"],
  ["sec: 9, d: (p, T) => lukis(p, T, false) }, { say: `${L('Jawapannya', 'The answer is')} <b>${esc(C[a])}</b>. ${esc(sebab)}`, sec: 5,",
    `sec: 9, soal: st, baca: [L('Berhenti dan fikir!', 'Stop and think!'), q.sebut || s, ...C.map((c, j) => \`\${'ABCD'[j]}: \${noktah(c)}\`)].join(' '),
      kena: (x, y) => { const h = Math.min(42, 164 / C.length), j = Math.floor((y - PY - 90) / h); return x > PX + 20 && x < PX + 392 && j >= 0 && j < C.length ? j : null; }, d: (p, T) => lukis(p, T, false) },
    { get say() { return \`\${st.j === null ? '' : \`<b>\${st.j === a ? L('Betul!', 'Correct!') : L('Belum tepat.', 'Not quite.')}</b> \`}\${L('Jawapannya', 'The answer is')} <b>\${esc(C[a])}</b>. \${esc(sebab)}\`; }, get baca() { return \`\${st.j === null ? '' : st.j === a ? L('Betul! ', 'Correct! ') : L('Belum tepat. ', 'Not quite. ')}\${L('Jawapannya', 'The answer is')} \${noktah(C[a])} \${sebab}\`; }, sec: 5,`],
  ['  function babak(t, id) {', '  function babak(t, id, lagi) {'], ['B.push(...soalan(S, u));', 'B.push(...soalan(S, u, lagi));'],
  ["plain(b.say).split(' ').length * 0.42 + 1)", "plain(b.baca || b.say).split(' ').length * 0.42 + 1)"],
  ['SUARA.kemas(plain(S.B[V.i].say), l)', 'SUARA.kemas(plain(V.S.B[V.i].baca || V.S.B[V.i].say), l)'],
  ["const pergi = (i) => { V.i = Math.max(0, Math.min(S.B.length - 1, i)); V.p = 0; const b = S.B[V.i], r = $('.vm-r');", "const pergi = (i) => { V.i = Math.max(0, Math.min(S.B.length - 1, i)); V.p = 0; const b = S.B[V.i], r = $('.vm-r'); if (b.soal) b.soal.j = null; svg.style.cursor = b.kena ? 'pointer' : ''; r.max = S.B.length - 1;"],
  ['V.p = Math.min(1, V.p + dt / masa(b));', 'V.p = Math.min(b.soal && V.baca && now < V.had ? Math.max(V.p, 0.35) : 1, V.p + dt / masa(b)); // masa berfikir bermula selepas pilihan habis dibaca'],
  ['if (V.i === S.B.length - 1) V.i = 0;', 'if (V.i === S.B.length - 1) { S = V.S = babak(d.t, d.id, true); V.i = 0; }'],
  ['    pergi(0); return V;\n', `    /* Tekan pilihan jawapan pada gambar, atau kekunci A hingga D semasa video dimainkan. */
    const jawab = (j) => { const b = S.B[V.i]; if (!b.soal || j === null) return; b.soal.j = j; pergi(V.i + 1); };
    svg.addEventListener('click', (e) => { const b = S.B[V.i], m = b.kena && svg.getScreenCTM(); if (!m) return; const t = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse()); jawab(b.kena(t.x, t.y)); });
    document.addEventListener('keydown', (e) => { const b = kini === V && S.B[V.i], j = 'abcd'.indexOf(String(e.key).toLowerCase()); if (b && b.soal && j >= 0 && e.key.length === 1 && !e.ctrlKey && !e.metaKey && !/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) && j < b.soal.n) jawab(j); });
    pergi(0); return V;
`],
];
VIDEO.push(['const st = { j: null };', 'const st = { j: null, n: 4 };'], ["const s = plain(q.q), C = q.choices.map(plain),", "const s = plain(q.q), C = q.choices.map(plain); st.n = C.length; const"], ['S = babak(d.t, d.id), $ =', '$ ='], ["svg = $('.vm-s svg');\n", "svg = $('.vm-s svg'); let S = babak(d.t, d.id);\n"]);
const CSS = `
/* soalan yang boleh ditekan dalam video (tools/video-soalan.js) */
.nv-i.pilihan[data-jw] { cursor: pointer; } .nv-i.pilihan[data-jw]:hover, .nv-i.pilihan[data-jw]:focus-visible { border-color: #3b3bff; background: #eef0ff; outline: none; } .nv-i.pilihan.dibaca { border-color: #1b2140; background: #fff3c4; }
.nv-i.pilihan.salah { opacity: 1 !important; border-color: #c0392b; background: #ffe1dc; } .nv-i.pilihan.salah i { margin-left: auto; font-style: normal; font-weight: 700; color: #c0392b; } .nv-ya { color: #116b46; } .nv-tak { color: #a93226; }
`;
const tampal = (f, L) => { let s = fs.readFileSync(f, 'utf8'); if (s.includes('tools/video-soalan.js')) return; for (const [a, b] of L) { if (s.split(a).length !== 2) throw new Error(`${path.relative(ROOT, f)} telah berubah: semak tools/video-soalan.js (${a.slice(0, 70)})`); s = s.replace(a, () => b); } fs.writeFileSync(f, s); };
module.exports = function (ids) {
  for (const id of ids || fs.readdirSync(APPS)) { const A = path.join(APPS, id), ada = (f) => fs.existsSync(path.join(A, f));
    if (ada('js/pelbagai.js')) { tampal(path.join(A, 'js/pelbagai.js'), PELBAGAI); const c = path.join(A, 'css/pelbagai.css'), s = fs.readFileSync(c, 'utf8'); if (!s.includes('tools/video-soalan.js')) fs.writeFileSync(c, s.trimEnd() + '\n' + CSS); }
    if (ada('js/video.js')) tampal(path.join(A, 'js/video.js'), VIDEO);
    if (fs.existsSync(path.join(ROOT, `js/soalan-video/${id}.js`))) { const h = path.join(A, 'index.html'), s = fs.readFileSync(h, 'utf8'), t = `<script src="../../js/soalan-video/${id}.js"></script>`; if (!s.includes(t)) fs.writeFileSync(h, s.replace('<script src="../../js/bridge.js"', t + '<script src="../../js/bridge.js"')); }
  }
};
if (require.main === module) { module.exports(); console.log('soalan video siap'); }
