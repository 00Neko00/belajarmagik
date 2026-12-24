/* Eight small games. Each uses the letters, words or sentences of the chosen step. */
(function () {
  const L = (a, b) => window.L(a, b);
  const { rnd, pick, shuffle, stageWords, stageKana, one, sameWord, full } = window.ENGINE;
  const K = window.KANA, C = window.COURSE, { ja, rj, tr, voiceOf } = window.SHOW;
  const sfx = (k, ...a) => window.SFX && SFX[k](...a);
  const item = (id, icon, ms, en, dms, den) => ({ id, icon, get name() { return L(ms, en); }, get desc() { return L(dms, den); } });

  // words for the step; step 4 (sentences) plays with the everyday words of step 3
  const words = (n) => stageWords(n === 4 ? 3 : n);
  const jaT = (s) => `<span class="ja" lang="ja">${s}</span>`;
  // a quick question with short answers: { q, opts, a, why }
  function quick(n, short) {
    for (let i = 0; i < 60; i++) {
      const u = pick(C.of(n)), q = one(u); if (!q || q.typed || q.type === 'order' || q.audio) continue;
      if (short && !['k2r', 'r2k', 'twin', 'gapk', 'jp', 'read', 'part', 'mean'].includes(q.type)) continue;
      if (short && q.opts.some((o) => typeof o !== 'string' && K.kana(o.jp).length > 7)) continue;
      return q;
    }
    const w = pick(words(n)); return window.ENGINE.M.jp(w, { words: words(n), stage: n === 4 ? 3 : n });
  }

  const G = {
    list: [
      item('belon', '🎈', 'Pecah Belon', 'Balloon Pop', 'Pecahkan belon yang membawa jawapan betul.', 'Pop the balloon with the right answer.'),
      item('kad', '🃏', 'Padan Kad', 'Memory Match', 'Cari pasangan yang sepadan.', 'Find the cards that match.'),
      item('bina', '🧱', 'Bina Perkataan', 'Word Builder', 'Susun kana menjadi perkataan.', 'Put the kana in order to make the word.'),
      item('ayat', '🚅', 'Shinkansen Ayat', 'Sentence Bullet Train', 'Susun gerabak menjadi ayat.', 'Line up the carriages to make a sentence.'),
      item('dengar', '👂', 'Dengar & Pilih', 'Listen & Pick', 'Dengar suara Jepun dan pilih jawapan.', 'Listen to the Japanese voice and pick.'),
      item('bs', '⚡', 'Betul atau Salah', 'True or False', 'Pantas! Adakah padanan ini betul?', 'Quick! Is this match right?'),
      item('bingo', '🎱', 'Bingo Kana', 'Kana Bingo', 'Cari huruf pada kad. Dapatkan satu barisan!', 'Find the letter on your card. Get a line!'),
      item('bom', '💣', 'Bom Masa', 'Time Bomb', 'Jawab sebelum fius habis. Betul = tambah masa.', 'Answer before the fuse burns out. Right = more time.'),
    ],
    timers: [],
    later(fn, ms) { this.timers.push(setTimeout(fn, ms)); },
    stop() { this.timers.forEach((x) => { clearInterval(x); clearTimeout(x); cancelAnimationFrame(x); }); this.timers = []; window.SFX && SFX.stopMusic(); window.SAY && SAY.stop(); },
    start(id, el, n, done) { this.stop(); if (id !== 'dengar' && window.SFX) SFX.startMusic(rnd(3)); this[id](el, n, (sc, det) => { sfx(sc > 0 ? 'win' : 'lose'); done(sc, det); }); },
  };

  // ---------- shared frame: score, rounds, lives, clock ----------
  function frame(el, done, opt, makeRound) {
    let score = 0, round = 0, lives = opt.lives || 0, time = opt.time || 0, over = false;
    el.innerHTML = `<div class="game"><div class="ghud"><span>⭐ <b class="gS">0</b></span><span class="gR"></span><span class="gX"></span></div><div class="stage"></div><div class="gmsg" aria-live="polite">${opt.intro || ''}</div></div>`;
    const q = (s) => el.querySelector(s);
    const hud = () => { if (!document.body.contains(el)) return; q('.gS').textContent = score; q('.gR').textContent = opt.rounds ? `${L('Pusingan', 'Round')} ${Math.min(round, opt.rounds)}/${opt.rounds}` : ''; q('.gX').textContent = (opt.lives ? '❤️'.repeat(Math.max(0, lives)) + ' ' : '') + (opt.time ? `⏱️ ${Math.max(0, Math.ceil(time))}` : ''); };
    const msg = (h, ok) => { const m = q('.gmsg'); if (m) { m.innerHTML = h; m.className = 'gmsg ' + (ok === true ? 'ok' : ok === false ? 'bad' : ''); } };
    const end = () => { if (over) return; over = true; G.stop(); done(score, L(`${score} mata`, `${score} points`)); };
    const next = () => { if (over || !document.body.contains(el)) return; round++; if (opt.rounds && round > opt.rounds) { end(); return; } hud(); makeRound(api, round); };
    const api = {
      stage: q('.stage'), msg, end, next, get over() { return over; }, addTime(s) { time = Math.min(opt.time, time + s); }, get time() { return time; },
      right(h, wait = 1000) { if (over) return; score++; sfx('correct'); msg('✅ ' + h, true); hud(); G.later(next, wait); },
      wrong(h, wait = 2600) { if (over) return; sfx('wrong'); if (opt.lives) lives--; msg('💡 ' + h, false); hud(); G.later(opt.lives && lives <= 0 ? end : next, opt.lives && lives <= 0 ? 2000 : wait); },
    };
    if (opt.time) G.timers.push(setInterval(() => { if (!document.body.contains(el)) { G.stop(); return; } time -= 0.2; hud(); if (opt.onTick) opt.onTick(time); if (time <= 0) end(); }, 200));
    next(); return api;
  }
  // question with answer buttons
  function buttons(zone, q, cb, cls = '') {
    zone.innerHTML = `<div class="gbig">${q.q()}</div><div class="gopts ${cls}">${q.opts.map((o, i) => `<button class="gopt" data-i="${i}">${q.view(o)}</button>`).join('')}</div>`;
    const bs = [...zone.querySelectorAll('.gopt')];
    bs.forEach((b, i) => (b.onclick = () => { bs.forEach((x) => (x.disabled = true)); b.classList.add(i === q.a ? 'right' : 'wrong'); bs[q.a].classList.add('right'); cb(i === q.a); }));
  }
  // tap tiles into a tray; check when all are used
  function tray(zone, head, tiles, cls, check) {
    let used = [];
    zone.innerHTML = `<div class="gbig">${head}</div><div class="tray2 ${cls}"></div><div class="bank2 ${cls}">${tiles.map((t, i) => `<button data-i="${i}">${jaT(t)}</button>`).join('')}</div>`;
    const box = zone.querySelector('.tray2'), bank = [...zone.querySelectorAll('.bank2 button')];
    const draw = () => { box.innerHTML = used.length ? used.map((i, p) => `<button data-p="${p}">${jaT(tiles[i])}</button>`).join('') : `<em>${L('Ketik mengikut susunan', 'Tap them in order')}</em>`; bank.forEach((b, i) => (b.disabled = used.includes(i))); };
    box.onclick = (e) => { const b = e.target.closest('button'); if (b && used.length < tiles.length) { used.splice(+b.dataset.p, 1); draw(); } };
    bank.forEach((b, i) => (b.onclick = () => { used.push(i); sfx('click'); draw(); if (used.length === tiles.length) check(used.map((x) => tiles[x])); }));
    draw();
  }

  G.belon = function (el, n, done) {
    const colors = ['#d93a5e', '#2f7de1', '#1f8a5b', '#6554c0'];
    frame(el, done, { lives: 3, time: 90, intro: L('Ketik belon dengan jawapan betul!', 'Tap the balloon with the right answer!') }, (api, round) => {
      const q = quick(n, true); let busy = false, last = performance.now();
      api.stage.innerHTML = `<div class="gq wide">${q.q()}</div><div class="sky"></div>`;
      const sky = api.stage.querySelector('.sky'), w = sky.clientWidth || 320, bw = Math.min(118, w / q.opts.length - 4);
      const bs = q.opts.map((o, i) => {
        const b = document.createElement('button'); b.className = 'balloon word'; b.style.setProperty('--bc', colors[(i + round) % 4]); b.style.width = bw + 'px'; b.style.left = (i + 0.5) * (w / q.opts.length) - bw / 2 + 'px'; b.innerHTML = `<span>${q.view(o)}</span>`;
        const s = { b, i, y: 50 + rnd(60), v: 24 + rnd(12) + Math.min(round, 15) * 1.5 }; b.onclick = () => hit(s); sky.appendChild(b); return s;
      });
      const hit = (s) => { if (busy || api.over) return; busy = true; if (s.i === q.a) { s.b.classList.add('pop'); sfx('pop'); api.right(q.why(), 1200); } else { s.b.classList.add('shake'); api.wrong(q.why()); } };
      const loop = (t) => {
        if (busy || api.over || !document.body.contains(sky)) return;
        const dt = Math.min(0.05, (t - last) / 1000); last = t;
        bs.forEach((s) => { s.y += s.v * dt; s.b.style.transform = `translateY(${-s.y}px)`; });
        if (bs[q.a].y > sky.clientHeight + 110) { busy = true; api.wrong(`${L('Terlepas!', 'It got away!')} ${q.why()}`); return; }
        G.timers.push(requestAnimationFrame(loop));
      };
      G.timers.push(requestAnimationFrame(loop));
    });
  };

  G.kad = function (el, n, done) {
    const kana = n <= 2, pairs = kana ? shuffle(stageKana(n)).reduce((a, c) => (a.length < 6 && !a.some((x) => K.of(x.c) === K.of(c)) ? [...a, { c }] : a), [])
      : shuffle(words(n)).reduce((a, w) => (a.length < 6 && K.kana(w.jp).length < 7 && !a.some((x) => sameWord(x.w, w)) ? [...a, { w }] : a), []);
    const cards = shuffle(pairs.flatMap((x, k) => (kana ? [{ k, h: jaT(x.c), t: 'a', s: x.c }, { k, h: n === 2 ? jaT(K.toHira(x.c)) : K.of(x.c), t: 'q' }] : [{ k, h: ja(x.w), t: 'a', s: voiceOf(x.w) }, { k, h: x.w.pic ? `<span class="cardpic">${x.w.pic}</span><small>${tr(x.w)}</small>` : tr(x.w), t: 'q' }])));
    let open = [], ok = 0, moves = 0, lock = false;
    el.innerHTML = `<div class="game"><div class="ghud"><span>🔁 ${L('Langkah', 'Moves')}: <b class="mv">0</b></span><span>✅ <b class="mt">0</b>/6</span></div><div class="cards">${cards.map((c, i) => `<button class="mcard ${c.t}" data-i="${i}" aria-label="${L('Kad', 'Card')} ${i + 1}"><span class="back">✦</span><span class="front">${c.h}</span></button>`).join('')}</div><div class="gmsg" aria-live="polite">${n === 1 ? L('Padankan hiragana dengan bunyinya.', 'Match each hiragana to its sound.') : n === 2 ? L('Padankan katakana dengan kembar hiragananya.', 'Match each katakana to its hiragana twin.') : L('Padankan perkataan dengan maksudnya.', 'Match each word to its meaning.')}</div></div>`;
    const bs = [...el.querySelectorAll('.mcard')], msg = el.querySelector('.gmsg');
    bs.forEach((b, i) => (b.onclick = () => {
      if (lock || open.includes(i) || b.classList.contains('match')) return;
      b.classList.add('flip'); sfx('flip'); open.push(i); if (cards[i].s && window.SAY) SAY.speak(cards[i].s);
      if (open.length < 2) return;
      moves++; el.querySelector('.mv').textContent = moves; const [x, y] = open, x1 = pairs[cards[x].k];
      if (cards[x].k === cards[y].k) {
        ok++; el.querySelector('.mt').textContent = ok; [x, y].forEach((j) => bs[j].classList.add('match')); open = []; sfx('correct'); msg.className = 'gmsg ok';
        msg.innerHTML = '✅ ' + (kana ? `${jaT(x1.c)} = <b>${K.of(x1.c)}</b>` : full(x1.w));
        if (ok === 6) G.later(() => done(Math.max(4, 20 - moves), L(`Siap dalam ${moves} langkah`, `Done in ${moves} moves`)), 900);
      } else { lock = true; G.later(() => { [x, y].forEach((j) => bs[j].classList.remove('flip')); open = []; lock = false; }, 950); }
    }));
  };

  G.bina = function (el, n, done) {
    const list = shuffle(words(n).filter((w) => { const l = K.kana(w.jp).length; return l >= 2 && l <= 7 && !/\{/.test(w.jp); })).slice(0, 8);
    frame(el, done, { rounds: list.length, lives: 3 }, (api, r) => {
      const w = list[r - 1], k = K.kana(w.jp); let t = shuffle([...k]), g = 0; while (t.join('') === k && g++ < 20) t = shuffle([...k]);
      tray(api.stage, `${w.pic || ''} ${tr(w)} ${rj(w)}`, t, '', (a) => (a.join('') === k ? (window.SAY && SAY.speak(voiceOf(w)), api.right(full(w), 1500)) : api.wrong(full(w))));
    });
  };

  G.ayat = function (el, n, done) {
    const all = C.units.flatMap((u) => u.sents).filter((s) => s.order), list = shuffle(all).slice(0, 7);
    frame(el, done, { rounds: list.length, lives: 3 }, (api, r) => {
      const s = list[r - 1], q = window.ENGINE.M.order(s);
      tray(api.stage, `<div class="loco">🚅</div>${tr(s)} ${rj(s)}`, q.tiles, 'wrd', (a) => (q.ok(a) ? (window.SAY && SAY.speak(voiceOf(s)), api.right(full(s), 1900)) : api.wrong(full(s), 3200)));
    });
  };

  G.dengar = function (el, n, done) {
    if (!window.SAY || !SAY.ok('ja')) {
      el.innerHTML = `<div class="game"><div class="gmsg">🔇 ${L('Permainan ini memerlukan suara Jepun, dan peranti ini belum ada. Ibu bapa boleh menambahnya dalam tetapan peranti (Teks kepada pertuturan, bahasa Jepun). Cuba permainan lain dahulu!', 'This game needs a Japanese voice, and this device has none yet. A parent can add one in the device settings (Text-to-speech, Japanese). Try another game for now!')}</div></div>`; return;
    }
    const M = window.ENGINE.M;
    frame(el, done, { rounds: 10, lives: 3 }, (api) => {
      const us = C.of(n), u = pick(us), kana = u.kana.filter((c) => !window.ENGINE.NOQUIZ.includes(c));
      const q = u.sents.length ? M.shear(pick(u.sents), u) : kana.length && rnd(2) ? M.khear(pick(kana), u) : M.hear(pick(u.words), u);
      buttons(api.stage, q, (ok) => (ok ? api.right(q.why(), 1400) : api.wrong(q.why())), 'one2'); SAY.speak(q.say);
    });
  };

  G.bs = function (el, n, done) {
    frame(el, done, { time: 60, intro: L('Betul atau salah?', 'True or false?') }, (api) => {
      const kana = n <= 2 && rnd(2), truth = rnd(2) === 1; let left, right, why;
      if (kana) { const c = pick(stageKana(n)), alike = K.alike(c).filter((x) => K.of(x) && K.of(x) !== K.of(c)), d = truth ? c : pick(alike.length ? alike : stageKana(n).filter((x) => K.of(x) !== K.of(c))); left = jaT(c); right = K.of(d); why = `${jaT(c)} = <b>${K.of(c)}</b>`; }
      else { const ws = words(n), w = pick(ws), d = truth ? w : pick(ws.filter((x) => !sameWord(x, w))); left = ja(w) + rj(w); right = `${d.pic || ''} ${tr(d)}`; why = full(w); }
      api.stage.innerHTML = `<div class="bs-card">${left}<div class="eq">=</div><div class="bs-r">${right}</div></div><div class="bs-btns"><button class="btn ok" data-v="1">✔ ${L('Betul', 'True')}</button><button class="btn no" data-v="0">✘ ${L('Salah', 'False')}</button></div>`;
      const bs = api.stage.querySelectorAll('.bs-btns button');
      bs.forEach((b) => (b.onclick = () => { bs.forEach((x) => (x.disabled = true)); const good = (b.dataset.v === '1') === truth; api.stage.querySelector('.bs-card').classList.add(good ? 'good' : 'nope'); good ? api.right(why, 600) : api.wrong(why, 1900); }));
    });
  };

  G.bingo = function (el, n, done) {
    const set = n === 2 ? stageKana(2) : stageKana(1), card = shuffle(set).reduce((a, c) => (a.length < 16 && !a.some((x) => K.of(x) === K.of(c)) ? [...a, c] : a), []);
    const calls = shuffle(card), mark = new Set(); let i = 0, miss = 0;
    const LINES = [...[0, 1, 2, 3].map((r) => [0, 1, 2, 3].map((c) => r * 4 + c)), ...[0, 1, 2, 3].map((c) => [0, 1, 2, 3].map((r) => r * 4 + c)), [0, 5, 10, 15], [3, 6, 9, 12]];
    el.innerHTML = `<div class="game"><div class="ghud"><span>❤️ <b class="lv">5</b></span><span>✅ <b class="mk2">0</b></span></div><div class="gq wide bcall"></div><div class="bingo">${card.map((c, j) => `<button class="cell" data-j="${j}">${jaT(c)}</button>`).join('')}</div><div class="gmsg" aria-live="polite">${L('Cari huruf untuk bunyi di atas.', 'Find the letter for the sound above.')}</div></div>`;
    const msg = el.querySelector('.gmsg');
    const call = () => { while (i < 16 && mark.has(card.indexOf(calls[i]))) i++; el.querySelector('.bcall').innerHTML = K.of(calls[i]); if (window.SAY) SAY.speak(calls[i]); };
    const end = (win) => { G.stop(); done(win ? Math.max(5, 20 - miss * 2 - Math.max(0, mark.size - 4)) : mark.size, win ? L('BINGO! Satu barisan lengkap', 'BINGO! You got a line') : L(`${mark.size} huruf ditanda`, `${mark.size} letters marked`)); };
    el.querySelectorAll('.cell').forEach((b) => (b.onclick = () => {
      const j = +b.dataset.j; if (mark.has(j) || miss >= 5) return;
      if (card[j] === calls[i]) { mark.add(j); b.classList.add('mark'); sfx('correct'); el.querySelector('.mk2').textContent = mark.size; msg.className = 'gmsg ok'; msg.innerHTML = `✅ ${jaT(card[j])} = <b>${K.of(card[j])}</b>`; if (LINES.some((l) => l.every((x) => mark.has(x)))) { G.later(() => end(true), 700); miss = 9; return; } i++; call(); }
      else { miss++; sfx('wrong'); b.classList.add('shake'); G.later(() => b.classList.remove('shake'), 400); el.querySelector('.lv').textContent = 5 - miss; msg.className = 'gmsg bad'; msg.innerHTML = `💡 ${jaT(card[j])} = <b>${K.of(card[j])}</b>. ${L('Cari', 'Look for')} <b>${K.of(calls[i])}</b>.`; if (miss >= 5) G.later(() => end(false), 1500); }
    }));
    call();
  };

  G.bom = function (el, n, done) {
    const tick = (t) => { const f = el.querySelector('.fuse i'); if (f) f.style.width = Math.max(0, (t / 30) * 100) + '%'; };
    frame(el, (s, d) => { sfx('boom'); done(s, d); }, { time: 30, onTick: tick, intro: L('Betul: +4 saat. Salah: −3 saat.', 'Right: +4 seconds. Wrong: −3 seconds.') }, (api) => {
      const q = quick(n); api.stage.innerHTML = '<div class="bomb"><span class="bomb-i">💣</span><div class="fuse"><i></i></div></div><div class="bz"></div>'; tick(api.time);
      buttons(api.stage.querySelector('.bz'), q, (ok) => { api.addTime(ok ? 4 : -3); ok ? api.right(q.why(), 700) : api.wrong(q.why(), 2000); }, 'one2');
    });
  };
  window.GAMES = G;
})();
