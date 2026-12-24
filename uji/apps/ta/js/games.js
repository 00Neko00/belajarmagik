/* TamilMagik — 8 permainan. Setiap satu memulangkan fungsi henti supaya pemasa tidak berjalan selepas keluar. */
(function () {
  const L = (a, b) => window.L(a, b);
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const { UNITS } = window.COURSE;
  const items = (type) => UNITS.flatMap((u) => u.items.filter((i) => i.type === type).map((i) => ({ ...i, lv: u.lv })));
  const uniq = (list) => { const s = new Set(); return list.filter((x) => !s.has(x.ta) && s.add(x.ta)); };
  // Perkataan daripada langkah yang dipilih
  const words = (lv) => uniq(items('word').filter((w) => w.lv === lv));
  const others = (w, pool, n) => { const out = []; for (const x of shuffle(pool)) { if (out.length === n) break; if (![w, ...out].some((y) => y.ta === x.ta || y.ms === x.ms || y.en === x.en)) out.push(x); } return out; };

  const list = [
    { id: 'belon', icon: '🎈', col: '#e5484d', ms: 'Pecah belon', en: 'Balloon pop', dms: 'Pecahkan belon perkataan yang betul.', den: 'Pop the balloon with the right word.' },
    { id: 'kad', icon: '🃏', col: '#6554c0', ms: 'Padan kad', en: 'Memory match', dms: 'Padankan perkataan Tamil dengan maksudnya.', den: 'Match each Tamil word to its meaning.' },
    { id: 'jejak', icon: '✍️', col: '#c2185b', ms: 'Jejak huruf', en: 'Letter tracing', dms: 'Tulis huruf Tamil dengan jari.', den: 'Write Tamil letters with your finger.' },
    { id: 'bina', icon: '🔠', col: '#e07a00', ms: 'Bina perkataan', en: 'Word builder', dms: 'Susun huruf menjadi perkataan.', den: 'Put the letters in order.' },
    { id: 'ayat', icon: '🚂', col: '#1f8a5b', ms: 'Kereta api ayat', en: 'Sentence train', dms: 'Susun perkataan menjadi ayat.', den: 'Put the words in order.' },
    { id: 'bs', icon: '⚡', col: '#ffab00', ms: 'Betul atau salah', en: 'True or false', dms: 'Adakah maksudnya betul? 45 saat.', den: 'Is the meaning right? 45 seconds.' },
    { id: 'pecut', icon: '🚀', col: '#1e6fe0', ms: 'Pecut perkataan', en: 'Word sprint', dms: 'Jawab sebanyak mungkin dalam 60 saat.', den: 'Answer as many as you can in 60 seconds.' },
    { id: 'dengar', icon: '👂', col: '#00a3bf', ms: 'Dengar & pilih', en: 'Listen & pick', dms: 'Dengar perkataan dan pilih gambarnya. Perlu suara Tamil.', den: 'Hear the word and pick its picture. Needs a Tamil voice.' },
  ];

  const hud = (a, b) => `<div class="ghud"><span>${a}</span><span>⭐ <b id="gs">0</b></span><span id="gt">${b}</span></div>`;
  const cue = (w, c) => `${window.PIC(w.pic)}${c.tr(w)}`;
  const opt = (w, c, i) => `<button class="gopt" data-i="${i}"><span class="ta fit">${w.ta}</span>${c.showRo ? `<small>${w.ro}</small>` : ''}</button>`;
  const fact = (w, c) => `<span class="ta">${w.ta}</span> (${w.ro}) = ${c.tr(w)}`;
  function clock(sec, tick, end) { let t = sec; const h = setInterval(() => { t--; tick(t); if (t <= 0) { clearInterval(h); end(); } }, 1000); tick(t); return () => clearInterval(h); }
  const later = (ts) => (fn, ms) => ts.push(setTimeout(fn, ms));

  // Permainan pilihan jawapan dengan pusingan (dengar) atau masa (pecut)
  function quiz(el, c, { time, rounds, prompt, option, before }) {
    const pool = words(c.lv).length >= 6 ? words(c.lv) : words(2), T = [], wait = later(T);
    let score = 0, n = 0, over = false, stop = () => {};
    el.innerHTML = `${hud(time ? '⏱️' : `<span id="gr"></span>`, '')}<div class="stage"></div><div class="gmsg"></div>`;
    const st = el.querySelector('.stage'), msg = el.querySelector('.gmsg');
    const end = () => { if (over) return; over = true; stop(); c.over(score); };
    const round = () => {
      if (over) return; if (rounds && n >= rounds) return end();
      n++; if (rounds) el.querySelector('#gr').textContent = `${n} / ${rounds}`;
      const usable = pool.filter((w) => !before || w.pic), w = pick(usable), ops = shuffle([w, ...others(w, usable, 3)]);
      st.innerHTML = `<div class="gprompt">${prompt(w)}</div><div class="gopts">${ops.map((o, i) => option(o, i)).join('')}</div>`;
      if (before) before(w);
      st.querySelectorAll('.gopt').forEach((b) => { b.onclick = () => {
        const ok = ops[+b.dataset.i] === w; st.querySelectorAll('.gopt').forEach((x, i) => { x.disabled = true; if (ops[i] === w) x.classList.add('right'); });
        if (ok) { score += 10; SFX.correct(); } else { b.classList.add('wrong'); SFX.wrong(); }
        el.querySelector('#gs').textContent = score; msg.className = 'gmsg ' + (ok ? 'ok' : 'bad'); msg.innerHTML = fact(w, c);
        wait(round, ok ? 700 : 1900);
      }; });
    };
    if (time) stop = clock(time, (t) => { el.querySelector('#gt').textContent = `${t} s`; }, end);
    round();
    return () => { over = true; stop(); T.forEach(clearTimeout); };
  }

  // Jejak huruf: bandingkan coretan dengan bentuk huruf
  function trace(el, letters, c, done) {
    let i = 0, score = 0, drawing = false; const SZ = 300, seq = done ? shuffle(letters).slice(0, 6) : letters;
    const T = [], wait = later(T);
    el.innerHTML = `${done ? hud('<span id="gr"></span>', '') : ''}<div class="tracebox"><div class="gprompt" id="tp"></div><canvas width="${SZ}" height="${SZ}"></canvas><div class="actions-row center"><button class="btn" data-c>🧽 ${L('Padam', 'Clear')}</button><button class="btn primary" data-k>${L('Semak', 'Check')} ✔</button>${done ? '' : `<button class="btn" data-x>${L('Huruf lain', 'Next letter')} ›</button>`}</div></div><div class="gmsg"></div>`;
    const cv = el.querySelector('canvas'), g = cv.getContext('2d', { willReadFrequently: true }), msg = el.querySelector('.gmsg');
    const ink = document.createElement('canvas'); ink.width = ink.height = SZ; const k = ink.getContext('2d', { willReadFrequently: true });
    const guide = document.createElement('canvas'); guide.width = guide.height = SZ; const m = guide.getContext('2d', { willReadFrequently: true });
    let dead = false, locked = false, last;
    const paint = () => { g.clearRect(0, 0, SZ, SZ); g.globalAlpha = 0.22; g.drawImage(guide, 0, 0); g.globalAlpha = 1; g.drawImage(ink, 0, 0); };
    const load = () => {
      const it = seq[i]; locked = false;
      el.querySelector('#tp').innerHTML = `<span class="ta" style="font-size:40px">${it.ta}</span> ${it.ro} ${c.say(it.ta, 1)}`;
      m.clearRect(0, 0, SZ, SZ); m.fillStyle = '#c2185b'; m.textAlign = 'center';
      let f = 200; m.font = `700 ${f}px "Noto Sans Tamil"`;
      let b = m.measureText(it.ta); const w = b.actualBoundingBoxLeft + b.actualBoundingBoxRight, h = b.actualBoundingBoxAscent + b.actualBoundingBoxDescent;
      f *= Math.min(230 / w, 210 / h); m.font = `700 ${f}px "Noto Sans Tamil"`; b = m.measureText(it.ta);
      m.fillText(it.ta, SZ / 2 + (b.actualBoundingBoxLeft - b.actualBoundingBoxRight) / 2, SZ / 2 + (b.actualBoundingBoxAscent - b.actualBoundingBoxDescent) / 2);
      k.clearRect(0, 0, SZ, SZ); paint(); msg.className = 'gmsg'; msg.textContent = L('Ikut bentuk huruf yang samar itu.', 'Follow the faint shape.');
      if (done) el.querySelector('#gr').textContent = `${i + 1} / ${seq.length}`;
    };
    const at = (e) => { const r = cv.getBoundingClientRect(); return [((e.clientX - r.left) / r.width) * SZ, ((e.clientY - r.top) / r.height) * SZ]; };
    const line = (a, b) => { k.strokeStyle = '#24304f'; k.lineWidth = 24; k.lineCap = 'round'; k.beginPath(); k.moveTo(...a); k.lineTo(b[0] + 0.01, b[1]); k.stroke(); paint(); };
    cv.onpointerdown = (e) => { if (locked) return; drawing = true; cv.setPointerCapture(e.pointerId); last = at(e); line(last, last); };
    cv.onpointermove = (e) => { if (!drawing) return; const p = at(e); line(last, p); last = p; };
    cv.onpointerup = cv.onpointercancel = () => { drawing = false; };
    el.querySelector('[data-c]').onclick = () => { if (locked) return; k.clearRect(0, 0, SZ, SZ); paint(); };
    const nx = el.querySelector('[data-x]'); if (nx) nx.onclick = () => { i = (i + 1) % seq.length; load(); };
    el.querySelector('[data-k]').onclick = () => {
      if (locked) return;
      const A = m.getImageData(0, 0, SZ, SZ).data, B = k.getImageData(0, 0, SZ, SZ).data; let want = 0, hit = 0, all = 0;
      for (let p = 3; p < A.length; p += 4) { const a = A[p] > 100, b = B[p] > 100; if (a) want++; if (b) all++; if (a && b) hit++; }
      const cover = hit / want, tidy = all ? hit / all : 0, ok = cover >= 0.7 && tidy >= 0.45;
      msg.className = 'gmsg ' + (ok ? 'ok' : 'bad');
      msg.innerHTML = ok ? `🌟 ${L('Cantik!', 'Lovely!')} <span class="ta">${seq[i].ex.ta}</span> (${seq[i].ex.ro}) = ${c.tr(seq[i].ex)}` : cover < 0.7 ? L('Ada bahagian yang belum dijejak. Sambung lagi.', 'Some parts are not traced yet. Keep going.') : L('Terlalu banyak di luar garisan. Padam dan cuba lagi.', 'Too much outside the shape. Clear and try again.');
      if (!ok) return SFX.wrong();
      SFX.correct(); score += 10;
      if (done) { locked = true; el.querySelector('#gs').textContent = score; wait(() => { if (dead) return; i++; if (i >= seq.length) done(score); else load(); }, 1500); }
    };
    document.fonts.load('700 100px "Noto Sans Tamil"', 'அ').finally(() => { if (!dead) load(); });
    return () => { dead = true; T.forEach(clearTimeout); };
  }

  // Susun kepingan (huruf atau perkataan)
  function arrange(el, c, { rounds, make, cls }) {
    let n = 0, score = 0; const T = [], wait = later(T), seq = make();
    const count = Math.min(rounds, seq.length);
    const round = () => {
      if (n >= count) return c.over(score);
      const { it, parts, join } = seq[n++], mix = (() => { let s; do s = shuffle(parts); while (s.join(join) === it.ta); return s; })(); let used = [], miss = 0;
      const draw = () => {
        el.innerHTML = `${hud(`${n} / ${count}`, '')}<div class="stage"><div class="gprompt">${cue(it, c)}${c.showRo ? `<small>${it.ro}</small>` : ''}</div><div class="tray2 ${cls}">${used.length ? used.map((i, p) => `<button class="ta" data-u="${p}">${mix[i]}</button>`).join('') : `<em>${L('Ketik kepingan di bawah', 'Tap the pieces below')}</em>`}</div><div class="bank2 ${cls}">${mix.map((t, i) => `<button class="ta" data-b="${i}" ${used.includes(i) ? 'disabled' : ''}>${t}</button>`).join('')}</div></div><div class="gmsg"></div>`;
        el.querySelector('#gs').textContent = score;
        el.querySelectorAll('[data-b]').forEach((b) => { b.onclick = () => { used.push(+b.dataset.b); SFX.click(); draw(); check(); }; });
        el.querySelectorAll('[data-u]').forEach((b) => { b.onclick = () => { used.splice(+b.dataset.u, 1); draw(); }; });
      };
      const check = () => {
        if (used.length < mix.length) return;
        const ok = used.map((i) => mix[i]).join(join) === it.ta, m = el.querySelector('.gmsg');
        el.querySelectorAll('.stage button').forEach((b) => { b.disabled = true; });
        if (ok) { score += miss ? 5 : 10; el.querySelector('#gs').textContent = score; SFX.correct(); m.className = 'gmsg ok'; m.innerHTML = '🎉 ' + fact(it, c); wait(round, 1600); }
        else if (++miss >= 2) { SFX.wrong(); m.className = 'gmsg bad'; m.innerHTML = `${L('Jawapannya', 'The answer')}: ${fact(it, c)}`; wait(round, 3000); }
        else { SFX.wrong(); m.className = 'gmsg bad'; m.textContent = L('Belum betul. Cuba sekali lagi.', 'Not yet. Try once more.'); wait(() => { used = []; draw(); }, 1200); }
      };
      draw();
    };
    round();
    return () => T.forEach(clearTimeout);
  }

  const RUN = {
    belon(el, c) {
      const pool = words(c.lv).length >= 8 ? words(c.lv) : words(2);
      let score = 0, lives = 3, raf, over = false, w, bl = [], prev = 0;
      el.innerHTML = `${hud('<span id="gl">❤️❤️❤️</span>', '')}<div class="gprompt" style="font-size:21px"></div><div class="sky" style="margin-top:0"></div><div class="gmsg"></div>`;
      const sky = el.querySelector('.sky'), msg = el.querySelector('.gmsg');
      const slow = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0.6 : 1;
      const lose = (t) => { lives--; SFX.wrong(); el.querySelector('#gl').textContent = '❤️'.repeat(lives) + '🤍'.repeat(3 - lives); msg.className = 'gmsg bad'; msg.innerHTML = t; };
      const end = () => { over = true; cancelAnimationFrame(raf); c.over(score); };
      const wave = () => {
        w = pick(pool.filter((x) => x !== w)); el.querySelector('.gprompt').innerHTML = `${L('Cari', 'Find')}: ${c.tr(w)}`;
        sky.innerHTML = ''; const four = innerWidth > 640 ? 3 : 2, ops = shuffle([w, ...others(w, pool, four)]);
        bl = ops.map((o, i) => {
          const b = document.createElement('button'); b.className = 'balloon word'; b.style.setProperty('--bc', ['#c2185b', '#6554c0', '#1f8a5b', '#d06500'][i]); b.innerHTML = `<span class="ta fit">${o.ta}</span>`; b.setAttribute('aria-label', o.ro);
          b.style.left = `calc(${((i + 0.5) / ops.length) * 100}% - ${innerWidth > 560 ? 52 : 44}px)`; sky.appendChild(b);
          const x = { b, o, y: -i * 28, v: (34 + Math.random() * 16 + score * 0.25) * slow };
          b.onclick = () => { if (over || x.gone) return; if (o === w) { x.gone = true; b.classList.add('pop'); SFX.pop(); score += 10; el.querySelector('#gs').textContent = score; msg.className = 'gmsg ok'; msg.innerHTML = fact(w, c); setTimeout(() => !over && wave(), 260); bl = []; } else { x.gone = true; b.style.opacity = 0.25; lose(fact(o, c)); if (!lives) end(); } };
          return x;
        });
      };
      const step = (t) => {
        if (over) return; const dt = Math.min(0.05, (t - (prev || t)) / 1000); prev = t;
        for (const x of bl) { x.y += x.v * dt; x.b.style.transform = `translateY(${-x.y}px)`; if (x.o === w && !x.gone && x.y > sky.clientHeight + 130) { lose(fact(w, c)); if (!lives) return end(); wave(); break; } }
        raf = requestAnimationFrame(step);
      };
      wave(); raf = requestAnimationFrame(step);
      return () => { over = true; cancelAnimationFrame(raf); };
    },
    kad(el, c) {
      const pool = words(c.lv).filter((w) => w.ta.split(' ').every((x) => TAMIL.letters(x).length <= 6)), w0 = pick(pool), set = [w0, ...others(w0, pool, 5)], T = [];
      const cards = shuffle(set.flatMap((w) => [{ w, h: `<span class="ta fit">${w.ta}</span>` }, { w, a: 1, h: `${w.pic ? `<span class="cardpic" style="width:100%">${window.PIC(w.pic)}</span>` : ''}<span>${c.tr(w)}</span>` }]));
      let open = [], moves = 0, found = 0, busy = false;
      el.innerHTML = `${hud(`🃏 <b id="gm">0</b>`, '')}<div class="cards">${cards.map((x, i) => `<button class="mcard ${x.a ? 'a' : ''}" data-i="${i}" aria-label="${L('Kad', 'Card')} ${i + 1}"><span class="back">?</span><span class="front">${x.h}</span></button>`).join('')}</div><div class="gmsg">${L('Buka dua kad yang sepadan.', 'Turn over two cards that match.')}</div>`;
      const msg = el.querySelector('.gmsg');
      el.querySelectorAll('.mcard').forEach((b) => { b.onclick = () => {
        const i = +b.dataset.i; if (busy || open.some((o) => o.i === i) || b.classList.contains('match')) return;
        b.classList.add('flip'); SFX.flip(); open.push({ i, b }); if (open.length < 2) return;
        moves++; el.querySelector('#gm').textContent = moves; const [x, y] = open; open = [];
        if (cards[x.i].w === cards[y.i].w) { [x, y].forEach((o) => o.b.classList.add('match')); found++; SFX.correct(); msg.className = 'gmsg ok'; msg.innerHTML = fact(cards[x.i].w, c); const s = found * 10; el.querySelector('#gs').textContent = s; if (found === set.length) T.push(setTimeout(() => c.over(Math.max(20, 120 - (moves - 6) * 4)), 900)); }
        else { busy = true; T.push(setTimeout(() => { x.b.classList.remove('flip'); y.b.classList.remove('flip'); busy = false; }, 1000)); }
      }; });
      return () => T.forEach(clearTimeout);
    },
    jejak: (el, c) => trace(el, items('letter'), c, c.over),
    bina: (el, c) => arrange(el, c, { rounds: 8, cls: '', make: () => shuffle(words(c.lv).length >= 8 ? words(c.lv) : words(2)).map((it) => ({ it, parts: TAMIL.letters(it.ta), join: '' })).filter((x) => !/[ ?]/.test(x.it.ta) && x.parts.length >= 2 && x.parts.length <= 7 && new Set(x.parts).size > 1) }),
    ayat: (el, c) => arrange(el, c, { rounds: 8, cls: 'wrd', make: () => shuffle(uniq(items('sent'))).map((it) => ({ it, parts: it.ta.split(' '), join: ' ' })).filter((x) => x.parts.length >= 3) }),
    bs(el, c) {
      const pool = words(c.lv).length >= 6 ? words(c.lv) : words(2), T = [], wait = later(T);
      let score = 0, over = false; el.innerHTML = `${hud('⏱️', '')}<div class="stage"></div><div class="gmsg"></div>`;
      const st = el.querySelector('.stage'), msg = el.querySelector('.gmsg');
      const round = () => {
        if (over) return; const w = pick(pool), yes = Math.random() < 0.5, m = yes ? w : others(w, pool, 1)[0];
        st.innerHTML = `<div class="bs-card"><span class="ta">${w.ta}</span>${c.showRo ? `<div class="ask-ro">${w.ro}</div>` : ''}<div style="font-size:24px">= ${c.tr(m)}</div></div><div class="bs-btns"><button class="btn ok big" data-v="1">✔ ${L('Betul', 'True')}</button><button class="btn no big" data-v="0">✘ ${L('Salah', 'False')}</button></div>`;
        st.querySelectorAll('[data-v]').forEach((b) => { b.onclick = () => { const ok = (b.dataset.v === '1') === yes; st.querySelectorAll('button').forEach((x) => { x.disabled = true; }); st.querySelector('.bs-card').classList.add(ok ? 'good' : 'nope'); if (ok) { score += 5; SFX.correct(); } else SFX.wrong(); el.querySelector('#gs').textContent = score; msg.className = 'gmsg ' + (ok ? 'ok' : 'bad'); msg.innerHTML = fact(w, c); wait(round, ok ? 600 : 1700); }; });
      };
      const stop = clock(45, (t) => { el.querySelector('#gt').textContent = `${t} s`; }, () => { over = true; c.over(score); });
      round(); return () => { over = true; stop(); T.forEach(clearTimeout); };
    },
    pecut: (el, c) => quiz(el, c, { time: 60, prompt: (w) => cue(w, c), option: (o, i) => opt(o, c, i) }),
    dengar(el, c) {
      if (!window.SAY.ok) { el.innerHTML = `<div class="gprompt">🔇 ${L('Peranti ini belum ada suara Tamil.', 'This device has no Tamil voice yet.')}<small>${L('Lihat cara memasangnya di Profil, atau cuba permainan lain.', 'See Profile for how to add one, or try another game.')}</small></div><div class="actions-row center"><a class="btn primary" href="#profil">👤 ${L('Profil', 'Profile')}</a><a class="btn" href="#main">🎮 ${L('Permainan lain', 'Other games')}</a></div>`; return () => {}; }
      return quiz(el, c, { rounds: 10, before: (w) => SAY.speak(w.ta), prompt: (w) => `<button class="bigsay" data-say="${w.ta}" aria-label="${L('Dengar lagi', 'Listen again')}">🔊</button>`, option: (o, i) => `<button class="gopt" data-i="${i}">${window.PIC(o.pic)}<small>${c.tr(o)}</small></button>` });
    },
  };
  window.GAMES = { list, start: (id, el, c) => RUN[id](el, c), trace: (el, letters, c) => trace(el, letters, c) };
})();
