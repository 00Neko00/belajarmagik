/* Album Pelekat Haiwan: ganjaran yang boleh dikumpul, dengan gurauan bertema bahasa. */
(function () {
  // [id, haiwan, aksesori, tahap (1 biasa, 2 jarang, 3 epik, 4 legenda), nama, gurauan, bunyi]
  const RAW = [
    ["kucing", "🐱", "🕶️", 1, "Kucing Bergaya", "Ejaan? Senang sahaja, kawan!", "meow"],
    ["ayam", "🐔", "🔠", 1, "Ayam Ayat", "Kokok! Mula dengan huruf besar!", "cluck"],
    ["katak", "🐸", "👑", 2, "Raja Katak", "Saya bukan katak di bawah tempurung.", "ribbit"],
    ["kambing", "🐐", "🏆", 3, "Kambing Juara", "Sayalah juara tatabahasa!", "baa"],
    ["monyet", "🐒", "🍌", 1, "Monyet Majmuk", "Pisang goreng ialah kata majmuk. Sedap!", "squeak"],
    ["siput", "🐌", "✅", 1, "Siput Sabar", "Baca perlahan-lahan, faham betul-betul.", "boing"],
    ["itik", "🦆", "🔢", 1, "Itik Ikut Tertib", "Subjek dulu, kemudian predikat!", "quack"],
    ["lembu", "🐄", "↔️", 1, "Lembu Lawan Kata", "Besar, kecil. Moo-dah saja!", "moo"],
    ["anjing", "🐶", "❗", 1, "Anjing Tanda Baca", "Woof! Itu ayat seruan!", "woof"],
    ["ketam", "🦀", "，", 2, "Ketam Koma", "Berhenti sekejap, kemudian jalan lagi.", "chomp"],
    ["gajah", "🐘", "🧠", 2, "Gajah Ingat Kosa Kata", "Gajah tak pernah lupa ejaan.", "trumpet"],
    ["panda", "🐼", "¶", 1, "Panda Perenggan", "Satu perenggan, satu isi.", "grunt"],
    ["penguin", "🐧", "1️⃣", 1, "Penguin Penjodoh", "Saya seekor, bukan sebuah!", "honk"],
    ["burunghantu", "🦉", "🎓", 3, "Burung Hantu KBAT", "Fikir dulu, baru jawab. Hoo!", "hoot"],
    ["musang", "🦊", "⏰", 1, "Musang Masa", "Telah, sedang, akan. Belajar tetap jalan!", "squeak"],
    ["beruang", "🐻", "🧱", 1, "Beruang Berimbuhan", "Ber + uang? Eh, saya beruang!", "growl"],
    ["koala", "🐨", "💤", 1, "Koala Mengantuk", "Lima minit lagi… satu bab lagi.", "snore"],
    ["singa", "🦁", "📜", 3, "Singa Sajak", "Suara saya lantang mendeklamasikan sajak!", "roar"],
    ["zirafah", "🦒", "📏", 2, "Zirafah Paling", "Tinggi, lebih tinggi, paling tinggi!", "boing"],
    ["kudabelang", "🦓", "〰️", 1, "Kuda Belang Berentak", "Belang-belang saya kata ganda.", "honk"],
    ["badakair", "🦛", "💗", 2, "Badak Air Besar Hati", "Besar badan, besar hati.", "grunt"],
    ["unta", "🐫", "💬", 1, "Unta Urut Ayat", "Satu bonggol subjek, satu bonggol predikat.", "grunt"],
    ["kanggaru", "🦘", "🏃", 1, "Kanggaru Kata Kerja", "Melompat ialah kata kerja!", "boing"],
    ["arnab", "🐰", "🥕", 2, "Arnab Awalan", "Me-lompat, ber-lari, ter-sengih!", "squeak"],
    ["tupai", "🐿️", "🌰", 2, "Tupai Simpulan", "Sepandai-pandai tupai melompat…", "kaching"],
    ["landak", "🦔", "⚫", 1, "Landak Titik", "Jangan lupa noktah di hujung.", "squeak"],
    ["kelawar", "🦇", "🙃", 2, "Kelawar Songsang", "Ayat saya songsang, macam saya!", "chirp"],
    ["sotong", "🐙", "🔗", 2, "Sotong Sambung", "Dan, atau, tetapi, kerana. Semua saya sambung!", "bubble"],
    ["jerung", "🦈", "🍽️", 3, "Jerung Soalan", "Saya makan soalan susah.", "chomp"],
    ["paus", "🐳", "📚", 2, "Paus Perbendaharaan", "Perbendaharaan kata saya seluas laut.", "splash"],
    ["lumbalumba", "🐬", "🎯", 1, "Lumba-lumba Tepat", "Lompat terus ke jawapan betul.", "chirp"],
    ["flamingo", "🦩", "✉️", 2, "Flamingo Formal", "Tuan/Puan, sekian, terima kasih.", "honk"],
    ["merak", "🦚", "📜", 3, "Merak Pantun", "Buah cempedak di luar pagar…", "fanfare"],
    ["kakaktua", "🦜", "🔁", 1, "Kakak Tua Ulang Kaji", "Ulang kaji! Ulang kaji!", "chirp"],
    ["lebah", "🐝", "🍯", 2, "Lebah Berkumpulan", "Kami sekawan lebah.", "buzz"],
    ["kumbang", "🐞", "⚫", 2, "Kumbang Titik Bertindih", "Dua titik: tanda baca kegemaran saya.", "buzz"],
    ["ramarama", "🦋", "👯", 1, "Rama-rama Kata Ganda", "Nama saya sahaja sudah berganda!", "chirp"],
    ["buaya", "🐊", "📖", 3, "Buaya Baca Buku", "Saya menelan buku setiap hari.", "chomp"],
    ["ikan", "🐟", "🎣", 1, "Ikan Imbuhan", "Kail-an? Bukan. Mengail!", "bubble"],
    ["kancil", "🦌", "💡", 3, "Sang Kancil Bijak", "Akal lebih penting daripada saiz.", "squeak"],
    ["harimau", "🐯", "🇲🇾", 4, "Harimau Malaya", "Harimau mati meninggalkan belang!", "roar"],
    ["orangutan", "🦧", "📚", 4, "Orang Utan Ulat Buku", "Ulat buku ialah simpulan bahasa. Itu saya!", "trumpet"],
    ["penyu", "🐢", "✍️", 4, "Penyu Penulis", "Perlahan-lahan, siap juga karangan.", "bubble"],
    ["kenyalang", "🦤", "🏅", 4, "Burung Kenyalang Emas", "Lencana emas untuk si pintar.", "fanfare"],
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
