/* EnglishMagik Menengah question engine: seeded random numbers (for test codes) and question makers.
   Every question is { q, choices, answer, steps }. objOnly = choices only, subjOnly = written answer only. */
(function () {
  const { GR, ORDER, READ, THINK, MCQ, LIT } = window.BANK, W = window.WORDS;
  let rnd = Math.random;
  const hashStr = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
  const mulberry32 = (a) => () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const R = {
    seed(s) { rnd = s == null ? Math.random : mulberry32(hashStr(String(s))); },
    r: () => rnd(), int: (a, b) => Math.floor(rnd() * (b - a + 1)) + a, pick: (a) => a[Math.floor(rnd() * a.length)], chance: (p) => rnd() < p,
    shuffle(a) { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; },
  };
  const say = (t) => `<button type="button" class="say" data-say="${String(t).replace(/<[^>]+>/g, '').replace(/&/g, '&amp;').replace(/"/g, '&quot;')}" aria-label="Listen">🔊</button>`;
  const ask = (en) => `<div class="qi">${en}</div>`;
  const gap = (s, fill) => s.replace('___', fill ? `<b class="hl">${fill}</b>` : '<span class="blank">&nbsp;?&nbsp;</span>');
  const mk = (q, answer, wrong, steps, extra = {}) => ({ q, answer, choices: R.shuffle([answer, ...R.shuffle(wrong.filter((x, i) => x !== answer && wrong.indexOf(x) === i)).slice(0, 3)]), steps, ...extra });
  const whyOf = (bank, it) => it.why;
  const cap = (s) => s[0].toUpperCase() + s.slice(1);
  const others = (set, w) => R.shuffle(W[set].filter((x) => x !== w));
  const letters = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
  const hint = (en) => en.split(' ').map((p) => p[0] + ' ' + '_ '.repeat(p.length - 1).trim()).join(' &nbsp; ');
  const G = {};

  // ---------- vocabulary ----------
  G.def = ({ v }) => { const w = R.pick(W[v]); return mk(`${ask('Which word matches the meaning?')}<div class="defn">${cap(w.def)}.</div>`, w.en, others(v, w).map((x) => x.en), [`<b>${w.en}</b> ${say(w.en)} (${w.cls}): ${w.def}`, `${w.ex}`], { subjQ: `${ask('Read the meaning. Write the word.')}<div class="defn">${cap(w.def)}.</div><div class="bignum small">${hint(w.en)}</div>` }); };
  G.mean = ({ v }) => { const w = R.pick(W[v]); return mk(`${ask('What does this word mean?')}<div class="bigword">${w.en} ${say(w.en)}</div>`, cap(w.def), others(v, w).map((x) => cap(x.def)), [`<b>${w.en}</b> (${w.cls}): ${w.def}`, w.ex], { objOnly: true }); };
  G.mean.objOnly = true;
  // the word is taken out of its example sentence; the meaning is shown, so that only one word can fit
  const cut = (w) => { for (const f of [w.en, ...w.forms].sort((a, b) => b.length - a.length)) { const m = w.ex.match(new RegExp(`(^|[^A-Za-zé])(${f})(?![A-Za-zé])`, 'i')); if (m) return { s: w.ex.slice(0, m.index + m[1].length) + '___' + w.ex.slice(m.index + m[1].length + f.length), a: m[2] }; } return null; };
  G.gapword = ({ v }) => {
    const w = R.pick(W[v].filter(cut)), c = cut(w), same = others(v, w).sort((a, b) => (b.cls === w.cls) - (a.cls === w.cls)).slice(0, 3);
    const h = `<div class="hintw">Meaning: ${w.def}</div>`;
    return mk(`${ask('Which word completes the sentence?')}<div>${gap(c.s)}</div>${h}`, w.en, same.map((x) => x.en), [`<b>${w.en}</b> (${w.cls}): ${w.def}`, `${gap(c.s, c.a)} ${say(w.ex)}`], { alt: [c.a], subjQ: `${ask('Complete the sentence with one word or phrase.')}<div>${gap(c.s)}</div>${h}<div class="bignum small">${hint(c.a)}</div>` });
  };
  G.stress = ({ v }) => {
    const long = W[v].filter((w) => { const b = PRON.beats(w.en); return b.length === 1 && b[0].length > 2; }), w = R.pick(long.length ? long : W[v].filter((x) => PRON.beats(x.en)[0].length > 1)), b = PRON.beats(w.en)[0];
    const show = (k) => b.map((x, i) => (i === k ? `<b class="hl">${x.t.toUpperCase()}</b>` : x.t.toLowerCase())).join('·'), k = b.findIndex((x) => x.strong);
    return mk(`${ask('Which part of the word is the strongest when you say it?')}<div class="bigword">${w.en} ${say(w.en)}</div>`, show(k), b.map((_, i) => show(i)).filter((_, i) => i !== k), [`${show(k)} ${say(w.en)}`, 'Say the strong part a little louder, higher and longer than the others.'], { objOnly: true });
  };
  G.stress.objOnly = true;

  // ---------- grammar ----------
  G.bank = ({ b }) => {
    const it = R.pick(GR[b].items), whole = !it.q.includes('___'), full = whole ? it.a : gap(it.q, it.a), plain = whole ? it.a : it.q.replace('___', it.a);
    const same = !letters(it.a) || it.wrong.some((x) => letters(x) === letters(it.a));
    return mk(whole ? `<div>${it.q}</div>` : `${ask('Choose the best answer.')}<div>${gap(it.q)}</div>`, it.a, it.wrong, [it.why, `${full} ${say(plain)}`],
      { objOnly: whole || same || it.a.length > 24, subjQ: `${ask('Complete the sentence. Use one of the choices in brackets.')}<div>${gap(it.q)}</div><div class="hintw">( ${[it.a, ...it.wrong].sort().join(' / ')} )</div>`, src: b });
  };
  const fixable = (bank) => bank.items.filter((i) => i.q.includes('___') && !/[“”?]/.test(i.q) && letters(i.a) && i.a.length < 22);
  G.kbatSalah = ({ b }) => {
    const it = R.pick(fixable(GR[b])), bad = R.pick(it.wrong), who = R.pick(['Amir', 'Mei Ling', 'Kavitha', 'Danish', 'Farah', 'Jason', 'Suria', 'Devan']), s = (x) => it.q.replace('___', x).trim();
    return mk(`${ask(`${who} wrote this sentence with one mistake. Which correction is right?`)}<div class="paper">✏️ ${s(bad)}</div>`, s(it.a), it.wrong.map(s), [`The mistake: <s>${bad}</s>`, it.why, `Correct sentence: <b>${s(it.a)}</b> ${say(s(it.a))}`], { kbat: true, objOnly: true });
  };
  G.order = ({ t }) => {
    const [s, ...alt] = R.pick(ORDER[t]).split('|'), end = s.slice(-1), ws = s.slice(0, -1).split(' '); let mix = R.shuffle(ws), g = 0; while (mix.join(' ') === ws.join(' ') && g++ < 9) mix = R.shuffle(ws);
    return { q: `${ask('Put the words in the correct order. Write the sentence.')}<div class="chips">${mix.map((w) => `<span>${w}</span>`).join('')}<span>${end}</span></div>`, answer: s, alt, choices: [], steps: ['Start with the word that has a capital letter.', 'Find the subject and its verb first. Then add the other parts.', `<b>${s}</b> ${say(s)}`], marks: 2 };
  };
  G.order.subjOnly = true;

  // ---------- reading, literature, writing and thinking ----------
  const readQ = (t, kb) => {
    const all = READ[t].flatMap((p) => p[3].filter((x) => !!x[4] === kb).map((x) => [p, x])), [p, x] = R.pick(all);
    return mk(`<div class="passage"><b>${p[1]} ${p[0]}</b> ${say(p[2])}<p>${p[2]}</p></div><div>${x[0]}</div>`, x[1], x[2], [`Proof in the text: ${x[3]}`, `Answer: <b>${x[1]}</b>`], { objOnly: true, kbat: kb });
  };
  G.baca = ({ t }) => readQ(t, false);
  G.kbatBaca = ({ t }) => readQ(t, true);
  const mcqQ = ({ m, lit }, kb) => {
    const it = R.pick(MCQ[m].filter((x) => x.kbat === kb)), [lt, li, lb] = lit ? LIT[lit] : [];
    return mk(`${lit ? `<details class="passage lit"><summary><b>${li} ${lt}</b> (tap to read the text)</summary>${lb.trim().split(/\n\s*\n/).map((s) => `<p>${s.trim().replace(/\n/g, '<br>')}</p>`).join('')}</details>` : ''}<div>${it.q}</div>`, it.a, it.wrong, [it.why, `Answer: <b>${it.a}</b>`], { objOnly: true, kbat: kb });
  };
  G.mcq = (c) => mcqQ(c, false);
  G.kbatMcq = (c) => mcqQ(c, true);
  G.kbatFikir = ({ t }) => { const [q, a, w, why] = R.pick(THINK[t]); return mk(`<div>${q}</div>`, a, w, [...why, `Answer: <b>${a}</b>`], { objOnly: true, kbat: true }); };
  for (const k of ['kbatFikir', 'kbatBaca', 'baca', 'kbatSalah', 'mcq', 'kbatMcq']) G[k].objOnly = true;
  window.ENGINE = { R, G, say, gap, whyOf, fixable };
})();
