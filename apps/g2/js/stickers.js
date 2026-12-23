/* Album Pelekat Haiwan: ganjaran yang boleh dikumpul, dengan gurauan bertema geografi. */
(function () {
  // [id, haiwan, aksesori, tahap (1 biasa, 2 jarang, 3 epik, 4 legenda), nama, gurauan, bunyi]
  const RAW = [
    ['kucing', '🐱', '🧭', 1, 'Kucing Kompas', 'Utara? Ikut bau ikan!', 'meow'],
    ['ayam', '🐔', '🌅', 1, 'Ayam Matahari Terbit', 'Kokok! Matahari terbit di timur!', 'cluck'],
    ['katak', '🐸', '🌧️', 2, 'Katak Musim Hujan', 'Hujan perolakan! Ribbit!', 'ribbit'],
    ['kambing', '🐐', '🗺️', 3, 'Kambing Pembaca Peta', 'Saya baca peta dulu, baru makan. Eh?', 'baa'],
    ['monyet', '🐒', '🍌', 1, 'Monyet Eksport', 'Pisang ini untuk eksport!', 'squeak'],
    ['siput', '🐌', '🏖️', 1, 'Siput Enapan', 'Perlahan-lahan, lama-lama jadi delta.', 'boing'],
    ['itik', '🦆', '🌊', 1, 'Itik Dataran Banjir', 'Banjir? Saya panggil itu kolam!', 'quack'],
    ['lembu', '🐄', '🌾', 1, 'Lembu Savana', 'Rumput luas, hati puas. Moo!', 'moo'],
    ['anjing', '🐶', '🔍', 1, 'Anjing Kerja Lapangan', 'Soal selidik siap. Woof!', 'woof'],
    ['ketam', '🦀', '🌱', 2, 'Ketam Paya Bakau', 'Akar bakau, rumah saya!', 'chomp'],
    ['gajah', '🐘', '🧠', 2, 'Gajah Ingat Ibu Negeri', 'Kangar, Alor Setar, Ipoh. Saya ingat semua!', 'trumpet'],
    ['panda', '🐼', '🎋', 1, 'Panda Hutan Buluh', 'Tolong jaga habitat saya.', 'grunt'],
    ['penguin', '🐧', '🧊', 1, 'Penguin Antartika', 'Musim panas pun sejuk di sini!', 'honk'],
    ['burunghantu', '🦉', '🎓', 3, 'Burung Hantu KBAT', 'Mengapa? Bagaimana? Hoo!', 'hoot'],
    ['musang', '🦊', '📐', 1, 'Musang Bearing', 'Dari A ke B, ikut arah jam!', 'squeak'],
    ['beruang', '🐻', '🏕️', 1, 'Beruang Khemah', 'Bawa peta, jangan sesat.', 'growl'],
    ['koala', '🐨', '💤', 1, 'Koala Zon Masa', 'Di Australia sudah malam. Zzz.', 'snore'],
    ['singa', '🦁', '☀️', 3, 'Singa Savana', 'Panas dan kering? Biasa sahaja!', 'roar'],
    ['zirafah', '🦒', '🌳', 2, 'Zirafah Lapisan Renjong', 'Saya nampak kanopi dari atas!', 'boing'],
    ['kudabelang', '🦓', '⛰️', 1, 'Kuda Belang Kontur', 'Jalur saya rapat. Curam!', 'honk'],
    ['badakair', '🦛', '💧', 2, 'Badak Air Tasik', 'Tasik ini zon rehat saya.', 'grunt'],
    ['unta', '🐫', '🏜️', 1, 'Unta Gurun', 'Hujan? Apa itu hujan?', 'grunt'],
    ['kanggaru', '🦘', '🌏', 1, 'Kanggaru Benua Kecil', 'Benua paling kecil, lompatan paling besar!', 'boing'],
    ['arnab', '🐰', '📒', 2, 'Arnab Legenda Peta', 'Simbol ini bermaksud lobak!', 'squeak'],
    ['tupai', '🐿️', '♻️', 2, 'Tupai Kitar Semula', 'Simpan, guna semula, kitar semula!', 'kaching'],
    ['landak', '🦔', '🏔️', 1, 'Landak Gunung Lipat', 'Duri saya banjaran kecil.', 'squeak'],
    ['kelawar', '🦇', '🪨', 2, 'Kelawar Gua Batu Kapur', 'Stalaktit? Saya pun tergantung!', 'chirp'],
    ['sotong', '🐙', '🖌️', 2, 'Sotong Pelukis Peta', 'Lapan tangan, lapan arah!', 'bubble'],
    ['jerung', '🦈', '🌬️', 3, 'Jerung Laut China Selatan', 'Monsun datang, saya selam!', 'chomp'],
    ['paus', '🐳', '🌊', 2, 'Paus Lautan Pasifik', 'Lautan paling luas, baru muat!', 'splash'],
    ['lumbalumba', '🐬', '🧭', 1, 'Lumba-lumba Pandu Arah', 'Ikut saya ke pelabuhan!', 'chirp'],
    ['flamingo', '🦩', '💃', 2, 'Flamingo Tasik Masin', 'Satu kaki, tetap seimbang.', 'honk'],
    ['merak', '🦚', '📊', 3, 'Merak Carta Pai', 'Ekor saya 360 darjah!', 'fanfare'],
    ['kakaktua', '🦜', '📡', 1, 'Kakak Tua Telekomunikasi', 'Helo? Helo? Isyarat kuat!', 'chirp'],
    ['lebah', '🐝', '🌼', 2, 'Lebah Pendebunga', 'Tiada saya, kuranglah buah!', 'buzz'],
    ['kumbang', '🐞', '👥', 2, 'Kumbang Taburan', 'Titik saya tunjuk taburan penduduk.', 'buzz'],
    ['ramarama', '🦋', '🌿', 1, 'Rama-rama Hutan Hujan', 'Hutan dijaga, saya gembira.', 'chirp'],
    ['buaya', '🐊', '🏞️', 3, 'Buaya Muara', 'Hilir sungai, dataran saya!', 'chomp'],
    ['ikan', '🐟', '💦', 1, 'Ikan Sungai Bersih', 'Jangan buang sampah di sungai!', 'bubble'],
    ['kancil', '🦌', '🏞️', 3, 'Sang Kancil Tebing Sungai', 'Tebing luar dihakis, saya lompat dahulu!', 'squeak'],
    ['harimau', '🐯', '🇲🇾', 4, 'Harimau Malaya', 'Tinggal sedikit sahaja. Lindungi kami!', 'roar'],
    ['orangutan', '🦧', '🌴', 4, 'Orang Utan Borneo', 'Hutan ini rumah saya. Tolong jaga!', 'trumpet'],
    ['penyu', '🐢', '🏝️', 4, 'Penyu Pantai Timur', 'Pantai bersih, telur saya selamat.', 'bubble'],
    ['kenyalang', '🦤', '🏅', 4, 'Burung Kenyalang Emas', 'Terbang khas dari Bumi Kenyalang.', 'fanfare'],
  ];
  const RARITY = { 1: ['Biasa', 'Biasa', '#8bc34a'], 2: ['Jarang', 'Jarang', '#4c9aff'], 3: ['Epik', 'Epik', '#a259ff'], 4: ['Legenda', 'Legenda', '#ffb300'] };
  const list = RAW.map(([id, a, x, r, name, joke, snd]) => ({ id, a, x, r, name, joke, snd }));
  const byId = Object.fromEntries(list.map((s) => [s.id, s]));
  const tilt = (id) => { let h = 0; for (const c of id) h = (h * 31 + c.charCodeAt(0)) | 0; return ((h % 9) - 4) * 0.9; };
  function pick(luck = 0) { // luck 0..2 menaikkan peluang pelekat jarang
    const w = { 1: 60 - luck * 12, 2: 28 + luck * 4, 3: 10 + luck * 5, 4: 2 + luck * 3 };
    let r = Math.random() * (w[1] + w[2] + w[3] + w[4]), rar = 1;
    for (const k of [1, 2, 3, 4]) { r -= w[k]; if (r <= 0) { rar = k; break; } }
    const pool = list.filter((s) => s.r === rar);
    return pool[Math.floor(Math.random() * pool.length)];
  }
  function html(s, { locked = false, count = 0, big = false } = {}) {
    const [rn, , col] = RARITY[s.r];
    if (locked) return `<div class="stk locked" style="--rc:${col};--tilt:${tilt(s.id)}deg"><div class="stk-art"><span class="stk-a">${s.a}</span></div><div class="stk-n">???</div><div class="stk-r">${rn}</div></div>`;
    return `<div class="stk ${big ? 'big' : ''} r${s.r}" data-act="stksnd" data-id="${s.id}" role="button" title="🔊" style="--rc:${col};--tilt:${tilt(s.id)}deg">
      ${count > 1 ? `<span class="stk-c">×${count}</span>` : ''}
      <div class="stk-art"><span class="stk-a">${s.a}</span><span class="stk-x">${s.x}</span></div>
      <div class="stk-n">${s.name}</div><div class="stk-j">“${s.joke}”</div><div class="stk-r">${'★'.repeat(s.r)} ${rn}</div></div>`;
  }
  const sound = (id) => { const s = byId[id]; if (s && window.SFX) SFX.animal(s.snd); };
  window.STICKERS = { list, byId, pick, html, RARITY, sound };
})();
