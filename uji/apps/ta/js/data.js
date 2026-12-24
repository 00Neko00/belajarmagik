/* TamilMagik — kandungan kursus. Semua perkataan dan ayat ada di sini supaya mudah disemak.
   Perkataan: [Tamil, Melayu, English, gambar, { ro: rumi khas, nm / ne: nota Melayu / English }]
   gambar: emoji, '#warna', atau 'svg:nama'. Rumi dijana oleh translit.js melainkan 'ro' diberi. */
(function () {
  const LEVELS = [
    { id: 1, icon: '✍️', ms: 'Huruf', en: 'Letters', col: '#c2185b' },
    { id: 2, icon: '👋', ms: 'Perkataan pertama', en: 'First words', col: '#e07a00' },
    { id: 3, icon: '🌍', ms: 'Dunia saya', en: 'My world', col: '#1f8a5b' },
    { id: 4, icon: '💬', ms: 'Ayat mudah', en: 'Easy sentences', col: '#6554c0' },
  ];

  // [huruf, rumi, bunyi Melayu, bunyi English, contoh, maksud Melayu, maksud English, gambar]
  const VOWELS = [
    ['அ', 'a', 'a pendek, seperti <b>a</b>pa', 'short, like c<b>u</b>p', 'அம்மா', 'ibu', 'mother', '👩'],
    ['ஆ', 'aa', 'a panjang: <b>aa</b>', 'long, like f<b>a</b>ther', 'ஆடு', 'kambing', 'goat', '🐐'],
    ['இ', 'i', 'i pendek, seperti <b>i</b>tu', 'short, like s<b>i</b>t', 'இலை', 'daun', 'leaf', '🍃'],
    ['ஈ', 'ii', 'i panjang: <b>ii</b>', 'long, like s<b>ee</b>', 'ஈ', 'lalat', 'housefly', '🪰'],
    ['உ', 'u', 'u pendek, seperti <b>u</b>bat', 'short, like p<b>u</b>t', 'உப்பு', 'garam', 'salt', '🧂'],
    ['ஊ', 'uu', 'u panjang: <b>uu</b>', 'long, like m<b>oo</b>n', 'ஊசி', 'jarum', 'needle', '🪡'],
    ['எ', 'e', 'e pendek, seperti <b>e</b>pal', 'short, like p<b>e</b>n', 'எலி', 'tikus', 'rat', '🐀'],
    ['ஏ', 'ee', 'e panjang: <b>ee</b> (bukan ii)', 'long, like c<b>a</b>ke (not “ee” in see)', 'ஏணி', 'tangga', 'ladder', '🪜'],
    ['ஐ', 'ai', 'ai, seperti sung<b>ai</b>', 'like <b>i</b>ce', 'ஐந்து', 'lima', 'five', '5️⃣'],
    ['ஒ', 'o', 'o pendek, seperti <b>o</b>ren', 'short, like <b>o</b>bey', 'ஒட்டகம்', 'unta', 'camel', '🐪'],
    ['ஓ', 'oo', 'o panjang: <b>oo</b>', 'long, like g<b>o</b> (not “oo” in moon)', 'ஓடு', 'lari', 'run', '🏃'],
    ['ஔ', 'au', 'au, seperti pul<b>au</b>', 'like c<b>ow</b>', 'ஔவையார்', 'Auvaiyar, penyair Tamil', 'Auvaiyar, a Tamil poet', '👵'],
  ];
  const CONSONANTS = [
    ['க', 'ka', 'k; di tengah kata jadi <b>g</b>', 'k; <b>g</b> inside a word', 'கண்', 'mata', 'eye', '👁️'],
    ['ங', 'nga', 'ng, seperti <b>ng</b>anga', 'ng, like si<b>ng</b>', 'சங்கு', 'siput laut', 'conch shell', '🐚'],
    ['ச', 'sa', 's; bila berganda jadi <b>c</b>', 's; <b>ch</b> when doubled', 'சட்டை', 'baju', 'shirt', '👕'],
    ['ஞ', 'nya', 'ny, seperti <b>ny</b>anyi', 'ny, like ca<b>ny</b>on', 'ஞாயிறு', 'hari Ahad; matahari', 'Sunday; sun', '🌞'],
    ['ட', 'ṭa', 't dengan lidah digulung; di tengah kata jadi <b>d</b>', 't with the tongue curled back; <b>d</b> inside a word', 'பட்டம்', 'layang-layang', 'kite', '🪁'],
    ['ண', 'ṇa', 'n dengan lidah digulung', 'n with the tongue curled back', 'நண்டு', 'ketam', 'crab', '🦀'],
    ['த', 'tha', 't lembut, lidah kena gigi; di tengah kata jadi <b>dh</b>', 'soft t, tongue on the teeth; <b>dh</b> inside a word', 'தண்ணீர்', 'air', 'water', '💧'],
    ['ந', 'na', 'n, lidah kena gigi', 'n, tongue on the teeth', 'நாய்', 'anjing', 'dog', '🐶'],
    ['ப', 'pa', 'p; di tengah kata jadi <b>b</b>', 'p; <b>b</b> inside a word', 'பந்து', 'bola', 'ball', '⚽'],
    ['ம', 'ma', 'm', 'm', 'மரம்', 'pokok', 'tree', '🌳'],
    ['ய', 'ya', 'y', 'y', 'யானை', 'gajah', 'elephant', '🐘'],
    ['ர', 'ra', 'r ringan', 'light r', 'ரொட்டி', 'roti', 'bread', '🍞'],
    ['ல', 'la', 'l biasa', 'plain l', 'பால்', 'susu', 'milk', '🥛'],
    ['வ', 'va', 'v, hampir seperti <b>w</b>', 'v, close to <b>w</b>', 'வீடு', 'rumah', 'house', '🏠'],
    ['ழ', 'zha', 'bunyi istimewa Tamil: lidah digulung, seperti r + l', 'a special Tamil sound: tongue curled, between r and l', 'பழம்', 'buah', 'fruit', '🍎'],
    ['ள', 'ḷa', 'l dengan lidah digulung', 'l with the tongue curled back', 'கிளி', 'burung kakak tua', 'parrot', '🦜'],
    ['ற', 'ṟa', 'r kuat; bila berganda jadi <b>tr</b>', 'strong r; <b>tr</b> when doubled', 'பறவை', 'burung', 'bird', '🐦'],
    ['ன', 'ṉa', 'n biasa, di tengah atau hujung kata', 'plain n, in the middle or at the end', 'மீன்', 'ikan', 'fish', '🐟'],
  ];
  const SIGNS = ['', 'ா', 'ி', 'ீ', 'ு', 'ூ', 'ெ', 'ே', 'ை', 'ொ', 'ோ', 'ௌ'];
  const VRO = VOWELS.map((v) => v[1]);

  const UNITS = [
    { id: 'vokal', lv: 1, kind: 'letter', icon: 'அ', ms: '12 vokal', en: '12 vowels', letters: VOWELS,
      notes: [['Vokal Tamil datang <b>berpasangan</b>: pendek dan panjang. அ (a) pendek, ஆ (aa) panjang. Sebut yang panjang kira-kira dua kali lebih lama.', 'Tamil vowels come in <b>pairs</b>: short and long. அ (a) is short, ஆ (aa) is long. Hold the long one about twice as long.'],
        ['Ada satu lagi huruf khas, <b class="ta">ஃ</b> (aaydham). Ia jarang digunakan, jadi kenal sahaja dahulu.', 'There is one more special letter, <b class="ta">ஃ</b> (aaydham). It is rare, so just recognise it for now.']] },
    { id: 'konsonan', lv: 1, kind: 'letter', icon: 'க', ms: '18 konsonan', en: '18 consonants', letters: CONSONANTS,
      notes: [['Setiap konsonan sudah ada bunyi <b>a</b>: க ialah <b>ka</b>. Titik di atas membuang bunyi a itu: க் ialah <b>k</b> sahaja.', 'Every consonant already carries an <b>a</b>: க is <b>ka</b>. A dot on top removes it: க் is just <b>k</b>.'],
        ['Titik atau garis di bawah huruf rumi (ṭ ṇ ḷ ṟ ṉ) hanya untuk membezakan huruf yang bunyinya hampir sama.', 'A dot or line under a letter (ṭ ṇ ḷ ṟ ṉ) only tells apart letters that sound alike.']] },
    { id: 'gabung', lv: 1, kind: 'syll', icon: 'கா', ms: 'Gabung huruf', en: 'Join the letters', bases: ['க', 'ம', 'ப', 'வ'],
      notes: [['Konsonan + vokal = satu huruf gabungan. Tandanya sama untuk semua konsonan: <b class="ta">க → கா</b> (kaa), <b class="ta">ம → மா</b> (maa).', 'Consonant + vowel = one joined letter. The signs are the same for every consonant: <b class="ta">க → கா</b> (kaa), <b class="ta">ம → மா</b> (maa).'],
        ['Tanda e, ee dan ai ditulis <b>di depan</b> huruf tetapi dibaca selepasnya: <b class="ta">கே</b> = kee.', 'The signs for e, ee and ai are written <b>in front</b> of the letter but read after it: <b class="ta">கே</b> = kee.'],
        ['Tanda u dan uu bertukar bentuk mengikut huruf: <b class="ta">கு, மு, பு</b>. Ini paling perlu dihafal.', 'The signs for u and uu change shape with each letter: <b class="ta">கு, மு, பு</b>. These need the most practice.']] },
    { id: 'baca', lv: 1, icon: '📖', ms: 'Mula membaca', en: 'Start reading',
      notes: [['Baca dari kiri ke kanan, huruf demi huruf: <b class="ta">ம + ர + ம் = மரம்</b> (ma-ra-m).', 'Read from left to right, letter by letter: <b class="ta">ம + ர + ம் = மரம்</b> (ma-ra-m).']],
      words: [['நீ', 'kamu / awak', 'you', '🫵'], ['வா', 'mari', 'come', '🙋'], ['போ', 'pergi', 'go', '🚶'], ['பூ', 'bunga', 'flower', '🌸'], ['தீ', 'api', 'fire', '🔥'], ['கை', 'tangan', 'hand', '✋'], ['கல்', 'batu', 'stone', '🪨'], ['பால்', 'susu', 'milk', '🥛'], ['கால்', 'kaki', 'leg', '🦵'], ['நாய்', 'anjing', 'dog', '🐶'], ['மீன்', 'ikan', 'fish', '🐟'], ['மரம்', 'pokok', 'tree', '🌳'], ['படம்', 'gambar', 'picture', '🖼️'], ['பாடம்', 'pelajaran', 'lesson', '📘'], ['பணம்', 'duit / wang', 'money', '💵']] },

    { id: 'salam', lv: 2, icon: '👋', ms: 'Salam & sopan', en: 'Greetings & manners',
      notes: [['<b class="ta">வணக்கம்</b> boleh digunakan pada bila-bila masa. Rapatkan kedua-dua tapak tangan apabila menyebutnya.', '<b class="ta">வணக்கம்</b> works at any time of day. Put your palms together when you say it.'],
        ['Apabila hendak pulang, orang Tamil berkata <b class="ta">போய் வருகிறேன்</b>, maksudnya “saya pergi dan akan datang lagi”.', 'When leaving, Tamil speakers say <b class="ta">போய் வருகிறேன்</b>, which means “I will go and come back”.'],
        ['Ini bentuk formal yang diajar di sekolah. Dalam perbualan harian anda mungkin mendengar <b class="ta">எப்படி இருக்கீங்க?</b>', 'These are the formal forms taught in school. In everyday talk you may hear <b class="ta">எப்படி இருக்கீங்க?</b>']],
      words: [['வணக்கம்', 'helo / salam sejahtera', 'hello', '🙏'], ['காலை வணக்கம்', 'selamat pagi', 'good morning', '🌅'], ['மாலை வணக்கம்', 'selamat petang', 'good evening', '🌇'], ['இரவு வணக்கம்', 'selamat malam', 'good night', '🌙'], ['எப்படி இருக்கிறீர்கள்?', 'apa khabar?', 'how are you?', '🤔'], ['நான் நலம்', 'saya sihat / baik', 'I am fine', '😊'], ['நன்றி', 'terima kasih', 'thank you', '💝'], ['மன்னிக்கவும்', 'maaf', 'sorry / excuse me', '🙇'], ['தயவுசெய்து', 'tolong (meminta dengan sopan)', 'please', '🥺'], ['ஆம்', 'ya', 'yes', '✅'], ['இல்லை', 'tidak', 'no', '❌'], ['சரி', 'baiklah', 'okay', '👌'], ['போய் வருகிறேன்', 'selamat tinggal', 'goodbye', '👋'], ['நாளை சந்திப்போம்', 'jumpa esok', 'see you tomorrow', '📅'], ['பிறந்தநாள் வாழ்த்துகள்', 'selamat hari jadi', 'happy birthday', '🎂'], ['தீபாவளி வாழ்த்துகள்', 'selamat Hari Deepavali', 'happy Deepavali', '🪔'], ['பொங்கல் வாழ்த்துகள்', 'selamat Hari Ponggal', 'happy Pongal', '🍚']] },
    { id: 'nombor', lv: 2, icon: '🔢', ms: 'Nombor 1 – 20', en: 'Numbers 1 – 20',
      notes: [['Nombor belasan bermula dengan <b class="ta">பதி…</b> (sepuluh dan…): <b class="ta">பதினாறு</b> = 10 + 6. Dua yang lain sedikit ialah 12 dan 19.', 'The teens start with <b class="ta">பதி…</b> (ten and…): <b class="ta">பதினாறு</b> = 10 + 6. The two odd ones out are 12 and 19.']],
      words: [['ஒன்று', 'satu', 'one', '1'], ['இரண்டு', 'dua', 'two', '2'], ['மூன்று', 'tiga', 'three', '3'], ['நான்கு', 'empat', 'four', '4', { ro: 'naan-gu' }], ['ஐந்து', 'lima', 'five', '5'], ['ஆறு', 'enam', 'six', '6'], ['ஏழு', 'tujuh', 'seven', '7'], ['எட்டு', 'lapan', 'eight', '8'], ['ஒன்பது', 'sembilan', 'nine', '9'], ['பத்து', 'sepuluh', 'ten', '10'], ['பதினொன்று', 'sebelas', 'eleven', '11'], ['பன்னிரண்டு', 'dua belas', 'twelve', '12'], ['பதிமூன்று', 'tiga belas', 'thirteen', '13'], ['பதினான்கு', 'empat belas', 'fourteen', '14', { ro: 'padhinaan-gu' }], ['பதினைந்து', 'lima belas', 'fifteen', '15'], ['பதினாறு', 'enam belas', 'sixteen', '16'], ['பதினேழு', 'tujuh belas', 'seventeen', '17'], ['பதினெட்டு', 'lapan belas', 'eighteen', '18'], ['பத்தொன்பது', 'sembilan belas', 'nineteen', '19'], ['இருபது', 'dua puluh', 'twenty', '20']] },
    { id: 'warna', lv: 2, icon: '🎨', ms: 'Warna', en: 'Colours',
      notes: [['Warna datang <b>sebelum</b> benda, seperti bahasa Inggeris: <b class="ta">பச்சை இலை</b> = daun hijau.', 'The colour comes <b>before</b> the thing, as in English: <b class="ta">பச்சை இலை</b> = green leaf.']],
      words: [['சிவப்பு', 'merah', 'red', '#e53935'], ['நீலம்', 'biru', 'blue', '#1e6fe0'], ['மஞ்சள்', 'kuning', 'yellow', '#ffd21f'], ['பச்சை', 'hijau', 'green', '#2e9e4f'], ['வெள்ளை', 'putih', 'white', '#ffffff'], ['கருப்பு', 'hitam', 'black', '#1d1d1f'], ['ஆரஞ்சு', 'jingga / oren', 'orange', '#ff8a1f'], ['ஊதா', 'ungu', 'purple', '#7e3fc4'], ['இளஞ்சிவப்பு', 'merah jambu', 'pink', '#ff8fb8'], ['பழுப்பு', 'coklat', 'brown', '#8a5630'], ['சாம்பல்', 'kelabu', 'grey', '#9a9fa6']] },
    { id: 'keluarga', lv: 2, icon: '👨‍👩‍👧', ms: 'Keluarga', en: 'Family',
      notes: [['Tamil membezakan adik-beradik yang lebih tua dan lebih muda, sama seperti <b>abang, kakak dan adik</b>.', 'Tamil has different words for older and younger siblings: <b class="ta">அக்கா</b> is an older sister, <b class="ta">தங்கை</b> a younger one.'],
        ['<b class="ta">மாமா</b> ialah adik-beradik lelaki ibu; <b class="ta">அத்தை</b> ialah adik-beradik perempuan bapa. Kanak-kanak juga memanggil orang dewasa begini tanda hormat.', '<b class="ta">மாமா</b> is a mother’s brother; <b class="ta">அத்தை</b> is a father’s sister. Children also use them politely for other adults.']],
      words: [['குடும்பம்', 'keluarga', 'family', '👨‍👩‍👧‍👦'], ['அம்மா', 'ibu', 'mother', '👩'], ['அப்பா', 'bapa', 'father', '👨'], ['அண்ணன்', 'abang', 'older brother', '👦'], ['அக்கா', 'kakak', 'older sister', '👧'], ['தம்பி', 'adik lelaki', 'younger brother', '🧒'], ['தங்கை', 'adik perempuan', 'younger sister', '👧🏻'], ['தாத்தா', 'datuk', 'grandfather', '👴'], ['பாட்டி', 'nenek', 'grandmother', '👵'], ['மாமா', 'pak cik (sebelah ibu)', 'uncle (mother’s brother)', '🧔'], ['அத்தை', 'mak cik (sebelah bapa)', 'aunt (father’s sister)', '👱‍♀️'], ['குழந்தை', 'bayi / anak kecil', 'baby / child', '👶'], ['நண்பன்', 'kawan (lelaki)', 'friend (boy)', '🤝']] },
    { id: 'badan', lv: 2, icon: '👂', ms: 'Badan saya', en: 'My body',
      notes: [['Hati-hati dengan bunyi panjang: <b class="ta">கல்</b> (kal) = batu, tetapi <b class="ta">கால்</b> (kaal) = kaki.', 'Watch the long sound: <b class="ta">கல்</b> (kal) = stone, but <b class="ta">கால்</b> (kaal) = leg.']],
      words: [['தலை', 'kepala', 'head', '🙆'], ['முடி', 'rambut', 'hair', '💇'], ['முகம்', 'muka', 'face', '🙂'], ['கண்', 'mata', 'eye', '👁️'], ['காது', 'telinga', 'ear', '👂'], ['மூக்கு', 'hidung', 'nose', '👃'], ['வாய்', 'mulut', 'mouth', '👄'], ['பல்', 'gigi', 'tooth', '🦷'], ['நாக்கு', 'lidah', 'tongue', '👅'], ['கை', 'tangan', 'hand', '✋'], ['விரல்', 'jari', 'finger', '☝️'], ['கால்', 'kaki', 'leg', '🦵'], ['வயிறு', 'perut', 'stomach', '']] },

    { id: 'haiwan', lv: 3, icon: '🐘', ms: 'Haiwan', en: 'Animals',
      words: [['பூனை', 'kucing', 'cat', '🐱'], ['நாய்', 'anjing', 'dog', '🐶'], ['மாடு', 'lembu', 'cow', '🐄'], ['ஆடு', 'kambing', 'goat', '🐐'], ['கோழி', 'ayam', 'chicken', '🐔'], ['வாத்து', 'itik', 'duck', '🦆'], ['மீன்', 'ikan', 'fish', '🐟'], ['பறவை', 'burung', 'bird', '🐦'], ['யானை', 'gajah', 'elephant', '🐘'], ['புலி', 'harimau', 'tiger', '🐯'], ['சிங்கம்', 'singa', 'lion', '🦁'], ['குரங்கு', 'monyet', 'monkey', '🐒'], ['முயல்', 'arnab', 'rabbit', '🐰'], ['பாம்பு', 'ular', 'snake', '🐍'], ['எலி', 'tikus', 'rat', '🐀'], ['குதிரை', 'kuda', 'horse', '🐴'], ['மயில்', 'merak', 'peacock', '🦚'], ['ஆமை', 'kura-kura', 'tortoise', '🐢'], ['தவளை', 'katak', 'frog', '🐸'], ['எறும்பு', 'semut', 'ant', '🐜'], ['பட்டாம்பூச்சி', 'rama-rama', 'butterfly', '🦋']],
      notes: [['<b class="ta">புலி</b> (puli) ialah harimau, haiwan pada jata negara Malaysia.', '<b class="ta">புலி</b> (puli) is a tiger, the animal on Malaysia’s coat of arms.']] },
    { id: 'buah', lv: 3, icon: '🥭', ms: 'Buah-buahan', en: 'Fruits',
      notes: [['<b class="ta">பழம்</b> (pazham) bermaksud buah yang masak. Cari ia di hujung nama buah: <b class="ta">மாம்பழம்</b>, <b class="ta">வாழைப்பழம்</b>.', '<b class="ta">பழம்</b> (pazham) means ripe fruit. Look for it at the end of names: <b class="ta">மாம்பழம்</b>, <b class="ta">வாழைப்பழம்</b>.']],
      words: [['பழம்', 'buah', 'fruit', '🧺'], ['வாழைப்பழம்', 'pisang', 'banana', '🍌'], ['மாம்பழம்', 'mangga', 'mango', '🥭'], ['ஆப்பிள்', 'epal', 'apple', '🍎'], ['திராட்சை', 'anggur', 'grapes', '🍇'], ['அன்னாசி', 'nanas', 'pineapple', '🍍'], ['தர்பூசணி', 'tembikai', 'watermelon', '🍉'], ['எலுமிச்சை', 'lemon / limau nipis', 'lemon / lime', '🍋'], ['தேங்காய்', 'kelapa', 'coconut', '🥥'], ['பப்பாளி', 'betik', 'papaya', 'svg:betik'], ['கொய்யா', 'jambu batu', 'guava', 'svg:jambu'], ['டுரியான்', 'durian', 'durian', 'svg:durian', { ro: 'duriyaan' }], ['ரம்புத்தான்', 'rambutan', 'rambutan', 'svg:rambutan']] },
    { id: 'makanan', lv: 3, icon: '🍛', ms: 'Makanan & minuman', en: 'Food & drink',
      words: [['சோறு', 'nasi', 'cooked rice', '🍚'], ['ரொட்டி', 'roti', 'bread', '🍞'], ['தோசை', 'tose', 'dosa', '🥞'], ['முட்டை', 'telur', 'egg', '🥚'], ['மீன்', 'ikan', 'fish', '🐟'], ['காய்கறி', 'sayur-sayuran', 'vegetables', '🥦'], ['தண்ணீர்', 'air', 'water', '💧'], ['பால்', 'susu', 'milk', '🥛'], ['தேநீர்', 'teh', 'tea', '🍵'], ['காபி', 'kopi', 'coffee', '☕', { ro: 'kaapi' }], ['உப்பு', 'garam', 'salt', '🧂'], ['சீனி', 'gula', 'sugar', ''], ['நாசி லெமாக்', 'nasi lemak', 'nasi lemak', '🍛'], ['ரொட்டி சானாய்', 'roti canai', 'roti canai', '🫓', { ro: 'rotti chaanaay' }]],
      notes: [['Gula disebut <b class="ta">சீனி</b> (siini) dalam kalangan penutur Tamil Malaysia. Di India anda mungkin mendengar <b class="ta">சர்க்கரை</b>.', 'Tamil speakers in Malaysia call sugar <b class="ta">சீனி</b> (siini). In India you may hear <b class="ta">சர்க்கரை</b>.']] },
    { id: 'sekolah', lv: 3, icon: '🏫', ms: 'Sekolah', en: 'School',
      words: [['பள்ளி', 'sekolah', 'school', '🏫'], ['வகுப்பு', 'kelas', 'class', '🧑‍🤝‍🧑'], ['ஆசிரியர்', 'guru', 'teacher', '👩‍🏫'], ['மாணவர்', 'murid', 'pupil', '🧑‍🎓'], ['புத்தகம்', 'buku', 'book', '📖'], ['பென்சில்', 'pensel', 'pencil', '✏️', { ro: 'pensil' }], ['பேனா', 'pen', 'pen', '🖊️'], ['தாள்', 'kertas', 'paper', '📄'], ['பை', 'beg', 'bag', '🎒'], ['மேசை', 'meja', 'table', ''], ['நாற்காலி', 'kerusi', 'chair', '🪑'], ['கணினி', 'komputer', 'computer', '💻'], ['நூலகம்', 'perpustakaan', 'library', '📚'], ['பாடம்', 'pelajaran', 'lesson', '📘']],
      notes: [['Perkataan pinjaman mudah diteka: <b class="ta">பென்சில்</b> = pensel, <b class="ta">பேனா</b> = pen.', 'Borrowed words are easy to guess: <b class="ta">பென்சில்</b> = pencil, <b class="ta">பேனா</b> = pen.']] },
    { id: 'rumah', lv: 3, icon: '🏠', ms: 'Di rumah', en: 'At home',
      words: [['வீடு', 'rumah', 'house', '🏠'], ['கதவு', 'pintu', 'door', '🚪'], ['ஜன்னல்', 'tingkap', 'window', '🪟'], ['சமையலறை', 'dapur', 'kitchen', '🍳'], ['குளியலறை', 'bilik mandi', 'bathroom', '🛁'], ['படுக்கை', 'tempat tidur', 'bed', '🛏️'], ['விளக்கு', 'lampu', 'lamp', '💡'], ['தொலைக்காட்சி', 'televisyen', 'television', '📺'], ['தொலைபேசி', 'telefon', 'telephone', '☎️'], ['கடிகாரம்', 'jam', 'clock', '🕐'], ['தட்டு', 'pinggan', 'plate', '🍽️'], ['கரண்டி', 'sudu', 'spoon', '🥄'], ['சாவி', 'kunci', 'key', '🔑'], ['குடை', 'payung', 'umbrella', '☂️'], ['சட்டை', 'baju', 'shirt', '👕'], ['செருப்பு', 'selipar', 'slippers', '🩴']],
      notes: [['<b class="ta">அறை</b> (arai) bermaksud bilik. Ia ada di hujung <b class="ta">சமையலறை</b> dan <b class="ta">குளியலறை</b>.', '<b class="ta">அறை</b> (arai) means room. You can see it at the end of <b class="ta">சமையலறை</b> and <b class="ta">குளியலறை</b>.']] },
    { id: 'alam', lv: 3, icon: '🌈', ms: 'Alam & cuaca', en: 'Nature & weather',
      notes: [['Dengar bezanya: <b class="ta">மழை</b> (mazhai) = hujan, <b class="ta">மலை</b> (malai) = gunung.', 'Hear the difference: <b class="ta">மழை</b> (mazhai) = rain, <b class="ta">மலை</b> (malai) = mountain.'],
        ['<b class="ta">ஆறு</b> ada dua maksud: <b>sungai</b> dan <b>enam</b>.', '<b class="ta">ஆறு</b> has two meanings: <b>river</b> and <b>six</b>.']],
      words: [['சூரியன்', 'matahari', 'sun', '☀️'], ['நிலா', 'bulan', 'moon', '🌙'], ['நட்சத்திரம்', 'bintang', 'star', '⭐'], ['மேகம்', 'awan', 'cloud', '☁️'], ['மழை', 'hujan', 'rain', '🌧️'], ['காற்று', 'angin', 'wind', '🌬️'], ['வானவில்', 'pelangi', 'rainbow', '🌈'], ['மரம்', 'pokok', 'tree', '🌳'], ['இலை', 'daun', 'leaf', '🍃'], ['பூ', 'bunga', 'flower', '🌸'], ['மலை', 'gunung', 'mountain', '⛰️'], ['ஆறு', 'sungai', 'river', '🏞️'], ['கடல்', 'laut', 'sea', '🌊']] },
    { id: 'kenderaan', lv: 3, icon: '🚌', ms: 'Kenderaan', en: 'Transport',
      notes: [['Kereta juga dipanggil <b class="ta">மகிழுந்து</b> (magizhundhu) dalam bahasa Tamil formal.', 'A car is also called <b class="ta">மகிழுந்து</b> (magizhundhu) in formal Tamil.']],
      words: [['கார்', 'kereta', 'car', '🚗'], ['பேருந்து', 'bas', 'bus', '🚌'], ['ரயில்', 'kereta api', 'train', '🚆'], ['மிதிவண்டி', 'basikal', 'bicycle', '🚲'], ['மோட்டார் சைக்கிள்', 'motosikal', 'motorcycle', '🏍️', { ro: 'moottaar saikkil' }], ['லாரி', 'lori', 'lorry', '🚚'], ['விமானம்', 'kapal terbang', 'aeroplane', '✈️'], ['கப்பல்', 'kapal', 'ship', '🚢'], ['படகு', 'bot / perahu', 'boat', '⛵']] },
    { id: 'hari', lv: 3, icon: '📅', ms: 'Hari & masa', en: 'Days & time',
      notes: [['Tambah <b class="ta">கிழமை</b> (kizhamai) untuk menyebut nama hari yang penuh: <b class="ta">வெள்ளிக்கிழமை</b> = hari Jumaat.', 'Add <b class="ta">கிழமை</b> (kizhamai) for the full name of the day: <b class="ta">வெள்ளிக்கிழமை</b> = Friday.']],
      words: [['ஞாயிறு', 'Ahad', 'Sunday', ''], ['திங்கள்', 'Isnin', 'Monday', ''], ['செவ்வாய்', 'Selasa', 'Tuesday', ''], ['புதன்', 'Rabu', 'Wednesday', ''], ['வியாழன்', 'Khamis', 'Thursday', ''], ['வெள்ளி', 'Jumaat', 'Friday', ''], ['சனி', 'Sabtu', 'Saturday', ''], ['நேற்று', 'semalam', 'yesterday', '⏪'], ['இன்று', 'hari ini', 'today', '📍'], ['நாளை', 'esok', 'tomorrow', '⏩'], ['காலை', 'pagi', 'morning', '🌅'], ['மாலை', 'petang', 'evening', '🌇'], ['இரவு', 'malam', 'night', '🌃']] },

    { id: 'sifat', lv: 4, icon: '🐘', ms: 'Besar & kecil', en: 'Big & small',
      notes: [['Kata sifat datang <b>sebelum</b> benda: <b class="ta">பெரிய</b> (besar) + <b class="ta">வீடு</b> (rumah).', 'The describing word comes <b>before</b> the thing: <b class="ta">பெரிய</b> (big) + <b class="ta">வீடு</b> (house).']],
      words: [['பெரிய', 'besar', 'big', '🐘'], ['சின்ன', 'kecil', 'small', '🐁'], ['புதிய', 'baharu', 'new', '✨'], ['பழைய', 'lama', 'old (things)', '🏚️'], ['நல்ல', 'baik', 'good', '👍'], ['அழகான', 'cantik', 'beautiful', '🌺'], ['சூடான', 'panas', 'hot', '♨️'], ['குளிர்ந்த', 'sejuk', 'cold', '🧊']],
      sents: [['பெரிய வீடு', 'rumah besar', 'a big house'], ['சின்ன மீன்', 'ikan kecil', 'a small fish'], ['புதிய புத்தகம்', 'buku baharu', 'a new book'], ['பச்சை இலை', 'daun hijau', 'a green leaf'], ['அழகான மயில்', 'merak yang cantik', 'a beautiful peacock'], ['சூடான தேநீர்', 'teh panas', 'hot tea']] },
    { id: 'ini', lv: 4, icon: '👉', ms: 'Ini apa?', en: 'What is this?',
      notes: [['<b class="ta">இது</b> (idhu) = ini, dekat. <b class="ta">அது</b> (adhu) = itu, jauh. Seperti bahasa Melayu, tiada perkataan khas untuk “ialah”.', '<b class="ta">இது</b> (idhu) = this, nearby. <b class="ta">அது</b> (adhu) = that, far away. There is no word for “is”.'],
        ['Untuk orang, guna <b class="ta">இவர்</b> (ivar), “beliau ini”, sebagai tanda hormat.', 'For people, use the polite <b class="ta">இவர்</b> (ivar), “this person”.']],
      sents: [['இது என்ன?', 'Ini apa?', 'What is this?'], ['அது என்ன?', 'Itu apa?', 'What is that?'], ['இது ஒரு புத்தகம்.', 'Ini sebuah buku.', 'This is a book.'], ['அது ஒரு பூனை.', 'Itu seekor kucing.', 'That is a cat.'], ['இது என் வீடு.', 'Ini rumah saya.', 'This is my house.'], ['அது என் பை.', 'Itu beg saya.', 'That is my bag.'], ['இவர் என் அம்மா.', 'Ini ibu saya.', 'This is my mother.'], ['இவர் என் ஆசிரியர்.', 'Ini guru saya.', 'This is my teacher.']] },
    { id: 'kenal', lv: 4, icon: '🙋', ms: 'Kenalkan diri', en: 'About me',
      notes: [['<b class="ta">என் பெயர் …</b> (en peyar …) = Nama saya … Letak sahaja nama anda di belakang.', '<b class="ta">என் பெயர் …</b> (en peyar …) = My name is … Just add your name at the end.'],
        ['Budak lelaki berkata <b class="ta">மாணவன்</b>, budak perempuan berkata <b class="ta">மாணவி</b>.', 'A boy says <b class="ta">மாணவன்</b>, a girl says <b class="ta">மாணவி</b>.']],
      sents: [['உங்கள் பெயர் என்ன?', 'Siapa nama anda?', 'What is your name?'], ['என் பெயர் அலி.', 'Nama saya Ali.', 'My name is Ali.'], ['உங்கள் வயது என்ன?', 'Berapakah umur anda?', 'How old are you?'], ['எனக்கு எட்டு வயது.', 'Umur saya lapan tahun.', 'I am eight years old.'], ['நான் ஒரு மாணவன்.', 'Saya seorang murid lelaki.', 'I am a pupil (boy).'], ['நான் ஒரு மாணவி.', 'Saya seorang murid perempuan.', 'I am a pupil (girl).'], ['நான் மலேசியாவில் வசிக்கிறேன்.', 'Saya tinggal di Malaysia.', 'I live in Malaysia.'], ['எனக்குக் கொஞ்சம் தமிழ் தெரியும்.', 'Saya tahu sedikit bahasa Tamil.', 'I know a little Tamil.']] },
    { id: 'mahu', lv: 4, icon: '🥛', ms: 'Saya mahu, saya suka', en: 'I want, I like',
      notes: [['<b class="ta">எனக்கு … வேண்டும்</b> = Saya mahu …<br><b class="ta">எனக்கு … பிடிக்கும்</b> = Saya suka …<br>Benda yang dimahukan duduk di tengah, kata kerja di hujung.', '<b class="ta">எனக்கு … வேண்டும்</b> = I want …<br><b class="ta">எனக்கு … பிடிக்கும்</b> = I like …<br>The thing goes in the middle and the verb comes last.'],
        ['Anda akan nampak <b class="ta">எனக்குத், எனக்குப், எனக்குச்</b>. Huruf kecil di hujung itu hanya menyambung bunyi ke perkataan seterusnya; maksudnya sama.', 'You will see <b class="ta">எனக்குத், எனக்குப், எனக்குச்</b>. The extra letter only links the sound to the next word; the meaning is the same.']],
      sents: [['உங்களுக்கு என்ன வேண்டும்?', 'Anda mahu apa?', 'What do you want?'], ['எனக்குத் தண்ணீர் வேண்டும்.', 'Saya mahu air.', 'I want water.'], ['எனக்குப் பால் வேண்டும்.', 'Saya mahu susu.', 'I want milk.'], ['எனக்குச் சோறு வேண்டும்.', 'Saya mahu nasi.', 'I want rice.'], ['எனக்கு மாம்பழம் பிடிக்கும்.', 'Saya suka mangga.', 'I like mangoes.'], ['எனக்குப் பூனை பிடிக்கும்.', 'Saya suka kucing.', 'I like cats.'], ['எனக்குப் பாம்பு பிடிக்காது.', 'Saya tidak suka ular.', 'I do not like snakes.'], ['எனக்குப் பசிக்கிறது.', 'Saya lapar.', 'I am hungry.']] },
    { id: 'mana', lv: 4, icon: '📍', ms: 'Di mana?', en: 'Where is it?',
      notes: [['Tiga perkataan yang mudah diingat: <b class="ta">இங்கே</b> (sini), <b class="ta">அங்கே</b> (sana), <b class="ta">எங்கே?</b> (mana?). Huruf pertama sahaja yang berubah.', 'Three words that go together: <b class="ta">இங்கே</b> (here), <b class="ta">அங்கே</b> (there), <b class="ta">எங்கே?</b> (where?). Only the first letter changes.']],
      words: [['எங்கே', 'di mana', 'where', '❓'], ['இங்கே', 'di sini', 'here', '👇'], ['அங்கே', 'di sana', 'there', '👉'], ['மேலே', 'di atas', 'above / up', '⬆️'], ['கீழே', 'di bawah', 'below / down', '⬇️'], ['வலது', 'kanan', 'right', '➡️'], ['இடது', 'kiri', 'left', '⬅️']],
      sents: [['பள்ளி எங்கே?', 'Di manakah sekolah?', 'Where is the school?'], ['என் பை எங்கே இருக்கிறது?', 'Di manakah beg saya?', 'Where is my bag?'], ['பை இங்கே இருக்கிறது.', 'Beg ada di sini.', 'The bag is here.'], ['பூனை அங்கே இருக்கிறது.', 'Kucing ada di sana.', 'The cat is over there.'], ['அம்மா வீட்டில் இருக்கிறார்.', 'Ibu ada di rumah.', 'Mother is at home.'], ['கழிப்பறை எங்கே?', 'Di manakah tandas?', 'Where is the toilet?']] },
    { id: 'buat', lv: 4, icon: '🏃', ms: 'Buat apa?', en: 'Doing things',
      notes: [['Bentuk pendek ini untuk kawan atau adik. Untuk orang yang lebih tua, tambah <b class="ta">-ங்கள்</b> supaya sopan: <b class="ta">வாருங்கள்</b> (sila datang), <b class="ta">சாப்பிடுங்கள்</b> (sila makan).', 'These short forms are for friends or younger children. For adults add <b class="ta">-ங்கள்</b> to be polite: <b class="ta">வாருங்கள்</b> (please come), <b class="ta">சாப்பிடுங்கள்</b> (please eat).'],
        ['Kata kerja sentiasa di <b>hujung</b> ayat: <b class="ta">நான் + தண்ணீர் + குடிக்கிறேன்</b> = saya + air + minum.', 'The verb always comes <b>last</b>: <b class="ta">நான் + தண்ணீர் + குடிக்கிறேன்</b> = I + water + drink.']],
      words: [['வா', 'mari', 'come', '🙋'], ['போ', 'pergi', 'go', '🚶'], ['சாப்பிடு', 'makan', 'eat', '🍽️'], ['குடி', 'minum', 'drink', '🥤'], ['பார்', 'tengok', 'look', '👀'], ['கேள்', 'dengar', 'listen', '👂'], ['பேசு', 'cakap', 'speak', '🗣️'], ['படி', 'baca / belajar', 'read / study', '📖'], ['எழுது', 'tulis', 'write', '✍️'], ['பாடு', 'nyanyi', 'sing', '🎤'], ['ஓடு', 'lari', 'run', '🏃'], ['விளையாடு', 'main', 'play', '🪀'], ['தூங்கு', 'tidur', 'sleep', '😴']],
      sents: [['நான் தண்ணீர் குடிக்கிறேன்.', 'Saya minum air.', 'I am drinking water.'], ['நான் சோறு சாப்பிடுகிறேன்.', 'Saya makan nasi.', 'I am eating rice.'], ['நான் புத்தகம் படிக்கிறேன்.', 'Saya membaca buku.', 'I am reading a book.'], ['நான் பள்ளிக்குப் போகிறேன்.', 'Saya pergi ke sekolah.', 'I am going to school.'], ['நான் வீட்டுக்குப் போகிறேன்.', 'Saya pulang ke rumah.', 'I am going home.'], ['மழை பெய்கிறது.', 'Hujan sedang turun.', 'It is raining.']] },
    { id: 'bual', lv: 4, icon: '🗨️', ms: 'Mari berbual', en: 'Let’s talk',
      notes: [['Berlatih dengan kawan atau ibu bapa: seorang jadi A, seorang jadi B. Kemudian tukar.', 'Practise with a friend or parent: one is A, the other is B. Then swap.']],
      dialogs: [
        { ms: 'Kawan baharu', en: 'A new friend', lines: [['A', 'வணக்கம்!', 'Helo!', 'Hello!'], ['B', 'வணக்கம்! உங்கள் பெயர் என்ன?', 'Helo! Siapa nama anda?', 'Hello! What is your name?'], ['A', 'என் பெயர் மீனா. உங்கள் பெயர் என்ன?', 'Nama saya Meena. Siapa nama anda?', 'My name is Meena. What is your name?'], ['B', 'என் பெயர் அலி.', 'Nama saya Ali.', 'My name is Ali.'], ['A', 'எப்படி இருக்கிறீர்கள்?', 'Apa khabar?', 'How are you?'], ['B', 'நான் நலம், நன்றி.', 'Saya sihat, terima kasih.', 'I am fine, thank you.']] },
        { ms: 'Di kedai buah', en: 'At the fruit stall', lines: [['A', 'வணக்கம்! உங்களுக்கு என்ன வேண்டும்?', 'Helo! Anda mahu apa?', 'Hello! What do you want?'], ['B', 'எனக்கு வாழைப்பழம் வேண்டும்.', 'Saya mahu pisang.', 'I want bananas.'], ['A', 'சரி. வேறு என்ன வேண்டும்?', 'Baik. Mahu apa lagi?', 'Okay. What else do you want?'], ['B', 'வேறு ஒன்றும் வேண்டாம். எவ்வளவு?', 'Itu sahaja. Berapa harganya?', 'Nothing else. How much is it?'], ['A', 'ஐந்து ரிங்கிட்.', 'Lima ringgit.', 'Five ringgit.'], ['B', 'நன்றி! போய் வருகிறேன்.', 'Terima kasih! Selamat tinggal.', 'Thank you! Goodbye.']] },
      ],
      sents: [['உங்கள் பெயர் என்ன?', 'Siapa nama anda?', 'What is your name?'], ['என் பெயர் மீனா.', 'Nama saya Meena.', 'My name is Meena.'], ['நான் நலம், நன்றி.', 'Saya sihat, terima kasih.', 'I am fine, thank you.'], ['உங்களுக்கு என்ன வேண்டும்?', 'Anda mahu apa?', 'What do you want?'], ['எனக்கு வாழைப்பழம் வேண்டும்.', 'Saya mahu pisang.', 'I want bananas.'], ['இது எவ்வளவு?', 'Berapa harga ini?', 'How much is this?'], ['ஐந்து ரிங்கிட்.', 'Lima ringgit.', 'Five ringgit.']] },
  ];

  // ---------- bina senarai item daripada data di atas ----------
  const ro = (ta) => {
    let r = TAMIL.roman(ta);
    [['நான்கு', 'naan-gu'], ['பென்சில்', 'pensil']].forEach(([a, b]) => { r = r.replaceAll(TAMIL.roman(a), b); });
    return r.replace(/rin(g)it/, 'ringgit');
  };
  UNITS.forEach((u) => {
    u.items = [];
    const add = (o) => { o.unit = u.id; o.key = `${o.type}:${o.ta}:${o.en}`; u.items.push(o); };
    (u.letters || []).forEach(([ta, r, hm, he, ex, em, ee, pic]) => add({ type: 'letter', ta, ro: r, ms: hm, en: he, ex: { ta: ex, ro: ro(ex), ms: em, en: ee, pic } }));
    (u.bases || []).forEach((b) => SIGNS.forEach((s, i) => { const k = ro(b).slice(0, -1); add({ type: 'syll', ta: b + s, ro: k + VRO[i], ms: `${k} + ${VRO[i]}`, en: `${k} + ${VRO[i]}`, base: b, v: i }); }));
    (u.words || []).forEach(([ta, ms, en, pic, o = {}]) => add({ type: 'word', ta, ro: o.ro || ro(ta), ms, en, pic }));
    (u.sents || []).forEach(([ta, ms, en]) => add({ type: 'sent', ta, ro: ro(ta), ms, en }));
    (u.dialogs || []).forEach((d) => { d.lines = d.lines.map(([who, ta, ms, en]) => ({ who, ta, ro: ro(ta), ms, en })); });
  });
  window.COURSE = { LEVELS, UNITS, VOWELS, ro, unit: (id) => UNITS.find((u) => u.id === id) };
})();
