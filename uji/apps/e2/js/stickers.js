/* Pelekat Haiwan / Animal Sticker Album — collectible rewards.
   Original funny English-learning animals (emoji art + captions), BM / EN. */
(function () {
  const L = (a, b) => window.L(a, b);
  // [id, animal, accessory, rarity, nameMS, nameEN, jokeMS, jokeEN]   rarity: 1 biasa, 2 jarang, 3 epik, 4 legenda
  const RAW = [
    ['kucing', '🐱', '🕶️', 1, "Kucing Cool", "Cool Cat", "“Hello!” Senang je, bro.", "“Hello!” Easy, bro."],
    ['ayam', '🐔', '⏰', 1, "Ayam Pagi", "Morning Chicken", "Good morning! Bangun, baca buku!", "Good morning! Time to read!"],
    ['katak', '🐸', '👑', 2, "Raja Katak", "Frog King", "Frog. Fly. Yum. Tiga perkataan!", "Frog. Fly. Yum. Three words!"],
    ['kambing', '🐐', '🏆', 3, "Kambing GOAT", "The GOAT", "Good, better, best!", "Good, better, best!"],
    ['monyet', '🐒', '🍌', 1, "Monyet “A” dan “An”", "A-or-An Monkey", "A banana, an orange. Dua-dua sedap!", "A banana, an orange. Both yummy!"],
    ['siput', '🐌', '✅', 1, "Siput Sabar", "Patient Snail", "Slowly tak apa, asal semak ejaan.", "I read slowly, but I check my spelling."],
    ['itik', '🦆', '🔤', 1, "Itik ABC", "ABC Duck", "A, B, C, D… Quack!", "A, B, C, D… Quack!"],
    ['lembu', '🐄', '🥛', 1, "Lembu Milk", "Milk Cow", "I give milk. Kata kerja: give!", "I give milk. Give is a verb!"],
    ['anjing', '🐶', '🧢', 1, "Anjing Sopan", "Polite Pup", "Please dan thank you, woof!", "Please and thank you, woof!"],
    ['ketam', '🦀', '↔️', 2, "Ketam Lawan Kata", "Opposites Crab", "Left, right! Lawan kata, kan?", "Left, right! They are opposites."],
    ['gajah', '🐘', '🧠', 2, "Gajah Ingat Kosa Kata", "Elephant Memory", "Gajah tak pernah lupa perkataan baharu.", "An elephant never forgets a new word."],
    ['panda', '🐼', '⚪', 1, "Panda Noktah", "Full-Stop Panda", "Hujung ayat, letak noktah.", "End your sentence with a full stop."],
    ['penguin', '🐧', '🧊', 1, "Penguin Adjektif", "Adjective Penguin", "I am cool, cute and cold.", "I am cool, cute and cold."],
    ['burunghantu', '🦉', '🎓', 3, "Burung Hantu KBAT", "HOTS Owl", "Who? What? Where? Why? Hoo!", "Who? What? Where? Why? Hoo!"],
    ['musang', '🦊', '❓', 1, "Musang Soalan", "Question Fox", "Tanya “Why?” setiap hari.", "I ask “Why?” every day."],
    ['beruang', '🐻', '📖', 1, "Beruang Baca", "Reading Bear", "Satu cerita sebelum tidur.", "One story before I sleep."],
    ['koala', '🐨', '💤', 1, "Koala Mengantuk", "Sleepy Koala", "I am sleeping. Jangan kacau!", "I am sleeping. Shhh!"],
    ['singa', '🦁', '📣', 3, "Singa Sebutan", "Pronunciation Lion", "Sebut kuat dan jelas. ROAR!", "Say it loud and clear. ROAR!"],
    ['zirafah', '🦒', '📏', 2, "Zirafah Taller", "Taller Giraffe", "Tall, taller, tallest. Saya menang!", "Tall, taller, tallest. I win!"],
    ['kudabelang', '🦓', '🅰️', 1, "Kuda Belang Z", "Letter Z Zebra", "Z untuk zebra. Saya tutup abjad!", "Z is for zebra. I am last in line!"],
    ['badakair', '🦛', '💦', 2, "Badak Air Dalam Air", "In-the-Water Hippo", "In the water, on the mud.", "In the water, on the mud."],
    ['unta', '🐫', '🏜️', 1, "Unta Kembara", "Travelling Camel", "Past tense saya? I went!", "My past tense? I went!"],
    ['kanggaru', '🦘', '➡️', 1, "Kanggaru Lompat", "Jumping Kangaroo", "Jump, jumping, jumped!", "Jump, jumping, jumped!"],
    ['arnab', '🐰', '👂', 2, "Arnab Dengar", "Listening Bunny", "Telinga besar untuk listening.", "Big ears for good listening."],
    ['tupai', '🐿️', '🌰', 2, "Tupai Simpan Kata", "Word-Saver Squirrel", "Simpan satu perkataan baharu sehari.", "I save one new word a day."],
    ['landak', '🦔', '✏️', 1, "Landak Pensel", "Pencil Hedgehog", "Pensel saya sentiasa tajam.", "My pencils are always sharp."],
    ['kelawar', '🦇', '🌙', 2, "Kelawar Good Night", "Good-Night Bat", "Good evening dulu, good night kemudian.", "Good evening first, good night later."],
    ['sotong', '🐙', '✍️', 2, "Sotong Penulis", "Writer Octopus", "Lapan tangan, lapan ayat!", "Eight arms, eight sentences!"],
    ['jerung', '🦈', '🍽️', 3, "Jerung Soalan", "Question Shark", "Saya makan soalan susah.", "I eat hard questions for lunch."],
    ['paus', '🐳', '💯', 2, "Paus Biggest", "Biggest Whale", "Big, bigger, biggest. Itu saya!", "Big, bigger, biggest. That’s me!"],
    ['lumbalumba', '🐬', '💬', 1, "Lumba-lumba Berbual", "Chatty Dolphin", "How are you? I’m fine, thank you!", "How are you? I’m fine, thank you!"],
    ['flamingo', '🦩', '💗', 2, "Flamingo Pink", "Pink Flamingo", "Pink ialah adjektif kegemaran saya.", "Pink is my favourite adjective."],
    ['merak', '🦚', '✨', 3, "Merak Beautiful", "Beautiful Peacock", "B-E-A-U-tiful!", "B-E-A-U-tiful!"],
    ['kakaktua', '🦜', '🔁', 1, "Kakak Tua Sebut Semula", "Repeat-After-Me Parrot", "Repeat after me! Repeat after me!", "Repeat after me! Repeat after me!"],
    ['lebah', '🐝', '🔡', 2, "Lebah Ejaan", "Spelling Bee", "Saya memang spelling bee sebenar.", "I am a real spelling bee."],
    ['kumbang', '🐞', '☂️', 2, "Kumbang Article", "Article Ladybird", "A bug, an umbrella, the rain!", "A bug, an umbrella, the rain!"],
    ['ramarama', '🦋', '🌈', 1, "Rama-rama Warna", "Colour Butterfly", "Red, yellow, blue, dan lagi!", "Red, yellow, blue and more!"],
    ['buaya', '🐊', '⏳', 3, "Buaya Later", "See-You-Later Croc", "See you later! Itu masa depan.", "See you later! In a while!"],
    ['ikan', '🐟', '💧', 1, "Ikan Jamak", "Plural Fish", "One fish, two fish. Tak tambah s!", "One fish, two fish. No s!"],
    ['kancil', '🦌', '💡', 3, "Sang Kancil Bijak", "Clever Mousedeer", "Akal lebih penting daripada saiz.", "Brains beat size every time."],
    ['harimau', '🐯', '🇲🇾', 4, "Harimau Malaya", "Malayan Tiger", "I can do it! Rawr!", "I can do it! Rawr!"],
    ['orangutan', '🦧', '📚', 4, "Orang Utan Ulat Buku", "Bookworm Orangutan", "Hutan Borneo, otak pun hebat.", "From Borneo, with a big brain."],
    ['penyu', '🐢', '🚀', 4, "Penyu Roket", "Rocket Turtle", "Slowly but surely.", "Slowly but surely."],
    ['kenyalang', '🦤', '🏅', 4, "Burung Kenyalang Emas", "Golden Hornbill", "Lencana emas untuk si pintar.", "A gold medal for a bright mind."],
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
      <div class="stk-n">${s.name}</div><div class="stk-j">${s.joke}</div><div class="stk-r">${'★'.repeat(s.r)} ${L(rm, re)}</div></div>`;
  }

  const sound = (id) => { const s = byId[id]; if (s && window.SFX) SFX.animal(s.snd); };
  window.STICKERS = { list, byId, pick, html, RARITY, sound };
})();
