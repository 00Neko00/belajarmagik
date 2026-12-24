/* Question maker. Every text in a question is a function, so switching language keeps the same question. */
(function () {
  const L = (a, b) => window.L(a, b);
  const K = window.KANA, C = window.COURSE, { ja, rj, tr, say, voiceOf } = window.SHOW, { SIT, T } = window.DATA;
  const rnd = (n) => Math.floor(Math.random() * n);
  const pick = (a) => a[rnd(a.length)];
  const shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const uniq = (a, key) => { const s = new Set(); return a.filter((x) => { const k = key(x); if (s.has(k)) return false; s.add(k); return true; }); };
  const NOQUIZ = 'ぢづをヂヅヲ'; // same sound as じ ず お, so they never appear in sound questions

  const stageWords = (n) => uniq(C.of(n).flatMap((u) => u.words), (w) => K.kana(w.jp));
  const stageKana = (n) => C.of(n).flatMap((u) => u.kana).filter((c) => !NOQUIZ.includes(c));
  const kanaUpTo = (u) => { const i = C.units.indexOf(u); return C.units.filter((x, j) => x.stage === u.stage && j <= i).flatMap((x) => x.kana).filter((c) => !NOQUIZ.includes(c)); };

  const bigJa = (html) => `<div class="qja ja" lang="ja">${html}</div>`;
  const ask = (ms, en) => `<div class="qi">${L(ms, en)}</div>`;
  const listen = (x) => `<div class="center">${say(typeof x === 'string' ? x : voiceOf(x), 'bigsay')}</div>`;
  const full = (x) => `${ja(x)} <span class="rjx">${K.romaji(x.jp)}</span> = <b>${tr(x)}</b>`;

  // four options: the answer plus three wrong ones that share neither look nor meaning with it
  function options(answer, pool, same) { const out = [answer]; for (const x of pool) { if (out.length === 4) break; if (!out.some((y) => same(x, y))) out.push(x); } return shuffle(out); }
  const sameWord = (a, b) => K.kana(a.jp) === K.kana(b.jp) || a.ms === b.ms || a.en === b.en || (a.pic && a.pic === b.pic) || K.romaji(a.jp).toLowerCase() === K.romaji(b.jp).toLowerCase();
  const make = (type, id, opts, answer, view, q, why, extra = {}) => ({ type, id, opts, a: opts.indexOf(answer), view, q, why, ...extra });
  const wordPool = (w, u) => { const near = shuffle(u.words.filter((x) => x !== w)), far = shuffle(stageWords(u.stage)); return [...near, ...far]; };
  const whyWord = (w) => () => `${w.pic || ''} ${full(w)}`;
  const whyKana = (c) => () => `<span class="ja" lang="ja">${c}</span> = <b>${K.of(c)}</b>${K.mem(c) ? `<br>${K.mem(c)}` : ''}`;

  const kanaWrong = (c, u) => { const pool = kanaUpTo(u); return [...shuffle(K.alike(c).filter((x) => pool.includes(x))), ...shuffle(pool)]; };
  const sameKana = (a, b) => a === b || K.of(a) === K.of(b);

  const M = {
    // ----- letters -----
    k2r: (c, u) => make('k2r', c, options(c, kanaWrong(c, u), sameKana), c, (x) => K.of(x), () => ask('Bagaimanakah huruf ini dibaca?', 'How do you read this letter?') + bigJa(c), whyKana(c), { say: c }),
    r2k: (c, u) => make('r2k', c, options(c, kanaWrong(c, u), sameKana), c, (x) => `<span class="ja" lang="ja">${x}</span>`, () => ask('Pilih huruf untuk bunyi ini.', 'Pick the letter for this sound.') + `<div class="qja">${K.of(c)}</div>`, whyKana(c), { say: c }),
    khear: (c, u) => make('khear', c, options(c, kanaWrong(c, u), sameKana), c, (x) => `<span class="ja" lang="ja">${x}</span>`, () => ask('Dengar dan pilih huruf yang betul.', 'Listen and pick the right letter.') + listen(c), whyKana(c), { say: c, audio: true }),
    twin: (c, u) => make('twin', c, options(c, kanaWrong(c, u), sameKana), c, (x) => `<span class="ja" lang="ja">${x}</span>`, () => ask('Cari kembar katakana untuk hiragana ini.', 'Find the katakana twin of this hiragana.') + bigJa(K.toHira(c)), whyKana(c), { say: c }),
    // ----- words -----
    read: (w, u) => make('read', w.jp, options(w, wordPool(w, u), sameWord), w, (x) => K.romaji(x.jp), () => ask('Bagaimanakah perkataan ini dibaca?', 'How do you read this word?') + bigJa(K.text(w.jp)), whyWord(w), { say: voiceOf(w) }),
    mean: (w, u) => make('mean', w.jp, options(w, wordPool(w, u), sameWord), w, (x) => tr(x), () => ask('Apakah maksud perkataan ini?', 'What does this word mean?') + bigJa(K.html(w.jp)) + `<div class="qrj">${rj(w)} ${say(voiceOf(w))}</div>`, whyWord(w), { say: voiceOf(w) }),
    jp: (w, u) => make('jp', w.jp, options(w, wordPool(w, u), sameWord), w, (x) => ja(x) + rj(x), () => ask('Pilih perkataan Jepun yang betul.', 'Pick the right Japanese word.') + (w.pic ? `<div class="bigpic">${w.pic}</div>` : '') + `<div class="bigword">${tr(w)}</div>`, whyWord(w), { say: voiceOf(w) }),
    hear: (w, u) => make('hear', w.jp, options(w, wordPool(w, u), sameWord), w, (x) => tr(x), () => ask('Dengar. Apakah maksudnya?', 'Listen. What does it mean?') + listen(w), whyWord(w), { say: voiceOf(w), audio: true }),
    gapk(w, u) { // one letter missing
      const k = K.kana(w.jp), idx = [...k].map((c, i) => i).filter((i) => K.of(k[i]) && !NOQUIZ.includes(k[i]) && !'ゃゅょっャュョッーァィェォ'.includes(k[i]) && !'ゃゅょャュョァィェォ'.includes(k[i + 1] || ' '));
      if (k.length < 2 || !idx.length || /\{/.test(w.jp)) return null;
      const i = pick(idx), c = k[i], kata = /[ァ-ヶ]/.test(c), pool = shuffle(stageKana(1)).map((x) => (kata ? K.toKata(x) : x));
      return make('gapk', w.jp, options(c, [...shuffle(K.alike(c)), ...pool].filter((x) => K.of(x) && !NOQUIZ.includes(x)), sameKana), c, (x) => `<span class="ja" lang="ja">${x}</span>`, () => ask('Huruf manakah yang hilang?', 'Which letter is missing?') + (w.pic ? `<div class="bigpic sm">${w.pic}</div>` : '') + `<div class="bigword">${tr(w)} <span class="rj inl">${K.romaji(w.jp)}</span></div>` + bigJa(k.slice(0, i) + '<span class="blank">?</span>' + k.slice(i + 1)), whyWord(w), { say: voiceOf(w) });
    },
    typek: (c) => ({ type: 'typek', id: c, typed: true, answer: () => K.of(c), check: (v) => K.sameSound(v, c), q: () => ask('Taip bunyi huruf ini dalam romaji.', 'Type this letter’s sound in romaji.') + bigJa(c), why: whyKana(c), say: c }),
    typew: (w) => ({ type: 'typew', id: w.jp, typed: true, answer: () => K.romaji(w.jp), check: (v) => K.sameSound(v, w.jp), q: () => ask('Taip cara membaca perkataan ini dalam romaji.', 'Type how to read this word in romaji.') + bigJa(K.text(w.jp)) + `<div class="qrj">${w.pic || ''} ${tr(w)}</div>`, why: whyWord(w), say: voiceOf(w) }),
    // ----- sentences -----
    smean: (s, u) => make('smean', s.jp, options(s, shuffle(u.sents), sameWord), s, (x) => tr(x), () => ask('Apakah maksud ayat ini?', 'What does this sentence mean?') + bigJa(K.html(s.jp)).replace('qja', 'qja long') + `<div class="qrj">${rj(s)} ${say(voiceOf(s))}</div>`, () => full(s), { say: voiceOf(s) }),
    sjp: (s, u) => make('sjp', s.jp, options(s, shuffle(u.sents), sameWord), s, (x) => ja(x) + rj(x), () => ask('Bagaimanakah kita menyebutnya dalam bahasa Jepun?', 'How do you say this in Japanese?') + `<div class="bigword">${tr(s)}</div>`, () => full(s), { say: voiceOf(s) }),
    shear: (s, u) => make('shear', s.jp, options(s, shuffle(u.sents), sameWord), s, (x) => tr(x), () => ask('Dengar ayat ini. Apakah maksudnya?', 'Listen to the sentence. What does it mean?') + listen(s), () => full(s), { say: voiceOf(s), audio: true }),
    part(s) { // particle
      const m = s.jp.match(/\[([^\]]+)\]/); if (!m) return null;
      const opts = m[1].split('/'), ans = opts[0], gap = K.html(s.jp.replace(/\[[^\]]+\]/, '@')).replace('@', '<span class="blank">?</span>');
      const JOB = { は: ['menunjukkan topik ayat', 'marks the topic'], が: ['menunjukkan benda yang disukai atau yang ada', 'marks what you like or what is there'], を: ['menunjukkan benda yang dibuat atau diminta', 'marks the thing you act on or ask for'], の: ['menunjukkan milik', 'shows who owns it'], に: ['menunjukkan waktu atau tempat sesuatu berada', 'marks a time or where something is'], へ: ['menunjukkan arah', 'marks where you are heading'], で: ['menunjukkan tempat perbuatan atau cara', 'marks where or how something is done'], と: ['bermaksud “dengan”', 'means “with”'], も: ['bermaksud “juga”', 'means “too”'], から: ['bermaksud “dari”', 'means “from”'] };
      return make('part', s.jp, shuffle(opts), ans, (x) => `<span class="ja" lang="ja">${x}</span> <small>${{ は: 'wa', へ: 'e', を: 'o' }[x] || K.romaji(x)}</small>`, () => ask('Pilih partikel yang betul.', 'Pick the right particle.') + bigJa(gap).replace('qja', 'qja long') + `<div class="qrj">${tr(s)}</div>`, () => `${full(s)}<br><b lang="ja">${ans}</b> ${L(...JOB[ans])}.`, { say: voiceOf(s) });
    },
    order(s) {
      if (!s.order) return null;
      const chunks = K.kana(s.jp.replace(/-/g, '~')).replace(/[。！？、]/g, '').split(' ').map((c) => c.split('~'));
      const groups = []; chunks.forEach((c) => { const g = groups[groups.length - 1]; if (g && g[g.length - 1] === 'の') g.push(...c); else groups.push([...c]); }); // "A の B" stays together
      const last = groups.pop().join(''), key = (g) => [...g].map((x) => x.join('')).sort().join('|');
      // the parts before the verb may change places, as they can in real Japanese
      const ok = (arr) => { const str = arr.join(''); if (!str.endsWith(last)) return false; const perms = (a) => (a.length < 2 ? [a] : a.flatMap((x, i) => perms([...a.slice(0, i), ...a.slice(i + 1)]).map((r) => [x, ...r]))); return perms(groups.map((g) => g.join(''))).some((pm) => pm.join('') + last === str); };
      const tiles = chunks.flat(); let mix = shuffle(tiles), n = 0; while (ok(mix) && n++ < 20) mix = shuffle(tiles);
      return { type: 'order', id: s.jp, tiles: mix, ok, key, answer: () => ja(s), q: () => ask('Susun menjadi ayat yang betul.', 'Put the pieces in order.') + `<div class="bigword">${tr(s)}</div>`, why: () => full(s), say: voiceOf(s) };
    },
    sit(x) {
      const get = (jp) => T[x.unit].find((s) => s.jp === jp), ans = get(x.a), opts = shuffle([ans, ...x.wrong.map(get)]);
      return make('sit', ans.jp, opts, ans, (o) => ja(o) + rj(o), () => ask('Apakah yang awak sebut?', 'What do you say?') + `<div class="bigword">${L(x.ms, x.en)}</div>`, () => full(ans), { say: voiceOf(ans) });
    },
  };

  const kanaOk = (u) => u.kana.filter((c) => !NOQUIZ.includes(c));
  function one(u, typed) {
    const voice = window.SAY && SAY.ok('ja'), P = (o) => pick(Object.entries(o).flatMap(([k, n]) => Array(n).fill(k)));
    if (typed) return u.kana.length && Math.random() < 0.5 ? M.typek(pick(kanaOk(u))) : M.typew(pick(u.words));
    if (u.kind === 'kana') {
      const t = P({ k2r: 4, r2k: 3, ...(voice ? { khear: 2 } : {}), ...(u.stage === 2 ? { twin: 2 } : {}), read: 2, mean: 2, gapk: 1 });
      return ['k2r', 'r2k', 'khear', 'twin'].includes(t) ? M[t](pick(kanaOk(u)), u) : M[t](pick(u.words), u);
    }
    if (u.kind === 'word') return M[P({ mean: 3, jp: 4, read: 1, gapk: u.stage < 4 ? 1 : 0, ...(voice ? { hear: 2 } : {}) })](pick(u.words), u);
    const sit = SIT.filter((x) => x.unit === u.id), hasP = u.sents.filter((s) => /\[/.test(s.jp)), hasO = u.sents.filter((s) => s.order);
    const t = P({ smean: 3, sjp: 3, ...(voice ? { shear: 1 } : {}), ...(hasP.length ? { part: 3 } : {}), ...(hasO.length ? { order: 3 } : {}), ...(sit.length ? { sit: sit.length > 5 ? 5 : 1 } : {}) });
    return t === 'sit' ? M.sit(pick(sit)) : M[t](pick(t === 'part' ? hasP : t === 'order' ? hasO : u.sents), u);
  }
  function set(units, n, typed) { // n questions, no repeats, spread over the topics
    const out = [], seen = new Set(); let guard = 0;
    while (out.length < n && guard++ < 600) {
      const u = units[out.length % units.length], q = one(u, typed); if (!q) continue;
      const k = q.type + q.id; if (guard < 500 && (seen.has(k) || (out.length && out[out.length - 1].id === q.id))) continue;
      seen.add(k); q.unit = u.id; out.push(q);
    }
    return shuffle(out);
  }
  // questions about things answered wrongly before
  function review(ids, n) {
    const out = [];
    for (const id of shuffle(ids)) {
      if (out.length === n) break;
      const u = C.units.find((x) => x.kana.includes(id) || x.words.some((w) => w.jp === id) || x.sents.some((s) => s.jp === id)); if (!u) continue;
      const w = u.words.find((x) => x.jp === id), s = u.sents.find((x) => x.jp === id);
      const q = s ? (Math.random() < 0.5 ? M.smean : M.sjp)(s, u) : w ? (Math.random() < 0.5 ? M.mean : M.jp)(w, u) : (Math.random() < 0.5 ? M.k2r : M.r2k)(id, u);
      q.unit = u.id; out.push(q);
    }
    return out;
  }
  window.ENGINE = { M, one, set, review, rnd, pick, shuffle, uniq, options, sameWord, sameKana, stageWords, stageKana, NOQUIZ, full };
})();
