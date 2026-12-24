/* EnglishMagik word games (18). Every mistake is explained so pupils learn from it. */
(function () {
  const L = (a, b) => window.L(a, b);
  const rnd = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const E = window.ENGINE, W = window.WORDS, B = window.BANK;
  const sfx = (k, ...a) => window.SFX && SFX[k](...a);
  const units = (t) => window.CURRICULUM[t].units;

  // ---------- content for one school year ----------
  const vocabOf = (t) => { const seen = new Set(), out = []; units(t).forEach((u) => u.gens.forEach(([, c]) => { if (c.v) W[c.v].forEach((w) => { if (!seen.has(w.en)) { seen.add(w.en); out.push({ ...w, set: c.v }); } }); })); return out; };
  const single = (t, min = 3, max = 9) => vocabOf(t).filter((w) => /^[a-z]+$/.test(w.en) && w.en.length >= min && w.en.length <= max);
  const cue = (w) => `${w.pic ? `<span class="cuepic">${w.pic}</span> ` : ''}<span class="cuedef">${w.def}</span>`;
  const meaning = (w) => `<b>${w.en}</b> = ${w.def}`;
  // fact = { q, ans, wrong, why }: a short question for the quick games
  function fact(t, vocabOnly) {
    if (vocabOnly || Math.random() < 0.5) {
      const all = vocabOf(t).filter((w) => w.en.length <= 12), w = pick(all);
      const wr = shuffle(W[w.set].filter((x) => x.en !== w.en && x.ms !== w.ms && x.en.length <= 13)).slice(0, 3);
      return { q: w.pic ? `<span class="cuepic">${w.pic}</span>` : `<span class="cuedef">${w.def}</span>`, ans: w.en, wrong: wr.map((x) => x.en), why: meaning(w), pic: w.pic };
    }
    for (let g = 0; g < 60; g++) {
      const gens = units(t).flatMap((u) => u.gens).filter((x) => ['bank', 'verb', 'adj'].includes(x[0])), c = pick(gens), q = E.G[c[0]](c[1]);
      const line = (q.q.match(/<div>([\s\S]*?)<\/div>$/) || [])[1];
      if (!line || q.choices.some((x) => x.length > 14) || line.replace(/<[^>]+>/g, '').length > 78 || !line.includes('blank')) continue;
      return { q: line, ans: q.answer, wrong: q.choices.filter((x) => x !== q.answer), why: q.steps[0], sent: q.steps[q.steps.length - 1] };
    }
    return fact(t, true);
  }
  const full = (f) => f.sent || f.why;

  // word groups for sorting, catching and the maze
  const GROUPS = {
    low: [['animals', 'haiwan', 'cat dog rabbit duck frog tiger monkey horse snake elephant'], ['food', 'makanan', 'rice bread cake egg cheese banana apple noodles soup carrot'], ['clothes', 'pakaian', 'shirt dress cap socks shoes jacket trousers shorts'], ['school things', 'barang sekolah', 'pen pencil ruler eraser book bag desk']],
    high: [['nouns (things, people, places)', 'kata nama (benda, orang, tempat)', 'table doctor kitchen teacher banana school shirt city window library mountain child'], ['verbs (action words)', 'kata kerja (perbuatan)', 'eat sing write read buy speak bring carry think teach learn sit'], ['adjectives (describing words)', 'kata adjektif (sifat)', 'happy tall beautiful hungry noisy heavy small angry clever dirty dangerous old']],
  };
  const groups = (t) => GROUPS[t <= 2 ? 'low' : 'high'].map(([en, ms, w]) => ({ en, ms, words: w.split(' '), get name() { return window.LANG() === 'ms' ? `${en} – ${ms}` : en; } }));
  const OPP = { low: 'big small,hot cold,happy sad,tall short,fast slow,day night,up down,open close,black white,old new,in out,yes no,clean dirty,boy girl', high: 'early late,full empty,strong weak,cheap expensive,easy difficult,noisy quiet,light heavy,safe dangerous,wet dry,remember forget,lose find,buy sell,arrive leave,always never,polite rude,lend borrow,first last,push pull' };

  const item = (id, icon, ms, en, dms, den) => ({ id, icon, get name() { return L(ms, en); }, get desc() { return L(dms, den); } });
  const G = {
    list: [
      item('belon', '🎈', 'Pecah Belon', 'Balloon Pop', 'Pecahkan belon yang membawa jawapan betul.', 'Pop the balloon with the right answer.'),
      item('kad', '🃏', 'Padan Kad', 'Memory Match', 'Padankan gambar atau maksud dengan perkataan Inggeris.', 'Match each picture or meaning to its English word.'),
      item('huruf', '🔠', 'Bina Perkataan', 'Word Builder', 'Susun huruf menjadi perkataan yang betul.', 'Put the letters in order to make the word.'),
      item('ayat', '🚂', 'Kereta Api Ayat', 'Sentence Train', 'Susun perkataan menjadi ayat yang betul.', 'Put the words in order to make a sentence.'),
      item('dengar', '👂', 'Dengar & Pilih', 'Listen & Pick', 'Dengar perkataan dan pilih jawapannya.', 'Listen to the word and pick it.'),
      item('taip', '⌨️', 'Raja Ejaan', 'Spelling Bee', 'Taip ejaan yang betul dalam 60 saat.', 'Type the correct spelling in 60 seconds.'),
      item('bs', '⚡', 'Betul atau Salah', 'True or False', 'Pantas! Adakah ayat atau padanan ini betul?', 'Quick! Is this sentence or match right?'),
      item('salah', '🔍', 'Detektif Ayat', 'Sentence Detective', 'Cari perkataan yang salah dalam ayat.', 'Find the wrong word in the sentence.'),
      item('roket', '🚀', 'Selamatkan Roket', 'Save the Rocket', 'Teka huruf sebelum bahan api habis.', 'Guess the letters before the fuel runs out.'),
      item('cari', '🔎', 'Cari Perkataan', 'Word Search', 'Cari perkataan tersembunyi dalam grid.', 'Find the hidden words in the grid.'),
      item('lawan', '↔️', 'Lawan Kata', 'Opposites', 'Pilih perkataan berlawanan dengan pantas.', 'Pick the opposite word, fast.'),
      item('jenis', '🗂️', 'Asingkan Perkataan', 'Word Sorter', 'Masukkan perkataan ke dalam kumpulan yang betul.', 'Put each word in the right group.'),
      item('lumba', '🏎️', 'Lumba Kereta', 'Car Race', 'Jawab betul untuk memecut! Kalahkan robot.', 'Answer correctly to speed up! Beat the robot.'),
      item('menara', '🏗️', 'Bina Menara', 'Tower Builder', 'Setiap jawapan betul menambah satu blok.', 'Every right answer adds a block.'),
      item('labirin', '🌀', 'Labirin Kata', 'Word Maze', 'Pijak perkataan daripada satu kumpulan sahaja.', 'Step only on words from one group.'),
      item('bingo', '🎱', 'Bingo Kata', 'Word Bingo', 'Cari perkataan pada kad. Dapatkan satu barisan!', 'Find the word on your card. Get a line!'),
      item('tangkap', '🧺', 'Tangkap Kata', 'Word Catcher', 'Tangkap perkataan yang mengikut peraturan.', 'Catch the words that fit the rule.'),
      item('bom', '💣', 'Bom Masa', 'Time Bomb', 'Jawab sebelum fius habis! Betul = tambah masa.', 'Answer before the fuse burns out! Right = more time.'),
    ],
    timers: [],
    later(fn, ms) { this.timers.push(setTimeout(fn, ms)); },
    stop() { this.timers.forEach((x) => { clearInterval(x); clearTimeout(x); cancelAnimationFrame(x); }); this.timers = []; window.SFX && SFX.stopMusic(); window.SAY && SAY.stop(); },
    start(id, el, t, done) { this.stop(); const fin = (sc, det) => { sfx(sc > 0 ? 'win' : 'lose'); done(sc, det); }; if (id !== 'dengar' && window.SFX) SFX.startMusic(rnd(0, 2)); this[id](el, t, fin); },
  };
  const later = (fn, ms) => G.later(fn, ms);

  // ---------- shared round frame ----------
  function frame(el, done, opt, makeRound) {
    let score = 0, round = 0, lives = opt.lives || 0, time = opt.time || 0, over = false;
    el.innerHTML = `<div class="game"><div class="ghud"><span>⭐ <b class="gS">0</b></span><span class="gR"></span><span class="gX"></span></div><div class="stage"></div><div class="gmsg" aria-live="polite">${opt.intro || ''}</div></div>`;
    const q = (s) => el.querySelector(s), stage = q('.stage');
    const hud = () => {
      if (!document.body.contains(el)) return;
      q('.gS').textContent = score;
      q('.gR').textContent = opt.rounds ? `${L('Pusingan', 'Round')} ${Math.min(round, opt.rounds)}/${opt.rounds}` : opt.label ? opt.label() : '';
      q('.gX').textContent = (opt.lives ? '❤️'.repeat(Math.max(0, lives)) + ' ' : '') + (opt.time ? `⏱️ ${Math.max(0, Math.ceil(time))}` : '');
    };
    const msg = (h, ok) => { const m = q('.gmsg'); if (!m) return; m.innerHTML = h; m.className = 'gmsg ' + (ok === true ? 'ok' : ok === false ? 'bad' : ''); };
    const end = (detail) => { if (over) return; over = true; G.stop(); done(score, detail || L(`${score} mata`, `${score} points`)); };
    const api = {
      stage, msg, hud,
      get over() { return over; }, get score() { return score; }, set score(v) { score = v; hud(); },
      right(h, pts = 1, wait = 900) { if (over) return; score += pts; sfx('correct'); msg('✅ ' + h, true); hud(); if (opt.onRight) opt.onRight(); if (!opt.manual) later(next, wait); },
      wrong(h, advance = true, wait = 2400) { if (over) return; sfx('wrong'); if (opt.lives) lives--; msg('💡 ' + h, false); hud(); if (opt.onWrong) opt.onWrong(); if (opt.lives && lives <= 0) { later(() => end(), 1900); return; } if (advance && !opt.manual) later(next, wait); },
      next: () => next(), end,
    };
    function next() { if (over || !document.body.contains(el)) return; round++; if (opt.rounds && round > opt.rounds) { end(); return; } hud(); makeRound(api, round); }
    if (opt.time) G.timers.push(setInterval(() => { if (!document.body.contains(el)) { G.stop(); return; } time -= 1; hud(); if (time <= 0) end(); }, 1000));
    next();
    return api;
  }
  // question + answer buttons; cb(ok, button)
  function quiz(zone, f, cb) {
    const opts = shuffle([f.ans, ...f.wrong]);
    zone.innerHTML = `<div class="gbig">${f.q}</div><div class="gopts">${opts.map((o, i) => `<button class="gopt" data-i="${i}">${o}</button>`).join('')}</div>`;
    const bs = [...zone.querySelectorAll('.gopt')];
    bs.forEach((b) => (b.onclick = () => { bs.forEach((x) => (x.disabled = true)); const ok = opts[+b.dataset.i] === f.ans; b.classList.add(ok ? 'right' : 'wrong'); if (!ok) bs[opts.indexOf(f.ans)].classList.add('right'); cb(ok, b); }));
  }
  const explain = (f) => `${L('Jawapan', 'Answer')}: <b>${f.ans}</b>. ${f.why}`;

  // 1. BALLOON POP
  G.belon = function (el, t, done) {
    let score = 0, lives = 3, time = 60, cur = null, balloons = [], last = performance.now(), ended = false, busy = false;
    el.innerHTML = `<div class="game"><div class="ghud"><span>⭐ <b id="gS">0</b></span><span>❤️ <b id="gL">3</b> · ⏱️ <b id="gT">60</b></span></div><div id="gQ" class="gq wide"></div><div class="sky" id="sky"></div><div class="gmsg" id="gM" aria-live="polite">${L('Ketik belon dengan jawapan betul!', 'Tap the balloon with the right answer!')}</div></div>`;
    const $ = (s) => el.querySelector(s), sky = $('#sky'), colors = ['#2f7de1', '#e4572e', '#1f8a5b', '#6554c0', '#c2347a'];
    const next = () => {
      balloons.forEach((b) => b.el.remove()); balloons = []; busy = false; cur = fact(t); $('#gQ').innerHTML = cur.q;
      const opts = shuffle([cur.ans, ...cur.wrong]), w = sky.clientWidth || 320, bw = Math.min(118, w / opts.length - 4);
      opts.forEach((v, i) => {
        const b = document.createElement('button'); b.className = 'balloon word'; b.style.setProperty('--bc', colors[(i + score) % colors.length]); b.style.width = bw + 'px'; b.innerHTML = `<span style="font-size:${v.length > 10 ? 12 : v.length > 7 ? 14 : 18}px">${v}</span>`;
        const o = { el: b, v, y: 40 + rnd(0, 60), sp: 24 + rnd(0, 12) + Math.min(score, 15) * 1.6 }; b.style.left = (i + 0.5) * (w / opts.length) - bw / 2 + 'px'; b.onclick = () => hit(o); sky.appendChild(b); balloons.push(o);
      });
    };
    const msg = (h, ok) => { $('#gM').innerHTML = h; $('#gM').className = 'gmsg ' + (ok ? 'ok' : 'bad'); };
    const hit = (o) => {
      if (busy) return; busy = true;
      if (o.v === cur.ans) { score++; o.el.classList.add('pop'); sfx('pop'); sfx('correct'); msg('🎉 ' + full(cur), true); later(next, 500); }
      else { lives--; o.el.classList.add('shake'); sfx('wrong'); msg('💡 ' + explain(cur), false); if (lives > 0) later(next, 2200); }
      upd();
    };
    const upd = () => { $('#gS').textContent = score; $('#gL').textContent = lives; $('#gT').textContent = Math.max(0, Math.ceil(time)); if ((lives <= 0 || time <= 0) && !ended) { ended = true; G.stop(); done(score, L(`${score} belon betul`, `${score} correct balloons`)); } };
    const loop = (now) => {
      if (!document.body.contains(el)) return;
      const dt = Math.min(0.05, (now - last) / 1000); last = now; if (!busy) time -= dt;
      const H = sky.clientHeight || 380; let gone = false;
      if (!busy) balloons.forEach((b) => { b.y += b.sp * dt; b.el.style.transform = `translateY(${-b.y}px)`; if (b.y > H + 100 && b.v === cur.ans) gone = true; });
      if (gone) { lives--; busy = true; sfx('wrong'); msg(`💨 ${L('Terlepas!', 'It got away!')} ${explain(cur)}`, false); if (lives > 0) later(next, 1800); }
      upd(); if (!ended) G.timers.push(requestAnimationFrame(loop));
    };
    next(); G.timers.push(requestAnimationFrame(loop));
  };

  // 2. MEMORY MATCH
  G.kad = function (el, t, done) {
    const pairs = []; shuffle(vocabOf(t).filter((w) => w.en.length <= 13 && (w.pic || w.def.length <= 36))).sort((a, b) => !!b.pic - !!a.pic).forEach((w) => { if (pairs.length < 6 && !pairs.some((p) => p.ms === w.ms || (w.pic && p.pic === w.pic))) pairs.push(w); });
    const cards = shuffle(pairs.flatMap((w, i) => [{ k: i, h: w.pic ? `<span class="cardpic">${w.pic}</span>` : `<small>${w.def}</small>`, type: 'q' }, { k: i, h: w.en, type: 'a' }]));
    let open = [], matched = 0, moves = 0, lock = false; const start = Date.now();
    el.innerHTML = `<div class="game"><div class="ghud"><span>🔁 ${L('Langkah', 'Moves')}: <b id="gMv">0</b></span><span>✅ <b id="gMt">0</b>/6</span><span>⏱️ <b id="gT">0</b>s</span></div><div class="cards">${cards.map((c, i) => `<button class="mcard ${c.type}" data-i="${i}" aria-label="${L('Kad', 'Card')} ${i + 1}"><span class="back">?</span><span class="front">${c.h}</span></button>`).join('')}</div><div class="gmsg" id="gM">${L('Padankan setiap gambar atau maksud dengan perkataannya.', 'Match each picture or meaning with its word.')}</div></div>`;
    G.timers.push(setInterval(() => { const e = el.querySelector('#gT'); if (e) e.textContent = Math.round((Date.now() - start) / 1000); }, 500));
    el.querySelectorAll('.mcard').forEach((b) => (b.onclick = () => {
      if (lock || b.classList.contains('flip')) return; b.classList.add('flip'); open.push(b); sfx('flip'); const c = cards[+b.dataset.i]; if (c.type === 'a' && window.SAY) SAY.speak(pairs[c.k].en);
      if (open.length < 2) return;
      moves++; lock = true; el.querySelector('#gMv').textContent = moves; const [x, y] = open.map((o) => cards[+o.dataset.i]), m = el.querySelector('#gM'), bs = open; open = [];
      if (x.k === y.k) { matched++; sfx('correct'); bs.forEach((o) => o.classList.add('match')); el.querySelector('#gMt').textContent = matched; m.innerHTML = '✅ ' + meaning(pairs[x.k]); m.className = 'gmsg ok'; lock = false;
        if (matched === 6) { const s = Math.round((Date.now() - start) / 1000); later(() => { G.stop(); done(Math.max(5, 40 - moves - Math.floor(s / 6)), L(`${moves} langkah, ${s} saat`, `${moves} moves, ${s} seconds`)); }, 800); } }
      else { sfx('wrong'); m.innerHTML = `💡 ${L('Petunjuk', 'Hint')}: ${meaning(pairs[x.k])}`; m.className = 'gmsg bad'; later(() => { bs.forEach((o) => o.classList.remove('flip')); lock = false; }, 1300); }
    }));
  };

  // 3. WORD BUILDER  4. SENTENCE TRAIN (tap the pieces in order)
  function build(api, parts, isRight, ok, bad, cls) {
    let got = []; const mix = shuffle(parts.map((p, i) => ({ p, i })));
    const zone = document.createElement('div'); api.stage.appendChild(zone);
    const draw = () => {
      zone.innerHTML = `<div class="tray2 ${cls}">${got.map((g, k) => `<button data-u="${k}">${g.p}</button>`).join('') || `<em>${L('Ketik di bawah', 'Tap below')} 👇</em>`}</div><div class="bank2 ${cls}">${mix.map((m) => `<button data-i="${m.i}" ${got.includes(m) ? 'disabled' : ''}>${m.p}</button>`).join('')}</div>`;
      zone.querySelectorAll('[data-i]').forEach((b) => (b.onclick = () => { got.push(mix.find((m) => m.i === +b.dataset.i)); sfx('click'); draw(); if (got.length === parts.length) { zone.querySelectorAll('button').forEach((x) => (x.disabled = true)); isRight(got.map((g) => g.p)) ? ok() : bad(); } }));
      zone.querySelectorAll('[data-u]').forEach((b) => (b.onclick = () => { got.splice(+b.dataset.u, 1); draw(); }));
    };
    draw();
  }
  G.huruf = (el, t, done) => { const pool = shuffle(single(t, 3, t <= 2 ? 7 : 9)); let k = 0; frame(el, done, { rounds: 10, intro: L('Ketik huruf mengikut susunan. Ketik huruf di atas untuk membatalkan.', 'Tap the letters in order. Tap a letter at the top to take it back.') }, (api) => {
    const w = pool[k++ % pool.length]; api.stage.innerHTML = `<div class="gbig">${cue(w)}</div>`;
    build(api, w.en.split(''), (g) => g.join('') === w.en, () => { window.SAY && SAY.speak(w.en); api.right(meaning(w)); }, () => api.wrong(`${meaning(w)} · ${w.en.split('').join(' – ')}`), 'let');
  }); };
  G.ayat = (el, t, done) => { const pool = shuffle(B.ORDER[t]); let k = 0; frame(el, done, { rounds: 8, intro: L('Ketik gerabak mengikut susunan ayat. Mula dengan huruf besar.', 'Tap the carriages in order. Start with the capital letter.') }, (api) => {
    const all = pool[k++ % pool.length].split('|'), s = all[0]; api.stage.innerHTML = `<div class="loco">🚂</div>`;
    build(api, s.slice(0, -1).split(' '), (g) => all.some((x) => x.slice(0, -1) === g.join(' ')), () => { window.SAY && SAY.speak(s); api.right(`<b>${s}</b>`, 2, 1500); }, () => api.wrong(`${L('Ayat yang betul', 'Correct sentence')}: <b>${s}</b>`, true, 3200), 'wrd');
  }); };

  // 5. LISTEN & PICK
  G.dengar = (el, t, done) => {
    const voice = window.SAY && SAY.ok;
    frame(el, done, { rounds: 10, intro: voice ? L('Tekan 🔊 untuk dengar sekali lagi.', 'Press 🔊 to hear it again.') : L('Peranti ini tiada suara bahasa Inggeris, jadi maksud perkataan ditunjukkan.', 'This device has no English voice, so the meaning is shown instead.') }, (api) => {
      const f = fact(t, true); f.q = voice ? `<button class="bigsay" aria-label="${L('Dengar', 'Listen')}">🔊</button>` : f.why.split(' = ')[1];
      quiz(api.stage, f, (ok) => (ok ? api.right(f.why) : api.wrong(explain(f)))); if (voice) { api.stage.querySelector('.bigsay').onclick = () => SAY.speak(f.ans, 0.75); later(() => SAY.speak(f.ans), 250); }
    });
  };

  // 6. SPELLING BEE
  G.taip = (el, t, done) => { const pool = shuffle(single(t, 3, 11)); let k = 0; frame(el, done, { time: 60, intro: L('Taip perkataan dan tekan Enter atau ✔.', 'Type the word and press Enter or ✔.') }, (api) => {
    const w = pool[k++ % pool.length];
    api.stage.innerHTML = `<div class="gbig">${cue(w)}</div><div class="fine center">${w.en[0]} ${'_ '.repeat(w.en.length - 1)} (${w.en.length})</div><form class="bee"><input autocomplete="off" autocapitalize="none" spellcheck="false" autocorrect="off" aria-label="${L('Ejaan', 'Spelling')}"><button class="btn primary" type="submit">✔</button></form>`;
    const f = api.stage.querySelector('form'), i = f.querySelector('input'); i.focus();
    f.onsubmit = (e) => { e.preventDefault(); e.stopPropagation(); const v = i.value.trim().toLowerCase(); if (!v || i.disabled) return; i.disabled = true; v === w.en ? api.right(meaning(w), 1, 500) : api.wrong(`${meaning(w)} · ${w.en.split('').join(' – ')}`); };
  }); };

  // 7. TRUE OR FALSE
  G.bs = (el, t, done) => {
    let combo = 0, busy = false, truth = true, f;
    const api = frame(el, done, { time: 60, label: () => (combo > 1 ? `🔥 ×${combo}` : ''), intro: L('Tekan ← (Salah) atau → (Betul) pada papan kekunci.', 'Press ← (False) or → (True) on the keyboard.') }, (api) => {
      busy = false; f = fact(t); truth = Math.random() < 0.5; const v = truth ? f.ans : pick(f.wrong);
      const show = f.q.includes('blank') ? f.q.replace(/<span class="blank">.*?<\/span>/, `<u>${v}</u>`) : `${f.pic ? `<span class="cuepic">${f.pic}</span>` : f.q} = <u>${v}</u>`;
      api.stage.innerHTML = `<div class="bs-card">${show}</div><div class="bs-btns"><button class="btn big ok" data-v="1">✔ ${L('Betul', 'True')}</button><button class="btn big no" data-v="0">✘ ${L('Salah', 'False')}</button></div>`;
      api.stage.querySelectorAll('[data-v]').forEach((b) => (b.onclick = () => ans(b.dataset.v === '1')));
    });
    const ans = (says) => { if (busy || api.over) return; busy = true; const c = el.querySelector('.bs-card'); if (says === truth) { combo++; c.classList.add('good'); api.right(full(f), 1 + Math.floor(combo / 5), 700); } else { combo = 0; c.classList.add('nope'); api.wrong(explain(f)); } };
    const key = (e) => { if (api.over || !document.body.contains(el)) { document.removeEventListener('keydown', key); return; } if (e.key === 'ArrowRight') ans(true); if (e.key === 'ArrowLeft') ans(false); };
    document.addEventListener('keydown', key);
  };

  // 8. SENTENCE DETECTIVE
  G.salah = (el, t, done) => {
    const pool = shuffle(units(t).flatMap((u) => u.gens.filter((g) => g[0] === 'kbatSalah').flatMap(([, c]) => E.fixable(B.GR[c.b]).filter((i) => !i.a.includes(' ') && !/[<(]/.test(i.q)).map((i) => ({ bank: B.GR[c.b], i }))))); let k = 0;
    frame(el, done, { rounds: 10, intro: L('Satu perkataan salah. Ketik perkataan itu!', 'One word is wrong. Tap it!') }, (api) => {
      const { bank, i } = pool[k++ % pool.length], bad = pick(i.wrong.filter((x) => !x.includes(' ')).concat(i.wrong).slice(0, Math.max(1, i.wrong.filter((x) => !x.includes(' ')).length)));
      const toks = i.q.split(' ').map((w) => (w.includes('___') ? { w: w.replace('___', bad), bad: true } : { w }));
      api.stage.innerHTML = `<div class="detect">${toks.map((x, n) => `<button data-n="${n}">${x.w}</button>`).join('')}</div>`;
      const bs = [...api.stage.querySelectorAll('button')], fixed = E.gap(i.q, i.a), why = E.whyOf(bank, i, i.a);
      bs.forEach((b) => (b.onclick = () => { bs.forEach((x) => (x.disabled = true)); const h = toks.findIndex((x) => x.bad); bs[h].classList.add('hit'); if (toks[+b.dataset.n].bad) api.right(`${fixed} ${why}`, 1, 2000); else { b.classList.add('miss'); api.wrong(`${fixed} ${why}`, true, 3200); } }));
    });
  };

  // 9. SAVE THE ROCKET
  G.roket = (el, t, done) => { const pool = shuffle(single(t, 4, 10)); let k = 0; frame(el, done, { rounds: 5, manual: true, intro: L('Ketik huruf. Setiap huruf salah menghabiskan bahan api.', 'Tap a letter. Every wrong letter burns fuel.') }, (api) => {
    const w = pool[k++ % pool.length], used = new Set(); let fuel = 6, over = false;
    const draw = () => {
      api.stage.innerHTML = `<div class="rocket"><span style="transform:translateY(${(6 - fuel) * 7}px)">🚀</span><div class="fuse"><i style="width:${(fuel / 6) * 100}%;background:${fuel < 3 ? '#e5484d' : '#ffab00'}"></i></div><b>⛽ ${fuel}</b></div><div class="fine center">${cue(w)}</div><div class="hang">${w.en.split('').map((c) => `<span>${used.has(c) || over ? c : ''}</span>`).join('')}</div><div class="keys">${'abcdefghijklmnopqrstuvwxyz'.split('').map((c) => `<button data-c="${c}" ${used.has(c) || over ? 'disabled' : ''} class="${used.has(c) ? (w.en.includes(c) ? 'yes' : 'nah') : ''}">${c}</button>`).join('')}</div>`;
      api.stage.querySelectorAll('[data-c]').forEach((b) => (b.onclick = () => {
        const c = b.dataset.c; used.add(c); if (w.en.includes(c)) sfx('coin'); else { fuel--; sfx('wrong'); }
        const won = w.en.split('').every((x) => used.has(x)); if (won || fuel <= 0) over = true; draw();
        if (won) { sfx('whoosh'); window.SAY && SAY.speak(w.en); api.right(`${meaning(w)} 🚀`, 2 + Math.floor(fuel / 2)); later(() => api.next(), 1500); } else if (fuel <= 0) { api.wrong(meaning(w), false); later(() => api.next(), 2400); }
      }));
    };
    draw();
  }); };

  // 10. WORD SEARCH (tap the first letter, then the last letter)
  G.cari = (el, t, done) => {
    const S = t <= 2 ? 8 : 10, dirs = t <= 2 ? [[0, 1], [1, 0]] : [[0, 1], [1, 0], [1, 1]], grid = [...Array(S)].map(() => Array(S).fill('')), placed = [];
    for (const w of shuffle(single(t, 3, S - 1))) {
      if (placed.length >= 6) break; if (placed.some((p) => p.w.en.includes(w.en) || w.en.includes(p.w.en))) continue;
      for (let g = 0; g < 60; g++) { const [dr, dc] = pick(dirs), n = w.en.length, r = rnd(0, S - 1 - dr * (n - 1)), c = rnd(0, S - 1 - dc * (n - 1)), cells = w.en.split('').map((ch, i) => [r + dr * i, c + dc * i, ch]); if (cells.every(([y, x, ch]) => !grid[y][x] || grid[y][x] === ch)) { cells.forEach(([y, x, ch]) => (grid[y][x] = ch)); placed.push({ w, cells: cells.map(([y, x]) => y * S + x), found: false }); break; } }
    }
    grid.forEach((row, y) => row.forEach((c, x) => { if (!c) grid[y][x] = pick('abcdefghiklmnoprstuvwy'.split('')); }));
    let first = null; const start = Date.now();
    frame(el, done, { manual: true, label: () => `${placed.filter((p) => p.found).length}/${placed.length}`, intro: L('Ketik huruf <b>pertama</b>, kemudian huruf <b>terakhir</b> perkataan itu.', 'Tap the <b>first</b> letter of a word, then its <b>last</b> letter.') }, (api) => {
      const draw = () => {
        const on = new Set(placed.filter((p) => p.found).flatMap((p) => p.cells));
        api.stage.innerHTML = `<div class="wsearch" style="--n:${S}">${grid.flat().map((c, i) => `<button data-i="${i}" class="${on.has(i) ? 'on' : ''} ${first === i ? 'sel' : ''}">${c}</button>`).join('')}</div><div class="wlist">${placed.map((p) => `<span class="${p.found ? 'on' : ''}">${p.w.pic || '✦'} ${p.found ? p.w.en : p.w.def}</span>`).join('')}</div>`;
        api.stage.querySelectorAll('[data-i]').forEach((b) => (b.onclick = () => {
          const i = +b.dataset.i; if (first === null) { first = i; sfx('click'); draw(); return; } if (first === i) { first = null; draw(); return; }
          const p = placed.find((x) => !x.found && ((x.cells[0] === first && x.cells.at(-1) === i) || (x.cells[0] === i && x.cells.at(-1) === first))); first = null;
          if (p) { p.found = true; api.right(meaning(p.w), 2); window.SAY && SAY.speak(p.w.en); } else { sfx('wrong'); api.msg(L('Belum tepat. Cari perkataan Inggeris bagi maksud di bawah grid.', 'Not a word from the list. Look for the English words for the clues below the grid.'), false); }
          draw(); if (placed.every((x) => x.found)) { const s = Math.round((Date.now() - start) / 1000); later(() => api.end(L(`Semua dijumpai dalam ${s} saat!`, `All found in ${s} seconds!`)), 1200); }
        }));
      };
      draw();
    });
  };

  // 11. OPPOSITES
  G.lawan = (el, t, done) => { const ps = (t <= 2 ? OPP.low : t <= 3 ? OPP.low + ',' + OPP.high : OPP.high).split(',').map((x) => x.split(' ')); frame(el, done, { time: 50, intro: L('Apakah lawan bagi perkataan ini?', 'What is the opposite of this word?') }, (api) => {
    const p = pick(ps), [a, b] = Math.random() < 0.5 ? p : [p[1], p[0]], wrong = shuffle(ps.filter((x) => x !== p).map((x) => pick(x))).slice(0, 3);
    quiz(api.stage, { q: `<b>${a}</b> ↔ ?`, ans: b, wrong }, (ok) => (ok ? api.right(`${a} ↔ ${b}`, 1, 600) : api.wrong(`${L('Lawan bagi', 'The opposite of')} <b>${a}</b> ${L('ialah', 'is')} <b>${b}</b>.`)));
  }); };

  // 12. WORD SORTER
  G.jenis = (el, t, done) => { const gs = groups(t); let last = ''; frame(el, done, { time: 60, lives: 5, intro: L('Ketik kumpulan yang betul.', 'Tap the right group.') }, (api) => {
    const g = pick(gs); let w; do w = pick(g.words); while (w === last); last = w;
    api.stage.innerHTML = `<div class="bs-card">${w}</div><div class="gopts one2">${gs.map((x, i) => `<button class="gopt small" data-i="${i}">${x.name}</button>`).join('')}</div>`;
    const bs = [...api.stage.querySelectorAll('.gopt')]; bs.forEach((b) => (b.onclick = () => { bs.forEach((x) => (x.disabled = true)); const ok = gs[+b.dataset.i] === g; b.classList.add(ok ? 'right' : 'wrong'); ok ? api.right(`<b>${w}</b> → ${g.name}`, 1, 600) : api.wrong(`<b>${w}</b> → ${g.name}`); }));
  }); };

  // 13. CAR RACE
  G.lumba = (el, t, done) => {
    let me = 0, bot = 0;
    const api = frame(el, done, { manual: true, label: () => L('Garisan penamat 🏁', 'Finish line 🏁'), intro: L('Setiap jawapan betul = pecut ke hadapan!', 'Every right answer = zoom forward!') }, (api) => {
      if (!api.stage.querySelector('.track')) api.stage.innerHTML = '<div class="track"><div class="lane"><span class="car me">🏎️</span><span class="flag">🏁</span></div><div class="lane"><span class="car bot">🚙</span><span class="flag">🏁</span></div></div><div class="qzone"></div>';
      const f = fact(t);
      quiz(api.stage.querySelector('.qzone'), f, (ok) => { if (ok) { sfx('whoosh'); me = Math.min(100, me + 10); api.right(full(f)); } else api.wrong(explain(f)); draw(); if (me >= 100) { api.score += 5; api.end(L('Anda menang perlumbaan! 🏆', 'You won the race! 🏆')); return; } later(() => api.next(), ok ? 700 : 2200); });
    });
    const draw = () => { const a = el.querySelector('.car.me'), b = el.querySelector('.car.bot'); if (a) a.style.left = `calc(${me}% * .86)`; if (b) b.style.left = `calc(${bot}% * .86)`; };
    G.timers.push(setInterval(() => { if (api.over || !document.body.contains(el)) return; bot += 0.55; draw(); if (bot >= 100) api.end(L('Robot menang kali ini. Cuba lagi! 🤖', 'The robot won this time. Try again! 🤖')); }, 500));
  };

  // 14. TOWER BUILDER
  G.menara = (el, t, done) => {
    let h = 0; const cols = ['#2f7de1', '#ff7a59', '#36b37e', '#ffab00', '#6554c0', '#00b8d9', '#ff5d8f'];
    const draw = () => { const tw = el.querySelector('.tower'); if (tw) tw.innerHTML = Array.from({ length: h }, (_, i) => `<i style="background:${cols[i % cols.length]};width:${70 - (i % 3) * 6}%"></i>`).join('') || `<em>${L('Mula membina!', 'Start building!')}</em>`; };
    frame(el, done, { rounds: 15, intro: L('Betul = tambah blok. Salah = blok paling atas jatuh!', 'Right = add a block. Wrong = the top block falls!'), onRight: () => { h++; draw(); }, onWrong: () => { h = Math.max(0, h - 1); const x = el.querySelector('.tower i:last-child'); x && x.classList.add('fall'); later(draw, 400); } }, (api) => {
      api.stage.innerHTML = '<div class="tower-wrap"><div class="tower"></div><div class="qside"></div></div>'; draw(); const f = fact(t);
      quiz(api.stage.querySelector('.qside'), f, (ok) => (ok ? api.right(full(f)) : api.wrong(explain(f))));
    });
  };

  // 15. WORD MAZE
  G.labirin = (el, t, done) => { frame(el, done, { rounds: 3, manual: true, intro: L('Mula di 🐣 dan sampai ke 🏁. Gerak ke petak bersebelahan sahaja.', 'Start at 🐣 and reach 🏁. Move to neighbouring squares only.') }, (api) => {
    const gs = groups(t), g = pick(gs), bad = gs.filter((x) => x !== g).flatMap((x) => x.words), S = 5, on = new Set(['0,0']); let r = 0, c = 0;
    while (r < S - 1 || c < S - 1) { if (r === S - 1) c++; else if (c === S - 1) r++; else Math.random() < 0.5 ? r++ : c++; on.add(`${r},${c}`); }
    const grid = [...Array(S)].map((_, y) => [...Array(S)].map((__, x) => pick(on.has(`${y},${x}`) ? g.words : bad))); let pos = [0, 0]; const seen = new Set();
    const draw = () => {
      api.stage.innerHTML = `<div class="rule">${L('Pijak', 'Step on')}: <b>${g.name}</b></div><div class="maze five">${grid.map((row, y) => row.map((w, x) => { const here = pos[0] === y && pos[1] === x, end = y === S - 1 && x === S - 1; return `<button class="cell w ${here ? 'here' : ''} ${seen.has(`${y},${x}`) ? 'visited' : ''}" data-r="${y}" data-c="${x}" ${!here && w.length > 8 ? 'style="font-size:11px"' : ''}>${here ? '🐣' : end ? `🏁<small>${w}</small>` : w}</button>`; }).join('')).join('')}</div>`;
      api.stage.querySelectorAll('.cell').forEach((b) => (b.onclick = () => {
        const y = +b.dataset.r, x = +b.dataset.c, w = grid[y][x]; if (Math.abs(y - pos[0]) + Math.abs(x - pos[1]) !== 1) { api.msg(L('Petak <b>bersebelahan</b> sahaja (atas, bawah, kiri, kanan).', 'Only a <b>neighbouring</b> square (up, down, left, right).')); return; }
        if (g.words.includes(w)) { sfx('click'); seen.add(pos.join(',')); pos = [y, x]; api.msg(`✅ ${w}`, true); draw(); if (y === S - 1 && x === S - 1) { sfx('win'); api.score += 6; api.msg(L('🎉 Keluar dari labirin! +6', '🎉 You escaped the maze! +6'), true); later(() => api.next(), 1200); } }
        else { sfx('wrong'); api.score = Math.max(0, api.score - 1); b.classList.add('shake'); api.msg(`💡 <b>${w}</b> → ${gs.find((k) => k.words.includes(w)).name}`, false); }
      }));
    };
    draw();
  }); };

  // 16. WORD BINGO
  G.bingo = (el, t, done) => {
    const ws = []; shuffle(vocabOf(t).filter((w) => w.en.length <= 11)).forEach((w) => { if (ws.length < 16 && !ws.some((x) => x.ms === w.ms)) ws.push(w); });
    const card = shuffle(ws), marked = new Set(), queue = shuffle(ws), lines = [[0, 5, 10, 15], [3, 6, 9, 12]]; let calls = 0; for (let i = 0; i < 4; i++) { lines.push([0, 1, 2, 3].map((j) => i * 4 + j)); lines.push([0, 1, 2, 3].map((j) => j * 4 + i)); }
    frame(el, done, { manual: true, label: () => `${L('Panggilan', 'Call')} ${calls}`, intro: L('Cari perkataan Inggeris pada kad. Dapatkan 4 sebaris!', 'Find the English word on your card. Get 4 in a line!') }, (api) => {
      const w = queue.shift(); if (!w) return api.end(); calls++; api.hud();
      api.stage.innerHTML = `<div class="gbig">📢 ${cue(w)}</div><div class="bingo">${card.map((v, i) => `<button class="cell w ${marked.has(i) ? 'mark' : ''}" data-i="${i}" ${v.en.length > 9 ? 'style="font-size:11px"' : ''}>${v.en}</button>`).join('')}</div>`;
      const bs = [...api.stage.querySelectorAll('.cell')];
      bs.forEach((b) => (b.onclick = () => {
        const i = +b.dataset.i; if (marked.has(i)) return; bs.forEach((x) => (x.disabled = true)); const ok = card[i] === w;
        if (ok) { marked.add(i); b.classList.add('mark'); api.right(meaning(w)); if (lines.some((l) => l.every((x) => marked.has(x)))) { api.score += 10; api.msg('🎉 BINGO! +10', true); later(() => api.end(L(`BINGO dalam ${calls} panggilan!`, `BINGO in ${calls} calls!`)), 1300); return; } }
        else { queue.push(w); api.wrong(`${meaning(w)}. ${L('Anda pilih', 'You chose')} ${meaning(card[i])}.`, false); }
        later(() => api.next(), ok ? 800 : 2300);
      }));
    });
  };

  // 17. WORD CATCHER
  G.tangkap = (el, t, done) => {
    const gs = groups(t), g = pick(gs), bad = gs.filter((x) => x !== g).flatMap((x) => x.words); let x = 50, spawn = 0, last = performance.now(); const drops = [];
    const api = frame(el, done, { time: 60, lives: 3, manual: true, intro: L('Guna ← →, butang atau seret bakul.', 'Use ← →, the buttons, or drag the basket.') }, (api) => { api.stage.innerHTML = `<div class="rule">${L('Tangkap', 'Catch')}: <b>${g.name}</b></div><div class="orchard"><div class="basket">🧺</div></div><div class="gopts two mobile-move"><button class="gopt" data-m="-1" aria-label="${L('Kiri', 'Left')}">◀</button><button class="gopt" data-m="1" aria-label="${L('Kanan', 'Right')}">▶</button></div>`; });
    const orch = el.querySelector('.orchard'), bk = el.querySelector('.basket'), to = (v) => { x = Math.max(7, Math.min(93, v)); bk.style.left = x + '%'; }; to(50);
    const key = (e) => { if (e.key === 'ArrowLeft') to(x - 7); if (e.key === 'ArrowRight') to(x + 7); }; document.addEventListener('keydown', key);
    el.querySelectorAll('[data-m]').forEach((b) => (b.onclick = () => to(x + b.dataset.m * 14)));
    orch.addEventListener('pointermove', (e) => { if (e.buttons || e.pointerType === 'touch') { const r = orch.getBoundingClientRect(); to(((e.clientX - r.left) / r.width) * 100); } });
    const loop = (now) => {
      if (api.over || !document.body.contains(el)) { document.removeEventListener('keydown', key); return; }
      const dt = Math.min(0.05, (now - last) / 1000), H = orch.clientHeight; last = now; spawn -= dt;
      if (spawn <= 0) { spawn = 1.5; const w = pick(Math.random() < 0.5 ? g.words : bad), f = document.createElement('div'), px = rnd(12, 88); f.className = 'fruit'; f.innerHTML = `${pick(['🍎', '🍊', '🍐', '🥭'])}<b>${w}</b>`; f.style.left = px + '%'; orch.appendChild(f); drops.push({ el: f, w, y: -50, x: px, sp: 58 + rnd(0, 26) }); }
      for (let i = drops.length - 1; i >= 0; i--) {
        const f = drops[i]; f.y += f.sp * dt; f.el.style.top = f.y + 'px';
        if (f.y > H - 80 && f.y < H - 25 && Math.abs(f.x - x) < 12) { f.el.remove(); drops.splice(i, 1); if (g.words.includes(f.w)) { sfx('pop'); api.score += 1; api.msg(`✅ <b>${f.w}</b> → ${g.name}`, true); } else api.wrong(`<b>${f.w}</b> → ${gs.find((k) => k.words.includes(f.w)).name}`, false); }
        else if (f.y > H) { f.el.remove(); drops.splice(i, 1); }
      }
      G.timers.push(requestAnimationFrame(loop));
    };
    G.timers.push(requestAnimationFrame(loop));
  };

  // 18. TIME BOMB
  G.bom = (el, t, done) => {
    let fuse = 15, hold = false; const MAX = 20;
    const draw = () => { const i = el.querySelector('.fuse i'); if (i) { i.style.width = Math.max(0, (fuse / MAX) * 100) + '%'; i.style.background = fuse < 5 ? '#e5484d' : '#ffab00'; } };
    const api = frame(el, done, { manual: true, intro: L('Betul = +4 saat. Salah = −3 saat. Jangan biar bom meletup!', 'Right = +4 s. Wrong = −3 s. Don’t let the bomb go off!') }, (api) => {
      hold = false; const f = fact(t); api.stage.innerHTML = '<div class="bomb"><span class="bomb-i">💣</span><div class="fuse"><i></i></div></div><div class="qzone"></div>'; draw();
      quiz(api.stage.querySelector('.qzone'), f, (ok) => { hold = true; if (ok) { fuse = Math.min(MAX, fuse + 4); api.right(`${full(f)} (+4 s)`); } else { fuse -= 3; api.wrong(`${explain(f)} (−3 s)`); } draw(); later(() => api.next(), ok ? 600 : 2200); });
    });
    G.timers.push(setInterval(() => { if (api.over || !document.body.contains(el) || (hold && fuse > 0)) return; fuse -= 0.1; draw(); if (fuse <= 0) { sfx('boom'); const b = el.querySelector('.bomb-i'); if (b) b.textContent = '💥'; api.end(L(`${api.score} jawapan sebelum meletup!`, `${api.score} answers before the bang!`)); } }, 100));
  };

  window.GAMES = G;
})();
