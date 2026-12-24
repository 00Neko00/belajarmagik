/* JepunMagik: screens, progress, writing practice and dictionary. Screens are named in the address: #kana, #unit-h1, #latih-h1 … */
(function () {
  const L = (a, b) => window.L(a, b);
  const C = window.COURSE, K = window.KANA, E = window.ENGINE, { ja, rj, tr, say, voiceOf } = window.SHOW, { W, T, TALKS } = window.DATA;
  const $ = (s, el = document) => el.querySelector(s);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const APP = (window.JP_CONFIG || {}).appName || 'JepunMagik';
  const pct = (c, n) => (n ? Math.round((c / n) * 100) : 0);
  const day = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const PASS = 70;

  // ---------------- saved progress (this device only) ----------------
  const mem = {}; // used when the browser blocks storage
  const LS = { get(k) { try { return localStorage.getItem(k); } catch { return mem[k] || null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch { mem[k] = v; } }, del(k) { try { localStorage.removeItem(k); } catch { delete mem[k]; } } };
  const parse = (s, d) => { try { return JSON.parse(s) ?? d; } catch { return d; } };
  const Store = {
    list: () => parse(LS.get('jp_list'), []), get: (id) => parse(LS.get('jp_p_' + id), null),
    put(p) { p.updatedAt = Date.now(); LS.set('jp_p_' + p.id, JSON.stringify(p)); LS.set('jp_list', JSON.stringify([p.id, ...this.list().filter((x) => x !== p.id)].slice(0, 12))); LS.set('jp_current', p.id); },
    current: () => LS.get('jp_current'), leave: () => LS.del('jp_current'),
    remove(id) { LS.del('jp_p_' + id); LS.set('jp_list', JSON.stringify(this.list().filter((x) => x !== id))); LS.del('jp_current'); },
  };
  const newProfile = (name) => ({ id: 'JP-' + Math.random().toString(36).slice(2, 10).toUpperCase(), name, createdAt: Date.now(), xp: 0, streak: { last: '', count: 0 }, units: {}, tests: {}, stamps: {}, kana: {}, miss: {}, games: {}, stickers: {} });
  const S = { p: null, s: null, tab: 'tetamu', stage: 0, kanaTab: 'h', find: '', dictLang: 'all' };
  const romajiOn = () => LS.get('jp_romaji') !== '0';
  const applyRomaji = () => document.body.classList.toggle('no-romaji', !romajiOn());

  // ---------------- small helpers ----------------
  function toast(msg) { const t = $('#toast'); t.innerHTML = msg; t.classList.add('show'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 3200); }
  const go = (h) => { if (location.hash === '#' + h) render(); else location.hash = h; };
  function dialog(html, cls = '') { const d = document.createElement('div'); d.className = 'gover modal ' + cls; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.innerHTML = html; document.body.appendChild(d); const b = d.querySelector('button'); b && b.focus(); return d; }
  const ask = (msg, yes) => new Promise((res) => { const d = dialog(`<div class="gover-c"><p class="dlg-t">${msg}</p><div class="actions-row center"><button class="btn primary" data-y>${yes}</button><button class="btn" data-n>${L('Batal', 'Cancel')}</button></div></div>`); d.querySelector('[data-y]').onclick = () => { d.remove(); res(true); }; d.querySelector('[data-n]').onclick = () => { d.remove(); res(false); }; });
  function confetti() {
    const box = document.createElement('div'); box.className = 'confetti'; const em = ['🌸', '⭐', '🎉', '🌟', '🎏'];
    for (let i = 0; i < 28; i++) { const s = document.createElement('span'); s.textContent = em[i % em.length]; s.style.cssText = `left:${Math.random() * 100}vw;animation-delay:${Math.random() * 0.6}s;font-size:${18 + Math.random() * 18}px`; box.appendChild(s); }
    document.body.appendChild(box); setTimeout(() => box.remove(), 3200);
  }
  const noVoice = () => toast(L('🔇 Peranti ini belum ada suara Jepun. Ikut romaji untuk menyebutnya.', '🔇 This device has no Japanese voice yet. Follow the romaji to say it.'));

  // ---------------- stickers and streak ----------------
  const queue = [];
  function award(luck, reason) { const st = STICKERS.pick(luck), n = (S.p.stickers[st.id] || 0) + 1; S.p.stickers[st.id] = n; Store.put(S.p); queue.push({ st, n, reason }); if (queue.length === 1) setTimeout(reveal, 650); }
  function reveal() {
    const x = queue[0]; if (!x || !S.p) { queue.length = 0; return; }
    const d = dialog(`<div class="gover-c reveal-c r${x.st.r}"><div class="reveal-t">${x.n === 1 ? L('🎁 Pelekat baharu!', '🎁 New sticker!') : L(`🎁 Dapat lagi! ×${x.n}`, `🎁 Got it again! ×${x.n}`)}</div><div class="fine">${x.reason}</div><div class="pack"><div class="pack-in">${STICKERS.html(x.st, { big: true })}</div></div><div class="actions-row center"><button class="btn primary" data-ok>${L('Yeay! 🎉', 'Yay! 🎉')}</button><button class="btn" data-al>🐾 Album</button></div></div>`, 'reveal');
    window.SFX && SFX.win(); if (x.st.r > 2 || x.n === 1) confetti(); $('[data-ok]', d).focus();
    const close = (al) => { d.remove(); queue.shift(); if (al) go('album'); if (queue.length) setTimeout(reveal, 300); };
    $('[data-ok]', d).onclick = () => close(false); $('[data-al]', d).onclick = () => close(true);
  }
  function touchStreak() {
    const p = S.p, d = day(); if (p.streak.last === d) return;
    const y = new Date(); y.setDate(y.getDate() - 1); p.streak = { last: d, count: p.streak.last === day(y) ? p.streak.count + 1 : 1 };
    award(p.streak.count >= 7 ? 2 : p.streak.count >= 3 ? 1 : 0, L(`Hadiah harian · 🔥 ${p.streak.count} hari berturut-turut`, `Daily gift · 🔥 ${p.streak.count}-day streak`));
  }
  const level = (xp) => Math.floor(Math.sqrt(xp / 50)) + 1;
  const best = (id) => (S.p.units[id] || {}).best || 0;
  const stars = (b) => (b >= 90 ? '⭐⭐⭐' : b >= 70 ? '⭐⭐☆' : b >= 40 ? '⭐☆☆' : '☆☆☆');
  const note = (id, ok) => { const m = S.p.miss; if (!ok) m[id] = Math.min(3, (m[id] || 0) + 2); else if (m[id]) { m[id]--; if (!m[id]) delete m[id]; } };
  function stampCheck(n) { // a stamp for a step: every topic at 70% and the step test at 70%
    if (S.p.stamps[n] || C.of(n).some((u) => best(u.id) < PASS) || (S.p.tests[n] || 0) < PASS) return;
    S.p.stamps[n] = day(); Store.put(S.p); const st = C.stages[n - 1];
    setTimeout(() => { confetti(); const d = dialog(`<div class="gover-c"><div class="hanko big" lang="ja">${stampText(n)}</div><p class="dlg-t">${L(`Tahniah! Langkah ${n} (${st.title}) selesai.`, `Well done! Step ${n} (${st.title}) is complete.`)}</p><p>${L('Cop ini kini ada pada pasport awak.', 'This stamp is now in your passport.')}</p><button class="btn primary">OK</button></div>`); d.querySelector('button').onclick = () => { d.remove(); render(); }; }, 700);
    award(2, L(`Hadiah tamat Langkah ${n}`, `Step ${n} completion prize`));
  }
  const stampText = (n) => ['ひら<br>がな', 'カタ<br>カナ', 'こと<br>ば', 'かい<br>わ'][n - 1];

  // ---------------- layout ----------------
  const langSw = (long) => { const en = window.LANG() === 'en'; return `<div class="langsw ${long ? 'center' : ''}" role="group" aria-label="Bahasa / Language"><button data-act="lang" data-l="ms" class="${en ? '' : 'on'}" aria-pressed="${!en}">${long ? 'Bahasa Melayu' : 'BM'}</button><button data-act="lang" data-l="en" class="${en ? 'on' : ''}" aria-pressed="${en}">${long ? 'English' : 'EN'}</button></div>`; };
  function shell(inner, active = '') {
    const nav = [['utama', '🏠', L('Utama', 'Home')], ['kana', 'あ', 'Kana'], ['kamus', '📖', L('Kamus', 'Dictionary')], ['main', '🎮', L('Main', 'Games')], ['album', '🐾', 'Album'], ['profil', '👤', L('Profil', 'Profile')]];
    const a = ([h, i, l]) => `<a href="#${h}" class="${active === h ? 'on' : ''}" ${active === h ? 'aria-current="page"' : ''}><b lang="ja">${i}</b><span>${l}</span></a>`;
    return `<header class="top"><a class="brand" href="#utama"><span class="logo" lang="ja">日</span><span>${esc(APP)}</span></a><nav class="topnav">${nav.map(a).join('')}</nav>
      <div class="stats">${langSw()}<button class="pill rjsw ${romajiOn() ? 'on' : ''}" data-act="romaji" aria-pressed="${romajiOn()}" title="${L('Tunjuk atau sembunyi romaji', 'Show or hide romaji')}">Romaji</button><span class="pill num">⭐ ${S.p.xp}</span><span class="pill num">🔥 ${S.p.streak.count}</span></div></header>
      <main class="wrap">${inner}</main><nav class="bottomnav">${nav.map(a).join('')}</nav>`;
  }

  // ---------------- login ----------------
  function viewLogin() {
    const known = Store.list().map(Store.get).filter(Boolean), t = S.tab;
    const off = `<div class="notice">⚙️ ${L('Log masuk dan pendaftaran awan <b>belum disambungkan</b>. Buat masa ini, sila guna <b>Tetamu</b>.', 'Cloud log in and sign up are <b>not connected yet</b>. For now, please use <b>Guest</b>.')}</div><button class="btn primary big" data-act="atab" data-t="tetamu">👤 ${L('Guna Tetamu', 'Use Guest')}</button>`;
    const fld = (l, type) => `<label>${l}<input type="${type}" disabled></label>`;
    return `<div class="login"><div class="login-card">${langSw(true)}<div class="hero-mark" lang="ja">日</div><h1>${esc(APP)}</h1>
      <p class="sub">${L('Belajar bahasa Jepun dari kosong<br>Hiragana · Katakana · Perkataan · Ayat', 'Learn Japanese from zero<br>Hiragana · Katakana · Words · Sentences')}</p>
      <div class="authtabs" role="tablist">${[['masuk', '🔑 ' + L('Log Masuk', 'Log In')], ['daftar', '✨ ' + L('Daftar', 'Sign Up')], ['tetamu', '👤 ' + L('Tetamu', 'Guest')]].map(([k, l]) => `<button role="tab" aria-selected="${t === k}" data-act="atab" data-t="${k}" class="${t === k ? 'on' : ''}">${l}</button>`).join('')}</div>
      ${t === 'masuk' ? off + `<div class="soon">${fld(L('E-mel', 'Email'), 'email')}${fld(L('Kata laluan', 'Password'), 'password')}<button class="btn" disabled>${L('Log Masuk', 'Log In')}</button></div>`
        : t === 'daftar' ? off + `<div class="soon">${fld(L('E-mel ibu bapa', 'Parent email'), 'email')}${fld(L('Kata laluan', 'Password'), 'password')}${fld(L('Nama murid', 'Pupil’s name'), 'text')}<button class="btn" disabled>${L('Daftar', 'Sign Up')}</button></div>`
        : `<form id="guest" autocomplete="off"><label>${L('Nama murid', 'Pupil’s name')}<input id="gname" name="name" required minlength="2" maxlength="40" placeholder="${L('cth: Nur Aisyah', 'e.g. Nur Aisyah')}" value="${esc(S.draft || '')}"></label><button class="btn big primary" type="submit">${L('Mula belajar', 'Start learning')} 🚀</button><p class="fine">${L('Kemajuan tetamu disimpan pada peranti ini sahaja.', 'Guest progress is saved on this device only.')}</p></form>
          ${known.length ? `<div class="known"><div class="fine">${L('Murid pada peranti ini:', 'Pupils on this device:')}</div>${known.map((k) => `<button class="chip" data-act="switch" data-id="${esc(k.id)}">👤 ${esc(k.name)}</button>`).join('')}</div>` : ''}`}
      </div></div>`;
  }

  // ---------------- home ----------------
  const nextUnit = () => C.units.find((u) => best(u.id) < PASS) || C.units[0];
  function wordOfDay() { const all = E.uniq([...C.of(1), ...C.of(2), ...C.of(3)].flatMap((u) => u.words).filter((w) => w.pic), (w) => w.jp), d = new Date(); return all[(d.getFullYear() * 372 + d.getMonth() * 31 + d.getDate()) * 37 % all.length]; }
  function viewHome() {
    const nx = nextUnit(), n = S.stage || nx.stage, st = C.stages[n - 1], us = C.of(n), h = new Date().getHours(), w = wordOfDay(), miss = Object.keys(S.p.miss).length;
    const g = h < 4 || h >= 18 ? ['こんばんは', L('Selamat malam', 'Good evening')] : h < 11 ? ['おはよう', L('Selamat pagi', 'Good morning')] : ['こんにちは', L('Selamat tengah hari', 'Good afternoon')];
    const passed = us.filter((u) => best(u.id) >= PASS).length;
    return shell(`
      <section class="hello"><div><p class="hi ja" lang="ja">${g[0]}！</p><h2>${g[1]}, ${esc(S.p.name)}</h2><p>${K.romaji(g[0])} · ${L('Tahap', 'Level')} ${level(S.p.xp)} · ⭐ ${S.p.xp} · 🔥 ${S.p.streak.count}</p>
        <div class="hello-actions"><a class="btn primary big" href="#unit-${nx.id}">▶ ${L('Sambung', 'Continue')}: ${nx.title}</a>${miss ? `<a class="btn" href="#ulang">🔁 ${L('Ulang kaji', 'Review')} (${miss})</a>` : ''}</div></div>
        <button class="wod" data-say="${esc(voiceOf(w))}"><small>${L('Perkataan hari ini', 'Word of the day')} 🔊</small><span class="wp">${w.pic}</span><b class="ja" lang="ja">${K.html(w.jp)}</b><span>${K.romaji(w.jp)}</span><em>${tr(w)}</em></button></section>
      <section class="passport" aria-label="${L('Pasport', 'Passport')}">${C.stages.map((x) => `<a href="#langkah-${x.n}" class="${S.p.stamps[x.n] ? 'got' : ''}"><span class="hanko" lang="ja">${stampText(x.n)}</span><small>${L('Langkah', 'Step')} ${x.n}<br><b>${C.of(x.n).filter((u) => best(u.id) >= PASS).length}/${C.of(x.n).length}</b></small></a>`).join('')}</section>
      <section class="duo"><a href="#sebut"><b>🗣️</b><span><strong>${L('Cara menyebut', 'How to say it')}</strong><small>${L('Bentuk mulut, rentak dan bunyi', 'Mouth shapes, beats and sounds')}</small></span></a><a href="#bual"><b>💬</b><span><strong>${L('Jom berbual', 'Let’s talk')}</strong><small>${L(`${TALKS.length} perbualan. Pilih watak awak!`, `${TALKS.length} conversations. Pick your part!`)}</small></span></a></section>
      <div class="tahun-tabs">${C.stages.map((x) => `<a href="#langkah-${x.n}" class="tt c${x.n} ${x.n === n ? 'on' : ''}">${x.n} · ${x.title}</a>`).join('')}</div>
      <section class="units">${us.map((u) => { const r = S.p.units[u.id]; return `<a class="unit" href="#unit-${u.id}" style="--uc:${u.color}"><span class="uicon ja" lang="ja">${u.icon}</span><span class="utitle">${u.title}</span><span class="ustars" aria-label="${best(u.id)}%">${stars(best(u.id))}</span><span class="ubar"><i style="width:${best(u.id)}%"></i></span><span class="umeta">${r ? `${L('Terbaik', 'Best')} ${best(u.id)}%` : L('Belum dicuba', 'Not tried yet')}</span></a>`; }).join('')}
        <a class="unit unit-kbat" href="#ujian-${n}"><span class="uicon">🏯</span><span class="utitle">${L(`Ujian Langkah ${n}`, `Step ${n} Test`)}</span><span class="umeta">${L('20 soalan daripada semua topik', '20 questions from every topic')}</span><span class="ubar"><i style="width:${S.p.tests[n] || 0}%"></i></span><span class="umeta">${S.p.tests[n] ? `${L('Terbaik', 'Best')} ${S.p.tests[n]}%` : L('Belum dicuba', 'Not tried yet')}</span></a></section>
      <p class="fine">${S.p.stamps[n] ? L(`Cop ${st.title} diperoleh pada ${S.p.stamps[n]}.`, `${st.title} stamp earned on ${S.p.stamps[n]}.`) : L(`Untuk cop ${st.title}: capai ${PASS}% dalam setiap topik (${passed}/${us.length}) dan dalam ujian.`, `To earn the ${st.title} stamp: reach ${PASS}% in every topic (${passed}/${us.length}) and in the test.`)}</p>`, 'utama');
  }

  // ---------------- topic ----------------
  // perkataan, huruf dan ayat topik ini untuk "Contoh lain" dan "Cuba sendiri" (js/asas.js)
  const isi = (u) => [...u.kana.filter((c) => !E.NOQUIZ.includes(c)).map((c) => ({ k: 'huruf', t: c, s: c, r: K.of(c) })), ...u.words.map((w) => ({ k: 'kata', t: K.html(w.jp), s: voiceOf(w), r: K.romaji(w.jp), m: tr(w), p: w.pic })), ...u.sents.map((w) => ({ k: 'ayat', t: K.html(w.jp), s: voiceOf(w), r: K.romaji(w.jp), m: tr(w) }))];
  function viewUnit(u) {
    const as = ASAS.unit({ id: 'ja-' + u.id, items: isi(u), kadR: romajiOn() });
    const i = C.units.indexOf(u), nx = C.units[i + 1], canType = u.kind !== 'sent';
    return shell(`<div class="crumbs"><a href="#langkah-${u.stage}">‹ ${L('Langkah', 'Step')} ${u.stage} · ${C.stages[u.stage - 1].title}</a></div>
      <section class="unit-head" style="--uc:${u.color}"><span class="uicon big ja" lang="ja">${u.icon}</span><div><h2>${u.title}</h2><p>${stars(best(u.id))} ${best(u.id)}%</p></div></section>
      <div class="actions-row"><a class="btn primary" href="#latih-${u.id}">✏️ ${L('Latihan', 'Practice')}</a>${canType ? `<a class="btn" href="#taip-${u.id}">⌨️ ${L('Taip romaji', 'Type romaji')}</a>` : ''}${u.kana.length ? `<a class="btn" href="#tulis-u${u.kana[0].codePointAt(0).toString(16)}">✍️ ${L('Tulis', 'Write')}</a>` : ''}<a class="btn" href="#sebut-${u.id}">🗣️ ${L('Sebut', 'Say it')}</a>${TALKS.filter((t) => t.unit === u.id).map((t) => `<a class="btn" href="#bual-${t.id}">💬 ${L(t.ms, t.en)}</a>`).join('')}</div>
      ${as.atas}${window.PELBAGAI ? PELBAGAI.video(u.id) : ''}<article class="notes">${u.notes()}</article>${window.PELBAGAI ? PELBAGAI.nota(u.id) : ''}${as.cuba}
      <div class="actions-row between"><a class="btn primary" href="#latih-${u.id}">✏️ ${L('Mula latihan', 'Start practice')}</a>${nx ? `<a class="btn" href="#unit-${nx.id}">${nx.title} ›</a>` : ''}</div>`, 'utama');
  }

  // ---------------- practice, test, review ----------------
  function begin(kind, key) {
    const u = C.unit(key);
    const qs = kind === 'latih' ? E.set([u], 10) : kind === 'taip' ? E.set([u], 10, true) : kind === 'ujian' ? E.set(C.of(+key), 20) : E.review(Object.keys(S.p.miss), 10);
    S.s = { kind, key, qs, i: 0, picks: [], order: [], right: 0, done: false };
  }
  const sameSession = (kind, key) => S.s && !S.s.done && S.s.kind === kind && S.s.key === key;
  const back = () => { const s = S.s; return s.kind === 'ujian' ? `langkah-${s.key}` : s.kind === 'ulang' ? 'utama' : `unit-${s.key}`; };
  const sTitle = () => { const s = S.s; return s.kind === 'ujian' ? L(`Ujian Langkah ${s.key}`, `Step ${s.key} Test`) : s.kind === 'ulang' ? L('Ulang kaji', 'Review') : C.unit(s.key).title; };
  const isRight = (q, p) => (p === undefined ? false : q.typed ? q.check(p) : q.type === 'order' ? q.ok(p.map((i) => q.tiles[i])) : p === q.a);
  const ansHtml = (q) => (q.typed || q.type === 'order' ? q.answer() : q.view(q.opts[q.a]));
  const pickHtml = (q, p) => (p === undefined ? '—' : q.typed ? esc(p) : q.type === 'order' ? `<span lang="ja">${p.map((i) => q.tiles[i]).join('')}</span>` : q.view(q.opts[p]));
  const PRAISE = [['すごい！', 'Hebat!', 'Amazing!'], ['いいね！', 'Bagus!', 'Nice!'], ['せいかい！', 'Betul!', 'Correct!'], ['やったね！', 'Berjaya!', 'You did it!']];
  function viewPractice() {
    const s = S.s; if (!s.qs.length) return shell(`<section class="result"><h2>${L('Tiada apa-apa untuk diulang kaji 🎉', 'Nothing to review 🎉')}</h2><a class="btn primary" href="#utama">${L('Utama', 'Home')}</a></section>`);
    if (s.done) return viewDone();
    const q = s.qs[s.i], p = s.picks[s.i], done = p !== undefined, ok = done && isRight(q, p), test = s.kind === 'ujian', reveal = done && !test;
    let body;
    if (q.typed) body = `<form class="subj" id="typed" autocomplete="off"><div class="subj-row"><input name="ans" id="ans" autocapitalize="none" autocorrect="off" spellcheck="false" value="${esc(p ?? '')}" ${done ? 'disabled' : ''} placeholder="romaji" aria-label="Romaji">${done ? '' : `<button class="btn primary" type="submit">${L('Semak', 'Check')}</button>`}</div><p class="fine">${L('Bunyi panjang boleh ditaip “ou” atau “o”.', 'Long sounds can be typed “ou” or just “o”.')}</p></form>`;
    else if (q.type === 'order') { const used = done ? p : s.order; body = `<div class="tray2 wrd">${used.length ? used.map((i, k) => `<button data-act="untile" data-k="${k}" ${done ? 'disabled' : ''} lang="ja" class="ja">${q.tiles[i]}</button>`).join('') : `<em>${L('Ketik perkataan mengikut susunan', 'Tap the words in order')}</em>`}</div><div class="bank2 wrd">${q.tiles.map((t, i) => `<button data-act="tile" data-i="${i}" ${used.includes(i) || done ? 'disabled' : ''} lang="ja" class="ja">${t}</button>`).join('')}</div>`; }
    else body = `<div class="choices">${q.opts.map((o, i) => `<button class="choice ${reveal ? (i === q.a ? 'right' : i === p ? 'wrong' : 'dim') : done && i === p ? 'sel' : ''}" data-act="pick" data-i="${i}" ${done ? 'disabled' : ''}><span class="lbl">${'ABCD'[i]}</span><span class="ctext">${q.view(o)}</span></button>`).join('')}</div>`;
    const pr = PRAISE[(s.i * 7 + s.qs.length) % 4];
    return shell(`<div class="crumbs"><a href="#${back()}">‹ ${sTitle()}</a></div><div class="progress"><i style="width:${(s.i / s.qs.length) * 100}%"></i></div>
      <div class="qcard ${reveal ? (ok ? 'is-ok' : 'is-bad') : ''}"><div class="qmeta"><span>${L('Soalan', 'Question')} ${s.i + 1} / ${s.qs.length}</span></div><div class="qtext">${q.q()}</div>${body}
      ${reveal ? `<div class="feedback ${ok ? 'ok' : 'bad'}" aria-live="polite"><div class="fb-title">${ok ? `🎉 <span lang="ja">${pr[0]}</span> ${L(pr[1], pr[2])}` : `💪 ${L('Belum tepat. Jawapan:', 'Not quite. Answer:')} ${ansHtml(q)}`}</div><p>${q.why()} ${say(q.say)}</p></div>` : ''}</div>
      ${done ? `<div class="actions-row center"><button class="btn primary big" data-act="next">${s.i + 1 < s.qs.length ? L('Seterusnya', 'Next') : L('Lihat keputusan', 'See results')} ➜</button></div>` : ''}`, 'utama');
  }
  function answer(v) {
    const s = S.s, q = s.qs[s.i]; if (s.picks[s.i] !== undefined) return;
    s.picks[s.i] = v; const ok = isRight(q, v); if (ok) s.right++; note(q.id, ok);
    if (s.kind !== 'ujian') { window.SFX && (ok ? SFX.correct() : SFX.wrong()); if (window.SAY) setTimeout(() => SAY.speak(q.say), 550); } else window.SFX && SFX.click();
    keep(); const f = $('.feedback') || $('[data-act=next]'); f && f.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); const nb = $('[data-act=next]'); nb && nb.focus({ preventScroll: true });
  }
  function finish() {
    const s = S.s, sc = pct(s.right, s.qs.length); s.done = true; s.score = sc; s.gain = s.right * 10 + s.qs.length * 2; S.p.xp += s.gain;
    if (s.kind === 'ujian') S.p.tests[s.key] = Math.max(S.p.tests[s.key] || 0, sc);
    else if (s.kind !== 'ulang') { const r = S.p.units[s.key] || { n: 0, c: 0, best: 0 }; S.p.units[s.key] = { n: r.n + s.qs.length, c: r.c + s.right, best: Math.max(r.best, sc) }; }
    Store.put(S.p); if (sc >= 80) { confetti(); award(sc === 100 ? 1 : 0, L(`Skor ${sc}%`, `Score ${sc}%`)); }
    stampCheck(s.kind === 'ujian' ? +s.key : s.kind === 'ulang' ? 1 : C.unit(s.key).stage);
  }
  function viewDone() {
    const s = S.s, sc = s.score;
    return shell(`<section class="result"><div class="big-score ${sc >= 80 ? 'great' : sc >= 50 ? 'ok' : 'low'}">${sc}%</div><h2>${sc >= 90 ? '<span lang="ja">すばらしい！</span> ' + L('Cemerlang!', 'Excellent!') : sc >= 70 ? '<span lang="ja">よくできました！</span> ' + L('Syabas!', 'Well done!') : '<span lang="ja">がんばって！</span> ' + L('Cuba lagi, awak boleh!', 'Keep going, you can do it!')}</h2>
      <p>${L(`${s.right} daripada ${s.qs.length} betul`, `${s.right} out of ${s.qs.length} correct`)} · +${s.gain} ⭐</p>
      <div class="actions-row center"><button class="btn primary" data-act="again">🔁 ${L('Soalan baharu', 'New questions')}</button><a class="btn" href="#${back()}">${s.kind === 'latih' || s.kind === 'taip' ? '📖 ' + L('Baca nota', 'Read the notes') : '🏠 ' + L('Kembali', 'Back')}</a></div></section>
      <h3 class="sec">${L('Semakan jawapan', 'Answer review')}</h3><div class="review">${s.qs.map((q, i) => { const ok = isRight(q, s.picks[i]); return `<details class="rv ${ok ? 'ok' : 'bad'}" ${ok ? '' : 'open'}><summary>${ok ? '✅' : '❌'} ${i + 1}. ${ansHtml(q)}</summary><div class="qtext">${q.q()}</div>${ok ? '' : `<p>${L('Jawapan awak', 'Your answer')}: ${pickHtml(q, s.picks[i])}</p>`}<p>${q.why()} ${say(q.say)}</p></details>`; }).join('')}</div>`, 'utama');
  }

  // ---------------- kana chart ----------------
  function viewKana() {
    const t = S.kanaTab, kata = t === 'k', f = (c) => (kata ? K.toKata(c) : c), done = (c) => S.p.kana[c];
    const cell = (c, r) => (c.trim() ? `<a class="kcell ${done(f(c)) ? 'done' : ''}" href="#tulis-u${f(c).codePointAt(0).toString(16)}"><span class="ja" lang="ja">${f(c)}</span><small>${r}</small></a>` : '<span></span>');
    const grid = (rows) => `<div class="kgrid">${rows.map(([ks, rs]) => { const a = [...ks.padEnd(5)], r = rs.split(' '); return a.map((c, i) => cell(c, r[i])).join(''); }).join('')}</div>`;
    const total = Object.keys(STROKES).filter((c) => (kata ? /[ァ-ヶ]/ : /[ぁ-ゖ]/).test(c)), got = total.filter(done).length;
    return shell(`<h2 class="page-t">${L('Carta kana', 'Kana chart')}</h2><p class="lead">${L('Ketik huruf untuk melihat cara menulis, mendengar bunyi dan mencuba sendiri.', 'Tap a letter to see how it is written, hear it and try it yourself.')}</p>
      <div class="modesw" role="group">${[['h', 'Hiragana'], ['k', 'Katakana']].map(([k, l]) => `<button data-act="ktab" data-t="${k}" class="${t === k ? 'on' : ''}" aria-pressed="${t === k}">${l}</button>`).join('')}</div>
      <p class="fine">✍️ ${L(`${got} daripada ${total.length} huruf sudah ditulis`, `${got} of ${total.length} letters written`)}</p><div class="kcols"><div>${grid(K.BASE)}</div><div><h3>${L('Titik ajaib', 'Magic dots')}</h3>${grid(K.MARK)}<h3>${L('Gabungan', 'Combinations')}</h3><div class="kgrid three">${K.COMBO.flat().map((c) => `<button type="button" class="kcell" data-say="${f(c)}"><span class="ja" lang="ja">${f(c)}</span><small>${K.MAP[c]}</small></button>`).join('')}</div></div></div>`, 'kana');
  }

  // ---------------- writing practice: trace stroke by stroke ----------------
  const kanaSeq = (c) => { const kata = /[ァ-ヶー]/.test(c), all = Object.keys(STROKES).filter((x) => (/[ぁ-ゖ]/.test(c) ? /[ぁ-ゖ]/ : kata ? /[ァ-ヶー]/ : /[一-龯]/).test(x)); return all; };
  function viewWrite(c) {
    const seq = kanaSeq(c), i = seq.indexOf(c), kan = /[一-龯]/.test(c), w = kan ? W.kanji.find((x) => K.text(x.jp) === c) : [...C.units].flatMap((u) => u.words).find((x) => K.kana(x.jp).includes(c)), link = (x) => `#tulis-u${x.codePointAt(0).toString(16)}`;
    return shell(`<div class="crumbs"><a href="${kan ? '#unit-kanji' : '#kana'}">‹ ${kan ? L('Kanji pertama saya', 'My first kanji') : L('Carta kana', 'Kana chart')}</a></div>
      <div class="write"><div><svg id="pad" viewBox="0 0 109 109" role="img" aria-label="${L('Ruang menulis', 'Writing area')} ${c}"><path class="guide" d="M54.5 2V107M2 54.5H107"/><g id="ghost">${STROKES[c].map((d) => `<path d="${d}"/>`).join('')}</g><g id="ink"></g><polyline id="pen" points=""/><circle id="dot" r="4.5"/></svg>
        <div id="wmsg" class="gmsg" aria-live="polite"></div><div class="actions-row center"><button class="btn primary" data-act="show">▶ ${L('Tunjuk cara', 'Show me')}</button><button class="btn" data-act="clear">🔄 ${L('Mula semula', 'Start again')}</button></div></div>
        <div class="winfo"><div class="wbig ja" lang="ja">${c}</div><div class="wrom">${kan ? (w ? K.romaji(w.jp) : 'hi') : c === 'ー' ? L('bunyi panjang', 'long sound') : K.of(c)} ${c === 'ー' ? '' : say(w && kan ? voiceOf(w) : c)}</div><p>${L(`${STROKES[c].length} goresan`, `${STROKES[c].length} ${STROKES[c].length === 1 ? 'stroke' : 'strokes'}`)}</p>${K.mem(c) ? `<div class="nbox tip"><div class="nbox-t">💡</div>${K.mem(c)}</div>` : ''}${w ? `<div class="sline"><div>${ja(w)}${rj(w)}<small>${w.pic || ''} ${tr(w)}</small></div>${say(voiceOf(w))}</div>` : ''}
        <div class="actions-row">${i > 0 ? `<a class="btn" href="${link(seq[i - 1])}" lang="ja">‹ ${seq[i - 1]}</a>` : ''}${seq[i + 1] ? `<a class="btn primary" href="${link(seq[i + 1])}" lang="ja">${seq[i + 1]} ›</a>` : ''}</div></div></div>
      <p class="fine credit">${L('Susunan goresan', 'Stroke order')}: <a href="https://kanjivg.tagaini.net" target="_blank" rel="noopener">KanjiVG</a> © Ulrich Apel, <a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener">CC BY-SA 3.0</a></p>`, 'kana');
  }
  function startPad(c) {
    const pad = $('#pad'), ink = $('#ink'), pen = $('#pen'), dot = $('#dot'), ghosts = [...document.querySelectorAll('#ghost path')], msg = $('#wmsg');
    let k = 0, pts = null, playing = false, tries = 0;
    const say2 = (t, cls = '') => { msg.innerHTML = t; msg.className = 'gmsg ' + cls; };
    const pt = (e) => { const r = pad.getBoundingClientRect(); return { x: ((e.clientX - r.left) / r.width) * 109, y: ((e.clientY - r.top) / r.height) * 109 }; };
    const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
    const mark = () => { ghosts.forEach((g, i) => g.classList.toggle('now', i === k)); if (k < ghosts.length) { const s = ghosts[k].getPointAtLength(0); dot.setAttribute('cx', s.x); dot.setAttribute('cy', s.y); dot.style.display = ''; } else dot.style.display = 'none'; };
    const reset = () => { k = 0; tries = 0; ink.innerHTML = ''; pen.setAttribute('points', ''); mark(); say2(L('Mula dari titik merah. Ikut garis dengan jari awak.', 'Start at the red dot. Follow the line with your finger.')); };
    const add = (i) => { const p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); p.setAttribute('d', STROKES[c][i]); ink.appendChild(p); return p; };
    async function play() {
      if (playing) return; playing = true; reset(); dot.style.display = 'none'; if (window.SAY && c !== 'ー') SAY.speak(c);
      for (let i = 0; i < ghosts.length; i++) {
        if (!document.body.contains(pad)) return;
        const p = add(i), len = p.getTotalLength(), ms = Math.max(350, len * 9); p.style.strokeDasharray = len; p.style.strokeDashoffset = len;
        const a = p.animate([{ strokeDashoffset: len }, { strokeDashoffset: 0 }], { duration: ms, fill: 'forwards' }); say2(L(`Goresan ${i + 1}`, `Stroke ${i + 1}`)); await a.finished; await new Promise((r) => setTimeout(r, 220));
      }
      await new Promise((r) => setTimeout(r, 700)); playing = false; if (document.body.contains(pad)) reset();
    }
    pad.onpointerdown = (e) => { if (playing || k >= ghosts.length) return; e.preventDefault(); pad.setPointerCapture(e.pointerId); pts = [pt(e)]; };
    pad.onpointermove = (e) => { if (!pts) return; pts.push(pt(e)); pen.setAttribute('points', pts.map((p) => `${p.x},${p.y}`).join(' ')); };
    pad.onpointercancel = () => { pts = null; pen.setAttribute('points', ''); };
    pad.onpointerup = () => {
      if (!pts) return; const g = ghosts[k], len = g.getTotalLength(), a = g.getPointAtLength(0), b = g.getPointAtLength(len), my = pts; pts = null; pen.setAttribute('points', '');
      let run = 0; for (let i = 1; i < my.length; i++) run += dist(my[i], my[i - 1]);
      // each of five spots along the stroke must have been passed close by, and in the right direction
      const near = [0, 0.25, 0.5, 0.75, 1].every((f) => { const q = g.getPointAtLength(len * f); return my.some((m) => dist(m, q) < 17); });
      const back = dist(my[0], b) + 4 < dist(my[0], a) && len > 14;
      if (!near || back || (len > 12 && run < len * 0.45)) { tries++; window.SFX && SFX.wrong(); say2(back ? L('Arahnya terbalik. Mula dari titik merah.', 'That was backwards. Start at the red dot.') : tries > 2 ? L('Ketik “Tunjuk cara” untuk melihatnya dahulu.', 'Tap “Show me” to watch it first.') : L('Hampir! Ikut garis dari titik merah.', 'Almost! Follow the line from the red dot.'), 'bad'); return; }
      add(k); k++; mark();
      if (k < ghosts.length) { window.SFX && SFX.click(); say2(L(`Bagus! Kini goresan ${k + 1}.`, `Good! Now stroke ${k + 1}.`), 'ok'); return; }
      window.SFX && SFX.correct(); if (window.SAY && c !== 'ー') setTimeout(() => SAY.speak(c), 400);
      const first = !S.p.kana[c]; S.p.kana[c] = (S.p.kana[c] || 0) + 1; if (first) S.p.xp += 5; Store.put(S.p); say2(`🎉 <span lang="ja">よくできました！</span> ${L('Cantik tulisan awak!', 'Beautiful writing!')}${first ? ' +5 ⭐' : ''}`, 'ok');
    };
    $('[data-act=show]').onclick = play; $('[data-act=clear]').onclick = () => { if (!playing) reset(); }; reset();
  }

  // ---------------- dictionary ----------------
  const LANGS = [['ms', 'Melayu', 'Malay'], ['en', 'Inggeris', 'English'], ['zh', 'Mandarin', 'Mandarin'], ['ta', 'Tamil', 'Tamil'], ['ar', 'Arab', 'Arabic'], ['de', 'Jerman', 'German']];
  const fold = (s) => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\u064b-\u0652ʿʾ]/g, '').replace(/[أإآ]/g, 'ا').normalize('NFC');
  const DICT = E.uniq(C.units.flatMap((u) => u.words), (w) => K.kana(w.jp) + '|' + w.en).map((w) => {
    const r = KAMUS[K.kana(w.jp) + '|' + w.en] || [], d = { w, kanji: '', ms: [w.ms], en: [w.en], zh: [r[0], r[1]], ta: [r[2], r[3]], ar: [r[4], r[5]], de: [r[6]], un: (r[7] || '').split(' ') };
    const kj = W.kanji.find((x) => K.kana(x.jp) === K.kana(w.jp) && x.en === w.en); if (kj) d.kanji = kj.jp;
    const rom = K.romaji(w.jp); d.key = fold([K.kana(w.jp), rom, rom.replace(/ō/g, 'ou').replace(/ū/g, 'uu'), d.kanji && K.text(d.kanji), ...LANGS.flatMap(([l]) => d[l]), (r[1] || '').replace(/ /g, '')].join(' | ')); d.rom = fold(rom); return d;
  });
  const SENTS = E.uniq(C.units.flatMap((u) => u.sents), (s) => s.jp).map((s) => ({ s, key: fold([K.kana(s.jp), K.kana(s.jp).replace(/\s/g, ''), s.tts, K.romaji(s.jp), K.romaji(s.jp).replace(/ō/g, 'ou').replace(/ū/g, 'uu'), s.ms, s.en].join(' | ')) }));
  const VOICE = { ms: 'ms', en: 'en', zh: 'zh', ta: 'ta', ar: 'ar', de: 'de' };
  const hit = (key, q) => new RegExp('(^|[^\\p{L}])' + q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'u').test(key);
  function dictResults() {
    const q = fold(S.find.trim()), lang = S.dictLang, show = lang === 'all' ? LANGS : LANGS.filter(([l]) => l === lang);
    const rank = (d) => (hit(d.key, q) ? (d.rom === q || d.ms[0].toLowerCase() === q || d.en[0].toLowerCase() === q ? 0 : 1) : 2);
    const ws = q ? DICT.filter((d) => d.key.includes(q)).sort((a, b) => rank(a) - rank(b)) : [...DICT].sort((a, b) => a.rom.localeCompare(b.rom)), ss = q ? SENTS.filter((x) => x.key.includes(q)) : [];
    const row = (d) => `<article class="dent"><div class="dh"><span class="vp">${d.w.pic || ''}</span><div><b class="ja" lang="ja">${K.html(d.w.jp)}</b>${d.kanji && !d.w.jp.includes('{') ? ` <span class="ja dk" lang="ja">${K.text(d.kanji)}</span>` : ''}<span class="rjx">${K.romaji(d.w.jp)}</span></div>${say(voiceOf(d.w))}</div>
      <dl>${show.map(([l, ms, en]) => `<div><dt>${L(ms, en)}</dt><dd lang="${l}" ${l === 'ar' ? 'class="ar"' : ''}><span dir="auto">${esc(d[l][0] || '—')}</span>${d[l][1] ? `<small lang="en">${esc(d[l][1])}</small>` : ''}${d.un.includes(l) ? `<i class="uncheck" title="${L('Belum disemak silang', 'Not cross-checked yet')}">?</i>` : ''}</dd><button type="button" class="say mini" data-say="${esc(String(d[l][0] || '').replace(/[؛；;/]/g, ', '))}" data-vl="${VOICE[l]}" aria-label="${L('Dengar', 'Listen')} ${L(ms, en)}">🔊</button></div>`).join('')}</dl></article>`;
    const cap = S.more ? 999 : 24;
    return `<p class="fine">${L(`${ws.length} perkataan`, `${ws.length} word${ws.length === 1 ? "" : "s"}`)}${ss.length ? ` · ${L(`${ss.length} ayat`, `${ss.length} sentences`)}` : ''}</p><div class="dlist">${ws.slice(0, cap).map(row).join('')}</div>${ws.length > cap ? `<div class="actions-row center"><button class="btn" data-act="more">${L('Tunjuk semua', 'Show all')} (${ws.length})</button></div>` : ''}${ss.length ? `<div class="slines">${ss.slice(0, q.length < 3 ? 3 : 8).map((x) => C.line(x.s)).join('')}</div>` : ''}
      ${!ws.length && !ss.length ? `<div class="notice">${L('Tiada dalam kursus ini. Cuba perkataan lain, contohnya “kucing”, “train” atau “mizu”.', 'Not in this course. Try another word, such as “kucing”, “train” or “mizu”.')}</div>` : ''}`;
  }
  function viewDict() {
    return shell(`<h2 class="page-t">${L('Kamus', 'Dictionary')}</h2><p class="lead">${L('Cari dalam mana-mana bahasa: Jepun, Melayu, Inggeris, Mandarin, Tamil, Arab atau Jerman.', 'Search in any language: Japanese, Malay, English, Mandarin, Tamil, Arabic or German.')}</p>
      <input type="search" id="dq" class="dsearch" value="${esc(S.find)}" placeholder="${L('cth: kucing, neko, 猫, Katze', 'e.g. cat, neko, 猫, Katze')}" aria-label="${L('Cari', 'Search')}" autocapitalize="none" autocorrect="off" spellcheck="false">
      <div class="dlangs" role="group" aria-label="${L('Bahasa', 'Language')}">${[['all', 'Semua', 'All'], ...LANGS].map(([l, ms, en]) => `<button data-act="dlang" data-l="${l}" class="${S.dictLang === l ? 'on' : ''}" aria-pressed="${S.dictLang === l}">${L(ms, en)}</button>`).join('')}</div>
      <p class="fine"><i class="uncheck">?</i> ${L('Terjemahan yang belum disemak silang dengan sumber kedua. Tanya cikgu atau penutur bahasa itu.', 'A translation not yet cross-checked with a second source. Ask a teacher or a speaker of that language.')}</p><div id="dres">${dictResults()}</div>`, 'kamus');
  }

  // ---------------- games, album, profile ----------------
  const stageTabs = (n, base) => `<div class="tahun-tabs">${C.stages.map((x) => `<a href="#${base}-${x.n}" class="tt c${x.n} ${x.n === n ? 'on' : ''}">${x.title}</a>`).join('')}</div>`;
  const gStage = () => S.gstage || nextUnit().stage;
  const viewGames = () => shell(`<h2 class="page-t">${L('Sudut permainan', 'Games corner')}</h2><p class="lead">${L('Pilih langkah, kemudian pilih permainan.', 'Choose a step, then pick a game.')}</p>${stageTabs(gStage(), 'main')}<section class="units games">${GAMES.list.map((x) => `<a class="unit gamecard" href="#game-${x.id}"><span class="uicon">${x.icon}</span><span class="utitle">${x.name}</span><span class="umeta">${x.desc}</span><span class="umeta"><b>🏆 ${S.p.games[x.id + gStage()] || 0}</b></span></a>`).join('')}</section>`, 'main');
  const viewGame = (x) => shell(`<div class="crumbs"><a href="#main">‹ ${L('Permainan', 'Games')} · ${C.stages[gStage() - 1].title}</a></div><div class="game-title"><h2 class="page-t">${x.icon} ${x.name}</h2><div class="sndsw"><button data-act="snd" class="${SFX.enabled ? 'on' : ''}" aria-pressed="${SFX.enabled}" aria-label="${L('Bunyi', 'Sound')}">🔊</button><button data-act="mus" class="${SFX.music ? 'on' : ''}" aria-pressed="${SFX.music}" aria-label="${L('Muzik', 'Music')}">🎵</button></div></div><div id="gameArea"></div>`, 'main');
  function gameDone(id, n, score, detail) {
    const k = id + n, rec = score > (S.p.games[k] || 0); if (rec) S.p.games[k] = score; S.p.xp += score * 3; Store.put(S.p); if (rec) confetti(); if (rec || score >= 10) award(0, L(`Skor permainan: ${score}`, `Game score: ${score}`));
    const a = $('#gameArea'); if (a) a.insertAdjacentHTML('beforeend', `<div class="gover"><div class="gover-c"><div class="big-score great">${score}</div><h2>${rec ? L('Rekod baharu! 🏆', 'New record! 🏆') : L('Tamat! 👏', 'Finished! 👏')}</h2><p>${detail} · +${score * 3} ⭐</p><div class="actions-row center"><button class="btn primary" data-act="regame">🔁 ${L('Main lagi', 'Play again')}</button><a class="btn" href="#main">🎮 ${L('Permainan lain', 'Other games')}</a></div></div></div>`);
  }
  function viewAlbum() {
    const m = S.p.stickers, all = STICKERS.list, got = all.filter((x) => m[x.id]).length;
    return shell(`<h2 class="page-t">${L('Album pelekat', 'Sticker album')}</h2><p class="lead">${L('Setiap pelekat mengajar satu nama Jepun. Dapatkan pelekat dengan skor 80% ke atas, rekod permainan, atau datang belajar setiap hari.', 'Every sticker teaches a Japanese name. Win them by scoring 80% or more, setting a game record, or coming back each day.')}</p><div class="albumbar"><div class="ab-big">${got}<small>/${all.length}</small></div><div class="ab-track"><i style="width:${pct(got, all.length)}%"></i></div></div><div class="album">${all.map((x) => STICKERS.html(x, { locked: !m[x.id], count: m[x.id] || 0 })).join('')}</div>`, 'album');
  }
  function viewProfile() {
    const p = S.p, un = C.units.filter((u) => p.units[u.id]).length, wr = Object.keys(p.kana).length, voice = SAY.device('ja');
    return shell(`<h2 class="page-t">${L('Profil', 'Profile')}</h2><div class="kpis">${[[level(p.xp), L('tahap', 'level')], [`${un}/${C.units.length}`, L('topik dicuba', 'topics tried')], [wr, L('huruf ditulis', 'letters written')], [Object.keys(p.stamps).length + '/4', L('cop pasport', 'passport stamps')]].map(([a, b]) => `<div class="kpi"><b>${a}</b><span>${b}</span></div>`).join('')}</div>
      <div class="grid2"><form class="card" id="prof"><label>${L('Nama murid', 'Pupil’s name')}<input id="pname" name="name" value="${esc(p.name)}" maxlength="40" required minlength="2"></label>
        <label class="check"><input type="checkbox" id="pr" name="romaji" ${romajiOn() ? 'checked' : ''}> ${L('Tunjuk romaji', 'Show romaji')}</label><label class="check"><input type="checkbox" id="ps" name="sound" ${SFX.enabled ? 'checked' : ''}> ${L('Bunyi kesan', 'Sound effects')}</label><label class="check"><input type="checkbox" id="pm" name="music" ${SFX.music ? 'checked' : ''}> ${L('Muzik permainan', 'Game music')}</label><button class="btn primary" type="submit">${L('Simpan', 'Save')}</button></form>
        <div class="card"><h3>${L('Suara Jepun', 'Japanese voice')}</h3><p>${voice ? L('✅ Peranti ini boleh membaca bahasa Jepun.', '✅ This device can read Japanese aloud.') : L('🔇 Tiada suara Jepun pada peranti ini. Ibu bapa boleh menambahnya dalam tetapan peranti, di bahagian Teks kepada pertuturan.', '🔇 No Japanese voice on this device. A parent can add one in the device settings, under Text-to-speech.')} ${voice ? say('こんにちは') : ''}</p>
        <h3>${L('Simpanan', 'Saving')}</h3><p>${L('👤 Tetamu: kemajuan disimpan pada peranti ini sahaja. Akaun awan belum disambungkan.', '👤 Guest: progress is saved on this device only. Cloud accounts are not connected yet.')}</p><div class="actions-row"><button class="btn" data-act="logout">🚪 ${L('Tukar murid', 'Switch pupil')}</button><button class="btn danger" data-act="erase">🗑️ ${L('Padam profil', 'Delete profile')}</button></div></div></div>`, 'profil');
  }

  // ---------------- router ----------------
  function render() {
    const app = $('#app'); GAMES.stop(); TALK.leave(); applyRomaji(); document.title = `${APP}: ${L('Bahasa Jepun untuk pemula', 'Japanese for beginners')}`;
    if (!S.p) { app.innerHTML = viewLogin(); return; }
    const [, name, arg] = decodeURIComponent(location.hash.slice(1)).match(/^([a-z]+)-?(.*)$/) || [null, 'utama', ''];
    let html, after;
    if (name === 'langkah' && C.stages[arg - 1]) { S.stage = +arg; html = viewHome(); }
    else if (name === 'unit' && C.unit(arg)) html = viewUnit(C.unit(arg));
    else if (((name === 'latih' || name === 'taip') && C.unit(arg) && !(name === 'taip' && C.unit(arg).kind === 'sent')) || (name === 'ujian' && C.stages[arg - 1]) || name === 'ulang') { if (!sameSession(name, arg) && !(S.stay && S.s && S.s.kind === name && S.s.key === arg)) begin(name, arg); html = viewPractice(); }
    else if (name === 'kana') html = viewKana();
    else if (name === 'tulis' && STROKES[String.fromCodePoint(parseInt(arg.slice(1), 16) || 0)]) { const c = String.fromCodePoint(parseInt(arg.slice(1), 16)); html = viewWrite(c); after = () => startPad(c); }
    else if (name === 'sebut' && C.unit(arg)) { html = TALK.drill(C.unit(arg)); after = TALK.ready; }
    else if (name === 'sebut') { html = TALK.sounds(); after = TALK.ready; }
    else if (name === 'bual' && TALKS.some((t) => t.id === arg)) { html = TALK.play(TALKS.find((t) => t.id === arg)); after = TALK.ready; }
    else if (name === 'bual') html = TALK.list();
    else if (name === 'kamus') html = viewDict();
    else if (name === 'main') { if (C.stages[arg - 1]) S.gstage = +arg; html = viewGames(); }
    else if (name === 'game' && GAMES.list.some((x) => x.id === arg)) { const n = gStage(); html = viewGame(GAMES.list.find((x) => x.id === arg)); after = () => GAMES.start(arg, $('#gameArea'), n, (sc, d) => gameDone(arg, n, sc, d)); }
    else if (name === 'album') html = viewAlbum(); else if (name === 'profil') html = viewProfile(); else html = viewHome();
    app.innerHTML = html; if (after) after();
    const on = $('.tahun-tabs .on'); if (on) on.parentElement.scrollLeft = on.offsetLeft - 40;
    if (!S.stay) window.scrollTo(0, 0);
    const inp = $('#ans:not([disabled])'); if (inp && window.innerWidth > 820) inp.focus({ preventScroll: true });
    const q = S.s && S.s.qs[S.s.i]; if (q && q.audio && !S.stay && !S.s.done && ['latih', 'ujian'].includes(name)) setTimeout(() => SAY.speak(q.say), 300);
  }
  const keep = () => { S.stay = true; const y = window.scrollY; render(); window.scrollTo(0, y); S.stay = false; };
  const enter = (p) => { S.p = p; S.s = null; S.stage = 0; S.gstage = 0; queue.length = 0; Store.put(p); touchStreak(); go('utama'); };

  // ---------------- events ----------------
  document.addEventListener('submit', (e) => {
    e.preventDefault(); const f = e.target;
    if (f.id === 'guest') { const n = f.elements.name.value.trim(); if (n.length < 2) return; const old = Store.list().map(Store.get).find((p) => p && p.name.toLowerCase() === n.toLowerCase()); S.draft = ''; enter(old || newProfile(n)); }
    if (f.id === 'typed') { const v = f.elements.ans.value.trim(); if (v) answer(v); }
    if (f.id === 'prof') { S.p.name = f.elements.name.value.trim() || S.p.name; LS.set('jp_romaji', f.elements.romaji.checked ? '1' : '0'); SFX.enabled = f.elements.sound.checked; SFX.music = f.elements.music.checked; Store.put(S.p); render(); toast(L('✅ Disimpan', '✅ Saved')); }
  });
  document.addEventListener('input', (e) => {
    if (e.target.id === 'dq') { S.find = e.target.value; S.more = false; $('#dres').innerHTML = dictResults(); }
    if (e.target.id === 'gname') S.draft = e.target.value;
  });
  document.addEventListener('click', async (e) => {
    const sb = e.target.closest('[data-say]');
    if (sb) { const l = sb.dataset.vl || 'ja'; if (!SAY.speak(sb.dataset.say, l, +sb.dataset.rate || undefined, noVoice)) (l === 'ja' ? noVoice() : toast(L('🔇 Peranti ini tiada suara untuk bahasa itu.', '🔇 This device has no voice for that language.'))); return; }
    const b = e.target.closest('[data-act]'); if (!b) return; const a = b.dataset.act, s = S.s; if (TALK.act(a, b)) return;
    if (a === 'lang') { window.setLang(b.dataset.l); if (location.hash.startsWith('#game-')) render(); else keep(); }
    else if (a === 'romaji') { LS.set('jp_romaji', romajiOn() ? '0' : '1'); applyRomaji(); b.classList.toggle('on', romajiOn()); b.setAttribute('aria-pressed', romajiOn()); }
    else if (a === 'atab') { S.tab = b.dataset.t; render(); }
    else if (a === 'switch') { const p = Store.get(b.dataset.id); if (p) enter(p); }
    else if (a === 'pick') answer(+b.dataset.i);
    else if (a === 'tile') { s.order.push(+b.dataset.i); if (s.order.length === s.qs[s.i].tiles.length) { const o = s.order; s.order = []; answer(o); } else keep(); }
    else if (a === 'untile') { s.order.splice(+b.dataset.k, 1); keep(); }
    else if (a === 'next') { s.order = []; if (s.i + 1 < s.qs.length) { s.i++; render(); } else { finish(); S.stay = true; render(); S.stay = false; window.scrollTo(0, 0); } }
    else if (a === 'again') { S.s = null; render(); }
    else if (a === 'ktab') { S.kanaTab = b.dataset.t; keep(); }
    else if (a === 'dlang') { S.dictLang = b.dataset.l; keep(); }
    else if (a === 'more') { S.more = true; $('#dres').innerHTML = dictResults(); }
    else if (a === 'stk') { STICKERS.sound(b.dataset.id); b.classList.add('wiggle'); setTimeout(() => b.classList.remove('wiggle'), 650); setTimeout(() => SAY.speak(STICKERS.byId[b.dataset.id].jp), 900); }
    else if (a === 'snd' || a === 'mus') { const k = a === 'snd' ? 'enabled' : 'music'; SFX[k] = !SFX[k]; b.classList.toggle('on', SFX[k]); b.setAttribute('aria-pressed', SFX[k]); if (SFX[k]) SFX.startMusic(0); }
    else if (a === 'regame') render();
    else if (a === 'logout') { Store.leave(); S.p = null; S.s = null; S.tab = 'tetamu'; go('utama'); render(); }
    else if (a === 'erase') { if (await ask(L(`Padam profil <b>${esc(S.p.name)}</b> dan semua kemajuannya? Ini tidak boleh dipulihkan.`, `Delete the profile <b>${esc(S.p.name)}</b> and all its progress? This cannot be undone.`), L('Padam', 'Delete'))) { Store.remove(S.p.id); S.p = null; S.s = null; go('utama'); render(); } }
  });
  window.addEventListener('hashchange', () => { document.querySelectorAll('.modal:not(.reveal)').forEach((d) => d.remove()); render(); });

  TALK.init({ shell, render, keep, confetti, get p() { return S.p; }, reward(kind, id) { const m = S.p[kind] || (S.p[kind] = {}), first = !m[id], xp = first ? 20 : 5; m[id] = (m[id] || 0) + 1; S.p.xp += xp; Store.put(S.p); SFX.win(); if (first) confetti(); return xp; } });

  // ---------------- start ----------------
  function boot(d) { if (d && d.draft) S.draft = d.draft; const p = Store.get(Store.current()); if (p) { S.p = p; touchStreak(); Store.put(p); } render(); }
  const hot = window.claude && window.claude.hot;
  if (hot && hot.snapshot) hot.snapshot(() => ({ draft: S.draft || '' }));
  if (hot && hot.ready) hot.ready(boot); else boot(hot && hot.data);
  if (/^https?:$/.test(location.protocol) && 'serviceWorker' in navigator && !window.claude && window.top === window) navigator.serviceWorker.register('sw.js').catch(() => { /* works online only */ });
})();
