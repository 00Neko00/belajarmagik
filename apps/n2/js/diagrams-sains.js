/* Rajah berlabel tambahan untuk Sains Tingkatan 1 hingga 5. Format sama seperti diagrams.js. Bukan mengikut skala. */
(function () {
  const D = window.DIAG;
  const c = (x, y, r, f, s, w) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${s || 'none'}" stroke-width="${w || 1.5}"/>`;
  const e = (x, y, a, b, f, s, w, rot) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" stroke="${s || 'none'}" stroke-width="${w || 1.5}"${rot ? ` transform="rotate(${rot} ${x} ${y})"` : ''}/>`;
  const r = (x, y, w, h, f, s, q, sw) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q || 0}" fill="${f}" stroke="${s || 'none'}" stroke-width="${sw || 1.5}"/>`;
  const p = (d, f, s, w, x) => `<path d="${d}" fill="${f || 'none'}" stroke="${s || 'none'}" stroke-width="${w || 1.5}" stroke-linecap="round" stroke-linejoin="round" ${x || ''}/>`;
  const l = (a, b, x, y, s, w, d) => `<line x1="${a}" y1="${b}" x2="${x}" y2="${y}" stroke="${s}" stroke-width="${w || 1.5}" stroke-linecap="round"${d ? ` stroke-dasharray="${d}"` : ''}/>`;
  const t = (x, y, s, f, z, a) => `<text x="${x}" y="${y}" fill="${f || '#334155'}" font-size="${z || 12}" font-weight="600" text-anchor="${a || 'middle'}">${s}</text>`;
  const rep = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  const arrow = (d, col, w) => p(d, 'none', col, w || 3, 'marker-end="url(#ah)"');
  const box = (x, y, w, h, s, f, k) => r(x, y, w, h, f, k, 9, 2) + t(x + w / 2, y + h / 2 + 4.5, s, k, 12.5);

  /* Sel: Tingkatan 1 hanya perlukan struktur asas. */
  const keep = (id, re) => { if (D[id]) D[id].p = D[id].p.filter(q => re.test(q[4])); };
  keep('selHaiwan', /^(Membran|Nukleus|Mitokondri|Sitoplasma)/);
  keep('selTumbuhan', /^(Membran|Nukleus|Mitokondri|Sitoplasma|Dinding|Vakuol|Kloroplas)/);

  D.kitarKarbon = { t: 'Kitar karbon|Carbon cycle', w: 420, h: 330,
    s: r(0, 0, 420, 235, '#e0f2fe') + r(0, 235, 420, 95, '#d6b88c') + r(0, 228, 420, 12, '#86b86b')
      + box(112, 12, 196, 34, '{Karbon dioksida di udara|Carbon dioxide in air}', '#fff', '#0369a1')
      + r(66, 160, 14, 72, '#92400e') + c(73, 135, 36, '#22c55e', '#15803d', 2) + c(50, 152, 20, '#22c55e') + c(98, 152, 20, '#22c55e')
      + e(210, 200, 30, 17, '#fbbf24', '#92400e', 2) + c(243, 186, 11, '#fbbf24', '#92400e', 2) + rep(4, i => l(190 + i * 13, 213, 190 + i * 13, 230, '#92400e', 4)) + c(247, 184, 1.8, '#1e293b')
      + r(320, 170, 70, 60, '#94a3b8', '#475569', 2, 2) + r(330, 135, 15, 36, '#64748b', '#475569') + r(358, 125, 15, 46, '#64748b', '#475569') + rep(3, i => r(328 + i * 20, 190, 12, 12, '#fde68a'))
      + box(130, 262, 110, 30, '{Pengurai|Decomposers}', '#f3e8d3', '#7c4a1e') + box(290, 280, 118, 32, '{Bahan api fosil|Fossil fuels}', '#44403c', '#e7e5e4')
      + arrow('M120 50 C95 62 82 76 78 94', '#15803d') + arrow('M38 122 C20 80 50 34 106 28', '#dc2626') + arrow('M116 170 C140 176 155 182 174 194', '#a16207') + arrow('M212 180 C216 130 214 90 211 52', '#dc2626') + arrow('M345 118 C340 80 330 55 312 36', '#dc2626') + arrow('M80 236 L126 270', '#7c4a1e') + arrow('M212 220 L200 258', '#7c4a1e') + arrow('M244 280 C268 284 272 290 286 294', '#57534e') + arrow('M350 278 L352 234', '#57534e') + arrow('M160 260 C146 180 158 100 166 50', '#dc2626'),
    p: [[128, 78, 96, 66, 'Fotosintesis|Photosynthesis', 'Tumbuhan menyerap karbon dioksida untuk membuat glukosa.|Plants take in carbon dioxide to make glucose.'],
      [22, 66, 30, 80, 'Respirasi tumbuhan|Respiration by plants', 'Tumbuhan membebaskan karbon dioksida apabila respirasi.|Plants release carbon dioxide when they respire.'],
      [144, 160, 144, 178, 'Pemakanan|Feeding', 'Karbon berpindah kepada haiwan melalui makanan.|Carbon passes to animals in food.'],
      [236, 110, 214, 110, 'Respirasi haiwan|Respiration by animals', 'Haiwan membebaskan karbon dioksida semasa bernafas.|Animals breathe out carbon dioxide.'],
      [90, 292, 104, 254, 'Kematian|Death', 'Bangkai dan daun reput menjadi makanan pengurai.|Dead bodies and leaves become food for decomposers.'],
      [178, 128, 152, 128, 'Penguraian|Decomposition', 'Bakteria dan kulat mengurai lalu membebaskan karbon dioksida.|Bacteria and fungi break matter down and release carbon dioxide.'],
      [268, 306, 266, 287, 'Pembentukan bahan api fosil|Formation of fossil fuels', 'Mengambil masa berjuta-juta tahun di bawah tekanan dan haba.|Takes millions of years under pressure and heat.'],
      [380, 82, 338, 78, 'Pembakaran|Combustion', 'Bahan api yang dibakar menambah karbon dioksida di udara.|Burning fuel adds carbon dioxide to the air.']] };

  D.mata = { t: 'Struktur mata manusia (keratan sisi)|Structure of the human eye (side section)', w: 420, h: 310,
    s: p('M330 138 C352 140 372 146 400 150 L400 186 C372 182 352 178 328 176Z', '#fde68a', '#b45309', 2.5)
      + c(215, 155, 125, '#fff', '#64748b', 6) + c(215, 155, 118, 'none', '#7c2d12', 7) + p('M145 60 A113 113 0 1 1 145 250', 'none', '#f59e0b', 6)
      + p('M124 78 C66 98 66 212 124 232', '#dbeafe', '#0284c7', 5) + p('M124 84 C82 105 82 205 124 226Z', '#e0f2fe', 'none')
      + p('M128 72 L142 130 M128 238 L142 180', 'none', '#7c4a1e', 9) + e(160, 155, 17, 42, '#bae6fd', '#0369a1', 3)
      + p('M128 74 L158 113 M128 236 L158 197', 'none', '#94a3b8', 2.5) + c(133, 72, 11, '#fca5a5', '#b91c1c', 2) + c(133, 238, 11, '#fca5a5', '#b91c1c', 2)
      + t(240, 160, '{Gelemaca|Vitreous humour}', '#64748b', 12) + e(327, 155, 5, 13, '#dc2626'),
    p: [[40, 155, 81, 155, 'Kornea|Cornea', 'Lapisan lut sinar yang membiaskan cahaya ke dalam mata.|A clear layer that refracts light into the eye.'],
      [52, 60, 137, 110, 'Iris', 'Otot berwarna yang mengawal saiz pupil.|Coloured muscle that controls the size of the pupil.'],
      [52, 250, 141, 155, 'Pupil', 'Bukaan yang membenarkan cahaya masuk.|The opening that lets light in.'],
      [205, 90, 163, 128, 'Kanta mata|Eye lens', 'Memfokuskan cahaya ke retina.|Focuses light on the retina.'],
      [110, 22, 133, 66, 'Otot silia|Ciliary muscle', 'Mengubah ketebalan kanta untuk melihat jauh atau dekat.|Changes the thickness of the lens for far or near objects.'],
      [260, 292, 262, 257, 'Retina', 'Mempunyai fotoreseptor yang mengesan cahaya.|Has photoreceptors that detect light.'],
      [365, 65, 304, 80, 'Koroid|Choroid', 'Lapisan gelap berpembuluh darah; membekalkan oksigen dan nutrien.|Dark layer with blood vessels; supplies oxygen and nutrients.'],
      [310, 18, 262, 38, 'Sklera|Sclera', 'Lapisan putih yang kuat; mengekalkan bentuk mata.|Tough white layer that keeps the eye’s shape.'],
      [365, 235, 330, 160, 'Bintik kuning|Yellow spot', 'Bahagian retina yang paling peka; imej paling jelas.|The most sensitive part of the retina; the sharpest image.'],
      [405, 120, 385, 158, 'Saraf optik|Optic nerve', 'Membawa impuls saraf ke otak.|Carries nerve impulses to the brain.']] };

  D.telinga = { t: 'Struktur telinga manusia (keratan)|Structure of the human ear (section)', w: 430, h: 310,
    s: p('M96 50 C40 20 6 80 26 140 C40 190 40 250 84 256 C108 258 104 220 96 200 Z', '#fcd5b5', '#b45309', 3) + p('M80 80 C52 76 40 110 54 140 C62 160 66 170 76 178', 'none', '#b45309', 3)
      + p('M94 126 C130 118 160 130 206 126 L206 176 C160 180 130 170 94 178Z', '#fff7ed', '#b45309', 3) + p('M206 90 H292 V206 H206Z', '#fef3c7', '#d6b88c', 2)
      + l(207, 122, 207, 180, '#dc2626', 6) + p('M210 150 L232 128 L246 138', 'none', '#64748b', 8) + p('M246 138 L262 150', 'none', '#475569', 7) + p('M262 150 L280 142 M262 150 L280 162 M281 138 V166', 'none', '#1e293b', 4.5)
      + p('M286 128 V176', 'none', '#7c3aed', 5)
      + `<g fill="none" stroke="#8b5cf6" stroke-width="9">${e(320, 82, 30, 24, 'none', '#8b5cf6', 9)}${e(344, 100, 20, 32, 'none', '#a78bfa', 9)}${e(304, 108, 26, 15, 'none', '#7c3aed', 9)}</g>` + c(312, 132, 15, '#8b5cf6')
      + p('M302 150 C300 214 380 220 382 176 C382 146 334 146 334 176 C336 196 360 194 360 178', 'none', '#7c3aed', 15) + p('M384 168 C402 160 410 158 428 158 M380 104 C400 118 410 140 428 150', 'none', '#eab308', 7)
      + p('M240 206 C246 250 262 270 292 300', 'none', '#d6b88c', 17) + p('M240 206 C246 250 262 270 292 300', 'none', '#fef3c7', 11),
    p: [[24, 26, 44, 66, 'Cuping telinga|Ear pinna', 'Mengumpul dan mengarahkan gelombang bunyi.|Collects and directs sound waves.'],
      [140, 222, 146, 152, 'Salur telinga|Ear canal', 'Menghantar gelombang bunyi ke gegendang telinga.|Carries sound waves to the eardrum.'],
      [180, 60, 206, 124, 'Gegendang telinga|Eardrum', 'Bergetar mengikut frekuensi bunyi.|Vibrates at the frequency of the sound.'],
      [246, 60, 240, 130, 'Osikel|Ossicles', 'Tiga tulang kecil yang menguatkan getaran.|Three tiny bones that amplify vibrations.'],
      [262, 232, 285, 172, 'Jendela bujur|Oval window', 'Menghantar getaran ke koklea.|Passes vibrations to the cochlea.'],
      [350, 240, 350, 204, 'Koklea|Cochlea', 'Mengesan getaran dan menghasilkan impuls saraf.|Detects vibrations and makes nerve impulses.'],
      [390, 50, 350, 70, 'Salur separuh bulat|Semicircular canals', 'Mengesan pergerakan kepala untuk keseimbangan.|Detect head movement for balance.'],
      [412, 206, 412, 159, 'Saraf auditori|Auditory nerve', 'Membawa impuls ke otak.|Carries impulses to the brain.'],
      [220, 282, 252, 246, 'Tiub Eustachio|Eustachian tube', 'Menyamakan tekanan udara di kedua-dua belah gegendang.|Equalises air pressure on both sides of the eardrum.']] };

  D.respirasi = { t: 'Sistem respirasi manusia|Human respiratory system', w: 420, h: 340,
    s: p('M120 20 C170 -4 240 6 246 50 C262 70 252 82 244 86 C244 104 234 108 218 108 L218 130 H182 L170 100 C130 96 108 50 120 20Z', '#fde2cf', '#d6a07a', 2.5) + p('M244 66 C224 58 200 62 192 82 L192 128', 'none', '#7dd3fc', 9)
      + r(188, 112, 24, 72, '#bae6fd', '#0284c7', 5, 2.5) + rep(6, i => p(`M189 ${120 + i * 11} H211`, 'none', '#0284c7', 3))
      + p('M178 176 C120 160 84 214 80 290 C100 304 150 302 182 286Z', '#fda4af', '#be123c', 3) + p('M222 176 C280 160 316 214 320 290 C300 304 250 302 218 286 C214 262 228 250 222 232Z', '#fda4af', '#be123c', 3)
      + p('M200 182 L156 212 M200 182 L244 212', 'none', '#0284c7', 10) + p('M156 212 L128 220 M156 212 L148 246 M128 220 L108 250 M128 220 L116 214 M148 246 L128 272 M148 246 L164 270 M244 212 L272 220 M244 212 L252 246 M272 220 L292 250 M272 220 L284 214 M252 246 L272 272 M252 246 L240 270', 'none', '#0284c7', 4)
      + [[108, 252], [128, 274], [164, 272], [292, 252], [272, 274], [240, 272], [116, 212], [284, 212]].map(q => c(q[0], q[1], 5.5, '#fff', '#0284c7', 2)).join('')
      + p('M66 312 C130 290 270 290 334 312', 'none', '#b45309', 9) + rep(4, i => e(70 - i * 2, 196 + i * 28, 7, 5, '#f8fafc', '#94a3b8', 2) + e(332 + i * 2, 196 + i * 28, 7, 5, '#f8fafc', '#94a3b8', 2)),
    p: [[300, 52, 222, 66, 'Rongga hidung|Nasal cavity', 'Menapis, melembapkan dan memanaskan udara.|Filters, moistens and warms air.'],
      [260, 142, 212, 142, 'Trakea|Trachea', 'Gelang rawan memastikannya sentiasa terbuka.|Rings of cartilage keep it open.'],
      [226, 178, 224, 199, 'Bronkus|Bronchus', 'Cabang trakea ke setiap peparu.|A branch of the trachea to each lung.'],
      [92, 168, 128, 218, 'Bronkiol|Bronchiole', 'Cabang halus di dalam peparu.|Fine branches inside the lung.'],
      [40, 262, 106, 253, 'Alveolus', 'Kantung udara tempat pertukaran gas berlaku.|Air sac where gas exchange takes place.'],
      [376, 180, 306, 226, 'Peparu|Lung', 'Organ utama pertukaran gas.|The main organ of gas exchange.'],
      [388, 252, 338, 252, 'Tulang rusuk|Rib', 'Melindungi peparu dan bergerak semasa bernafas.|Protects the lungs and moves in breathing.'],
      [200, 326, 200, 298, 'Diafragma|Diaphragm', 'Mengecut dan mendatar semasa menarik nafas.|Contracts and flattens as you breathe in.']] };

  D.relau = { t: 'Relau bagas: pengekstrakan besi|Blast furnace: extracting iron', w: 420, h: 340,
    s: p('M172 40 H248 L282 210 V292 H138 V210Z', '#fed7aa', '#7c2d12', 8) + p('M178 74 H242 L262 178 H158Z', '#a8a29e', 'none') + rep(20, i => c(180 + (i % 5) * 15 + (i % 2) * 3, 88 + Math.floor(i / 5) * 22 + (i % 3) * 4, 5.5, ['#7f1d1d', '#292524', '#f5f5f4'][(i * 2 + Math.floor(i / 5)) % 3]))
      + p('M158 178 H262 L276 214 V244 H144 V214Z', '#fb923c', 'none') + rep(6, i => p(`M${160 + i * 20} 240 q-8 -18 4 -32 q10 14 2 32`, '#fde047', '#ea580c', 1.5))
      + r(143, 246, 134, 16, '#a3a3a3') + r(143, 262, 134, 26, '#ef4444') + arrow('M210 6 V32', '#44403c', 5) + r(82, 222, 56, 13, '#93c5fd', '#1d4ed8', 2) + r(282, 222, 56, 13, '#93c5fd', '#1d4ed8', 2) + arrow('M56 228 H92', '#1d4ed8', 4) + arrow('M364 228 H328', '#1d4ed8', 4)
      + r(278, 248, 44, 11, '#a3a3a3', '#525252') + arrow('M320 254 H356', '#525252', 4) + r(98, 270, 44, 13, '#ef4444', '#991b1b') + arrow('M100 277 H60', '#991b1b', 4) + arrow('M246 56 H310', '#64748b', 4),
    p: [[150, 18, 200, 18, 'Bijih besi, arang kok dan batu kapur|Iron ore, coke and limestone', 'Dimasukkan dari atas relau.|Loaded at the top of the furnace.'],
      [340, 56, 306, 56, 'Gas panas keluar|Hot gases out', 'Mengandungi karbon monoksida dan karbon dioksida.|Contain carbon monoxide and carbon dioxide.'],
      [330, 130, 240, 130, 'Zon penurunan|Reduction zone', 'Karbon dan karbon monoksida menurunkan besi oksida kepada besi.|Carbon and carbon monoxide reduce iron oxide to iron.'],
      [36, 228, 74, 228, 'Udara panas|Hot air', 'Ditiup masuk supaya arang kok terbakar.|Blown in so the coke burns.'],
      [376, 262, 340, 254, 'Sanga|Slag', 'Bendasing bergabung dengan kapur; terapung di atas besi.|Impurities join with lime; floats on the iron.'],
      [40, 290, 76, 278, 'Leburan besi|Molten iron', 'Lebih tumpat, jadi berada di bawah.|Denser, so it lies at the bottom.']] };

  D.grid = { t: 'Penghantaran dan pengagihan elektrik|Transmission and distribution of electricity', w: 430, h: 300,
    s: r(0, 0, 430, 300, '#eff6ff', 'none', 10) + r(0, 236, 430, 64, '#bbd8a4')
      + r(16, 172, 66, 64, '#cbd5e1', '#475569', 3, 2) + r(26, 126, 14, 46, '#94a3b8', '#475569') + r(50, 116, 14, 56, '#94a3b8', '#475569') + c(33, 112, 9, '#e2e8f0') + c(58, 100, 11, '#e2e8f0')
      + r(100, 200, 38, 36, '#fbbf24', '#92400e', 3, 2) + [178, 250].map(x => p(`M${x - 18} 236 L${x} 80 L${x + 18} 236 M${x - 28} 108 H${x + 28} M${x - 22} 130 H${x + 22} M${x - 12} 180 H${x + 12} M${x - 14} 210 L${x + 12} 180 M${x + 14} 210 L${x - 12} 180`, 'none', '#475569', 3)).join('')
      + p('M138 204 C146 160 148 130 152 110 M206 108 Q214 120 222 108 M278 108 C290 130 292 170 296 204', 'none', '#dc2626', 2.5) + r(292, 200, 38, 36, '#34d399', '#065f46', 3, 2) + p('M330 214 H362', 'none', '#dc2626', 2.5)
      + p('M356 196 L384 170 L412 196Z', '#ef4444', '#991b1b', 2) + r(362, 196, 44, 40, '#fef3c7', '#92400e', 1, 2) + r(377, 212, 13, 24, '#92400e') + l(82, 218, 100, 218, '#dc2626', 2.5)
      + t(178, 64, '132 / 275 / 500 kV', '#991b1b', 12.5, 'start') + t(384, 158, '230 V', '#991b1b', 12.5),
    p: [[50, 262, 50, 220, 'Stesen jana kuasa|Power station', 'Menjana elektrik pada voltan kira-kira 11 hingga 25 kV.|Generates electricity at about 11 to 25 kV.'],
      [120, 262, 120, 226, 'Transformer injak naik|Step-up transformer', 'Menaikkan voltan supaya arus kecil dan kurang tenaga hilang.|Raises the voltage so current is small and less energy is lost.'],
      [214, 262, 214, 116, 'Rangkaian Grid Nasional|National Grid Network', 'Kabel voltan tinggi yang menyambungkan stesen dengan pengguna.|High-voltage cables that link stations and users.'],
      [311, 262, 311, 226, 'Transformer injak turun|Step-down transformer', 'Menurunkan voltan secara berperingkat di pencawang.|Lowers the voltage in stages at substations.'],
      [384, 262, 384, 222, 'Rumah|House', 'Menerima bekalan 230 V satu fasa.|Receives a 230 V single-phase supply.']] };

  D.transformer = { t: 'Transformer ringkas (injak naik)|Simple transformer (step-up)', w: 420, h: 290,
    s: p('M130 50 H290 V240 H130Z M170 90 V200 H250 V90Z', '#cbd5e1', '#475569', 2.5, 'fill-rule="evenodd"') + rep(5, i => l(133 + i * 7, 54 + i * 7, 287 - i * 7, 54 + i * 7, '#94a3b8', 1))
      + rep(5, i => p(`M126 ${104 + i * 20} C126 ${96 + i * 20} 174 ${96 + i * 20} 174 ${106 + i * 20}`, 'none', '#ea580c', 5)) + rep(10, i => p(`M246 ${96 + i * 11} C246 ${90 + i * 11} 294 ${90 + i * 11} 294 ${98 + i * 11}`, 'none', '#2563eb', 4))
      + p('M126 104 H50 V130 M174 186 L126 194 H50 V166', 'none', '#ea580c', 4) + c(50, 148, 18, '#fff', '#ea580c', 3) + p('M40 148 q5 -9 10 0 t10 0', 'none', '#ea580c', 3) + p('M294 98 H366 V132 M246 196 L294 204 H366 V166', 'none', '#2563eb', 4) + c(366, 149, 17, '#fef08a', '#2563eb', 3) + p('M355 138 L377 160 M377 138 L355 160', 'none', '#2563eb', 2.5)
      + p('M150 70 H270 V220 H150Z', 'none', '#16a34a', 2.5, 'stroke-dasharray="7 6"'),
    p: [[90, 236, 128, 186, 'Gegelung primer|Primary coil', 'Disambung ke bekalan arus ulang-alik.|Connected to the alternating current supply.'],
      [330, 236, 292, 198, 'Gegelung sekunder|Secondary coil', 'Voltan teraruh di sini. Lebih banyak lilitan = injak naik.|Voltage is induced here. More turns = step-up.'],
      [210, 24, 210, 62, 'Teras besi lembut berlamina|Laminated soft iron core', 'Memindahkan medan magnet; lamina mengurangkan arus pusar.|Carries the magnetic field; laminations cut eddy currents.'],
      [210, 268, 210, 220, 'Medan magnet berubah|Changing magnetic field', 'Arus ulang-alik menghasilkan medan yang sentiasa berubah.|Alternating current makes a field that keeps changing.'],
      [18, 116, 38, 136, 'Bekalan a.u.|a.c. supply', 'Transformer tidak berfungsi dengan arus terus.|A transformer does not work with direct current.'],
      [404, 116, 378, 138, 'Output', 'Vp / Vs = Np / Ns.']] };

  D.matahari = { t: 'Struktur Matahari|Structure of the Sun', w: 420, h: 330,
    s: r(0, 0, 420, 330, '#dbe4ff', 'none', 12) + c(205, 170, 152, '#fde68a') + c(205, 170, 140, '#fdba74') + c(205, 170, 126, '#f97316', '#fb7185', 5) + c(205, 170, 116, '#fb923c') + c(205, 170, 88, '#fbbf24') + c(205, 170, 46, '#fff7ae')
      + rep(8, i => { const a = i * .785 + .3; return p(`M${205 + 96 * Math.cos(a)} ${170 + 96 * Math.sin(a)} q${14 * Math.sin(a)} ${-14 * Math.cos(a)} ${12 * Math.cos(a)} ${12 * Math.sin(a)}`, 'none', '#ea580c', 3); })
      + p('M298 86 C346 36 366 92 318 114', 'none', '#fb7185', 8) + e(160, 74, 13, 7, '#7c2d12') + e(178, 82, 7, 4, '#7c2d12') + p('M94 118 q-34 -14 -40 -44', 'none', '#eab308', 6),
    p: [[205, 170, 205, 170, 'Teras|Core', 'Pelakuran nukleus menghasilkan haba dan cahaya; kira-kira 15 juta °C.|Nuclear fusion makes heat and light; about 15 million °C.'],
      [330, 300, 260, 220, 'Zon radiasi|Radiation zone', 'Tenaga bergerak keluar secara sinaran.|Energy moves out by radiation.'],
      [80, 300, 128, 244, 'Zon perolakan|Convection zone', 'Tenaga dibawa oleh gas panas yang naik dan turun.|Energy is carried by hot gas rising and sinking.'],
      [394, 190, 324, 190, 'Fotosfera|Photosphere', 'Permukaan yang kelihatan dari Bumi.|The surface we see from Earth.'],
      [394, 250, 312, 232, 'Kromosfera|Chromosphere', 'Lapisan kemerahan di atas fotosfera.|A reddish layer above the photosphere.'],
      [210, 16, 210, 32, 'Korona|Corona', 'Atmosfera luar; dapat dilihat semasa gerhana penuh.|Outer atmosphere; visible in a total eclipse.'],
      [110, 30, 156, 70, 'Tompok matahari|Sunspot', 'Kawasan gelap yang lebih sejuk.|A darker, cooler area.'],
      [384, 40, 344, 66, 'Semarak suria|Prominence', 'Gelung gas besar yang muncul dari permukaan.|A huge loop of gas rising from the surface.'],
      [24, 60, 56, 76, 'Nyalaan suria|Solar flare', 'Pelepasan tenaga secara tiba-tiba.|A sudden release of energy.']] };

  D.endokrin = { t: 'Kelenjar endokrin manusia|Human endocrine glands', w: 420, h: 380,
    s: p('M210 14 C250 14 258 50 250 78 C246 92 238 98 236 112 C290 122 316 134 322 190 L330 330 L300 330 L292 214 L284 300 L282 376 H138 L136 300 L128 214 L120 330 L90 330 L98 190 C104 134 130 122 184 112 C182 98 174 92 170 78 C162 50 170 14 210 14Z', '#fde7d6', '#d6a07a', 2.5)
      + p('M178 46 C178 22 242 22 242 46 C242 66 220 64 212 66 C196 68 178 64 178 46Z', '#fbcfe8', '#db2777', 2) + e(208, 73, 6, 5, '#7c3aed') + p('M196 114 C186 116 188 134 200 132 L210 128 L220 132 C232 134 234 116 224 114 L210 122Z', '#ef4444', '#991b1b', 2)
      + e(176, 224, 14, 21, '#b45309', '#7c2d12', 2) + e(244, 224, 14, 21, '#b45309', '#7c2d12', 2) + p('M164 206 L176 194 L189 206Z', '#facc15', '#a16207', 2) + p('M231 206 L244 194 L256 206Z', '#facc15', '#a16207', 2) + p('M194 250 C206 238 240 250 262 256 C240 268 214 268 194 262Z', '#fdba74', '#c2410c', 2)
      + e(180, 316, 11, 8, '#f9a8d4', '#be185d', 2) + e(240, 316, 11, 8, '#f9a8d4', '#be185d', 2) + p('M204 318 C204 300 216 300 216 318 L212 338 H208Z M204 308 L190 312 M216 308 L230 312', '#fce7f3', '#be185d', 2) + e(196, 364, 8, 9, '#93c5fd', '#1d4ed8', 2) + e(224, 364, 8, 9, '#93c5fd', '#1d4ed8', 2),
    p: [[320, 60, 213, 73, 'Pituitari|Pituitary', 'Kelenjar utama; mengawal kelenjar lain dan pertumbuhan.|Master gland; controls other glands and growth.'],
      [110, 90, 198, 122, 'Tiroid|Thyroid', 'Merembeskan tiroksina yang mengawal kadar metabolisme.|Releases thyroxine, which controls metabolic rate.'],
      [360, 180, 252, 201, 'Adrenal', 'Merembeskan adrenalina semasa cemas.|Releases adrenaline in an emergency.'],
      [370, 262, 256, 257, 'Pankreas|Pancreas', 'Merembeskan insulin dan glukagon.|Releases insulin and glucagon.'],
      [50, 300, 170, 316, 'Ovari (perempuan)|Ovary (female)', 'Merembeskan estrogen dan progesteron.|Releases oestrogen and progesterone.'],
      [360, 356, 233, 364, 'Testis (lelaki)|Testis (male)', 'Merembeskan testosteron.|Releases testosterone.']] };

  D.reaktor = { t: 'Reaktor nuklear dan penjanaan elektrik|Nuclear reactor and electricity generation', w: 440, h: 310,
    s: r(14, 40, 158, 226, '#d6d3d1', '#78716c', 14, 9) + r(42, 104, 100, 140, '#bae6fd', '#475569', 18, 5) + rep(4, i => r(58 + i * 19, 150, 9, 78, '#16a34a', '#14532d', 2)) + rep(3, i => r(68 + i * 19, 64, 7, 118, '#1e293b', '#0f172a', 2))
      + r(196, 96, 58, 144, '#e0f2fe', '#475569', 12, 4) + r(198, 170, 54, 68, '#7dd3fc', 'none', 8) + p('M142 130 H222 V150 L208 160 L236 170 L208 180 L236 190 L222 200 V216 H142', 'none', '#dc2626', 6) + arrow('M160 130 H184', '#dc2626', 4)
      + p('M226 96 V66 H300 V92', 'none', '#94a3b8', 9) + p('M286 92 L346 78 V150 L286 136Z', '#a5b4fc', '#3730a3', 3) + l(346, 114, 366, 114, '#475569', 7) + r(366, 88, 56, 52, '#fbbf24', '#92400e', 6, 3) + t(394, 119, 'G', '#78350f', 20) + p('M422 100 H436 M422 128 H436', 'none', '#dc2626', 4)
      + p('M320 146 V186', 'none', '#94a3b8', 9) + r(282, 186, 78, 54, '#e0f2fe', '#475569', 8, 3) + p('M360 200 H300 V212 H348 V224 H424 M424 200 H372', 'none', '#2563eb', 5) + p('M300 240 V262 H226 V240', 'none', '#38bdf8', 7),
    p: [[142, 72, 113, 84, 'Rod pengawal|Control rod', 'Boron atau kadmium; menyerap neutron.|Boron or cadmium; absorbs neutrons.'],
      [60, 284, 62, 214, 'Rod uranium|Uranium rod', 'Bahan api yang mengalami pembelahan nukleus.|The fuel that undergoes fission.'],
      [118, 284, 135, 234, 'Moderator (air)|Moderator (water)', 'Memperlahankan neutron.|Slows down neutrons.'],
      [30, 18, 40, 38, 'Dinding konkrit tebal|Thick concrete wall', 'Menghalang sinaran radioaktif daripada keluar.|Stops radiation escaping.'],
      [225, 284, 225, 226, 'Penjana stim|Steam generator', 'Haba reaktor mendidihkan air menjadi stim.|Reactor heat boils water into steam.'],
      [318, 44, 318, 88, 'Turbin|Turbine', 'Diputarkan oleh stim bertekanan tinggi.|Turned by high-pressure steam.'],
      [394, 60, 394, 88, 'Penjana|Generator', 'Menukarkan tenaga kinetik kepada elektrik.|Turns kinetic energy into electricity.'],
      [340, 270, 330, 232, 'Kondenser|Condenser', 'Air sejuk menukarkan stim kepada air semula.|Cold water turns steam back into water.']] };

  D.sawit = { t: 'Keratan buah kelapa sawit|Section of an oil palm fruit', w: 420, h: 300,
    s: p('M210 20 C290 24 330 110 312 190 C300 250 260 284 210 284 C160 284 120 250 108 190 C90 110 130 24 210 20Z', '#ea580c', '#7f1d1d', 7) + rep(22, i => { const a = i * .2856; return l(210 + 62 * Math.cos(a), 168 + 74 * Math.sin(a), 210 + 88 * Math.cos(a), 164 + 102 * Math.sin(a), '#fdba74', 2.5); })
      + e(210, 172, 56, 68, '#44403c', '#1c1917', 3) + e(210, 172, 41, 52, '#fef9e7', '#d6d3d1', 2) + e(210, 140, 6, 10, '#a3e635', '#4d7c0f', 2) + p('M196 20 L188 4 M210 18 V2 M224 20 L234 4', 'none', '#4d7c0f', 6),
    p: [[360, 60, 298, 92, 'Eksokarpa (kulit)|Exocarp (skin)', 'Lapisan luar yang licin.|The smooth outer layer.'],
      [364, 160, 284, 166, 'Mesokarpa (sabut)|Mesocarp (pulp)', 'Menghasilkan paling banyak minyak: minyak sawit.|Gives the most oil: palm oil.'],
      [48, 120, 158, 146, 'Endokarpa (tempurung)|Endocarp (shell)', 'Lapisan keras yang melindungi isirung.|A hard layer that protects the kernel.'],
      [48, 230, 192, 192, 'Isirung (biji)|Kernel (seed)', 'Menghasilkan minyak isirung sawit.|Gives palm kernel oil.']] };

  const wire = '#1e293b';
  D.elektrolitik = { t: 'Sel elektrolitik: plumbum(II) bromida lebur|Electrolytic cell: molten lead(II) bromide', w: 420, h: 330,
    s: p('M160 130 V40 H196 M224 40 H262 V130', 'none', wire, 3.5) + l(196, 22, 196, 58, wire, 4) + l(204, 31, 204, 49, wire, 8) + l(214, 22, 214, 58, wire, 4) + l(223, 31, 223, 49, wire, 8) + t(186, 20, '+', '#dc2626', 20) + t(236, 20, '−', '#2563eb', 20)
      + p('M104 130 L122 262 H298 L316 130', '#f1f5f9', '#64748b', 5) + p('M109 168 L121 259 H299 L311 168Z', '#fde68a', 'none') + r(150, 112, 20, 116, '#475569', '#0f172a', 3, 2) + r(252, 112, 20, 116, '#475569', '#0f172a', 3, 2)
      + rep(5, i => c(140 - (i % 2) * 8, 150 + i * 17, 5, '#b45309', '#7c2d12')) + rep(4, i => c(134 + (i % 2) * 14, 98 - i * 14, 4.5 + i, '#b4530966')) + e(262, 246, 24, 9, '#94a3b8', '#475569', 2)
      + c(196, 200, 13, '#fca5a5', '#991b1b', 2) + t(196, 204, 'Br⁻', '#7f1d1d', 11) + arrow('M182 200 H175', '#991b1b', 2) + c(226, 226, 13, '#bfdbfe', '#1d4ed8', 2) + t(226, 230, 'Pb²⁺', '#1e3a8a', 9.5) + arrow('M240 224 H247', '#1d4ed8', 2)
      + p('M180 316 q-8 -20 6 -36 q4 10 12 6 q-2 12 8 30Z M218 316 q-8 -20 6 -36 q4 10 12 6 q-2 12 8 30Z', '#fb923c', '#ea580c', 2),
    p: [[60, 110, 150, 124, 'Anod (karbon)|Anode (carbon)', 'Elektrod positif; menarik anion Br⁻.|Positive electrode; attracts Br⁻ anions.'],
      [360, 110, 272, 124, 'Katod (karbon)|Cathode (carbon)', 'Elektrod negatif; menarik kation Pb²⁺.|Negative electrode; attracts Pb²⁺ cations.'],
      [350, 206, 292, 206, 'Elektrolit lebur|Molten electrolyte', 'Plumbum(II) bromida lebur; ion bebas bergerak.|Molten lead(II) bromide; ions move freely.'],
      [70, 60, 134, 78, 'Gas bromin|Bromine gas', 'Gas perang yang beracun terbebas di anod.|A poisonous brown gas forms at the anode.'],
      [340, 284, 270, 250, 'Leburan plumbum|Molten lead', 'Pepejal kelabu apabila sejuk; terbentuk di katod.|A grey solid when cool; forms at the cathode.'],
      [300, 40, 226, 40, 'Bateri|Battery', 'Membekalkan tenaga elektrik.|Supplies electrical energy.']] };

  D.selKimia = { t: 'Sel kimia ringkas (magnesium dan kuprum)|Simple chemical cell (magnesium and copper)', w: 420, h: 310,
    s: p('M150 110 V44 H192 M230 44 H272 V110', 'none', wire, 3.5) + c(211, 44, 21, '#fff', wire, 3) + t(211, 51, 'V', wire, 20) + p('M104 104 L118 272 H304 L318 104', '#f1f5f9', '#64748b', 5) + p('M108 146 L118 269 H304 L314 146Z', '#cffafe', 'none')
      + r(136, 96, 28, 150, '#d4d4d8', '#52525b', 3, 2.5) + r(258, 96, 28, 150, '#ea8a4f', '#9a3412', 3, 2.5) + t(150, 176, 'Mg', '#27272a', 14) + t(272, 176, 'Cu', '#431407', 14)
      + arrow('M156 82 V56 H178', '#16a34a', 3) + arrow('M242 56 H264 V82', '#16a34a', 3) + t(182, 78, 'e⁻', '#15803d', 15) + rep(6, i => c(252 - (i % 2) * 8, 160 + i * 14, 4, '#fff', '#0891b2')) + t(211, 226, '{Air garam|Salt water}', '#0e7490', 12.5)
      + t(128, 92, '−', '#2563eb', 22) + t(298, 92, '+', '#dc2626', 20),
    p: [[62, 170, 136, 170, 'Magnesium: terminal negatif|Magnesium: negative terminal', 'Lebih elektropositif; menderma elektron dan menipis.|More electropositive; gives away electrons and gets thinner.'],
      [364, 170, 286, 170, 'Kuprum: terminal positif|Copper: positive terminal', 'Menerima elektron; gelembung gas terbentuk di sini.|Receives electrons; gas bubbles form here.'],
      [211, 292, 211, 250, 'Elektrolit|Electrolyte', 'Larutan yang mempunyai ion bebas bergerak.|A solution with ions free to move.'],
      [320, 26, 232, 42, 'Voltmeter', 'Menunjukkan voltan yang dihasilkan.|Shows the voltage produced.'],
      [90, 40, 156, 62, 'Aliran elektron|Electron flow', 'Dari magnesium ke kuprum melalui wayar.|From magnesium to copper through the wire.']] };
})();
