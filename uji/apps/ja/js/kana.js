/* Kana tables, kana → romaji (Hepburn, long vowels as ā ū ē ō), and helpers to show Japanese text. */
window.KANA = (() => {
  const L = (a, b) => window.L(a, b);
  const BASE = [
    ['あいうえお', 'a i u e o'], ['かきくけこ', 'ka ki ku ke ko'], ['さしすせそ', 'sa shi su se so'], ['たちつてと', 'ta chi tsu te to'],
    ['なにぬねの', 'na ni nu ne no'], ['はひふへほ', 'ha hi fu he ho'], ['まみむめも', 'ma mi mu me mo'], ['や ゆ よ', 'ya - yu - yo'],
    ['らりるれろ', 'ra ri ru re ro'], ['わ   を', 'wa - - - o'], ['ん', 'n']];
  const MARK = [['がぎぐげご', 'ga gi gu ge go'], ['ざじずぜぞ', 'za ji zu ze zo'], ['だぢづでど', 'da ji zu de do'], ['ばびぶべぼ', 'ba bi bu be bo'], ['ぱぴぷぺぽ', 'pa pi pu pe po']];
  const COMBO = [['きゃ', 'きゅ', 'きょ'], ['しゃ', 'しゅ', 'しょ'], ['ちゃ', 'ちゅ', 'ちょ'], ['にゃ', 'にゅ', 'にょ'], ['ひゃ', 'ひゅ', 'ひょ'], ['みゃ', 'みゅ', 'みょ'], ['りゃ', 'りゅ', 'りょ'],
    ['ぎゃ', 'ぎゅ', 'ぎょ'], ['じゃ', 'じゅ', 'じょ'], ['びゃ', 'びゅ', 'びょ'], ['ぴゃ', 'ぴゅ', 'ぴょ']];
  const toKata = (s) => s.replace(/[ぁ-ゖ]/g, (c) => String.fromCharCode(c.charCodeAt(0) + 0x60));
  const toHira = (s) => s.replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60));

  const MAP = {};
  [...BASE, ...MARK].forEach(([k, r]) => { const rs = r.split(' '); [...k].forEach((c, i) => { if (c !== ' ') MAP[c] = rs[i]; }); });
  COMBO.flat().forEach((c) => { const a = MAP[c[0]].slice(0, -1), v = { ゃ: 'a', ゅ: 'u', ょ: 'o' }[c[1]]; MAP[c] = /^(sh|ch|j)$/.test(a) ? a + v : a + 'y' + v; });
  Object.assign(MAP, { ふぁ: 'fa', ふぃ: 'fi', ふぇ: 'fe', ふぉ: 'fo', てぃ: 'ti', でぃ: 'di', ちぇ: 'che', しぇ: 'she', じぇ: 'je', うぃ: 'wi', うぇ: 'we' });

  const WHOLE = { こんにちは: 'konnichiwa', こんばんは: 'konbanwa', は: 'wa', へ: 'e', を: 'o' };
  const NAMES = /^(marēshia|amīr|aisha|meirin|kumār|puriya|sara$|danieru|fatima|kenta|tōkyō|nihon|shingapōru|indo|amerika|igirisu|kuararunpūru|tai$)/;
  // one word (no gaps). `particle` = true when は and へ stand alone after a word
  function word(kana, particle) {
    const w = toHira(kana);
    if (WHOLE[w] && (w.length > 1 || particle)) return WHOLE[w];
    let out = '', dbl = false;
    for (let i = 0; i < w.length; i++) {
      const two = w.slice(i, i + 2), c = w[i];
      if (c === 'っ') { dbl = true; continue; }
      if (c === 'ー') { out = lengthen(out); continue; }
      let r = MAP[two]; if (r && two.length === 2) i++; else r = MAP[c];
      if (r === undefined) { out += c; continue; }
      if (dbl) { r = (r.startsWith('ch') ? 't' : r[0]) + r; dbl = false; }
      if (/^[aiueoy]/.test(r) && w[i - 1] === 'ん') r = "'" + r; // ほんや → hon'ya
      if ((c === 'う' && /[ou]$/.test(out)) || (c === 'お' && /o$/.test(out)) || (c === 'あ' && /a$/.test(out)) || (c === 'え' && /e$/.test(out))) { out = lengthen(out); continue; }
      out += r;
    }
    return NAMES.test(out) ? out[0].toUpperCase() + out.slice(1) : out;
  }
  const lengthen = (s) => s.replace(/[aiueo]$/, (v) => ({ a: 'ā', i: 'ī', u: 'ū', e: 'ē', o: 'ō' }[v]));

  // ---------- content markup (see js/words.js) ----------
  const strip = (s) => s.replace(/\[([^/\]]+)[^\]]*\]/g, '$1');
  const kana = (s) => strip(s).replace(/\{[^|}]+\|([^}]+)\}/g, '$1').replace(/-/g, '');         // reading, kana only
  const text = (s) => strip(s).replace(/\{([^|}]+)\|[^}]+\}/g, '$1').replace(/-/g, '');         // as printed, without furigana
  const html = (s) => strip(s).replace(/\{([^|}]+)\|([^}]+)\}/g, '<ruby>$1<rt>$2</rt></ruby>').replace(/-/g, ''); // with furigana
  function romaji(s) {
    const plain = strip(s).replace(/\{[^|}]+\|([^}]+)\}/g, '$1');
    const parts = plain.split(/([\s-]+)/); let out = '';
    parts.forEach((p, i) => {
      if (/^[\s-]+$/.test(p)) { out += ' '; return; }
      const m = p.match(/^(.*?)([。、！？]*)$/);
      out += word(m[1], i > 0 && parts[i - 1] === '-') + m[2].replace(/。/g, '.').replace(/、/g, ',').replace(/！/g, '!').replace(/？/g, '?');
    });
    out = out.replace(/\s+/g, ' ').trim();
    return /[.!?]$/.test(out) ? out.replace(/(^|[.!?] )([a-zāīūēō])/g, (_, a, b) => a + b.toUpperCase()) : out;
  }

  // typed romaji: macrons, doubled vowels and other spellings (si, tu, hu…) are all accepted
  const loose = (x) => String(x).toLowerCase().replace(/[ōô]/g, 'o').replace(/[ūû]/g, 'u').replace(/[āâ]/g, 'a').replace(/[ēê]/g, 'e').replace(/[īî]/g, 'i')
    .replace(/sy/g, 'sh').replace(/(ty|cy)/g, 'ch').replace(/(zy|jy)/g, 'j').replace(/tch/g, 'cch').replace(/si/g, 'shi').replace(/ti/g, 'chi').replace(/tu/g, 'tsu').replace(/hu/g, 'fu').replace(/zi/g, 'ji')
    .replace(/wo/g, 'o').replace(/ou/g, 'o').replace(/([aiueo])\1+/g, '$1').replace(/[^a-z]/g, '');
  const sameSound = (typed, jp) => { const t = String(typed).replace(/[\s。、！？.,!?]/g, ''); return !!t && (toHira(t) === toHira(kana(jp).replace(/[\s。、！？]/g, '')) || (loose(t) !== '' && loose(t) === loose(romaji(jp)))); };

  // letters that look alike, used as tricky wrong answers
  const ALIKE = ['あおめぬ', 'いりこ', 'うつら', 'きさちら', 'くへし', 'けはほに', 'たなに', 'ねれわぬ', 'るろら', 'まほも', 'すむみ', 'せさや', 'そてろ', 'とこて', 'のめあ', 'ひしつ', 'ふそん', 'よまは', 'ゆわや', 'かやが', 'ばぱは', 'びぴひ', 'ぶぷふ', 'べぺへ', 'ぼぽほ',
    'シツソン', 'アマヌ', 'イトナ', 'ウワフク', 'クケタ', 'コユロ', 'サセヤ', 'スヌマ', 'チテラ', 'ルレハ', 'ノメソ', 'リソイ', 'ホオネ', 'モヨエ', 'ミシニ', 'カヤセ', 'ヒセモ', 'ムマア', 'ヘフレ', 'キモネ'];
  const alike = (c) => { const h = [...c].length > 1 ? '' : c; return [...new Set(ALIKE.filter((g) => g.includes(h)).join(''))].filter((x) => x !== c); };

  // how to remember each hiragana letter: [Malay, English]
  const MEM = {
    あ: ['Tanda tambah di atas, gelung di bawah: <b>A</b>da simpulan!', 'A plus sign with a loop below: <b>A</b>h, a knot!'],
    い: ['Dua ekor <b>i</b>kan berenang sebelah-menyebelah.', 'Two <b>ee</b>ls swimming side by side.'],
    う: ['Bentuk telinga: “<b>U</b>? Apa dia?”', 'An ear: “<b>Oo</b>h, what did you say?”'],
    え: ['Orang bertopi berlari: “<b>E</b>h, tunggu saya!”', 'A runner in a hat: “<b>E</b>h, wait for me!”'],
    お: ['Bola golf jatuh di sebelah bendera: “<b>O</b>h!”', 'A golf ball lands beside the flag: “<b>O</b>h!”'],
    か: ['Penari mengangkat <b>ka</b>ki.', 'A dancer kicks a leg: “<b>Ka</b>-pow!”'],
    き: ['Macam anak kunci. Dalam bahasa Inggeris, kunci ialah <b>key</b>.', 'It looks like a <b>key</b>.'],
    く: ['Paruh burung: “<b>Ku</b>-ku!”', 'A bird’s beak: “<b>Coo</b>-coo!”'],
    け: ['Pintu pagar <b>ke</b>dai yang terbuka.', 'An open gate with its post: “<b>Ke</b>pt open!”'],
    こ: ['Dua ekor ikan <b>ko</b>i dalam kolam.', 'Two <b>ko</b>i fish in a pond.'],
    さ: ['Macam き, tetapi hanya <b>sa</b>tu garis melintang.', 'Like き, but with only one line across.'],
    し: ['Mata kail. “<b>Shi</b>i, jangan bising, ikan datang!”', 'A fishing hook: <b>she</b> caught a fish!'],
    す: ['Straw bergelung untuk menghirup <b>su</b>p.', 'A curly straw for <b>sou</b>p.'],
    せ: ['Mulut dengan gigi: <b>se</b>nyum!', 'A mouth with a tooth, about to <b>say</b> something.'],
    そ: ['Jalan zigzag yang panjang.', 'A zigzag road: <b>so</b> many turns!'],
    た: ['Nampak huruf t dan a? <b>ta</b>!', 'Can you see a t and an a? <b>ta</b>!'],
    ち: ['Macam nombor 5: lima ekor anak ayam, “<b>chi</b>-chi-chi!”', 'Like the number 5: five <b>chi</b>cks!'],
    つ: ['Ombak besar <b>tsu</b>nami.', 'A big <b>tsu</b>nami wave.'],
    て: ['Macam huruf T. Perkataan <b>te</b> bermaksud tangan.', 'Like a letter T. The word <b>te</b> means hand.'],
    と: ['Ibu jari kaki tercucuk duri. Jari kaki ialah <b>to</b>e.', 'A <b>to</b>e with a thorn in it.'],
    な: ['<b>Na</b>khoda mengikat tali: ada simpulan di bawah.', 'A k<b>no</b>t in a rope, down at the bottom.'],
    に: ['Jarum dan benang: “<b>Ni</b>h, jahit baju!”', 'A <b>nee</b>dle and thread.'],
    ぬ: ['Mi yang bergelung di hujung: <b>nu</b>del!', '<b>Noo</b>dles with a loop at the end.'],
    ね: ['<b>Ne</b>ko (kucing) dengan ekor bergelung.', 'A <b>ne</b>ko (cat) with a curly tail.'],
    の: ['Papan tanda <b>no</b>: dilarang masuk!', 'A “<b>No</b> entry” sign.'],
    は: ['Orang ketawa di sebelah tiang: “<b>Ha</b>-ha!”', 'Someone by a pole laughs: “<b>Ha</b>-ha!”'],
    ひ: ['Senyuman lebar: “<b>Hi</b>-hi-hi!”', 'A big grin: “<b>Hee</b>-hee!”'],
    ふ: ['Gunung <b>Fu</b>ji dengan awan di tepinya.', 'Mount <b>Fu</b>ji with clouds beside it.'],
    へ: ['Bukit kecil: “<b>He</b>i, jom mendaki!”', 'A small hill: “<b>He</b>y, let’s climb!”'],
    ほ: ['Macam は, tetapi ada garis tambahan di atas: “<b>Ho</b>-ho!”', 'Like は with an extra line on top: “<b>Ho</b>-ho!”'],
    ま: ['<b>Ma</b>ma mengikat reben dua lapis.', '<b>Ma</b>ma ties a ribbon with two bows.'],
    み: ['Macam nombor 21: dua puluh satu mangkuk <b>mi</b>!', 'Like the number 21: “<b>Me</b>? I’m 21!”'],
    む: ['Muka lembu: “<b>Mu</b>uu!”', 'A cow’s face: “<b>Moo</b>!”'],
    め: ['Bentuk mata. Perkataan <b>me</b> bermaksud mata.', 'An eye. The word <b>me</b> means eye.'],
    も: ['Mata kail dengan dua cacing: “<b>Mo</b>h memancing!”', 'A hook with two worms catches <b>mo</b>re fish.'],
    や: ['Seekor <b>ya</b>k dengan tanduk.', 'A <b>ya</b>k with horns.'],
    ゆ: ['Ikan berenang: “<b>Yu</b>huu!”', 'A fish swims by: “<b>Yoo</b>-hoo!”'],
    よ: ['<b>Yo</b>-yo tergantung pada jari.', 'A <b>yo</b>-yo hanging from a finger.'],
    ら: ['Arnab duduk tegak. Arnab ialah <b>ra</b>bbit.', 'A <b>ra</b>bbit sitting up.'],
    り: ['Dua helai <b>ri</b>ben tergantung.', 'Two <b>ri</b>bbons hanging down.'],
    る: ['Ada gelung di hujung: <b>ru</b>mah siput!', 'A <b>rou</b>te with a loop at the end.'],
    れ: ['Kaki melentik keluar, macam mahu <b>re</b>hat.', 'A leg kicks out: “<b>Re</b>ady, go!”'],
    ろ: ['Macam る tanpa gelung: <b>ro</b>danya tercabut!', 'Like る with no loop: an open <b>roa</b>d.'],
    わ: ['Macam ね tanpa ekor bergelung: “<b>Wa</b>h, mana ekornya?”', 'Like ね with no curl: “<b>Wa</b>h, where’s my tail?”'],
    を: ['Orang mencelup kaki ke dalam air: “<b>O</b>! Sejuk!”', 'Someone dips a toe in water: “<b>O</b>h! Cold!”'],
    ん: ['Macam huruf <b>n</b> tulisan tangan.', 'Like a handwritten <b>n</b>.'],
  };
  const mem = (c) => (MEM[c] ? L(MEM[c][0], MEM[c][1]) : '');
  return { BASE, MARK, COMBO, MAP, toKata, toHira, kana, text, html, romaji, sameSound, alike, mem, of: (c) => MAP[toHira(c)] };
})();
