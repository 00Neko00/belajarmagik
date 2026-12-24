/* Permainan RBT / design & technology games (BM / EN). Soalan diambil daripada bank nota tahun yang dipilih.
   Setiap kesilapan diterangkan supaya murid faham. */
(function () {
  const L = (a, b) => window.L(a, b);
  const E = window.ENGINE, V = window.V, { tx, two, cap } = E;
  const rnd = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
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
      item('kumpul', '🧺', 'Masuk Bakul', 'Sorting Baskets', 'Masukkan setiap perkara ke dalam kumpulan yang betul.', 'Put each thing into the right group.'),
      item('robot', '🤖', 'Pandu Robot', 'Drive the Robot', 'Susun arahan dan bawa robot ke bendera.', 'Put the commands together and take the robot to the flag.'),
      item('bahaya', '🦺', 'Buru Bahaya', 'Hazard Hunt', 'Ketik hanya perbuatan yang berbahaya di bengkel!', 'Tap only the dangerous things in the workshop!'),
      item('litar', '💡', 'Baiki Litar', 'Fix the Circuit', 'Cari kerosakan dan nyalakan mentol.', 'Find the fault and light the bulb.'),
      item('urutan', '🪜', 'Susun Urutan', 'Put in Order', 'Susun peringkat dan proses mengikut urutan.', 'Put stages and processes in order.'),
      item('detektif', '🕵️', 'Detektif Reka', 'Design Detective', 'Guna klu untuk meneka. Kurang klu, lebih mata!', 'Use the clues to guess. Fewer clues, more points!'),
      item('kata', '🔤', 'Kata Reka', 'Design Words', 'Susun huruf menjadi istilah RBT.', 'Unscramble the letters into a design word.'),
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
    const sp = { 1: 1.1, 2: 1.05, 3: 1 }[t] || 1.1;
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

  // ---------- BURU BAHAYA / HAZARD HUNT ----------
  const YA = [['🏃', 'berlari di bengkel|running about'], ['💧', 'lantai basah|wet floor'], ['🔌', 'wayar terkoyak|torn wire'], ['🩴', 'selipar di bengkel|slippers at work'], ['🔪', 'bergurau dengan pisau|playing with a knife'], ['🔥', 'api dekat kertas|flame near paper'], ['🖐️', 'suis + tangan basah|switch + wet hands'], ['🪡', 'jarum di dalam mulut|needle in mouth']];
  const TAK = [['🥽', 'cermin mata keselamatan|safety glasses'], ['🧤', 'sarung tangan|gloves'], ['🧹', 'menyapu lantai|sweeping up'], ['🧯', 'alat pemadam di dinding|extinguisher on wall'], ['👟', 'kasut bertutup|closed shoes'], ['🧰', 'alat disimpan kemas|tools put away'], ['🩹', 'peti pertolongan cemas|first-aid kit'], ['🙋', 'bertanya kepada guru|asking the teacher']];
  G.bahaya = (el, t, done) => {
    let yes = 0; const n = 9 + t;
    const api = frame(el, done, { time: 45, manual: true, label: () => `🦺 ${yes}`, intro: L('Ketik yang berbahaya. Biarkan yang selamat.', 'Tap the dangerous ones. Leave the safe ones.') }, (api) => { api.stage.innerHTML = '<div class="yard"></div>'; for (let i = 0; i < Math.min(n, 9); i++) spawn(api, i); });
    function spawn(api, slot) {
      const yard = el.querySelector('.yard'); if (!yard || api.over) return;
      const bad = Math.random() < 0.5, [e, nm] = pick(bad ? YA : TAK), b = document.createElement('button'); let hit = false;
      b.className = 'thing'; b.style.left = 17 + (slot % 3) * 33 + '%'; b.style.top = 8 + Math.floor(slot / 3) * 116 + 'px'; b.innerHTML = `<b>${e}</b>${tx(nm)}`;
      const next = (ms) => later(() => { b.remove(); spawn(api, slot); }, ms);
      later(() => { if (hit) return; hit = true; b.remove(); spawn(api, slot); }, rnd(4200, 7200) - (t + 3) * 120);
      b.onclick = () => {
        if (hit || api.over) return; hit = true; b.classList.add(bad ? 'right' : 'wrong');
        if (bad) { yes++; api.score += 1; window.SFX && SFX.correct(); api.msg(`✅ ${cap(tx(nm))}: ${L('bahaya dikesan!', 'hazard spotted!')}`, true); }
        else { api.score = Math.max(0, api.score - 1); window.SFX && SFX.wrong(); api.msg(`💡 ${cap(tx(nm))}: ${L('ini selamat.', 'this is safe.')}`, false); }
        next(650);
      };
      yard.appendChild(b);
    }
  };

  // ---------- PANDU ROBOT / DRIVE THE ROBOT ----------
  function level(k) { // a random grid that can always be solved; returns the fewest commands too
    const N = 5, D = E.DIR;
    for (let g = 0; g < 500; g++) {
      const st = { x: rnd(0, 4), y: rnd(0, 4), d: rnd(0, 3) }, goal = [rnd(0, 4), rnd(0, 4)], wall = [];
      for (let i = 0; i < 2 + k; i++) { const w = [rnd(0, 4), rnd(0, 4)]; if (!(w[0] === st.x && w[1] === st.y) && !(w[0] === goal[0] && w[1] === goal[1])) wall.push(w); }
      const q = [[st.x, st.y, st.d, 0]], seen = new Set([[st.x, st.y, st.d].join()]);
      while (q.length) {
        const [x, y, d, c] = q.shift();
        if (x === goal[0] && y === goal[1]) { if (c >= 3 + k && c <= 5 + k * 2) return { st, goal, wall, best: c }; break; }
        for (const [a, b, e] of [[x + D[d][0], y + D[d][1], d], [x, y, (d + 1) % 4], [x, y, (d + 3) % 4]]) { const key = [a, b, e].join(); if (a < 0 || b < 0 || a >= N || b >= N || seen.has(key) || wall.some((w) => w[0] === a && w[1] === b)) continue; seen.add(key); q.push([a, b, e, c + 1]); }
      }
    }
    return { st: { x: 0, y: 4, d: 0 }, goal: [0, 1], wall: [], best: 3 };
  }
  G.robot = (el, t, done) => {
    const NM = { F: '⬆️', L: '↩️', R: '↪️' };
    const TX = { F: L('Maju', 'Forward'), L: L('Pusing kiri', 'Turn left'), R: L('Pusing kanan', 'Turn right') };
    frame(el, done, { rounds: 6, intro: L('Susun semua arahan dahulu, kemudian tekan Jalan. Robot tidak boleh langgar dinding.', 'Line up all the commands first, then press Run. The robot must not hit a wall.') }, (api, r) => {
      const lv = level(Math.min(4, Math.floor((r - 1) / 2) + t)); let cmds = [], busy = false, tries = 0, pos = { ...lv.st };
      api.stage.innerHTML = `<div class="rb"><div class="visbox rb-g"></div><div class="rb-p"><div class="fine">${L('Atur cara kamu', 'Your program')} · ${L('paling ringkas', 'shortest')}: ${lv.best}</div><div class="cmds rb-c" aria-live="polite"></div>
        <div class="rb-b">${['L', 'F', 'R'].map((c) => `<button class="gopt" data-c="${c}"><span aria-hidden="true">${NM[c]}</span><small>${TX[c]}</small></button>`).join('')}</div>
        <div class="actions-row center"><button class="btn" data-u>⌫ ${L('Undur', 'Undo')}</button><button class="btn" data-x>🗑️ ${L('Kosongkan', 'Clear')}</button><button class="btn primary" data-r>▶ ${L('Jalan', 'Run')}</button></div></div></div>`;
      const st = api.stage, g = st.querySelector('.rb-g'), c = st.querySelector('.rb-c');
      const draw = () => { g.innerHTML = V.grid(5, 5, pos, lv); }, list = (i = -1) => { c.innerHTML = cmds.map((x, k) => `<span class="cmd c${x} ${k === i ? 'now' : ''}">${NM[x]} ${TX[x]}</span>`).join('') || `<span class="fine">${L('Kosong. Tekan anak panah di bawah.', 'Empty. Press the arrows below.')}</span>`; };
      const reset = () => { pos = { ...lv.st }; draw(); };
      draw(); list();
      st.querySelectorAll('[data-c]').forEach((b) => (b.onclick = () => { if (busy || cmds.length >= 24) return; cmds.push(b.dataset.c); window.SFX && SFX.click(); list(); }));
      st.querySelector('[data-u]').onclick = () => { if (!busy) { cmds.pop(); list(); } };
      st.querySelector('[data-x]').onclick = () => { if (!busy) { cmds = []; list(); reset(); } };
      st.querySelector('[data-r]').onclick = () => {
        if (busy || !cmds.length) return; busy = true; tries++; reset(); let i = 0;
        const fail = (h) => { window.SFX && SFX.wrong(); api.msg('💡 ' + h, false); later(() => { busy = false; reset(); list(); }, 1500); };
        const step = () => {
          if (i >= cmds.length) { if (pos.x === lv.goal[0] && pos.y === lv.goal[1]) { const p = Math.max(1, (cmds.length <= lv.best ? 4 : 3) - (tries - 1)); lock(api); return api.right(cmds.length <= lv.best ? L(`Sampai dengan atur cara paling ringkas! +${p}`, `Arrived with the shortest program! +${p}`) : L(`Sampai! Boleh dibuat dengan ${lv.best} arahan sahaja. +${p}`, `Arrived! It can be done with just ${lv.best} commands. +${p}`), p, 1900); } return fail(L('Robot belum sampai ke bendera. Semak setiap arahan (nyahpepijat).', 'The robot has not reached the flag. Check each command (debug).')); }
          list(i); const k = cmds[i];
          if (k === 'F') { const nx = pos.x + E.DIR[pos.d][0], ny = pos.y + E.DIR[pos.d][1]; if (nx < 0 || ny < 0 || nx > 4 || ny > 4 || lv.wall.some((w) => w[0] === nx && w[1] === ny)) return fail(L(`Arahan ${i + 1} melanggar dinding atau tepi.`, `Command ${i + 1} hits a wall or the edge.`)); pos.x = nx; pos.y = ny; } else pos.d = (pos.d + (k === 'R' ? 1 : 3)) % 4;
          window.SFX && SFX.tick(); draw(); i++; later(step, 380);
        };
        step();
      };
    });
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
  // ---------- SUSUN URUTAN / PUT IN ORDER ----------
  G.urutan = (el, t, done) => {
    let l = raws(t).flatMap((u) => u.O || []); if (l.length < 3 && t > 1) l = l.concat(raws(t - 1).flatMap((u) => u.O || []));
    l = shuffle(l); const n = Math.min(5, l.length);
    frame(el, done, { rounds: n, intro: L('Ketik yang pertama dahulu.', 'Tap the first one first.') }, (api, r) => { const O = l[r - 1], s = O.seq.length > 6 ? O.seq.slice(0, 6) : O.seq; order(api, tx(O.h) + (O.cyc ? `<br><small>${L('Mula dengan', 'Start with')}: ${tx(s[0])}</small>` : ''), s, (k) => (k ? L(`Apakah yang datang selepas “${tx(s[k - 1])}”?`, `What comes after “${tx(s[k - 1])}”?`) : L('Cari yang paling awal.', 'Look for the earliest one.'))); });
  };

  // ---------- DETEKTIF REKA ----------
  const KLU = [
    [1, 'carta Gantt|Gantt chart', ['Saya ada tugas dan minggu.|I have tasks and weeks.', 'Saya menggunakan bar.|I use bars.', 'Saya menunjukkan bila setiap tugas bermula dan tamat.|I show when each task starts and ends.'], ['projek brief|project brief', 'resit|receipt', 'pola|pattern']],
    [1, 'mock-up|mock-up', ['Saya selalunya daripada kadbod.|I am often made of cardboard.', 'Saya dibuat awal.|I am made early.', 'Saya menunjukkan rupa dan saiz, tetapi mungkin tidak berfungsi.|I show look and size, but may not work.'], ['produk akhir|final product', 'paten|patent', 'katalog|catalogue']],
    [1, 'titik lenyap|vanishing point', ['Saya digunakan dalam lakaran.|I am used in sketching.', 'Saya berada pada garis ufuk.|I sit on the horizon line.', 'Garisan perspektif bertemu pada saya.|Perspective lines meet at me.'], ['garis bumi|ground line', 'elaun jahitan|seam allowance', 'legenda|legend']],
    [1, 'penitis|dripper', ['Saya kecil.|I am small.', 'Saya boleh tersumbat.|I can get blocked.', 'Saya memberi larutan baja di pangkal pokok.|I give fertiliser solution at the base of a plant.'], ['pam|pump', 'tangki|tank', 'pengatur masa|timer']],
    [1, 'invensi|invention', ['Saya bermula dengan idea.|I start with an idea.', 'Paten boleh melindungi saya.|A patent can protect me.', 'Saya ciptaan yang belum pernah wujud.|I am something that never existed before.'], ['inovasi|innovation', 'iklan|advert', 'tiruan|copy']],
    [1, 'elaun jahitan|seam allowance', ['Saya ada pada pola.|I am on a pattern.', 'Saya diukur dalam sentimeter.|I am measured in centimetres.', 'Tanpa saya, baju menjadi terlalu sempit.|Without me, clothes end up too tight.'], ['zip|zip', 'butang|button', 'label harga|price tag']],
    [2, 'sesondol|cam', ['Saya berputar pada aci.|I turn on a shaft.', 'Bentuk saya tidak bulat sepenuhnya.|I am not perfectly round.', 'Saya menolak pengikut naik dan turun.|I push a follower up and down.'], ['galas|bearing', 'gear|gear', 'spring|spring']],
    [2, 'fius|fuse', ['Saya ada dalam palam.|I am inside a plug.', 'Saya melindungi litar.|I protect the circuit.', 'Wayar saya cair jika arus terlalu tinggi.|My wire melts if the current is too high.'], ['suis|switch', 'mentol|bulb', 'bateri|battery']],
    [2, 'transistor|transistor', ['Saya komponen elektronik.|I am an electronic component.', 'Saya biasanya ada tiga kaki.|I usually have three legs.', 'Saya bertindak sebagai suis atau penguat.|I act as a switch or an amplifier.'], ['perintang|resistor', 'LED|LED', 'kapasitor|capacitor']],
    [2, 'bakteria penitratan|nitrifying bacteria', ['Saya terlalu kecil untuk dilihat.|I am too small to see.', 'Saya tinggal pada kerikil.|I live on gravel.', 'Saya menukar ammonia kepada nitrit dan nitrat.|I change ammonia into nitrite and nitrate.'], ['ikan tilapia|tilapia', 'alga|algae', 'cacing|worm']],
    [2, 'percanggahan fizikal|physical contradiction', ['Saya ditemui dalam masalah inventif.|I am found in inventive problems.', 'Saya melibatkan satu parameter.|I involve one parameter.', 'Saya mahu besar dan kecil sekali gus.|I want to be big and small at once.'], ['litar pintas|short circuit', 'garisan binaan|construction line', 'kos overhed|overhead cost']],
    [2, 'acuan|mould', ['Saya berongga.|I am hollow.', 'Bahan cair dituang ke dalam saya.|Liquid material is poured into me.', 'Saya menghasilkan banyak produk yang sama rupa.|I make many products of the same shape.'], ['pahat|chisel', 'kertas pasir|sandpaper', 'varnis|varnish']],
    [3, 'motor servo|servo motor', ['Saya penggerak.|I am an actuator.', 'Saya ada tiga wayar.|I have three wires.', 'Saya berputar ke sudut yang tepat.|I turn to an exact angle.'], ['buzer|buzzer', 'penderia PIR|PIR sensor', 'bateri|battery']],
    [3, 'gambar rajah blok|block diagram', ['Saya sejenis rajah.|I am a type of diagram.', 'Saya ada kotak dan anak panah.|I have boxes and arrows.', 'Saya menunjukkan input, proses dan output.|I show input, process and output.'], ['carta Gantt|Gantt chart', 'lakaran isometri|isometric sketch', 'poster|poster']],
    [3, 'penderia PIR|PIR sensor', ['Saya ialah input.|I am an input.', 'Pintu automatik menggunakan saya.|Automatic doors use me.', 'Saya mengesan haba orang yang bergerak.|I detect the heat of moving people.'], ['motor|motor', 'LED|LED', 'takal|pulley']],
    [3, 'soal selidik|questionnaire', ['Saya mempunyai banyak soalan.|I have many questions.', 'Responden mengisi saya.|Respondents fill me in.', 'Saya mengumpul keperluan pelanggan dengan cepat.|I collect customer needs quickly.'], ['katalog|catalogue', 'resit|receipt', 'manual|manual']],
    [3, 'logo|logo', ['Saya mudah diingat.|I am easy to remember.', 'Saya ada pada pembungkusan.|I am on packaging.', 'Saya membantu orang mengenali jenama.|I help people recognise a brand.'], ['kod bar|barcode', 'tarikh luput|expiry date', 'ramuan|ingredients']],
    [3, 'dokumentasi|documentation', ['Saya ditulis sepanjang projek.|I am written throughout a project.', 'Saya ada gambar dan data.|I have photos and data.', 'Orang lain boleh mengulangi projek dengan membaca saya.|Others can repeat the project by reading me.'], ['iklan radio|radio advert', 'bajet|budget', 'logo|logo']],
  ];
  G.detektif = (el, t, done) => {
    let l = shuffle(KLU.filter((k) => k[0] === t)); l = l.concat(shuffle(KLU.filter((k) => k[0] !== t && k[0] <= t))).slice(0, 8);
    frame(el, done, { rounds: l.length, intro: L('1 klu = 3 mata, 2 klu = 2 mata, 3 klu = 1 mata.', '1 clue = 3 points, 2 clues = 2 points, 3 clues = 1 point.') }, (api, r) => {
      const [, ans, clues, wr] = l[r - 1]; let n = 1; const opts = shuffle([ans, ...wr]);
      api.stage.innerHTML = `<div class="gbig">🕵️ ${L('Siapakah atau apakah saya?', 'Who or what am I?')}</div><ul class="clues"></ul><div class="gopts">${opts.map((o, i) => `<button class="gopt" data-i="${i}">${tx(o)}</button>`).join('')}</div><div class="actions-row center"><button class="btn" data-more>🔎 ${L('Klu lagi', 'Another clue')}</button></div>`;
      const more = api.stage.querySelector('[data-more]'), show = () => { api.stage.querySelector('.clues').innerHTML = clues.slice(0, n).map((c) => `<li>${tx(c)}</li>`).join(''); more.style.visibility = n >= 3 ? 'hidden' : ''; };
      show(); more.onclick = () => { n++; window.SFX && SFX.flip(); show(); };
      api.stage.querySelectorAll('.gopt').forEach((b) => (b.onclick = () => { lock(api); const ok = opts[+b.dataset.i] === ans; b.classList.add(ok ? 'right' : 'wrong'); const p = 4 - n; n = 3; show(); ok ? api.right(`${cap(tx(ans))} (+${p})`, p, 1500) : api.wrong(`<b>${tx(ans)}</b>. ${tx(clues[2])}`); }));
    });
  };

  // ---------- KATA REKA ----------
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

  G.h = { fact, pairsFor, KLU, level };
  window.GAMES = G;
})();
