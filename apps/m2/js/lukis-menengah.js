/* Lukisan untuk video Matematik menengah (53 bab, Tingkatan 1 hingga 5). Perlu js/lukis-mate.js.
   RJ['<bab>'][i] ialah lukisan bagi ayat ke-i dalam js/isi-m2.js: arahan LUKIS ('tulis a;b') atau fungsi yang memulangkan isi SVG 400 x 230. */
(function () {
  const R = window.RAJAH.R, { G, W, g, K, P, C, E, panah } = R, T = R.T, { t, tt, kaki, pec, baris, n1, M, BR, HJ } = LUKIS.alat;
  const KL = '#9aa3b5', rad = (d) => (d * Math.PI) / 180;
  const ln = (x, y, a, b, c = G, w = 3, d) => P(`M${n1(x)} ${n1(y)}L${n1(a)} ${n1(b)}`, 'none', c, w, d ? 'stroke-dasharray="7 5"' : '');
  const pg = (l, f = 'none', c = G, w = 3) => P(`M${l.map(([x, y]) => `${n1(x)} ${n1(y)}`).join('L')}Z`, f, c, w);
  const el = (x, y, a, b, f = 'none', c = G, w = 2.6, o = '') => `<ellipse cx="${n1(x)}" cy="${n1(y)}" rx="${a}" ry="${b}" fill="${f}" stroke="${c}" stroke-width="${w}" ${o}/>`;
  const pt = (x, y, s, dx = 0, dy = -12, c = M, a = 'middle') => C(x, y, 5.5, c, c) + (s ? t(x + dx, y + dy, s, 17, c, a) : '');
  /** lengkok sudut berpusat (x,y) dari a1 ke a2 darjah (lawan arah jam), dengan label */
  const sd = (x, y, r, a1, a2, s, c = M, z = 17, f = '#ffe3df') => { const p = (a, q = r) => `${n1(x + q * Math.cos(rad(a)))} ${n1(y - q * Math.sin(rad(a)))}`, m = rad((a1 + a2) / 2), q = r + (s && s.length > 2 ? 23 : 15); return P(`M${n1(x)} ${n1(y)}L${p(a1)}A${r} ${r} 0 ${a2 - a1 > 180 ? 1 : 0} 0 ${p(a2)}Z`, f, c, 2) + (s ? t(x + q * Math.cos(m), y - q * Math.sin(m) + 6, s, z, c) : ''); };
  const tegak = (x, y, a, b, s = 14, c = M) => P(`M${n1(x + s * Math.cos(rad(a)))} ${n1(y - s * Math.sin(rad(a)))}l${n1(s * Math.cos(rad(b)))} ${n1(-s * Math.sin(rad(b)))}l${n1(-s * Math.cos(rad(a)))} ${n1(s * Math.sin(rad(a)))}`, 'none', c, 2.2);
  const poli = (n, x, y, r, a = -90) => [...Array(n)].map((_, i) => [x + r * Math.cos(rad(a + (i * 360) / n)), y + r * Math.sin(rad(a + (i * 360) / n))]);
  /** satah: x [min,maks], y [min,maks], kotak [x,y,l,t], sela grid, label paksi; f(X, Y) memulangkan isi */
  const graf = (o, f) => { const [a, b] = o.x, [c, d] = o.y, [kx, ky, w, h] = o.k || [70, 12, 260, 186], X = (v) => kx + ((v - a) / (b - a)) * w, Y = (v) => ky + h - ((v - c) / (d - c)) * h, ox = X(Math.max(a, Math.min(b, 0))), oy = Y(Math.max(c, Math.min(d, 0))); let q = ''; const gx = o.gx ?? 1, gy = o.gy ?? 1; if (gx > 0) for (let v = Math.ceil(a / gx) * gx; v <= b + 1e-9; v += gx) { q += ln(X(v), ky, X(v), ky + h, '#dfe3ec', 1); if (o.nx && Math.abs(v) > 1e-9) q += T(X(v), oy + 17, String(+v.toFixed(2)).replace('-', '−'), 14); } if (gy > 0) for (let v = Math.ceil(c / gy) * gy; v <= d + 1e-9; v += gy) { q += ln(kx, Y(v), kx + w, Y(v), '#dfe3ec', 1); if (o.ny && Math.abs(v) > 1e-9) q += T(ox - 7, Y(v) + 5, String(+v.toFixed(2)).replace('-', '−'), 14, G, 'end'); }
    return g(0, q, panah(kx, oy, kx + w + 14, oy, G, 2.4), panah(ox, ky + h, ox, ky - 10, G, 2.4), t(kx + w + 18, oy + 6, (o.l || ['x'])[0], 16, G, 'start'), t(ox + 12, ky + 2, (o.l || ['x', 'y'])[1] ?? 'y', 16, G, 'start')) + f(X, Y); };
  const lk = (X, Y, f, a, b, c = M, w = 3.4, n = 60, d) => { let s = ''; for (let i = 0; i <= n; i++) { const x = a + ((b - a) * i) / n; s += `${i ? 'L' : 'M'}${n1(X(x))} ${n1(Y(f(x)))}`; } return P(s, 'none', c, w, d ? 'stroke-dasharray="8 6"' : ''); };
  /** garis nombor ketaksamaan */
  const taks = (y, v, buka, s, a = 0, h = 6) => { const X = (q) => 40 + ((q - a) / h) * 320; let o = ln(24, y, 376, y, G, 3); for (let i = 0; i <= h; i++) o += ln(X(i), y - 7, X(i), y + 7, G, 2) + T(X(i), y + 26, String(a + i).replace('-', '−'), 16); return g(0, o) + g(0.35, panah(X(v - a + a), y - 20, 380, y - 20, M, 5), ln(X(v), y - 20, X(v), y, M, 2), C(X(v), y, 8, buka ? '#fff' : M, M, 3)) + t(200, y - 38, s, 21, M); };
  const kad = (l, nota) => { const n = l.length, w = (392 - 12 * (n - 1)) / n; return l.map(([e, a, b], i) => { const x = 4 + i * (w + 12); return g(i / (n + 1), K(x, 12, w, nota ? 160 : 200, W[i % 7], 14), E(x + w / 2, 56, e, Math.min(50, w * 0.55)), tt(x + w / 2, b ? 108 : 128, a, w - 8, n > 3 ? 14.5 : 17), b ? tt(x + w / 2, 144, b, w - 8, 15, '#3d4a66') : ''); }).join('') + kaki(nota); };
  const F = LUKIS.alat.F, L = LUKIS.alat.L;
  /** set Venn: kawasan ialah senarai 'A','B','AB','L' yang diwarnakan */
  const venn = (k, nota, tiga) => { const id = 'vn' + Math.round(Math.random() * 1e9), w = '#ffb347', ka = `<clipPath id="${id}"><circle cx="156" cy="92" r="62"/></clipPath>`, A = (f) => C(156, 92, 62, f, 'none', 0), B = (f) => C(244, 92, 62, f, 'none', 0); return `<defs>${ka}</defs>` + K(60, 10, 280, 164, '#fff', 4) + T(76, 32, 'ξ', 19) + g(0.35, k.includes('L') ? `<rect x="61" y="11" width="278" height="162" rx="4" fill="${w}"/>` + T(76, 32, 'ξ', 19) + A(k.includes('A') ? w : '#fff') + B(k.includes('B') ? w : '#fff') : '', k.includes('A') ? A(w) : '', k.includes('B') ? B(w) : '', k.includes('AB') ? `<g clip-path="url(#${id})">${B(w)}</g>` : k.includes('A') || k.includes('B') ? `<g clip-path="url(#${id})">${B('#fff')}</g>` : '') + C(156, 92, 62, 'none', G, 3) + C(244, 92, 62, 'none', G, 3) + T(112, 96, 'A', 22) + T(288, 96, 'B', 22) + (tiga || '') + kaki(nota); };
  const nod = (x, y, s, f = W[3]) => C(x, y, 17, f, G, 2.4) + (s ? T(x, y + 6, s, 17) : '');
  const kereta = (x, y, z = 40) => E(x, y, '🚗', z);
  const mat = (x, y, l, z = 26, c = G) => { const b = l.length, w = 40, h = 36, L0 = l[0].length * w; return P(`M${x + 9} ${y}H${x}V${y + b * h}H${x + 9}M${x + L0 + 7} ${y}H${x + L0 + 16}V${y + b * h}H${x + L0 + 7}`, 'none', c, 3) + l.map((r, i) => r.map((v, j) => T(x + 8 + (j + 0.5) * w, y + i * h + 27, String(v).replace('-', '−'), z, c)).join('')).join(''); };

  const SEGI = (s = {}) => { const A = [50, 152], B = [270, 152], D = [270, 22]; return g(0, pg([A, B, D], '#fff'), tegak(270, 152, 90, 180, 16), sd(50, 152, 44, 0, 30.6, 'θ', BR, 20)) + g(0.25, ln(...B, ...D, s.b || G, 6), t(279, 94, 'bertentangan~opposite', 16, s.b || G, 'start')) + g(0.4, ln(...A, ...B, s.s || G, 6), t(165, 176, 'bersebelahan~adjacent', 16, s.s || G)) + g(0.55, ln(...A, ...D, s.h || G, 6), t(146, 76, 'hipotenus~hypotenuse', 16, s.h || G, 'end')); };
  const BUL = (f) => g(0, C(200, 108, 90, '#fff', G, 3), C(200, 108, 4, G)) + f((a, r = 90) => [200 + r * Math.cos(rad(a)), 108 - r * Math.sin(rad(a))]);

  const lurus = (a) => { const k = (a * Math.PI) / 180, x = 200 + 120 * Math.cos(k), y = 140 - 120 * Math.sin(k); return g(0, P(`M200 140H252A52 52 0 0 0 ${n1(200 + 52 * Math.cos(k))} ${n1(140 - 52 * Math.sin(k))}Z`, W[0], G, 2), P(`M20 140H380M200 140L${n1(x)} ${n1(y)}`, 'none', G, 4), T(262, 96, `${a}°`, 26, BR)) + g(0.35, P(`M200 140L${n1(200 + 40 * Math.cos(k))} ${n1(140 - 40 * Math.sin(k))}A40 40 0 0 0 160 140Z`, '#ffe3df', M, 2), T(128, 118, '?', 30, M)) + kaki(`180° − ${a}° = ${180 - a}°`, 0.65); };
  const RJ = {
    '1-c1': [
      () => F.garis('-4', '4', '1', '-3=negatif~negative,0=sifar~zero,3=positif~positive'),
      () => F.garis('-4', '4', '1', '-3=−3,3=3', '', '−3 < 3') + g(0.5, panah(70, 60, 330, 60, M, 5), t(200, 46, 'semakin besar~getting bigger', 18, M)),
      'garis 0;8;1;5=5;5>7=+ 2;5 − (−2) = 5 + 2 = 7',
      'tulis (−3) × (−4);*= 12;(−) × (−) = (+)',
      () => kad([['½', '1/2', ''], ['−¾', '−0.75', ''], ['4', '4/1', '']], 'nisbah = integer ÷ integer (bukan 0)~rational = integer ÷ integer (not 0)'),
    ],
    '1-c2': [
      () => F.faktor('12') + kaki('Faktor 12     Gandaan: 12, 24, 36, …~Factors of 12     Multiples: 12, 24, 36, …'),
      'perdana 30;2, 3, 5, 7, 11, 13, 17, 19, 23, 29',
      () => { const N = (x, y, s, p) => C(x, y, 21, p ? '#ffc24d' : W[3], p ? M : G, 2.4) + T(x, y + 7, s, 20, p ? M : G); return g(0, N(200, 30, 12)) + g(0.25, ln(188, 48, 152, 76), ln(212, 48, 248, 76), N(140, 92, 2, 1), N(260, 92, 6)) + g(0.5, ln(248, 110, 212, 136), ln(272, 110, 308, 136), N(200, 152, 2, 1), N(320, 152, 3, 1)) + kaki('12 = 2 × 2 × 3'); },
      () => F.kumpul('6', '5', '🍎', 'FSTB(12, 18) = 6 kumpulan: 2 🍎 + 3 🍏~HCF(12, 18) = 6 groups: 2 🍎 + 3 🍏').replace(/🍎(?=<\/text>)/g, (() => { let i = 0; return () => (i++ % 5 < 2 ? '🍎' : '🍏'); })()),
      'senarai 🚌 4=4,8,12*,16,20/🚍 6=6,12*,18,24;GSTK = 12 minit~LCM = 12 minutes',
    ],
    '1-c3': [
      'petak 5;5;luas;cm;5 × 5 = 5² = 25',
      () => g(0, K(50, 60, 90, 80, W[0], 12), T(95, 112, 5, 40), K(260, 60, 90, 80, W[3], 12), T(305, 112, 25, 40)) + g(0.3, P('M150 74Q200 34 250 74', 'none', M, 4), t(200, 40, 'kuasa dua~square', 18, M)) + g(0.6, P('M250 130Q200 172 150 130', 'none', BR, 4), t(200, 176, 'punca kuasa dua~square root', 18, BR)) + kaki('5² = 25     √25 = 5'),
      'isipadu 2;2;2;cm;2 × 2 × 2 = 2³ = 8',
      'tulis (−2)³;(−2) × (−2) × (−2);4 × (−2);*= −8',
      () => F.garis('5', '6', '0.1', '5=√25,6=√36,5.5=√30') + kaki('5 < √30 < 6'),
    ],
    '1-c4': ['nisbah 2;3;🍎;🍏;2 : 3', 'jadual 2 : 3,4 : 6,6 : 9,8 : 12/× 1,× 2,× 3,× 4;semua sama nisbah~all the same ratio', () => kereta(80, 70, 64) + g(0.3, panah(130, 74, 330, 74, M, 4), t(230, 54, '90 km dalam 1 jam~90 km in 1 hour', 18, M)) + kaki('kadar = 90 km/jam~rate = 90 km/h'), 'tulis 2/3 = 4/6;*2 × 6 = 3 × 4', 'tulis 3 🖊️ = RM6;1 🖊️ = RM2;*5 🖊️ = RM10'],
    '1-c5': [
      () => g(0, K(140, 50, 120, 96, W[0], 14), T(200, 118, 'x', 62, M)) + kaki('x = nombor yang belum diketahui~x = a number we do not know yet'),
      'banding 🟢=2x, 5x;🔴=2x, 5y;⚖️;serupa          tidak serupa~like          unlike',
      () => [...Array(7)].map((_, i) => g(i < 2 ? 0 : 0.35, K(20 + i * 52 + (i > 1 ? 6 : 0), 64, 46, 52, i < 2 ? W[0] : W[1], 8), T(43 + i * 52 + (i > 1 ? 6 : 0), 99, 'x', 28))).join('') + kaki('2x + 5x = 7x'),
      'tulis 3a × 2b;3 × 2 × a × b;*6ab', 'tulis x = 4;2x + 1 = 2(4) + 1;*= 9'],
    '1-c6': ['tulis 2x + 3 = 11;x¹',
      () => g(0, P('M200 176L176 200H224ZM200 176V60M80 60H320', 'none', G, 5), P('M80 60L50 118H110ZM320 60L290 118H350Z', W[3], G, 3), t(80, 142, '2x + 3', 24), t(320, 142, '11', 24)) + g(0.5, t(80, 44, '− 3', 24, M), t(320, 44, '− 3', 24, M)),
      'tulis 2x + 3 = 11;2x = 8;*x = 4',
      'tulis x + y = 5;x − y = 1;2x = 6;*x = 3, y = 2', 'tulis x = 4;2(4) + 3;*= 11 ✔'],
    '1-c7': [() => taks(110, 3, 1, 'x > 3'), () => taks(66, 3, 1, '') + taks(168, 3, 0, '') + t(80, 30, '○  x > 3', 19, M) + t(80, 134, '●  x ≥ 3', 19, M), 'tulis x + 2 > 5;x > 5 − 2;*x > 3', 'tulis −x > 2;× (−1);*x < −2'],
    '1-c8': [
      () => lurus(110),
      () => g(0, sd(200, 100, 40, 20, 140, '120°', BR), sd(200, 100, 40, 140, 250, '110°', HJ, 17, '#e2f5e8'), sd(200, 100, 40, 250, 380, '130°', M), [20, 140, 250].map((a) => ln(200, 100, 200 + 92 * Math.cos(rad(a)), 100 - 92 * Math.sin(rad(a)), G, 4)).join('')) + kaki('120° + 110° + 130° = 360°'),
      () => g(0, ln(80, 160, 320, 40, G, 4), ln(80, 40, 320, 160, G, 4)) + g(0.35, sd(200, 100, 44, -26.6, 26.6, 'a', M, 20), sd(200, 100, 44, 153.4, 206.6, 'a', M, 20)) + g(0.6, sd(200, 100, 28, 26.6, 153.4, 'b', BR, 20, '#dce9fb'), sd(200, 100, 28, 206.6, 333.4, 'b', BR, 20, '#dce9fb')),
      () => [[100, 'sepadan~corresponding', [[1, 0], [0, 0]]], [300, 'selang-seli~alternate', [[1, 0], [0, 180]]]].map(([x, s, l], i) => g(i * 0.4, ln(x - 86, 70, x + 86, 70, BR, 4), ln(x - 86, 140, x + 86, 140, BR, 4), ln(x - 46, 176, x + 46, 34, G, 4), l.map(([k, a]) => sd(x + (k ? -22.7 : 22.7), k ? 140 : 70, 25, a, a + 57, '', M)).join(''), t(x, 206, s, 18, M))).join(''),
      () => g(0, ln(80, 60, 330, 60, BR, 4), ln(80, 150, 330, 150, BR, 4), ln(160, 180, 236, 30, G, 4)) + g(0.4, sd(220.8, 60, 32, 243, 360, 'a', M, 21), sd(175.2, 150, 32, 0, 63, 'b', HJ, 21, '#e2f5e8')) + kaki('a + b = 180°')],
    '1-c9': [
      () => [3, 4, 5, 6].map((n, i) => g(i / 5, pg(poli(n, 56 + i * 96, 90, 42, n === 4 ? -45 : -90), W[i]), t(56 + i * 96, 160, ['segi tiga~triangle', 'sisi empat~quadrilateral', 'pentagon', 'heksagon~hexagon'][i], 14.5))).join(''),
      () => g(0, pg([[90, 170], [310, 170], [170, 40]], W[1]), sd(90, 170, 30, 0, 58.4, 'a', M, 19), sd(310, 170, 30, 137.1, 180, 'b', M, 19), sd(170, 40, 26, 238.4, 317.1, 'c', M, 19)) + kaki('a + b + c = 180°'),
      () => g(0, pg([[90, 160], [300, 160], [260, 40], [130, 40]], W[3]), ln(90, 160, 260, 40, M, 3, 1)) + g(0.4, t(230, 120, '180°', 22, M), t(150, 82, '180°', 22, M)) + kaki('180° + 180° = 360°'),
      () => g(0, pg([[70, 160], [250, 160], [140, 40]], W[1]), ln(250, 160, 360, 160, G, 3), sd(70, 160, 30, 0, 59.7, 'a', BR, 20), sd(140, 40, 26, 239.7, 312.5, 'b', BR, 20)) + g(0.4, sd(250, 160, 30, 0, 132.5, 'c', M, 22)) + kaki('c = a + b'),
      () => g(0, pg([[120, 170], [280, 170], [200, 30]], W[0]), ln(152, 96, 168, 104, M, 4), ln(248, 96, 232, 104, M, 4), sd(120, 170, 30, 0, 60.3, 'a', M, 20), sd(280, 170, 30, 119.7, 180, 'a', M, 20)) + kaki('dua sisi sama, dua sudut sama~two equal sides, two equal angles')],
    '1-c10': [
      () => g(0, K(30, 40, 140, 90, '#fff', 0, M), t(100, 162, 'perimeter: keliling~perimeter: around', 17, M)) + g(0.4, K(230, 40, 140, 90, W[1], 0, HJ), [1, 2, 3, 4].map((i) => ln(230 + i * 28, 40, 230 + i * 28, 130, HJ, 1)).join(''), ln(230, 70, 370, 70, HJ, 1), ln(230, 100, 370, 100, HJ, 1), t(300, 162, 'luas: di dalam~area: inside', 17, HJ)),
      'segitiga 8;6',
      () => g(0, pg([[90, 150], [260, 150], [320, 50], [150, 50]], W[3])) + g(0.4, ln(150, 50, 150, 150, M, 4, 1), tegak(150, 150, 0, 90, 13), t(164, 106, 'tinggi~height', 17, M, 'start'), t(175, 174, 'tapak~base', 17, BR)) + kaki('luas = tapak × tinggi~area = base × height'),
      () => g(0, pg([[90, 150], [320, 150], [260, 54], [140, 54]], W[4])) + g(0.4, t(200, 44, 'a', 22, BR), t(205, 174, 'b', 22, BR), ln(140, 54, 140, 150, M, 3.4, 1), tegak(140, 150, 0, 90, 13), t(154, 108, 't~h', 22, M, 'start')) + kaki('luas = ½ (a + b) × t~area = ½ (a + b) × h'),
      () => g(0, K(70, 70, 120, 90, W[3], 0), pg([[70, 70], [190, 70], [130, 20]], W[0])) + g(0.4, t(290, 60, '6 × 4 = 24', 22), t(290, 96, '½ × 6 × 2 = 6', 22), t(290, 138, '24 + 6 = 30', 24, M)) + kaki('segi empat + segi tiga~rectangle + triangle')],
    '1-c11': [
      () => g(0, el(200, 96, 130, 76, W[0])) + ['🍎', '🍌', '🍇', '🍊'].map((e, i) => g(0.15 + i * 0.12, E([140, 200, 260, 200][i], [90, 58, 90, 128][i], e, 44))).join('') + kaki('set buah-buahan~a set of fruits'),
      () => g(0, el(200, 92, 130, 72, W[3]), T(84, 40, 'A', 26)) + [2, 4, 6].map((n, i) => g(0.2 + i * 0.12, T(140 + i * 60, 102, n, 32))).join('') + kaki('A = { 2, 4, 6 }     4 ∈ A'),
      () => g(0, el(200, 92, 110, 68, '#fff')) + g(0.4, T(200, 110, '{ }', 48, M)) + kaki('set kosong = ∅~empty set = ∅'),
      () => venn(['A', 'B', 'AB', 'L'], 'ξ = set semesta~ξ = universal set'),
      () => g(0, el(200, 94, 150, 82, W[3]), T(76, 34, 'B', 26), T(300, 100, 9, 26), T(276, 140, 7, 26)) + g(0.35, el(170, 96, 72, 46, W[0]), T(118, 56, 'A', 24, M), T(148, 104, 2, 26), T(192, 104, 4, 26)) + kaki('A ⊂ B')],
    '1-c12': [
      () => kad([['🎨', 'kategori~categorical', 'warna, hobi~colour, hobby'], ['📏', 'numerik~numerical', 'tinggi, umur~height, age']]),
      () => kad([['👧', 'diskret: dikira~discrete: counted', '32 murid~32 pupils'], ['⚖️', 'selanjar: diukur~continuous: measured', '45.6 kg']]),
      () => { const v = [10, 6, 4]; let a = -90; return g(0, ln(24, 160, 190, 160, G, 2.6), ln(24, 20, 24, 160, G, 2.6), v.map((q, i) => K(38 + i * 50, 160 - q * 13, 36, q * 13, W[i], 0)).join(''), t(106, 190, 'banding~compare', 17)) + g(0.4, v.map((q, i) => { const b = a + q * 18, p = (z) => `${n1(300 + 70 * Math.cos(rad(z)))} ${n1(90 + 70 * Math.sin(rad(z)))}`, d = P(`M300 90L${p(a)}A70 70 0 ${q * 18 > 180 ? 1 : 0} 1 ${p(b)}Z`, W[i], G, 2.4); a = b; return d; }).join(''), t(300, 190, 'bahagian~parts of a whole', 17)); },
      () => graf({ x: [0, 5], y: [0, 40], gy: 10, ny: 1, l: ['', ''], k: [60, 14, 290, 156] }, (X, Y) => ['Isn~Mon', 'Sel~Tue', 'Rab~Wed', 'Kha~Thu', 'Jum~Fri'].map((s, i) => t(X(i + 0.5), 190, s, 15)).join('') + g(0.2, P('M' + [28, 31, 34, 30, 26].map((v, i) => `${n1(X(i + 0.5))} ${n1(Y(v))}`).join('L'), 'none', M, 4), [28, 31, 34, 30, 26].map((v, i) => C(X(i + 0.5), Y(v), 5, M, M)).join(''))) + t(200, 220, 'suhu (°C)~temperature (°C)', 17, HJ),
      () => [[110, [30, 120], 'skala mula dari 90~scale starts at 90', M, [90, 100]], [300, [92, 102], 'skala mula dari 0~scale starts at 0', HJ, [0, 100]]].map(([x, v, s, c, n], i) => g(i * 0.4, ln(x - 60, 160, x + 70, 160, G, 2.6), ln(x - 60, 20, x - 60, 160, G, 2.6), T(x - 67, 164, n[0], 15, G, 'end'), T(x - 67, 40, n[1], 15, G, 'end'), v.map((q, k) => K(x - 40 + k * 56, 160 - q, 40, q, W[k * 3], 0)).join(''), t(x, 188, s, 16.5, c))).join('') + kaki('data sama, rupa berbeza~same data, different look')],
    '1-c13': [
      () => g(0, pg([[110, 170], [290, 170], [110, 40]], '#fff'), tegak(110, 170, 0, 90, 18)) + g(0.4, ln(110, 40, 290, 170, M, 6), t(222, 88, 'hipotenus~hypotenuse', 20, M, 'start')) + kaki('bertentangan dengan 90°~opposite the 90° angle'),
      () => g(0, pg([[170, 128], [214, 128], [170, 95]], '#fff'), K(170, 128, 44, 44, W[3], 0), K(137, 95, 33, 33, W[1], 0), pg([[170, 95], [214, 128], [247, 84], [203, 51]], W[0])) + g(0.4, T(153, 118, 'a²', 18), T(192, 157, 'b²', 18), T(209, 96, 'c²', 20, M)) + kaki('c² = a² + b²'),
      () => g(0, pg([[70, 160], [190, 160], [70, 70]], W[0]), tegak(70, 160, 0, 90, 14), T(54, 122, 3, 24), T(130, 184, 4, 24)) + g(0.35, T(144, 106, 5, 28, M)) + g(0.4, t(300, 80, '3² + 4² = 25', 23), t(300, 124, '√25 = 5', 28, M)),
      'tulis a² = c² − b²;13² − 12² = 169 − 144 = 25;*a = √25 = 5',
      'tulis 6² + 8² = 36 + 64 = 100;10² = 100;*sama: ada sudut tegak ✔~*equal: a right angle ✔'],
    '2-c1': [
      () => [...Array(6)].map((_, i) => g(i / 7, i % 2 ? pg(poli(4, 46 + i * 62, 96, 30, -45), W[3]) : pg(poli(3, 46 + i * 62, 100, 32), W[2]))).join('') + kaki('ulang: ▲ ■~repeat: ▲ ■'),
      'pola 3,5,7,9;+2', 'pola 2,4,8,16;× 2', 'jadual n,1,2,3,4/T,3,5,7,9;Tₙ = 2n + 1', 'tulis Tₙ = 2n + 1;n = 10: 2(10) + 1;*= 21'],
    '2-c2': [
      () => g(0, K(80, 40, 120, 90, W[0], 2), K(200, 40, 120, 90, W[1], 2), T(140, 30, 'x', 22), T(260, 30, 3, 22), T(62, 92, 2, 24)) + g(0.4, T(140, 94, '2x', 28), T(260, 94, 6, 28)) + kaki('2(x + 3) = 2x + 6'),
      () => g(0, K(20, 60, 130, 70, W[0], 12), T(85, 105, '2x + 6', 28), K(250, 60, 130, 70, W[1], 12), T(315, 105, '2(x + 3)', 28)) + g(0.4, panah(156, 84, 244, 84, M, 4), t(200, 70, 'faktor~factorise', 14.5, M)) + g(0.6, panah(244, 110, 156, 110, BR, 4), t(200, 136, 'kembang~expand', 14.5, BR)),
      'tulis 6x + 9;6x = 3 × 2x,   9 = 3 × 3;*3(2x + 3)', 'tulis a² − b² = (a + b)(a − b);*x² − 9 = (x + 3)(x − 3)', 'tulis x⁄2 + x⁄3;3x⁄6 + 2x⁄6;*= 5x⁄6'],
    '2-c3': ['tulis v = u + at', 'tulis A = p × l;*A ← perkara rumus~*A ← subject', 'tulis y = x + 5;y − 5 = x;*x = y − 5', 'tulis y = x²;*x = √y', 'tulis x = y − 5;y = 12;*x = 12 − 5 = 7'],
    '2-c4': [
      () => g(0, pg(poli(5, 110, 96, 72), W[0]), pg(poli(6, 290, 96, 72, 0), W[1])) + kaki('semua sisi sama, semua sudut sama~all sides equal, all angles equal'),
      () => { const l = poli(5, 130, 96, 78); return g(0, pg(l, '#fff')) + g(0.3, ln(...l[0], ...l[2], M, 3, 1), ln(...l[0], ...l[3], M, 3, 1)) + g(0.5, t(300, 70, 'n = 5', 24), t(300, 104, '3 segi tiga~3 triangles', 19), t(300, 136, '3 × 180° = 540°', 21, M)) + kaki('(n − 2) × 180°'); },
      () => { const l = poli(5, 200, 100, 62); return g(0, pg(l, W[3])) + l.map((p, i) => { const q = l[(i + 1) % 5], o = l[(i + 4) % 5], a = -Math.atan2(p[1] - o[1], p[0] - o[0]) * 180 / Math.PI, dx = p[0] - o[0], dy = p[1] - o[1]; return g(0.15 + i * 0.1, ln(p[0], p[1], p[0] + dx * 0.55, p[1] + dy * 0.55, KL, 2.4), sd(p[0], p[1], 20, a - 72, a, '', M)); }).join('') + kaki('jumlah sudut peluaran = 360°~sum of exterior angles = 360°'); },
      () => g(0, pg(poli(6, 110, 96, 66, 0), W[1]), ln(176, 96, 176, 96), t(110, 104, 'n = 6', 24)) + g(0.4, baris(290, 86, '360° ÷ 6', 28), T(290, 128, '= 60°', 32, M)) + kaki('sudut peluaran = 360° ÷ n~exterior angle = 360° ÷ n'),
      () => g(0, ln(40, 150, 360, 150, G, 4), ln(200, 150, 130, 40, G, 4)) + g(0.3, sd(200, 150, 38, 0, 122.5, 'pedalaman~interior', BR, 16, '#dce9fb')) + g(0.5, sd(200, 150, 48, 122.5, 180, '', M), t(98, 124, 'peluaran~exterior', 16, M)) + kaki('pedalaman + peluaran = 180°~interior + exterior = 180°')],
    '2-c5': [
      () => BUL((p) => g(0.3, ln(200, 108, ...p(50), M, 4), t(218, 60, 'j~r', 24, M, 'end')) + g(0.5, ln(...p(180), ...p(0), BR, 4), t(150, 132, 'd', 24, BR))) + t(342, 60, 'd = 2j~d = 2r', 22, HJ),
      () => g(0, C(80, 90, 56, W[3], G, 3), ln(24, 90, 136, 90, BR, 4), T(80, 82, 'd', 20, BR)) + g(0.4, ln(170, 90, 170 + 176, 90, M, 5), [0, 1, 2, 3].map((i) => ln(170 + i * 56, 80, 170 + i * 56, 100, G, 2)).join(''), t(258, 72, 'lilitan ≈ 3.14 × d~circumference ≈ 3.14 × d', 16, M)) + kaki('π = lilitan ÷ diameter ≈ 3.142~π = circumference ÷ diameter ≈ 3.142'),
      () => g(0, C(120, 100, 72, '#fff', M, 6), ln(120, 100, 192, 100, BR, 4), t(156, 92, '7 cm', 18, BR)) + g(0.4, t(296, 70, '2πj~2πr', 32, M), baris(296, 110, '2 × 22/7 × 7', 22), T(296, 156, '= 44 cm', 28, HJ)),
      () => g(0, C(120, 100, 72, W[0], G, 3), ln(120, 100, 192, 100, BR, 4), t(156, 92, '7 cm', 18, BR)) + g(0.4, t(296, 70, 'πj²~πr²', 32, M), baris(296, 110, '22/7 × 7 × 7', 22), T(296, 156, '= 154 cm²', 28, HJ)),
      () => g(0, C(120, 100, 76, '#fff', G, 2.6)) + g(0.25, sd(120, 100, 76, 0, 80, '', M), T(150, 82, 'θ', 24, M)) + g(0.5, baris(294, 76, 'lengkok⁄2πj = θ⁄360°~arc⁄2πr = θ⁄360°', 21, G, 200), baris(294, 146, 'sektor⁄πj² = θ⁄360°~sector⁄πr² = θ⁄360°', 21, G, 200))],
    '2-c6': [
      () => g(0, pg([[50, 160], [130, 160], [90, 100]], W[0]), P('M90 100L160 50L200 110L130 160', W[3], G, 3), ln(90, 100, 130, 160), t(120, 194, 'prisma~prism', 18)) + g(0.4, P('M230 150H320L350 120L290 30Z', W[1], G, 3), ln(320, 150, 290, 30), t(290, 194, 'piramid~pyramid', 18), pt(290, 30, 'puncak~apex', 44, 4)),
      () => g(0, [[1, 0], [0, 1], [1, 1], [2, 1], [3, 1], [1, 2]].map(([x, y]) => K(20 + x * 48, 22 + y * 48, 48, 48, W[(x + y) % 5], 0)).join('')) + g(0.5, panah(222, 94, 268, 94, M, 5), `<g transform="translate(262 32) scale(1.1)">${P('M22 45H82V105H22Z', W[1])}${P('M22 45L45 22H105L82 45Z', W[0])}${P('M82 45L105 22V82L82 105Z', W[3])}</g>`) + kaki('bentangan → kubus~net → cube'),
      () => [0, 1, 2, 3, 4, 5].map((i) => g(i / 8, K(24 + i * 62, 66, 48, 48, W[i % 5], 2), i ? T(17 + i * 62, 98, '+', 22, M) : '')).join('') + kaki('6 permukaan × 4 cm² = 24 cm²~6 faces × 4 cm² = 24 cm²'),
      () => g(0, pg([[60, 150], [150, 150], [105, 80]], '#ffb347')) + g(0.25, P('M105 80L235 40L280 110L150 150', W[3], G, 3), ln(105, 80, 150, 150)) + g(0.4, t(105, 180, 'luas~area', 18, M), t(238, 146, 'panjang~length', 18, BR)) + kaki('isi padu = luas keratan rentas × panjang~volume = cross-section area × length'),
      () => g(0, P('M110 24L50 150A60 18 0 0 0 170 150Z', W[4], G, 3), P('M50 150A60 18 0 0 1 170 150', 'none', G, 1.6, 'stroke-dasharray="5 4"'), ln(110, 24, 110, 150, M, 2.6, 1), T(122, 100, 't', 20, M)) + g(0.4, baris(284, 92, '1/3 × luas_tapak × t~1/3 × base_area × h'.replace(/_/g, ' '), 21, G, 210)) + kaki('⅓ daripada silinder yang sama tapak dan tinggi~⅓ of a cylinder with the same base and height')],
    '2-c7': [
      () => graf({ x: [-4, 4], y: [-3, 3], nx: 1, ny: 1 }, (X, Y) => g(0.3, ln(X(0), Y(0), X(3), Y(0), M, 5)) + g(0.45, ln(X(3), Y(0), X(3), Y(2), BR, 5)) + g(0.6, pt(X(3), Y(2), '(3, 2)', 0, -12, HJ))),
      () => graf({ x: [0, 8], y: [0, 5], nx: 1, ny: 1 }, (X, Y) => g(0.3, ln(X(2), Y(3), X(7), Y(3), M, 5), pt(X(2), Y(3), '(2, 3)', 0, -14, HJ), pt(X(7), Y(3), '(7, 3)', 0, -14, HJ)) + g(0.6, t(X(4.5), Y(3) + 26, '7 − 2 = 5', 20, M))),
      () => graf({ x: [0, 6], y: [0, 5], k: [40, 14, 200, 170] }, (X, Y) => g(0.25, ln(X(1), Y(1), X(4), Y(1), BR, 4), ln(X(4), Y(1), X(4), Y(5), HJ, 4), T(X(2.5), Y(1) + 20, 3, 19, BR), T(X(4) + 13, Y(3) + 6, 4, 19, HJ)) + g(0.45, ln(X(1), Y(1), X(4), Y(5), M, 5), pt(X(1), Y(1)), pt(X(4), Y(5))) + g(0.6, baris(326, 80, '√(3² + 4²)', 23, G, 140), T(326, 118, '= √25', 23), T(326, 156, '= 5', 28, M))),
      () => graf({ x: [0, 8], y: [0, 6], nx: 2, gx: 1, k: [40, 14, 210, 170] }, (X, Y) => g(0.25, ln(X(1), Y(1), X(7), Y(5), G, 4), pt(X(1), Y(1), 'A (1, 1)', 38, 6, BR), pt(X(7), Y(5), 'B (7, 5)', -20, -10, BR)) + g(0.5, pt(X(4), Y(3), 'M (4, 3)', 44, 14, M)) + g(0.65, pec(334, 80, '1 + 7', '2', 20, M), T(378, 87, '= 4', 19, M), pec(334, 144, '1 + 5', '2', 20, M), T(378, 151, '= 3', 19, M)))],
    '2-c8': [
      () => g(0, K(140, 50, 120, 90, W[4], 14), E(200, 78, '⚙️', 34), t(200, 126, '× 2 + 1', 20)) + g(0.25, T(56, 106, 3, 42, BR), panah(84, 94, 134, 94, BR, 4), t(56, 140, 'input', 18, BR)) + g(0.55, panah(266, 94, 316, 94, M, 4), T(346, 106, 7, 42, M), t(346, 140, 'output', 18, M)) + kaki('satu input, satu output sahaja~one input, only one output'),
      () => F.jadual('x,0,1,2,3/y,1,3,5,7').replace(/<rect/g, '<rect') .replace(/translate/g, 'translate') + kaki('jadual → titik → garis~table → points → line'),
      () => graf({ x: [-1, 4], y: [-1, 8], gy: 2, ny: 1, nx: 1 }, (X, Y) => g(0.3, [0, 1, 2, 3].map((x) => pt(X(x), Y(2 * x + 1))).join('')) + g(0.55, lk(X, Y, (x) => 2 * x + 1, -0.9, 3.4), t(X(3) + 16, Y(3.4), 'y = 2x + 1', 19, M))),
      () => graf({ x: [-3, 3], y: [-1, 9], gy: 2, nx: 1 }, (X, Y) => g(0.4, lk(X, Y, (x) => x * x, -2.95, 2.95), t(X(2) + 18, Y(3), 'y = x²', 20, M, 'start'))),
      () => g(0, ln(40, 70, 360, 70, HJ, 4), [0, 1, 2, 3, 4].map((i) => ln(40 + i * 80, 60, 40 + i * 80, 80, HJ, 3) + T(40 + i * 80, 102, i * 2, 18, HJ)).join(''), T(386, 78, '✔', 22, HJ)) + g(0.4, ln(40, 150, 360, 150, M, 4), [0, 1, 1.6, 3.2, 4].map((k, i) => ln(40 + k * 80, 140, 40 + k * 80, 160, M, 3) + T(40 + k * 80, 182, i * 2, 18, M)).join(''), T(386, 158, '✘', 22, M))],
    '2-c9': [
      () => kereta(70, 70, 56) + g(0.25, panah(110, 74, 350, 74, BR, 4), t(230, 58, '120 km, 2 jam~120 km, 2 hours', 18, BR)) + g(0.5, baris(200, 146, 'laju = 120⁄2 = 60 km/j~speed = 120⁄2 = 60 km/h', 25, M)),
      'tulis laju purata = jumlah_jarak⁄jumlah_masa~average speed = total_distance⁄total_time;*150⁄2.5 = 60 km/j~*150⁄2.5 = 60 km/h', 'tulis 72 km/j = 72 ÷ 3.6~72 km/h = 72 ÷ 3.6;*= 20 m/s',
      () => [0, 20, 40, 60].map((v, i) => g(i / 5, kereta(40 + [0, 60, 160, 310][i], 90, 40), T(40 + [0, 60, 160, 310][i], 132, v, 20, M))).join('') + kaki('laju bertambah setiap saat (km/j)~speed goes up every second (km/h)'.replace(/⁄/g, '/')),
      () => [60, 40, 20, 0].map((v, i) => g(i / 5, kereta(40 + [0, 150, 250, 310][i], 90, 40), T(40 + [0, 150, 250, 310][i], 132, v, 20, M))).join('') + kaki('nyahpecutan: 60 → 0~deceleration: 60 → 0')],
    '2-c10': [
      () => g(0, pg([[20, 160], [180, 160], [180, 110]], W[1]), pg([[220, 160], [380, 160], [380, 30]], W[2])) + kaki('landai          curam~gentle          steep'),
      () => graf({ x: [0, 6], y: [0, 5], k: [40, 14, 200, 170] }, (X, Y) => g(0.2, lk(X, Y, (x) => x * 0.8 + 0.4, 0, 5.6)) + g(0.4, ln(X(1), Y(1.2), X(5), Y(1.2), BR, 4), T(X(3), Y(1.2) + 20, 5, 20, BR)) + g(0.5, ln(X(5), Y(1.2), X(5), Y(4.4), HJ, 4), T(X(5) + 14, Y(2.8) + 6, 4, 20, HJ)) + g(0.6, baris(326, 100, 'm = 4/5', 32, M, 140))),
      () => [[100, 1, 'positif~positive', HJ], [300, -1, 'negatif~negative', M]].map(([x, s, h, c], i) => g(i * 0.4, ln(x - 80, 90, x + 80, 90, KL, 2), ln(x, 20, x, 160, KL, 2), ln(x - 64, 90 + 52 * s, x + 64, 90 - 52 * s, c, 5), t(x, 194, h, 20, c))).join(''),
      () => g(0, ln(20, 160, 180, 160, KL, 2), ln(30, 30, 30, 170, KL, 2), ln(30, 90, 176, 90, HJ, 5), t(100, 196, 'm = 0', 22, HJ)) + g(0.4, ln(220, 160, 380, 160, KL, 2), ln(230, 30, 230, 170, KL, 2), ln(310, 30, 310, 168, M, 5), t(300, 196, 'm tidak tertakrif~m is undefined', 19, M))],
    '2-c11': (() => { const s = [[0, 0], [2, 0], [0, 3]], GR = (f) => graf({ x: [-6, 6], y: [-4, 4], k: [50, 14, 290, 188] }, f), S = (X, Y, l, f, c) => pg(l.map(([x, y]) => [X(x), Y(y)]), f, c, 3); return [
      () => GR((X, Y) => g(0, S(X, Y, s.map(([x, y]) => [x - 5, y]), W[3], BR), t(X(-4.4), Y(0) + 20, 'objek~object', 17, BR)) + g(0.5, S(X, Y, s.map(([x, y]) => [x + 2, y - 0]), '#ffd9d2', M), t(X(3), Y(0) + 20, 'imej~image', 17, M), panah(X(-2.6), Y(1.2), X(1.6), Y(1.2), M, 4))),
      () => GR((X, Y) => g(0, S(X, Y, s.map(([x, y]) => [x - 5, y - 3]), W[3], BR)) + g(0.4, panah(X(-5), Y(-3), X(1), Y(-1), M, 3), panah(X(-3), Y(-3), X(3), Y(-1), M, 3), panah(X(-5), Y(0), X(1), Y(2), M, 3)) + g(0.6, S(X, Y, s.map(([x, y]) => [x + 1, y - 1]), '#ffd9d2', M))),
      () => GR((X, Y) => g(0, S(X, Y, [[-1, -1], [-4, -1], [-1, 3]], W[3], BR)) + g(0.3, ln(X(0), Y(-4), X(0), Y(4), HJ, 5, 1)) + g(0.55, S(X, Y, [[1, -1], [4, -1], [1, 3]], '#ffd9d2', M))) + t(208, 224, 'paksi pantulan~axis of reflection', 17, HJ),
      () => GR((X, Y) => g(0, S(X, Y, [[1, 0], [4, 0], [4, 2]], W[3], BR), pt(X(0), Y(0), 'O', -12, 20)) + g(0.4, P(`M${X(3.4)} ${Y(1.4) - 14}A92 92 0 0 0 ${X(-0.4)} ${Y(3.4)}`, 'none', M, 3.4), t(X(3.6), Y(3), '90°', 20, M)) + g(0.6, S(X, Y, [[0, 1], [0, 4], [-2, 4]], '#ffd9d2', M))) + t(208, 224, '90° lawan arah jam, pusat O~90° anticlockwise, centre O', 17, HJ),
      () => kad([['➡️', 'translasi~translation'], ['🪞', 'pantulan~reflection'], ['🔄', 'putaran~rotation']], 'isometri: saiz dan bentuk kekal~isometry: same size and shape')]; })(),
    '2-c12': ['purata 4,8,6', 'senarai 📋=2,3,5*,7,9;median = 5', 'senarai 📋=3*,3*,3*,5,8;mod = 3~mode = 3', 'jadual Data,min~mean,median/2; 3; 4,3,3'.replace(/; /g, ' ') + '/2 3 40,15,3;40 ialah nilai ekstrem~40 is an extreme value',
      () => kad([['⚖️', 'min~mean', 'tiada nilai ekstrem~no extreme value'], ['🎯', 'median', 'ada nilai ekstrem~with extreme values'], ['👟', 'mod~mode', 'saiz paling laris~best-selling size']])],
    '2-c13': [
      () => [1, 2, 3, 4, 5, 6].map((n, i) => g(i / 8, K(18 + i * 62, 66, 54, 54, '#fff', 10), T(45 + i * 62, 104, n, 30))).join('') + kaki('S = {1, 2, 3, 4, 5, 6}'),
      () => [1, 2, 3, 4, 5, 6].map((n, i) => K(18 + i * 62, 40, 54, 54, n % 2 ? '#fff' : '#ffc24d', 10) + T(45 + i * 62, 78, n, 30)).join('') + g(0.4, baris(200, 156, 'P(genap) = 3/6 = 1/2~P(even) = 3/6 = 1/2', 28, M)),
      () => g(0, `<defs><linearGradient id="lm13"><stop offset="0" stop-color="#e4572e"/><stop offset=".5" stop-color="#f2d64b"/><stop offset="1" stop-color="#3fae6a"/></linearGradient></defs><rect x="40" y="70" width="320" height="34" rx="8" fill="url(#lm13)" stroke="${G}" stroke-width="2"/>`, T(40, 136, 0, 26), T(200, 136, '½', 26), T(360, 136, 1, 26)) + g(0.4, t(60, 170, 'mustahil~impossible', 18, M), t(345, 170, 'pasti~certain', 18, HJ)),
      () => g(0, K(30, 60, 102, 56, '#ffc24d', 0), K(132, 60, 238, 56, W[3], 0), T(81, 96, '0.3', 26), T(251, 96, '0.7', 26)) + g(0.35, t(81, 142, 'hujan~rain', 18), t(251, 142, 'tidak hujan~no rain', 18)) + kaki("P(A′) = 1 − P(A)"),
      () => graf({ x: [0, 100], y: [0, 1], gx: 25, gy: 0.25, nx: 1, ny: 1, l: ['', ''], k: [70, 12, 290, 166] }, (X, Y) => ln(X(0), Y(0.5), X(100), Y(0.5), HJ, 3, 1) + g(0.4, P('M' + [[2, 1], [5, 0.8], [8, 0.38], [14, 0.64], [20, 0.4], [28, 0.57], [38, 0.45], [50, 0.53], [64, 0.48], [80, 0.51], [100, 0.5]].map(([x, y]) => `${n1(X(x))} ${n1(Y(y))}`).join('L'), 'none', M, 3.4))) + t(215, 222, 'bilangan lambungan syiling~number of coin tosses', 17)],
    '3-c1': [
      () => g(0, T(120, 130, 2, 90), T(166, 84, 3, 50, M)) + g(0.3, t(222, 76, 'indeks~index', 20, M, 'start'), panah(218, 70, 188, 70, M, 3), t(170, 150, 'asas~base', 20, BR, 'start')) + kaki('2³ = 2 × 2 × 2 = 8'),
      'tulis a² × a³;(a × a) × (a × a × a);*= a⁵     2 + 3 = 5', 'tulis a⁵ ÷ a²;a × a × a × a⁢ × a⁄a × a;*= a³     5 − 2 = 3'.replace('a × a × a × a⁢ × a⁄a × a', 'a×a×a×a×a⁄a×a'), 'jadual 2³,2²,2¹,2⁰/8,4,2,1;setiap langkah ÷ 2~÷ 2 at each step', 'tulis 2⁻³ = 1/8;*9^½ = √9 = 3'.replace('9^½', '9¹ᐟ²')],
    '3-c2': [
      () => g(0, K(24, 86, 352, 30, W[0], 4), [...Array(9)].map((_, i) => ln(40 + i * 40, 86, 40 + i * 40, 100, G, 2)).join('')) + g(0.3, K(40, 54, 226, 26, W[2], 5)) + g(0.5, t(266, 40, '5.6 cm → 5.63 cm', 21, M)) + kaki('lebih banyak angka bererti, lebih jitu~more significant figures, more accurate'),
      'tulis 305;*3 angka bererti: 3, 0, 5~*3 significant figures: 3, 0, 5', 'tulis 0.0042;*2 angka bererti: 4, 2~*2 significant figures: 4, 2',
      'tulis 320000 = 3.2 × 100000;*= 3.2 × 10⁵', () => kad([['🌍', '6.4 × 10⁶ m', 'indeks positif~positive index'], ['🦠', '2 × 10⁻⁶ m', 'indeks negatif~negative index']])],
    '3-c3': [
      () => kad([['🐷', 'simpanan~savings', 'risiko rendah~low risk'], ['📈', 'pelaburan~investment', 'ada risiko~carries risk']]),
      'tulis I = Prt;1000 × 0.04 × 3;*= RM120',
      () => graf({ x: [0, 10], y: [0, 3], gx: 2, gy: 1, l: ['tahun~years', 'RM'], k: [50, 14, 270, 176] }, (X, Y) => g(0.2, lk(X, Y, (x) => 1 + 0.08 * x, 0, 9.6, BR), t(X(9.4), Y(1.72) + 24, 'mudah~simple', 17, BR, 'end')) + g(0.5, lk(X, Y, (x) => 1.11 ** x, 0, 9.6, M), t(X(7), Y(2.3), 'kompaun~compound', 17, M, 'end'))),
      () => graf({ x: [0, 10], y: [0, 10], gx: 0, gy: 0, l: ['risiko~risk', 'pulangan~return'], k: [40, 16, 270, 180] }, (X, Y) => g(0.2, lk(X, Y, (x) => x, 0.4, 9)) + [['🐷', 2], ['🏠', 5], ['📈', 8]].map(([e, v], i) => g(0.3 + i * 0.15, E(X(v), Y(v) - 4, e, 34))).join('')),
      () => kad([['💳', 'bayar penuh~pay in full'], ['📅', 'tepat masa~on time'], ['✅', 'hutang tidak bertambah~debt does not grow']])],
    '3-c4': [
      () => g(0, E(110, 86, '🏠', 130), t(110, 180, '10 m', 20)) + g(0.4, K(270, 60, 90, 76, '#fff', 4), E(315, 98, '🏠', 50), t(315, 162, '10 cm', 20, M)) + kaki('semua ukuran dikecilkan dengan kadar sama~all lengths reduced in proportion'),
      'tulis 1 : n;1 : 100;*1 cm → 100 cm', () => g(0, E(100, 90, '🚗', 120)) + g(0.4, panah(180, 92, 246, 92, M, 4), E(310, 92, '🚗', 44)) + kaki('1 : 100     n > 1, lukisan lebih kecil~1 : 100     n > 1, smaller drawing'),
      () => g(0, E(80, 92, '🐜', 40)) + g(0.4, panah(124, 92, 190, 92, M, 4), E(290, 92, '🐜', 120)) + kaki('1 : ½     n < 1, lukisan lebih besar~1 : ½     n < 1, larger drawing'), 'tulis 2 cm : 4 m;2 cm : 400 cm;*1 : 200'],
    '3-c5': [() => SEGI({ b: M, h: BR }) + T(74, 34, 'sin θ', 24, HJ), () => SEGI({ s: M, h: BR }) + T(74, 34, L('kos θ~cos θ'), 24, HJ), () => SEGI({ b: M, s: BR }) + T(74, 34, 'tan θ', 24, HJ), () => SEGI({ b: M, s: BR, h: HJ }), 'tulis sin θ = 0.5;θ = sin⁻¹ 0.5;*θ = 30°'].map((x, i) => (i < 3 ? () => x() + kaki(['sin θ = bertentangan ÷ hipotenus~sin θ = opposite ÷ hypotenuse', 'kos θ = bersebelahan ÷ hipotenus~cos θ = adjacent ÷ hypotenuse', 'tan θ = bertentangan ÷ bersebelahan~tan θ = opposite ÷ adjacent'][i]) : x)),
    '3-c6': [
      () => BUL((p) => g(0.2, ln(...p(90), ...p(215), G, 3), ln(...p(90), ...p(325), G, 3), sd(...p(90), 28, 241, 297, '', BR), T(200, 68, 'x', 20, BR)) + g(0.5, ln(200, 108, ...p(215), M, 3), ln(200, 108, ...p(325), M, 3), sd(200, 108, 22, 215, 325, '', M), T(200, 156, '2x', 20, M))) + t(346, 66, 'pusat: 2x~centre: 2x', 17, M) + t(346, 98, 'lilitan: x~rim: x', 17, BR),
      () => BUL((p) => g(0.2, ln(...p(60), ...p(215), BR, 3), ln(...p(60), ...p(325), BR, 3), T(p(60)[0] - 16, 66, 'a', 20, BR)) + g(0.45, ln(...p(125), ...p(215), M, 3), ln(...p(125), ...p(325), M, 3), T(p(125)[0] + 10, 72, 'b', 20, M))) + t(346, 110, 'a = b', 24, HJ),
      () => BUL((p) => g(0.2, ln(...p(180), ...p(0), G, 4)) + g(0.4, ln(...p(180), ...p(60), M, 3.4), ln(...p(0), ...p(60), M, 3.4), tegak(...p(60), 210, 300, 16))) + t(346, 60, '90°', 28, M) + t(346, 110, 'diameter', 18),
      () => BUL((p) => g(0.2, pg([p(60), p(150), p(220), p(330)], W[1])) + g(0.45, T(p(60)[0] - 14, 58, 'a', 22, M), T(p(220)[0] + 20, 152, 'b', 22, M))) + t(346, 100, 'a + b', 24, HJ) + t(346, 130, '= 180°', 24, HJ),
      () => g(0, C(170, 100, 70, '#fff', G, 3), C(170, 100, 4, G)) + g(0.3, ln(170, 100, 240, 100, BR, 4), t(205, 92, 'jejari~radius', 16, BR)) + g(0.5, ln(240, 10, 240, 190, M, 4), t(250, 30, 'tangen~tangent', 18, M, 'start'), tegak(240, 100, 90, 180, 15)) + t(300, 110, '90°', 26, M)],
    '3-c7': (() => { const B = (x, y) => P(`M${x} ${y}h40v-30h40v70h-80Z`, W[1], G, 3) + P(`M${x} ${y}l24 -16h40v-30M${x + 40} ${y - 30}l24 -16h40l-24 16M${x + 104} ${y - 46}v70l-24 16`, 'none', G, 3); return [
      () => g(0, B(50, 116)) + g(0.3, panah(120, 14, 120, 56, M, 4), t(136, 30, 'dari atas~from above', 16, M, 'start')) + g(0.5, K(250, 24, 80, 34, W[0], 0), ln(290, 24, 290, 58), t(290, 82, 'pelan~plan', 17, M)) + g(0.65, P('M250 146h40v-30h40v70h-80Z', W[3], G, 3), t(290, 212, 'dongakan depan~front elevation', 17, BR)),
      () => g(0, pg([[120, 30], [200, 14], [280, 30], [200, 48]], W[0]), pg([[100, 160], [200, 140], [300, 160], [200, 184]], '#eef0f6')) + g(0.35, [[120, 30, 163], [200, 48, 181], [280, 30, 163]].map(([x, y, z]) => ln(x, y, x, z, M, 2.6, 1)).join(''), tegak(200, 170, 0, 90, 12)) + kaki('garis unjuran ⊥ satah~projection lines ⊥ plane'),
      () => g(0, K(110, 36, 180, 120, W[3], 0), ln(110, 90, 290, 90)) + kaki('garis penuh: sisi yang nampak~solid line: edges you can see'),
      () => g(0, K(110, 36, 180, 120, W[3], 0)) + g(0.4, ln(170, 36, 170, 156, M, 3, 1), ln(230, 36, 230, 156, M, 3, 1)) + kaki('garis sempang: sisi yang terlindung~dashed line: hidden edges'),
      () => g(0, K(120, 14, 110, 60, W[0], 0), t(175, 50, 'pelan~plan', 17), K(120, 104, 110, 74, W[3], 0), t(175, 146, 'depan~front', 17), K(270, 104, 60, 74, W[1], 0), t(300, 146, 'sisi~side', 17)) + g(0.4, ln(120, 74, 120, 104, M, 2, 1), ln(230, 74, 230, 104, M, 2, 1), ln(230, 104, 270, 104, BR, 2, 1), ln(230, 178, 270, 178, BR, 2, 1)) + kaki('panjang, lebar dan tinggi mesti sepadan~length, width and height must match')]; })(),
    '3-c8': [
      () => [...Array(14)].map((_, i) => g(i / 18, C(60 + i * 21.5, 100 - 46 * Math.sin(i / 2.2), 5.5, M, M))).join('') + kaki('lokus = semua titik yang memenuhi syarat~locus = all points that meet the condition'),
      () => pt(200, 100, 'O', -14, 6, BR) + [...Array(12)].map((_, i) => g(i / 16, C(200 + 76 * Math.cos(rad(i * 30)), 100 - 76 * Math.sin(rad(i * 30)), 5.5, M, M))).join('') + g(0.75, C(200, 100, 76, 'none', M, 3), ln(200, 100, 266, 62, BR, 2.6, 1)) + kaki('jarak tetap dari O → bulatan~fixed distance from O → circle'),
      () => pt(90, 96, 'A', 0, 28, BR) + pt(310, 96, 'B', 0, 28, BR) + ln(90, 96, 310, 96, KL, 2.4) + g(0.4, ln(200, 14, 200, 180, M, 5), tegak(200, 96, 0, 90, 14)) + g(0.6, ln(142, 90, 142, 102, BR, 3), ln(258, 90, 258, 102, BR, 3)) + kaki('pembahagi dua sama serenjang AB~perpendicular bisector of AB'),
      () => ln(40, 100, 360, 100, BR, 4) + g(0.4, ln(40, 46, 360, 46, M, 4), ln(40, 154, 360, 154, M, 4)) + g(0.6, panah(120, 100, 120, 50, G, 2.4), panah(120, 100, 120, 150, G, 2.4), t(140, 80, 'd', 20, G), t(140, 134, 'd', 20, G)) + kaki('dua garis selari~two parallel lines'),
      () => ln(60, 160, 340, 40, BR, 4) + ln(60, 40, 340, 160, BR, 4) + g(0.45, ln(40, 100, 360, 100, M, 4, 1), ln(200, 10, 200, 190, M, 4, 1)) + kaki('pembahagi dua sama sudut~angle bisectors')],
    '3-c9': [
      () => graf({ x: [-1, 5], y: [-1, 8], gy: 2, ny: 1, nx: 1 }, (X, Y) => g(0.3, lk(X, Y, (x) => x + 2, -1, 4.8), t(X(3) - 14, Y(5) - 8, 'y = x + 2', 21, M, 'end'))),
      () => graf({ x: [-1, 5], y: [-1, 8], gy: 2, k: [40, 14, 200, 180] }, (X, Y) => g(0.2, lk(X, Y, (x) => 1.5 * x + 1, -1, 4.4)) + g(0.4, pt(X(0), Y(1), 'c', -16, 2, HJ)) + g(0.55, ln(X(2), Y(4), X(4), Y(4), BR, 4), ln(X(4), Y(4), X(4), Y(7), BR, 4))) + t(320, 84, 'm: kecerunan~m: gradient', 18, BR) + t(320, 120, 'c: pintasan-y~c: y-intercept', 18, HJ),
      () => graf({ x: [-1, 5], y: [-2, 8], gy: 2 }, (X, Y) => g(0.2, lk(X, Y, (x) => x + 3, -1, 4.8, BR), t(X(2) - 10, Y(5) - 6, 'y = x + 3', 18, BR, 'end')) + g(0.45, lk(X, Y, (x) => x - 1, -1, 4.9, M), t(X(4.8) + 8, Y(3) - 2, 'y = x − 1', 18, M, 'start'))) + t(70, 222, 'm₁ = m₂ = 1', 20, HJ),
      'tulis y = 2x + 1     (3, 7);7 = 2(3) + 1;*7 = 7 ✔',
      () => graf({ x: [-1, 5], y: [-1, 6], nx: 1, ny: 1 }, (X, Y) => g(0.2, lk(X, Y, (x) => x + 1, -1, 4.8, BR)) + g(0.35, lk(X, Y, (x) => 5 - x, -0.8, 5, HJ)) + g(0.6, pt(X(2), Y(3), '(2, 3)', 38, 4)))],
    '4-c1': [
      'tulis ax² + bx + c;*x² − 5x + 6',
      () => [[100, 1, 'a > 0', HJ], [300, -1, 'a < 0', M]].map(([x, s, h, c], i) => { let d = ''; for (let k = -10; k <= 10; k++) d += `${k > -10 ? 'L' : 'M'}${x + k * 7} ${n1(s > 0 ? 160 - k * k * 1.2 : 34 + k * k * 1.2)}`; return g(i * 0.4, ln(x - 84, 100, x + 84, 100, KL, 2), ln(x, 20, x, 174, KL, 2), P(d, 'none', c, 5), t(x, 200, h, 24, c)); }).join(''),
      () => graf({ x: [-1, 5], y: [-2, 6], gy: 2, nx: 1 }, (X, Y) => g(0.2, lk(X, Y, (x) => (x - 2) ** 2 - 1, -0.6, 4.6)) + g(0.5, ln(X(2), Y(-2), X(2), Y(6), BR, 3.4, 1), t(X(2) + 10, Y(5), 'x = 2', 20, BR, 'start'))),
      () => graf({ x: [-1, 5], y: [-2, 6], gy: 2, nx: 1 }, (X, Y) => g(0.2, lk(X, Y, (x) => (x - 1) * (x - 3), -0.6, 4.6, BR)) + g(0.5, pt(X(1), Y(0)), pt(X(3), Y(0)), t(X(2), Y(3.4), 'x = 1,  x = 3', 18, M))) + t(300, 176, 'punca~roots', 18, M),
      'tulis x² − 5x + 6 = 0;(x − 2)(x − 3) = 0;*x = 2,   x = 3'],
    '4-c2': [
      () => kad([['2️⃣', '0, 1', 'asas 2~base 2'], ['8️⃣', '0 … 7', 'asas 8~base 8'], ['🔟', '0 … 9', 'asas 10~base 10']]),
      'jadual 2³,2²,2¹,2⁰/8,4,2,1/1,0,1,1;1011₂', 'jadual 4,2,1/1,0,1;101₂ = 4 + 0 + 1 = 5',
      () => [['2', '13', ''], ['2', '6', '1'], ['2', '3', '0'], ['2', '1', '1'], ['', '0', '1']].map(([a, b, c], i) => g(i / 7, T(110, 34 + i * 34, a, 22, BR), P(`M126 ${14 + i * 34}V${42 + i * 34}${i < 4 ? 'H190' : ''}`, 'none', i < 4 ? G : 'none', 2), T(158, 34 + i * 34, b, 22), c ? t(228, 34 + i * 34, `baki ${c}~rem ${c}`, 19, M) : '')).join('') + g(0.75, panah(280, 176, 280, 50, HJ, 5), t(338, 116, '1101₂', 26, HJ)),
      () => g(0, ['110', '101'].map((s, i) => K(90 + i * 120, 40, 100, 54, W[i], 8) + T(140 + i * 120, 78, s, 32)).join(''), T(330, 78, '₂', 40)) + g(0.4, panah(140, 100, 140, 132, M, 4), panah(260, 100, 260, 132, M, 4), T(140, 170, 6, 38, M), T(260, 170, 5, 38, M)) + kaki('110101₂ = 65₈')],
    '4-c3': [
      () => kad([['✅', '2 + 3 = 5', 'benar~true'], ['❌', '7 > 9', 'palsu~false']], 'pernyataan: benar atau palsu~statement: true or false'),
      'jadual p,q,p dan q~p and q/✔,✔,✔/✔,✘,✘/✘,✘,✘', 'jadual p,q,p atau q~p or q/✔,✔,✔/✔,✘,✔/✘,✘,✘',
      'tulis Jika p, maka q~If p, then q;*akas: Jika q, maka p~*converse: If q, then p',
      () => [['deduktif~deductive', 'umum~general', 'khusus~specific', HJ], ['induktif~inductive', 'khusus~specific', 'umum~general', BR]].map(([h, a, b, c], i) => { const x = 100 + i * 200; return g(i * 0.4, t(x, 32, h, 20, c), K(x - 66, 48, 132, 46, W[i ? 1 : 0], 10), t(x, 78, a, 19), panah(x, 98, x, 134, c, 5), K(x - 66, 138, 132, 46, W[i ? 0 : 1], 10), t(x, 168, b, 19)); }).join('')],
    '4-c4': [() => venn(['AB'], 'A ∩ B'), () => venn(['A', 'B', 'AB'], 'A ∪ B'), () => venn(['L', 'B'], 'A′'),
      () => venn([], 'setiap kawasan ada maksudnya~each region has a meaning', T(200, 98, 3, 24, M) + T(150, 124, 5, 24, M) + T(250, 124, 4, 24, M) + T(320, 160, 2, 24, M)), 'tulis (A ∪ B) ∩ C;1. A ∪ B;*2. (  ) ∩ C'],
    '4-c5': (() => { const p = [[80, 100], [180, 40], [180, 160], [300, 100]], e = [[0, 1], [0, 2], [1, 2], [1, 3], [2, 3]], N = (l = e, s = 'ABCD') => l.map(([a, b]) => ln(...p[a], ...p[b], G, 3.4)).join('') + p.map(([x, y], i) => nod(x, y, s[i])).join(''); return [
      () => g(0, N()) + g(0.4, t(200, 18, 'bucu~vertex', 17, M), t(282, 58, 'tepi~edge', 17, BR)),
      () => g(0, N()) + g(0.4, [[80, 100, 2], [180, 40, 3], [180, 160, 3], [300, 100, 2]].map(([x, y, n]) => T(x + (x > 200 ? 32 : x < 100 ? -32 : 34), y + (x === 180 ? (y < 99 ? -6 : 18) : 6), n, 22, M)).join('')) + kaki('darjah = bilangan tepi pada bucu~degree = edges at the vertex'),
      'tulis Σd = 2E;2 + 3 + 3 + 2 = 10;*2 × 5 = 10 ✔',
      () => g(0, N()) + g(0.4, [[120, 58, 5], [120, 154, 7], [206, 106, 4], [248, 56, 6], [248, 152, 9]].map(([x, y, n]) => T(x, y, `${n} km`, 17, M)).join('')) + kaki('nilai pada tepi: jarak, masa atau kos~edge values: distance, time or cost'),
      () => g(0, N([[0, 1], [0, 2], [1, 3]])) + kaki('4 bucu, 3 tepi, tiada kitaran~4 vertices, 3 edges, no loops')]; })(),
    '4-c6': (() => { const GR = (d, s, x) => graf({ x: [-3, 4], y: [-3, 5], k: [80, 14, 240, 176] }, (X, Y) => (s ? g(0.35, pg([[X(-3), Y(-2)], [X(3.5), Y(4.5)], [X(-3), Y(4.5)]], '#ffd98a99', 'none', 0)) : '') + g(0.15, lk(X, Y, (v) => v + 1, -3, 4, M, 4, 60, d)) + (x ? x(X, Y) : '')); return [
      () => GR(1, 1) + kaki('y > x + 1'), () => GR(0, 0) + kaki('y = x + 1'),
      () => g(0, ln(50, 60, 190, 60, M, 5, 1), t(290, 68, '<   atau   >~<   or   >', 24)) + g(0.4, ln(50, 130, 190, 130, HJ, 5), t(290, 138, '≤   atau   ≥~≤   or   ≥', 24)) + kaki('sempang: tidak termasuk     padu: termasuk~dashed: not included     solid: included'),
      () => GR(1, 1, (X, Y) => g(0.6, pt(X(-1), Y(3), '(−1, 3) ✔', 0, -14, HJ))) + kaki('3 > −1 + 1  benar~3 > −1 + 1  true'),
      () => graf({ x: [0, 6], y: [0, 6], k: [80, 14, 240, 176] }, (X, Y) => g(0.2, lk(X, Y, (v) => 5 - v, 0, 5, BR, 4)) + g(0.35, lk(X, Y, (v) => v * 0.6 + 0.2, 0, 6, M, 4)) + g(0.55, pg([[X(0), Y(0.2)], [X(3), Y(2)], [X(5), Y(0)], [X(0), Y(0)]], '#a9dfb4cc', HJ, 3))) + kaki('kawasan yang memenuhi semua~region that satisfies all')]; })(),
    '4-c7': (() => { const J = (l, a, x) => graf({ x: [0, 10], y: [0, 6], gx: 2, gy: 1, l, k: [56, 16, 250, 172] }, (X, Y) => g(0.2, P('M' + a.map(([u, v]) => `${n1(X(u))} ${n1(Y(v))}`).join('L'), 'none', M, 4.4)) + (x ? x(X, Y) : '')), JM = ['masa~time', 'jarak~distance'], LM = ['masa~time', 'laju~speed']; return [
      () => J(JM, [[0, 0], [6, 5]], (X, Y) => g(0.5, ln(X(1.2), Y(1), X(4.8), Y(1), BR, 3), ln(X(4.8), Y(1), X(4.8), Y(4), HJ, 3))) + t(208, 222, 'kecerunan = laju~gradient = speed', 18, HJ),
      () => J(JM, [[0, 0], [3, 4], [7, 4], [9.5, 5.6]], (X, Y) => g(0.5, ln(X(3), Y(4), X(7), Y(4), BR, 7), t(X(5), Y(4) + 28, 'berhenti~stopped', 19, BR))),
      () => J(LM, [[0, 0], [6, 5]], (X, Y) => g(0.5, ln(X(1.2), Y(1), X(4.8), Y(1), BR, 3), ln(X(4.8), Y(1), X(4.8), Y(4), HJ, 3))) + t(208, 222, 'kecerunan = pecutan~gradient = acceleration', 18, HJ),
      () => J(LM, [[0, 0], [3, 4], [7, 4], [9, 0]], (X, Y) => g(0.5, pg([[X(0), Y(0)], [X(3), Y(4)], [X(7), Y(4)], [X(9), Y(0)]], '#a9dfb4aa', 'none', 0), t(X(5), Y(2), 'luas = jarak~area = distance', 18, HJ))),
      () => [['jarak~distance', 'kecerunan: laju~gradient: speed', 100], ['laju~speed', 'kecerunan: pecutan~gradient: acceleration', 300]].map(([a, b, x], i) => g(i * 0.4, panah(x - 70, 150, x + 80, 150, G, 2.6), panah(x - 70, 150, x - 70, 26, G, 2.6), t(x - 58, 34, a, 18, M, 'start'), t(x + 60, 172, 'masa~time', 16), ln(x - 70, 150, x + 50, 60, BR, 4), t(x, 204, b, 16.5, HJ))).join('')]; })(),
    '4-c8': [
      () => [[70, [4, 4.6, 5, 5, 5.4, 6], 'kecil~small', HJ], [150, [0.5, 2, 4, 6, 8, 9.5], 'besar~large', M]].map(([y, l, s, c], i) => g(i * 0.4, ln(80, y, 380, y, KL, 2.6), l.map((v) => C(80 + v * 30, y - 10, 7, c, c)).join(''), t(40, y + 2, s, 17, c))).join('') + kaki('sebaran data~spread of the data'),
      'garis 0;10;1;2=2,9=9;2>9=9 − 2 = 7;julat = 7~range = 7',
      () => g(0, ln(40, 150, 360, 150, G, 2.6), [0, 2, 4, 6, 8, 10].map((v) => ln(40 + v * 32, 144, 40 + v * 32, 156, G, 2) + T(40 + v * 32, 176, v, 16)).join('')) + g(0.25, ln(72, 90, 136, 90), ln(264, 90, 328, 90), ln(72, 76, 72, 104), ln(328, 76, 328, 104), K(136, 60, 128, 60, W[0], 0), ln(200, 60, 200, 120, M, 4)) + g(0.5, T(136, 48, 'Q₁', 20, BR), T(200, 48, 'Q₂', 20, M), T(264, 48, 'Q₃', 20, BR)) + kaki('Q₃ − Q₁ = 7 − 3 = 4'),
      'tulis data: 2, 4, 6     min = 4~data: 2, 4, 6     mean = 4;varians = 4_+_0_+_4⁄3 ≈ 2.67~variance = 4_+_0_+_4⁄3 ≈ 2.67;*sisihan piawai ≈ √2.67 ≈ 1.63~*standard deviation ≈ √2.67 ≈ 1.63',
      () => [[108, 0.5, HJ, 'σ kecil: konsisten~small σ: consistent'], [294, 0, M, 'σ besar: tidak konsisten~large σ: not consistent']].map(([x, a, c, s], i) => g(a ? 0 : 0.4, [62, 40, 18].map((r, k) => C(x, 88, r, k % 2 ? '#fff' : W[3], G, 2)).join(''), (a ? [[-6, -4], [5, 3], [2, -8], [-3, 8], [8, -3]] : [[-44, -22], [30, 34], [6, -8], [-20, 46], [48, -18]]).map(([p, q]) => C(x + p, 88 + q, 5, c, c)).join(''), tt(x, 180, s, 180, 17, c))).join('')],
    '4-c9': [
      () => g(0, E(120, 90, '🎲', 90)) + g(0.3, T(200, 104, '+', 48, M)) + g(0.45, E(286, 90, '🪙', 90)) + kaki('dua peristiwa~two events'),
      'tulis P(A ∩ B) = P(A) × P(B);*1/6 × 1/2 = 1/12',
      () => g(0, ['🔴', '🔴', '🔵', '🔵', '🔵'].map((e, i) => E(40 + i * 34, 60, e, 30)).join(''), baris(300, 70, 'P(🔴) = 2/5', 26, G, 190)) + g(0.45, ['🔴', '🔵', '🔵', '🔵'].map((e, i) => E(40 + i * 34, 142, e, 30)).join(''), baris(300, 152, 'P(🔴) = 1/4', 26, M, 190)) + kaki('selepas ambil satu 🔴~after taking one 🔴'),
      () => g(0, C(120, 80, 58, W[0], G, 3), C(280, 80, 58, W[3], G, 3), T(120, 88, 'A', 28), T(280, 88, 'B', 28)) + g(0.4, baris(200, 176, 'P(A ∪ B) = P(A) + P(B)', 26, M)) + t(200, 210, 'tidak boleh berlaku serentak~cannot happen together', 17, HJ),
      () => { const c = (a, b, x) => pec(a, b, x[0], x[1], 16, M); return g(0, ln(30, 100, 140, 50, G, 3), ln(30, 100, 140, 150, G, 3), t(158, 56, 'H', 20), t(158, 156, 'T', 20), c(78, 52, [1, 2]), c(78, 154, [1, 2])) + g(0.35, ln(174, 50, 272, 26, G, 3), ln(174, 50, 272, 74, G, 3), ln(174, 150, 272, 126, G, 3), ln(174, 150, 272, 174, G, 3), ['H', 'T', 'H', 'T'].map((s, i) => T(288, 33 + i * 49, s, 20)).join(''), T(222, 28, '½', 18, M), T(222, 82, '½', 18, M), T(222, 128, '½', 18, M), T(222, 182, '½', 18, M)) + g(0.6, ['HH', 'HT', 'TH', 'TT'].map((s, i) => T(346, 33 + i * 49, `${s}: ¼`, 19, HJ)).join('')) + t(200, 222, 'sepanjang cabang: ×     antara laluan: +~along branches: ×     between paths: +', 16.5, BR); }],
    '4-c10': [() => kad([['🎯', 'jangka pendek~short term', 'telefon~phone'], ['🏠', 'jangka panjang~long term', 'rumah~house']]),
      () => kad([['🔍', 'nilai~evaluate'], ['📝', 'rancang~plan'], ['▶️', 'laksana~carry out'], ['📊', 'pantau~monitor']]),
      () => [['S', 'khusus~specific'], ['M', 'boleh diukur~measurable'], ['A', 'boleh dicapai~attainable'], ['R', 'realistik~realistic'], ['T', 'ada tempoh masa~time-bound']].map(([a, b], i) => g(i / 6, K(50, 6 + i * 44, 44, 38, W[i], 8), T(72, 33 + i * 44, a, 25), t(112, 32 + i * 44, b, 20, G, 'start'))).join(''),
      'tulis RM3500 − RM2900;*= RM600;pendapatan − perbelanjaan~income − expenses', () => g(0, K(80, 60, 60, 100, W[1], 2), t(110, 182, 'masuk~in', 18), T(110, 52, 'RM2000', 17)) + g(0.35, K(240, 30, 60, 130, W[2], 2), t(270, 182, 'keluar~out', 18), T(270, 22, 'RM2600', 17)) + kaki('RM2000 − RM2600 = −RM600 ⚠️')],
    '5-c1': (() => { const V = (f, a, s) => graf({ x: [0, 6], y: [0, 6], k: [80, 14, 220, 176] }, (X, Y) => g(0.35, lk(X, Y, f, a, 5.8))) + t(340, 60, s, 24, M); return [() => V((x) => x * 0.95, 0, 'y = kx'), () => V((x) => 5.5 / x, 0.95, 'y = k⁄x'.replace('⁄', '/')), 'tulis y = kx;y = 12, x = 3: 12 = 3k;*k = 4', 'tulis y = 4x;x = 5;*y = 4 × 5 = 20', 'tulis y = kx⁄z;*y berubah langsung dengan x~*y varies directly as x;!y berubah songsang dengan z~!y varies inversely as z']; })(),
    '5-c2': [
      () => g(0, mat(130, 40, [[1, 2, 3], [4, 5, 6]], 28)) + g(0.4, panah(94, 58, 124, 58, M, 3), t(56, 64, 'baris~row', 18, M), panah(158, 146, 158, 116, BR, 3), t(158, 166, 'lajur~column', 18, BR)) + kaki('peringkat 2 × 3~order 2 × 3'),
      () => g(0, mat(14, 60, [[1, 2], [3, 4]]), T(130, 104, '+', 30, M), mat(148, 60, [[5, 0], [1, 2]]), T(264, 104, '=', 30)) + g(0.45, mat(284, 60, [[6, 2], [4, 6]], 26, HJ)) + kaki('2 × 2 + 2 × 2'),
      () => g(0, T(90, 96, '2 × 3', 36), T(290, 96, '3 × 1', 36)) + g(0.35, P('M120 108V130H260V108', 'none', M, 4), t(190, 154, 'mesti sama~must be equal', 19, M)) + kaki('hasil: 2 × 1~product: 2 × 1'),
      () => g(0, mat(12, 50, [[1, 2], [0, 1]]), mat(132, 50, [[1, 0], [3, 1]]), T(250, 94, '=', 28), mat(272, 50, [[7, 2], [3, 1]], 26, HJ)) + g(0.45, T(200, 160, 'AB ≠ BA', 34, M)) + kaki('tertib pendaraban penting~the order of multiplication matters'),
      () => g(0, mat(30, 46, [[2, 4], [1, 2]], 28)) + g(0.35, t(270, 72, 'ad − bc', 26), t(270, 108, '2(2) − 4(1) = 0', 24, M)) + kaki('penentu 0: tiada matriks songsang~determinant 0: no inverse matrix')],
    '5-c3': [
      () => g(0, E(70, 90, '🧑', 66), t(70, 150, 'pemegang polisi~policyholder', 15)) + g(0.3, panah(120, 90, 262, 90, M, 5), t(192, 70, 'risiko kewangan~financial risk', 16, M)) + g(0.5, E(322, 90, '🏢', 70), t(322, 150, 'syarikat insurans~insurance company', 15)),
      () => g(0, E(60, 96, '🧑', 60), E(340, 96, '🏢', 64)) + g(0.25, panah(104, 70, 292, 70, M, 4), t(200, 54, 'premium', 20, M)) + g(0.5, panah(292, 122, 104, 122, HJ, 4), t(200, 152, 'perlindungan 🛡️~coverage 🛡️', 20, HJ)),
      () => kad([['❤️', 'insurans hayat~life insurance', 'nyawa~life'], ['🚗', 'insurans am~general insurance', 'motor, rumah, kesihatan~motor, home, health']]),
      'tulis RM5000 − RM300 = RM4700;tuntutan − deduktibel~claim − deductible;*= pampasan~*= compensation',
      () => kad([['🛡️', 'ganti rugi ✔~covers a loss ✔'], ['💵', 'untung ✘~profit ✘']])],
    '5-c4': [() => kad([['🏥', 'hospital'], ['🏫', 'sekolah~schools'], ['🛣️', 'jalan raya~roads'], ['🚓', 'polis~police']], 'dibiayai oleh cukai~paid for by taxes'),
      () => [['💼', 'pendapatan~income'], ['🚗', 'jalan~road'], ['🏠', 'taksiran~assessment'], ['🌳', 'cukai tanah~quit rent'], ['🛒', 'jualan, servis~sales, service']].map(([e, s], i) => { const x = 70 + (i % 3) * 130 + (i > 2 ? 65 : 0), y = i > 2 ? 112 : 6; return g(i / 6, K(x - 60, y, 120, 98, W[i], 12), E(x, y + 38, e, 40), tt(x, y + 80, s, 116, 15)); }).join(''),
      () => [['jumlah pendapatan~total income', 340, W[3]], ['− pengecualian~− exemptions', 280, W[0]], ['− pelepasan~− reliefs', 210, W[1]]].map(([s, w, f], i) => g(i / 4, K(30, 14 + i * 54, w, 44, f, 4), t(42, 42 + i * 54, s, 18, G, 'start'))).join('') + kaki('= pendapatan bercukai~= chargeable income'),
      () => kad([['➖', 'pelepasan~relief', 'kurangkan pendapatan yang dicukai~reduces the taxed income'], ['✂️', 'rebat~rebate', 'kurangkan cukai~reduces the tax']]),
      () => kad([['📅', 'semak tahun taksiran~check the assessment year'], ['📋', 'guna jadual terkini~use the latest table']])],
    '5-c5': [
      () => g(0, pg([[40, 150], [160, 150], [70, 50]], W[0]), pg([[240, 150], [360, 150], [270, 50]], W[0]), T(200, 116, '≡', 44, M)) + kaki('sama saiz, sama bentuk~same size, same shape'),
      () => g(0, pt(40, 160, 'P', 0, 24), pg([[100, 140], [150, 140], [100, 100]], W[3], BR)) + g(0.4, ln(40, 160, 280, 80, KL, 2, 1), ln(40, 160, 160, 40, KL, 2, 1)) + g(0.5, pg([[160, 120], [260, 120], [160, 40]], '#ffd9d2', M), t(300, 60, 'k = 2', 24, M)) + kaki('sudut sama, sisi berkadaran~equal angles, sides in proportion'),
      'tulis k = sisi_imej⁄sisi_objek~k = image_side⁄object_side;*k = 6⁄3 = 2',
      () => g(0, K(50, 80, 50, 50, W[3], 0, BR), t(75, 154, '1 petak~1 square', 17, BR)) + g(0.4, K(190, 40, 100, 100, '#ffd9d2', 0, M), ln(240, 40, 240, 140, M, 2), ln(190, 90, 290, 90, M, 2), t(240, 164, '4 petak~4 squares', 17, M), t(344, 96, 'k = 2', 22)) + kaki('luas imej = k² × luas objek~image area = k² × object area'),
      () => g(0, T(200, 70, 'AB', 60)) + g(0.35, T(120, 150, '1.  B', 34, BR), panah(170, 138, 236, 138, G, 4), T(286, 150, '2.  A', 34, M)) + kaki('B dahulu, kemudian A~B first, then A')],
    '5-c6': (() => { const Q = (l) => g(0, C(200, 100, 78, '#fff', G, 2), panah(100, 100, 308, 100, G, 2.4), panah(200, 196, 200, 8, G, 2.4), T(292, 122, '0°', 15), T(222, 18, '90°', 15), T(104, 122, '180°', 15), T(226, 194, '270°', 15)) + l.map(([x, y, s, c], i) => g(0.2 + i * 0.15, tt(x, y, s, 84, s.length > 9 ? 16.5 : 18, c))).join(''); const S = (f, a, x) => graf({ x: [0, a], y: [-1.3, 1.3], gx: 90, gy: 0, k: [30, 14, 330, 160], l: ['', ''] }, (X, Y) => [90, 180, 270, 360, 450, 540, 630, 720].filter((v) => v <= a && (a < 400 || v % 180 === 0)).map((v) => T(X(v), Y(0) + 18, `${v}°`, 14)).join('') + f(X, Y)); return [
      () => Q([[236, 66, 'I', M], [164, 66, 'II', BR], [164, 136, 'III', HJ], [236, 136, 'IV', '#8b5cd6']]),
      () => Q([[238, 66, 'semua~all', M], [164, 66, 'sin +', BR]]), () => Q([[164, 136, 'tan +', HJ], [236, 136, 'kos +~cos +', '#8b5cd6']]),
      () => S((X, Y) => g(0.2, lk(X, Y, (x) => Math.sin(rad(x)), 0, 720, M, 3.6, 120)) + g(0.45, lk(X, Y, (x) => Math.cos(rad(x)), 0, 720, BR, 3.2, 120, 1)), 720) + t(120, 212, '— sin x', 19, M) + t(280, 212, '- - kos x~- - cos x', 19, BR),
      () => S((X, Y) => g(0.2, [0, 180, 360].map((k) => lk(X, Y, (x) => Math.tan(rad(x)) / 4, Math.max(0, k - 78.5), Math.min(360, k + 78.5), M, 3.6, 40)).join('')) + g(0.5, [90, 270].map((v) => ln(X(v), 14, X(v), 174, BR, 2.6, 1)).join('')), 360) + t(200, 212, 'garis putus-putus = asimptot~dashed lines = asymptotes', 18, BR)]; })(),
    '5-c7': (() => { const H = [4, 9, 12, 7, 3], O = [0, 4, 13, 25, 32, 35], GR = (y, gy, f) => graf({ x: [0, 25], y: [0, y], gx: 0, gy, ny: 1, l: ['', ''], k: [54, 14, 300, 160] }, (X, Y) => [0.5, 5.5, 10.5, 15.5, 20.5, 25.5].map((v, i) => T(X(i * 5), Y(0) + 18, v, 14)).join('') + f(X, Y)); return [
      'jadual Kelas~Class,Kekerapan~Frequency/1 – 5,4/6 – 10,9/11 – 15,12', () => GR(14, 4, (X, Y) => H.map((v, i) => g(0.15 + i * 0.12, K(X(i * 5), Y(v), X(5) - X(0), Y(0) - Y(v), W[i], 0))).join('')) + kaki('palang bersentuhan pada sempadan kelas~bars touch at the class boundaries'),
      () => GR(36, 9, (X, Y) => g(0.3, P('M' + O.map((v, i) => `${n1(X(i * 5))} ${n1(Y(v))}`).join('L'), 'none', M, 4), O.map((v, i) => C(X(i * 5), Y(v), 5, M, M)).join(''))) + kaki('kekerapan longgokan lawan sempadan atas~cumulative frequency against upper boundary'),
      () => GR(36, 9, (X, Y) => { const q = (f) => { for (let i = 1; i < 6; i++) if (O[i] >= f) return (i - 1 + (f - O[i - 1]) / (O[i] - O[i - 1])) * 5; }; return g(0.1, P('M' + O.map((v, i) => `${n1(X(i * 5))} ${n1(Y(v))}`).join('L'), 'none', G, 4)) + [[8.75, 'Q₁', BR], [17.5, 'Q₂', M], [26.25, 'Q₃', HJ]].map(([f, s, c], i) => g(0.35 + i * 0.12, ln(X(0), Y(f), X(q(f)), Y(f), c, 2.6, 1), ln(X(q(f)), Y(f), X(q(f)), Y(0), c, 2.6, 1), T(X(q(f)) + (i < 2 ? 14 : 14), Y(3), s, 17, c))).join(''); }) + kaki('Q₂ = median'),
      'tulis 1 – 5: titik tengah = 3~1 – 5: midpoint = 3;*min ≈ Σfx⁄Σf~*mean ≈ Σfx⁄Σf'];  })(),
    '5-c8': [
      () => kad([['🌍', 'masalah sebenar~real problem'], ['🔢', 'model matematik~mathematical model'], ['💡', 'penyelesaian~solution']]),
      () => kad([['❓', 'kenal pasti masalah~identify the problem'], ['📝', 'buat andaian~make assumptions'], ['𝑥', 'tentukan pemboleh ubah~identify variables']]),
      () => kad([['🧮', 'selesaikan~solve'], ['💬', 'tafsir jawapan~interpret the answer']]),
      () => kad([['📏', 'banding dengan data sebenar~compare with real data'], ['🔁', 'perbaik model~refine the model']]),
      () => [[70, (x) => x, 'linear', HJ], [200, (x) => 4 * (x - 0.5) ** 2, 'kuadratik~quadratic', BR], [330, (x) => 2 ** (x * 5) / 32, 'eksponen~exponential', M]].map(([x, f, s, c], i) => g(i / 4, panah(x - 50, 150, x + 58, 150, G, 2.4), panah(x - 50, 150, x - 50, 34, G, 2.4), lk((v) => x - 46 + v * 92, (v) => 146 - v * 96, f, 0, 1, c, 4.4), t(x, 184, s, 17, c))).join('')],
  };
  LUKIS.tambah({ m: (id) => { const [a, b] = id.split('.'), x = RJ[a][b]; return typeof x === 'function' ? x() : LUKIS(x).replace(/^<svg[^>]*>|<\/svg>$/g, ''); } });
  window.RAJAH_M2 = RJ;
})();
