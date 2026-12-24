/* EnglishMagik question engine: seeded random numbers + question makers.
   Every question is { q, choices, answer, steps } and is written in English; help text follows the app language. */
(function () {
  const L = (a, b) => window.L(a, b);
  const { GR, ORDER, READ, THINK, VERBS, ADJ } = window.BANK, W = window.WORDS;

  // ---------- random (seeded for test codes) ----------
  let rnd = Math.random;
  const hashStr = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
  const mulberry32 = (a) => () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const R = {
    seed(s) { rnd = s == null ? Math.random : mulberry32(hashStr(String(s))); },
    r: () => rnd(),
    int: (a, b) => Math.floor(rnd() * (b - a + 1)) + a,
    pick: (a) => a[Math.floor(rnd() * a.length)],
    chance: (p) => rnd() < p,
    shuffle(a) { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; },
  };

  // ---------- helpers ----------
  const say = (t) => `<button type="button" class="say" data-say="${String(t).replace(/<[^>]+>/g, '').replace(/&/g, '&amp;').replace(/"/g, '&quot;')}" aria-label="${L('Dengar', 'Listen')}">🔊</button>`;
  const ask = (en, ms) => `<div class="qi">${en}${window.LANG() === 'ms' && ms ? ` <small>${ms}</small>` : ''}</div>`;
  const gap = (s, fill) => s.replace('___', fill ? `<b class="hl">${fill}</b>` : '<span class="blank">&nbsp;?&nbsp;</span>');
  const mk = (q, answer, wrong, steps, extra = {}) => ({ q, answer, choices: R.shuffle([answer, ...R.shuffle(wrong.filter((x, i) => x !== answer && wrong.indexOf(x) === i)).slice(0, 3)]), steps, ...extra });
  const whyOf = (bank, it, a) => { const w = it.why || bank.why[a] || bank.why[a.toLowerCase()] || bank.why['*']; return L(w[0], w[1]); };
  const others = (set, w) => R.shuffle(W[set].filter((x) => x !== w && x.en !== w.en && x.ms !== w.ms && (!w.pic || x.pic !== w.pic)));
  const cap = (s) => s[0].toUpperCase() + s.slice(1);

  const G = {};

  // ================= vocabulary =================
  const word = (set, ok) => R.pick(W[set].filter(ok));
  G.pic = ({ v }) => { // picture → word
    const w = word(v, (x) => x.pic);
    return mk(`${ask('What is this in English?', 'Apakah ini dalam bahasa Inggeris?')}<div class="bigpic">${w.pic}</div>`, w.en, others(v, w).map((x) => x.en), [`${w.pic} = <b>${w.en}</b> ${say(w.en)}`, `${L('Maksud', 'Meaning')}: ${w.def}`], { subjQ: `${ask('Write the English word.', 'Tulis perkataan Inggeris.')}<div class="bigpic">${w.pic}</div><div class="bignum small">${mask(w.en)}</div>` });
  };
  const mask = (en) => en.split(' ').map((p) => p[0] + ' ' + '_ '.repeat(p.length - 1).trim()).join(' &nbsp; ');
  G.mean = ({ v }) => { // word → its picture, or its meaning when there is no clear picture
    const withPic = W[v].filter((x) => x.pic), pics = new Set(withPic.map((x) => x.pic)).size, w = word(v, (x) => x.def), usePic = w.pic && pics > 3;
    const show = (x) => (usePic ? x.pic : cap(x.def)), ot = others(v, w).filter((x) => (usePic ? x.pic : x.def && x.def !== w.def));
    return mk(`${ask(usePic ? 'Which picture shows this word?' : 'What does this word mean?')}<div class="bigword">${w.en} ${say(w.en)}</div>`, show(w), ot.map(show), [`<b>${w.en}</b>: ${w.def}`], { picChoice: usePic, subjQ: `${ask('Read the meaning. Write the English word.')}<div class="defn">${cap(w.def)}.</div><div class="bignum small">${mask(w.en)}</div>`, alt: [], word: w.en });
  };
  G.def = ({ v }) => { // meaning → word (like Part 5 of the UASA paper)
    const w = word(v, (x) => x.def);
    return mk(`${ask('Which word matches the meaning?', 'Perkataan manakah sepadan dengan maksud ini?')}<div class="defn">${cap(w.def)}.</div>`, w.en, others(v, w).map((x) => x.en), [`<b>${w.en}</b> ${say(w.en)} = ${w.def}`, `${L('Maksud', 'Meaning')}: ${w.def}`], { subjQ: `${ask('Read the meaning. Complete the word.', 'Baca maksud dan lengkapkan perkataan.')}<div class="defn">${cap(w.def)}.</div><div class="bignum small">${mask(w.en)}</div>` });
  };
  G.letter = ({ v }) => { // missing letter(s), picture or meaning shown
    const w = word(v, (x) => (x.pic || x.def) && x.en.length >= 3 && !x.en.includes(' '));
    const i = R.int(1, w.en.length - 1), c = w.en[i];
    const pool = 'aeiou'.includes(c) ? 'aeiou' : 'bcdfghklmnprstw';
    return mk(`${ask('Which letter is missing?', 'Huruf apakah yang hilang?')}${w.pic ? `<div class="bigpic">${w.pic}</div>` : `<div class="defn">${cap(w.def)}.</div>`}<div class="bignum">${w.en.slice(0, i)}<span class="blank">?</span>${w.en.slice(i + 1)}</div>`, c, pool.split('').filter((x) => x !== c), [`<b>${w.en}</b> ${say(w.en)} = ${w.ms}`, `${L('Eja', 'Spell it')}: ${w.en.split('').join(' – ')}`]);
  };
  G.first = ({ v }) => { // first sound
    const w = word(v, (x) => x.pic && !/^(sh|ch|k)/.test(x.en)), c = w.en[0];
    return mk(`${ask('What is the first letter?', 'Apakah huruf pertama?')}<div class="bigpic">${w.pic}</div>`, c, 'abdfghlmnprst'.split('').filter((x) => x !== c), [`${w.pic} = <b>${w.en}</b> ${say(w.en)}`, `<b>${c}</b> ${L('untuk', 'is for')} <b>${w.en}</b>`]);
  };
  const RHYMES = [['cat', 'hat', 'map', 'pen'], ['dog', 'frog', 'cup', 'bed'], ['hen', 'pen', 'sun', 'cat'], ['sun', 'run', 'hat', 'leg'], ['box', 'fox', 'bus', 'cap'], ['bed', 'red', 'bag', 'dog'], ['map', 'cap', 'hen', 'box'], ['bee', 'tree', 'bed', 'cup'], ['cake', 'snake', 'car', 'kite'], ['ball', 'tall', 'bell', 'book'], ['ring', 'king', 'rain', 'cat'], ['moon', 'spoon', 'man', 'book'], ['bat', 'rat', 'bus', 'web'], ['dig', 'big', 'pen', 'bag']];
  G.rhyme = () => {
    const [a, b, ...w] = R.pick(RHYMES);
    return mk(`${ask('Which word rhymes (sounds the same at the end)?', 'Perkataan manakah berima (bunyi akhir sama)?')}<div class="bigword">${a} ${say(a)}</div>`, b, w, [`<b>${a}</b> ${say(a)} – <b>${b}</b> ${say(b)}`, L('Bunyi akhir kedua-dua perkataan ini sama.', 'These two words end with the same sound.')]);
  };
  const DIG = { sh: 'ship fish sheep shoe'.split(' '), ch: 'cheese chair cherry'.split(' '), oo: 'spoon moon'.split(' '), ee: 'tree bee sheep'.split(' '), ai: 'snail rain'.split(' '), oa: 'boat goat'.split(' ') };
  G.digraph = () => {
    const d = R.pick(Object.keys(DIG)), en = R.pick(DIG[d]), w = W.digraphs.find((x) => x.en === en);
    const pool = d === 'sh' || d === 'ch' ? ['sh', 'ch', 'th', 'wh'] : ['oo', 'ee', 'ai', 'oa'];
    return mk(`${ask('Which two letters are missing?', 'Dua huruf manakah yang hilang?')}<div class="bigpic">${w.pic}</div><div class="bignum">${en.replace(d, '<span class="blank">??</span>')}</div>`, d, pool.filter((x) => x !== d), [`<b>${en}</b> ${say(en)} = ${w.ms}`, `<b>${d}</b> ${L('membuat satu bunyi, seperti dalam', 'makes one sound, as in')} ${DIG[d].join(', ')}`]);
  };
  G.kbatTeka = ({ v }) => { // riddle: meaning + letters + length
    const w = word(v, (x) => x.def && !x.en.includes(' '));
    return mk(`${ask('Solve the word riddle.', 'Selesaikan teka-teki perkataan.')}<ul><li>${L('Maksud', 'Meaning')}: ${w.def}</li><li>${L('Bilangan huruf', 'Number of letters')}: ${w.en.length}</li><li>${L('Huruf terakhir', 'Last letter')}: <b>${w.en.slice(-1)}</b></li></ul>`, w.en, others(v, w).map((x) => x.en), [`${L('Maksud', 'Meaning')}: ${w.def}`, `${w.en.length} ${L('huruf, berakhir dengan', 'letters, ending in')} <b>${w.en.slice(-1)}</b>`, `<b>${w.en}</b> ${say(w.en)} = ${w.ms}`], { kbat: true });
  };

  // ================= grammar banks =================
  G.bank = ({ b }) => {
    const bank = GR[b], it = R.pick(bank.items), whole = !it.q.includes('___');
    const full = whole ? it.a : gap(it.q, it.a), plain = whole ? it.a : it.q.replace('___', it.a);
    const opts = [it.a, ...it.wrong].slice().sort();
    return mk(whole ? `<div>${it.q}</div>` : `${ask('Choose the best answer.', 'Pilih jawapan terbaik.')}<div>${gap(it.q)}</div>`, it.a, it.wrong, [whyOf(bank, it, it.a), `${full} ${say(plain)}`],
      { objOnly: whole || it.a.length > 14, subjQ: `${ask('Complete the sentence. Use one of the choices in brackets.', 'Lengkapkan ayat. Guna satu pilihan dalam kurungan.')}<div>${gap(it.q)}</div><div class="hintw">( ${opts.join(' / ')} )</div>`, src: b });
  };
  // banks where a "wrong" choice can still make a good sentence on its own are never used for "find the mistake"
  const NOFIX = [GR.prep1, GR.prep2, GR.prep3, GR.conn5, GR.conn6, GR.freq4, GR.should4, GR.wild5, GR.past5, GR.own3, GR.class1];
  const fixable = (bank) => (NOFIX.includes(bank) ? [] : bank.items).filter((i) => i.q.includes('___') && !/[“”?]/.test(i.q) && i.a.length < 14 && i.wrong.length >= 2);
  G.kbatSalah = ({ b }) => { // spot and correct the mistake
    const bank = GR[b], it = R.pick(fixable(bank)), bad = R.pick(it.wrong), who = R.pick(['Amir', 'Mei Ling', 'Kavitha', 'Danish', 'Farah', 'Jason']);
    const s = (x) => it.q.replace('___', x).replace(/<[^>]+>/g, '').replace(/\(near\) |\(far\) /g, '').trim();
    return mk(`${ask(`${who} made one mistake. Which sentence is correct?`, `${who} membuat satu kesilapan. Ayat manakah yang betul?`)}<div class="paper">✏️ ${s(bad)}</div>`, s(it.a), it.wrong.map(s), [`${L('Kesilapan', 'The mistake')}: <s>${bad}</s>`, whyOf(bank, it, it.a), `${L('Ayat yang betul', 'Correct sentence')}: <b>${s(it.a)}</b> ${say(s(it.a))}`], { kbat: true, objOnly: true });
  };

  // ================= verb and adjective makers =================
  const HE = ['Aiman', 'My brother', 'Mr Lim', 'My father', 'Siti', 'Mrs Devi', 'My aunt', 'She', 'He'], THEY = ['The boys', 'My parents', 'They', 'We', 'Ali and Raju', 'The girls'];
  const verbQ = (sent, a, wrong, base, steps, note = '') => mk(`${ask('Choose the correct words.', 'Pilih perkataan yang betul.')}<div>${gap(sent)}</div>`, a, wrong, [...steps, `${gap(sent, a)} ${say(sent.replace('___', a))}`], { subjQ: `${ask('Write the correct form of the verb in brackets.', 'Tulis bentuk kata kerja yang betul.')}<div>${gap(sent)} <b class="hintw">(${base})</b></div>${note ? `<div class="hintw">${note}</div>` : ''}` });
  G.verb = ({ k }) => {
    const kind = Array.isArray(k) ? R.pick(k) : k, v = R.pick(VERBS.filter((x) => x.past || !/past|did/.test(kind))), one = R.chance(0.65), who = R.pick(one ? HE : THEY), be = one ? 'is' : 'are';
    const end = `${v.obj}`;
    switch (kind) {
      case 'simple': { const t = R.pick(['every day', 'every morning', 'every Saturday']); return verbQ(`${who} ___ ${end} ${t}.`, one ? v.s : v.b, [one ? v.b : v.s, v.ing, `${one ? 'are' : 'is'} ${v.ing}`], v.b, [`<i>${t}</i> → ${L('tabiat (present simple)', 'a habit (present simple)')}`, one ? L('Seorang (he / she / nama) → kata kerja <b>+s / +es</b>.', 'One person (he / she / a name) → verb <b>+s / +es</b>.') : L('Ramai (we / they) → kata kerja asas.', 'More than one (we / they) → base verb.')]); }
      case 'cont': return verbQ(`Look! ${who} ___ ${end} now.`, `${be} ${v.ing}`, [v.ing, `${one ? 'are' : 'is'} ${v.ing}`, one ? v.b : v.s], v.b, [`<i>Look! / now</i> → ${L('sedang berlaku sekarang', 'it is happening now')}`, `<b>${be}</b> + ${v.b} <b>+ing</b>`]);
      case 'past': { const t = R.pick(['yesterday', 'last week', 'last Sunday', 'two days ago']); return verbQ(`${who} ___ ${end} ${t}.`, v.past, [v.b, v.ing, v.bad], v.b, [`<i>${t}</i> → ${L('masa lampau (past simple)', 'past time (past simple)')}`, `${v.b} → <b>${v.past}</b>`]); }
      case 'did': return R.chance(0.5)
        ? verbQ(`${who} didn’t ___ ${end} yesterday.`, v.b, [v.past, v.s, v.ing], v.b, [L('Selepas <b>didn’t</b>, guna kata kerja asas.', 'After <b>didn’t</b>, use the base verb.')])
        : verbQ(`Did ${/^(She|He|They|We|My|The)/.test(who) ? who[0].toLowerCase() + who.slice(1) : who} ___ ${end} yesterday?`, v.b, [v.past, v.s, v.ing], v.b, [L('Selepas <b>Did</b>, guna kata kerja asas.', 'After <b>Did</b>, use the base verb.')]);
      case 'going': return verbQ(`${who} ___ ${end} tomorrow.`, `${be} going to ${v.b}`, [`${one ? 'are' : 'is'} going to ${v.b}`, `going to ${v.b}`, `${be} going ${v.b}`], v.b, [`<i>tomorrow</i> → ${L('rancangan', 'a plan')}`, `<b>${be} going to</b> + ${v.b}`]);
      case 'pcont': return verbQ(`${who} ___ ${end} when the phone rang.`, `${one ? 'was' : 'were'} ${v.ing}`, [`${one ? 'were' : 'was'} ${v.ing}`, v.ing, `${be} ${v.ing}`], v.b, [L('Kejadian panjang yang diganggu → was / were + -ing.', 'The long action that was interrupted → was / were + -ing.'), `${one ? 'one' : 'many'} → <b>${one ? 'was' : 'were'}</b>`]);
      default: { const g = R.pick(['My grandfather', 'My grandmother', 'My uncle']); return verbQ(`${g} ___ ${end} every day, but not any more.`, `used to ${v.b}`, [`use to ${v.b}`, `used to ${v.ing}`, `used ${v.b}`], v.b, [`<i>but not any more</i> → ${L('tabiat dahulu yang sudah berhenti', 'a past habit that has stopped')}`, `<b>used to</b> + ${v.b}`], ' ' + L('Guna “used to”.', 'Use “used to”.')); }
    }
  };
  G.adj = ({ k }) => {
    const a = R.pick(ADJ), sup = Array.isArray(k) ? R.pick(k) === 'sup' : k === 'sup', long = a.er.startsWith('more');
    const sent = sup ? `Of all three, this one is the ___.` : `${a.A} is ___ than ${a.B}.`, ans = sup ? a.est : a.er;
    return mk(`${ask('Choose the correct words.', 'Pilih perkataan yang betul.')}<div>${gap(sent)} <b class="hintw">(${a.b})</b></div>`, ans, sup ? [a.er, a.b, a.west] : [a.est, a.b, a.wer], [sup ? L('Tiga atau lebih → <b>the -est / the most</b>.', 'Three or more → <b>the -est / the most</b>.') : L('Dua benda + than → <b>-er / more</b>.', 'Two things + than → <b>-er / more</b>.'), long ? L(`“${a.b}” panjang → guna ${sup ? 'most' : 'more'}.`, `“${a.b}” is a long word → use ${sup ? 'most' : 'more'}.`) : `${a.b} → ${a.er} → ${a.est}`, `${gap(sent, ans)} ${say(sent.replace('___', ans))}`], { subjQ: `${ask('Write the correct form of the adjective in brackets.', 'Tulis bentuk kata adjektif yang betul.')}<div>${gap(sent)} <b class="hintw">(${a.b})</b></div>` });
  };

  // ================= sentence building (written answer only) =================
  G.order = ({ t }) => {
    const [s, ...alt] = R.pick(ORDER[t]).split('|'), end = s.slice(-1), ws = s.slice(0, -1).split(' ');
    let mix = R.shuffle(ws), g = 0; while (mix.join(' ') === ws.join(' ') && g++ < 9) mix = R.shuffle(ws);
    return { q: `${ask('Put the words in the correct order. Write the sentence.', 'Susun perkataan menjadi ayat yang betul. Tulis ayat itu.')}<div class="chips">${mix.map((w) => `<span>${w}</span>`).join('')}<span>${end}</span></div>`, answer: s, alt, choices: [], steps: [L('Mula dengan perkataan berhuruf besar.', 'Start with the word that has a capital letter.'), L('Biasanya: siapa → buat apa → apa / di mana / bila.', 'Usually: who → does what → what / where / when.'), `<b>${s}</b> ${say(s)}`], marks: 2 };
  };
  G.order.subjOnly = true;

  // ================= reading and HOTS =================
  const readQ = (t, kb) => {
    const all = READ[t].flatMap((p) => p[3].filter((x) => !!x[4] === kb).map((x) => [p, x])), [p, x] = R.pick(all);
    return mk(`<div class="passage"><b>${p[1]} ${p[0]}</b> ${say(p[2])}<p>${p[2]}</p></div><div>${x[0]}</div>`, x[1], x[2], [`${L('Cari dalam petikan', 'Find it in the text')}: ${x[3]}`, `${L('Jawapan', 'Answer')}: <b>${x[1]}</b>`], { objOnly: true, kbat: kb });
  };
  G.baca = ({ t }) => readQ(t, false);
  G.kbatBaca = ({ t }) => readQ(t, true);
  G.kbatFikir = ({ t }) => { const [q, a, w, en, ms] = R.pick(THINK[t]); return mk(`<div>${q}</div>`, a, w, L([...ms], [...en]), { objOnly: true, kbat: true }); };
  G.kbatFikir.objOnly = G.kbatBaca.objOnly = G.baca.objOnly = G.kbatSalah.objOnly = true;

  window.ENGINE = { R, G, say, gap, whyOf, fixable };
})();
