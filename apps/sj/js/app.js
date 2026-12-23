/* SejarahMagik: aplikasi utama (penghala, profil, latihan, ujian, cetak, laporan, sijil).
   Reka bentuk dan ciri mengikut MateMagik. Kandungan berada dalam js/t4.js, t5.js dan t6.js. */
(function () {
  const ENG = window.ENGINE, R = ENG.R, YEARS = ENG.years, Y0 = YEARS[0], Y1 = YEARS[YEARS.length - 1];
  const C = window.CURRICULUM;
  const CFG = window.SJ_CONFIG || {}, APP = CFG.appName || 'SejarahMagik', SUBJ = CFG.subject || 'Sejarah';
  const LG = window.LANG, L = LG.L;
  const Sync = window.Sync;
  const $ = (s, el = document) => el.querySelector(s);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const math = (s) => String(s);
  const LET = 'ABCD';
  const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
  const fmtDate = (ms) => new Date(ms).toLocaleDateString(L('ms-MY', 'en-GB'), { day: 'numeric', month: 'short', year: 'numeric' });
  const fmtDur = (s) => `${Math.floor(s / 60)} min ${s % 60} saat`;
  const pct = (c, n) => (n ? Math.round((c / n) * 100) : 0);
  const unitOf = (t, id) => C[t] && C[t].units.find((u) => u.id === id);

  // ---------------- storage ----------------
  const Store = {
    key: (id) => 'sj_p_' + String(id).toLowerCase(),
    list() { try { return JSON.parse(localStorage.getItem('sj_list') || '[]'); } catch { return []; } },
    get(e) { try { return JSON.parse(localStorage.getItem(this.key(e))); } catch { return null; } },
    put(p) {
      p.updatedAt = Date.now();
      try {
        localStorage.setItem(this.key(p.id), JSON.stringify(p));
        const l = this.list().filter((x) => x !== p.id); l.unshift(p.id);
        localStorage.setItem('sj_list', JSON.stringify(l.slice(0, 12)));
        localStorage.setItem('sj_current', p.id);
      } catch (e) { toast('⚠️ Storan penuh atau disekat — muat turun sandaran di Profil.'); }
      Sync && Sync.push(p);
    },
    current() { try { return localStorage.getItem('sj_current'); } catch { return null; } },
    clearCurrent() { try { localStorage.removeItem('sj_current'); } catch { /* */ } },
    remove(id) { try { localStorage.removeItem(this.key(id)); localStorage.setItem('sj_list', JSON.stringify(this.list().filter((x) => x !== id))); if (localStorage.getItem('sj_current') === id) localStorage.removeItem('sj_current'); } catch { /* */ } },
    findByNameDob(name, dob) { return this.list().map((id) => this.get(id)).find((p) => p && p.dob === dob && normName(p.name) === normName(name)) || null; },
  };
  const normName = (n) => String(n || '').trim().toLowerCase().replace(/\s+/g, ' ');
  const newId = () => { const a = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; const r = (n) => Array.from({ length: n }, () => a[Math.floor(Math.random() * a.length)]).join(''); return `SJ-${r(4)}-${r(4)}-${r(4)}`; };
  // Malaysian schools: Tahun 1 in the calendar year the child turns 7.
  const ageThisYear = (dob) => new Date().getFullYear() - +String(dob).slice(0, 4);
  const tahunFromDob = (dob) => Math.min(Y1, Math.max(Y0, ageThisYear(dob) - 6));
  const syncTahun = (p) => { if (p && p.dob && p.tahunAuto !== false) p.tahun = tahunFromDob(p.dob); return p; };
  const newProfile = (name, dob, tahun, auto = true) => ({ id: newId(), name, dob, tahunAuto: auto, tahun: +tahun, createdAt: Date.now(), updatedAt: Date.now(), xp: 0, streak: { last: '', count: 0 }, units: {}, tests: [], games: {}, sound: true });

  const S = { p: null, session: null, test: null, deferredInstall: null, navFresh: true };

  // ---------------- helpers ----------------
  function toast(msg) { const t = $('#toast'); t.innerHTML = msg; t.classList.add('show'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 2600); }
  function go(h) { location.hash = h; }
  function ask(msg, yes, no) {
    return new Promise((res) => {
      const d = document.createElement('div'); d.className = 'gover modal';
      d.innerHTML = `<div class="gover-c"><p style="font-weight:800;font-size:18px">${msg}</p><div class="actions-row center"><button class="btn primary" data-y>${yes || 'Ya'}</button><button class="btn" data-n>${no || 'Batal'}</button></div></div>`;
      document.body.appendChild(d);
      d.querySelector('[data-y]').onclick = () => { d.remove(); res(true); };
      d.querySelector('[data-n]').onclick = () => { d.remove(); res(false); };
    });
  }
    // friendly date-of-birth picker: Day / Month / Year dropdowns (year shows the school Year)
  const MONTHS = () => ['Januari', 'Februari', 'Mac', 'April', 'Mei', 'Jun', 'Julai', 'Ogos', 'September', 'Oktober', 'November', 'Disember'];
  function dobPicker(val, detect = true) {
    const [y, m, d] = (val || '').split('-').map(Number), Y = new Date().getFullYear();
    const years = []; for (let yy = Y - 6; yy >= Y - 15; yy--) years.push(yy);
    const tLabel = (yy) => { const age = Y - yy; return age < 7 ? 'pra' : age > 12 ? 'SM' : `T${age - 6}`; };
    return `<fieldset class="dob"><legend>🎂 Tarikh lahir</legend>
      <div class="dob-row">
        <label><span>Hari</span><select data-dob="d" required><option value="">--</option>${Array.from({ length: 31 }, (_, i) => `<option ${d === i + 1 ? 'selected' : ''}>${i + 1}</option>`).join('')}</select></label>
        <label><span>Bulan</span><select data-dob="m" required><option value="">--</option>${MONTHS().map((mn, i) => `<option value="${i + 1}" ${m === i + 1 ? 'selected' : ''}>${mn}</option>`).join('')}</select></label>
        <label><span>Tahun lahir</span><select data-dob="y" required><option value="">--</option>${years.map((yy) => `<option value="${yy}" ${y === yy ? 'selected' : ''}>${yy} (${tLabel(yy)})</option>`).join('')}</select></label>
      </div><input type="hidden" name="dob" value="${esc(val || '')}" ${detect ? 'id="dobIn"' : ''}></fieldset>`;
  }
  document.addEventListener('change', (e) => {
    const sel = e.target.closest('[data-dob]'); if (!sel) return;
    const fs = sel.closest('.dob'), g = (k) => +fs.querySelector(`[data-dob="${k}"]`).value;
    const y = g('y'), m = g('m'); let d = g('d');
    if (y && m && d) {
      const maxD = new Date(y, m, 0).getDate();
      if (d > maxD) { d = maxD; fs.querySelector('[data-dob="d"]').value = String(d); }
      const hid = fs.querySelector('input[name=dob]'); hid.value = `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      hid.dispatchEvent(new Event('input', { bubbles: true }));
    }
  });
  function askPassword(msg) {
    return new Promise((res) => {
      const d = document.createElement('div'); d.className = 'gover modal';
      d.innerHTML = `<form class="gover-c" autocomplete="off"><p style="font-weight:800;font-size:17px">${msg}</p><label>Kata laluan<input type="password" name="pw" required minlength="6" autocomplete="current-password"></label><label class="check"><input type="checkbox" name="sure" required> Saya faham, data tidak boleh dipulihkan.</label><div class="actions-row center"><button class="btn danger" type="submit">Padam selama-lamanya</button><button class="btn" type="button" data-n>Batal</button></div></form>`;
      document.body.appendChild(d);
      const f = d.querySelector('form'); f.pw.focus();
      f.onsubmit = (e) => { e.preventDefault(); e.stopPropagation(); const v = f.pw.value; d.remove(); res(v); };
      d.querySelector('[data-n]').onclick = () => { d.remove(); res(null); };
    });
  }
  if (window.MOMO) MOMO.pasang({ murid: () => S.p, simpan: (p) => Store.put(p), betul: (ok) => beep(ok), raikan: () => confetti() });
  function beep(ok) { if (window.SFX) ok ? SFX.correct() : SFX.wrong(); }
  function confetti() {
    const box = document.createElement('div'); box.className = 'confetti';
    const em = ['🎉', '⭐', '✨', '🌟', '🎊'];
    for (let i = 0; i < 28; i++) { const s = document.createElement('span'); s.textContent = em[i % em.length]; s.style.left = Math.random() * 100 + 'vw'; s.style.animationDelay = Math.random() * 0.6 + 's'; s.style.fontSize = 18 + Math.random() * 18 + 'px'; box.appendChild(s); }
    document.body.appendChild(box); setTimeout(() => box.remove(), 3200);
  }
  function touchStreak() {
    const p = S.p, d = today();
    if (p.streak.last === d) return;
    const y = new Date(Date.now() - 864e5); const ys = `${y.getFullYear()}-${String(y.getMonth() + 1).padStart(2, '0')}-${String(y.getDate()).padStart(2, '0')}`;
    p.streak.count = p.streak.last === ys ? p.streak.count + 1 : 1;
    p.streak.last = d;
    setTimeout(() => award(p.streak.count >= 7 ? 2 : p.streak.count >= 3 ? 1 : 0, `Hadiah harian — 🔥 ${p.streak.count} hari berturut-turut`), 0);
  }
  const level = (xp) => Math.floor(Math.sqrt(xp / 50)) + 1;

  // ---------------- sticker rewards ----------------
  const revealQ = [];
  function award(luck, reason) {
    if (!S.p || !window.STICKERS) return;
    const st = STICKERS.pick(luck);
    S.p.stickers = S.p.stickers || {};
    const n = (S.p.stickers[st.id] || 0) + 1; S.p.stickers[st.id] = n;
    Store.put(S.p);
    revealQ.push({ st, n, reason }); if (revealQ.length === 1) setTimeout(showReveal, 650);
  }
  function showReveal() {
    const item = revealQ[0]; if (!item) return;
    const { st, n, reason } = item, have = Object.keys(S.p.stickers || {}).length;
    const d = document.createElement('div'); d.className = 'gover modal reveal';
    d.innerHTML = `<div class="gover-c reveal-c r${st.r}">
      <div class="reveal-t">${n === 1 ? '🎁 Pelekat baharu!' : `🎁 Dapat lagi! ×${n}`}</div>
      <div class="fine">${esc(reason)}</div>
      <div class="pack"><div class="pack-in">${STICKERS.html(st, { big: true })}</div></div>
      <div class="fine">Ketik pelekat untuk dengar bunyinya! · 🐾 ${have}/${STICKERS.list.length}</div>
      <div class="actions-row center"><button class="btn primary" data-r="ok">Yeay! 🎉</button><button class="btn" data-r="album">🐾 Album</button></div></div>`;
    document.body.appendChild(d);
    window.SFX && SFX.win(); setTimeout(() => STICKERS.sound(st.id), 650);
    if (st.r >= 3 || n === 1) confetti();
    const close = (toAlbum) => { d.remove(); revealQ.shift(); if (toAlbum) go('#/album'); if (revealQ.length) setTimeout(showReveal, 300); };
    d.querySelector('[data-r=ok]').onclick = () => close(false);
    d.querySelector('[data-r=album]').onclick = () => close(true);
  }

  // ---------------- answers: objective & subjective ----------------
  const checkAns = (q, v) => ENG.check(q, v);
  const isRight = (q, pick) => (pick === undefined || pick === null || pick === '' ? false : q.subj ? checkAns(q, pick) : q.choices[pick] === q.answer);
  const shownPick = (q, pick) => (pick === undefined || pick === null || pick === '' ? '—' : q.subj ? esc(pick) : math(q.choices[pick]));
  const marksOf = () => 1;
  function subjAffix(q) {
    const y = /^\d{3,4}$/.test(q.answer), w = q.answer.split(' ').length;
    return { pre: '', suf: '', numeric: y, hint: y ? 'Tulis tahun, contoh: 1957' : /^\d+$/.test(q.answer) ? 'Tulis nombor' : `Tulis jawapan (${w} perkataan)` };
  }

  // ---------------- question generation ----------------
  function genSet(t, unitIds, n, kbatShare = 0.2, subj = false, used = new Set()) { return ENG.build(t, unitIds, n, { subj, kbatShare, used }); }
  // test code: <tahun>-<n>-<K|B><O|S|C>-<seed>   K = with KBAT, B = without; O objective, S subjective, C mixed (A + B)
  function makeCode(t, n, kbat, kind = 'O') { const a = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; let s = ''; for (let i = 0; i < 5; i++) s += a[Math.floor(Math.random() * a.length)]; return `${t}-${n}-${kbat ? 'K' : 'B'}${kind === 'O' ? '' : kind}-${s}`; }
  function parseCode(code) {
    const m = String(code).trim().toUpperCase().match(new RegExp(`^([${YEARS.join('')}])-(\\d{1,2})-([KB])([OSC])?-([A-Z0-9]{3,8})$`));
    if (!m) return null; const n = +m[2]; if (n < 5 || n > 40) return null;
    return { t: +m[1], n, kbat: m[3] === 'K', kind: m[4] || 'O', code: m[0] };
  }
  function genTest(code, unitIds) {
    const c = parseCode(code); if (!c) return null;
    const ids = unitIds || C[c.t].units.filter((u) => u.id !== 'kbat').map((u) => u.id);
    R.seed(c.code + '|' + ids.join(','));
    const ks = c.kbat ? 0.2 : 0;
    let qs;
    if (c.kind === 'C') { const used = new Set(), nA = Math.ceil(c.n * 0.6); qs = [...R.shuffle(genSet(c.t, ids, nA, ks, false, used)), ...R.shuffle(genSet(c.t, ids, c.n - nA, 0, true, used))]; }
    else qs = R.shuffle(genSet(c.t, ids, c.n, ks, c.kind === 'S'));
    R.seed(null);
    return { ...c, n: qs.length, qs };
  }
  const kindLabel = (k) => ({ O: 'Objektif', S: 'Subjektif', C: 'Campuran (A + B)' }[k]);

  // ---------------- layout ----------------
  const langSwitch = () => `<div class="langsw" role="group" aria-label="Bahasa / Language" data-raw>${[['ms', 'BM', 'Bahasa Melayu'], ['en', 'EN', 'English']].map(([k, l, n]) => `<button type="button" data-act="lang" data-l="${k}" aria-label="${n}" title="${n}" aria-pressed="${LG.en === (k === 'en')}">${l}</button>`).join('')}</div>`;
  function shell(inner, active = '') {
    const p = S.p;
    const nav = [['#/', '🏠', 'Utama'], ['#/main', '🎮', 'Main'], ['#/kamus', '📚', 'Kamus'], ['#/album', '🐾', 'Album'], ['#/ujian', '📝', 'Ujian'], ['#/cetak', '🖨️', 'Cetak'], ['#/laporan', '📈', 'Laporan'], ['#/profil', '👤', 'Profil']];
    const navB = nav.filter((n) => n[0] !== '#/cetak');
    return `
    <header class="top">
      <a class="brand" href="#/"><span class="logo">🏛️</span><span>${esc(APP)}</span></a>
      <nav class="topnav">${nav.map(([h, i, l]) => `<a href="${h}" class="${active === h ? 'on' : ''}">${i} <span>${l}</span></a>`).join('')}</nav>
      <div class="stats">
        ${langSwitch()}
        <span class="pill" title="XP">⭐ ${p.xp}</span>
        <span class="pill" title="Hari berturut-turut">🔥 ${p.streak.count || 0}</span>
        ${S.deferredInstall ? `<button class="pill install" data-act="install">⬇ Pasang app</button>` : ''}
      </div>
    </header>
    <main class="wrap">${inner}</main>
    <nav class="bottomnav">${navB.map(([h, i, l]) => `<a href="${h}" class="${active === h ? 'on' : ''}"><b>${i}</b>${l}</a>`).join('')}</nav>`;
  }
  const tahunTabs = (t, base) => `<div class="tahun-tabs">${YEARS.map((k) => `<a href="${base}${k}" class="tt c${k} ${k === t ? 'on' : ''}">Tahun ${k}</a>`).join('')}</div>`;
  function unitProg(t, id) { const u = S.p.units[`${t}-${id}`]; return u ? { n: u.n, c: u.c, best: u.best || 0, pct: pct(u.c, u.n) } : { n: 0, c: 0, best: 0, pct: 0 }; }
  const stars = (best) => (best >= 90 ? '⭐⭐⭐' : best >= 70 ? '⭐⭐☆' : best >= 40 ? '⭐☆☆' : '☆☆☆');
  const T = (t) => `Tahun ${t}`;

  // ---------------- views ----------------
  function viewLogin() {
    const known = Store.list().map((e) => Store.get(e)).filter((p) => p && !p.owner);
    const tab = S.loginTab || (Sync.enabled ? 'masuk' : 'tetamu');
    const offline = Sync.enabled ? '' : '<div class="notice">☁️ <b>Log masuk awan belum disambungkan.</b> Akaun e-mel belum boleh digunakan pada laman ini. Sila pilih tab <b>Tetamu</b> untuk mula belajar. Kemajuan disimpan pada peranti ini.</div>';
    const dis = Sync.enabled ? '' : 'disabled';
    return `<div class="login">
      <div class="login-card">
        ${langSwitch()}
        <div class="hero-mark">🏛️</div>
        <h1>${esc(APP)}</h1>
        <p class="sub">Nota · Latihan · Ujian Rawak · KBAT · Permainan<br>${SUBJ} KSSR Tahun ${Y0} – ${Y1}</p>
        <div class="authtabs">${[['masuk', '🔑 ' + 'Log Masuk'], ['daftar', '✨ ' + 'Daftar'], ['tetamu', '👤 ' + 'Tetamu']].map(([k, l]) => `<button data-act="atab" data-t="${k}" class="${tab === k ? 'on' : ''}">${l}</button>`).join('')}</div>
        ${tab === 'masuk' ? `${offline}<form id="signinForm" autocomplete="on">
          <label>E-mel ibu bapa / murid<input type="email" name="email" required autocomplete="email" placeholder="nama@gmail.com"></label>
          <label>Kata laluan<input type="password" name="pw" required minlength="6" autocomplete="current-password"></label>
          <button class="btn big primary" type="submit" ${dis}>Log Masuk ☁️</button>
          <p class="fine"><a href="#" data-act="forgot">Lupa kata laluan?</a> · Belum ada akaun? <a href="#" data-act="atab" data-t="daftar">Daftar</a></p>
          <div id="authErr" class="err"></div></form>`
        : tab === 'daftar' ? `${offline}<form id="signupForm" autocomplete="on">
          ${S.upgrade ? `<div class="tahun-detect">☁️ Kemajuan tetamu anda akan dipindahkan ke akaun baharu.</div>` : ''}
          <div class="formsec">1 · Akaun ibu bapa</div>
          <label>E-mel<input type="email" name="email" required autocomplete="email" placeholder="nama@gmail.com"></label>
          <label>Kata laluan (sekurang-kurangnya 6 aksara)<input type="password" name="pw" required minlength="6" autocomplete="new-password"></label>
          <label>Ulang kata laluan<input type="password" name="pw2" required minlength="6" autocomplete="new-password"></label>
          ${S.upgrade ? '' : `<div class="formsec">2 · Maklumat murid</div>
          <label>Nama murid<input name="name" required maxlength="40" placeholder="cth: Aisyah binti Amirul"></label>
          ${dobPicker('')}
          <div class="tahun-detect" id="tahunDetect"></div>
          <label>Tahun<select name="tahun"><option value="auto">Automatik (ikut umur)</option>${YEARS.map((t) => `<option value="${t}">${T(t)}</option>`).join('')}</select></label>`}
          <button class="btn big primary" type="submit" ${dis}>Daftar & Mula Belajar ✨</button>
          <p class="fine">Anak lain boleh ditambah kemudian. Kemajuan boleh dibuka pada peranti lain.</p>
          <div id="authErr" class="err"></div></form>`
        : `<form id="loginForm" autocomplete="off">
          <label>Nama murid<input name="name" required maxlength="40" placeholder="cth: Aisyah binti Amirul"></label>
          ${dobPicker('')}
          <div class="tahun-detect" id="tahunDetect"></div>
          <label>Tahun<select name="tahun"><option value="auto">Automatik (ikut umur)</option>${YEARS.map((t) => `<option value="${t}">${T(t)}</option>`).join('')}</select></label>
          <button class="btn big primary" type="submit">Main sebagai Tetamu 🚀</button>
          <p class="fine">Tetamu: kemajuan disimpan dalam peranti ini sahaja.${Sync.enabled ? ' ' + 'Daftar akaun untuk menyimpannya di awan.' : ''}</p>
          <div id="loginErr" class="err"></div>
        </form>
        ${known.length ? `<div class="known"><div class="fine">Tetamu pada peranti ini:</div>${known.map((k) => `<button class="chip" data-act="switch" data-id="${esc(k.id)}">👤 ${esc(k.name)} · T${syncTahun(k).tahun}</button>`).join('')}</div>` : ''}`}
      </div></div>`;
  }

  async function loadChildren() {
    const uid = Sync.user && Sync.user.uid; if (!uid) return [];
    const local = Store.list().map((id) => Store.get(id)).filter((p) => p && p.owner === uid);
    let remote = [];
    try { remote = await Sync.listProfiles(); } catch (e) { toast('⚠️ ' + esc(e.message)); }
    const map = new Map(); local.forEach((p) => map.set(p.id, p)); remote.forEach((r) => map.set(r.id, Sync.merge(map.get(r.id), r)));
    return [...map.values()].map(syncTahun).sort((a, b) => String(a.name).localeCompare(b.name));
  }
  function viewChildren() {
    const kids = S.kids || [];
    return `<div class="login"><div class="login-card wide">
      <div class="hero-mark">👨‍👩‍👧</div>
      <h1>Pilih Murid</h1>
      <p class="sub">☁️ ${esc(Sync.user ? Sync.user.email : '')}</p>
      ${S.kidsLoading ? `<p class="fine">Memuatkan…</p>` : kids.length ? `<div class="kids">${kids.map((k) => `<button class="kid" data-act="pickkid" data-id="${esc(k.id)}"><b>${esc(k.name)}</b><span>${T(k.tahun)} · ⭐ ${k.xp || 0}</span></button>`).join('')}</div>` : `<p class="fine">Belum ada murid dalam akaun ini. Tambah anak anda di bawah.</p>`}
      <details class="linkbox" ${kids.length ? '' : 'open'}><summary>➕ Tambah anak / murid</summary>
        <form id="childForm" autocomplete="off">
          <label>Nama murid<input name="name" required maxlength="40"></label>
          ${dobPicker('')}
          <div class="tahun-detect" id="tahunDetect"></div>
          <label>Tahun<select name="tahun"><option value="auto">Automatik (ikut umur)</option>${YEARS.map((t) => `<option value="${t}">${T(t)}</option>`).join('')}</select></label>
          <button class="btn primary" type="submit">Tambah</button><div id="childErr" class="err"></div>
        </form></details>
      <div class="actions-row center"><button class="btn ghost" data-act="logout">🚪 Log keluar</button></div>
    </div></div>`;
  }
  async function openChildren() {
    S.p = null; Store.clearCurrent(); S.kidsLoading = true; S.kids = [];
    go('#/anak'); render();
    S.kids = await loadChildren(); S.kidsLoading = false;
    if (location.hash === '#/anak') render();
  }

  function viewHome(t) {
    t = t || S.p.tahun;
    const units = C[t].units;
    const done = units.filter((u) => unitProg(t, u.id).n > 0).length;
    const lastTest = S.p.tests.find((x) => x.t === t);
    const h = new Date().getHours();
    const greet = h < 12 ? 'Selamat pagi' : h < 19 ? 'Selamat petang' : 'Selamat malam';
    return shell(`
      <section class="hello">
        <div><h2>${greet}, ${esc(S.p.name || 'kawan')}! 👋</h2>
        <p>Tahap ${level(S.p.xp)} · ${done}/${units.length} topik Tahun ${t} sudah dicuba${lastTest ? ` · Ujian terakhir: <b>${pct(lastTest.score, lastTest.n)}%</b>` : ''}</p></div>
        <div class="hello-actions">
          <a class="btn primary" href="#/ujian?t=${t}">📝 Ujian Rawak</a>
          <a class="btn dark" href="#/latihan/${t}/kbat">🧠 Cabaran KBAT</a>
          <a class="btn game-btn" href="#/main?t=${t}">🎮 Jom Main!</a>
          <a class="btn" href="#/animasi?t=${t}">🎬 Animasi</a>
          <a class="btn album-btn" href="#/album">🐾 ${Object.keys(S.p.stickers || {}).length}/${STICKERS.list.length}</a>
        </div>
      </section>
      ${(() => { const st = certStatus(t); return `<a class="certstrip ${st.cert ? 'earned' : ''}" href="#/sijil"><span>${st.cert ? '🎓' : '🏁'}</span><div><b>${st.cert ? `Sijil Tahun ${t} diperoleh!` : `Menuju Sijil Tamat Tahun ${t}`}</b><div class="ubar"><i style="width:${st.cert ? 100 : Math.round(((st.passed + (st.testOk ? 1 : 0)) / (st.total + 1)) * 100)}%"></i></div><small>${st.cert ? 'Ketik untuk lihat & cetak' : `${st.passed}/${st.total} topik ≥ ${CERT_PASS}% · ujian ${st.testOk ? '✅' : '⬜'}`}</small></div></a>`; })()}
      ${tahunTabs(t, '#/tahun/')}
      <section class="units">
        ${units.map((u) => { const pr = unitProg(t, u.id); return `
          <a class="unit ${u.id === 'kbat' ? 'unit-kbat' : ''}" href="#/unit/${t}/${u.id}" style="--uc:${u.color}">
            <span class="uicon">${u.icon}</span>
            <span class="utitle">${u.title}</span>
            <span class="ustars">${stars(pr.best)}</span>
            <span class="ubar"><i style="width:${pr.best}%"></i></span>
            <span class="umeta">${pr.n ? `${pr.n} soalan · ${pr.pct}% betul` : 'Belum dicuba'}</span>${window.VIDEO && VIDEO.ada(t, u.id) ? '<span class="vm-ada">🎬 Video</span>' : ''}
          </a>`; }).join('')}
      </section>`, '#/');
  }

  function viewUnit(t, id) {
    const u = unitOf(t, id); if (!u) return viewHome(t);
    const pr = unitProg(t, id);
    return shell(`
      <div class="crumbs"><a href="#/tahun/${t}">${T(t)}</a> › ${u.title}</div>
      <section class="unit-head" style="--uc:${u.color}">
        <span class="uicon big">${u.icon}</span>
        <div><h2>${u.title}</h2><p>${stars(pr.best)} &nbsp; Skor terbaik ${pr.best}% · ${pr.n} soalan dijawab</p></div>
      </section>
      <div class="actions-row">
        <a class="btn primary" href="#/latihan/${t}/${id}">✏️ Latihan Objektif</a>
        ${id !== 'kbat' ? `<a class="btn" href="#/latihan/${t}/${id}?m=s">✍️ Latihan Subjektif</a>` : ''}
        ${id !== 'kbat' ? `<a class="btn dark" href="#/latihan/${t}/${id}?k=1">🧠 KBAT</a>` : ''}
        ${id !== 'kbat' ? `<a class="btn" href="#/kamus?u=${t}-${id}">📚 Kamus</a>` : ''}
        <button class="btn" data-act="print-notes" data-t="${t}" data-id="${id}">🖨️ Cetak Nota</button>
        <button class="btn" data-act="print-ws" data-t="${t}" data-id="${id}">📄 Cetak Lembaran Kerja</button>
      </div>
      ${window.VIDEO ? VIDEO.html(t, id) : ''}
      ${(() => { const l = window.ANIM.list(t, id); return l.length ? `<div class="animlist unit-anims">${l.map(animCard).join('')}</div>` : ''; })()}
      ${window.MOMO ? MOMO.view(t, id) : ''}
      ${window.ANEKA ? ANEKA.atas(`${t}-${id}`) : ''}
      <article class="notes">${math(u.notes())}</article>`, '#/');
  }

  // ----- animasi -----
  const animCard = (A) => `<a class="animcard" href="#/animasi/${A.id}"><span>${A.e}</span><div>${window.ANIM.title(A)}<small>🎬 Animasi · ${A.s.length} langkah</small></div></a>`;
  function viewAnims(params) {
    const t = +(params.get('t') || S.p.tahun);
    return shell(`<h2 class="page-t">🎬 Animasi Sejarah</h2><p class="lead">Tonton peristiwa bergerak pada peta dan garis masa. Boleh jeda, ulang atau maju selangkah demi selangkah.</p>
      ${tahunTabs(t, '#/animasi?t=')}<section class="animlist">${window.ANIM.list(t).map(animCard).join('')}</section>`, '#/');
  }
  function viewAnim(id, params) {
    const x = window.ANIM.find(id); if (!x) return viewAnims(params);
    const places = x.at.map((q) => q.split('/')).map(([t, u]) => [+t, unitOf(+t, u)]).filter((q) => q[1]);
    return shell(`<div class="crumbs"><a href="#/animasi?t=${places[0][0]}">‹ Animasi</a> · ${T(places[0][0])}</div>
      <h2 class="page-t">${x.A.e} ${window.ANIM.title(x.A)}</h2>${window.ANIM.view(id)}
      <p class="fine"><span>Lukisan ini ialah ilustrasi ringkas.</span>${x.A.map ? ' <span>Garisan sempadan pada peta ialah sempadan negara hari ini dan laluan ditunjukkan secara anggaran.</span>' : ''} ${window.ANIM.nota(x.A)}</p>
      <div class="actions-row">${places.map(([t, u]) => `<a class="btn" href="#/unit/${t}/${u.id}">📖 Nota: ${u.title}</a><a class="btn primary" href="#/latihan/${t}/${u.id}">✏️ Uji diri</a>`).slice(0, 2).join('')}</div>`, '#/');
  }

  // ----- practice -----
  function startPractice(t, id, kbatOnly, subj) {
    const u = unitOf(t, id);
    if (id === 'kbat' || kbatOnly) subj = false;
    const qs = ENG.build(t, [id], 10, { subj, mode: kbatOnly || id === 'kbat' ? 'kbat' : 'all', kbatShare: 0.2 });
    S.session = { t, id, kbatOnly, subj, qs, i: 0, picks: [], correct: 0, start: Date.now() };
  }
  function practiceHref(s, subj = s.subj) { const ps = []; if (s.kbatOnly) ps.push('k=1'); if (subj) ps.push('m=s'); return `#/latihan/${s.t}/${s.id}${ps.length ? '?' + ps.join('&') : ''}`; }
  function viewPractice() {
    const s = S.session, u = unitOf(s.t, s.id);
    if (s.i >= s.qs.length) return viewPracticeDone();
    const q = s.qs[s.i], picked = s.picks[s.i];
    const answered = picked !== undefined;
    const ok = answered && isRight(q, picked);
    return shell(`
      <div class="crumbs"><a href="#/unit/${s.t}/${s.id}">‹ ${u.title}</a></div>
      ${s.kbatOnly || s.id === 'kbat' ? '' : `<div class="modesw"><a href="${practiceHref(s, false)}" class="${s.subj ? '' : 'on'}">✏️ Objektif</a><a href="${practiceHref(s, true)}" class="${s.subj ? 'on' : ''}">✍️ Subjektif</a></div>`}
      <div class="progress"><i style="width:${(s.i / s.qs.length) * 100}%"></i></div>
      <div class="qcard ${answered ? (ok ? 'is-ok' : 'is-bad') : ''}">
        <div class="qmeta"><span>Soalan ${s.i + 1} / ${s.qs.length}</span>${q.kbat ? '<span class="tag kbat">🧠 KBAT</span>' : ''}<span class="tag">${q.subj ? '✍️ ' + 'Subjektif' + ` · ${marksOf(q)} markah` : '✏️ ' + 'Objektif'}</span></div>
        <div class="qtext">${math(q.q)}</div>
        ${q.subj ? subjBox(q, picked, answered, 'subjForm') : `<div class="choices">${q.choices.map((c, i) => {
          let cls = '';
          if (answered) { if (c === q.answer) cls = 'right'; else if (i === picked) cls = 'wrong'; else cls = 'dim'; }
          return `<button class="choice ${cls}" data-act="pick" data-i="${i}" ${answered ? 'disabled' : ''}><span class="lbl">${LET[i]}</span><span>${math(c)}</span></button>`;
        }).join('')}</div>`}
        ${answered ? feedback(q, ok, picked) : ''}
      </div>
      ${answered ? `<div class="actions-row center"><button class="btn primary big" data-act="next">${s.i + 1 < s.qs.length ? 'Seterusnya ➜' : 'Lihat keputusan 🏁'}</button></div>` : ''}
    `, '#/');
  }
  function subjBox(q, val, locked, formId) {
    const a = subjAffix(q);
    return `<form class="subj" id="${formId}" autocomplete="off">
      <div class="subj-row">${a.pre ? `<span class="affix">${a.pre}</span>` : ''}<input name="ans" ${a.numeric ? 'inputmode="decimal"' : ''} value="${esc(val ?? '')}" ${locked ? 'disabled' : ''} placeholder="${esc(a.hint)}" aria-label="Jawapan">${a.suf ? `<span class="affix">${a.suf}</span>` : ''}
      ${formId === 'subjForm' && !locked ? `<button class="btn primary" type="submit">Semak ✔</button>` : ''}</div>
      <div class="fine">${esc(a.hint)} · Ejaan yang hampir tepat masih diterima.</div></form>`;
  }
  function feedback(q, ok, picked) {
    const praise = ['🎉 Betul! Hebat!', '✅ Tepat sekali!', '🌟 Bagus!', '👏 Syabas!'];
    return `<div class="feedback ${ok ? 'ok' : 'bad'}">
      <div class="fb-title">${ok ? praise[Math.floor(Math.random() * praise.length)] : `💪 Belum tepat. ${q.subj ? `Jawapan anda: ${shownPick(q, picked)} · ` : ''}Jawapan: <b>${math(q.answer)}</b>`}</div>
      ${scheme(q)}
    </div>`;
  }
  function scheme(q) {
    return `<div class="scheme"><div class="scheme-t">📋 Penerangan</div><ul>${q.steps.map((s) => `<li>${s}</li>`).join('')}</ul></div>`;
  }
  function viewPracticeDone() {
    const s = S.session, u = unitOf(s.t, s.id), sc = pct(s.correct, s.qs.length);
    return shell(`
      <section class="result">
        <div class="big-score ${sc >= 80 ? 'great' : sc >= 50 ? 'ok' : 'low'}">${sc}%</div>
        <h2>${sc >= 90 ? 'Cemerlang! 🏆' : sc >= 70 ? 'Bagus! 🌟' : sc >= 50 ? 'Boleh tahan! 👍' : 'Jangan putus asa! 💪'}</h2>
        <p>${s.correct} daripada ${s.qs.length} betul · ${u.title} · +${s.correct * 10 + s.qs.length * 2} ⭐</p>
        <div class="stars-big">${stars(sc)}</div>
        <div class="actions-row center">
          <button class="btn primary" data-act="again">🔁 Set soalan baharu</button>
          <button class="btn" data-act="again" data-subj="${s.subj ? '0' : '1'}" ${s.kbatOnly || s.id === 'kbat' ? 'hidden' : ''}>${s.subj ? '✏️ ' + 'Cuba objektif' : '✍️ ' + 'Cuba subjektif'}</button>
          <a class="btn" href="#/unit/${s.t}/${s.id}">📖 Baca nota</a>
          <button class="btn" data-act="print-session">🖨️ Cetak soalan + skema</button>
        </div>
      </section>
      <h3 class="sec">Semakan jawapan</h3>
      ${reviewList(s.qs, s.picks)}`, '#/');
  }
  function reviewList(qs, picks) {
    return `<div class="review">${qs.map((q, i) => {
      const p = picks[i], ok = isRight(q, p);
      return `<details class="rv ${ok ? 'ok' : 'bad'}"><summary><b>${i + 1}.</b> ${ok ? '✅' : '❌'} ${q.subj ? '✍️' : ''} <span>${math(q.q.replace(/<[^>]+>/g, ' ').slice(0, 110))}…</span></summary>
        <div class="qtext">${math(q.q)}</div>
        <p>Jawapan anda: <b>${shownPick(q, p)}</b> · Jawapan betul: <b>${math(q.answer)}</b></p>${scheme(q)}</details>`;
    }).join('')}</div>`;
  }
  function recordPractice() {
    const s = S.session, key = `${s.t}-${s.id}`;
    const u = S.p.units[key] || { n: 0, c: 0, best: 0 };
    u.n += s.qs.length; u.c += s.correct; if (!s.kbatOnly && s.qs.length >= 5) u.best = Math.max(u.best || 0, pct(s.correct, s.qs.length)); u.last = Date.now();
    S.p.units[key] = u;
    S.p.xp += s.correct * 10 + s.qs.length * 2;
    touchStreak(); Store.put(S.p);
    const sc = pct(s.correct, s.qs.length);
    if (sc >= 80) award(sc === 100 ? 1 : 0, `Lulus latihan ${sc}%`);
    checkCert(s.t);
  }

  // ----- test -----
  const kindSelect = (sel = 'O') => `<label>Jenis soalan<select name="kind"><option value="O" ${sel === 'O' ? 'selected' : ''}>✏️ ${kindLabel('O')}</option><option value="S" ${sel === 'S' ? 'selected' : ''}>✍️ ${kindLabel('S')}</option><option value="C" ${sel === 'C' ? 'selected' : ''}>📑 ${kindLabel('C')}</option></select></label>`;
  function viewTestSetup(params) {
    const t = +(params.get('t') || S.p.tahun);
    return shell(`
      <h2 class="page-t">📝 Ujian Rawak</h2>
      <p class="lead">Soalan dijana secara rawak daripada semua topik — setiap ujian berbeza. Setiap ujian ada <b>kod set</b>: kongsi kod dengan rakan atau murid untuk mendapat kertas yang <b>sama</b>.</p>
      <div class="grid2">
        <form class="card" id="testForm">
          <h3>Ujian baharu</h3>
          <label>Tahun<select name="t">${YEARS.map((k) => `<option ${k === t ? 'selected' : ''} value="${k}">${T(k)}</option>`).join('')}</select></label>
          <label>Bilangan soalan<select name="n"><option>10</option><option selected>20</option><option>30</option><option>40</option></select></label>
          ${kindSelect('O')}
          <label class="check"><input type="checkbox" name="kbat" checked> Sertakan soalan KBAT (≈20%)</label>
          <label class="check"><input type="checkbox" name="timer" checked> Pemasa</label>
          <button class="btn primary big" type="submit">Mula Ujian ⏱️</button>
          <p class="fine">Objektif: pilih A–D. Subjektif: tulis jawapan sendiri. Campuran: Bahagian A objektif + Bahagian B subjektif.</p>
        </form>
        <form class="card" id="codeForm">
          <h3>Ada kod set?</h3>
          <p class="fine">Contoh: <code>4-20-K-7QX2P</code> · <code>5-20-KC-AB3CD</code></p>
          <label>Kod set<input name="code" required placeholder="T-N-K-XXXXX" style="text-transform:uppercase"></label>
          <label class="check"><input type="checkbox" name="timer" checked> Pemasa</label>
          <button class="btn dark big" type="submit">Buka Kertas 🔑</button>
        </form>
      </div>`, '#/ujian');
  }
  function startTest(code, timer) {
    const g = genTest(code); if (!g) { toast('Kod set tidak sah.'); return false; }
    const secs = g.qs.reduce((a, q) => a + (q.subj ? 60 : 45), 0);
    S.test = { ...g, picks: [], i: 0, start: Date.now(), limit: timer ? secs : 0, done: false };
    return true;
  }
  const answeredCount = (Tt) => Tt.picks.filter((x) => x !== undefined && x !== '').length;
  function viewTestRun() {
    const Tt = S.test; if (!Tt) return viewTestSetup(new URLSearchParams());
    const q = Tt.qs[Tt.i];
    const firstB = Tt.kind === 'C' ? Tt.qs.findIndex((x) => x.subj) : -1;
    const section = Tt.kind === 'C' ? (Tt.i < firstB || firstB < 0 ? 'Bahagian A · Objektif' : 'Bahagian B · Subjektif') : kindLabel(Tt.kind);
    return shell(`
      <div class="test-bar">
        <span><b>${T(Tt.t)}</b> · ${section} · Kod <code>${Tt.code}</code></span>
        ${Tt.limit ? `<span class="timer" id="timer">⏱️ --:--</span>` : ''}
        <span>${answeredCount(Tt)}/${Tt.n} dijawab</span>
      </div>
      <div class="dots">${Tt.qs.map((qq, i) => `<button class="dot ${i === Tt.i ? 'cur' : ''} ${Tt.picks[i] !== undefined && Tt.picks[i] !== '' ? 'ans' : ''} ${qq.subj ? 'sb' : ''}" data-act="goto" data-i="${i}">${i + 1}</button>`).join('')}</div>
      <div class="qcard">
        <div class="qmeta"><span>Soalan ${Tt.i + 1} / ${Tt.n}</span>${q.kbat ? '<span class="tag kbat">🧠 KBAT</span>' : ''}<span class="tag">${esc(q.unitTitle)}</span>${q.subj ? `<span class="tag">✍️ ${marksOf(q)} markah</span>` : ''}</div>
        <div class="qtext">${math(q.q)}</div>
        ${q.subj ? subjBox(q, Tt.picks[Tt.i], false, 'testSubj') : `<div class="choices">${q.choices.map((c, i) => `<button class="choice ${Tt.picks[Tt.i] === i ? 'sel' : ''}" data-act="tpick" data-i="${i}"><span class="lbl">${LET[i]}</span><span>${math(c)}</span></button>`).join('')}</div>`}
      </div>
      <div class="actions-row between">
        <button class="btn" data-act="tprev" ${Tt.i === 0 ? 'disabled' : ''}>‹ Sebelum</button>
        ${Tt.i < Tt.n - 1 ? `<button class="btn primary" data-act="tnext">Seterusnya ›</button>` : `<button class="btn primary" data-act="tsubmit">Hantar ✔</button>`}
      </div>
      <div class="actions-row center"><button class="btn ghost" data-act="tsubmit">Hantar sekarang</button></div>`, '#/ujian');
  }
  function saveSubj() { const Tt = S.test; const f = $('#testSubj'); if (Tt && f && !Tt.done) Tt.picks[Tt.i] = f.ans.value.trim(); }
  async function submitTest(auto) {
    const Tt = S.test; if (!Tt || Tt.done) return;
    saveSubj();
    if (!auto) { const left = Tt.n - answeredCount(Tt); if (left > 0 && !(await ask(`Masih ada ${left} soalan belum dijawab. Hantar juga?`, 'Hantar', 'Sambung jawab'))) return; if (Tt.done) return; }
    Tt.done = true; clearInterval(S.tick);
    let score = 0, marks = 0, maxMarks = 0; const byUnit = {};
    Tt.qs.forEach((q, i) => { const ok = isRight(q, Tt.picks[i]); maxMarks += marksOf(q); if (ok) { score++; marks += marksOf(q); } const b = (byUnit[q.unit] = byUnit[q.unit] || [0, 0]); b[1]++; if (ok) b[0]++; });
    Object.assign(Tt, { score, marks, maxMarks, dur: Math.round((Date.now() - Tt.start) / 1000) });
    const rec = { id: Tt.code + '@' + Date.now(), code: Tt.code, t: Tt.t, n: Tt.n, score, marks, maxMarks, dur: Tt.dur, date: Date.now(), byUnit, picks: Tt.picks, qs: Tt.qs };
    S.p.tests.unshift(rec); S.p.tests = S.p.tests.slice(0, 200); S.p.tests.forEach((x, i) => { if (i >= 10) delete x.qs; }); // simpan soalan 10 ujian terkini sahaja
    Object.entries(byUnit).forEach(([uid, [c, n]]) => { const k = `${Tt.t}-${uid}`, u = S.p.units[k] || { n: 0, c: 0, best: 0 }; u.n += n; u.c += c; u.last = Date.now(); S.p.units[k] = u; });
    S.p.xp += score * 12 + Tt.n * 2; touchStreak(); Store.put(S.p);
    if (pct(marks, maxMarks) >= 80) confetti();
    checkCert(Tt.t);
    const tsc = pct(marks, maxMarks); if (tsc >= 70) award(tsc >= 90 ? 2 : 1, `Lulus ujian ${tsc}%`);
    go('#/ujian/hasil');
  }
  const grade = (p) => (p >= 85 ? ['A', 'Cemerlang'] : p >= 70 ? ['B', 'Kepujian'] : p >= 55 ? ['C', 'Baik'] : p >= 40 ? ['D', 'Memuaskan'] : ['E', 'Perlu bimbingan']);
  function viewTestResult() {
    const Tt = S.test; if (!Tt || !Tt.done) return viewTestSetup(new URLSearchParams());
    const maxM = Tt.maxMarks || Tt.n, mk = Tt.marks ?? Tt.score, sc = pct(mk, maxM), [g, gl] = grade(sc);
    const byUnit = {}; Tt.qs.forEach((q, i) => { const b = (byUnit[q.unit] = byUnit[q.unit] || { c: 0, n: 0, title: q.unitTitle }); b.n++; if (isRight(q, Tt.picks[i])) b.c++; });
    const weak = Object.entries(byUnit).filter(([, b]) => pct(b.c, b.n) < 60);
    return shell(`
      <section class="result">
        <div class="big-score ${sc >= 80 ? 'great' : sc >= 50 ? 'ok' : 'low'}">${sc}%</div>
        <h2>Gred ${g} — ${gl}</h2>
        <p>Markah <b>${mk}/${maxM}</b> · ${Tt.score}/${Tt.n} soalan betul · ${fmtDur(Tt.dur)} · Kod <code>${Tt.code}</code></p>
        <div class="actions-row center">
          <button class="btn primary" data-act="print-test-result">🖨️ Cetak kertas + skema</button>
          <a class="btn" href="#/ujian?t=${Tt.t}">📝 Ujian baharu</a>
        </div>
      </section>
      <h3 class="sec">Prestasi mengikut topik</h3>
      <div class="bars">${Object.entries(byUnit).map(([, b]) => `<div class="hbar"><span>${b.title}</span><span class="track"><i style="width:${pct(b.c, b.n)}%;background:${pct(b.c, b.n) >= 60 ? '#36b37e' : '#ff7a59'}"></i></span><b>${b.c}/${b.n}</b></div>`).join('')}</div>
      ${weak.length ? `<div class="nbox tip"><div class="nbox-t">🎯 Cadangan</div>Ulang kaji: ${weak.map(([id, b]) => `<a href="#/unit/${Tt.t}/${id}">${b.title}</a>`).join(', ')}</div>` : ''}
      <h3 class="sec">Semakan jawapan & skema</h3>
      ${reviewList(Tt.qs, Tt.picks)}`, '#/ujian');
  }
  function startTimer() {
    clearInterval(S.tick);
    const Tt = S.test; if (!Tt || !Tt.limit || Tt.done) return;
    const upd = () => {
      const el = $('#timer'); const left = Tt.limit - Math.round((Date.now() - Tt.start) / 1000);
      if (left <= 0) { clearInterval(S.tick); toast('⏰ Masa tamat!'); submitTest(true); return; }
      if (el) { el.textContent = `⏱️ ${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`; el.classList.toggle('warn', left < 60); }
    };
    upd(); S.tick = setInterval(upd, 1000);
  }

  // ----- print centre -----
  function viewPrint(params) {
    const t = +(params.get('t') || S.p.tahun);
    const units = C[t].units;
    return shell(`
      <h2 class="page-t">🖨️ Pusat Cetak & Muat Turun</h2>
      <p class="lead">Jana dokumen untuk dicetak atau disimpan sebagai PDF. Dalam tetingkap cetak, pilih <b>"Simpan sebagai PDF / Save as PDF"</b> untuk memuat turun. Jika tetingkap cetak tidak muncul, tekan <b>Muat turun fail cetakan</b>, buka fail itu, kemudian cetak.</p>
      ${tahunTabs(t, '#/cetak?t=')}
      <div class="grid2">
        <form class="card" id="wsForm">
          <h3>📄 Lembaran Kerja / Kertas Ujian</h3>
          <input type="hidden" name="t" value="${t}">
          <div class="checks">${units.map((u) => `<label class="check"><input type="checkbox" name="u" value="${u.id}" ${u.id !== 'kbat' ? 'checked' : ''}> ${u.icon} ${u.title}</label>`).join('')}</div>
          <label>Bilangan soalan<select name="n"><option>10</option><option selected>20</option><option>30</option><option>40</option></select></label>
          ${kindSelect('C')}
          <label>Format<select name="fmt"><option value="ws">Lembaran kerja</option><option value="test">Kertas ujian</option></select></label>
          <label class="check"><input type="checkbox" name="kbat" checked> Sertakan soalan KBAT</label>
          <label class="check"><input type="checkbox" name="key" checked> Sertakan skema jawapan di halaman berasingan</label>
          <label>Kod set (pilihan — untuk cetak semula kertas yang sama)<input name="code" placeholder="kosongkan untuk set baharu" style="text-transform:uppercase"></label>
          <button class="btn primary big" type="submit">Jana & Cetak</button>
        </form>
        <div class="card">
          <h3>📚 Buku Nota Tahun ${t}</h3>
          <p class="fine">Semua nota Tahun ${t} dalam satu dokumen.</p>
          <button class="btn primary" data-act="print-allnotes" data-t="${t}">Cetak Buku Nota</button>
          <h3 style="margin-top:22px">📈 Laporan Kemajuan</h3>
          <p class="fine">Ringkasan prestasi untuk ibu bapa / guru.</p>
          <button class="btn" data-act="print-report">Cetak Laporan</button>
          <h3 style="margin-top:22px">🧠 Set KBAT Tahun ${t}</h3>
          <p class="fine">10 soalan KBAT objektif berserta skema jawapan.</p>
          <button class="btn dark" data-act="print-kbat" data-t="${t}">Cetak Set KBAT</button>
        </div>
      </div>`, '#/cetak');
  }

  // ----- report -----
  function viewReport() {
    const p = S.p;
    const rows = [];
    YEARS.forEach((t) => C[t].units.forEach((u) => { const pr = unitProg(t, u.id); if (pr.n) rows.push({ t, u, pr }); }));
    const totQ = rows.reduce((a, r) => a + r.pr.n, 0), totC = rows.reduce((a, r) => a + r.pr.c, 0);
    const weak = rows.filter((r) => r.pr.pct < 60 && r.pr.n >= 5).sort((a, b) => a.pr.pct - b.pr.pct).slice(0, 4);
    const tests = p.tests.slice(0, 12).reverse();
    const badges = getBadges();
    const tp = (x) => pct(x.marks ?? x.score, x.maxMarks || x.n);
    return shell(`
      <h2 class="page-t">📈 Laporan Ibu Bapa</h2>
      <div class="kpis">
        <div class="kpi"><b>${totQ}</b><span>soalan dijawab</span></div>
        <div class="kpi"><b>${pct(totC, totQ)}%</b><span>ketepatan</span></div>
        <div class="kpi"><b>${p.tests.length}</b><span>ujian diambil</span></div>
        <div class="kpi"><b>${p.streak.count || 0} 🔥</b><span>hari berturut</span></div>
      </div>
      ${tests.length ? `<div class="card"><h3>Trend markah ujian</h3>${trendSvg(tests, tp)}</div>` : ''}
      <div class="card"><h3>Lencana 🏅</h3><div class="badges">${badges.map((b) => `<div class="badge ${b.on ? 'on' : ''}" title="${b.d}"><span>${b.i}</span>${b.n}</div>`).join('')}</div></div>
      ${weak.length ? `<div class="nbox tip"><div class="nbox-t">🎯 Fokus ulang kaji</div>${weak.map((r) => `<a href="#/unit/${r.t}/${r.u.id}">T${r.t} · ${r.u.title} (${r.pr.pct}%)</a>`).join(' · ')}</div>` : ''}
      <div class="card"><h3>Penguasaan topik</h3>${rows.length ? `<div class="bars">${rows.map((r) => `<div class="hbar"><span>T${r.t} · ${r.u.title}</span><span class="track"><i style="width:${r.pr.pct}%;background:${r.pr.pct >= 80 ? '#36b37e' : r.pr.pct >= 60 ? '#ffab00' : '#ff7a59'}"></i></span><b>${r.pr.pct}%</b></div>`).join('')}</div>` : `<p class="fine">Belum ada data. Mulakan latihan!</p>`}</div>
      <div class="card"><h3>Sejarah ujian</h3>${p.tests.length ? `<div class="scroll"><table class="ntable"><tr><th>Tarikh</th><th>Tahun</th><th>Kod</th><th>Markah</th><th>Masa</th><th></th></tr>${p.tests.slice(0, 30).map((x) => `<tr><td>${fmtDate(x.date)}</td><td>${x.t}</td><td><code>${x.code}</code></td><td><b>${x.marks ?? x.score}/${x.maxMarks || x.n}</b> (${tp(x)}%)</td><td>${fmtDur(x.dur)}</td><td><button class="btn sm" data-act="review-test" data-id="${esc(x.id)}">Semak</button></td></tr>`).join('')}</table></div>` : `<p class="fine">Belum ada ujian.</p>`}</div>
      <div class="actions-row"><button class="btn primary" data-act="print-report">🖨️ Cetak / PDF laporan</button><a class="btn" href="#/cetak">🖨️ Pusat Cetak (lembaran kerja, kertas ujian, nota)</a><a class="btn" href="#/sijil">🎓 Sijil</a></div>`, '#/laporan');
  }
  function trendSvg(tests, tp) {
    const W = 520, H = 150, n = tests.length;
    const pts = tests.map((x, i) => [30 + (n === 1 ? (W - 50) / 2 : (i * (W - 50)) / (n - 1)), 15 + (1 - tp(x) / 100) * (H - 40)]);
    return `<svg viewBox="0 0 ${W} ${H}" class="trend">${[0, 50, 100].map((v) => `<line x1="30" x2="${W - 15}" y1="${15 + (1 - v / 100) * (H - 40)}" y2="${15 + (1 - v / 100) * (H - 40)}" stroke="#e3e7ef"/><text x="24" y="${19 + (1 - v / 100) * (H - 40)}" text-anchor="end" font-size="10" fill="#55607a">${v}</text>`).join('')}
      <polyline points="${pts.map((p) => p.join(',')).join(' ')}" fill="none" stroke="#ff7a59" stroke-width="3" stroke-linejoin="round"/>${pts.map((p, i) => `<circle cx="${p[0]}" cy="${p[1]}" r="5" fill="#fff" stroke="#ff7a59" stroke-width="3"><title>${tp(tests[i])}% · T${tests[i].t}</title></circle>`).join('')}</svg>`;
  }
  function getBadges() {
    const p = S.p, totQ = Object.values(p.units).reduce((a, u) => a + u.n, 0);
    const kb = Object.entries(p.units).filter(([k]) => k.endsWith('-kbat')).reduce((a, [, u]) => a + u.c, 0);
    const gamesPlayed = Object.keys(p.games || {}).length;
    return [
      { i: '🌱', n: 'Langkah Pertama', d: 'Jawab soalan pertama', on: totQ > 0 },
      { i: '💯', n: 'Sempurna', d: 'Dapat 100% dalam ujian', on: p.tests.some((t) => t.score === t.n) },
      { i: '📝', n: 'Pengambil Ujian', d: 'Ambil 5 ujian', on: p.tests.length >= 5 },
      { i: '🔥', n: 'Rajin 3 Hari', d: 'Belajar 3 hari berturut-turut', on: (p.streak.count || 0) >= 3 },
      { i: '🚀', n: 'Rajin 7 Hari', d: 'Belajar 7 hari berturut-turut', on: (p.streak.count || 0) >= 7 },
      { i: '🧠', n: 'Pemikir KBAT', d: 'Betul 10 soalan KBAT', on: kb >= 10 },
      { i: '🎮', n: 'Juara Permainan', d: 'Main 5 permainan berbeza', on: gamesPlayed >= 5 },
      { i: '🎓', n: 'Graduan', d: 'Dapat sijil tamat tahun', on: Object.keys(p.certs || {}).length > 0 },
      { i: '🐾', n: 'Pengumpul', d: 'Kumpul 20 pelekat berbeza', on: Object.keys(p.stickers || {}).length >= 20 },
      { i: '🏃', n: '100 Soalan', d: 'Jawab 100 soalan', on: totQ >= 100 },
      { i: '🏆', n: '500 Soalan', d: 'Jawab 500 soalan', on: totQ >= 500 },
    ];
  }

  // ----- year certificates -----
  const CERT_PASS = 70, CERT_TEST = 60;
  function certStatus(t) {
    const units = C[t].units.filter((u) => u.id !== 'kbat');
    const pr = units.map((u) => ({ u, ...unitProg(t, u.id) }));
    const passed = pr.filter((x) => x.best >= CERT_PASS);
    const tests = S.p.tests.filter((x) => x.t === t).map((x) => pct(x.marks ?? x.score, x.maxMarks || x.n));
    const bestTest = tests.length ? Math.max(...tests) : 0;
    const avg = Math.round(pr.reduce((a, x) => a + x.best, 0) / units.length);
    return { t, units, pr, passed: passed.length, total: units.length, bestTest, testOk: bestTest >= CERT_TEST, avg, done: passed.length === units.length && bestTest >= CERT_TEST, cert: (S.p.certs || {})[t] };
  }
  const certGrade = (avg) => (avg >= 90 ? ['Cemerlang', '🥇'] : avg >= 80 ? ['Kepujian', '🥈'] : ['Lulus', '🥉']);
  function checkCert(t) {
    if (!S.p || !C[t]) return;
    S.p.certs = S.p.certs || {};
    if (S.p.certs[t]) return;
    const st = certStatus(t); if (!st.done) return;
    const no = `SJ-${t}-${Date.now().toString(36).toUpperCase().slice(-6)}`;
    S.p.certs[t] = { date: Date.now(), avg: st.avg, bestTest: st.bestTest, no };
    Store.put(S.p);
    setTimeout(() => {
      const d = document.createElement('div'); d.className = 'gover modal reveal';
      d.innerHTML = `<div class="gover-c reveal-c r4"><div class="cert-medal">🎓</div><div class="reveal-t">Tahniah! Tamat Tahun ${t}!</div>
        <p>${esc(S.p.name)} telah menguasai semua topik ${SUBJ} Tahun ${t}.<br><b>${certGrade(st.avg)[1]} ${certGrade(st.avg)[0]}</b></p>
        <div class="actions-row center"><button class="btn primary" data-c="print">🖨️ Lihat & cetak sijil</button><button class="btn" data-c="ok">Nanti</button></div></div>`;
      document.body.appendChild(d); window.SFX && SFX.win(); confetti(); setTimeout(confetti, 900);
      d.querySelector('[data-c=print]').onclick = () => { d.remove(); go('#/sijil'); setTimeout(() => printCert(t), 300); };
      d.querySelector('[data-c=ok]').onclick = () => d.remove();
      award(2, `Hadiah tamat Tahun ${t} 🎓`);
    }, 900);
  }
  function viewCerts() {
    const cards = YEARS.map((t) => {
      const st = certStatus(t), c = st.cert;
      return `<div class="certcard ${c ? 'earned' : ''}">
        <div class="cc-top"><span class="cc-icon">${c ? '🎓' : '🔒'}</span><div><b>Sijil Tamat Tahun ${t}</b><div class="fine">${c ? `${certGrade(c.avg)[1]} ${certGrade(c.avg)[0]} · ${fmtDate(c.date)}` : `${st.passed}/${st.total} topik lulus · ujian terbaik ${st.bestTest}%`}</div></div></div>
        <div class="ubar"><i style="width:${c ? 100 : Math.round(((st.passed + (st.testOk ? 1 : 0)) / (st.total + 1)) * 100)}%;background:${c ? '#ffb300' : '#4c9aff'}"></i></div>
        ${c ? `<button class="btn primary" data-act="print-cert" data-t="${t}">🖨️ Lihat / cetak sijil</button>`
          : `<details><summary>Apa lagi yang perlu?</summary><ul class="cc-list">${st.pr.map((x) => `<li class="${x.best >= CERT_PASS ? 'ok' : ''}">${x.best >= CERT_PASS ? '✅' : '⬜'} <a href="#/unit/${t}/${x.u.id}">${x.u.title}</a> <small>${x.best}%</small></li>`).join('')}<li class="${st.testOk ? 'ok' : ''}">${st.testOk ? '✅' : '⬜'} <a href="#/ujian?t=${t}">Satu ujian Tahun ${t} ≥ ${CERT_TEST}%</a> <small>${st.bestTest}%</small></li></ul></details>`}
      </div>`;
    }).join('');
    return shell(`<h2 class="page-t">🎓 Sijil Saya</h2>
      <p class="lead">Dapatkan <b>Sijil Tamat Tahun</b> apabila semua topik tahun itu mencapai <b>${CERT_PASS}%</b> dalam latihan dan satu ujian mencapai <b>${CERT_TEST}%</b>. Sijil boleh dicetak atau disimpan sebagai PDF.</p>
      <div class="certs">${cards}</div>`, '#/sijil');
  }
  function certHTML(t) {
    const c = (S.p.certs || {})[t]; if (!c) return '';
    const [g, medal] = certGrade(c.avg), d = new Date(c.date);
    const dateTxt = d.toLocaleDateString(L('ms-MY', 'en-GB'), { day: 'numeric', month: 'long', year: 'numeric' });
    const nStick = Object.keys(S.p.stickers || {}).length;
    return `<div class="cert-page"><div class="cert">
      <div class="cert-in">
        <div class="cert-corner tl">🐯</div><div class="cert-corner tr">🦧</div><div class="cert-corner bl">🐢</div><div class="cert-corner br">🦉</div>
        ${CFG.schoolName ? `<div class="cert-school">${esc(CFG.schoolName)}</div>` : ''}
        <svg class="cert-seal" viewBox="0 0 100 100"><g fill="#ffb300">${Array.from({ length: 16 }, (_, i) => `<path d="M50 50 L${50 + 48 * Math.cos((i * Math.PI) / 8 - 0.12)} ${50 + 48 * Math.sin((i * Math.PI) / 8 - 0.12)} L${50 + 48 * Math.cos((i * Math.PI) / 8 + 0.12)} ${50 + 48 * Math.sin((i * Math.PI) / 8 + 0.12)}Z"/>`).join('')}</g><circle cx="50" cy="50" r="36" fill="#ff7a59" stroke="#fff" stroke-width="3"/><text x="50" y="47" text-anchor="middle" font-size="12" font-weight="900" fill="#fff">TAHUN</text><text x="50" y="72" text-anchor="middle" font-size="30" font-weight="900" fill="#fff">${t}</text></svg>
        <div class="cert-title">Sijil Pencapaian</div>
        <div class="cert-sub">${L(`${SUBJ} KSSR`, `KSSR ${SUBJ} (History)`)} · ${esc(APP)}</div>
        <div class="cert-small">Dengan bangganya disahkan bahawa</div>
        <div class="cert-name">${esc(S.p.name)}</div>
        <div class="cert-small">telah berjaya menamatkan dan menguasai semua topik <b>${SUBJ} Tahun ${t}</b></div>
        <div class="cert-grade">${medal} ${g}</div>
        <div class="cert-stats"><span><b>${c.avg}%</b>purata latihan</span><span><b>${c.bestTest}%</b>ujian terbaik</span><span><b>${C[t].units.length - 1}</b>topik dikuasai</span><span><b>${nStick}</b>pelekat haiwan</span></div>
        <div class="cert-foot"><div><i></i>Guru</div><div class="cert-date">${dateTxt}<br><small>No. sijil ${c.no}</small></div><div><i></i>Ibu bapa / penjaga</div></div>
      </div></div></div>`;
  }
  function printCert(t) { const h = certHTML(t); if (h) doPrint(h, `Sijil ${S.p.name} ${T(t)}`); }

  // ----- sticker album -----
  function viewAlbum() {
    const mine = S.p.stickers || {}, all = STICKERS.list, got = all.filter((x) => mine[x.id]).length;
    const byR = [1, 2, 3, 4].map((r) => { const l = all.filter((x) => x.r === r); return [r, l.filter((x) => mine[x.id]).length, l.length]; });
    return shell(`
      <h2 class="page-t">🐾 Album Pelekat Haiwan</h2>
      <p class="lead">Kumpul semua pelekat! Dapatkan pelekat apabila <b>lulus latihan (80%+)</b>, <b>lulus ujian (70%+)</b>, buat <b>rekod permainan</b> atau datang belajar <b>setiap hari</b>. Ketik pelekat untuk dengar bunyinya 🔊</p>
      <div class="albumbar"><div class="ab-big">${got}<small>/${all.length}</small></div><div class="ab-track"><i style="width:${pct(got, all.length)}%"></i></div>
        <div class="ab-r">${byR.map(([r, g, n]) => `<span style="--rc:${STICKERS.RARITY[r][2]}">${'★'.repeat(r)} ${STICKERS.RARITY[r][0]} ${g}/${n}</span>`).join('')}</div></div>
      <div class="album">${all.map((x) => STICKERS.html(x, { locked: !mine[x.id], count: mine[x.id] || 0 })).join('')}</div>`, '#/album');
  }

  // ----- kamus -----
  // [kunci, nama, kedudukan dalam data (0 = Melayu), kod suara, arah tulisan]
  const KLANG = [['en', ['Inggeris', 'English'], 1, 'en'], ['zh', ['Mandarin', 'Mandarin'], 5, 'zh-CN'], ['ta', ['Tamil', 'Tamil'], 6, 'ta-IN'], ['ar', ['Arab', 'Arabic'], 7, 'ar-SA'], ['de', ['Jerman', 'German'], 8, 'de-DE'], ['ja', ['Jepun', 'Japanese'], 9, 'ja-JP']];
  const maksud = (k) => L(k[2], (window.KAMUS_EN || {})[k[0]] || k[2]);
  const KM = { q: '', t: 0, u: '', off: null };
  const kfold = (s) => s.normalize('NFD').replace(/[\u0300-\u036f\u064b-\u0652]/g, '').replace(/[ʿʾ'’\-\s]/g, '').toLowerCase();
  let kIndex = null;
  function kamusOff() { if (!KM.off) { try { KM.off = JSON.parse(localStorage.getItem('sj_kamus') || '[]'); } catch { KM.off = []; } } return KM.off; }
  function kamusList() {
    if (!kIndex) kIndex = KAMUS.map((k) => [k[0], k[1], maksud(k), ...k.slice(5, 10).flat()].map((x) => kfold(x)));
    const q = kfold(KM.q.trim()), off = kamusOff();
    let ix = KAMUS.map((_, i) => i).filter((i) => (!KM.t || KAMUS[i][3] === KM.t) && (!KM.u || `${KAMUS[i][3]}-${KAMUS[i][4]}` === KM.u));
    if (q) {
      const rank = (i) => { const f = kIndex[i]; if (f[0].startsWith(q)) return 0; if (f.some((x, n) => n !== 2 && x.startsWith(q))) return 1; if (f.some((x, n) => n !== 2 && x.includes(q))) return 2; return f[2].includes(q) ? 3 : 9; };
      ix = ix.map((i) => [rank(i), i]).filter((x) => x[0] < 9).sort((x, y) => x[0] - y[0] || x[1] - y[1]).map((x) => x[1]);
    }
    if (!ix.length) return '<div class="nbox tip">Tiada perkataan dijumpai. Cuba ejaan lain atau pilih <b>Semua</b>.</div>';
    const say = (i, l, name) => ('speechSynthesis' in window ? `<button class="ksay" data-act="ksay" data-i="${i}" data-l="${l}" aria-label="Dengar sebutan ${name}">🔊</button>` : '');
    return `<p class="fine">${ix.length} perkataan</p><div class="kgrid">${ix.map((i) => { const k = KAMUS[i], u = unitOf(k[3], k[4]); return `
      <article class="kcard"><header><h3>${esc(k[0])}</h3>${say(i, 'ms', L('Melayu', 'Malay'))}</header><p>${esc(maksud(k))}.</p>
        <dl>${KLANG.filter((l) => !off.includes(l[0])).map(([l, name, n]) => { const v = [].concat(k[n]), un = k[10].includes(l), sub = v.slice(1).filter(Boolean).join(' · '); return `<div><dt>${L(...name)}</dt><dd><span lang="${l === 'zh' ? 'zh-Hans' : l}"${l === 'ar' ? ' dir="rtl"' : ''}>${esc(v[0])}</span>${sub ? `<small>${esc(sub)}</small>` : ''}${un ? '<em class="kun">Belum disahkan</em>' : ''}</dd>${say(i, l, L(...name))}</div>`; }).join('')}</dl>
        <a class="fine" href="#/unit/${k[3]}/${k[4]}">Tahun ${k[3]} · ${u ? u.title : ''}</a></article>`; }).join('')}</div>`;
  }
  function viewKamus(params) {
    const u = params.get('u') || '', un = u && unitOf(+u.split('-')[0], u.split('-')[1]);
    if (un && KM.u !== u) KM.q = '';
    KM.u = un ? u : ''; if (un) KM.t = 0;
    const off = kamusOff();
    return shell(`
      <h2 class="page-t">📚 Kamus Sejarah</h2>
      <p class="lead">${KAMUS.length} perkataan penting Sejarah dalam tujuh bahasa. Cari dalam mana-mana bahasa.</p>
      <label class="ksearch"><span>Cari perkataan</span><input id="kq" type="search" autocomplete="off" value="${esc(KM.q)}" placeholder="Contoh: kemerdekaan, flag, 学校"></label>
      ${un ? `<p class="kchips"><b>Topik: ${un.title}</b> <a class="btn sm" href="#/kamus">Tunjuk semua topik</a></p>`
        : `<div class="kchips" role="group" aria-label="Tahun">${[0, ...YEARS].map((y) => `<button class="btn sm ${KM.t === y ? 'dark' : ''}" data-act="kyear" data-y="${y}" aria-pressed="${KM.t === y}">${y ? 'Tahun ' + y : 'Semua'}</button>`).join('')}</div>`}
      <div class="kchips" role="group" aria-label="Bahasa yang ditunjukkan"><span class="fine">Tunjuk bahasa:</span>${KLANG.map(([l, name]) => `<button class="btn sm ${off.includes(l) ? '' : 'dark'}" data-act="klang" data-l="${l}" aria-pressed="${!off.includes(l)}">${L(...name)}</button>`).join('')}</div>
      <p class="fine"><em class="kun">Belum disahkan</em> bermaksud terjemahan itu belum dijumpai dalam rujukan kami. Sila semak dengan guru bahasa. Rujukan: Wiktionary, CC-CEDICT, EJDict, glosari sejarah NYU dan Wikipedia. Sebutan Tamil ditulis secara anggaran.</p>
      <div id="klist" aria-live="polite">${kamusList()}</div>`, '#/kamus');
  }
  function kamusSay(i, l) {
    const k = KAMUS[i], K = KLANG.find((x) => x[0] === l), code = K ? K[3] : 'ms-MY', text = K ? [].concat(k[K[2]])[0] : k[0];
    const vs = speechSynthesis.getVoices(), two = code.slice(0, 2);
    const v = vs.find((x) => x.lang.replace('_', '-') === code) || vs.find((x) => x.lang.slice(0, 2) === two) || (two === 'ms' && vs.find((x) => x.lang.slice(0, 2) === 'id'));
    if (!v) { toast(LG.L(`Suara bahasa ${K ? K[1][0] : 'Melayu'} tiada pada peranti ini.`, `This device has no ${K ? K[1][1] : 'Malay'} voice.`)); return; }
    const s = new SpeechSynthesisUtterance(text); s.voice = v; s.lang = v.lang; s.rate = .85; speechSynthesis.cancel(); speechSynthesis.speak(s);
  }

  // ----- games -----
  function viewGames(params) {
    const t = +(params.get('t') || S.p.tahun), g = S.p.games || {};
    return shell(`
      <h2 class="page-t">🎮 Sudut Permainan</h2>
      <p class="lead">Belajar sambil bermain! Setiap kali tersilap, permainan akan menerangkan jawapan supaya kamu faham.</p>
      ${tahunTabs(t, '#/main?t=')}
      <section class="units games">${window.GAMES.list.map((x) => `
        <a class="unit gamecard" href="#/main/${x.id}?t=${t}">
          <span class="uicon">${x.icon}</span><span class="utitle">${x.name}</span>
          <span class="umeta">${x.desc}</span>
          <span class="umeta"><b>🏆 Rekod: ${g[x.id + '-' + t] || 0}</b></span>
        </a>`).join('')}</section>`, '#/main');
  }
  function viewGame(id, params) {
    const t = +(params.get('t') || S.p.tahun), x = window.GAMES.list.find((y) => y.id === id);
    if (!x) return viewGames(params);
    return shell(`<div class="crumbs"><a href="#/main?t=${t}">‹ Sudut Permainan</a> · ${T(t)}</div>
      <div class="game-title"><h2 class="page-t">${x.icon} ${x.name}</h2><div class="sndsw"><button data-act="snd" class="${window.SFX && SFX.enabled ? 'on' : ''}" title="Bunyi">${window.SFX && SFX.enabled ? '🔊' : '🔇'}</button><button data-act="mus" class="${window.SFX && SFX.music ? 'on' : ''}" title="Muzik">🎵</button></div></div><div id="gameArea"></div>`, '#/main');
  }
  function gameDone(id, t, score, detail) {
    S.p.games = S.p.games || {};
    const k = id + '-' + t, best = S.p.games[k] || 0, rec = score > best;
    if (rec || !(k in S.p.games)) S.p.games[k] = Math.max(best, score);
    S.p.xp += score * 3; touchStreak(); Store.put(S.p);
    if (rec && score > 0) confetti();
    if ((rec && score > 0) || score >= 10) award(0, rec ? `Rekod baharu dalam permainan: ${score}` : `Skor hebat dalam permainan: ${score}`);
    const area = $('#gameArea'); if (!area) return;
    area.insertAdjacentHTML('beforeend', `<div class="gover"><div class="gover-c">
      <div class="big-score great">${score}</div><h2>${rec && score ? '🏆 Rekod baharu!' : 'Tamat! 👏'}</h2><p>${esc(detail)} · +${score * 3} ⭐</p>
      <div class="actions-row center"><a class="btn primary" href="#/main/${id}?t=${t}&r=${Date.now()}">🔁 Main lagi</a><a class="btn" href="#/main?t=${t}">🎮 Permainan lain</a></div></div></div>`);
  }

  // ----- profile -----
  function viewProfile() {
    const p = S.p;
    return shell(`
      <h2 class="page-t">👤 Profil & Tetapan</h2>
      <div class="grid2">
        <form class="card" id="profForm">
          <h3>Maklumat murid</h3>
          <div class="langrow"><span data-raw>Bahasa / Language</span>${langSwitch()}</div>
          <label>Nama<input name="name" value="${esc(p.name)}" maxlength="40"></label>
          ${dobPicker(p.dob || '', false)}
          <label>Tahun<select name="tahun"><option value="auto" ${p.tahunAuto !== false ? 'selected' : ''}>Automatik (${p.dob ? T(tahunFromDob(p.dob)) : '—'})</option>${YEARS.map((t) => `<option ${p.tahunAuto === false && t === p.tahun ? 'selected' : ''} value="${t}">${T(t)}</option>`).join('')}</select></label>
          <label class="check"><input type="checkbox" name="sound" ${window.SFX && SFX.enabled ? 'checked' : ''}> 🔊 Bunyi kesan</label>
          <label class="check"><input type="checkbox" name="music" ${window.SFX && SFX.music ? 'checked' : ''}> 🎵 Muzik latar permainan</label>
          <button class="btn primary" type="submit">Simpan</button>
        </form>
        <div class="card">
          <h3>Simpanan data</h3>
          ${p.owner ? `<div class="synccode"><span>☁️ Akaun</span><b>${esc(Sync.user ? Sync.user.email : '')}</b></div><p>Kemajuan disimpan di awan dan boleh dibuka pada peranti lain dengan akaun ini.</p>`
            : `<div class="synccode guest"><span>👤 Tetamu</span><b>Peranti ini sahaja</b></div><p>${Sync.enabled ? 'Data tetamu hanya disimpan dalam peranti ini. Daftar atau log masuk untuk menyimpannya di awan — kemajuan sekarang akan dipindahkan.' : 'Log masuk awan belum disambungkan, jadi data disimpan pada peranti ini. Guna sandaran untuk pindah ke peranti lain.'}</p>${Sync.enabled ? `<div class="actions-row"><button class="btn primary" data-act="upgrade">☁️ Daftar / Log masuk</button></div>` : ''}`}
          <div class="actions-row">
            <button class="btn" data-act="export">⬇️ Muat turun sandaran</button>
            <label class="btn">⬆️ Pulihkan sandaran<input type="file" accept="application/json,.json" id="importFile" hidden></label>
          </div>
          <h3 style="margin-top:20px">Akaun</h3>
          <div class="actions-row">
            ${p.owner ? `<button class="btn" data-act="kids">👨‍👩‍👧 Tukar anak</button>` : ''}
            <button class="btn" data-act="logout">🚪 ${p.owner ? 'Log keluar' : 'Tukar murid'}</button>
            <button class="btn danger" data-act="reset-data">🗑️ Padam kemajuan</button>
          </div>
          <details class="danger-zone"><summary>⚠️ Zon bahaya</summary>
            <p class="fine">${p.owner ? 'Padam murid ini sahaja, atau padam keseluruhan akaun beserta semua data anak di awan.' : 'Padam profil tetamu ini daripada peranti ini.'}</p>
            <div class="actions-row">
              <button class="btn danger" data-act="del-pupil">❌ ${p.owner ? 'Padam murid ini' : 'Padam profil tetamu'}</button>
              ${p.owner ? `<button class="btn danger solid" data-act="del-account">🗑️ Padam akaun</button>` : ''}
            </div>
          </details>
        </div>
      </div>
      <div class="card"><h3>📱 Pasang sebagai aplikasi</h3>
        <p><b>Android / Chrome:</b> menu ⋮ → <i>Install app / Tambah ke skrin utama</i>.<br><b>iPhone / iPad (Safari):</b> butang Kongsi → <i>Add to Home Screen</i>.<br><b>Komputer (Chrome/Edge):</b> ikon pasang ⊕ di bar alamat.</p>
        ${S.deferredInstall ? `<button class="btn primary" data-act="install">⬇ Pasang sekarang</button>` : ''}
      </div>`, '#/profil');
  }

  // ---------------- printing ----------------
  const header = (title, t, extra = '') => `<div class="ph"><div class="ph-school">${esc(CFG.schoolName || '')}</div><h1>${title}</h1><div class="ph-sub">${SUBJ} ${T(t)}${extra}</div>
    <div class="ph-fields"><span>Nama: <i></i></span><span>Kelas: <i class="s"></i></span><span>Tarikh: <i class="s"></i></span></div></div>`;
  function printQuestions(title, t, qs, { key = true, code = '', fmt = 'ws' } = {}) {
    const objQ = qs.filter((q) => !q.subj), subQ = qs.filter((q) => q.subj);
    const totalMarks = qs.reduce((a, q) => a + marksOf(q), 0);
    let no = 0;
    const objHtml = objQ.map((q) => `<div class="pq"><div class="pq-n">${++no}.</div><div class="pq-b">${q.kbat ? '<span class="ptag">KBAT</span>' : ''}${math(q.q)}<div class="pch">${q.choices.map((c, j) => `<span><b>${LET[j]}</b> ${math(c)}</span>`).join('')}</div></div></div>`).join('');
    const subHtml = subQ.map((q) => `<div class="pq subjq"><div class="pq-n">${++no}.</div><div class="pq-b">${q.kbat ? '<span class="ptag">KBAT</span>' : ''}<span class="pmk">[${marksOf(q)} markah]</span>${math(q.q)}<div class="ansline">Jawapan: <i></i></div></div></div>`).join('');
    const both = objQ.length && subQ.length;
    const sec = (name, n, m) => `<div class="psec">${name} <span>(${n} soalan · ${m} markah)</span></div>`;
    const body = (objQ.length ? (both ? sec('Bahagian A — Objektif', objQ.length, objQ.length) : '') + objHtml : '') + (subQ.length ? (both ? '<div class="pbreak"></div>' + sec('Bahagian B — Subjektif', subQ.length, subQ.reduce((a, q) => a + marksOf(q), 0)) : '') + subHtml : '');
    let k = 0;
    const keyRow = (q) => { k++; return `<tr><td>${k}</td><td>${q.subj ? '' : `<b>${LET[q.choices.indexOf(q.answer)]}</b><br>`}${q.answer}</td><td>${q.steps.join('. ').replace(/\.\. /g, '. ')}</td><td>1</td></tr>`; };
    const keyHtml = key ? `<div class="pbreak"></div><div class="ph"><h1>Skema Jawapan</h1><div class="ph-sub">${title} · ${T(t)}${code ? ' · ' + 'Kod' + ' ' + code : ''} · Jumlah ${totalMarks} markah</div></div>
      ${objQ.length ? `<div class="pkey-quick">${objQ.map((q, i) => `<span>${i + 1}. <b>${LET[q.choices.indexOf(q.answer)]}</b></span>`).join('')}</div>` : ''}
      <table class="pkey"><tr><th>No.</th><th>Jawapan</th><th>Penerangan</th><th>Markah</th></tr>${[...objQ, ...subQ].map(keyRow).join('')}</table>
      ${subQ.length ? '<p class="fine">Terima jawapan lain yang membawa maksud yang sama. Jangan potong markah kerana ejaan kecil.</p>' : ''}` : '';
    const instr = fmt === 'test' ? `<div class="pinstr">Arahan: Jawab <b>semua</b> soalan.${objQ.length ? ' Bahagian objektif: bulatkan jawapan yang betul.' : ''}${subQ.length ? ' Bahagian subjektif: tulis jawapan pada ruang yang disediakan.' : ''} Masa: ${Math.round(objQ.length * 1 + subQ.length * 1.5)} minit.</div>` : '';
    doPrint(`${header(title, t, code ? ` · Kod set: ${code}` : '')}${instr}<div class="pmark">Markah: ______ / ${totalMarks}</div><div class="pqs">${body}</div>${keyHtml}`, `${title} ${T(t)}`);
  }
  function printNotes(t, ids) {
    const html = ids.map((id) => { const u = unitOf(t, id); return `<section class="pnote"><h2>${u.icon} ${u.title}</h2>${math(u.notes())}</section>`; }).join('<div class="pbreak"></div>');
    doPrint(`<div class="ph"><div class="ph-school">${esc(CFG.schoolName || '')}</div><h1>${ids.length > 1 ? `Buku Nota ${SUBJ}` : `Nota ${SUBJ}`}</h1><div class="ph-sub">${T(t)}</div></div>${html}`, `Nota ${SUBJ} ${T(t)}`);
  }
  function printReport() {
    const p = S.p, rows = [];
    YEARS.forEach((t) => C[t].units.forEach((u) => { const pr = unitProg(t, u.id); if (pr.n) rows.push(`<tr><td>${T(t)}</td><td>${u.title}</td><td>${pr.n}</td><td>${pr.pct}%</td><td>${pr.best}%</td></tr>`); }));
    const tp = (x) => pct(x.marks ?? x.score, x.maxMarks || x.n);
    doPrint(`<div class="ph"><div class="ph-school">${esc(CFG.schoolName || '')}</div><h1>Laporan Kemajuan ${SUBJ}</h1><div class="ph-sub">${esc(p.name)}${p.dob ? ' · ' + 'Lahir' + ' ' + esc(p.dob) : ''} · ${T(p.tahun)} · Dicetak ${fmtDate(Date.now())}</div></div>
      <h3>Penguasaan topik</h3><table class="pkey"><tr><th>Tahun</th><th>Topik</th><th>Soalan</th><th>Ketepatan</th><th>Latihan terbaik</th></tr>${rows.join('') || `<tr><td colspan=5>Tiada data</td></tr>`}</table>
      <h3>Sejarah ujian</h3><table class="pkey"><tr><th>Tarikh</th><th>Tahun</th><th>Kod</th><th>Markah</th><th>Gred</th></tr>${p.tests.slice(0, 40).map((x) => `<tr><td>${fmtDate(x.date)}</td><td>${x.t}</td><td>${x.code}</td><td>${x.marks ?? x.score}/${x.maxMarks || x.n} (${tp(x)}%)</td><td>${grade(tp(x))[0]}</td></tr>`).join('') || `<tr><td colspan=5>Tiada ujian</td></tr>`}</table>
      <p class="fine">Tandatangan ibu bapa: ____________________ &nbsp;&nbsp; Tandatangan guru: ____________________</p>`, `Laporan ${p.name}`);
  }
  const inFrame = (() => { try { return window.self !== window.top; } catch (e) { return true; } })();
  let dl = null; // kebenaran muat turun apabila laman dibuka dalam Claude
  if (window.claude && window.claude.use) Promise.resolve(window.claude.use('downloads')).then((d) => { dl = d || null; }).catch(() => {});
  const safeName = (x) => String(x).normalize('NFD').replace(/[^\w\s-]/g, '').trim().replace(/\s+/g, '-').slice(0, 70) || 'dokumen';
  async function saveFile(filename, data, type) {
    if (dl) { try { await dl.save({ filename, data }); toast('✅ Fail disimpan.'); return true; } catch (e) { if (e && e.code === 'declined') { toast('Muat turun dibatalkan.'); return false; } console.warn('downloads', e); } }
    if (inFrame) { toast('⚠️ Muat turun tidak dibenarkan di sini.'); return false; }
    const u = URL.createObjectURL(new Blob([data], { type })), l = document.createElement('a');
    l.href = u; l.download = filename; document.body.appendChild(l); l.click(); l.remove(); setTimeout(() => URL.revokeObjectURL(u), 2000); return true;
  }
  function printFile(title) { // satu fail HTML lengkap yang boleh dicetak dari mana-mana pelayar
    let css = ''; for (const sh of document.styleSheets) { try { css += [...sh.cssRules].map((r) => r.cssText).join('\n'); } catch (e) { /* helaian gaya luar */ } }
    return `<!DOCTYPE html><html lang="${L('ms', 'en')}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(title)}</title><style>${css.replace(/<\//g, '<\\/')}</style></head><body class="printfile"><div class="pbar"><b>${esc(title)}</b><button class="btn primary" onclick="window.print()">${L('🖨️ Cetak / Simpan PDF', '🖨️ Print / Save PDF')}</button></div><div class="paper">${$('#print').innerHTML}</div></body></html>`;
  }
  function doPrint(html, title) {
    html = LG.html(html); title = LG.tr(title);
    const el = $('#print'); el.innerHTML = `<div class="pdoc">${html}<div class="pfoot">${esc(APP)} · ${L(`${SUBJ} KSSR`, `KSSR ${SUBJ} (History)`)}</div></div>`;
    const old = $('.pview'); old && old.remove();
    const d = document.createElement('div'); d.className = 'pview modal'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', 'Pratonton cetakan');
    d.innerHTML = `<div class="pbar"><b>🖨️ ${esc(title)}</b><div class="pbar-b">${inFrame ? '' : '<button class="btn primary sm" data-p="print">🖨️ Cetak / PDF</button>'}<button class="btn sm ${inFrame ? 'primary' : ''}" data-p="save">⬇️ Muat turun fail cetakan</button><button class="btn sm" data-p="close">✖ Tutup</button></div></div>
      ${inFrame ? '<p class="fine pinfo">Untuk mencetak: muat turun fail ini, buka fail itu, kemudian tekan <b>Cetak / Simpan PDF</b>.</p>' : ''}<div class="paper">${el.innerHTML}</div>`;
    document.body.appendChild(d); document.body.classList.add('noscroll');
    const close = () => { d.remove(); document.body.classList.remove('noscroll'); document.removeEventListener('keydown', key); };
    const key = (e) => { if (e.key === 'Escape') close(); };
    document.addEventListener('keydown', key); window.addEventListener('hashchange', close, { once: true });
    d.querySelector('[data-p=close]').onclick = close;
    d.querySelector('[data-p=save]').onclick = () => saveFile(safeName(title) + '.html', printFile(title), 'text/html');
    const p = d.querySelector('[data-p=print]');
    if (p) p.onclick = () => { const o = document.title; document.title = title; document.body.classList.add('printing'); setTimeout(() => { try { window.print(); } catch (e) { /* disekat */ } setTimeout(() => { document.title = o; document.body.classList.remove('printing'); }, 400); }, 100); };
  }

  // ---------------- router ----------------
  function render() {
    const raw = location.hash.slice(1) || '/';
    const [path, qs] = raw.split('?');
    const params = new URLSearchParams(qs || '');
    const parts = path.split('/').filter(Boolean);
    const app = $('#app');
    if (S.tick && parts[0] !== 'ujian') clearInterval(S.tick);
    window.GAMES && window.GAMES.stop();
    window.ANIM.stop();
    if (!S.p) { app.innerHTML = Sync.user && parts[0] === 'anak' ? viewChildren() : viewLogin(); S.navFresh = false; return; }
    if (S.p.streak && S.p.streak.last !== today()) { touchStreak(); Store.put(S.p); } // daily gift when the app is opened
    let html;
    switch (parts[0]) {
      case undefined: html = viewHome(); break;
      case 'tahun': html = viewHome(+parts[1] || S.p.tahun); break;
      case 'unit': html = viewUnit(+parts[1], parts[2]); break;
      case 'latihan': {
        const t = +parts[1], id = parts[2];
        if (!unitOf(t, id)) { html = viewHome(); break; }
        const subj = params.get('m') === 's', kb = params.get('k') === '1';
        const s = S.session;
        // a NEW random set every time the page is opened (fixes repeated questions)
        if (S.navFresh || !s || s.t !== t || s.id !== id || s.subj !== subj || s.kbatOnly !== kb) startPractice(t, id, kb, subj);
        html = viewPractice(); break;
      }
      case 'ujian':
        if (parts[1] === 'jalan') { html = viewTestRun(); setTimeout(startTimer, 0); }
        else if (parts[1] === 'hasil') html = viewTestResult();
        else html = viewTestSetup(params);
        break;
      case 'kamus': html = viewKamus(params); break;
      case 'animasi': html = parts[1] ? viewAnim(parts[1], params) : viewAnims(params); break;
      case 'album': html = viewAlbum(); break;
      case 'sijil': html = viewCerts(); break;
      case 'main': html = parts[1] ? viewGame(parts[1], params) : viewGames(params); break;
      case 'cetak': html = viewPrint(params); break;
      case 'laporan': html = viewReport(); break;
      case 'profil': html = viewProfile(); break;
      default: html = viewHome();
    }
    S.navFresh = false;
    app.innerHTML = html;
    if (parts[0] === 'animasi' && $('.animbox')) window.ANIM.mount($('.animbox'), { toast });
    if (parts[0] === 'main' && parts[1] && $('#gameArea')) { const t = +(params.get('t') || S.p.tahun), id = parts[1]; window.GAMES.start(id, $('#gameArea'), t, (sc, det) => gameDone(id, t, sc, det)); }
    const inp = $('#subjForm input[name=ans]:not([disabled])') || $('#testSubj input[name=ans]'); if (inp && window.innerWidth > 820) inp.focus();
    window.scrollTo(0, 0);
  }
  function rerenderKeepScroll() { const y = window.scrollY; render(); window.scrollTo(0, y); }

  // ---------------- events ----------------
  document.addEventListener('submit', async (e) => {
    const f = e.target; e.preventDefault();
    const d = Object.fromEntries(new FormData(f).entries());
    if (f.id === 'loginForm') {
      const name = (d.name || '').trim(), dob = d.dob || '';
      if (name.length < 2) { $('#loginErr').textContent = 'Sila isi nama murid.'; return; }
      if (!/^\d{4}-\d{2}-\d{2}$/.test(dob)) { $('#loginErr').textContent = 'Sila pilih tarikh lahir.'; return; }
      const auto = d.tahun === 'auto';
      let p = Store.findByNameDob(name, dob);
      if (!p) p = newProfile(name, dob, auto ? tahunFromDob(dob) : +d.tahun, auto);
      else if (!auto) { p.tahunAuto = false; p.tahun = +d.tahun; }
      S.p = syncTahun(p); S.navFresh = true; Store.put(p); go('#/'); render(); toast(`Selamat datang, ${esc(p.name)}! 🎉`);
    }
    if (f.id === 'signinForm' || f.id === 'signupForm') {
      const err = $('#authErr'), btn = f.querySelector('button[type=submit]');
      const email = (d.email || '').trim().toLowerCase();
      if (f.id === 'signupForm' && d.pw !== d.pw2) { err.textContent = 'Kata laluan tidak sama.'; return; }
      if (f.id === 'signupForm' && !S.upgrade && ((d.name || '').trim().length < 2 || !/^\d{4}-\d{2}-\d{2}$/.test(d.dob || ''))) { err.textContent = 'Sila isi nama dan tarikh lahir murid.'; return; }
      btn.disabled = true; const old = btn.textContent; btn.textContent = '…';
      try {
        if (f.id === 'signupForm') await Sync.signUp(email, d.pw); else await Sync.signIn(email, d.pw);
        if (S.upgrade) { // move guest progress into the account
          const g = Store.get(S.upgrade); S.upgrade = null;
          if (g && !g.owner) { g.owner = Sync.user.uid; Store.put(g); await Sync.saveNow(g); S.p = g; S.navFresh = true; go('#/'); render(); toast('☁️ Kemajuan dipindahkan ke akaun anda'); return; }
        }
        if (f.id === 'signupForm') { // first pupil created together with the account
          const auto = d.tahun === 'auto', kid = newProfile(d.name.trim(), d.dob, auto ? tahunFromDob(d.dob) : +d.tahun, auto); kid.owner = Sync.user.uid;
          try { await Sync.saveNow(kid); } catch (e2) { console.warn(e2); }
          S.p = syncTahun(kid); S.navFresh = true; Store.put(kid); go('#/'); render(); toast(`Selamat datang, ${esc(kid.name)}! 🎉`); return;
        }
        toast(`☁️ ${esc(email)}`); openChildren();
      } catch (e) { err.textContent = e.message; btn.disabled = false; btn.textContent = old; }
    }
    if (f.id === 'childForm') {
      const name = (d.name || '').trim(), dob = d.dob || '';
      if (name.length < 2 || !/^\d{4}-\d{2}-\d{2}$/.test(dob)) { $('#childErr').textContent = 'Isi nama dan tarikh lahir.'; return; }
      const auto = d.tahun === 'auto';
      const p = newProfile(name, dob, auto ? tahunFromDob(dob) : +d.tahun, auto); p.owner = Sync.user.uid;
      try { await Sync.saveNow(p); } catch (e) { toast('⚠️ ' + esc(e.message)); }
      S.p = syncTahun(p); S.navFresh = true; Store.put(p); go('#/'); render(); toast(`Selamat datang, ${esc(p.name)}! 🎉`);
    }
    if (f.id === 'subjForm') {
      const s = S.session; if (!s || s.picks[s.i] !== undefined) return;
      const v = (d.ans || '').trim(); if (!v) { toast('Tulis jawapan dahulu.'); return; }
      s.picks[s.i] = v; const ok = isRight(s.qs[s.i], v); if (ok) s.correct++;
      beep(ok); rerenderKeepScroll();
      const fb = $('.feedback'); fb && fb.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
    if (f.id === 'testSubj') { saveSubj(); const Tt = S.test; if (Tt.i < Tt.n - 1) { Tt.i++; render(); startTimer(); } else submitTest(false); }
    if (f.id === 'testForm') { const code = makeCode(+d.t, +d.n, !!d.kbat, d.kind); if (startTest(code, !!d.timer)) go('#/ujian/jalan'); }
    if (f.id === 'codeForm') { if (startTest(d.code, !!d.timer)) go('#/ujian/jalan'); }
    if (f.id === 'profForm') { S.p.name = d.name.trim() || S.p.name; if (d.dob) S.p.dob = d.dob; if (d.tahun === 'auto') { S.p.tahunAuto = true; syncTahun(S.p); } else { S.p.tahunAuto = false; S.p.tahun = +d.tahun; } S.p.sound = !!d.sound; if (window.SFX) { SFX.enabled = !!d.sound; SFX.music = !!d.music; } Store.put(S.p); toast('✅ Disimpan'); render(); }
    if (f.id === 'wsForm') {
      const t = +d.t, ids = new FormData(f).getAll('u');
      if (!ids.length) { toast('Pilih sekurang-kurangnya satu topik.'); return; }
      let code = (d.code || '').trim().toUpperCase();
      if (code && !parseCode(code)) { toast('Kod set tidak sah.'); return; }
      const given = !!code;
      if (!code) code = makeCode(t, +d.n, !!d.kbat, d.kind);
      const g = genTest(code, given ? null : ids);
      printQuestions(d.fmt === 'test' ? 'Kertas Ujian' : 'Lembaran Kerja', g.t, g.qs, { key: !!d.key, code, fmt: d.fmt });
    }
  });

  document.addEventListener('input', (e) => {
    if (e.target.id === 'kq') { KM.q = e.target.value; $('#klist').innerHTML = kamusList(); return; }
    if (e.target.id === 'dobIn') {
      const v = e.target.value, box = $('#tahunDetect'); if (!box) return;
      if (!/^\d{4}/.test(v)) { box.textContent = ''; return; }
      const age = ageThisYear(v), t = tahunFromDob(v);
      box.innerHTML = age < Y0 + 6 ? `🧒 Umur ${age} tahun ini. Subjek ${SUBJ} bermula di <b>Tahun ${Y0}</b>, jadi app akan bermula di Tahun ${Y0}.` : age > Y1 + 6 ? `🎓 Umur ${age} tahun ini. App akan guna <b>Tahun ${Y1}</b> (ulang kaji).` : `✅ Umur ${age} tahun ini → <b>Tahun ${t}</b>`;
    } if (e.target.closest('#testSubj')) { saveSubj(); const dots = document.querySelectorAll('.dot'); const Tt = S.test; if (dots[Tt.i]) dots[Tt.i].classList.toggle('ans', !!Tt.picks[Tt.i]); } });

  document.addEventListener('click', async (e) => {
    const b = e.target.closest('[data-act]'); if (!b) return;
    const a = b.dataset.act;
    if (a === 'pick') {
      const s = S.session; if (s.picks[s.i] !== undefined) return;
      const i = +b.dataset.i; s.picks[s.i] = i;
      const ok = isRight(s.qs[s.i], i); if (ok) s.correct++;
      beep(ok); rerenderKeepScroll();
      const fb = $('.feedback'); fb && fb.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
    if (a === 'next') { const s = S.session; s.i++; if (s.i >= s.qs.length) { recordPractice(); if (pct(s.correct, s.qs.length) >= 80) confetti(); } render(); }
    if (a === 'ksay') { kamusSay(+b.dataset.i, b.dataset.l); return; }
    if (a === 'kyear') { KM.t = +b.dataset.y; rerenderKeepScroll(); return; }
    if (a === 'lang') { setLang(b.dataset.l); return; }
    if (a === 'klang') { const o = kamusOff(), l = b.dataset.l; KM.off = o.includes(l) ? o.filter((x) => x !== l) : [...o, l]; try { localStorage.setItem('sj_kamus', JSON.stringify(KM.off)); } catch { /* storan penuh */ } rerenderKeepScroll(); return; }
    if (a === 'again') { const s = S.session; const subj = b.dataset.subj ? b.dataset.subj === '1' : s.subj; const href = practiceHref(s, subj); S.navFresh = true; if (location.hash === href) render(); else go(href); }
    if (a === 'tpick') { const Tt = S.test; Tt.picks[Tt.i] = +b.dataset.i; if (Tt.i < Tt.n - 1) { const kini = Tt.i; setTimeout(() => { if (Tt.done || S.test !== Tt || Tt.i !== kini) return; Tt.i++; render(); startTimer(); }, 220); } rerenderKeepScroll(); startTimer(); }
    if (a === 'tnext') { saveSubj(); S.test.i = Math.min(S.test.n - 1, S.test.i + 1); render(); startTimer(); }
    if (a === 'tprev') { saveSubj(); S.test.i = Math.max(0, S.test.i - 1); render(); startTimer(); }
    if (a === 'goto') { saveSubj(); S.test.i = +b.dataset.i; render(); startTimer(); }
    if (a === 'tsubmit') submitTest(false);
    if (a === 'print-notes') printNotes(+b.dataset.t, [b.dataset.id]);
    if (a === 'print-allnotes') printNotes(+b.dataset.t, C[+b.dataset.t].units.map((u) => u.id));
    if (a === 'print-ws') { const t = +b.dataset.t, code = makeCode(t, 20, true, 'C'); const g = genTest(code, [b.dataset.id]); printQuestions(`Lembaran Kerja: ${unitOf(t, b.dataset.id).title}`, t, g.qs, { code }); }
    if (a === 'print-kbat') { const t = +b.dataset.t; const code = makeCode(t, 10, true, 'O'); const g = genTest(code, ['kbat']); printQuestions('Set Soalan KBAT', t, g.qs, { code, fmt: 'test' }); }
    if (a === 'print-session') { const s = S.session; printQuestions(`Latihan: ${unitOf(s.t, s.id).title}`, s.t, s.qs, {}); }
    if (a === 'print-test-result') { const Tt = S.test; printQuestions('Kertas Ujian', Tt.t, Tt.qs, { code: Tt.code, fmt: 'test' }); }
    if (a === 'print-report') printReport();
    if (a === 'review-test') {
      const x = S.p.tests.find((y) => y.id === b.dataset.id); if (!x) return;
      const g = x.qs ? { ...parseCode(x.code), n: x.n, qs: x.qs } : genTest(x.code); if (!g) return;
      S.test = { ...g, picks: x.picks || [], i: 0, start: x.date - x.dur * 1000, done: true, score: x.score, marks: x.marks ?? x.score, maxMarks: x.maxMarks || x.n, dur: x.dur, limit: 0 };
      go('#/ujian/hasil');
    }
    if (a === 'switch') { const p = Store.get(b.dataset.id); if (p) { S.p = syncTahun(p); S.navFresh = true; Store.put(p); go('#/'); render(); pullLatest(); } }
    if (a === 'snd' && window.SFX) { SFX.enabled = !SFX.enabled; b.textContent = SFX.enabled ? '🔊' : '🔇'; b.classList.toggle('on', SFX.enabled); if (SFX.enabled) { SFX.correct(); if (SFX.music) SFX.startMusic(); } }
    if (a === 'mus' && window.SFX) { SFX.music = !SFX.music; b.classList.toggle('on', SFX.music); if (SFX.music && SFX.enabled) SFX.startMusic(Math.floor(Math.random() * 3)); }
    if (a === 'print-cert') { printCert(+b.dataset.t); return; }
    if (a === 'stksnd') { STICKERS.sound(b.dataset.id); b.classList.remove('wiggle'); void b.offsetWidth; b.classList.add('wiggle'); return; }
    if (a === 'del-pupil') {
      const pp = S.p;
      if (!(await ask(`Padam <b>${esc(pp.name)}</b> dan semua kemajuan, ujian dan pelekatnya? Tindakan ini tidak boleh dibatalkan.`, 'Padam'))) return;
      try { if (pp.owner) await Sync.removeProfile(pp.id); } catch (err) { toast('⚠️ ' + esc(err.message)); return; }
      Store.remove(pp.id); S.p = null; S.session = null; S.test = null;
      toast('Profil dipadam.');
      if (pp.owner && Sync.user) openChildren(); else { go('#/'); render(); }
      return;
    }
    if (a === 'del-account') {
      const pw = await askPassword(`Padam akaun <b>${esc(Sync.user ? Sync.user.email : '')}</b> dan <b>semua</b> data anak di awan? Masukkan kata laluan untuk sahkan.`);
      if (!pw) return;
      const uid = Sync.user && Sync.user.uid;
      try { await Sync.deleteAccount(pw); } catch (err) { toast('⚠️ ' + esc(err.message)); return; }
      Store.list().forEach((id) => { const q = Store.get(id); if (q && q.owner === uid) Store.remove(id); });
      S.p = null; S.kids = null; S.session = null; S.test = null; S.loginTab = 'masuk';
      go('#/'); render(); toast('Akaun dan semua data telah dipadam.');
      return;
    }
    if (a === 'atab') { e.preventDefault(); S.loginTab = b.dataset.t; render(); return; }
    if (a === 'forgot') { e.preventDefault(); const em = ($('#signinForm') && $('#signinForm').email.value.trim()) || ''; if (!em) { $('#authErr').textContent = 'Isi e-mel dahulu, kemudian tekan "Lupa kata laluan?".'; return; } try { await Sync.resetPassword(em); $('#authErr').textContent = ''; toast('📧 Pautan set semula dihantar ke ' + esc(em)); } catch (err) { $('#authErr').textContent = err.message; } return; }
    if (a === 'pickkid') { const k = (S.kids || []).find((x) => x.id === b.dataset.id); if (k) { S.p = k; S.navFresh = true; Store.put(k); go('#/'); render(); } return; }
    if (a === 'kids') { openChildren(); return; }
    if (a === 'upgrade') { S.upgrade = S.p.id; S.loginTab = 'daftar'; S.p = null; Store.clearCurrent(); go('#/'); render(); return; }
    if (a === 'logout') { if (S.p && S.p.owner || (!S.p && Sync.user)) { try { await Sync.signOut(); } catch { /* */ } } S.kids = null; S.p = null; S.session = null; S.test = null; Store.clearCurrent(); go('#/'); render(); }
    if (a === 'reset-data') { if (await ask(`Padam semua kemajuan untuk ${esc(S.p.name)}? Tindakan ini tidak boleh dibatalkan.`, 'Padam')) { const p = { ...newProfile(S.p.name, S.p.dob, S.p.tahun, S.p.tahunAuto !== false), id: S.p.id, owner: S.p.owner, streak: { last: today(), count: 0 } }; /* keep today so no new daily gift */ S.p = p; Store.put(p); toast('Kemajuan dipadam.'); render(); } }
    if (a === 'export') { await saveFile(`sejarahmagik-${safeName(S.p.name)}.json`, JSON.stringify(S.p, null, 1), 'application/json'); return; }
    if (a === 'install' && S.deferredInstall) { S.deferredInstall.prompt(); await S.deferredInstall.userChoice; S.deferredInstall = null; render(); }
  });

  document.addEventListener('change', (e) => {
    if (e.target.id === 'importFile') {
      const f = e.target.files[0]; if (!f) return;
      f.text().then(async (txt) => {
        const d = JSON.parse(txt);
        if (!/^SJ-/.test(d.id || '') || !d.units) throw new Error('Fail bukan sandaran SejarahMagik.');
        if (S.p && d.id !== S.p.id && !(await ask(`Sandaran ini milik ${esc(d.name)}. Tukar ke profil itu?`))) return;
        S.p = syncTahun(Sync.merge(Store.get(d.id), d)); S.navFresh = true; Store.put(S.p); toast('✅ Sandaran dipulihkan'); go('#/'); render();
      }).catch((err) => toast('⚠️ ' + esc(err.message)));
    }
  });

  document.addEventListener('keydown', (e) => {
    if (/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)) return;
    const k = e.key.toUpperCase(), idx = 'ABCD'.indexOf(k) >= 0 ? 'ABCD'.indexOf(k) : '1234'.indexOf(k);
    if (idx >= 0 && !$('#gameArea')) { const btn = document.querySelectorAll('.choice')[idx]; btn && !btn.disabled && btn.click(); }
    if (e.key === 'Enter') { const n = $('[data-act="next"]'); n && n.click(); }
  });

  window.addEventListener('hashchange', () => { S.navFresh = true; render(); });
  window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); S.deferredInstall = e; if (S.p) rerenderKeepScroll(); });
  window.addEventListener('afterprint', () => document.body.classList.remove('printing'));

  // ---------------- bahasa ----------------
  function setLang(l) {
    if (LG.en === (l === 'en')) return;
    const path = location.hash.slice(2).split('?')[0].split('/'), s = S.session, Tt = S.test;
    saveSubj(); LG.set(l); kIndex = null;
    if (path[0] === 'latihan' && s && s.i < s.qs.length) { if (!s.picks.length) S.navFresh = true; else toast(L('Soalan yang sedang dijawab kekal. Set baharu akan menggunakan Bahasa Melayu.', 'The questions you are answering stay the same. The next set will be in English.')); }
    if (Tt) { const g = genTest(Tt.code); if (g && g.qs.length === Tt.qs.length && g.qs.every((q, i) => q.key === Tt.qs[i].key)) Tt.qs = g.qs; } // kod yang sama menghasilkan kertas yang sama dalam kedua-dua bahasa
    render(); if (path[0] === 'ujian' && path[1] === 'jalan') startTimer();
  }

  // ---------------- boot ----------------
  async function pullLatest() {
    if (!Sync.enabled || !S.p || !S.p.owner) return;
    try {
      await Sync.init();
      if (!Sync.user || Sync.user.uid !== S.p.owner) { S.p = null; Store.clearCurrent(); render(); return; } // signed out elsewhere
      const r = await Sync.pull(S.p.id); if (r) { S.p = syncTahun(Sync.merge(S.p, r)); Store.put(S.p); rerenderKeepScroll(); } else Sync.push(S.p);
    } catch (e) { console.warn('Sync failed (offline?)', e); }
  }
  async function boot() {
    const cur = Store.current();
    if (cur) S.p = Store.get(cur);
    if (S.p) { S.p.units = S.p.units || {}; S.p.tests = S.p.tests || []; S.p.streak = S.p.streak || { last: '', count: 0 }; S.p.games = S.p.games || {}; S.p.stickers = S.p.stickers || {}; S.p.certs = S.p.certs || {}; syncTahun(S.p); }
    render();
    if (Sync.enabled) {
      if (S.p && S.p.owner) pullLatest();
      else if (!S.p) Sync.init().then(() => { if (Sync.user && !S.p) openChildren(); }).catch(() => {});
    }
    // refresh when the user comes back to this tab/app (progress made on another device appears)
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') pullLatest(); });
  }
  boot();
  window.SJAPP = { S, genTest, parseCode, makeCode, checkAns };
})();
