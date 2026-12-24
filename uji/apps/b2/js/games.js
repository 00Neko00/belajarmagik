/* 12 permainan Bahasa Melayu. Soalan diambil terus daripada kandungan Tingkatan yang dipilih, dan setiap kesilapan diterangkan. */
(function () {
  const E = window.ENGINE, BM = window.BM, { first, cap, uniq } = E;
  const rnd = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const sfx = (n, ...a) => window.SFX && SFX[n](...a);

  // ---------- fakta ----------
  const cache = {};
  function facts(t) { // semua pasangan petunjuk → jawapan bagi satu Tingkatan
    if (cache[t]) return cache[t];
    const out = [];
    BM[t].forEach((u) => u.p.forEach((g) => {
      const all = uniq(g.i.map((x) => first(x[1])));
      g.i.forEach(([clue, a, why]) => { const ans = first(a), same = a.toLowerCase().split('|'); const wrong = uniq([...all, ...(g.x || [])]).filter((x) => x !== ans && !same.includes(x.toLowerCase())); if (wrong.length >= 3) out.push({ q: g.q.replace('{c}', clue), clue, ans, wrong, why: why || `Topik: ${u.title}.`, unit: u.id, open: !g.o }); });
    }));
    BM[t].forEach((u) => (u.e || []).forEach(([q, ans, wrong, why]) => { if (wrong.length >= 3) out.push({ q, clue: q, ans, wrong, why: why || `Topik: ${u.title}.`, unit: u.id, open: false, mcq: true }); }));
    return (cache[t] = out);
  }
  let bag = [], bagKey = '';
  function fact(t, tag = '', ok = () => true) { // tidak berulang sehingga semua fakta digunakan
    const k = t + tag; if (bagKey !== k || !bag.length) { bagKey = k; bag = shuffle(facts(t).filter(ok)); }
    return bag.pop();
  }
  const opts4 = (f, ok = () => true) => shuffle([f.ans, ...shuffle(f.wrong.filter(ok)).slice(0, 3)]);
  const plain = (f) => !f.mcq;
  const short = (n, w) => (x) => x.length <= n && Math.max(...x.split(' ').map((v) => v.length)) <= w;
  const say = (f) => `<b>${f.ans}</b>. ${f.why}`;

  const item = (id, icon, name, desc) => ({ id, icon, name, desc });
  const G = {
    list: [
      item('belon', '🎈', 'Pecah Belon', 'Pecahkan belon yang membawa jawapan betul sebelum ia terbang!'),
      item('kad', '🃏', 'Padan Kad', 'Terbalikkan kad dan padankan petunjuk dengan jawapannya.'),
      item('bs', '⚡', 'Betul atau Salah', 'Pantas! Tentukan sama ada pernyataan itu betul.'),
      item('susun', '🧩', 'Susun Peribahasa', 'Susun perkataan yang bercampur menjadi peribahasa yang lengkap.'),
      item('detektif', '🕵️', 'Detektif Bahasa', 'Cari kesalahan yang tersembunyi dalam ayat.'),
      item('lumba', '🏎️', 'Lumba Kereta', 'Jawab betul untuk memecut! Kalahkan kereta robot.'),
      item('menara', '🏗️', 'Bina Menara', 'Setiap jawapan betul menambah satu blok pada menara.'),
      item('kapal', '⛵', 'Selamatkan Kapal', 'Teka huruf demi huruf sebelum kapal tenggelam.'),
      item('huruf', '🔤', 'Susun Huruf', 'Susun huruf yang bercampur menjadi jawapan yang betul.'),
      item('bingo', '🎱', 'Bingo Bahasa', 'Tandakan jawapan pada kad. Dapatkan satu barisan!'),
      item('harta', '🗺️', 'Ekspedisi Harta Karun', 'Jawab soalan KBAT untuk sampai ke peti harta.'),
      item('bom', '💣', 'Bom Masa', 'Jawab sebelum fius terbakar habis! Betul = tambah masa.'),
    ],
    timers: [],
    stop() { this.timers.forEach((x) => { clearInterval(x); clearTimeout(x); cancelAnimationFrame(x); }); this.timers = []; if (this.key) document.removeEventListener('keydown', this.key); this.key = null; sfx('stopMusic'); },
    later(fn, ms) { this.timers.push(setTimeout(fn, ms)); },
    onKey(fn) { if (this.key) document.removeEventListener('keydown', this.key); this.key = fn; document.addEventListener('keydown', fn); },
    start(id, el, t, done) { this.stop(); bagKey = ''; let fin = false; sfx('startMusic', rnd(0, 2)); this[id](el, t, (sc, det) => { if (fin) return; fin = true; this.stop(); sfx(sc > 0 ? 'win' : 'lose'); done(sc, det); }); },
  };
  const later = (fn, ms) => G.later(fn, ms);

  // ---------- rangka umum ----------
  function frame(el, done, opt, makeRound) {
    let score = 0, round = 0, lives = opt.lives || 0, time = opt.time || 0, over = false;
    el.innerHTML = `<div class="game"><div class="ghud"><span>⭐ <b class="gS">0</b></span><span class="gR"></span><span class="gX"></span></div><div class="stage"></div><div class="gmsg" role="status">${opt.intro || ''}</div></div>`;
    const q = (s) => el.querySelector(s), stage = q('.stage');
    const hud = () => { if (!document.body.contains(el)) return; q('.gS').textContent = score; q('.gR').textContent = opt.rounds ? `Pusingan ${Math.min(round, opt.rounds)}/${opt.rounds}` : opt.label ? opt.label() : ''; q('.gX').textContent = (opt.lives ? '❤️'.repeat(Math.max(0, lives)) + ' ' : '') + (opt.time ? `⏱️ ${Math.max(0, Math.ceil(time))}` : ''); };
    const msg = (h, ok) => { const m = q('.gmsg'); if (!m) return; m.innerHTML = h; m.className = 'gmsg ' + (ok === true ? 'ok' : ok === false ? 'bad' : ''); };
    const end = (detail) => { if (over) return; over = true; done(score, detail || `${score} mata`); };
    const api = {
      stage, msg, hud, get over() { return over; }, get score() { return score; }, set score(v) { score = v; hud(); },
      right(h, pts = 1, wait = 1000) { if (over) return; score += pts; sfx('correct'); msg('✅ ' + h, true); hud(); if (opt.onRight) opt.onRight(); if (!opt.manual) later(next, wait); },
      wrong(h) { if (over) return; sfx('wrong'); if (opt.lives) lives--; msg('💡 ' + h, false); hud(); if (opt.onWrong) opt.onWrong(); if (opt.lives && lives <= 0) { later(() => end(), 2400); return; } if (!opt.manual) later(next, 2800); },
      next: () => next(), end,
    };
    function next() { if (over || !document.body.contains(el)) return; round++; if (opt.rounds && round > opt.rounds) { end(); return; } hud(); makeRound(api, round); }
    if (opt.time) G.timers.push(setInterval(() => { if (!document.body.contains(el)) { G.stop(); return; } time -= 1; hud(); if (time <= 0) end(); }, 1000));
    next();
    return api;
  }
  // satu soalan pilihan: panggil cb(betul?, fakta)
  function ask(zone, f, cb, pre = '') {
    const o = opts4(f);
    zone.innerHTML = `${pre}<div class="gbig txt">${f.q}</div><div class="gopts txt">${o.map((x, i) => `<button class="gopt" data-i="${i}">${x}</button>`).join('')}</div>`;
    const bs = [...zone.querySelectorAll('.gopt')];
    bs.forEach((b, i) => (b.onclick = () => { bs.forEach((x) => (x.disabled = true)); const ok = o[i] === f.ans; b.classList.add(ok ? 'right' : 'wrong'); if (!ok) bs[o.indexOf(f.ans)].classList.add('right'); cb(ok, f); }));
  }

  // 1. PECAH BELON
  G.belon = (el, t, done) => {
    let score = 0, lives = 3, time = 90, cur = null, balloons = [], last = performance.now(), over = false, pause = false;
    const ok = short(15, 11);
    el.innerHTML = `<div class="game"><div class="ghud"><span>⭐ <b id="gS">0</b></span><span>❤️ <b id="gL">3</b> · ⏱️ <b id="gT">90</b></span></div><div class="gbig txt" id="gQ"></div><div class="sky" id="sky"></div><div class="gmsg" id="gM">Ketik belon dengan jawapan betul!</div></div>`;
    const $ = (s) => el.querySelector(s), sky = $('#sky'), colors = ['#e8603f', '#2f7fe0', '#268a60', '#b87900', '#6554c0', '#d93a72'];
    const msg = (h, k) => { const m = $('#gM'); m.innerHTML = h; m.className = 'gmsg ' + (k ? 'ok' : 'bad'); };
    const upd = () => { $('#gS').textContent = score; $('#gL').textContent = Math.max(0, lives); $('#gT').textContent = Math.max(0, Math.ceil(time)); if ((lives <= 0 && !pause) || time <= 0) { if (!over) { over = true; done(score, `${score} belon betul`); } } };
    const next = () => {
      pause = false; balloons.forEach((b) => b.el.remove()); balloons = []; upd(); if (over || !document.body.contains(el)) return;
      cur = fact(t, 'belon', (f) => plain(f) && ok(f.ans) && f.wrong.filter(ok).length >= 3); $('#gQ').innerHTML = cur.q;
      const o = opts4(cur, ok), w = sky.clientWidth || 320, bw = Math.min(108, w / 4 - 2);
      o.forEach((v, i) => {
        const b = document.createElement('button'); b.className = 'balloon txt'; b.style.setProperty('--bc', colors[(i + score) % colors.length]); b.style.width = bw + 'px'; b.innerHTML = `<span>${v}</span>`; b.style.left = (i + 0.5) * (w / 4) - bw / 2 + 'px';
        const x = { el: b, v, y: 30 + rnd(0, 50), sp: 24 + rnd(0, 7) + Math.min(score, 15) };
        b.onclick = () => { if (pause || over) return; pause = true;
          if (v === cur.ans) { score++; b.classList.add('pop'); sfx('pop'); sfx('correct'); msg(`🎉 Betul! ${say(cur)}`, true); later(next, 700); }
          else { lives--; sfx('wrong'); b.classList.add('shake'); msg(`💡 Jawapannya ${say(cur)}`, false); later(next, 2400); } upd(); };
        sky.appendChild(b); balloons.push(x);
      });
    };
    const loop = (now) => {
      if (!document.body.contains(el) || over) return;
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      if (!pause) {
        time -= dt; let gone = false; const H = sky.clientHeight || 380;
        balloons.forEach((b) => { b.y += b.sp * dt; b.el.style.transform = `translateY(${-b.y}px)`; if (b.y > H + 100 && b.v === cur.ans) gone = true; });
        if (gone) { lives--; pause = true; sfx('wrong'); msg(`💨 Terlepas! Jawapannya ${say(cur)}`, false); later(next, 2400); }
        upd();
      }
      if (!over) G.timers.push(requestAnimationFrame(loop));
    };
    next(); G.timers.push(requestAnimationFrame(loop));
  };

  // 2. PADAN KAD (satu kumpulan sahaja supaya setiap petunjuk jelas)
  G.kad = (el, t, done) => {
    const groups = BM[t].flatMap((u) => u.p.map((g) => { const s = new Set(), i = g.i.filter((x) => { const a = first(x[1]); return a.length <= 26 && x[0].length <= 48 && !s.has(a) && s.add(a); }); return { q: g.q, i }; })).filter((g) => g.i.length >= 5);
    const g = pick(groups), pairs = shuffle(g.i).slice(0, 6), N = pairs.length;
    const cards = shuffle(pairs.flatMap((x, k) => [{ k, txt: x[0], type: 'q' }, { k, txt: first(x[1]), type: 'a' }]));
    let open = [], matched = 0, moves = 0, lock = false; const t0 = Date.now();
    el.innerHTML = `<div class="game"><div class="ghud"><span>🔁 Langkah: <b id="gMv">0</b></span><span>✅ <b id="gMt">0</b>/${N}</span><span>⏱️ <b id="gT">0</b>s</span></div><div class="gbig txt">${g.q.replace(/<b>\{c\}<\/b>|\{c\}/, '<b>…</b>')}</div>
      <div class="cards">${cards.map((c, i) => `<button class="mcard ${c.type}" data-i="${i}" aria-label="Kad ${i + 1}"><span class="back">?</span><span class="front">${c.txt}</span></button>`).join('')}</div><div class="gmsg" id="gM">Padankan kad putih (petunjuk) dengan kad kuning (jawapan).</div></div>`;
    const $ = (s) => el.querySelector(s), msg = (h, k) => { $('#gM').innerHTML = h; $('#gM').className = 'gmsg ' + (k ? 'ok' : 'bad'); };
    G.timers.push(setInterval(() => { const e = $('#gT'); if (e) e.textContent = Math.round((Date.now() - t0) / 1000); }, 500));
    el.querySelectorAll('.mcard').forEach((b) => (b.onclick = () => {
      if (lock || b.classList.contains('flip')) return;
      b.classList.add('flip'); open.push(+b.dataset.i); sfx('flip'); if (open.length < 2) return;
      moves++; $('#gMv').textContent = moves;
      const [a, c] = open.map((x) => cards[x]), bs = open.map((x) => $(`.mcard[data-i="${x}"]`)); open = [];
      if (a.k === c.k) { matched++; sfx('correct'); bs.forEach((x) => x.classList.add('match')); $('#gMt').textContent = matched; msg(`✅ ${cap(pairs[a.k][0])} → <b>${first(pairs[a.k][1])}</b>`, true); if (matched === N) { const s = Math.round((Date.now() - t0) / 1000); later(() => done(Math.max(10, 100 - Math.max(0, moves - N) * 4 - Math.floor(s / 4)), `${moves} langkah, ${s} saat`), 900); } }
      else { lock = true; const q = a.type === 'q' ? a : c.type === 'q' ? c : null; msg(q ? `💡 Petunjuk: ${cap(q.txt)} → cari kad <b>${first(pairs[q.k][1])}</b>.` : 'Dua jawapan. Terbalikkan satu kad petunjuk pula.', false); sfx('wrong'); later(() => { bs.forEach((x) => x.classList.remove('flip')); lock = false; }, 1500); }
    }));
  };

  // 3. BETUL ATAU SALAH
  G.bs = (el, t, done) => {
    const all = shuffle(BM[t].flatMap((u) => u.tf || [])); let k = 0, combo = 0;
    frame(el, done, { time: 75, label: () => `🔥 Kombo ${combo}`, intro: 'Tekan ← (Salah) atau → (Betul) pada papan kekunci.' }, (api) => {
      const [s, ok, why] = all[k++ % all.length];
      api.stage.innerHTML = `<div class="bs-card txt">${s}</div><div class="bs-btns"><button class="btn big no" data-v="0">✘ Salah</button><button class="btn big ok" data-v="1">✔ Betul</button></div>`;
      const bs = [...api.stage.querySelectorAll('[data-v]')]; let used = false;
      const ans = (v) => { if (used || api.over) return; used = true; bs.forEach((x) => (x.disabled = true)); const c = api.stage.querySelector('.bs-card'); if (v === ok) { combo++; if (combo >= 3) sfx('combo', combo); c.classList.add('good'); api.right(why, 1 + Math.floor(combo / 5), 900); } else { combo = 0; c.classList.add('nope'); api.wrong(`Pernyataan ini <b>${ok ? 'betul' : 'salah'}</b>. ${why}`); } };
      bs.forEach((b) => (b.onclick = () => ans(+b.dataset.v)));
      G.onKey((e) => { if (e.key === 'ArrowRight') ans(1); if (e.key === 'ArrowLeft') ans(0); });
    });
  };

  // 4. SUSUN PERIBAHASA
  const bidalan = (t) => { const s = new Set(); return BM[t].filter((u) => /^peribahasa/.test(u.id)).flatMap((u) => u.p.filter((g) => /^Peribahasa manakah/.test(g.q)).flatMap((g) => g.i.map(([m, a]) => ({ m, a: first(a) })))).filter((x) => x.a.split(' ').length >= 3 && !s.has(x.a) && s.add(x.a)); };
  G.susun = (el, t, done) => {
    const all = shuffle([...bidalan(t), ...shuffle([1, 2, 3, 4, 5].filter((x) => x !== t).flatMap(bidalan))].filter((x, i, a) => a.findIndex((y) => y.a === x.a) === i).slice(0, 8)); let n = 0;
    frame(el, done, { rounds: Math.min(6, all.length), intro: 'Ketik perkataan mengikut urutan yang betul.' }, (api) => {
      const f = all[n++], W = f.a.split(' '); let mix; do mix = shuffle(W); while (mix.join(' ') === f.a); let k = 0, slip = 0;
      api.stage.innerHTML = `<div class="gbig txt">Maksud: <b>${f.m}</b></div><div class="susun-out" aria-live="polite"></div><div class="wordbank">${mix.map((w, i) => `<button class="wchip" data-i="${i}">${w}</button>`).join('')}</div>`;
      const show = () => { api.stage.querySelector('.susun-out').innerHTML = W.map((w, i) => `<i class="${i < k ? 'on' : ''}">${i < k ? w : '…'}</i>`).join(' '); }; show();
      api.stage.querySelectorAll('.wchip').forEach((b) => (b.onclick = () => {
        if (k >= W.length || b.disabled) return;
        if (mix[+b.dataset.i] === W[k]) { k++; b.disabled = true; sfx('combo', k); show(); if (k === W.length) api.right(`<b>${cap(f.a)}</b>: ${f.m}.`, slip ? Math.max(1, 3 - slip) : 4, 2000); }
        else { slip++; sfx('wrong'); b.classList.add('shake'); later(() => b.classList.remove('shake'), 400); api.msg(slip >= 3 ? `💡 Perkataan seterusnya ialah <b>${W[k]}</b>.` : '💡 Belum tepat. Baca semula dari mula.', false); }
      }));
    });
  };

  // 5. DETEKTIF BAHASA
  G.detektif = (el, t, done) => {
    const all = shuffle(window.TULIS.sunting); let n = 0;
    frame(el, done, { rounds: 8, intro: 'Ketik perkataan yang <b>salah</b>.' }, (api) => {
      const [ayat, salah, betul, why] = all[n++], at = ayat.indexOf(salah), end = at + salah.length;
      const cut = (x) => x.split(/\s+/).filter(Boolean);
      const parts = [...cut(ayat.slice(0, at)).map((x) => [x, 0]), ...cut(ayat.slice(at, end) + (/^[^\s\w]+/.exec(ayat.slice(end)) || [''])[0]).map((x) => [x, 1]), ...cut(ayat.slice(end).replace(/^[^\s\w]+/, '')).map((x) => [x, 0])];
      api.stage.innerHTML = `<div class="gbig txt">Di manakah kesalahannya?</div><div class="wordbank ayat">${parts.map(([x], i) => `<button class="wchip" data-i="${i}">${x}</button>`).join('')}</div>`;
      const bs = [...api.stage.querySelectorAll('.wchip')], fix = `<b>${salah}</b> → <b>${betul}</b>. ${why}`;
      bs.forEach((b, i) => (b.onclick = () => { bs.forEach((x, j) => { x.disabled = true; if (parts[j][1]) x.classList.add('right'); }); if (parts[i][1]) api.right(fix, 2, 2400); else { b.classList.add('wrong'); api.wrong(fix); } }));
    });
  };

  // 6. LUMBA KERETA
  G.lumba = (el, t, done) => {
    let me = 0, bot = 0;
    const draw = () => [['me', me], ['bot', bot]].forEach(([c, v]) => { const a = el.querySelector('.car.' + c); if (a) a.style.left = `calc(${v}% * .86)`; });
    const api = frame(el, done, { manual: true, label: () => 'Garisan penamat 🏁', intro: 'Setiap jawapan betul = pecut ke hadapan!' }, (api) => {
      if (!api.stage.querySelector('.track')) api.stage.innerHTML = '<div class="track"><div class="lane"><span class="car me">🏎️</span><span class="flag">🏁</span></div><div class="lane"><span class="car bot">🚙</span><span class="flag">🏁</span></div></div><div class="qzone"></div>';
      ask(api.stage.querySelector('.qzone'), fact(t), (ok, f) => {
        if (ok) { sfx('whoosh'); me = Math.min(100, me + 10); api.right(`${say(f)} 💨`); } else api.wrong(`Jawapannya ${say(f)}`);
        draw(); if (me >= 100) { api.score += 5; api.end('Kamu menang perlumbaan! 🏆'); return; }
        later(() => api.next(), ok ? 700 : 2400);
      });
    });
    G.timers.push(setInterval(() => { if (api.over) return; bot += 0.5; draw(); if (bot >= 100) api.end('Robot menang kali ini. Cuba lagi! 🤖'); }, 600));
  };

  // 7. BINA MENARA
  G.menara = (el, t, done) => {
    let h = 0; const cols = ['#ff7a59', '#4c9aff', '#36b37e', '#ffab00', '#6554c0', '#00b8d9', '#ff5d8f'];
    const draw = () => { const tw = el.querySelector('.tower'); if (tw) tw.innerHTML = Array.from({ length: h }, (_, i) => `<i style="background:${cols[i % 7]};width:${70 - (i % 3) * 6}%"></i>`).join('') || '<em>Mula membina!</em>'; };
    frame(el, done, { rounds: 15, intro: 'Betul = tambah blok. Salah = blok paling atas jatuh!', onRight: () => { h++; draw(); }, onWrong: () => { h = Math.max(0, h - 1); const x = el.querySelector('.tower i:last-child'); x && x.classList.add('fall'); later(draw, 400); } }, (api) => {
      api.stage.innerHTML = '<div class="tower-wrap"><div class="tower"></div><div class="qside"></div></div>'; draw();
      ask(api.stage.querySelector('.qside'), fact(t), (ok, f) => (ok ? api.right(say(f)) : api.wrong(`Jawapannya ${say(f)}`)));
    });
  };

  // 8. SELAMATKAN KAPAL (teka huruf)
  G.kapal = (el, t, done) => {
    const ok = (f) => f.open && /^[A-Za-z][A-Za-z ]{3,17}$/.test(f.ans);
    frame(el, done, { rounds: 5, intro: 'Ketik huruf. Setiap huruf yang salah membuatkan kapal semakin tenggelam.' }, (api) => {
      const f = fact(t, 'kapal', ok), W = f.ans.toUpperCase(), used = new Set(); let bad = 0; const MAX = 6;
      api.stage.innerHTML = `<div class="gbig txt">${f.q}</div><div class="sea"><span class="ship">⛵</span><div class="water"></div></div><div class="word"></div><div class="letters">${[...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].map((c) => `<button data-c="${c}">${c}</button>`).join('')}</div>`;
      const show = (all) => { api.stage.querySelector('.word').innerHTML = W.split(' ').map((w) => `<span class="wd">${[...w].map((c) => `<i class="${all && !used.has(c) ? 'miss' : ''}">${used.has(c) || all ? c : ''}</i>`).join('')}</span>`).join(''); api.stage.querySelector('.ship').style.transform = `translateY(${bad * 9}px) rotate(${bad * 7}deg)`; };
      let fin = false; show();
      const press = (c) => {
        if (fin || used.has(c)) return; used.add(c); const b = api.stage.querySelector(`[data-c="${c}"]`); if (!b) return; b.disabled = true;
        if (W.includes(c)) { b.classList.add('hit'); sfx('pop'); show(); if ([...W].every((x) => x === ' ' || used.has(x))) { fin = true; api.right(`Kapal selamat! ${say(f)}`, 1 + (MAX - bad), 1700); } }
        else { bad++; b.classList.add('no'); sfx('wrong'); show(); if (bad >= MAX) { fin = true; show(true); api.wrong(`Jawapannya ${say(f)}`); } else api.msg(`Tiada huruf ${c}. Baki peluang: ${MAX - bad}`, false); }
      };
      api.stage.querySelectorAll('[data-c]').forEach((b) => (b.onclick = () => press(b.dataset.c)));
      G.onKey((e) => { if (/^[a-z]$/i.test(e.key)) press(e.key.toUpperCase()); });
    });
  };

  // 9. SUSUN HURUF
  G.huruf = (el, t, done) => {
    const ok = (f) => f.open && /^[A-Za-z]{4,10}$/.test(f.ans);
    frame(el, done, { rounds: 8, intro: 'Ketik huruf mengikut urutan yang betul. Tekan ⌫ untuk padam.' }, (api) => {
      const f = fact(t, 'huruf', ok), W = f.ans.toUpperCase(); let mix; do mix = shuffle([...W]); while (mix.join('') === W); let pickd = [], tries = 0, fin = false;
      api.stage.innerHTML = `<div class="gbig txt">${f.q}</div><div class="word"></div><div class="letters big">${mix.map((c, i) => `<button data-i="${i}">${c}</button>`).join('')}<button data-x="1" aria-label="Padam">⌫</button></div>`;
      const show = () => { api.stage.querySelector('.word').innerHTML = `<span class="wd">${[...W].map((_, i) => `<i>${pickd[i] != null ? mix[pickd[i]] : ''}</i>`).join('')}</span>`; api.stage.querySelectorAll('[data-i]').forEach((b) => (b.disabled = pickd.includes(+b.dataset.i))); };
      show();
      api.stage.querySelector('[data-x]').onclick = () => { if (!fin) { pickd.pop(); show(); } };
      api.stage.querySelectorAll('[data-i]').forEach((b) => (b.onclick = () => {
        if (fin) return; pickd.push(+b.dataset.i); sfx('click'); show(); if (pickd.length < W.length) return;
        if (pickd.map((i) => mix[i]).join('') === W) { fin = true; api.right(say(f), Math.max(1, 3 - tries), 1400); }
        else if (++tries >= 3) { fin = true; api.wrong(`Jawapannya ${say(f)}`); }
        else { sfx('wrong'); api.msg(`💡 Belum tepat. Huruf pertama ialah <b>${W.slice(0, tries)}</b>. Cuba lagi!`, false); pickd = []; later(() => { if (!fin) show(); }, 300); }
      }));
    });
  };

  // 10. BINGO
  G.bingo = (el, t, done) => {
    const ok = short(20, 12), seen = new Set(), fs = shuffle(facts(t)).filter((f) => plain(f) && ok(f.ans) && !seen.has(f.ans) && seen.add(f.ans)).slice(0, 16);
    const card = shuffle(fs.map((f) => f.ans)), marked = new Set(), queue = shuffle(fs); let calls = 0;
    const lines = [[0, 5, 10, 15], [3, 6, 9, 12]]; for (let i = 0; i < 4; i++) { lines.push([0, 1, 2, 3].map((j) => i * 4 + j)); lines.push([0, 1, 2, 3].map((j) => j * 4 + i)); }
    frame(el, done, { manual: true, label: () => `Panggilan ${calls}`, intro: 'Cari jawapan pada kad. Dapatkan 4 sebaris: mengufuk, mencancang atau pepenjuru!' }, (api) => {
      const f = queue.shift(); if (!f) return api.end(); calls++; api.hud();
      api.stage.innerHTML = `<div class="gbig txt">📢 ${f.q}</div><div class="bingo txt">${card.map((v, i) => `<button class="cell ${marked.has(i) ? 'mark' : ''}" data-i="${i}">${v}</button>`).join('')}</div>`;
      const bs = [...api.stage.querySelectorAll('.cell')];
      bs.forEach((b, i) => (b.onclick = () => {
        if (marked.has(i)) return; bs.forEach((x) => (x.disabled = true)); const good = card[i] === f.ans;
        if (good) { marked.add(i); b.classList.add('mark'); api.score += 1; sfx('correct'); api.msg(`✅ ${say(f)}`, true); if (lines.some((l) => l.every((x) => marked.has(x)))) { api.score += 10; sfx('win'); api.msg('🎉 BINGO! +10', true); later(() => api.end(`BINGO dalam ${calls} panggilan!`), 1200); return; } }
        else { sfx('wrong'); queue.push(f); api.msg(`💡 Jawapannya <b>${f.ans}</b>, bukan ${card[i]}. Soalan ini akan dipanggil semula.`, false); }
        later(() => api.next(), good ? 900 : 2300);
      }));
    });
  };

  // 11. EKSPEDISI HARTA KARUN (KBAT)
  G.harta = (el, t, done) => {
    const ks = shuffle(BM[t].flatMap((u) => u.k.map(([q, ans, wrong, why]) => ({ q, ans, wrong, why })))), STEPS = 8; let pos = 0, k = 0;
    const spots = [[8, 80], [20, 52], [33, 74], [44, 40], [56, 66], [66, 34], [78, 58], [90, 24]];
    frame(el, done, { lives: 3, manual: true, label: () => `Perhentian ${pos}/${STEPS}`, intro: 'Fikir baik-baik. Kamu ada tiga nyawa untuk sampai ke peti harta.' }, (api) => {
      const f = ks[k++]; if (!f) return api.end();
      const map = `<div class="tmap"><svg viewBox="0 0 100 100" preserveAspectRatio="none"><polyline points="${spots.map((s) => s.join()).join(' ')}" fill="none" stroke="#b5651d" stroke-width="1.2" stroke-dasharray="3 2" vector-effect="non-scaling-stroke"/></svg>${spots.map(([x, y], i) => `<span class="${i < pos ? 'past' : ''}" style="left:${x}%;top:${y}%">${i === pos ? '🧭' : i === STEPS - 1 ? '🎁' : i < pos ? '✔' : '•'}</span>`).join('')}</div>`;
      ask(api.stage, f, (ok) => { if (ok) { pos++; sfx('coin'); api.right(f.why, 2); if (pos >= STEPS) { api.score += 5; api.msg('🎉 Peti harta dijumpai! +5', true); later(() => api.end('Harta karun ditemukan! 🎁'), 1300); return; } later(() => api.next(), 1900); } else { api.wrong(`Jawapan terbaik: <b>${f.ans}</b>. ${f.why}`); later(() => api.next(), 3200); } }, map);
    });
  };

  // 12. BOM MASA
  G.bom = (el, t, done) => {
    let fuse = 20, hold = false; const MAX = 24;
    const draw = () => { const i = el.querySelector('.fuse i'); if (i) { i.style.width = Math.max(0, (fuse / MAX) * 100) + '%'; i.style.background = fuse < 6 ? '#e5484d' : '#ffab00'; } };
    const api = frame(el, done, { manual: true, intro: 'Betul = +6 saat. Salah = −4 saat. Jangan biar bom meletup!' }, (api) => {
      hold = false;
      ask(api.stage, fact(t), (ok, f) => { hold = true; if (ok) { fuse = Math.min(MAX, fuse + 6); api.right(`${say(f)} (+6 saat)`); } else { fuse -= 4; api.wrong(`Jawapannya ${say(f)} (−4 saat)`); } draw(); later(() => api.next(), ok ? 700 : 2400); }, '<div class="bomb"><span class="bomb-i">💣</span><div class="fuse"><i></i></div></div>');
      draw();
    });
    G.timers.push(setInterval(() => { if (api.over || hold || !document.body.contains(el)) return; fuse -= 0.1; draw(); if (fuse < 6 && Math.abs(fuse % 1) < 0.1) sfx('tick'); if (fuse <= 0) { sfx('boom'); const b = el.querySelector('.bomb-i'); if (b) b.textContent = '💥'; api.end(`${api.score} soalan sebelum meletup!`); } }, 100));
  };
  window.GAMES = G;
})();
