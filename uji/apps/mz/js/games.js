/* Permainan muzik / music games (BM / EN). Soalan diambil daripada bank nota tahun yang dipilih.
   Setiap kesilapan diterangkan supaya murid faham. */
(function () {
  const L = (a, b) => window.L(a, b);
  const E = window.ENGINE, M = window.MZ, V = M.V, { tx, two, cap } = E;
  const rnd = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const lv = (t) => t;
  const raws = (t) => window.CURRICULUM[t].units.filter((u) => u.raw).map((u) => u.raw);

  // fact = { expr, ans, wr:[…], why }: a short question from this year's topics; avoids recent repeats
  let recent = [];
  function fact(t, max = 40) {
    const units = window.CURRICULUM[t].units.filter((u) => u.raw);
    for (let g = 0; g < 200; g++) {
      const u = pick(units), sp = u.specs().filter((s) => !s.kb && !s.gen && !/^(Tf|Kx|Ks)/.test(s.grp));
      const s = pick(sp), id = t + u.id + s.grp + s.fact; if (g < 150 && recent.includes(id)) continue;
      const q = s.make(); if (q.choices.length < 3 || q.choices.some((c) => c.length > max) || q.q.length > 190) continue;
      recent.push(id); if (recent.length > 60) recent.shift();
      return { expr: q.q, ans: q.answer, wr: q.choices.filter((c) => c !== q.answer), why: q.steps.slice(0, -1).join(' ') };
    }
  }
  /** six term/meaning pairs with no repeated term or meaning */
  function pairsFor(t) {
    const all = shuffle(raws(t).flatMap((u) => (u.T || []).flatMap((T) => T.rows.map(([a, b]) => ({ T, a: tx(a), b: tx(b) })))));
    const out = [], used = new Set();
    for (const max of [38, 46, 80]) for (const p of all) {
      if (out.length === 6) break;
      if (p.a.length > 26 || p.b.length > max || used.has(p.a) || used.has(p.b)) continue;
      used.add(p.a); used.add(p.b); out.push({ expr: cap(p.a), ans: p.b, why: `<b>${cap(p.a)}</b>: ${p.b}` });
    }
    return out;
  }
  const item = (id, icon, ms, en, dms, den) => ({ id, icon, get name() { return L(ms, en); }, get desc() { return L(dms, den); } });

  const QUIET = ['telinga', 'rentak', 'ulang', 'not']; // permainan mendengar: tiada muzik latar
  const G = {
    list: [
      item('kumpul', '🧺', 'Masuk Bakul', 'Sorting Baskets', 'Masukkan setiap benda ke dalam kumpulan yang betul.', 'Put each thing into the right group.'),
      item('telinga', '👂', 'Telinga Tajam', 'Sharp Ears', 'Dengar bunyi, kemudian pilih jawapan yang sepadan.', 'Listen to the sound, then choose the matching answer.'),
      item('rentak', '🥁', 'Gema Rentak', 'Rhythm Echo', 'Dengar rentak, kemudian ketuk semula.', 'Listen to the rhythm, then tap it back.'),
      item('ulang', '🎶', 'Ulang Melodi', 'Melody Memory', 'Ingat dan mainkan semula not mengikut urutan.', 'Remember the notes and play them back in order.'),
      item('not', '🎼', 'Kejar Not', 'Note Chase', 'Baca atau dengar not secepat mungkin.', 'Read or hear the notes as fast as you can.'),
      item('urutan', '🪜', 'Susun Urutan', 'Put in Order', 'Susun peringkat dan proses mengikut urutan.', 'Put stages and processes in order.'),
      item('detektif', '🕵️', 'Detektif Muzik', 'Music Detective', 'Guna klu untuk meneka. Kurang klu, lebih mata!', 'Use the clues to guess. Fewer clues, more points!'),
      item('kata', '🔤', 'Kata Muzik', 'Music Words', 'Susun huruf menjadi istilah muzik.', 'Unscramble the letters into a music word.'),
      item('kad', '🃏', 'Padan Kad', 'Memory Match', 'Padankan istilah dengan maksudnya.', 'Match each term to its meaning.'),
      item('belon', '🎈', 'Pecah Belon', 'Balloon Pop', 'Pecahkan belon jawapan betul sebelum ia terbang!', 'Pop the right answer before it floats away!'),
      item('bs', '⚡', 'Betul atau Salah', 'True or False', 'Tentukan sama ada jawapan yang ditunjukkan betul.', 'Decide whether the answer shown is true.'),
      item('lumba', '🏎️', 'Lumba Kereta', 'Car Race', 'Jawab betul untuk memecut! Kalahkan kereta robot.', 'Answer correctly to speed up! Beat the robot car.'),
      item('menara', '🏗️', 'Bina Menara', 'Tower Builder', 'Setiap jawapan betul menambah satu blok.', 'Every right answer adds a block.'),
      item('bom', '💣', 'Bom Masa', 'Time Bomb', 'Jawab sebelum fius habis! Betul = tambah masa.', 'Answer before the fuse burns out! Right = more time.'),
    ],
    timers: [],
    stop() { M.stop(); this.timers.forEach((x) => { clearInterval(x); clearTimeout(x); cancelAnimationFrame(x); }); this.timers = []; window.SFX && SFX.stopMusic(); },
    start(id, el, t, done) { this.stop(); this._ended = false; const fin = (sc, det) => { window.SFX && (sc > 0 ? SFX.win() : SFX.lose()); done(sc, det); }; window.SFX && !QUIET.includes(id) && SFX.startMusic(Math.floor(Math.random() * 3)); this[id](el, t, fin); },

    // ---------- 1. PECAH BELON / BALLOON POP ----------
    belon(el, t, done) {
      let score = 0, lives = 3, time = 75, cur = null, balloons = [], last = performance.now();
      el.innerHTML = `<div class="game">
        <div class="ghud"><span>⭐ <b id="gS">0</b></span><span id="gQ" class="gq"></span><span>❤️ <b id="gL">3</b> · ⏱️ <b id="gT">75</b></span></div>
        <div class="sky" id="sky"></div><div class="gmsg" id="gM">${L('Ketik belon dengan jawapan betul!', 'Tap the balloon with the right answer!')}</div></div>`;
      const sky = el.querySelector('#sky');
      const colors = ['#ff7a59', '#4c9aff', '#36b37e', '#ffab00', '#6554c0', '#ff5d8f'];
      const next = () => {
        balloons.forEach((b) => b.el.remove()); balloons = [];
        cur = fact(t, 24);
        el.querySelector('#gQ').innerHTML = cur.expr;
        const opts = shuffle([cur.ans, ...cur.wr]);
        const w = sky.clientWidth || 320;
        opts.forEach((v, i) => {
          const b = document.createElement('button');
          b.className = 'balloon'; b.style.setProperty('--bc', colors[(i + score) % colors.length]);
          b.innerHTML = `<span>${v}</span>`;
          const longest = Math.max(...String(v).replace(/<[^>]*>/g, '').split(/[\s-]+/).map((s) => s.length));
          if (longest > 8) b.firstChild.style.fontSize = Math.max(8.5, (w < 480 ? 112 : 150) / longest) + 'px';
          const bw = w < 480 ? 84 : 104, x = (i + 0.5) * (w / opts.length) - bw / 2;
          const o = { el: b, v, y: 40 + rnd(0, 60), x, sp: 20 + rnd(0, 8) + Math.min(score, 15) * 1.4 };
          b.style.left = x + 'px';
          b.onclick = () => hit(o);
          sky.appendChild(b); balloons.push(o);
        });
      };
      const msg = (h, ok) => { const m = el.querySelector('#gM'); m.innerHTML = h; m.className = 'gmsg ' + (ok ? 'ok' : 'bad'); };
      const hit = (o) => {
        if (o.v === cur.ans) { score++; o.el.classList.add('pop'); window.SFX && SFX.pop(); window.SFX && SFX.correct(); msg(`🎉 ${L('Betul!', 'Correct!')} ${cur.ans}`, true); setTimeout(next, 260); }
        else { lives--; o.el.classList.add('shake'); window.SFX && SFX.wrong(); msg(`💡 <b>${cur.ans}</b>. ${cur.why}`, false); if (lives > 0) setTimeout(next, 2200); }
        upd();
      };
      const upd = () => { el.querySelector('#gS').textContent = score; el.querySelector('#gL').textContent = lives; el.querySelector('#gT').textContent = Math.max(0, Math.ceil(time)); if (lives <= 0 || time <= 0) end(); };
      const end = () => { if (this._ended) return; this._ended = true; this.stop(); done(score, L(`${score} belon betul`, `${score} correct balloons`)); };
      const loop = (now) => {
        if (!document.body.contains(el)) return;
        const dt = Math.min(0.05, (now - last) / 1000); last = now;
        time -= dt;
        const H = sky.clientHeight || 380;
        let escaped = false;
        balloons.forEach((b) => { b.y += b.sp * dt; b.el.style.transform = `translateY(${-b.y}px)`; if (b.y > H + 130 && b.v === cur.ans) escaped = true; });
        if (escaped) { lives--; window.SFX && SFX.wrong(); msg(`💨 ${L('Terlepas!', 'It got away!')} <b>${cur.ans}</b>. ${cur.why}`, false); next(); }
        upd();
        if (!this._ended) this.timers.push(requestAnimationFrame(loop));
      };
      next(); this.timers.push(requestAnimationFrame(loop));
    },

    // ---------- 2. PADAN KAD / MEMORY MATCH ----------
    kad(el, t, done) {
      const pairs = pairsFor(t);
      const cards = shuffle(pairs.flatMap((f, i) => [{ k: i, txt: f.expr, type: 'q' }, { k: i, txt: f.ans, type: 'a' }]));
      let open = [], matched = 0, moves = 0, start = Date.now(), lock = false;
      el.innerHTML = `<div class="game"><div class="ghud"><span>🔁 ${L('Langkah', 'Moves')}: <b id="gMv">0</b></span><span>✅ <b id="gMt">0</b>/6</span><span>⏱️ <b id="gT">0</b>s</span></div>
        <div class="cards">${cards.map((c, i) => `<button class="mcard ${c.type}" data-i="${i}"><span class="back">?</span><span class="front">${c.txt}</span></button>`).join('')}</div>
        <div class="gmsg" id="gM">${L('Padankan setiap istilah dengan maksudnya.', 'Match each term with its meaning.')}</div></div>`;
      this.timers.push(setInterval(() => { const e = el.querySelector('#gT'); if (e) e.textContent = Math.round((Date.now() - start) / 1000); }, 500));
      el.querySelectorAll('.mcard').forEach((b) => b.onclick = () => {
        const i = +b.dataset.i; if (lock || b.classList.contains('flip')) return;
        b.classList.add('flip'); open.push(i); window.SFX && SFX.flip();
        if (open.length === 2) {
          moves++; lock = true; el.querySelector('#gMv').textContent = moves;
          const [a, c] = open.map((x) => cards[x]); const bs = open.map((x) => el.querySelector(`.mcard[data-i="${x}"]`));
          const m = el.querySelector('#gM');
          if (a.k === c.k && a.type !== c.type) {
            matched++; window.SFX && SFX.correct(); bs.forEach((x) => x.classList.add('match')); el.querySelector('#gMt').textContent = matched;
            const f = pairs[a.k]; m.innerHTML = `✅ ${f.why}`; m.className = 'gmsg ok';
            open = []; lock = false;
            if (matched === 6) { this.stop(); const secs = Math.round((Date.now() - start) / 1000); setTimeout(() => done(Math.max(10, 120 - moves * 4 - Math.floor(secs / 3)), L(`${moves} langkah, ${secs} saat`, `${moves} moves, ${secs} seconds`)), 700); }
          } else {
            const q = a.type === 'q' ? pairs[a.k] : c.type === 'q' ? pairs[c.k] : null;
            m.innerHTML = q ? `💡 ${L('Petunjuk', 'Hint')}: ${q.why}` : L('Dua maksud. Terbalikkan satu kad istilah (kuning) juga.', 'Two meanings. Flip a term card (yellow) too.'); m.className = 'gmsg bad'; window.SFX && SFX.wrong();
            this.timers.push(setTimeout(() => { bs.forEach((x) => x.classList.remove('flip')); open = []; lock = false; }, 1700));
          }
        }
      });
    },

    // ---------- 3. BETUL ATAU SALAH / TRUE OR FALSE ----------
    bs(el, t, done) {
      let score = 0, combo = 0, time = 60, cur, shownTrue, wait = false;
      el.innerHTML = `<div class="game"><div class="ghud"><span>⭐ <b id="gS">0</b></span><span>🔥 ${L('Kombo', 'Combo')} <b id="gC">0</b></span><span>⏱️ <b id="gT">60</b></span></div>
        <div class="bs-card" id="bsQ"></div>
        <div class="bs-btns"><button class="btn big ok" id="bT">✔ ${L('Betul', 'True')}</button><button class="btn big no" id="bF">✘ ${L('Salah', 'False')}</button></div>
        <div class="gmsg" id="gM">${L('Tekan ← (Salah) atau → (Betul) pada papan kekunci.', 'Press ← (False) or → (True) on the keyboard.')}</div></div>`;
      const next = () => { wait = false; cur = fact(t); shownTrue = Math.random() < 0.5; const v = shownTrue ? cur.ans : pick(cur.wr); el.querySelector('#bsQ').innerHTML = `${cur.expr}<em>${v}</em>`; el.querySelector('#bsQ').className = 'bs-card'; };
      const ans = (saysTrue) => {
        if (time <= 0 || wait) return; wait = true;
        const m = el.querySelector('#gM'), q = el.querySelector('#bsQ');
        if (saysTrue === shownTrue) { combo++; window.SFX && (combo >= 3 ? SFX.combo(combo) : SFX.correct()); score += 1 + Math.floor(combo / 5); q.classList.add('good'); m.innerHTML = `✅ ${L('Ya!', 'Yes!')} ${cur.ans}`; m.className = 'gmsg ok'; }
        else { combo = 0; window.SFX && SFX.wrong(); q.classList.add('nope'); m.innerHTML = `💡 <b>${cur.ans}</b>. ${cur.why}`; m.className = 'gmsg bad'; time -= 2; }
        el.querySelector('#gS').textContent = score; el.querySelector('#gC').textContent = combo;
        this.timers.push(setTimeout(next, saysTrue === shownTrue ? 900 : 2400));
      };
      el.querySelector('#bT').onclick = () => ans(true);
      el.querySelector('#bF').onclick = () => ans(false);
      const key = (e) => { if (e.key === 'ArrowRight') ans(true); if (e.key === 'ArrowLeft') ans(false); };
      document.addEventListener('keydown', key);
      this.timers.push(setInterval(() => {
        time -= 1; const tt = el.querySelector('#gT'); if (tt) tt.textContent = Math.max(0, time);
        if (time <= 0 || !document.body.contains(el)) { document.removeEventListener('keydown', key); this.stop(); if (document.body.contains(el)) done(score, L(`${score} mata`, `${score} points`)); }
      }, 1000));
      next();
    },
  };
  G.later = function (fn, ms) { this.timers.push(setTimeout(fn, ms)); };
  const later = (fn, ms) => G.later(fn, ms);

  // ---------- generic round-based frame ----------
  function frame(el, done, opt, makeRound) {
    let score = 0, round = 0, lives = opt.lives || 0, time = opt.time || 0, over = false;
    el.innerHTML = `<div class="game"><div class="ghud"><span>⭐ <b class="gS">0</b></span><span class="gR"></span><span class="gX"></span></div>
      <div class="stage"></div><div class="gmsg">${opt.intro || ''}</div></div>`;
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
      right(h, pts = 1, wait = 750) { if (over) return; score += pts; window.SFX && SFX.correct(); msg('✅ ' + h, true); hud(); if (opt.onRight) opt.onRight(); if (!opt.manual) later(next, wait); },
      wrong(h, advance = true) { if (over) return; window.SFX && SFX.wrong(); if (opt.lives) lives--; msg('💡 ' + h, false); hud(); if (opt.onWrong) opt.onWrong(); if (opt.lives && lives <= 0) { later(() => end(), 1800); return; } if (advance && !opt.manual) later(next, 3000); },
      next: () => next(), end,
    };
    function next() { if (over || !document.body.contains(el)) return; round++; if (opt.rounds && round > opt.rounds) { end(); return; } hud(); makeRound(api, round); }
    if (opt.time) G.timers.push(setInterval(() => { if (!document.body.contains(el)) { G.stop(); return; } time -= 1; hud(); if (time <= 0) end(); }, 1000));
    next();
    return api;
  }
  const mcqButtons = (opts, cls = '') => `<div class="gopts ${cls}">${opts.map((o, i) => `<button class="gopt" data-i="${i}">${o}</button>`).join('')}</div>`;
  function factRound(api, t, extra = '') {
    const f = fact(t), opts = shuffle([f.ans, ...f.wr]);
    api.stage.innerHTML = `${extra}<div class="gbig">${f.expr}</div>${mcqButtons(opts)}`;
    api.stage.querySelectorAll('.gopt').forEach((b) => (b.onclick = () => {
      api.stage.querySelectorAll('.gopt').forEach((x) => (x.disabled = true));
      if (opts[+b.dataset.i] === f.ans) { b.classList.add('right'); api.right(`${f.ans}`); }
      else { b.classList.add('wrong'); api.wrong(`<b>${f.ans}</b>. ${f.why}`); }
    }));
    return f;
  }
  // 5. LUMBA KERETA / CAR RACE
  G.lumba = (el, t, done) => {
    let me = 0, bot = 0;
    const api = frame(el, done, { manual: true, label: () => L('Garisan penamat 🏁', 'Finish line 🏁'), intro: L('Setiap jawapan betul = pecut ke hadapan!', 'Every right answer = zoom forward!') }, (api) => {
      if (!api.stage.querySelector('.track')) api.stage.innerHTML = `<div class="track"><div class="lane"><span class="car me">🏎️</span><span class="flag">🏁</span></div><div class="lane"><span class="car bot">🚙</span><span class="flag">🏁</span></div></div><div class="qzone"></div>`;
      const zone = api.stage.querySelector('.qzone');
      const f = fact(t), opts = shuffle([f.ans, ...f.wr]);
      zone.innerHTML = `<div class="gbig">${f.expr}</div>${mcqButtons(opts)}`;
      zone.querySelectorAll('.gopt').forEach((b) => (b.onclick = () => {
        zone.querySelectorAll('.gopt').forEach((x) => (x.disabled = true));
        const ok = opts[+b.dataset.i] === f.ans;
        if (ok) { window.SFX && SFX.whoosh(); me = Math.min(100, me + 10); api.right(`${f.ans} — vroom! 💨`); }
        else { api.wrong(`<b>${f.ans}</b>. ${f.why}`); }
        draw(); if (me >= 100) { api.score += 5; return api.end(L('Anda menang perlumbaan! 🏆', 'You won the race! 🏆')); }
        later(() => api.next(), ok ? 600 : 2600);
      }));
    });
    const draw = () => { const a = el.querySelector('.car.me'), b = el.querySelector('.car.bot'); if (a) a.style.left = `calc(${me}% * .86)`; if (b) b.style.left = `calc(${bot}% * .86)`; };
    const sp = [1.6, 1.45, 1.3, 1.2, 1.1, 1.05, 1.6][t - 1];
    G.timers.push(setInterval(() => { if (api.over) return; bot += sp * 0.32; draw(); if (bot >= 100) api.end(L('Robot menang kali ini — cuba lagi! 🤖', 'The robot won this time — try again! 🤖')); }, 500));
  };

  // 6. BINA MENARA / TOWER BUILDER
  G.menara = (el, t, done) => {
    let h = 0;
    const cols = ['#ff7a59', '#4c9aff', '#36b37e', '#ffab00', '#6554c0', '#00b8d9', '#ff5d8f'];
    const draw = (stage) => { const tw = stage.querySelector('.tower'); if (tw) tw.innerHTML = Array.from({ length: h }, (_, i) => `<i style="background:${cols[i % cols.length]};width:${70 - (i % 3) * 6}%"></i>`).join('') || `<em>${L('Mula membina!', 'Start building!')}</em>`; };
    frame(el, done, { rounds: 15, intro: L('Betul = tambah blok. Salah = blok paling atas jatuh!', 'Right = add a block. Wrong = the top block falls!'), onRight: () => { h++; draw(el.querySelector('.stage')); }, onWrong: () => { h = Math.max(0, h - 1); const tw = el.querySelector('.tower i:last-child'); tw && tw.classList.add('fall'); window.SFX && SFX.whoosh(); later(() => draw(el.querySelector('.stage')), 400); } }, (api) => {
      api.stage.innerHTML = `<div class="tower-wrap"><div class="tower"></div><div class="qside"></div></div>`;
      draw(api.stage);
      factRound({ ...api, right: api.right, wrong: api.wrong, stage: api.stage.querySelector('.qside') }, t);
    });
  };

  // ---------- BOM MASA / TIME BOMB ----------
  G.bom = (el, t, done) => {
    let fuse = 22; const MAX = 28;
    const api = frame(el, done, { manual: true, label: () => '', intro: L('Betul = +6 saat. Salah = −3 saat. Jangan biar bom meletup!', 'Right = +6 s. Wrong = −3 s. Don\'t let the bomb go off!') }, (api) => {
      const f = fact(t), opts = shuffle([f.ans, ...f.wr]);
      api.stage.innerHTML = `<div class="bomb"><span class="bomb-i">💣</span><div class="fuse"><i></i></div></div><div class="gbig">${f.expr}</div>${mcqButtons(opts)}`;
      drawFuse();
      api.stage.querySelectorAll('.gopt').forEach((b) => (b.onclick = () => {
        api.stage.querySelectorAll('.gopt').forEach((x) => (x.disabled = true));
        if (opts[+b.dataset.i] === f.ans) { window.SFX && SFX.correct(); fuse = Math.min(MAX, fuse + 6); api.score += 1; api.msg(`✅ ${f.ans} (+6 s)`, true); later(() => api.next(), 300); }
        else { window.SFX && SFX.wrong(); fuse -= 3; api.msg(`💡 <b>${f.ans}</b>. ${f.why} (−3 s)`, false); later(() => api.next(), 2600); }
        drawFuse();
      }));
    });
    function drawFuse() { const i = el.querySelector('.fuse i'); if (i) { i.style.width = Math.max(0, (fuse / MAX) * 100) + '%'; i.style.background = fuse < 5 ? '#e5484d' : '#ffab00'; } }
    G.timers.push(setInterval(() => { if (api.over || !document.body.contains(el)) return; fuse -= 0.1; drawFuse(); if (Math.abs(fuse % 1) < 0.1 && fuse < 5) window.SFX && SFX.tick(); if (fuse <= 0) { window.SFX && SFX.boom(); const b = el.querySelector('.bomb-i'); if (b) b.textContent = '💥'; api.end(L(`${api.score} soalan sebelum meletup!`, `${api.score} answers before the bang!`)); } }, 100));
  };

  const lock = (api) => api.stage.querySelectorAll('button').forEach((x) => (x.disabled = true));

  // ---------- MASUK BAKUL / SORTING ----------
  G.kumpul = (el, t, done) => {
    const Ks = raws(t).flatMap((u) => u.K || []); let bag = [];
    frame(el, done, { rounds: 12, lives: 4, intro: L('Ketik bakul yang betul.', 'Tap the right basket.') }, (api) => {
      if (!bag.length) bag = shuffle(Ks).slice(0, 4).flatMap((K) => shuffle(K.cats.flatMap((c, i) => c[1].map((x) => [K, i, x]))).slice(0, 3));
      const [K, i, x] = bag.shift();
      api.stage.innerHTML = `<div class="gbig">${tx(K.h)}</div><div class="bigitem">${tx(x)}</div><div class="bins">${K.cats.map((c, j) => `<button class="bin" data-i="${j}">${cap(tx(c[0]))}</button>`).join('')}</div>`;
      api.stage.querySelectorAll('.bin').forEach((b) => (b.onclick = () => {
        lock(api); const ok = +b.dataset.i === i, c = K.cats[i]; b.classList.add(ok ? 'right' : 'wrong');
        ok ? api.right(`${tx(x)}: ${tx(c[0])}`, 1, 900) : (api.stage.querySelectorAll('.bin')[i].classList.add('right'), api.wrong(`${tx(x)}: <b>${tx(c[0])}</b>. ${tx(c[2] || '')}`));
      }));
    });
  };

  // ---------- TELINGA TAJAM / SHARP EARS ----------
  G.telinga = (el, t, done) => {
    const pool = window.CURRICULUM[t].units.filter((u) => u.raw).flatMap((u) => u.specs().filter((s) => s.aud)); let recent = '';
    frame(el, done, { rounds: 10, lives: 4, intro: L('Tekan ▶ untuk mendengar. Boleh dengar banyak kali.', 'Press ▶ to listen. You can listen as many times as you like.') }, (api) => {
      let q; for (let g = 0; g < 30; g++) { q = pick(pool).make(); if ((q.key || q.q) !== recent) break; } recent = q.key || q.q;
      api.stage.innerHTML = `<div class="gbig">${q.q}</div>${mcqButtons(q.choices)}`;
      const p = api.stage.querySelector('.play'); if (p) later(() => { if (document.body.contains(p) && !p.classList.contains('on')) p.click(); }, 350);
      api.stage.querySelectorAll('.gopt').forEach((b) => (b.onclick = () => {
        M.stop(); lock(api); const ok = q.choices[+b.dataset.i] === q.answer, why = q.steps.join(' '); b.classList.add(ok ? 'right' : 'wrong');
        if (!ok) api.stage.querySelectorAll('.gopt')[q.choices.indexOf(q.answer)].classList.add('right');
        ok ? api.right(why, 1, 1500) : api.wrong(why);
      }));
    });
  };

  // ---------- GEMA RENTAK / RHYTHM ECHO ----------
  // Yang dinilai ialah nisbah jarak antara ketukan, jadi murid boleh mengetuk lebih cepat atau lambat asalkan coraknya sama.
  const BEAT = { q: 1, h: 2 };
  function pattern(t) {
    let left = t <= 2 ? 4 : t <= 4 ? 6 : 8; const o = [];
    while (left > 0) { const c = left >= 2 && Math.random() < 0.36 ? 'h' : t >= 5 && o.length && left > 1 && o[o.length - 1][0] !== 'R' && Math.random() < 0.2 ? 'Rq' : 'q'; o.push(c); left -= c === 'h' ? 2 : 1; }
    return new Set(o).size < 2 ? pattern(t) : o;
  }
  /** gaps between the notes that sound, in beats */
  function gaps(p) { const g = []; let cur = null; p.forEach((c) => { if (c[0] === 'R') { if (cur != null) cur += 1; } else { if (cur != null) g.push(cur); cur = BEAT[c]; } }); return g; }
  /** -1 = right; otherwise the index of the first gap that is too far off */
  function judge(want, times) {
    const got = times.slice(1).map((x, i) => x - times[i]), unit = got.reduce((a, b) => a + b, 0) / want.reduce((a, b) => a + b, 0);
    let bad = -1, off = 0; want.forEach((w, i) => { const e = Math.abs(got[i] / unit - w) / w; if (e > 0.36 && e > off) { off = e; bad = i; } }); return bad;
  }
  G.rentak = (el, t, done) => {
    frame(el, done, { rounds: 8, lives: 4, intro: L('Dengar dahulu, kemudian ketuk gendang mengikut corak yang sama.', 'Listen first, then tap the drum in the same pattern.') }, (api) => {
      const p = pattern(t), n = p.filter((c) => c[0] !== 'R').length, want = gaps(p), s = p.map((c) => (c[0] === 'R' ? c : 'x' + c)).join(' ');
      const pic = t <= 2 ? V.ikon(p.map((c) => BEAT[c]), '🥁') : M.staf(s + ' ||', { line: true, z: 1.5 });
      const part = [{ s: 'xq xq xq xq', i: 'klik', bpm: 92, v: 0.4, after: 0 }, { s, i: 'kompang', bpm: 92 }];
      api.stage.innerHTML = `<div class="gbig">${pic}</div>${M.btn(part, L('Dengar rentak', 'Hear the rhythm'), 'big')}<div class="pads"><button type="button" class="pad">${L('Ketuk', 'Tap')}<br><small>0 / ${n}</small></button></div>`;
      const pad = api.stage.querySelector('.pad'), cnt = pad.querySelector('small'); let times = [], over = false, idle;
      const reset = () => { times = []; cnt.textContent = `0 / ${n}`; };
      const tap = () => {
        if (over || api.over) return; M.stop(); M.hit('kompang', 60, 0.9); pad.classList.add('hit'); setTimeout(() => pad.classList.remove('hit'), 90);
        clearTimeout(idle); times.push(performance.now()); cnt.textContent = `${times.length} / ${n}`;
        if (times.length < n) { idle = setTimeout(() => { if (!over && document.body.contains(pad)) { api.msg(L(`Baru ${times.length} ketukan. Corak ini ada ${n}. Mula semula.`, `Only ${times.length} taps so far. This pattern has ${n}. Start again.`), null); reset(); } }, 3000); G.timers.push(idle); return; }
        over = true; pad.disabled = true; const b = judge(want, times);
        if (b < 0) api.right(L('Rentak kamu tepat!', 'Your rhythm is spot on!'), 2, 1300);
        else api.wrong(L(`Selepas ketukan ke-${b + 1}, tunggu ${want[b]} detik. Dengar semula corak seterusnya dengan teliti.`, `After tap ${b + 1}, wait ${want[b]} beat${want[b] > 1 ? 's' : ''}. Listen carefully to the next one.`));
      };
      pad.addEventListener('pointerdown', (e) => { e.preventDefault(); tap(); });
      pad.addEventListener('keydown', (e) => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); tap(); } });
      later(() => { const b = api.stage.querySelector('.play'); if (b && !times.length && !b.classList.contains('on')) b.click(); }, 500);
    });
  };

  // ---------- ULANG MELODI / MELODY MEMORY ----------
  G.ulang = (el, t, done) => {
    const N = t <= 2 ? [['C', 60], ['E', 64], ['G', 67], ['C′', 72]] : [['G', 67], ['A', 69], ['B', 71], ['D′', 74]]; const seq = []; let pos = 0, busy = true, lives = 3;
    const api = frame(el, done, { manual: true, label: () => L(`Panjang: ${seq.length} not`, `Length: ${seq.length} notes`), intro: L('Dengar dan lihat, kemudian tekan bar mengikut urutan yang sama.', 'Listen and watch, then press the bars in the same order.') }, (api) => {
      if (!api.stage.querySelector('.bars4')) {
        api.stage.innerHTML = `<div class="bars4">${N.map((x, i) => `<button type="button" data-i="${i}" aria-label="${x[0]}">${x[0]}</button>`).join('')}</div><div class="actions-row center"><button class="btn" data-again>🔁 ${L('Dengar semula', 'Hear it again')}</button><span class="fine" data-l>❤️❤️❤️</span></div>`;
        api.stage.querySelectorAll('.bars4 button').forEach((b) => (b.onclick = () => press(+b.dataset.i)));
        api.stage.querySelector('[data-again]').onclick = () => { if (!busy) show(); };
      }
      seq.push(rnd(0, 3)); if (seq.length === 1) seq.push(rnd(0, 3)); api.hud(); later(show, 500);
    });
    const lit = (i, ms) => { const b = el.querySelectorAll('.bars4 button')[i]; if (!b) return; b.classList.add('lit'); M.hit('silofon', N[i][1], 0.8, 0.5); later(() => b.classList.remove('lit'), ms); };
    function show() { busy = true; pos = 0; const gap = Math.max(330, 620 - seq.length * 22); seq.forEach((x, k) => later(() => lit(x, gap * 0.65), k * gap)); later(() => { busy = false; api.msg(L('Giliran kamu!', 'Your turn!')); }, seq.length * gap); }
    function press(i) {
      if (busy || api.over) return; lit(i, 180);
      if (i === seq[pos]) { pos++; if (pos === seq.length) { busy = true; api.score += 1; api.msg(`✅ ${L(`Betul! ${seq.length} not.`, `Right! ${seq.length} notes.`)}`, true); later(() => api.next(), 900); } return; }
      lives--; busy = true; el.querySelector('[data-l]').textContent = '❤️'.repeat(lives); window.SFX && SFX.wrong(); api.msg(`💡 ${L('Not seterusnya ialah', 'The next note was')} <b>${N[seq[pos]][0]}</b>. ${lives ? L('Dengar sekali lagi.', 'Listen once more.') : ''}`, false);
      if (!lives) later(() => api.end(L(`Melodi terpanjang: ${Math.max(0, seq.length - 1)} not`, `Longest melody: ${Math.max(0, seq.length - 1)} notes`)), 1500); else later(show, 1700);
    }
  };

  // ---------- KEJAR NOT / NOTE CHASE ----------
  const SET = { 3: ['G4', 'A4', 'B4'], 4: ['G4', 'A4', 'B4', 'C5', 'D5'], 5: ['E4', 'F4', 'G4', 'A4', 'B4', 'C5', 'D5'], 6: ['C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'B4', 'C5', 'D5'] };
  G.not = (el, t, done) => {
    const set = SET[t]; let last = '';
    frame(el, done, { time: 75, intro: t <= 2 ? L('Bunyi manakah lebih tinggi?', 'Which sound is higher?') : L('Apakah nama huruf not ini?', 'What is the letter name of this note?') }, (api) => {
      if (!set) { // Tahun 1–2: banding dua bunyi
        const a = rnd(55, 76), d = pick(t === 1 ? [7, 9, 12] : [4, 5, 7]), up = Math.random() < 0.5, hz = (m) => ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'][m % 12] + (Math.floor(m / 12) - 1), s = `${hz(up ? a : a + d)}h ${hz(up ? a + d : a)}h`;
        api.stage.innerHTML = `<div class="gbig">${L('Bunyi manakah lebih <b>tinggi</b>?', 'Which sound is <b>higher</b>?')}</div>${M.btn({ s, i: 'silofon', bpm: 120 }, '', 'big')}<div class="gopts two"><button class="gopt" data-y="0">1️⃣ ${L('Bunyi pertama', 'First sound')}</button><button class="gopt" data-y="1">2️⃣ ${L('Bunyi kedua', 'Second sound')}</button></div>`;
        later(() => { const b = api.stage.querySelector('.play'); if (b && !b.classList.contains('on')) b.click(); }, 250);
        api.stage.querySelectorAll('.gopt').forEach((b) => (b.onclick = () => { lock(api); const ok = !!+b.dataset.y === up; b.classList.add(ok ? 'right' : 'wrong'); const w = up ? L('Bunyi kedua lebih tinggi.', 'The second sound is higher.') : L('Bunyi pertama lebih tinggi.', 'The first sound is higher.'); ok ? api.right(w) : api.wrong(w); }));
        return;
      }
      let p; do p = pick(set); while (p === last); last = p; const nm = [...new Set(set.map((x) => x[0]))];
      api.stage.innerHTML = `<div class="gbig">${M.staf(p + 'w', { z: 1.7 })}</div><div class="gopts">${nm.map((x) => `<button class="gopt" data-n="${x}">${x}</button>`).join('')}</div>`;
      api.stage.querySelectorAll('.gopt').forEach((b) => (b.onclick = () => { lock(api); const ok = b.dataset.n === p[0]; b.classList.add(ok ? 'right' : 'wrong'); M.hit('piano', M.midi(p), 0.7, 0.6); const w = `${L('Not ini ialah', 'This note is')} <b>${p[0]}</b>: ${POS(p)}.`; ok ? api.right(w, 1, 650) : api.wrong(w); }));
    });
  };
  const POS = (p) => { const k = { C4: 'garis leger di bawah baluk|on the ledger line below the staff', D4: 'di bawah garis ke-1|just below line 1', E4: 'garis ke-1|line 1', F4: 'ruang ke-1|space 1', G4: 'garis ke-2|line 2', A4: 'ruang ke-2|space 2', B4: 'garis ke-3|line 3', C5: 'ruang ke-3|space 3', D5: 'garis ke-4|line 4' }[p]; return tx(k); };

  // ---------- susun mengikut tertib / tap in order ----------
  function order(api, title, seq, why) {
    const tiles = shuffle(seq.map((s, i) => ({ s, i }))); let k = 0, miss = 0;
    if (tiles.every((x, i) => x.i === i)) tiles.reverse();
    api.stage.innerHTML = `<div class="gbig">${title}</div><ol class="seqdone"></ol><div class="gopts">${tiles.map((x) => `<button class="gopt" data-i="${x.i}">${tx(x.s)}</button>`).join('')}</div>`;
    api.stage.querySelectorAll('.gopt').forEach((b) => (b.onclick = () => {
      if (+b.dataset.i !== k) { miss++; window.SFX && SFX.wrong(); b.classList.add('wrong'); setTimeout(() => b.classList.remove('wrong'), 450); api.msg(`💡 ${why(k)}`, false); return; }
      b.disabled = true; b.style.visibility = 'hidden'; k++; window.SFX && SFX.pop();
      api.stage.querySelector('.seqdone').insertAdjacentHTML('beforeend', `<li>${k}. ${tx(seq[k - 1])}</li>`);
      if (k === seq.length) api.right(L('Urutan lengkap!', 'Order complete!'), Math.max(1, 3 - miss), 1500);
    }));
  }
  // ---------- SUSUN URUTAN / PUT IN ORDER ----------
  G.urutan = (el, t, done) => {
    let l = raws(t).flatMap((u) => u.O || []); if (l.length < 3) l = l.concat(raws(t > 1 ? t - 1 : t + 1).flatMap((u) => u.O || []));
    l = shuffle(l); const n = Math.min(5, l.length);
    frame(el, done, { rounds: n, intro: L('Ketik yang pertama dahulu.', 'Tap the first one first.') }, (api, r) => { const O = l[r - 1], s = O.seq.length > 6 ? O.seq.slice(0, 6) : O.seq; order(api, tx(O.h) + (O.cyc ? `<br><small>${L('Mula dengan', 'Start with')}: ${tx(s[0])}</small>` : ''), s, (k) => (k ? L(`Apakah yang datang selepas “${tx(s[k - 1])}”?`, `What comes after “${tx(s[k - 1])}”?`) : L('Cari yang paling awal.', 'Look for the earliest one.'))); });
  };

  // ---------- DETEKTIF MUZIK / MUSIC DETECTIVE ----------
  const KLU = [
    [1, '🥁 kompang|🥁 kompang', ['Saya alat perkusi.|I am a percussion instrument.', 'Saya dipalu dengan tapak tangan.|I am struck with the palm of the hand.', 'Saya mengiringi pengantin Melayu.|I accompany Malay wedding couples.'], ['🎻 biola|🎻 violin', '🎺 trompet|🎺 trumpet', '🎹 piano']],
    [1, '🎺 trompet|🎺 trumpet', ['Bunyi saya nyaring.|My sound is bright.', 'Saya diperbuat daripada logam.|I am made of metal.', 'Kamu meniup saya.|You blow me.'], ['🎸 gitar|🎸 guitar', '🥁 gendang|🥁 drum', '🎹 piano']],
    [1, 'pic|pitch', ['Setiap bunyi memiliki saya.|Every sound has me.', 'Saya bukan kuat atau lembut.|I am not about loud or soft.', 'Saya ialah tinggi atau rendah bunyi.|I am how high or low a sound is.'], ['tempo', 'dinamik|dynamics', 'lirik|lyrics']],
    [1, 'sape', ['Saya alat bertali.|I have strings.', 'Saya diukir daripada kayu.|I am carved from wood.', 'Saya dimainkan oleh Orang Ulu di Sarawak.|I am played by the Orang Ulu of Sarawak.'], ['kompang', 'erhu', 'gong']],
    [1, 'marakas|maracas', ['Saya biasanya ada sepasang.|I usually come in pairs.', 'Ada biji-bijian di dalam badan saya.|There are seeds inside me.', 'Saya berbunyi apabila digoncang.|I sound when shaken.'], ['gong', 'rekoder|recorder', 'biola|violin']],
    [2, 'metronom|metronome', ['Saya membantu pemuzik.|I help musicians.', 'Bunyi saya seperti jam.|I sound like a clock.', 'Saya berdetik pada tempo yang tetap.|I tick at a steady tempo.'], ['gong', 'mikrofon|microphone', 'baluk|staff']],
    [2, 'kerincing|jingle bells', ['Saya alat perkusi kecil.|I am a small percussion instrument.', 'Saya mempunyai loceng-loceng kecil.|I have little bells.', 'Saya digoncang.|I am shaken.'], ['kompang', 'kastanet|castanets', 'gendang|drum']],
    [2, 'kulintangan', ['Saya diperbuat daripada logam.|I am made of metal.', 'Saya sebaris gong kecil.|I am a row of small gongs.', 'Saya terkenal di Sabah.|I am well known in Sabah.'], ['sape', 'angklung', 'rebana']],
    [2, 'dondang sayang', ['Saya sejenis nyanyian.|I am a kind of singing.', 'Penyanyi saya berbalas pantun.|My singers exchange pantun.', 'Saya terkenal di Melaka.|I am famous in Melaka.'], ['bhangra', 'muzik ngajat|ngajat music', 'muzik tarian singa|lion dance music']],
    [3, 'krocet|crotchet', ['Saya sejenis not.|I am a note.', 'Saya ada batang dan kepala hitam.|I have a stem and a filled head.', 'Nilai saya 1 detik.|I last 1 beat.'], ['minim', 'semibrif|semibreve', 'klef trebel|treble clef']],
    [3, 'baluk|staff', ['Not ditulis pada saya.|Notes are written on me.', 'Saya ada empat ruang.|I have four spaces.', 'Saya ada lima garis.|I have five lines.'], ['garis bar|bar line', 'klef trebel|treble clef', 'metronom|metronome']],
    [3, 'rekoder|recorder', ['Saya ada kepala, badan dan kaki.|I have a head, a body and a foot.', 'Jari menutup lubang saya.|Fingers cover my holes.', 'Kamu meniup saya sambil menyebut “tu”.|You blow me while saying “tu”.'], ['trompet|trumpet', 'gitar|guitar', 'kompang']],
    [3, 'komposer|composer', ['Saya bekerja dengan muzik.|I work with music.', 'P. Ramlee juga seperti saya.|P. Ramlee was one too.', 'Saya mencipta muzik.|I create music.'], ['penonton|audience', 'juruacara|host', 'jurugambar|photographer']],
    [4, 'rehat minim|minim rest', ['Saya tidak berbunyi.|I make no sound.', 'Saya duduk di atas garis seperti topi.|I sit on a line like a hat.', 'Saya bernilai 2 detik.|I last 2 beats.'], ['rehat krocet|crotchet rest', 'rehat semibrif|semibreve rest', 'minim']],
    [4, 'staccato', ['Saya cara memainkan not.|I am a way of playing notes.', 'Tanda saya ialah titik di atas atau di bawah not.|My sign is a dot above or below the note.', 'Bunyi saya pendek dan terputus.|I sound short and detached.'], ['legato', 'uniton|unison', 'korus|chorus']],
    [4, 'lagu pusingan|round', ['Saya dinyanyikan beramai-ramai.|I am sung by many people.', 'Semua orang menyanyi melodi yang sama.|Everyone sings the same melody.', 'Setiap kumpulan bermula pada masa berbeza.|Each group starts at a different time.'], ['solo', 'melodi kaunter|countermelody', 'uniton|unison']],
    [5, 'Antonio Vivaldi', ['Saya komposer zaman Barok.|I am a Baroque composer.', 'Saya lahir di Itali.|I was born in Italy.', 'Saya mencipta The Four Seasons.|I wrote The Four Seasons.'], ['Johann Sebastian Bach', 'Wolfgang Amadeus Mozart', 'Johann Pachelbel']],
    [5, 'hapsikord|harpsichord', ['Saya alat kekunci.|I am a keyboard instrument.', 'Saya terkenal pada zaman Barok.|I was well known in the Baroque era.', 'Tali saya dipetik apabila kekunci ditekan.|My strings are plucked when a key is pressed.'], ['piano', 'akordion|accordion', 'gitar|guitar']],
    [5, 'meter 3/4|3/4 time', ['Saya ditulis selepas klef.|I am written after the clef.', 'Waltz menggunakan saya.|A waltz uses me.', 'Saya bermaksud tiga detik sebar.|I mean three beats in a bar.'], ['meter 2/4|2/4 time', 'meter 4/4|4/4 time', 'klef trebel|treble clef']],
    [5, 'ostinato', ['Saya sejenis iringan.|I can be an accompaniment.', 'Saya pendek.|I am short.', 'Saya diulang berterusan.|I am repeated over and over.'], ['frasa|phrase', 'improvisasi|improvisation', 'solo']],
    [6, 'fermata', ['Saya tanda muzik.|I am a music sign.', 'Bentuk saya separuh bulatan dengan titik.|I look like a half circle with a dot.', 'Not di bawah saya ditahan lebih lama.|The note under me is held longer.'], ['staccato', 'crescendo', 'garis leger|ledger line']],
    [6, 'crescendo', ['Saya tentang dinamik.|I am about dynamics.', 'Tanda saya membuka ke kanan.|My sign opens to the right.', 'Bunyi menjadi semakin kuat.|The sound gets gradually louder.'], ['decrescendo', 'fermata', 'legato']],
    [6, 'Ludwig van Beethoven', ['Saya komposer yang lahir di Jerman.|I am a composer born in Germany.', 'Saya hilang pendengaran.|I lost my hearing.', 'Saya mencipta Für Elise.|I wrote Für Elise.'], ['Joseph Haydn', 'Wolfgang Amadeus Mozart', 'Antonio Vivaldi']],
    [6, 'oktaf|octave', ['Saya jarak antara dua not.|I am the distance between two notes.', 'Dua not saya sama nama.|My two notes share a name.', 'Dari C ke C′.|From C to C′.'], ['tonik|tonic', 'bar', 'frasa|phrase']],
  ];
  G.detektif = (el, t, done) => {
    let l = shuffle(KLU.filter((k) => k[0] === t)); l = l.concat(shuffle(KLU.filter((k) => k[0] !== t && k[0] <= Math.max(lv(t), 2)))).slice(0, 8);
    frame(el, done, { rounds: l.length, intro: L('1 klu = 3 mata, 2 klu = 2 mata, 3 klu = 1 mata.', '1 clue = 3 points, 2 clues = 2 points, 3 clues = 1 point.') }, (api, r) => {
      const [, ans, clues, wr] = l[r - 1]; let n = 1; const opts = shuffle([ans, ...wr]);
      api.stage.innerHTML = `<div class="gbig">🕵️ ${L('Siapakah atau apakah saya?', 'Who or what am I?')}</div><ul class="clues"></ul><div class="gopts">${opts.map((o, i) => `<button class="gopt" data-i="${i}">${tx(o)}</button>`).join('')}</div><div class="actions-row center"><button class="btn" data-more>🔎 ${L('Klu lagi', 'Another clue')}</button></div>`;
      const more = api.stage.querySelector('[data-more]'), show = () => { api.stage.querySelector('.clues').innerHTML = clues.slice(0, n).map((c) => `<li>${tx(c)}</li>`).join(''); more.style.visibility = n >= 3 ? 'hidden' : ''; };
      show(); more.onclick = () => { n++; window.SFX && SFX.flip(); show(); };
      api.stage.querySelectorAll('.gopt').forEach((b) => (b.onclick = () => { lock(api); const ok = opts[+b.dataset.i] === ans; b.classList.add(ok ? 'right' : 'wrong'); const p = 4 - n; n = 3; show(); ok ? api.right(`${cap(tx(ans))} (+${p})`, p, 1500) : api.wrong(`<b>${tx(ans)}</b>. ${tx(clues[2])}`); }));
    });
  };

  // ---------- KATA MUZIK / MUSIC WORDS ----------
  G.kata = (el, t, done) => {
    const seen = new Set(), l = shuffle(raws(t).flatMap((u) => (u.T || []).filter((T) => T.s !== 0).flatMap((T) => T.rows.map(([a, b]) => ({ w: tx(a).toLowerCase(), d: tx(b) }))))).filter((x) => /^[a-z]{3,11}$/.test(x.w) && !seen.has(x.w) && seen.add(x.w));
    const n = Math.min(8, l.length);
    frame(el, done, { rounds: n, intro: L('Baca maksudnya, kemudian ketik huruf mengikut urutan.', 'Read the meaning, then tap the letters in order.') }, (api, r) => {
      const { w, d } = l[r - 1]; let pos = 0, miss = 0, ls = shuffle([...w]); if (ls.join('') === w) ls.reverse();
      api.stage.innerHTML = `<div class="gbig">${cap(d)}</div><div class="wslots">${[...w].map(() => '<span></span>').join('')}</div><div class="letters">${ls.map((c) => `<button data-c="${c}">${c}</button>`).join('')}</div>`;
      const sl = api.stage.querySelectorAll('.wslots span'), put = () => { sl[pos].textContent = w[pos]; pos++; if (pos === w.length) api.right(`<b>${cap(w)}</b>: ${d}`, Math.max(1, 3 - miss), 1400); };
      api.stage.querySelectorAll('.letters button').forEach((b) => (b.onclick = () => {
        if (pos >= w.length) return;
        if (b.dataset.c === w[pos]) { b.disabled = true; window.SFX && SFX.click(); put(); }
        else { miss++; window.SFX && SFX.wrong(); b.classList.add('shake'); setTimeout(() => b.classList.remove('shake'), 350); api.msg(`💡 ${L('Huruf seterusnya ialah', 'The next letter is')} <b>${w[pos].toUpperCase()}</b>`, false); }
      }));
    });
  };

  G.h = { fact, pairsFor, KLU, judge };
  window.GAMES = G;
})();
