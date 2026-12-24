/* Pelekat Haiwan / Animal Sticker Album — collectible rewards.
   Original funny language animals (emoji art + captions), BM / EN. */
(function () {
  const L = (a, b) => window.L(a, b);
  // [id, animal, accessory, rarity, nameMS, nameEN, jokeMS, jokeEN]   rarity: 1 biasa, 2 jarang, 3 epik, 4 legenda
  const RAW = [
    ['kucing', '🐱', '🕶️', 1, 'Kucing Bergaya', 'Cool Cat', 'Ejaan? Senang sahaja, kawan!', 'Spelling? Easy, bro.'],
    ['ayam', '🐔', '🔠', 1, 'Ayam Ayat', 'Sentence Chicken', 'Kokok! Mula dengan huruf besar!', 'Cluck! Start with a capital letter!'],
    ['katak', '🐸', '👑', 2, 'Raja Katak', 'Frog King', 'Saya bukan katak di bawah tempurung.', 'I am no frog under a coconut shell.'],
    ['kambing', '🐐', '🏆', 3, 'Kambing Juara', 'The GOAT', 'Sayalah juara tatabahasa!', 'Greatest Of All Tatabahasa.'],
    ['monyet', '🐒', '🍌', 1, 'Monyet Majmuk', 'Compound Monkey', 'Pisang goreng ialah kata majmuk. Sedap!', 'Pisang goreng is a compound word. Yum!'],
    ['siput', '🐌', '✅', 1, 'Siput Sabar', 'Patient Snail', 'Baca perlahan-lahan, faham betul-betul.', 'Read slowly, understand fully.'],
    ['itik', '🦆', '🔢', 1, 'Itik Ikut Tertib', 'Orderly Duck', 'Subjek dulu, kemudian predikat!', 'Subject first, then predicate!'],
    ['lembu', '🐄', '↔️', 1, 'Lembu Lawan Kata', 'Opposites Cow', 'Besar, kecil. Moo-dah saja!', 'Big, small. Moo-ch too easy!'],
    ['anjing', '🐶', '❗', 1, 'Anjing Tanda Baca', 'Punctuation Pup', 'Woof! Itu ayat seruan!', 'Woof! That is an exclamation!'],
    ['ketam', '🦀', '，', 2, 'Ketam Koma', 'Comma Crab', 'Berhenti sekejap, kemudian jalan lagi.', 'Pause a little, then walk on.'],
    ['gajah', '🐘', '🧠', 2, 'Gajah Ingat Kosa Kata', 'Elephant Memory', 'Gajah tak pernah lupa ejaan.', 'An elephant never forgets a spelling.'],
    ['panda', '🐼', '¶', 1, 'Panda Perenggan', 'Paragraph Panda', 'Satu perenggan, satu isi.', 'One paragraph, one point.'],
    ['penguin', '🐧', '1️⃣', 1, 'Penguin Penjodoh', 'Counting-Word Penguin', 'Saya seekor, bukan sebuah!', 'I am seekor, not sebuah!'],
    ['burunghantu', '🦉', '🎓', 3, 'Burung Hantu KBAT', 'HOTS Owl', 'Fikir dulu, baru jawab. Hoo!', 'Think first, then answer. Hoo!'],
    ['musang', '🦊', '⏰', 1, 'Musang Masa', 'Tense Fox', 'Telah, sedang, akan. Belajar tetap jalan!', 'Was, is, will. Keep learning!'],
    ['beruang', '🐻', '🧱', 1, 'Beruang Berimbuhan', 'Prefix Bear', 'Ber + uang? Eh, saya beruang!', 'Ber + uang? Hey, I am a bear!'],
    ['koala', '🐨', '💤', 1, 'Koala Mengantuk', 'Sleepy Koala', 'Lima minit lagi… satu bab lagi.', 'Five more minutes… one more chapter.'],
    ['singa', '🦁', '📜', 3, 'Singa Sajak', 'Poetry Lion', 'Suara saya lantang mendeklamasikan sajak!', 'I recite poems with a mighty roar!'],
    ['zirafah', '🦒', '📏', 2, 'Zirafah Paling', 'Superlative Giraffe', 'Tinggi, lebih tinggi, paling tinggi!', 'Tall, taller, tallest!'],
    ['kudabelang', '🦓', '〰️', 1, 'Kuda Belang Berentak', 'Rhythmic Zebra', 'Belang-belang saya kata ganda.', 'My stripes are a double word.'],
    ['badakair', '🦛', '💗', 2, 'Badak Air Besar Hati', 'Big-Hearted Hippo', 'Besar badan, besar hati.', 'Big body, big heart.'],
    ['unta', '🐫', '💬', 1, 'Unta Urut Ayat', 'Sentence Camel', 'Satu bonggol subjek, satu bonggol predikat.', 'One hump subject, one hump predicate.'],
    ['kanggaru', '🦘', '🏃', 1, 'Kanggaru Kata Kerja', 'Verb Kangaroo', 'Melompat ialah kata kerja!', 'Jumping is a verb!'],
    ['arnab', '🐰', '🥕', 2, 'Arnab Awalan', 'Prefix Bunny', 'Me-lompat, ber-lari, ter-sengih!', 'Hop, run and grin with prefixes!'],
    ['tupai', '🐿️', '🌰', 2, 'Tupai Simpulan', 'Idiom Squirrel', 'Sepandai-pandai tupai melompat…', 'However well a squirrel leaps…'],
    ['landak', '🦔', '⚫', 1, 'Landak Titik', 'Full-Stop Hedgehog', 'Jangan lupa noktah di hujung.', 'Do not forget the full stop.'],
    ['kelawar', '🦇', '🙃', 2, 'Kelawar Songsang', 'Upside-Down Bat', 'Ayat saya songsang, macam saya!', 'My sentences are inverted, like me!'],
    ['sotong', '🐙', '🔗', 2, 'Sotong Sambung', 'Joining Octopus', 'Dan, atau, tetapi, kerana. Semua saya sambung!', 'And, or, but, because. I join them all!'],
    ['jerung', '🦈', '🍽️', 3, 'Jerung Soalan', 'Question Shark', 'Saya makan soalan susah.', 'I eat hard questions for lunch.'],
    ['paus', '🐳', '📚', 2, 'Paus Perbendaharaan', 'Vocabulary Whale', 'Perbendaharaan kata saya seluas laut.', 'My vocabulary is as wide as the sea.'],
    ['lumbalumba', '🐬', '🎯', 1, 'Lumba-lumba Tepat', 'Bullseye Dolphin', 'Lompat terus ke jawapan betul.', 'Jumps straight to the right answer.'],
    ['flamingo', '🦩', '✉️', 2, 'Flamingo Formal', 'Formal Flamingo', 'Tuan/Puan, sekian, terima kasih.', 'Dear Sir/Madam, thank you.'],
    ['merak', '🦚', '📜', 3, 'Merak Pantun', 'Pantun Peacock', 'Buah cempedak di luar pagar…', 'A pantun for every feather.'],
    ['kakaktua', '🦜', '🔁', 1, 'Kakak Tua Ulang Kaji', 'Revision Parrot', 'Ulang kaji! Ulang kaji!', 'Revise! Revise!'],
    ['lebah', '🐝', '🍯', 2, 'Lebah Berkumpulan', 'Swarm Bee', 'Kami sekawan lebah.', 'We are a swarm of bees.'],
    ['kumbang', '🐞', '⚫', 2, 'Kumbang Titik Bertindih', 'Colon Ladybird', 'Dua titik: tanda baca kegemaran saya.', 'Two dots: my favourite punctuation.'],
    ['ramarama', '🦋', '👯', 1, 'Rama-rama Kata Ganda', 'Double-Word Butterfly', 'Nama saya sahaja sudah berganda!', 'Even my name is doubled!'],
    ['buaya', '🐊', '📖', 3, 'Buaya Baca Buku', 'Bookish Croc', 'Saya menelan buku setiap hari.', 'I devour books every day.'],
    ['ikan', '🐟', '🎣', 1, 'Ikan Imbuhan', 'Affix Fish', 'Kail-an? Bukan. Mengail!', 'Fishing for the right affix!'],
    ['kancil', '🦌', '💡', 3, 'Sang Kancil Bijak', 'Clever Mousedeer', 'Akal lebih penting daripada saiz.', 'Brains beat size every time.'],
    ['harimau', '🐯', '🇲🇾', 4, 'Harimau Malaya', 'Malayan Tiger', 'Harimau mati meninggalkan belang!', 'A tiger leaves its stripes behind!'],
    ['orangutan', '🦧', '📚', 4, 'Orang Utan Ulat Buku', 'Bookworm Orangutan', 'Ulat buku ialah simpulan bahasa. Itu saya!', 'Bookworm is an idiom. That is me!'],
    ['penyu', '🐢', '✍️', 4, 'Penyu Penulis', 'Author Turtle', 'Perlahan-lahan, siap juga karangan.', 'Slowly but surely, the essay gets done.'],
    ['kenyalang', '🦤', '🏅', 4, 'Burung Kenyalang Emas', 'Golden Hornbill', 'Lencana emas untuk si pintar.', 'A gold medal for a bright mind.'],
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
