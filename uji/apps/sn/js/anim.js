/* Animasi nota: setiap babak dilukis dengan kod (SVG), jadi ringan, tanpa fail video.
   ANIMS[id] = { n tajuk, at [[tahun, topik]], h tinggi, note, s [kapsyen setiap langkah], d(i, p, T) -> isi SVG }
   i = langkah (0…), p = kemajuan langkah 0–1, T = masa berterusan (saat) untuk gerakan berulang. Teks: "BM|English". */
(function () {
  const tx = (s) => window.ENGINE.tx(s), L = (a, b) => window.L(a, b);
  const INK = '#24304f', G = '#0b8462', O = '#ff7a59', Y = '#ffc845', B = '#4c9aff', RED = '#e5484d', SKY = '#e6f4ff', NIGHT = '#1b2444';
  const f1 = (n) => Math.round(n * 10) / 10, PI = Math.PI;
  const cl = (x) => Math.max(0, Math.min(1, x)), ez = (x) => { x = cl(x); return x * x * (3 - 2 * x); };
  const sg = (p, a, b) => ez((p - a) / (b - a)), mx = (a, b, p) => a + (b - a) * p, fr = (x) => x - Math.floor(x);
  const t = (x, y, s, o = {}) => `<text x="${f1(x)}" y="${f1(y)}" text-anchor="${o.a || 'middle'}" font-size="${o.s || 14}" font-weight="800" fill="${o.f || INK}"${o.o != null ? ` opacity="${f1(o.o)}"` : ''}>${s}</text>`;
  const ln = (a, b, c, d, k = INK, w = 3, x = '') => `<line x1="${f1(a)}" y1="${f1(b)}" x2="${f1(c)}" y2="${f1(d)}" stroke="${k}" stroke-width="${w}" stroke-linecap="round" ${x}/>`;
  const ci = (x, y, r, f, s = INK, w = 2.5, x2 = '') => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(Math.max(0, r))}" fill="${f}" stroke="${s}" stroke-width="${w}" ${x2}/>`;
  const re = (x, y, w, h, f, s = INK, sw = 2.5, r = 4) => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(Math.max(0, w))}" height="${f1(Math.max(0, h))}" rx="${r}" fill="${f}" stroke="${s}" stroke-width="${sw}"/>`;
  const pa = (d, f = 'none', s = INK, w = 3, x = '') => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
  const em = (x, y, e, s = 30, x2 = '') => `<text x="${f1(x)}" y="${f1(y)}" text-anchor="middle" font-size="${f1(s)}" ${x2}>${e}</text>`;
  const gp = (o, s) => (o <= 0.01 ? '' : `<g opacity="${Math.min(1, o).toFixed(2)}">${s}</g>`);
  const arr = (x1, y1, x2, y2, c = INK, w = 3) => { const a = Math.atan2(y2 - y1, x2 - x1), s = 6 + w * 2, bx = x2 - s * Math.cos(a), by = y2 - s * Math.sin(a), q = s * 0.6; return ln(x1, y1, bx, by, c, w) + `<path d="M${f1(x2)} ${f1(y2)}L${f1(bx - q * Math.sin(a))} ${f1(by + q * Math.cos(a))}L${f1(bx + q * Math.sin(a))} ${f1(by - q * Math.cos(a))}Z" fill="${c}"/>`; };
  const sun = (x, y, r, T = 0) => Array.from({ length: 12 }, (_, i) => { const a = (i * PI) / 6 + T * 0.15, k = r + 6, m = r + 13 + 2 * Math.sin(T * 3 + i); return ln(x + k * Math.cos(a), y + k * Math.sin(a), x + m * Math.cos(a), y + m * Math.sin(a), '#f5a300', 3); }).join('') + ci(x, y, r, Y, '#f5a300');
  const cloud = (x, y, s, f = '#fff') => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s.toFixed(2)})"><path d="M-46 16 A17 17 0 0 1 -38 -14 A24 24 0 0 1 6 -24 A19 19 0 0 1 38 -10 A15 15 0 0 1 44 16Z" fill="${f}" stroke="#8fa3bd" stroke-width="2.5"/></g>`;
  /** titik di sepanjang garis patah / point along a polyline, k = 0–1 */
  const along = (P, k) => { k = cl(k); const d = []; let S = 0; for (let i = 1; i < P.length; i++) { const l = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); d.push(l); S += l; } let r = k * S; for (let i = 0; i < d.length; i++) { if (r <= d[i] || i === d.length - 1) { const q = d[i] ? r / d[i] : 0; return [mx(P[i][0], P[i + 1][0], q), mx(P[i][1], P[i + 1][1], q)]; } r -= d[i]; } return P[0]; };
  const dPath = (P) => 'M' + P.map((a) => `${f1(a[0])} ${f1(a[1])}`).join('L');
  /** Bulan seperti dilihat dari Bumi, f = 0 anak bulan, 0.5 purnama */
  const moon = (x, y, r, f) => { const w = f > 0.5, q = w ? 1 - f : f, c = Math.cos(2 * PI * q), rx = Math.max(0.01, Math.abs(c) * r); return ci(x, y, r, '#3a4468', '#8892a6', 1.5) + (q < 0.01 ? '' : `<path transform="translate(${x} ${y}) scale(${w ? -1 : 1} 1)" d="M0 ${-r}A${r} ${r} 0 0 1 0 ${r}A${f1(rx)} ${r} 0 0 ${c > 0 ? 0 : 1} 0 ${-r}Z" fill="#f7edc8"/>`); };
  const tag = (x, y, s, f = INK) => { const w = s.length * 7.4 + 16; return `<rect x="${f1(x - w / 2)}" y="${y - 15}" width="${f1(w)}" height="22" rx="11" fill="#fff" opacity=".92"/>` + t(x, y + 1, s, { s: 13, f }); };
  const drop = (x, y, s = 1, f = B) => `<path transform="translate(${f1(x)} ${f1(y)}) scale(${s})" d="M0 -7C4 -1 5 1 5 4A5 5 0 0 1 -5 4C-5 1 -4 -1 0 -7Z" fill="${f}"/>`;
  const earth = (x, y, r) => ci(x, y, r, B, INK, 2) + `<path transform="translate(${x} ${y}) scale(${r / 24})" d="M-12 -10q9 -9 16 2q-5 11 -14 7ZM-4 9q11 -4 14 4q-9 9 -14 -4Z" fill="#5cc48d"/>`;
  const A = {};

  A.kitarAir = { n: 'Kitaran air|The water cycle', at: [[2, 'air']], h: 220,
    s: ['Matahari memanaskan air sungai dan laut.|The Sun heats the water in rivers and seas.', 'Air menyejat menjadi wap air dan naik ke udara. Wap air sebenarnya tidak kelihatan.|Water evaporates into water vapour and rises. Real water vapour cannot be seen.', 'Di atas, udara lebih sejuk. Wap air menjadi titisan halus dan membentuk awan.|Higher up, the air is cooler. The vapour turns into tiny droplets and forms clouds.', 'Titisan bergabung menjadi besar dan berat, lalu turun sebagai hujan.|The droplets join, get big and heavy, and fall as rain.', 'Air mengalir dari tempat tinggi ke sungai dan laut. Kitaran bermula semula.|Water flows from high places to rivers and the sea. The cycle starts again.'],
    d(i, p, T) {
      const cl2 = i < 2 ? 0 : i === 2 ? sg(p, 0.1, 0.9) : i === 3 ? 1 : 1 - 0.7 * sg(p, 0.1, 0.9), dark = i === 3 ? '#b9c6d8' : '#fff';
      let s = `<rect width="360" height="220" fill="${SKY}"/>` + sun(46, 42, 18, T);
      s += `<path d="M360 220V110L300 66L236 150L190 178V220Z" fill="#9bd77a"/><path d="M300 66L282 91L296 87L304 95L317 79Z" fill="#fff"/><path d="M0 220V${f1(172 + Math.sin(T * 1.5))}Q50 ${f1(166 + 3 * Math.sin(T * 2))} 100 172T236 172L222 220Z" fill="${B}"/>`;
      s += pa('M296 104C276 122 284 134 262 146S232 166 216 174', 'none', '#7db9ff', 6);
      if (i === 0) for (let k = 0; k < 4; k++) { const q = fr(T * 0.5 + k * 0.25), x0 = 66 + k * 9, y0 = 62 - k * 3; s += gp(Math.sin(q * PI), ln(mx(x0, x0 + 62, q * 0.75), mx(y0, y0 + 100, q * 0.75), mx(x0, x0 + 62, q * 0.75 + 0.2), mx(y0, y0 + 100, q * 0.75 + 0.2), '#f5a300', 4)); }
      if (i === 1 || i === 2) for (let k = 0; k < 9; k++) { const q = fr(T * 0.22 + k / 9), x = 60 + ((k * 37) % 130); s += gp(Math.sin(q * PI) * (i === 2 ? 1 - p * 0.7 : 1), pa(`M${x} ${f1(168 - q * 100)}q5 -6 0 -12t0 -12`, 'none', '#6aa9e8', 3)); }
      s += gp(cl2, cloud(170, 56, 0.6 + 0.5 * cl2, dark) + cloud(232, 46, 0.5 + 0.5 * cl2, dark));
      if (i === 2) for (let k = 0; k < 10; k++) s += gp(sg(p, 0.1 + k * 0.05, 0.5 + k * 0.05), ci(140 + 120 * fr(k * 0.618), 42 + 26 * fr(k * 0.7548), 2.6, B, 'none', 0));
      if (i === 3) for (let k = 0; k < 18; k++) { const q = fr(T * 0.8 + k * 0.618); s += drop(138 + ((k * 23) % 138), 76 + q * 84, 0.8); }
      if (i === 4) for (let k = 0; k < 7; k++) { const [x, y] = along([[296, 104], [280, 122], [282, 134], [262, 146], [240, 164], [216, 174], [150, 184]], fr(T * 0.22 + k / 7)); s += drop(x, y, 1, '#fff'); }
      const lab = [['Matahari memanaskan air|the Sun heats water', 180, 28], ['penyejatan|evaporation', 128, 108], ['awan terbentuk|clouds form', 200, 98], ['hujan|rain', 98, 112], ['air mengalir ke laut|water flows to the sea', 118, 150]][i];
      return s + tag(lab[1], lab[2], tx(lab[0]));
    } };

  A.siangMalam = { n: 'Siang dan malam|Day and night', at: [[4, 'bumi']], h: 230, note: 1,
    s: ['Bumi berputar pada paksinya. Bahagian yang menghadap Matahari terang, bahagian sebelah lagi gelap.|The Earth spins on its axis. The side facing the Sun is lit and the other side is dark.', 'Malaysia menghadap Matahari. Di Malaysia, waktu tengah hari.|Malaysia faces the Sun. It is midday in Malaysia.', 'Bumi berputar dari barat ke timur. Malaysia bergerak ke sempadan gelap: Matahari terbenam.|The Earth turns from west to east. Malaysia moves to the edge of the dark side: sunset.', 'Malaysia membelakangi Matahari. Di Malaysia, waktu malam.|Malaysia faces away from the Sun. It is night in Malaysia.', 'Bumi terus berputar. Matahari terbit semula. Satu putaran lengkap mengambil masa 24 jam.|The Earth keeps turning. The Sun rises again. One full turn takes 24 hours.'],
    d(i, p, T) {
      const q = sg(p, 0.05, 0.85), a = [180, 180, 180 + 90 * q, 270 + 90 * q, 360 + 180 * q][i] * (PI / 180), X = 236, YY = 108, R = 62;
      const h = (12 + (a * 180 / PI - 180) / 15) % 24, hh = `${String(Math.floor(h)).padStart(2, '0')}:00`;
      let s = `<rect width="360" height="230" fill="${NIGHT}"/>` + sun(36, YY, 30, T) + [70, 108, 146].map((y) => arr(84, y, 160, y, '#f5a300', 3)).join('');
      s += ci(X, YY, R, B, '#fff', 2);
      s += `<g transform="rotate(${f1(-(a * 180 / PI) + 180)} ${X} ${YY})"><path d="M${X - 50} ${YY - 26}q14 -18 30 -8q8 14 -8 22q-18 4 -22 -14ZM${X + 4} ${YY + 18}q22 -10 34 4q-6 20 -24 20q-14 -8 -10 -24ZM${X + 10} ${YY - 44}q18 0 26 14q-10 10 -24 2Z" fill="#5cc48d"/></g>`;
      s += `<path d="M${X} ${YY - R}A${R} ${R} 0 0 1 ${X} ${YY + R}Z" fill="#0b1026" opacity=".72"/>` + ci(X, YY, 3, '#fff', '#fff', 0);
      const mxx = X + R * Math.cos(a), my = YY - R * Math.sin(a), lx = X + (R + 20) * Math.cos(a), ly = YY - (R + 20) * Math.sin(a);
      if (i > 0) s += ci(mxx, my, 7, RED, '#fff', 2) + tag(Math.min(322, Math.max(150, lx + (Math.cos(a) > 0.7 ? 2 : 0))), ly + (Math.abs(Math.sin(a)) < 0.4 ? -18 : 5), 'Malaysia', RED);
      if (i > 1) { const b = a + 0.45; s += pa(`M${f1(X + (R - 16) * Math.cos(a))} ${f1(YY - (R - 16) * Math.sin(a))}A${R - 16} ${R - 16} 0 0 0 ${f1(X + (R - 16) * Math.cos(b))} ${f1(YY - (R - 16) * Math.sin(b))}`, 'none', '#fff', 3); }
      s += t(36, 168, L('Matahari', 'Sun'), { f: '#fff', s: 13 });
      if (i > 0) s += re(8, 8, 118, 40, '#fff', '#fff', 0, 10) + t(67, 24, L('Waktu di Malaysia', 'Time in Malaysia'), { s: 11.5 }) + t(67, 42, hh, { s: 16, f: G });
      return s + t(180, 222, L('dilihat dari atas Kutub Utara', 'seen from above the North Pole'), { f: '#c9d3ec', s: 12 });
    } };

  const PH = ['anak bulan|new moon', 'separa pertama|first quarter', 'purnama|full moon', 'separa akhir|last quarter', 'anak bulan|new moon'];
  A.fasaBulan = { n: 'Fasa Bulan|Phases of the Moon', at: [[5, 'bulan']], h: 230, note: 1,
    s: ['Anak bulan: Bulan berada di antara Matahari dan Bumi. Bahagian cerahnya tidak menghadap kita.|New moon: the Moon is between the Sun and the Earth. Its lit side faces away from us.', 'Bulan beredar mengelilingi Bumi. Kita mula nampak bulan sabit, kemudian separa pertama.|The Moon moves around the Earth. We begin to see a crescent, then the first quarter.', 'Bahagian cerah yang kelihatan semakin besar hingga menjadi purnama.|The lit part we see grows until it is a full moon.', 'Selepas purnama, bahagian cerah semakin kecil hingga separa akhir.|After the full moon, the lit part shrinks to the last quarter.', 'Akhirnya menjadi anak bulan semula. Satu kitaran lengkap mengambil masa kira-kira 29.5 hari.|Finally it is a new moon again. One full cycle takes about 29.5 days.'],
    d(i, p, T) {
      const f = i === 0 ? 0 : (i - 1 + sg(p, 0.05, 0.85)) / 4, a = PI + 2 * PI * f, X = 156, YY = 112, R = 74, mX = X + R * Math.cos(a), mY = YY - R * Math.sin(a);
      let s = `<rect width="360" height="230" fill="${NIGHT}"/>` + sun(4, YY, 26, T) + [60, 164].map((y) => arr(34, y, 72, y, '#f5a300', 3)).join('');
      s += `<circle cx="${X}" cy="${YY}" r="${R}" fill="none" stroke="#8892c0" stroke-width="1.5" stroke-dasharray="4 6"/>` + earth(X, YY, 22) + t(X, YY + 40, L('Bumi', 'Earth'), { f: '#fff', s: 13 });
      s += ci(mX, mY, 12, '#3a4468', '#8892a6', 1.5) + `<path d="M${f1(mX)} ${f1(mY - 12)}A12 12 0 0 0 ${f1(mX)} ${f1(mY + 12)}Z" fill="#f7edc8"/>`;
      s += re(256, 32, 98, 152, '#0f1631', '#8892c0', 1.5, 12) + t(305, 52, L('dari Bumi', 'from Earth'), { f: '#fff', s: 13 }) + moon(305, 108, 36, f >= 1 ? 0 : f);
      const k = Math.round(f * 4), near = Math.abs(f * 4 - k) < 0.08, nm = near ? PH[k] : f < 0.25 ? 'sabit muda|waxing crescent' : f > 0.75 ? 'sabit tua|waning crescent' : f < 0.5 ? 'semakin penuh|filling up' : 'semakin kecil|shrinking';
      const w = tx(nm).split(' '); s += t(305, w.length > 1 ? 162 : 168, w[0], { f: Y, s: 13 }) + (w.length > 1 ? t(305, 177, w.slice(1).join(' '), { f: Y, s: 13 }) : '');
      return s + t(X, 222, L(`hari ke-${Math.round(f * 29.5)}`, `day ${Math.round(f * 29.5)}`), { f: '#c9d3ec', s: 13 });
    } };

  A.percambahan = { n: 'Biji kacang bercambah|A bean seed germinates', at: [[2, 'tumbuhan']], h: 230,
    s: ['Biji benih ditanam. Biji memerlukan air, udara dan suhu yang sesuai.|A seed is planted. It needs water, air and a suitable temperature.', 'Biji menyerap air dan mengembang. Akar kecil keluar dahulu dan tumbuh ke bawah.|The seed takes in water and swells. A small root comes out first and grows down.', 'Pucuk tumbuh ke atas dan keluar dari tanah.|The shoot grows up and out of the soil.', 'Daun terbuka. Anak benih menggunakan cahaya matahari untuk membuat makanan.|The leaves open. The seedling uses sunlight to make food.', 'Tumbuhan bertambah tinggi, daunnya bertambah banyak dan akhirnya menjadi tumbuhan dewasa.|The plant gets taller, grows more leaves and becomes an adult plant.'],
    d(i, p, T) {
      const g = i + p, rt = 0.65 * sg(g, 1.1, 1.8) + 0.35 * sg(g, 2, 3), sh = sg(g, 2, 2.9), lf = sg(g, 3, 3.6), ad = sg(g, 4, 4.8), top = mx(166, 98, sh) - 60 * ad, sw = 2 * Math.sin(T * 1.6) * (sh + ad), X = 180, big = 1 + 0.25 * sg(g, 1, 1.4);
      let s = `<rect width="360" height="230" fill="${SKY}"/>` + sun(44, 40, 17, T) + `<rect y="140" width="360" height="90" fill="#b98a56"/>` + ln(0, 140, 360, 140, '#8b6b3d', 4);
      for (let k = 0; k < 14; k++) s += ci((k * 53) % 360, 152 + ((k * 31) % 70), 2, '#96693a', 'none', 0);
      if (rt > 0) s += pa(`M${X} 180Q${X - 4} ${f1(180 + 16 * rt)} ${X} ${f1(180 + 40 * rt)}`, 'none', '#fff3d9', 5) + (rt > 0.7 ? gp((rt - 0.7) * 3.4, pa(`M${X} 194Q${X - 16} 198 ${X - 26} 212M${X} 190Q${X + 16} 196 ${X + 28} 208`, 'none', '#fff3d9', 3)) : '');
      if (sh > 0) s += pa(`M${X} 168Q${X + 3} ${f1((168 + top) / 2)} ${f1(X + sw)} ${f1(top)}`, 'none', G, 5 + 2 * ad);
      const leaf = (x, y, d, k) => (k <= 0.02 ? '' : `<g transform="translate(${f1(x)} ${f1(y)}) scale(${(d * k).toFixed(2)} ${k.toFixed(2)})"><path d="M0 0C10 -22 34 -26 50 -14C40 4 18 8 0 0Z" fill="#5cc48d" stroke="${G}" stroke-width="2.5"/></g>`);
      s += leaf(X + sw, top + 4, 1, 0.25 * sh + 0.6 * lf) + leaf(X + sw, top + 4, -1, 0.25 * sh + 0.6 * lf) + leaf(X + sw * 0.6, top + 42, 1, 0.95 * ad) + leaf(X + sw * 0.6, top + 58, -1, 0.95 * ad) + leaf(X, top + 80, 1, 0.8 * ad);
      if (ad > 0.6) s += gp((ad - 0.6) * 2.5, [[0, 0], [7, 4], [-7, 4], [4, -6], [-4, -6]].map(([a, b]) => ci(X + sw + a, top - 6 + b, 5, '#fff', '#d8a', 1.5)).join('') + ci(X + sw, top - 6, 4, Y, '#f5a300', 1));
      s += gp(1 - 0.6 * ad, `<ellipse cx="${X}" cy="172" rx="${f1(15 * big)}" ry="${f1(10 * big)}" fill="#a5472f" stroke="#6b2a1a" stroke-width="2"/>` + ln(X - 5, 170, X + 5, 170, '#fff', 2));
      if (i < 2) for (let k = 0; k < 6; k++) { const q = fr(T * 0.5 + k / 6); s += gp(1 - q, drop(X - 50 + k * 20, 104 + q * 58, 1)); }
      if (i === 3) for (let k = 0; k < 3; k++) { const q = fr(T * 0.6 + k / 3); s += gp(Math.sin(q * PI), ln(72 + q * 70, 50 + k * 8 + q * 26, 86 + q * 70, 55 + k * 8 + q * 26, '#f5a300', 4)); }
      const lab = [['biji benih|seed', 262, 178], ['akar kecil|small root', 262, 206], ['pucuk|shoot', 254, 116], ['daun|leaves', 270, 88], ['tumbuhan dewasa|adult plant', 286, 60]][i];
      return s + tag(lab[1], lab[2], tx(lab[0]));
    } };

  const GUT = [[150, 44], [160, 52], [162, 70], [162, 108], [178, 122], [186, 140], [172, 154], [150, 150], [136, 166], [186, 172], [138, 184], [184, 192], [140, 202], [120, 204], [118, 146], [204, 144], [206, 214], [164, 222], [164, 238]];
  const cum = (() => { const d = [0]; for (let i = 1; i < GUT.length; i++) d.push(d[i - 1] + Math.hypot(GUT[i][0] - GUT[i - 1][0], GUT[i][1] - GUT[i - 1][1])); return d.map((x) => x / d[d.length - 1]); })();
  A.pencernaan = { n: 'Perjalanan makanan|The journey of food', at: [[3, 'makanan']], h: 250, note: 1,
    s: ['Mulut: gigi mengunyah makanan menjadi kecil. Air liur mula mencernakan makanan.|Mouth: teeth chew food into small pieces. Saliva starts to digest it.', 'Esofagus: makanan ditolak turun ke perut.|Oesophagus: food is pushed down to the stomach.', 'Perut: makanan digaul dengan jus pencernaan sehingga menjadi separa cecair.|Stomach: food is mixed with digestive juices until it is partly liquid.', 'Usus kecil: makanan yang telah dicerna diserap ke dalam darah.|Small intestine: digested food is absorbed into the blood.', 'Usus besar: air diserap. Sisa keluar melalui dubur sebagai tinja.|Large intestine: water is absorbed. Waste leaves through the anus as faeces.'],
    d(i, p, T) {
      const seg = [[0, 0], [0, 3], [3, 7], [7, 13], [13, 18]][i], k = mx(cum[seg[0]], cum[seg[1]], ez(p)), [x, y] = along(GUT, k), on = (j, c) => (i === j ? c : '#f3c9b4'), wob = i === 2 ? 3 * Math.sin(T * 5) : 0;
      let s = `<rect width="360" height="250" fill="#f2fbf7"/>` + pa('M96 250C88 200 94 140 100 108C106 92 128 90 134 82C104 66 108 8 150 8C196 8 202 66 178 82C184 92 214 92 222 108C230 140 236 200 226 250Z', '#ffe9d9', '#c98b6b', 2.5);
      s += pa(dPath([[118, 206], [118, 146], [204, 144], [206, 214], [166, 220], [164, 240]]), 'none', '#c98b6b', 19) + pa(dPath([[118, 206], [118, 146], [204, 144], [206, 214], [166, 220], [164, 240]]), 'none', on(4, '#ffb56b'), 14);
      s += pa(dPath(GUT.slice(8, 13)), 'none', '#c98b6b', 13) + pa(dPath(GUT.slice(8, 13)), 'none', on(3, '#ff9d9d'), 9);
      s += pa('M162 58V108', 'none', '#c98b6b', 13) + pa('M162 58V108', 'none', on(1, '#ff9d9d'), 9);
      s += pa(`M158 106C186 100 ${204 + wob} 118 ${194 + wob} 142C184 160 152 162 146 152C160 146 170 136 158 106Z`, on(2, '#ff9d9d'), '#c98b6b', 2.5);
      const ch = i === 0 ? 4 * Math.abs(Math.sin(T * 6)) : 2; s += `<path d="M132 ${f1(42 - ch / 2)}Q150 ${f1(36 - ch)} 168 ${f1(42 - ch / 2)}Q150 ${f1(52 + ch)} 132 ${f1(42 - ch / 2)}Z" fill="#8d2f3a" stroke="${INK}" stroke-width="2"/>` + ci(138, 24, 3, INK, 'none', 0) + ci(162, 24, 3, INK, 'none', 0);
      if (i === 3) for (let j = 0; j < 8; j++) { const q = fr(T * 0.5 + j / 8); s += gp((1 - q) * 1.2, ci(162 + (j % 2 ? 1 : -1) * (20 + q * 34), 172 + ((j * 11) % 30), 3.2, '#0b8462', 'none', 0)); }
      if (i === 4) for (let j = 0; j < 5; j++) { const q = fr(T * 0.5 + j / 5); s += gp(1 - q, drop(214 + q * 30, 156 + j * 11, 0.8)); }
      const r = [8, 7, 7, 5, 6][i], c = ['#7a4a1d', '#7a4a1d', '#a0692f', '#b98a4e', '#6b4423'][i];
      if (i === 2) for (let j = 0; j < 5; j++) s += ci(x + 6 * Math.cos(T * 4 + j * 1.3), y + 5 * Math.sin(T * 4 + j * 1.3), 4, c, 'none', 0); else s += ci(x, y + (i === 0 ? 0 : 0), i === 0 ? 8 - 3 * p : r, c, '#fff', 1.5);
      const lab = [['mulut|mouth', 40, 170], ['esofagus|oesophagus', 84, 168], ['perut|stomach', 130, 200], ['usus kecil|small intestine', 186, 188], ['usus besar|large intestine', 214, 212]];
      return s + lab.map(([n, ly, lx], j) => gp(i === j ? 1 : 0.45, ln(lx, ly, 244, ly, i === j ? G : '#8892a6', 2) + t(248, ly + 5, tx(n), { a: 'start', s: i === j ? 15 : 13, f: i === j ? G : INK }))).join('');
    } };

  A.litar = { n: 'Litar lengkap dan tidak lengkap|Complete and incomplete circuits', at: [[2, 'elektrik']], h: 210,
    s: ['Suis terbuka. Litar tidak lengkap, jadi mentol tidak menyala.|The switch is open. The circuit is not complete, so the bulb does not light.', 'Suis ditutup. Sekarang laluan elektrik bersambung.|The switch is closed. Now the path for electricity is joined.', 'Elektrik mengalir melalui wayar, mentol dan sel kering. Mentol menyala.|Electricity flows through the wires, the bulb and the dry cell. The bulb lights up.', 'Suis dibuka semula. Litar terputus dan mentol padam.|The switch is opened again. The circuit is broken and the bulb goes out.'],
    d(i, p, T) {
      const c = [0, sg(p, 0.1, 0.6), 1, 1 - sg(p, 0.05, 0.4)][i], on = c > 0.97, P = [[214, 164], [290, 164], [290, 44], [70, 44], [70, 164], [150, 164]];
      let s = `<rect width="360" height="210" fill="#f7fbff"/>` + pa('M150 164H70V126M70 82V44H290V164H214', 'none', INK, 5);
      if (on) for (let k = 0; k < 14; k++) { const [x, y] = along(P, fr(T * 0.12 + k / 14)); s += ci(x, y, 4.5, Y, '#f5a300', 1.5); }
      s += re(146, 146, 66, 36, B) + re(212, 156, 8, 16, '#c9ced8') + re(146, 146, 16, 36, INK) + t(187, 169, L('sel', 'cell'), { f: '#fff', s: 14 });
      const a = (1 - c) * 0.75; s += ln(70, 126, 70 + 46 * Math.sin(a), 126 - 46 * Math.cos(a), O, 7) + ci(70, 126, 6, INK) + ci(70, 82, 6, INK);
      if (on) s += ci(180, 40, 38 + 3 * Math.sin(T * 4), '#fff1a8', 'none', 0, 'opacity=".7"');
      s += ci(180, 40, 23, on ? '#ffe066' : '#eef1f6') + pa('M168 52L174 34L180 46L186 34L192 52', 'none', on ? '#e07b00' : '#8892a6', 2.5) + re(166, 60, 28, 11, '#c9ced8', INK, 2);
      return s + t(180, 94, L('mentol', 'bulb')) + t(130, 118, L('suis', 'switch')) + t(262, 112, L('wayar', 'wire')) + t(183, 202, L('sel kering', 'dry cell'));
    } };

  A.siriSelari = { n: 'Litar bersiri dan litar selari|Series and parallel circuits', at: [[5, 'elektrik']], h: 210,
    s: ['Litar bersiri ada satu laluan sahaja. Arus melalui kedua-dua mentol.|A series circuit has only one path. The current passes through both bulbs.', 'Satu mentol ditanggalkan. Laluan terputus, jadi mentol yang lain turut padam.|One bulb is removed. The path is broken, so the other bulb goes out too.', 'Litar selari ada lebih daripada satu laluan. Setiap mentol ada laluan sendiri.|A parallel circuit has more than one path. Each bulb has its own path.', 'Satu mentol ditanggalkan. Mentol yang lain masih menyala kerana laluannya lengkap.|One bulb is removed. The other bulb stays lit because its path is complete.'],
    d(i, p, T) {
      const par = i > 1, rm = i % 2 ? sg(p, 0.1, 0.45) : 0, off = rm > 0.15;
      const bulb = (x, y, on, k, br = 0) => (k ? `<g transform="translate(0 ${f1(-46 * k)})" opacity="${(1 - 0.5 * k).toFixed(2)}">` : '<g>') + (on ? ci(x, y, 28 + br + 2 * Math.sin(T * 4), '#fff1a8', 'none', 0, 'opacity=".75"') : '') + ci(x, y, 17, on ? '#ffe066' : '#eef1f6') + pa(`M${x - 8} ${y + 6}L${x - 4} ${y - 6}L${x} ${y + 3}L${x + 4} ${y - 6}L${x + 8} ${y + 6}`, 'none', on ? '#e07b00' : '#8892a6', 2.2) + '</g>';
      const cell = re(152, 158, 50, 28, B) + re(202, 165, 7, 14, '#c9ced8') + re(152, 158, 13, 28, INK) + t(184, 177, L('sel', 'cell'), { f: '#fff', s: 13 });
      const dots = (P, n, o = 0) => Array.from({ length: n }, (_, k) => { const [x, y] = along(P, fr(T * 0.11 + k / n + o)); return ci(x, y, 4, Y, '#f5a300', 1.5); }).join('');
      let s = `<rect width="360" height="210" fill="#f7fbff"/>`;
      if (!par) {
        s += pa('M152 172H60V80H300V172H209', 'none', INK, 4.5) + (off ? re(212, 74, 36, 12, '#f7fbff', '#f7fbff', 0) + ci(212, 80, 4, INK) + ci(248, 80, 4, INK) : dots([[209, 172], [300, 172], [300, 80], [60, 80], [60, 172], [152, 172]], 14));
        s += cell + bulb(130, 80, !off, 0) + bulb(230, 80, !off, rm);
      } else {
        s += pa('M152 172H60V60H300V172H209M60 116H300', 'none', INK, 4.5) + (off ? re(162, 54, 36, 12, '#f7fbff', '#f7fbff', 0) + ci(162, 60, 4, INK) + ci(198, 60, 4, INK) : dots([[209, 172], [300, 172], [300, 60], [60, 60], [60, 172], [152, 172]], 14)) + dots([[209, 172], [300, 172], [300, 116], [60, 116], [60, 172], [152, 172]], 11, 0.03);
        s += cell + bulb(180, 60, !off, rm * 0.8, 3) + bulb(180, 116, true, 0, 3);
      }
      return s + tag(180, 204, par ? L('litar selari', 'parallel circuit') : L('litar bersiri', 'series circuit'), G);
    } };

  A.jirim = { n: 'Pepejal, cecair dan gas|Solid, liquid and gas', at: [[5, 'jirim']], h: 230, note: 2,
    s: ['Pepejal: zarah rapat dan tersusun. Zarah hanya bergetar di tempatnya.|Solid: particles are packed in order. They only vibrate in place.', 'Haba diberikan. Zarah bergetar lebih kuat dan susunannya terlerai: peleburan.|Heat is supplied. The particles vibrate harder and break out of order: melting.', 'Cecair: zarah masih rapat tetapi tidak tersusun. Zarah boleh menggelongsor.|Liquid: particles are still close but not in order. They can slide past each other.', 'Haba ditambah lagi. Zarah bergerak lebih laju dan terlepas ke udara: pendidihan.|More heat is added. Particles move faster and escape into the air: boiling.', 'Gas: zarah berjauhan dan bergerak bebas ke semua arah. Jika disejukkan, perubahan ini berlaku semula ke belakang.|Gas: particles are far apart and move freely in all directions. When cooled, these changes happen in reverse.'],
    d(i, p, T) {
      const bx = 100, by = 18, bw = 160, bh = 150, m1 = [0, sg(p, 0.15, 0.9), 1, 1, 1][i], m2 = [0, 0, 0, sg(p, 0.1, 0.95), 1][i], tri = (x) => Math.abs(fr(x) * 2 - 1);
      let s = `<rect width="360" height="230" fill="#f7fbff"/>`;
      for (let k = 0; k < 24; k++) {
        const c = k % 6, r = Math.floor(k / 6), v = 1 + 2.4 * m1, sx = bx + 41 + c * 15.5 + v * Math.sin(T * 14 + k * 2.1), sy = by + bh - 10 - r * 15.5 + v * Math.cos(T * 13 + k * 1.7);
        const lx = bx + 12 + ((c * 26.5 + (r % 2) * 11 + 9 * Math.sin(T * 1.1 + k * 1.3) + 140) % 136), ly = by + bh - 11 - r * 14.5 + 4 * Math.sin(T * 1.7 + k * 2.3);
        const gx = bx + 10 + (bw - 20) * tri(T * (0.17 + (k % 5) * 0.03) + k * 0.271), gy = by + 10 + (bh - 20) * tri(T * (0.14 + (k % 7) * 0.025) + k * 0.417), q = cl(m2 * 2.2 - (3 - r) * 0.25 - c * 0.03);
        const x = mx(mx(sx, lx, m1), gx, ez(q)), y = mx(mx(sy, ly, m1), gy, ez(q)); s += ci(x, y, 7, B, INK, 1.5);
      }
      s += re(bx, by, bw, bh, 'none', INK, 4, 6);
      if (i === 1 || i === 3) for (let k = 0; k < 4; k++) { const h = 20 + 5 * Math.sin(T * 9 + k * 2), x = 126 + k * 36; s += `<path d="M${x} ${f1(204 - h)}C${x + 10} 192 ${x + 10} 204 ${x} 204C${x - 10} 204 ${x - 10} 192 ${x} ${f1(204 - h)}Z" fill="${O}"/>`; }
      const nm = ['pepejal|solid', 'peleburan|melting', 'cecair|liquid', 'pendidihan|boiling', 'gas|gas'][i];
      s += t(180, 224, tx(nm), { s: 17, f: i % 2 ? O : G });
      const tp = [0, p, 1, 1 + p, 2][i] / 2; return s + re(300, 30, 16, 120, '#fff', INK, 2.5, 8) + `<rect x="304" y="${f1(142 - 104 * tp)}" width="8" height="${f1(10 + 104 * tp)}" rx="4" fill="${RED}"/>` + ci(308, 156, 13, RED) + t(308, 186, L('haba', 'heat'), { s: 13 });
    } };

  A.pernafasan = { n: 'Menarik dan menghembus nafas|Breathing in and out', at: [[4, 'manusia']], h: 230,
    s: ['Tarik nafas: udara masuk melalui hidung, turun ke trakea dan ke peparu.|Breathe in: air enters through the nose, goes down the trachea and into the lungs.', 'Peparu dipenuhi udara, jadi dada mengembang.|The lungs fill with air, so the chest expands.', 'Di peparu, oksigen masuk ke dalam darah. Karbon dioksida keluar daripada darah.|In the lungs, oxygen goes into the blood. Carbon dioxide leaves the blood.', 'Hembus nafas: dada mengempis dan udara keluar. Udara ini lebih banyak karbon dioksida.|Breathe out: the chest falls and air goes out. This air has more carbon dioxide.'],
    d(i, p, T) {
      const k = [sg(p, 0.3, 1) * 0.6, 0.6 + 0.4 * sg(p, 0, 0.8), 1, 1 - sg(p, 0.05, 0.85)][i], w = 10 * k;
      let s = `<rect width="360" height="230" fill="#f2fbf7"/>` + pa(`M${f1(84 - w)} 230C${f1(74 - w)} 172 ${f1(84 - w)} 120 104 106L146 92V76C116 66 112 8 156 8C200 8 204 66 176 76V92L216 106C${f1(238 + w)} 120 ${f1(246 + w)} 172 ${f1(236 + w)} 230`, '#ffe9d9', '#c98b6b', 2.5);
      s += ci(144, 34, 3, INK, 'none', 0) + ci(176, 34, 3, INK, 'none', 0) + pa('M160 36Q153 48 160 50', 'none', '#c98b6b', 3) + pa('M152 62Q160 66 168 62', 'none', '#c0392b', 3);
      const lung = (d) => `<g transform="translate(160 156) scale(${(d * (0.86 + 0.2 * k)).toFixed(3)} ${(0.88 + 0.16 * k).toFixed(3)})"><path d="M12 -26C34 -46 58 -4 58 34C58 48 24 46 14 36C8 20 10 -4 12 -26Z" fill="#ff9d9d" stroke="#c0392b" stroke-width="2.5"/></g>`;
      s += lung(1) + lung(-1) + pa('M160 52V126M160 126L138 142M160 126L182 142', 'none', '#7fa8c9', 7);
      const PL = (side) => [[204, 40], [172, 48], [160, 58], [160, 126], [160 + side * 26, 146], [160 + side * 36, 170]];
      if (i === 0 || i === 1) for (let j = 0; j < 10; j++) { const [x, y] = along(PL(j % 2 ? 1 : -1), fr(T * 0.35 + j / 10)); s += ci(x, y, 4, j % 5 ? B : '#8892a6', '#fff', 1); }
      if (i === 3) for (let j = 0; j < 10; j++) { const [x, y] = along(PL(j % 2 ? 1 : -1), 1 - fr(T * 0.35 + j / 10)); s += ci(x, y, 4, j % 3 ? '#8892a6' : B, '#fff', 1); }
      if (i === 2) { s += pa('M116 196Q160 214 204 196', 'none', RED, 9); for (let j = 0; j < 6; j++) { const q = fr(T * 0.45 + j / 6), x = 124 + j * 14; s += j % 2 ? ci(x, mx(160, 200, q), 4.5, B, '#fff', 1) : ci(x, mx(200, 160, q), 4.5, '#8892a6', '#fff', 1); } s += t(160, 224, L('darah', 'blood'), { f: RED, s: 13 }); }
      if (i === 1 || i === 3) { const o = i === 1; s += (o ? arr(74, 166, 50, 166, G, 4) + arr(250, 166, 274, 166, G, 4) : arr(50, 166, 74, 166, G, 4) + arr(274, 166, 250, 166, G, 4)); }
      if (i === 0) s += t(98, 60, L('hidung', 'nose'), { s: 13, a: 'end' }) + ln(102, 56, 152, 48, '#8892a6', 1.5) + t(98, 94, L('trakea', 'trachea'), { s: 13, a: 'end' }) + ln(102, 90, 156, 90, '#8892a6', 1.5) + t(70, 150, L('peparu', 'lungs'), { s: 13, a: 'end' }) + ln(74, 146, 118, 156, '#8892a6', 1.5);
      return s + ci(272, 84, 6, B, '#fff', 1) + t(284, 89, L('oksigen', 'oxygen'), { a: 'start', s: 12 }) + ci(272, 108, 6, '#8892a6', '#fff', 1) + t(284, 106, L('karbon', 'carbon'), { a: 'start', s: 12 }) + t(284, 120, L('dioksida', 'dioxide'), { a: 'start', s: 12 }) + tag(280, 36, i === 3 ? L('hembus', 'breathe out') : i === 2 ? L('pertukaran gas', 'gas exchange') : L('tarik nafas', 'breathe in'), G);
    } };

  A.darah = { n: 'Peredaran darah|Blood circulation', at: [[5, 'manusia']], h: 240, note: 3,
    s: ['Jantung mengepam darah. Setiap degupan menolak darah ke dalam salur darah.|The heart pumps blood. Each beat pushes blood into the blood vessels.', 'Jantung mengepam darah yang banyak karbon dioksida ke peparu.|The heart pumps blood that is high in carbon dioxide to the lungs.', 'Di peparu, darah menerima oksigen dan melepaskan karbon dioksida. Darah kembali ke jantung.|In the lungs, blood picks up oxygen and gives off carbon dioxide. The blood returns to the heart.', 'Jantung mengepam darah beroksigen ke seluruh badan.|The heart pumps oxygen-rich blood to the whole body.', 'Badan menggunakan oksigen. Darah membawa karbon dioksida kembali ke jantung.|The body uses the oxygen. Blood carries carbon dioxide back to the heart.'],
    d(i, p, T) {
      const BL = '#4a6fd0', P1 = [[166, 112], [110, 100], [110, 50], [140, 36]], P2 = [[220, 36], [250, 50], [250, 100], [194, 112]], P3 = [[194, 126], [258, 138], [258, 196], [220, 208]], P4 = [[140, 208], [102, 196], [102, 138], [166, 126]], PLg = [[140, 36], [220, 36]], PB = [[220, 208], [140, 208]];
      const seg = (P, c, a) => pa(dPath(P), 'none', c, a ? 13 : 9, `opacity="${a ? 1 : 0.35}"`), A1 = i === 1, A2 = i === 2, A3 = i === 3, A4 = i === 4, z = i === 0;
      let s = `<rect width="360" height="240" fill="#fff8f8"/>` + re(128, 10, 104, 50, '#ffd9df', INK, 2.5, 12) + re(128, 182, 104, 50, '#d8f3e4', INK, 2.5, 12) + seg(P1, BL, A1 || z) + seg(P2, RED, A2 || z) + seg(P3, RED, A3 || z) + seg(P4, BL, A4 || z);
      const fl = (P, c, n) => Array.from({ length: n }, (_, k) => { const [x, y] = along(P, fr(T * 0.4 + k / n)); return ci(x, y, 4, '#fff', c, 2); }).join('');
      s += pa('M140 46H220', 'none', A2 ? RED : '#c98b9b', 5, 'opacity=".5"') + pa('M140 196H220', 'none', '#7fae94', 5, 'opacity=".5"');
      if (A1) s += fl(P1, BL, 5); if (A2) s += fl(PLg.map(([x, y]) => [x, y + 10]), RED, 4) + fl(P2, RED, 5); if (A3) s += fl(P3, RED, 5); if (A4) s += fl(PB.map(([x, y]) => [x, y - 12]), BL, 4) + fl(P4, BL, 5);
      const b = 1 + 0.08 * Math.pow(Math.max(0, Math.sin(T * 7)), 2) * (z ? 1.6 : 1);
      s += `<g transform="translate(180 118) scale(${b.toFixed(3)})"><path d="M0 34C-44 4 -34 -28 -14 -28C-6 -28 0 -22 0 -16C0 -22 6 -28 14 -28C34 -28 44 4 0 34Z" fill="${RED}" stroke="${INK}" stroke-width="2.5"/><path d="M0 34C-44 4 -34 -28 -14 -28C-6 -28 0 -22 0 -16Z" fill="${BL}"/></g>`;
      s += t(180, 30, L('peparu', 'lungs')) + t(180, 224, L('seluruh badan', 'whole body'), { s: 13 }) + t(180, 164, L('jantung', 'heart'), { s: 13 });
      return s + ci(20, 224, 6, RED, '#fff', 1) + t(30, 228, L('banyak O₂', 'high in O₂'), { a: 'start', s: 11.5 }) + ci(258, 224, 6, BL, '#fff', 1) + t(268, 228, L('banyak CO₂', 'high in CO₂'), { a: 'start', s: 11.5 });
    } };

  A.fotosintesis = { n: 'Fotosintesis|Photosynthesis', at: [[4, 'tumbuhan']], h: 230,
    s: ['Akar menyerap air dari tanah. Air naik melalui batang ke daun.|Roots absorb water from the soil. Water moves up the stem to the leaves.', 'Daun mengambil karbon dioksida dari udara.|Leaves take in carbon dioxide from the air.', 'Klorofil, bahan hijau di dalam daun, menyerap cahaya matahari.|Chlorophyll, the green substance in leaves, absorbs sunlight.', 'Daun membuat makanan (glukosa) dan membebaskan oksigen ke udara.|The leaves make food (glucose) and release oxygen into the air.'],
    d(i, p, T) {
      const X = 180, gl = i > 1 ? 0.5 + 0.5 * Math.sin(T * 3) : 0, lf = i > 1 ? (gl > 0.5 ? '#74dba4' : '#66d097') : '#5cc48d';
      let s = `<rect width="360" height="230" fill="${SKY}"/>` + sun(42, 40, 19, T) + `<rect y="170" width="360" height="60" fill="#c79a63"/>` + ln(0, 170, 360, 170, '#8b6b3d', 4);
      s += pa(`M${X} 170C${X - 4} 190 ${X - 24} 196 ${X - 40} 214M${X} 170V218M${X} 170C${X + 4} 190 ${X + 24} 196 ${X + 40} 214`, 'none', '#8b6b3d', 5) + pa(`M${X} 170V56`, 'none', G, 9);
      const LF = [[-1, 130, 1], [1, 104, 1], [-1, 80, 0.75], [1, 62, 0.7]]; s += LF.map(([d, y, k]) => `<g transform="translate(${X} ${y}) scale(${d * k} ${k})"><path d="M0 0C14 -34 56 -40 84 -20C64 10 26 14 0 0Z" fill="${lf}" stroke="${G}" stroke-width="2.5"/><path d="M0 0Q40 -18 74 -18" fill="none" stroke="${G}" stroke-width="2"/></g>`).join('');
      const run = (P, n, f, v = 0.3) => Array.from({ length: n }, (_, k) => { const q = fr(T * v + k / n), [x, y] = along(P, q); return gp(Math.min(1, 5 * (1 - q)), f(x, y)); }).join('');
      if (i === 0) s += run([[X - 40, 214], [X - 14, 192], [X, 172], [X, 104], [X + 50, 88]], 6, (x, y) => drop(x, y, 1, '#1f6fe0')) + run([[X + 40, 214], [X + 14, 192], [X, 172], [X, 130], [X - 50, 114]], 6, (x, y) => drop(x, y, 1, '#1f6fe0')) + tag(288, 196, L('air', 'water'), '#1f6fe0');
      const gas = (n, c) => (x, y) => ci(x, y, 11, c, '#fff', 1.5) + t(x, y + 4, n, { f: '#fff', s: 9.5 });
      if (i === 1) s += run([[344, 132], [300, 118], [X + 58, 90]], 4, gas('CO₂', '#6b7488'), 0.25) + run([[16, 150], [60, 140], [X - 58, 116]], 4, gas('CO₂', '#6b7488'), 0.25) + tag(284, 156, L('karbon dioksida', 'carbon dioxide'));
      if (i === 2) { for (let k = 0; k < 6; k++) { const q = fr(T * 0.5 + k / 6), x0 = 66 + (k % 3) * 6, y0 = 38 + (k % 3) * 14; s += gp(Math.sin(q * PI), ln(mx(x0, x0 + 80, q * 0.8), mx(y0, y0 + 46, q * 0.8), mx(x0, x0 + 80, q * 0.8 + 0.2), mx(y0, y0 + 46, q * 0.8 + 0.2), '#f5a300', 4)); } s += tag(286, 24, L('cahaya matahari', 'sunlight'), '#a86400'); }
      if (i === 3) s += run([[X + 58, 88], [290, 70], [342, 26]], 4, gas('O₂', '#1f86d8'), 0.25) + run([[X - 58, 114], [70, 110], [18, 90]], 4, gas('O₂', '#1f86d8'), 0.25) + run([[X + 40, 92], [X, 104], [X, 168]], 4, (x, y) => `<path transform="translate(${f1(x)} ${f1(y)})" d="M0 -7L6 -3.500V3.500L0 7L-6 3.500V-3.500Z" fill="${Y}" stroke="#a86400" stroke-width="1.500"/>`, 0.25) + tag(284, 128, L('oksigen keluar', 'oxygen out'), '#1f6fe0') + tag(76, 192, L('makanan (glukosa)', 'food (glucose)'), '#a86400');
      return s;
    } };

  const bar = (x, y, l) => { const n = (p) => (p === 'U' ? L('U', 'N') : 'S'), r = l === 'U' ? 'S' : 'U', c = (p) => (p === 'U' ? RED : B); return re(x, y, 48, 38, c(l)) + re(x + 48, y, 48, 38, c(r)) + t(x + 24, y + 26, n(l), { s: 19, f: '#fff' }) + t(x + 72, y + 26, n(r), { s: 19, f: '#fff' }); };
  A.magnet = { n: 'Tarik dan tolak magnet|Magnets attract and repel', at: [[1, 'magnet']], h: 190,
    s: ['Kutub berlainan (U dan S) saling menarik. Magnet bergerak rapat.|Different poles (N and S) attract. The magnets move together.', 'Kutub sama (U dan U) saling menolak. Magnet bergerak jauh.|Same poles (N and N) repel. The magnets move apart.', 'Kutub S dan S juga kutub sama, jadi saling menolak.|S and S are also the same poles, so they repel.', 'Magnet menarik paku besi, tetapi tidak menarik kayu dan plastik.|A magnet attracts an iron nail, but not wood or plastic.'],
    d(i, p, T) {
      let s = `<rect width="360" height="190" fill="#f7fbff"/><rect y="150" width="360" height="40" fill="#e9dcc3"/>` + ln(0, 150, 360, 150, '#8b6b3d', 3);
      if (i < 3) {
        const q = Math.pow(cl((p - 0.25) / 0.35), 2), g = i === 0 ? mx(64, 2, q) : mx(14, 90, ez((p - 0.2) / 0.4)), l = i === 0 ? 'S' : i === 1 ? 'S' : 'U', r = i === 0 ? 'S' : i === 1 ? 'U' : 'S';
        s += bar(180 - g / 2 - 96, 111, l) + bar(180 + g / 2, 111, r);
        const c = i === 0 ? G : RED, w = 3 * Math.sin(T * 5); s += i === 0 ? arr(98 + w, 92, 152 + w, 92, c, 5) + arr(262 - w, 92, 208 - w, 92, c, 5) : arr(152 - w, 92, 98 - w, 92, c, 5) + arr(208 + w, 92, 262 + w, 92, c, 5);
        return s + t(180, 52, i === 0 ? L('MENARIK', 'ATTRACT') : L('MENOLAK', 'REPEL'), { s: 24, f: c }) + t(180, 178, i === 0 ? L('kutub berlainan', 'different poles') : L('kutub sama', 'same poles'), { s: 14 });
      }
      const q = Math.pow(cl((p - 0.15) / 0.35), 2), nx = mx(210, 136, q);
      s += bar(38, 111, 'U') + `<g transform="translate(${f1(nx)} 130)">` + ln(4, 0, 62, 0, '#6b7488', 7) + ln(2, -9, 2, 9, '#6b7488', 6) + '</g>' + t(nx + 32, 104, L('paku besi', 'iron nail'), { s: 13, f: G });
      s += re(292, 124, 52, 26, '#c98b4b') + t(318, 114, L('kayu', 'wood'), { s: 13 });
      return s + t(180, 50, L('Besi ditarik', 'Iron is attracted'), { s: 19, f: G }) + t(318, 172, L('tidak ditarik', 'not attracted'), { s: 11.5, f: RED });
    } };

  A.ramaRama = { n: 'Kitar hidup rama-rama|Life cycle of a butterfly', at: [[2, 'haiwan']], h: 220,
    s: ['Rama-rama betina bertelur pada daun.|A female butterfly lays eggs on a leaf.', 'Telur menetas menjadi beluncas. Beluncas makan daun dan membesar.|The egg hatches into a caterpillar. It eats leaves and grows.', 'Beluncas menjadi pupa. Badannya berubah di dalam pupa.|The caterpillar becomes a pupa. Its body changes inside.', 'Rama-rama dewasa keluar dari pupa dan mengembangkan sayapnya.|An adult butterfly comes out of the pupa and spreads its wings.', 'Rama-rama dewasa terbang dan bertelur. Kitaran bermula semula.|The adult butterfly flies and lays eggs. The cycle starts again.'],
    d(i, p, T) {
      const fly = (x, y, k, op = 1) => { const w = op * (0.55 + 0.45 * Math.abs(Math.sin(T * 8))); return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${k})"><g transform="scale(${w.toFixed(2)} 1)"><path d="M0 0C-12 -34 -44 -34 -42 -10C-40 4 -20 6 0 2ZM0 2C-20 6 -34 14 -26 26C-16 34 -4 18 0 6ZM0 0C12 -34 44 -34 42 -10C40 4 20 6 0 2ZM0 2C20 6 34 14 26 26C16 34 4 18 0 6Z" fill="#ff9d3b" stroke="${INK}" stroke-width="2.5"/><circle cx="-27" cy="-12" r="5" fill="#fff"/><circle cx="27" cy="-12" r="5" fill="#fff"/></g><path d="M0 -12V20M0 -12L-7 -24M0 -12L7 -24" stroke="${INK}" stroke-width="4" stroke-linecap="round" fill="none"/></g>`; };
      const bite = i === 1 ? sg(p, 0.3, 1) : i > 1 ? 1 : 0;
      let s = `<rect width="360" height="220" fill="#eefaf0"/>` + pa('M0 60Q120 76 360 44', 'none', '#8b6b3d', 9) + pa('M150 68Q150 96 140 112', 'none', G, 5) + `<path d="M40 150C70 96 190 90 262 142C200 186 90 192 40 150Z" fill="#7ccf8c" stroke="${G}" stroke-width="3"/>` + pa('M48 150Q150 134 254 142', 'none', G, 2.5);
      if (bite > 0) s += [[238, 118, 17], [222, 108, 13], [256, 137, 20]].map(([x, y, r], k) => ci(x, y, r * sg(bite, k * 0.25, 0.5 + k * 0.25), '#eefaf0', '#eefaf0', 0)).join('');
      const eggs = (n) => Array.from({ length: n }, (_, k) => `<ellipse cx="${108 + (k % 4) * 12}" cy="${128 + Math.floor(k / 4) * 11}" rx="5" ry="6" fill="#fffbe0" stroke="#c7b25a" stroke-width="1.500"/>`).join('');
      if (i === 0) s += eggs(Math.floor(1 + 7 * cl(p * 1.2))) + fly(mx(128, 200, sg(p, 0.75, 1)), mx(104, 40, sg(p, 0.75, 1)), 0.8);
      if (i === 1) { const k = 0.4 + 0.75 * sg(p, 0.05, 0.9), x = mx(118, 176, p); s += gp(1 - p * 2, eggs(8)); for (let j = 0; j < 6; j++) s += ci(x + j * 11 * k, 132 - 4 * k * Math.abs(Math.sin(T * 4 + j * 0.9)), 8.5 * k, j % 2 ? '#a8d83a' : '#c8e85a', '#4f7d12', 2); s += ci(x + 66 * k, 129, 10 * k, '#4f7d12', INK, 2) + ci(x + 69 * k, 127, 2.2 * k, '#fff', 'none', 0); }
      if (i === 2 || i === 3) { const op = i === 3 ? sg(p, 0.05, 0.35) : 0, w = i === 2 ? 3 * Math.sin(T * 3) * sg(p, 0.5, 0.9) : 0; s += `<g transform="rotate(${f1(w)} 296 56)" opacity="${f1(1 - 0.5 * op)}">` + ln(296, 54, 296, 66, '#8b6b3d', 3) + `<path d="M296 64C318 74 316 112 296 130C276 112 274 74 296 64Z" fill="${op ? '#d9cfa8' : '#9fb85a'}" stroke="#5f6f2a" stroke-width="2.500"/>` + pa('M282 84Q296 92 310 84M282 98Q296 106 310 98', 'none', '#5f6f2a', 2) + '</g>'; if (i === 3) s += fly(mx(296, 226, sg(p, 0.45, 1)), mx(120, 110, sg(p, 0.45, 1)), 0.4 + 0.7 * op, 0.25 + 0.75 * sg(p, 0.25, 0.6)); }
      if (i === 4) s += eggs(p > 0.75 ? 6 : 0) + fly(180 + 110 * Math.cos(p * 5) * (1 - p) - 52 * p, 92 - 34 * Math.sin(p * 7) * (1 - p) + 12 * p, 0.95);
      const nm = ['telur|eggs', 'beluncas|caterpillar', 'pupa|pupa', 'rama-rama dewasa|adult butterfly', 'bertelur semula|laying eggs again'][i];
      return s + tag(180, 208, tx(nm), G) + t(26, 30, `${(i % 5) + 1}`, { s: 20, f: G });
    } };

  A.bayang = { n: 'Bayang-bayang membesar dan mengecil|Shadows grow and shrink', at: [[2, 'cahaya'], [7, 'cahaya']], h: 220,
    s: ['Lampu suluh menghasilkan cahaya. Cahaya bergerak lurus ke skrin.|A torch gives out light. The light travels straight to the screen.', 'Patung menghalang cahaya. Bayang-bayang terbentuk pada skrin.|The puppet blocks the light. A shadow forms on the screen.', 'Patung didekatkan kepada lampu. Bayang-bayang menjadi lebih besar.|The puppet moves closer to the light. The shadow gets bigger.', 'Patung dijauhkan daripada lampu. Bayang-bayang menjadi lebih kecil.|The puppet moves away from the light. The shadow gets smaller.'],
    d(i, p) {
      const q = sg(p, 0.1, 0.8), x = [0, 180, mx(180, 134, q), mx(134, 250, q)][i], y = [0, mx(-40, 108, sg(p, 0, 0.45)), 108, 108][i], h = 26, hs = (h * 268) / (x - 52);
      let s = `<rect width="360" height="220" fill="#39436b"/>`, ray = i === 0 ? sg(p, 0.1, 0.7) : 1;
      s += `<path d="M56 108L${f1(mx(56, 320, ray))} ${f1(108 - 92 * ray)}V${f1(108 + 92 * ray)}Z" fill="#ffe98a" opacity=".55"/>` + re(320, 10, 14, 196, '#fff', INK, 2, 2);
      const hid = i > 0 && y > 60; if (hid) s += `<path d="M${f1(x)} ${f1(y - h)}L320 ${f1(y - hs)}V${f1(y + hs)}L${f1(x)} ${f1(y + h)}Z" fill="#39436b" opacity=".9"/>` + re(320, y - hs, 14, 2 * hs, '#2a2f45', '#2a2f45', 0, 2);
      s += re(6, 94, 38, 28, Y, INK, 2.5) + pa('M44 94L58 84V132L44 122Z', '#ffdd77', INK, 2.5);
      if (i > 0) s += ln(x, y + h, x, 212, '#d9b98a', 4) + `<g transform="translate(${f1(x)} ${f1(y)})">` + pa('M-3 -26C8 -26 12 -14 6 -8C16 0 14 18 6 26H-6C-14 18 -14 0 -6 -8C-12 -14 -10 -26 -3 -26Z', O, INK, 2.5) + '</g>';
      if (hid) s += arr(300, 18, 318, y - hs + 6 > 24 ? y - hs + 6 : 26, '#fff', 2) + tag(258, 22, L('bayang-bayang', 'shadow'));
      return s + t(32, 152, L('lampu', 'torch'), { f: '#fff', s: 13 }) + t(326, 218, L('skrin', 'screen'), { f: '#fff', s: 12, a: 'middle' });
    } };

  const PLN = [['Utarid|Mercury', 27, 3.2, '#a59a8d', 0.24], ['Zuhrah|Venus', 41, 5, '#e8b96a', 0.62], ['Bumi|Earth', 56, 5.4, B, 1], ['Marikh|Mars', 70, 4.2, '#d9573a', 1.88], ['Musytari|Jupiter', 92, 10, '#d8a878', 11.9], ['Zuhal|Saturn', 114, 8.5, '#e6cf96', 29.5], ['Uranus', 133, 6.5, '#9adbe0', 84], ['Neptun|Neptune', 149, 6.5, '#5577e0', 165]];
  A.suria = { n: 'Planet mengelilingi Matahari|Planets go round the Sun', at: [[3, 'suria']], h: 348, note: 1,
    s: ['Matahari ialah bintang di pusat Sistem Suria.|The Sun is the star at the centre of the Solar System.', 'Empat planet paling dekat dengan Matahari ialah Utarid, Zuhrah, Bumi dan Marikh.|The four planets nearest the Sun are Mercury, Venus, Earth and Mars.', 'Planet yang lebih jauh ialah Musytari, Zuhal, Uranus dan Neptun.|The planets farther away are Jupiter, Saturn, Uranus and Neptune.', 'Semua planet beredar mengelilingi Matahari dalam orbit masing-masing. Planet yang dekat lengkap satu pusingan lebih cepat.|All planets move around the Sun in their own orbits. Planets that are closer finish one trip sooner.'],
    d(i, p, T) {
      let s = `<rect width="360" height="348" fill="${NIGHT}"/>`; for (let k = 0; k < 30; k++) s += ci(360 * fr(k * 0.618), 340 * fr(k * 0.7548 + 0.2), 1, '#8892c0', 'none', 0);
      const X = 180, YY = 165; s += ci(X, YY, 15 + Math.sin(T * 2), Y, '#f5a300', 3);
      PLN.forEach(([n, r, z, c, yr], k) => { const vis = i === 0 ? 0 : k < 4 ? (i === 1 ? sg(p, k * 0.18, k * 0.18 + 0.2) : 1) : i === 1 ? 0 : i === 2 ? sg(p, (k - 4) * 0.18, (k - 4) * 0.18 + 0.2) : 1; if (vis <= 0) return; const a = k * 2.35 + 0.6 + (i === 3 ? p * 6.6 : 0) / Math.pow(yr, 0.6), x = X + r * Math.cos(a), y = YY - r * Math.sin(a), foc = i === 3 || (i === 1 ? k < 4 : k > 3); s += gp(vis, `<circle cx="${X}" cy="${YY}" r="${r}" fill="none" stroke="#8892c0" stroke-width="1" opacity=".55"/>` + (k === 5 ? `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="15" ry="4" fill="none" stroke="#c9b27a" stroke-width="2.500"/>` : '') + ci(x, y, z, c, '#fff', 1) + (i < 3 && foc ? t(Math.max(34, Math.min(324, x)), y + (y > YY ? z + 14 : -z - 6), tx(n), { f: '#fff', s: 12.5 }) : '')); });
      if (i === 0) s += t(X, YY + 40, L('Matahari', 'Sun'), { f: '#fff', s: 16 });
      if (i === 3) s += t(X, 340, L('satu pusingan Bumi: kira-kira 365 hari', 'one trip for Earth: about 365 days'), { f: '#c9d3ec', s: 12.5 });
      return s;
    } };

  A.gerhana = { n: 'Gerhana Matahari dan gerhana Bulan|Solar and lunar eclipses', at: [[6, 'gerhana']], h: 220, note: 1,
    s: ['Bulan beredar mengelilingi Bumi. Kadang-kadang Matahari, Bulan dan Bumi berada dalam satu garis lurus.|The Moon moves around the Earth. Sometimes the Sun, Moon and Earth are in a straight line.', 'Gerhana Matahari: Bulan berada di antara Matahari dan Bumi. Bayang Bulan jatuh pada Bumi. Jangan lihat Matahari secara terus.|Solar eclipse: the Moon is between the Sun and the Earth. Its shadow falls on the Earth. Never look directly at the Sun.', 'Bulan terus beredar ke sebelah Bumi yang bertentangan dengan Matahari.|The Moon keeps moving to the side of the Earth away from the Sun.', 'Gerhana Bulan: Bumi berada di antara Matahari dan Bulan. Bulan masuk ke dalam bayang Bumi dan kelihatan malap kemerahan.|Lunar eclipse: the Earth is between the Sun and the Moon. The Moon enters the Earth’s shadow and looks dim and reddish.'],
    d(i, p, T) {
      const q = sg(p, 0.05, 0.9), a = [mx(122, 180, q), 180, mx(180, 330, q), mx(330, 360, sg(p, 0, 0.5))][i] * PI / 180, X = 226, YY = 104, R = 82, x = X + R * Math.cos(a), y = YY - R * Math.sin(a), lun = i === 3 && p > 0.42;
      let s = `<rect width="360" height="220" fill="${NIGHT}"/>` + `<path d="M${X} ${YY - 24}L360 ${YY - 14}V${YY + 14}L${X} ${YY + 24}Z" fill="#05070f" opacity=".85"/>` + sun(18, YY, 34, T) + `<circle cx="${X}" cy="${YY}" r="${R}" fill="none" stroke="#8892c0" stroke-width="1.500" stroke-dasharray="4 6"/>` + earth(X, YY, 24) + `<path d="M${X} ${YY - 24}A24 24 0 0 1 ${X} ${YY + 24}Z" fill="#05070f" opacity=".55"/>`;
      if (i === 1) s += `<path d="M${f1(x)} ${YY - 9}L${X - 23} ${YY - 3}V${YY + 3}L${f1(x)} ${YY + 9}Z" fill="#05070f"/>` + `<ellipse cx="${X - 22}" cy="${YY}" rx="3" ry="5" fill="#05070f"/>` + ln(54, YY - 30, x, YY - 9, '#f5a300', 1.5) + ln(54, YY + 30, x, YY + 9, '#f5a300', 1.5);
      s += ci(x, y, 10, '#3a4468', '#fff', 1) + (lun ? ci(x, y, 10, '#a5583f', '#fff', 1) : `<path d="M${f1(x)} ${f1(y - 10)}A10 10 0 0 0 ${f1(x)} ${f1(y + 10)}Z" fill="#f7edc8"/>`);
      s += t(30, 164, L('Matahari', 'Sun'), { f: '#fff', s: 13 }) + t(X, YY + 44, L('Bumi', 'Earth'), { f: '#fff', s: 13 }) + t(Math.min(332, x), y + (y > YY + 4 ? 27 : -17), L('Bulan', 'Moon'), { f: Y, s: 13 });
      return s + (i % 2 ? t(180, 212, i === 1 ? L('GERHANA MATAHARI', 'SOLAR ECLIPSE') : L('GERHANA BULAN', 'LUNAR ECLIPSE'), { f: '#fff', s: 16 }) : '');
    } };

  A.cuciTangan = { n: 'Cuci tangan dengan betul|Washing hands properly', at: [[7, 'sihat'], [6, 'mikro']], h: 200, note: 4,
    s: ['Basahkan tangan dengan air bersih.|Wet your hands with clean water.', 'Sapukan sabun.|Put on soap.', 'Gosok tapak tangan, belakang tangan, celah jari dan hujung jari sekurang-kurangnya 20 saat.|Rub your palms, the backs, between the fingers and the fingertips for at least 20 seconds.', 'Bilas dengan air. Buih membawa kotoran dan kuman pergi.|Rinse with water. The foam carries dirt and germs away.', 'Keringkan tangan dengan tuala bersih.|Dry your hands with a clean towel.'],
    d(i, p, T) {
      const rub = i === 2 ? 9 * Math.sin(T * 6) : 0, foam = [0, sg(p, 0.4, 1) * 0.4, 0.4 + 0.6 * sg(p, 0, 0.4), 1 - sg(p, 0.1, 0.8), 0][i], germ = [8, 8, Math.round(8 - 3 * p), Math.round(5 * (1 - sg(p, 0.1, 0.8))), 0][i];
      const hand = (d, dx, dy) => `<g transform="translate(${f1(180 + d * 26 + dx)} ${f1(128 + dy)}) scale(${d} 1) rotate(-24)"><path d="M-22 44V6C-26 -2 -32 -10 -30 -16C-24 -20 -16 -8 -14 -4V-40C-14 -48 -3 -48 -3 -40V-46C-3 -54 8 -54 8 -46V-40C8 -48 19 -48 19 -40V-30C19 -36 29 -36 29 -28V18C29 30 24 38 22 44Z" fill="#f2c19b" stroke="#a86a44" stroke-width="2.500"/></g>`;
      let s = `<rect width="360" height="200" fill="#e9f8ff"/>` + hand(-1, -rub, rub * 0.5) + hand(1, rub, -rub * 0.5);
      if (i === 0 || i === 3) { s += pa('M180 0V22M150 22H210', 'none', '#8892a6', 12); for (let k = 0; k < 14; k++) { const q = fr(T * 1.1 + k * 0.618); s += drop(164 + ((k * 7) % 32), 32 + q * 156, 1.1); } }
      if (i === 1) { const y = mx(10, 40, sg(p, 0, 0.3)); s += re(158, y - 34, 44, 40, '#ff9ec4', INK, 2.5, 8) + t(180, y - 10, L('sabun', 'soap'), { s: 12 }) + (p > 0.3 ? drop(180, mx(y + 14, 108, fr(T * 0.8)), 1.5, '#ff9ec4') : ''); }
      for (let k = 0; k < 16; k++) { const r = (5 + (k % 4) * 2.4) * foam; if (r > 0.6) s += ci(112 + 138 * fr(k * 0.618) + rub * (k % 2 ? 0.8 : -0.8), 88 + 72 * fr(k * 0.7548) + (i === 3 ? 30 * p : 0), r, '#fff', '#9fd0ee', 1.5); }
      for (let k = 0; k < germ; k++) { const x = 122 + ((k * 37) % 118), y = 96 + ((k * 29) % 58) + 2 * Math.sin(T * 3 + k); s += `<g transform="translate(${f1(x)} ${f1(y)})">` + [0, 1, 2, 3, 4, 5].map((j) => ln(0, 0, 9 * Math.cos(j * PI / 3 + T), 9 * Math.sin(j * PI / 3 + T), '#4b8f29', 2)).join('') + ci(0, 0, 5.5, '#7cc84a', '#4b8f29', 1.5) + '</g>'; }
      if (i === 4) { const x = 8 * Math.sin(T * 3); s += `<g transform="translate(${f1(x)} 0)">` + pa('M96 118Q180 100 264 118V178Q180 162 96 178Z', '#ffd377', INK, 2.5) + pa('M108 128Q180 112 252 128', 'none', '#fff', 4) + '</g>' + [[84, 60], [276, 60], [180, 34]].map(([a, b]) => em(a, b + 3 * Math.sin(T * 3 + a), '✨', 24)).join(''); }
      return s + (i === 2 ? tag(300, 30, `${Math.min(20, Math.floor(p * 21))} ${L('saat', 's')}`, G) : '');
    } };

  /* ---------- pemain / player ---------- */
  const DUR = 6; // saat setiap langkah
  const reduced = () => { try { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } };
  const plain = (s) => tx(s).replace(/<[^>]+>/g, '');
  const NOTE = { 1: 'Saiz dan jarak tidak mengikut skala.|Sizes and distances are not to scale.', 2: 'Zarah sebenar terlalu kecil untuk dilihat. Gambar ini hanya model.|Real particles are too small to see. This is only a model.', 3: 'Gambar tidak mengikut skala. Warna biru hanya penanda; darah sebenar sentiasa merah.|Not to scale. Blue is only a marker; real blood is always red.', 4: 'Kuman dilukis besar. Kuman sebenar terlalu kecil untuk dilihat.|Germs are drawn large. Real germs are too small to see.' };
  let cur = null; // hanya satu animasi bermain pada satu masa
  let voice = false;
  try { voice = localStorage.getItem('sm_animvoice') === '1'; } catch (e) { /* */ }
  const pick = () => { try { const en = window.LANG() === 'en', v = window.speechSynthesis.getVoices(), f = (c) => v.find((x) => x.lang.toLowerCase().slice(0, 2) === c); return en ? f('en') : f('ms') || f('id'); } catch (e) { return null; } };
  const hush = () => { try { window.speechSynthesis.cancel(); } catch (e) { /* */ } };

  function html(id, link) {
    const a = A[id];
    return `<figure class="anim" data-anim="${id}"><figcaption class="anim-t">🎬 ${tx(a.n)}</figcaption>
      <div class="anim-s"><svg viewBox="0 0 360 ${a.h}" role="img" aria-label="${plain(a.n)}"></svg><button type="button" class="anim-big" data-x="play" aria-label="${L('Main', 'Play')}">▶</button></div>
      <p class="anim-c" aria-live="polite"></p>
      <div class="anim-d">${a.s.map((_, i) => `<button type="button" data-x="go" data-i="${i}" aria-label="${L('Langkah', 'Step')} ${i + 1}"><i></i></button>`).join('')}</div>
      <div class="anim-b"><button type="button" data-x="prev" aria-label="${L('Langkah sebelum', 'Previous step')}">⏮</button><button type="button" class="pl" data-x="play">▶ ${L('Main', 'Play')}</button><button type="button" data-x="next" aria-label="${L('Langkah seterusnya', 'Next step')}">⏭</button><button type="button" data-x="again" aria-label="${L('Ulang dari awal', 'Replay from the start')}">🔁</button><button type="button" data-x="slow" aria-pressed="false">🐢 ${L('Perlahan', 'Slow')}</button><button type="button" data-x="say" hidden>🔊 ${L('Baca', 'Read aloud')}</button></div>
      ${a.note ? `<p class="fine anim-n">📏 ${tx(NOTE[a.note])}</p>` : ''}${reduced() ? `<p class="fine anim-n">${L('Peranti kamu memilih kurang gerakan, jadi animasi ditunjukkan langkah demi langkah sebagai gambar pegun.', 'Your device asks for less motion, so this is shown step by step as still pictures.')}</p>` : ''}${link || ''}</figure>`;
  }

  function mount(el) {
    if (el._a) return; const id = el.dataset.anim, a = A[id]; if (!a) return;
    const $ = (q) => el.querySelector(q), svg = $('svg'), N = a.s.length, still = reduced();
    const S = { i: 0, p: 0, T: 0, on: false, slow: false, last: 0, raf: 0, speaking: false, el };
    el._a = S;
    const draw = () => { svg.innerHTML = a.d(S.i, still ? 0.8 : S.p, S.T); el.querySelectorAll('.anim-d i').forEach((b, k) => { b.style.width = `${k < S.i ? 100 : k > S.i ? 0 : Math.round((still ? 1 : S.p) * 100)}%`; }); };
    const say = () => { S.speaking = false; hush(); if (!voice || !S.on) return; const v = pick(); if (!v) return; try { const m = new SpeechSynthesisUtterance(plain(a.s[S.i])); m.voice = v; m.lang = v.lang; m.rate = S.slow ? 0.75 : 0.9; const end = () => { if (S.m === m) S.speaking = false; }; m.onend = m.onerror = end; S.m = m; S.speaking = true; S.until = performance.now() + 25000; window.speechSynthesis.speak(m); } catch (e) { S.speaking = false; } };
    const step = (i, keep) => { S.i = i; S.p = 0; $('.anim-c').innerHTML = `<b>${i + 1}/${N}</b> ${tx(a.s[i])}`; el.querySelectorAll('.anim-d button').forEach((b, k) => b.setAttribute('aria-current', k === i ? 'step' : 'false')); if (!keep) draw(); say(); };
    const ui = () => { $('.pl').innerHTML = S.on ? `⏸ ${L('Jeda', 'Pause')}` : `▶ ${L('Main', 'Play')}`; $('.anim-big').hidden = S.on || S.used; const b = $('[data-x=say]'); b.hidden = !pick(); b.setAttribute('aria-pressed', voice); $('[data-x=slow]').setAttribute('aria-pressed', S.slow); };
    const stop = () => { S.on = false; cancelAnimationFrame(S.raf); S.speaking = false; hush(); if (cur === S) cur = null; ui(); };
    const tick = (now) => {
      if (!S.on) return; if (!el.isConnected) { stop(); return; }
      const dt = Math.min(0.1, (now - S.last) / 1000) * (S.slow ? 0.5 : 1); S.last = now; S.T += dt; S.p = Math.min(1, S.p + dt / DUR);
      if (S.p >= 1 && !(S.speaking && now < S.until)) { if (S.i < N - 1) step(S.i + 1, true); else { draw(); stop(); return; } }
      if (!still || S.p < 0.05) draw(); S.raf = requestAnimationFrame(tick);
    };
    const play = () => { if (cur && cur !== S) cur.stop(); cur = S; S.used = true; S.on = true; if (S.i === N - 1 && S.p >= 1) step(0); else say(); S.last = performance.now(); S.raf = requestAnimationFrame(tick); ui(); };
    S.stop = stop; S.set = (i, p, T) => { S.i = i; S.p = p; S.T = T; step(i, true); S.p = p; draw(); };
    el.addEventListener('click', (e) => {
      const b = e.target.closest('[data-x]'); if (!b) return; const x = b.dataset.x; S.used = true;
      if (x === 'play') { if (S.on) stop(); else play(); } else if (x === 'prev') step(Math.max(0, S.i - 1)); else if (x === 'next') step(Math.min(N - 1, S.i + 1)); else if (x === 'go') step(+b.dataset.i);
      else if (x === 'again') { step(0); if (!S.on) play(); } else if (x === 'slow') S.slow = !S.slow;
      else if (x === 'say') { voice = !voice; try { localStorage.setItem('sm_animvoice', voice ? '1' : '0'); } catch (_) { /* */ } if (voice && !S.on) play(); else if (voice) say(); else { S.speaking = false; hush(); } }
      ui();
    });
    step(0); S.p = 0.35; draw(); S.p = 0; ui();
  }
  try { window.speechSynthesis.addEventListener('voiceschanged', () => document.querySelectorAll('.anim [data-x=say]').forEach((b) => { b.hidden = !pick(); })); } catch (e) { /* tiada suara */ }

  window.ANIM = { list: A, html, forUnit: (t, u) => Object.keys(A).filter((k) => A[k].at.some(([y, id]) => y === t && id === u)), mountAll: (root = document) => { if (cur && !cur.el.isConnected) cur.stop(); root.querySelectorAll('.anim').forEach(mount); }, stop: () => cur && cur.stop() };
  document.addEventListener('visibilitychange', () => { if (document.hidden && cur) cur.stop(); });
})();
