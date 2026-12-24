/* Animasi langkah demi langkah. ANIM[id] = {t, w, h, st: [[kapsyen, tempoh ms]], f(langkah, kemajuan 0..1) => SVG}
   Semua animasi ialah model ringkas, bukan mengikut skala atau kelajuan sebenar. */
(function () {
  const A = window.ANIM = {};
  const L = (a, b, p) => a + (b - a) * p, ez = p => p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2, cl = (p, a, b) => Math.max(0, Math.min(1, (p - a) / (b - a)));
  const rep = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  const c = (x, y, r, f, s, o, w) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${f}" stroke="${s || 'none'}" stroke-width="${w || 1.5}" opacity="${o == null ? 1 : o}"/>`;
  const e = (x, y, a, b, f, s, w, o) => `<ellipse cx="${x.toFixed(1)}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" stroke="${s || 'none'}" stroke-width="${w || 1.5}" opacity="${o == null ? 1 : o}"/>`;
  const P = (d, f, s, w, x) => `<path d="${d}" fill="${f || 'none'}" stroke="${s || 'none'}" stroke-width="${w || 1.5}" stroke-linecap="round" stroke-linejoin="round" ${x || ''}/>`;
  const R = (x, y, w, h, f, s, q, o) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q || 0}" fill="${f}" stroke="${s || 'none'}" stroke-width="1.8" opacity="${o == null ? 1 : o}"/>`;
  const l = (a, b, x, y, s, w, d) => `<line x1="${a}" y1="${b}" x2="${x}" y2="${y}" stroke="${s}" stroke-width="${w || 1.5}" stroke-linecap="round"${d ? ` stroke-dasharray="${d}"` : ''}/>`;
  const T = (x, y, t, f, z, a) => `<text x="${x}" y="${y}" fill="${f || '#1e293b'}" font-size="${z || 12}" font-weight="700" text-anchor="${a || 'middle'}">${t}</text>`;
  const ar = (d, col, w) => P(d, 'none', col, w || 3, 'marker-end="url(#ah)"');
  const on = (path, p) => { let i = 0, n = path.length - 1, ds = [], tot = 0; for (; i < n; i++) { const d = Math.hypot(path[i + 1][0] - path[i][0], path[i + 1][1] - path[i][1]); ds.push(d); tot += d; } let t = p * tot; for (i = 0; i < n; i++) { if (t <= ds[i]) return [L(path[i][0], path[i + 1][0], t / ds[i]), L(path[i][1], path[i + 1][1], t / ds[i])]; t -= ds[i]; } return path[n]; };

  /* ---------- Pengangkutan merentas membran ---------- */
  A.membran = { t: 'Pergerakan bahan merentas membran plasma|Movement of substances across the plasma membrane', w: 420, h: 260,
    st: [['<b>Resapan ringkas.</b> Oksigen melalui dwilapisan fosfolipid dari kawasan berkepekatan tinggi ke rendah. Tiada ATP digunakan.|<b>Simple diffusion.</b> Oxygen passes through the phospholipid bilayer from high to low concentration. No ATP is used.', 5000],
      ['<b>Resapan berbantu.</b> Glukosa terlalu besar, jadi protein pembawa mengangkutnya mengikut kecerunan kepekatan. Tiada ATP digunakan.|<b>Facilitated diffusion.</b> Glucose is too large, so a carrier protein moves it down the concentration gradient. No ATP is used.', 6000],
      ['<b>Osmosis.</b> Molekul air bergerak dari keupayaan air tinggi ke keupayaan air rendah. Molekul sukrosa terlalu besar untuk melalui membran.|<b>Osmosis.</b> Water moves from high to low water potential. Sucrose molecules are too large to cross.', 5500],
      ['<b>Pengangkutan aktif.</b> Ion diangkut <b>menentang</b> kecerunan kepekatan. Protein pembawa berubah bentuk menggunakan tenaga ATP.|<b>Active transport.</b> Ions move <b>against</b> the concentration gradient. The carrier protein changes shape using energy from ATP.', 6500]],
    f(i, p) {
      p = Math.min(p, .999); let s = R(0, 0, 420, 100, '#e0f2fe') + R(0, 160, 420, 100, '#fef3c7') + T(8, 16, '{Luar sel|Outside}', '#0369a1', 12, 'start') + T(8, 252, '{Dalam sel|Inside}', '#92400e', 12, 'start');
      const gap = i === 1 || i === 3;
      s += rep(21, k => { const x = 10 + k * 20; return gap && x > 175 && x < 245 ? '' : l(x - 3, 112, x - 3, 128, '#a16207', 2) + l(x + 3, 112, x + 3, 128, '#a16207', 2) + l(x - 3, 132, x - 3, 148, '#a16207', 2) + l(x + 3, 132, x + 3, 148, '#a16207', 2) + c(x, 106, 7, '#f472b6', '#be185d') + c(x, 154, 7, '#f472b6', '#be185d'); });
      const j = (k, a) => Math.sin(p * 18 + k * 2.1) * a;
      if (i === 0) { s += rep(16, k => { const x = 30 + (k * 97) % 370, y0 = 28 + (k * 23) % 62, go = k % 2 === 0, y = go ? L(y0, 180 + (k * 19) % 60, ez(cl(p, .05 + k * .03, .5 + k * .03))) : y0; return c(x + j(k, 3), y + j(k + 5, 2), 6.5, '#ef4444', '#991b1b') + T(x + j(k, 3), y + j(k + 5, 2) + 3.5, 'O₂', '#fff', 7); }) + rep(3, k => c(90 + k * 120 + j(k, 3), 215 + j(k, 3), 6.5, '#ef4444', '#991b1b')); }
      if (i === 1) { const q = (p * 3) % 1, run = Math.min(2, Math.floor(p * 3)), op = q < .5 ? 0 : 1, g = (x, y) => P(`M${x - 8} ${y} l4 -7 h8 l4 7 l-4 7 h-8Z`, '#4ade80', '#166534', 1.6);
        s += P(op ? 'M180 98 Q205 104 204 118 Q178 145 184 162 L196 162 Q208 140 210 118 Q212 140 224 162 L236 162 Q242 145 216 118 Q215 104 240 98Z' : 'M180 98 L196 98 Q208 122 210 142 Q212 122 224 98 L240 98 Q242 118 216 142 Q215 156 240 162 L180 162 Q205 156 204 142 Q178 118 180 98Z', '#a78bfa', '#6d28d9', 2.5);
        s += rep(9, k => g(50 + (k * 71) % 330 + j(k, 3), 34 + (k * 29) % 50)) + rep(run + 1, k => k < run ? g(180 + k * 38, 215 + (k % 2) * 12) : '') + g(210, q < .5 ? L(40, 112, ez(q * 2)) : L(140, 215, ez(q * 2 - 1))) + g(90, 210) + ar('M270 40 L270 225', '#166534', 3) + T(278, 212, '{ikut kecerunan|down the gradient}', '#166534', 11, 'start'); }
      if (i === 2) { s += rep(22, k => { const x = 15 + (k * 83) % 395, y0 = 26 + (k * 17) % 66, go = k % 3 !== 0; return c(x + j(k, 2), go ? L(y0, 176 + (k * 23) % 70, ez(cl(p, .03 + k * .02, .5 + k * .02))) : y0 + j(k, 2), 4.5, '#38bdf8', '#0369a1'); }) + rep(9, k => P(`M${32 + k * 45} ${205 + (k * 13) % 34 + j(k, 2)} l6 -9 h11 l6 9 l-6 9 h-11Z`, '#fb923c', '#9a3412', 1.8)) + T(410, 16, '{Banyak air|High water potential}', '#0369a1', 11, 'end') + T(410, 252, '{Banyak sukrosa|High sucrose}', '#9a3412', 11, 'end'); }
      if (i === 3) { const q = (p * 2) % 1, op = q >= .5, ion = (x, y) => c(x, y, 8, '#facc15', '#a16207') + T(x, y + 4, '+', '#713f12', 12);
        s += P(op ? 'M180 98 Q205 104 204 118 Q178 145 184 162 L196 162 Q208 140 210 118 Q212 140 224 162 L236 162 Q242 145 216 118 Q215 104 240 98Z' : 'M180 98 L196 98 Q208 122 210 142 Q212 122 224 98 L240 98 Q242 118 216 142 Q215 156 240 162 L180 162 Q205 156 204 142 Q178 118 180 98Z', '#60a5fa', '#1d4ed8', 2.5);
        s += rep(10, k => ion(40 + (k * 77) % 350 + j(k, 3), 198 + (k * 19) % 36)) + rep(3, k => ion(60 + k * 48, 46 + (k % 2) * 18)) + ion(210, q < .5 ? L(38, 112, ez(q * 2)) : L(142, 205, ez(q * 2 - 1)));
        s += `<g transform="translate(${L(300, 252, ez(cl(q, .2, .5)))} ${L(200, 138, ez(cl(q, .2, .5)))})" opacity="${q < .6 ? 1 : 0}">${R(-20, -11, 40, 22, '#dc2626', '#7f1d1d', 8)}${T(0, 5, 'ATP', '#fff', 12)}</g>` + (q >= .6 ? T(290, 184, '{ADP + fosfat|ADP + phosphate}', '#7f1d1d', 11) : '') + ar('M350 40 L350 182', '#a16207', 3) + T(342, 60, '{lawan kecerunan|against gradient}', '#a16207', 11, 'end'); }
      return s;
    } };

  /* ---------- Enzim ---------- */
  A.enzim = { t: 'Tindakan enzim: hipotesis mangga dan kunci|Enzyme action: lock and key hypothesis', w: 420, h: 250,
    st: [['Substrat (sukrosa) mendekati enzim (sukrase). Bentuk substrat sepadan dengan <b>tapak aktif</b> enzim.|The substrate (sucrose) approaches the enzyme (sucrase). Its shape fits the enzyme’s <b>active site</b>.', 3500],
      ['Substrat bergabung dengan tapak aktif membentuk <b>kompleks enzim-substrat</b>.|The substrate binds the active site to form an <b>enzyme-substrate complex</b>.', 3500],
      ['Enzim memangkinkan tindak balas. Ikatan dalam substrat diputuskan dengan bantuan molekul air (hidrolisis).|The enzyme catalyses the reaction. The bond in the substrate is broken with a water molecule (hydrolysis).', 4000],
      ['<b>Hasil</b> (glukosa dan fruktosa) meninggalkan tapak aktif. Enzim tidak berubah dan boleh digunakan semula.|The <b>products</b> (glucose and fructose) leave the active site. The enzyme is unchanged and can be used again.', 4000],
      ['Pada suhu tinggi, ikatan dalam enzim putus dan tapak aktif berubah bentuk. Enzim <b>ternyahasli</b>, substrat tidak lagi sepadan.|At high temperature bonds in the enzyme break and the active site changes shape. The enzyme is <b>denatured</b> and the substrate no longer fits.', 5000]],
    f(i, p) {
      const q = ez(p), bad = i === 4 ? ez(cl(p, .1, .45)) : 0;
      const enz = bad ? `M110 ${130 + bad * 18} Q90 ${215} 210 ${226 - bad * 10} Q330 ${215 + bad * 8} 310 ${130 - bad * 12} L${268 + bad * 8} ${130 + bad * 14} L${268 - bad * 24} ${156 - bad * 14} L210 ${156 + bad * 10} L${210 - bad * 12} ${174 - bad * 24} L${152 + bad * 20} ${174 + bad * 6} L${152 - bad * 12} ${130 + bad * 8}Z` : 'M110 130 Q90 225 210 226 Q330 225 310 130 L268 130 L268 156 L210 156 L210 174 L152 174 L152 130Z';
      let s = R(0, 0, 420, 250, i === 4 ? `rgb(${Math.round(L(240, 254, bad))},${Math.round(L(253, 226, bad))},${Math.round(L(250, 226, bad))})` : '#f0fdfa') + P(enz, '#a78bfa', '#6d28d9', 3) + T(210, 208, i === 4 && p > .5 ? '{Enzim ternyahasli|Denatured enzyme}' : '{Enzim (sukrase)|Enzyme (sucrase)}', '#fff', 13);
      const G = (x, y) => P(`M${x} ${y} h54 v42 h-54Z`, '#4ade80', '#166534', 2.5) + T(x + 27, y + 26, '{glukosa|glucose}', '#14532d', 10.5), F = (x, y) => P(`M${x} ${y} h54 v24 h-54Z`, '#fb923c', '#9a3412', 2.5) + T(x + 27, y + 16, '{fruktosa|fructose}', '#7c2d12', 10.5);
      const sub = (x, y) => G(x, y) + F(x + 54, y);
      if (i === 0) { const y = L(20, 72, q); s += sub(L(50, 156, q), y) + T(L(104, 210, q), y - 6, '{Substrat (sukrosa)|Substrate (sucrose)}', '#334155', 12) + ar('M366 92 L275 142', '#334155', 2) + T(366, 84, '{Tapak aktif|Active site}', '#334155', 12); }
      if (i === 1) s += sub(156, L(72, 131, q)) + (p > .6 ? T(210, 112, '{Kompleks enzim-substrat|Enzyme-substrate complex}', '#6d28d9', 13) : '');
      if (i === 2) { const g = 6 * ez(cl(p, .5, .8)); s += G(156 - g / 2, 131) + F(210 + g / 2, 131) + (p < .55 ? c(L(330, 213, ez(cl(p, 0, .5))), L(40, 126, ez(cl(p, 0, .5))), 11, '#38bdf8', '#0369a1') + T(L(330, 213, ez(cl(p, 0, .5))), L(44, 130, ez(cl(p, 0, .5))), 'H₂O', '#fff', 8) : '') + (p > .55 ? T(210, 112, '{Ikatan diputuskan|Bond is broken}', '#0369a1', 13) : ''); }
      if (i === 3) s += G(L(153, 60, q), L(131, 38, q)) + F(L(213, 305, q), L(131, 46, q)) + (p > .6 ? T(210, 110, '{Enzim sedia digunakan semula|Enzyme ready to be reused}', '#6d28d9', 13) : '');
      if (i === 4) { const y = p < .5 ? 30 : L(30, 74, Math.sin(cl(p, .5, 1) * Math.PI)); s += sub(156, y) + T(392, 28, Math.round(L(37, 65, bad)) + ' °C', '#b91c1c', 16, 'end'); }
      return s;
    } };

  /* ---------- Kromosom ---------- */
  // sekerat kromatid: warna utama, pilihan hujung bertukar (pindah silang)
  const RD = '#ef4444', BL = '#3b82f6';
  const cd = (x, y, len, col, side, tip, bend, w) => { const h = len / 2, b = bend || 0; const d = `M${x + side * (4 + Math.abs(b) * 0) + b} ${y - h} Q${x + side} ${y - h * .4} ${x} ${y} Q${x + side} ${y + h * .4} ${x + side * 4 + b} ${y + h}`; const t = tip ? P(`M${x + side * 3 + b * .75} ${y + h * .62} L${x + side * 4 + b} ${y + h}`, 'none', tip, w || 6) : ''; return P(d, 'none', col, w || 6) + t; };
  const chr = (x, y, len, col, o = {}) => `<g transform="rotate(${o.rot || 0} ${x} ${y})">` + (o.one ? cd(x, y, len, col, 0, o.tip, o.bend, 6) : cd(x - 2.5, y, len, col, -2, o.tipL) + cd(x + 2.5, y, len, col, 2, o.tipR)) + c(x, y, 3.2, '#1e293b') + '</g>';
  const cell = (x, y, a, b) => e(x, y, a, b, '#fdf2f8', '#db2777', 3);
  const nuc = (x, y, r, o) => c(x, y, r, '#ede9fe', '#7c3aed', o, 2.5);
  const spin = (x, y, w, hs, o) => `<g opacity="${o}">` + hs.map(h => P(`M${x - w} ${y} Q${x} ${y + (h - y) * 1.9} ${x + w} ${y}`, 'none', '#94a3b8', 1.4)).join('') + c(x - w, y, 5, '#0f766e') + c(x + w, y, 5, '#0f766e') + '</g>';

  A.mitosis = { t: 'Mitosis (sel haiwan, 2n = 4)|Mitosis (animal cell, 2n = 4)', w: 420, h: 270,
    st: [['<b>Interfasa.</b> Sel tumbuh, organel bertambah dan DNA direplikasi. Kromosom kelihatan seperti bebenang halus kromatin.|<b>Interphase.</b> The cell grows, organelles increase and DNA replicates. Chromosomes look like fine chromatin threads.', 4000],
      ['<b>Profasa.</b> Kromatin memendek dan menebal. Setiap kromosom terdiri daripada dua kromatid kembar. Membran nukleus menghilang dan gentian gelendong terbentuk.|<b>Prophase.</b> Chromatin shortens and thickens. Each chromosome has two sister chromatids. The nuclear membrane disappears and spindle fibres form.', 5500],
      ['<b>Metafasa.</b> Semua kromosom tersusun dalam satu barisan pada satah khatulistiwa.|<b>Metaphase.</b> All chromosomes line up in a single row at the equatorial plane.', 4500],
      ['<b>Anafasa.</b> Sentromer membahagi dan kromatid kembar ditarik ke kutub bertentangan.|<b>Anaphase.</b> The centromeres divide and sister chromatids are pulled to opposite poles.', 5000],
      ['<b>Telofasa.</b> Kromosom sampai di kutub. Membran nukleus terbentuk semula dan gentian gelendong hilang.|<b>Telophase.</b> Chromosomes reach the poles. Nuclear membranes re-form and the spindle disappears.', 4500],
      ['<b>Sitokinesis.</b> Sitoplasma membahagi. Dua sel anak terhasil, setiap satu 2n = 4 dan sama secara genetik dengan sel induk.|<b>Cytokinesis.</b> The cytoplasm divides. Two daughter cells form, each 2n = 4 and genetically identical to the parent cell.', 5000]],
    f(i, p) {
      const q = ez(p), K = [[RD, 52], [BL, 52], [RD, 34], [BL, 34]], sc = [[175, 105], [240, 160], [235, 98], [182, 165]], me = [55, 108, 158, 205].map(y => [210, y + 4]);
      let s = '';
      if (i === 0) return cell(210, 135, 150, 118) + nuc(210, 135, 68, 1) + rep(4, k => P(`M${165 + k * 22} ${100 + (k % 2) * 20} q14 ${20 + Math.sin(p * 9 + k) * 6} 4 34 q-16 14 8 26`, 'none', k % 2 ? BL : RD, L(1.4, 2.6, q))) + c(330, 100, 5, '#0f766e') + c(L(330, 340, q), 110, 5, '#0f766e') + (p > .55 ? T(210, 24, '{DNA telah direplikasi|DNA has replicated}', '#7c3aed', 13).replace('y="24"', 'y="60"') : '');
      if (i === 1) { s = cell(210, 135, 150, 118) + nuc(210, 135, 68, 1 - ez(cl(p, .5, .95))) + spin(210, 135, 128, [60, 95, 135, 175, 210], cl(p, .55, 1)); K.forEach((k, n) => { const o = cl(p, .05, .4); s += `<g opacity="${o}">${chr(sc[n][0], sc[n][1], k[1] * L(1.5, 1, q), k[0], { rot: [20, -25, 50, -50][n] })}</g>`; }); return s; }
      if (i === 2) { s = cell(210, 135, 150, 118) + l(210, 22, 210, 248, '#94a3b8', 1.5, '5 6') + spin(210, 135, 128, me.map(m => m[1]), 1); K.forEach((k, n) => { s += chr(L(sc[n][0], me[n][0], q), L(sc[n][1], me[n][1], q), k[1] * .92, k[0], { rot: L([20, -25, 50, -50][n], 0, q) }); }); return s; }
      if (i === 3) { s = cell(210, 135, L(150, 168, q), L(118, 105, q)) + spin(210, 135, 132, me.map(m => m[1]), 1); K.forEach((k, n) => { [-1, 1].forEach(d => { s += chr(210 + d * L(3, 88, q), L(me[n][1], 135 + (me[n][1] - 135) * .62, q), k[1] * .8, k[0], { one: 1, bend: -d * 12 * cl(p, .1, .4) }); }); }); return s; }
      if (i === 4) { s = cell(210, 135, 168, 105) + P(`M185 31 Q210 ${L(31, 62, q)} 235 31 M185 239 Q210 ${L(239, 208, q)} 235 239`, '#fff', '#db2777', 3) + spin(210, 135, 132, me.map(m => m[1]), 1 - q); [-1, 1].forEach(d => { s += nuc(210 + d * 92, 135, 54, q); K.forEach((k, n) => { s += chr(210 + d * L(88, 92, q) + d * [-14, 12, 14, -10][n] * q, 135 + (me[n][1] - 135) * L(.62, .4, q), k[1] * .7, k[0], { one: 1, bend: -d * 12 * (1 - q) }); }); }); return s; }
      const g = L(0, 14, q); [-1, 1].forEach(d => { s += cell(210 + d * (88 + g), 135, 92, L(104, 98, q)) + nuc(210 + d * (90 + g), 135, 52, 1); K.forEach((k, n) => { s += `<g opacity="${L(1, .75, q)}">${chr(210 + d * (90 + g) + [-22, 20, 22, -20][n], 135 + [-14, -16, 18, 20][n], k[1] * .66, k[0], { one: 1 })}</g>`; }); }); return s + T(94, 262, '2n = 4', '#9d174d', 14) + T(326, 262, '2n = 4', '#9d174d', 14);
    } };

  A.meiosis = { t: 'Meiosis (2n = 4 kepada n = 2)|Meiosis (2n = 4 to n = 2)', w: 420, h: 290,
    st: [['<b>Profasa I.</b> Kromosom homolog berpasangan (sinapsis) membentuk bivalen. <b>Pindah silang</b> menukar segmen DNA antara kromatid bukan kembar.|<b>Prophase I.</b> Homologous chromosomes pair (synapsis) to form bivalents. <b>Crossing over</b> swaps DNA segments between non-sister chromatids.', 6500],
      ['<b>Metafasa I.</b> Pasangan homolog tersusun pada satah khatulistiwa. Susunan bebas ini menghasilkan variasi.|<b>Metaphase I.</b> Homologous pairs line up at the equatorial plane. This independent arrangement creates variation.', 4500],
      ['<b>Anafasa I.</b> Kromosom homolog berpisah ke kutub bertentangan. Kromatid kembar masih bercantum.|<b>Anaphase I.</b> Homologous chromosomes separate to opposite poles. Sister chromatids stay joined.', 5000],
      ['<b>Telofasa I dan sitokinesis.</b> Dua sel haploid (n = 2) terbentuk. Tiada replikasi DNA selepas ini.|<b>Telophase I and cytokinesis.</b> Two haploid cells (n = 2) form. DNA does not replicate again.', 4500],
      ['<b>Metafasa II.</b> Dalam setiap sel, kromosom tersusun dalam satu barisan pada satah khatulistiwa.|<b>Metaphase II.</b> In each cell the chromosomes line up in single file at the equatorial plane.', 4500],
      ['<b>Anafasa II.</b> Sentromer membahagi dan kromatid kembar bergerak ke kutub bertentangan.|<b>Anaphase II.</b> Centromeres divide and sister chromatids move to opposite poles.', 5000],
      ['<b>Telofasa II.</b> Empat sel anak haploid (n = 2) terhasil. Setiap satu berbeza secara genetik.|<b>Telophase II.</b> Four haploid daughter cells (n = 2) form. Each is genetically different.', 5000]],
    f(i, p) {
      const q = ez(p); let s = '';
      // A besar merah, a besar biru, B kecil merah, b kecil biru. Pindah silang pada pasangan besar.
      const big = (x, y, m, x2, o = {}) => chr(x, y, o.len || 62, m ? RD : BL, Object.assign(x2 ? (m ? { tipR: BL } : { tipL: RD }) : {}, o)), sm = (x, y, m, o = {}) => chr(x, y, o.len || 38, m ? RD : BL, o);
      if (i === 0) { const g = L(34, 9, ez(cl(p, 0, .35))), x2 = p > .62; s = cell(210, 145, 150, 122) + nuc(210, 145, 82, 1 - cl(p, .8, 1)) + big(180 - g, 140, 1, x2) + big(180 + g, 140, 0, x2) + sm(250 - g * .8, 150, 1) + sm(250 + g * .8, 150, 0); if (p > .35 && p < .75) s += c(180, 162, 14, 'none', '#f59e0b', 1, 3); if (p > .35) s += ar('M84 266 L164 178', '#b45309', 2) + T(4, 282, '{Pindah silang (kiasma)|Crossing over (chiasma)}', '#b45309', 12, 'start'); return s; }
      if (i === 1) return cell(210, 145, 150, 122) + l(210, 26, 210, 264, '#94a3b8', 1.5, '5 6') + spin(210, 145, 130, [90, 110, 190, 205], cl(p, .2, .6)) + big(L(171, 201, q), L(140, 98, q), 1, 1) + big(L(189, 219, q), L(140, 98, q), 0, 1) + sm(L(243, 202, q), L(150, 200, q), 0) + sm(L(257, 218, q), L(150, 200, q), 1);
      if (i === 2) return cell(210, 145, L(150, 170, q), L(122, 108, q)) + spin(210, 145, 135, [90, 110, 190, 205], 1) + big(L(201, 118, q), L(98, 122, q), 1, 1) + big(L(219, 302, q), L(98, 122, q), 0, 1) + sm(L(202, 122, q), L(200, 176, q), 0) + sm(L(218, 298, q), L(200, 176, q), 1);
      if (i === 3) { const g = 12 * q; return [-1, 1].map(d => cell(210 + d * (88 + g), 145, 92, 104)).join('') + nuc(108, 145, 58, q) + nuc(312, 145, 58, q) + big(L(118, 90, q), L(122, 138, q), 1, 1) + big(L(302, 294, q), L(122, 138, q), 0, 1) + sm(L(122, 128, q), L(176, 150, q), 0) + sm(L(298, 330, q), L(176, 150, q), 1) + T(108, 268, 'n = 2', '#9d174d', 14) + T(312, 268, 'n = 2', '#9d174d', 14); }
      const X = [110, 310];
      if (i === 4) return X.map(x => cell(x, 145, 94, 112) + l(x - 84, 145, x + 84, 145, '#94a3b8', 1.5, '5 6') + `<g transform="rotate(90 ${x} 145)">${spin(x, 145, 96, [105, 145, 185], cl(p, .2, .6))}</g>`).join('') + big(L(90, 82, q), L(138, 145, q), 1, 1, { len: 50, rot: 90 * q }) + sm(L(128, 142, q), L(150, 145, q), 0, { rot: 90 * q }) + big(L(294, 282, q), L(138, 145, q), 0, 1, { len: 50, rot: 90 * q }) + sm(L(330, 342, q), L(150, 145, q), 1, { rot: 90 * q });
      const one = (x, y, col, len, tip) => chr(x, y, len, col, { one: 1, rot: 90, tip, bend: i === 5 ? (y < 145 ? 9 : -9) * cl(p, .1, .4) : (y < 145 ? 9 : -9) * (1 - q) });
      if (i === 5) { const d = L(3, 58, q); return X.map(x => cell(x, 145, L(94, 84, q), L(112, 128, q)) + `<g transform="rotate(90 ${x} 145)">${spin(x, 145, 100, [105, 145, 185], 1)}</g>`).join('') + one(82, 145 - d, RD, 46) + one(82, 145 + d, RD, 46, BL) + one(142, 145 - d, BL, 34) + one(142, 145 + d, BL, 34) + one(282, 145 - d, BL, 46) + one(282, 145 + d, BL, 46, RD) + one(342, 145 - d, RD, 34) + one(342, 145 + d, RD, 34); }
      const y = [L(87, 74, q), L(203, 212, q)]; return X.map(x => y.map(Y => cell(x, Y, 82, 62) + nuc(x, Y, 44, q)).join('')).join('') + one(L(82, 96, q), y[0], RD, 40) + one(L(82, 96, q), y[1], RD, 40, BL) + one(L(142, 128, q), y[0] + 10 * q, BL, 28) + one(L(142, 128, q), y[1] + 10 * q, BL, 28) + one(L(282, 296, q), y[0], BL, 40) + one(L(282, 296, q), y[1], BL, 40, RD) + one(L(342, 328, q), y[0] + 10 * q, RD, 28) + one(L(342, 328, q), y[1] + 10 * q, RD, 28) + T(210, 148, 'n = 2', '#9d174d', 15);
    } };

  /* ---------- Peredaran darah ---------- */
  const cir = [[[210, 336], [90, 336], [90, 180], [150, 158]], [[150, 158], [158, 218]], [[158, 218], [188, 190], [188, 104], [130, 104], [130, 34], [210, 34]], [[210, 34], [290, 34], [290, 104], [268, 158]], [[268, 158], [258, 218]], [[258, 218], [342, 218], [342, 336], [210, 336]]];
  A.peredaran = { t: 'Peredaran darah ganda dua lengkap|Complete double circulation', w: 420, h: 370,
    st: [['Darah <b>terdeoksigen</b> dari sel badan memasuki <b>atrium kanan</b> melalui vena kava.|<b>Deoxygenated</b> blood from body cells enters the <b>right atrium</b> through the venae cavae.', 4500],
      ['Atrium kanan mengecut dan menolak darah melalui <b>injap trikuspid</b> ke <b>ventrikel kanan</b>.|The right atrium contracts and pushes blood through the <b>tricuspid valve</b> into the <b>right ventricle</b>.', 3000],
      ['Ventrikel kanan mengepam darah ke <b>peparu</b> melalui <b>arteri pulmonari</b>. Di alveolus, CO₂ keluar dan O₂ masuk.|The right ventricle pumps blood to the <b>lungs</b> through the <b>pulmonary artery</b>. In the alveoli CO₂ leaves and O₂ enters.', 4500],
      ['Darah <b>beroksigen</b> kembali ke <b>atrium kiri</b> melalui <b>vena pulmonari</b>. Inilah peredaran pulmonari.|<b>Oxygenated</b> blood returns to the <b>left atrium</b> through the <b>pulmonary veins</b>. This is pulmonary circulation.', 4500],
      ['Atrium kiri mengecut dan darah melalui <b>injap bikuspid</b> ke <b>ventrikel kiri</b>.|The left atrium contracts and blood passes the <b>bicuspid valve</b> into the <b>left ventricle</b>.', 3000],
      ['Ventrikel kiri yang berdinding tebal mengepam darah melalui <b>aorta</b> ke <b>seluruh badan</b>. Inilah peredaran sistemik.|The thick-walled left ventricle pumps blood through the <b>aorta</b> to the <b>whole body</b>. This is systemic circulation.', 5000]],
    f(i, p) {
      const D = a => 'M' + a.map(z => z.join(' ')).join(' L'), beat = 1 + .02 * Math.sin(p * 25);
      let s = R(0, 0, 420, 370, '#f8fafc') + `<g transform="translate(210 188) scale(${beat}) translate(-210 -188)">${P('M120 145 Q120 128 150 128 L270 128 Q300 128 300 145 Q306 250 212 280 Q116 250 120 145Z', '#fecdd3', '#9f1239', 4)}${l(209, 132, 209, 274, '#9f1239', 7)}${R(130, 138, 70, 44, '#bfdbfe', '#1d4ed8', 8)}${R(218, 138, 70, 44, '#fecaca', '#b91c1c', 8)}${P('M134 196 H200 V258 Q140 240 134 196Z', '#bfdbfe', '#1d4ed8', 2.2)}${P('M222 196 H284 Q280 236 222 256Z', '#fecaca', '#b91c1c', 2.2)}</g>`;
      cir.forEach((a, k) => { s += P(D(a), 'none', k < 3 ? '#3b82f6' : '#ef4444', k === i ? 13 : 8, `opacity="${k === i ? .85 : .3}"`); });
      s += R(150, 10, 120, 46, '#fbcfe8', '#be185d', 22) + T(210, 38, '{Peparu|Lungs}', '#9d174d', 14) + R(140, 312, 140, 46, '#fed7aa', '#9a3412', 22) + T(210, 340, '{Sel badan|Body cells}', '#7c2d12', 14);
      s += [[165, 164, '{AKa|RA}'], [253, 164, '{AKi|LA}'], [166, 222, '{VKa|RV}'], [246, 222, '{VKi|LV}']].map(z => T(z[0], z[1], z[2], '#0f172a', 13)).join('');
      s += T(82, 262, '{Vena kava|Venae cavae}', '#1d4ed8', 11, 'end') + T(118, 74, '{Arteri|Pulmonary}', '#1d4ed8', 11, 'end') + T(118, 88, '{pulmonari|artery}', '#1d4ed8', 11, 'end') + T(302, 74, '{Vena|Pulmonary}', '#b91c1c', 11, 'start') + T(302, 88, '{pulmonari|veins}', '#b91c1c', 11, 'start') + T(352, 280, 'Aorta', '#b91c1c', 11, 'start');
      s += rep(5, k => { const t = cl(p * 1.35 - k * .085, 0, 1); if (t <= 0 || (t >= 1 && k < 4 && i !== 5)) return ''; const z = on(cir[i], ez(t)); return c(z[0], z[1], 7, i < 3 ? '#1e3a8a' : '#b91c1c', '#fff', 1, 2); });
      return s;
    } };

  /* ---------- Impuls saraf ---------- */
  A.impuls = { t: 'Penghantaran impuls merentas sinaps|Transmission of an impulse across a synapse', w: 420, h: 270,
    st: [['<b>Impuls elektrik</b> bergerak di sepanjang akson ke terminal akson (tombol sinaps).|An <b>electrical impulse</b> travels along the axon to the axon terminal (synaptic knob).', 3500],
      ['Impuls merangsang <b>vesikel sinaps</b> bergerak dan bergabung dengan membran prasinaps. Mitokondrion membekalkan ATP.|The impulse makes <b>synaptic vesicles</b> move and fuse with the presynaptic membrane. Mitochondria supply ATP.', 4500],
      ['<b>Neurotransmiter</b> dibebaskan dan meresap merentasi <b>celah sinaps</b>. Di sini impuls ialah isyarat kimia.|<b>Neurotransmitter</b> is released and diffuses across the <b>synaptic cleft</b>. Here the signal is chemical.', 5000],
      ['Neurotransmiter terikat pada <b>reseptor</b> di membran pascasinaps dan mencetuskan <b>impuls baharu</b>.|Neurotransmitter binds <b>receptors</b> on the postsynaptic membrane and triggers a <b>new impulse</b>.', 4500],
      ['Neurotransmiter diuraikan oleh enzim atau diserap semula. Sinaps sedia untuk impuls seterusnya. Impuls bergerak <b>sehala</b> sahaja.|Neurotransmitter is broken down by enzymes or taken back up. The synapse is ready again. Impulses travel <b>one way</b> only.', 4500]],
    f(i, p) {
      const q = ez(p); let s = R(0, 0, 420, 270, '#f8fafc');
      s += P('M0 112 H90 C120 112 125 55 175 50 C215 48 222 70 222 135 C222 200 215 222 175 220 C125 215 120 158 90 158 H0Z', '#ddd6fe', '#6d28d9', 3) + P('M420 40 H290 C262 60 262 210 290 230 H420Z', '#fde68a', '#b45309', 3);
      s += `<g transform="translate(150 88)">${e(0, 0, 20, 10, '#fb923c', '#c2410c')}${P('M-13 0 q3 -10 5 0 t5 0 t5 0 t5 0', 'none', '#7c2d12', 1.5)}</g>` + rep(5, k => P(`M268 ${84 + k * 26} l10 -6 v5 h8 v4 h-8 v5Z`, i === 3 && p > .3 ? '#16a34a' : '#94a3b8', '#334155', 1.2));
      const bolt = (x, y) => `<g transform="translate(${x} ${y})">${P('M3 -18 L-9 3 L-1 3 L-4 18 L10 -4 L2 -4Z', '#facc15', '#a16207', 2)}</g>`;
      const V = [[178, 98], [180, 128], [172, 158], [178, 188]];
      V.forEach((v, k) => { const m = i === 0 ? 0 : i === 1 ? q : i === 2 ? 1 : i === 3 ? 1 : 1 - q, x = L(v[0], 209, k < 3 ? m : 0), empty = (i === 2 && p > .2 || i === 3 || (i === 4 && p < .5)) && k < 3; s += c(x, v[1], 11, empty ? '#f5f3ff' : '#c4b5fd', '#6d28d9', 1, 2) + (empty ? '' : c(x - 3, v[1] - 3, 2.4, '#dc2626') + c(x + 4, v[1] - 1, 2.4, '#dc2626') + c(x, v[1] + 4, 2.4, '#dc2626')); });
      if (i === 0) s += bolt(L(14, 128, q), 135);
      if (i >= 2) s += rep(15, k => { const y0 = V[k % 3][1] + (k % 5 - 2) * 3, y1 = 81 + (k % 5) * 26 + (Math.floor(k / 5) - 1) * 5; if (i === 2) { const t = ez(cl(p, .15 + (k % 4) * .06, .8 + (k % 4) * .05)); return c(L(218, 262 - Math.floor(k / 5) * 7, t), L(y0, y1, t) + Math.sin(t * 9 + k) * 3 * (1 - t), 3.6, '#dc2626'); } if (i === 3) return c(268 - Math.floor(k / 5) * 7 * (1 - q), L(y1, 81 + (k % 5) * 26, q), 3.6, '#dc2626'); return c(L(268, 232, q), y1, 3.6, '#dc2626', null, 1 - cl(p, .3, .9)); });
      if (i === 3 && p > .4) s += bolt(L(300, 400, ez(cl(p, .4, 1))), 135);
      s += T(60, 102, '{Akson|Axon}', '#5b21b6', 12) + T(165, 40, '{Terminal akson|Axon terminal}', '#5b21b6', 12) + T(245, 256, '{Celah sinaps|Synaptic cleft}', '#334155', 12) + T(350, 70, '{Dendrit neuron|Dendrite of next}', '#92400e', 12) + T(350, 86, '{seterusnya|neurone}', '#92400e', 12) + T(350, 200, '{Reseptor|Receptors}', '#334155', 12) + ar('M318 195 L292 188', '#334155', 1.6);
      return s;
    } };

  /* ---------- Fotosintesis ---------- */
  A.fotosintesis = { t: 'Mekanisme fotosintesis dalam kloroplas|Mechanism of photosynthesis in a chloroplast', w: 420, h: 300,
    st: [['Klorofil dalam <b>tilakoid</b> menyerap tenaga cahaya. Elektron dalam klorofil teruja dan dibebaskan.|Chlorophyll in the <b>thylakoids</b> absorbs light energy. Its electrons are excited and released.', 4500],
      ['<b>Fotolisis air.</b> Tenaga cahaya menguraikan air kepada ion H⁺, elektron dan <b>oksigen</b>. Oksigen dibebaskan melalui stoma.|<b>Photolysis of water.</b> Light energy splits water into H⁺ ions, electrons and <b>oxygen</b>. Oxygen leaves through the stomata.', 5000],
      ['Pengaliran elektron menghasilkan <b>ATP</b>. NADP⁺ menerima elektron dan H⁺ lalu membentuk <b>NADPH</b>.|The flow of electrons produces <b>ATP</b>. NADP⁺ accepts electrons and H⁺ to form <b>NADPH</b>.', 5000],
      ['ATP dan NADPH bergerak ke <b>stroma</b>. Karbon dioksida diikat oleh sebatian organik 5-karbon (RuBP).|ATP and NADPH move to the <b>stroma</b>. Carbon dioxide is fixed by a 5-carbon organic compound (RuBP).', 5000],
      ['Tenaga ATP dan kuasa penurunan NADPH menurunkan karbon dioksida kepada <b>glukosa</b>. Tindak balas ini tidak memerlukan cahaya secara langsung.|Energy from ATP and the reducing power of NADPH turn carbon dioxide into <b>glucose</b>. These reactions do not need light directly.', 5500]],
    f(i, p) {
      const q = ez(p); let s = R(0, 0, 420, 300, '#f0fdf4') + e(210, 165, 200, 125, '#4ade80', '#15803d', 4) + e(210, 165, 188, 113, '#dcfce7', '#16a34a', 2.5);
      s += rep(5, k => R(62, 118 + k * 20, 100, 17, i < 3 ? '#16a34a' : '#86c99a', '#14532d', 8)) + T(136, 236, '{Tilakoid (granum)|Thylakoids (granum)}', '#14532d', 11.5) + T(300, 82, 'Stroma', '#166534', 12);
      s += c(24, 20, 34, '#fde047', '#f59e0b') + P(`M282 165 a42 42 0 1 1 -8 25`, 'none', i > 2 ? '#7e22ce' : '#cbd5e1', 6, i > 2 ? 'marker-end="url(#ah)"' : '');
      s = s.replace('M282 165 a42 42 0 1 1 -8 25', 'M262 178 A46 46 0 1 1 272 206'); s += T(306, 170, '{Kitar|Calvin}', i > 2 ? '#6b21a8' : '#94a3b8', 12) + T(306, 185, '{Calvin|cycle}', i > 2 ? '#6b21a8' : '#94a3b8', 12);
      if (i < 3) s += rep(4, k => { const o = .5 + .5 * Math.sin(p * 22 - k), x = 50 + k * 8, y = 46 - k * 3; return P(`M${x} ${y} L${x + 24 + k * 14} ${y + 62}`, 'none', '#f59e0b', 3.5, `stroke-dasharray="8 7" stroke-dashoffset="${-p * 90}" opacity="${.45 + o * .5}"`); });
      const pill = (x, y, t, f, st) => R(x - 25, y - 12, 50, 24, f, st, 10) + T(x, y + 4.5, t, '#fff', 11.5);
      if (i === 0) s += rep(4, k => { const t = ez(cl(p, .15 + k * .12, .55 + k * .12)); return c(L(78 + k * 22, 84 + k * 24, t), L(126 + (k % 2) * 20, 104, t), 6, '#1d4ed8', '#fff') + T(L(78 + k * 22, 84 + k * 24, t), L(129 + (k % 2) * 20, 107.5, t), 'e⁻', '#fff', 7.5); });
      if (i === 1) { const w = ez(cl(p, 0, .35)), t = ez(cl(p, .42, .95)); if (p < .42) s += c(L(20, 112, w), L(270, 166, w), 15, '#38bdf8', '#0369a1') + T(L(20, 112, w), L(274, 170, w), 'H₂O', '#fff', 10); else s += c(L(112, 200, t), L(166, 24, t), 15, '#ef4444', '#991b1b') + T(L(112, 200, t), L(170, 28, t), 'O₂', '#fff', 11) + rep(2, k => c(L(112, 188, t), L(166, 140 + k * 26, t), 9, '#f59e0b', '#92400e') + T(L(112, 188, t), L(169, 143 + k * 26, t), 'H⁺', '#fff', 8)) + rep(2, k => c(L(112, 84 + k * 50, t), 106, 6, '#1d4ed8', '#fff')); if (p > .85) s += T(222, 28, '{Oksigen dibebaskan|Oxygen released}', '#991b1b', 12, 'start'); }
      if (i === 2) { s += rep(3, k => { const t = (p * 2 + k * .33) % 1; return c(L(66, 160, t), 108 + Math.sin(t * 14) * 5, 5.5, '#1d4ed8', '#fff'); }); const t = ez(cl(p, .3, .7)); s += `<g opacity="${t}">${pill(L(160, 202, t), 135, 'ATP', '#dc2626', '#7f1d1d')}</g>`; const u = ez(cl(p, .5, .95)); s += `<g opacity="${u}">${pill(L(160, 204, u), 188, 'NADPH', '#7c3aed', '#4c1d95')}</g>`; }
      if (i === 3) { s += pill(L(202, 250, q), L(135, 140, q), 'ATP', '#dc2626', '#7f1d1d') + pill(L(204, 246, q), L(188, 222, q), 'NADPH', '#7c3aed', '#4c1d95') + c(L(400, 330, q), L(20, 118, q), 17, '#64748b', '#1e293b') + T(L(400, 330, q), L(24, 122, q), 'CO₂', '#fff', 11); }
      if (i === 4) { const t = ez(cl(p, .4, .95)), a = p * 9; s += c(306 + 46 * Math.cos(a), 178 + 46 * Math.sin(a), 9, '#64748b', '#1e293b') + `<g opacity="${1 - cl(p, .1, .4)}">${pill(250, 140, 'ATP', '#dc2626', '#7f1d1d')}${pill(246, 222, 'NADPH', '#7c3aed', '#4c1d95')}</g>` + (p > .3 ? T(206, 142, 'ADP + Pi', '#7f1d1d', 11) + T(206, 212, 'NADP⁺', '#4c1d95', 11) : '') + `<g opacity="${t}" transform="translate(${L(306, 300, t)} ${L(210, 256, t)})">${P('M-34 0 l12 -15 h44 l12 15 l-12 15 h-44Z', '#f97316', '#9a3412', 2.5)}${T(0, 4.5, '{Glukosa|Glucose}', '#fff', 12)}</g>`; }
      return s;
    } };

  window.animSvg = (id, i, p) => { const a = A[id]; return `<svg class="asvg" viewBox="0 0 ${a.w} ${a.h}" role="img" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">${arrowDefs}${sayT(a.f(i, p))}</svg>`; };
})();
