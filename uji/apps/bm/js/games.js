/* Permainan bahasa 1–3 + shared helpers (BM / EN).
   Every mistake gets a short explanation so pupils understand. */
(function () {
  const L = (a, b) => window.L(a, b);
  const rnd = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const fmt = (x) => String(x), math = fmt, B = window.BANK, E = window.ENGINE;
  const K = { q: (w) => `“${w}”` };
  // fact = { expr, ans, why, w: [3 jawapan salah], clash(v): adakah v juga boleh diterima? }
  const lawanAll = (t) => B.LAWAN.filter((x) => x[2] <= t);
  const F = {
    lawan(t) { const l = lawanAll(t), p = pick(l), [x, y] = Math.random() < 0.5 ? [p[0], p[1]] : [p[1], p[0]]; const clash = (v) => v === y || E.tikai(x, v); return { expr: `Lawan ${K.q(x)}`, ans: y, why: `${K.q(x)} dan ${K.q(y)} mempunyai maksud yang bertentangan.`, clash, w: shuffle(l.filter((z) => z !== p).flatMap((z) => [z[0], z[1]])).filter((v) => !clash(v) && v !== x).slice(0, 3) }; },
    gambar() { const p = pick(B.SUKU.filter((x) => x.w !== 'rama-rama')); return { expr: `<span class="emo">${p.e}</span>`, ans: p.w, why: `Eja ikut suku kata: ${p.s.join(' + ')}.`, clash: (v) => v === p.w, w: shuffle(B.SUKU.filter((x) => x.w !== p.w && x.w !== 'rama-rama' && x.e !== p.e)).slice(0, 3).map((x) => x.w) }; },
    penjodoh(t) { const l = B.PB.filter((x) => x.y <= t), p = pick(l), a = p.c[0]; return { expr: `${pick(['dua', 'tiga', 'empat', 'lima'])} ___ ${p.n}`, ans: a, why: `“${E.cap(a)}” digunakan untuk ${B.PB_ERTI[a]}.`, clash: (v) => p.c.includes(v), w: E.pbWrong(p, t).slice(0, 3) }; },
    seerti(t) { const l = B.SERTI.filter((x) => x[2] <= t), p = pick(l); const used = l.filter((z) => z !== p && (z.includes(p[0]) || z.includes(p[1]))).flat(); const clash = (v) => p.includes(v) || used.includes(v); return { expr: `Seerti ${K.q(p[0])}`, ans: p[1], why: `${K.q(p[0])} dan ${K.q(p[1])} hampir sama maksudnya.`, clash, w: shuffle(l.filter((z) => z !== p).map((z) => z[1])).filter((v) => !clash(v)).slice(0, 3) }; },
    men(t) { const q = E.G.men({ t }), d = q.q.match(/meN- \+ ([^<]+)/)[1]; return { expr: `meN- + ${d}`, ans: q.answer, why: q.steps[0], clash: (v) => v === q.answer, w: q.choices.filter((c) => c !== q.answer) }; },
    ganda() { const l = B.GANDA.berentak, g = pick(l), [x, y] = g.split('-'); return { expr: `${x}-___`, ans: y, why: `Kata ganda berentak: ${g}.`, clash: (v) => v === y, w: shuffle(l.filter((z) => z !== g)).slice(0, 3).map((z) => z.split('-')[1]) }; },
    sisip() { const p = pick(B.SISIP); return { expr: `Kata dasar ${K.q(p[2])}`, ans: p[0], why: `${p[0]} + ${p[1]} = ${p[2]}.`, clash: (v) => v === p[0], w: shuffle(B.SISIP.filter((z) => z[0] !== p[0])).slice(0, 3).map((z) => z[0]) }; },
  };
  const MIX = { 1: ['lawan', 'gambar', 'gambar', 'penjodoh'], 2: ['lawan', 'gambar', 'penjodoh', 'seerti', 'men'], 3: ['lawan', 'penjodoh', 'seerti', 'men', 'ganda'], 4: ['lawan', 'penjodoh', 'seerti', 'men', 'ganda'], 5: ['lawan', 'penjodoh', 'seerti', 'men', 'ganda', 'sisip'], 6: ['lawan', 'penjodoh', 'seerti', 'men', 'ganda', 'sisip'] };
  const fact = (t, only) => F[pick(only ? MIX[t].filter((k) => only.includes(k)) : MIX[t])](t);
  // satu set fakta yang jawapannya tidak bertindih
  function factSet(t, n, only) { const out = []; let g = 0; while (out.length < n && g++ < 3000) { const f = fact(t, only); if (out.some((o) => o.expr === f.expr || o.clash(f.ans) || f.clash(o.ans))) continue; out.push(f); } return out; }
  const item = (id, icon, ms, en, dms, den) => ({ id, icon, get name() { return L(ms, en); }, get desc() { return L(dms, den); } });

  const G = {
    list: [
      item('belon', '🎈', 'Pecah Belon', 'Balloon Pop', 'Pecahkan belon yang membawa jawapan betul sebelum ia terbang!', 'Pop the balloon with the right answer before it floats away!'),
      item('kad', '🃏', 'Padan Kad', 'Memory Match', 'Terbalikkan kad dan padankan soalan dengan jawapannya.', 'Flip the cards and match each question to its answer.'),
      item('bs', '⚡', 'Betul atau Salah', 'True or False', 'Pantas! Tentukan sama ada padanan itu betul.', 'Quick! Decide whether each match is true.'),
    ],
    item,
    timers: [],
    stop() { this.timers.forEach((x) => { clearInterval(x); clearTimeout(x); cancelAnimationFrame(x); }); this.timers = []; window.SFX && SFX.stopMusic(); },
    start(id, el, t, done) { this.stop(); this._ended = false; const fin = (sc, det) => { window.SFX && (sc > 0 ? SFX.win() : SFX.lose()); done(sc, det); }; window.SFX && SFX.startMusic(Math.floor(Math.random() * 3)); this[id](el, t, fin); },

    // ---------- 1. PECAH BELON / BALLOON POP ----------
    belon(el, t, done) {
      let score = 0, lives = 3, time = 60, cur = null, balloons = [], last = performance.now();
      el.innerHTML = `<div class="game">
        <div class="ghud"><span>⭐ <b id="gS">0</b></span><span id="gQ" class="gq"></span><span>❤️ <b id="gL">3</b> · ⏱️ <b id="gT">60</b></span></div>
        <div class="sky" id="sky"></div><div class="gmsg" id="gM">${L('Ketik belon dengan jawapan betul!', 'Tap the balloon with the right answer!')}</div></div>`;
      const sky = el.querySelector('#sky');
      const colors = ['#ff7a59', '#4c9aff', '#36b37e', '#ffab00', '#6554c0', '#ff5d8f'];
      const next = () => {
        balloons.forEach((b) => b.el.remove()); balloons = [];
        cur = fact(t);
        el.querySelector('#gQ').innerHTML = math(cur.expr) + ' = ?';
        const opts = shuffle([cur.ans, ...cur.w]);
        const w = sky.clientWidth || 320;
        opts.forEach((v, i) => {
          const b = document.createElement('button');
          b.className = 'balloon'; b.style.setProperty('--bc', colors[(i + score) % colors.length]);
          b.innerHTML = `<span>${fmt(v)}</span>`;
          const x = (i + 0.5) * (w / opts.length) - Math.min(50, w / 8) + rnd(-3, 3);
          const o = { el: b, v, y: 40 + rnd(0, 60), x, sp: 34 + rnd(0, 18) + Math.min(score, 15) * 2.4 };
          b.style.left = x + 'px';
          b.onclick = () => hit(o);
          sky.appendChild(b); balloons.push(o);
        });
      };
      const msg = (h, ok) => { const m = el.querySelector('#gM'); m.innerHTML = h; m.className = 'gmsg ' + (ok ? 'ok' : 'bad'); };
      const hit = (o) => {
        if (o.v === cur.ans) { score++; o.el.classList.add('pop'); window.SFX && SFX.pop(); window.SFX && SFX.correct(); msg(`🎉 ${L('Betul!', 'Correct!')} ${math(cur.expr)} = ${fmt(cur.ans)}`, true); setTimeout(next, 260); }
        else { lives--; o.el.classList.add('shake'); window.SFX && SFX.wrong(); msg(`💡 ${math(cur.expr)} = <b>${fmt(cur.ans)}</b>. ${math(cur.why)}`, false); if (lives > 0) setTimeout(next, 1400); }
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
        balloons.forEach((b) => { b.y += b.sp * dt; b.el.style.transform = `translateY(${-b.y}px)`; if (b.y > H + 110 && b.v === cur.ans) escaped = true; });
        if (escaped) { lives--; window.SFX && SFX.wrong(); msg(`💨 ${L('Terlepas!', 'It got away!')} ${math(cur.expr)} = <b>${fmt(cur.ans)}</b>. ${math(cur.why)}`, false); next(); }
        upd();
        if (!this._ended) this.timers.push(requestAnimationFrame(loop));
      };
      next(); this.timers.push(requestAnimationFrame(loop));
    },

    // ---------- 2. PADAN KAD / MEMORY MATCH ----------
    kad(el, t, done) {
      const pairs = factSet(t, 6);
      const cards = shuffle(pairs.flatMap((f, i) => [{ k: i, txt: f.expr, type: 'q' }, { k: i, txt: fmt(f.ans), type: 'a' }]));
      let open = [], matched = 0, moves = 0, start = Date.now(), lock = false;
      el.innerHTML = `<div class="game"><div class="ghud"><span>🔁 ${L('Langkah', 'Moves')}: <b id="gMv">0</b></span><span>✅ <b id="gMt">0</b>/6</span><span>⏱️ <b id="gT">0</b>s</span></div>
        <div class="cards">${cards.map((c, i) => `<button class="mcard ${c.type}" data-i="${i}"><span class="back">?</span><span class="front">${math(c.txt)}</span></button>`).join('')}</div>
        <div class="gmsg" id="gM">${L('Padankan setiap soalan dengan jawapannya.', 'Match each question with its answer.')}</div></div>`;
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
            const f = pairs[a.k]; m.innerHTML = `✅ ${math(f.expr)} = ${fmt(f.ans)} — ${math(f.why)}`; m.className = 'gmsg ok';
            open = []; lock = false;
            if (matched === 6) { this.stop(); const secs = Math.round((Date.now() - start) / 1000); setTimeout(() => done(Math.max(10, 120 - moves * 4 - Math.floor(secs / 3)), L(`${moves} langkah, ${secs} saat`, `${moves} moves, ${secs} seconds`)), 700); }
          } else {
            const q = a.type === 'q' ? pairs[a.k] : c.type === 'q' ? pairs[c.k] : null;
            m.innerHTML = q ? `💡 ${L('Petunjuk', 'Hint')}: ${math(q.expr)} = <b>${fmt(q.ans)}</b>. ${L(`Cari kad ${fmt(q.ans)}!`, `Find the ${fmt(q.ans)} card!`)}` : L('Dua jawapan — terbalikkan satu kad soalan.', 'Two answers — flip a question card too.'); m.className = 'gmsg bad'; window.SFX && SFX.wrong();
            this.timers.push(setTimeout(() => { bs.forEach((x) => x.classList.remove('flip')); open = []; lock = false; }, 1100));
          }
        }
      });
    },

    // ---------- 3. BETUL ATAU SALAH / TRUE OR FALSE ----------
    bs(el, t, done) {
      let score = 0, combo = 0, time = 45, cur, shownTrue;
      el.innerHTML = `<div class="game"><div class="ghud"><span>⭐ <b id="gS">0</b></span><span>🔥 ${L('Kombo', 'Combo')} <b id="gC">0</b></span><span>⏱️ <b id="gT">45</b></span></div>
        <div class="bs-card" id="bsQ"></div>
        <div class="bs-btns"><button class="btn big ok" id="bT">✔ ${L('Betul', 'True')}</button><button class="btn big no" id="bF">✘ ${L('Salah', 'False')}</button></div>
        <div class="gmsg" id="gM">${L('Tekan ← (Salah) atau → (Betul) pada papan kekunci.', 'Press ← (False) or → (True) on the keyboard.')}</div></div>`;
      const next = () => { cur = fact(t); shownTrue = Math.random() < 0.5; const v = shownTrue ? cur.ans : pick(cur.w); el.querySelector('#bsQ').innerHTML = `${math(cur.expr)} = ${fmt(v)}`; el.querySelector('#bsQ').className = 'bs-card'; };
      const ans = (saysTrue) => {
        if (time <= 0) return;
        const m = el.querySelector('#gM'), q = el.querySelector('#bsQ');
        if (saysTrue === shownTrue) { combo++; window.SFX && (combo >= 3 ? SFX.combo(combo) : SFX.correct()); score += 1 + Math.floor(combo / 5); q.classList.add('good'); m.innerHTML = `✅ ${L('Ya!', 'Yes!')} ${math(cur.expr)} = ${fmt(cur.ans)}`; m.className = 'gmsg ok'; }
        else { combo = 0; window.SFX && SFX.wrong(); q.classList.add('nope'); m.innerHTML = `💡 ${math(cur.expr)} = <b>${fmt(cur.ans)}</b>. ${math(cur.why)}`; m.className = 'gmsg bad'; time -= 2; }
        el.querySelector('#gS').textContent = score; el.querySelector('#gC').textContent = combo;
        this.timers.push(setTimeout(next, 350));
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
  G.h = { rnd, pick, shuffle, fact, factSet, math, fmt, L };
  G.later = function (fn, ms) { this.timers.push(setTimeout(fn, ms)); };
  window.GAMES = G;
})();
