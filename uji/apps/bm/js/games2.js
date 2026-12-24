/* 13 permainan tambahan. Setiap kesilapan diterangkan. */
(function () {
  const G = window.GAMES, { rnd, pick, shuffle, fact, factSet, math, fmt, L } = G.h;
  const E = window.ENGINE, B = window.BANK;
  const later = (fn, ms) => G.later(fn, ms);
  const I = G.item;

  G.list.push(
    I('huruf', '🔠', 'Huruf Berterabur', 'Letter Scramble', 'Susun huruf menjadi perkataan yang betul.', 'Put the letters in order to spell the word.'),
    I('susun', '🧩', 'Susun Ayat', 'Sentence Builder', 'Ketik perkataan mengikut susunan ayat yang betul.', 'Tap the words in order to build the sentence.'),
    I('cari', '🔎', 'Cari Kata', 'Word Search', 'Cari perkataan yang tersembunyi dalam petak huruf.', 'Find the words hidden in the letter grid.'),
    I('teka', '🔮', 'Teka Kata', 'Guess the Word', 'Teka huruf demi huruf sebelum nyawa habis.', 'Guess letter by letter before your lives run out.'),
    I('doktor', '🩺', 'Doktor Ayat', 'Sentence Doctor', 'Cari perkataan yang salah dalam ayat dan rawat!', 'Find the wrong word in the sentence and fix it!'),
    I('detektif', '🕵️', 'Detektif Bahasa', 'Language Detective', 'Baca petunjuk dan selesaikan kes peribahasa dan teka-teki.', 'Read the clues and crack proverbs and riddles.'),
    I('taip', '⌨️', 'Taip Pantas', 'Speed Typing', 'Taip jawapan dengan ejaan yang betul dalam 90 saat.', 'Type correctly spelled answers in 90 seconds.'),
    I('lumba', '🏎️', 'Lumba Kereta', 'Car Race', 'Jawab betul untuk memecut! Kalahkan kereta robot.', 'Answer correctly to speed up! Beat the robot car.'),
    I('menara', '🏗️', 'Bina Menara', 'Tower Builder', 'Setiap jawapan betul menambah satu blok pada menara.', 'Every right answer adds a block to your tower.'),
    I('labirin', '🌀', 'Labirin Kata', 'Word Maze', 'Keluar dari labirin dengan memijak golongan kata yang betul.', 'Escape the maze by stepping on the right word class.'),
    I('bingo', '🎱', 'Bingo Kata', 'Word Bingo', 'Tandakan jawapan pada kad. Dapatkan satu barisan!', 'Mark the answers on your card. Get a line!'),
    I('tangkap', '🧺', 'Tangkap Kata', 'Word Catcher', 'Gerakkan bakul dan tangkap kata yang mengikut peraturan.', 'Move the basket and catch words that fit the rule.'),
    I('bom', '💣', 'Bom Masa', 'Time Bomb', 'Jawab sebelum fius terbakar habis! Betul = tambah masa.', 'Answer before the fuse burns out! Right = more time.'),
  );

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
      wrong(h, advance = true) { if (over) return; window.SFX && SFX.wrong(); if (opt.lives) lives--; msg('💡 ' + h, false); hud(); if (opt.onWrong) opt.onWrong(); if (opt.lives && lives <= 0) { later(() => end(), 1800); return; } if (advance && !opt.manual) later(next, 1900); },
      next: () => next(), end,
    };
    function next() { if (over || !document.body.contains(el)) return; round++; if (opt.rounds && round > opt.rounds) { end(); return; } hud(); makeRound(api, round); }
    if (opt.time) G.timers.push(setInterval(() => { if (!document.body.contains(el)) { G.stop(); return; } time -= 1; hud(); if (time <= 0) end(); }, 1000));
    next();
    return api;
  }
  const mcqButtons = (opts, cls = '') => `<div class="gopts ${cls}">${opts.map((o, i) => `<button class="gopt" data-i="${i}">${math(fmt(o))}</button>`).join('')}</div>`;
  function factRound(api, t, extra = '') {
    const f = fact(t), opts = shuffle([f.ans, ...f.w]);
    api.stage.innerHTML = `${extra}<div class="gbig">${math(f.expr)} = ?</div>${mcqButtons(opts)}`;
    api.stage.querySelectorAll('.gopt').forEach((b) => (b.onclick = () => {
      api.stage.querySelectorAll('.gopt').forEach((x) => (x.disabled = true));
      if (opts[+b.dataset.i] === f.ans) { b.classList.add('right'); api.right(`${math(f.expr)} = ${fmt(f.ans)}`); }
      else { b.classList.add('wrong'); api.wrong(`${math(f.expr)} = <b>${fmt(f.ans)}</b>. ${math(f.why)}`); }
    }));
    return f;
  }

  const off = (api, s) => api.stage.querySelectorAll(s).forEach((x) => (x.disabled = true));
  // perkataan + petunjuk untuk permainan ejaan
  const WORDS = (t) => [...(t <= 4 ? B.SUKU.filter((x) => x.w !== 'rama-rama' && (t < 3 || x.w.length >= 5)).map((x) => [x.w, `<span class="emo">${x.e}</span>`]) : []),
    ...(t >= 3 ? B.LAWAN.filter((x) => x[2] <= t && /^[a-z]{4,}$/.test(x[1])).map((x) => [x[1], `Lawan “${x[0]}”`]) : []), ...(t >= 3 ? B.SERTI.filter((x) => x[2] <= t && /^[a-z]{4,}$/.test(x[1])).map((x) => [x[1], `Seerti dengan “${x[0]}”`]) : [])];
  const deck = (l) => { let d = []; return () => { if (!d.length) d = shuffle(l); return d.pop(); }; };

  // HURUF BERTERABUR
  G.huruf = (el, t, done) => {
    const next = deck(WORDS(t));
    frame(el, done, { rounds: 8, intro: L('Ketik huruf satu per satu untuk mengeja perkataan.', 'Tap the letters one by one to spell the word.') }, (api) => {
      const [w, clue] = next(); let ls = shuffle([...w]), g = 0; while (ls.join('') === w && g++ < 20) ls = shuffle([...w]);
      let k = 0, slip = 0;
      api.stage.innerHTML = `<div class="gbig">${clue}</div><div class="slots hrf">${[...w].map(() => '<span>·</span>').join('')}</div><div class="gopts huruf">${ls.map((c) => `<button class="gopt" data-c="${c}">${c}</button>`).join('')}</div>`;
      api.stage.querySelectorAll('.gopt').forEach((b) => (b.onclick = () => {
        if (b.dataset.c === w[k]) { window.SFX && SFX.combo(k + 1); b.disabled = true; b.classList.add('right'); api.stage.querySelectorAll('.slots span')[k].textContent = w[k]; k++; if (k === w.length) api.right(`<b>${w}</b>`, slip ? 1 : 2, 1100); }
        else { slip++; window.SFX && SFX.wrong(); b.classList.add('shake'); later(() => b.classList.remove('shake'), 400); api.msg(slip >= 2 ? `💡 Huruf seterusnya ialah “<b>${w[k]}</b>”.` : '💡 Belum tepat. Sebut perkataan itu perlahan-lahan.', false); }
      }));
    });
  };

  // SUSUN AYAT
  G.susun = (el, t, done) => {
    const S = [...new Set([...B.SUSUN.filter((x) => x[2] <= t).map((x) => x[0]), ...B.TRANS.map((x) => x[0]), ...B.SP.map((x) => `${x[0]} ${x[1]}`)].map((x) => x.replace(/\.$/, '')))].filter((x) => { const n = x.split(' ').length; return !/ (itu|ini) /.test(x + ' ') && n >= 4 && n <= (t <= 2 ? 6 : 9); });
    const next = deck(S);
    frame(el, done, { rounds: 6, intro: L('Perkataan pertama sudah diberi. Ketik perkataan seterusnya.', 'The first word is given. Tap the next word.') }, (api) => {
      const ws = next().split(' '); let k = 1, slip = 0;
      const rest = shuffle(ws.slice(1));
      const line = () => (api.stage.querySelector('.ayat').textContent = ws.slice(0, k).join(' ') + (k === ws.length ? '.' : ' …'));
      api.stage.innerHTML = `<div class="ayat gayat"></div><div class="gopts kata">${rest.map((w) => `<button class="gopt" data-w="${w}">${w}</button>`).join('')}</div>`; line();
      api.stage.querySelectorAll('.gopt').forEach((b) => (b.onclick = () => {
        if (b.dataset.w === ws[k]) { window.SFX && SFX.combo(k); b.disabled = true; b.classList.add('right'); k++; line(); if (k === ws.length) api.right(`<b>${ws.join(' ')}.</b>`, slip ? 1 : 2, 1400); }
        else { slip++; window.SFX && SFX.wrong(); b.classList.add('shake'); later(() => b.classList.remove('shake'), 400); api.msg(slip >= 2 ? `💡 Perkataan seterusnya ialah “<b>${ws[k]}</b>”.` : '💡 Susunan ayat: siapa atau apa → buat apa → apa atau di mana.', false); }
      }));
    });
  };

  // CARI KATA: ketik huruf pertama, kemudian huruf terakhir
  G.cari = (el, t, done) => {
    const N = t <= 2 ? 7 : 9;
    frame(el, done, { rounds: 2, manual: true, intro: L('Ketik huruf <b>pertama</b>, kemudian huruf <b>terakhir</b> perkataan (melintang atau menegak).', 'Tap the <b>first</b> letter, then the <b>last</b> letter of the word (across or down).') }, (api) => {
      let grid, words, g = 0;
      do {
        grid = [...Array(N)].map(() => Array(N).fill('')); words = [];
        for (const [w, c] of shuffle(WORDS(t))) {
          if (words.length === (t <= 2 ? 4 : 6)) break;
          if (w.length > N || !/^[a-z]+$/.test(w) || words.some((x) => x.w.includes(w) || w.includes(x.w))) continue;
          for (let i = 0; i < 30; i++) { const d = rnd(0, 1), r = rnd(0, d ? N - w.length : N - 1), k = rnd(0, d ? N - 1 : N - w.length); const cs = [...w].map((_, j) => (d ? [r + j, k] : [r, k + j])); if (cs.every(([a, b], j) => !grid[a][b] || grid[a][b] === w[j])) { cs.forEach(([a, b], j) => (grid[a][b] = w[j])); words.push({ w, c, cs, found: false }); break; } }
        }
      } while (words.length < 4 && g++ < 20);
      grid = grid.map((r) => r.map((c) => c || pick([...'aeiubdgklmnprst'])));
      let a = null; const won = new Set();
      const draw = () => {
        api.stage.innerHTML = `<div class="wsearch" style="--n:${N}">${grid.map((r, i) => r.map((c, j) => `<button data-p="${i},${j}" class="${won.has(i + ',' + j) ? 'mark' : ''} ${a === i + ',' + j ? 'cur' : ''}">${c}</button>`).join('')).join('')}</div><div class="wlist">${words.map((x) => `<span class="${x.found ? 'ok' : ''}">${/emo/.test(x.c) ? x.c + ' ' : ''}${x.w}</span>`).join('')}</div>`;
        api.stage.querySelectorAll('[data-p]').forEach((b) => (b.onclick = () => {
          const p = b.dataset.p; if (!a) { a = p; window.SFX && SFX.click(); return draw(); } if (a === p) { a = null; return draw(); }
          const x = words.find((v) => !v.found && [v.cs[0], v.cs[v.cs.length - 1]].map(String).sort().join() === [a, p].sort().join()); a = null;
          if (x) { x.found = true; x.cs.forEach((c) => won.add(String(c))); api.score += 2; window.SFX && SFX.correct(); api.msg(`✅ Jumpa “<b>${x.w}</b>”!`, true); } else { window.SFX && SFX.wrong(); api.msg('💡 Belum tepat. Cari huruf pertama perkataan dalam senarai dahulu.', false); }
          draw(); if (words.every((v) => v.found)) { api.score += 3; api.msg('🎉 Semua perkataan dijumpai! +3', true); later(() => api.next(), 1200); }
        }));
      };
      draw();
    });
  };

  // TEKA KATA
  G.teka = (el, t, done) => {
    const next = deck(WORDS(t).filter((x) => /^[a-z]+$/.test(x[0])));
    frame(el, done, { rounds: 5, manual: true, intro: L('Teka huruf yang ada dalam perkataan. 6 nyawa sahaja!', 'Guess the letters in the word. Only 6 lives!') }, (api) => {
      const [w, clue] = next(), used = new Set(); let life = 6, over = false;
      const draw = () => {
        api.stage.innerHTML = `<div class="gbig">${clue}</div><div class="slots hrf">${[...w].map((c) => `<span>${used.has(c) || over ? c : '_'}</span>`).join('')}</div><div class="gbig"><small>${'💚'.repeat(life)}${'🖤'.repeat(6 - life)}</small></div><div class="abc">${[...'abcdefghijklmnopqrstuvwxyz'].map((c) => `<button data-c="${c}" ${used.has(c) || over ? 'disabled' : ''} class="${used.has(c) ? (w.includes(c) ? 'ok' : 'no') : ''}">${c}</button>`).join('')}</div>`;
        api.stage.querySelectorAll('[data-c]').forEach((b) => (b.onclick = () => {
          const c = b.dataset.c; used.add(c);
          if (w.includes(c)) { window.SFX && SFX.click(); if ([...w].every((x) => used.has(x))) { over = true; api.score += life; window.SFX && SFX.correct(); api.msg(`✅ <b>${w}</b>! +${life}`, true); later(() => api.next(), 1300); } }
          else { life--; window.SFX && SFX.wrong(); if (!life) { over = true; api.msg(`💡 Perkataannya ialah <b>${w}</b>.`, false); later(() => api.next(), 2000); } else api.msg(`Tiada huruf “${c}”. Cuba huruf vokal: a, e, i, o, u.`, false); }
          draw();
        }));
      };
      draw();
    });
  };

  // DOKTOR AYAT
  G.doktor = (el, t, done) => {
    const it = E.itemsOf(['ganti', 'sendi', 'hubung', 'tanya', 'nafi', 'bantu'], t).filter((x) => !/ /.test(x.a) && x.w.some((w) => !/ /.test(w)));
    const next = deck(it);
    frame(el, done, { rounds: 8, intro: L('Satu perkataan dalam ayat ini “sakit”. Ketik perkataan itu!', 'One word in this sentence is “sick”. Tap it!') }, (api) => {
      const x = next(), bad = pick(x.w.filter((w) => !/ /.test(w))), parts = x.q.split(' ');
      api.stage.innerHTML = `<div class="gbig">🩺 🤒</div><div class="gopts kata">${parts.map((p) => `<button class="gopt" data-b="${p.includes('___') ? 1 : ''}">${p.replace('___', bad)}</button>`).join('')}</div>`;
      api.stage.querySelectorAll('.gopt').forEach((b) => (b.onclick = () => {
        off(api, '.gopt'); const good = api.stage.querySelector('[data-b="1"]'); good.textContent = parts.find((p) => p.includes('___')).replace('___', x.a); good.classList.add('right');
        if (b === good) api.right(`“${bad}” → “<b>${x.a}</b>”. ${x.why}`, 1, 2200); else { b.classList.add('wrong'); api.wrong(`Yang salah ialah “${bad}”. Sepatutnya “<b>${x.a}</b>”. ${x.why}`); }
      }));
    });
  };

  // DETEKTIF BAHASA
  G.detektif = (el, t, done) => {
    const seen = new Set();
    frame(el, done, { rounds: 8, intro: L('Baca petunjuk dengan teliti!', 'Read the clue carefully!') }, (api) => {
      let q, g = 0; do q = t === 1 || (t === 2 && Math.random() < 0.4) ? E.G.kbatTeka() : Math.random() < 0.6 ? E.G.kbatPeri({ t }) : E.G.periSebut({ t }); while (seen.has(q.q) && g++ < 40); seen.add(q.q);
      api.stage.innerHTML = `<div class="qtext">${q.q}</div>${mcqButtons(q.choices, 'panjang')}`;
      api.stage.querySelectorAll('.gopt').forEach((b) => (b.onclick = () => { off(api, '.gopt'); if (q.choices[+b.dataset.i] === q.answer) { b.classList.add('right'); api.right(q.steps[0], 1, 1300); } else { b.classList.add('wrong'); api.wrong(q.steps.join(' ')); } }));
    });
  };

  // TAIP PANTAS
  G.taip = (el, t, done) => {
    frame(el, done, { time: 90, intro: L('Taip jawapan dan tekan ✔ atau Enter.', 'Type the answer and press ✔ or Enter.') }, (api) => {
      const f = fact(t, t === 1 ? ['gambar'] : ['gambar', 'men', 'ganda', 'sisip', 'lawan']);
      const len = f.ans.length;
      api.stage.innerHTML = `<div class="gbig">${f.expr}</div><div class="gbig"><small>${f.ans[0]}${' _'.repeat(len - 1)} · ${len} ${L('huruf', 'letters')}</small></div><form class="taipf"><input autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="${L('Jawapan', 'Answer')}"><button class="btn primary" type="submit">✔</button></form>`;
      const fm = api.stage.querySelector('form'), inp = fm.querySelector('input'); inp.focus({ preventScroll: true });
      fm.onsubmit = (e) => { e.preventDefault(); e.stopPropagation(); const v = inp.value.trim().toLowerCase(); if (!v || inp.disabled) return; inp.disabled = true; v === f.ans ? api.right(`<b>${f.ans}</b>`, 1, 350) : api.wrong(`${f.expr} = <b>${f.ans}</b>. ${f.why}`); };
    });
  };

  // 5. LUMBA KERETA / CAR RACE
  G.lumba = (el, t, done) => {
    let me = 0, bot = 0;
    const api = frame(el, done, { manual: true, label: () => L('Garisan penamat 🏁', 'Finish line 🏁'), intro: L('Setiap jawapan betul = pecut ke hadapan!', 'Every right answer = zoom forward!') }, (api) => {
      if (!api.stage.querySelector('.track')) api.stage.innerHTML = `<div class="track"><div class="lane"><span class="car me">🏎️</span><span class="flag">🏁</span></div><div class="lane"><span class="car bot">🚙</span><span class="flag">🏁</span></div></div><div class="qzone"></div>`;
      const zone = api.stage.querySelector('.qzone');
      const f = fact(t), opts = shuffle([f.ans, ...f.w]);
      zone.innerHTML = `<div class="gbig">${math(f.expr)} = ?</div>${mcqButtons(opts)}`;
      zone.querySelectorAll('.gopt').forEach((b) => (b.onclick = () => {
        zone.querySelectorAll('.gopt').forEach((x) => (x.disabled = true));
        const ok = opts[+b.dataset.i] === f.ans;
        if (ok) { window.SFX && SFX.whoosh(); me = Math.min(100, me + 10); api.right(`${math(f.expr)} = ${fmt(f.ans)} — vroom! 💨`); }
        else { api.wrong(`${math(f.expr)} = <b>${fmt(f.ans)}</b>. ${math(f.why)}`); }
        draw(); if (me >= 100) { api.score += 5; return api.end(L('Anda menang perlumbaan! 🏆', 'You won the race! 🏆')); }
        later(() => api.next(), ok ? 500 : 1800);
      }));
    });
    const draw = () => { const a = el.querySelector('.car.me'), b = el.querySelector('.car.bot'); if (a) a.style.left = `calc(${me}% * .86)`; if (b) b.style.left = `calc(${bot}% * .86)`; };
    const sp = [1.6, 1.45, 1.3, 1.2, 1.1, 1.05][t - 1];
    G.timers.push(setInterval(() => { if (api.over) return; bot += sp * 0.5; draw(); if (bot >= 100) api.end(L('Robot menang kali ini — cuba lagi! 🤖', 'The robot won this time — try again! 🤖')); }, 500));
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

  // LABIRIN KATA
  G.labirin = (el, t, done) => {
    const k = pick(t === 1 ? ['kerja', 'nama'] : ['kerja', 'adjektif', 'nama']);
    frame(el, done, { rounds: 3, manual: true, intro: L(`Mula di 🐣 dan sampai ke 🏁. Pijak <b>kata ${k}</b> sahaja (petak bersebelahan).`, `Start at 🐣 and reach 🏁. Step only on <b>kata ${k}</b> (neighbouring cells).`) }, (api) => {
      const S = 4, path = [[0, 0]]; let r = 0, c = 0;
      while (r < S - 1 || c < S - 1) { if (r === S - 1) c++; else if (c === S - 1) r++; else Math.random() < 0.5 ? r++ : c++; path.push([r, c]); }
      const on = new Set(path.map(String)), good = deck(B.GOL[k]), bad = deck(Object.keys(B.GOL).filter((x) => x !== k).flatMap((x) => B.GOL[x].map((w) => [w, x])));
      const grid = [...Array(S)].map((_, i) => [...Array(S)].map((_, j) => (on.has(`${i},${j}`) ? [good(), k] : bad())));
      let pos = [0, 0]; const seen = new Set();
      const draw = () => {
        api.stage.innerHTML = `<div class="rule">Pijak: <b>kata ${k}</b></div><div class="maze kata5">${grid.map((row, i) => row.map((v, j) => { const here = pos[0] === i && pos[1] === j, end = i === S - 1 && j === S - 1; return `<button class="cell ${here ? 'here' : ''} ${seen.has(i + ',' + j) ? 'visited' : ''}" data-r="${i}" data-c="${j}">${here ? '🐣' : end ? '🏁<small>' + v[0] + '</small>' : v[0]}</button>`; }).join('')).join('')}</div>`;
        api.stage.querySelectorAll('.cell').forEach((b) => (b.onclick = () => {
          const i = +b.dataset.r, j = +b.dataset.c;
          if (Math.abs(i - pos[0]) + Math.abs(j - pos[1]) !== 1) { api.msg(L('Langkah ke petak <b>bersebelahan</b> sahaja (atas, bawah, kiri, kanan).', 'Step to a <b>neighbouring</b> cell only (up, down, left, right).')); return; }
          const [w, g] = grid[i][j];
          if (g === k) { window.SFX && SFX.click(); seen.add(String(pos)); pos = [i, j]; api.msg(`✅ “${w}” ialah kata ${k}.`, true); draw(); if (i === S - 1 && j === S - 1) { window.SFX && SFX.win(); api.score += 10; api.msg('🎉 Keluar dari labirin! +10', true); later(() => api.next(), 1100); } }
          else { window.SFX && SFX.wrong(); api.score = Math.max(0, api.score - 1); api.msg(`💡 “${w}” ialah kata ${g}, bukan kata ${k}.`, false); b.classList.add('shake'); }
        }));
      };
      draw();
    });
  };

  // 16. BINGO
  G.bingo = (el, t, done) => {
    const facts = factSet(t, 16);
    const card = shuffle(facts.map((f) => f.ans)); const marked = new Set(); const queue = shuffle(facts); let calls = 0;
    const lines = []; for (let i = 0; i < 4; i++) { lines.push([0, 1, 2, 3].map((j) => i * 4 + j)); lines.push([0, 1, 2, 3].map((j) => j * 4 + i)); } lines.push([0, 5, 10, 15], [3, 6, 9, 12]);
    frame(el, done, { manual: true, label: () => `${L('Panggilan', 'Call')} ${calls}`, intro: L('Cari jawapan pada kad dan ketik. Dapatkan 4 sebaris (mengufuk, mencancang atau pepenjuru)!', 'Find the answer on your card and tap it. Get 4 in a line (across, down or diagonal)!') }, (api) => {
      const f = queue.shift(); if (!f) return api.end(); calls++; api.hud();
      api.stage.innerHTML = `<div class="gbig">📢 ${math(f.expr)}</div><div class="bingo">${card.map((v, i) => `<button class="cell ${marked.has(i) ? 'mark' : ''}" data-i="${i}">${fmt(v)}</button>`).join('')}</div>`;
      api.stage.querySelectorAll('.cell').forEach((b) => (b.onclick = () => {
        const i = +b.dataset.i; if (marked.has(i)) return;
        api.stage.querySelectorAll('.cell').forEach((x) => (x.disabled = true));
        if (card[i] === f.ans) {
          marked.add(i); b.classList.add('mark'); api.score += 1; window.SFX && SFX.correct(); api.msg(`✅ ${math(f.expr)} = ${fmt(f.ans)}`, true);
          if (lines.some((l) => l.every((x) => marked.has(x)))) { api.score += 10; window.SFX && SFX.win(); api.msg('🎉 BINGO! +10', true); later(() => api.end(L(`BINGO dalam ${calls} panggilan!`, `BINGO in ${calls} calls!`)), 1200); return; }
        } else { window.SFX && SFX.wrong(); queue.push(f); api.msg(`💡 ${math(f.expr)} = <b>${fmt(f.ans)}</b>, ${L('bukan', 'not')} ${fmt(card[i])}. ${math(f.why)} ${L('(Soalan ini akan dipanggil semula.)', '(This one will be called again.)')}`, false); }
        later(() => api.next(), card[i] === f.ans ? 650 : 2000);
      }));
    });
  };

  // 17. TANGKAP BUAH / FRUIT CATCHER
  G.tangkap = (el, t, done) => {
    const k = t === 1 ? pick(['kerja', 'nama']) : pick(['kerja', 'adjektif', 'nama']), rname = `kata ${k}`;
    const good = B.GOL[k], bad = Object.keys(B.GOL).filter((x) => x !== k).flatMap((x) => B.GOL[x].map((w) => [w, x]));
    const ok = (v) => good.includes(v), why = (v) => `“${v}” ialah kata ${(bad.find((x) => x[0] === v) || [])[1]}`;
    let x = 50; const fruits = []; let last = performance.now(), spawn = 0;
    const api = frame(el, done, { time: 60, lives: 3, manual: true, intro: L(`Tangkap <b>${rname}</b> sahaja! Gunakan ← → atau seret bakul.`, `Catch <b>${rname}</b> only! Use ← → or drag the basket.`) }, (api) => {
      api.stage.innerHTML = `<div class="rule">${L('Tangkap', 'Catch')}: <b>${rname}</b></div><div class="orchard"><div class="basket">🧺</div></div><div class="gopts two mobile-move"><button class="gopt" data-m="-1">◀</button><button class="gopt" data-m="1">▶</button></div>`;
    });
    const orch = el.querySelector('.orchard'), bk = el.querySelector('.basket');
    const move = (d) => { x = Math.max(5, Math.min(95, x + d)); bk.style.left = x + '%'; };
    move(0);
    const key = (e) => { if (e.key === 'ArrowLeft') move(-7); if (e.key === 'ArrowRight') move(7); };
    document.addEventListener('keydown', key);
    el.querySelectorAll('[data-m]').forEach((b) => (b.onclick = () => move(+b.dataset.m * 12)));
    orch.addEventListener('pointermove', (e) => { if (e.buttons || e.pointerType === 'touch') { const r = orch.getBoundingClientRect(); x = Math.max(5, Math.min(95, ((e.clientX - r.left) / r.width) * 100)); bk.style.left = x + '%'; } });
    const loop = (now) => {
      if (api.over || !document.body.contains(el)) { document.removeEventListener('keydown', key); return; }
      const dt = Math.min(0.05, (now - last) / 1000); last = now; spawn -= dt;
      if (spawn <= 0) { spawn = 1.1; const v = Math.random() < 0.5 ? pick(good) : pick(bad)[0]; const f = document.createElement('div'); f.className = 'fruit'; f.innerHTML = `${pick(['🍎', '🍊', '🍐', '🍑', '🥭'])}<b>${v}</b>`; f.style.left = rnd(12, 86) + '%'; orch.appendChild(f); fruits.push({ el: f, v, y: -40, x: parseFloat(f.style.left), sp: 70 + rnd(0, 40) }); }
      const H = orch.clientHeight;
      for (let i = fruits.length - 1; i >= 0; i--) {
        const f = fruits[i]; f.y += f.sp * dt; f.el.style.top = f.y + 'px';
        if (f.y > H - 60 && f.y < H - 20 && Math.abs(f.x - x) < 12) { f.el.remove(); fruits.splice(i, 1); if (ok(f.v)) { window.SFX && SFX.pop(); api.score += 1; api.msg(L(`✅ ${f.v} ialah ${rname}!`, `✅ ${f.v} fits: ${rname}!`), true); } else api.wrong(`${why(f.v)} — ${L('bukan', 'not')} ${rname}.`, false); }
        else if (f.y > H) { f.el.remove(); fruits.splice(i, 1); }
      }
      G.timers.push(requestAnimationFrame(loop));
    };
    G.timers.push(requestAnimationFrame(loop));
  };

  // 20. BOM MASA / TIME BOMB
  G.bom = (el, t, done) => {
    let fuse = 12; const MAX = 15;
    const api = frame(el, done, { manual: true, label: () => '', intro: L('Betul = +4 saat. Salah = −3 saat. Jangan biar bom meletup!', 'Right = +4 s. Wrong = −3 s. Don\'t let the bomb go off!') }, (api) => {
      const f = fact(t), opts = shuffle([f.ans, ...f.w]);
      api.stage.innerHTML = `<div class="bomb"><span class="bomb-i">💣</span><div class="fuse"><i></i></div></div><div class="gbig">${math(f.expr)} = ?</div>${mcqButtons(opts)}`;
      drawFuse();
      api.stage.querySelectorAll('.gopt').forEach((b) => (b.onclick = () => {
        api.stage.querySelectorAll('.gopt').forEach((x) => (x.disabled = true));
        if (opts[+b.dataset.i] === f.ans) { window.SFX && SFX.correct(); fuse = Math.min(MAX, fuse + 4); api.score += 1; api.msg(`✅ ${math(f.expr)} = ${fmt(f.ans)} (+4 s)`, true); later(() => api.next(), 300); }
        else { window.SFX && SFX.wrong(); fuse -= 3; api.msg(`💡 ${math(f.expr)} = <b>${fmt(f.ans)}</b>. ${math(f.why)} (−3 s)`, false); later(() => api.next(), 1600); }
        drawFuse();
      }));
    });
    function drawFuse() { const i = el.querySelector('.fuse i'); if (i) { i.style.width = Math.max(0, (fuse / MAX) * 100) + '%'; i.style.background = fuse < 5 ? '#e5484d' : '#ffab00'; } }
    G.timers.push(setInterval(() => { if (api.over || !document.body.contains(el)) return; fuse -= 0.1; drawFuse(); if (Math.abs(fuse % 1) < 0.1 && fuse < 5) window.SFX && SFX.tick(); if (fuse <= 0) { window.SFX && SFX.boom(); const b = el.querySelector('.bomb-i'); if (b) b.textContent = '💥'; api.end(L(`${api.score} soalan sebelum meletup!`, `${api.score} answers before the bang!`)); } }, 100));
  };
})();
