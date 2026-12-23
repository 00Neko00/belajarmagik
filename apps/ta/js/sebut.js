/* Cara menyebut: petua mulut bagi setiap huruf, petua automatik bagi setiap perkataan, dan perkataan yang bunyinya hampir sama.
   Kedudukan lidah mengikut huraian fonologi Tamil (Wikipedia "Tamil phonology"; akprasad.github.io/tamil/sounds). */
(function () {
  // huruf: [lukisan, Melayu, English]
  const MOUTH = {
    'அ': ['open', 'Buka mulut sedikit, lidah rehat di bawah. Sebut pendek: <b>a</b>.', 'Open your mouth a little, tongue resting low. Keep it short: <b>a</b>.'],
    'ஆ': ['wide', 'Buka mulut luas, seperti doktor memeriksa tekak: <b>aaa</b>. Tahan dua kali lebih lama.', 'Open wide, as if the doctor is checking your throat: <b>aaa</b>. Hold it twice as long.'],
    'இ': ['smile', 'Tarik bibir seperti senyum kecil. Pendek, seperti <b>i</b>kan.', 'Lips in a small smile. Short, like s<b>i</b>t.'],
    'ஈ': ['smile', 'Senyum lebar dan tahan: <b>iii</b>.', 'Big smile and hold it: <b>eee</b>, like s<b>ee</b>.'],
    'உ': ['round', 'Muncungkan bibir, bulat dan kecil. Pendek, seperti <b>u</b>lat.', 'Push your lips into a small circle. Short, like p<b>u</b>t.'],
    'ஊ': ['round', 'Muncungkan bibir seperti meniup lilin dan tahan: <b>uuu</b>.', 'Lips as if blowing out a candle, and hold: like m<b>oo</b>n.'],
    'எ': ['mid', 'Mulut separuh buka, bibir ke tepi. Seperti e dalam <b>e</b>pal, bukan e dalam “emak”.', 'Mouth half open, lips spread. Short, like p<b>e</b>n.'],
    'ஏ': ['mid', 'Bunyi e <b>e</b>pal juga, tetapi tahan lama: <b>eee</b>. Jangan jadi “i”.', 'The same sound held long, close to c<b>a</b>ke but without sliding to “ee”.'],
    'ஐ': ['glide1', 'Mula dengan a, kemudian senyum: a → i. Seperti sung<b>ai</b>.', 'Start with a, then smile: a → i. Like <b>i</b>ce.'],
    'ஒ': ['oval', 'Bulatkan bibir, lebih besar daripada u. Pendek, seperti <b>o</b>ren.', 'Round your lips, bigger than for u. Short, like <b>o</b>bey.'],
    'ஓ': ['oval', 'Bibir bulat dan tahan: <b>ooo</b>. Jangan jadi “u”.', 'Round lips and hold: like g<b>o</b>, without sliding to “oo”.'],
    'ஔ': ['glide2', 'Mula dengan a, kemudian muncungkan bibir: a → u. Seperti pul<b>au</b>.', 'Start with a, then round your lips: a → u. Like c<b>ow</b>.'],
    'க': ['velar', 'Belakang lidah naik menyentuh lelangit belakang. Seperti <b>k</b>aki, tanpa hembusan angin.', 'The back of your tongue touches the back of the roof. Like s<b>k</b>y, with no puff of air.'],
    'ங': ['velar', 'Kedudukan sama seperti k, tetapi bunyi keluar melalui hidung: <b>ng</b>anga.', 'Same place as k, but the sound comes out of your nose: si<b>ng</b>.'],
    'ச': ['palatal', 'Tengah lidah dekat dengan lelangit. Di awal kata biasanya <b>s</b>; bila berganda (ச்ச) jadi <b>c</b> seperti <b>c</b>uci.', 'The middle of your tongue comes near the roof. Usually <b>s</b> at the start; doubled (ச்ச) it is <b>ch</b> as in <b>ch</b>ip.'],
    'ஞ': ['palatal', 'Tengah lidah kena lelangit, bunyi melalui hidung: <b>ny</b>anyi.', 'Middle of the tongue on the roof, sound through your nose: ca<b>ny</b>on.'],
    'ட': ['retro', 'Gulung hujung lidah ke belakang dan sentuh lelangit, kemudian lepaskan. Lebih “tebal” daripada t Melayu.', 'Curl the tip of your tongue back to the roof, then let go. It sounds thicker than an English t.'],
    'ண': ['retro', 'Gulung lidah seperti ட, tetapi bunyi melalui hidung.', 'Curl your tongue as for ட, but let the sound come out of your nose.'],
    'த': ['dental', 'Hujung lidah kena belakang gigi atas. Lembut, seperti <b>t</b>ali tanpa hembusan angin.', 'Tip of the tongue on the back of your top teeth. A soft t with no puff of air.'],
    'ந': ['dental', 'Hujung lidah kena belakang gigi atas, bunyi melalui hidung.', 'Tip of the tongue on the back of your top teeth, sound through your nose.'],
    'ப': ['lips', 'Rapatkan bibir, kemudian buka. Seperti <b>p</b>adi, tanpa hembusan angin.', 'Close your lips, then open. Like s<b>p</b>in, with no puff of air.'],
    'ம': ['lips', 'Rapatkan bibir dan berdengung: <b>mmm</b>.', 'Close your lips and hum: <b>mmm</b>.'],
    'ய': ['palatal', 'Tengah lidah naik dekat lelangit tetapi tidak kena. Seperti <b>y</b>akin.', 'Middle of the tongue goes up but does not touch. Like <b>y</b>es.'],
    'ர': ['ridge', 'Hujung lidah mengetuk gusi atas sekali sahaja. Seperti r Melayu yang ringan.', 'The tip of your tongue taps the gum behind your top teeth just once.'],
    'ல': ['ridge', 'Hujung lidah pada gusi atas, angin keluar di tepi lidah. Seperti <b>l</b>ima.', 'Tip of the tongue on the gum behind your top teeth. Like <b>l</b>eaf.'],
    'வ': ['liptooth', 'Bibir bawah hampir kena gigi atas. Antara <b>v</b> dan <b>w</b>.', 'Lower lip almost touches your top teeth. Between <b>v</b> and <b>w</b>.'],
    'ழ': ['curl', 'Gulung lidah ke belakang tetapi <b>jangan kena</b> lelangit. Bibir diam. Bunyi antara r dan l.', 'Curl your tongue back but <b>do not touch</b> the roof. Keep your lips still. Close to an American r.'],
    'ள': ['retro', 'Gulung lidah ke belakang dan kena lelangit, kemudian sebut l.', 'Curl your tongue back onto the roof, then say l.'],
    'ற': ['ridge', 'Getarkan hujung lidah pada gusi atas: r yang kuat. Bila berganda (ற்ற) bunyinya hampir <b>tr</b>.', 'Trill the tip of your tongue on the gum: a strong r. Doubled (ற்ற) it sounds close to <b>tr</b>.'],
    'ன': ['ridge', 'Hujung lidah pada gusi atas, bunyi melalui hidung. Seperti n biasa: <b>n</b>asi.', 'Tip of the tongue on the gum behind your top teeth. Like a plain n: <b>n</b>et.'],
  };

  // ---------- lukisan mulut ----------
  const TONGUE = {
    dental: ['M100 88Q100 56 72 56Q48 54 29 47L28 54Q40 70 54 88z', 30, 48], ridge: ['M100 88Q100 56 74 56Q54 54 41 37L35 41Q40 62 54 88z', 38, 38],
    retro: ['M100 88Q102 60 84 56Q68 50 65 28Q59 24 56 34Q46 54 44 66Q46 80 54 88z', 62, 27], curl: ['M100 88Q102 62 84 58Q69 54 66 38Q60 34 57 43Q46 58 44 68Q46 80 54 88z', 0, 0],
    palatal: ['M100 88Q100 44 76 29Q60 24 50 40Q38 54 33 64Q40 76 54 88z', 66, 27], velar: ['M102 88L101 48Q92 24 82 36Q70 56 36 64Q40 78 54 88z', 91, 31],
    lips: ['M100 88Q100 62 72 62Q48 62 33 65Q40 76 54 88z', 17, 56], liptooth: ['M100 88Q100 62 72 62Q48 62 33 65Q40 76 54 88z', 24, 54],
  };
  const FACE = { open: [26, 14], wide: [28, 26], smile: [34, 8], round: [11, 10], mid: [30, 15], oval: [17, 19] };
  const lipsAt = (cx, [rx, ry]) => `<ellipse cx="${cx}" cy="50" rx="${rx + 7}" ry="${ry + 7}" fill="#e8596f"/><ellipse cx="${cx}" cy="50" rx="${rx}" ry="${ry}" fill="#5d1730"/>${ry > 9 ? `<ellipse cx="${cx}" cy="${50 + ry * 0.55}" rx="${rx * 0.62}" ry="${ry * 0.36}" fill="#ff8fa3"/>` : ''}`;
  function draw(kind) {
    const t = TONGUE[kind];
    if (!t) {
      const pair = { glide1: ['open', 'smile'], glide2: ['open', 'round'] }[kind];
      const inner = pair ? `<g transform="translate(2 22) scale(.55)">${lipsAt(46, FACE[pair[0]])}</g><path d="M55 50h10m-4-4 4 4-4 4" stroke="#27304a" stroke-width="2.5" fill="none"/><g transform="translate(66 22) scale(.55)">${lipsAt(42, FACE[pair[1]])}</g>` : lipsAt(60, FACE[kind]);
      return `<svg class="mouth" viewBox="0 0 120 100" aria-hidden="true">${inner}</svg>`;
    }
    const [up, low] = kind === 'lips' ? [51, 61] : kind === 'liptooth' ? [40, 60] : [40, 72];
    return `<svg class="mouth" viewBox="0 0 120 100" aria-hidden="true"><path d="M8 4H116V96H40Q24 96 20 82L14 ${low}V${up}L4 30Q12 20 8 4z" fill="#ffd9b8"/>
      <path d="M22 44L31 42Q38 31 62 26Q92 24 103 50L105 88H58Q40 88 29 74L22 68z" fill="#7a2340"/><path d="${t[0]}" fill="#ff8fa3"/>
      <path d="M24 40h7v11q-4 3-6 0z" fill="#fff"/><path d="M25 70h6V60q-3-3-5 0z" fill="#fff"/>
      <ellipse cx="17" cy="${up}" rx="8" ry="6" fill="#e8596f"/><ellipse cx="${kind === 'liptooth' ? 21 : 17}" cy="${low}" rx="8" ry="6" fill="#e8596f"/>
      ${t[1] ? `<circle cx="${t[1]}" cy="${t[2]}" r="5" fill="#ffd21f" stroke="#27304a" stroke-width="1.5"/>` : ''}</svg>`;
  }

  // ---------- petua automatik ----------
  const LONG = { 'ா': 'aa', 'ீ': 'ii', 'ூ': 'uu', 'ே': 'ee', 'ோ': 'oo', 'ஆ': 'aa', 'ஈ': 'ii', 'ஊ': 'uu', 'ஏ': 'ee', 'ஓ': 'oo' };
  const SOFT = { 'க': 'g', 'ட': 'd', 'த': 'dh', 'ப': 'b' };
  const T = (s) => `<b class="ta">${s}</b>`;
  function tips(text) {
    const out = new Map(), add = (k, rank, ms, en) => { if (!out.has(k)) out.set(k, { rank, ms, en }); };
    text.split(/[^\u0B80-\u0BFF]+/).filter(Boolean).forEach((w) => {
      const g = TAMIL.letters(w), r = TAMIL.parts(w);
      g.forEach((x, i) => {
        const c = x[0], mute = x[1] === '்', nx = g[i + 1];
        if (mute && nx && nx[0] === c) add('dbl', 2, `${T(x + nx)}: huruf berganda. Tahan sekejap sebelum melepaskannya.`, `${T(x + nx)}: a doubled letter. Hold it for a moment before you let go.`);
        const lo = LONG[x[1]] || LONG[c];
        if (lo) add('long', 3, `${T(x)} (${r[i]}): vokal panjang. Tahan kira-kira dua kali lebih lama.`, `${T(x)} (${r[i]}): a long vowel. Hold it about twice as long.`);
        if (SOFT[c] && r[i].startsWith(SOFT[c]) && !(c === 'த' && !r[i].startsWith('dh'))) add('soft', 4, `${T(x)} di tengah kata jadi lembut: ${r[i]}.`, `${T(x)} turns soft inside the word: ${r[i]}.`);
        if (c === 'ழ') add('zh', 1, MOUTH['ழ'][1].replace(/^/, `${T('ழ')}: `), `${T('ழ')}: ${MOUTH['ழ'][2]}`);
        if ('ளணட'.includes(c)) add('retro', 5, `${T(c)}: gulung hujung lidah ke belakang.`, `${T(c)}: curl the tip of your tongue back.`);
        if (x === 'ங்' && nx && nx[0] === 'க') add('ng', 3.5, `${T(x + nx)}: sebut <b>ngg</b>, seperti ma<b>ngg</b>a.`, `${T(x + nx)}: say <b>ng-g</b>, as in fi<b>ng</b>er.`);
        if (c === 'த' || c === 'ந') add('dental', 6, `${T(c)}: hujung lidah kena belakang gigi atas.`, `${T(c)}: tip of the tongue on the back of your top teeth.`);
        if (i === g.length - 1 && x[1] === 'ு' && g.length > 2) add('u', 7, `${T(x)} di hujung: u yang ringan dan pendek, bibir tidak perlu bulat.`, `${T(x)} at the end: a light, short u without rounding your lips.`);
      });
    });
    return [...out.values()].sort((a, b) => a.rank - b.rank).slice(0, 4);
  }

  const RULES = [
    ['📏', 'Panjang atau pendek', 'Long or short', 'Vokal panjang ditulis dua huruf dalam rumi: <b>aa ii uu ee oo</b>. Tahan dua kali lebih lama. Maksudnya boleh berubah!', 'A long vowel is written with two letters: <b>aa ii uu ee oo</b>. Hold it twice as long. The meaning can change!'],
    ['✊', 'Huruf berganda', 'Doubled letters', 'Dalam <b class="ta">அக்கா</b> (ak-kaa), berhenti sekejap di <b>k</b>, kemudian lepaskan.', 'In <b class="ta">அக்கா</b> (ak-kaa), stop on the <b>k</b> for a moment, then let go.'],
    ['🪶', 'Lembut di tengah', 'Soft in the middle', 'Huruf <b class="ta">க ட த ப</b> kuat di awal kata atau bila berganda, tetapi jadi <b>g d dh b</b> di tengah kata: <b class="ta">தம்பி</b> = tham-bi.', 'The letters <b class="ta">க ட த ப</b> are hard at the start or when doubled, but become <b>g d dh b</b> inside a word: <b class="ta">தம்பி</b> = tham-bi.'],
    ['👅', 'Lidah digulung', 'Curled tongue', 'Untuk <b class="ta">ட ண ள ழ</b>, gulung hujung lidah ke belakang. Untuk <b class="ta">த ந</b>, lidah kena gigi.', 'For <b class="ta">ட ண ள ழ</b>, curl the tip of your tongue back. For <b class="ta">த ந</b>, the tongue touches your teeth.'],
  ];
  const w = (ta, ms, en) => ({ ta, ro: COURSE.ro(ta), ms, en });
  // Pasangan daripada preply.com/en/blog/tamil-minimal-pairs, kecuali பல்லி / பள்ளி
  const PAIRS = [
    ['a / aa', w('பல்', 'gigi', 'tooth'), w('பால்', 'susu', 'milk')],
    ['a / aa', w('மலை', 'gunung', 'mountain'), w('மாலை', 'petang', 'evening')],
    ['i / ii', w('விடு', 'lepaskan', 'let go'), w('வீடு', 'rumah', 'house')],
    ['த்த / ட்ட', w('பத்து', 'sepuluh', 'ten'), w('பட்டு', 'sutera', 'silk')],
    ['ல் / ள்', w('பல்லி', 'cicak', 'house lizard'), w('பள்ளி', 'sekolah', 'school')],
    ['ர / ழ', w('அரை', 'separuh', 'half'), w('அழை', 'panggil', 'call')],
  ];
  window.SEBUT = { MOUTH, RULES, PAIRS, draw, tips };
})();
