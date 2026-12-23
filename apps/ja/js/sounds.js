/* How Japanese sounds work: splits a word into beats, spells each beat the Malay or English way, and holds the mouth tips. */
window.SOUNDS = (() => {
  const L = (a, b) => window.L(a, b), K = window.KANA;
  const VOICELESS = /^(k|s|t|ch|p)/, QUIET = /^(k|s|sh|t|ch|ts|h|f|p)[iu]$/;

  // "が[っ]こう" → groups (words) of beats: { k: kana, r: romaji, t: '' | 'long' | 'stop' | 'n', soft }
  function beats(jp) {
    const plain = jp.replace(/\[([^/\]]+)[^\]]*\]/g, '$1').replace(/\{[^|}]+\|([^}]+)\}/g, '$1').replace(/[。、！？]/g, '');
    return plain.split(/\s+/).filter(Boolean).map((group) => {
      const out = [];
      group.split('-').forEach((part, pi) => {
        const h = K.toHira(part), whole = /^(こんにちは|こんばんは)$/.test(h);
        for (let i = 0; i < part.length; i++) {
          const two = h.slice(i, i + 2), pair = two.length === 2 && K.MAP[two], k = pair ? part.slice(i, i + 2) : part[i], c = pair ? two : h[i], prev = i ? out[out.length - 1] : null;
          let r = K.MAP[c] || '', t = '';
          if (c === 'っ') t = 'stop';
          else if (c === 'ん') t = 'n';
          else if (c === 'ー' || (prev && !prev.t && ((c === 'う' && /[ou]$/.test(prev.r)) || (c === 'い' && /[ie]$/.test(prev.r)) || (c === 'お' && /o$/.test(prev.r)) || (c === 'あ' && /a$/.test(prev.r)) || (c === 'え' && /e$/.test(prev.r))))) t = 'long';
          else if (pi && part.length === 1 && c === 'は') r = 'wa';
          else if (pi && part.length === 1 && c === 'へ') r = 'e';
          else if (whole && i === part.length - 1) r = 'wa';
          if (t === 'long') r = (prev.r.match(/[aiueo]$/) || [''])[0];
          out.push({ k, r, t, last: i === part.length - 1 && /^(です|ます)$/.test(h.slice(-2)) });
          if (pair) i++;
        }
      });
      out.forEach((b, i) => { // i and u are whispered between two voiceless sounds, and in a final "desu" or "masu"
        const nx = out[i + 1]; if (b.t || !QUIET.test(b.r) || (i && out[i - 1].soft)) return;
        b.soft = nx ? nx.t === 'stop' || (!nx.t && VOICELESS.test(nx.r)) : b.last && b.r === 'su';
      });
      out.forEach((b, i) => { if (b.t === 'n') { const nx = out[i + 1]; b.r = nx && /^[pbm]/.test(nx.r) ? 'm' : nx && /^[kg]/.test(nx.r) ? 'ng' : 'n'; } });
      return out;
    });
  }
  // spelling of one beat for a Malay or English reader
  function spell(b) {
    if (b.t === 'stop') return L('henti', 'stop');
    if (b.t === 'long') return L('tahan', 'hold');
    if (b.t === 'n') return b.r;
    if (window.LANG() === 'en') return b.r.replace(/[aiueo]$/, (v) => ({ a: 'ah', i: 'ee', u: 'oo', e: 'eh', o: 'oh' }[v]));
    return b.r.replace(/^sh/, 'sy').replace(/^ch/, 'c').replace(/e$/, 'é');
  }

  // simple front view of the lips: half-width, half-height, teeth
  const lips = (w, h, teeth) => `<svg class="lips" viewBox="0 0 100 70" aria-hidden="true"><ellipse cx="50" cy="35" rx="${w + 8}" ry="${h + 8}" fill="#e2607d"/><ellipse cx="50" cy="35" rx="${w}" ry="${h}" fill="#5b1f33"/>${teeth ? `<path d="M${50 - w * 0.8} ${35 - h * 0.45} Q50 ${35 - h * 1.15} ${50 + w * 0.8} ${35 - h * 0.45} Z" fill="#fff"/>` : ''}<ellipse cx="50" cy="${35 + h * 0.6}" rx="${w * 0.55}" ry="${h * 0.32}" fill="#f08aa0"/></svg>`;
  const VOWELS = [
    ['あ', 'a', lips(20, 19), 'Buka mulut, seperti <b>a</b>pa.', 'Open your mouth: “ah”, as in f<b>a</b>ther.'],
    ['い', 'i', lips(31, 7, true), 'Senyum, seperti <b>i</b>kan.', 'Smile: “ee”, as in s<b>ee</b>.'],
    ['う', 'u', lips(11, 6), 'Seperti <b>u</b>bi, tetapi bibir santai dan tidak dimuncungkan.', '“oo”, as in f<b>oo</b>d, but keep your lips relaxed. Don’t push them out.'],
    ['え', 'e', lips(26, 11, true), 'Seperti <b>e</b>kor, bukan <b>e</b>mak.', '“eh”, as in p<b>e</b>t.'],
    ['お', 'o', lips(13, 14), 'Bulatkan bibir, seperti <b>o</b>rang.', 'Round your lips: a short “oh”. Don’t let it slide into “ow”.'],
  ];

  // the special sounds. `is` finds them in a word; `ex` = [shown, romaji, Malay, English, text to read]
  const LIST = [
    { id: 'r', icon: '👅', kana: 'ら り る れ ろ', t: ['Bunyi r: satu ketukan', 'The r sound: one tap'], is: (b) => /^r/.test(b.r) && !b.t,
      tip: ['Hujung lidah menyentuh lelangit di belakang gigi atas <b>sekali sahaja</b>, cepat dan ringan. Jangan getarkan seperti “rrr”.', 'Touch the ridge behind your top teeth with the tip of your tongue, <b>just once</b> and quickly. It is between an English r and l.'],
      ex: [['さくら', 'sakura', 'bunga sakura', 'cherry blossom'], ['とり', 'tori', 'burung', 'bird']] },
    { id: 'fu', icon: '🕯️', kana: 'ふ', t: ['ふ: tiup lilin', 'ふ: blow out a candle'], is: (b) => /^f/.test(b.r),
      tip: ['Tiup perlahan di antara dua bibir, seperti meniup lilin. Gigi <b>tidak</b> menyentuh bibir.', 'Blow gently between your lips, as if blowing out a candle. Your teeth <b>don’t</b> touch your lip as they do for an English f.'],
      ex: [['ふね', 'fune', 'kapal', 'ship'], ['ふゆ', 'fuyu', 'musim sejuk', 'winter']] },
    { id: 'tsu', icon: '🌊', kana: 'つ', t: ['つ: t dan s serentak', 'つ: t and s together'], is: (b) => /^ts/.test(b.r),
      tip: ['Sebut <b>t</b> dan <b>s</b> bersama-sama, dengan cepat: “tsu”. Bukan “su” dan bukan “tu”.', 'It is the end of ca<b>ts</b> plus “oo”. Not “soo” and not “too”.'],
      ex: [['つき', 'tsuki', 'bulan', 'moon'], ['くつ', 'kutsu', 'kasut', 'shoes']] },
    { id: 'shi', icon: '🤫', kana: 'し ち', t: ['し dan ち', 'し and ち'], is: (b) => /^(sh|ch)/.test(b.r),
      tip: ['し berbunyi <b>syi</b>, seperti permulaan “<b>sy</b>arikat”. ち berbunyi <b>ci</b>, seperti “<b>ci</b>cak”.', 'し sounds like <b>she</b>. ち sounds like the start of <b>chee</b>se.'],
      ex: [['すし', 'sushi', 'sushi', 'sushi'], ['くち', 'kuchi', 'mulut', 'mouth']] },
    { id: 'hi', icon: '😁', kana: 'ひ', t: ['ひ: senyum dan hembus', 'ひ: smile and breathe'], is: (b) => /^h(i|y)/.test(b.r),
      tip: ['Senyum, angkat lidah hampir ke lelangit, kemudian hembus: “hi” yang berdesir.', 'Smile, lift your tongue close to the roof of your mouth and breathe out, like the start of <b>h</b>uge.'],
      ex: [['ひと', 'hito', 'orang', 'person'], ['ひこうき', 'hikōki', 'kapal terbang', 'aeroplane']] },
    { id: 'yo', icon: '🔗', kana: 'きゃ しゅ ちょ', t: ['Huruf kecil: satu rentak', 'Small letters: one beat'], is: (b) => b.k.length === 2,
      tip: ['Dua huruf, tetapi <b>satu rentak</b>: きゃ ialah “kya”, bukan “ki-ya”.', 'Two letters but only <b>one beat</b>: きゃ is “kya”, not “kee-ya”.'],
      ex: [['おちゃ', 'ocha', 'teh Jepun', 'Japanese tea'], ['きょう', 'kyō', 'hari ini', 'today', '今日']] },
    { id: 'n', icon: '👃', kana: 'ん', t: ['ん ada rentak sendiri', 'ん gets its own beat'], is: (b) => b.t === 'n',
      tip: ['Tahan ん selama satu rentak, melalui hidung. Sebelum p, b, m ia menjadi <b>m</b>. Sebelum k, g ia menjadi <b>ng</b>.', 'Hum ん through your nose for one whole beat. Before p, b or m it becomes <b>m</b>. Before k or g it becomes <b>ng</b>.'],
      ex: [['さんぽ', 'sanpo', 'bersiar-siar', 'a walk', '散歩'], ['りんご', 'ringo', 'epal', 'apple']] },
    { id: 'stop', icon: '✋', kana: 'っ', t: ['っ kecil: berhenti satu rentak', 'Small っ: stop for one beat'], is: (b) => b.t === 'stop',
      tip: ['Senyap selama <b>satu rentak</b>, kemudian sebut bunyi seterusnya. Tanpa henti, maksudnya berubah!', 'Stay silent for <b>one beat</b>, then say the next sound. Without the stop, the meaning changes!'],
      ex: [['きて', 'kite', 'datang (ke sini)', 'come (here)', '来て'], ['きって', 'kitte', 'setem', 'postage stamp', '切手']] },
    { id: 'long', icon: '↔️', kana: 'おう ああ ー', t: ['Bunyi panjang: dua rentak', 'Long sounds: two beats'], is: (b) => b.t === 'long',
      tip: ['Tahan bunyi itu selama <b>dua rentak</b>. “ō” kekal “o”, dan “ei” biasanya berbunyi “é” yang panjang.', 'Hold the sound for <b>two beats</b>. “ō” stays “oh”, and “ei” usually sounds like a long “eh”.'],
      ex: [['おばさん', 'obasan', 'mak cik', 'aunt'], ['おばあさん', 'obāsan', 'nenek', 'grandmother']] },
    { id: 'soft', icon: '🤐', kana: 'す く し', t: ['Vokal berbisik', 'Whispered vowels'], is: (b) => b.soft,
      tip: ['Bunyi <b>i</b> dan <b>u</b> kadang-kadang hampir hilang. です biasanya kedengaran seperti “des”, dan すき seperti “s’ki”. Mulut masih membuat bentuknya.', '<b>i</b> and <b>u</b> sometimes almost disappear. です usually sounds like “dess”, and すき like “s’kee”. Your mouth still makes the shape.'],
      ex: [['すき', 'suki', 'suka', 'like', '好き'], ['おいしいです', 'oishii desu', 'sedap', 'it is delicious']] },
  ];
  // tone pairs (Tokyo): beats that are high are marked true
  const PITCH = [
    [['あめ', 'ame', [1, 0], 'hujan', 'rain', '雨'], ['あめ', 'ame', [0, 1], 'gula-gula', 'sweets', '飴']],
    [['はし', 'hashi', [1, 0], 'penyepit', 'chopsticks', '箸'], ['はし', 'hashi', [0, 1], 'jambatan', 'bridge', '橋']],
  ];
  const inWord = (jp) => { const all = beats(jp).flat(); return LIST.filter((s) => all.some(s.is)); };
  return { beats, spell, VOWELS, LIST, PITCH, inWord };
})();
