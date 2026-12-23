/* Enjin soalan BahasaMagik: rawak berbenih (kod set = kertas yang sama) + penjana soalan.
   Setiap penjana memulangkan { q, choices[4], answer, steps[], kbat?, objOnly?, box? }.
   box = kotak perkataan yang dipaparkan semasa latihan subjektif. */
(function () {
  const B = window.BANK;
  // ---------- rawak berbenih ----------
  function hashStr(s) { let h = 1779033703 ^ s.length; for (let i = 0; i < s.length; i++) { h = Math.imul(h ^ s.charCodeAt(i), 3432918353); h = (h << 13) | (h >>> 19); } return h >>> 0; }
  function mulberry32(a) { return function () { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  let rnd = Math.random;
  const R = {
    seed(s) { rnd = s == null ? Math.random : mulberry32(hashStr(String(s))); },
    r: () => rnd(),
    int: (a, b) => Math.floor(rnd() * (b - a + 1)) + a,
    pick: (a) => a[Math.floor(rnd() * a.length)],
    chance: (p) => rnd() < p,
    shuffle(a) { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; },
    some(a, n) { return this.shuffle(a).slice(0, n); },
  };

  // ---------- pembantu ----------
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const blank = '<span class="blank">&nbsp;?&nbsp;</span>';
  const isi = (q, w) => q.replace('___', w);
  const paper = (q) => q.replace('___', blank);
  const SE = { orang: 'seorang', ekor: 'seekor', buah: 'sebuah', biji: 'sebiji', batang: 'sebatang', helai: 'sehelai', keping: 'sekeping', pucuk: 'sepucuk', kuntum: 'sekuntum', pasang: 'sepasang', bilah: 'sebilah', bentuk: 'sebentuk', utas: 'seutas', kaki: 'sekaki', laras: 'selaras', ikat: 'seikat', gulung: 'segulung', ulas: 'seulas', papan: 'sepapan', rumpun: 'serumpun', rangkap: 'serangkap', patah: 'sepatah', das: 'sedas' };
  const upto = (list, t, k = 'y') => list.filter((x) => (Array.isArray(x) ? x[k] : x[k]) <= t);
  function mcq(q, answer, wrong, steps, opt = {}) {
    const seen = new Set([answer]), w = [];
    for (const x of wrong) { if (!seen.has(x)) { seen.add(x); w.push(x); } if (w.length === 3) break; }
    const choices = R.shuffle([answer, ...w]);
    return { q, choices, answer, steps, box: opt.box === false ? null : choices, ...opt.extra, objOnly: !!opt.obj, kbat: !!opt.kbat };
  }
  const itemsOf = (topics, t) => topics.flatMap((k) => B.ISI[k].filter((x) => x.y1 <= t && x.y2 >= t));
  const G = {};

  // ---------- isi tempat kosong ----------
  G.isi = ({ t, topik }) => {
    const x = R.pick(itemsOf(topik, t));
    return mcq(`Pilih jawapan yang paling sesuai.<div class="ayat">${paper(x.q)}</div>`, x.a, R.shuffle(x.w), [x.why, `Ayat lengkap: ${isi(x.q, `<b>${x.a}</b>`)}`]);
  };
  // KBAT: cari satu ayat yang betul (atau satu yang salah) daripada empat ayat
  G.kbatAyat = ({ t, topik }) => {
    const four = R.some(itemsOf(topik, t), 4);
    if (R.chance(0.6)) {
      const [ok, ...bad] = four, wrong = bad.map((x) => isi(x.q, R.pick(x.w)));
      return mcq('Antara ayat berikut, yang manakah menggunakan perkataan dengan <b>betul</b>?', isi(ok.q, ok.a), wrong,
        [...bad.map((x) => `Sepatutnya "<b>${x.a}</b>": ${isi(x.q, `<b>${x.a}</b>`)} — ${x.why}`), `Jawapan: ${isi(ok.q, `<b>${ok.a}</b>`)} — ${ok.why}`], { obj: 1, kbat: 1 });
    }
    const [bad, ...ok] = four, wr = R.pick(bad.w);
    return mcq('Antara ayat berikut, yang manakah <b>salah</b>?', isi(bad.q, wr), ok.map((x) => isi(x.q, x.a)),
      [`Perkataan "${wr}" tidak sesuai dalam ayat itu.`, bad.why, `Ayat yang betul: ${isi(bad.q, `<b>${bad.a}</b>`)}`], { obj: 1, kbat: 1 });
  };

  // ---------- bunyi, suku kata & ejaan ----------
  const sk = (x) => x.s.join(' + ');
  G.sukuHilang = () => {
    const x = R.pick(B.SUKU.filter((y) => y.s.length >= 2 && y.w !== 'rama-rama')), i = R.int(0, x.s.length - 1), a = x.s[i];
    const same = B.SUKU.flatMap((y) => y.s).filter((s) => s !== a && Math.abs(s.length - a.length) <= 1);
    const show = x.s.map((s, k) => (k === i ? blank : `<span>${s}</span>`)).join('');
    const bad = R.shuffle([...new Set(same)]).filter((s) => !B.SUKU.some((y) => y.w === x.s.map((v, k) => (k === i ? s : v)).join('')));
    return mcq(`Lengkapkan perkataan ini dengan suku kata yang betul.<div class="gambar">${x.e}</div><div class="suku">${show}</div>`, a, bad, [`Sebut perlahan-lahan: ${sk(x)}`, `Perkataan: <b>${x.w}</b>`]);
  };
  G.kiraSuku = () => {
    const x = R.pick(B.SUKU.filter((y) => y.w !== 'rama-rama')), n = x.s.length;
    return mcq(`Berapakah suku kata dalam perkataan ini?<div class="gambar">${x.e}</div><div class="bigword">${x.w}</div>`, String(n), ['1', '2', '3', '4', '5'].filter((v) => v !== String(n)).sort((a, b) => Math.abs(a - n) - Math.abs(b - n)), ['Tepuk tangan bagi setiap suku kata.', `${sk(x)} = <b>${n}</b> suku kata`], { box: false });
  };
  G.eja = () => {
    const x = R.pick(B.SUKU.filter((y) => y.w.length >= 4 && y.w !== 'rama-rama')), V = 'aeiou', w = x.w, bad = new Set();
    let g = 0;
    while (bad.size < 3 && g++ < 80) {
      const pos = [...w].map((c, i) => (V.includes(c) ? i : -1)).filter((i) => i >= 0), i = R.pick(pos), v = R.pick([...V].filter((c) => c !== w[i]));
      const m = w.slice(0, i) + v + w.slice(i + 1); if (!B.SUKU.some((y) => y.w === m)) bad.add(m);
    }
    return mcq(`Eja nama bagi gambar ini.<div class="gambar">${x.e}</div>`, w, [...bad], [`Eja ikut suku kata: ${sk(x)}`, `Ejaan yang betul: <b>${w}</b>`], { box: false, extra: { hint: `Bermula dengan huruf "${w[0]}" · ${w.length} huruf` } });
  };
  G.bunyi = ({ jenis }) => {
    const x = R.pick(B.BUNYI.filter((y) => !jenis || jenis.includes(y[3])));
    const opt = { digraf: ['ng', 'ny', 'sy', 'kh'], diftong: ['ai', 'au', 'oi', 'ui'], 'vokal berganding': ['au', 'ai', 'ua', 'ui', 'ia'] }[x[3]];
    const full = x[0].replace('_', `<b>${x[1]}</b>`), emo = /[a-z]{3}/i.test(x[2]) ? `<div class="petunjuk">Petunjuk: ${x[2]}</div>` : `<div class="gambar">${x[2]}</div>`;
    return mcq(`Lengkapkan perkataan dengan ${x[3]} yang betul.${emo}<div class="suku">${x[0].replace('_', blank)}</div>`, x[1], R.shuffle(opt.filter((o) => o !== x[1])), [`${cap(x[3])} yang sesuai ialah "${x[1]}".`, `Perkataan: ${full}`]);
  };
  G.kbatSuku = () => {
    if (R.chance(0.5)) {
      const n = R.pick([2, 3]), a = R.pick(B.SUKU.filter((x) => x.s.length === n)), w = R.some(B.SUKU.filter((x) => x.s.length !== n), 3);
      return mcq(`Perkataan manakah yang mempunyai <b>${n} suku kata</b>?`, a.w, w.map((x) => x.w), [...[a, ...w].map((x) => `${sk(x)} = ${x.s.length}`), `Jawapan: <b>${a.w}</b>`], { kbat: 1 });
    }
    const a = R.pick(B.SUKU.filter((x) => 'aeiou'.includes(x.w[0]))), w = R.some(B.SUKU.filter((x) => !'aeiou'.includes(x.w[0])), 3);
    return mcq('Perkataan manakah yang <b>bermula dengan huruf vokal</b>?', a.w, w.map((x) => x.w), ['Huruf vokal ialah a, e, i, o dan u.', `<b>${a.w}</b> bermula dengan "${a.w[0]}".`], { kbat: 1 });
  };
  const ejaan = (t) => B.EJA.filter((x) => x.y1 <= t && x.y2 >= t);
  G.ejaan = ({ t }) => { const x = R.pick(ejaan(t)); return mcq('Ejaan manakah yang <b>betul</b>?', x.a, R.shuffle(x.w), [`Ejaan yang betul ialah <b>${x.a}</b>.`, 'Tulis perkataan itu tiga kali supaya lebih mudah diingat.']); };
  G.sunting = ({ t }) => {
    const x = R.pick(upto(B.SUNTING, t, 4)), others = x[0].replace(/[.,]/g, '').split(' ').filter((w) => !x[1].split(' ').includes(w));
    if (R.chance(0.5)) return mcq(`Cari perkataan yang <b>salah</b> dalam ayat ini.<div class="ayat">${x[0]}</div>`, x[1], R.shuffle(others), [x[3], `Ganti "${x[1]}" dengan <b>${x[2]}</b>: ${x[0].replace(x[1], `<b>${x[2]}</b>`)}`], { box: false });
    const pool = B.SUNTING.map((y) => y[2]).filter((w) => w.toLowerCase() !== x[2].toLowerCase());
    return mcq(`Perkataan yang bergaris itu salah. Pilih pembetulannya.<div class="ayat">${x[0].replace(x[1], `<u>${x[1]}</u>`)}</div>`, x[2], R.shuffle(pool), [x[3], `Ayat yang betul: ${x[0].replace(x[1], `<b>${x[2]}</b>`)}`]);
  };
  G.kbatSunting = ({ t }) => {
    const pool = upto(B.SUNTING, t, 4), four = R.some(pool, 4), fix = (x) => x[0].replace(x[1], x[2]), [ok, ...bad] = four;
    return mcq('Baca keempat-empat ayat dengan teliti. Ayat manakah yang <b>tiada kesalahan</b>?', fix(ok), bad.map((x) => x[0]), [...bad.map((x) => `"${x[1]}" sepatutnya "<b>${x[2]}</b>". ${x[3]}`), `Jawapan: <b>${fix(ok)}</b>`], { obj: 1, kbat: 1 });
  };

  // ---------- kata nama ----------
  const amAll = () => Object.values(B.NAMA.am).flat();
  G.namaAmKhas = () => {
    const khas = R.shuffle([...B.NAMA.khas.map((x) => x.k), ...B.NAMA.satu.map((x) => x[0])]), am = R.shuffle(amAll());
    return R.chance(0.5)
      ? mcq('Antara berikut, yang manakah <b>kata nama khas</b>?', khas[0], am, ['Kata nama khas ialah nama tertentu dan bermula dengan huruf besar.', `<b>${khas[0]}</b> ialah kata nama khas; yang lain ialah kata nama am.`])
      : mcq('Antara berikut, yang manakah <b>kata nama am</b>?', am[0], khas, ['Kata nama am ialah nama umum dan ditulis dengan huruf kecil.', `<b>${am[0]}</b> ialah kata nama am; yang lain ialah kata nama khas.`]);
  };
  G.namaKumpulan = () => {
    const ks = Object.keys(B.NAMA.am), k = R.pick(ks), a = R.pick(B.NAMA.am[k]);
    return mcq(`Perkataan manakah ialah kata nama am bagi <b>${k}</b>?`, a, R.shuffle(ks.filter((x) => x !== k)).map((x) => R.pick(B.NAMA.am[x])), [`Fikirkan maksud setiap perkataan.`, `<b>${cap(a)}</b> tergolong dalam kumpulan ${k}.`]);
  };
  G.namaContoh = () => {
    const x = R.pick(B.NAMA.khas), other = R.shuffle(B.NAMA.khas.filter((y) => y.am !== x.am && !(/jiran|guru|doktor/.test(y.am) && /jiran|guru|doktor/.test(x.am))));
    return mcq(`Pilih kata nama khas yang sesuai bagi <b>${x.am}</b>.`, x.k, other.map((y) => y.k), [`"${cap(x.am)}" ialah kata nama am.`, `Contoh nama khasnya ialah <b>${x.k}</b>.`]);
  };
  const lowerSome = (k) => { const p = k.split(' '), L1 = k.toLowerCase(), out = [L1]; if (p.length > 1) { out.push([p[0], ...p.slice(1).map((w) => w.toLowerCase())].join(' ')); out.push([p[0].toLowerCase(), ...p.slice(1)].join(' ')); } return out; };
  G.hurufBesar = () => { const x = R.pick(B.NAMA.khas); return mcq('Penulisan kata nama khas manakah yang <b>betul</b>?', x.k, lowerSome(x.k), ['Setiap perkataan dalam kata nama khas bermula dengan huruf besar.', `Jawapan: <b>${x.k}</b>`], { obj: 1 }); };
  G.kbatNama = () => {
    const F = [(k) => `Kami melawat ${k} pada cuti sekolah.`, (k) => `Bapa saudara saya pernah melihat ${k}.`, (k) => `Gambar ${k} terdapat dalam buku itu.`];
    const x = R.pick(B.NAMA.khas.filter((y) => /bandar|sungai|gunung|pulau|zoo|menara|tasik/.test(y.am))), f = R.pick(F), low = lowerSome(x.k);
    return mcq('Ayat manakah menggunakan <b>huruf besar</b> dengan betul?', f(x.k), [f(low[1]), f(low[0]), f(low[2])], ['Huruf besar digunakan pada awal ayat dan pada setiap perkataan dalam kata nama khas.', `Kata nama khas dalam ayat ini ialah <b>${x.k}</b>.`], { obj: 1, kbat: 1 });
  };

  // ---------- penjodoh bilangan ----------
  const BIL = ['dua', 'tiga', 'empat', 'lima', 'enam'];
  const pbUpto = (t) => B.PB.filter((x) => x.y <= t);
  const pbWrong = (x, t) => R.shuffle([...new Set(pbUpto(Math.max(t, 2)).map((y) => y.c[0]))].filter((c) => !x.c.includes(c)));
  G.penjodoh = ({ t }) => {
    if (t >= 4 && R.chance(0.15)) {
      const [n, a, y] = R.pick(B.KELOMPOK.filter((k) => k[2] <= t)), ex = { pisang: ['tandan'], kelapa: ['gugus'], pemuzik: ['pasukan'], askar: ['kumpulan'] }[n] || [];
      return mcq(`Lengkapkan frasa dengan penjodoh bilangan yang sesuai.<div class="ayat">dua ${blank} ${n}</div>`, a, R.shuffle([...B.KELOMPOK.map((k) => k[1]).filter((c) => c !== a && !ex.includes(c)), 'helai', 'pucuk']), [`"${cap(a)}" digunakan untuk ${n} dalam satu kumpulan.`, `Jawapan: dua <b>${a}</b> ${n}`]);
    }
    const x = R.pick(pbUpto(t).filter((y) => t < 3 || y.y >= t - 3)), a = x.c[0], n = R.int(2, 5);
    return mcq(`Lengkapkan frasa dengan penjodoh bilangan yang sesuai.${x.e && t <= 3 ? `<div class="gambar">${x.e.repeat(n)}</div>` : ''}<div class="ayat">${BIL[n - 2]} ${blank} ${x.n}</div>`, a, pbWrong(x, t), [`"${cap(a)}" digunakan untuk ${B.PB_ERTI[a]}.`, `Jawapan: ${BIL[n - 2]} <b>${a}</b> ${x.n}`]);
  };
  G.penjodohBenda = ({ t }) => {
    const a = R.pick(pbUpto(t)), c = a.c[0], w = R.shuffle(pbUpto(Math.max(t, 2)).filter((x) => !x.c.includes(c)));
    return mcq(`Perkataan manakah yang sesuai dengan penjodoh bilangan ini?<div class="ayat">${SE[c]} ${blank}</div>`, a.n, w.map((x) => x.n), [`"${cap(c)}" digunakan untuk ${B.PB_ERTI[c]}.`, `Jawapan: ${SE[c]} <b>${a.n}</b>`]);
  };
  G.kbatPenjodoh = ({ t }) => {
    const four = R.some(pbUpto(Math.max(t, 2)).filter((x) => t > 1 || x.y === 1), 4), bil = R.pick(BIL), [ok, ...bad] = four;
    const w = bad.map((x) => [x, pbWrong(x, t)[0]]);
    return mcq('Frasa manakah menggunakan penjodoh bilangan dengan <b>betul</b>?', `${bil} ${ok.c[0]} ${ok.n}`, w.map(([x, c]) => `${bil} ${c} ${x.n}`), [...bad.map((x) => `${cap(x.n)}: gunakan "<b>${x.c[0]}</b>"`), `${cap(ok.n)}: "<b>${ok.c[0]}</b>" sudah betul.`], { obj: 1, kbat: 1 });
  };

  // ---------- kata kerja ----------
  G.golongan = ({ gol }) => {
    const k = gol || R.pick(['nama', 'kerja', 'adjektif']), a = R.pick(B.GOL[k]), o = ['nama', 'kerja', 'adjektif'].filter((x) => x !== k);
    const w = [R.pick(B.GOL[o[0]]), R.pick(B.GOL[o[1]]), R.pick(B.GOL[o[0]]), R.pick(B.GOL[o[1]]), ...B.GOL[o[0]]];
    const M = { nama: 'nama orang, haiwan, benda atau tempat', kerja: 'perbuatan', adjektif: 'sifat atau keadaan' };
    return mcq(`Antara perkataan berikut, yang manakah <b>kata ${k}</b>?`, a, w, [`Kata ${k} menunjukkan ${M[k]}.`, `<b>${cap(a)}</b> ialah kata ${k}.`]);
  };
  G.tanda = ({ gol } = {}) => {
    const [s, k] = R.pick(B.TANDA.filter((x) => !gol || x[1] === gol)), w = s.match(/<(.+?)>/)[1];
    const uji = { nama: 'Perkataan ini menamakan orang, haiwan, benda atau tempat.', kerja: 'Perkataan ini menunjukkan perbuatan.', adjektif: 'Perkataan ini menerangkan sifat atau keadaan.' }[k];
    return mcq(`Perkataan bergaris dalam ayat ini ialah ...<div class="ayat">${s.replace(/<(.+?)>/, '<u>$1</u>')}</div>`, `kata ${k}`, R.shuffle(['kata nama', 'kata kerja', 'kata adjektif', 'kata hubung']), [uji, `"${w}" ialah <b>kata ${k}</b>.`]);
  };
  G.trans = () => {
    const x = R.pick(B.TRANS), a = x[1] ? 'kata kerja transitif' : 'kata kerja tak transitif';
    if (R.chance(0.45)) return mcq(`Apakah jenis kata kerja dalam ayat ini?<div class="ayat">${x[0]}</div>`, a, ['kata kerja transitif', 'kata kerja tak transitif', 'kata kerja pasif', 'kata adjektif'], [x[1] ? `Kata kerja itu mempunyai objek, iaitu "${x[2]}".` : 'Kata kerja itu tidak memerlukan objek; ayat sudah lengkap.', `Jawapan: <b>${a}</b>`]);
    const T = B.TRANS.filter((y) => y[1]), N = B.TRANS.filter((y) => !y[1]), one = R.chance(0.5);
    const [A, W] = one ? [R.pick(T), R.some(N, 3)] : [R.pick(N), R.some(T, 3)];
    return mcq(`Ayat manakah mengandungi <b>kata kerja ${one ? 'transitif' : 'tak transitif'}</b>?`, A[0], W.map((y) => y[0]), [one ? 'Kata kerja transitif memerlukan objek.' : 'Kata kerja tak transitif tidak memerlukan objek.', one ? `Objek dalam ayat jawapan ialah "<b>${A[2]}</b>".` : `<b>${A[0]}</b> sudah lengkap tanpa objek.`], { obj: 1 });
  };
  G.pasif = ({ diri }) => {
    const [s, me, di, d, o] = R.pick(B.AKTIF), O = cap(o), sl = s[0] === s[0].toLowerCase() ? s : (['Ali', 'Siti', 'Kumar'].includes(s) ? s : s.toLowerCase());
    if (diri && R.chance(0.6)) {
      const p = R.pick(['saya', 'kami', 'kita']);
      return mcq(`Tukarkan kepada <b>ayat pasif</b>.<div class="ayat">${cap(p)} ${me} ${o} itu.</div>`, `${O} itu ${p} ${d}.`, [`${O} itu ${di} oleh ${p}.`, `${O} itu ${p} ${me}.`, `${cap(p)} ${di} oleh ${o} itu.`], ['Pelaku ialah ganti nama diri pertama, maka jangan gunakan "di-" dan "oleh".', `Objek + ganti nama + kata dasar: <b>${O} itu ${p} ${d}.</b>`], { obj: 1, kbat: 1 });
    }
    if (R.chance(0.3)) return mcq(`Tukarkan kepada <b>ayat aktif</b>.<div class="ayat">${O} ${di} oleh ${sl}.</div>`, `${s} ${me} ${o}.`, [`${O} ${me} ${sl}.`, `${s} ${di} ${o}.`, `${s} ${me} oleh ${o}.`], ['Ayat aktif bermula dengan pelaku.', `Imbuhan "di-" bertukar menjadi "meN-": <b>${s} ${me} ${o}.</b>`], { obj: 1 });
    return mcq(`Tukarkan kepada <b>ayat pasif</b>.<div class="ayat">${s} ${me} ${o}.</div>`, `${O} ${di} oleh ${sl}.`, [`${O} ${me} oleh ${sl}.`, `${s} ${di} oleh ${o}.`, `${O} ${me} ${sl}.`], ['Objek dipindahkan ke awal ayat.', `Imbuhan "meN-" bertukar menjadi "di-": <b>${O} ${di} oleh ${sl}.</b>`], { obj: 1 });
  };
  G.kbatPasif = () => { const q = G.pasif({ diri: true }); q.kbat = true; return q; };
  G.kbatTeka = () => { const x = R.pick(B.TEKA); return mcq(`Teka-teki: siapakah atau apakah saya?<div class="ayat">${x[0]}</div>`, x[1], x[2], [`Petunjuk penting: ${x[3]}`, `Jawapan: <b>${x[1]}</b>`], { kbat: 1 }); };

  // ---------- kata adjektif, lawan & seerti ----------
  const TIKAI = [['tinggi', 'pendek'], ['panjang', 'rendah'], ['kasar', 'lembut'], ['keras', 'halus'], ['cepat', 'lewat'], ['awal', 'lambat'], ['kuat', 'lembut'], ['kecil', 'luas'], ['besar', 'sempit'], ['berani', 'lemah'], ['kuat', 'takut'], ['tebal', 'kurus'], ['gemuk', 'nipis'], ['bersih', 'busuk'], ['harum', 'kotor'], ['tua', 'moden'], ['naik', 'surut'], ['turun', 'pasang'], ['kalah', 'untung'], ['menang', 'rugi'], ['besar', 'ringan'], ['besar', 'nipis'], ['terang', 'malam'], ['siang', 'gelap'], ['maju', 'lemah'], ['pandai', 'cerdik']];
  const tikai = (a, b) => TIKAI.some(([x, y]) => (x === a && y === b) || (x === b && y === a));
  G.lawan = ({ t }) => {
    const list = upto(B.LAWAN, t, 2), p = R.pick(list), [x, y] = R.chance(0.5) ? [p[0], p[1]] : [p[1], p[0]];
    const w = R.shuffle(list.filter((q) => q !== p).flatMap((q) => [q[0], q[1]])).filter((z) => !tikai(x, z));
    return mcq(`Apakah <b>lawan</b> bagi perkataan ini?<div class="bigword">${x}</div>`, y, w, ['Perkataan berlawan mempunyai maksud yang bertentangan.', `Lawan bagi "${x}" ialah <b>${y}</b>.`]);
  };
  G.seerti = ({ t }) => {
    const list = upto(B.SERTI, t, 2), p = R.pick(list), [x, y] = R.chance(0.5) ? [p[0], p[1]] : [p[1], p[0]];
    const near = (z) => list.some((q) => q !== p && q.includes(z) && (q.includes(x) || q.includes(y)));
    const w = R.shuffle(list.filter((q) => q !== p).flatMap((q) => [q[0], q[1]])).filter((z) => z !== x && z !== y && !near(z));
    return mcq(`Pilih perkataan yang <b>seerti</b> (sama atau hampir sama maksudnya).<div class="bigword">${x}</div>`, y, w, ['Perkataan seerti mempunyai maksud yang sama atau hampir sama.', `"${cap(x)}" seerti dengan <b>${y}</b>.`]);
  };
  G.jenisAdj = ({ t }) => {
    const ks = t <= 3 ? ['warna', 'ukuran', 'bentuk', 'perasaan', 'pancaindera', 'jarak'] : ['perasaan', 'pancaindera', 'waktu', 'cara', 'bentuk', 'warna'];
    const k = R.pick(ks), a = R.pick(B.JENIS_ADJ[k]), w = R.shuffle(ks.filter((x) => x !== k)).map((x) => R.pick(B.JENIS_ADJ[x]));
    return mcq(`Antara berikut, yang manakah kata adjektif <b>${k}</b>?`, a, w, [`Kata adjektif ${k}: ${B.JENIS_ADJ[k].join(', ')}.`, `Jawapan: <b>${a}</b>`]);
  };
  G.kbatBanding = ({ t }) => { const x = R.pick(B.BANDING.filter((y) => y[4] <= t)); return mcq(`Fikirkan maksud ayat, kemudian pilih jawapan.<div class="ayat">${paper(x[0])}</div>`, x[1], R.shuffle(x[2]), [x[3], `Ayat lengkap: ${isi(x[0], `<b>${x[1]}</b>`)}`], { kbat: 1 }); };

  // ---------- pembentukan kata ----------
  G.men = ({ t }) => {
    const [d, a, r] = R.pick(upto(B.MEN, t, 3)), root = d;
    const w = R.shuffle([...new Set(['me' + root, 'mem' + root, 'men' + root, 'meng' + root, 'meny' + root, 'meny' + root.slice(1), 'mem' + root.slice(1)])].filter((x) => x !== a && !B.MEN.some((y) => y[1] === x)));
    return mcq(`Tambahkan awalan <b>meN-</b> pada kata dasar ini.<div class="bigword">meN- + ${d}</div>`, a, w, [B.MEN_SEBAB[r], `Jawapan: <b>${a}</b>`]);
  };
  G.di = () => {
    const im = R.chance(0.5), join = (x) => x.replace(' ', ''), split = (x) => x.replace(/^di/, 'di ');
    const a = im ? R.pick(B.DI.imbuhan) : R.pick(B.DI.sendi);
    const w = im ? [split(a), ...R.shuffle(B.DI.imbuhan.filter((x) => x !== a)).slice(0, 1).map(split), join(R.pick(B.DI.sendi))] : [join(a), ...R.some(B.DI.sendi.filter((x) => x !== a), 1).map(join), split(R.pick(B.DI.imbuhan))];
    return mcq('Ejaan manakah yang <b>betul</b>?', a, w, ['"di-" bersama kata kerja ditulis <b>rapat</b> (dimakan). "di" dan "ke" bersama nama tempat atau arah ditulis <b>jarak</b> (di rumah, ke atas).', `Jawapan: <b>${a}</b>`], { obj: 1 });
  };
  G.sisipan = () => {
    const [d, s, h] = R.pick(B.SISIP);
    return R.chance(0.5) ? mcq(`Kata dasar bagi perkataan ini ialah ...<div class="bigword">${h}</div>`, d, R.shuffle(B.SISIP.filter((x) => x[0] !== d).map((x) => x[0])), [`Sisipan ${s} diletakkan selepas huruf pertama kata dasar.`, `${d} + ${s} = <b>${h}</b>`])
      : mcq(`Apakah <b>sisipan</b> dalam perkataan ini?<div class="bigword">${h}</div>`, s, ['-el-', '-em-', '-er-', '-an'].filter((x) => x !== s), [`Kata dasarnya ialah "${d}".`, `${d} + <b>${s}</b> = ${h}`]);
  };
  G.kbatImbuhan = ({ t }) => {
    if (t >= 4 || R.chance(0.6)) return G.kbatAyat({ t, topik: ['imbuhan'] });
    const q = G.men({ t }); q.kbat = true; return q;
  };
  const JG = { penuh: 'kata ganda penuh', separa: 'kata ganda separa', berentak: 'kata ganda berentak' };
  const SG = { penuh: 'Seluruh kata dasar diulang.', separa: 'Hanya suku kata pertama kata dasar diulang.', berentak: 'Kata dasar diulang dengan perubahan bunyi tertentu.' };
  G.gandaJenis = ({ t }) => {
    const ks = t === 4 ? ['penuh', 'separa', 'berentak'] : Object.keys(JG), k = R.pick(ks), a = R.pick(B.GANDA[k]);
    if (R.chance(0.5)) return mcq(`Apakah jenis kata ganda ini?<div class="bigword">${a}</div>`, JG[k], [...Object.values(JG), 'kata majmuk'].filter((x) => x !== JG[k]), [SG[k], `Jawapan: <b>${JG[k]}</b>`]);
    const o = ks.filter((x) => x !== k);
    return mcq(`Antara berikut, yang manakah <b>${JG[k]}</b>?`, a, R.shuffle(o.flatMap((x) => R.some(B.GANDA[x], 2))), [SG[k], `Jawapan: <b>${a}</b>`]);
  };
  G.gandaLengkap = () => { const a = R.pick(B.GANDA.berentak), [x, y] = a.split('-'); return mcq(`Lengkapkan kata ganda berentak ini.<div class="bigword">${x}-${blank}</div>`, y, R.shuffle(B.GANDA.berentak.filter((z) => z !== a).map((z) => z.split('-')[1])), ['Kata ganda berentak perlu dihafal sebagai pasangan.', `Jawapan: <b>${a}</b>`]); };
  G.gandaPenuh = () => {
    const [n, w] = R.pick([['buku', 'Banyak buku tersusun di rak.'], ['rumah', 'Banyak rumah dibina di situ.'], ['murid', 'Ramai murid beratur di kantin.'], ['bunga', 'Banyak bunga kembang di taman.'], ['guru', 'Ramai guru menghadiri mesyuarat.'], ['kapal', 'Banyak kapal berlabuh di pelabuhan.'], ['kawan', 'Ramai kawan datang ke rumah saya.']]);
    const s = w.replace(/^(Banyak|Ramai) \w+/, '___');
    return mcq(`Pilih kata ganda yang <b>sama maksudnya</b> dengan perkataan bergaris.<div class="ayat">${w.replace(/^((?:Banyak|Ramai) \w+)/, '<u>$1</u>')}</div>`, `${cap(n)}-${n}`, [`Banyak ${n}-${n}`, `${cap(n)} ${n}`, `Se${n}`], ['Kata ganda penuh boleh menunjukkan banyak.', 'Jangan gunakan "banyak" bersama kata ganda.', isi(s, `<b>${cap(n)}-${n}</b>`)], { obj: 1 });
  };
  G.majmukEja = () => {
    const rapat = R.chance(0.5), sp = { antarabangsa: 'antara bangsa', bumiputera: 'bumi putera', jawatankuasa: 'jawatan kuasa', kakitangan: 'kaki tangan', matahari: 'mata hari', olahraga: 'olah raga', setiausaha: 'setia usaha', sukarela: 'suka rela', tandatangan: 'tanda tangan', tanggungjawab: 'tanggung jawab', warganegara: 'warga negara', suruhanjaya: 'suruhan jaya' };
    const a = rapat ? R.pick(B.MAJMUK.mantap) : R.pick(B.MAJMUK.bebas);
    const wm = R.shuffle(B.MAJMUK.mantap.filter((x) => x !== a)).map((x) => sp[x]), wb = R.shuffle(B.MAJMUK.bebas.filter((x) => x !== a)).map((x) => x.replace(' ', ''));
    return mcq('Ejaan kata majmuk manakah yang <b>betul</b>?', a, rapat ? [sp[a], wb[0], wm[0]] : [a.replace(' ', ''), wm[0], wb[0]], ['Kebanyakan kata majmuk dieja <b>terpisah</b>. Kata majmuk <b>mantap</b> dieja sebagai satu perkataan.', `Jawapan: <b>${a}</b>`], { obj: 1 });
  };
  G.majmukJenis = ({ t }) => {
    const ks = t >= 5 ? ['bebas', 'mantap', 'kiasan'] : ['bebas', 'mantap'], k = R.pick(ks), a = R.pick(B.MAJMUK[k]), n = { bebas: 'kata majmuk bebas', mantap: 'kata majmuk mantap', kiasan: 'kata majmuk kiasan' };
    const why = { bebas: 'Dua perkataan dieja terpisah dan membawa makna yang nyata.', mantap: 'Perkataan ini sudah dieja rapat sebagai satu perkataan.', kiasan: 'Maksudnya berlainan daripada maksud asal; ia ialah simpulan bahasa.' }[k];
    return mcq(`Apakah jenis kata majmuk ini?<div class="bigword">${a}</div>`, n[k], [...ks.filter((x) => x !== k).map((x) => n[x]), 'kata ganda separa', 'kata ganda penuh'], [why, `Jawapan: <b>${n[k]}</b>`]);
  };
  G.majmukPasang = () => { const x = R.pick(B.PASANG_MAJMUK); return mcq(`Lengkapkan kata majmuk ini.<div class="petunjuk">Petunjuk: ${x[2]}</div><div class="bigword">${x[0]} ${blank}</div>`, x[1], R.shuffle(B.PASANG_MAJMUK.filter((y) => y[0] !== x[0]).map((y) => y[1])).filter((w) => w !== x[1]), ['Kata majmuk terbentuk apabila dua perkataan digabungkan menjadi satu maksud.', `Jawapan: <b>${x[0]} ${x[1]}</b>`]); };
  G.kbatGanda = ({ t }) => {
    if (R.chance(0.5)) { const q = G.majmukEja(); q.kbat = true; return q; }
    const k = R.pick(Object.keys(JG)), o = Object.keys(JG).filter((x) => x !== k)[R.int(0, 1)], odd = R.pick(B.GANDA[o]), same = R.some(B.GANDA[k], 3);
    return mcq('Tiga daripada kata ganda ini <b>sama jenis</b>. Yang manakah <b>berlainan</b>?', odd, same, [`${same.join(', ')} ialah ${JG[k]}.`, `<b>${odd}</b> ialah ${JG[o]}. ${SG[o]}`], { kbat: 1 });
  };

  // ---------- ayat ----------
  G.jenisAyat = () => {
    const ks = Object.keys(B.JENIS_AYAT), k = R.pick(ks), s = R.pick(B.JENIS_AYAT[k]), N = B.NAMA_JENIS;
    if (R.chance(0.6)) return mcq(`Apakah jenis ayat ini?<div class="ayat">${s}</div>`, N[k], R.shuffle(ks.filter((x) => x !== k).map((x) => N[x])), [B.SEBAB_JENIS[k], `Jawapan: <b>${N[k]}</b>`]);
    return mcq(`Antara berikut, yang manakah <b>${N[k]}</b>?`, s, ks.filter((x) => x !== k).map((x) => R.pick(B.JENIS_AYAT[x])), [B.SEBAB_JENIS[k], `Jawapan: <b>${s}</b>`], { obj: 1 });
  };
  G.baca = () => { const [s, a, y] = R.pick(B.BACA), n = { '.': 'noktah ( . )', '?': 'tanda soal ( ? )', '!': 'tanda seru ( ! )' }; return mcq(`Apakah tanda baca yang sesuai di hujung ayat ini?<div class="ayat">${s} ${blank}</div>`, n[a], ['noktah ( . )', 'tanda soal ( ? )', 'tanda seru ( ! )', 'tanda koma ( , )'].filter((x) => x !== n[a]), [y, `${s}<b>${a}</b>`], { obj: 1 }); };
  G.tandaBaca = () => { const x = R.pick(B.TANDA_BACA); return mcq('Ayat manakah menggunakan <b>tanda baca dan huruf besar</b> dengan betul?', x[0], x[1], [x[2], `Jawapan: <b>${x[0]}</b>`], { obj: 1 }); };
  G.susunAyat = ({ t }) => {
    const x = R.pick(upto(B.SUSUN, t, 2)), w = R.shuffle(x[0].split(' '));
    return mcq(`Susun perkataan ini supaya menjadi ayat yang <b>betul dan bermakna</b>.<div class="kepingan">${w.map((y) => `<span>${y.replace(/^[A-Z]/, (c) => c.toLowerCase())}</span>`).join('')}</div>`, x[0] + '.', x[1].map((y) => y + '.'), ['Mulakan dengan subjek (siapa atau apa), kemudian predikat (apa yang dilakukan).', `Jawapan: <b>${x[0]}.</b>`], { obj: 1 });
  };
  G.subjek = () => {
    const [s, p] = R.pick(B.SP), S = R.chance(0.5), sw = s.split(' '), pw = p.split(' ');
    const w = S ? [cap(p), sw[0] + (sw.length > 1 ? '' : ' itu'), pw.slice(-1)[0], `${s} ${pw[0]}`] : [s, `${sw.slice(-1)[0]} ${pw[0]}`, sw[0], `${s} ${pw[0]}`];
    return mcq(`Apakah <b>${S ? 'subjek' : 'predikat'}</b> dalam ayat ini?<div class="ayat">${s} ${p}.</div>`, S ? s : p, w, ['Subjek ialah perkara yang diterangkan. Predikat menerangkan subjek.', `Subjek: <b>${s}</b>`, `Predikat: <b>${p}</b>`], { obj: 1 });
  };
  G.songsang = () => {
    if (R.chance(0.5)) { const x = R.pick(B.SONGSANG); return mcq(`Pilih <b>ayat songsang</b> bagi ayat ini.<div class="ayat">${x[0]}</div>`, x[1], [x[0], ...R.some(B.SONGSANG.filter((y) => y !== x), 2).map((y) => y[1])], ['Dalam ayat songsang, predikat atau sebahagiannya diletakkan di hadapan subjek.', `Jawapan: <b>${x[1]}</b>`], { obj: 1 }); }
    const [a, ...o] = R.some(B.SONGSANG, 4); return mcq('Antara ayat berikut, yang manakah <b>ayat songsang</b>?', a[1], o.map((x) => x[0]), ['Ayat susunan biasa bermula dengan subjek. Ayat songsang bermula dengan predikat.', `Susunan biasa: ${a[0]}`, `Songsang: <b>${a[1]}</b>`], { obj: 1 });
  };
  G.cantum = ({ t }) => { const x = R.pick(upto(B.CANTUM, t, 5)); return mcq(`Cantumkan dua ayat ini menjadi <b>satu ayat</b> yang betul.<div class="ayat">${x[0]}<br>${x[1]}</div>`, x[2], x[3], ['Pilih kata hubung yang sesuai dan jangan ulang perkara yang sama.', `Jawapan: <b>${x[2]}</b>`, ...(t >= 5 ? [`Ini ialah ayat majmuk ${x[4]}.`] : [])], { obj: 1, kbat: 1 }); };
  G.kbatCantum = G.cantum;
  G.tunggal = () => {
    const maj = R.chance(0.5), T = B.TUNGGAL.filter((x) => x[1]), M = B.TUNGGAL.filter((x) => !x[1]), [a, w] = maj ? [R.pick(M), R.some(T, 3)] : [R.pick(T), R.some(M, 3)];
    return mcq(`Antara berikut, yang manakah <b>ayat ${maj ? 'majmuk' : 'tunggal'}</b>?`, a[0], w.map((x) => x[0]), ['Ayat tunggal mempunyai satu subjek dan satu predikat. Ayat majmuk terbentuk daripada dua ayat atau lebih yang digabungkan.', `Jawapan: <b>${a[0]}</b>`], { obj: 1 });
  };

  // ---------- peribahasa ----------
  const peri = (t) => B.PERI.filter((x) => x.y <= t && x.y >= t - 3);
  const lain = (x, t) => R.shuffle(B.PERI.filter((y) => y.y <= Math.max(t, 3) && y.g !== x.g));
  G.periMaksud = ({ t }) => { const x = R.pick(peri(t)); return mcq(`Apakah maksud ${x.j} ini?<div class="bigword">${x.p}</div>`, x.m, lain(x, t).map((y) => y.m), [`Maksud "${x.p}" ialah <b>${x.m}</b>.`, `Contoh: ${x.s}`], { obj: 1 }); };
  G.periSebut = ({ t }) => { const x = R.pick(peri(t)); return mcq(`Peribahasa manakah yang membawa maksud ini?<div class="ayat">${cap(x.m)}</div>`, x.p, lain(x, t).map((y) => y.p), [`Jawapan: <b>${x.p}</b>`, `Contoh: ${x.s}`], { obj: x.p.length > 28 }); };
  G.periLengkap = ({ t }) => {
    const list = B.PERI.filter((x) => x.y <= Math.max(t, 3) && x.p.split(' ').length >= 3), x = R.pick(list), ws = x.p.split(' '), a = ws[ws.length - 1];
    return mcq(`Lengkapkan peribahasa ini.<div class="ayat">${ws.slice(0, -1).join(' ')} ${blank}</div>`, a, R.shuffle(list.filter((y) => y.g !== x.g).map((y) => y.p.split(' ').pop())), [`Peribahasa penuh: <b>${x.p}</b>`, `Maksud: ${x.m}.`]);
  };
  G.periJenis = ({ t }) => { const x = R.pick(peri(t).concat(B.PERI.filter((y) => y.j === 'perumpamaan' && y.y <= t)).filter((y) => y.j !== 'peribahasa')); return mcq(`"${cap(x.p)}" ialah sejenis ...`, x.j, ['simpulan bahasa', 'perumpamaan', 'pantun', 'sajak'].filter((y) => y !== x.j), [x.j === 'perumpamaan' ? 'Perumpamaan bermula dengan kata seperti "seperti", "bagai", "bak" atau "umpama".' : 'Simpulan bahasa ialah rangkaian dua atau tiga perkataan yang membawa maksud kiasan.', `Jawapan: <b>${x.j}</b>`]); };
  G.kbatPeri = ({ t }) => { const x = R.pick(peri(t)); return mcq(`Peribahasa manakah yang <b>paling sesuai</b> dengan situasi ini?<div class="ayat">${x.s}</div>`, x.p, lain(x, t).map((y) => y.p), [`Situasi ini menggambarkan: ${x.m}.`, `Jawapan: <b>${x.p}</b>`], { obj: x.p.length > 28, kbat: 1 }); };

  // ---------- pemahaman ----------
  function faham(t, kb) {
    const T = R.pick(B.FAHAM[t]), x = R.pick(T.q.filter((q) => (kb ? q[4] : !q[4])));
    const q = mcq(`<div class="petikan"><b>${T.t}</b><p>${T.p}</p></div>${x[0].includes('___') ? paper(x[0]) : x[0]}`, x[1], x[2], [x[3], `Jawapan: <b>${x[1]}</b>`], { kbat: kb, obj: x[1].length > 28 });
    q.petikan = T.t; q.key = T.t + x[0]; return q;
  }
  G.faham = ({ t }) => faham(t, false);
  G.kbatFaham = ({ t }) => faham(t, true);

  window.ENGINE = { R, G, cap, isi, blank, itemsOf, pbUpto, pbWrong, tikai };
})();
