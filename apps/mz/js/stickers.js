/* Pelekat Haiwan / Animal Sticker Album — collectible rewards.
   Original funny music animals (emoji art + captions), BM / EN. */
(function () {
  const L = (a, b) => window.L(a, b);
  // [id, animal, accessory, rarity, nameMS, nameEN, jokeMS, jokeEN]   rarity: 1 biasa, 2 jarang, 3 epik, 4 legenda
  const RAW = [
    ["kucing", "🐱", "🎹", 1, "Kucing Pianis", "Pianist Cat", "Saya hanya berjalan di atas piano. Itu dikira lagu!", "I only walked on the piano. That counts as a song!"],
    ["ayam", "🐔", "⏰", 1, "Ayam Tempo", "Tempo Hen", "Berkokok tepat pada detik pertama.", "I crow exactly on beat one."],
    ["katak", "🐸", "🎤", 2, "Katak Bes", "Bass Frog", "Suara rendah saya menggegarkan kolam.", "My low voice shakes the pond."],
    ["kambing", "🐐", "🎻", 3, "Kambing Vibrato", "Vibrato Goat", "Mbeeee-e-e-e! Itu vibrato asli.", "Baaa-a-a-a! That is natural vibrato."],
    ["monyet", "🐒", "🥁", 1, "Monyet Dram", "Drummer Monkey", "Dua tangan, dua kaki, empat irama!", "Two hands, two feet, four rhythms!"],
    ["siput", "🐌", "🐚", 1, "Siput Adagio", "Adagio Snail", "Presto? Maaf, saya hanya ada adagio.", "Presto? Sorry, I only do adagio."],
    ["itik", "🦆", "🎷", 1, "Itik Klarinet", "Clarinet Duck", "Kuak! Oh, rid saya longgar.", "Quack! Oh, my reed is loose."],
    ["lembu", "🐄", "🔔", 1, "Lembu Loceng", "Cowbell Cow", "Perlu lebih banyak loceng lembu!", "It needs more cowbell!"],
    ["anjing", "🐶", "👂", 1, "Anjing Telinga Tajam", "Sharp-eared Pup", "Tali ketiga kamu sumbang sedikit.", "Your third string is a little flat."],
    ["ketam", "🦀", "🪇", 2, "Ketam Kastanet", "Castanet Crab", "Klik klak! Penyepit saya berirama.", "Click clack! My claws keep time."],
    ["gajah", "🐘", "🎺", 2, "Gajah Trompet", "Trumpet Elephant", "Belalai saya datang siap dengan trompet.", "My trunk came with a trumpet built in."],
    ["panda", "🐼", "🎋", 1, "Panda Angklung", "Angklung Panda", "Buluh untuk makan, atau untuk main?", "Bamboo to eat, or to play?"],
    ["penguin", "🐧", "🎩", 1, "Penguin Konduktor", "Conductor Penguin", "Saya sudah pakai baju konsert sejak lahir.", "I was born in a concert suit."],
    ["burunghantu", "🦉", "🌙", 3, "Burung Hantu Nokturn", "Nocturne Owl", "Hoo! Lagu malam memang kepakaran saya.", "Hoo! Night music is my speciality."],
    ["musang", "🦊", "🎼", 1, "Musang Komposer", "Composer Fox", "Satu motif, seribu variasi.", "One motif, a thousand variations."],
    ["beruang", "🐻", "🎻", 1, "Beruang Dabal Bes", "Double Bass Bear", "Alat besar untuk pelukan besar.", "A big instrument for a big hug."],
    ["koala", "🐨", "🎵", 1, "Koala Fermata", "Fermata Koala", "Saya tahan not ini... dan tidur.", "I am holding this note... and napping."],
    ["singa", "🦁", "📢", 3, "Singa Fortissimo", "Fortissimo Lion", "ff? Itu suara bisikan saya!", "ff? That is my whisper!"],
    ["zirafah", "🦒", "⬆️", 2, "Zirafah Not Tinggi", "High-note Giraffe", "Garis leger ketiga? Mudah dicapai.", "Third ledger line? Easy to reach."],
    ["kudabelang", "🦓", "🎹", 1, "Kuda Belang Kekunci", "Keyboard Zebra", "Hitam putih: saya memang piano bergerak.", "Black and white: I am a walking piano."],
    ["badakair", "🦛", "🎶", 2, "Badak Tuba", "Tuba Hippo", "Um-pa, um-pa! Air pun bergelombang.", "Oom-pah, oom-pah! Even the water ripples."],
    ["unta", "🐫", "〰️", 1, "Unta Kontur", "Contour Camel", "Melodi saya naik, turun, naik, turun.", "My melody goes up, down, up, down."],
    ["kanggaru", "🦘", "⏭️", 1, "Kanggaru Staccato", "Staccato Kangaroo", "Lompat. Lompat. Lompat. Pendek dan jelas!", "Hop. Hop. Hop. Short and clear!"],
    ["arnab", "🐰", "💨", 2, "Arnab Presto", "Presto Bunny", "Lagu sudah habis? Saya baru mula laju!", "Over already? I was just speeding up!"],
    ["tupai", "🐿️", "🌰", 2, "Tupai Marakas", "Maraca Squirrel", "Kacang di dalam tin: marakas percuma!", "Nuts in a tin: free maracas!"],
    ["landak", "🦔", "🎯", 1, "Landak Syap", "Sharp Hedgehog", "Semua duri saya syap.", "All my spines are sharp."],
    ["kelawar", "🦇", "🔊", 2, "Kelawar Gema", "Echo Bat", "Saya menyanyi kanun dengan gema sendiri.", "I sing canons with my own echo."],
    ["sotong", "🐙", "🎹", 2, "Sotong Lapan Tangan", "Eight-arm Octopus", "Duet piano empat tangan? Saya ada lapan.", "Four-hand piano duet? I have eight."],
    ["jerung", "🦈", "🎬", 3, "Jerung Dua Not", "Two-note Shark", "Dua not sahaja, semua orang keluar dari air.", "Just two notes and everyone leaves the water."],
    ["paus", "🐳", "🌊", 2, "Paus Legato", "Legato Whale", "Laguku panjang, lancar dan jauh.", "My songs are long, smooth and far-reaching."],
    ["lumbalumba", "🐬", "🎼", 1, "Lumba-lumba Glissando", "Glissando Dolphin", "Wiiii! Dari C ke C′ tanpa berhenti.", "Wheee! From C to C′ without stopping."],
    ["flamingo", "🦩", "💃", 2, "Flamingo Waltz", "Waltz Flamingo", "Satu-dua-tiga, dengan satu kaki.", "One-two-three, on one leg."],
    ["merak", "🦚", "🎭", 3, "Merak Opera", "Opera Peacock", "Kostum saya mendapat tepukan dahulu.", "My costume gets applause first."],
    ["kakaktua", "🦜", "🔁", 1, "Kakak Tua Ostinato", "Ostinato Parrot", "Ulang! Ulang! Ulang! Ulang!", "Again! Again! Again! Again!"],
    ["lebah", "🐝", "🎶", 2, "Lebah Dengung", "Drone Bee", "Satu not sahaja, sepanjang hari.", "Just one note, all day long."],
    ["kumbang", "🐞", "🐞", 2, "Kumbang Not Bertitik", "Dotted Ladybird", "Setiap titik menambah separuh nilai saya.", "Each dot adds half my value."],
    ["ramarama", "🦋", "🎐", 1, "Rama-rama Pianissimo", "Pianissimo Butterfly", "Shhh... kepak saya pp.", "Shhh... my wings beat pp."],
    ["buaya", "🐊", "🎸", 3, "Buaya Kord", "Chord Croc", "Rahang kuat, kord barre pun mudah.", "Strong jaws, easy barre chords."],
    ["ikan", "🐟", "⚖️", 1, "Ikan Skel", "Scale Fish", "Saya penuh dengan skel. Faham tak?", "I am covered in scales. Get it?"],
    ["kancil", "🦌", "💡", 3, "Sang Kancil Improvisasi", "Improvising Mousedeer", "Terlupa not? Itu namanya improvisasi.", "Forgot the notes? That is called improvising."],
    ["harimau", "🐯", "🥁", 4, "Harimau Kompang", "Kompang Tiger", "Paluan saya bergema seluruh Malaya. Rawr!", "My beat echoes all over Malaya. Rawr!"],
    ["orangutan", "🦧", "🛶", 4, "Orang Utan Sape", "Sape Orangutan", "Petikan sape dari hutan Borneo.", "Sape tunes from the Borneo forest."],
    ["penyu", "🐢", "🎼", 4, "Penyu Andante", "Andante Turtle", "Perlahan, tetapi tidak pernah lari tempo.", "Slow, but never out of time."],
    ["kenyalang", "🦤", "🏅", 4, "Kenyalang Maestoso", "Maestoso Hornbill", "Megah, seperti setiap kemasukan saya.", "Majestic, like every entrance I make."],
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
