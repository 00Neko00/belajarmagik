/* 8 permainan / games. Every mistake shows the right answer with its meaning. */
(function () {
  const L = (a, b) => window.L(a, b), E = window.ENGINE, C = window.COURSE, { pick, shuffle, de, mean, pron, spk, rivals } = E;
  const sfx = (k, ...a) => window.SFX && SFX[k](...a);
  const units = (lv) => C.units.filter((u) => u.lv === lv);
  const vocab = (lv) => { const s = new Set(); return units(lv).flatMap((u) => u.words).filter((w) => !s.has(w.de) && s.add(w.de)); };
  const fact = (w) => `<span lang="de">${de(w)}</span> = ${mean(w)}`;
  const cue = (w) => (w.pic ? `<span class="cuepic">${w.pic}</span> ${mean(w)}` : mean(w));
  const item = (id, icon, ms, en, dms, den) => ({ id, icon, get name() { return L(ms, en); }, get desc() { return L(dms, den); } });

  const G = {
    list: [
      item('artikel', '🎨', 'der, die, das!', 'der, die, das!', 'Pilih artikel yang betul dalam 60 saat.', 'Pick the right article in 60 seconds.'),
      item('belon', '🎈', 'Pecah Belon', 'Balloon Pop', 'Pecahkan belon yang membawa perkataan Jerman yang betul.', 'Pop the balloon with the right German word.'),
      item('kad', '🃏', 'Padan Kad', 'Memory Match', 'Padankan maksud dengan perkataan Jerman.', 'Match each meaning to its German word.'),
      item('huruf', '🔠', 'Bina Perkataan', 'Word Builder', 'Susun huruf menjadi perkataan Jerman.', 'Put the letters in order to make the German word.'),
      item('ayat', '🚂', 'Kereta Api Ayat', 'Sentence Train', 'Susun perkataan menjadi ayat Jerman.', 'Put the words in order to make a German sentence.'),
      item('dengar', '👂', 'Dengar & Pilih', 'Listen & Pick', 'Dengar perkataan Jerman dan pilih maksudnya.', 'Listen to the German word and pick its meaning.'),
      item('kilat', '⚡', 'Betul atau Salah', 'True or False', 'Pantas! Adakah maksudnya betul?', 'Quick! Is the meaning right?'),
      item('roket', '🚀', 'Selamatkan Roket', 'Save the Rocket', 'Teka huruf sebelum bahan api habis.', 'Guess the letters before the fuel runs out.'),
    ],
    timers: [],
    stop() { this.timers.forEach((t) => { clearInterval(t); clearTimeout(t); cancelAnimationFrame(t); }); this.timers = []; window.SFX && SFX.stopMusic(); window.SAY && SAY.stop(); },
    start(id, el, lv, done) { this.stop(); if (id !== 'dengar' && window.SFX) SFX.startMusic(E.rnd(3)); this[id](el, lv, (sc, det) => { this.stop(); sfx(sc > 0 ? 'win' : 'lose'); done(sc, det); }); },
  };
  const later = (fn, ms) => G.timers.push(setTimeout(fn, ms));

  // shared frame: score, rounds, lives or clock, message line
  function frame(el, done, opt, round) {
    let score = 0, n = 0, lives = opt.lives || 0, time = opt.time || 0, over = false, hold = false;
    el.innerHTML = `<div class="game"><div class="ghud"><span>⭐ <b class="gS">0</b></span><span class="gR"></span><span class="gX"></span></div><div class="stage"></div><div class="gmsg" aria-live="polite">${opt.intro || ''}</div></div>`;
    const $ = (s) => el.querySelector(s), alive = () => document.body.contains(el) && !over;
    const hud = () => { if (!$('.gS')) return; $('.gS').textContent = score; $('.gR').textContent = opt.rounds ? `${L('Pusingan', 'Round')} ${Math.min(n, opt.rounds)}/${opt.rounds}` : ''; $('.gX').textContent = (opt.lives ? '❤️'.repeat(Math.max(0, lives)) + ' ' : '') + (opt.time ? `⏱️ ${Math.max(0, time)}` : ''); };
    const msg = (h, c) => { const m = $('.gmsg'); m.innerHTML = h; m.className = 'gmsg ' + (c || ''); };
    const end = () => { if (over) return; over = true; done(score, opt.end ? opt.end(score) : L(`${score} mata`, `${score} points`)); };
    const next = () => { if (!alive()) return; hold = false; n++; if (opt.rounds && n > opt.rounds) return end(); hud(); round(api, n); };
    const api = {
      stage: $('.stage'), msg,
      right(h, w = 900) { if (!alive()) return; score++; sfx('correct'); msg('✅ ' + h, 'ok'); hud(); later(next, w); },
      wrong(h, w = 2400) { if (!alive()) return; hold = true; sfx('wrong'); if (opt.lives) lives--; msg('💡 ' + h, 'bad'); hud(); later(opt.lives && lives <= 0 ? end : next, w); },
      miss() { sfx('wrong'); },
    };
    // the clock waits while a correction is showing, so nobody is punished for reading it
    if (opt.time) G.timers.push(setInterval(() => { if (!alive() || hold) return; time--; hud(); if (time <= 0) end(); }, 1000));
    next();
  }
  function quiz(zone, head, opts, cb, cls = '') {
    zone.innerHTML = `${head}<div class="gopts ${cls}">${opts.map((o, i) => `<button type="button" class="gopt ${o.cls || ''}" data-i="${i}">${o.h}</button>`).join('')}</div>`;
    const bs = [...zone.querySelectorAll('.gopt')];
    bs.forEach((b, i) => (b.onclick = () => { bs.forEach((x) => (x.disabled = true)); b.classList.add(opts[i].ok ? 'right' : 'wrong'); if (!opts[i].ok) bs[opts.findIndex((o) => o.ok)].classList.add('right'); cb(opts[i].ok); }));
  }

  G.artikel = (el, lv, done) => {
    let bag = [];
    const all = vocab(lv).filter((w) => w.art && w.de !== 'die Eltern' && w.unit !== 'hari'), pool = all.length > 14 ? all : [...all, ...vocab(Math.max(1, lv - 1)).filter((w) => w.art && w.de !== 'die Eltern')];
    frame(el, done, { time: 60, intro: L('Pilih der, die atau das.', 'Pick der, die or das.') }, (g) => {
      if (!bag.length) bag = shuffle(pool); const w = bag.pop();
      quiz(g.stage, `<div class="gbig"><span class="cuepic">${w.pic}</span> <span class="gapbox">&nbsp;</span> <span lang="de">${w.noun}</span><small>${mean(w)}</small></div>`, ['der', 'die', 'das'].map((a) => ({ h: a, cls: 'art-' + a, ok: a === w.art })), (ok) => { SAY.speak(w.de); ok ? g.right(fact(w), 700) : g.wrong(fact(w), 1900); }, 'three');
    });
  };

  G.belon = (el, lv, done) => {
    const pool = vocab(lv).filter((w) => w.noun.length <= 11), COL = ['#d9480f', '#2f7de1', '#1f8a5b', '#7a4fd0'];
    frame(el, done, { lives: 3, rounds: 15, intro: L('Ketik belon yang betul sebelum ia terbang pergi.', 'Tap the right balloon before it floats away.') }, (g, n) => {
      const w = pick(pool), near = shuffle(pool.filter((x) => !E.clash(x, w))), opts = shuffle([w, ...near.slice(0, 2)]);
      g.stage.innerHTML = `<div class="gq">${cue(w)}</div><div class="sky"></div>`;
      const sky = g.stage.querySelector('.sky'), W = sky.clientWidth, H = sky.clientHeight, bw = Math.min(124, W / 3 - 6); let live = true, last = performance.now();
      const bs = opts.map((o, i) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'balloon'; b.style.cssText = `--bc:${COL[(i + n) % 4]};width:${bw}px;left:${(i + 0.5) * (W / 3) - bw / 2}px`; b.innerHTML = `<span lang="de" style="font-size:${o.noun.length > 8 ? 13 : 16}px">${o.art ? `<i>${o.art}</i>` : ''}${o.noun}</span>`; b.onclick = () => hit(o, b); sky.appendChild(b); return { b, o, y: 30 + E.rnd(50), v: 24 + E.rnd(12) + n * 1.8 }; });
      const hit = (o, b) => { if (!live) return; live = false; if (o === w) { b.classList.add('pop'); sfx('pop'); SAY.speak(w.de); g.right(fact(w)); } else { b.classList.add('shake'); g.wrong(`${fact(w)}<br><small>${fact(o)}</small>`); } };
      const loop = (t) => { if (!live || !document.body.contains(sky)) return; const dt = Math.min(0.05, (t - last) / 1000); last = t; let gone = false; bs.forEach((x) => { x.y += x.v * dt; x.b.style.transform = `translateY(${-x.y}px)`; if (x.o === w && x.y > H + 90) gone = true; }); if (gone) { live = false; g.wrong(`${L('Terlepas!', 'It got away!')} ${fact(w)}`); } else G.timers.push(requestAnimationFrame(loop)); };
      G.timers.push(requestAnimationFrame(loop));
    });
  };

  G.kad = (el, lv, done) => {
    const ws = []; for (const w of shuffle(vocab(lv).filter((x) => x.noun.length <= 13))) { if (ws.length === 6) break; if (!ws.some((x) => E.clash(x, w) || (x.pic && x.pic === w.pic))) ws.push(w); }
    const cards = shuffle(ws.flatMap((w, k) => [{ k, h: `${w.pic ? `<i class="cardpic">${w.pic}</i>` : ''}<small>${mean(w)}</small>` }, { k, g: 1, h: `<span lang="de">${w.art ? `<b class="a-${w.art}">${w.art}</b><br>` : ''}${w.noun}</span>` }]));
    let open = [], hit = 0, moves = 0, lock = false; const t0 = Date.now();
    el.innerHTML = `<div class="game"><div class="ghud"><span>🔁 ${L('Langkah', 'Moves')}: <b class="gS">0</b></span><span>✅ <b class="gR">0</b>/6</span></div><div class="cards">${cards.map((c, i) => `<button type="button" class="mcard ${c.g ? 'a' : ''}" data-i="${i}" aria-label="${L('Kad', 'Card')} ${i + 1}"><span class="back">✦</span><span class="front">${c.h}</span></button>`).join('')}</div><div class="gmsg" aria-live="polite">${L('Buka dua kad yang sama maksud.', 'Turn over two cards with the same meaning.')}</div></div>`;
    const m = el.querySelector('.gmsg');
    el.querySelectorAll('.mcard').forEach((b) => (b.onclick = () => {
      if (lock || b.classList.contains('flip')) return; b.classList.add('flip'); open.push(b); sfx('flip'); const c = cards[+b.dataset.i]; if (c.g) SAY.speak(ws[c.k].de);
      if (open.length < 2) return; moves++; lock = true; el.querySelector('.gS').textContent = moves; const two = open, [x, y] = two.map((o) => cards[+o.dataset.i]); open = [];
      if (x.k === y.k) { hit++; sfx('correct'); two.forEach((o) => o.classList.add('match')); el.querySelector('.gR').textContent = hit; m.innerHTML = '✅ ' + fact(ws[x.k]); m.className = 'gmsg ok'; lock = false; if (hit === 6) later(() => done(Math.max(5, 26 - moves), L(`${moves} langkah, ${Math.round((Date.now() - t0) / 1000)} saat`, `${moves} moves, ${Math.round((Date.now() - t0) / 1000)} seconds`)), 900); }
      else { m.innerHTML = `💡 ${fact(ws[x.k])}<br>${fact(ws[y.k])}`; m.className = 'gmsg'; later(() => { two.forEach((o) => o.classList.remove('flip')); lock = false; }, 1500); }
    }));
  };

  // tiles tapped in order; used by the letter game and the sentence game
  function tiles(g, head, parts, joiner, good, info, say) {
    const order = shuffle(parts.map((_, i) => i)); if (order.every((v, i) => parts[v] === parts[i])) order.reverse();
    let got = [], tries = 0;
    g.stage.innerHTML = `${head}<div class="line" lang="de" aria-live="polite"></div><div class="tiles ${joiner ? 'words' : ''}" lang="de">${order.map((i) => `<button type="button" class="tile" data-i="${i}">${parts[i]}</button>`).join('')}</div><div class="actions-row center"><button type="button" class="btn sm" data-u>↩ ${L('Undur', 'Undo')}</button></div>`;
    const line = g.stage.querySelector('.line'), bs = [...g.stage.querySelectorAll('.tile')];
    const draw = () => { line.textContent = got.map((i) => parts[i]).join(joiner); bs.forEach((b) => (b.disabled = got.includes(+b.dataset.i))); };
    bs.forEach((b) => (b.onclick = () => {
      got.push(+b.dataset.i); sfx('click'); draw(); if (got.length < parts.length) return;
      if (good.includes(line.textContent)) { line.classList.add('ok'); SAY.speak(say); g.right(info, 1500); } else if (++tries < 2) { g.miss(); g.msg(L('Belum tepat. Cuba sekali lagi!', 'Not quite. One more try!'), 'bad'); later(() => { got = []; draw(); }, 900); } else { line.textContent = good[0]; g.wrong(info, 2600); }
    }));
    g.stage.querySelector('[data-u]').onclick = () => { got.pop(); draw(); };
  }
  G.huruf = (el, lv, done) => {
    const pool = shuffle(vocab(lv).filter((w) => /^[A-Za-zÄÖÜäöüß]{3,8}$/.test(w.noun)));
    frame(el, done, { rounds: 8, intro: L('Ketik huruf mengikut susunan. Kata nama bermula dengan huruf besar.', 'Tap the letters in order. Nouns start with a capital letter.') }, (g, n) => { const w = pool[(n - 1) % pool.length]; tiles(g, `<div class="gbig">${cue(w)}${w.art ? `<small lang="de"><b class="a-${w.art}">${w.art}</b> …</small>` : ''}</div>`, [...w.noun], '', [w.noun], `${fact(w)} · ${pron(w.de)}`, w.de); });
  };
  const ALSO = { 'Mach bitte die Tür zu!': ['Mach die Tür bitte zu!'] };
  G.ayat = (el, lv, done) => {
    const pool = shuffle(units(lv).flatMap((u) => u.sents).filter((s) => { const k = s.de.split(' ').length; return k >= 3 && k <= 7; }));
    frame(el, done, { rounds: 8, intro: L('Ketik perkataan mengikut susunan. Huruf besar menunjukkan perkataan pertama.', 'Tap the words in order. The capital letter shows where the sentence starts.') }, (g, n) => { const s = pool[(n - 1) % pool.length]; tiles(g, `<div class="gbig sent">${L(s.ms, s.en)}</div>`, s.de.split(' '), ' ', [s.de, ...(ALSO[s.de] || [])], `<span lang="de">${s.de}</span> = ${L(s.ms, s.en)}`, s.de); });
  };

  G.dengar = (el, lv, done) => {
    const pool = shuffle(vocab(lv)), voice = SAY.maybe;
    frame(el, done, { rounds: 10, intro: voice ? L('Ketik 🔊 untuk dengar sekali lagi.', 'Tap 🔊 to hear it again.') : L('Peranti ini tiada suara Jerman, jadi baca sebutannya dengan kuat.', 'This device has no German voice, so read the sounds out loud.') }, (g, n) => {
      const w = pool[(n - 1) % pool.length], u = C.byId[w.unit];
      quiz(g.stage, `<div class="gbig">${voice ? spk(w.de, 'big') : ''}<div class="pron">${voice ? '' : pron(w.de)}</div></div>`, shuffle([{ h: cue(w), ok: true }, ...rivals(w, u).map((x) => ({ h: cue(x) }))]), (ok) => (ok ? g.right(fact(w), 1200) : g.wrong(fact(w))));
      if (voice) later(() => SAY.speak(w.de), 250);
    });
  };

  G.kilat = (el, lv, done) => {
    const pool = vocab(lv);
    frame(el, done, { time: 45, intro: L('Adakah maksudnya betul?', 'Is the meaning right?') }, (g) => {
      const w = pick(pool), yes = Math.random() < 0.5, x = yes ? w : rivals(w, C.byId[w.unit], 1)[0];
      g.stage.innerHTML = `<div class="bs-card"><span lang="de">${de(w)}</span><small>= ${cue(x)}</small></div><div class="bs-btns"><button type="button" class="btn ok" data-v="1">✔ ${L('Betul', 'True')}</button><button type="button" class="btn no" data-v="0">✘ ${L('Salah', 'False')}</button></div>`;
      const bs = g.stage.querySelectorAll('button');
      bs.forEach((b) => (b.onclick = () => { bs.forEach((k) => (k.disabled = true)); (b.dataset.v === '1') === yes ? g.right(fact(w), 700) : g.wrong(fact(w), 2000); }));
    });
  };

  G.roket = (el, lv, done) => {
    const pool = shuffle(vocab(lv).filter((w) => /^[A-Za-zÄÖÜäöüß]{3,14}$/.test(w.noun)));
    frame(el, done, { rounds: 6, intro: L('Teka satu huruf pada satu masa.', 'Guess one letter at a time.') }, (g, n) => {
      const w = pool[(n - 1) % pool.length], word = [...w.noun.toLowerCase()], hit = new Set(); let fuel = 7;
      g.stage.innerHTML = `<div class="gbig">${cue(w)}${w.art ? `<small lang="de"><b class="a-${w.art}">${w.art}</b> …</small>` : ''}</div><div class="fuel"><span>🚀</span><i></i></div><div class="blanks" lang="de"></div><div class="keys">${[...'abcdefghijklmnopqrstuvwxyzäöüß'].map((c) => `<button type="button" data-c="${c}">${c}</button>`).join('')}</div>`;
      const draw = () => { g.stage.querySelector('.blanks').innerHTML = word.map((c, i) => `<span>${hit.has(c) || fuel <= 0 ? [...w.noun][i] : ''}</span>`).join(''); g.stage.querySelector('.fuel i').style.width = `${(fuel / 7) * 100}%`; };
      const keys = g.stage.querySelectorAll('.keys button'); draw();
      keys.forEach((b) => (b.onclick = () => {
        const c = b.dataset.c; b.disabled = true; if (word.includes(c)) { hit.add(c); b.classList.add('ok'); sfx('coin'); } else { fuel--; b.classList.add('no'); sfx('tick'); } draw();
        const won = word.every((x) => hit.has(x)); if (won || fuel <= 0) { keys.forEach((k) => (k.disabled = true)); SAY.speak(w.de); won ? g.right(fact(w), 1500) : g.wrong(fact(w), 2600); }
      }));
    });
  };
  window.GAMES = G;
})();
