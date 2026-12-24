/* Permainan sains / science games (BM / EN). Soalan diambil daripada bank nota tahun yang dipilih.
   Setiap kesilapan diterangkan supaya murid faham. */
(function () {
  const L = (a, b) => window.L(a, b);
  const E = window.ENGINE, V = window.V, { tx, two, cap } = E;
  const rnd = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const lv = (t) => (t === 7 ? 1 : t); // Tahun 1 (2027) bermain pada tahap Tahun 1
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

  const G = {
    list: [
      item('kumpul', '🧺', 'Masuk Bakul', 'Sorting Baskets', 'Masukkan setiap benda ke dalam kumpulan yang betul.', 'Put each thing into the right group.'),
      item('magnet', '🧲', 'Buru Magnet', 'Magnet Hunt', 'Ketik hanya benda yang ditarik oleh magnet!', 'Tap only the things a magnet attracts!'),
      item('litar', '💡', 'Baiki Litar', 'Fix the Circuit', 'Cari kerosakan dan nyalakan mentol.', 'Find the fault and light the bulb.'),
      item('makan', '🦅', 'Rantai Makanan', 'Food Chain', 'Susun siapa dimakan oleh siapa.', 'Work out who is eaten by whom.'),
      item('urutan', '🪜', 'Susun Urutan', 'Put in Order', 'Susun peringkat dan proses mengikut urutan.', 'Put stages and processes in order.'),
      item('detektif', '🕵️', 'Detektif Sains', 'Science Detective', 'Guna klu untuk meneka. Kurang klu, lebih mata!', 'Use the clues to guess. Fewer clues, more points!'),
      item('kata', '🔤', 'Kata Sains', 'Science Words', 'Susun huruf menjadi istilah sains.', 'Unscramble the letters into a science word.'),
      item('kad', '🃏', 'Padan Kad', 'Memory Match', 'Padankan istilah dengan maksudnya.', 'Match each term to its meaning.'),
      item('belon', '🎈', 'Pecah Belon', 'Balloon Pop', 'Pecahkan belon jawapan betul sebelum ia terbang!', 'Pop the right answer before it floats away!'),
      item('bs', '⚡', 'Betul atau Salah', 'True or False', 'Tentukan sama ada jawapan yang ditunjukkan betul.', 'Decide whether the answer shown is true.'),
      item('lumba', '🏎️', 'Lumba Kereta', 'Car Race', 'Jawab betul untuk memecut! Kalahkan kereta robot.', 'Answer correctly to speed up! Beat the robot car.'),
      item('menara', '🏗️', 'Bina Menara', 'Tower Builder', 'Setiap jawapan betul menambah satu blok.', 'Every right answer adds a block.'),
      item('bom', '💣', 'Bom Masa', 'Time Bomb', 'Jawab sebelum fius habis! Betul = tambah masa.', 'Answer before the fuse burns out! Right = more time.'),
    ],
    timers: [],
    stop() { this.timers.forEach((x) => { clearInterval(x); clearTimeout(x); cancelAnimationFrame(x); }); this.timers = []; window.SFX && SFX.stopMusic(); },
    start(id, el, t, done) { this.stop(); this._ended = false; const fin = (sc, det) => { window.SFX && (sc > 0 ? SFX.win() : SFX.lose()); done(sc, det); }; window.SFX && SFX.startMusic(Math.floor(Math.random() * 3)); this[id](el, t, fin); },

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

  // ---------- BURU MAGNET / MAGNET HUNT ----------
  const YA = [['🔩', 'skru besi|iron screw'], ['📎', 'klip kertas keluli|steel paper clip'], ['🔨', 'tukul besi|iron hammer'], ['🗝️', 'kunci besi|iron key'], ['✂️', 'gunting keluli|steel scissors'], ['⛓️', 'rantai besi|iron chain'], ['📌', 'paku tekan keluli|steel pin']];
  const TAK = [['✏️', 'pensel kayu|wooden pencil'], ['🧸', 'anak patung kain|cloth toy'], ['💍', 'cincin emas|gold ring'], ['🥤', 'cawan plastik|plastic cup'], ['📖', 'buku|book'], ['🧦', 'stoking|sock'], ['🪵', 'kayu|wood'], ['🥫', 'tin aluminium|aluminium can'], ['🍃', 'daun|leaf'], ['🪙', 'syiling kuprum|copper coin']];
  G.magnet = (el, t, done) => {
    let yes = 0, bad = 0; const n = 6 + lv(t);
    const api = frame(el, done, { time: 45, manual: true, label: () => `🧲 ${yes}`, intro: L('Besi dan keluli ditarik oleh magnet. Biarkan benda lain.', 'Iron and steel are attracted by a magnet. Leave the rest alone.') }, (api) => { api.stage.innerHTML = '<div class="yard"></div>'; for (let i = 0; i < Math.min(n, 9); i++) spawn(api, i % 9); });
    function spawn(api, slot) {
      const yard = el.querySelector('.yard'); if (!yard || api.over) return;
      const good = Math.random() < 0.5, [e, nm] = pick(good ? YA : TAK), b = document.createElement('button');
      b.className = 'thing'; b.style.left = 17 + (slot % 3) * 33 + '%'; b.style.top = 8 + Math.floor(slot / 3) * 116 + 'px'; b.innerHTML = `<b>${e}</b>${tx(nm)}`;
      const gone = (ms) => later(() => { b.remove(); spawn(api, slot); }, ms); let hit = false;
      const life = setTimeout(() => { if (hit) return; hit = true; b.remove(); spawn(api, slot); }, rnd(3500, 6500) - lv(t) * 150); G.timers.push(life);
      b.onclick = () => { if (hit || api.over) return; hit = true; b.classList.add(good ? 'right' : 'wrong'); if (good) { yes++; api.score += 1; window.SFX && SFX.correct(); api.msg(`✅ ${cap(tx(nm))} ${L('ditarik oleh magnet.', 'is attracted by the magnet.')}`, true); } else { bad++; api.score = Math.max(0, api.score - 1); window.SFX && SFX.wrong(); api.msg(`💡 ${cap(tx(nm))} ${L('tidak ditarik. Magnet menarik besi dan keluli sahaja, bukan semua logam.', 'is not attracted. A magnet attracts iron and steel, not every metal.')}`, false); } gone(550); };
      yard.appendChild(b);
    }
    return api;
  };

  // ---------- BAIKI LITAR / FIX THE CIRCUIT ----------
  G.litar = (el, t, done) => {
    const FIX = { suis: 'Tutup suis|Close the switch', putus: 'Sambung wayar|Join the wire', sel: 'Pasang sel kering|Put in a dry cell', ok: 'Tiada kerosakan|Nothing is wrong' };
    const WHY = { suis: 'Suis terbuka memutuskan litar.|An open switch breaks the circuit.', putus: 'Elektrik tidak boleh melalui wayar yang terputus.|Electricity cannot pass a broken wire.', sel: 'Sel kering ialah punca tenaga elektrik.|The dry cell is the source of electricity.', ok: 'Litar lengkap, jadi mentol menyala.|The circuit is complete, so the bulb lights up.' };
    const MAT = [['klip kertas keluli|steel paper clip', 1], ['syiling|coin', 1], ['kerajang aluminium|aluminium foil', 1], ['paku besi|iron nail', 1], ['sudu logam|metal spoon', 1], ['pembaris plastik|plastic ruler', 0], ['pemadam getah|rubber eraser', 0], ['lidi|bamboo stick', 0], ['tali kain|cotton string', 0], ['batang kaca|glass rod', 0]];
    let last = '', seq = shuffle(MAT);
    frame(el, done, { rounds: 10, lives: 3, intro: L('Mentol menyala hanya apabila litar lengkap.', 'The bulb lights up only when the circuit is complete.') }, (api, r) => {
      const isMat = r % 2 === 0;
      if (isMat) {
        const [m, c] = seq.pop() || pick(MAT);
        api.stage.innerHTML = `<div class="visbox">${V.litar('putus')}</div><div class="gbig">${L(`Ruang wayar disambung dengan <b>${tx(m)}</b>. Adakah mentol menyala?`, `The gap is joined with a <b>${tx(m)}</b>. Will the bulb light up?`)}</div><div class="gopts two"><button class="gopt" data-y="1">💡 ${L('Ya', 'Yes')}</button><button class="gopt" data-y="0">⚫ ${L('Tidak', 'No')}</button></div>`;
        api.stage.querySelectorAll('.gopt').forEach((b) => (b.onclick = () => { lock(api); const ok = +b.dataset.y === c, w = `${cap(tx(m))}: ${c ? L('konduktor, elektrik boleh mengalir.', 'a conductor, so electricity can flow.') : L('penebat, elektrik tidak boleh mengalir.', 'an insulator, so electricity cannot flow.')}`; b.classList.add(ok ? 'right' : 'wrong'); ok ? api.right(w, 1, 1300) : api.wrong(w); }));
        return;
      }
      let k; do k = pick(Object.keys(FIX)); while (k === last); last = k;
      const ks = shuffle(Object.keys(FIX));
      api.stage.innerHTML = `<div class="visbox">${V.litar(k)}</div><div class="gbig">${L('Apakah yang perlu dilakukan supaya mentol menyala?', 'What must be done so the bulb lights up?')}</div><div class="gopts two">${ks.map((x) => `<button class="gopt" data-k="${x}">${tx(FIX[x])}</button>`).join('')}</div>`;
      api.stage.querySelectorAll('.gopt').forEach((b) => (b.onclick = () => { lock(api); const ok = b.dataset.k === k; b.classList.add(ok ? 'right' : 'wrong'); if (ok) { api.stage.querySelector('.visbox').innerHTML = V.litar(); api.right(tx(WHY[k]), 1, 1500); } else api.wrong(`<b>${tx(FIX[k])}</b>. ${tx(WHY[k])}`); }));
    });
  };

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
  // ---------- RANTAI MAKANAN / FOOD CHAIN ----------
  const CH = [['🌾 padi|🌾 paddy', '🐀 tikus|🐀 rat', '🐍 ular|🐍 snake', '🦅 helang|🦅 eagle'], ['🌿 rumput|🌿 grass', '🦗 belalang|🦗 grasshopper', '🐸 katak|🐸 frog', '🐍 ular|🐍 snake'], ['🥬 daun sawi|🥬 mustard leaf', '🐛 ulat|🐛 caterpillar', '🐦 burung|🐦 bird', '🐈 kucing|🐈 cat'], ['🌿 rumput|🌿 grass', '🐇 arnab|🐇 rabbit', '🦊 musang|🦊 fox', '🐅 harimau|🐅 tiger'], ['🌱 rumpai air|🌱 water weed', '🐌 siput air|🐌 water snail', '🐟 ikan|🐟 fish', '🦢 burung bangau|🦢 heron'], ['🌽 jagung|🌽 maize', '🐔 ayam|🐔 chicken', '🐍 ular sawa|🐍 python'], ['🍃 daun|🍃 leaf', '🦌 rusa|🦌 deer', '🐅 harimau|🐅 tiger']];
  G.makan = (el, t, done) => {
    const q = shuffle(lv(t) <= 2 ? CH.map((c) => c.slice(0, 3)) : CH);
    frame(el, done, { rounds: 6, intro: L('Mulakan dengan tumbuhan (pengeluar), kemudian haiwan yang memakannya.', 'Start with the plant (producer), then the animal that eats it.') }, (api, r) => {
      const c = q[(r - 1) % q.length];
      order(api, L('Ketik mengikut rantai makanan', 'Tap in food-chain order'), c, (k) => (k === 0 ? L('Rantai makanan bermula dengan tumbuhan hijau kerana tumbuhan membuat makanannya sendiri.', 'A food chain starts with a green plant because plants make their own food.') : L(`Siapakah yang makan ${tx(c[k - 1])}?`, `Who eats the ${tx(c[k - 1])}?`)));
    });
  };
  // ---------- SUSUN URUTAN / PUT IN ORDER ----------
  const XO = [{ y: 2, h: 'Haiwan daripada kecil kepada besar|Animals from small to large', seq: ['🐜 semut|🐜 ant', '🐱 kucing|🐱 cat', '🐄 lembu|🐄 cow', '🐘 gajah|🐘 elephant'] }, { y: 2, h: 'Masa dalam sehari|Times of the day', seq: ['pagi|morning', 'tengah hari|noon', 'petang|evening', 'malam|night'] }, { y: 2, h: 'Pokok membesar|A plant grows', seq: ['biji benih|seed', 'anak benih|seedling', 'pokok berdaun banyak|leafy plant', 'pokok berbunga|flowering plant'] }, { y: 2, h: 'Membasuh tangan|Washing hands', seq: ['basahkan tangan|wet your hands', 'sapu sabun|put on soap', 'gosok tangan|rub your hands', 'bilas dengan air|rinse with water', 'keringkan tangan|dry your hands'] }];
  G.urutan = (el, t, done) => {
    let l = raws(t).flatMap((u) => u.O || []); if (l.length < 3) l = l.concat(lv(t) <= 2 ? XO : raws(t - 1).flatMap((u) => u.O || []));
    l = shuffle(l); const n = Math.min(5, l.length);
    frame(el, done, { rounds: n, intro: L('Ketik yang pertama dahulu.', 'Tap the first one first.') }, (api, r) => { const O = l[r - 1], s = O.seq.length > 6 ? O.seq.slice(0, 6) : O.seq; order(api, tx(O.h) + (O.cyc ? `<br><small>${L('Mula dengan', 'Start with')}: ${tx(s[0])}</small>` : ''), s, (k) => (k ? L(`Apakah yang datang selepas “${tx(s[k - 1])}”?`, `What comes after “${tx(s[k - 1])}”?`) : L('Cari yang paling awal.', 'Look for the earliest one.'))); });
  };

  // ---------- DETEKTIF SAINS / SCIENCE DETECTIVE ----------
  const KLU = [
    [1, '🦇 kelawar|🦇 bat', ['Saya aktif pada waktu malam.|I am active at night.', 'Saya boleh terbang.|I can fly.', 'Saya melahirkan anak dan bukan burung.|I give birth and I am not a bird.'], ['🦉 burung hantu|🦉 owl', '🐿️ tupai|🐿️ squirrel', '🦋 rama-rama|🦋 butterfly']],
    [1, '🐟 ikan|🐟 fish', ['Saya hidup di dalam air.|I live in water.', 'Badan saya bersisik.|My body has scales.', 'Saya berenang dengan sirip.|I swim with fins.'], ['🐸 katak|🐸 frog', '🦆 itik|🦆 duck', '🦀 ketam|🦀 crab']],
    [1, '🧲 magnet|🧲 magnet', ['Saya ada dua kutub.|I have two poles.', 'Saya menarik besi.|I attract iron.', 'Kutub sama saya saling menolak.|My same poles repel.'], ['🔋 sel kering|🔋 dry cell', '📏 pembaris|📏 ruler', '🔍 kanta pembesar|🔍 magnifying glass']],
    [1, 'akar|root', ['Saya sebahagian daripada tumbuhan.|I am part of a plant.', 'Saya biasanya di dalam tanah.|I am usually under the ground.', 'Saya menyerap air.|I take in water.'], ['daun|leaf', 'bunga|flower', 'buah|fruit']],
    [1, 'span|sponge', ['Saya digunakan di dapur.|I am used in the kitchen.', 'Saya ada banyak liang kecil.|I have many tiny holes.', 'Saya menyerap air.|I soak up water.'], ['sudu besi|metal spoon', 'pinggan kaca|glass plate', 'beg plastik|plastic bag']],
    [7, 'telinga|ears', ['Saya ada sepasang di kepala.|There are two of us on your head.', 'Saya sakit jika bunyi terlalu kuat.|We hurt if a sound is too loud.', 'Kamu mendengar dengan saya.|You hear with us.'], ['mata|eyes', 'hidung|nose', 'lidah|tongue']],
    [7, '🚒 bomba|🚒 firefighter', ['Saya menjaga keselamatan orang ramai.|I keep people safe.', 'Kenderaan saya ada siren dan tangga.|My vehicle has a siren and a ladder.', 'Saya memadamkan api.|I put out fires.'], ['👮 polis|👮 police officer', '🪖 tentera|🪖 soldier', '🧑‍🏫 guru|🧑‍🏫 teacher']],
    [7, 'sarapan|breakfast', ['Saya sejenis hidangan utama.|I am a main meal.', 'Saya memberi tenaga untuk belajar.|I give you energy to learn.', 'Kamu makan saya pada waktu pagi.|You eat me in the morning.'], ['makan malam|dinner', 'makan tengah hari|lunch', 'air kosong|plain water']],
    [7, '🏮 tanglung|🏮 lantern', ['Saya sejenis kraf.|I am a craft.', 'Saya cantik pada waktu malam.|I look pretty at night.', 'Ada cahaya di dalam badan saya yang berwarna.|There is a light inside my coloured body.'], ['🎈 belon|🎈 balloon', '🪁 wau|🪁 kite', '🥁 gendang|🥁 drum']],
    [7, '🎸 gitar|🎸 guitar', ['Saya alat muzik.|I am a musical instrument.', 'Saya ada tali.|I have strings.', 'Saya berbunyi apabila dipetik.|I sound when plucked.'], ['🥁 gendang|🥁 drum', '🎺 trompet|🎺 trumpet', '🔔 loceng|🔔 bell']],
    [2, '🐸 katak|🐸 frog', ['Saya menetas daripada telur di dalam air.|I hatch from an egg in water.', 'Semasa kecil saya dipanggil berudu.|When young I am called a tadpole.', 'Setelah dewasa saya melompat.|As an adult I jump.'], ['🐟 ikan|🐟 fish', '🦎 cicak|🦎 gecko', '🐢 kura-kura|🐢 tortoise']],
    [2, 'wap air|water vapour', ['Saya ialah air yang tidak kelihatan.|I am water you cannot see.', 'Saya naik ke udara apabila air dipanaskan.|I rise when water is heated.', 'Apabila menyejuk, saya menjadi titisan air.|When I cool, I become droplets.'], ['ais|ice', 'hujan|rain', 'minyak|oil']],
    [2, 'bayang-bayang|shadow', ['Saya muncul apabila ada cahaya.|I appear when there is light.', 'Bentuk saya mengikut objek.|My shape follows the object.', 'Saya terbentuk apabila cahaya dihalang.|I form when light is blocked.'], ['pelangi|rainbow', 'cermin|mirror', 'angin|wind']],
    [2, 'suis|switch', ['Saya sebahagian daripada litar.|I am part of a circuit.', 'Saya tidak membekalkan tenaga.|I do not supply energy.', 'Saya menyambung atau memutuskan litar.|I complete or break the circuit.'], ['mentol|bulb', 'sel kering|dry cell', 'wayar|wire']],
    [3, 'gigi geraham|molar', ['Saya berada di dalam mulut.|I am in the mouth.', 'Saya di bahagian belakang dan permukaan saya lebar.|I am at the back with a wide surface.', 'Saya mengunyah makanan.|I grind food.'], ['gigi kacip|incisor', 'gigi taring|canine', 'lidah|tongue']],
    [3, 'Musytari|Jupiter', ['Saya beredar mengelilingi Matahari.|I go round the Sun.', 'Saya planet kelima.|I am the fifth planet.', 'Saya planet terbesar.|I am the largest planet.'], ['Zuhal|Saturn', 'Marikh|Mars', 'Bumi|Earth']],
    [3, 'cuka|vinegar', ['Saya cecair di dapur.|I am a liquid in the kitchen.', 'Rasa saya masam.|I taste sour.', 'Saya menukar litmus biru kepada merah.|I turn blue litmus red.'], ['air sabun|soapy water', 'air garam|salt water', 'minyak masak|cooking oil']],
    [3, 'takal|pulley', ['Saya membantu mengangkat beban.|I help lift loads.', 'Saya mempunyai roda beralur.|I have a grooved wheel.', 'Tali bergerak di atas roda saya.|A rope runs over my wheel.'], ['skru|screw', 'baji|wedge', 'tangga|ladder']],
    [4, 'peparu|lungs', ['Saya organ di dalam dada.|I am an organ in the chest.', 'Saya ada sepasang.|There are two of me.', 'Pertukaran oksigen dan karbon dioksida berlaku di dalam saya.|Oxygen and carbon dioxide are exchanged in me.'], ['jantung|heart', 'perut|stomach', 'usus kecil|small intestine']],
    [4, 'insang|gills', ['Saya organ pernafasan.|I am a breathing organ.', 'Saya berfungsi di dalam air.|I work under water.', 'Ikan memiliki saya.|Fish have me.'], ['peparu|lungs', 'kulit lembap|moist skin', 'trakea|trachea']],
    [4, 'pelangi|rainbow', ['Saya kelihatan di langit.|I am seen in the sky.', 'Saya muncul apabila ada hujan dan Matahari.|I appear when there is rain and sunshine.', 'Saya mempunyai tujuh warna.|I have seven colours.'], ['awan|cloud', 'kilat|lightning', 'bayang-bayang|shadow']],
    [5, 'karat|rust', ['Saya terbentuk pada besi.|I form on iron.', 'Saya memerlukan air dan oksigen.|I need water and oxygen.', 'Warna saya perang kemerahan.|I am reddish-brown.'], ['cat|paint', 'gris|grease', 'debu|dust']],
    [5, 'Bulan|the Moon', ['Saya memantulkan cahaya Matahari.|I reflect sunlight.', 'Bentuk saya kelihatan berubah setiap malam.|My shape seems to change each night.', 'Saya mengelilingi Bumi.|I go round the Earth.'], ['Matahari|the Sun', 'buruj|a constellation', 'Marikh|Mars']],
    [5, 'pengurai|decomposer', ['Saya sebahagian daripada alam semula jadi.|I am part of nature.', 'Kulat dan bakteria ialah contoh saya.|Fungi and bacteria are examples of me.', 'Saya mereputkan bahan mati.|I break down dead matter.'], ['pengeluar|producer', 'pengguna primer|primary consumer', 'pemangsa|predator']],
    [6, 'yis|yeast', ['Saya mikroorganisma.|I am a microorganism.', 'Saya sejenis kulat.|I am a kind of fungus.', 'Saya menaikkan doh roti.|I make bread dough rise.'], ['bakteria|bacteria', 'virus|virus', 'alga|alga']],
    [6, 'geseran|friction', ['Saya sejenis daya.|I am a force.', 'Saya wujud apabila dua permukaan bersentuhan.|I exist when two surfaces touch.', 'Saya memperlahankan objek dan menghasilkan haba.|I slow things down and make heat.'], ['graviti|gravity', 'kelajuan|speed', 'magnet|magnetism']],
    [6, 'Bima Sakti|the Milky Way', ['Saya mengandungi berbilion bintang.|I contain billions of stars.', 'Sistem Suria berada di dalam saya.|The Solar System is inside me.', 'Saya sebuah galaksi.|I am a galaxy.'], ['Matahari|the Sun', 'Musytari|Jupiter', 'komet|a comet']],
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

  // ---------- KATA SAINS / SCIENCE WORDS ----------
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

  G.h = { fact, pairsFor, KLU, CH };
  window.GAMES = G;
})();
