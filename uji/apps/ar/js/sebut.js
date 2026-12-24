/* Cara sebut: tempat bunyi, petua, pasangan bunyi, suku kata, dan perbualan pendek.
   BUNYI[huruf] = [tempat, bersuara?, cara BM, cara EN, elakkan BM, elakkan EN]
   tempat: 0 bibir, 1 hujung lidah dan gigi, 2 tengah lidah, 3 pangkal lidah, 4 tekak */
window.TEMPAT = [['Bibir', 'Lips'], ['Hujung lidah', 'Tongue tip'], ['Tengah lidah', 'Mid tongue'], ['Pangkal lidah', 'Tongue back'], ['Tekak', 'Throat']];
window.BUNYI = {
  'ا': [4, 0, 'Pada awal perkataan, tutup tekak sekejap lalu buka, seperti hentian di tengah “maaf”. Selepas baris atas, buka mulut dan panjangkan “a”.', 'At the start of a word, close your throat for a moment and open it, like the catch in “uh-oh”. After an “a” mark, open your mouth and hold the “a”.', 'Jangan tukar dengan ع yang ditekan dari tengah tekak.', 'Do not swap it with ع, which is squeezed in the middle of the throat.'],
  'ب': [0, 1, 'Rapatkan dua bibir, kemudian lepaskan.', 'Press both lips together, then let go.', 'Tiada bunyi “p” dalam bahasa Arab baku, jadi jangan sebut “p”.', 'Standard Arabic has no “p”, so do not let it turn into one.'],
  'ت': [1, 0, 'Sentuh belakang gigi atas dengan hujung lidah, kemudian lepaskan.', 'Touch the back of your top teeth with your tongue tip, then let go.', 'Pangkal lidah kekal rendah. Kalau diangkat, bunyinya menjadi ط.', 'Keep the back of the tongue low. If it lifts, you get ط.'],
  'ث': [1, 0, 'Letakkan hujung lidah di antara gigi, kemudian hembus angin.', 'Put your tongue tip between your teeth and blow gently.', 'Jangan sebut “s”. Hujung lidah mesti nampak sedikit.', 'Do not say “s”. The tip of your tongue should just show.'],
  'ج': [2, 1, 'Tekan tengah lidah ke lelangit, kemudian lepaskan.', 'Press the middle of your tongue to the roof of your mouth, then let go.', 'Di sesetengah negara bunyinya “g” atau “zh”. Dalam app ini kita guna “j”.', 'In some countries it sounds like “g” or “zh”. This app uses “j”.'],
  'ح': [4, 0, 'Sempitkan tengah tekak dan hembus angin panas, seperti mengabuskan cermin.', 'Tighten the middle of your throat and breathe out warm air, as if fogging a mirror.', 'Jangan berkeruh seperti خ, dan jangan seringan ه.', 'No scratchy sound like خ, and not as light as ه.'],
  'خ': [3, 0, 'Angkat pangkal lidah hampir ke lelangit lembut dan hembus sampai berkeruh.', 'Lift the back of your tongue near the soft roof of your mouth and blow until it scratches.', 'Jangan sebut “k”. Angin mesti terus keluar.', 'Do not say “k”. The air must keep flowing.'],
  'د': [1, 1, 'Sentuh belakang gigi atas dengan hujung lidah dan bunyikan suara.', 'Touch the back of your top teeth with your tongue tip and use your voice.', 'Pangkal lidah kekal rendah. Kalau diangkat, bunyinya menjadi ض.', 'Keep the back of the tongue low. If it lifts, you get ض.'],
  'ذ': [1, 1, 'Letakkan hujung lidah di antara gigi dan bunyikan suara sampai lidah terasa geli.', 'Put your tongue tip between your teeth and use your voice until it buzzes.', 'Jangan sebut “z” atau “d”.', 'Do not say “z” or “d”.'],
  'ر': [1, 1, 'Getarkan hujung lidah di belakang gigi atas.', 'Let your tongue tip tap or roll just behind your top teeth.', 'Jangan guna “r” dari tekak. Itu lebih dekat dengan غ.', 'Do not use the English “r”, where the tongue touches nothing.'],
  'ز': [1, 1, 'Rapatkan gigi dan bunyikan “zzz” seperti lebah.', 'Bring your teeth together and buzz “zzz” like a bee.', 'Lidah kekal di belakang gigi, bukan di antaranya.', 'Keep your tongue behind your teeth, not between them.'],
  'س': [1, 0, 'Rapatkan gigi, senyum sedikit, dan desiskan “sss”.', 'Bring your teeth together, smile a little and hiss “sss”.', 'Pangkal lidah kekal rendah. Kalau diangkat, bunyinya menjadi ص.', 'Keep the back of the tongue low. If it lifts, you get ص.'],
  'ش': [2, 0, 'Muncungkan bibir sedikit dan sebut “syyy”, seperti menyuruh orang diam.', 'Round your lips a little and say “shhh”, as if asking for quiet.', 'Jangan sebut “s” biasa.', 'Do not say a plain “s”.'],
  'ص': [1, 0, 'Sebut “s”, kemudian angkat pangkal lidah. Mulut terasa penuh.', 'Say “s”, then lift the back of your tongue. Your mouth feels full.', 'Bunyi “a” selepasnya menjadi lebih gelap, dekat dengan “o”.', 'The “a” after it sounds darker, closer to “aw”.'],
  'ض': [1, 1, 'Sebut “d”, angkat pangkal lidah, dan tekan sisi lidah pada gigi geraham.', 'Say “d”, lift the back of your tongue and press its side against your back teeth.', 'Jangan sebut “d” yang nipis atau “dl”.', 'Do not say a thin “d” or “dl”.'],
  'ط': [1, 0, 'Sebut “t”, kemudian angkat pangkal lidah.', 'Say “t”, then lift the back of your tongue.', 'Jangan lepaskan banyak angin.', 'Do not let out a big puff of air.'],
  'ظ': [1, 1, 'Letakkan hujung lidah di antara gigi seperti ذ, kemudian angkat pangkal lidah.', 'Put your tongue tip between your teeth as for ذ, then lift the back of your tongue.', 'Jangan sebut “z” biasa.', 'Do not say a plain “z”.'],
  'ع': [4, 1, 'Sebut “aaa”, kemudian sempitkan tengah tekak tanpa memutuskan suara.', 'Say “aaa”, then tighten the middle of your throat without stopping your voice.', 'Jangan buat hentian seperti أ. Suara mesti terus bergetar.', 'Do not make a stop like أ. Your voice must keep humming.'],
  'غ': [3, 1, 'Buat bunyi خ, kemudian tambah suara, seperti berkumur tanpa air.', 'Make the خ sound and add your voice, like gargling with no water.', 'Jangan sebut “g”. Bunyi mesti terus mengalir.', 'Do not say a hard “g”. The sound must keep flowing.'],
  'ف': [0, 0, 'Sentuh bibir bawah dengan gigi atas dan hembus.', 'Touch your bottom lip with your top teeth and blow.', 'Jangan sebut “p”.', 'Do not add voice, or it becomes “v”.'],
  'ق': [3, 0, 'Sebut “k”, tetapi lebih jauh ke belakang, di hujung pangkal lidah.', 'Say “k”, but further back, at the very end of your tongue.', 'Kalau bunyinya “k” biasa, itu ك.', 'If it sounds like a normal “k”, that is ك.'],
  'ك': [3, 0, 'Sentuh lelangit dengan belakang lidah, kemudian lepaskan.', 'Touch the roof of your mouth with the back of your tongue, then let go.', 'Di hujung perkataan, “k” mesti kedengaran jelas, bukan hentian seperti dalam “katak”.', 'Say it clearly, even at the end of a word.'],
  'ل': [1, 1, 'Sentuh belakang gigi atas dengan hujung lidah dan biarkan suara mengalir di sisi lidah.', 'Touch behind your top teeth with your tongue tip and let the sound flow round the sides.', 'Bunyinya nipis dan terang, termasuk di hujung perkataan.', 'Keep it light, even at the end. Avoid the dark “l” of “ball”.'],
  'م': [0, 1, 'Rapatkan bibir dan sebut “mmm” melalui hidung.', 'Close your lips and hum “mmm” through your nose.', 'Tutup bibir di hujung perkataan juga.', 'Close your lips at the end of a word too.'],
  'ن': [1, 1, 'Sentuh belakang gigi atas dengan hujung lidah dan sebut “nnn” melalui hidung.', 'Touch behind your top teeth with your tongue tip and hum “nnn” through your nose.', 'Jangan sebut “ng”.', 'Do not say “ng”.'],
  'ه': [4, 0, 'Buka tekak dan hembus ringan, seperti menghela nafas.', 'Open your throat and breathe out lightly, like a small sigh.', 'Sebut juga di hujung perkataan. Jangan tekan seperti ح.', 'Say it at the end of a word too. Do not squeeze it like ح.'],
  'و': [0, 1, 'Muncungkan bibir menjadi bulatan kecil.', 'Round your lips into a small circle.', 'Jangan sebut “v”.', 'Do not say “v”.'],
  'ي': [2, 1, 'Senyum dan angkat tengah lidah dekat dengan lelangit.', 'Smile and lift the middle of your tongue near the roof of your mouth.', 'Untuk bunyi panjang, tahan “ii” kira-kira dua kali lebih lama.', 'For the long sound, hold “ee” about twice as long.'],
};
/* Pasangan bunyi yang mudah tertukar: [perkataan, gambar, BM, EN] x2, nama BM, nama EN */
window.PASANG = [
  [['كَلْبٌ', '🐶', 'anjing', 'dog'], ['قَلْبٌ', '❤️', 'jantung', 'heart']],
  [['سَيْفٌ', '🗡️', 'pedang', 'sword'], ['صَيْفٌ', '🏖️', 'musim panas', 'summer']],
  [['تِينٌ', '🌳', 'buah tin', 'figs'], ['طِينٌ', '🧱', 'tanah liat', 'clay']],
  [['أَلَمٌ', '🤕', 'rasa sakit', 'pain'], ['عَلَمٌ', '🚩', 'bendera', 'flag']],
  [['هَا', '', '“h” ringan', 'light “h”'], ['حَا', '', '“h” kuat', 'strong “h”']],
  [['سَا', '', 'gigi rapat', 'teeth together'], ['ثَا', '', 'lidah di antara gigi', 'tongue between teeth']],
  [['دَا', '', 'nipis', 'thin'], ['ضَا', '', 'tebal', 'heavy']],
  [['زَا', '', 'gigi rapat', 'teeth together'], ['ذَا', '', 'lidah di antara gigi', 'tongue between teeth']],
  [['جَمَلٌ', '🐪', 'unta', 'camel'], ['جَمَالٌ', '✨', 'kecantikan', 'beauty']],
  [['حَمَامٌ', '🕊️', 'burung merpati', 'pigeons'], ['حَمَّامٌ', '🛁', 'bilik air', 'bathroom']],
];
/* Perbualan pendek untuk main peranan (format sama seperti STAGE4) */
window.BUAL = [
  { id: 'hai', icon: '👋', color: '#d6336c', ms: 'Hai, apa khabar?', en: 'Hi, how are you?', who: [['👧', 'Maryam', 'Maryam'], ['👱‍♀️', 'Sarah', 'Sarah']], d: [
    ['a', 'مَرْحَبًا! أَنَا مَرْيَمُ.', 'Helo! Saya Maryam.', 'Hello! I am Maryam.'], ['b', 'مَرْحَبًا! أَنَا سَارَةُ.', 'Helo! Saya Sarah.', 'Hello! I am Sarah.'], ['a', 'كَيْفَ حَالُكِ؟', 'Apa khabar?', 'How are you?'], ['b', 'أَنَا بِخَيْرٍ، شُكْرًا.', 'Saya baik, terima kasih.', 'I am fine, thank you.']] },
  { id: 'pinjam', icon: '✏️', color: '#e07a00', ms: 'Pinjam pensel', en: 'Borrowing a pencil', who: [['👦', 'Adam', 'Adam'], ['👧', 'Sarah', 'Sarah']], d: [
    ['a', 'هَلْ عِنْدَكِ قَلَمُ رَصَاصٍ؟', 'Kamu ada pensel?', 'Do you have a pencil?'], ['b', 'نَعَمْ، تَفَضَّلْ.', 'Ada, silakan ambil.', 'Yes, here you are.'], ['a', 'شُكْرًا يَا سَارَةُ.', 'Terima kasih, Sarah.', 'Thank you, Sarah.'], ['b', 'عَفْوًا.', 'Sama-sama.', 'You are welcome.']] },
  { id: 'dahaga', icon: '💧', color: '#3f8ae0', ms: 'Saya dahaga', en: 'I am thirsty', who: [['👦', 'Adam', 'Adam'], ['👩', 'Ibu', 'Mother']], d: [
    ['a', 'أَنَا عَطْشَانُ يَا أُمِّي.', 'Saya dahaga, ibu.', 'I am thirsty, Mum.'], ['b', 'مَاذَا تُرِيدُ؟', 'Kamu mahu apa?', 'What do you want?'], ['a', 'أُرِيدُ مَاءً، مِنْ فَضْلِكِ.', 'Saya mahu air, tolong.', 'I want water, please.'], ['b', 'تَفَضَّلْ.', 'Silakan.', 'Here you are.'], ['a', 'شُكْرًا.', 'Terima kasih.', 'Thank you.']] },
  { id: 'kucingku', icon: '🐱', color: '#0b9a8d', ms: 'Kucing saya', en: 'My cat', who: [['👦', 'Adam', 'Adam'], ['👧', 'Sarah', 'Sarah']], d: [
    ['a', 'مَا هٰذِهِ؟', 'Apa ini?', 'What is this?'], ['b', 'هٰذِهِ قِطَّتِي.', 'Ini kucing saya.', 'This is my cat.'], ['a', 'مَا لَوْنُهَا؟', 'Apa warnanya?', 'What colour is it?'], ['b', 'لَوْنُهَا أَبْيَضُ.', 'Warnanya putih.', 'It is white.'], ['a', 'هِيَ جَمِيلَةٌ!', 'Cantiknya!', 'It is beautiful!']] },
];
/* Suku kata daripada bentuk berhenti. SUKU(teks) -> [[{t, s}]] bagi setiap perkataan; s = suku yang ditekan.
   Tekanan hanya ditanda apabila peraturan umum menentukannya; selebihnya berbeza mengikut negara. */
