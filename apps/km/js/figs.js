/* Rajah SVG untuk nota. Semua label ikut bahasa semasa. */
(function () {
  const C = { ink: '#2a1026', mute: '#6d5a69', pri: '#7b1157', blue: '#0a72a8', hot: '#d9480f', ok: '#1f7a4d', line: '#cdbccb', pale: '#f6e9f2', sky: '#dff0fa', sand: '#fdeadd' };
  const svg = (w, h, body) => `<svg viewBox="0 0 ${w} ${h}" class="fig" role="img" style="max-width:${w}px;--w:${w}"><defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${C.ink}"/></marker></defs>${body}</svg>`;
  const tx = (x, y, s, o = {}) => `<text x="${x}" y="${y}" font-size="${(o.s || 14) * (innerWidth < 600 ? 1.25 : 1)}" fill="${o.c || C.ink}" text-anchor="${o.a || 'middle'}" font-weight="${o.b ? 700 : 500}">${T(s)}</text>`;
  const ln = (x1, y1, x2, y2, o = {}) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${o.c || C.ink}" stroke-width="${o.w || 2}" ${o.d ? `stroke-dasharray="${o.d}"` : ''} ${o.m ? 'marker-end="url(#ah)"' : ''} ${o.m2 ? 'marker-start="url(#ah)"' : ''}/>`;
  const ci = (x, y, r, f, s = 'none', w = 2) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
  const pa = (d, o = {}) => `<path d="${d}" fill="${o.f || 'none'}" stroke="${o.c || C.ink}" stroke-width="${o.w || 2.5}" ${o.d ? `stroke-dasharray="${o.d}"` : ''} stroke-linejoin="round" stroke-linecap="round"/>`;
  const rc = (x, y, w, h, f, s = 'none', r = 6) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="${s}" stroke-width="2"/>`;
  const axes = (x, y, w, h, lx, ly) => ln(x, y, x, y - h, { m: 1 }) + ln(x, y, x + w, y, { m: 1 }) + tx(x + w / 2, y + 26, lx) + `<g transform="translate(${x - 14} ${y - h / 2}) rotate(-90)">${tx(0, 0, ly)}</g>`;
  const FIG = {
    states() {
      const box = (x, t) => rc(x, 14, 150, 130, '#fff', C.line) + tx(x + 75, 168, t, { b: 1 }); let s = box(10, 'Pepejal|Solid') + box(185, 'Cecair|Liquid') + box(360, 'Gas');
      for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) s += ci(25 + c * 24, 132 - r * 24 - 1, 11, C.pri);
      [[200, 131], [224, 130], [250, 132], [275, 129], [300, 131], [322, 128], [210, 107], [237, 108], [262, 105], [290, 106], [315, 104], [203, 84], [229, 85], [272, 81], [300, 82]].forEach(([x, y]) => { s += ci(x, y, 11, C.blue); });
      [[380, 40], [430, 70], [485, 35], [400, 110], [470, 118]].forEach(([x, y]) => { s += ci(x, y, 11, C.hot); });
      return svg(520, 180, s);
    },
    heating() {
      return svg(480, 250, axes(60, 205, 390, 185, 'Masa / s|Time / s', 'Suhu / °C|Temperature / °C') + pa('M70 185L170 110L300 110L420 40', { c: C.pri, w: 4 }) + ln(60, 110, 170, 110, { d: '5 5', c: C.mute, w: 1.5 }) + tx(82, 102, '80', { b: 1, s: 15 }) + tx(130, 175, 'pepejal|solid', { a: 'start' }) + tx(235, 98, 'pepejal + cecair|solid + liquid') + tx(385, 92, 'cecair|liquid', { a: 'start' }));
    },
    atom(z) {
      const e = ELEMENTS[z - 1], sh = shells(z); let s = ci(120, 120, 24, C.pri) + tx(120, 126, e.s, { c: '#fff', b: 1, s: 18 });
      sh.forEach((n, i) => { const r = 44 + i * 22; s += ci(120, 120, r, 'none', C.line, 1.5); for (let k = 0; k < n; k++) { const a = -Math.PI / 2 + 2 * Math.PI * k / n; s += ci((120 + r * Math.cos(a)).toFixed(1), (120 + r * Math.sin(a)).toFixed(1), 5, C.blue); } });
      return svg(240, 262, s + tx(120, 256, sh.join('.'), { b: 1, s: 16 }));
    },
    mole() {
      const b = (x, y, t, f) => rc(x, y, 150, 50, f, 'none', 12) + tx(x + 75, y + 31, t, { b: 1, c: '#fff' });
      const lk = (x1, y1, x2, y2) => ln(x1, y1, x2, y2, { m: 1, m2: 1 });
      return svg(540, 250, b(195, 100, 'Bilangan mol|Number of moles', C.pri) + b(10, 12, 'Jisim (g)|Mass (g)', C.hot) + b(380, 12, 'Isi padu gas (dm³)|Gas volume (dm³)', C.blue) + b(195, 194, 'Zarah|Particles', C.ok) + lk(150, 66, 206, 98) + lk(392, 66, 336, 98) + lk(270, 154, 270, 190) + tx(118, 100, '÷ jisim molar|÷ molar mass', { s: 13 }) + tx(424, 100, '÷ 24 dm³ mol⁻¹', { s: 13 }) + tx(284, 177, '÷ 6.02 × 10²³', { s: 13, a: 'start' }));
    },
    hbond() {
      const w = (x, y, f = 1) => ln(x, y, x - 28, y + 24 * f, { c: C.ink, w: 4 }) + ln(x, y, x + 28, y + 24 * f, { c: C.ink, w: 4 }) + ci(x, y, 19, C.hot) + tx(x, y + 5, 'O', { c: '#fff', b: 1 }) + [-28, 28].map((d) => ci(x + d, y + 24 * f, 13, C.sky, C.blue) + tx(x + d, y + 24 * f + 5, 'H', { b: 1 })).join('');
      return svg(440, 190, w(90, 40) + w(220, 95) + w(350, 40) + ln(130, 70, 200, 90, { d: '3 6', c: C.pri, w: 4 }) + ln(310, 70, 240, 90, { d: '3 6', c: C.pri, w: 4 }) + tx(220, 170, 'Garis putus-putus = ikatan hidrogen|Dashed line = hydrogen bond', { c: C.pri, b: 1 }));
    },
    metal() {
      let s = rc(10, 10, 400, 150, C.sky, C.line, 14); for (let r = 0; r < 3; r++) for (let c = 0; c < 7; c++) { const x = 45 + c * 55, y = 38 + r * 47; s += ci(x, y, 16, C.pri) + tx(x, y + 6, '+', { c: '#fff', b: 1, s: 18 }); if (c < 6) s += ci(x + 27, y + (c % 2 ? 14 : -12), 5, C.blue); }
      return svg(420, 200, s + ci(80, 182, 5, C.blue) + tx(92, 187, 'elektron bebas bergerak|electrons moving freely', { a: 'start' }));
    },
    ph() {
      const col = ['#d1202f', '#e2452a', '#ee7125', '#f49b22', '#f6c125', '#e3d32c', '#a8c932', '#4aa84a', '#2f9a7e', '#2a86a8', '#2b69b0', '#3b4fae', '#4a3aa0', '#5a2d92', '#66207f'];
      return svg(530, 112, col.map((c, i) => rc(8 + i * 34, 24, 34, 40, c, 'none', 0) + tx(25 + i * 34, 50, String(i), { c: i > 3 && i < 7 ? C.ink : '#fff', b: 1 })).join('') + tx(8, 16, 'Lebih berasid|More acidic', { a: 'start' }) + tx(263, 16, 'Neutral') + tx(518, 16, 'Lebih beralkali|More alkaline', { a: 'end' }) + tx(25, 84, 'HCl', { s: 13 }) + tx(110, 84, 'Cuka|Vinegar', { s: 13 }) + tx(263, 84, 'Air tulen|Pure water', { s: 13 }) + tx(382, 84, 'Ammonia', { s: 13 }) + tx(490, 84, 'NaOH', { s: 13 }) + tx(263, 106, 'Nilai contoh bergantung pada kepekatan|Example values depend on concentration', { s: 12, c: C.mute }));
    },
    rate() {
      const f = (k) => { let d = ''; for (let i = 0; i <= 60; i++) d += `${i ? 'L' : 'M'}${(60 + i * 6).toFixed(1)} ${(205 - 150 * (1 - Math.exp(-i / k))).toFixed(1)}`; return d; };
      return svg(480, 250, axes(60, 205, 390, 190, 'Masa / s|Time / s', 'Isi padu gas / cm³|Gas volume / cm³') + pa(f(7), { c: C.hot, w: 4 }) + pa(f(18), { c: C.blue, w: 4 }) + tx(68, 40, 'Serbuk|Powder', { c: C.hot, b: 1, a: 'start' }) + tx(215, 122, 'Ketulan|Granules', { c: C.blue, b: 1, a: 'start' }) + tx(330, 42, 'Isi padu akhir sama|Same final volume'));
    },
    profile() {
      return svg(500, 270, axes(55, 230, 420, 215, 'Lintasan tindak balas|Reaction path', 'Tenaga|Energy') + pa('M70 140L130 140C190 140 190 30 240 30C290 30 300 200 350 200L450 200', { c: C.pri, w: 4 }) + pa('M130 140C190 140 195 85 240 85C285 85 300 200 350 200', { c: C.blue, w: 3, d: '7 5' }) + ln(130, 140, 460, 140, { d: '4 5', c: C.mute, w: 1.5 }) + ln(155, 136, 155, 34, { m: 1, m2: 1, w: 1.5 }) + ln(155, 30, 240, 30, { d: '4 5', c: C.mute, w: 1.5 }) + tx(145, 84, 'Eₐ', { a: 'end', b: 1 }) + ln(240, 136, 240, 90, { m: 1, m2: 1, w: 1.5, c: C.ink }) + tx(248, 125, 'Eₐ′', { a: 'start', b: 1, c: C.blue }) + ln(425, 142, 425, 196, { m: 1, w: 1.5 }) + tx(417, 176, 'ΔH −', { a: 'end', b: 1 }) + tx(98, 130, 'Bahan|Reactants', { s: 13 }) + tx(400, 220, 'Hasil|Products', { s: 13 }) + tx(300, 50, 'tanpa mangkin|without catalyst', { a: 'start', c: C.pri, s: 13 }) + tx(300, 106, 'dengan mangkin|with catalyst', { a: 'start', c: C.blue, s: 13 }));
    },
    alloy() {
      let s = ''; for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) s += ci(32 + c * 30 + (r % 2) * 15, 34 + r * 27, 14, C.hot);
      const big = { '1-2': 20, '2-4': 9, '0-4': 9, '3-1': 20 }; for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) { const b = big[`${r}-${c}`]; s += ci(282 + c * 30 + (r % 2) * 15 + (b ? 0 : Math.sin(r * 5 + c * 3) * 4), 34 + r * 27 + (b ? 0 : Math.cos(r * 3 + c * 7) * 4), b || 13, b ? C.pri : C.hot, '#fff', 1.5); }
      return svg(490, 190, s + tx(115, 160, 'Logam tulen|Pure metal', { b: 1 }) + tx(115, 180, 'lapisan menggelongsor|layers slide easily', { s: 13 }) + tx(365, 160, 'Aloi|Alloy', { b: 1 }) + tx(365, 180, 'susunan terganggu|arrangement disrupted', { s: 13 }));
    },
    cell() {
      return svg(500, 290, rc(50, 130, 150, 130, C.sky, C.line, 10) + rc(300, 130, 150, 130, '#a9d8f2', C.line, 10) + rc(95, 90, 24, 140, '#8d99a6') + rc(381, 90, 24, 140, '#b8642b') + pa('M160 170V112Q160 100 172 100H328Q340 100 340 112V170', { c: '#e9c46a', w: 16 }) + tx(250, 86, 'Titian garam|Salt bridge', { s: 13 }) + pa('M107 90V40H220M280 40H393V90', { w: 2.5 }) + ci(250, 40, 28, '#fff', C.ink) + tx(250, 47, 'V', { b: 1, s: 20 }) + ln(130, 28, 200, 28, { m: 1, c: C.pri }) + tx(165, 20, 'e⁻', { c: C.pri, b: 1 }) + tx(82, 108, '−', { b: 1, s: 24 }) + tx(420, 110, '+', { b: 1, s: 22 }) + tx(107, 222, 'Zn', { b: 1, c: '#fff' }) + tx(393, 222, 'Cu', { b: 1, c: '#fff' }) + tx(150, 252, 'ZnSO₄', { b: 1 }) + tx(340, 252, 'CuSO₄', { b: 1 }) + tx(125, 283, 'Anod: pengoksidaan|Anode: oxidation', { s: 13 }) + tx(375, 283, 'Katod: penurunan|Cathode: reduction', { s: 13 }));
    },
    mols() {
      const at = (x, y, s, f = C.ink) => rc(x - 11, y - 12, 22, 24, '#fff', 'none', 4) + tx(x, y + 6, s, { b: 1, s: 17, c: f }); const b = (a, c, n = 1) => { const [x1, y1] = a, [x2, y2] = c; const dx = y2 - y1, dy = x1 - x2, L = Math.hypot(dx, dy); return (n === 1 ? [0] : [-3.5, 3.5]).map((k) => ln(x1 + dx / L * k, y1 + dy / L * k, x2 + dx / L * k, y2 + dy / L * k)).join(''); };
      const draw = (ox, oy, atoms, bonds, name) => { const P = atoms.map(([s, x, y]) => [ox + x * 42, oy + y * 40, s]); return bonds.map(([i, j, n]) => b(P[i], P[j], n)).join('') + P.map(([x, y, s]) => at(x, y, s, s === 'O' ? C.hot : s === 'C' ? C.pri : C.ink)).join('') + tx(ox + 60, oy + 62, name, { b: 1 }); };
      return svg(560, 280,
        draw(40, 50, [['C', 1, 0], ['C', 2, 0], ['H', 0, 0], ['H', 3, 0], ['H', 1, -0.9], ['H', 1, 0.9], ['H', 2, -0.9], ['H', 2, 0.9]], [[0, 1], [0, 2], [1, 3], [0, 4], [0, 5], [1, 6], [1, 7]], 'Etana|Ethane') +
        draw(230, 50, [['C', 1, 0], ['C', 2, 0], ['H', 0.3, -0.8], ['H', 0.3, 0.8], ['H', 2.7, -0.8], ['H', 2.7, 0.8]], [[0, 1, 2], [0, 2], [0, 3], [1, 4], [1, 5]], 'Etena|Ethene') +
        draw(400, 50, [['C', 1, 0], ['C', 2, 0], ['H', 0, 0], ['O', 3, 0], ['H', 3.6, 0.7], ['H', 1, -0.9], ['H', 1, 0.9], ['H', 2, -0.9], ['H', 2, 0.9]].map((a) => [a[0], a[1] * 0.92 - 0.2, a[2]]), [[0, 1], [0, 2], [1, 3], [3, 4], [0, 5], [0, 6], [1, 7], [1, 8]], 'Etanol|Ethanol') +
        draw(130, 195, [['C', 1, 0], ['C', 2, 0], ['H', 0, 0], ['H', 1, -0.9], ['H', 1, 0.9], ['O', 2.6, -0.8], ['O', 2.8, 0.6], ['H', 3.7, 0.6]], [[0, 1], [0, 2], [0, 3], [0, 4], [1, 5, 2], [1, 6], [6, 7]], '').replace(/<text[^>]*><\/text>/g, '') + tx(300, 258, 'Asid etanoik|Ethanoic acid', { b: 1, a: 'start' }));
    },
    isomer() {
      const c = (x, y, s) => rc(x - 24, y - 14, 48, 28, C.pale, C.pri, 8) + tx(x, y + 5, s, { b: 1 });
      return svg(500, 170, ln(40, 50, 220, 50) + c(40, 50, 'CH₃') + c(100, 50, 'CH₂') + c(160, 50, 'CH₂') + c(220, 50, 'CH₃') + tx(130, 100, 'Butana|Butane', { b: 1 }) + ln(320, 50, 460, 50) + ln(390, 50, 390, 105) + c(320, 50, 'CH₃') + c(390, 50, 'CH') + c(460, 50, 'CH₃') + c(390, 108, 'CH₃') + tx(390, 155, '2-metilpropana|2-methylpropane', { b: 1 }));
    },
    energy() {
      const g = (x, up, t) => ln(x + 20, 190, x + 20, 20, { m: 1 }) + tx(x + 30, 16, 'Tenaga|Energy', { a: 'start', s: 13 }) + ln(x + 40, up ? 150 : 60, x + 125, up ? 150 : 60, { w: 4, c: C.blue }) + ln(x + 125, up ? 60 : 150, x + 215, up ? 60 : 150, { w: 4, c: C.hot }) + tx(x + 82, up ? 170 : 50, 'Bahan|Reactants', { s: 13 }) + tx(x + 170, up ? 50 : 170, 'Hasil|Products', { s: 13 }) + ln(x + 125, up ? 146 : 64, x + 125, up ? 66 : 144, { m: 1 }) + tx(x + 134, 110, up ? 'ΔH +' : 'ΔH −', { a: 'start', b: 1 }) + tx(x + 120, 214, t, { b: 1 });
      return svg(490, 225, g(0, false, 'Eksotermik|Exothermic') + g(245, true, 'Endotermik|Endothermic'));
    },
    vulcan() {
      const w = (x, y) => `M${x} ${y}q25 -22 50 0t50 0t50 0t50 0`; let s = '';[40, 85, 130].forEach((y) => { s += pa(w(10, y), { c: C.pri, w: 4 }) + pa(w(270, y), { c: C.pri, w: 4 }); });
      [[320, 40], [420, 40], [370, 85], [455, 85]].forEach(([x, y]) => { s += ln(x, y + 2, x, y + 43, { c: '#d6a100', w: 4 }) + ci(x, y + 15, 9, '#ffd23f') + ci(x, y + 31, 9, '#ffd23f') + tx(x, y + 20, 'S', { s: 12, b: 1 }) + tx(x, y + 36, 'S', { s: 12, b: 1 }); });
      return svg(490, 190, s + tx(110, 175, 'Tak tervulkan|Unvulcanised', { b: 1 }) + tx(370, 175, 'Tervulkan|Vulcanised', { b: 1 }));
    },
    soap() {
      let s = rc(5, 5, 430, 210, C.sky, 'none', 16) + ci(130, 110, 45, '#e8b15a') + tx(130, 115, 'Gris|Grease', { b: 1 });
      for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6, c = Math.cos(a), n = Math.sin(a); s += ln((130 + 30 * c).toFixed(1), (110 + 30 * n).toFixed(1), (130 + 72 * c).toFixed(1), (110 + 72 * n).toFixed(1), { w: 3, c: C.ink }) + ci((130 + 80 * c).toFixed(1), (110 + 80 * n).toFixed(1), 9, C.pri) + tx((130 + 80 * c).toFixed(1), (115 + 80 * n).toFixed(1), '−', { c: '#fff', b: 1, s: 13 }); }
      return svg(440, 220, s + ln(265, 70, 330, 70, { w: 3 }) + ci(340, 70, 9, C.pri) + tx(258, 100, 'ekor hidrofobik|hydrophobic tail', { a: 'start', s: 13 }) + tx(258, 40, 'kepala hidrofilik (−)|hydrophilic head (−)', { a: 'start', s: 13 }) + tx(258, 180, 'Air|Water', { a: 'start', b: 1, c: C.blue }));
    },
    graphene() {
      let s = ''; const R = 26, pts = {}; for (let r = 0; r < 4; r++) for (let c = 0; c < 7; c++) { const cx = 50 + c * R * 1.732 + (r % 2) * R * 0.866, cy = 40 + r * R * 1.5; const p = [...Array(6)].map((_, i) => [cx + R * Math.sin(i * Math.PI / 3), cy - R * Math.cos(i * Math.PI / 3)]); s += `<polygon points="${p.map((q) => q.map((v) => v.toFixed(1)).join()).join(' ')}" fill="none" stroke="${C.mute}" stroke-width="2.5"/>`; p.forEach((q) => { pts[q.map(Math.round).join()] = q; }); }
      return svg(400, 200, s + Object.values(pts).map(([x, y]) => ci(x.toFixed(1), y.toFixed(1), 5, C.ink)).join(''));
    },
  };
  window.fig = (n, a) => (FIG[n] ? FIG[n](a) : '');
  window.FIGS = Object.keys(FIG);
})();
