/* Rajah khas RBT Tingkatan 1–3 (isometri, fertigasi, analisis fungsi, mekanisme, litar, akuaponik, mekatronik, iklan). */
(function () {
  const V = window.V, { svg, t, ln, arr, ci, re, pa, em, bulbSym, cellSym, cog, INK, O, Y, B } = V.h;
  const L = (a, b) => window.L(a, b);
  const GR = '#36863b', WT = '#bfe3ff', GY = '#c9ced8';
  const tag = (x, y, s, o) => t(x, y, s, { s: 13.5, ...o });

  // ----- prinsip reka bentuk -----
  V.prinsip = () => {
    const P = [
      [L('imbangan', 'balance'), () => ci(24, 34, 12, B) + ci(76, 34, 12, B) + ln(50, 14, 50, 56, '#9aa6bd', 2, 'stroke-dasharray="4 5"')],
      [L('kontra', 'contrast'), () => re(12, 14, 38, 42, INK, INK, 0, 0) + re(50, 14, 38, 42, '#fff', INK, 1.5, 0) + ci(50, 35, 10, Y)],
      [L('penegasan', 'emphasis'), () => [12, 26, 74, 88].map((x) => ci(x, 35, 5, GY, INK, 1.5)).join('') + ci(50, 35, 14, O)],
      [L('harmoni', 'harmony'), () => ['#9cc7ff', '#6aa6f5', '#3c7fd9'].map((c, i) => ci(26 + i * 24, 35, 13, c, INK, 1.5)).join('')],
      [L('irama', 'rhythm'), () => pa('M8 40 q10 -24 21 0 t21 0 t21 0 t21 0', 'none', O, 4)],
      [L('kepelbagaian', 'variety'), () => ci(22, 34, 10, Y) + re(40, 24, 20, 20, B, INK, 2.5, 2) + pa('M80 22 L92 46 H68Z', '#ff9a7d', INK, 2.5)],
      [L('kesatuan', 'unity'), () => pa('M50 14 L78 34 H22Z', '#ff9a7d', INK, 2.5) + re(30, 34, 40, 24, Y, INK, 2.5, 0) + re(45, 42, 10, 16, B, INK, 2, 0)]];
    const at = [[8, 6], [112, 6], [216, 6], [320, 6], [60, 112], [164, 112], [268, 112]];
    return svg(428, 214, P.map(([n, f], i) => `<g transform="translate(${at[i][0]} ${at[i][1]})">${re(0, 2, 100, 70, '#fff', '#d5dcea', 2, 12)}${f()}${tag(50, 90, n, { s: 14 })}</g>`).join(''), 'vis-chart', L('tujuh prinsip reka bentuk', 'seven design principles'));
  };

  // ----- invensi dan inovasi -----
  V.invinov = () => {
    const bulb = (x, y, f) => pa(`M${x - 9} ${y + 24} C${x - 9} ${y + 12} ${x - 22} ${y + 8} ${x - 22} ${y - 8} A22 22 0 0 1 ${x + 22} ${y - 8} C${x + 22} ${y + 8} ${x + 9} ${y + 12} ${x + 9} ${y + 24}Z`, f) + re(x - 9, y + 24, 18, 14, GY);
    return svg(420, 178, re(8, 10, 160, 158, '#eef4ff', '#b9cdf0', 2, 16) + tag(88, 36, L('INVENSI', 'INVENTION'), { s: 15 }) + bulb(88, 82, '#fff1a8') + pa('M80 104 V82 L84 90 L88 80 L92 90 L96 82 V104', 'none', O, 2.5) + tag(88, 142, L('mentol pertama', 'the first bulb')) + tag(88, 160, L('belum pernah ada', 'never existed before'), { s: 12.5, f: '#55607a' })
      + arr(176, 86, 242, 86, O, 4) + tag(209, 68, L('ditambah', 'made')) + tag(209, 110, L('baik', 'better'))
      + re(250, 10, 162, 158, '#fff4ec', '#f3c4a8', 2, 16) + tag(331, 36, L('INOVASI', 'INNOVATION'), { s: 15 }) + bulb(331, 82, '#fff') + [0, 1, 2].map((i) => re(319 + i * 9, 72, 6, 20, Y, INK, 1.5, 1)).join('') + tag(331, 142, L('mentol LED', 'the LED bulb')) + tag(331, 160, L('lebih jimat tenaga', 'uses less energy'), { s: 12.5, f: '#55607a' }), 'vis-chart', L('invensi dan inovasi', 'invention and innovation'));
  };

  // ----- lakaran piktorial -----
  const f = (n) => Math.round(n * 10) / 10;
  const poly = (p, c) => pa('M' + p.map((q) => q.map(f).join(' ')).join(' L') + 'Z', c, INK, 2.5);
  const C1 = '#dcebff', C2 = '#9cc7ff', C3 = '#6aa6f5';
  const SK = {
    iso: () => { const a = 40, c = a * Math.cos(Math.PI / 6), s = a / 2, x = 70, y = 92; return ln(x, y, x + 66, y, '#9aa6bd', 1.5, 'stroke-dasharray="4 4"') + ln(x, y, x - 66, y, '#9aa6bd', 1.5, 'stroke-dasharray="4 4"') + poly([[x, y], [x + c, y - s], [x + c, y - s - a], [x, y - a]], C2) + poly([[x, y], [x - c, y - s], [x - c, y - s - a], [x, y - a]], C3) + poly([[x, y - a], [x + c, y - s - a], [x, y - 2 * s - a], [x - c, y - s - a]], C1) + t(x + 51, y - 6, '30°', { s: 12, f: '#b0471c' }) + t(x - 51, y - 6, '30°', { s: 12, f: '#b0471c' }); },
    kav: () => { const a = 42, d = a * Math.SQRT1_2, x = 34, y = 92; return poly([[x, y], [x + a, y], [x + a, y - a], [x, y - a]], C2) + poly([[x + a, y], [x + a + d, y - d], [x + a + d, y - d - a], [x + a, y - a]], C3) + poly([[x, y - a], [x + d, y - a - d], [x + a + d, y - a - d], [x + a, y - a]], C1) + ln(x + a, y, x + a + 44, y, '#9aa6bd', 1.5, 'stroke-dasharray="4 4"') + t(x + a + 42, y - 6, '45°', { s: 12, f: '#b0471c' }); },
    kab: () => { const a = 42, d = (a / 2) * Math.SQRT1_2, x = 38, y = 92; return poly([[x, y], [x + a, y], [x + a, y - a], [x, y - a]], C2) + poly([[x + a, y], [x + a + d, y - d], [x + a + d, y - d - a], [x + a, y - a]], C3) + poly([[x, y - a], [x + d, y - a - d], [x + a + d, y - a - d], [x + a, y - a]], C1) + ln(x + a, y, x + a + 44, y, '#9aa6bd', 1.5, 'stroke-dasharray="4 4"') + t(x + a + 42, y - 6, '45°', { s: 12, f: '#b0471c' }); },
    satu: () => { const x = 16, y = 96, a = 44, vx = 118, vy = 20, k = 0.36, m = (p) => [p[0] + (vx - p[0]) * k, p[1] + (vy - p[1]) * k], A = [x, y - a], Bq = [x + a, y - a], D = [x + a, y]; return ln(6, vy, 134, vy, '#9aa6bd', 1.5) + [A, Bq, D].map((p) => ln(p[0], p[1], vx, vy, '#c7a08f', 1.5, 'stroke-dasharray="3 4"')).join('') + poly([[x, y], D, Bq, A], C2) + poly([D, m(D), m(Bq), Bq], C3) + poly([A, m(A), m(Bq), Bq], C1) + ci(vx, vy, 4, O, INK, 1.5); },
    dua: () => { const x = 70, y0 = 96, y1 = 62, l = [2, 24], r = [138, 24], k = 0.4, m = (p, q) => [p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k], T = [x, y1], D = [x, y0], b = (() => { const p = m(T, l), q = m(T, r), i = (P, Q, R, S) => { const d = (P[0] - Q[0]) * (R[1] - S[1]) - (P[1] - Q[1]) * (R[0] - S[0]), a = P[0] * Q[1] - P[1] * Q[0], c = R[0] * S[1] - R[1] * S[0]; return [(a * (R[0] - S[0]) - (P[0] - Q[0]) * c) / d, (a * (R[1] - S[1]) - (P[1] - Q[1]) * c) / d]; }; return i(p, r, q, l); })(); return ln(2, 24, 138, 24, '#9aa6bd', 1.5) + [T, D].map((p) => [l, r].map((q) => ln(p[0], p[1], q[0], q[1], '#c7a08f', 1.5, 'stroke-dasharray="3 4"')).join('')).join('') + poly([D, m(D, l), m(T, l), T], C3) + poly([D, m(D, r), m(T, r), T], C2) + poly([T, m(T, l), b, m(T, r)], C1) + ci(2, 24, 4, O, INK, 1.5) + ci(138, 24, 4, O, INK, 1.5); },
  };
  V.SK = { iso: 'isometri|isometric', kav: 'oblik kavalier|cavalier oblique', kab: 'oblik kabinet|cabinet oblique', satu: 'perspektif satu titik|one-point perspective', dua: 'perspektif dua titik|two-point perspective' };
  V.lakarSatu = (k) => svg(150, 112, `<g transform="translate(5 2)">${SK[k]()}</g>`, 'vis-chart', L('lakaran objek', 'object sketch'));
  V.piktorial = () => {
    const at = { iso: [0, 0], kav: [142, 0], kab: [284, 0], satu: [66, 142], dua: [222, 142] };
    return svg(428, 278, Object.keys(at).map((k) => { const n = L(...V.SK[k].split('|')); return `<g transform="translate(${at[k].join(' ')})">${SK[k]()}${tag(70, 122, n.replace('perspektif', 'persp.').replace('perspective', 'persp.'))}</g>`; }).join(''), 'vis-chart', L('lima jenis lakaran piktorial', 'five types of pictorial sketch'));
  };

  // ----- fertigasi -----
  const plant = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${ln(0, 0, 0, -34, GR, 4)}${pa('M0 -14 C-18 -16 -20 -28 -20 -30 C-8 -32 0 -26 0 -14Z', '#7fc46a', INK, 2)}${pa('M0 -24 C16 -26 20 -38 20 -40 C6 -42 0 -36 0 -24Z', '#7fc46a', INK, 2)}</g>`;
  V.fertigasi = () => svg(428, 226, re(12, 88, 74, 86, WT, INK, 3, 8) + re(12, 78, 74, 14, '#3c4a6b', INK, 2.5, 4) + tag(49, 130, L('tangki', 'tank')) + tag(49, 148, L('nutrien', 'nutrient'))
    + ln(86, 158, 108, 158, '#3c7fd9', 6) + ci(122, 158, 15, O) + t(122, 163, 'P', { s: 15, f: '#fff' }) + tag(122, 192, L('pam', 'pump')) + ln(137, 158, 156, 158, '#3c7fd9', 6) + re(156, 144, 30, 28, '#fff', INK, 2.5, 6) + ln(163, 150, 163, 166, INK, 2) + ln(171, 150, 171, 166, INK, 2) + ln(179, 150, 179, 166, INK, 2) + tag(171, 192, L('penapis', 'filter'))
    + pa('M186 158 H206 V86 H412', 'none', '#3c7fd9', 6) + tag(320, 76, L('paip utama', 'main pipe'))
    + [246, 316, 386].map((x) => pa(`M${x} 86 V150`, 'none', '#3c7fd9', 3) + plant(x + 14, 158) + pa(`M${x - 18} 158 H${x + 34} L${x + 28} 198 H${x - 12}Z`, '#5b4a3a', INK, 2.5) + ci(x, 152, 4, '#fff', INK, 2)).join('')
    + tag(326, 218, L('penitis di atas polibeg', 'drippers above polybags'))
    + re(100, 40, 52, 36, '#fff', INK, 2.5, 8) + ci(126, 58, 12, '#fff1a8', INK, 2) + ln(126, 58, 126, 50, INK, 2) + ln(126, 58, 132, 60, INK, 2) + tag(126, 30, L('pengatur masa', 'timer')) + ln(126, 76, 124, 142, INK, 2, 'stroke-dasharray="4 5"'), 'vis-chart', L('sistem fertigasi', 'fertigation system'));

  // ----- analisis fungsi -----
  const wavy = (x1, x2, y, c) => { let d = `M${x1} ${y}`; for (let x = x1; x < x2; x += 14) d += ` q3.5 -9 7 0 q3.5 9 7 0`; return pa(d, 'none', c, 3); };
  V.interaksi = () => {
    const box = (x, y, s, c) => re(x, y, 86, 34, c, INK, 2.5, 8) + t(x + 43, y + 22, s, { s: 14 });
    const R = [[L('berguna', 'useful'), (y) => arr(230, y, 330, y, INK, 3)], [L('tidak mencukupi', 'insufficient'), (y) => pa(`M230 ${y} H318`, 'none', INK, 3, 'stroke-dasharray="9 8"') + arr(316, y, 330, y, INK, 3)], [L('berlebihan', 'excessive'), (y) => ln(230, y - 4, 316, y - 4, INK, 3) + ln(230, y + 4, 316, y + 4, INK, 3) + arr(312, y, 330, y, INK, 3)], [L('berbahaya', 'harmful'), (y) => wavy(230, 314, y, '#d92d2d') + arr(312, y, 330, y, '#d92d2d', 3)]];
    return svg(400, 216, box(14, 18, L('kipas', 'fan'), '#dcebff') + arr(104, 35, 292, 35, INK, 3) + tag(198, 26, L('menyejukkan', 'cools')) + box(298, 18, L('orang', 'person'), '#ffe1d2') + tag(57, 70, L('produk', 'product'), { f: '#55607a' }) + tag(198, 56, L('fungsi', 'function'), { f: '#55607a' }) + tag(341, 70, L('objek', 'object'), { f: '#55607a' }) + ln(14, 84, 386, 84, '#d5dcea', 2) + R.map(([n, g], i) => tag(210, 113 + i * 28, n, { a: 'end', s: 14.5 }) + g(108 + i * 28)).join(''), 'vis-chart', L('model fungsi dan garisan interaksi', 'function model and interaction lines'));
  };

  // ----- percanggahan fizikal -----
  V.percanggahan = () => {
    const mug = pa('M56 70 H122 V128 Q122 142 108 142 H70 Q56 142 56 128Z', '#fff', INK, 3) + pa('M66 80 H112 V126 Q112 132 106 132 H72 Q66 132 66 126Z', '#ff9a7d', INK, 2) + pa('M122 84 h8 a13 13 0 0 1 0 32 h-8', 'none', INK, 5) + [78, 90, 102].map((x) => pa(`M${x} 62 q-5 -7 0 -13 q5 -6 0 -12`, 'none', '#9aa6bd', 2.5)).join('');
    const um = pa('M226 100 A38 38 0 0 1 302 100 Q292 92 283 100 Q273 92 264 100 Q254 92 245 100 Q236 92 226 100Z', B, INK, 2.5) + ln(264, 98, 264, 134, INK, 3) + pa('M264 134 q0 8 8 8 q7 0 7 -7', 'none', INK, 3) + pa('M362 66 L372 126 H352Z', B, INK, 2.5) + ln(362, 126, 362, 138, INK, 3) + ln(362, 60, 362, 66, INK, 3);
    return svg(420, 204, re(6, 6, 194, 192, '#fff', '#d5dcea', 2, 14) + tag(103, 27, L('PEMISAHAN RUANG', 'IN SPACE'), { s: 14 }) + mug + tag(103, 166, L('dalam panas, luar sejuk', 'hot inside, cool outside'), { s: 13 }) + tag(103, 186, L('serentak', 'at the same time'), { f: '#b0471c' }) + re(212, 6, 202, 192, '#fff', '#d5dcea', 2, 14) + tag(313, 27, L('PEMISAHAN MASA', 'IN TIME'), { s: 14 }) + um + arr(312, 100, 340, 100, O, 4) + tag(313, 166, L('besar diguna, kecil disimpan', 'big in use, small stored'), { s: 13 }) + tag(313, 186, L('waktu berbeza', 'at different times'), { f: '#b0471c' }), 'vis-chart', L('pemisahan ruang dan masa', 'separation in space and time'));
  };

  // ----- cara membentuk bahan -----
  V.pembuatan = () => svg(424, 184, [0, 1, 2].map((i) => re(6 + i * 140, 6, 132, 172, '#fff', '#d5dcea', 2, 14)).join('')
    + pa('M32 112 V70 H58 L74 88 H112 V112Z', '#e9cfa0', INK, 2.5) + re(68, 34, 12, 34, GY, INK, 2.5, 2) + pa('M68 68 L74 80 L80 68Z', INK, INK, 1) + [[92, 72], [102, 78], [96, 62]].map(([x, y]) => pa(`M${x} ${y} q6 -6 9 1`, 'none', '#b98a45', 3)).join('') + tag(72, 140, L('MENOLAK', 'REMOVING')) + tag(72, 160, 'CNC', { f: '#55607a' })
    + [0, 1, 2, 3].map((i) => re(178, 100 - i * 11, 66, 11, i % 2 ? '#ffb199' : O, INK, 2, 5)).join('') + pa('M202 34 H222 V48 L212 60 L202 48Z', GY, INK, 2.5) + ln(212, 60, 212, 66, O, 4) + ln(170, 114, 252, 114, INK, 4) + tag(212, 140, L('MENAMBAH', 'ADDING')) + tag(212, 160, L('cetakan 3D', '3D printing'), { f: '#55607a' })
    + pa('M308 70 H326 V100 H378 V70 H396 V116 H308Z', GY, INK, 2.5) + re(327, 80, 50, 20, '#7fb6ff', '#7fb6ff', 0, 0) + pa('M344 34 H362 L358 52 H348Z', '#7fb6ff', INK, 2.5) + ln(353, 54, 353, 78, '#7fb6ff', 6) + tag(352, 140, L('MENGACU', 'MOULDING')) + tag(352, 160, L('tuangan', 'casting'), { f: '#55607a' }), 'vis-chart', L('tiga cara membentuk bahan', 'three ways to shape material'));

  // ----- mekanisme -----
  V.mekanisme = () => svg(424, 292, [[6, 6], [216, 6], [6, 150], [216, 150]].map(([x, y]) => re(x, y, 202, 136, '#fff', '#d5dcea', 2, 14)).join('')
    + pa('M66 74 a26 26 0 1 1 46 22 a26 26 0 0 1 -46 -22Z', '#ffd27a', INK, 2.5) + ci(86, 88, 5, INK) + re(84, 26, 10, 26, B) + ln(76, 52, 102, 52, INK, 5) + arr(118, 58, 118, 26, O, 3.5) + arr(118, 26, 118, 58, O, 3.5) + pa('M52 100 a36 36 0 0 1 -2 -22', 'none', O, 3.5) + tag(158, 42, L('naik', 'up')) + tag(158, 58, L('turun', 'down')) + tag(107, 130, L('sesondol dan pengikut', 'cam and follower'))
    + ci(258, 70, 24, '#ffd27a') + ci(258, 70, 4, INK) + ci(272, 54, 5, INK) + ln(272, 54, 346, 70, INK, 6) + re(336, 58, 40, 24, B) + ln(318, 88, 408, 88, INK, 4) + ln(318, 52, 408, 52, INK, 4) + arr(350, 102, 386, 102, O, 3.5) + arr(362, 102, 326, 102, O, 3.5) + tag(317, 130, L('engkol dan gelongsor', 'crank and slider'))
    + cog(107, 190, 24, 12, '#ffd27a') + re(34, 222, 146, 12, B) + Array.from({ length: 13 }, (_, i) => re(38 + i * 11, 215, 5, 7, B, INK, 1.5, 0)).join('') + arr(150, 198, 186, 198, O, 3.5) + tag(107, 270, L('rak dan pinan', 'rack and pinion'))
    + ln(262, 176, 366, 186, INK, 4) + ln(262, 236, 366, 226, INK, 4) + ci(262, 206, 30, '#ffd27a') + ci(262, 206, 4, INK) + ci(366, 206, 20, B) + ci(366, 206, 4, INK) + tag(317, 270, L('takal dan tali sawat', 'pulley and belt')), 'vis-chart', L('empat mekanisme', 'four mechanisms'));

  // ----- litar siri dan selari -----
  V.siriSelari = () => svg(420, 178, pa('M20 40 H186 V128 H20Z', 'none', INK, 3) + cellSym(103, 128) + bulbSym(66, 40, 14) + bulbSym(138, 40, 14) + tag(103, 90, L('satu laluan', 'one path'), { f: '#55607a' }) + tag(103, 168, L('SIRI', 'SERIES'), { s: 15 })
    + pa('M238 34 H396 V134 H238Z', 'none', INK, 3) + ln(238, 78, 396, 78, INK, 3) + cog0(317) + bulbSym(317, 34, 14) + bulbSym(317, 78, 14) + ci(238, 78, 4, INK) + ci(396, 78, 4, INK) + cellSym(317, 134) + tag(317, 114, L('dua laluan', 'two paths'), { f: '#55607a' }) + tag(317, 172, L('SELARI', 'PARALLEL'), { s: 15 }), 'vis-chart', L('litar siri dan litar selari', 'series and parallel circuits'));
  function cog0() { return ''; }
  V.rSel = (k, r) => { const R = (x, y, v) => re(x - 30, y - 11, 60, 22, '#e9cfa0', INK, 2.5, 3) + t(x, y + 5, v + ' Ω', { s: 13.5 }); return k === 'siri' ? svg(300, 116, pa('M20 34 H280 V92 H20Z', 'none', INK, 3) + R(90, 34, r[0]) + R(200, 34, r[1]) + cellSym(150, 92), 'vis-chart', L('litar siri', 'series circuit')) : svg(300, 142, pa('M40 26 H260 V116 H40Z', 'none', INK, 3) + ln(40, 68, 260, 68, INK, 3) + ci(40, 68, 4, INK) + ci(260, 68, 4, INK) + R(150, 26, r[0]) + R(150, 68, r[1]) + cellSym(150, 116), 'vis-chart', L('litar selari', 'parallel circuit')); };

  // ----- akuaponik -----
  const fish = (x, y, c = O) => pa(`M${x} ${y} q16 -14 34 0 q-18 14 -34 0Z M${x} ${y} l-11 -8 v16Z`, c, INK, 2) + ci(x + 25, y - 2, 1.8, INK, INK, 1);
  V.akuaponik = () => svg(424, 268, re(110, 170, 200, 84, WT, INK, 3, 8) + fish(150, 206) + fish(232, 222, '#ffc845') + tag(210, 190, L('tangki ikan', 'fish tank'))
    + re(110, 72, 200, 36, '#b49a7c', INK, 3, 6) + Array.from({ length: 14 }, (_, i) => ci(121 + i * 13.7, 92 + (i % 2) * 7, 5, '#e3d8c8', INK, 1)).join('') + [140, 185, 235, 280].map((x) => plant(x, 78, 0.9)).join('') + tag(210, 26, L('bekas tanaman', 'grow bed'))
    + pa('M110 226 H70 V88 H108', 'none', '#3c7fd9', 5) + arr(70, 150, 70, 118, '#3c7fd9', 5) + ci(70, 226, 13, O) + t(70, 231, 'P', { s: 14, f: '#fff' }) + tag(38, 206, L('pam', 'pump')) + tag(6, 134, L('air ada', 'water with'), { a: 'start', s: 12.5 }) + tag(6, 150, L('ammonia', 'ammonia'), { a: 'start', s: 12.5 })
    + pa('M310 98 H352 V198 H312', 'none', GR, 5) + arr(352, 120, 352, 156, GR, 5) + tag(362, 134, L('air', 'clean'), { a: 'start', s: 12.5 }) + tag(362, 150, L('bersih', 'water'), { a: 'start', s: 12.5 })
    + tag(210, 130, L('bakteria pada kerikil:', 'bacteria on the gravel:'), { s: 13 }) + tag(210, 150, L('ammonia → nitrit → nitrat', 'ammonia → nitrite → nitrate'), { s: 13.5, f: '#b0471c' }), 'vis-chart', L('kitaran akuaponik', 'aquaponics cycle'));

  V.akuaSistem = () => svg(424, 176, [0, 1, 2].map((i) => re(4 + i * 141, 4, 134, 166, '#fff', '#d5dcea', 2, 14)).join('')
    + re(18, 64, 106, 48, WT, INK, 2.5, 6) + re(26, 58, 90, 12, '#fff', INK, 2.5, 3) + [44, 71, 98].map((x) => plant(x, 60, 0.7) + pa(`M${x} 70 v22 M${x} 70 q-6 8 -5 18 M${x} 70 q6 8 5 18`, 'none', '#8a6a45', 2)).join('') + tag(71, 136, L('RAKIT', 'RAFT')) + tag(71, 156, L('terapung', 'floating'), { f: '#55607a' })
    + re(160, 58, 104, 54, '#b49a7c', INK, 2.5, 6) + Array.from({ length: 12 }, (_, i) => ci(170 + (i % 6) * 17, 70 + Math.floor(i / 6) * 14, 5, '#e3d8c8', INK, 1)).join('') + [186, 212, 238].map((x) => plant(x, 60, 0.7)).join('') + arr(178, 106, 178, 84, '#3c7fd9', 4) + arr(246, 84, 246, 106, '#3c7fd9', 4) + tag(212, 136, L('PASANG SURUT', 'EBB AND FLOW')) + tag(212, 156, L('banjir, salir', 'flood, drain'), { f: '#55607a' })
    + pa('M298 72 L408 92 V110 L298 90Z', '#fff', INK, 2.5) + pa('M300 86 L406 105', 'none', '#3c7fd9', 4) + [[324, 77], [353, 82], [382, 87]].map(([x, y]) => plant(x, y, 0.7)).join('') + tag(353, 136, 'NFT') + tag(353, 156, L('air nipis', 'thin film'), { f: '#55607a' }), 'vis-chart', L('tiga sistem akuaponik', 'three aquaponic systems'));

  // ----- mekatronik -----
  V.mekatronik = () => svg(420, 246, [[108, 58, '#dcebff', L('mekanikal', 'mechanical'), L('gear, takal', 'gears, pulleys')], [312, 58, '#fff1c4', L('elektrik', 'electrical'), L('kuasa, wayar', 'power, wires')], [108, 190, '#d9f0dc', L('elektronik', 'electronic'), L('penderia, cip', 'sensors, chips')], [312, 190, '#ffe1d2', L('kawalan', 'control'), L('atur cara', 'program')]].map(([x, y, c, a, b]) => ln(210, 109, x, y - 20, '#9aa6bd', 4) + re(x - 92, y - 48, 172, 58, c, INK, 2.5, 14).replace('NaN', 0) + t(x - 6, y - 22, a, { s: 15 }) + tag(x - 6, y - 3, b, { f: '#55607a' })).join('') + re(134, 86, 152, 40, INK, INK, 2, 20) + t(210, 111, L('MEKATRONIK', 'MECHATRONICS'), { s: 15.5, f: '#fff' }) + tag(210, 232, L('semua bekerja sebagai satu sistem', 'all work together as one system')), 'vis-chart', L('empat elemen mekatronik', 'four mechatronic elements'));

  // ----- gambar rajah blok -----
  V.blokRajah = (n) => { const w = 122, h = 48; return svg(424, 118, n.map((s, i) => { const x = 6 + i * 145; const p = String(s).split(' '), m = Math.ceil(p.length / 2), two = p.length > 1 && s.length > 13; return re(x, 34, w, h, ['#dcebff', '#fff1c4', '#ffe1d2'][i], INK, 2.5, 10) + (two ? t(x + w / 2, 55, p.slice(0, m).join(' '), { s: 14 }) + t(x + w / 2, 73, p.slice(m).join(' '), { s: 14 }) : t(x + w / 2, 63, s, { s: 14 })) + tag(x + w / 2, 22, ['INPUT', L('PROSES', 'PROCESS'), 'OUTPUT'][i], { f: '#55607a' }) + (i < 2 ? arr(x + w + 1, 58, x + w + 21, 58, O, 3) : ''); }).join(''), 'vis-chart', L('gambar rajah blok', 'block diagram')); };
  V.blokPintu = () => { const bx = (x, y, w, c, a) => re(x, y, w, 40, c, INK, 2.5, 10) + t(x + w / 2, y + 25, a, { s: 14 }); return svg(424, 214, tag(66, 22, 'INPUT', { f: '#55607a' }) + tag(208, 22, L('PROSES', 'PROCESS'), { f: '#55607a' }) + tag(352, 22, 'OUTPUT', { f: '#55607a' }) + bx(6, 34, 120, '#dcebff', L('penderia PIR', 'PIR sensor')) + bx(6, 92, 120, '#dcebff', L('suis had', 'limit switch')) + pa('M126 54 H140 V76', 'none', O, 3) + pa('M126 112 H140 V90', 'none', O, 3) + arr(138, 83, 152, 83, O, 3) + re(153, 58, 112, 50, '#fff1c4', INK, 2.5, 10) + t(209, 88, L('mikropengawal', 'microcontroller'), { s: 13 }) + arr(266, 72, 292, 58, O, 3) + arr(266, 94, 292, 110, O, 3) + bx(294, 34, 124, '#ffe1d2', L('motor pintu', 'door motor')) + bx(294, 92, 124, '#ffe1d2', L('lampu LED', 'LED light')) + re(110, 152, 198, 34, '#d9f0dc', INK, 2.5, 10) + tag(209, 174, L('bekalan kuasa (AU ke AT)', 'power supply (AC to DC)')) + arr(209, 150, 209, 110, GR, 3) + tag(212, 206, L('pintu automatik', 'automatic door'), { s: 14 }), 'vis-chart', L('gambar rajah blok pintu automatik', 'block diagram of an automatic door')); };

  // ----- iklan -----
  V.iklan = () => { const P = [[40, L('tajuk utama', 'headline')], [100, L('gambar produk', 'product picture')], [158, L('fakta ringkas', 'short facts')], [194, L('seruan bertindak', 'call to action')], [226, L('logo dan hubungi', 'logo and contact')]]; return svg(400, 254, re(16, 10, 190, 236, '#fffaf0', INK, 3, 8) + t(111, 45, L('SEJUK 12 JAM!', 'COLD 12 HOURS!'), { s: 18, f: '#b0471c' }) + re(36, 60, 150, 76, '#dcebff', '#b9cdf0', 1.5, 8) + re(97, 80, 28, 50, B, INK, 2.5, 8) + re(101, 68, 20, 12, INK, INK, 1, 3) + [150, 164].map((y) => ln(42, y, 180, y, GY, 6)).join('') + re(56, 178, 110, 26, O, INK, 2, 13) + t(111, 196, L('Tempah kini', 'Order now'), { s: 14, f: '#fff' }) + ci(48, 226, 9, GR) + ln(66, 226, 150, 226, GY, 6) + P.map(([y, n]) => ln(212, y, 238, y, '#9aa6bd', 2) + tag(244, y + 5, n, { a: 'start', s: 14 })).join(''), 'vis-chart', L('bahagian poster iklan', 'parts of an advertising poster')); };
})();
