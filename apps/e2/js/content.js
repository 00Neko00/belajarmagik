/* EnglishMagik Menengah: turns the lesson files (f1.js to f5.js) into words, question banks, notes and units.
   To change a lesson, a word or a question, edit f1.js to f5.js. Nothing in this file needs to change. */
(function () {
  const rows = (s) => s.trim().split('\n').map((l) => l.trim()).filter(Boolean);
  const WORDS = {}, GR = {}, ORDER = {}, READ = {}, THINK = {}, MCQ = {}, LIT = {}, SYL = [], ALLWORDS = [];
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;');
  const strip = (s) => String(s).replace(/\*\*|\*/g, '').replace(/<[^>]+>/g, '');
  const say = (t) => `<button type="button" class="say" data-say="${esc(strip(t))}" aria-label="Listen">🔊</button>`;
  const md = (s) => s.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\*(.+?)\*/g, '<i>$1</i>');
  const mcq = (text) => rows(text).map((l) => { const kbat = l[0] === '^', [q, a, w, why] = l.replace(/^\^\s*/, '').split('|'); return { q, a, wrong: w.split('/'), why, kbat }; });

  // ---------- notes: a small set of line marks (explained in f1.js) becomes HTML ----------
  function notes(text) {
    const L = rows(text), out = []; let i = 0;
    const box = (cls, title, html) => out.push(`<div class="nbox ${cls}"><div class="nbox-t">${title}</div>${html}</div>`);
    const take = (re) => { const a = []; while (i < L.length && re.test(L[i])) a.push(L[i++]); return a; };
    while (i < L.length) {
      const l = L[i];
      if (/^# /.test(l)) { out.push(`<h3>${md(l.slice(2))}</h3>`); i++; }
      else if (l[0] === '|') {
        const t = take(/^\|/).map((x) => x.replace(/^\||\|$/g, '').split('|'));
        out.push(`<div class="scroll"><table class="ntable"><tr>${t[0].map((c) => `<th>${md(c)}</th>`).join('')}</tr>${t.slice(1).map((r) => `<tr>${r.map((c) => `<td>${md(c)}</td>`).join('')}</tr>`).join('')}</table></div>`);
      } else if (/^- /.test(l)) out.push(`<ul>${take(/^- /).map((x) => `<li>${md(x.slice(2))}</li>`).join('')}</ul>`);
      else if (/^! /.test(l)) box('ingat', '⚠️ Remember', take(/^! /).map((x) => `<p>${md(x.slice(2))}</p>`).join(''));
      else if (/^\* /.test(l)) box('tip', '💡 Tip', take(/^\* /).map((x) => `<p>${md(x.slice(2))}</p>`).join(''));
      else if (/^\+ /.test(l)) box('contoh', '💬 Examples', take(/^\+ /).map((x) => `<p>${md(x.slice(2))} ${say(x.slice(2))}</p>`).join(''));
      else if (/^~ /.test(l)) box('salah', '✏️ Common mistakes', `<ul class="fixes">${take(/^~ /).flatMap((x) => x.slice(2).split(';')).map((x) => { const [a, b] = x.split(' > '); return `<li><s>${md(a.trim())}</s><br>✅ ${md((b || '').trim())}</li>`; }).join('')}</ul>`);
      else if (/^\? /.test(l)) box('cuba', '🎯 Try it', `<ol>${take(/^\? /).map((x) => { const [q, a] = x.slice(2).split('|'); return `<li>${md(q)} <details><summary>Show answer</summary> <b>${md(a)}</b></details></li>`; }).join('')}</ol>`);
      else { out.push(`<p>${md(l)}</p>`); i++; }
    }
    return out.join('');
  }
  const wordList = (set) => `<h3>Words for this unit</h3><div class="wgrid">${WORDS[set].map((w) => `<div class="wcard"><b>${w.en}</b> ${say(w.en)} <i>${w.cls}</i><p>${w.def[0].toUpperCase() + w.def.slice(1)}.</p><p class="fine">${w.ex} ${say(w.ex)}</p><a href="#/speak/word/${encodeURIComponent(w.en)}">🗣️ Practise saying it</a></div>`).join('')}</div>`;

  const COLOR = ['#5b4bff', '#00a3d9', '#12b886', '#ff7a45', '#c2347a', '#8a5cff', '#e0a100'];
  const READING = `
# Before you read
- Look at the title and picture the topic.
- Read the questions quickly so that you know what to look for.
# While you read
|Skill|How to do it|
|**Skimming**|Read the first sentence of each paragraph to get the main idea.|
|**Scanning**|Move your eyes quickly to find a name, a date or a number.|
|**Guessing words**|Read the words before and after a new word. Look for a smaller word inside it.|
|**Inferring**|Join a clue in the text with what you already know.|
# When you answer
- Underline the proof in the text.
- Cross out choices that are wrong, only partly true or not in the text.
! The correct choice usually says the same idea in **different words**. A choice that copies words from the text can be a trap.
* Check what small words such as *it, they, this* and *there* refer to.
? “The shop was empty by noon.” Can you infer something about the sale?|The sale was probably very popular, because everything was sold quickly.`;
  const HOTS = `
# What are HOTS questions?
HOTS means **Higher Order Thinking Skills**. You must think about the information, not only find it.
|Skill|Question to ask yourself|
|**Apply**|Where else can I use this idea?|
|**Analyse**|What are the parts, and how do they fit together?|
|**Evaluate**|Is the evidence strong? Is it fair?|
|**Create**|What new idea or solution can I suggest?|
# Checking an argument
- Is it a **fact** or an **opinion**?
- Does one example really prove a rule for everybody?
- Do two things happen together, or does one **cause** the other?
- Who wrote this, and what do they want me to do?
! Words such as *all, never, everyone* and *only* are often too strong.
* Give a reason with *because*, and then an example with *for instance*.`;

  const CURRICULUM = {};
  for (const t of [1, 2, 3, 4, 5]) {
    const F = window.FORM[t];
    ORDER[t] = rows(F.order); READ[t] = F.read; THINK[t] = rows(F.think).map((l) => { const [q, a, w, why] = l.split('|'); return [q, a, w.split('/'), [why]]; });
    MCQ[t + '-write'] = mcq(F.writing.mcq); MCQ[t + '-lit'] = mcq(F.lit.mcq); LIT[t] = F.lit.text;
    const units = F.units.map((u, i) => {
      const id = `${t}-${u.id}`;
      WORDS[id] = rows(u.words).map((l) => { const [en, syl, cls, def, ex, forms] = l.split('|'); SYL.push([en, syl]); const w = { en, ms: en, cls, def, ex, forms: forms.split(',').map((x) => x.trim()).filter(Boolean), t }; ALLWORDS.push(w); return w; });
      GR[id] = { why: {}, items: mcq(u.bank) };
      return { id: u.id, icon: u.icon, title: u.title, focus: u.focus, theme: u.theme, color: COLOR[i % 7], notes: () => `<p class="utag">🧭 ${u.theme} · ✏️ ${u.focus}</p>${notes(u.notes)}${wordList(id)}`,
        gens: [['bank', { b: id }, 5], ['gapword', { v: id }, 2], ['def', { v: id }, 1.5], ['mean', { v: id }, 1], ['stress', { v: id }, 0.6], ['kbatSalah', { b: id }, 0], ['kbatFikir', { t }, 0]] };
    });
    const [lt, li, lb] = F.lit.text, poem = !/[.!?”] [A-Z“]/.test(lb) || lb.split('\n').length > 9 && lb.split('\n').every((x) => x.length < 60);
    units.push(
      { id: 'read', icon: '📰', title: 'Reading Skills', focus: 'Main ideas, details and clues', color: '#2f7de1', notes: () => notes(READING) + `<h3>Texts in this unit</h3>${READ[t].map((p) => `<div class="passage"><b>${p[1]} ${p[0]}</b> ${say(p[2])}<p>${p[2]}</p></div>`).join('')}`, gens: [['baca', { t }, 3], ['kbatBaca', { t }, 2]] },
      { id: 'write', icon: '✍️', title: 'Writing Skills', focus: 'Planning, format and better sentences', color: '#ff7a45', notes: () => notes(F.writing.notes) + `<p><a class="btn" href="#/exam/${t < 4 ? 'w0' : 'w1'}">✍️ Write a full answer in Exam Practice</a></p>`, gens: [['mcq', { m: t + '-write' }, 3], ['order', { t }, 2], ['kbatMcq', { m: t + '-write' }, 1]] },
      { id: 'lit', icon: '🎭', title: 'Literature', focus: `“${lt}”, an original text for practice`, color: '#c2347a', notes: () => `<div class="passage lit ${poem ? 'poem' : ''}"><b>${li} ${lt}</b> ${say(lb)}${lb.trim().split(/\n\s*\n/).map((s) => `<p>${s.trim().replace(/\n/g, '<br>')}</p>`).join('')}</div><p class="fine">This text was written for this app. The texts for Literature in Action are chosen by your school, so follow your teacher’s list.</p>${notes(F.lit.notes)}`, gens: [['mcq', { m: t + '-lit', lit: t }, 3], ['kbatMcq', { m: t + '-lit', lit: t }, 2]] },
      { id: 'kbat', icon: '🧠', title: 'HOTS Challenge', focus: 'Think, compare and decide', color: '#8a5cff', notes: () => notes(HOTS), gens: [['kbatFikir', { t }, 3], ['kbatBaca', { t }, 1.5], ['kbatSalah', { b: units[(t * 3) % F.units.length] && `${t}-${F.units[(t * 3) % F.units.length].id}` }, 1], ...F.units.map((u) => ['kbatSalah', { b: `${t}-${u.id}` }, 0.3])] },
    );
    CURRICULUM[t] = { units };
  }
  window.WORDS = WORDS; window.BANK = { GR, ORDER, READ, THINK, MCQ, LIT }; window.CURRICULUM = CURRICULUM; window.CONTENT = { SYL, ALLWORDS, notes, md };
})();
