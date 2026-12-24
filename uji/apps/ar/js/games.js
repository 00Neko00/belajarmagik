/* Permainan. Setiap satu: run(el, ctx) dan panggil ctx.end(markah, penuh). ctx.every/later dibersihkan sendiri apabila keluar. */
(function () {
  const L = (a, b) => window.L(a, b), S = window.SOAL, { shuffle, pick } = S;
  const sfx = (k, ...a) => window.SFX && SFX[k](...a);
  const tr = (w) => L(w.ms, w.en);
  const ar = (t) => `<span class="ar" lang="ar">${t}</span>`, ru = (t) => `<span class="ru">${RUMI(t)}</span>`;
  const pic = (w) => (w.pic ? `<span class="pic">${w.pic}</span> ` : '');
  const cue = (w) => pic(w) + tr(w);
  const mean = (w) => `${ar(w.ar)} ${ru(w.ar)} = <b>${tr(w)}</b>`;
  const hud = (l, r) => `<div class="ghud"><span>${l}</span><span>${r}</span></div>`;
  const $ = (el, s) => el.querySelector(s);

  // bingkai umum: 10 pusingan, soalan dan pilihan
  function rounds(el, ctx, n, make) {
    let i = 0, score = 0;
    const step = () => {
      if (i >= n) return ctx.end(score, n);
      const q = make(i);
      el.innerHTML = `${hud(`${L('Pusingan', 'Round')} ${i + 1}/${n}`, `⭐ ${score}`)}<div class="gprompt">${q.prompt}</div><div class="gopts">${q.opts.map((o, k) => `<button class="gopt" data-k="${k}">${o.html}</button>`).join('')}</div><div class="gmsg" aria-live="polite">${q.hint || '&nbsp;'}</div><div class="actions-row center" data-next></div>`;
      if (q.say) { const b = $(el, '[data-say]'); if (b) b.onclick = () => ctx.say(q.say); ctx.say(q.say); }
      el.querySelectorAll('.gopt').forEach((b) => { b.onclick = () => {
        const o = q.opts[b.dataset.k]; el.querySelectorAll('.gopt').forEach((x, k) => { x.disabled = true; if (q.opts[k].ok) x.classList.add('right'); });
        const m = $(el, '.gmsg'); m.innerHTML = q.why; i++;
        if (o.ok) { score++; sfx('correct'); m.classList.add('ok'); ctx.say(q.after); } else { b.classList.add('wrong'); sfx('wrong'); m.classList.add('bad'); }
        const nx = $(el, '[data-next]'); nx.innerHTML = `<button class="btn primary">${L('Seterusnya', 'Next')} ➜</button>`; nx.firstChild.onclick = step; nx.firstChild.focus();
      }; });
    };
    step();
  }
  const four = (w, pool, html) => shuffle([{ w, ok: 1 }, ...S.others(w, pool, 3).map((x) => ({ w: x }))]).map((o) => ({ ok: o.ok, html: html(o.w) }));

  const G = {
    belon: { icon: '🎈', n: ['Pecah Belon', 'Balloon Pop'], d: ['Pecahkan belon yang membawa jawapan.', 'Pop the balloon that has the answer.'], run(el, ctx) {
      const pool = ctx.pool.filter((w) => S.base(w.ar).length <= 9), COL = ['#e5484d', '#7a3fc4', '#0b9a8d', '#e07a00', '#2f7de1', '#d6336c'];
      let t = 60, score = 0, miss = 0, cur, bs = [];
      el.innerHTML = `<div class="ghud"><span data-t></span><span data-s></span></div><div class="gprompt"></div><div class="sky"></div><div class="gmsg" aria-live="polite">&nbsp;</div>`;
      const sky = $(el, '.sky'), upd = () => { $(el, '[data-t]').textContent = `⏱️ ${t}`; $(el, '[data-s]').textContent = `⭐ ${score}`; };
      const next = () => {
        bs.forEach((b) => b.el.remove()); cur = pick(pool); $(el, '.gprompt').innerHTML = cue(cur);
        const W = sky.clientWidth, H = sky.clientHeight, ws = shuffle([cur, ...S.others(cur, pool, 3)]), lane = W / ws.length;
        bs = ws.map((w, i) => {
          const e = document.createElement('button'); e.className = 'balloon'; e.style.setProperty('--bc', COL[(i + score) % 6]); e.innerHTML = `<span>${ar(w.ar)}</span>`;
          const sz = Math.min(104, lane - 4); e.style.width = sz + 'px'; if (sz < 90) e.querySelector('.ar').style.fontSize = '20px';
          e.style.left = i * lane + (lane - sz) / 2 + 'px'; sky.appendChild(e);
          const b = { el: e, w, y: H + 20 + ((i * 37) % 90), v: 34 + Math.min(score, 15) + (i % 2) * 7 };
          e.onclick = () => { if (b.dead) return; if (w === cur) { b.dead = 1; score++; sfx('pop'); e.classList.add('pop'); ctx.say(w.ar); msg(w, 1); ctx.later(next, 320); } else { miss++; sfx('wrong'); b.dead = 1; e.style.opacity = 0.25; msg(w, 0); } upd(); };
          return b;
        });
      };
      const msg = (w, ok) => { const m = $(el, '.gmsg'); m.className = 'gmsg ' + (ok ? 'ok' : 'bad'); m.innerHTML = mean(w); };
      next(); upd(); let last = performance.now();
      ctx.frame((now) => { const dt = Math.min(0.05, (now - last) / 1000); last = now; let up = 0; bs.forEach((b) => { b.y -= b.v * dt; b.el.style.transform = `translateY(${b.y}px)`; if (b.y < -130) up++; }); if (up === bs.length) next(); });
      ctx.every(() => { t--; upd(); if (t <= 0) ctx.end(score, Math.max(score + miss, 10)); }, 1000);
    } },
    kad: { icon: '🃏', n: ['Padan Kad', 'Memory Match'], d: ['Padankan gambar dengan perkataan Arab.', 'Match each picture to its Arabic word.'], run(el, ctx) {
      const ws = [ctx.pool[0]]; ws.length = 0; const first = pick(ctx.pool); ws.push(first, ...S.others(first, ctx.pool, 5));
      const cs = shuffle(ws.flatMap((w) => [{ w, a: 1 }, { w, a: 0 }])); let open = [], done = 0, moves = 0, lock = false;
      el.innerHTML = `<div class="ghud"><span data-m></span><span data-s></span></div><div class="cards">${cs.map((c, i) => `<button class="mcard ${c.a ? 'a' : ''}" data-i="${i}" aria-label="${L('Kad', 'Card')} ${i + 1}"><span class="back">✦</span><span class="front">${c.a ? ar(c.w.ar) : pic(c.w) + tr(c.w)}</span></button>`).join('')}</div><div class="gmsg" aria-live="polite">&nbsp;</div>`;
      const upd = () => { $(el, '[data-m]').textContent = `${L('Cubaan', 'Tries')}: ${moves}`; $(el, '[data-s]').textContent = `✅ ${done}/${ws.length}`; }; upd();
      el.querySelectorAll('.mcard').forEach((b) => { b.onclick = () => {
        const c = cs[b.dataset.i]; if (lock || c.done || open.some((o) => o.b === b)) return;
        b.classList.add('flip'); sfx('flip'); if (c.a) ctx.say(c.w.ar); open.push({ b, c });
        if (open.length < 2) return; moves++; const [x, y] = open;
        if (x.c.w === y.c.w) { x.c.done = y.c.done = 1; x.b.classList.add('match'); y.b.classList.add('match'); done++; open = []; sfx('correct'); const m = $(el, '.gmsg'); m.className = 'gmsg ok'; m.innerHTML = mean(c.w); if (done === ws.length) ctx.later(() => ctx.end(Math.max(1, Math.min(10, 10 - Math.max(0, moves - 11))), 10), 900); } else { lock = true; ctx.later(() => { x.b.classList.remove('flip'); y.b.classList.remove('flip'); open = []; lock = false; }, 1000); }
        upd();
      }; });
    } },
    dengar: { icon: '👂', n: ['Dengar & Pilih', 'Listen & Pick'], d: ['Dengar perkataan dan pilih maksudnya.', 'Listen to the word and pick its meaning.'], voice: 1, run(el, ctx) {
      const q = shuffle(ctx.pool); rounds(el, ctx, 10, (i) => { const w = q[i % q.length]; return { prompt: `<button class="say" data-say style="width:88px;height:88px;font-size:38px" aria-label="${L('Dengar lagi', 'Listen again')}">🔊</button>`, say: w.ar, opts: four(w, ctx.pool, cue), why: mean(w) }; });
    } },
    keretapi: { icon: '🚂', n: ['Kereta Api Ayat', 'Sentence Train'], d: ['Susun gerabak menjadi ayat.', 'Line up the words to make a sentence.'], run(el, ctx) {
      const pool = shuffle(ctx.sents.filter((s) => { const n = S.bare(s.ar).split(' ').length; return n >= 2 && n <= 6 && !/[.؟!].+/.test(s.ar.slice(0, -1)); })), n = Math.min(8, pool.length); let i = 0, score = 0;
      const step = () => {
        if (i >= n) return ctx.end(score, n);
        const s = pool[i], tok = S.bare(s.ar).split(/\s+/); let mix = shuffle(tok); for (let g = 0; g < 9 && mix.join() === tok.join(); g++) mix = shuffle(tok); let put = [], tried = false;
        const draw = (cls = '') => {
          el.innerHTML = `${hud(`${L('Ayat', 'Sentence')} ${i + 1}/${n}`, `⭐ ${score}`)}<div class="gprompt">🚂 ${tr(s)}</div><div class="tray2 ${cls}">${put.length ? put.map((k, j) => `<button data-out="${j}">${ar(mix[k])}</button>`).join('') : `<em>${L('Mula dari kanan', 'Start from the right')}</em>`}</div><div class="bank2">${mix.map((w, k) => `<button data-k="${k}" ${put.includes(k) ? 'disabled' : ''}>${ar(w)}</button>`).join('')}</div><div class="gmsg ${cls}" aria-live="polite">${cls === 'ok' ? mean(s) : cls === 'bad' ? L('Belum betul. Ketik perkataan untuk mengeluarkannya.', 'Not yet. Tap a word to take it out.') : '&nbsp;'}</div><div class="actions-row center">${cls === 'ok' ? `<button class="btn primary" data-n>${L('Seterusnya', 'Next')} ➜</button>` : tried ? `<button class="btn" data-skip>${L('Tunjuk jawapan', 'Show the answer')}</button>` : ''}</div>`;
          const nx = $(el, '[data-n]'); if (nx) { nx.onclick = () => { i++; step(); }; return; }
          const sk = $(el, '[data-skip]'); if (sk) sk.onclick = () => { const used = []; put = tok.map((w) => { const k = mix.findIndex((x, j) => x === w && !used.includes(j)); used.push(k); return k; }); ctx.say(s.ar); draw('ok'); };
          el.querySelectorAll('[data-k]').forEach((b) => { b.onclick = () => { put.push(+b.dataset.k); sfx('click'); if (put.length === tok.length) { if (put.map((k) => mix[k]).join(' ') === tok.join(' ')) { if (!tried) score++; sfx('correct'); ctx.say(s.ar); draw('ok'); } else { tried = true; sfx('wrong'); draw('bad'); } } else draw(); }; });
          el.querySelectorAll('[data-out]').forEach((b) => { b.onclick = () => { put.splice(+b.dataset.out, 1); draw(); }; });
        };
        draw();
      };
      step();
    } },
    cantum: { icon: '🧩', n: ['Cantum Huruf', 'Join the Letters'], d: ['Ketik huruf mengikut susunan dan lihat ia bersambung.', 'Tap the letters in order and watch them join up.'], run(el, ctx) {
      const pool = shuffle(ctx.pool.filter((w) => { const u = ARUNITS(w.ar); return !w.ar.includes(' ') && u.length >= 2 && u.length <= 6; })), n = Math.min(8, pool.length); let i = 0, score = 0;
      const step = () => {
        if (i >= n) return ctx.end(score, n);
        const w = pool[i], u = ARUNITS(w.ar).map((x) => x.c + x.m), mix = shuffle(u.map((c, k) => ({ c, k }))); let at = 0, bad = 0; const used = new Set();
        el.innerHTML = `${hud(`${L('Perkataan', 'Word')} ${i + 1}/${n}`, `⭐ ${score}`)}<div class="gprompt">${cue(w)}<br>${ru(w.ar)}</div><div class="tray2 joined"><span class="ar" lang="ar"></span><em>${L('Huruf pertama di kanan', 'The first letter goes on the right')}</em></div><div class="bank2">${mix.map((m, k) => `<button data-k="${k}">${ar(m.c)}</button>`).join('')}</div><div class="gmsg" aria-live="polite">&nbsp;</div><div class="actions-row center" data-next></div>`;
        el.querySelectorAll('[data-k]').forEach((b) => { b.onclick = () => {
          const m = mix[b.dataset.k]; if (used.has(m.k)) return;
          if (m.c !== u[at]) { bad++; sfx('wrong'); b.classList.add('shake'); const g = $(el, '.gmsg'); g.className = 'gmsg bad'; g.textContent = L('Cuba huruf lain.', 'Try another letter.'); return; }
          used.add(m.k); at++; b.disabled = true; sfx('click'); const em = $(el, '.joined em'); if (em) em.remove(); $(el, '.joined .ar').textContent = u.slice(0, at).join('');
          if (at === u.length) { if (bad < 2) score++; sfx('correct'); ctx.say(w.ar); const g = $(el, '.gmsg'); g.className = 'gmsg ok'; g.innerHTML = mean(w); i++; const nx = $(el, '[data-next]'); nx.innerHTML = `<button class="btn primary">${L('Seterusnya', 'Next')} ➜</button>`; nx.firstChild.onclick = step; }
        }; });
      };
      step();
    } },
    bs: { icon: '⚡', n: ['Betul atau Salah', 'True or False'], d: ['60 saat! Adakah maksudnya betul?', '60 seconds! Is the meaning right?'], run(el, ctx) {
      let t = 60, score = 0, tot = 0, cur, ok, lock = false;
      el.innerHTML = `<div class="ghud"><span data-t></span><span data-s></span></div><div class="bs-card"></div><div class="bs-btns"><button class="btn ok" data-v="1">✔ ${L('Betul', 'True')}</button><button class="btn no" data-v="0">✘ ${L('Salah', 'False')}</button></div><div class="gmsg" aria-live="polite">&nbsp;</div>`;
      const upd = () => { $(el, '[data-t]').textContent = `⏱️ ${t}`; $(el, '[data-s]').textContent = `⭐ ${score}`; };
      const next = () => { lock = false; cur = pick(ctx.pool); ok = Math.random() < 0.5; const sh = ok ? cur : S.others(cur, ctx.pool, 1)[0]; const c = $(el, '.bs-card'); c.className = 'bs-card'; c.innerHTML = `${ar(cur.ar)}<div style="font-size:16px">${ru(cur.ar)}</div><div style="font-size:24px">${cue(sh)}</div>`; };
      el.querySelectorAll('[data-v]').forEach((b) => { b.onclick = () => { if (lock) return; lock = true; tot++; const r = !!+b.dataset.v === ok, m = $(el, '.gmsg'); if (r) score++; sfx(r ? 'correct' : 'wrong'); $(el, '.bs-card').classList.add(r ? 'good' : 'nope'); m.className = 'gmsg ' + (r ? 'ok' : 'bad'); m.innerHTML = mean(cur); upd(); ctx.later(next, r ? 450 : 1500); }; });
      next(); upd(); ctx.every(() => { t--; upd(); if (t <= 0) ctx.end(score, Math.max(tot, 10)); }, 1000);
    } },
    bakul: { icon: '🧺', n: ['Dua Bakul', 'Two Baskets'], d: ['Kata nama lelaki atau perempuan?', 'Masculine or feminine noun?'], own: 1, run(el, ctx) {
      const all = ctx.pool.filter((w) => w.g), pool = shuffle(all.filter((w) => w.g === 'm').length > 2 && all.filter((w) => w.g === 'f').length > 2 ? all : S.NOUNS).slice(0, 12); let i = 0, score = 0, lock;
      const step = () => {
        if (i >= pool.length) return ctx.end(score, pool.length); lock = false; const w = pool[i];
        el.innerHTML = `${hud(`${i + 1}/${pool.length}`, `⭐ ${score}`)}<div class="gprompt">${ar(w.ar)}${ru(w.ar)}<br>${cue(w)}</div><div class="baskets"><button class="m" data-g="m">${ar('هٰذَا')}<b>${L('Lelaki', 'Masculine')}</b></button><button class="f" data-g="f">${ar('هٰذِهِ')}<b>${L('Perempuan', 'Feminine')}</b></button></div><div class="gmsg" aria-live="polite">&nbsp;</div><div class="actions-row center" data-next></div>`;
        el.querySelectorAll('[data-g]').forEach((b) => { b.onclick = () => { if (lock) return; lock = true; const r = b.dataset.g === w.g, m = $(el, '.gmsg'), full = (w.g === 'f' ? 'هٰذِهِ ' : 'هٰذَا ') + w.ar; if (r) score++; sfx(r ? 'correct' : 'wrong'); ctx.say(full); m.className = 'gmsg ' + (r ? 'ok' : 'bad'); m.innerHTML = `${ar(full)} ${ru(full)}`; i++; const nx = $(el, '[data-next]'); nx.innerHTML = `<button class="btn primary">${L('Seterusnya', 'Next')} ➜</button>`; nx.firstChild.onclick = step; }; });
      };
      step();
    } },
    intai: { icon: '🔍', n: ['Intai Huruf', 'Letter Spy'], d: ['Cari perkataan yang menyembunyikan huruf itu.', 'Find the word that is hiding the letter.'], own: 1, run(el, ctx) {
      const ls = shuffle(LETTERS.filter((l) => l.i && S.ALLW.some((w) => !w.ar.includes(' ') && S.base(w.ar).includes(l.c)))), P = S.ALLW.filter((w) => !w.ar.includes(' '));
      rounds(el, ctx, 10, (i) => { const l = ls[i], y = pick(P.filter((w) => S.base(w.ar).includes(l.c))), op = shuffle([{ w: y, ok: 1 }, ...S.others(y, P.filter((w) => !S.base(w.ar).includes(l.c)), 3).map((w) => ({ w }))]); return { prompt: `${ar(l.c)}<span class="ru keep">${l.r[window.LANG() === 'en' && l.r[1] ? 1 : 0]}</span>`, opts: op.map((o) => ({ ok: o.ok, html: ar(o.w.ar) })), why: mean(y), after: y.ar }; });
    } },
  };
  window.GAMES = G;
})();
