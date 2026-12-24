/* TamilMagik — aplikasi utama: laluan (#nama), profil, pelajaran, kad imbas, latihan, ujian, kamus, laporan. */
(function () {
  const { LEVELS, UNITS, unit: unitOf } = window.COURSE;
  const NAME = window.TM_CONFIG.appName;
  const L = (a, b) => window.L(a, b);
  const $ = (s, el = document) => el.querySelector(s);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const pct = (c, n) => (n ? Math.round((c / n) * 100) : 0);
  const shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const tr = (it) => L(it.ms, it.en);
  const uname = (u) => L(u.ms, u.en);
  const say = (ta, sm) => `<button class="say ${sm ? 'sm' : ''}" data-say="${esc(ta)}" aria-label="${L('Dengar', 'Listen')}">🔊</button>`;
  const how = (ta) => `<button class="say sm how" data-act="how" data-t="${esc(ta)}" aria-label="${L('Cara sebut', 'How to say it')}">👄</button>`;
  const levelOf = (u) => LEVELS[u.lv - 1];

  // ---------------- simpanan ----------------
  const Store = {
    list() { try { return JSON.parse(localStorage.getItem('tm_list') || '[]'); } catch { return []; } },
    get(id) { try { return JSON.parse(localStorage.getItem('tm_p_' + id)); } catch { return null; } },
    put(p) {
      p.updatedAt = Date.now();
      try {
        localStorage.setItem('tm_p_' + p.id, JSON.stringify(p));
        localStorage.setItem('tm_list', JSON.stringify([p.id, ...this.list().filter((x) => x !== p.id)].slice(0, 12)));
        localStorage.setItem('tm_current', p.id);
      } catch { toast(L('⚠️ Kemajuan tidak dapat disimpan pada peranti ini.', '⚠️ Progress cannot be saved on this device.')); }
    },
    current() { try { return this.get(localStorage.getItem('tm_current')); } catch { return null; } },
    leave() { try { localStorage.removeItem('tm_current'); } catch { /* */ } },
    remove(id) { try { localStorage.removeItem('tm_p_' + id); localStorage.setItem('tm_list', JSON.stringify(this.list().filter((x) => x !== id))); } catch { /* */ } this.leave(); },
  };
  const newProfile = (name) => ({ id: Date.now().toString(36) + Math.random().toString(36).slice(2, 7), name, lv: 1, createdAt: Date.now(), xp: 0, streak: { last: '', count: 0 }, units: {}, words: {}, tests: [], games: {}, stickers: {}, showRo: true, showTr: true });

  const S = { p: Store.current(), tab: 'tetamu', session: null, test: null, card: null, q: '' };

  // ---------------- bantuan ----------------
  function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 3200); }
  const go = (h) => { if (location.hash === '#' + h) render(); else location.hash = h; };
  function ask(msg, yes) {
    return new Promise((res) => {
      const d = document.createElement('div'); d.className = 'gover modal'; d.setAttribute('role', 'dialog');
      d.innerHTML = `<div class="gover-c"><p style="font-weight:800;font-size:18px">${msg}</p><div class="actions-row center"><button class="btn primary" data-y>${yes}</button><button class="btn" data-n>${L('Batal', 'Cancel')}</button></div></div>`;
      document.body.appendChild(d); $('[data-y]', d).focus();
      $('[data-y]', d).onclick = () => { d.remove(); res(true); };
      $('[data-n]', d).onclick = () => { d.remove(); res(false); };
    });
  }
  function confetti() {
    const box = document.createElement('div'); box.className = 'confetti';
    box.innerHTML = Array.from({ length: 28 }, (_, i) => `<span style="left:${Math.random() * 100}vw;animation-delay:${Math.random() * 0.6}s;font-size:${18 + Math.random() * 18}px">${['🎉', '⭐', '✨', '🪔', '🌸'][i % 5]}</span>`).join('');
    document.body.appendChild(box); setTimeout(() => box.remove(), 3200);
  }
  const dayStr = (d) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
  function touchStreak() {
    const st = S.p.streak, now = new Date(), d = dayStr(now);
    if (st.last === d) return;
    const y = new Date(now); y.setDate(y.getDate() - 1);
    st.count = st.last === dayStr(y) ? st.count + 1 : 1; st.last = d;
    award(st.count >= 3 ? 1 : 0, L(`Hadiah harian: ${st.count} hari berturut-turut`, `Daily gift: ${st.count}-day streak`));
  }
  const level = (xp) => Math.floor(Math.sqrt(xp / 50)) + 1;

  // ---------------- pelekat ----------------
  const queue = [];
  function award(luck, reason) {
    const st = STICKERS.pick(luck), n = (S.p.stickers[st.id] || 0) + 1;
    S.p.stickers[st.id] = n; Store.put(S.p);
    queue.push({ st, n, reason }); if (queue.length === 1) setTimeout(reveal, 700);
  }
  function reveal() {
    const { st, n, reason } = queue[0];
    const d = document.createElement('div'); d.className = 'gover modal reveal';
    d.innerHTML = `<div class="gover-c reveal-c r${st.r}"><div class="reveal-t">${n === 1 ? L('🎁 Pelekat baharu!', '🎁 New sticker!') : L(`🎁 Dapat lagi! ×${n}`, `🎁 Got it again! ×${n}`)}</div><div class="fine">${reason}</div>
      <div class="pack"><div class="pack-in">${STICKERS.html(st, { big: true })}</div></div>
      <div class="actions-row center"><button class="btn primary" data-ok>${L('Yeay! 🎉', 'Yay! 🎉')}</button></div></div>`;
    document.body.appendChild(d); SFX.win();
    if (n === 1) confetti();
    $('[data-ok]', d).onclick = () => { d.remove(); queue.shift(); if (queue.length) setTimeout(reveal, 300); };
  }

  // ---------------- soalan ----------------
  // Bunyi yang kelihatan sama (na, ṇa, ṉa) tidak diletakkan bersama sebagai pilihan.
  const flat = (r) => r.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const clash = (a, b) => a.ta === b.ta || flat(a.ro) === flat(b.ro) || a.ms === b.ms || a.en === b.en;
  function distract(it, n = 3) {
    const pool = shuffle(unitOf(it.unit).items.filter((x) => x.type === it.type));
    const wide = shuffle(UNITS.flatMap((u) => u.items).filter((x) => x.type === it.type && x.unit !== it.unit));
    const near = it.type === 'syll' ? [...pool.filter((x) => x.base === it.base), ...pool.filter((x) => x.v === it.v)] : [];
    const out = [];
    for (const x of [...shuffle(near), ...pool, ...wide]) { if (out.length === n) break; if (![it, ...out].some((y) => clash(x, y))) out.push(x); }
    return out;
  }
  const tiles = (it) => it.ta.split(' ');
  function kindsFor(it) {
    const hear = window.SAY.ok ? ['hear'] : [];
    if (it.type === 'letter' || it.type === 'syll') return ['sound', 'find', ...hear];
    if (it.type === 'sent') return tiles(it).length >= 3 ? ['mean', 'pick', 'order', ...hear] : ['mean', 'pick', ...hear];
    return ['mean', 'pick', 'read', ...hear];
  }
  function makeQ(it) {
    const ks = kindsFor(it), kind = ks[Math.floor(Math.random() * ks.length)];
    if (kind === 'order') { let t; do t = shuffle(tiles(it)); while (t.join(' ') === it.ta); return { kind, it, tiles: t, used: [] }; }
    return { kind, it, opts: shuffle([it, ...distract(it)]) };
  }
  // Perkataan yang belum dikuasai lebih kerap keluar
  function pickItems(items, n) {
    const w = (it) => 1 / (1 + (S.p.words[it.key] || 0));
    const bag = items.map((it) => ({ it, k: Math.random() ** (1 / w(it)) })).sort((a, b) => b.k - a.k).map((x) => x.it);
    const out = []; while (out.length < n) out.push(...bag.slice(0, n - out.length));
    return out;
  }
  const given = (q) => (q.kind === 'order' ? q.used.length === q.tiles.length : q.pick !== undefined);
  const right = (q) => (q.kind === 'order' ? given(q) && q.used.map((i) => q.tiles[i]).join(' ') === q.it.ta : q.pick !== undefined && q.opts[q.pick] === q.it);
  const ROM = (r) => (S.p.showRo ? `<small>${r}</small>` : '');
  function askHtml(q) {
    const it = q.it, ta = `<div class="ask-ta ta">${it.ta} ${say(it.ta)}</div>`;
    const T = {
      sound: [L('Apakah bunyi huruf ini?', 'What sound does this letter make?'), ta],
      find: [L('Cari huruf untuk bunyi ini:', 'Find the letter for this sound:'), `<div class="ask-ta">${it.ro}</div>${it.type === 'letter' ? `<div class="fine">${tr(it)}</div>` : ''}`],
      hear: [L('Dengar, kemudian pilih:', 'Listen, then choose:'), `<div class="center"><button class="bigsay" data-say="${esc(it.ta)}" aria-label="${L('Dengar', 'Listen')}">🔊</button></div>`],
      mean: [L('Apakah maksudnya?', 'What does it mean?'), ta + (S.p.showRo ? `<div class="ask-ro">${it.ro}</div>` : '')],
      pick: [L('Bagaimana menyebutnya dalam bahasa Tamil?', 'How do you say it in Tamil?'), `<div class="ask-ta">${window.PIC(it.pic)} ${tr(it)}</div>`],
      read: [L('Bagaimana membacanya?', 'How do you read it?'), `<div class="ask-ta ta">${it.ta}</div>`],
      order: [L('Susun menjadi ayat Tamil:', 'Put the words in order in Tamil:'), `<div class="ask-ta" style="font-size:26px">${tr(it)}</div>`],
    }[q.kind];
    return `<div class="qi">${T[0]}</div>${T[1]}`;
  }
  function optHtml(q, o) {
    if (q.kind === 'sound' || q.kind === 'read') return o.ro;
    if (q.kind === 'mean') return tr(o);
    if (q.kind === 'pick') return `<span class="ta">${o.ta}</span>${ROM(o.ro)}`;
    return `<span class="ta">${o.ta}</span>`;
  }
  function bodyHtml(q, locked, act) {
    if (q.kind === 'order') {
      return `<div class="tray2 wrd" style="margin-top:14px">${q.used.length ? q.used.map((i, k) => `<button class="ta" data-act="untile" data-i="${k}" ${locked ? 'disabled' : ''}>${q.tiles[i]}</button>`).join('') : `<em>${L('Ketik perkataan di bawah', 'Tap the words below')}</em>`}</div>
        <div class="bank2 wrd">${q.tiles.map((t, i) => `<button class="ta" data-act="tile" data-i="${i}" ${locked || q.used.includes(i) ? 'disabled' : ''}>${t}</button>`).join('')}</div>`;
    }
    return `<div class="choices">${q.opts.map((o, i) => {
      const cls = locked ? (o === q.it ? 'right' : i === q.pick ? 'wrong' : 'dim') : i === q.pick ? 'sel' : '';
      return `<button class="choice ${cls}" data-act="${act}" data-i="${i}" ${locked ? 'disabled' : ''}><span class="lbl">${'ABCD'[i]}</span><span>${optHtml(q, o)}</span></button>`;
    }).join('')}</div>`;
  }
  const ansHtml = (it) => `<div class="ans">${window.PIC(it.pic || (it.ex && it.ex.pic))}<div><div class="big ta">${it.ta} ${say(it.ta, 1)} ${how(it.ta)}</div><div class="ro">${it.ro}</div><div>${tr(it)}</div>${it.ex ? `<div class="fine"><span class="ta">${it.ex.ta}</span> (${it.ex.ro}) = ${tr(it.ex)}</div>` : ''}</div></div>`;
  function learn(it, ok) { const n = S.p.words[it.key] || 0; S.p.words[it.key] = ok ? Math.min(5, n + 1) : Math.max(0, n - 1); }

  // ---------------- rangka halaman ----------------
  const NAV = () => [['utama', '🏠', L('Utama', 'Home')], ['cakap', '🗣️', L('Cakap', 'Speak')], ['main', '🎮', L('Main', 'Games')], ['kamus', '📚', L('Kamus', 'Dictionary')], ['ujian', '📝', L('Ujian', 'Test')], ['album', '🐾', 'Album'], ['laporan', '📈', L('Laporan', 'Report')], ['profil', '👤', L('Profil', 'Profile')]];
  const langSwitch = (long) => `<div class="langsw ${long ? 'center' : ''}" role="group" aria-label="${L('Bahasa', 'Language')}">${[['ms', long ? 'Bahasa Melayu' : 'BM'], ['en', long ? 'English' : 'EN']].map(([l, t]) => `<button data-act="lang" data-l="${l}" class="${window.LANG() === l ? 'on' : ''}" aria-pressed="${window.LANG() === l}">${t}</button>`).join('')}</div>`;
  function shell(inner, active = 'utama') {
    const link = ([h, i, t], bottom) => `<a href="#${h}" class="${active === h ? 'on' : ''}" ${active === h ? 'aria-current="page"' : ''}>${bottom ? `<b>${i}</b>${t}` : `${i} <span>${t}</span>`}</a>`;
    return `<header class="top"><a class="brand" href="#utama"><span class="logo ta">அ</span><span>${NAME}</span></a>
      <nav class="topnav">${NAV().map((n) => link(n)).join('')}</nav>
      <div class="stats">${langSwitch()}<span class="pill">⭐ ${S.p.xp}</span><span class="pill">🔥 ${S.p.streak.count}</span></div></header>
      <main class="wrap">${inner}</main>
      <nav class="bottomnav">${NAV().filter((n) => n[0] !== 'album' && n[0] !== 'laporan').map((n) => link(n, 1)).join('')}</nav>`;
  }
  const prog = (id) => { const u = S.p.units[id]; return u ? { n: u.n, c: u.c, best: u.best } : { n: 0, c: 0, best: 0 }; };
  const stars = (b) => (b >= 90 ? '⭐⭐⭐' : b >= 70 ? '⭐⭐☆' : b >= 40 ? '⭐☆☆' : '☆☆☆');
  const icon = (u, big) => `<div class="uicon ${big ? 'big' : ''} ${/[\u0B80-\u0BFF]/.test(u.icon) ? 'txt ta' : ''}">${u.icon}</div>`;

  // ---------------- log masuk ----------------
  function viewLogin() {
    const known = Store.list().map((id) => Store.get(id)).filter(Boolean);
    const note = `<div class="notice">⚙️ ${L('Log masuk awan belum disambungkan. Buat masa ini, sila guna <b>Tetamu</b>.', 'Cloud login is not connected yet. For now, please use <b>Guest</b>.')}</div>`;
    const field = (label, type, ph = '') => `<label>${label}<input type="${type}" disabled placeholder="${ph}"></label>`;
    const tabs = [['masuk', '🔑 ' + L('Log Masuk', 'Log In')], ['daftar', '✨ ' + L('Daftar', 'Sign Up')], ['tetamu', '👤 ' + L('Tetamu', 'Guest')]];
    return `<div class="login"><div class="login-card">${langSwitch(1)}<div class="hero-mark ta">அ</div><h1>${NAME}</h1>
      <p class="sub">${L('Belajar bahasa Tamil dari mula<br>Huruf · Perkataan · Ayat · Permainan', 'Learn Tamil from the start<br>Letters · Words · Sentences · Games')}</p>
      <div class="authtabs">${tabs.map(([k, t]) => `<button data-act="atab" data-t="${k}" class="${S.tab === k ? 'on' : ''}">${t}</button>`).join('')}</div>
      ${S.tab === 'tetamu' ? `<form id="guestForm" autocomplete="off"><label>${L('Nama murid', 'Pupil’s name')}<input name="name" id="guestName" required maxlength="40" placeholder="${L('cth: Nur Aisyah', 'e.g. Nur Aisyah')}"></label>
          <button class="btn big primary" type="submit">${L('Mula Belajar 🚀', 'Start Learning 🚀')}</button>
          <p class="fine">${L('Kemajuan tetamu disimpan dalam peranti ini sahaja.', 'Guest progress is saved on this device only.')}</p></form>
          ${known.length ? `<div class="known">${known.map((k) => `<button class="chip" data-act="switch" data-id="${esc(k.id)}">👤 ${esc(k.name)}</button>`).join('')}</div>` : ''}`
        : `<form>${note}${field(L('E-mel ibu bapa', 'Parent’s email'), 'email', 'nama@gmail.com')}${field(L('Kata laluan', 'Password'), 'password')}${S.tab === 'daftar' ? field(L('Nama murid', 'Pupil’s name'), 'text') : ''}
          <button class="btn big primary" type="button" disabled>${S.tab === 'daftar' ? L('Daftar', 'Sign Up') : L('Log Masuk', 'Log In')}</button></form>`}
    </div></div>`;
  }

  // ---------------- utama & pelajaran ----------------
  function viewHome() {
    const lv = LEVELS[S.p.lv - 1], us = UNITS.filter((u) => u.lv === lv.id);
    const next = UNITS.find((u) => prog(u.id).best < 70) || UNITS[0];
    const h = new Date().getHours();
    const hi = h < 12 ? ['காலை வணக்கம்', L('Selamat pagi', 'Good morning')] : h < 19 ? ['மாலை வணக்கம்', L('Selamat petang', 'Good afternoon / evening')] : ['இரவு வணக்கம்', L('Selamat malam', 'Good night')];
    return shell(`<section class="hello">${window.KOLAM}<div><h2><span class="ta">${hi[0]}</span>, ${esc(S.p.name)}!</h2>
        <p>${TAMIL.roman(hi[0])} = ${hi[1]} · ${L('Tahap', 'Level')} ${level(S.p.xp)}</p></div>
        <div class="hello-actions"><a class="btn primary" href="#unit-${next.id}">▶ ${prog(next.id).n ? L('Sambung', 'Continue') : L('Mula', 'Start')}: ${uname(next)}</a><a class="btn" href="#cakap">🗣️ ${L('Sebut & berbual', 'Speak & chat')}</a><a class="btn" href="#kamus">📚 ${L('Kamus 7 bahasa', '7-language dictionary')}</a><a class="btn album-btn" href="#album">🐾 Album</a></div></section>
      <div class="tahun-tabs">${LEVELS.map((x) => `<a href="#utama" data-act="lv" data-lv="${x.id}" class="tt ${x.id === lv.id ? 'on' : ''}" style="--uc:${x.col}">${x.icon} ${L('Langkah', 'Step')} ${x.id}</a>`).join('')}</div>
      <h3>${L('Langkah', 'Step')} ${lv.id}: ${L(lv.ms, lv.en)}</h3>
      <div class="units">${us.map((u) => { const p = prog(u.id); return `<a class="unit" href="#unit-${u.id}" style="--uc:${lv.col}">${icon(u)}<div class="utitle">${uname(u)}</div><div class="ustars" aria-label="${L('Terbaik', 'Best')} ${p.best}%">${stars(p.best)}</div><div class="ubar"><i style="width:${p.best}%"></i></div><div class="umeta">${u.items.length} ${u.kind ? L('huruf', 'letters') : L('perkataan & ayat', 'words & phrases')}</div></a>`; }).join('')}</div>`);
  }
  function head(u, mode) {
    const lv = levelOf(u), tabs = [['unit', '📖 ' + L('Belajar', 'Learn')], ['kad', '🃏 ' + L('Kad imbas', 'Flashcards')], ...(u.kind === 'letter' ? [['tulis', '✍️ ' + L('Tulis', 'Write')]] : []), ['latih', '✏️ ' + L('Latihan', 'Practice')]];
    return `<div class="crumbs"><a href="#utama">${L('Utama', 'Home')}</a> › ${L('Langkah', 'Step')} ${lv.id}</div>
      <div class="unit-head" style="--uc:${lv.col};margin-bottom:14px">${icon(u, 1)}<div><h2>${uname(u)}</h2><p>${stars(prog(u.id).best)}</p></div></div>
      <div class="modesw">${tabs.map(([k, t]) => `<a href="#${k}-${u.id}" class="${k === mode ? 'on' : ''}">${t}</a>`).join('')}</div>`;
  }
  const roLine = (r) => (S.p.showRo ? `<div class="ro">${r}</div>` : `<button class="hid" data-act="peek" data-t="${esc(r)}">${L('Rumi?', 'Say it?')}</button>`);
  const trLine = (t) => (S.p.showTr ? `<div class="tr">${t}</div>` : `<button class="hid" data-act="peek" data-t="${esc(t)}">${L('Maksud?', 'Meaning?')}</button>`);
  function wordCard(it) {
    if (it.type === 'letter') return `<div class="w"><div class="ltr ta">${it.ta}</div><div class="ro">${it.ro}</div><div class="two">${say(it.ta, 1)}${how(it.ta)}</div><div class="fine">${tr(it)}</div><div class="exx">${window.PIC(it.ex.pic)}<div class="big ta fit">${it.ex.ta}</div>${roLine(it.ex.ro)}${trLine(tr(it.ex))}<div class="two">${say(it.ex.ta, 1)}${how(it.ex.ta)}</div></div></div>`;
    return `<div class="w">${window.PIC(it.pic)}<div class="big ta fit">${it.ta}</div>${roLine(it.ro)}${trLine(tr(it))}<div class="two">${say(it.ta, 1)}${how(it.ta)}</div></div>`;
  }
  const sentRow = (it) => `<div class="s"><div><div class="big ta">${it.ta}</div>${roLine(it.ro)}${trLine(tr(it))}</div><div class="two">${say(it.ta, 1)}${how(it.ta)}</div></div>`;
  function syllTable(u) {
    const V = COURSE.VOWELS;
    return `<div class="sylls"><table><tr><th></th>${V.map((v) => `<th><span class="ta">${v[0]}</span><br>${v[1]}</th>`).join('')}</tr>${u.bases.map((b) => `<tr><th class="ta" style="font-size:24px">${b}்</th>${u.items.filter((i) => i.base === b).map((i) => `<td><button class="ta" data-say="${i.ta}">${i.ta}<small>${i.ro}</small></button></td>`).join('')}</tr>`).join('')}</table></div><p class="fine">↔ ${L('Leret ke sisi untuk melihat semua. Ketik huruf untuk mendengarnya.', 'Swipe sideways to see them all. Tap a letter to hear it.')}</p>`;
  }
  // huruf, perkataan dan ayat topik ini untuk "Contoh lain" dan "Cuba sendiri" (js/asas.js)
  const isi = (u) => [...u.items.flatMap((i) => { const x = { t: i.ta, s: i.ta, r: i.ro }; if (i.type === 'sent') return [{ ...x, k: 'ayat', m: tr(i) }]; if (i.type === 'word') return [{ ...x, k: 'kata', m: tr(i), p: window.PIC(i.pic) }]; return [{ ...x, k: 'huruf' }, ...(i.ex ? [{ k: 'kata', t: i.ex.ta, s: i.ex.ta, r: i.ex.ro, m: tr(i.ex), p: window.PIC(i.ex.pic) }] : [])]; }), ...(u.dialogs || []).flatMap((d) => d.lines.map((i) => ({ k: 'ayat', t: i.ta, s: i.ta, r: i.ro, m: tr(i) })))];
  function viewUnit(u) {
    const as = ASAS.unit({ id: 'ta-' + u.id, items: isi(u), kadR: S.p.showRo });
    const words = u.items.filter((i) => i.type === 'word' || i.type === 'letter'), sents = u.dialogs ? [] : u.items.filter((i) => i.type === 'sent');
    return shell(`${head(u, 'unit')}
      <div class="opts"><button data-act="opt" data-k="showRo" class="${S.p.showRo ? 'on' : ''}" aria-pressed="${S.p.showRo}">${S.p.showRo ? '✓ ' : ''}${L('Sebutan rumi', 'Pronunciation')}</button><button data-act="opt" data-k="showTr" class="${S.p.showTr ? 'on' : ''}" aria-pressed="${S.p.showTr}">${S.p.showTr ? '✓ ' : ''}${L('Terjemahan', 'Translation')}</button></div>
      ${as.atas}${window.PELBAGAI ? PELBAGAI.video(u.id) : ''}${u.notes.map(([m, e]) => `<div class="nbox tip">💡 ${L(m, e)}</div>`).join('')}
      ${window.PELBAGAI ? PELBAGAI.nota(u.id) : ''}
      ${u.kind === 'syll' ? syllTable(u) : ''}
      ${words.length ? `<div class="words">${words.map(wordCard).join('')}</div>` : ''}
      ${sents.length ? `${words.length ? `<h3 class="sec">${L('Contoh', 'Examples')}</h3>` : ''}<div class="sents">${sents.map(sentRow).join('')}</div>` : ''}
      ${(u.dialogs || []).map((d) => `<h3 class="sec">${L(d.ms, d.en)}</h3><div class="dlg">${d.lines.map((l) => `<div class="${l.who.toLowerCase()}"><b>${l.who}</b> ${say(l.ta, 1)} ${how(l.ta)} <span class="ta">${l.ta}</span>${roLine(l.ro)}${S.p.showTr ? `<small>${tr(l)}</small>` : trLine(tr(l))}</div>`).join('')}</div>`).join('')}
      ${u.dialogs ? `<div class="actions-row center"><a class="btn big" href="#cakap">🗣️ ${L('Lakonkan perbualan', 'Act out the conversations')}</a></div>` : ''}
      ${as.cuba}<div class="actions-row center"><a class="btn primary big" href="#latih-${u.id}">✏️ ${L('Mula latihan', 'Start practice')}</a></div>`);
  }
  function viewCards(u) {
    if (!S.card || S.card.id !== u.id) S.card = { id: u.id, list: shuffle(u.items), i: 0, back: false };
    const c = S.card, it = c.list[c.i];
    return shell(`${head(u, 'kad')}
      <div class="progress"><i style="width:${pct(c.i + 1, c.list.length)}%"></i></div>
      <button class="fc ${c.back ? 'back' : ''}" data-act="flip">${c.back ? `${window.PIC(it.pic || (it.ex && it.ex.pic))}<span class="ro">${it.ro}</span><span class="tr">${tr(it)}</span>${it.ex ? `<span><span class="ta">${it.ex.ta}</span> (${it.ex.ro}) = ${tr(it.ex)}</span>` : ''}` : `<span class="big ta">${it.ta}</span><span class="fine">${L('Ketik untuk lihat maksud', 'Tap to see the meaning')}</span>`}</button>
      <div class="actions-row center"><button class="btn" data-act="cprev" ${c.i ? '' : 'disabled'} aria-label="${L('Sebelum', 'Previous')}">‹</button>${say(it.ta)}${how(it.ta)}<span class="pill">${c.i + 1} / ${c.list.length}</span><button class="btn primary" data-act="cnext">${c.i < c.list.length - 1 ? L('Seterusnya', 'Next') + ' ›' : '🔁 ' + L('Ulang', 'Again')}</button></div>`);
  }
  const viewWrite = (u) => shell(`${head(u, 'tulis')}<div class="card"><div id="traceArea"></div></div>`);

  // ---------------- latihan ----------------
  function startPractice(u) { S.session = { id: u.id, qs: pickItems(u.items, 10).map(makeQ), i: 0, done: false }; }
  function viewPractice(u) {
    if (!S.session || S.session.id !== u.id) startPractice(u);
    const s = S.session;
    if (s.done) return viewDone(u, s);
    const q = s.qs[s.i], lock = given(q), ok = lock && right(q);
    return shell(`${head(u, 'latih')}
      <div class="progress"><i style="width:${pct(s.i + (lock ? 1 : 0), s.qs.length)}%"></i></div>
      <div class="qcard ${lock ? (ok ? 'is-ok' : 'is-bad') : ''}"><div class="qmeta"><span>${L('Soalan', 'Question')} ${s.i + 1} / ${s.qs.length}</span></div>
        <div class="qtext">${askHtml(q)}</div>${bodyHtml(q, lock, 'pick')}
        ${lock ? `<div class="feedback ${ok ? 'ok' : 'bad'}" role="status"><div class="fb-title">${ok ? ['🎉 ' + L('Betul!', 'Correct!'), '🌟 ' + L('Bagus!', 'Well done!'), '👏 ' + L('Syabas!', 'Excellent!')][s.i % 3] : '💪 ' + L('Belum tepat. Jawapannya:', 'Not quite. The answer is:')}</div>${ansHtml(q.it)}
          <div class="actions-row"><button class="btn primary big" data-act="next">${s.i < s.qs.length - 1 ? L('Seterusnya', 'Next') + ' ›' : L('Lihat keputusan', 'See result')}</button></div></div>` : ''}</div>`);
  }
  const review = (qs) => `<div class="review">${qs.map((q, i) => { const ok = right(q); return `<details class="rv ${ok ? '' : 'bad'}"><summary><b>${i + 1}.</b> ${ok ? '✅' : '❌'} <span class="ta">${q.it.ta}</span> · ${q.it.type === 'letter' ? q.it.ro : tr(q.it)}</summary>${ansHtml(q.it)}${ok ? '' : `<p>${L('Jawapan kamu', 'Your answer')}: <b>${q.kind === 'order' ? `<span class="ta">${q.used.map((k) => q.tiles[k]).join(' ') || '—'}</span>` : q.pick === undefined ? '—' : optHtml(q, q.opts[q.pick])}</b></p>`}</details>`; }).join('')}</div>`;
  const scoreHead = (sc, c, n) => `<div class="big-score ${sc >= 80 ? 'great' : sc >= 50 ? 'ok' : 'low'}">${sc}%</div><h2>${sc >= 90 ? L('Cemerlang! 🏆', 'Excellent! 🏆') : sc >= 70 ? L('Bagus! 🌟', 'Great! 🌟') : L('Teruskan usaha! 💪', 'Keep going! 💪')}</h2><p>${L(`${c} daripada ${n} betul`, `${c} out of ${n} correct`)}</p>`;
  function viewDone(u, s) {
    const c = s.qs.filter(right).length, sc = pct(c, s.qs.length), nx = UNITS[UNITS.indexOf(u) + 1];
    return shell(`${head(u, 'latih')}<section class="result">${scoreHead(sc, c, s.qs.length)}<div class="stars-big">${stars(sc)}</div>
      <div class="actions-row center"><button class="btn primary" data-act="again">🔁 ${L('Cuba lagi', 'Try again')}</button><a class="btn" href="#unit-${u.id}">📖 ${L('Ulang kaji', 'Review')}</a>${nx && sc >= 70 ? `<a class="btn" href="#unit-${nx.id}">${L('Unit seterusnya', 'Next unit')}: ${uname(nx)} ›</a>` : ''}</div></section>
      <h3 class="sec">${L('Semakan', 'Answers')}</h3>${review(s.qs)}`);
  }
  function record(qs) {
    qs.forEach((q) => { const ok = right(q), u = (S.p.units[q.it.unit] = S.p.units[q.it.unit] || { n: 0, c: 0, best: 0 }); u.n++; if (ok) u.c++; learn(q.it, ok); });
    const c = qs.filter(right).length; S.p.xp += c * 10 + qs.length * 2; return c;
  }
  function finishPractice() {
    const s = S.session; s.done = true;
    const c = record(s.qs), sc = pct(c, s.qs.length), u = S.p.units[s.id];
    u.best = Math.max(u.best, sc);
    touchStreak(); Store.put(S.p);
    if (sc >= 80) { confetti(); award(sc === 100 ? 1 : 0, L(`Lulus latihan ${sc}%`, `Passed practice with ${sc}%`)); }
  }

  // ---------------- ujian ----------------
  function viewTest() {
    const t = S.test;
    if (!t) {
      return shell(`<h2 class="page-t">📝 ${L('Ujian', 'Test')}</h2><p class="lead">${L('Soalan rawak daripada langkah yang dipilih. Jawapan ditunjukkan selepas semua soalan selesai.', 'Random questions from the step you choose. Answers are shown at the end.')}</p>
        <form class="card" id="testForm" style="max-width:520px"><label>${L('Langkah', 'Step')}<select name="lv" id="testLv">${LEVELS.map((x) => `<option value="${x.id}" ${x.id === S.p.lv ? 'selected' : ''}>${x.id}. ${L(x.ms, x.en)}</option>`).join('')}<option value="0">${L('Semua langkah', 'All steps')}</option></select></label>
        <label>${L('Bilangan soalan', 'Number of questions')}<select name="n" id="testN"><option>10</option><option selected>20</option><option>30</option></select></label><button class="btn primary big" type="submit">${L('Mula ujian', 'Start test')}</button></form>
        ${S.p.tests.length ? `<div class="card"><h3>${L('Ujian lepas', 'Past tests')}</h3>${testRows()}</div>` : ''}`, 'ujian');
    }
    if (t.done) { const c = t.qs.filter(right).length; return shell(`<section class="result">${scoreHead(pct(c, t.qs.length), c, t.qs.length)}<div class="actions-row center"><button class="btn primary" data-act="newtest">📝 ${L('Ujian baharu', 'New test')}</button></div></section><h3 class="sec">${L('Semakan', 'Answers')}</h3>${review(t.qs)}`, 'ujian'); }
    const q = t.qs[t.i], n = t.qs.length;
    return shell(`<div class="dots">${t.qs.map((x, i) => `<button class="dot ${i === t.i ? 'cur' : ''} ${given(x) ? 'ans' : ''}" data-act="goto" data-i="${i}">${i + 1}</button>`).join('')}</div>
      <div class="qcard"><div class="qmeta"><span>${L('Soalan', 'Question')} ${t.i + 1} / ${n}</span><span class="tag">${uname(unitOf(q.it.unit))}</span></div><div class="qtext">${askHtml(q)}</div>${bodyHtml(q, false, 'tpick')}</div>
      <div class="actions-row between"><button class="btn" data-act="goto" data-i="${t.i - 1}" ${t.i ? '' : 'disabled'}>‹ ${L('Sebelum', 'Previous')}</button>${t.i < n - 1 ? `<button class="btn primary" data-act="goto" data-i="${t.i + 1}">${L('Seterusnya', 'Next')} ›</button>` : ''}<button class="btn ${t.i === n - 1 ? 'primary' : ''}" data-act="submit">${L('Hantar', 'Submit')} ✔</button></div>`, 'ujian');
  }
  const testRows = () => `<div class="bars">${S.p.tests.slice(0, 10).map((x) => `<div class="hbar"><span>${new Date(x.date).toLocaleDateString(L('ms-MY', 'en-GB'))} · ${x.lv ? L(LEVELS[x.lv - 1].ms, LEVELS[x.lv - 1].en) : L('Semua', 'All')}</span><span class="track" style="background:#f0ebe1;padding:0;margin:0"><i style="width:${pct(x.c, x.n)}%;background:var(--pri)"></i></span><b>${x.c}/${x.n}</b></div>`).join('')}</div>`;
  async function submitTest() {
    const t = S.test, left = t.qs.filter((q) => !given(q)).length;
    if (left && !(await ask(L(`${left} soalan belum dijawab. Hantar juga?`, `${left} question(s) not answered. Submit anyway?`), L('Hantar', 'Submit')))) return;
    t.done = true;
    const c = record(t.qs), sc = pct(c, t.qs.length);
    S.p.tests.unshift({ date: Date.now(), lv: t.lv, c, n: t.qs.length }); S.p.tests = S.p.tests.slice(0, 50);
    touchStreak(); Store.put(S.p);
    if (sc >= 70) { confetti(); award(sc >= 90 ? 2 : 1, L(`Lulus ujian ${sc}%`, `Passed the test with ${sc}%`)); }
    render(); scrollTo(0, 0);
  }

  // ---------------- kamus ----------------
  const DICT = (() => {
    const seen = new Set(), out = [];
    UNITS.forEach((u) => u.items.forEach((it) => {
      const id = it.ta + '|' + it.en; if (it.type !== 'word' || seen.has(id)) return; seen.add(id);
      const [zh, py, ar, arR, de, ja, kana, jaR] = window.DICT[it.en.replace(/'/g, '’')];
      const x = { it, zh, py, ar, arR, de, ja, kana, jaR };
      x.text = flat([it.ms, it.en, it.ro, zh, py, py.replace(/ /g, ''), ar, arR, de, ja, kana, jaR].join(' ').toLowerCase()) + ' ' + it.ta;
      const key = it.en.replace(/'/g, '’'), ok = window.VERIFIED[key] || '';
      x.todo = new Set([['zh', 'z'], ['ar', 'a'], ['de', 'd'], ['ja', 'j']].filter(([, c]) => !ok.includes(c)).map(([l]) => l));
      if (window.TA_CHECK.includes(key)) x.todo.add('ta');
      out.push(x);
    }));
    return out;
  })();
  const LANGS = (x) => [['ta', 'Tamil', x.it.ta, x.it.ro], ['ms', L('Melayu', 'Malay'), x.it.ms], ['en', L('Inggeris', 'English'), x.it.en], ['zh', L('Mandarin (Cina)', 'Mandarin Chinese'), x.zh, x.py], ['ar', L('Arab', 'Arabic'), x.ar, x.arR], ['de', L('Jerman', 'German'), x.de], ['ja', L('Jepun', 'Japanese'), x.kana ? `${x.ja} (${x.kana})` : x.ja, x.jaR]];
  const unchecked = (x, l) => (x.todo.has(l) ? `<span class="chk">⚠️ ${L('Belum disahkan', 'Not yet checked')}</span>` : l === 'ar' && !window.AR_ROMAN_OK ? `<span class="chk">⚠️ ${L('Ejaan rumi belum disahkan', 'Romanised spelling not yet checked')}</span>` : '');
  function dictList() {
    const q = S.q.trim().toLowerCase().normalize('NFC'), f = flat(q);
    const starts = (x) => (x.text.split(/[ /(]+/).some((w) => w.startsWith(f)) ? 0 : 1);
    const hits = DICT.filter((x) => !q || x.text.includes(f) || x.it.ta.includes(q));
    if (q) hits.sort((a, b) => starts(a) - starts(b)); else hits.sort((a, b) => tr(a.it).localeCompare(tr(b.it)));
    if (!hits.length) return `<div class="card">${L('Tiada dalam kamus. Kamus ini mengandungi perkataan daripada pelajaran sahaja. Cuba perkataan lain, contohnya “kucing”.', 'Not in the dictionary. It holds only the words from the lessons. Try another one, such as “cat”.')}</div>`;
    return `<p class="fine">${hits.length} ${L('perkataan', 'words')}</p><div class="dict">${hits.map((x) => `<details ${q && hits.length <= 3 ? 'open' : ''}><summary>${window.PIC(x.it.pic) || '<span class="pic">💬</span>'}<span><b class="ta">${x.it.ta}</b> <span class="ro">${x.it.ro}</span><small>${tr(x.it)}</small>${x.todo.size ? `<span class="chk">⚠️ ${x.todo.size} ${L('belum disahkan', 'not yet checked')}</span>` : ''}</span></summary>
      <div class="langs">${LANGS(x).map(([l, n, t, r]) => `<div><span><em>${n}</em><b lang="${l}" ${l === 'ar' ? 'dir="rtl"' : ''} class="${l === 'ta' ? 'ta' : ''}">${t}</b>${r ? `<i>${r}</i>` : ''}${unchecked(x, l)}</span>${l === 'ta' ? how(t) : ''}${window.SAY.has(l) ? `<button class="say sm" data-say="${esc(l === 'ja' && x.kana ? x.kana : t)}" data-sl="${l}" aria-label="${L('Dengar', 'Listen')}">🔊</button>` : ''}</div>`).join('')}</div></details>`).join('')}</div>`;
  }
  const viewDict = () => shell(`<h2 class="page-t">📚 ${L('Kamus', 'Dictionary')}</h2><p class="lead">${L('Taip dalam mana-mana bahasa: Melayu, Inggeris, Tamil, Mandarin, Arab, Jerman atau Jepun. Ketik perkataan untuk melihat semua terjemahan.', 'Type in any language: Malay, English, Tamil, Mandarin, Arabic, German or Japanese. Tap a word to see every translation.')}</p><p class="fine"><span class="chk">⚠️</span> ${L('Tanda ini bermaksud terjemahan itu belum disahkan. Tanya guru atau penutur bahasa itu dahulu.', 'This mark means the translation has not been checked yet. Ask a teacher or a speaker of that language first.')}</p>
    <input class="kq" id="kq" type="search" value="${esc(S.q)}" placeholder="${L('Cari: kucing, cat, puunai…', 'Search: cat, kucing, puunai…')}" aria-label="${L('Cari dalam kamus', 'Search the dictionary')}"><div id="dictList">${dictList()}</div>`, 'kamus');

  // ---------------- sebutan & perbualan ----------------
  const DUMMY = { A: '🧒', B: '🧑' };
  function voiceNote() {
    const s = window.SAY.source;
    return s === 'device' ? '' : `<div class="notice">${s ? `🔊 ${L('Peranti ini tiada suara Tamil. Halaman ini guna suara Claude, yang masih percubaan untuk bahasa Tamil dan mungkin tidak tepat.', 'This device has no Tamil voice. This page uses a Claude voice, which is on trial for Tamil and may not be accurate.')}` : `🔇 ${L('Peranti ini tiada suara Tamil, jadi butang dengar tidak berbunyi. Baca suku kata dan ikut petua mulut. <a href="#profil">Cara memasang suara Tamil</a>', 'This device has no Tamil voice, so the listen buttons are silent. Read the syllables and follow the mouth tips. <a href="#profil">How to add a Tamil voice</a>')}`}</div>`;
  }
  const speakTabs = (on) => `<div class="modesw">${[['sebut', '👄 ' + L('Sebutan', 'Sounds')], ['cakap', '🗣️ ' + L('Berbual', 'Conversations')]].map(([k, t]) => `<a href="#${k}" class="${k === on ? 'on' : ''}">${t}</a>`).join('')}</div>`;
  const syls = (ta) => `<div class="syl">${ta.split(/\s+/).map((w) => `<span class="syw">${TAMIL.syllables(w.replace(/[^\u0B80-\u0BFF]/g, '')).map(([t, r]) => `<span><b class="ta">${t}</b><i>${r}</i></span>`).join('<em>·</em>')}</span>`).join('')}</div>`;
  const hearRow = (ta) => `<div class="actions-row center"><button class="btn" data-say="${esc(ta)}">🔊 ${L('Dengar', 'Listen')}</button><button class="btn" data-say="${esc(ta)}" data-rate="0.45">🐢 ${L('Perlahan', 'Slow')}</button></div>`;
  function recRow(ta) {
    if (!REC.available) return `<p class="fine recbox" data-ta="${esc(ta)}">🎙️ ${L('Rakaman tidak tersedia di sini. Sebut kuat-kuat dan minta seseorang mendengarnya.', 'Recording is not available here. Say it out loud and ask someone to listen.')}</p>`;
    return `<div class="recbox" data-ta="${esc(ta)}"><div class="actions-row center">${REC.live ? `<button class="btn rec on" data-act="recstop">⏹ ${L('Berhenti', 'Stop')}</button>` : `<button class="btn rec" data-act="rec">🎙️ ${REC.has ? L('Rakam semula', 'Record again') : L('Rakam suara saya', 'Record my voice')}</button>${REC.has ? `<button class="btn" data-act="compare">🔁 ${window.SAY.source ? L('Banding', 'Compare') : L('Main semula', 'Play back')}</button>` : ''}`}</div>
      <p class="fine" role="status">${REC.live ? `🔴 ${L('Sedang merakam… sebut sekarang!', 'Recording… say it now!')}` : L('Rakaman kekal pada peranti ini dan hilang apabila kamu keluar.', 'The recording stays on this device and disappears when you leave.')}</p></div>`;
  }
  const reRec = () => document.querySelectorAll('.recbox').forEach((el) => { el.outerHTML = recRow(el.dataset.ta); });
  function openHow(ta) {
    REC.clear(); const m = window.SEBUT.MOUTH[ta], it = UNITS.flatMap((u) => u.items.flatMap((i) => [i, ...(i.ex ? [i.ex] : [])])).find((i) => i.ta === ta) || TALKS.flatMap((t) => t.lines).find((l) => l.ta === ta) || SEBUT.PAIRS.flatMap((p) => p.slice(1)).find((w) => w.ta === ta) || { ta, ro: COURSE.ro(ta) };
    const tips = m ? [] : SEBUT.tips(ta), back = document.activeElement;
    const d = document.createElement('div'); d.className = 'gover modal how-m'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-label', L('Cara sebut', 'How to say it'));
    d.innerHTML = `<div class="gover-c"><button class="x" data-x aria-label="${L('Tutup', 'Close')}">✕</button><div class="fine">👄 ${L('Cara sebut', 'How to say it')}</div>
      ${m ? `<div class="ltr ta">${ta}</div><div class="ro">${it.ro}</div>${SEBUT.draw(m[0])}<p>${L(m[1], m[2])}</p>` : `${syls(ta)}${it.ms ? `<div class="tr">${tr(it)}</div>` : ''}${tips.length ? `<ul class="tips">${tips.map((t) => `<li>${L(t.ms, t.en)}</li>`).join('')}</ul>` : ''}`}
      ${hearRow(ta)}${window.SAY.source ? '' : `<p class="fine">🔇 ${L('Peranti ini tiada suara Tamil.', 'This device has no Tamil voice.')}</p>`}${recRow(ta)}</div>`;
    const close = () => { REC.clear(); window.SAY.stop(); d.remove(); document.removeEventListener('keydown', key); if (back && back.isConnected) back.focus(); };
    const key = (e) => { if (!d.isConnected) document.removeEventListener('keydown', key); else if (e.key === 'Escape') close(); };
    d.addEventListener('click', (e) => { if (e.target === d || e.target.closest('[data-x]')) close(); });
    document.addEventListener('keydown', key); document.body.appendChild(d); $('[data-x]', d).focus();
  }
  function viewSounds() {
    const card = (it) => { const m = SEBUT.MOUTH[it.ta]; return `<div class="w snd">${SEBUT.draw(m[0])}<div><span class="ltr ta">${it.ta}</span> <span class="ro">${it.ro}</span></div><p>${L(m[1], m[2])}</p><div class="two">${say(it.ta, 1)}${how(it.ta)}</div></div>`; };
    return shell(`<h2 class="page-t">🗣️ ${L('Sebut & berbual', 'Speak & chat')}</h2>${speakTabs('sebut')}${voiceNote()}
      <h3 class="sec">${L('4 rahsia sebutan Tamil', '4 secrets of Tamil sounds')}</h3><div class="grid2">${SEBUT.RULES.map(([i, a, b, c, d]) => `<div class="card"><h3>${i} ${L(a, b)}</h3><p>${L(c, d)}</p></div>`).join('')}</div>
      <h3 class="sec">${L('Hampir sama, maksud lain', 'Nearly the same, different meaning')}</h3><div class="pairs">${SEBUT.PAIRS.map(([t, ...ws]) => `<div class="card"><div class="tag">${t}</div>${ws.map((w) => `<div class="pr"><div><b class="ta">${w.ta}</b> <span class="ro">${w.ro}</span><small>${tr(w)}</small></div><div class="two">${say(w.ta, 1)}${how(w.ta)}</div></div>`).join('')}</div>`).join('')}</div>
      <h3 class="sec">${L('Mulut untuk vokal', 'Mouth shapes for vowels')}</h3><div class="words">${unitOf('vokal').items.map(card).join('')}</div>
      <h3 class="sec">${L('Lidah untuk konsonan', 'Tongue for consonants')}</h3><p class="fine">${L('Lukisan ringkas dari tepi. Titik kuning menunjukkan tempat lidah atau bibir bersentuhan.', 'A simple side view. The yellow dot shows where the tongue or lips touch.')}</p><div class="words">${unitOf('konsonan').items.map(card).join('')}</div>`, 'cakap');
  }
  const talkNote = () => (window.TALKS_CHECKED ? '' : `<p class="fine"><span class="chk">⚠️ ${L('Belum disahkan', 'Not yet checked')}</span> ${L('Perbualan ini belum disemak oleh penutur Tamil.', 'These conversations have not been checked by a Tamil speaker yet.')}</p>`);
  const roleName = (t, r) => L(...t.who[r]);
  function viewTalks() {
    const done = S.p.talks || {};
    return shell(`<h2 class="page-t">🗣️ ${L('Sebut & berbual', 'Speak & chat')}</h2>${speakTabs('cakap')}${voiceNote()}<p class="lead">${L('Pilih perbualan, pilih watak kamu, kemudian sebut giliran kamu kuat-kuat.', 'Choose a conversation, choose your part, then say your lines out loud.')}</p>${talkNote()}
      <div class="units">${TALKS.map((t) => `<a class="unit" href="#cakap-${t.id}" style="--uc:#6554c0"><div class="uicon">${t.icon}</div><div class="utitle">${L(t.ms, t.en)}</div><div class="umeta">${roleName(t, 'A')} + ${roleName(t, 'B')}</div><div class="umeta">${done[t.id] ? `✅ ${done[t.id]}×` : L('Belum dicuba', 'Not tried yet')}</div></a>`).join('')}</div>`, 'cakap');
  }
  function viewTalk(t) {
    if (!S.talk || S.talk.id !== t.id) S.talk = { id: t.id, role: '', i: 0, hide: false };
    const k = S.talk, top = `<div class="crumbs"><a href="#cakap">${L('Berbual', 'Conversations')}</a> › ${L(t.ms, t.en)}</div><h2 class="page-t">${t.icon} ${L(t.ms, t.en)}</h2>`;
    if (!k.role) return shell(`${top}${voiceNote()}<div class="card center"><h3>${L('Kamu mahu jadi siapa?', 'Who do you want to be?')}</h3><div class="actions-row center">${['A', 'B'].map((r) => `<button class="btn primary big" data-act="role" data-r="${r}">${DUMMY[r]} ${roleName(t, r)}</button>`).join('')}</div></div>
      <h3 class="sec">${L('Baca dan dengar dahulu', 'Read and listen first')}</h3>${talkNote()}<div class="dlg">${t.lines.map((l) => bubble(t, l)).join('')}</div>`, 'cakap');
    if (k.i >= t.lines.length) return shell(`${top}<section class="result"><h2>${L('Syabas! Kamu sudah berbual dalam bahasa Tamil! 🎉', 'Well done! You had a conversation in Tamil! 🎉')}</h2><div class="actions-row center"><button class="btn primary" data-act="role" data-r="${k.role === 'A' ? 'B' : 'A'}">🔄 ${L('Tukar watak', 'Swap parts')}</button><button class="btn" data-act="role" data-r="${k.role}">🔁 ${L('Ulang', 'Again')}</button><a class="btn" href="#cakap">🗣️ ${L('Perbualan lain', 'Other conversations')}</a></div></section>`, 'cakap');
    const l = t.lines[k.i], mine = l.who === k.role;
    return shell(`${top}<div class="progress"><i style="width:${pct(k.i, t.lines.length)}%"></i></div>
      <div class="dlg">${t.lines.slice(0, k.i).map((x) => bubble(t, x)).join('')}</div>
      <div class="qcard turn ${mine ? 'mine' : ''}" id="turn"><div class="qmeta"><span>${DUMMY[l.who]} ${mine ? L('Giliran kamu!', 'Your turn!') : roleName(t, l.who)}</span><span>${k.i + 1} / ${t.lines.length}</span></div>
        ${mine ? `<p class="lead">${L('Sebut', 'Say')}: <b>${tr(l)}</b></p>${k.hide ? `<button class="btn" data-act="tshow">👀 ${L('Tunjuk bahasa Tamil', 'Show the Tamil')}</button>` : `<div class="ask-ta ta">${l.ta}</div>${syls(l.ta)}`}` : `<div class="ask-ta ta">${l.ta}</div><div class="ask-ro">${l.ro}</div><p class="tr center">${tr(l)}</p>`}
        ${mine && k.hide ? '' : hearRow(l.ta)}${mine ? recRow(l.ta) : ''}
        <div class="actions-row center"><button class="btn primary big" data-act="tnext">${mine ? '✅ ' + L('Saya sudah sebut', 'I said it') : L('Seterusnya', 'Next') + ' ›'}</button></div></div>
      <p class="center"><button class="btn" data-act="thide" aria-pressed="${k.hide}">${k.hide ? '👀 ' + L('Tunjuk ayat saya', 'Show my lines') : '🙈 ' + L('Cabaran: sembunyikan ayat saya', 'Challenge: hide my lines')}</button></p>`, 'cakap');
  }
  const bubble = (t, l) => `<div class="${l.who.toLowerCase()}"><b>${DUMMY[l.who]} ${roleName(t, l.who)}</b> ${say(l.ta, 1)} ${how(l.ta)} <span class="ta">${l.ta}</span><div class="ro">${l.ro}</div><small>${tr(l)}</small></div>`;
  const theTalk = () => TALKS.find((t) => t.id === S.talk.id);
  function playPartner() { const t = theTalk(), l = t.lines[S.talk.i]; if (l && l.who !== S.talk.role) window.SAY.speak(l.ta); }
  function showTurn() { render(); const el = $('#turn'); if (el) el.scrollIntoView({ block: 'start' }); else scrollTo(0, 0); }
  // Apabila mikrofon dibenarkan, Claude memuat semula halaman: simpan tempat kamu berada supaya boleh sambung.
  const RES = 'tm_resume';
  function saveSpot() { try { sessionStorage.setItem(RES, JSON.stringify({ at: Date.now(), hash: location.hash, talk: S.talk })); } catch { /* */ } }
  function resume() { try { const r = JSON.parse(sessionStorage.getItem(RES)); sessionStorage.removeItem(RES); if (r && Date.now() - r.at < 90000 && S.p && /^#[\w-]+$/.test(r.hash)) { S.talk = r.talk || null; if (location.hash !== r.hash) history.replaceState(null, '', r.hash); } } catch { /* */ } }

  // ---------------- permainan, album, laporan, profil ----------------
  const viewGames = () => shell(`<h2 class="page-t">🎮 ${L('Permainan', 'Games')}</h2><p class="lead">${L('Perkataan diambil daripada langkah yang kamu pilih di halaman Utama', 'Words come from the step you chose on the Home page')}: <b>${L(LEVELS[S.p.lv - 1].ms, LEVELS[S.p.lv - 1].en)}</b>.</p>
    <div class="units">${GAMES.list.map((g) => `<a class="unit" href="#game-${g.id}" style="--uc:${g.col}"><div class="uicon">${g.icon}</div><div class="utitle">${L(g.ms, g.en)}</div><div class="umeta">${L(g.dms, g.den)}</div><div class="umeta">🏅 ${S.p.games[g.id] || 0}</div></a>`).join('')}</div>`, 'main');
  function viewGame(g) {
    return shell(`<div class="crumbs"><a href="#main">${L('Permainan', 'Games')}</a> › ${L(g.ms, g.en)}</div><div class="game-title"><h2>${g.icon} ${L(g.ms, g.en)}</h2><div class="sndsw"><button data-act="snd" class="${SFX.enabled ? 'on' : ''}" aria-label="${L('Bunyi', 'Sound')}">🔊</button><button data-act="mus" class="${SFX.music ? 'on' : ''}" aria-label="${L('Muzik', 'Music')}">🎵</button></div></div><div id="gameArea" class="game"></div>`, 'main');
  }
  function gameOver(g, score) {
    const best = S.p.games[g.id] || 0, rec = score > best;
    if (rec) S.p.games[g.id] = score;
    S.p.xp += Math.min(60, score); touchStreak(); Store.put(S.p);
    const d = document.createElement('div'); d.className = 'gover';
    d.innerHTML = `<div class="gover-c"><h2>${rec ? L('🏅 Rekod baharu!', '🏅 New record!') : L('Tamat!', 'Finished!')}</h2><p style="font-size:34px;font-weight:900;margin:0">${score}</p><p class="fine">${L('Terbaik', 'Best')}: ${Math.max(best, score)}</p><div class="actions-row center"><button class="btn primary" data-act="replay">🔁 ${L('Main lagi', 'Play again')}</button><a class="btn" href="#main">🎮 ${L('Permainan lain', 'Other games')}</a></div></div>`;
    $('#gameArea').appendChild(d);
    if (rec && score >= 30) award(1, L('Rekod permainan baharu', 'New game record'));
  }
  function viewAlbum() {
    const all = STICKERS.list, got = all.filter((x) => S.p.stickers[x.id]).length;
    return shell(`<h2 class="page-t">🐾 ${L('Album pelekat', 'Sticker album')}</h2><p class="lead">${L('Dapatkan pelekat apabila lulus latihan (80%), lulus ujian (70%), membuat rekod permainan, atau belajar setiap hari.', 'Win stickers when you pass a practice (80%), pass a test (70%), set a game record, or learn every day.')}</p>
      <div class="albumbar"><div class="ab-big">${got}<small>/${all.length}</small></div><div class="ab-track"><i style="width:${pct(got, all.length)}%"></i></div></div>
      <div class="album">${all.map((x) => STICKERS.html(x, { locked: !S.p.stickers[x.id], count: S.p.stickers[x.id] || 0 })).join('')}</div>`, 'album');
  }
  function viewReport() {
    const us = UNITS.filter((u) => prog(u.id).n), n = us.reduce((a, u) => a + prog(u.id).n, 0), c = us.reduce((a, u) => a + prog(u.id).c, 0);
    const known = Object.values(S.p.words).filter((v) => v >= 2).length, weak = us.filter((u) => pct(prog(u.id).c, prog(u.id).n) < 60);
    return shell(`<h2 class="page-t">📈 ${L('Laporan ibu bapa', 'Parent report')}</h2>
      <div class="kpis"><div class="kpi"><b>${known}</b><span>${L('item sudah dikuasai', 'items mastered')}</span></div><div class="kpi"><b>${n}</b><span>${L('soalan dijawab', 'questions answered')}</span></div><div class="kpi"><b>${pct(c, n)}%</b><span>${L('ketepatan', 'accuracy')}</span></div><div class="kpi"><b>${Object.values(S.p.talks || {}).reduce((a, x) => a + x, 0)}</b><span>${L('perbualan selesai', 'conversations finished')}</span></div><div class="kpi"><b>${S.p.streak.count} 🔥</b><span>${L('hari berturut-turut', 'day streak')}</span></div></div>
      <p class="fine">${L('Item dikira dikuasai apabila dijawab betul sekurang-kurangnya dua kali.', 'An item counts as mastered after at least two correct answers.')}</p>
      ${weak.length ? `<div class="nbox tip"><div class="nbox-t">🎯 ${L('Patut diulang kaji', 'Worth reviewing')}</div>${weak.map((u) => `<a href="#unit-${u.id}">${uname(u)}</a>`).join(' · ')}</div>` : ''}
      <div class="card"><h3>${L('Ketepatan mengikut unit', 'Accuracy by unit')}</h3>${us.length ? `<div class="bars">${us.map((u) => { const p = pct(prog(u.id).c, prog(u.id).n); return `<div class="hbar"><span>${uname(u)}</span><span class="track" style="background:#f0ebe1;padding:0;margin:0"><i style="width:${p}%;background:${p >= 80 ? '#36b37e' : p >= 60 ? '#ffab00' : '#e5484d'}"></i></span><b>${p}%</b></div>`; }).join('')}</div>` : `<p class="fine">${L('Belum ada data. Mulakan latihan!', 'No data yet. Start practising!')}</p>`}</div>
      ${S.p.tests.length ? `<div class="card"><h3>${L('Ujian', 'Tests')}</h3>${testRows()}</div>` : ''}`, 'laporan');
  }
  function viewProfile() {
    return shell(`<h2 class="page-t">👤 ${L('Profil', 'Profile')}</h2><div class="grid2"><form class="card" id="profForm"><label>${L('Nama', 'Name')}<input name="name" id="profName" value="${esc(S.p.name)}" required maxlength="40"></label>
        <label class="check"><input type="checkbox" name="sound" id="profSound" ${SFX.enabled ? 'checked' : ''}> 🔊 ${L('Bunyi kesan', 'Sound effects')}</label><label class="check"><input type="checkbox" name="music" id="profMusic" ${SFX.music ? 'checked' : ''}> 🎵 ${L('Muzik permainan', 'Game music')}</label>
        <button class="btn primary" type="submit">${L('Simpan', 'Save')}</button>
        <div class="actions-row"><a class="btn" href="#album">🐾 Album</a><a class="btn" href="#laporan">📈 ${L('Laporan', 'Report')}</a></div></form>
      <div class="card"><h3>🗣️ ${L('Suara Tamil', 'Tamil voice')}</h3>${window.SAY.source === 'claude' ? `<p>${L('Peranti ini tiada suara Tamil, jadi halaman ini menggunakan suara Claude. Bacaan Tamilnya masih percubaan dan mungkin tidak tepat.', 'This device has no Tamil voice, so this page uses a Claude voice. Its Tamil is on trial and may not be accurate.')} ${say('வணக்கம்')}</p>` : window.SAY.ok ? `<p>✅ ${L('Peranti ini boleh membaca bahasa Tamil.', 'This device can read Tamil aloud.')} ${say('வணக்கம்')}</p>` : `<p>${L('Peranti ini belum ada suara Tamil, jadi butang 🔊 tidak berbunyi. Pada kebanyakan telefon Android: buka Tetapan, cari “teks ke pertuturan”, kemudian pasang data suara Tamil. Selepas itu buka semula halaman ini.', 'This device has no Tamil voice yet, so the 🔊 buttons stay silent. On most Android phones: open Settings, search for “text-to-speech”, then install the Tamil voice data. After that, reopen this page.')}</p>`}
        <h3>💾 ${L('Simpanan', 'Storage')}</h3><p class="fine">${L('Kemajuan disimpan pada peranti dan pelayar ini sahaja.', 'Progress is saved in this browser on this device only.')}</p>
        <div class="actions-row"><button class="btn" data-act="logout">🚪 ${L('Tukar murid', 'Switch pupil')}</button><button class="btn danger" data-act="del">🗑️ ${L('Padam profil', 'Delete profile')}</button></div></div></div>
      <div class="card"><h3>📖 ${L('Cara membaca ejaan rumi', 'How to read the spelling')}</h3><ul class="sources"><li><b>aa, ii, uu, ee, oo</b>: ${L('bunyi panjang. <b>ee</b> ialah “e” panjang, bukan “i”.', 'long sounds. <b>ee</b> is a long “ay”, <b>oo</b> a long “oh”.')}</li><li><b>th, dh</b>: ${L('lidah menyentuh gigi depan.', 'tongue touches the front teeth.')}</li><li><b>zh</b>: ${L('huruf ழ, lidah digulung ke belakang.', 'the letter ழ, with the tongue curled back.')}</li><li><b>ng</b>: ${L('biasanya disebut “ngg”, seperti “mangga”.', 'usually said as in “finger”.')}</li></ul></div>`, 'profil');
  }

  // ---------------- laluan ----------------
  let stopGame = null;
  function render() {
    if (stopGame) { stopGame(); stopGame = null; } SFX.stopMusic();
    const app = $('#app');
    if (!S.p) { app.innerHTML = viewLogin(); return; }
    const [page, arg] = (location.hash.slice(1) || 'utama').split('-'), u = unitOf(arg);
    if (u && page !== 'game') S.p.lv = u.lv;
    const g = page === 'game' && GAMES.list.find((x) => x.id === arg);
    const V = { main: viewGames, kamus: viewDict, ujian: viewTest, album: viewAlbum, laporan: viewReport, profil: viewProfile, sebut: viewSounds, cakap: () => { const t = TALKS.find((x) => x.id === arg); return t ? viewTalk(t) : viewTalks(); } };
    app.innerHTML = g ? viewGame(g) : u && { unit: viewUnit, kad: viewCards, latih: viewPractice, tulis: viewWrite }[page] ? { unit: viewUnit, kad: viewCards, latih: viewPractice, tulis: viewWrite }[page](u) : (V[page] || viewHome)();
    if (g) { stopGame = GAMES.start(g.id, $('#gameArea'), { lv: S.p.lv, showRo: S.p.showRo, tr, say, over: (n) => gameOver(g, n) }); SFX.startMusic(); }
    if (page === 'tulis' && u && u.kind === 'letter') stopGame = GAMES.trace($('#traceArea'), u.items, { tr, say });
    const on = $('.tt.on'); if (on) on.parentNode.scrollLeft = on.offsetLeft - 20;
  }
  const keep = () => { const y = scrollY; render(); scrollTo(0, y); };
  function autoHear(q) { if (q && q.kind === 'hear' && !given(q)) setTimeout(() => window.SAY.speak(q.it.ta), 350); }

  window.addEventListener('hashchange', () => {
    window.SAY.stop(); REC.clear(); document.querySelectorAll('.how-m').forEach((x) => x.remove()); S.talk = null;
    const [page, arg] = location.hash.slice(1).split('-');
    if (page === 'latih' && S.p) { startPractice(unitOf(arg) || UNITS[0]); autoHear(S.session.qs[0]); }
    if (page !== 'ujian' && S.test && S.test.done) S.test = null;
    S.card = null; render(); scrollTo(0, 0);
  });
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-say]'); if (!b) return;
    e.preventDefault(); e.stopPropagation();
    const r = window.SAY.speak(b.dataset.say, b.dataset.sl || 'ta', +b.dataset.rate || undefined);
    if (!r) toast(L('🔇 Peranti ini tiada suara Tamil. Lihat cara memasangnya di Profil.', '🔇 This device has no Tamil voice. See Profile for how to add one.'));
    else r.then((ok) => { if (!ok) toast(L('🔇 Suara tidak dapat dimainkan sekarang. Cuba sebentar lagi.', '🔇 The voice could not play just now. Try again in a moment.')); });
  }, true);
  const curQ = () => (location.hash.startsWith('#ujian') ? S.test && S.test.qs[S.test.i] : S.session && S.session.qs[S.session.i]);
  function answered() { // selepas jawapan latihan
    const q = curQ(), ok = right(q); ok ? SFX.correct() : SFX.wrong(); keep();
    $('.feedback').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
  const ACT = {
    how: (b) => openHow(b.dataset.t),
    rec: async (b) => {
      window.SAY.stop(); saveSpot(); b.disabled = true;
      const why = await REC.start(reRec);
      if (why === 'denied') toast(L('🎙️ Mikrofon tidak dibenarkan di sini. Kamu masih boleh berlatih tanpanya.', '🎙️ The microphone is not allowed here. You can still practise without it.'));
      if (why === 'none') toast(L('🎙️ Tiada mikrofon ditemui.', '🎙️ No microphone was found.'));
      if (why !== 'cancelled') reRec();
    },
    recstop: () => REC.stop(),
    compare: async (b) => { const ta = b.closest('.recbox').dataset.ta; if (window.SAY.source) await window.SAY.speak(ta); if (REC.has) await REC.play(); },
    role: (b) => { REC.clear(); S.talk = { id: S.talk.id, role: b.dataset.r, i: 0, hide: false }; showTurn(); playPartner(); },
    thide: () => { REC.clear(); S.talk.hide = !S.talk.hide; showTurn(); },
    tshow: () => { S.talk.hide = false; showTurn(); S.talk.hide = true; },
    tnext: () => {
      REC.clear(); window.SAY.stop(); const t = theTalk(); S.talk.i++;
      if (S.talk.i === t.lines.length) {
        const d = (S.p.talks = S.p.talks || {}), first = !d[t.id]; d[t.id] = (d[t.id] || 0) + 1; S.p.xp += 20; touchStreak(); Store.put(S.p); confetti();
        if (first) award(1, L('Selesai satu perbualan', 'Finished a conversation'));
      } else SFX.click();
      showTurn(); playPartner();
    },
    lang: (b) => { window.setLang(b.dataset.l); document.title = `${NAME} — ${L('Belajar Bahasa Tamil', 'Learn Tamil')}`; keep(); },
    atab: (b) => { S.tab = b.dataset.t; render(); },
    switch: (b) => { const p = Store.get(b.dataset.id); if (p) { S.p = p; Store.put(p); go('utama'); } },
    lv: (b) => { S.p.lv = +b.dataset.lv; Store.put(S.p); keep(); },
    opt: (b) => { S.p[b.dataset.k] = !S.p[b.dataset.k]; Store.put(S.p); keep(); },
    peek: (b) => { const d = document.createElement('div'); d.className = 'tr'; d.innerHTML = b.dataset.t; b.replaceWith(d); },
    flip: () => { S.card.back = !S.card.back; SFX.flip(); keep(); },
    cprev: () => { S.card.i--; S.card.back = false; keep(); },
    cnext: () => { const c = S.card; if (c.i < c.list.length - 1) { c.i++; c.back = false; } else S.card = null; keep(); },
    pick: (b) => { const q = curQ(); if (given(q)) return; q.pick = +b.dataset.i; answered(); },
    tile: (b) => { const q = curQ(); q.used.push(+b.dataset.i); SFX.click(); if (given(q) && !location.hash.startsWith('#ujian')) answered(); else keep(); },
    untile: (b) => { curQ().used.splice(+b.dataset.i, 1); keep(); },
    next: () => { const s = S.session; if (s.i < s.qs.length - 1) { s.i++; autoHear(s.qs[s.i]); } else finishPractice(); render(); scrollTo(0, 0); },
    again: () => { startPractice(unitOf(S.session.id)); autoHear(S.session.qs[0]); render(); scrollTo(0, 0); },
    tpick: (b) => { curQ().pick = +b.dataset.i; SFX.click(); keep(); },
    goto: (b) => { S.test.i = +b.dataset.i; autoHear(curQ()); keep(); },
    submit: submitTest,
    newtest: () => { S.test = null; render(); scrollTo(0, 0); },
    replay: () => render(),
    snd: (b) => { SFX.enabled = !SFX.enabled; b.classList.toggle('on', SFX.enabled); if (!SFX.enabled) SFX.stopMusic(); },
    mus: (b) => { SFX.music = !SFX.music; b.classList.toggle('on', SFX.music); SFX.music ? SFX.startMusic() : SFX.stopMusic(); },
    stksnd: (b) => { STICKERS.sound(b.dataset.id); b.classList.remove('wiggle'); void b.offsetWidth; b.classList.add('wiggle'); },
    logout: () => { S.p = null; S.test = null; S.session = null; Store.leave(); go('utama'); },
    del: async () => { if (await ask(L(`Padam <b>${esc(S.p.name)}</b> dan semua kemajuannya?`, `Delete <b>${esc(S.p.name)}</b> and all progress?`), L('Padam', 'Delete'))) { Store.remove(S.p.id); S.p = null; S.test = null; S.session = null; go('utama'); } },
  };
  document.addEventListener('click', (e) => { const b = e.target.closest('[data-act]'); if (!b) return; if (b.tagName === 'A') e.preventDefault(); ACT[b.dataset.act](b); });
  document.addEventListener('submit', (e) => {
    e.preventDefault(); const f = e.target;
    if (f.id === 'guestForm') { const name = f.elements.name.value.trim(); if (!name) return; S.p = newProfile(name); Store.put(S.p); go('utama'); scrollTo(0, 0); }
    if (f.id === 'testForm') { const lv = +f.elements.lv.value, items = UNITS.filter((u) => !lv || u.lv === lv).flatMap((u) => u.items); S.test = { lv, i: 0, done: false, qs: pickItems(items, +f.elements.n.value).map(makeQ) }; autoHear(S.test.qs[0]); render(); scrollTo(0, 0); }
    if (f.id === 'profForm') { S.p.name = f.elements.name.value.trim() || S.p.name; SFX.enabled = f.elements.sound.checked; SFX.music = f.elements.music.checked; Store.put(S.p); render(); toast(L('✅ Disimpan', '✅ Saved')); }
  });
  document.addEventListener('input', (e) => { if (e.target.id === 'kq') { S.q = e.target.value; $('#dictList').innerHTML = dictList(); } });
  window.addEventListener('tamilvoice', () => { if (/^#(profil|sebut|cakap|kamus)/.test(location.hash) && !REC.live && document.activeElement.id !== 'kq') keep(); });
  // Perkataan panjang dikecilkan supaya muat tanpa terputus di tengah
  function fitAll() {
    document.querySelectorAll('.fit:not([data-ok])').forEach((el) => {
      if (!el.clientWidth) return;
      let px = parseFloat(getComputedStyle(el).fontSize);
      while (el.scrollWidth > el.clientWidth && px > 9) { px -= 1; el.style.fontSize = px + 'px'; }
      el.dataset.ok = 1;
    });
  }
  const refit = () => { document.querySelectorAll('.fit').forEach((el) => { el.style.fontSize = ''; delete el.dataset.ok; }); fitAll(); };
  new MutationObserver(fitAll).observe($('#app'), { childList: true, subtree: true });
  document.fonts.addEventListener('loadingdone', refit);
  window.addEventListener('resize', refit);
  document.title = `${NAME} — ${L('Belajar Bahasa Tamil', 'Learn Tamil')}`;
  resume(); render();
})();
