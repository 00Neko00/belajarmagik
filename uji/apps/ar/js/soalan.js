/* Penjana soalan. Setiap soalan ialah data biasa, jadi BM/EN boleh ditukar di tengah-tengah latihan.
   Teks: { a: 'Arab' } | { t: [BM, EN], p: gambar } | { r: [rumi BM, rumi EN] } | { m: 'tanda besar' } */
(function () {
  const rnd = (n) => Math.floor(Math.random() * n), pick = (a) => a[rnd(a.length)];
  const shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const base = (s) => s.replace(/[\u064B-\u0652\u0670]/g, '');
  const bare = (s) => s.replace(/[.؟!،]/g, '').trim();
  const STAGES = [null, STAGE1, STAGE2, STAGE3, STAGE4];
  const UNITS = STAGES.flatMap((s, i) => (s || []).map((u) => Object.assign(u, { stage: i })));
  const unit = (id) => UNITS.find((u) => u.id === id);
  const W = (w) => ({ pic: w[0], ar: w[1], ms: w[2], en: w[3], g: w[4] || '', fem: w[5] || '' });
  const words = (u) => (u.letters ? LETTERS.slice(...u.letters).map((l) => W([l.w.pic, l.w.ar, l.w.ms, l.w.en])) : (u.w || []).map(W));
  const sents = (u) => (u.s || []).map(([ar, ms, en]) => ({ ar, ms, en })).concat((u.d || []).map(([, ar, ms, en]) => ({ ar, ms, en })));
  const ALLW = [...new Map(STAGE2.concat(STAGE3).flatMap(words).map((w) => [w.ar, w])).values()];
  const NOUNS = STAGE2.flatMap((u) => (['keluarga', 'kelas', 'haiwan', 'makanan', 'rumah', 'pakaian', 'alam', 'tempat'].includes(u.id) ? words(u).filter((w) => w.g) : []));
  const THINGS = NOUNS.filter((w) => 'حقيبة كتاب كرسي طاولة دفتر مدرسة بيت غرفة سيارة دراجة حافلة قميص قبعة كوب ساعة حديقة مطبخ مطعم مدينة مسجد فستان سفينة'.split(' ').includes(base(w.ar)));
  const both = (f) => [f(false), f(true)];
  const rumi = (ar) => both((en) => RUMI(ar, en));
  const A = (ar) => ({ a: ar }), T = (w, p) => ({ t: [w.ms, w.en], p: p ? w.pic || '' : '' });
  // pilihan salah: maksud dan ejaan mesti berlainan daripada jawapan dan antara satu sama lain
  function others(w, pool, n, same) {
    const out = [], bad = (x) => [w, ...out].some((y) => y.ar === x.ar || y.ms === x.ms || y.en === x.en || (same && same(x, y)));
    for (const x of shuffle(pool)) { if (!bad(x)) out.push(x); if (out.length === n) break; }
    return out;
  }
  function mc(ask, q, right, wrong, extra) { const c = shuffle([right, ...wrong]); return { k: 'mc', ask, q, c, ok: c.indexOf(right), ...extra }; }
  const why = (w) => [{ a: w.ar, t: [w.ms, w.en] }];
  const forms = (l) => { const z = '\u200D'; return { i: l.c, s: l.joins ? l.c + z : l.c, m: l.joins ? z + l.c + z : z + l.c, e: z + l.c }; };
  const POS = { s: ['di awal', 'at the start'], m: ['di tengah', 'in the middle'], e: ['di akhir', 'at the end'] };

  const Q = {
    // ---- perkataan ----
    toAr(w, pool) { return mc(['Pilih perkataan Arab yang betul.', 'Choose the correct Arabic word.'], [T(w, 1)], A(w.ar), others(w, pool, 3).map((x) => A(x.ar)), { why: why(w), say: w.ar }); },
    toMean(w, pool) { return mc(['Apakah maksudnya?', 'What does it mean?'], [A(w.ar)], T(w, 1), others(w, pool, 3).map((x) => T(x, 1)), { why: why(w), say: w.ar, play: w.ar }); },
    hear(w, pool) { return mc(['Dengar, kemudian pilih.', 'Listen, then choose.'], [{ s: w.ar }], T(w, 1), others(w, pool, 3).map((x) => T(x, 1)), { why: why(w), say: w.ar, play: w.ar, auto: 1 }); },
    demo(w, far) {
      const m = far ? 'ذٰلِكَ' : 'هٰذَا', f = far ? 'تِلْكَ' : 'هٰذِهِ', r = w.g === 'f' ? f : m, x = w.g === 'f' ? m : f;
      return mc(far ? ['Lengkapkan: “Itu …”', 'Complete: “That is …”'] : ['Lengkapkan: “Ini …”', 'Complete: “This is …”'], [{ a: '…… ' + w.ar }, T(w, 1)], A(r), [A(x)],
        { say: r + ' ' + w.ar, why: [{ a: r + ' ' + w.ar, t: ['', ''] }, { t: w.g === 'f' ? ['Kata nama ini perempuan, jadi guna bentuk perempuan.', 'This noun is feminine, so use the feminine form.'] : ['Kata nama ini lelaki, jadi guna bentuk lelaki.', 'This noun is masculine, so use the masculine form.'] }] });
    },
    fem(w, toF) {
      const r = toF ? w.fem : w.ar, x = toF ? w.ar : w.fem;
      return mc(toF ? ['Pilih bentuk <b>perempuan</b>.', 'Choose the <b>feminine</b> form.'] : ['Pilih bentuk <b>lelaki</b>.', 'Choose the <b>masculine</b> form.'], [T(w, 1)], A(r), [A(x)], { say: r, why: [{ a: w.ar, t: ['lelaki', 'masculine'] }, { a: w.fem, t: ['perempuan', 'feminine'] }] });
    },
    adj() {
      const w = pick(THINGS), a = pick(words(unit('sifat')).filter((x) => 'كبير صغير جديد قديم جميل نظيف'.split(' ').includes(base(x.ar)))), r = w.g === 'f' ? a.fem : a.ar, x = w.g === 'f' ? a.ar : a.fem;
      return mc(['Pilih kata sifat yang padan dengan kata nama.', 'Choose the adjective that matches the noun.'], [{ a: w.ar + ' ……' }, { t: [`${w.ms} + ${a.ms}`, `${w.en} + ${a.en}`], p: w.pic }], A(r), [A(x)],
        { say: w.ar + ' ' + r, why: [{ a: w.ar + ' ' + r, t: ['', ''] }, { t: w.g === 'f' ? ['Kata nama perempuan, jadi kata sifat pun perempuan.', 'A feminine noun takes a feminine adjective.'] : ['Kata nama lelaki, jadi kata sifat pun lelaki.', 'A masculine noun takes a masculine adjective.'] }] });
    },
    verb(u) {
      const [ms, en, i, he, she] = pick(u.verbs), k = rnd(3), e = en.split('|'), P = [['saya ' + ms, 'I ' + e[0]], ['dia (lelaki) ' + ms, 'he ' + e[1]], ['dia (perempuan) ' + ms, 'she ' + e[1]]], F = [i, he, she];
      return mc(['Pilih kata kerja yang betul.', 'Choose the correct verb.'], [{ t: P[k], p: ['🙋', '👦', '👧'][k] }], A(F[k]), F.filter((_, j) => j !== k).map(A), { say: F[k], why: F.map((a, j) => ({ a, t: P[j] })) });
    },
    // ---- ayat ----
    order(s) {
      const tok = bare(s.ar).split(/\s+/); let mix = shuffle(tok); for (let g = 0; g < 9 && mix.join() === tok.join(); g++) mix = shuffle(tok);
      return { k: 'ord', ask: ['Susun perkataan dari kanan ke kiri.', 'Put the words in order, from right to left.'], q: [T(s)], tok: mix, ans: tok.join(' '), say: s.ar, why: why(s) };
    },
    next(u) {
      const i = rnd(u.d.length - 1), a = u.d[i], b = u.d[i + 1], S = ([, ar, ms, en]) => ({ ar, ms, en });
      return mc(['Apakah ayat <b>seterusnya</b> dalam perbualan tadi?', 'What comes <b>next</b> in the conversation?'], [A(a[1]), T(S(a))], A(b[1]), others(S(b), u.d.filter((x, j) => j !== i && j !== i + 1).map(S), 2, (x, y) => bare(x.ar) === bare(y.ar)).map((x) => A(x.ar)), { say: b[1], why: why(S(b)) });
    },
    // ---- huruf ----
    lname(l, pool) { return mc(['Apakah nama huruf ini?', 'What is this letter called?'], [{ m: l.c }], { r: l.r }, shuffle(pool.filter((x) => x !== l)).slice(0, 3).map((x) => ({ r: x.r })), { say: l.nameAr, why: [{ m: l.c, r: l.r }, { t: l.tip }] }); },
    lfind(l, pool) { return mc(['Cari huruf ini.', 'Find this letter.'], [{ r: l.r }], { m: l.c }, shuffle(pool.filter((x) => x !== l)).slice(0, 3).map((x) => ({ m: x.c })), { say: l.nameAr, why: [{ m: l.c, r: l.r }] }); },
    lform(l) { const p = pick(['s', 'm', 'e']), f = forms(l), all = ['s', 'm', 'e']; return mc([`Pilih bentuk huruf ini <b>${POS[p][0]}</b> perkataan.`, `Choose this letter’s shape <b>${POS[p][1]}</b> of a word.`], [{ m: l.c }, { r: l.r }], { m: f[p] }, all.filter((x) => x !== p).map((x) => ({ m: f[x] })), { say: l.nameAr, why: all.map((x) => ({ m: f[x], t: POS[x] })) }); },
    lin(l) {
      const has = (w) => base(w.ar).includes(l.c), y = pick(ALLW.filter((w) => has(w) && !w.ar.includes(' '))), n = others(y, ALLW.filter((w) => !has(w) && !w.ar.includes(' ') && w.pic), 3);
      return mc(['Perkataan mana yang ada huruf ini?', 'Which word has this letter in it?'], [{ m: l.c }, { r: l.r }], A(y.ar), n.map((x) => A(x.ar)), { say: y.ar, why: why(y) });
    },
    lfirst(l) { return mc(['Perkataan ini bermula dengan huruf apa?', 'Which letter does this word start with?'], [{ a: l.w.ar }, T(l.w, 0), { p: l.w.pic }], { m: l.c }, shuffle(LETTERS.filter((x) => x !== l && x.i)).slice(0, 3).map((x) => ({ m: x.c })), { say: l.w.ar, why: [{ m: l.c, r: l.r }, ...why(l.w)] }); },
    syl(u, back) {
      const V = [['َ', ''], ['ِ', ''], ['ُ', '']].concat(u.kind === 'long' ? [['َ', 'ا'], ['ِ', 'ي'], ['ُ', 'و']] : []), c = pick([...u.on]), v = pick(V), mk = (ch, x) => ch + x[0] + x[1], r = mk(c, v);
      const wr = shuffle(V.filter((x) => x !== v).map((x) => mk(c, x))).slice(0, u.kind === 'long' ? 3 : 2); if (wr.length < 3) wr.push(mk(pick([...u.on].filter((x) => x !== c)), v));
      return back ? mc(['Pilih tulisan Arab yang betul.', 'Choose the correct Arabic writing.'], [{ r: rumi(r) }], { m: r }, wr.map((x) => ({ m: x })), { say: r, why: [{ m: r, r: rumi(r) }] }) : mc(['Bagaimana membacanya?', 'How do you read it?'], [{ m: r }], { r: rumi(r) }, wr.map((x) => ({ r: rumi(x) })), { say: r, why: [{ m: r, r: rumi(r) }] });
    },
    mark() {
      const M = [['بْ', ['Sukun', 'Sukūn'], ['tiada bunyi vokal', 'no vowel sound']], ['بّ', ['Syaddah', 'Shadda'], ['huruf dibaca dua kali', 'the letter is doubled']], ['بٌ', ['Tanwin “un”', 'Tanwīn “un”'], ['menambah bunyi “un”', 'adds the sound “un”']], ['بٍ', ['Tanwin “in”', 'Tanwīn “in”'], ['menambah bunyi “in”', 'adds the sound “in”']], ['بًا', ['Tanwin “an”', 'Tanwīn “an”'], ['menambah bunyi “an”', 'adds the sound “an”']]], m = pick(M);
      return mc(['Apakah fungsi tanda pada huruf ini?', 'What does the mark on this letter do?'], [{ m: m[0] }], { t: m[2] }, shuffle(M.filter((x) => x !== m)).slice(0, 3).map((x) => ({ t: x[2] })), { why: [{ m: m[0], t: [`${m[1][0]}: ${m[2][0]}`, `${m[1][1]}: ${m[2][1]}`] }] });
    },
    read(w, pool) { return mc(['Bagaimana membacanya?', 'How do you read it?'], [A(w.ar)], { r: rumi(w.ar) }, others(w, pool, 3).map((x) => ({ r: rumi(x.ar) })), { say: w.ar, why: why(w), noru: 1 }); },
    sun(w) {
      const sun = /^ال.\u0651/.test(w.ar.normalize('NFD').replace(/^(ال.)([\u064B-\u0650])\u0651/, '$1\u0651$2')), c = base(w.ar)[2];
      return mc(['Huruf selepas “al” ini huruf matahari atau huruf bulan?', 'Is the letter after “al” a sun letter or a moon letter?'], [A(w.ar)], { t: sun ? ['Huruf matahari', 'Sun letter'] : ['Huruf bulan', 'Moon letter'], p: sun ? '☀️' : '🌙' }, [{ t: sun ? ['Huruf bulan', 'Moon letter'] : ['Huruf matahari', 'Sun letter'], p: sun ? '🌙' : '☀️' }],
        { noru: 1, say: w.ar, why: [...why(w), { m: c, t: sun ? ['huruf matahari: “l” tidak dibaca', 'sun letter: the “l” is silent'] : ['huruf bulan: “l” dibaca', 'moon letter: you say the “l”'] }] });
    },
  };

  function make(u, voice) {
    const w = words(u), s = sents(u), r = Math.random();
    if (u.letters) { const ls = LETTERS.slice(...u.letters), l = pick(ls), f = pick(['lname', 'lname', 'lfind', 'lform', 'lin', 'lfirst']); if ((f === 'lform' && !l.joins) || (f === 'lin' && !l.i)) return Q.lname(l, ls); return Q[f](l, ls); }
    if (u.kind === 'vowel' || u.kind === 'long') return u.w && r < 0.35 ? (r < 0.18 ? Q.read(pick(w), w) : Q.toMean(pick(w), w)) : Q.syl(u, r > 0.68);
    if (u.kind === 'words') return r < 0.35 ? Q.mark() : r < 0.7 ? Q.read(pick(w), w) : Q.toAr(pick(w), w);
    if (u.kind === 'al') return r < 0.55 ? Q.sun(pick(w)) : r < 0.8 ? Q.toMean(pick(w), w) : Q.read(pick(w), w);
    if (u.d) { const long = s.filter((x) => { const n = bare(x.ar).split(' ').length; return n > 2 && n < 7 && !/[.؟!].+/.test(x.ar.slice(0, -1)); }); return r < 0.35 ? Q.next(u) : r < 0.6 ? Q.toMean(pick(s), s) : r < 0.8 || !long.length ? Q.toAr(pick(s), s) : Q.order(pick(long)); }
    if (u.gen && r < 0.35) return u.gen === 'demo' ? Q.demo(pick(NOUNS), Math.random() < 0.35) : u.gen === 'adj' ? Q.adj() : Q.verb(u);
    const g = w.filter((x) => x.g), fm = w.filter((x) => x.fem);
    if (s.length && Math.random() < (u.stage === 3 ? 0.6 : 0.3)) { const x = pick(s), n = bare(x.ar).split(' ').length, z = Math.random(); return n > 2 && z < 0.5 ? Q.order(x) : z < 0.8 ? Q.toMean(x, s) : Q.toAr(x, s); }
    const z = Math.random();
    if (fm.length && z < 0.22) return Q.fem(pick(fm), Math.random() < 0.7);
    if (g.length > 4 && z < 0.2) return Q.demo(pick(g));
    if (voice && z < 0.38) return Q.hear(pick(w), w);
    return z < 0.7 ? Q.toAr(pick(w), w) : Q.toMean(pick(w), w);
  }
  function set(u, n, voice) {
    const out = [], seen = new Set();
    for (let g = 0; out.length < n && g < 400; g++) { const q = make(u, voice), key = JSON.stringify([q.q, q.ask]); if (seen.has(key) && g < 300) continue; seen.add(key); out.push(q); }
    return out;
  }
  window.SOAL = { set, make, unit, UNITS, STAGES, words, sents, others, shuffle, pick, rnd, base, bare, forms, ALLW, NOUNS, POS };
})();
