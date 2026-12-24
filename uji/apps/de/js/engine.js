/* Question maker. Every question is bilingual: text is stored as functions or [ms, en] pairs, so switching language never changes the question. */
window.ENGINE = (() => {
  const C = window.COURSE, L = (a, b) => window.L(a, b);
  const rnd = (n) => Math.floor(Math.random() * n);
  const pick = (a) => a[rnd(a.length)];
  const shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const de = (w) => (w.art ? `<b class="a-${w.art}">${w.art}</b> ${w.noun}` : w.de);
  const mean = (w) => L(w.ms, w.en);
  const pron = (t) => { const p = window.PRON[t]; return p ? L(p[0], p[1]) : ''; };
  const spk = (t, cls = '') => `<button type="button" class="spk ${cls}" data-act="say" data-t="${t.replace(/"/g, '&quot;')}" aria-label="${L('Dengar', 'Listen')}: ${t}">🔊</button>`;

  // two words whose meanings overlap must never be offered as rival answers
  const CLASH = [['Tschüss', 'Auf Wiedersehen'], ['Hallo', 'Guten Tag'], ['das Zimmer', 'das Schlafzimmer'], ['Guten Abend', 'Gute Nacht'], ['Tschüss', 'Bis morgen'], ['Auf Wiedersehen', 'Bis morgen'], ['das Mädchen', 'das Kind'], ['der Junge', 'das Kind'], ['kommen', 'gehen']];
  const bits = (w) => [...w.ms.split(/[;(]/), '|', ...w.en.split(/[;(]/)].map((x) => x.replace(/\)/g, '').trim().toLowerCase());
  const clash = (a, b) => a.de === b.de || CLASH.some((c) => c.includes(a.de) && c.includes(b.de)) || (() => { const x = bits(a), y = bits(b); const i = x.indexOf('|'), j = y.indexOf('|'); return x.slice(0, i).some((t) => y.slice(0, j).includes(t)) || x.slice(i + 1).some((t) => y.slice(j + 1).includes(t)); })();
  const type = (w) => (w.art ? 'n' : w.de.includes(' ') ? 'p' : 'o');
  function rivals(w, u, n = 3) {
    const same = shuffle(u.words.filter((x) => type(x) === type(w))), rest = shuffle(u.words.filter((x) => type(x) !== type(w))), far = shuffle(C.all.filter((x) => type(x) === type(w)));
    const out = [];
    for (const x of [...same, ...far, ...rest]) { if (out.length === n) break; if (!clash(x, w) && !out.some((y) => clash(y, x))) out.push(x); }
    return out;
  }
  const whyWord = (w) => () => `<span lang="de">${de(w)}</span> = ${mean(w)}${w.pl ? ` · ${L('jamak', 'plural')}: <span lang="de"><b class="a-die">die</b> ${w.pl}</span>` : ''}`;
  const q = (u, kind, ask, opts, o = {}) => ({ unit: u.id, kind, ask, opts: shuffle(opts), ...o });
  const wOpt = (w, ok) => ({ de: true, text: () => de(w), note: () => mean(w), ok });
  const mOpt = (w, ok) => ({ text: () => mean(w), note: () => `<span lang="de">${w.de}</span>`, ok });

  const K = {
    mean(u) { const w = pick(u.words); return q(u, 'mean', () => `<p>${L('Apakah maksud perkataan ini?', 'What does this mean?')}</p><div class="qword" lang="de">${de(w)} ${spk(w.de)}</div><div class="pron">${pron(w.de)}</div>`, [mOpt(w, true), ...rivals(w, u).map((x) => mOpt(x))], { key: 'm' + w.de, why: whyWord(w), say: w.de }); },
    rev(u) { const w = pick(u.words); return q(u, 'rev', () => `<p>${L('Apakah bahasa Jermannya?', 'What is it in German?')}</p><div class="qword">${w.pic ? `<span class="cuepic">${w.pic}</span> ` : ''}${mean(w)}</div>`, [wOpt(w, true), ...rivals(w, u).map((x) => wOpt(x))], { key: 'r' + w.de, why: whyWord(w), say: w.de }); },
    art(u) { const w = pick(u.words.filter((x) => x.art && x.de !== 'die Eltern')); return { ...q(u, 'art', () => `<p>${L('der, die atau das?', 'der, die or das?')}</p><div class="qword" lang="de"><span class="gapbox">&nbsp;</span> ${w.noun}</div><div class="fine">${w.pic} ${mean(w)}</div>`, [], { key: 'a' + w.de, why: whyWord(w), say: w.de }), opts: ['der', 'die', 'das'].map((a) => ({ de: true, text: () => `<b class="a-${a}">${a}</b>`, ok: a === w.art })) }; },
    plur(u) {
      const w = pick(u.words.filter((x) => x.pl && x.noun !== x.pl));
      const wrong = shuffle(badPlurals(w)).slice(0, 3);
      return q(u, 'plur', () => `<p>${L('Lebih daripada satu?', 'More than one?')}</p><div class="qword" lang="de">${de(w)} → <b class="a-die">die</b> <span class="gapbox">&nbsp;</span></div><div class="fine">${w.pic} ${mean(w)}</div>`, [w.pl, ...wrong].map((x) => ({ de: true, text: () => `<b class="a-die">die</b> ${x}`, ok: x === w.pl })), { key: 'p' + w.de, why: whyWord(w), say: 'die ' + w.pl });
    },
    gap(u) { const s = pick(u.sents); return q(u, 'gap', () => `<p>${L('Lengkapkan ayat ini.', 'Complete the sentence.')}</p><div class="qsent" lang="de">${s.raw.replace(/\*(.+?)\*/, '<span class="gapbox">&nbsp;</span>')}</div><div class="fine">${L(s.ms, s.en)}</div>`, [s.gap, ...s.wrong].map((x) => ({ de: true, text: () => x, ok: x === s.gap, note: () => { const g = C.gloss(x); return g ? L(g[0], g[1]) : ''; } })), { key: 's' + s.de, why: () => `<span lang="de">${s.de}</span> = ${L(s.ms, s.en)}`, say: s.de }); },
    smean(u) { const s = pick(u.sents), o = shuffle(u.sents.filter((x) => x !== s)).slice(0, 3); return q(u, 'smean', () => `<p>${L('Apakah maksud ayat ini?', 'What does this sentence mean?')}</p><div class="qsent" lang="de">${s.de} ${spk(s.de)}</div>`, [s, ...o].map((x) => ({ text: () => L(x.ms, x.en), note: () => `<span lang="de">${x.de}</span>`, ok: x === s })), { key: 't' + s.de, why: () => `<span lang="de">${s.de}</span> = ${L(s.ms, s.en)}`, say: s.de }); },
    listen(u) { const w = pick(u.words); return q(u, 'listen', () => `<p>${L('Dengar, kemudian pilih.', 'Listen, then choose.')}</p><div class="qword">${spk(w.de, 'big')}</div>`, [wOpt(w, true), ...rivals(w, u).map((x) => wOpt(x))], { key: 'l' + w.de, why: whyWord(w), say: w.de, auto: true }); },
    own(u) { const c = pick(u.qs); return q(u, 'own', () => `<div class="qtext">${L(c.q[0], c.q[1])}</div>`, [c.ans, ...c.wrong].map((x) => ({ text: () => L(x[0], x[1]), ok: x === c.ans })), { key: 'o' + c.q[0], why: () => L(c.why[0], c.why[1]) }); },
    // written answers
    write(u) { const w = pick(u.words); return { unit: u.id, kind: 'write', key: 'w' + w.de, ask: () => `<p>${L('Tulis dalam bahasa Jerman.', 'Write it in German.')}</p><div class="qword">${w.pic ? `<span class="cuepic">${w.pic}</span> ` : ''}${mean(w)}</div>${w.art ? `<div class="fine">${L('Tulis dengan artikel: der, die atau das.', 'Include the article: der, die or das.')}</div>` : ''}`, accept: [w.de], best: () => de(w), word: w, why: whyWord(w), say: w.de }; },
    wgap(u) { const s = pick(u.sents); return { unit: u.id, kind: 'write', key: 'g' + s.de, ask: () => `<p>${L('Tulis perkataan yang hilang.', 'Write the missing word.')}</p><div class="qsent" lang="de">${s.raw.replace(/\*(.+?)\*/, '<span class="gapbox">&nbsp;</span>')}</div><div class="fine">${L(s.ms, s.en)}</div>`, accept: [s.gap], best: () => s.gap, why: () => `<span lang="de">${s.de}</span> = ${L(s.ms, s.en)}`, say: s.de }; },
  };
  // believable wrong plurals: the usual endings, with and without dots (never a form that some dictionaries also accept)
  const ALSO_OK = ['Parke', 'Pärke', 'Regenbögen', 'Pizzen', 'Jungs', 'Jungens', 'Buses', 'Oranges', 'Orange', 'Lande', 'Bäre', 'Mannen', 'Stiften'];
  function badPlurals(w) {
    const n = w.noun, dots = /[äöü]|eu/i.test(n) ? n : n.replace(/(au|[aou])(?=[^aouäöü]*$)/, (c) => ({ au: 'äu', a: 'ä', o: 'ö', u: 'ü' }[c]));
    const end = n.endsWith('e') ? ['', 'n', 's', 'r'] : ['', 'e', 'en', 'er', 's'];
    return [...new Set([...end.map((x) => n + x), ...end.slice(0, 2).map((x) => dots + x)])].filter((x) => x !== w.pl && !ALSO_OK.includes(x));
  }

  // ---------- checking a typed answer ----------
  // ae/oe/ue/ss are the accepted spellings without a German keyboard; small letters are accepted but pointed out
  const loose = (t) => String(t).trim().replace(/[.!?,]/g, '').replace(/\s+/g, ' ').toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss');
  function check(qn, input) {
    const a = qn.accept[0], i = loose(input); if (!i) return { ok: false };
    if (i === loose(a)) {
      const typed = input.trim().replace(/[.!?,]/g, '');
      const caps = typed !== a && typed.toLowerCase() === a.toLowerCase() && a.split(' ').some((x, k) => /^[A-ZÄÖÜ]/.test(x) && !/^[A-ZÄÖÜ]/.test(typed.split(' ')[k] || ''));
      return { ok: true, hint: caps ? L(`Ejaan betul. Ingat huruf besar: <b>${a}</b>.`, `Right spelling. Remember the capital letter: <b>${a}</b>.`) : '' };
    }
    const w = qn.word;
    if (w && w.art) {
      if (i === loose(w.noun)) return { ok: false, hint: L('Perkataan itu betul, tetapi artikelnya tertinggal.', 'The word is right, but the article is missing.') };
      if (i.replace(/^(der|die|das) /, '') === loose(w.noun)) return { ok: false, hint: L('Perkataan itu betul, tetapi artikelnya salah.', 'The word is right, but the article is wrong.') };
    }
    return { ok: false };
  }

  // ---------- sets ----------
  function kinds(u, writing) {
    if (writing) return ['write', 'write', ...(u.sents.length ? ['wgap'] : [])];
    const nouns = u.words.filter((w) => w.art && w.de !== 'die Eltern').length, k = ['mean', 'rev', 'mean', 'rev'];
    if (nouns > 4 && u.id !== 'hari') k.push('art', 'art');
    if (u.lv >= 2 && u.words.filter((x) => x.pl && x.noun !== x.pl).length > 4 && u.id !== 'hari') k.push('plur');
    if (u.sents.length > 3) k.push('gap', 'gap', 'smean');
    if (u.qs.length) k.push('own', 'own', 'own');
    if (window.SAY && SAY.ok) k.push('listen', 'listen');
    return k;
  }
  function set(units, n, writing) {
    const out = [], seen = new Set(); let bag = [];
    for (let i = 0, g = 0; out.length < n && g < 600; g++) {
      const u = units[i % units.length]; if (!bag.length || units.length > 1) bag = shuffle(kinds(u, writing));
      const x = K[bag.pop()](u); if (seen.has(x.key) || (x.opts && x.opts.length < 3)) continue;
      seen.add(x.key); out.push(x); i++;
    }
    return out;
  }
  return { rnd, pick, shuffle, de, mean, pron, spk, rivals, clash, check, set, badPlurals, K };
})();
