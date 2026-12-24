/* Peringkat 1: huruf, baris dan cara membaca.
   LETTERS: [huruf, nama Arab, nama rumi (BM|EN jika berbeza), sambung ke huruf selepasnya?, contoh, gambar, maksud BM, maksud EN, cara sebut BM, cara sebut EN] */
window.LETTERS = [
  ['ا', 'أَلِف', 'alif', 0, 'أَسَدٌ', '🦁', 'singa', 'lion', 'Alif membawa bunyi baris di atas atau di bawahnya, atau memanjangkan bunyi “a”.', 'Alif carries a vowel sound, or makes the “a” sound long.'],
  ['ب', 'بَاء', 'bāʾ', 1, 'بَابٌ', '🚪', 'pintu', 'door', 'Seperti “b” dalam “buku”.', 'Like “b” in “book”.'],
  ['ت', 'تَاء', 'tāʾ', 1, 'تُفَّاحَةٌ', '🍎', 'epal', 'apple', 'Seperti “t” dalam “tali”.', 'Like “t” in “tea”.'],
  ['ث', 'ثَاء', 'thāʾ', 1, 'ثَعْلَبٌ', '🦊', 'rubah', 'fox', 'Hujung lidah di antara gigi atas dan bawah, lalu hembus angin perlahan.', 'Like “th” in “three”.'],
  ['ج', 'جِيم', 'jīm', 1, 'جَمَلٌ', '🐪', 'unta', 'camel', 'Seperti “j” dalam “jam”.', 'Like “j” in “jam”.'],
  ['ح', 'حَاء', 'ḥāʾ', 1, 'حِصَانٌ', '🐴', 'kuda', 'horse', '“h” yang kuat dari tengah tekak, seperti menghembus cermin supaya berkabus.', 'A strong breathy “h” from the middle of the throat, like fogging a mirror.'],
  ['خ', 'خَاء', 'khāʾ', 1, 'خُبْزٌ', '🍞', 'roti', 'bread', 'Seperti “kh” dalam “khabar”.', 'Like “ch” in the Scottish word “loch”.'],
  ['د', 'دَال', 'dāl', 0, 'دَجَاجَةٌ', '🐔', 'ayam', 'chicken', 'Seperti “d” dalam “dadu”.', 'Like “d” in “door”.'],
  ['ذ', 'ذَال', 'dhāl', 0, 'ذُرَةٌ', '🌽', 'jagung', 'corn', 'Hujung lidah di antara gigi, seperti ث tetapi dengan suara.', 'Like “th” in “this”.'],
  ['ر', 'رَاء', 'rāʾ', 0, 'رَجُلٌ', '👨', 'lelaki dewasa', 'man', 'Seperti “r” dalam “roti”, dengan lidah bergetar sedikit.', 'A lightly rolled “r”.'],
  ['ز', 'زَاي', 'zāy', 0, 'زَهْرَةٌ', '🌼', 'bunga', 'flower', 'Seperti “z” dalam “zirafah”.', 'Like “z” in “zoo”.'],
  ['س', 'سِين', 'sīn', 1, 'سَمَكَةٌ', '🐟', 'ikan', 'fish', 'Seperti “s” dalam “susu”.', 'Like “s” in “sun”.'],
  ['ش', 'شِين', 'syīn|shīn', 1, 'شَمْسٌ', '☀️', 'matahari', 'sun', 'Seperti “sy” dalam “syarikat”.', 'Like “sh” in “ship”.'],
  ['ص', 'صَاد', 'ṣād', 1, 'صَابُونٌ', '🧼', 'sabun', 'soap', '“s” yang tebal: pangkal lidah diangkat.', 'A heavy “s”: lift the back of the tongue.'],
  ['ض', 'ضَاد', 'ḍād', 1, 'ضِفْدَعٌ', '🐸', 'katak', 'frog', '“d” yang tebal, dengan sisi lidah menyentuh gigi geraham.', 'A heavy “d”, with the side of the tongue against the back teeth.'],
  ['ط', 'طَاء', 'ṭāʾ', 1, 'طَائِرَةٌ', '✈️', 'kapal terbang', 'aeroplane', '“t” yang tebal: pangkal lidah diangkat.', 'A heavy “t”: lift the back of the tongue.'],
  ['ظ', 'ظَاء', 'ẓāʾ', 1, 'ظَرْفٌ', '✉️', 'sampul surat', 'envelope', 'Bunyi ذ yang tebal: hujung lidah di antara gigi.', 'A heavy version of ذ, with the tongue tip between the teeth.'],
  ['ع', 'عَيْن', 'ʿain|ʿayn', 1, 'عِنَبٌ', '🍇', 'anggur', 'grapes', 'Bunyi dari tengah tekak. Dengar dan tiru perlahan-lahan.', 'A sound from the middle of the throat. Listen and copy slowly.'],
  ['غ', 'غَيْن', 'ghain|ghayn', 1, 'غَيْمَةٌ', '☁️', 'awan', 'cloud', 'Seperti “gh” dalam “ghaib”, lembut dari tekak.', 'Like a soft gargle, close to the French “r”.'],
  ['ف', 'فَاء', 'fāʾ', 1, 'فِيلٌ', '🐘', 'gajah', 'elephant', 'Seperti “f” dalam “filem”.', 'Like “f” in “fish”.'],
  ['ق', 'قَاف', 'qāf', 1, 'قَمَرٌ', '🌙', 'bulan', 'moon', '“k” yang dalam, dari pangkal lidah.', 'A deep “k” from the very back of the tongue.'],
  ['ك', 'كَاف', 'kāf', 1, 'كِتَابٌ', '📖', 'buku', 'book', 'Seperti “k” dalam “kaki”.', 'Like “k” in “kite”.'],
  ['ل', 'لَام', 'lām', 1, 'لَيْمُونٌ', '🍋', 'lemon', 'lemon', 'Seperti “l” dalam “lampu”.', 'Like “l” in “lamp”.'],
  ['م', 'مِيم', 'mīm', 1, 'مِفْتَاحٌ', '🔑', 'kunci', 'key', 'Seperti “m” dalam “mata”.', 'Like “m” in “moon”.'],
  ['ن', 'نُون', 'nūn', 1, 'نَحْلَةٌ', '🐝', 'lebah', 'bee', 'Seperti “n” dalam “nasi”.', 'Like “n” in “nose”.'],
  ['ه', 'هَاء', 'hāʾ', 1, 'هَدِيَّةٌ', '🎁', 'hadiah', 'gift', 'Seperti “h” dalam “hari”, ringan sahaja.', 'Like “h” in “hat”.'],
  ['و', 'وَاو', 'wāw', 0, 'وَرْدَةٌ', '🌹', 'bunga ros', 'rose', 'Seperti “w” dalam “wau”, atau bunyi panjang “ū”.', 'Like “w” in “win”, or a long “oo”.'],
  ['ي', 'يَاء', 'yāʾ', 1, 'يَدٌ', '✋', 'tangan', 'hand', 'Seperti “y” dalam “yakin”, atau bunyi panjang “ī”.', 'Like “y” in “yes”, or a long “ee”.'],
].map(([c, nameAr, r, joins, ar, pic, ms, en, tms, ten], i) => ({ c, nameAr, r: r.split('|'), joins, i, w: { ar, pic, ms, en }, tip: [tms, ten] }));