(function () {
  const isV = (c) => 'aiuāīū'.includes(c), long = (s) => /[āīū]|ai|au/.test(s);
  function cut(w) {
    const n = []; for (let i = 0; i < w.length; i++) if (isV(w[i])) { const two = /^a[iu]/.test(w.slice(i, i + 2)); n.push([i, i + (two ? 2 : 1)]); if (two) i++; }
    if (!n.length) return [w];
    const out = []; let from = 0;
    n.forEach(([, e], k) => { const nx = n[k + 1], to = nx ? Math.max(e, nx[0] - 1) : w.length; out.push(w.slice(from, to)); from = to; });
    return out;
  }
  const heavy = (s) => long(s) || !isV(s[s.length - 1]);
  const superH = (s) => { const c = s.match(/[^aiuāīū]*$/)[0].length; return (long(s) && c > 0) || c > 1; };
  window.SUKU = (text, en) => {
    const w = RUMI.raw(text, en).replace(/\(.*?\)/g, '').replace(/[,.?!]/g, '').split(' ').filter(Boolean), join = [];
    // “ṣabāḥu l-khair”: huruf sebelum sempang bersambung dengan perkataan sebelumnya
    w.forEach((x) => { if (/^[^aiuāīū](-|[^aiuāīū])/.test(x) && join.length) join[join.length - 1] += x; else join.push(x); });
    return join.map((x) => {
      const art = /^a.-/.test(x), s = cut(x.replace(/-/g, '')), body = art ? s.slice(1) : s, b = body.length; let k = -1;
      if (/([^aiuāīū])\1$/.test(x)) k = -1; else if (b === 1 || superH(body[b - 1])) k = b - 1; else if (b === 2) k = 0; else if (b > 2 && heavy(body[b - 2])) k = b - 2;
      return s.map((t, i) => ({ t: RUMI.show(t, en), s: w.length === 1 && s.length > 1 && i === k + (art ? 1 : 0) && k >= 0 }));
    });
  };
})();
