/* EnglishMagik Menengah exam practice: Reading, Listening, Writing and Speaking (papers are in papers.js).
   Unfinished answers are kept in the student's profile, so a paper can be continued later. */
(function () {
  const $ = (s, el = document) => el.querySelector(s), esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const KIND = { reading: ['📖', 'Reading and Use of English', '#5b4bff'], listening: ['🎧', 'Listening', '#00a3d9'], writing: ['✍️', 'Writing', '#ff7a45'], speaking: ['🎤', 'Speaking', '#c2347a'] };
  const norm = (x) => String(x).toLowerCase().replace(/[’‘`]/g, "'").replace(/[.,!?;:"“”]/g, '').replace(/\s+/g, ' ').trim();
  const words = (x) => (String(x).trim().match(/\S+/g) || []).length, pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);
  const find = (id) => PAPERS.find((p) => p.id === id);
  let ctx = {}, cur = null, tick = null, playing = null;
  const E = () => { const p = ctx.p; p.exams = p.exams || {}; p.drafts = p.drafts || {}; return p; };
  const draft = (id) => { const p = E(); return (p.drafts[id] = p.drafts[id] || { ans: {}, part: 0, plays: {} }); };
  const items = (P) => P.parts.flatMap((x, pi) => x.items.map((it, i) => ({ it, key: `${pi}-${i}`, pi, i })));
  const right = (it, v) => (v == null || v === '' ? false : it.type === 'txt' ? [it.a, ...it.alt].some((a) => norm(a) === norm(v)) : v === it.a);
  const mmss = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  const crumb = (t) => `<div class="crumbs"><a href="#/exam">‹ Exam practice</a> › ${t}</div>`;
  const stopAll = () => { clearInterval(tick); tick = null; playing = null; window.SAY && SAY.stop(); };

  // ---------- list of papers ----------
  const FORMAT = `<details class="card fmt"><summary><b>What is in the SPM English papers (1119)?</b></summary><div class="scroll"><table class="ntable"><tr><th>Paper</th><th>Time</th><th>Marks</th><th>What you do</th></tr>
    <tr><td>1 Reading and Use of English</td><td>1 h 30 min</td><td>40</td><td>5 parts: short texts, cloze, long text, missing sentences, matching and summary</td></tr>
    <tr><td>2 Writing</td><td>1 h 30 min</td><td>60</td><td>A message, a guided essay and one longer text</td></tr>
    <tr><td>3 Speaking</td><td>about 13 min</td><td>24</td><td>In pairs: interview, individual talk, discussion</td></tr>
    <tr><td>4 Listening</td><td>40 min</td><td>30</td><td>4 parts. You hear each recording twice.</td></tr></table></div>
    <p class="fine">Each paper is worth 25% of the final mark. Formats can change, so check the newest one with your teacher.</p></details>`;
  function hub(params) {
    const p = E(), k = params.get('k') || 'all', low = p.tahun <= 3, lvl = params.get('l') || (k === 'speaking' || k === 'listening' ? 'spm' : low ? 'low' : 'spm');
    const list = PAPERS.filter((x) => (lvl === 'spm' ? x.exam === 'SPM' : x.exam !== 'SPM') && (k === 'all' || x.kind === k)), href = (a, b) => `#/exam?k=${a}&l=${b}`;
    return `<h2 class="page-t">🎯 Exam Practice</h2><p class="lead">Full practice papers with answers and explanations. All the texts and questions are original. You can stop and continue later.</p>
      <div class="tahun-tabs"><a class="tt ${lvl === 'low' ? 'on' : ''}" href="${href(k === 'speaking' || k === 'listening' ? 'all' : k, 'low')}">Form 1 to 3</a><a class="tt ${lvl === 'spm' ? 'on' : ''}" href="${href(k, 'spm')}">SPM (Form 4 and 5)</a></div>
      <div class="chipsrow">${[['all', '📚', 'All'], ...Object.entries(KIND).map(([a, b]) => [a, b[0], b[1].split(' ')[0]])].filter(([a]) => lvl === 'spm' || !['speaking', 'listening'].includes(a)).map(([a, i, t]) => `<a class="chip ${a === k ? 'on' : ''}" href="${href(a, lvl)}">${i} ${t}</a>`).join('')}</div>
      <section class="units">${list.map((x) => { const r = p.exams[x.id], d = p.drafts[x.id], [ic, nm, c] = KIND[x.kind], n = x.parts ? items(x).length : 0, done = d ? Object.values(d.ans || {}).filter(Boolean).length : 0;
        return `<a class="unit" href="#/exam/${x.id}" style="--uc:${c}"><span class="uicon">${ic}</span><span class="utitle">${x.title}</span><span class="umeta">${x.kind === 'speaking' ? x.theme : x.kind === 'writing' ? `${x.tasks.length} tasks · ${x.minutes} minutes` : `${n} questions · ${x.minutes} minutes`}</span><span class="umeta"><b>${r ? `🏆 Best ${pct(r.best, r.max)}%` : done ? '✏️ Started. Tap to continue.' : 'Not tried yet'}</b></span></a>`; }).join('')}</section>
      ${lvl === 'spm' ? FORMAT : '<p class="notice">Form 1 has a new syllabus from 2027. In KPM schools, Form 3 students sit the MPTg3 from 2027. The papers here follow the 2025 UASA format, so use them to practise your skills and ask your teacher about the newest format.</p>'}`;
  }

  // ---------- reading and listening ----------
  const voiceOk = () => window.SAY && SAY.ok;
  function player(P, key, script, done) {
    const d = draft(P.id), n = d.plays[key] || 0, on = playing === key;
    return `<div class="player"><button type="button" class="btn ${on ? '' : 'primary'}" data-x="${on ? 'stopaudio' : 'play'}" data-k="${key}" ${!on && (!voiceOk() || (n >= 2 && !done)) ? 'disabled' : ''}>${on ? '⏹️ Stop' : `▶️ Play${n ? ' again' : ''}`}</button><span class="fine">${done ? 'Play it as often as you like.' : `Played ${n} of 2 times`}</span>
      ${done || !voiceOk() ? `<details class="tscript"><summary>${done ? '📄 Read the script' : '📄 No voice on this device: ask someone to read this script to you'}</summary>${script.map(([w, t]) => `<p><b>${esc(w)}:</b> ${esc(t)}</p>`).join('')}</details>` : ''}</div>`;
  }
  function question(P, part, it, key, no, done) {
    const v = draft(P.id).ans[key], ok = right(it, v), nm = /^\(\d+\)/.test(it.q) ? '' : `<b class="qno">${no}.</b> `, dis = done ? 'disabled' : '';
    let inp;
    if (it.type === 'mc') inp = `<div class="choices">${it.o.map((o, i) => `<button type="button" class="choice ${done ? (o === it.a ? 'right' : o === v ? 'wrong' : '') : o === v ? 'sel' : ''}" data-x="pick" data-k="${key}" data-i="${i}" ${dis} aria-pressed="${o === v}"><span class="lbl">${'ABCD'[i]}</span><span>${esc(o)}</span></button>`).join('')}</div>`;
    else if (it.type === 'sel') inp = `<div class="letters">${[...part.letters].map((c) => `<button type="button" class="${done ? (c === it.a ? 'right' : c === v ? 'wrong' : '') : c === v ? 'sel' : ''}" data-x="letter" data-k="${key}" data-v="${c}" ${dis} aria-pressed="${c === v}">${c}</button>`).join('')}</div>`;
    else inp = `<input class="exin ${done ? (ok ? 'right' : 'wrong') : ''}" data-in="${key}" value="${esc(v || '')}" ${dis} autocomplete="off" autocapitalize="none" spellcheck="false" aria-label="Answer" placeholder="Your answer">`;
    return `<div class="exq ${done ? (ok ? 'ok' : 'bad') : ''}">${it.ctx ? `<div class="excard">${it.ctx}</div>` : ''}${it.say ? player(P, key, it.say, done) : ''}<div class="exqt">${nm}${it.q.replace('___', '<span class="blank">&nbsp;?&nbsp;</span>')}</div>${inp}${done ? `<div class="exwhy">${ok ? '✅ Correct.' : `❌ ${v ? '' : 'No answer. '}The answer is <b>${esc(it.a)}</b>.`} ${it.why}</div>` : ''}</div>`;
  }
  function paper(P) {
    const d = draft(P.id), done = cur.done, part = P.parts[d.part] || P.parts[0], pi = P.parts.indexOf(part), all = items(P), first = all.findIndex((x) => x.pi === pi), n = all.filter((x) => d.ans[x.key]).length, r = E().exams[P.id];
    const [ic] = KIND[P.kind], score = done ? all.filter((x) => right(x.it, d.ans[x.key])).length : 0;
    return `${crumb(P.title)}<h2 class="page-t">${ic} ${P.title}</h2>${P.note && !done ? `<p class="notice">${P.note}</p>` : ''}
      ${done ? `<section class="result"><div class="big-score">${pct(score, all.length)}%</div><h2>${score} / ${all.length} marks</h2><div class="bars">${P.parts.map((x, k) => { const a = all.filter((y) => y.pi === k), c = a.filter((y) => right(y.it, d.ans[y.key])).length; return `<div class="hbar"><span>${x.title}</span><span class="track"><i style="width:${pct(c, a.length)}%;background:${pct(c, a.length) >= 60 ? '#12b886' : '#5b4bff'}"></i></span><b>${c}/${a.length}</b></div>`; }).join('')}</div><p class="fine">This is a practice mark, not an official grade.</p><div class="actions-row center"><button type="button" class="btn primary" data-x="restart">🔁 Start again</button><a class="btn" href="#/exam">📚 Other papers</a></div></section><h3 class="sec">Check your answers</h3>`
        : `<div class="test-bar"><span>${n}/${all.length} answered</span><span class="timer" id="exTimer">${cur.end ? '⏱️' : `<button type="button" class="btn sm" data-x="timer">⏱️ Start ${P.minutes}-minute timer</button>`}</span>${r ? `<span>🏆 ${pct(r.best, r.max)}%</span>` : ''}</div>`}
      <div class="ptabs" role="tablist">${P.parts.map((x, k) => { const a = all.filter((y) => y.pi === k), c = a.filter((y) => d.ans[y.key]).length; return `<button type="button" role="tab" aria-selected="${k === pi}" class="${k === pi ? 'on' : ''}" data-x="part" data-i="${k}">${x.title}<small>${done ? a.filter((y) => right(y.it, d.ans[y.key])).length + '/' + a.length : c === a.length ? '✔' : `${c}/${a.length}`}</small></button>`; }).join('')}</div>
      <p class="exinstr"><b>${part.title}.</b> ${part.instr}</p>${part.say ? player(P, 'p' + pi, part.say, done) : ''}${part.intro ? `<div class="extext">${part.intro.replace(/___/g, '<span class="blank">&nbsp;&nbsp;&nbsp;</span>')}</div>` : ''}
      <div class="exqs">${part.items.map((it, i) => question(P, part, it, `${pi}-${i}`, first + i + 1, done)).join('')}</div>
      <div class="actions-row between">${pi ? `<button type="button" class="btn" data-x="part" data-i="${pi - 1}">‹ ${P.parts[pi - 1].title}</button>` : '<span></span>'}${pi < P.parts.length - 1 ? `<button type="button" class="btn primary" data-x="part" data-i="${pi + 1}">${P.parts[pi + 1].title} ›</button>` : done ? '' : '<button type="button" class="btn primary" data-x="submit">Submit ✔</button>'}</div>`;
  }
  function submit() {
    const P = cur.P, p = E(), d = draft(P.id), all = items(P); if (cur.done) return; stopAll();
    const s = all.filter((x) => right(x.it, d.ans[x.key])).length, o = p.exams[P.id] || { best: 0, n: 0 };
    p.exams[P.id] = { best: Math.max(o.best, s), max: all.length, n: o.n + 1, last: s, date: Date.now() }; cur.done = true; d.done = true; d.part = 0; p.xp += s * 5;
    ctx.save(); ctx.onDone(pct(s, all.length), P.title); redraw(true);
  }

  // ---------- writing ----------
  const CRIT = [['Content', 'I answered every part and gave enough detail.'], ['Communicative achievement', 'It has the right format and tone for the reader.'], ['Organisation', 'My paragraphs are clear and linked.'], ['Language', 'I used a range of words and grammar with few mistakes.']];
  function writing(P) {
    const d = draft(P.id), t = P.tasks[d.part] || P.tasks[0], ti = P.tasks.indexOf(t), txt = d.ans[t.id] || '', sc = (d.self || {})[t.id] || {}, ticks = (d.ticks || {})[t.id] || {}, tot = CRIT.reduce((a, _, i) => a + (+sc[i] || 0), 0);
    return `${crumb(P.title)}<h2 class="page-t">✍️ ${P.title}</h2>${P.note ? `<p class="notice">${P.note}</p>` : ''}
      <div class="test-bar"><span>Your writing is saved on this device as you type.</span><span class="timer" id="exTimer">${cur.end ? '⏱️' : `<button type="button" class="btn sm" data-x="timer">⏱️ Start ${P.minutes}-minute timer</button>`}</span></div>
      <div class="ptabs">${P.tasks.map((x, k) => `<button type="button" class="${k === ti ? 'on' : ''}" data-x="part" data-i="${k}">${x.title}<small>${words(d.ans[x.id] || '')} words</small></button>`).join('')}</div>
      <div class="extext task">${t.prompt}</div>
      <label class="wlabel">Your answer <span class="wcount" id="wc">${wc(t, txt)}</span><textarea id="wtext" rows="14" data-w="${t.id}" placeholder="Plan for a few minutes, and then write here.">${esc(txt)}</textarea></label>
      <div class="card"><h3>Check before you stop</h3>${t.tips.map((x, i) => `<label class="check"><input type="checkbox" data-tick="${i}" ${ticks[i] ? 'checked' : ''}> ${x}</label>`).join('')}
        <h3>Give yourself a mark</h3><p class="fine">Use 0 to 5 for each line, then ask a teacher to mark it too. The app cannot mark writing.</p>${CRIT.map(([a, b], i) => `<label class="self"><span><b>${a}</b><br><small>${b}</small></span><select data-self="${i}"><option value="">–</option>${[0, 1, 2, 3, 4, 5].map((n) => `<option ${String(sc[i]) === String(n) ? 'selected' : ''}>${n}</option>`).join('')}</select></label>`).join('')}<p><b>My mark: <span id="selfT">${tot}</span> / 20</b></p></div>
      <div class="actions-row"><button type="button" class="btn primary" data-x="finishw">✔ I have finished this task</button><button type="button" class="btn" data-x="printw">🖨️ Print my answer</button></div>
      <details class="card" ${words(txt) < 30 ? '' : ''}><summary><b>👀 ${t.modelTitle || 'Model answer'}</b> (try it yourself first)</summary><div class="model">${t.model.split('\n').map((x) => `<p>${esc(x)}</p>`).join('')}</div><p class="fine">${words(t.model)} words. This is one good answer. Yours can be different.</p></details>`;
  }
  const wc = (t, x) => { const n = words(x), ok = n >= t.min && n <= t.max; return `${n} words · target: ${t.len.toLowerCase()} ${n ? (ok ? '✅' : n < t.min ? '(keep going)' : '(a little long)') : ''}`; };

  // ---------- speaking ----------
  const RUB = [['Grammar', 'I used different structures with good control.'], ['Vocabulary', 'I used suitable and varied words.'], ['Communicative competence', 'I was clear, my ideas were linked and I answered my partner.'], ['Overall performance', 'I spoke with confidence and little hesitation.']];
  const PH = [['Starting', ['Shall we start with …?', 'What do you think about …?']], ['Agreeing', ['That’s a good point.', 'I couldn’t agree more.']], ['Disagreeing politely', ['I see what you mean, but …', 'I’m not sure I agree, because …']], ['Deciding', ['So, shall we choose …?', 'All things considered, I think …']]];
  function speaking(P) {
    const d = draft(P.id), k = Math.min(3, d.part || 0), sc = d.self || {}, tot = RUB.reduce((a, _, i) => a + (+sc[i] || 0), 0), listen = (t) => (voiceOk() ? `<button type="button" class="say" data-say="${esc(t)}" aria-label="Listen">🔊</button>` : '');
    const sample = (t) => `<details class="sample"><summary>💬 Sample answer</summary><p>${esc(t)} ${listen(t)}</p></details>`;
    const timer = (id, secs, label) => `<div class="tbox"><button type="button" class="btn" data-x="count" data-id="${id}" data-s="${secs}">${label}</button><b class="tnum" id="${id}">${mmss(secs)}</b></div>`;
    const T = P.talk, body = [
      () => `<p class="exinstr"><b>Part 1. Interview.</b> Listen to each question and answer in two or three sentences. Give a reason or an example.</p>${P.interview.map(([q, a], i) => `<div class="exq"><div class="exqt"><b class="qno">${i + 1}.</b> ${q} ${listen(q)}</div>${sample(a)}</div>`).join('')}`,
      () => `<p class="exinstr"><b>Part 2. Individual talk.</b> Look at the card and prepare, and then talk for about one minute. In the test, each candidate gets a different card.</p>${P.cards.map((c, i) => `<div class="exq cue"><small>${c.who}</small><h3>${c.topic}</h3><p>You should say:</p><ul>${c.points.map((x) => `<li>${x}</li>`).join('')}</ul><div class="trow">${timer('pr' + i, 20, '🧠 Prepare')}${timer('tk' + i, 60, '🗣️ Talk')}</div>${sample(c.sample)}</div>`).join('')}<p class="fine">The preparation time here is 20 seconds. Some sources say 1 minute, so check with your teacher.</p>`,
      () => `<p class="exinstr"><b>Part 3. Discussion.</b> Talk with a partner about every idea, and then make a decision together. No partner? Play both people.</p><div class="mind"><div class="mind-c">${T.q}</div><div class="mind-i">${T.ideas.map((x) => `<span>${x}</span>`).join('')}</div></div><div class="nbox tip"><div class="nbox-t">🤝 Now decide</div>${T.decide}</div><div class="trow">${timer('t3', 180, '🗣️ Discuss for 3 minutes')}</div><h3>Useful phrases</h3><div class="phr">${PH.map(([a, b]) => `<div><b>${a}</b>${b.map((x) => `<p>${x} ${listen(x.replace('…', ''))}</p>`).join('')}</div>`).join('')}</div>
        <details class="card"><summary><b>💬 Sample discussion</b></summary>${voiceOk() ? `<p><button type="button" class="btn sm" data-x="playtalk">${playing === 'talk' ? '⏹️ Stop' : '▶️ Listen'}</button></p>` : ''}<div class="chat">${T.model.map(([w, t]) => `<div class="bub ${w === 'A' ? 'a' : 'b'}"><small>Candidate ${w}</small>${t}</div>`).join('')}</div></details>`,
      () => `<p class="exinstr"><b>How did I do?</b> Give yourself 0 to 6 for each line, or ask your partner or teacher.</p><div class="card">${RUB.map(([a, b], i) => `<label class="self"><span><b>${a}</b><br><small>${b}</small></span><select data-self="${i}"><option value="">–</option>${[0, 1, 2, 3, 4, 5, 6].map((n) => `<option ${String(sc[i]) === String(n) ? 'selected' : ''}>${n}</option>`).join('')}</select></label>`).join('')}<p><b>My mark: <span id="selfT">${tot}</span> / 24</b></p><button type="button" class="btn primary" data-x="finishs">✔ Save my mark</button></div>`,
    ][k];
    return `${crumb(P.title)}<h2 class="page-t">🎤 ${P.title}</h2><p class="lead">Theme: ${P.theme}. Speak out loud. The app does not record you.</p>
      <div class="ptabs">${['Part 1', 'Part 2', 'Part 3', 'My mark'].map((x, i) => `<button type="button" class="${i === k ? 'on' : ''}" data-x="part" data-i="${i}">${x}<small>${['Interview', 'Talk', 'Discussion', 'Check'][i]}</small></button>`).join('')}</div>${body()}
      <div class="actions-row between">${k ? `<button type="button" class="btn" data-x="part" data-i="${k - 1}">‹ Back</button>` : '<span></span>'}${k < 3 ? `<button type="button" class="btn primary" data-x="part" data-i="${k + 1}">Next ›</button>` : ''}</div>`;
  }

  const page = () => (cur.P.kind === 'writing' ? writing : cur.P.kind === 'speaking' ? speaking : paper)(cur.P);
  function redraw(top) { const b = $('#examBox'); if (!b || !cur) return; const y = window.scrollY; b.innerHTML = page(); if (cur.end && !cur.done) runTimer(); window.scrollTo(0, top ? 0 : y); }
  function runTimer() {
    clearInterval(tick);
    const f = () => { const el = $('#exTimer'), left = Math.round((cur.end - Date.now()) / 1000); if (!el) return; if (left <= 0) { cur.end = 0; clearInterval(tick); ctx.toast('⏰ Time is up!'); if (cur.P.parts) submit(); else el.textContent = '⏰ Time is up'; return; } el.textContent = '⏱️ ' + mmss(left); el.classList.toggle('warn', left < 300); };
    f(); tick = setInterval(f, 1000);
  }
  function count(b) {
    const el = document.getElementById(b.dataset.id); let left = +b.dataset.s; if (b._t) { clearInterval(b._t); b._t = null; el.textContent = mmss(left); b.classList.remove('primary'); return; }
    b.classList.add('primary'); el.textContent = mmss(left);
    b._t = setInterval(() => { left--; if (!b.isConnected) { clearInterval(b._t); return; } el.textContent = mmss(Math.max(0, left)); if (left <= 0) { clearInterval(b._t); b._t = null; b.classList.remove('primary'); el.textContent = 'Stop!'; window.SFX && SFX.correct(); } }, 1000);
  }
  function finish(P, score, max, note) { const p = E(), o = p.exams[P.id] || { best: 0, n: 0 }; const first = !p.exams[P.id]; p.exams[P.id] = { best: Math.max(o.best, score), max, n: o.n + 1, last: score, date: Date.now(), self: true }; if (first) p.xp += 30; ctx.save(); ctx.toast(note); }

  document.addEventListener('click', async (e) => {
    const b = e.target.closest('#examBox [data-x]'); if (!b || !cur) return; const P = cur.P, d = draft(P.id), x = b.dataset.x;
    if (x === 'part') { stopTimersOnly(); d.part = +b.dataset.i; ctx.save(); redraw(true); }
    else if (x === 'pick') { const it = P.parts[+b.dataset.k.split('-')[0]].items[+b.dataset.k.split('-')[1]]; d.ans[b.dataset.k] = it.o[+b.dataset.i]; ctx.save(); mark(b); }
    else if (x === 'letter') { d.ans[b.dataset.k] = d.ans[b.dataset.k] === b.dataset.v ? '' : b.dataset.v; ctx.save(); mark(b, !d.ans[b.dataset.k]); }
    else if (x === 'timer') { cur.end = Date.now() + P.minutes * 60000; redraw(); }
    else if (x === 'submit') { const left = items(P).filter((y) => !d.ans[y.key]).length; if (!left || (await ctx.ask(`${left} question${left > 1 ? 's are' : ' is'} not answered. Submit anyway?`, 'Submit', 'Keep going'))) submit(); }
    else if (x === 'restart') { E().drafts[P.id] = { ans: {}, part: 0, plays: {} }; cur = { P, done: false }; ctx.save(); redraw(true); }
    else if (x === 'stopaudio') { playing = null; SAY.stop(); redraw(); }
    else if (x === 'play') { const k = b.dataset.k, s = k[0] === 'p' ? P.parts[+k.slice(1)].say : P.parts[+k.split('-')[0]].items[+k.split('-')[1]].say; playing = k; if (!cur.done) { d.plays[k] = (d.plays[k] || 0) + 1; ctx.save(); }
      const c = cur; if (!SAY.script(s, (ok) => { if (playing === k) playing = null; if (!ok && !c.done) { d.plays[k] = Math.max(0, d.plays[k] - 1); ctx.save(); } if (cur === c) redraw(); })) { playing = null; ctx.toast('🔇 This device has no English voice.'); } redraw(); }
    else if (x === 'playtalk') { if (playing === 'talk') { playing = null; SAY.stop(); b.textContent = '▶️ Listen'; } else { playing = 'talk'; b.textContent = '⏹️ Stop'; SAY.script(P.talk.model, () => { playing = null; if (b.isConnected) b.textContent = '▶️ Listen'; }); } }
    else if (x === 'count') count(b);
    else if (x === 'finishw') { const t = P.tasks[d.part], n = words(d.ans[t.id] || ''); if (n < 20) { ctx.toast('Write your answer first.'); return; } const all = P.tasks.map((y) => CRIT.reduce((a, _, i) => a + (+((d.self || {})[y.id] || {})[i] || 0), 0)); finish(P, all.reduce((a, c) => a + c, 0), P.tasks.length * 20, '✅ Saved. Now compare it with the model answer.'); }
    else if (x === 'finishs') finish(P, RUB.reduce((a, _, i) => a + (+(d.self || {})[i] || 0), 0), 24, '✅ Your mark is saved.');
    else if (x === 'printw') { const t = P.tasks[d.part]; ctx.print(`<div class="ph"><h1>${P.title}</h1><div class="ph-sub">${t.title} · ${esc(ctx.p.name)}</div></div>${t.prompt}<div class="pwrite">${esc(d.ans[t.id] || '').split('\n').map((l) => `<p>${l || '&nbsp;'}</p>`).join('')}</div><p>${words(d.ans[t.id] || '')} words</p><h3>Teacher’s comments</h3><p>Content ___ / 5 &nbsp; Communicative achievement ___ / 5 &nbsp; Organisation ___ / 5 &nbsp; Language ___ / 5</p>`, `${P.title} ${t.title}`); }
  });
  function stopTimersOnly() { if (playing) { playing = null; window.SAY && SAY.stop(); } }
  function mark(b, off) { b.parentElement.querySelectorAll('button').forEach((y) => { y.classList.remove('sel'); y.setAttribute('aria-pressed', 'false'); }); if (!off) { b.classList.add('sel'); b.setAttribute('aria-pressed', 'true'); } counts(); }
  function counts() { const d = draft(cur.P.id), all = items(cur.P), s = $('#examBox .test-bar span'); if (s) s.textContent = `${all.filter((x) => d.ans[x.key]).length}/${all.length} answered`; document.querySelectorAll('#examBox .ptabs button').forEach((b, k) => { const a = all.filter((y) => y.pi === k), c = a.filter((y) => d.ans[y.key]).length; $('small', b).textContent = c === a.length ? '✔' : `${c}/${a.length}`; }); }
  let later;
  document.addEventListener('input', (e) => {
    if (!cur || !e.target.closest('#examBox')) return; const d = draft(cur.P.id), x = e.target.dataset;
    if (x.in) { d.ans[x.in] = e.target.value; counts(); } else if (x.w) { d.ans[x.w] = e.target.value; const t = cur.P.tasks[d.part]; $('#wc').textContent = wc(t, e.target.value); const s = $('#examBox .ptabs .on small'); if (s) s.textContent = words(e.target.value) + ' words'; } else return;
    clearTimeout(later); later = setTimeout(() => ctx.save(), 600);
  });
  document.addEventListener('change', (e) => {
    if (!cur || !e.target.closest('#examBox')) return; const d = draft(cur.P.id), x = e.target.dataset, w = cur.P.kind === 'writing', id = w && cur.P.tasks[d.part].id;
    if (x.self !== undefined) { d.self = d.self || {}; const o = w ? (d.self[id] = d.self[id] || {}) : d.self; o[x.self] = e.target.value; $('#selfT').textContent = Object.values(o).reduce((a, c) => a + (+c || 0), 0); ctx.save(); }
    if (x.tick !== undefined) { d.ticks = d.ticks || {}; (d.ticks[id] = d.ticks[id] || {})[x.tick] = e.target.checked; ctx.save(); }
  });
  window.addEventListener('sayready', () => { if (cur && cur.P.kind === 'listening' && $('#examBox') && !playing) redraw(); });

  window.EXAM = {
    view(parts, params, c) { ctx = c; const P = parts[0] && find(parts[0]); if (!P) { cur = null; return `<div id="examBox">${hub(params)}</div>`; } const d = draft(P.id); if (P.kind !== 'speaking' && P.kind !== 'writing' && d.part >= P.parts.length) d.part = 0; cur = { P, done: !!d.done }; return `<div id="examBox">${page()}</div>`; },
    leave() { stopAll(); if (cur) { clearTimeout(later); cur = null; if (ctx.save) ctx.save(); } },
    KIND, find, pct,
  };
})();
