/* Pelekat Haiwan / Animal Sticker Album — collectible rewards.
   Haiwan lucu dengan nama Tamil (seni emoji + kapsyen), BM / EN. */
(function () {
  const L = (a, b) => window.L(a, b);
  // [id, haiwan, aksesori, rarity, namaTamil, namaMS, namaEN, lawakMS, lawakEN, bunyi]   rarity: 1 biasa, 2 jarang, 3 epik, 4 legenda
  const RAW = [
    ['kucing', '🐱', '🕶️', 1, 'பூனை', "Kucing Cool", "Cool Cat", "Miau ialah “meow” dalam semua bahasa.", "Meow works in every language.", 'meow'],
    ['ayam', '🐔', '⏰', 1, 'கோழி', "Ayam Pagi", "Morning Chicken", "காலை வணக்கம்! Bangun!", "காலை வணக்கம்! Wake up!", 'cluck'],
    ['monyet', '🐒', '🍌', 1, 'குரங்கு', "Monyet Pisang", "Banana Monkey", "வாழைப்பழம் வேண்டும்!", "வாழைப்பழம் வேண்டும்!", 'squeak'],
    ['itik', '🦆', '🎤', 1, 'வாத்து', "Itik Penyanyi", "Singing Duck", "Kuek kuek, வணக்கம்!", "Quack quack, வணக்கம்!", 'quack'],
    ['lembu', '🐄', '🥛', 1, 'மாடு', "Lembu Susu", "Milk Cow", "பால் segar untuk semua!", "Fresh பால் for everyone!", 'moo'],
    ['anjing', '🐶', '🧢', 1, 'நாய்', "Anjing Sopan", "Polite Pup", "நன்றி, woof!", "நன்றி, woof!", 'woof'],
    ['siput', '🐌', '📖', 1, 'நத்தை', "Siput Rajin", "Steady Snail", "Sehuruf sehari, lama-lama pandai.", "One letter a day adds up.", 'boing'],
    ['kambing', '🐐', '🏆', 1, 'ஆடு', "Kambing Juara", "Champion Goat", "Mbek! Nombor ஒன்று!", "Baa! Number ஒன்று!", 'baa'],
    ['arnab', '🐰', '🥕', 1, 'முயல்', "Arnab Pantas", "Speedy Rabbit", "ஓடு! ஓடு!", "ஓடு! ஓடு!", 'squeak'],
    ['ikan', '🐟', '💧', 1, 'மீன்', "Ikan Haus", "Thirsty Fish", "Saya tinggal dalam தண்ணீர்!", "I live in தண்ணீர்!", 'bubble'],
    ['katak', '🐸', '👑', 2, 'தவளை', "Raja Katak", "Frog King", "மழை! Masa untuk menari.", "மழை! Time to dance.", 'ribbit'],
    ['ketam', '🦀', '💃', 2, 'நண்டு', "Ketam Penari", "Dancing Crab", "வலது, இடது, வலது!", "வலது, இடது, வலது!", 'chomp'],
    ['gajah', '🐘', '🧠', 2, 'யானை', "Gajah Kuat Ingatan", "Memory Elephant", "Gajah tak lupa perkataan baharu.", "I never forget a new word.", 'trumpet'],
    ['nuri', '🦜', '🗣️', 2, 'கிளி', "Nuri Peniru", "Copycat Parrot", "Ulang selepas saya: ழ, ழ, ழ!", "Repeat after me: ழ, ழ, ழ!", 'chirp'],
    ['kura', '🐢', '🎒', 2, 'ஆமை', "Kura-kura Sekolah", "School Tortoise", "மெதுவாக, tetapi sampai juga.", "மெதுவாக (slowly), but I get there.", 'bubble'],
    ['ular', '🐍', '🎶', 2, 'பாம்பு', "Ular Muzik", "Music Snake", "Badan saya macam huruf ஒ!", "I am shaped like the letter ஒ!", 'buzz'],
    ['unta', '🐪', '🧳', 2, 'ஒட்டகம்', "Unta Huruf ஒ", "Letter ஒ Camel", "ஒ untuk ஒட்டகம்!", "ஒ is for ஒட்டகம்!", 'grunt'],
    ['lebah', '🐝', '🍯', 2, 'தேனீ', "Lebah Rajin", "Busy Bee", "Bzzz… sibuk belajar!", "Bzzz… busy learning!", 'buzz'],
    ['kuda', '🐴', '🚀', 2, 'குதிரை', "Kuda Laju", "Fast Horse", "பத்து langkah lagi!", "Just பத்து steps more!", 'honk'],
    ['singa', '🦁', '🎓', 3, 'சிங்கம்', "Singa Bijak", "Clever Lion", "Ngaum dengan tatabahasa betul.", "I roar with good grammar.", 'roar'],
    ['burunghantu', '🦉', '📚', 3, 'ஆந்தை', "Hantu Buku", "Book Owl", "இரவு masa membaca.", "இரவு is reading time.", 'hoot'],
    ['ramarama', '🦋', '🌈', 3, 'பட்டாம்பூச்சி', "Rama-rama Nama Panjang", "Long-Name Butterfly", "Nama saya paling panjang dalam album!", "My name is the longest in the album!", 'chirp'],
    ['merak', '🦚', '🪔', 4, 'மயில்', "Merak Deepavali", "Deepavali Peacock", "தீபாவளி வாழ்த்துகள்!", "தீபாவளி வாழ்த்துகள்!", 'fanfare'],
    ['harimau', '🐯', '🇲🇾', 4, 'புலி', "Harimau Malaysia", "Malaysian Tiger", "Boleh! Tamil pun boleh!", "Malaysia boleh! Tamil too!", 'roar'],
  ];
  const RARITY = { 1: ['Biasa', 'Common', '#8bc34a'], 2: ['Jarang', 'Rare', '#4c9aff'], 3: ['Epik', 'Epic', '#a259ff'], 4: ['Legenda', 'Legendary', '#ffb300'] };
  const list = RAW.map(([id, a, x, r, ta, nm, ne, jm, je, snd]) => ({ id, a, x, r, ta, snd, ro: TAMIL.roman(ta), get name() { return L(nm, ne); }, get joke() { return L(jm, je); } }));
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
      <div class="stk-n"><span class="ta">${s.ta}</span> · ${s.ro}<br>${s.name}</div><div class="stk-j">${s.joke}</div><div class="stk-r">${'★'.repeat(s.r)} ${L(rm, re)}</div></div>`;
  }

  const sound = (id) => { const s = byId[id]; if (s && window.SFX) SFX.animal(s.snd); };
  window.STICKERS = { list, byId, pick, html, RARITY, sound };
})();
