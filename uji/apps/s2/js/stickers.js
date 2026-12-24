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
  // [nama, gurauan] dalam bahasa Inggeris
  const EN = {
    kucing: ["Royal Cat", "We want fish. That is a royal order!"],
    ayam: ["Early Chicken", "Cock-a-doodle! Wake up, history is waiting!"],
    katak: ["Sultan Frog", "Daulat Tuanku! Ribbit!"],
    kambing: ["Manuscript Goat", "I read first, then I eat. Wait, what?"],
    monyet: ["Barter Monkey", "Swap a banana for some salt?"],
    siput: ["Gua Cha Snail", "My house is now an artefact."],
    itik: ["Sailing Duck", "Follow the monsoon wind to Melaka."],
    lembu: ["Neolithic Cow", "Farming fills you up better than hunting. Moo!"],
    anjing: ["Archaeology Dog", "This bone is 10,000 years old!"],
    ketam: ["Merchant Crab", "I walk sideways, but my profit is straight!"],
    gajah: ["Date-keeping Elephant", "An elephant never forgets 31 August 1957."],
    panda: ["Ming Envoy Panda", "I bring gifts from China for the Sultan."],
    penguin: ["Ice Age Penguin", "Pleistocene? My favourite weather!"],
    burunghantu: ["KBAT Owl", "Why? How? Hoo!"],
    musang: ["Detective Fox", "Where is the evidence?"],
    beruang: ["Niah Cave Bear", "This cave has been cosy for ages."],
    koala: ["Century Koala", "Wake me up in 100 years."],
    singa: ["Temasik Lion", "My name is in Singapore!"],
    zirafah: ["Fort Guard Giraffe", "I can see the Portuguese ships from here!"],
    kudabelang: ["Fourteen-stripe Zebra", "Count my stripes. Are there 14?"],
    badakair: ["Bendahara Hippo", "Calm, wise and heavy."],
    unta: ["Caravan Camel", "A long way to trade, but always honest."],
    kanggaru: ["Timeline Kangaroo", "I jump from 1511 straight to 1641!"],
    arnab: ["Note-taking Rabbit", "Write notes now, remember forever."],
    tupai: ["Pottery Squirrel", "I store food the Neolithic way."],
    landak: ["Laksamana Hedgehog", "My weapons are always ready."],
    kelawar: ["Old Cave Bat", "I am Perak Man’s neighbour."],
    sotong: ["Scribe Octopus", "My own ink, for writing Jawi fast."],
    jerung: ["Shark of the Strait", "Trading ships go by, and I keep watch!"],
    paus: ["Pentas Sunda Whale", "It used to be land. Now it is my place!"],
    lumbalumba: ["Guide Dolphin", "Follow me to the entrepot port."],
    flamingo: ["Ngajat Flamingo", "I can dance on one leg."],
    merak: ["Palace Peacock", "My formal wear is ready every day."],
    kakaktua: ["Oral Source Parrot", "I heard it myself! I heard it myself!"],
    lebah: ["Federation Bee", "United we make more honey!"],
    kumbang: ["Rukun Negara Ladybird", "Five spots, five principles."],
    ramarama: ["Bunga Raya Butterfly", "Five petals, and I visit them all."],
    buaya: ["Perak River Crocodile", "I saw everything at Pasir Salak."],
    ikan: ["Bertam Fish", "How did Melaka get its name? Under a tree!"],
    kancil: ["White Mousedeer of Melaka", "I kicked a dog and a kingdom began!"],
    harimau: ["Jata Negara Tiger", "My job is to hold the shield. Be brave!"],
    orangutan: ["Archive Keeper Orangutan", "Shhh. The old documents are sleeping."],
    penyu: ["Museum Turtle", "I am almost a primary source myself."],
    kenyalang: ["Golden Hornbill", "A special flight from the Land of the Hornbills."],
  };
  const txt = (s, i) => (window.LANG && window.LANG.en ? EN[s.id][i] : i ? s.joke : s.name);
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
      <div class="stk-n">${txt(s, 0)}</div><div class="stk-j">“${txt(s, 1)}”</div><div class="stk-r">${'★'.repeat(s.r)} ${rn}</div></div>`;
  }
  const sound = (id) => { const s = byId[id]; if (s && window.SFX) SFX.animal(s.snd); };
  window.STICKERS = { list, byId, pick, html, RARITY, sound };
})();
