/* Pelekat Haiwan / Animal Sticker Album — collectible rewards.
   Original funny maker animals (emoji art + captions), BM / EN. */
(function () {
  const L = (a, b) => window.L(a, b);
  // [id, animal, accessory, rarity, nameMS, nameEN, jokeMS, jokeEN]   rarity: 1 biasa, 2 jarang, 3 epik, 4 legenda
  const RAW = [
    ["kucing", "🐱", "✏️", 1, "Kucing Pelakar", "Sketching Cat", "Lakar dahulu, tidur kemudian.", "Sketch first, nap later."],
    ["ayam", "🐔", "📦", 1, "Ayam Pembungkus", "Packing Hen", "Telur saya perlukan kotak yang kuat!", "My eggs need a strong box!"],
    ["katak", "🐸", "💧", 2, "Katak Hidroponik", "Hydroponic Frog", "Tanaman di dalam air? Saya suka!", "Plants in water? I love it!"],
    ["kambing", "🐐", "🥬", 3, "Kambing Kebun", "Garden Goat", "Sayur siapa ini? Sedap!", "Whose vegetables are these? Yum!"],
    ["monyet", "🐒", "🔧", 1, "Monyet Mekanik", "Mechanic Monkey", "Pusing sedikit lagi… siap!", "One more turn… done!"],
    ["siput", "🐌", "📏", 1, "Siput Pengukur", "Measuring Snail", "Ukur dua kali, potong sekali.", "Measure twice, cut once."],
    ["itik", "🦆", "🧷", 1, "Itik Penjahit", "Tailor Duck", "Jarum disimpan, barulah berenang.", "Needles away, then we swim."],
    ["lembu", "🐄", "🏷️", 1, "Lembu Label", "Label Cow", "Semak tarikh luput susu!", "Check the milk’s expiry date!"],
    ["anjing", "🐶", "🦺", 1, "Anjing Keselamatan", "Safety Pup", "Kasut bertutup? Bagus!", "Closed shoes? Good!"],
    ["ketam", "🦀", "✂️", 2, "Ketam Pemotong", "Cutting Crab", "Saya ada dua gunting semula jadi.", "I have two built-in scissors."],
    ["gajah", "🐘", "🚿", 2, "Gajah Penyiram", "Watering Elephant", "Penyiram automatik? Itu belalai saya.", "Automatic waterer? That’s my trunk."],
    ["panda", "🐼", "🎋", 1, "Panda Bahan Asli", "Natural-material Panda", "Buluh: ringan, kuat dan sedap.", "Bamboo: light, strong and tasty."],
    ["penguin", "🐧", "👨‍🍳", 1, "Penguin Cef", "Chef Penguin", "Basuh tangan sebelum memasak!", "Wash your hands before cooking!"],
    ["burunghantu", "🦉", "💡", 3, "Burung Hantu LED", "LED Owl", "Jangan lupa perintang, hoo!", "Don’t forget the resistor, hoo!"],
    ["musang", "🦊", "📐", 1, "Musang Pereka", "Designer Fox", "Kenal pasti masalah, kemudian reka.", "Find the problem, then design."],
    ["beruang", "🐻", "🥪", 1, "Beruang Sandwic", "Sandwich Bear", "Makanan comel, sihat dan bersih.", "Cute, healthy, clean food."],
    ["koala", "🐨", "🖍️", 1, "Koala Warna", "Colour Koala", "Warna sejuk membuat saya mengantuk.", "Cool colours make me sleepy."],
    ["singa", "🦁", "📣", 3, "Singa Pembentang", "Presenter Lion", "Dengar pembentangan saya. ROAR!", "Hear my presentation. ROAR!"],
    ["zirafah", "🦒", "🏗️", 2, "Zirafah Pembina", "Builder Giraffe", "Tinggi mesti stabil juga.", "Tall must be stable too."],
    ["kudabelang", "🦓", "〰️", 1, "Kuda Belang Garisan", "Line Zebra", "Garisan ialah elemen reka bentuk.", "Lines are a design element."],
    ["badakair", "🦛", "⚖️", 2, "Badak Penimbang", "Balance Hippo", "Seimbang itu penting.", "Balance matters."],
    ["unta", "🐫", "☀️", 1, "Unta Solar", "Solar Camel", "Cahaya percuma sepanjang hari!", "Free light all day long!"],
    ["kanggaru", "🦘", "👜", 1, "Kanggaru Poket", "Pocket Kangaroo", "Poket saya reka bentuk semula jadi.", "My pocket is natural design."],
    ["arnab", "🐰", "🔁", 2, "Arnab Ulangan", "Repeat Bunny", "Lompat. Ulang 10 kali!", "Hop. Repeat 10 times!"],
    ["tupai", "🐿️", "🗂️", 2, "Tupai Tersusun", "Tidy Squirrel", "Setiap alat ada tempatnya.", "Every tool has its place."],
    ["landak", "🦔", "🪡", 1, "Landak Kusyen Jarum", "Pincushion Hedgehog", "Jarum? Letak di sini!", "Needles? Put them here!"],
    ["kelawar", "🦇", "📡", 2, "Kelawar Ultrasonik", "Ultrasonic Bat", "Robot meniru gema saya.", "Robots copy my echoes."],
    ["sotong", "🐙", "🧰", 2, "Sotong Lapan Alat", "Eight-tool Octopus", "Lapan tangan, lapan alat!", "Eight arms, eight tools!"],
    ["jerung", "🦈", "🪚", 3, "Jerung Gergaji", "Saw Shark", "Mata tajam mesti ditutup.", "Sharp blades must be covered."],
    ["paus", "🐳", "♻️", 2, "Paus Kitar Semula", "Recycling Whale", "Botol bukan makanan saya. Kitar semula!", "Bottles are not my food. Recycle!"],
    ["lumbalumba", "🐬", "🧩", 1, "Lumba-lumba Kod", "Coding Dolphin", "Jika lapar, maka makan ikan.", "If hungry, then eat fish."],
    ["flamingo", "🦩", "🗼", 2, "Flamingo Prototaip", "Prototype Flamingo", "Uji kestabilan dengan satu kaki.", "Testing stability on one leg."],
    ["merak", "🦚", "🎨", 3, "Merak Hiasan", "Decor Peacock", "Fungsi dahulu, hiasan kemudian. Mungkin.", "Function first, decoration later. Maybe."],
    ["kakaktua", "🦜", "🗣️", 1, "Kakak Tua Penerang", "Explaining Parrot", "Terangkan reka bentuk kamu!", "Explain your design!"],
    ["lebah", "🐝", "⬡", 2, "Lebah Heksagon", "Hexagon Bee", "Bentuk ini jimat bahan.", "This shape saves material."],
    ["kumbang", "🐞", "🐛", 2, "Kumbang Nyahpepijat", "Debug Ladybird", "Saya mencari pepijat dalam kod.", "I look for bugs in the code."],
    ["ramarama", "🦋", "🔄", 1, "Rama-rama Penambahbaikan", "Improving Butterfly", "Setiap versi lebih baik.", "Every version gets better."],
    ["buaya", "🐊", "🔌", 3, "Buaya Klip", "Clip Croc", "Klip buaya menyambung litar.", "Crocodile clips join circuits."],
    ["ikan", "🐟", "🛶", 1, "Ikan Ujian Air", "Water-test Fish", "Kalis air? Biar saya uji.", "Waterproof? Let me test it."],
    ["kancil", "🦌", "🧠", 3, "Sang Kancil KBAT", "HOTS Mousedeer", "Fikir dahulu, bina kemudian.", "Think first, build later."],
    ["harimau", "🐯", "🇲🇾", 4, "Harimau Jurutera", "Engineer Tiger", "Reka bentuk Malaysia. Rawr!", "Designed in Malaysia. Rawr!"],
    ["orangutan", "🦧", "🌳", 4, "Orang Utan Lestari", "Sustainable Orangutan", "Guna kayu dengan bijak.", "Use wood wisely."],
    ["penyu", "🐢", "🤖", 4, "Penyu Robot", "Robot Turtle", "Perlahan, tetapi mengikut arahan.", "Slow, but I follow commands."],
    ["kenyalang", "🦤", "🏅", 4, "Kenyalang Inovasi", "Innovation Hornbill", "Idea hebat patut dikongsi.", "Great ideas should be shared."],
  ];
  const SOUND = {"kucing": "meow", "ayam": "cluck", "katak": "ribbit", "kambing": "baa", "monyet": "squeak", "siput": "boing", "itik": "quack", "lembu": "moo", "anjing": "woof", "ketam": "chomp", "gajah": "trumpet", "panda": "grunt", "penguin": "honk", "burunghantu": "hoot", "musang": "squeak", "beruang": "growl", "koala": "snore", "singa": "roar", "zirafah": "boing", "kudabelang": "honk", "badakair": "grunt", "unta": "grunt", "kanggaru": "boing", "arnab": "squeak", "tupai": "kaching", "landak": "squeak", "kelawar": "chirp", "sotong": "bubble", "jerung": "chomp", "paus": "splash", "lumbalumba": "chirp", "flamingo": "honk", "merak": "fanfare", "kakaktua": "chirp", "lebah": "buzz", "kumbang": "buzz", "ramarama": "chirp", "buaya": "chomp", "ikan": "bubble", "kancil": "squeak", "harimau": "roar", "orangutan": "trumpet", "penyu": "bubble", "kenyalang": "fanfare"};
  const RARITY = { 1: ['Biasa', 'Common', '#8bc34a'], 2: ['Jarang', 'Rare', '#4c9aff'], 3: ['Epik', 'Epic', '#a259ff'], 4: ['Legenda', 'Legendary', '#ffb300'] };
  const list = RAW.map(([id, a, x, r, nm, ne, jm, je]) => ({ id, a, x, r, snd: SOUND[id] || 'boing', get name() { return L(nm, ne); }, get joke() { return L(jm, je); } }));
  const byId = Object.fromEntries(list.map((s) => [s.id, s]));
  const tilt = (id) => { let h = 0; for (const c of id) h = (h * 31 + c.charCodeAt(0)) | 0; return ((h % 9) - 4) * 0.9; };

  function pick(luck = 0) {
    // luck 0..2 boosts the chance of rarer stickers
    const w = { 1: 60 - luck * 12, 2: 28 + luck * 4, 3: 10 + luck * 5, 4: 2 + luck * 3 };
    let r = Math.random() * (w[1] + w[2] + w[3] + w[4]), rar = 1;
    for (const k of [1, 2, 3, 4]) { r -= w[k]; if (r <= 0) { rar = k; break; } }
    const pool = list.filter((s) => s.r === rar);
    return pool[Math.floor(Math.random() * pool.length)];
  }

  function html(s, { locked = false, count = 0, big = false } = {}) {
    const [rm, re, col] = RARITY[s.r];
    if (locked) return `<div class="stk locked" style="--rc:${col};--tilt:${tilt(s.id)}deg"><div class="stk-art"><span class="stk-a">${s.a}</span></div><div class="stk-n">???</div><div class="stk-r">${L(rm, re)}</div></div>`;
    return `<div class="stk ${big ? 'big' : ''} r${s.r}" data-act="stksnd" data-id="${s.id}" role="button" title="🔊" style="--rc:${col};--tilt:${tilt(s.id)}deg">
      ${count > 1 ? `<span class="stk-c">×${count}</span>` : ''}
      <div class="stk-art"><span class="stk-a">${s.a}</span><span class="stk-x">${s.x}</span></div>
      <div class="stk-n">${s.name}</div><div class="stk-j">“${s.joke}”</div><div class="stk-r">${'★'.repeat(s.r)} ${L(rm, re)}</div></div>`;
  }

  const sound = (id) => { const s = byId[id]; if (s && window.SFX) SFX.animal(s.snd); };
  window.STICKERS = { list, byId, pick, html, RARITY, sound };
})();
