/* Rajah berlabel. DIAG[id] = {t, w, h, s: lukisan SVG, p: [[pinX, pinY, sasaranX, sasaranY, label, fungsi]]}
   Semua lukisan dibuat sendiri dan tidak mengikut skala. */
(function () {
  const D = window.DIAG = {};
  const c = (x, y, r, f, s, w) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${s || 'none'}" stroke-width="${w || 1.5}"/>`;
  const e = (x, y, a, b, f, s, w, rot) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" stroke="${s || 'none'}" stroke-width="${w || 1.5}"${rot ? ` transform="rotate(${rot} ${x} ${y})"` : ''}/>`;
  const r = (x, y, w, h, f, s, q, sw) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q || 0}" fill="${f}" stroke="${s || 'none'}" stroke-width="${sw || 1.5}"/>`;
  const p = (d, f, s, w, x) => `<path d="${d}" fill="${f || 'none'}" stroke="${s || 'none'}" stroke-width="${w || 1.5}" stroke-linecap="round" stroke-linejoin="round" ${x || ''}/>`;
  const l = (a, b, x, y, s, w, d) => `<line x1="${a}" y1="${b}" x2="${x}" y2="${y}" stroke="${s}" stroke-width="${w || 1.5}" stroke-linecap="round"${d ? ` stroke-dasharray="${d}"` : ''}/>`;
  const tx = (x, y, t, f, z, a) => `<text x="${x}" y="${y}" fill="${f || '#334155'}" font-size="${z || 11}" font-weight="600" text-anchor="${a || 'middle'}">${t}</text>`;
  const rep = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  const mito = (x, y, k, rot) => `<g transform="translate(${x} ${y}) rotate(${rot || 0}) scale(${k || 1})">${e(0, 0, 24, 12, '#fb923c', '#c2410c')}${p('M-17 0 q3 -12 6 0 t6 0 t6 0 t6 0 t6 0', 'none', '#7c2d12', 1.6)}</g>`;
  const chl = (x, y, k, rot) => `<g transform="translate(${x} ${y}) rotate(${rot || 0}) scale(${k || 1})">${e(0, 0, 22, 12, '#4ade80', '#15803d')}${rep(3, i => r(-14 + i * 10, -5, 7, 2.6, '#166534') + r(-14 + i * 10, -1, 7, 2.6, '#166534') + r(-14 + i * 10, 3, 7, 2.6, '#166534'))}</g>`;
  const arrow = (d, col, w) => p(d, 'none', col, w || 3, 'marker-end="url(#ah)" style="color:' + col + '"');

  D.selHaiwan = { t: 'Sel haiwan|Animal cell', w: 420, h: 320,
    s: p('M60 170 C50 80 140 30 220 35 C320 38 385 95 370 175 C362 255 290 295 200 290 C115 288 68 245 60 170Z', '#fde7ec', '#db2777', 4)
      + c(215, 165, 52, '#c4b5fd', '#6d28d9', 3) + c(228, 158, 17, '#6d28d9')
      + p('M275 125 q22 14 10 34 q-10 18 8 36 M290 115 q24 18 12 42 q-10 18 8 42 M305 108 q26 22 12 50 q-8 18 8 42', 'none', '#0ea5e9', 5) + rep(9, i => c(279 + (i % 3) * 16, 128 + i * 10, 2.4, '#1e293b'))
      + p('M265 222 q25 -12 50 0 M260 232 q30 -14 60 0 M268 242 q22 -11 46 0', 'none', '#eab308', 5) + c(325, 220, 5, '#eab308') + c(320, 248, 4, '#eab308')
      + mito(120, 120, 1, -30) + mito(130, 235, 1, 20) + mito(235, 258, .9, -5)
      + c(170, 255, 11, '#f87171', '#b91c1c') + c(100, 185, 9, '#f87171', '#b91c1c')
      + `<g transform="translate(170 78) rotate(20)">${r(-14, -6, 28, 11, '#5eead4', '#0f766e', 2)}${l(-8, -6, -8, 5, '#0f766e')}${l(0, -6, 0, 5, '#0f766e')}${l(8, -6, 8, 5, '#0f766e')}</g><g transform="translate(196 74) rotate(105)">${r(-13, -5, 26, 10, '#5eead4', '#0f766e', 2)}${l(-6, -5, -6, 5, '#0f766e')}${l(4, -5, 4, 5, '#0f766e')}</g>`
      + rep(12, i => c(85 + (i * 53) % 90, 140 + (i * 31) % 60, 1.8, '#1e293b')),
    p: [[395, 60, 357, 103, 'Membran plasma|Plasma membrane', 'Mengawal pergerakan bahan masuk dan keluar sel.|Controls what enters and leaves the cell.'],
      [215, 190, 215, 190, 'Nukleus|Nucleus', 'Mengawal semua aktiviti sel; mengandungi kromosom.|Controls all cell activities; contains chromosomes.'],
      [395, 160, 316, 160, 'Jalinan endoplasma kasar|Rough endoplasmic reticulum', 'Mengangkut protein yang disintesis oleh ribosom.|Transports proteins made by ribosomes.'],
      [395, 270, 312, 233, 'Jasad Golgi|Golgi apparatus', 'Mengubah suai, membungkus dan mengangkut protein.|Modifies, packages and transports proteins.'],
      [40, 95, 105, 118, 'Mitokondrion|Mitochondrion', 'Tapak respirasi sel, menghasilkan ATP.|Site of cellular respiration, makes ATP.'],
      [170, 305, 170, 262, 'Lisosom|Lysosome', 'Mengandungi enzim hidrolitik untuk mencerna organel usang dan bakteria.|Has hydrolytic enzymes that digest worn-out organelles and bacteria.'],
      [150, 25, 172, 72, 'Sentriol|Centriole', 'Membentuk gentian gelendong semasa pembahagian sel haiwan.|Forms spindle fibres in animal cell division.'],
      [25, 200, 82, 160, 'Sitoplasma|Cytoplasm', 'Medium tindak balas biokimia.|Medium for biochemical reactions.']] };

  D.selTumbuhan = { t: 'Sel tumbuhan|Plant cell', w: 420, h: 320,
    s: r(55, 35, 310, 250, '#bbf7d0', '#15803d', 14, 9) + r(64, 44, 292, 232, '#f0fdf4', '#65a30d', 10, 2.5)
      + p('M130 85 Q215 64 282 88 Q304 160 282 232 Q205 254 128 232 Q105 160 130 85Z', '#bae6fd', '#0284c7', 2.5)
      + c(95, 105, 0, '#fff') + e(328, 165, 21, 36, '#c4b5fd', '#6d28d9', 2.5) + c(332, 155, 9, '#6d28d9')
      + chl(100, 72, .95, -10) + chl(200, 58, .9) + chl(92, 200, .95, 80) + chl(180, 260, .95) + chl(300, 262, .9, 5)
      + mito(280, 62, .75, 10) + mito(92, 140, .75, 80) + mito(110, 258, .7, 10)
      + p('M322 68 q12 10 24 0 M320 78 q14 10 28 0 M324 88 q11 8 22 0', 'none', '#eab308', 4),
    p: [[25, 60, 55, 70, 'Dinding sel|Cell wall', 'Diperbuat daripada selulosa; memberi bentuk dan sokongan.|Made of cellulose; gives shape and support.'],
      [25, 120, 64, 120, 'Membran plasma|Plasma membrane', 'Mengawal pergerakan bahan masuk dan keluar.|Controls movement of substances in and out.'],
      [215, 155, 215, 155, 'Vakuol|Vacuole', 'Mengandungi sap sel; mengekalkan kesegahan sel.|Contains cell sap; keeps the cell turgid.'],
      [25, 210, 82, 205, 'Kloroplas|Chloroplast', 'Mengandungi klorofil untuk fotosintesis.|Contains chlorophyll for photosynthesis.'],
      [395, 175, 345, 175, 'Nukleus|Nucleus', 'Mengawal aktiviti sel.|Controls cell activities.'],
      [280, 18, 280, 56, 'Mitokondrion|Mitochondrion', 'Menjana tenaga (ATP) melalui respirasi sel.|Generates energy (ATP) by cellular respiration.'],
      [395, 70, 345, 78, 'Jasad Golgi|Golgi apparatus', 'Membungkus dan mengangkut protein dan karbohidrat.|Packages and transports proteins and carbohydrates.']] };

  D.alveolus = { t: 'Pertukaran gas di alveolus|Gas exchange in the alveolus', w: 420, h: 300,
    s: p('M175 10 L175 60 C95 65 65 125 85 180 C108 245 275 245 300 180 C320 125 290 65 215 60 L215 10', '#e0f2fe', '#0369a1', 3)
      + p('M175 10 L175 60 C95 65 65 125 85 180 C108 245 275 245 300 180 C320 125 290 65 215 60 L215 10', 'none', '#7dd3fc', 9, 'opacity=".45"')
      + p('M10 150 C50 150 55 175 75 210 C120 285 270 285 318 205 C335 170 350 150 412 150', 'none', '#fecaca', 34) + p('M10 150 C50 150 55 175 75 210 C120 285 270 285 318 205 C335 170 350 150 412 150', 'none', '#b91c1c', 1.5, 'stroke-dasharray="2 5"')
      + rep(4, i => e([28, 58, 88, 125][i], [152, 178, 225, 255][i], 11, 8, '#6d6bb8', '#3730a3')) + rep(5, i => e([172, 222, 272, 312, 350][i], [267, 266, 246, 212, 166][i], 11, 8, '#ef4444', '#991b1b'))
      + arrow('M165 185 L160 236', '#dc2626', 3) + arrow('M110 222 L128 185', '#4338ca', 3) + tx(176, 180, 'O₂', '#dc2626', 13) + tx(140, 176, 'CO₂', '#4338ca', 13)
      + tx(2, 292, '{Dari arteri pulmonari|From pulmonary artery}', '#4338ca', 10, 'start') + tx(416, 240, '{Ke vena pulmonari|To pulmonary vein}', '#dc2626', 10, 'end'),
    p: [[195, 110, 195, 110, 'Ruang alveolus|Alveolar space', 'Udara sedutan dengan tekanan separa oksigen yang tinggi.|Inhaled air with a high partial pressure of oxygen.'],
      [340, 80, 298, 100, 'Dinding alveolus|Alveolar wall', 'Setebal satu sel untuk resapan yang cepat; permukaannya lembap.|One cell thick for fast diffusion; its surface is moist.'],
      [240, 292, 240, 272, 'Kapilari darah|Blood capillary', 'Jaringan yang padat mengangkut gas dengan cepat.|Dense network that carries gases away quickly.'],
      [385, 195, 352, 170, 'Sel darah merah|Red blood cell', 'Hemoglobin bergabung dengan oksigen membentuk oksihemoglobin.|Haemoglobin combines with oxygen to form oxyhaemoglobin.']] };

  D.pencernaan = { t: 'Sistem pencernaan manusia|Human digestive system', w: 340, h: 440,
    s: p('M130 14 C95 25 88 70 105 100 L125 112 C118 150 70 150 60 180 L60 430 L280 430 L280 180 C270 150 215 150 208 112 C235 90 230 25 190 12Z', '#fff1e6', '#d6a98a', 2)
      + p('M112 66 Q135 58 160 66 L168 84 L168 206', 'none', '#f9a8d4', 13) + p('M112 72 Q132 68 150 76', 'none', '#fff', 3) + e(140, 84, 14, 6, '#fb7185', '#be123c', 1.2) + e(122, 94, 9, 5, '#fde047', '#a16207')
      + p('M168 202 C215 195 240 220 226 252 C212 282 172 276 150 262 L158 248 C180 252 182 235 168 222Z', '#fda4af', '#be123c', 2.5)
      + p('M82 205 C105 180 160 188 172 208 C165 236 125 246 86 248 C76 235 76 218 82 205Z', '#b45309', '#78350f', 2) + p('M122 238 q12 0 10 14 q-8 12 -14 0Z', '#84cc16', '#3f6212', 1.8)
      + p('M152 256 C128 254 132 282 150 286', 'none', '#fb923c', 8) + p('M152 277 C175 268 200 280 222 268 C214 288 176 292 152 287Z', '#fde047', '#a16207', 1.8)
      + p('M96 392 L96 306 Q96 294 108 296 L232 296 Q244 294 244 306 L244 376 Q240 392 214 390 Q176 388 172 402 L172 424', 'none', '#c084fc', 15)
      + p('M150 288 Q200 306 222 318 Q224 330 200 328 L130 324 Q112 326 118 338 L212 342 Q226 346 218 356 L128 354 Q112 358 120 368 L200 368 Q212 374 200 380 L112 382', 'none', '#f97316', 8) + p('M96 396 q-2 14 6 18', 'none', '#c084fc', 5),
    p: [[30, 70, 118, 70, 'Mulut|Mouth', 'Amilase liur mencernakan kanji kepada maltosa.|Salivary amylase digests starch to maltose.'],
      [30, 110, 118, 95, 'Kelenjar liur|Salivary gland', 'Merembes air liur yang mengandungi amilase liur.|Secretes saliva containing salivary amylase.'],
      [300, 140, 172, 140, 'Esofagus|Oesophagus', 'Peristalsis menolak bolus ke perut.|Peristalsis pushes the bolus to the stomach.'],
      [310, 235, 215, 235, 'Perut|Stomach', 'Pepsin mencernakan protein dalam medium berasid.|Pepsin digests protein in an acidic medium.'],
      [30, 215, 95, 218, 'Hati|Liver', 'Menghasilkan hempedu yang mengemulsikan lipid.|Makes bile, which emulsifies lipids.'],
      [30, 255, 122, 248, 'Pundi hempedu|Gall bladder', 'Menyimpan hempedu.|Stores bile.'],
      [310, 278, 205, 280, 'Pankreas|Pancreas', 'Merembes amilase pankreas, tripsin dan lipase.|Secretes pancreatic amylase, trypsin and lipase.'],
      [30, 285, 136, 270, 'Duodenum|Duodenum', 'Menerima hempedu dan jus pankreas.|Receives bile and pancreatic juice.'],
      [170, 350, 170, 354, 'Ileum|Ileum', 'Pencernaan lengkap dan penyerapan nutrien melalui vilus.|Completes digestion and absorbs nutrients through villi.'],
      [310, 335, 246, 335, 'Usus besar (kolon)|Large intestine (colon)', 'Menyerap air dan garam mineral.|Absorbs water and mineral salts.'],
      [240, 415, 175, 412, 'Rektum|Rectum', 'Menyimpan tinja sebelum dinyahtinja.|Stores faeces before defaecation.']] };

  D.vilus = { t: 'Struktur vilus|Structure of a villus', w: 380, h: 320,
    s: r(20, 268, 340, 45, '#fecdd3', '#be123c', 4)
      + p('M120 270 L120 100 C120 20 260 20 260 100 L260 270Z', '#ffe4e6', '#be123c', 2)
      + rep(9, i => r(120, 98 + i * 19, 20, 18, '#fda4af', '#be123c', 3) + r(240, 98 + i * 19, 20, 18, '#fda4af', '#be123c', 3) + c(130, 107 + i * 19, 3.5, '#881337') + c(250, 107 + i * 19, 3.5, '#881337'))
      + rep(30, i => l(120, 100 + i * 5.7, 114, 100 + i * 5.7, '#be123c', 1.2) + l(260, 100 + i * 5.7, 266, 100 + i * 5.7, '#be123c', 1.2))
      + p('M182 290 L182 105 Q190 88 198 105 L198 290', '#fef08a', '#ca8a04', 2.5)
      + p('M157 296 L157 120 Q160 72 190 72', 'none', '#ef4444', 5) + p('M190 72 Q220 72 223 120 L223 296', 'none', '#3b82f6', 5) + rep(4, i => p(`M157 ${130 + i * 36} Q172 ${116 + i * 36} 181 ${134 + i * 36} M199 ${134 + i * 36} Q212 ${116 + i * 36} 223 ${130 + i * 36}`, 'none', '#a855f7', 2.5)),
    p: [[60, 130, 114, 130, 'Mikrovilus|Microvilli', 'Menambah lagi luas permukaan penyerapan.|Further increase the surface for absorption.'],
      [330, 130, 252, 130, 'Epitelium setebal satu sel|One-cell-thick epithelium', 'Penyerapan nutrien yang cepat.|Rapid absorption of nutrients.'],
      [190, 180, 190, 180, 'Lakteal|Lacteal', 'Mengangkut titisan lipid serta vitamin A, D, E dan K.|Carries lipid droplets and vitamins A, D, E and K.'],
      [330, 210, 223, 215, 'Jaringan kapilari darah|Network of blood capillaries', 'Mengangkut glukosa, asid amino, vitamin B dan C ke hati.|Carries glucose, amino acids, vitamins B and C to the liver.']] };

  D.jantung = { t: 'Struktur jantung manusia (pandangan depan)|Structure of the human heart (front view)', w: 420, h: 400,
    s: p('M150 20 L150 330', 'none', '#3b82f6', 30) + p('M165 130 C165 40 285 25 290 92 L290 116', 'none', '#ef4444', 28) + p('M200 45 L198 14 M228 36 L230 10 M256 45 L262 16', 'none', '#ef4444', 9)
      + p('M130 130 C100 180 110 285 170 330 C205 360 235 378 255 384 C330 340 350 240 320 165 C300 125 160 110 130 130Z', '#fb7185', '#9f1239', 3)
      + p('M138 150 C120 170 122 205 142 222 L192 214 L196 150 C178 138 152 138 138 150Z', '#93c5fd', '#1d4ed8', 2) + p('M150 238 C160 285 190 325 225 340 L218 236 L198 226Z', '#93c5fd', '#1d4ed8', 2)
      + p('M240 150 C270 138 305 145 314 168 C318 190 310 206 298 214 L248 212Z', '#fca5a5', '#b91c1c', 2) + p('M250 232 L298 226 C308 265 292 305 258 338 C250 330 246 280 250 232Z', '#fca5a5', '#b91c1c', 2)
      
      + p('M265 235 C246 200 178 170 166 122', 'none', '#ef4444', 18, 'opacity=".9"') + p('M205 240 L212 160 C214 110 240 98 312 96', 'none', '#3b82f6', 22)
      + p('M315 165 L378 158 M317 188 L378 190', 'none', '#ef4444', 13) 
      + p('M146 224 l16 14 M196 218 l-14 18', 'none', '#fff', 4) + p('M252 214 l14 14 M296 216 l-14 14', 'none', '#fff', 4) + p('M196 206 l10 8 M216 206 l-9 8', 'none', '#fff', 3.5) + p('M244 198 l4 12 M258 194 l-6 16', 'none', '#fff', 3.5),
    p: [[80, 40, 138, 45, 'Vena kava superior|Superior vena cava', 'Membawa darah terdeoksigen dari kepala dan tangan.|Brings deoxygenated blood from the head and arms.'],
      [80, 345, 140, 325, 'Vena kava inferior|Inferior vena cava', 'Membawa darah terdeoksigen dari badan dan kaki.|Brings deoxygenated blood from the trunk and legs.'],
      [160, 185, 160, 185, 'Atrium kanan|Right atrium', 'Menerima darah terdeoksigen dari vena kava.|Receives deoxygenated blood from the venae cavae.'],
      [80, 235, 155, 232, 'Injap trikuspid|Tricuspid valve', 'Menghalang darah mengalir balik ke atrium kanan.|Stops blood flowing back to the right atrium.'],
      [190, 285, 190, 285, 'Ventrikel kanan|Right ventricle', 'Mengepam darah terdeoksigen ke peparu.|Pumps deoxygenated blood to the lungs.'],
      [360, 95, 316, 96, 'Arteri pulmonari|Pulmonary artery', 'Membawa darah terdeoksigen ke peparu.|Carries deoxygenated blood to the lungs.'],
      [400, 175, 370, 160, 'Vena pulmonari|Pulmonary vein', 'Membawa darah beroksigen dari peparu.|Brings oxygenated blood from the lungs.'],
      [285, 175, 285, 175, 'Atrium kiri|Left atrium', 'Menerima darah beroksigen dari vena pulmonari.|Receives oxygenated blood from the pulmonary veins.'],
      [380, 232, 290, 222, 'Injap bikuspid|Bicuspid valve', 'Menghalang darah mengalir balik ke atrium kiri.|Stops blood flowing back to the left atrium.'],
      [276, 278, 276, 278, 'Ventrikel kiri|Left ventricle', 'Dinding paling tebal; mengepam darah ke seluruh badan.|Thickest wall; pumps blood round the whole body.'],
      [330, 40, 284, 66, 'Aorta|Aorta', 'Membawa darah beroksigen ke seluruh badan.|Carries oxygenated blood to the whole body.'],
      [380, 320, 238, 300, 'Septum|Septum', 'Memisahkan darah beroksigen daripada darah terdeoksigen.|Separates oxygenated from deoxygenated blood.']] };

  D.otak = { t: 'Otak manusia (keratan sisi)|Human brain (side section)', w: 400, h: 310,
    s: p('M186 178 C195 250 200 270 205 300 L235 300 C235 265 232 240 244 178Z', '#fcd34d', '#b45309', 2.5)
      + p('M60 165 C35 95 110 25 200 28 C300 28 365 85 350 155 C340 185 300 195 260 190 C235 178 190 178 165 195 C120 205 72 200 60 165Z', '#fbcfe8', '#be185d', 3)
      + p('M85 90 q20 -10 28 10 q8 18 28 4 M130 55 q14 18 34 6 q20 -8 26 12 M215 45 q-4 22 18 24 q22 0 24 18 M290 70 q-16 14 2 26 q18 8 8 26 M100 140 q22 -12 34 6 M250 130 q20 -14 36 4 q10 14 28 4 M170 105 q18 -8 30 8', 'none', '#db2777', 3)
      + p('M255 195 C300 185 345 200 335 230 C322 258 270 256 250 232Z', '#fdba74', '#c2410c', 2.5) + p('M265 205 q30 -4 60 10 M262 218 q30 0 62 10 M264 230 q26 4 48 10', 'none', '#c2410c', 2)
      + e(196, 180, 17, 11, '#6ee7b7', '#047857', 2) + p('M182 190 l-6 16', 'none', '#047857', 3) + c(173, 214, 9, '#c084fc', '#7e22ce', 2),
    p: [[190, 80, 190, 80, 'Serebrum|Cerebrum', 'Mengawal pemikiran, ingatan, emosi, deria dan tindakan terkawal.|Controls thought, memory, emotion, senses and voluntary actions.'],
      [375, 235, 330, 228, 'Serebelum|Cerebellum', 'Mengkoordinasi keseimbangan badan dan pengecutan otot.|Coordinates balance and muscle contraction.'],
      [290, 285, 225, 265, 'Medula oblongata|Medulla oblongata', 'Mengawal tindakan luar kawal seperti denyutan jantung dan pernafasan.|Controls involuntary actions such as heartbeat and breathing.'],
      [90, 245, 188, 186, 'Hipotalamus|Hypothalamus', 'Pusat homeostasis: suhu, air dan aras garam.|Homeostasis centre: temperature, water and salts.'],
      [120, 285, 170, 220, 'Kelenjar pituitari|Pituitary gland', 'Kelenjar utama yang mengawal kelenjar endokrin lain.|Master gland that controls other endocrine glands.']] };

  D.sendi = { t: 'Tangan dan sendi siku|Arm and elbow joint', w: 420, h: 340,
    s: p('M60 20 Q100 5 115 30 L150 205 L118 215 L85 45 Q55 60 60 20Z', '#fef3c7', '#a16207', 2.5) + c(134, 215, 22, '#fef3c7', '#a16207', 2.5)
      + p('M108 238 C120 262 150 262 168 246 L370 268 L372 284 L150 276 C110 275 98 255 108 238Z', '#fef3c7', '#a16207', 2.5) + p('M166 226 L366 250 L366 262 L166 242Z', '#fde68a', '#a16207', 2.5)
      + p('M368 246 q22 -4 34 8 q4 14 -8 24 q-14 14 -28 6Z', '#fef3c7', '#a16207', 2.5)
      + p('M112 226 Q132 250 162 230', 'none', '#38bdf8', 6)
      + p('M100 28 C165 50 195 125 186 190 C180 205 172 205 168 195 C140 165 118 100 100 28Z', '#f87171', '#991b1b', 2.5) + p('M178 200 L190 232', 'none', '#e2e8f0', 8) + p('M178 200 L190 232', 'none', '#64748b', 1.5)
      + p('M70 55 C50 100 58 165 92 205 C106 200 106 170 98 140Z', '#fb923c', '#9a3412', 2.5) + p('M96 205 L108 246', 'none', '#e2e8f0', 8) + p('M96 205 L108 246', 'none', '#64748b', 1.5)
      + p('M150 206 L170 236', 'none', '#22c55e', 4),
    p: [[230, 100, 170, 120, 'Otot biseps|Biceps muscle', 'Mengecut untuk membengkokkan lengan.|Contracts to bend the arm.'],
      [25, 130, 68, 130, 'Otot triseps|Triceps muscle', 'Mengecut untuk meluruskan lengan.|Contracts to straighten the arm.'],
      [150, 25, 112, 45, 'Humerus|Humerus', 'Tulang lengan atas.|Upper arm bone.'],
      [280, 215, 280, 244, 'Radius|Radius', 'Biseps melekat pada tulang ini.|The biceps is attached to this bone.'],
      [280, 310, 280, 268, 'Ulna|Ulna', 'Triseps melekat pada tulang ini.|The triceps is attached to this bone.'],
      [240, 185, 184, 214, 'Tendon|Tendon', 'Menyambungkan otot kepada tulang; kuat dan tidak kenyal.|Joins muscle to bone; strong and inelastic.'],
      [210, 150, 160, 220, 'Ligamen|Ligament', 'Menyambungkan tulang dengan tulang; kuat dan kenyal.|Joins bone to bone; strong and elastic.'],
      [60, 290, 124, 240, 'Rawan|Cartilage', 'Menyerap hentakan dan mengurangkan geseran.|Absorbs shock and reduces friction.']] };

  const soft = '#fbcfe8', line = '#be185d';

  D.pembiakanP = { t: 'Sistem pembiakan perempuan (gambar rajah)|Female reproductive system (diagram)', w: 420, h: 300,
    s: p('M160 95 C140 60 90 45 62 78 C50 95 52 112 60 120', 'none', soft, 16) + p('M260 95 C280 60 330 45 358 78 C370 95 368 112 360 120', 'none', soft, 16) + p('M160 95 C140 60 90 45 62 78 C50 95 52 112 60 120 M260 95 C280 60 330 45 358 78 C370 95 368 112 360 120', 'none', line, 1.5, 'stroke-dasharray="3 4"')
      + p('M150 85 Q210 70 270 85 C265 140 240 165 232 185 L188 185 C180 165 155 140 150 85Z', '#f9a8d4', line, 3) + p('M172 98 Q210 88 248 98 C240 130 220 150 214 180 L206 180 C200 150 180 130 172 98Z', '#fecdd3', '#e11d48', 5)
      + p('M190 185 L230 185 L232 206 L188 206Z', '#f472b6', line, 2.5) + p('M196 206 L192 285 M224 206 L228 285', 'none', line, 4)
      + e(90, 130, 25, 16, '#fef3c7', '#b45309', 2.5) + e(330, 130, 25, 16, '#fef3c7', '#b45309', 2.5) + rep(3, i => c(78 + i * 11, 128 + (i % 2) * 5, 4, '#fb923c') + c(320 + i * 11, 128 + (i % 2) * 5, 4, '#fb923c')),
    p: [[90, 175, 90, 138, 'Ovari|Ovary', 'Menghasilkan ovum, estrogen dan progesteron.|Produces ova, oestrogen and progesterone.'],
      [110, 25, 105, 58, 'Tiub Falopio|Fallopian tube', 'Tempat persenyawaan berlaku.|Where fertilisation takes place.'],
      [210, 40, 210, 78, 'Uterus|Uterus', 'Tempat fetus berkembang.|Where the fetus develops.'],
      [300, 190, 240, 118, 'Endometrium|Endometrium', 'Lapisan dalam uterus tempat embrio menempel.|Inner lining of the uterus where the embryo implants.'],
      [300, 230, 230, 197, 'Serviks|Cervix', 'Bukaan uterus yang mengembang semasa kelahiran.|Opening of the uterus that widens at birth.'],
      [150, 250, 194, 250, 'Vagina|Vagina', 'Saluran kelahiran.|Birth canal.']] };

  D.pembiakanL = { t: 'Sistem pembiakan lelaki (gambar rajah keratan)|Male reproductive system (section diagram)', w: 420, h: 300,
    s: e(215, 75, 55, 38, '#fef9c3', '#a16207', 3) + tx(215, 79, '{Pundi kencing|Bladder}', '#a16207', 11)
      + p('M215 112 L215 135', 'none', '#facc15', 9) + e(215, 142, 25, 15, '#fdba74', '#c2410c', 2.5) + p('M215 128 L215 172 C205 185 150 182 130 196 L82 216', 'none', '#facc15', 7)
      + p('M190 168 C150 158 90 185 66 210 C60 224 74 232 90 228 C130 215 170 200 205 198', 'none', '#be185d', 2.5)
      + e(292, 122, 27, 11, '#a7f3d0', '#047857', 2.5, 25) + p('M190 248 C240 258 330 240 340 160 C345 100 310 90 285 108 C262 118 245 136 230 142', 'none', '#6366f1', 5)
      + p('M150 205 C128 235 140 290 185 290 C225 290 232 235 210 202', '#fff1f2', '#be185d', 2.5) + e(178, 248, 22, 29, '#fef3c7', '#b45309', 2.5) + p('M196 226 C212 238 210 262 194 274', 'none', '#6366f1', 7),
    p: [[90, 270, 170, 252, 'Testis|Testis', 'Menghasilkan sperma dan testosteron.|Produces sperm and testosterone.'],
      [255, 285, 206, 260, 'Epididimis|Epididymis', 'Tempat sperma matang dan disimpan sementara.|Where sperm mature and are stored for a while.'],
      [375, 180, 340, 170, 'Duktus sperma (vas deferens)|Sperm duct (vas deferens)', 'Mengangkut sperma ke uretra.|Carries sperm to the urethra.'],
      [350, 75, 302, 118, 'Vesikel semen|Seminal vesicle', 'Merembes bendalir bernutrien untuk sperma.|Secretes fluid with nutrients for sperm.'],
      [150, 135, 193, 142, 'Kelenjar prostat|Prostate gland', 'Merembes bendalir beralkali.|Secretes alkaline fluid.'],
      [60, 170, 132, 194, 'Uretra|Urethra', 'Menyalurkan semen dan air kencing keluar, bukan serentak.|Carries semen and urine out, not at the same time.'],
      [125, 285, 144, 262, 'Skrotum|Scrotum', 'Memegang testis di luar badan pada suhu yang lebih rendah.|Holds the testes outside the body at a lower temperature.']] };

  D.batang = { t: 'Keratan rentas batang dikotiledon|Cross section of a dicot stem', w: 420, h: 340,
    s: c(190, 170, 150, '#86efac', '#166534', 5) + c(190, 170, 138, '#dcfce7', '#4ade80', 2) + c(190, 170, 72, '#fef9c3', '#fde047', 1)
      + rep(8, i => `<g transform="rotate(${i * 45} 190 170)">${p('M172 72 Q190 58 208 72 L206 86 L174 86Z', '#f9a8d4', '#be185d', 2)}${r(172, 86, 36, 6, '#facc15', '#a16207', 2)}${p('M174 93 L206 93 L200 122 Q190 132 180 122Z', '#93c5fd', '#1d4ed8', 2)}${c(184, 102, 4, '#fff', '#1d4ed8')}${c(196, 102, 4, '#fff', '#1d4ed8')}${c(190, 114, 4, '#fff', '#1d4ed8')}</g>`)
      + rep(40, i => { const a = i * 2.4, q = 8 + (i * 1.45); return c(190 + q * Math.cos(a), 170 + q * Math.sin(a), 5, 'none', '#eab308', 1); }),
    p: [[380, 60, 300, 72, 'Epidermis|Epidermis', 'Melindungi tisu dalam; bahagian berkutikel mengurangkan kehilangan air.|Protects inner tissues; its cuticle cuts water loss.'],
      [385, 120, 312, 126, 'Korteks|Cortex', 'Menyimpan makanan dan memberi sokongan.|Stores food and gives support.'],
      [385, 170, 290, 170, 'Floem|Phloem', 'Mengangkut hasil fotosintesis (sukrosa).|Transports products of photosynthesis (sucrose).'],
      [385, 220, 248, 228, 'Kambium|Cambium', 'Tisu meristem yang menghasilkan xilem dan floem sekunder.|Meristem that forms secondary xylem and phloem.'],
      [385, 280, 232, 214, 'Xilem|Xylem', 'Mengangkut air dan garam mineral; memberi sokongan.|Transports water and mineral salts; gives support.'],
      [190, 170, 190, 170, 'Empulur|Pith', 'Menyimpan air dan kanji.|Stores water and starch.']] };

  D.daun = { t: 'Keratan rentas daun|Cross section of a leaf', w: 420, h: 330,
    s: r(20, 26, 340, 8, '#a7f3d0', '#047857', 3) + rep(10, i => r(20 + i * 34, 34, 34, 24, '#f0fdf4', '#16a34a', 4, 2))
      + rep(17, i => r(22 + i * 20, 60, 18, 78, '#bbf7d0', '#15803d', 7, 2) + rep(5, j => c(27 + i * 20 + (j % 2) * 8, 72 + j * 14, 3.6, '#16a34a')))
      + rep(15, i => { const x = 40 + (i % 5) * 72 + (Math.floor(i / 5) % 2) * 26, y = 162 + Math.floor(i / 5) * 36; if (x > 150 && x < 245 && y < 220) return ''; return x > 350 ? '' : e(x, y, 25, 15, '#bbf7d0', '#15803d', 2) + c(x - 9, y, 3.6, '#16a34a') + c(x + 6, y - 5, 3.6, '#16a34a') + c(x + 8, y + 6, 3.6, '#16a34a'); })
      + e(198, 182, 42, 34, '#fef9c3', '#a16207', 2) + p('M160 180 Q198 146 236 180Z', '#93c5fd', '#1d4ed8', 2) + p('M160 184 Q198 220 236 184Z', '#f9a8d4', '#be185d', 2) + rep(4, i => c(178 + i * 13, 172, 4, '#fff', '#1d4ed8'))
      + rep(9, i => (i === 3 || i === 6) ? '' : r(20 + i * 38, 256, 38, 22, '#f0fdf4', '#16a34a', 4, 2))
      + [3, 6].map(i => p(`M${20 + i * 38} 256 q14 2 14 11 q0 9 -14 11Z`, '#4ade80', '#15803d', 2) + p(`M${58 + i * 38} 256 q-14 2 -14 11 q0 9 14 11Z`, '#4ade80', '#15803d', 2)).join('') + r(20, 278, 114, 5, '#a7f3d0', '#047857', 2, 1) + r(172, 278, 76, 5, '#a7f3d0', '#047857', 2, 1) + r(286, 278, 76, 5, '#a7f3d0', '#047857', 2, 1)
      + arrow('M267 318 L267 290', '#64748b', 2.5) + tx(275, 316, 'CO₂', '#475569', 11, 'start'),
    p: [[395, 25, 360, 30, 'Kutikel|Cuticle', 'Lapisan berlilin lut sinar yang mengurangkan kehilangan air.|Waxy transparent layer that reduces water loss.'],
      [395, 58, 356, 46, 'Epidermis atas|Upper epidermis', 'Lut sinar, membenarkan cahaya menembusi.|Transparent, lets light through.'],
      [395, 100, 352, 100, 'Mesofil palisad|Palisade mesophyll', 'Tersusun padat dengan banyak kloroplas; tapak utama fotosintesis.|Closely packed with many chloroplasts; main site of photosynthesis.'],
      [395, 200, 296, 198, 'Mesofil berspan|Spongy mesophyll', 'Tersusun longgar dengan ruang udara untuk pertukaran gas.|Loosely packed with air spaces for gas exchange.'],
      [198, 165, 198, 172, 'Xilem|Xylem', 'Mengangkut air dan garam mineral ke daun.|Carries water and mineral salts to the leaf.'],
      [198, 199, 198, 199, 'Floem|Phloem', 'Mengangkut hasil fotosintesis keluar.|Carries away products of photosynthesis.'],
      [153, 312, 153, 268, 'Stoma|Stoma', 'Liang untuk pertukaran gas dan transpirasi.|Pore for gas exchange and transpiration.'],
      [215, 305, 178, 268, 'Sel pengawal|Guard cell', 'Mengawal pembukaan dan penutupan stoma.|Controls opening and closing of the stoma.']] };

  D.bunga = { t: 'Struktur bunga|Structure of a flower', w: 420, h: 340,
    s: p('M210 335 L210 262', 'none', '#16a34a', 11) + p('M210 250 C120 270 40 190 55 90 C120 100 190 170 210 250Z', '#fbcfe8', '#db2777', 2.5) + p('M210 250 C300 270 380 190 365 90 C300 100 230 170 210 250Z', '#fbcfe8', '#db2777', 2.5)
      + p('M205 262 C160 275 125 265 115 240 C150 235 190 240 205 262Z', '#4ade80', '#15803d', 2) + p('M215 262 C260 275 295 265 305 240 C270 235 230 240 215 262Z', '#4ade80', '#15803d', 2) + e(210, 264, 26, 10, '#86efac', '#15803d', 2)
      + p('M184 252 C160 200 150 150 145 105 M236 252 C260 200 270 150 275 105', 'none', '#ca8a04', 4) + e(144, 94, 16, 10, '#fde047', '#a16207', 2.5, -15) + e(276, 94, 16, 10, '#fde047', '#a16207', 2.5, 15)
      + p('M210 215 L210 75', 'none', '#65a30d', 9) + e(210, 68, 18, 9, '#a3e635', '#4d7c0f', 2.5) + e(210, 226, 24, 30, '#bef264', '#4d7c0f', 2.5) + e(210, 226, 10, 14, '#fff', '#64748b', 2) + c(210, 220, 3.5, '#db2777'),
    p: [[60, 55, 80, 110, 'Ranggi (petal)|Petal', 'Berwarna dan wangi untuk menarik agen pendebungaan.|Coloured and scented to attract pollinators.'],
      [130, 40, 140, 88, 'Anter|Anther', 'Menghasilkan butir debunga.|Produces pollen grains.'],
      [80, 235, 158, 180, 'Filamen|Filament', 'Menyokong anter.|Supports the anther.'],
      [210, 28, 210, 62, 'Stigma|Stigma', 'Menerima butir debunga.|Receives pollen grains.'],
      [330, 40, 214, 130, 'Stil|Style', 'Menyokong stigma; laluan tiub debunga.|Supports the stigma; path of the pollen tube.'],
      [350, 220, 230, 235, 'Ovari|Ovary', 'Berkembang menjadi buah.|Develops into the fruit.'],
      [290, 310, 214, 236, 'Ovul|Ovule', 'Berkembang menjadi biji benih selepas persenyawaan.|Becomes a seed after fertilisation.'],
      [110, 290, 145, 254, 'Sepal|Sepal', 'Melindungi kudup bunga.|Protects the flower bud.']] };

  D.fag = { t: 'Bakteria dan bakteriofaj|Bacterium and bacteriophage', w: 420, h: 300,
    s: r(25, 95, 210, 110, '#a7f3d0', '#047857', 52, 7) + r(33, 103, 194, 94, '#ecfdf5', '#10b981', 46, 2.5) + p('M80 145 q14 -26 28 0 t28 0 t28 0 q-6 24 -34 14 q-30 10 -50 -14Z', 'none', '#7c3aed', 4) + c(192, 165, 9, 'none', '#dc2626', 3) + rep(14, i => c(60 + (i * 37) % 145, 118 + (i * 29) % 68, 2.4, '#1e293b')) + p('M25 150 q-12 -20 -14 0 t-10 0', 'none', '#047857', 4)
      + p('M330 40 L362 58 L362 96 L330 114 L298 96 L298 58Z', '#bfdbfe', '#1d4ed8', 3) + p('M312 66 q9 -14 18 0 t18 0 M314 82 q9 -14 18 0 t16 0', 'none', '#7c3aed', 3) + r(320, 114, 20, 76, '#93c5fd', '#1d4ed8', 2) + rep(6, i => l(320, 124 + i * 11, 340, 124 + i * 11, '#1d4ed8')) + r(310, 190, 40, 9, '#60a5fa', '#1d4ed8', 2)
      + p('M314 198 L288 168 L272 232 M346 198 L372 168 L388 232 M320 199 L304 182 L294 236 M340 199 L356 182 L366 236', 'none', '#1d4ed8', 3)
      + tx(130, 250, '{Bakteria|Bacterium}', '#047857', 13) + tx(330, 270, '{Bakteriofaj (virus)|Bacteriophage (virus)}', '#1d4ed8', 13),
    p: [[70, 60, 80, 96, 'Dinding sel (peptidoglikan)|Cell wall (peptidoglycan)', 'Memberi bentuk dan perlindungan.|Gives shape and protection.'],
      [130, 60, 122, 134, 'DNA bakteria|Bacterial DNA', 'Berada bebas dalam sitoplasma; tiada nukleus sejati.|Lies free in the cytoplasm; no true nucleus.'],
      [200, 60, 194, 156, 'Plasmid|Plasmid', 'DNA bulat kecil yang digunakan dalam kejuruteraan genetik.|Small DNA ring used in genetic engineering.'],
      [395, 60, 360, 72, 'Kapsid (salut protein)|Capsid (protein coat)', 'Melindungi asid nukleik virus.|Protects the viral nucleic acid.'],
      [265, 45, 314, 74, 'Asid nukleik|Nucleic acid', 'DNA atau RNA sahaja, bukan kedua-duanya.|DNA or RNA only, not both.'],
      [260, 200, 282, 192, 'Gentian ekor|Tail fibre', 'Melekat pada sel perumah.|Attaches to the host cell.']] };

  D.nitrogen = { t: 'Kitar nitrogen|Nitrogen cycle', w: 440, h: 360,
    s: r(0, 0, 440, 200, '#e0f2fe') + r(0, 200, 440, 160, '#e7d3b8') + r(0, 192, 440, 10, '#65a30d')
      + r(135, 14, 170, 32, '#fff', '#0284c7', 16) + tx(220, 35, '{Nitrogen atmosfera, N₂|Atmospheric nitrogen, N₂}', '#0369a1', 11.5)
      + p('M215 192 L215 150', 'none', '#15803d', 7) + e(198, 135, 25, 15, '#4ade80', '#15803d', 2, 25) + e(232, 130, 25, 15, '#4ade80', '#15803d', 2, -25) + tx(215, 108, '{Tumbuhan|Plants}', '#14532d', 12)
      + e(345, 160, 34, 18, '#d6a277', '#7c2d12', 2) + c(380, 148, 11, '#d6a277', '#7c2d12', 2) + p('M325 174 l0 18 M362 174 l0 18', 'none', '#7c2d12', 5) + tx(348, 134, '{Haiwan|Animals}', '#7c2d12', 12)
      + r(278, 262, 118, 32, '#fff', '#b45309', 8) + tx(337, 282, '{Ammonium, NH₄⁺|Ammonium, NH₄⁺}', '#92400e', 11.5) + r(168, 316, 104, 32, '#fff', '#b45309', 8) + tx(220, 336, '{Nitrit, NO₂⁻|Nitrite, NO₂⁻}', '#92400e', 11.5) + r(48, 262, 118, 32, '#fff', '#b45309', 8) + tx(107, 282, '{Nitrat, NO₃⁻|Nitrate, NO₃⁻}', '#92400e', 11.5)
      + arrow('M262 140 L300 152', '#7c2d12') + arrow('M350 204 L345 254', '#7c2d12') + arrow('M222 204 C240 230 270 240 292 254', '#7c2d12') + arrow('M322 298 L282 328', '#7e22ce') + arrow('M164 328 L120 300', '#7e22ce') + arrow('M125 258 C150 230 190 215 208 200', '#15803d') + arrow('M65 258 C30 160 70 60 126 36', '#dc2626') + arrow('M308 40 C425 60 430 200 390 256', '#2563eb') + arrow('M160 50 C108 90 90 180 98 254', '#eab308'),
    p: [[422, 130, 422, 130, 'Pengikatan nitrogen oleh bakteria|Nitrogen fixation by bacteria', '<i>Rhizobium</i> sp. dalam nodul akar, <i>Nostoc</i> sp. dan <i>Azotobacter</i> sp. menukar N₂ kepada sebatian ammonium.|<i>Rhizobium</i> sp. in root nodules, <i>Nostoc</i> sp. and <i>Azotobacter</i> sp. turn N₂ into ammonium compounds.'],
      [100, 150, 100, 150, 'Kilat|Lightning', 'Menggabungkan nitrogen dengan oksigen; hujan membawa nitrat ke tanah.|Combines nitrogen with oxygen; rain carries nitrate to the soil.'],
      [178, 222, 178, 222, 'Penyerapan nitrat|Absorption of nitrate', 'Akar menyerap nitrat untuk mensintesis protein.|Roots absorb nitrate to make protein.'],
      [282, 168, 282, 148, 'Pemakanan|Feeding', 'Nitrogen dipindahkan kepada haiwan sebagai protein tumbuhan.|Nitrogen passes to animals as plant protein.'],
      [375, 228, 348, 228, 'Penguraian (ammonifikasi)|Decomposition (ammonification)', 'Bakteria dan kulat pengurai menguraikan bahan organik kepada sebatian ammonium.|Decomposer bacteria and fungi break down organic matter into ammonium compounds.'],
      [322, 330, 303, 312, 'Penitritan: ammonium kepada nitrit|Nitrification: ammonium to nitrite', 'Oleh bakteria <i>Nitrosomonas</i> sp.|By <i>Nitrosomonas</i> sp. bacteria.'],
      [120, 334, 140, 313, 'Penitratan: nitrit kepada nitrat|Nitrification: nitrite to nitrate', 'Oleh bakteria <i>Nitrobacter</i> sp.|By <i>Nitrobacter</i> sp. bacteria.'],
      [38, 160, 54, 160, 'Pendenitritan|Denitrification', 'Bakteria pendenitritan menukar nitrat kepada gas nitrogen.|Denitrifying bacteria turn nitrate into nitrogen gas.']] };

  const say = s => s.replace(/\{([^{}|]*)\|([^{}]*)\}/g, (_, a, b) => LANG === 'en' ? b : a);
  const defs = '<defs><marker id="ah" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="context-stroke"/></marker></defs>';
  window.arrowDefs = defs; window.sayT = say;
  window.diagSvg = (id, mode, act) => {
    const d = D[id];
    return `<svg class="dsvg" viewBox="-6 -4 ${d.w + 12} ${d.h + 8}" role="img" aria-label="${tx2(d.t)}" xmlns="http://www.w3.org/2000/svg">${defs}${say(d.s)}${d.p.map((q, i) => `<g class="pin${act === i ? ' on' : ''}" data-pin="${i}">${(q[0] !== q[2] || q[1] !== q[3]) ? `<line x1="${q[0]}" y1="${q[1]}" x2="${q[2]}" y2="${q[3]}" class="lead"/><circle cx="${q[2]}" cy="${q[3]}" r="2.6" class="tip"/>` : ''}<circle cx="${q[0]}" cy="${q[1]}" r="22" fill="transparent"/><circle cx="${q[0]}" cy="${q[1]}" r="11" class="pc"/><text x="${q[0]}" y="${q[1] + 4}" class="pt">${i + 1}</text></g>`).join('')}</svg>`;
  };
  const tx2 = s => { const a = s.split('|'); return (LANG === 'en' && a[1]) || a[0]; };
})();
