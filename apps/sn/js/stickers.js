/* Pelekat Haiwan / Animal Sticker Album — collectible rewards.
   Original funny science animals (emoji art + captions), BM / EN. */
(function () {
  const L = (a, b) => window.L(a, b);
  // [id, animal, accessory, rarity, nameMS, nameEN, jokeMS, jokeEN]   rarity: 1 biasa, 2 jarang, 3 epik, 4 legenda
  const RAW = [
    ["kucing", "🐱", "👃", 1, "Kucing Penghidu", "Sniffer Cat", "Deria bau saya tajam. Ada ikan?", "My sense of smell is sharp. Any fish?"],
    ["ayam", "🐔", "🥚", 1, "Ayam Bertelur", "Egg-laying Hen", "Saya bertelur, bukan melahirkan!", "I lay eggs, I don't give birth!"],
    ["katak", "🐸", "💧", 2, "Katak Kulit Lembap", "Damp-skin Frog", "Saya boleh bernafas melalui kulit.", "I can breathe through my skin."],
    ["kambing", "🐐", "🌿", 3, "Kambing Herbivor", "Herbivore Goat", "Rumput lagi? Sedap!", "Grass again? Yum!"],
    ["monyet", "🐒", "🍌", 1, "Monyet Omnivor", "Omnivore Monkey", "Pisang dulu, sains kemudian.", "Banana first, science later."],
    ["siput", "🐌", "🐚", 1, "Siput Kebal", "Armoured Snail", "Rumah saya, pelindung saya.", "My house is my shield."],
    ["itik", "🦆", "🌊", 1, "Itik Kaki Selaput", "Web-footed Duck", "Kaki saya ialah pendayung.", "My feet are paddles."],
    ["lembu", "🐄", "🥛", 1, "Lembu Kalsium", "Calcium Cow", "Susu untuk tulang dan gigi kuat.", "Milk for strong bones and teeth."],
    ["anjing", "🐶", "👂", 1, "Anjing Pendengar", "Listening Pup", "Saya dengar bunyi yang kamu tak dengar.", "I hear sounds you can't."],
    ["ketam", "🦀", "🛡️", 2, "Ketam Cangkerang", "Shell Crab", "Cangkerang keras, hati lembut.", "Hard shell, soft heart."],
    ["gajah", "🐘", "💨", 2, "Gajah Belalai", "Trunk Elephant", "Belalai saya: hidung dan tangan.", "My trunk is a nose and a hand."],
    ["panda", "🐼", "🎋", 1, "Panda Buluh", "Bamboo Panda", "Buluh untuk sarapan, makan tengah hari dan malam.", "Bamboo for breakfast, lunch and dinner."],
    ["penguin", "🐧", "🧊", 1, "Penguin Tahan Sejuk", "Cold-proof Penguin", "Lemak tebal saya menyimpan haba.", "My thick fat keeps the heat in."],
    ["burunghantu", "🦉", "🌙", 3, "Burung Hantu Malam", "Night Owl", "Hoo! Saya aktif waktu malam.", "Hoo! I am active at night."],
    ["musang", "🦊", "🔬", 1, "Musang Saintis", "Scientist Fox", "Perhati dulu, baru simpulkan.", "Observe first, then conclude."],
    ["beruang", "🐻", "🍯", 1, "Beruang Matahari", "Sun Bear", "Saya omnivor yang suka madu.", "I am an omnivore who loves honey."],
    ["koala", "🐨", "🍃", 1, "Koala Kayu Putih", "Eucalyptus Koala", "Daun ini sahaja, terima kasih.", "Just these leaves, thank you."],
    ["singa", "🦁", "🍖", 3, "Singa Karnivor", "Carnivore Lion", "Gigi taring saya tajam. ROAR!", "My canines are sharp. ROAR!"],
    ["zirafah", "🦒", "🌳", 2, "Zirafah Pucuk Tinggi", "Treetop Giraffe", "Daun paling atas memang saya punya.", "The top leaves are all mine."],
    ["kudabelang", "🦓", "🌾", 1, "Kuda Belang Berkumpulan", "Herd Zebra", "Hidup berkumpulan lebih selamat.", "Living in a herd is safer."],
    ["badakair", "🦛", "💦", 2, "Badak Air Sejuk", "Cool Hippo", "Berendam untuk menyejukkan badan.", "I soak to keep cool."],
    ["unta", "🐫", "🏜️", 1, "Unta Gurun", "Desert Camel", "Bonggol saya menyimpan lemak, bukan air!", "My hump stores fat, not water!"],
    ["kanggaru", "🦘", "👶", 1, "Kanggaru Kantung", "Pouch Kangaroo", "Anak saya membesar di dalam kantung.", "My baby grows in my pouch."],
    ["arnab", "🐰", "👀", 2, "Arnab Waspada", "Alert Bunny", "Telinga panjang, bahaya cepat dikesan.", "Long ears spot danger early."],
    ["tupai", "🐿️", "🌰", 2, "Tupai Penanam", "Planter Squirrel", "Terlupa biji? Tumbuhlah pokok!", "Forgot a nut? A tree grows!"],
    ["landak", "🦔", "🦔", 1, "Landak Duri", "Spiky Hedgehog", "Peluk? Fikir dua kali.", "A hug? Think twice."],
    ["kelawar", "🦇", "🔊", 2, "Kelawar Gema", "Echo Bat", "Saya mencari jalan dengan gema.", "I find my way using echoes."],
    ["sotong", "🐙", "🖤", 2, "Sotong Dakwat", "Inky Octopus", "Musuh datang? Pancut dakwat!", "Enemy near? Squirt ink!"],
    ["jerung", "🦈", "🫧", 3, "Jerung Insang", "Gill Shark", "Saya bernafas dengan insang.", "I breathe through gills."],
    ["paus", "🐳", "🫁", 2, "Paus Peparu", "Lung Whale", "Saya bukan ikan. Saya guna peparu!", "I'm not a fish. I use lungs!"],
    ["lumbalumba", "🐬", "📡", 1, "Lumba-lumba Sonar", "Sonar Dolphin", "Klik! Gema memberitahu saya jarak.", "Click! Echoes tell me the distance."],
    ["flamingo", "🦩", "⚖️", 2, "Flamingo Stabil", "Stable Flamingo", "Satu kaki, masih seimbang.", "One leg, still balanced."],
    ["merak", "🦚", "🌈", 3, "Merak Spektrum", "Spectrum Peacock", "Warna saya datang daripada cahaya.", "My colours come from light."],
    ["kakaktua", "🦜", "🗣️", 1, "Kakak Tua Gelombang", "Sound Parrot", "Bunyi terhasil daripada getaran!", "Sound comes from vibration!"],
    ["lebah", "🐝", "🌼", 2, "Lebah Pendebunga", "Pollinator Bee", "Saya bantu bunga menjadi buah.", "I help flowers become fruit."],
    ["kumbang", "🐞", "🍂", 2, "Kumbang Penjaga Daun", "Leaf-guard Ladybird", "Saya makan serangga perosak tanaman.", "I eat insects that harm crops."],
    ["ramarama", "🦋", "🐛", 1, "Rama-rama Kitar Hidup", "Life-cycle Butterfly", "Telur, beluncas, pupa, saya!", "Egg, caterpillar, pupa, me!"],
    ["buaya", "🐊", "🥚", 3, "Buaya Bersisik", "Scaly Croc", "Kulit bersisik, telur di darat.", "Scaly skin, eggs on land."],
    ["ikan", "🐟", "🫧", 1, "Ikan Sirip", "Finny Fish", "Sirip untuk imbang, ekor untuk laju.", "Fins for balance, tail for speed."],
    ["kancil", "🦌", "💡", 3, "Sang Kancil Bijak", "Clever Mousedeer", "Tanya soalan, itulah sains.", "Asking questions is science."],
    ["harimau", "🐯", "🇲🇾", 4, "Harimau Malaya", "Malayan Tiger", "Lindungi hutan saya. Rawr!", "Protect my forest. Rawr!"],
    ["orangutan", "🦧", "🌴", 4, "Orang Utan Borneo", "Borneo Orangutan", "Tanpa hutan, tiada rumah.", "No forest, no home."],
    ["penyu", "🐢", "🏖️", 4, "Penyu Pantai", "Beach Turtle", "Telur saya tersembunyi di dalam pasir.", "My eggs are hidden in the sand."],
    ["kenyalang", "🦤", "🏅", 4, "Burung Kenyalang Emas", "Golden Hornbill", "Saya menyebarkan biji benih di hutan.", "I spread seeds through the forest."],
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
