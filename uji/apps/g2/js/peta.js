/* Halaman Peta: Malaysia, Asia Tenggara, benua dan lautan (teroka, kuiz) serta makmal peta (bearing, skala, kontur).
   Garisan peta: js/geo.js daripada Natural Earth (domain awam). Untuk menukar fakta, sunting senarai di bawah.
   [kunci dalam GEO atau kosong, bujur, lintang, nama, ibu negeri/negara, fakta, kecil?] */
(function () {
  const G = window.GEO, W = ['#ffd98a', '#a9dfb4', '#f7b7a3', '#b5d3f5', '#d8c2ef', '#f5c6da', '#c9e58f'];
  const DATA = {
    m: { nama: 'Malaysia', jenis: 'negeri atau wilayah', lihat: { Semua: [99, 0.4, 119.8, 7.8], Semenanjung: [99.3, 1.0, 104.9, 7.0], 'Sabah dan Sarawak': [109.3, 0.6, 119.6, 7.5] }, isi: [
      ['Perlis', 100.24, 6.5, 'Perlis', 'Kangar', 'Negeri yang paling kecil di Malaysia.'],
      ['Kedah', 100.7, 5.95, 'Kedah', 'Alor Setar', 'Terkenal sebagai Jelapang Padi Malaysia. Pulau Langkawi terletak di negeri ini.'],
      ['Penang', 100.32, 5.38, 'Pulau Pinang', 'George Town', 'George Town ialah Tapak Warisan Dunia UNESCO bersama Bandaraya Melaka.'],
      ['Perak', 101.05, 4.75, 'Perak', 'Ipoh', 'Lembah Kinta pernah menjadi kawasan bijih timah yang utama.'],
      ['Selangor', 101.3, 3.55, 'Selangor', 'Shah Alam', 'Negeri yang paling ramai penduduk. Pelabuhan Klang terletak di sini.'],
      ['Negeri Sembilan', 102.42, 2.78, 'Negeri Sembilan', 'Seremban', 'Terkenal dengan Adat Perpatih.'],
      ['Malacca', 102.28, 2.28, 'Melaka', 'Bandaraya Melaka', 'Bandaraya pelabuhan bersejarah di tepi Selat Melaka.'],
      ['Johor', 103.4, 2.0, 'Johor', 'Johor Bahru', 'Tanjung Piai di Johor ialah hujung paling selatan tanah besar Asia.'],
      ['Pahang', 102.6, 3.65, 'Pahang', 'Kuantan', 'Negeri yang paling luas di Semenanjung Malaysia.'],
      ['Terengganu', 102.95, 4.95, 'Terengganu', 'Kuala Terengganu', 'Tasik Kenyir ialah tasik buatan yang besar di negeri ini.'],
      ['Kelantan', 102.05, 5.35, 'Kelantan', 'Kota Bharu', 'Sungai Kelantan mengalir ke Laut China Selatan.'],
      ['Sabah', 117.0, 5.35, 'Sabah', 'Kota Kinabalu', 'Gunung Kinabalu (4 095 m), gunung tertinggi di Malaysia, terletak di sini.'],
      ['Sarawak', 113.2, 2.5, 'Sarawak', 'Kuching', 'Negeri yang paling luas di Malaysia. Sungai Rajang ialah sungai terpanjang di negara ini.'],
      ['Kuala Lumpur', 101.69, 3.14, 'Kuala Lumpur', 'Wilayah Persekutuan', 'Ibu negara Malaysia.', 1],
      ['Putrajaya', 101.69, 2.93, 'Putrajaya', 'Wilayah Persekutuan', 'Pusat pentadbiran Kerajaan Persekutuan.', 1],
      ['Labuan', 115.22, 5.32, 'Labuan', 'Wilayah Persekutuan', 'Pusat perniagaan dan kewangan antarabangsa di luar pantai Sabah.', 1]] },
    s: { nama: 'Asia Tenggara', jenis: 'negara', lihat: { Semua: [91, -11.5, 142, 28.6] }, isi: [
      ['MY', 102.2, 4.1, 'Malaysia', 'Kuala Lumpur', 'Terdiri daripada Semenanjung Malaysia, Sabah dan Sarawak.'],
      ['ID', 113.5, -0.8, 'Indonesia', 'Jakarta', 'Negara kepulauan yang paling ramai penduduk di Asia Tenggara.'],
      ['TH', 101, 15.6, 'Thailand', 'Bangkok', 'Dataran Chao Phraya terkenal dengan penanaman padi.'],
      ['PH', 121.3, 16.2, 'Filipina', 'Manila', 'Negara kepulauan di Lingkaran Api Pasifik.'],
      ['VN', 107.6, 15.6, 'Vietnam', 'Hanoi', 'Sungai Mekong bermuara di selatan negara ini.'],
      ['LA', 103.2, 19.2, 'Laos', 'Vientiane', 'Satu-satunya negara Asia Tenggara yang tidak mempunyai pantai.'],
      ['KH', 104.8, 12.3, 'Kemboja', 'Phnom Penh', 'Tonle Sap ialah tasik air tawar terbesar di Asia Tenggara.'],
      ['MM', 96, 21, 'Myanmar', 'Naypyidaw', 'Sungai Irrawaddy mengalir dari utara ke selatan negara ini.'],
      ['SG', 103.82, 1.35, 'Singapura', 'Singapura', 'Pusat kewangan dan pelabuhan dunia di selatan Johor.', 1],
      ['BN', 114.7, 4.6, 'Brunei', 'Bandar Seri Begawan', 'Negara kecil di pulau Borneo yang kaya dengan petroleum.', 1],
      ['TL', 125.8, -8.8, 'Timor-Leste', 'Dili', 'Negara termuda di Asia Tenggara dan ahli ASEAN yang ke-11.', 1]] },
    w: { nama: 'Benua dan lautan', jenis: 'benua atau lautan', titik: 1, lihat: { Dunia: [-180, -86, 180, 84] }, isi: [
      ['', 90, 47, 'Asia', 'Benua', 'Benua yang paling luas dan paling ramai penduduk.'], ['', 20, 4, 'Afrika', 'Benua', 'Garisan Khatulistiwa melintasi bahagian tengah benua ini.'],
      ['', 22, 52, 'Eropah', 'Benua', 'Bersambung dengan Asia di sebelah timur.'], ['', -102, 42, 'Amerika Utara', 'Benua', 'Prairi ialah kawasan rumput yang luas di benua ini.'],
      ['', -60, -12, 'Amerika Selatan', 'Benua', 'Lembangan Amazon dan Banjaran Andes terletak di sini.'], ['', 134, -23, 'Australia (Oceania)', 'Benua', 'Benua yang paling kecil.'], ['', 40, -78, 'Antartika', 'Benua', 'Benua yang paling sejuk, terletak di Kutub Selatan.'],
      ['', -140, 5, 'Lautan Pasifik', 'Lautan', 'Lautan yang paling luas dan paling dalam.'], ['', -35, 28, 'Lautan Atlantik', 'Lautan', 'Memisahkan Amerika daripada Eropah dan Afrika.'], ['', 76, -34, 'Lautan Hindi', 'Lautan', 'Terletak di selatan benua Asia.'], ['', -20, 76, 'Lautan Artik', 'Lautan', 'Lautan yang paling kecil, di sekitar Kutub Utara.'], ['', -110, -61, 'Lautan Selatan', 'Lautan', 'Mengelilingi Antartika.']] },
  };
  const pick = (a) => a[Math.floor(Math.random() * a.length)], shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const xy = (M, lo, la) => [(lo - M.b[0]) * M.k, (M.b[3] - la) * M.k];
  const kotak = (k, v) => { const M = G[k], b = DATA[k].lihat[v] || Object.values(DATA[k].lihat)[0], [x, y] = xy(M, b[0], b[3]); return [x, y, (b[2] - b[0]) * M.k, (b[3] - b[1]) * M.k].map((n) => +n.toFixed(1)); };

  /* o: { k, v (zum), nama: tunjuk nama?, pilih: indeks, betul, salah } */
  function svg({ k, v, nama = true, pilih = -1, betul = -1, salah = -1, label = '' }) {
    const M = G[k], D = DATA[k], vb = kotak(k, v), u = vb[2] / 360, isi = D.isi;
    const warna = (i) => (i === betul ? '#1d8a53' : i === salah ? '#e5484d' : i === pilih ? '#0b7d62' : W[i % W.length]);
    const idx = Object.fromEntries(isi.map((x, i) => [x[0], i]));
    let land = '', titik = '', teks = '';
    Object.entries(M.c).forEach(([key, d]) => { const i = idx[key]; land += i === undefined ? `<path d="${d}" fill="${key === 'L' ? '#cfe3a8' : '#e9e6dc'}" stroke="#b9b29c" stroke-width="${(0.5 * u).toFixed(2)}"/>` : `<path class="pk" data-p="${i}" d="${d}" fill="${warna(i)}" stroke="#4b5a4f" stroke-width="${(0.6 * u).toFixed(2)}"/>`; });
    const semua = vb[2] > 700; // peta Malaysia penuh: nama negeri di Semenanjung terlalu rapat
    isi.forEach((x, i) => {
      const [X, Y] = xy(M, x[1], x[2]); if (X < vb[0] || X > vb[0] + vb[2] || Y < vb[1] || Y > vb[1] + vb[3]) return;
      const t = D.titik, aktif = i === pilih || i === betul || i === salah, laut = x[4] === 'Lautan';
      if (x[6] || t) titik += `<g class="pk" data-p="${i}"><circle cx="${X.toFixed(1)}" cy="${Y.toFixed(1)}" r="${((t ? 15 : 9) * u).toFixed(1)}" fill="transparent"/><circle cx="${X.toFixed(1)}" cy="${Y.toFixed(1)}" r="${((t ? 7 : 4) * u).toFixed(1)}" fill="${aktif ? warna(i) : laut ? '#2f7fe0' : '#d9372c'}" stroke="#fff" stroke-width="${(1.3 * u).toFixed(1)}"/></g>`;
      if ((nama && !(semua && k === 'm' && !['Sabah', 'Sarawak', 'Johor', 'Pahang'].includes(x[0]) && !aktif)) || aktif) { const z = (aktif ? 11.5 : 9) * u, dy = x[6] || t ? (x[0] === 'Kuala Lumpur' ? -6 : t ? -10 : x[0] === 'Putrajaya' ? 4 : 13) * u : z / 3, wd = x[3].length * z * 0.3, xx = Math.max(vb[0] + wd + 3 * u, Math.min(vb[0] + vb[2] - wd - 3 * u, x[0] === 'Putrajaya' ? X - wd - 6 * u : X)); teks += `<text x="${xx.toFixed(1)}" y="${(Y + dy).toFixed(1)}" font-size="${z.toFixed(1)}" font-weight="900" text-anchor="middle" fill="#1c2b3f" stroke="#fff" stroke-width="${(2.6 * u).toFixed(1)}" stroke-linejoin="round" paint-order="stroke">${x[3]}</text>`; }
    });
    return `<svg class="peta-svg" viewBox="${vb.join(' ')}" role="img" aria-label="Peta ${D.nama}${label}"><rect x="${vb[0]}" y="${vb[1]}" width="${vb[2]}" height="${vb[3]}" fill="#cbe7f8"/>${land}${titik}<g pointer-events="none">${teks}</g></svg>`;
  }

  // ---------- kuiz (dipakai juga oleh permainan Cari di Peta) ----------
  function soalan(n, peta) {
    const bag = {}; return Array.from({ length: n }, (_, j) => {
      const k = peta[j % peta.length]; if (!bag[k] || !bag[k].length) bag[k] = shuffle(DATA[k].isi.map((_, i) => i));
      const i = bag[k].pop(), x = DATA[k].isi[i], v = k !== 'm' ? undefined : x[1] > 108 ? 'Sabah dan Sarawak' : 'Semenanjung';
      const guna = k !== 'w' && !x[6] && x[4] !== x[3] && Math.random() < 0.35;
      return { k, i, v, nama: x[3], fakta: x[5], q: guna ? `Di manakah ${k === 'm' ? 'negeri' : 'negara'} yang beribu ${k === 'm' ? 'negeri' : 'negara'} <b>${x[4]}</b>?` : `Di manakah <b>${x[3]}</b>?` };
    });
  }
  function tanya(el, q, cb) {
    let siap = false; el.innerHTML = svg({ k: q.k, v: q.v, nama: false });
    el.onclick = (e) => { const p = e.target.closest('.pk'); if (!p || siap) return; siap = true; const i = +p.dataset.p, ok = i === q.i; el.innerHTML = svg({ k: q.k, v: q.v, nama: false, betul: q.i, salah: ok ? -1 : i }); cb(ok, DATA[q.k].isi[i][3]); };
  }

  // ---------- makmal ----------
  const DEG = Math.PI / 180, ARAH = ['Utara', 'Timur Laut', 'Timur', 'Tenggara', 'Selatan', 'Barat Daya', 'Barat', 'Barat Laut'];
  const st = { tab: 'm', mod: 'teroka', v: '', pilih: -1, b: 60, skala: 50000, cm: 6, h: 45 };
  const arahDari = (b) => ARAH[Math.round(b / 45) % 8];
  function bearingSvg() {
    const a = st.b * DEG, x = 150 + 104 * Math.sin(a), y = 150 - 104 * Math.cos(a), R = 40, big = st.b > 180 ? 1 : 0;
    return `<svg id="labB" class="lab-svg" viewBox="-34 0 368 300" role="img" aria-label="Kompas dengan bearing ${st.b} darjah"><circle cx="150" cy="150" r="118" fill="#fff" stroke="#24304f" stroke-width="3"/>${Array.from({ length: 36 }, (_, i) => { const t = i * 10 * DEG, r = i % 9 ? 110 : 102; return `<path d="M${150 + 118 * Math.sin(t)} ${150 - 118 * Math.cos(t)}L${150 + r * Math.sin(t)} ${150 - r * Math.cos(t)}" stroke="#24304f" stroke-width="${i % 9 ? 1 : 2.5}"/>`; }).join('')}${[['U 0°', 150, 22], ['T 90°', 298, 155], ['S 180°', 150, 290], ['B 270°', 2, 155]].map(([t, X, Y]) => `<text x="${X}" y="${Y}" text-anchor="middle" font-size="13" font-weight="900" fill="#24304f">${t}</text>`).join('')}<path d="M150 150V50" stroke="#2f7fe0" stroke-width="3" stroke-dasharray="6 4"/>${st.b ? `<path d="M150 ${150 - R}A${R} ${R} 0 ${big} 1 ${150 + R * Math.sin(a)} ${150 - R * Math.cos(a)}" fill="none" stroke="#e07a1f" stroke-width="4"/>` : ''}<path d="M150 150L${x} ${y}" stroke="#d9372c" stroke-width="5" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="13" fill="#d9372c" stroke="#fff" stroke-width="3"/><circle cx="150" cy="150" r="6" fill="#24304f"/></svg>`;
  }
  const isiBearing = () => { const bb = (st.b + 180) % 360; return `<p class="lab-out">Bearing: <b>${st.b}°</b> · Arah terdekat: <b>${arahDari(st.b)}</b> · Bearing balik: <b>${bb}°</b></p>`; };
  const isiSkala = () => { const km = (st.cm * st.skala) / 100000; return `<div class="lab-bar"><i style="width:${st.cm * 5}%"></i></div><p class="lab-out"><b>${String(st.cm)} cm</b> pada peta 1 : ${st.skala.toLocaleString('en').replace(/,/g, ' ')} = <b>${+km.toFixed(3)} km</b></p><p class="fine">${st.cm} × ${st.skala.toLocaleString('en').replace(/,/g, ' ')} = ${(st.cm * st.skala).toLocaleString('en').replace(/,/g, ' ')} cm. Bahagikan dengan 100 000 untuk mendapat km.</p>`; };
  // bukit dengan dua puncak: tinggi (m) pada kedudukan x, y dalam 0..1
  const tinggi = (x, y) => 105 * Math.exp(-(((x - 0.33) ** 2) / 0.022 + ((y - 0.5) ** 2) / 0.05)) + 68 * Math.exp(-(((x - 0.71) ** 2) / 0.014 + ((y - 0.46) ** 2) / 0.04));
  let kontur = '';
  function binaKontur() { // garisan kontur daripada fungsi tinggi (marching squares)
    if (kontur) return kontur; const N = 72, M = 48, s = [];
    for (let L = 20; L <= 100; L += 20) { let d = ''; for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) { const p = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]], h = p.map(([a, b]) => tinggi(a / N, b / M) - L), c = []; for (let e = 0; e < 4; e++) { const f = (e + 1) % 4; if (h[e] >= 0 !== h[f] >= 0) { const t = h[e] / (h[e] - h[f]); c.push([(p[e][0] + t * (p[f][0] - p[e][0])) * 5, (p[e][1] + t * (p[f][1] - p[e][1])) * 3.75]); } } for (let q = 0; q + 1 < c.length; q += 2) d += `M${c[q].map((v) => v.toFixed(1))}L${c[q + 1].map((v) => v.toFixed(1))}`; } s.push(`<path d="${d}" fill="none" stroke="#a4632b" stroke-width="${L === 100 ? 2.2 : 1.5}"/>`); }
    return (kontur = s.join(''));
  }
  function konturSvg() {
    const y = st.h / 100, P = Array.from({ length: 73 }, (_, i) => [i * 5, 290 - tinggi(i / 72, y) * 0.85]);
    const silang = []; for (let L = 20; L <= 100; L += 20) for (let i = 0; i < 72; i++) { const a = tinggi(i / 72, y) - L, b = tinggi((i + 1) / 72, y) - L; if (a >= 0 !== b >= 0) silang.push([(i + a / (a - b)) * 5, 290 - L * 0.85]); }
    return `<svg class="lab-svg lebar" viewBox="-30 0 400 310" role="img" aria-label="Garisan kontur di atas dan keratan rentas di bawah"><rect width="360" height="180" fill="#eaf6da" stroke="#8aa36b"/>${binaKontur()}<text x="119" y="94" text-anchor="middle" font-size="11" font-weight="900" fill="#7a4418">105 m</text><text x="256" y="87" text-anchor="middle" font-size="11" font-weight="900" fill="#7a4418">68 m</text><path d="M0 ${y * 180}H360" stroke="#d9372c" stroke-width="2.5"/><text x="-12" y="${y * 180 + 5}" text-anchor="middle" font-size="14" font-weight="900" fill="#d9372c">A</text><text x="366" y="${y * 180 + 5}" font-size="0">B</text>${[0, 20, 40, 60, 80, 100].map((L) => `<path d="M0 ${290 - L * 0.85}H360" stroke="#d6dbe6" stroke-width="1"/><text x="-4" y="${294 - L * 0.85}" text-anchor="end" font-size="10" fill="#55607a">${L}</text>`).join('')}${silang.map(([a, b]) => `<path d="M${a.toFixed(1)} ${y * 180}V${b.toFixed(1)}" stroke="#d9372c" stroke-width=".7" stroke-dasharray="3 3"/>`).join('')}<path d="M0 290L${P.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L')}L360 290Z" fill="#c98b4e" fill-opacity=".8" stroke="#7a4418" stroke-width="2"/></svg>`;
  }
  const makmal = () => `<div class="labs">
    <section class="card"><h3>🧭 Bearing</h3><p class="fine">Seret jarum merah atau gerakkan gelangsar. Bearing diukur dari Utara, ikut arah jam.</p><div id="lbS">${bearingSvg()}</div><label>Bearing<input type="range" min="0" max="359" value="${st.b}" data-lab="b"></label><div id="lbO" aria-live="polite">${isiBearing()}</div></section>
    <section class="card"><h3>📏 Skala dan jarak</h3><label>Skala peta<select data-lab="skala">${[25000, 50000, 100000, 250000].map((s) => `<option value="${s}" ${s === st.skala ? 'selected' : ''}>1 : ${s.toLocaleString('en').replace(/,/g, ' ')}</option>`).join('')}</select></label><label>Jarak di peta (cm)<input type="range" min="0.5" max="20" step="0.5" value="${st.cm}" data-lab="cm"></label><div id="lsO" aria-live="polite">${isiSkala()}</div></section>
    <section class="card lebar"><h3>⛰️ Kontur dan keratan rentas</h3><p class="fine">Gerakkan garisan merah. Lihat bagaimana bentuk bukit dari sisi berubah. Sela kontur: 20 m.</p><div id="lkS">${konturSvg()}</div><label>Kedudukan garisan keratan<input type="range" min="5" max="95" value="${st.h}" data-lab="h"></label><p class="fine">💡 Kontur rapat bermaksud cerun curam. Kontur jarang bermaksud cerun landai.</p></section></div>`;

  // ---------- halaman ----------
  let kuiz = null;
  function kad() { const x = DATA[st.tab].isi[st.pilih]; if (!x) return `<p class="pk-info fine">👆 Ketik mana-mana ${DATA[st.tab].jenis} untuk melihat maklumatnya.</p>`; const n = st.tab === 'm' ? 'Ibu negeri' : 'Ibu negara'; return `<div class="pk-info"><h3>${x[3]}</h3><p>${st.tab === 'w' ? `<b>${x[4]}</b>` : /^Wilayah/.test(x[4]) ? `<b>${x[4]}</b>` : `${n}: <b>${x[4]}</b>`}</p><p>${x[5]}</p></div>`; }
  function isi() {
    if (st.tab === 'lab') return makmal();
    const D = DATA[st.tab], z = Object.keys(D.lihat); if (!D.lihat[st.v]) st.v = st.tab === 'm' && innerWidth < 700 ? 'Semenanjung' : z[0];
    const mod = `<div class="modesw"><button type="button" data-peta="teroka" class="${st.mod === 'teroka' ? 'on' : ''}">🔎 Teroka</button><button type="button" data-peta="kuiz" class="${st.mod === 'kuiz' ? 'on' : ''}">🎯 Kuiz</button></div>`;
    if (st.mod === 'kuiz') return `${mod}<div id="pkuiz"></div>`;
    return `${mod}${z.length > 1 ? `<div class="kchips">${z.map((n) => `<button type="button" class="btn sm ${n === st.v ? 'dark' : ''}" data-peta="zum" data-v="${n}">${n}</button>`).join('')}</div>` : ''}
      <div class="peta-kotak"><div id="psvg">${svg({ k: st.tab, v: st.v, pilih: st.pilih })}</div><div id="pkad" aria-live="polite">${kad()}</div></div>
      <div class="kchips pk-senarai">${D.isi.map((x, i) => `<button type="button" class="btn sm ${i === st.pilih ? 'dark' : ''}" data-peta="pilih" data-i="${i}">${x[3]}</button>`).join('')}</div>`;
  }
  const view = () => `<h2 class="page-t">🗺️ Peta</h2><p class="lead">Teroka peta, jawab kuiz peta dan cuba makmal peta.</p>
    <div class="tahun-tabs peta-tabs">${[['m', 'Malaysia'], ['s', 'Asia Tenggara'], ['w', 'Dunia'], ['lab', 'Makmal peta']].map(([k, n]) => `<button type="button" class="tt ${st.tab === k ? 'on' : ''}" data-peta="tab" data-t="${k}">${n}</button>`).join('')}</div>
    <div id="petaIsi">${isi()}</div><p class="fine">Peta: Natural Earth (domain awam). Garisan sempadan dipermudah untuk pembelajaran dan bukan rujukan rasmi sempadan.</p>`;
  const lukis = () => { const e = document.getElementById('petaIsi'); if (!e) return; e.innerHTML = isi(); document.querySelectorAll('.peta-tabs .tt').forEach((b) => b.classList.toggle('on', b.dataset.t === st.tab)); if (st.mod === 'kuiz' && st.tab !== 'lab') mulaKuiz(); };
  function mulaKuiz() { kuiz = { s: soalan(10, [st.tab]), n: 0, betul: 0 }; langkah(); }
  function langkah() {
    const e = document.getElementById('pkuiz'); if (!e) return; const q = kuiz.s[kuiz.n];
    if (!q) { e.innerHTML = `<section class="result"><div class="big-score ${kuiz.betul >= 8 ? 'great' : kuiz.betul >= 5 ? 'ok' : 'low'}">${kuiz.betul}/10</div><h2>${kuiz.betul >= 8 ? 'Hebat! Kamu pakar peta! 🏆' : 'Bagus! Cuba sekali lagi. 💪'}</h2><div class="actions-row center"><button type="button" class="btn primary" data-peta="kuiz">🔁 Kuiz baharu</button></div></section>`; return; }
    e.innerHTML = `<div class="qmeta"><span>Soalan ${kuiz.n + 1} / 10</span><span class="tag">⭐ ${kuiz.betul}</span></div><div class="gbig txt">${q.q}</div><div class="gpeta"></div><div class="gmsg" role="status">Ketik pada peta.</div>`;
    tanya(e.querySelector('.gpeta'), q, (ok, d) => { if (ok) kuiz.betul++; if (window.SFX) ok ? SFX.correct() : SFX.wrong(); const m = e.querySelector('.gmsg'); m.className = 'gmsg ' + (ok ? 'ok' : 'bad'); m.innerHTML = `${ok ? '✅ Betul!' : `💡 Itu ${d}. <b>${q.nama}</b> berwarna hijau.`} ${q.fakta} <div class="actions-row center"><button type="button" class="btn primary" data-peta="lagi">${kuiz.n < 9 ? 'Seterusnya ➜' : 'Lihat keputusan 🏁'}</button></div>`; });
  }
  document.addEventListener('click', (e) => {
    const p = e.target.closest('#psvg .pk'); if (p) { st.pilih = +p.dataset.p; return lukis(); }
    const b = e.target.closest('[data-peta]'); if (!b) return; const a = b.dataset.peta;
    if (a === 'tab') { st.tab = b.dataset.t; st.pilih = -1; st.v = ''; }
    if (a === 'teroka' || a === 'kuiz') st.mod = a;
    if (a === 'zum') st.v = b.dataset.v;
    if (a === 'pilih') { st.pilih = +b.dataset.i; if (st.tab === 'm' && st.v !== 'Semua') st.v = DATA.m.isi[st.pilih][1] > 108 ? 'Sabah dan Sarawak' : 'Semenanjung'; }
    if (a === 'lagi') { kuiz.n++; return langkah(); }
    lukis();
  });
  const labB = () => { document.getElementById('lbS').innerHTML = bearingSvg(); document.getElementById('lbO').innerHTML = isiBearing(); };
  document.addEventListener('input', (e) => { const l = e.target.dataset && e.target.dataset.lab; if (!l) return; st[l] = +e.target.value; if (l === 'b') labB(); else if (l === 'h') document.getElementById('lkS').innerHTML = konturSvg(); else document.getElementById('lsO').innerHTML = isiSkala(); });
  let seret = false; const putar = (e) => { const s = document.getElementById('labB'); if (!s) return; const r = s.getBoundingClientRect(), a = Math.atan2(e.clientX - r.left - r.width / 2, r.top + r.height / 2 - e.clientY) / DEG; st.b = Math.round((a + 360) % 360) % 360; labB(); document.querySelector('[data-lab="b"]').value = st.b; };
  document.addEventListener('pointerdown', (e) => { if (e.target.closest && e.target.closest('#labB')) { seret = true; putar(e); } });
  document.addEventListener('pointermove', (e) => { if (seret) putar(e); }); ['pointerup', 'pointercancel'].forEach((n) => document.addEventListener(n, () => { seret = false; }));
  window.PETA = { view, soalan, tanya, svg, DATA, siap: () => { if (st.mod === 'kuiz' && st.tab !== 'lab') mulaKuiz(); }, buka: (t) => { if (DATA[t] || t === 'lab') { st.tab = t; st.pilih = -1; st.v = ''; st.mod = 'teroka'; } }, tinggi };
})();
