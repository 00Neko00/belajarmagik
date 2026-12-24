/* MandarinMagik games. Each game: { id, icon, name, desc, run(el, api) }.
   api: { pool, sentences, R, conflict, hz(word), mean(word), say(text), end(score, detail) } */
(function () {
  const L = (a, b) => window.L(a, b);
  let cleanups = [];
  const later = (fn, ms) => { const t = setTimeout(fn, ms); cleanups.push(() => clearTimeout(t)); };
  const every = (fn, ms) => { const t = setInterval(fn, ms); cleanups.push(() => clearInterval(t)); };
  const stop = () => { cleanups.forEach((f) => f()); cleanups = []; };
  const finish = (api, score, detail) => { stop(); api.end(score, detail); };
  const hud = (a, b) => `<div class="ghud"><span data-g="a">${a}</span><span data-g="b">${b}</span></div>`;
  const others = (api, w, n) => { const out = []; for (const x of api.R.shuffle(api.pool)) { if (out.length === n) break; if (![w, ...out].some((y) => api.conflict(x, y))) out.push(x); } return out; };

  /* Shared round game: a timer, one question at a time, options as buttons. make() returns { ask, opts: [html], right, say, note } */
  function quizGame(el, api, { secs, cols = 2, make, cls = '' }) {
    let left = secs, score = 0, n = 0, cur, busy = false;
    el.innerHTML = `<div class="game">${hud(`⏱️ ${left}`, '⭐ 0')}<div class="stage" data-g="s"></div><div class="gmsg" data-g="m" aria-live="polite">${L('Pilih jawapan yang betul.', 'Choose the right answer.')}</div></div>`;
    const g = (k) => el.querySelector(`[data-g=${k}]`);
    const next = () => {
      cur = make(); busy = false;
      g('s').innerHTML = `<div class="gbig">${cur.ask}</div><div class="gopts ${cols === 4 ? 'four' : ''} ${cls}">${cur.opts.map((o, i) => `<button class="gopt" data-i="${i}">${o}</button>`).join('')}</div>`;
      if (cur.start) cur.start();
    };
    g('s').onclick = (e) => {
      if (e.target.closest('[data-replay]')) { if (cur.start) cur.start(); return; }
      const b = e.target.closest('[data-i]'); if (!b || busy) return;
      busy = true; n++; const ok = +b.dataset.i === cur.right;
      b.classList.add(ok ? 'right' : 'wrong'); if (!ok) g('s').querySelector(`[data-i="${cur.right}"]`).classList.add('right');
      if (ok) score++; SFX[ok ? 'correct' : 'wrong']();
      g('b').textContent = `⭐ ${score}`; g('m').className = 'gmsg ' + (ok ? 'ok' : 'bad'); g('m').innerHTML = (ok ? '✅ ' : '💪 ') + cur.note;
      later(next, ok ? 900 : 2200);
    };
    every(() => { left--; g('a').textContent = `⏱️ ${left}`; if (left <= 0) finish(api, score, L(`${score} betul daripada ${n}`, `${score} right out of ${n}`)); }, 1000);
    next();
  }
  // leave out sentences that are also correct in another order (time words, sums, two clauses)
  const oneOrder = (s) => !s.toks.some((t, i) => ['早上', '晚上', '加'].includes(t.w.z) || (t.pn && i < s.toks.length - 1));
  const noteOf = (api, w) => `${api.hz(w)} = <b>${api.mean(w)}</b>`;

  const list = [
    { id: 'belon', icon: '🎈', name: () => L('Letup Belon', 'Pop the Balloon'), desc: () => L('Letupkan belon yang membawa aksara betul.', 'Pop the balloon with the right characters.'),
      run(el, api) {
        let lives = 3, score = 0, w, items = [], y = 0, speed = 34, lock = false, last = 0, raf = 0;
        el.innerHTML = `<div class="game">${hud('❤️❤️❤️', '⭐ 0')}<div class="gq wide" data-g="q"></div><div class="sky" data-g="s"></div><div class="gmsg" data-g="m" aria-live="polite">${L('Sentuh belon yang betul sebelum ia terbang!', 'Tap the right balloon before it flies away!')}</div></div>`;
        const g = (k) => el.querySelector(`[data-g=${k}]`), sky = g('s');
        const colors = ['#e03131', '#1971c2', '#2b8a3e', '#9c36b5'];
        const round = () => {
          w = api.R.pick(api.pool); items = api.R.shuffle([w, ...others(api, w, 3)]); y = 0; lock = false;
          g('q').innerHTML = `${w.pic} ${api.mean(w)}`;
          sky.innerHTML = items.map((x, i) => `<button class="balloon word" data-i="${i}" lang="zh-Hans" style="--bc:${colors[i]};left:${2 + i * 24.5}%"><span>${x.z}</span></button>`).join('');
        };
        const lose = (msg) => { lives--; g('a').textContent = '❤️'.repeat(lives) || '💔'; g('m').className = 'gmsg bad'; g('m').innerHTML = msg; SFX.wrong(); lock = true; later(() => (lives <= 0 ? finish(api, score, L(`${score} belon`, `${score} balloons`)) : round()), 1900); };
        sky.onclick = (e) => {
          const b = e.target.closest('[data-i]'); if (!b || lock) return;
          if (items[+b.dataset.i] === w) { lock = true; score++; speed += 2.5; g('b').textContent = `⭐ ${score}`; b.classList.add('pop'); SFX.pop(); api.say(w.z); g('m').className = 'gmsg ok'; g('m').innerHTML = '✅ ' + noteOf(api, w); later(round, 900); } else { b.classList.add('shake'); lose('💪 ' + noteOf(api, w)); }
        };
        const step = (t) => { const dt = Math.min(50, t - (last || t)) / 1000; last = t; if (!lock) { y += speed * dt; sky.querySelectorAll('.balloon').forEach((b, i) => { b.style.transform = `translateY(${-y - (i % 2) * 26}px)`; }); if (y > sky.clientHeight + 90) lose('🎈 ' + noteOf(api, w)); } raf = requestAnimationFrame(step); };
        raf = requestAnimationFrame(step); cleanups.push(() => cancelAnimationFrame(raf)); round();
      } },
    { id: 'padan', icon: '🃏', name: () => L('Padan Kad', 'Matching Cards'), desc: () => L('Cari pasangan aksara dan maksudnya.', 'Match the characters with their meaning.'),
      run(el, api) {
        const first = api.R.pick(api.pool), ws = [first, ...others(api, first, 5)], cards = api.R.shuffle(ws.flatMap((w) => [{ w, k: 'z' }, { w, k: 'm' }]));
        let open = [], done = 0, tries = 0;
        el.innerHTML = `<div class="game">${hud(`🃏 0/${ws.length}`, `${L('Cubaan', 'Tries')}: 0`)}<div class="cards">${cards.map((c, i) => `<button class="mcard ${c.k === 'z' ? 'a' : ''}" data-i="${i}" aria-label="${L('Kad', 'Card')} ${i + 1}"><span class="back">✦</span><span class="front">${c.k === 'z' ? `<b class="mz" lang="zh-Hans">${c.w.z}</b>` : `<span class="mm">${c.w.pic}<small>${api.mean(c.w)}</small></span>`}</span></button>`).join('')}</div><div class="gmsg" data-g="m" aria-live="polite">${L('Buka dua kad.', 'Open two cards.')}</div></div>`;
        const g = (k) => el.querySelector(`[data-g=${k}]`);
        el.querySelector('.cards').onclick = (e) => {
          const b = e.target.closest('[data-i]'); if (!b || open.length === 2 || b.classList.contains('flip')) return;
          b.classList.add('flip'); SFX.flip(); open.push(b); const c = cards[+b.dataset.i]; if (c.k === 'z') api.say(c.w.z);
          if (open.length < 2) return;
          tries++; g('b').textContent = `${L('Cubaan', 'Tries')}: ${tries}`;
          const [p, q] = open, a = cards[+p.dataset.i], d = cards[+q.dataset.i];
          if (a.w === d.w) { done++; [p, q].forEach((x) => x.classList.add('match')); g('a').textContent = `🃏 ${done}/${ws.length}`; g('m').className = 'gmsg ok'; g('m').innerHTML = '✅ ' + noteOf(api, a.w); SFX.correct(); open = []; if (done === ws.length) later(() => finish(api, Math.max(3, 18 - tries), L(`Siap dengan ${tries} cubaan`, `Done in ${tries} tries`)), 1000); } else later(() => { open.forEach((x) => x.classList.remove('flip')); open = []; }, 1100);
        };
      } },
    { id: 'nada', icon: '🎵', name: () => L('Teka Nada', 'Guess the Tone'), desc: () => L('Dengar lagunya: rata, naik, turun-naik atau turun?', 'Hear the tune: flat, up, dip or down?'), nopool: true,
      run(el, api) {
        quizGame(el, api, { secs: 60, make() {
          const n = api.R.int(1, 4);
          return { ask: `<button class="bigsay" data-replay aria-label="${L('Dengar semula', 'Hear again')}">🔊</button><small>${L('Nada yang mana?', 'Which tone?')}</small>`, opts: [1, 2, 3, 4].map((k) => `${window.TONE.svg(k)}<span class="t${k}">${window.TONE.name(k)}</span>`), right: n - 1, start: () => window.TUNE(n), note: `${window.TONE.name(n)}: ${window.TONE.desc(n)}` };
        } });
      } },
    { id: 'kilat', icon: '⚡', name: () => L('Betul atau Salah', 'True or False'), desc: () => L('Adakah maksudnya betul? Cepat!', 'Is the meaning right? Quick!'),
      run(el, api) {
        quizGame(el, api, { secs: 60, make() {
          const w = api.R.pick(api.pool), yes = api.R.f() < 0.5, m = yes ? w : others(api, w, 1)[0];
          return { ask: `${api.hz(w)}<div class="gmean">= ${m.pic} ${api.mean(m)}</div>`, opts: ['✅ ' + L('Betul', 'True'), '❌ ' + L('Salah', 'False')], right: yes ? 0 : 1, note: noteOf(api, w) };
        } });
      } },
    { id: 'susun', icon: '🚂', name: () => L('Susun Ayat', 'Build the Sentence'), desc: () => L('Susun perkataan menjadi ayat yang betul.', 'Put the words in the right order.'),
      run(el, api) {
        const qs = api.R.shuffle(api.sentences.filter((s) => s.toks.length >= 3 && oneOrder(s))).slice(0, 6); let i = 0, score = 0, tried = false, put = [], bank = [];
        const draw = (msg = '', cls = '') => {
          const s = qs[i];
          el.innerHTML = `<div class="game">${hud(`🚂 ${i + 1}/${qs.length}`, `⭐ ${score}`)}<div class="gbig">${s.mean()}</div>
            <div class="tray2 wrd">${put.length ? put.map((k, n) => `<button data-out="${n}">${api.hz(s.toks[k].w)}</button>`).join('') : `<em>${L('Ketik perkataan mengikut susunan', 'Tap the words in order')}</em>`}</div>
            <div class="bank2 wrd">${bank.map((k) => `<button data-in="${k}" ${put.includes(k) ? 'disabled' : ''}>${api.hz(s.toks[k].w)}</button>`).join('')}</div>
            <div class="gmsg ${cls}" aria-live="polite">${msg || L('Ketik perkataan di atas untuk mengeluarkannya.', 'Tap a word above to take it back.')}</div></div>`;
        };
        const load = () => { put = []; tried = false; bank = api.R.shuffle(qs[i].toks.map((_, k) => k)); if (bank.every((k, n) => k === n)) bank.reverse(); draw(); };
        el.onclick = (e) => {
          const a = e.target.closest('[data-in]'), b = e.target.closest('[data-out]'); if (!a && !b) return;
          const s = qs[i]; if (put.length === s.toks.length) return;
          if (a) put.push(+a.dataset.in); else put.splice(+b.dataset.out, 1);
          SFX.click();
          if (put.length < s.toks.length) return draw();
          if (put.map((k) => s.toks[k].w.z).join('') === s.toks.map((t) => t.w.z).join('')) { if (!tried) score += 2; else score++; SFX.correct(); api.say(s.plain); draw(`✅ <span lang="zh-Hans">${s.plain}</span>`, 'ok'); later(() => { i++; if (i < qs.length) load(); else finish(api, score, L(`${qs.length} ayat siap`, `${qs.length} sentences built`)); }, 1600); } else { tried = true; SFX.wrong(); draw(`💪 ${L('Belum tepat. Cuba susun semula.', 'Not quite. Try another order.')}`, 'bad'); later(() => { put = []; draw(); }, 1500); }
        };
        cleanups.push(() => { el.onclick = null; });
        load();
      } },
    { id: 'nombor', icon: '🔢', name: () => L('Juara Nombor', 'Number Champion'), desc: () => L('Baca nombor Mandarin 0 hingga 99.', 'Read Mandarin numbers from 0 to 99.'), nopool: true,
      run(el, api) {
        quizGame(el, api, { secs: 60, make() {
          const n = api.R.int(0, 99), set = new Set([n]); const near = [n % 10 * 10 + Math.floor(n / 10), n + 10, n - 10, n + 1, n - 1, n + 20].filter((x) => x >= 0 && x <= 99);
          for (const x of [...api.R.shuffle(near), 7, 42, 65, 88]) if (set.size < 4) set.add(x);
          const o = api.R.shuffle([...set]), flip = api.R.f() < 0.5;
          return { ask: flip ? `<span class="bignum">${n}</span>` : window.NUM.html(n), opts: o.map((x) => (flip ? window.NUM.html(x) : x)), right: o.indexOf(n), start: () => { if (!flip) api.say(window.NUM.zh(n)); }, note: `${n} = <b lang="zh-Hans">${window.NUM.zh(n)}</b> ${window.NUM.py(n)}` };
        } });
      } },
    { id: 'dengar', icon: '👂', name: () => L('Dengar dan Pilih', 'Listen and Choose'), desc: () => L('Dengar perkataan, pilih maksudnya.', 'Hear the word and choose its meaning.'), voice: true,
      run(el, api) {
        quizGame(el, api, { secs: 60, make() {
          const w = api.R.pick(api.pool), o = api.R.shuffle([w, ...others(api, w, 3)]);
          return { ask: `<button class="bigsay" data-replay aria-label="${L('Dengar semula', 'Hear again')}">🔊</button>`, opts: o.map((x) => `${x.pic} ${api.mean(x)}`), right: o.indexOf(w), start: () => api.say(w.z), note: noteOf(api, w) };
        }, cls: 'mid' });
      } },
  ];
  window.GAMES = { list, stop };
})();