/* Unit huruf. Dalam nota, [[...]] ialah teks Arab. */
window.STAGE1 = [
  { id: 'huruf1', icon: 'أ', color: '#7a3fc4', ms: 'Huruf 1: alif – khāʾ', en: 'Letters 1: alif – khāʾ', letters: [0, 7], notes: [
    ['Bahasa Arab dibaca dari <b>kanan ke kiri</b>. Ada 28 huruf, dan tiada huruf besar.', 'Arabic is read from <b>right to left</b>. It has 28 letters and no capital letters.'],
    ['Huruf berubah bentuk mengikut tempatnya: <b>awal</b>, <b>tengah</b> atau <b>akhir</b> perkataan. Titiknya tetap sama.', 'A letter changes shape with its place: <b>start</b>, <b>middle</b> or <b>end</b> of a word. Its dots stay the same.'],
    ['Banyak huruf ini sama seperti <b>Jawi</b>. Kalau kamu tahu Jawi, kamu sudah mula!', 'Many of these letters are the same as in <b>Jawi</b>. If you know Jawi, you have a head start!']] },
  { id: 'huruf2', icon: 'د', color: '#3f8ae0', ms: 'Huruf 2: dāl – ṣād', en: 'Letters 2: dāl – ṣād', letters: [7, 14], notes: [
    ['Enam huruf <b>tidak bersambung</b> dengan huruf selepasnya: [[ا]] [[د]] [[ذ]] [[ر]] [[ز]] [[و]]. Huruf selepasnya bermula semula.', 'Six letters <b>never join</b> the letter after them: [[ا]] [[د]] [[ذ]] [[ر]] [[ز]] [[و]]. The next letter starts afresh.']] },
  { id: 'huruf3', icon: 'ط', color: '#0b9a8d', ms: 'Huruf 3: ḍād – qāf', en: 'Letters 3: ḍād – qāf', letters: [14, 21], notes: [
    ['Huruf [[ص]] [[ض]] [[ط]] [[ظ]] berbunyi <b>tebal</b>. Bandingkan [[س]] dengan [[ص]], dan [[ت]] dengan [[ط]].', 'The letters [[ص]] [[ض]] [[ط]] [[ظ]] sound <b>heavy</b>. Compare [[س]] with [[ص]], and [[ت]] with [[ط]].']] },
  { id: 'huruf4', icon: 'م', color: '#e07a00', ms: 'Huruf 4: kāf – yāʾ', en: 'Letters 4: kāf – yāʾ', letters: [21, 28], notes: [
    ['Dua lagi tanda yang selalu dijumpai: [[ء]] (hamzah, hentian pendek di tekak) dan [[ة]] (tāʾ marbūṭah, di hujung perkataan sahaja).', 'Two more signs you will often see: [[ء]] (hamza, a short stop in the throat) and [[ة]] (tāʾ marbūṭa, only at the end of a word).'],
    ['[[ة]] dibaca “t” jika kita terus membaca, dan “h” lembut jika kita berhenti: [[وَرْدَةٌ]].', '[[ة]] sounds like “t” when you read on, and like a soft “h” when you stop: [[وَرْدَةٌ]].']] },
  { id: 'baris', icon: 'بَ', color: '#d6336c', ms: 'Baris atas, bawah, depan', en: 'Short vowels: a, i, u', kind: 'vowel', on: 'بتجدرسفكلمن', notes: [
    ['<b>Fatḥah</b> [[بَ]] berbunyi “a”, <b>kasrah</b> [[بِ]] berbunyi “i”, dan <b>ḍammah</b> [[بُ]] berbunyi “u”.', '<b>Fatḥa</b> [[بَ]] sounds “a”, <b>kasra</b> [[بِ]] sounds “i”, and <b>ḍamma</b> [[بُ]] sounds “u”.'],
    ['Buku dan papan tanda biasanya tidak menulis baris. App ini menulis baris supaya mudah dibaca.', 'Most books and signs leave these marks out. This app writes them so that you can read easily.']] },
  { id: 'tanda', icon: 'بّ', color: '#6554c0', ms: 'Sukun, syaddah, tanwin', en: 'Sukūn, shadda, tanwīn', kind: 'words', notes: [
    ['<b>Sukun</b> ( [[بْ]] ) bermaksud huruf mati, tiada bunyi vokal: [[شَمْسٌ]].', '<b>Sukūn</b> ( [[بْ]] ) means no vowel follows: [[شَمْسٌ]].'],
    ['<b>Syaddah</b> ( [[بّ]] ) bermaksud huruf dibaca dua kali: [[قِطَّةٌ]].', '<b>Shadda</b> ( [[بّ]] ) means the letter is doubled: [[قِطَّةٌ]].'],
    ['<b>Tanwin</b> menambah bunyi “n” di hujung kata nama: [[بٌ]] “un”, [[بًا]] “an”, [[بٍ]] “in”.', '<b>Tanwīn</b> adds an “n” sound to the end of a noun: [[بٌ]] “un”, [[بًا]] “an”, [[بٍ]] “in”.'],
    ['Apabila <b>berhenti</b>, bunyi hujung seperti “un” digugurkan. Sebab itu ejaan rumi menulisnya dalam kurungan: [[كِتَابٌ]].', 'When you <b>stop</b>, an ending such as “un” is dropped. That is why the romanised spelling puts it in brackets: [[كِتَابٌ]].']],
    w: [['📖', 'كِتَابٌ', 'buku', 'book'], ['🐱', 'قِطَّةٌ', 'kucing', 'cat'], ['🏠', 'بَيْتٌ', 'rumah', 'house'], ['🍎', 'تُفَّاحَةٌ', 'epal', 'apple'], ['🌙', 'قَمَرٌ', 'bulan', 'moon'], ['🦆', 'بَطَّةٌ', 'itik', 'duck'], ['☀️', 'شَمْسٌ', 'matahari', 'sun'], ['👩‍🏫', 'مُعَلِّمَةٌ', 'guru (perempuan)', 'teacher (female)']] },
  { id: 'panjang', icon: 'با', color: '#0b7fab', ms: 'Bunyi panjang', en: 'Long vowels', kind: 'long', on: 'بتجدرسفكلمن', notes: [
    ['Tiga huruf memanjangkan bunyi: [[بَا]] , [[بِي]] , [[بُو]] . Baca kira-kira dua kali lebih panjang.', 'Three letters make a vowel long: [[بَا]] , [[بِي]] , [[بُو]] . Hold them about twice as long.'],
    ['Dalam rumi, garis di atas huruf menunjukkan bunyi panjang: ā, ī, ū.', 'In romanised spelling, a line on top shows a long vowel: ā, ī, ū.'],
    ['Panjang atau pendek boleh mengubah maksud: [[جَمَلٌ]] ialah unta, tetapi [[جَمَالٌ]] ialah kecantikan.', 'Length can change the meaning: [[جَمَلٌ]] is a camel, but [[جَمَالٌ]] is beauty.']],
    w: [['🚪', 'بَابٌ', 'pintu', 'door'], ['🐘', 'فِيلٌ', 'gajah', 'elephant'], ['🐋', 'حُوتٌ', 'ikan paus', 'whale'], ['🥛', 'حَلِيبٌ', 'susu', 'milk'], ['🧼', 'صَابُونٌ', 'sabun', 'soap'], ['⏰', 'سَاعَةٌ', 'jam', 'clock']] },
  { id: 'al', icon: 'الـ', color: '#2a9d6f', ms: 'Alif lām: huruf matahari & bulan', en: 'Al-: sun and moon letters', kind: 'al', notes: [
    ['[[الـ]] di depan kata nama bermaksud “… itu”. Tanwin pun hilang: [[كِتَابٌ]] sebuah buku, [[الْكِتَابُ]] buku itu.', '[[الـ]] before a noun means “the”. The tanwīn then goes: [[كِتَابٌ]] a book, [[الْكِتَابُ]] the book.'],
    ['<b>Huruf bulan</b>: bunyi “l” dibaca jelas, seperti [[الْقَمَرُ]].', '<b>Moon letters</b>: you hear the “l” clearly, as in [[الْقَمَرُ]].'],
    ['<b>Huruf matahari</b>: “l” tidak dibaca, dan huruf selepasnya digandakan, seperti [[الشَّمْسُ]].', '<b>Sun letters</b>: the “l” is silent and the next letter is doubled, as in [[الشَّمْسُ]].'],
    ['14 huruf matahari: [[ت ث د ذ ر ز س ش ص ض ط ظ ل ن]] . Huruf lain ialah huruf bulan.', 'The 14 sun letters: [[ت ث د ذ ر ز س ش ص ض ط ظ ل ن]] . All the others are moon letters.']],
    w: [['🌙', 'الْقَمَرُ', 'bulan itu', 'the moon'], ['☀️', 'الشَّمْسُ', 'matahari itu', 'the sun'], ['📖', 'الْكِتَابُ', 'buku itu', 'the book'], ['🌼', 'الزَّهْرَةُ', 'bunga itu', 'the flower'], ['🚪', 'الْبَابُ', 'pintu itu', 'the door'], ['🐟', 'السَّمَكَةُ', 'ikan itu', 'the fish'], ['🏠', 'الْبَيْتُ', 'rumah itu', 'the house'], ['🍎', 'التُّفَّاحَةُ', 'epal itu', 'the apple'], ['🐪', 'الْجَمَلُ', 'unta itu', 'the camel'], ['👨', 'الرَّجُلُ', 'lelaki itu', 'the man'], ['🔑', 'الْمِفْتَاحُ', 'kunci itu', 'the key'], ['🐝', 'النَّحْلَةُ', 'lebah itu', 'the bee']] },
];
