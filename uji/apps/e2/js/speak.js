/* EnglishMagik Speak: how to pronounce (sound chart, word practice) and how to talk (role-play conversations).
   Recordings stay in the memory of this page. They are never saved or sent, and they are gone when the child leaves the page. */
(function () {
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const $ = (s, el = document) => el.querySelector(s);
  const NAV = '#/speak';
  let ctx = {}, talk = null, micOff = !!window.claude || !(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder), micMsg = window.claude ? '🗣️ Listen, then say it out loud. Recording your own voice works only in the website version.' : micOff ? 'This device or browser cannot record here. You can still listen and repeat.' : '';

  // ---------- recording ----------
  let rec = null, token = 0; const clips = new Map();
  function clearClips() { token++; stopRec(true); clips.forEach((c) => { c.audio && c.audio.pause(); URL.revokeObjectURL(c.url); }); clips.clear(); }
  function stopRec(drop) { if (!rec) return; const r = rec; rec = null; clearTimeout(r.timer); r.drop = drop; try { r.mr.stop(); } catch { /* */ } r.stream.getTracks().forEach((t) => t.stop()); }
  async function record(btn) {
    const key = btn.dataset.rec;
    if (rec) { stopRec(); return; }
    window.SAY && SAY.stop(); const my = ++token; let stream;
    btn.disabled = true;
    try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch (e) {
      btn.disabled = false; if (my !== token) return;
      micOff = true; micMsg = e && e.name === 'NotFoundError' ? 'No microphone was found. You can still listen and repeat.' : 'The microphone is off or blocked here. You can still listen and repeat.';
      document.querySelectorAll('[data-rec]').forEach((b) => b.remove()); document.querySelectorAll('.micnote').forEach((n) => (n.textContent = micMsg)); return;
    }
    btn.disabled = false;
    if (my !== token || !document.body.contains(btn)) { stream.getTracks().forEach((t) => t.stop()); return; }
    const parts = [], mr = new MediaRecorder(stream), r = { mr, stream, drop: false };
    mr.ondataavailable = (e) => e.data.size && parts.push(e.data);
    mr.onstop = () => {
      stream.getTracks().forEach((t) => t.stop()); if (rec === r) rec = null;
      if (btn.isConnected) { btn.classList.remove('live'); btn.innerHTML = '🎙️ Record again'; }
      if (r.drop || !parts.length || !btn.isConnected) return;
      const old = clips.get(key); if (old) URL.revokeObjectURL(old.url);
      clips.set(key, { url: URL.createObjectURL(new Blob(parts, { type: mr.mimeType })) });
      const box = btn.closest('.prac'), out = box && $('.mine', box);
      if (out) out.innerHTML = `<button type="button" class="btn sm" data-play="${esc(key)}">▶️ My voice</button><button type="button" class="btn sm" data-both="${esc(key)}">👂 Compare</button><span class="fine">Do they sound the same? Try again if you like.</span>`;
    };
    rec = r; mr.start(); r.timer = setTimeout(() => stopRec(), 15000);
    btn.classList.add('live'); btn.innerHTML = '⏹️ Stop';
  }
  function play(key, then) { const c = clips.get(key); if (!c) return; if (c.audio) c.audio.pause(); c.audio = new Audio(c.url); c.audio.onended = () => then && then(); c.audio.play().catch(() => {}); }

  // ---------- shared pieces ----------
  const say = (text, rate) => { if (!window.SAY || !SAY.ok || !SAY.speak(text, rate)) ctx.toast('🔇 This device has no English voice.'); };
  const beatsHtml = (text) => PRON.beats(text).map((w) => `<span class="bw">${w.map((b) => `<span class="bt ${b.strong && w.length > 1 ? 'strong' : ''}">${esc(b.t)}</span>`).join('')}</span>`).join(' ');
  const count = (text) => { const n = PRON.beats(text).flat().length; return `${'👏'.repeat(Math.min(n, 8))} ${n} ${n === 1 ? 'beat' : 'beats'}`; };
  const voiceNote = () => (window.SAY && SAY.ok ? '' : '<div class="notice vnote">🔇 This device has no English voice, so the listen buttons do not work. Read the tips and say the words with a teacher or a friend. On Android you can add an English voice in Settings, under Text-to-speech.</div>');
  const micNote = () => `<p class="fine micnote">${micOff ? micMsg : '🎙️ Your voice stays on this page. It is not saved or sent, and it is gone when you leave.'}</p>`;
  function practice(text, { word = false, plain = false } = {}) {
    return `<div class="prac"><div class="ptext">${word ? beatsHtml(text) : esc(text)}</div>${word ? `<div class="fine">${count(text)}</div>` : ''}
      <div class="pbtns"><button type="button" class="btn sm primary" data-sp="${esc(text)}">🔊 Listen</button><button type="button" class="btn sm" data-sp="${esc(text)}" data-slow="1">🐢 Slow</button>${micOff || plain ? '' : `<button type="button" class="btn sm rec" data-rec="${esc(text)}">🎙️ Record</button>`}</div><div class="mine"></div></div>`;
  }
  // simple mouth pictures
  const MOUTH = { a: 'open', ar: 'open', igh: 'open', ou: 'open', u: 'relax', e: 'relax', ir: 'relax', air: 'relax', h: 'relax', i: 'smile', ee: 'smile', ai: 'smile', s: 'teeth', z: 'teeth', s2: 'teeth', o: 'round', or: 'round', oi: 'round', oa: 'round', oo: 'kiss', oo2: 'kiss', w: 'kiss', sh: 'kiss', ch: 'kiss', j: 'kiss', th1: 'tongue', th2: 'tongue', f: 'bite', v: 'bite', l: 'up', r: 'relax', ng: 'relax' };
  function mouth(id) {
    const k = MOUTH[id]; if (!k) return '';
    const D = { open: [40, 32], relax: [36, 18], smile: [52, 12], teeth: [46, 13], round: [27, 27], kiss: [16, 15], tongue: [42, 17], bite: [42, 13], up: [40, 24] }[k], [x, y] = D, c = 'cx="70" cy="50"';
    let inner = `<ellipse ${c} rx="${x}" ry="${y}" fill="#5b1f2b"/>`;
    if (k !== 'kiss' && k !== 'round') inner += `<rect x="${70 - x * 0.72}" y="${50 - y}" width="${x * 1.44}" height="${Math.min(9, y * 0.7)}" rx="3" fill="#fff"/>`;
    if (k === 'teeth') inner += `<rect x="${70 - x * 0.72}" y="50" width="${x * 1.44}" height="9" rx="3" fill="#fff"/>`;
    if (k === 'tongue') inner += '<ellipse cx="70" cy="53" rx="22" ry="12" fill="#ff8fa3"/>';
    if (k === 'up') inner += '<path d="M50 72 Q56 38 70 36 Q84 38 90 72Z" fill="#ff8fa3"/>';
    if (k === 'open') inner += '<ellipse cx="70" cy="72" rx="24" ry="9" fill="#ff8fa3"/>';
    return `<svg class="mouth" viewBox="0 0 140 100" role="img" aria-label="Mouth shape"><ellipse ${c} rx="${x + 9}" ry="${y + 9}" fill="#e8677d"/>${inner}${k === 'bite' ? '<path d="M24 57 Q70 78 116 57 Q104 47 70 53 Q36 47 24 57Z" fill="#e8677d"/>' : ''}</svg>`;
  }

  // ---------- pages ----------
  const crumb = (list) => `<div class="crumbs">${list.map(([h, t]) => (h ? `<a href="${h}">${t}</a>` : t)).join(' › ')}</div>`;
  function hub() {
    const done = Object.keys(ctx.p.talks || {}).length;
    return `<h2 class="page-t">🗣️ Speak</h2><p class="lead">Say English clearly, hold a conversation and get ready for the speaking test.</p>${voiceNote()}
      <section class="units speakhub">
        <a class="unit" href="${NAV}/sounds" style="--uc:#2f7de1"><span class="uicon">👄</span><span class="utitle">How to pronounce</span><span class="umeta">${PRON.SOUNDS.length} lessons: word stress, linking, polite tone and every important sound</span></a>
        <a class="unit" href="${NAV}/talk?t=${ctx.p.tahun}" style="--uc:#36b37e"><span class="uicon">💬</span><span class="utitle">How to talk</span><span class="umeta">${TALKS.length} everyday conversations. You take one of the parts. ${done} done</span></a>
        <a class="unit" href="#/exam?k=speaking" style="--uc:#c2347a"><span class="uicon">🎤</span><span class="utitle">SPM Speaking test</span><span class="umeta">Interview, long turn and discussion, with timers and sample answers</span></a>
        <a class="unit" href="#/dictionary" style="--uc:#ffab00"><span class="uicon">📖</span><span class="utitle">Say any word</span><span class="umeta">Find a word in the dictionary, then tap “Practise saying it”</span></a>
      </section>${micNote()}`;
  }
  const GROUPS = { fluent: 'Speak like a confident speaker', short: 'Short vowel sounds', long: 'Long vowel sounds', tricky: 'Tricky consonants', word: 'Whole words and sentences' };
  function sounds() {
    return `${crumb([[NAV, 'Speak'], ['', 'How to pronounce']])}<h2 class="page-t">👄 How to pronounce</h2><p class="lead">Start with the first group for longer words and sentences. Go to the sounds when one of them is difficult for you.</p>${voiceNote()}
      ${Object.entries(GROUPS).map(([g, t]) => `<h3 class="sec">${t}</h3><div class="soundgrid">${PRON.SOUNDS.filter((s) => s.group === g).map((s) => `<a href="${NAV}/sounds/${s.id}"><b>${s.title}</b><small>${s.words.slice(0, 2).join(s.words[0].includes(',') ? ' · ' : ', ')}</small></a>`).join('')}</div>`).join('')}`;
  }
  function sound(id) {
    const i = PRON.SOUNDS.findIndex((s) => s.id === id), s = PRON.SOUNDS[i]; if (!s) return sounds(); const next = PRON.SOUNDS[i + 1];
    return `${crumb([[NAV, 'Speak'], [`${NAV}/sounds`, 'How to pronounce'], ['', s.title]])}<h2 class="page-t">${s.title}</h2>${voiceNote()}
      <div class="card soundhow">${mouth(id)}<div><h3>How to make it</h3><p>${s.how}</p></div></div>
      <h3 class="sec">Say these words</h3><div class="pracgrid">${(id === 'ask' ? ['Are you ready?', 'Yes, I am.', 'Do you like it?', 'I like it.'] : s.words).map((w) => practice(w, { word: !w.includes(' ') })).join('')}</div>
      ${s.pair ? `<h3 class="sec">Hear the difference</h3><div class="card pairbox"><div class="pairrow">${s.pair.map((w) => `<button type="button" class="btn" data-sp="${esc(w)}">🔊 ${esc(w)}</button>`).join('')}</div>
        ${window.SAY && SAY.ok ? '<p>Now play the mystery word. Which one do you hear?</p><button type="button" class="btn primary" data-myst="play">❓ Play the mystery word</button><div class="gopts" id="mystOpts" hidden></div><div id="mystMsg" class="gmsg" aria-live="polite">Listen carefully!</div>' : '<p>Say both words to a friend. Can your friend hear which one you said?</p>'}</div>` : ''}
      <h3 class="sec">Say the sentence</h3>${practice(s.line)}${micNote()}
      <div class="actions-row">${next ? `<a class="btn primary" href="${NAV}/sounds/${next.id}">Next: ${next.title} ➜</a>` : ''}<a class="btn" href="${NAV}/sounds">All sounds</a></div>`;
  }
  function word(w) {
    const e = DICT.list.find((x) => x.w.toLowerCase() === w.toLowerCase()); if (!e) return hub();
    return `${crumb([[NAV, 'Speak'], ['#/dictionary?q=' + encodeURIComponent(e.w), 'Dictionary'], ['', esc(e.w)]])}<h2 class="page-t">${e.pic || '🗣️'} ${esc(e.w)}</h2>${voiceNote()}
      ${practice(e.w, { word: true })}<div class="card"><h3>How to say it</h3><ul class="tiplist">${PRON.tips(e.w).map((t) => `<li>${esc(t)}</li>`).join('')}</ul></div>
      <h3 class="sec">Say it in a sentence</h3>${practice(e.ex)}${micNote()}`;
  }
  function talkList(t) {
    const d = ctx.p.talks || {};
    return `${crumb([[NAV, 'Speak'], ['', 'How to talk']])}<h2 class="page-t">💬 How to talk</h2><p class="lead">Choose a conversation. You are one person, and EnglishMagik is the other person.</p>${voiceNote()}${ctx.tabs(t, `${NAV}/talk?t=`)}
      <section class="units">${TALKS.filter((x) => x.year === t).map((x) => `<a class="unit" href="${NAV}/talk/${x.id}" style="--uc:#36b37e"><span class="uicon">${x.icon}</span><span class="utitle">${x.title}</span><span class="umeta">${x.who.join(' and ')}</span><span class="umeta">${d[x.id] ? `✅ Done ${d[x.id]} ${d[x.id] === 1 ? 'time' : 'times'}` : 'Not tried yet'}</span></a>`).join('')}</section>`;
  }
  function talkIntro(x) {
    return `${crumb([[NAV, 'Speak'], [`${NAV}/talk?t=${x.year}`, 'How to talk'], ['', x.title]])}<h2 class="page-t">${x.icon} ${x.title}</h2>${voiceNote()}
      <div class="card"><h3>Who do you want to be?</h3><div class="actions-row">${x.who.map((w, i) => `<button type="button" class="btn primary" data-role="${i}">🙂 ${w}</button>`).join('')}<button type="button" class="btn" data-role="-1">👂 Just listen or read</button></div>
        <label class="check"><input type="checkbox" id="coverMe"> Cover my words (harder)</label>${micNote()}</div>
      <h3 class="sec">Useful phrases</h3><div class="pracgrid">${x.phrases.map((p) => practice(p, { plain: true })).join('')}</div>`;
  }
  function talkPlay() {
    const { x, me, i, cover } = talk, n = x.lines.length;
    if (i >= n) return `<div class="result"><div class="uicon big">🎉</div><h2>${me < 0 ? 'The end' : 'Well done! You had a conversation in English.'}</h2>${me < 0 ? '' : '<p>+20 ⭐</p>'}<div class="actions-row center">${me < 0 ? '' : `<button type="button" class="btn primary" data-role="${1 - me}">🔄 Now be ${x.who[1 - me]}</button>`}<button type="button" class="btn" data-role="${me}">🔁 Again</button><a class="btn" href="${NAV}/talk?t=${x.year}">💬 More conversations</a></div></div>`;
    return `${crumb([[`${NAV}/talk?t=${x.year}`, '‹ How to talk'], ['', x.title]])}<div class="progress"><i style="width:${(i / n) * 100}%"></i></div><div class="chat">${x.lines.slice(0, i + 1).map((l, k) => {
      const w = k % 2, mine = w === me, now = k === i;
      return `<div class="bub ${w ? 'b' : 'a'} ${now ? 'now' : ''}"><small>${x.who[w]}${mine ? ' (you)' : ''}</small>${now && mine ? `<div class="turn">Your turn! Say:</div>${cover && !talk.peek ? `<div class="ptext covered">${esc(l.replace(/[A-Za-z’]+/g, (m) => m[0] + '·'.repeat(Math.max(0, m.length - 1))))}</div><button type="button" class="btn sm" data-peek="1">👀 Show my words</button>` : practice(l)}` : esc(l)}${now && !mine && SAY.ok ? ` <button type="button" class="say" data-sp="${esc(l)}" aria-label="Listen">🔊</button>` : ''}</div>`;
    }).join('')}</div>${me >= 0 && i % 2 === me ? micNote() : ''}<div class="actions-row center"><button type="button" class="btn primary big" data-nextline="1">${me >= 0 && i % 2 === me ? 'I said it ✔' : i + 1 < n ? 'Next ➜' : 'Finish 🏁'}</button></div>`;
  }
  function drawTalk() {
    clearClips(); window.SAY && SAY.stop(); const box = $('#speakBox'); if (!box || !talk) return; box.innerHTML = talkPlay();
    const { x, me, i } = talk; if (i >= x.lines.length) { box.scrollIntoView({ block: 'start' }); return; }
    const now = $('.bub.now', box); now && now.scrollIntoView({ block: 'center', behavior: 'smooth' });
    if (i % 2 !== me && SAY.ok) { const t = talk; SAY.speak(x.lines[i], 0.85, (ok) => { if (ok && talk === t && t.i === i && $('#speakBox')) setTimeout(() => { if (talk === t && t.i === i && $('#speakBox .chat')) next(); }, me < 0 ? 500 : 250); }); }
  }
  function next() { talk.i++; talk.peek = false; if (talk.i >= talk.x.lines.length && talk.me >= 0) ctx.done(talk.x.id); drawTalk(); }

  let myst = '';
  document.addEventListener('click', (e) => {
    const b = e.target.closest('#speakBox button, .dcard [data-sp]'); if (!b) return; const d = b.dataset;
    if (d.sp !== undefined) { if (rec) stopRec(); say(d.sp, d.slow ? 0.55 : 0.85); }
    else if (d.rec !== undefined) record(b);
    else if (d.play !== undefined) { window.SAY && SAY.stop(); play(d.play); }
    else if (d.both !== undefined) { const mine = () => play(d.both); if (!(window.SAY && SAY.ok && SAY.speak(d.both, 0.85, mine))) mine(); }
    else if (d.role !== undefined) { const c = $('#coverMe'); talk = { x: talk.x, me: +d.role, i: 0, cover: c ? c.checked : talk.cover, peek: false }; drawTalk(); }
    else if (d.nextline) next();
    else if (d.peek) { talk.peek = true; const y = window.scrollY; clearClips(); $('#speakBox').innerHTML = talkPlay(); window.scrollTo(0, y); }
    else if (d.myst === 'play') {
      const s = PRON.SOUNDS.find((x) => location.hash.endsWith('/' + x.id)), o = $('#mystOpts'); if (!myst) myst = s.pair[Math.floor(Math.random() * 2)];
      say(myst, 0.8); o.hidden = false; o.innerHTML = s.pair.map((w) => `<button type="button" class="gopt" data-myst="${esc(w)}">${esc(w)}</button>`).join('');
    } else if (d.myst) {
      const ok = d.myst === myst, m = $('#mystMsg'); document.querySelectorAll('#mystOpts button').forEach((x) => { x.disabled = true; x.classList.add(x.dataset.myst === myst ? 'right' : x === b ? 'wrong' : 'dim'); });
      window.SFX && (ok ? SFX.correct() : SFX.wrong()); m.className = 'gmsg ' + (ok ? 'ok' : 'bad'); m.innerHTML = ok ? `✅ Yes, the word was <b>${esc(myst)}</b>. Play another one!` : `💡 The word was <b>${esc(myst)}</b>. Listen to both words again.`; myst = '';
    }
  });
  window.addEventListener('sayfail', (e) => ctx.toast && ctx.toast(e.detail === 'rate_limited' ? '⏳ The voice needs a short rest. Try again soon.' : '🔇 The voice is not available right now.'));
  window.addEventListener('sayready', () => { if (window.SAY.ok && $('.vnote') && $('#speakBox') && !rec && !clips.size && !$('#speakBox .chat')) ctx.redraw(); });

  window.SPEAK = {
    view(parts, params, c) {
      ctx = c; myst = ''; const [a, b] = parts; let h;
      if (a === 'sounds') h = b ? sound(b) : sounds();
      else if (a === 'word') h = word(decodeURIComponent(b || ''));
      else if (a === 'talk') { const x = TALKS.find((y) => y.id === b); if (x) { talk = { x, me: -1, i: 0 }; h = talkIntro(x); } else h = talkList(Math.min(5, Math.max(1, +(params.get('t') || c.p.tahun)))); } else h = hub();
      return `<div id="speakBox">${h}</div>`;
    },
    leave() { clearClips(); talk = null; }, beatsHtml, count,
  };
})();
