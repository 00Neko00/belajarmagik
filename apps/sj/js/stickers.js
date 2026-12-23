/* Album Pelekat Haiwan: ganjaran yang boleh dikumpul, dengan gurauan bertema sejarah. */
(function () {
  // [id, haiwan, aksesori, tahap (1 biasa, 2 jarang, 3 epik, 4 legenda), nama, gurauan, bunyi]
  const RAW = [
    ['kucing', '🐱', '🕶️', 1, 'Kucing Diraja', 'Beta mahu ikan. Titah beta!', 'meow'],
    ['ayam', '🐔', '⏰', 1, 'Ayam Awal Pagi', 'Kokok! Bangun, sejarah menanti!', 'cluck'],
    ['katak', '🐸', '👑', 2, 'Sultan Katak', 'Daulat Tuanku! Ribbit!', 'ribbit'],
    ['kambing', '🐐', '📜', 3, 'Kambing Manuskrip', 'Saya baca dulu, baru makan. Eh?', 'baa'],
    ['monyet', '🐒', '🍌', 1, 'Monyet Barter', 'Tukar pisang dengan garam?', 'squeak'],
    ['siput', '🐌', '🦪', 1, 'Siput Gua Cha', 'Rumah saya sudah jadi artifak.', 'boing'],
    ['itik', '🦆', '⛵', 1, 'Itik Belayar', 'Ikut angin monsun, sampai Melaka.', 'quack'],
    ['lembu', '🐄', '🌾', 1, 'Lembu Neolitik', 'Bertani lebih kenyang daripada memburu. Moo!', 'moo'],
    ['anjing', '🐶', '🔍', 1, 'Anjing Arkeologi', 'Tulang ini umur 10 000 tahun!', 'woof'],
    ['ketam', '🦀', '🪙', 2, 'Ketam Saudagar', 'Jalan tepi, untung tepat!', 'chomp'],
    ['gajah', '🐘', '🧠', 2, 'Gajah Ingat Tarikh', 'Gajah tak pernah lupa 31 Ogos 1957.', 'trumpet'],
    ['panda', '🐼', '🏮', 1, 'Panda Utusan Ming', 'Bawa hadiah dari China untuk Sultan.', 'grunt'],
    ['penguin', '🐧', '🧊', 1, 'Penguin Zaman Air Batu', 'Pleistosen? Cuaca kegemaran saya!', 'honk'],
    ['burunghantu', '🦉', '🎓', 3, 'Burung Hantu KBAT', 'Mengapa? Bagaimana? Hoo!', 'hoot'],
    ['musang', '🦊', '🕵️', 1, 'Musang Penyiasat', 'Mana buktinya?', 'squeak'],
    ['beruang', '🐻', '🏕️', 1, 'Beruang Gua Niah', 'Gua ini selesa sejak dahulu kala.', 'growl'],
    ['koala', '🐨', '💤', 1, 'Koala Satu Abad', 'Kejutkan saya 100 tahun lagi.', 'snore'],
    ['singa', '🦁', '🏝️', 3, 'Singa Temasik', 'Nama saya ada pada Singapura!', 'roar'],
    ['zirafah', '🦒', '🔭', 2, 'Zirafah Pengawal Kota', 'Nampak kapal Portugis dari jauh!', 'boing'],
    ['kudabelang', '🦓', '🎏', 1, 'Kuda Belang Empat Belas', 'Cuba kira jalur saya. Ada 14?', 'honk'],
    ['badakair', '🦛', '⚓', 2, 'Badak Air Bendahara', 'Tenang, bijaksana dan berat.', 'grunt'],
    ['unta', '🐫', '🧂', 1, 'Unta Kafilah', 'Berdagang jauh pun tetap jujur.', 'grunt'],
    ['kanggaru', '🦘', '🗓️', 1, 'Kanggaru Garis Masa', 'Lompat dari 1511 terus ke 1641!', 'boing'],
    ['arnab', '🐰', '📒', 2, 'Arnab Catatan', 'Tulis nota sekarang, ingat selamanya.', 'squeak'],
    ['tupai', '🐿️', '🏺', 2, 'Tupai Tembikar', 'Simpan makanan gaya Neolitik.', 'kaching'],
    ['landak', '🦔', '🗡️', 1, 'Landak Laksamana', 'Senjata saya sentiasa bersedia.', 'squeak'],
    ['kelawar', '🦇', '🌙', 2, 'Kelawar Gua Lama', 'Saya jiran Orang Perak.', 'chirp'],
    ['sotong', '🐙', '🖋️', 2, 'Sotong Juru Tulis', 'Dakwat sendiri, tulis Jawi laju-laju.', 'bubble'],
    ['jerung', '🦈', '🏴‍☠️', 3, 'Jerung Selat Melaka', 'Kapal dagang lalu, saya kawal!', 'chomp'],
    ['paus', '🐳', '🌊', 2, 'Paus Pentas Sunda', 'Dulu darat, sekarang tempat saya!', 'splash'],
    ['lumbalumba', '🐬', '🧭', 1, 'Lumba-lumba Pandu Arah', 'Ikut saya ke pelabuhan entrepot.', 'chirp'],
    ['flamingo', '🦩', '💃', 2, 'Flamingo Ngajat', 'Satu kaki pun boleh menari.', 'honk'],
    ['merak', '🦚', '✨', 3, 'Merak Istana', 'Pakaian rasmi saya siap setiap hari.', 'fanfare'],
    ['kakaktua', '🦜', '🗣️', 1, 'Kakak Tua Sumber Lisan', 'Saya dengar sendiri! Saya dengar sendiri!', 'chirp'],
    ['lebah', '🐝', '🤝', 2, 'Lebah Bersekutu', 'Bersekutu bertambah madu!', 'buzz'],
    ['kumbang', '🐞', '5️⃣', 2, 'Kumbang Rukun Negara', 'Lima titik, lima prinsip.', 'buzz'],
    ['ramarama', '🦋', '🌺', 1, 'Rama-rama Bunga Raya', 'Lima kelopak, semua saya hinggap.', 'chirp'],
    ['buaya', '🐊', '🏞️', 3, 'Buaya Sungai Perak', 'Saya nampak semuanya di Pasir Salak.', 'chomp'],
    ['ikan', '🐟', '🌿', 1, 'Ikan Bertam', 'Asal nama Melaka? Di bawah pokok!', 'bubble'],
    ['kancil', '🦌', '🌳', 3, 'Pelanduk Putih Melaka', 'Saya tendang anjing, terbuka sebuah negeri!', 'squeak'],
    ['harimau', '🐯', '🇲🇾', 4, 'Harimau Jata Negara', 'Kerja saya pegang perisai. Berani!', 'roar'],
    ['orangutan', '🦧', '📚', 4, 'Orang Utan Penjaga Arkib', 'Shhh. Dokumen lama sedang tidur.', 'trumpet'],
    ['penyu', '🐢', '🏛️', 4, 'Penyu Muzium', 'Saya sendiri sudah macam sumber primer.', 'bubble'],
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
