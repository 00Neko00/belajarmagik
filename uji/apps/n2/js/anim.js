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

  window.animSvg = (id, i, p) => { const a = A[id]; return `<svg class="asvg" viewBox="0 0 ${a.w} ${a.h}" role="img" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">${arrowDefs}${sayT(a.f(i, p))}</svg>`; };
})();
