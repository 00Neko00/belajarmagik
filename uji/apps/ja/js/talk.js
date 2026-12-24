/* Saying it aloud: sound guide (#sebut), word-by-word practice (#sebut-<topic>) and conversations with a part to play (#bual-<name>).
   Recordings live only in this page's memory. They are never saved or sent, and are dropped when the word or screen changes. */
window.TALK = (() => {
  const L = (a, b) => window.L(a, b), K = window.KANA, Z = window.SOUNDS, C = window.COURSE, { TALKS } = window.DATA, { ja, rj, tr, voiceOf } = window.SHOW;
  const $ = (s) => document.querySelector(s), SLOW = 0.45;
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  let ctx = null, d = null, g = null, timers = [], spoken = '';

  // ---------- listening ----------
  const speakBtns = (text) => `<button type="button" class="btn" data-say="${esc(text)}">🔊 ${L('Biasa', 'Normal')}</button><button type="button" class="btn" data-say="${esc(text)}" data-rate="${SLOW}">🐢 ${L('Perlahan', 'Slow')}</button>`;
  const mini = (text) => `<button type="button" class="say" data-say="${esc(text)}" aria-label="${L('Dengar', 'Listen')}">🔊</button><button type="button" class="say" data-say="${esc(text)}" data-rate="${SLOW}" aria-label="${L('Dengar perlahan', 'Listen slowly')}">🐢</button>`;
  function voiceNote() {
    const src = SAY.source('ja');
    return src === 'device' ? '' : `<div class="vnote">${src === 'claude'
      ? L('🔈 Peranti ini tiada suara Jepun, jadi suara Claude digunakan. Bunyinya mungkin kurang tepat berbanding orang Jepun sebenar.', '🔈 This device has no Japanese voice, so Claude’s voice is used. It may be less exact than a real Japanese speaker.')
      : L('🔇 Peranti ini tiada suara Jepun, jadi butang 🔊 tidak berbunyi. Ikut rentak dan ejaan bunyi di bawah. Ibu bapa boleh menambah suara Jepun dalam tetapan peranti, di bahagian Teks kepada pertuturan.', '🔇 This device has no Japanese voice, so the 🔊 buttons are silent. Follow the beats and sound spelling instead. A parent can add a Japanese voice in the device settings, under Text-to-speech.')}</div>`;
  }
  const note = () => `<div id="vnote">${voiceNote()}</div>`;
  document.addEventListener('voicechange', () => { const n = $('#vnote'); if (n) n.innerHTML = voiceNote(); });

  // ---------- beats ----------
  const beatRow = (jp) => `<div class="beats" id="beats">${Z.beats(jp).map((w) => `<span class="bw">${w.map((b) => `<span class="beat ${b.t} ${b.soft ? 'soft' : ''}"><b class="ja" lang="ja">${b.k}</b><small>${Z.spell(b)}</small></span>`).join('')}</span>`).join('')}</div>`;
  function runBeats() {
    clearTimers(); const all = [...document.querySelectorAll('#beats .beat')]; all.forEach((x) => x.classList.remove('on'));
    all.forEach((x, i) => timers.push(setTimeout(() => { all.forEach((y) => y.classList.toggle('on', y === x)); if (!x.classList.contains('stop')) SFX.tick(); }, i * 420)));
    timers.push(setTimeout(() => all.forEach((x) => x.classList.remove('on')), all.length * 420));
  }
  const clearTimers = () => { timers.forEach(clearTimeout); timers = []; };

  // ---------- recording (optional) ----------
  const REC = { state: 'idle', url: '', why: '', job: 0, mr: null, stream: null, timer: 0 };
  // pages opened inside Claude have no microphone, so recording shows up only on the real website
  const canRecord = () => !!(!window.claude && navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
  if (!canRecord()) REC.state = 'off';
  const recHtml = () => (REC.state === 'off'
    ? `<p class="fine">🎙️ ${REC.why === 'denied' ? L('Mikrofon tidak dibenarkan atau tidak tersedia di sini.', 'The microphone is not allowed or not available here.') : L('Rakaman suara tidak tersedia di sini.', 'Voice recording is not available here.')} ${L('Tidak mengapa! Dengar, kemudian sebut kuat-kuat tiga kali.', 'No problem! Listen, then say it out loud three times.')}</p>`
    : `<div class="actions-row center">${REC.state === 'rec' ? `<button type="button" class="btn primary live" data-act="rec-stop">⏹ ${L('Berhenti merakam', 'Stop recording')}</button>` : `<button type="button" class="btn" data-act="rec" ${REC.state === 'wait' ? 'disabled' : ''}>🎙️ ${REC.state === 'have' ? L('Rakam semula', 'Record again') : L('Rakam suara saya', 'Record my voice')}</button>`}${REC.state === 'have' ? `<button type="button" class="btn primary" data-act="rec-play">▶ ${L('Suara saya', 'My voice')}</button>` : ''}</div>
      <p class="fine">${REC.state === 'rec' ? L('🔴 Sedang merakam. Sebut sekarang!', '🔴 Recording. Say it now!') : REC.state === 'have' ? L('Dengar suara contoh, kemudian suara awak. Rentaknya sama?', 'Play the example, then your own voice. Do the beats match?') : L('Rakaman kekal pada peranti ini, tidak dihantar ke mana-mana dan dipadam apabila awak tukar perkataan.', 'Your recording stays on this device, is not sent anywhere, and is erased when you change the word.')}</p>`);
  const recBox = () => `<div class="recbox" id="recbox" aria-live="polite">${recHtml()}</div>`;
  const recShow = (s) => { REC.state = s; const b = $('#recbox'); if (b) b.innerHTML = recHtml(); };
  const closeMic = () => { clearTimeout(REC.timer); if (REC.stream) REC.stream.getTracks().forEach((t) => t.stop()); REC.stream = null; };
  function recDrop() { // forget everything recorded so far
    REC.job++; if (REC.mr && REC.mr.state !== 'inactive') { REC.mr.onstop = null; REC.mr.stop(); } REC.mr = null; closeMic();
    if (REC.audio) REC.audio.pause(); REC.audio = null; if (REC.url) URL.revokeObjectURL(REC.url); REC.url = ''; if (REC.state !== 'off') REC.state = 'idle';
  }
  async function recStart() {
    recDrop(); SAY.stop(); clearTimers(); const job = REC.job; recShow('wait');
    let stream;
    try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch (e) { if (job === REC.job) { REC.why = e && e.name === 'NotFoundError' ? 'none' : 'denied'; recShow('off'); } return; }
    if (job !== REC.job) { stream.getTracks().forEach((t) => t.stop()); return; } // the child moved on while the question was showing
    REC.stream = stream; const parts = [];
    try {
      const mr = (REC.mr = new MediaRecorder(stream));
      mr.ondataavailable = (e) => { if (e.data && e.data.size) parts.push(e.data); };
      mr.onstop = () => { closeMic(); if (job !== REC.job) return; if (!parts.length) { recShow('idle'); return; } REC.url = URL.createObjectURL(new Blob(parts, { type: mr.mimeType || 'audio/webm' })); recShow('have'); };
      mr.start(); recShow('rec'); REC.timer = setTimeout(recStop, 10000);
    } catch { closeMic(); REC.why = 'none'; recShow('off'); }
  }
  const recStop = () => { if (REC.mr && REC.mr.state !== 'inactive') REC.mr.stop(); };
  function recPlay() { SAY.stop(); if (REC.audio) REC.audio.pause(); REC.audio = new Audio(REC.url); REC.audio.play().catch(() => { /* the browser refused to play it */ }); }

  // ---------- sound guide ----------
  function sounds() {
    const ex = (e) => `<div class="sline"><div><span class="ja" lang="ja">${e[0]}</span><span class="rj">${e[1]}</span><small>${L(e[2], e[3])}</small></div><span class="two">${mini(e[4] || e[0])}</span></div>`;
    const tone = (x) => `<div class="tone"><div class="tl" lang="ja">${[...x[0]].map((c, i) => `<b class="ja ${x[2][i] ? 'hi' : ''}">${c}</b>`).join('')}</div><span class="rj">${x[1]}</span><small>${L(x[3], x[4])}</small>${mini(x[5])}</div>`;
    return ctx.shell(`<h2 class="page-t">🗣️ ${L('Cara menyebut', 'How to say it')}</h2><p class="lead">${L('Bahasa Jepun disebut mengikut rentak. Setiap kotak ialah satu tepukan, dan semua tepukan sama panjang.', 'Japanese is spoken to a beat. Every box is one clap, and all claps are the same length.')}</p>${note()}
      <section class="card">${beatRow('とうきょう')}<p class="ctr"><b>Tōkyō</b> = ${L('4 rentak', '4 beats')}</p><div class="actions-row center">${speakBtns('東京')}<button type="button" class="btn primary" data-act="beat">👏 ${L('Ikut rentak', 'Clap the beats')}</button></div></section>
      <h3 class="sec">${L('Lima vokal: tengok bentuk mulut', 'Five vowels: look at the mouth')}</h3><div class="vowels">${Z.VOWELS.map((v) => `<div class="vowel">${v[2]}<div><b class="ja" lang="ja">${v[0]}</b> <strong>${v[1]}</strong> ${mini(v[0])}<p>${L(v[3], v[4])}</p></div></div>`).join('')}</div>
      <h3 class="sec">${L('Bunyi istimewa', 'Special sounds')}</h3><div class="snds">${Z.LIST.map((s) => `<section class="card snd"><h3>${s.icon} ${L(s.t[0], s.t[1])}</h3><p class="ja sk" lang="ja">${s.kana}</p><p>${L(s.tip[0], s.tip[1])}</p><div class="slines">${s.ex.map(ex).join('')}</div></section>`).join('')}
        <section class="card snd"><h3>🎵 ${L('Nada tinggi dan rendah', 'High and low notes')}</h3><p>${L('Ada perkataan yang hurufnya sama tetapi nadanya berbeza. Huruf yang dinaikkan disebut dengan nada lebih tinggi. Ini nada Tokyo; tempat lain di Jepun mungkin berbeza.', 'Some words have the same letters but a different tune. Say the raised letter on a higher note. This is the Tokyo tune; other parts of Japan may differ.')}</p>${Z.PITCH.map((p) => `<div class="tones">${p.map(tone).join('')}</div>`).join('')}</section></div>
      <h3 class="sec">${L('Latih sebutan mengikut topik', 'Practise saying the words by topic')}</h3><div class="chips">${C.units.map((u) => `<a class="btn sm" href="#sebut-${u.id}">${(ctx.p.speak || {})[u.id] ? '✅ ' : ''}<span lang="ja">${u.icon}</span> ${u.title}</a>`).join('')}</div>`, '');
  }

  // ---------- say it: one word at a time ----------
  const items = (u) => (u.words.length ? u.words : u.sents);
  function drill(u) {
    if (!d || d.id !== u.id) d = { id: u.id, i: 0 };
    const list = items(u), x = list[d.i], text = voiceOf(x), tips = Z.inWord(x.jp).slice(0, 3);
    const top = `<div class="crumbs"><a href="#unit-${u.id}">‹ ${u.title}</a> · <a href="#sebut">${L('Cara menyebut', 'How to say it')}</a></div>`;
    if (d.done) return ctx.shell(`${top}<section class="card ctr"><div class="bigpic">🎤</div><h2><span lang="ja">よくできました！</span></h2><p>${L(`Awak sudah menyebut ${list.length} ${u.words.length ? 'perkataan' : 'ayat'}. +${d.xp} ⭐`, `You said ${list.length} ${u.words.length ? 'words' : 'sentences'}. +${d.xp} ⭐`)}</p><div class="actions-row center"><button class="btn" data-act="dr-again">🔁 ${L('Sekali lagi', 'Again')}</button><a class="btn primary" href="#bual">💬 ${L('Jom berbual', 'Let’s talk')}</a></div></section>`, '');
    return ctx.shell(`${top}<div class="pbar"><i style="width:${Math.round((d.i / list.length) * 100)}%"></i></div>${note()}
      <section class="card ctr drill"><p class="fine">${d.i + 1} / ${list.length}</p>${x.pic ? `<div class="bigpic sm">${x.pic}</div>` : ''}<div class="dja">${ja(x)}</div>${rj(x)}<p><b>${tr(x)}</b></p>${beatRow(x.jp)}
        <div class="actions-row center">${speakBtns(text)}<button type="button" class="btn" data-act="beat">👏 ${L('Rentak', 'Beats')}</button></div>${recBox()}</section>
      <div class="actions-row between"><button class="btn" data-act="dr-prev" ${d.i ? '' : 'disabled'}>‹ ${L('Sebelum', 'Back')}</button><button class="btn primary" data-act="dr-next">${d.i + 1 < list.length ? L('Seterusnya ➜', 'Next ➜') : L('Selesai ✓', 'Finish ✓')}</button></div>
      ${tips.map((s) => `<div class="nbox tip"><div class="nbox-t">${s.icon} ${L(s.t[0], s.t[1])}</div>${L(s.tip[0], s.tip[1])}</div>`).join('')}`, '');
  }

  // ---------- conversations ----------
  const list = () => ctx.shell(`<h2 class="page-t">💬 ${L('Jom berbual', 'Let’s talk')}</h2><p class="lead">${L('Pilih perbualan, kemudian pilih watak awak. Dengar, jawab kuat-kuat, dan tukar watak!', 'Pick a conversation, then pick your part. Listen, answer out loud, then swap parts!')}</p>
    <section class="units">${TALKS.map((t) => { const n = (ctx.p.talk || {})[t.id]; return `<a class="unit" href="#bual-${t.id}" style="--uc:#00a9c7"><span class="uicon">${t.pic}</span><span class="utitle">${L(t.ms, t.en)}</span><span class="umeta">${L(`${t.lines.length} baris`, `${t.lines.length} lines`)}${n ? ` · ✅ ×${n}` : ''}</span></a>`; }).join('')}</section>
    <p><a class="btn" href="#sebut">🗣️ ${L('Cara menyebut', 'How to say it')}</a></p>`, '');
  const who = (n) => `<span lang="ja">${n}</span> <span class="rj inl">${K.romaji(n)}</span>`;
  function play(t) {
    if (!g || g.id !== t.id) g = { id: t.id, role: null, i: 0, hide: false, peek: false };
    const names = [...new Set(t.lines.map((l) => l.who))], top = `<div class="crumbs"><a href="#bual">‹ ${L('Semua perbualan', 'All conversations')}</a></div><h2 class="page-t">${t.pic} ${L(t.ms, t.en)}</h2>`;
    if (g.role === null) return ctx.shell(`${top}${note()}<section class="card ctr"><h3>${L('Awak mahu jadi siapa?', 'Who do you want to be?')}</h3><div class="actions-row center">${names.map((n, i) => `<button class="btn primary big" data-act="role" data-i="${i}">${who(n)}</button>`).join('')}</div>
      <label class="check ctr"><input type="checkbox" id="hard" ${g.hide ? 'checked' : ''}> ${L('Cabaran: sembunyikan ayat Jepun saya', 'Challenge: hide my Japanese lines')}</label></section>`, '');
    const me = names[g.role], bubble = (l) => `<div class="${l.who === me ? 'b' : 'a'}"><small>${who(l.who)}</small>${ja(l)}${rj(l)}<em>${tr(l)}</em></div>`;
    if (g.i >= t.lines.length) return ctx.shell(`${top}<section class="card ctr"><div class="bigpic sm">🎉</div><h2><span lang="ja">じょうずですね！</span></h2><p>${L(`Awak sudah berbual dalam bahasa Jepun. +${g.xp} ⭐`, `You had a conversation in Japanese. +${g.xp} ⭐`)}</p><div class="actions-row center"><button class="btn primary" data-act="swap">🔄 ${L('Tukar watak', 'Swap parts')}</button><button class="btn" data-act="hardgo">🙈 ${L('Cuba tanpa melihat', 'Try without looking')}</button><a class="btn" href="#bual">💬 ${L('Perbualan lain', 'Another one')}</a></div></section><div class="dlg">${t.lines.map(bubble).join('')}</div>`, '');
    const l = t.lines[g.i], mine = l.who === me, hidden = mine && g.hide && !g.peek, text = voiceOf(l);
    return ctx.shell(`${top}<div class="pbar"><i style="width:${Math.round((g.i / t.lines.length) * 100)}%"></i></div>${note()}<div class="dlg">${t.lines.slice(0, g.i).map(bubble).join('')}</div>
      <section class="card ctr drill turn ${mine ? 'mine' : ''}" id="turn"><h3>${mine ? L('🎤 Giliran awak!', '🎤 Your turn!') : `👂 ${who(l.who)}`}</h3>
        ${hidden ? `<p class="qms">${tr(l)}</p><button class="btn" data-act="peek">👀 ${L('Tunjuk ayat', 'Show the line')}</button>` : `<div class="dja">${ja(l)}</div>${rj(l)}<p><b>${tr(l)}</b></p>${mine ? beatRow(l.jp) : ''}<div class="actions-row center">${speakBtns(text)}${mine ? `<button type="button" class="btn" data-act="beat">👏 ${L('Rentak', 'Beats')}</button>` : ''}</div>`}
        ${mine ? recBox() : ''}<div class="actions-row center"><button class="btn primary big" data-act="tk-next">${mine ? L('✓ Saya sudah sebut', '✓ I said it') : L('Teruskan ➜', 'Continue ➜')}</button></div></section>`, '');
  }

  // after a screen is drawn: read the other person's line, and keep the current turn in view
  function ready() {
    const t = $('#turn'); if (!t || !g) return;
    if (g.i) t.scrollIntoView({ block: 'nearest' });
    const key = `${g.id}/${g.role}/${g.i}`; if (t.classList.contains('mine') || spoken === key) return;
    spoken = key; const l = TALKS.find((x) => x.id === g.id).lines[g.i]; SAY.speak(voiceOf(l));
  }
  const fresh = (o) => { Object.assign(g, { i: 0, peek: false }, o); spoken = ''; };
  function act(a, b) {
    const redraw = () => { recDrop(); SAY.stop(); ctx.render(); };
    if (a === 'beat') runBeats(); else if (a === 'rec') recStart(); else if (a === 'rec-stop') recStop(); else if (a === 'rec-play') recPlay();
    else if (a === 'dr-prev') { d.i--; redraw(); }
    else if (a === 'dr-next') { const n = items(C.unit(d.id)).length; if (d.i + 1 < n) d.i++; else { d.done = true; d.xp = ctx.reward('speak', d.id); } redraw(); }
    else if (a === 'dr-again') { d = null; redraw(); }
    else if (a === 'role') { fresh({ role: +b.dataset.i, hide: $('#hard').checked }); redraw(); }
    else if (a === 'peek') { g.peek = true; ctx.keep(); }
    else if (a === 'tk-next') { g.i++; g.peek = false; if (g.i >= TALKS.find((t) => t.id === g.id).lines.length) g.xp = ctx.reward('talk', g.id); redraw(); }
    else if (a === 'swap') { fresh({ role: 1 - g.role }); redraw(); }
    else if (a === 'hardgo') { fresh({ hide: true }); redraw(); }
    else return false;
    return true;
  }
  function leave() { clearTimers(); recDrop(); const h = location.hash; if (!h.startsWith('#bual-')) g = null; if (!h.startsWith('#sebut-')) d = null; }
  window.addEventListener('pagehide', recDrop);
  return { init(c) { ctx = c; }, sounds, drill, list, play, ready, act, leave };
})();
