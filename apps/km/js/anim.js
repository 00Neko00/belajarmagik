/* Animasi bertahap di dalam nota. Setiap langkah: [saat, kapsyen]. draw(c, langkah, p, t) melukis satu saat tertentu,
   jadi pelajar boleh jeda, ulang, pilih langkah atau seret bar masa. Tiada fail video. */
(function () {
  const W = 640, H = 340, P = '#7b1157', B = '#0a72a8', O = '#d9480f', G = '#1f7a4d', K = '#2a1026', M = '#6d5a69';
  const lerp = (a, b, p) => a + (b - a) * p, cl = (x) => Math.max(0, Math.min(1, x)), ez = (p) => { p = cl(p); return p * p * (3 - 2 * p); };
  const tri = (x) => { x = ((x % 2) + 2) % 2; return x < 1 ? x : 2 - x; };
  const rnd = (i) => { const x = Math.sin(i * 127.1 + 3.7) * 43758.5; return x - Math.floor(x); };
  let FS = 15;
  const dot = (c, x, y, r, f, s, w = 2) => { c.beginPath(); c.arc(x, y, r, 0, 7); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
  const tx = (c, s, x, y, o = {}) => { c.font = `${o.b === 0 ? 500 : 700} ${(o.s || 1) * FS}px Outfit, system-ui, sans-serif`; c.fillStyle = o.c || K; c.textAlign = o.a || 'center'; c.textBaseline = 'middle'; c.fillText(T(s), x, y); };
  const line = (c, a, w = 2, s = K) => { c.beginPath(); a.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.strokeStyle = s; c.lineWidth = w; c.lineCap = 'round'; c.stroke(); };
  const ball = (c, x, y, r, f, s) => { dot(c, x, y, r, f); if (s) tx(c, s, x, y + 1, { c: '#fff', s: r < 15 ? 0.8 : 1 }); };
  const shell = (c, x, y, r, n, col, off = 0, skip = -1) => { dot(c, x, y, r, null, '#cdbccb', 1.5); for (let k = 0; k < n; k++) if (k !== skip) { const a = off + k * 2 * Math.PI / n; dot(c, x + r * Math.cos(a), y + r * Math.sin(a), 5, col); } };

  const A = {};
  A.states = {
    t: 'Perubahan keadaan jirim|Changes of state', b: 2, scale: 'Saiz zarah dan jarak tidak mengikut skala.|Particle size and spacing are not to scale.',
    steps: [[4, 'Pepejal: zarah rapat dan teratur, bergetar pada kedudukan tetap.|Solid: particles are close and orderly, vibrating in fixed positions.'], [4, 'Dipanaskan: zarah menyerap haba dan bergetar lebih kuat sehingga daya tarikan dapat diatasi. Inilah peleburan.|Heated: particles absorb heat and vibrate harder until the forces of attraction are overcome. This is melting.'], [5, 'Cecair: zarah masih rapat tetapi tidak teratur dan boleh bergerak dalam cecair.|Liquid: particles are still close but not orderly and can move throughout the liquid.'], [4, 'Pendidihan: haba yang diserap memisahkan zarah.|Boiling: absorbed heat separates the particles.'], [5, 'Gas: zarah sangat berjauhan dan bergerak laju secara rawak.|Gas: particles are very far apart and move fast and randomly.']],
    draw(c, s, p, t) {
      c.fillStyle = '#fff'; c.fillRect(170, 20, 300, 290); line(c, [[170, 20], [170, 310], [470, 310], [470, 20]], 4);
      const heat = [0, 1, 0.6, 1, 0.8][s];
      for (let i = 0; i < 3 && heat; i++) { const x = 270 + i * 50, h = 10 + 6 * Math.sin(t * 9 + i) * heat; c.beginPath(); c.moveTo(x - 8, 334); c.quadraticCurveTo(x - 9, 326 - h / 3, x, 324 - h / 1.4); c.quadraticCurveTo(x + 9, 326 - h / 3, x + 8, 334); c.fillStyle = '#f2622e'; c.fill(); }
      const m = s === 0 ? 0 : s === 1 ? ez((p - 0.4) / 0.6) : 1, g = s < 3 ? 0 : s === 3 ? p : 1;
      for (let i = 0; i < 30; i++) {
        const col = i % 6, row = Math.floor(i / 6), v = s === 0 ? 1.6 : 1.6 + (s === 1 ? 3 * p : 2);
        const sx = 212 + col * 27 + v * Math.sin(t * 14 + i * 2), sy = 296 - row * 27 + v * Math.cos(t * 13 + i * 3);
        const lx = 184 + 272 * tri(rnd(i) * 2 + (i % 2 ? 0.05 : -0.04) * t), ly = 296 - 27 * Math.floor(i / 10) - 5 * Math.abs(Math.sin(t * 1.5 + i));
        const gx = 184 + 272 * tri(rnd(i + 40) * 2 + (0.35 + 0.3 * rnd(i + 9)) * t * (i % 2 ? 1 : -1)), gy = 34 + 262 * tri(rnd(i + 80) * 2 + (0.3 + 0.3 * rnd(i + 5)) * t);
        const mi = ez(m * 1.6 - 0.6 * rnd(i)), gi = ez(g * 2 - rnd(i + 20)); const x = lerp(lerp(sx, lx, mi), gx, gi), y = lerp(lerp(sy, ly, mi), gy, gi);
        dot(c, x, y, 12, gi > 0.5 ? O : mi > 0.5 ? B : P);
      }
      tx(c, ['Pepejal|Solid', 'Melebur|Melting', 'Cecair|Liquid', 'Mendidih|Boiling', 'Gas'][s], 85, 150, { s: 1.25 }); tx(c, s === 1 || s === 3 ? 'suhu malar|constant' : '', 85, 178, { b: 0, c: M }); tx(c, s === 1 || s === 3 ? '|temperature' : '', 85, 200, { b: 0, c: M });
    },
  };
  A.ionic = {
    t: 'Pembentukan ikatan ion: NaCl|Forming an ionic bond: NaCl', b: 5, scale: 'Saiz atom dan petala tidak mengikut skala.|Atom and shell sizes are not to scale.',
    steps: [[4, 'Atom natrium 2.8.1 mempunyai 1 elektron valens. Atom klorin 2.8.7 mempunyai 7.|A sodium atom 2.8.1 has 1 valence electron. A chlorine atom 2.8.7 has 7.'], [4, 'Atom natrium menderma 1 elektron kepada atom klorin.|The sodium atom donates 1 electron to the chlorine atom.'], [4, 'Ion Na⁺ (2.8) dan ion Cl⁻ (2.8.8) terbentuk. Kedua-duanya mencapai oktet.|A Na⁺ ion (2.8) and a Cl⁻ ion (2.8.8) form. Both have an octet.'], [4, 'Daya elektrostatik yang kuat menarik ion bertentangan cas.|A strong electrostatic force attracts the oppositely charged ions.']],
    draw(c, s, p, t) {
      const pull = s === 3 ? ez(p * 1.6) * 34 : 0, x1 = 190 + pull, x2 = 450 - pull, y = 165; ball(c, x1, y, 22, O, 'Na'); ball(c, x2, y, 22, G, 'Cl');
      shell(c, x1, y, 38, 2, O); shell(c, x1, y, 58, 8, O, 0.4); if (s < 2) dot(c, x1, y, 80, null, '#cdbccb', 1.5);
      shell(c, x2, y, 38, 2, G); shell(c, x2, y, 58, 8, G, 0.4); dot(c, x2, y, 80, null, '#cdbccb', 1.5); for (let k = 1; k < 8; k++) { const a = Math.PI + k * Math.PI / 4; dot(c, x2 + 80 * Math.cos(a), y + 80 * Math.sin(a), 5, G); }
      const q = s === 0 ? 0 : s === 1 ? ez(p) : 1, ex = lerp(x1 + 80, x2 - 80, q); dot(c, ex, y - 50 * Math.sin(Math.PI * q), 7, O, '#fff', 2);
      tx(c, s < 2 ? '2.8.1' : '2.8', x1, 282); tx(c, s < 2 ? '2.8.7' : '2.8.8', x2, 282); if (s > 1) { tx(c, 'Na⁺', x1, 45, { s: 1.5, c: O }); tx(c, 'Cl⁻', x2, 45, { s: 1.5, c: G }); }
      if (s === 3) tx(c, 'daya elektrostatik|electrostatic force', 320, 316, { c: P });
    },
  };
  A.covalent = {
    t: 'Pembentukan ikatan kovalen: H₂O|Forming a covalent bond: H₂O', b: 5, scale: 'Saiz atom, petala dan sudut tidak mengikut skala.|Atom size, shells and angles are not to scale.',
    steps: [[4, 'Atom oksigen 2.6 memerlukan 2 elektron. Setiap atom hidrogen 1 memerlukan 1 elektron.|An oxygen atom 2.6 needs 2 electrons. Each hydrogen atom 1 needs 1 electron.'], [4, 'Atom mendekat sehingga petala valens bertindih.|The atoms move closer until their valence shells overlap.'], [5, 'Setiap atom hidrogen berkongsi sepasang elektron dengan oksigen. Dua ikatan kovalen tunggal terbentuk: oksigen oktet, hidrogen duplet.|Each hydrogen shares one pair of electrons with oxygen. Two single covalent bonds form: oxygen has an octet, hydrogen a duplet.']],
    draw(c, s, p) {
      const q = s === 0 ? 0 : s === 1 ? ez(p) : 1, y = 165, xo = 320, d = lerp(230, 122, q); dot(c, xo, y, 80, null, '#cdbccb', 1.5); shell(c, xo, y, 42, 2, B, Math.PI / 2); ball(c, xo, y, 24, B, 'O');
      [[-1, -0.09], [-1, 0.09]].forEach(() => 0); [Math.PI / 2 - 0.12, Math.PI / 2 + 0.12, -Math.PI / 2 - 0.12, -Math.PI / 2 + 0.12, 0.1, Math.PI - 0.1].forEach((a) => dot(c, xo + 80 * Math.cos(a), y + 80 * Math.sin(a), 6, B));
      [-1, 1].forEach((k) => { const x = xo + k * d; dot(c, x, y, 50, null, '#cdbccb', 1.5); ball(c, x, y, 18, O, 'H'); const ex = x - k * 50, tx_ = xo + k * 80; dot(c, lerp(ex, tx_, q), y - 9 * (q || 0.4), 6, O); if (s === 2) { c.beginPath(); c.ellipse(xo + k * 78, y, 14, 24, 0, 0, 7); c.strokeStyle = P; c.lineWidth = 3; c.stroke(); } });
      if (s === 2) tx(c, 'pasangan elektron dikongsi|shared electron pairs', 320, 300, { c: P }); else tx(c, 'H', -99, -99);
    },
  };
  A.electrolysis = {
    t: 'Elektrolisis leburan plumbum(II) bromida|Electrolysis of molten lead(II) bromide', b: 9, scale: 'Ion dan elektron diperbesar, bilangan sebenar jauh lebih banyak.|Ions and electrons are enlarged; the real number is far greater.',
    steps: [[4, 'Suis terbuka: ion Pb²⁺ dan Br⁻ bergerak bebas secara rawak dalam leburan.|Switch open: Pb²⁺ and Br⁻ ions move freely and randomly in the melt.'], [5, 'Suis ditutup: Pb²⁺ bergerak ke katod (−), Br⁻ bergerak ke anod (+).|Switch closed: Pb²⁺ moves to the cathode (−), Br⁻ moves to the anode (+).'], [5, 'Di anod, setiap ion Br⁻ melepaskan 1 elektron: 2Br⁻ → Br₂ + 2e⁻. Elektron mengalir melalui wayar.|At the anode each Br⁻ releases 1 electron: 2Br⁻ → Br₂ + 2e⁻. Electrons flow through the wire.'], [5, 'Di katod, ion Pb²⁺ menerima 2 elektron: Pb²⁺ + 2e⁻ → Pb. Gas bromin perang dan leburan plumbum kelabu terhasil.|At the cathode Pb²⁺ gains 2 electrons: Pb²⁺ + 2e⁻ → Pb. Brown bromine gas and grey molten lead form.']],
    draw(c, s, p, t) {
      c.fillStyle = '#fbe3c4'; c.fillRect(140, 130, 360, 180); line(c, [[140, 90], [140, 310], [500, 310], [500, 90]], 4); c.fillStyle = '#4a4248'; c.fillRect(196, 70, 22, 200); c.fillRect(422, 70, 22, 200);
      line(c, [[207, 70], [207, 28], [290, 28]], 2.5); line(c, [[350, 28], [433, 28], [433, 70]], 2.5); line(c, [[304, 14], [304, 42]], 3); line(c, [[314, 20], [314, 36]], 6); line(c, [[290, 28], [304, 28]], 2.5);
      if (s === 0) line(c, [[330, 28], [348, 12]], 2.5); else line(c, [[314, 28], [350, 28]], 2.5); line(c, [[314, 28], [330, 28]], 2.5);
      tx(c, 'Anod +|Anode +', 100, 60, { c: O }); tx(c, 'Katod −|Cathode −', 545, 60, { c: B });
      const mv = s === 0 ? 0 : s === 1 ? ez(p) : 1;
      for (let i = 0; i < 12; i++) {
        const pb = i % 3 === 0, k = Math.floor(i / 3), hx = 250 + 145 * tri(rnd(i) * 2 + 0.12 * t), hy = 150 + 140 * tri(rnd(i + 7) * 2 + 0.13 * t); const n = pb ? k : i - k - 1;
        const tx_ = pb ? 408 - (k % 2) * 4 : 232 + (n % 2) * 22, ty = pb ? 155 + k * 32 : 148 + Math.floor(n / 2) * 32;
        const done = pb ? (s === 3 ? ez(p * 2 - k * 0.25) : 0) : s === 2 ? ez(p * 2 - Math.floor(n / 2) * 0.3) : s > 2 ? 1 : 0;
        let x = lerp(hx, tx_, mv), y = lerp(hy, ty, mv);
        if (pb) { y = lerp(y, 296, done); x = lerp(x, 424 - k * 31, done); ball(c, x, y, 15, done > 0.5 ? '#7a7f87' : B, done > 0.5 ? 'Pb' : 'Pb²⁺'); } else { y = lerp(y, 60 + (n % 4) * 18 - 14 * Math.sin(t + n), done); x = lerp(x, 158 + (n % 2) * 18 + Math.floor(n / 4) * 0, done); ball(c, x, y, 12, done > 0.5 ? '#9b4a1c' : O, done > 0.5 ? 'Br' : 'Br⁻'); }
      }
      if (s >= 2) for (let k = 0; k < 5; k++) { const u = ((t * 0.25 + k / 5) % 1) * 310; const q = u < 42 ? [207, 70 - u] : u < 268 ? [207 + u - 42, 28] : [433, 28 + u - 268]; dot(c, q[0], q[1], 6, '#ffd23f', K, 1.5); }
      if (s >= 2) tx(c, 'elektron|electrons', 320, 60, { b: 0 });
    },
  };
  A.collision = {
    t: 'Teori perlanggaran: A₂ + B₂ → 2AB|Collision theory: A₂ + B₂ → 2AB', b: 7, scale: 'Molekul A₂ dan B₂ ialah contoh umum. Tidak mengikut skala.|A₂ and B₂ are general examples. Not to scale.',
    steps: [[4, 'Tenaga tidak mencukupi: tenaga kurang daripada tenaga pengaktifan, molekul melantun. Tiada tindak balas.|Not enough energy: below the activation energy, the molecules bounce. No reaction.'], [4, 'Orientasi salah: tenaga mencukupi tetapi atom yang perlu bertindak balas tidak bertemu.|Wrong orientation: enough energy, but the atoms that must react do not meet.'], [5, 'Perlanggaran berkesan: tenaga mencukupi dan orientasi betul. Ikatan lama putus, ikatan baharu terbentuk.|Effective collision: enough energy and the correct orientation. Old bonds break, new bonds form.'], [6, 'Suhu lebih tinggi: zarah bergerak lebih laju, perlanggaran berkesan lebih kerap, kadar tindak balas meningkat.|Higher temperature: particles move faster, effective collisions are more frequent, the rate increases.']],
    draw(c, s, p, t) {
      const mol = (x, y, a, f1, f2, l1, l2) => { const dx = 17 * Math.cos(a), dy = 17 * Math.sin(a); line(c, [[x - dx, y - dy], [x + dx, y + dy]], 7); ball(c, x - dx, y - dy, 19, f1, l1); ball(c, x + dx, y + dy, 19, f2, l2); };
      if (s < 3) {
        const sp = s === 0 ? 0.75 : 1, q = p * 2, gap = s === 1 ? 38 : 22, hit = q > 1; const V = Math.PI / 2;
        if (s < 2) { const d = hit ? lerp(gap, 200, (q - 1) * sp) : lerp(220, gap, Math.pow(q, 1 / sp)); mol(320 - d, 165, s === 1 ? 0 : V, O, O, 'A', 'A'); mol(320 + d, 165, s === 1 ? 0 : V, B, B, 'B', 'B'); if (Math.abs(q - 1) < 0.18) { dot(c, 320, 165, 58, null, M, 3); } } else if (p < 0.4) { const d = lerp(230, 22, p / 0.4); mol(320 - d, 165, V, O, O, 'A', 'A'); mol(320 + d, 165, V, B, B, 'B', 'B'); } else if (p < 0.6) { dot(c, 320, 165, 62 + 40 * (p - 0.4), '#ffe9a8', '#f2a900', 4); mol(298, 165, V, O, O, 'A', 'A'); mol(342, 165, V, B, B, 'B', 'B'); } else { const d = lerp(24, 125, (p - 0.6) / 0.4); mol(320, 165 - d, 0, O, B, 'A', 'B'); mol(320, 165 + d, 0, O, B, 'A', 'B'); }
        tx(c, ['Tenaga < Eₐ|Energy < Eₐ', 'Orientasi salah|Wrong orientation', 'Tenaga ≥ Eₐ, orientasi betul|Energy ≥ Eₐ, correct orientation'][s], 320, 22, { c: s === 2 ? G : P, s: 1.15 });
      } else [0, 1].forEach((k) => {
        const x0 = 20 + k * 310, v = k ? 1.7 : 0.6; c.fillStyle = k ? '#fdeadd' : '#dff0fa'; c.fillRect(x0, 45, 290, 250); tx(c, k ? 'Suhu tinggi|High temperature' : 'Suhu rendah|Low temperature', x0 + 145, 24, { c: k ? O : B, s: 1.1 }); const made = Math.floor(p * (k ? 6.9 : 2.2));
        for (let i = 0; i < 10; i++) { const x = x0 + 25 + 240 * tri(rnd(i + k * 30) * 2 + v * 0.3 * t * (i % 2 ? 1 : -1)), y = 70 + 200 * tri(rnd(i + 50 + k * 9) * 2 + v * 0.26 * t), ab = i < made, dx = 9 * Math.cos(t * v + i), dy = 9 * Math.sin(t * v + i); const f1 = ab ? O : i % 2 ? O : B, f2 = ab ? B : f1; dot(c, x - dx, y - dy, 11, f1); dot(c, x + dx, y + dy, 11, f2); }
        tx(c, `${T('Hasil AB|Product AB')}: ${made}`, x0 + 145, 318);
      });
    },
  };
  A.titration = {
    t: 'Pentitratan: HCl ke dalam NaOH|Titration: HCl into NaOH', b: 6, scale: 'Setiap bulatan mewakili ion yang sangat banyak. Tidak mengikut skala. Ion Na⁺ dan Cl⁻ ditinggalkan supaya mudah dilihat.|Each circle stands for a huge number of ions. Not to scale. Na⁺ and Cl⁻ ions are left out for clarity.',
    steps: [[4, 'Kelalang mengandungi natrium hidroksida dan fenolftalein. Ion OH⁻ menjadikan larutan merah jambu.|The flask holds sodium hydroxide and phenolphthalein. OH⁻ ions make the solution pink.'], [6, 'Asid ditambah: setiap ion H⁺ bergabung dengan satu ion OH⁻ membentuk air. H⁺ + OH⁻ → H₂O|Acid is added: each H⁺ ion combines with one OH⁻ ion to form water. H⁺ + OH⁻ → H₂O'], [4, 'Takat akhir: semua OH⁻ telah dineutralkan. Merah jambu baru sahaja hilang. Berhenti dan baca buret.|End point: all OH⁻ has been neutralised. The pink has just disappeared. Stop and read the burette.'], [4, 'Jika asid terlebih, ion H⁺ berlebihan dan bacaan terlalu besar. Ulang pentitratan.|If too much acid is added, H⁺ is in excess and the reading is too large. Repeat the titration.']],
    draw(c, s, p, t) {
      const N = 8, used = s === 0 ? 0 : s === 1 ? Math.min(N, p * N * 1.02) : N, ex = s === 3 ? p * 3 : 0, lvl = 30 + (used + ex) * 7;
      c.fillStyle = '#e8f4fb'; c.fillRect(296, lvl, 24, 150 - lvl); line(c, [[296, 6], [296, 150], [304, 162], [304, 172]], 2.5); line(c, [[320, 6], [320, 150], [312, 162], [312, 172]], 2.5); for (let i = 0; i < 12; i++) line(c, [[312, 24 + i * 10], [320, 24 + i * 10]], 1.2); line(c, [[288, 158], [328, 158]], 5, B);
      const pink = s < 1 ? 1 : s === 1 ? (used < N - 0.05 ? 1 - 0.45 * p : 0.12) : 0;
      c.beginPath(); c.moveTo(262, 240); c.lineTo(354, 240); c.lineTo(408, 322); c.lineTo(208, 322); c.closePath(); c.fillStyle = `rgba(232,62,140,${0.04 + pink * 0.5})`; c.fill(); line(c, [[284, 182], [284, 206], [206, 324], [410, 324], [332, 206], [332, 182]], 3.5);
      if ((s === 1 && used < N) || s === 3) { const f = (t * 1.6) % 1; dot(c, 308, 176 + f * 62, 4.5, B); }
      for (let i = 0; i < N; i++) { const x = 238 + (i % 4) * 46 + 5 * Math.sin(t * 2 + i), y = 266 + Math.floor(i / 4) * 33 + 3 * Math.cos(t * 2 + i); const d = cl(used - i); if (d > 0 && d < 1) dot(c, lerp(308, x + 14, d), lerp(240, y, d), 10, O); ball(c, x, y, 13, d >= 1 ? '#7fb7d6' : P, d >= 1 ? 'H₂O' : 'OH⁻'); }
      for (let i = 0; i < Math.floor(ex); i++) ball(c, 262 + i * 46, 250, 11, O, 'H⁺');
      tx(c, 'Buret: HCl|Burette: HCl', 282, 60, { a: 'right' }); tx(c, 'Kelalang: NaOH|Flask: NaOH', 425, 230, { a: 'left' }); tx(c, `OH⁻: ${Math.max(0, N - Math.floor(used + 0.001))}`, 510, 270, { c: P, s: 1.2 }); tx(c, `H₂O: ${Math.floor(used + 0.001)}`, 510, 300, { c: B, s: 1.2 });
      if (s === 2) tx(c, 'TAKAT AKHIR|END POINT', 480, 110, { c: G, s: 1.3 }); if (s === 3) tx(c, 'Terlebih asid|Too much acid', 480, 110, { c: O, s: 1.2 });
    },
  };
  A.polymer = {
    t: 'Pempolimeran penambahan etena|Addition polymerisation of ethene', b: 12, scale: 'Hanya 5 monomer ditunjukkan. Rantai sebenar mengandungi beribu-ribu monomer. Tidak mengikut skala.|Only 5 monomers are shown. A real chain has thousands. Not to scale.',
    steps: [[4, 'Monomer etena, C₂H₄, mempunyai ikatan ganda dua C=C.|Ethene monomers, C₂H₄, have a C=C double bond.'], [4, 'Pada suhu dan tekanan tinggi, satu ikatan dalam setiap C=C terbuka.|At high temperature and pressure, one bond in each C=C opens.'], [5, 'Monomer bercantum satu demi satu melalui ikatan tunggal baharu.|The monomers join one after another through new single bonds.'], [4, 'Politena terbentuk. Tiada molekul kecil disingkirkan, jadi ini pempolimeran penambahan.|Polythene forms. No small molecule is removed, so this is addition polymerisation.']],
    draw(c, s, p, t) {
      for (let i = 0; i < 5; i++) {
        const jo = s < 2 ? 0 : s === 2 ? ez(p * 5 - i) : 1, fx = 85 + i * 118, jx = 128 + i * 96, x = lerp(fx, jx, jo), y = lerp(110 + (i % 2) * 110 + (s < 2 ? 5 * Math.sin(t * 2 + i) : 0), 165, jo), op = s === 0 ? 0 : s === 1 ? ez(p * 1.5 - i * 0.1) : 1;
        line(c, [[x - 24, y + 3 * (1 - op)], [x + 24, y + 3 * (1 - op)]], 3.5); if (op < 1) { c.globalAlpha = 1 - op; line(c, [[x - 24, y - 6], [x + 24, y - 6]], 3.5, O); c.globalAlpha = 1; } if (op > 0) { line(c, [[x - 24, y], [x - 24 - 24 * op, y]], 3.5, O); line(c, [[x + 24, y], [x + 24 + 24 * op, y]], 3.5, O); }
        [-24, 24].forEach((d) => { line(c, [[x + d, y], [x + d, y - 42]], 3); line(c, [[x + d, y], [x + d, y + 42]], 3); ball(c, x + d, y - 44, 11, B, 'H'); ball(c, x + d, y + 44, 11, B, 'H'); ball(c, x + d, y, 16, P, 'C'); });
      }
      if (s === 3) { line(c, [[86, 90], [76, 90], [76, 240], [86, 240]], 4); line(c, [[554, 90], [564, 90], [564, 240], [554, 240]], 4); tx(c, 'Politena|Polythene', 320, 290, { s: 1.4, c: P }); } else tx(c, ['ikatan ganda dua C=C|C=C double bond', 'ikatan terbuka|the bond opens', 'rantai memanjang|the chain grows'][s], 320, 312, { c: O });
    },
  };

  window.ANIMS = A;
  window.animHtml = (id) => { const a = A[id]; if (!a) return ''; return `<figure class="anim" data-anim="${id}"><figcaption class="an-t">${T(a.t)}</figcaption><canvas width="${W}" height="${H}" role="img" aria-label="${T(a.t)}"></canvas><div class="an-steps" role="group" aria-label="${T('Langkah|Steps')}">${a.steps.map((_, i) => `<button data-s="${i}" aria-label="${T('Langkah|Step')} ${i + 1}">${i + 1}</button>`).join('')}</div><p class="an-cap" aria-live="polite"></p><div class="an-ctl"><button class="btn sm primary" data-p></button><button class="btn sm" data-r>${T('Ulang|Replay')}</button><input type="range" min="0" max="1000" value="0" aria-label="${T('Bar masa|Timeline')}"></div><p class="fine">${T(a.scale)}</p></figure>`; };
  /** satu bingkai animasi pada kanvas W × H: langkah s, kemajuan p (0..1) */
  window.animBingkai = (cv, id, s, p) => { const a = A[id], c = cv.getContext('2d'); if (cv.width !== W * 2) { cv.width = W * 2; cv.height = H * 2; } FS = 17; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); a.draw(c, s, p, a.steps.slice(0, s).reduce((x, y) => x + y[0], 0) + a.steps[s][0] * p); };
  let live = [];
  window.stopAnims = () => { live.forEach((x) => x.stop()); live = []; };
  window.mountAnims = (root) => root.querySelectorAll('.anim').forEach((el) => {
    const a = A[el.dataset.anim], cv = el.querySelector('canvas'), c = cv.getContext('2d'), total = a.steps.reduce((x, y) => x + y[0], 0), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let t = 0, on = false, raf = 0, last = 0, shown = -1; const cap = el.querySelector('.an-cap'), pb = el.querySelector('[data-p]'), sl = el.querySelector('input'), bs = [...el.querySelectorAll('[data-s]')];
    const starts = a.steps.reduce((r, x) => [...r, r[r.length - 1] + x[0]], [0]);
    const paint = () => {
      const w = cv.clientWidth || W, d = Math.min(3, window.devicePixelRatio || 1), k = w * d / W; if (cv.width !== Math.round(w * d)) { cv.width = Math.round(w * d); cv.height = Math.round(w * d * H / W); }
      FS = w < 430 ? 21 : 15; c.setTransform(k, 0, 0, k, 0, 0); c.clearRect(0, 0, W, H); let s = 0; while (s < a.steps.length - 1 && t >= starts[s + 1]) s++; a.draw(c, s, cl((t - starts[s]) / a.steps[s][0]), t);
      if (s !== shown) { shown = s; cap.innerHTML = `<b>${s + 1}.</b> ${T(a.steps[s][1])}`; bs.forEach((b, i) => b.classList.toggle('on', i === s)); } sl.value = t / total * 1000; pb.textContent = on ? T('Jeda|Pause') : T('Main|Play');
    };
    const loop = (n) => { if (!on) return; t = Math.min(total, t + Math.min(0.1, (n - last) / 1000)); last = n; if (t >= total) on = false; paint(); if (on) raf = requestAnimationFrame(loop); };
    const play = () => { if (t >= total) t = 0; on = true; last = performance.now(); raf = requestAnimationFrame(loop); paint(); }; const stop = () => { on = false; cancelAnimationFrame(raf); };
    // Mod gerakan kurang: butang langkah memaparkan gambar akhir setiap langkah tanpa bergerak
    pb.onclick = () => { if (on) { stop(); paint(); } else play(); }; el.querySelector('[data-r]').onclick = () => { stop(); t = 0; play(); };
    bs.forEach((b, i) => { b.onclick = () => { stop(); t = calm ? starts[i] + a.steps[i][0] * 0.85 : starts[i]; if (calm) paint(); else play(); }; }); sl.oninput = () => { stop(); t = sl.value / 1000 * total; paint(); };
    t = calm ? a.steps[0][0] * 0.85 : 0.01; paint(); const ro = new ResizeObserver(paint); ro.observe(cv); if (document.fonts) document.fonts.ready.then(paint); live.push({ stop: () => { stop(); ro.disconnect(); }, seek: (s, p) => { stop(); t = starts[s] + a.steps[s][0] * p; paint(); } }); el._a = live[live.length - 1];
  });
})();
