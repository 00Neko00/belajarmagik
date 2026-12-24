/* EnglishMagik Menengah: main app (hash router, profiles, practice, tests, print, report, dictionary).
   Exam papers are in exam.js, speaking is in speak.js, games are in games.js. */
(function () {
  const { R, G } = window.ENGINE;
  const C = window.CURRICULUM;
  const CFG = window.EM_CONFIG || {};
  const Sync = window.Sync;
  const L = (a, b) => window.L(a, b);
  const $ = (s, el = document) => el.querySelector(s);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const math = (s) => String(s);
  const plain = (s) => String(s).replace(/<button[\s\S]*?<\/button>/g, '').replace(/<[^>]+>/g, ' ');
  const LET = 'ABCD';
  const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
  const fmtDate = (ms) => new Date(ms).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  const fmtDur = (s) => L(`${Math.floor(s / 60)} min ${s % 60} saat`, `${Math.floor(s / 60)} min ${s % 60} s`);
  const pct = (c, n) => (n ? Math.round((c / n) * 100) : 0);
  const unitOf = (t, id) => C[t] && C[t].units.find((u) => u.id === id);

  // ---------------- storage ----------------
  const Store = {
    key: (id) => 'emm_p_' + String(id).toLowerCase(),
    list() { try { return JSON.parse(localStorage.getItem('emm_list') || '[]'); } catch { return []; } },
    get(e) { try { return JSON.parse(localStorage.getItem(this.key(e))); } catch { return null; } },
    put(p) {
      p.updatedAt = Date.now();
      try {
        localStorage.setItem(this.key(p.id), JSON.stringify(p));
        const l = this.list().filter((x) => x !== p.id); l.unshift(p.id);
        localStorage.setItem('emm_list', JSON.stringify(l.slice(0, 12)));
        localStorage.setItem('emm_current', p.id);
      } catch (e) { toast(L('⚠️ Storan penuh atau disekat — muat turun sandaran di Profil.', '⚠️ Storage is full or blocked — download a backup from Profile.')); }
      Sync && Sync.push(p);
    },
    current() { try { return localStorage.getItem('emm_current'); } catch { return null; } },
    clearCurrent() { try { localStorage.removeItem('emm_current'); } catch { /* */ } },
    remove(id) { try { localStorage.removeItem(this.key(id)); localStorage.setItem('emm_list', JSON.stringify(this.list().filter((x) => x !== id))); if (localStorage.getItem('emm_current') === id) localStorage.removeItem('emm_current'); } catch { /* */ } },
    findByNameDob(name, dob) { return this.list().map((id) => this.get(id)).find((p) => p && p.dob === dob && normName(p.name) === normName(name)) || null; },
  };
  const normName = (n) => String(n || '').trim().toLowerCase().replace(/\s+/g, ' ');
  const newId = () => { const a = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; const r = (n) => Array.from({ length: n }, () => a[Math.floor(Math.random() * a.length)]).join(''); return `ENM-${r(4)}-${r(4)}-${r(4)}`; };
  // Malaysian schools: Form 1 in the calendar year the student turns 13.
  const ageThisYear = (dob) => new Date().getFullYear() - +String(dob).slice(0, 4);
  const tahunFromDob = (dob) => Math.min(5, Math.max(1, ageThisYear(dob) - 12));
  const syncTahun = (p) => { if (p && p.dob && p.tahunAuto !== false) p.tahun = tahunFromDob(p.dob); return p; };
  const newProfile = (name, dob, tahun, auto = true) => ({ id: newId(), name, dob, tahunAuto: auto, tahun: +tahun, createdAt: Date.now(), updatedAt: Date.now(), xp: 0, streak: { last: '', count: 0 }, units: {}, tests: [], games: {}, sound: true });

  const S = { p: null, session: null, test: null, deferredInstall: null, navFresh: true };

  // ---------------- helpers ----------------
  function toast(msg) { const t = $('#toast'); t.innerHTML = msg; t.classList.add('show'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 2600); }
  function go(h) { location.hash = h; }
  function ask(msg, yes, no) {
    return new Promise((res) => {
      const d = document.createElement('div'); d.className = 'gover modal';
      d.innerHTML = `<div class="gover-c"><p style="font-weight:800;font-size:18px">${msg}</p><div class="actions-row center"><button class="btn primary" data-y>${yes || L('Ya', 'Yes')}</button><button class="btn" data-n>${no || L('Batal', 'Cancel')}</button></div></div>`;
      document.body.appendChild(d);
      d.querySelector('[data-y]').onclick = () => { d.remove(); res(true); };
      d.querySelector('[data-n]').onclick = () => { d.remove(); res(false); };
    });
  }
    // friendly date-of-birth picker: Day / Month / Year dropdowns (year shows the school Year)
  const MONTHS = () => L(['Januari', 'Februari', 'Mac', 'April', 'Mei', 'Jun', 'Julai', 'Ogos', 'September', 'Oktober', 'November', 'Disember'], ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']);
  function dobPicker(val, detect = true) {
    const [y, m, d] = (val || '').split('-').map(Number), Y = new Date().getFullYear();
    const years = []; for (let yy = Y - 11; yy >= Y - 20; yy--) years.push(yy);
    const tLabel = (yy) => { const age = Y - yy; return age < 13 ? 'primary' : age > 17 ? 'F5+' : `Form ${age - 12}`; };
    return `<fieldset class="dob"><legend>🎂 ${L('Tarikh lahir', 'Date of birth')}</legend>
      <div class="dob-row">
        <label><span>${L('Hari', 'Day')}</span><select data-dob="d" required><option value="">--</option>${Array.from({ length: 31 }, (_, i) => `<option ${d === i + 1 ? 'selected' : ''}>${i + 1}</option>`).join('')}</select></label>
        <label><span>${L('Bulan', 'Month')}</span><select data-dob="m" required><option value="">--</option>${MONTHS().map((mn, i) => `<option value="${i + 1}" ${m === i + 1 ? 'selected' : ''}>${mn}</option>`).join('')}</select></label>
        <label><span>${L('Tahun lahir', 'Birth year')}</span><select data-dob="y" required><option value="">--</option>${years.map((yy) => `<option value="${yy}" ${y === yy ? 'selected' : ''}>${yy} (${tLabel(yy)})</option>`).join('')}</select></label>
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
      d.innerHTML = `<form class="gover-c" autocomplete="off"><p style="font-weight:800;font-size:17px">${msg}</p><label>${L('Kata laluan', 'Password')}<input type="password" name="pw" required minlength="6" autocomplete="current-password"></label><label class="check"><input type="checkbox" name="sure" required> ${L('Saya faham, data tidak boleh dipulihkan.', 'I understand the data cannot be recovered.')}</label><div class="actions-row center"><button class="btn danger" type="submit">${L('Padam selama-lamanya', 'Delete forever')}</button><button class="btn" type="button" data-n>${L('Batal', 'Cancel')}</button></div></form>`;
      document.body.appendChild(d);
      const f = d.querySelector('form'); f.pw.focus();
      f.onsubmit = (e) => { e.preventDefault(); e.stopPropagation(); const v = f.pw.value; d.remove(); res(v); };
      d.querySelector('[data-n]').onclick = () => { d.remove(); res(null); };
    });
  }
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
    setTimeout(() => award(p.streak.count >= 7 ? 2 : p.streak.count >= 3 ? 1 : 0, L(`Hadiah harian — 🔥 ${p.streak.count} hari berturut-turut`, `Daily gift — 🔥 ${p.streak.count}-day streak`)), 0);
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
      <div class="reveal-t">${n === 1 ? L('🎁 Pelekat baharu!', '🎁 New sticker!') : L(`🎁 Dapat lagi! ×${n}`, `🎁 Got it again! ×${n}`)}</div>
      <div class="fine">${esc(reason)}</div>
      <div class="pack"><div class="pack-in">${STICKERS.html(st, { big: true })}</div></div>
      <div class="fine">${L('Ketik pelekat untuk dengar bunyinya!', 'Tap the sticker to hear it!')} · 🐾 ${have}/${STICKERS.list.length}</div>
      <div class="actions-row center"><button class="btn primary" data-r="ok">${L('Yeay! 🎉', 'Great! 🎉')}</button><button class="btn" data-r="album">🐾 ${L('Album', 'Album')}</button></div></div>`;
    document.body.appendChild(d);
    window.SFX && SFX.win(); setTimeout(() => STICKERS.sound(st.id), 650);
    if (st.r >= 3 || n === 1) confetti();
    const close = (toAlbum) => { d.remove(); revealQ.shift(); if (toAlbum) go('#/album'); if (revealQ.length) setTimeout(showReveal, 300); };
    d.querySelector('[data-r=ok]').onclick = () => close(false);
    d.querySelector('[data-r=album]').onclick = () => close(true);
  }

  // ---------------- answers: objective & subjective ----------------
  // written answers: capital letters, end punctuation, extra spaces and short forms (isn't = is not) do not matter
  const normTxt = (x) => String(x).toLowerCase().replace(/<[^>]+>/g, '').replace(/[’‘`]/g, "'").replace(/[“”"]/g, '').replace(/[.,!?;:]+/g, ' ')
    .replace(/\bcan't\b/g, 'can not').replace(/\bcannot\b/g, 'can not').replace(/\bwon't\b/g, 'will not').replace(/n't\b/g, ' not').replace(/\bi'm\b/g, 'i am').replace(/'re\b/g, ' are').replace(/'ll\b/g, ' will').replace(/'ve\b/g, ' have')
    .replace(/\s+/g, ' ').trim();
  function checkAns(q, input) { const u = normTxt(input ?? ''); return !!u && [q.answer, ...(q.alt || [])].some((a) => normTxt(a) === u); }
  const isRight = (q, pick) => (pick === undefined || pick === null || pick === '' ? false : q.subj ? checkAns(q, pick) : q.choices[pick] === q.answer);
  const shownPick = (q, pick) => (pick === undefined || pick === null || pick === '' ? '—' : q.subj ? esc(pick) : math(q.choices[pick]));
  const marksOf = (q) => (q.subj ? q.marks || (q.kbat ? 2 : 1) : 1);
  const subjHint = (q) => (q.answer.split(' ').length > 3 ? L('Tulis ayat penuh dalam bahasa Inggeris', 'Write the full sentence') : L('Tulis jawapan dalam bahasa Inggeris', 'Type your answer in English'));

  // ---------------- question generation ----------------
  function genOne(t, unit, mode = 'all', subj = false) {
    const isK = (g) => g[0].startsWith('kbat'), fits = (g) => (subj ? !G[g[0]].objOnly : !G[g[0]].subjOnly);
    let gens = unit.gens.filter((g) => (mode === 'kbat' ? isK(g) : mode === 'nokbat' ? !isK(g) : g[2] > 0));
    if (!gens.length) gens = unit.gens;
    if (gens.some(fits)) gens = gens.filter(fits);
    let q, tries = 0;
    do {
      const tot = gens.reduce((a, g) => a + (g[2] || 1), 0);
      let r = R.r() * tot, pick = gens[0];
      for (const g of gens) { r -= g[2] || 1; if (r <= 0) { pick = g; break; } }
      q = { ...G[pick[0]](pick[1]), gen: pick[0] };
      tries++;
    } while (subj && q.objOnly && tries < 25);
    q.unit = unit.id; q.unitTitle = unit.title; q.kbat = !!q.kbat || q.gen.startsWith('kbat');
    q.subj = subj && !q.objOnly;
    if (q.subj && q.subjQ) q.q = q.subjQ;
    return q;
  }
  function genSet(t, unitIds, n, kbatShare = 0.2, subj = false) {
    const units = unitIds.map((id) => unitOf(t, id)).filter(Boolean);
    const out = [], seen = new Set();
    let guard = 0, miss = 0; // miss: a topic with no new question left is skipped
    for (let i = 0; out.length < n && guard < n * 30; guard++) {
      const u = units[i % units.length];
      const wantK = u.id === 'kbat' || (kbatShare > 0 && (i + 1) % Math.round(1 / kbatShare) === 0);
      let q;
      try { q = genOne(t, u, u.id === 'kbat' || wantK ? 'kbat' : 'nokbat', subj); } catch (e) { console.warn(e); continue; }
      const key = q.q.replace(/<button[\s\S]*?<\/button>/g, '') + q.answer;
      if (seen.has(key)) { if (++miss > 12) { miss = 0; i++; } continue; } miss = 0;
      seen.add(key); out.push(q); i++;
    }
    return out;
  }
  // test code: <tahun>-<n>-<K|B><O|S|C>-<seed>   K = with KBAT, B = without; O objective, S subjective, C mixed (A + B)
  function makeCode(t, n, kbat, kind = 'O') { const a = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; let s = ''; for (let i = 0; i < 5; i++) s += a[Math.floor(Math.random() * a.length)]; return `${t}-${n}-${kbat ? 'K' : 'B'}${kind === 'O' ? '' : kind}-${s}`; }
  function parseCode(code) {
    const m = String(code).trim().toUpperCase().match(/^([1-5])-(\d{1,2})-([KB])([OSC])?-([A-Z0-9]{3,8})$/);
    if (!m) return null; const n = +m[2]; if (n < 5 || n > 40) return null;
    return { t: +m[1], n, kbat: m[3] === 'K', kind: m[4] || 'O', code: m[0] };
  }
  function genTest(code, unitIds) {
    const c = parseCode(code); if (!c) return null;
    const ids = unitIds || C[c.t].units.filter((u) => u.id !== 'kbat').map((u) => u.id);
    R.seed(c.code + '|' + ids.join(','));
    const ks = c.kbat ? 0.2 : 0;
    let qs; const w = ids.filter((id) => canWrite(unitOf(c.t, id))), wr = w.length ? w : ids; // written questions only from topics that have them
    if (c.kind === 'C') { const nA = Math.ceil(c.n * 0.6); qs = [...R.shuffle(genSet(c.t, ids, nA, ks, false)), ...R.shuffle(genSet(c.t, wr, c.n - nA, 0, true))]; }
    else qs = R.shuffle(genSet(c.t, c.kind === 'S' ? wr : ids, c.n, c.kind === 'S' ? 0 : ks, c.kind === 'S'));
    R.seed(null);
    return { ...c, n: qs.length, qs };
  }
  const kindLabel = (k) => ({ O: L('Objektif', 'Objective'), S: L('Subjektif', 'Subjective'), C: L('Campuran (A + B)', 'Mixed (A + B)') }[k]);

  // ---------------- layout ----------------
  function shell(inner, active = '') {
    const p = S.p;
    const nav = [['#/', '🏠', 'Home'], ['#/exam', '🎯', 'Exam'], ['#/ujian', '📝', 'Tests'], ['#/speak', '🗣️', 'Speak'], ['#/dictionary', '📖', 'Dictionary'], ['#/main', '🎮', 'Games'], ['#/album', '🐾', 'Album'], ['#/cetak', '🖨️', 'Print'], ['#/laporan', '📈', 'Report'], ['#/profil', '👤', 'Profile']];
    const navB = nav.filter((n) => !['#/cetak', '#/album', '#/laporan'].includes(n[0])).map((n) => (n[0] === '#/dictionary' ? [n[0], n[1], 'Words'] : n));
    return `
    <header class="top">
      <a class="brand" href="#/"><span class="logo">E</span><span>EnglishMagik <small>Menengah</small></span></a>
      <nav class="topnav">${nav.map(([h, i, l]) => `<a href="${h}" class="${active === h ? 'on' : ''}">${i} <span>${l}</span></a>`).join('')}</nav>
      <div class="stats">
        <span class="pill" title="XP">⭐ ${p.xp}</span>
        <span class="pill" title="${L('Hari berturut-turut', 'Day streak')}">🔥 ${p.streak.count || 0}</span>
        ${S.deferredInstall ? `<button class="pill install" data-act="install">⬇ ${L('Pasang app', 'Install app')}</button>` : ''}
      </div>
    </header>
    <main class="wrap">${inner}</main>
    <nav class="bottomnav">${navB.map(([h, i, l]) => `<a href="${h}" class="${active === h ? 'on' : ''}"><b>${i}</b>${l}</a>`).join('')}</nav>`;
  }
  const tahunTabs = (t, base) => `<div class="tahun-tabs">${[1, 2, 3, 4, 5].map((k) => `<a href="${base}${k}" class="tt c${k} ${k === t ? 'on' : ''}">${L('Tingkatan', 'Form')} ${k}</a>`).join('')}</div>`;
  function unitProg(t, id) { const u = S.p.units[`${t}-${id}`]; return u ? { n: u.n, c: u.c, best: u.best || 0, pct: pct(u.c, u.n) } : { n: 0, c: 0, best: 0, pct: 0 }; }
  const stars = (best) => (best >= 90 ? '⭐⭐⭐' : best >= 70 ? '⭐⭐☆' : best >= 40 ? '⭐☆☆' : '☆☆☆');
  const T = (t) => `${L('Tingkatan', 'Form')} ${t}`;

  // ---------------- views ----------------
  function viewLogin() {
    const known = Store.list().map((e) => Store.get(e)).filter((p) => p && !p.owner);
    const tab = S.loginTab || (Sync.enabled ? 'masuk' : 'tetamu');
    const offline = !Sync.enabled ? `<div class="notice">⚙️ ${L('Log masuk dan pendaftaran belum disambungkan. Buat masa ini, sila guna <b>Tetamu</b>.', 'Log in and sign up are not connected yet. Please use <b>Guest</b> for now.')}</div>` : '';
    const dis = Sync.enabled ? '' : 'disabled';
    return `<div class="login">
      <div class="login-card">
        <div class="hero-mark">E</div>
        <h1>${esc(CFG.appName || 'EnglishMagik Menengah')}</h1>
        <p class="sub">${L('Nota · Latihan · Ujian Rawak · KBAT · Permainan<br>Bahasa Inggeris KSSR Tahun 1 – 6', 'Notes · Practice · SPM papers · Speaking · Dictionary<br>KSSM English Form 1 to 5')}</p>
        <div class="authtabs">${[['masuk', '🔑 ' + L('Log Masuk', 'Log In')], ['daftar', '✨ ' + L('Daftar', 'Sign Up')], ['tetamu', '👤 ' + L('Tetamu', 'Guest')]].map(([k, l]) => `<button data-act="atab" data-t="${k}" class="${tab === k ? 'on' : ''}">${l}</button>`).join('')}</div>
        ${tab === 'masuk' ? `${offline}<form id="signinForm" autocomplete="on">
          <label>${L('E-mel ibu bapa / murid', 'Parent / student email')}<input type="email" name="email" required autocomplete="email" placeholder="nama@gmail.com"></label>
          <label>${L('Kata laluan', 'Password')}<input type="password" name="pw" required minlength="6" autocomplete="current-password"></label>
          <button class="btn big primary" type="submit" ${dis}>${L('Log Masuk', 'Log In')} ☁️</button>
          <p class="fine"><a href="#" data-act="forgot">${L('Lupa kata laluan?', 'Forgot password?')}</a> · ${L('Belum ada akaun?', 'No account yet?')} <a href="#" data-act="atab" data-t="daftar">${L('Daftar', 'Sign up')}</a></p>
          <div id="authErr" class="err"></div></form>`
        : tab === 'daftar' ? `${offline}<form id="signupForm" autocomplete="on">
          ${S.upgrade ? `<div class="tahun-detect">☁️ ${L('Kemajuan tetamu anda akan dipindahkan ke akaun baharu.', 'Your guest progress will be moved into the new account.')}</div>` : ''}
          <div class="formsec">1 · ${L('Akaun ibu bapa', 'Parent account')}</div>
          <label>${L('E-mel', 'Email')}<input type="email" name="email" required autocomplete="email" placeholder="nama@gmail.com"></label>
          <label>${L('Kata laluan (sekurang-kurangnya 6 aksara)', 'Password (at least 6 characters)')}<input type="password" name="pw" required minlength="6" autocomplete="new-password"></label>
          <label>${L('Ulang kata laluan', 'Repeat password')}<input type="password" name="pw2" required minlength="6" autocomplete="new-password"></label>
          ${S.upgrade ? '' : `<div class="formsec">2 · ${L('Maklumat murid', 'Student details')}</div>
          <label>${L('Nama murid', 'Student\'s name')}<input name="name" required maxlength="40" placeholder="${L('e.g. Nur Aisyah', 'e.g. Nur Aisyah')}"></label>
          ${dobPicker('')}
          <div class="tahun-detect" id="tahunDetect"></div>
          <label>${L('Tingkatan', 'Form')}<select name="tahun"><option value="auto">${L('Automatik (ikut umur)', 'Automatic (by age)')}</option>${[1, 2, 3, 4, 5].map((t) => `<option value="${t}">${T(t)}</option>`).join('')}</select></label>`}
          <button class="btn big primary" type="submit" ${dis}>${L('Daftar & Mula Belajar', 'Sign Up & Start Learning')} ✨</button>
          <p class="fine">${L('Anak lain boleh ditambah kemudian. Kemajuan diikuti di app Android, laman web dan peranti lain.', 'More children can be added later. Progress follows you to the Android app, the website and other devices.')}</p>
          <div id="authErr" class="err"></div></form>`
        : `<form id="loginForm" autocomplete="off">
          <label>${L('Nama murid', 'Student\'s name')}<input name="name" required maxlength="40" placeholder="${L('e.g. Nur Aisyah', 'e.g. Nur Aisyah')}"></label>
          ${dobPicker('')}
          <div class="tahun-detect" id="tahunDetect"></div>
          <label>${L('Tingkatan', 'Form')}<select name="tahun"><option value="auto">${L('Automatik (ikut umur)', 'Automatic (by age)')}</option>${[1, 2, 3, 4, 5].map((t) => `<option value="${t}">${T(t)}</option>`).join('')}</select></label>
          <button class="btn big primary" type="submit">${L('Main sebagai Tetamu 🚀', 'Start as Guest 🚀')}</button>
          <p class="fine">${L('Tetamu: kemajuan disimpan dalam peranti ini sahaja.', 'Guest: progress is saved on this device only.')}${Sync.enabled ? ' ' + L('Daftar akaun untuk menyimpannya di awan.', 'Sign up to keep it in the cloud.') : ''}</p>
          <div id="loginErr" class="err"></div>
        </form>
        ${known.length ? `<div class="known"><div class="fine">${L('Tetamu pada peranti ini:', 'Guests on this device:')}</div>${known.map((k) => `<button class="chip" data-act="switch" data-id="${esc(k.id)}">👤 ${esc(k.name)} · F${syncTahun(k).tahun}</button>`).join('')}</div>` : ''}`}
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
      <h1>${L('Pilih Murid', 'Choose a Student')}</h1>
      <p class="sub">☁️ ${esc(Sync.user ? Sync.user.email : '')}</p>
      ${S.kidsLoading ? `<p class="fine">${L('Memuatkan…', 'Loading…')}</p>` : kids.length ? `<div class="kids">${kids.map((k) => `<button class="kid" data-act="pickkid" data-id="${esc(k.id)}"><b>${esc(k.name)}</b><span>${T(k.tahun)} · ⭐ ${k.xp || 0}</span></button>`).join('')}</div>` : `<p class="fine">${L('Belum ada murid dalam akaun ini. Tambah anak anda di bawah.', 'No students in this account yet. Add your child below.')}</p>`}
      <details class="linkbox" ${kids.length ? '' : 'open'}><summary>➕ ${L('Tambah anak / murid', 'Add a child / student')}</summary>
        <form id="childForm" autocomplete="off">
          <label>${L('Nama murid', 'Student\'s name')}<input name="name" required maxlength="40"></label>
          ${dobPicker('')}
          <div class="tahun-detect" id="tahunDetect"></div>
          <label>${L('Tingkatan', 'Form')}<select name="tahun"><option value="auto">${L('Automatik (ikut umur)', 'Automatic (by age)')}</option>${[1, 2, 3, 4, 5].map((t) => `<option value="${t}">${T(t)}</option>`).join('')}</select></label>
          <button class="btn primary" type="submit">${L('Tambah', 'Add')}</button><div id="childErr" class="err"></div>
        </form></details>
      <div class="actions-row center"><button class="btn ghost" data-act="logout">🚪 ${L('Log keluar', 'Log out')}</button></div>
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
    const greet = h < 12 ? L('Selamat pagi', 'Good morning') : h < 19 ? L('Selamat petang', 'Good afternoon') : L('Selamat malam', 'Good evening');
    return shell(`
      <section class="hello">
        <div><h2>${greet}, ${esc(S.p.name || L('kawan', 'friend'))}! 👋</h2>
        <p>${L('Tahap', 'Level')} ${level(S.p.xp)} · ${L(`${done}/${units.length} topik Tahun ${t} sudah dicuba`, `${done}/${units.length} Form ${t} topics tried`)}${lastTest ? ` · ${L('Ujian terakhir', 'Last test')}: <b>${pct(lastTest.score, lastTest.n)}%</b>` : ''}</p></div>
        <div class="hello-actions">
          <a class="btn primary" href="#/ujian?t=${t}">📝 ${L('Ujian Rawak', 'Random Test')}</a>
          <a class="btn dark" href="#/latihan/${t}/kbat">🧠 ${L('Cabaran KBAT', 'HOTS Challenge')}</a>
          <a class="btn" href="#/exam">🎯 Exam Practice</a>
          <a class="btn" href="#/main?t=${t}">🎮 Games</a>
          <a class="btn" href="#/speak">🗣️ Speak</a>
          <a class="btn" href="#/dictionary">📖 Dictionary</a>
          <a class="btn" href="#/laporan">📈 Report</a>
          <a class="btn album-btn" href="#/album">🐾 ${Object.keys(S.p.stickers || {}).length}/${STICKERS.list.length}</a>
        </div>
      </section>
      ${(() => { const st = certStatus(t); return `<a class="certstrip ${st.cert ? 'earned' : ''}" href="#/sijil"><span>${st.cert ? '🎓' : '🏁'}</span><div><b>${st.cert ? L(`Sijil Tahun ${t} diperoleh!`, `Form ${t} certificate earned!`) : L(`Menuju Sijil Tamat Tahun ${t}`, `Road to the Form ${t} Certificate`)}</b><div class="ubar"><i style="width:${st.cert ? 100 : Math.round(((st.passed + (st.testOk ? 1 : 0)) / (st.total + 1)) * 100)}%"></i></div><small>${st.cert ? L('Ketik untuk lihat & cetak', 'Tap to view & print') : L(`${st.passed}/${st.total} topik ≥ ${CERT_PASS}% · ujian ${st.testOk ? '✅' : '⬜'}`, `${st.passed}/${st.total} topics ≥ ${CERT_PASS}% · test ${st.testOk ? '✅' : '⬜'}`)}</small></div></a>`; })()}
      ${tahunTabs(t, '#/tahun/')}
      ${t === 1 ? '<p class="fine lvlnote">Form 1 schools move to a new syllabus (KP2027) in 2027. The skills here still help you, but the order of topics in class may be different.</p>' : t === 3 ? '<p class="fine lvlnote">From 2027, Form 3 students in KPM schools sit the MPTg3. Ask your teacher about the newest English format.</p>' : ''}
      <section class="units">
        ${units.map((u) => { const pr = unitProg(t, u.id); return `
          <a class="unit ${u.id === 'kbat' ? 'unit-kbat' : ''}" href="#/unit/${t}/${u.id}" style="--uc:${u.color}">
            <span class="uicon">${u.icon}</span>
            <span class="utitle">${u.title}</span>
            <span class="ufocus">${u.focus}</span>
            <span class="ustars">${stars(pr.best)}</span>
            <span class="ubar"><i style="width:${pr.best}%"></i></span>
            <span class="umeta">${pr.n ? L(`${pr.n} soalan · ${pr.pct}% betul`, `${pr.n} questions · ${pr.pct}% correct`) : L('Belum dicuba', 'Not tried yet')}</span>
          </a>`; }).join('')}
      </section>`, '#/');
  }

  const canWrite = (u) => u.gens.some((g) => !G[g[0]].objOnly); // reading units have choices only
  function viewUnit(t, id) {
    const u = unitOf(t, id); if (!u) return viewHome(t);
    const pr = unitProg(t, id);
    return shell(`
      <div class="crumbs"><a href="#/tahun/${t}">${T(t)}</a> › ${u.title}</div>
      <section class="unit-head" style="--uc:${u.color}">
        <span class="uicon big">${u.icon}</span>
        <div><h2>${u.title}</h2><p>${stars(pr.best)} &nbsp; ${L(`Skor terbaik ${pr.best}% · ${pr.n} soalan dijawab`, `Best score ${pr.best}% · ${pr.n} questions answered`)}</p></div>
      </section>
      <div class="actions-row">
        <a class="btn primary" href="#/latihan/${t}/${id}">✏️ ${L('Latihan Objektif', 'Objective Practice')}</a>
        ${canWrite(u) ? `<a class="btn" href="#/latihan/${t}/${id}?m=s">✍️ ${L('Latihan Subjektif', 'Subjective Practice')}</a>` : ''}
        ${id !== 'kbat' ? `<a class="btn dark" href="#/latihan/${t}/${id}?k=1">🧠 HOTS</a>` : ''}
        <button class="btn" data-act="print-notes" data-t="${t}" data-id="${id}">🖨️ ${L('Cetak Nota', 'Print Notes')}</button>
        <button class="btn" data-act="print-ws" data-t="${t}" data-id="${id}">📄 ${L('Cetak Lembaran Kerja', 'Print Worksheet')}</button>
      </div>
      ${PELBAGAI.video(`${t}/${id}`)}<article class="notes">${math(u.notes())}</article>${PELBAGAI.nota(`${t}/${id}`)}`, '#/');
  }

  // ----- practice -----
  function startPractice(t, id, kbatOnly, subj) {
    const u = unitOf(t, id);
    const qs = [], seen = new Set();
    let g = 0, lastGen = '';
    while (qs.length < 10 && g++ < 300) {
      const q = genOne(t, u, kbatOnly || id === 'kbat' ? 'kbat' : 'all', subj);
      const k = q.q.replace(/<button[\s\S]*?<\/button>/g, '') + q.answer;
      if (seen.has(k)) continue;
      if (q.gen === lastGen && u.gens.length > 2 && R.chance(0.6) && g < 200) continue; // spread question types
      seen.add(k); lastGen = q.gen; qs.push(q);
    }
    S.session = { t, id, kbatOnly, subj, qs, i: 0, picks: [], correct: 0, start: Date.now(), lang: window.LANG() };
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
      ${canWrite(u) ? `<div class="modesw"><a href="${practiceHref(s, false)}" class="${s.subj ? '' : 'on'}">✏️ ${L('Objektif', 'Objective')}</a><a href="${practiceHref(s, true)}" class="${s.subj ? 'on' : ''}">✍️ ${L('Subjektif', 'Subjective')}</a></div>` : ''}
      <div class="progress"><i style="width:${(s.i / s.qs.length) * 100}%"></i></div>
      <div class="qcard ${answered ? (ok ? 'is-ok' : 'is-bad') : ''}">
        <div class="qmeta"><span>${L('Soalan', 'Question')} ${s.i + 1} / ${s.qs.length}</span>${q.kbat ? '<span class="tag kbat">🧠 HOTS</span>' : ''}<span class="tag">${q.subj ? '✍️ ' + L('Subjektif', 'Subjective') + ` · ${marksOf(q)} ${L('markah', 'marks')}` : '✏️ ' + L('Objektif', 'Objective')}</span></div>
        <div class="qtext">${math(q.q)}</div>
        ${q.subj ? subjBox(q, picked, answered, 'subjForm') : `<div class="choices">${q.choices.map((c, i) => {
          let cls = '';
          if (answered) { if (c === q.answer) cls = 'right'; else if (i === picked) cls = 'wrong'; else cls = 'dim'; }
          return `<button class="choice ${cls}" data-act="pick" data-i="${i}" ${answered ? 'disabled' : ''}><span class="lbl">${LET[i]}</span><span class="${q.picChoice ? 'pickpic' : ''}">${math(c)}</span></button>`;
        }).join('')}</div>`}
        ${answered ? feedback(q, ok, picked) : ''}
      </div>
      ${answered ? `<div class="actions-row center"><button class="btn primary big" data-act="next">${s.i + 1 < s.qs.length ? L('Seterusnya ➜', 'Next ➜') : L('Lihat keputusan 🏁', 'See results 🏁')}</button></div>` : ''}
    `, '#/');
  }
  function subjBox(q, val, locked, formId) {
    return `<form class="subj" id="${formId}" autocomplete="off">
      <div class="subj-row"><input name="ans" lang="en" autocapitalize="none" autocorrect="off" spellcheck="false" value="${esc(val ?? '')}" ${locked ? 'disabled' : ''} placeholder="${esc(subjHint(q))}" aria-label="${L('Jawapan', 'Answer')}">
      ${formId === 'subjForm' && !locked ? `<button class="btn primary" type="submit">${L('Semak ✔', 'Check ✔')}</button>` : ''}</div>
      <div class="fine">${L('Semak ejaan sebelum menghantar jawapan.', 'Check your spelling before you answer.')}</div></form>`;
  }
  function feedback(q, ok, picked) {
    const praise = [L('🎉 Betul! Hebat!', '🎉 Correct! Great!'), L('✅ Tepat sekali!', '✅ Spot on!'), L('🌟 Bagus!', '🌟 Well done!'), L('👏 Syabas!', '👏 Excellent!')];
    return `<div class="feedback ${ok ? 'ok' : 'bad'}">
      <div class="fb-title">${ok ? praise[Math.floor(Math.random() * praise.length)] : `💪 ${L('Belum tepat.', 'Not quite.')} ${q.subj ? `${L('Jawapan anda', 'Your answer')}: ${shownPick(q, picked)} · ` : ''}${L('Jawapan', 'Answer')}: <b>${math(q.answer)}</b>`}</div>
      ${scheme(q)}
    </div>`;
  }
  function scheme(q) {
    return `<div class="scheme"><div class="scheme-t">📋 ${L('Penerangan jawapan', 'Why this is the answer')}${q.subj ? ` · ${marksOf(q)} ${L('markah', 'marks')}` : ''}</div><ol>${q.steps.map((x) => `<li>${x}</li>`).join('')}</ol></div>`;
  }
  function viewPracticeDone() {
    const s = S.session, u = unitOf(s.t, s.id), sc = pct(s.correct, s.qs.length);
    return shell(`
      <section class="result">
        <div class="big-score ${sc >= 80 ? 'great' : sc >= 50 ? 'ok' : 'low'}">${sc}%</div>
        <h2>${sc >= 90 ? L('Cemerlang! 🏆', 'Excellent! 🏆') : sc >= 70 ? L('Bagus! 🌟', 'Great! 🌟') : sc >= 50 ? L('Boleh tahan! 👍', 'Good effort! 👍') : L('Jangan putus asa! 💪', 'Keep going! 💪')}</h2>
        <p>${L(`${s.correct} daripada ${s.qs.length} betul`, `${s.correct} out of ${s.qs.length} correct`)} · ${u.title} · +${s.correct * 10 + s.qs.length * 2} ⭐</p>
        <div class="stars-big">${stars(sc)}</div>
        <div class="actions-row center">
          <button class="btn primary" data-act="again">🔁 ${L('Set soalan baharu', 'New set of questions')}</button>
          ${canWrite(u) ? `<button class="btn" data-act="again" data-subj="${s.subj ? '0' : '1'}">${s.subj ? '✏️ ' + L('Cuba objektif', 'Try objective') : '✍️ ' + L('Cuba subjektif', 'Try subjective')}</button>` : ''}
          <a class="btn" href="#/unit/${s.t}/${s.id}">📖 ${L('Baca nota', 'Read notes')}</a>
          <button class="btn" data-act="print-session">🖨️ ${L('Cetak soalan + skema', 'Print questions + scheme')}</button>
        </div>
      </section>
      <h3 class="sec">${L('Semakan jawapan', 'Answer review')}</h3>
      ${reviewList(s.qs, s.picks)}`, '#/');
  }
  function reviewList(qs, picks) {
    return `<div class="review">${qs.map((q, i) => {
      const p = picks[i], ok = isRight(q, p);
      return `<details class="rv ${ok ? 'ok' : 'bad'}"><summary><b>${i + 1}.</b> ${ok ? '✅' : '❌'} ${q.subj ? '✍️' : ''} <span>${plain(q.q).slice(0, 110)}…</span></summary>
        <div class="qtext">${math(q.q)}</div>
        <p>${L('Jawapan anda', 'Your answer')}: <b>${shownPick(q, p)}</b> · ${L('Jawapan betul', 'Correct answer')}: <b>${math(q.answer)}</b></p>${scheme(q)}</details>`;
    }).join('')}</div>`;
  }
  function recordPractice() {
    const s = S.session, key = `${s.t}-${s.id}`;
    const u = S.p.units[key] || { n: 0, c: 0, best: 0 };
    u.n += s.qs.length; u.c += s.correct; u.best = Math.max(u.best || 0, pct(s.correct, s.qs.length)); u.last = Date.now();
    S.p.units[key] = u;
    S.p.xp += s.correct * 10 + s.qs.length * 2;
    touchStreak(); Store.put(S.p);
    const sc = pct(s.correct, s.qs.length);
    if (sc >= 80) award(sc === 100 ? 1 : 0, L(`Lulus latihan ${sc}%`, `Passed practice with ${sc}%`));
    checkCert(s.t);
  }

  // ----- test -----
  const kindSelect = (sel = 'O') => `<label>${L('Jenis soalan', 'Question type')}<select name="kind"><option value="O" ${sel === 'O' ? 'selected' : ''}>✏️ ${kindLabel('O')}</option><option value="S" ${sel === 'S' ? 'selected' : ''}>✍️ ${kindLabel('S')}</option><option value="C" ${sel === 'C' ? 'selected' : ''}>📑 ${kindLabel('C')}</option></select></label>`;
  function viewTestSetup(params) {
    const t = +(params.get('t') || S.p.tahun);
    return shell(`
      <h2 class="page-t">📝 ${L('Ujian Rawak', 'Random Test')}</h2>
      <p class="lead">${L('Soalan dijana secara rawak daripada semua topik — setiap ujian berbeza. Setiap ujian ada <b>kod set</b>: kongsi kod dengan rakan atau murid untuk mendapat kertas yang <b>sama</b>.', 'Questions are generated at random from every topic — every test is different. Each test has a <b>set code</b>: share it so others get the <b>same</b> paper.')}</p>
      <div class="grid2">
        <form class="card" id="testForm">
          <h3>${L('Ujian baharu', 'New test')}</h3>
          <label>${L('Tingkatan', 'Form')}<select name="t">${[1, 2, 3, 4, 5].map((k) => `<option ${k === t ? 'selected' : ''} value="${k}">${T(k)}</option>`).join('')}</select></label>
          <label>${L('Bilangan soalan', 'Number of questions')}<select name="n"><option>10</option><option selected>20</option><option>30</option><option>40</option></select></label>
          ${kindSelect('O')}
          <label class="check"><input type="checkbox" name="kbat" checked> ${L('Sertakan soalan KBAT (≈20%)', 'Include HOTS questions (≈20%)')}</label>
          <label class="check"><input type="checkbox" name="timer" checked> ${L('Pemasa', 'Timer')}</label>
          <button class="btn primary big" type="submit">${L('Mula Ujian ⏱️', 'Start Test ⏱️')}</button>
          <p class="fine">${L('Objektif: pilih A–D. Subjektif: tulis jawapan sendiri. Campuran: Bahagian A objektif + Bahagian B subjektif.', 'Objective: choose A–D. Subjective: write your own answer. Mixed: Section A objective + Section B subjective. HOTS questions are always objective.')}</p>
        </form>
        <form class="card" id="codeForm">
          <h3>${L('Ada kod set?', 'Have a set code?')}</h3>
          <p class="fine">${L('Contoh', 'Example')}: <code>4-20-K-7QX2P</code> · <code>5-20-KC-AB3CD</code></p>
          <label>${L('Kod set', 'Set code')}<input name="code" required placeholder="4-20-K-XXXXX" style="text-transform:uppercase"></label>
          <label class="check"><input type="checkbox" name="timer" checked> ${L('Pemasa', 'Timer')}</label>
          <button class="btn dark big" type="submit">${L('Buka Kertas 🔑', 'Open Paper 🔑')}</button>
        </form>
      </div>`, '#/ujian');
  }
  function startTest(code, timer) {
    const g = genTest(code); if (!g) { toast(L('Kod set tidak sah.', 'Invalid set code.')); return false; }
    const secs = g.qs.reduce((a, q) => a + (q.subj ? 90 : 60), 0);
    S.test = { ...g, picks: [], i: 0, start: Date.now(), limit: timer ? secs : 0, done: false, lang: window.LANG() };
    return true;
  }
  const answeredCount = (Tt) => Tt.picks.filter((x) => x !== undefined && x !== '').length;
  function viewTestRun() {
    const Tt = S.test; if (!Tt) return viewTestSetup(new URLSearchParams());
    const q = Tt.qs[Tt.i];
    const firstB = Tt.kind === 'C' ? Tt.qs.findIndex((x) => x.subj) : -1;
    const section = Tt.kind === 'C' ? (Tt.i < firstB || firstB < 0 ? L('Bahagian A · Objektif', 'Section A · Objective') : L('Bahagian B · Subjektif', 'Section B · Subjective')) : kindLabel(Tt.kind);
    return shell(`
      <div class="test-bar">
        <span><b>${T(Tt.t)}</b> · ${section} · ${L('Kod', 'Code')} <code>${Tt.code}</code></span>
        ${Tt.limit ? `<span class="timer" id="timer">⏱️ --:--</span>` : ''}
        <span>${answeredCount(Tt)}/${Tt.n} ${L('dijawab', 'answered')}</span>
      </div>
      <div class="dots">${Tt.qs.map((qq, i) => `<button class="dot ${i === Tt.i ? 'cur' : ''} ${Tt.picks[i] !== undefined && Tt.picks[i] !== '' ? 'ans' : ''} ${qq.subj ? 'sb' : ''}" data-act="goto" data-i="${i}">${i + 1}</button>`).join('')}</div>
      <div class="qcard">
        <div class="qmeta"><span>${L('Soalan', 'Question')} ${Tt.i + 1} / ${Tt.n}</span>${q.kbat ? '<span class="tag kbat">🧠 HOTS</span>' : ''}<span class="tag">${esc(q.unitTitle)}</span>${q.subj ? `<span class="tag">✍️ ${marksOf(q)} ${L('markah', 'marks')}</span>` : ''}</div>
        <div class="qtext">${math(q.q)}</div>
        ${q.subj ? subjBox(q, Tt.picks[Tt.i], false, 'testSubj') : `<div class="choices">${q.choices.map((c, i) => `<button class="choice ${Tt.picks[Tt.i] === i ? 'sel' : ''}" data-act="tpick" data-i="${i}"><span class="lbl">${LET[i]}</span><span class="${q.picChoice ? 'pickpic' : ''}">${math(c)}</span></button>`).join('')}</div>`}
      </div>
      <div class="actions-row between">
        <button class="btn" data-act="tprev" ${Tt.i === 0 ? 'disabled' : ''}>‹ ${L('Sebelum', 'Previous')}</button>
        ${Tt.i < Tt.n - 1 ? `<button class="btn primary" data-act="tnext">${L('Seterusnya', 'Next')} ›</button>` : `<button class="btn primary" data-act="tsubmit">${L('Hantar', 'Submit')} ✔</button>`}
      </div>
      <div class="actions-row center"><button class="btn ghost" data-act="tsubmit">${L('Hantar sekarang', 'Submit now')}</button></div>`, '#/ujian');
  }
  function saveSubj() { const Tt = S.test; const f = $('#testSubj'); if (Tt && f && !Tt.done) Tt.picks[Tt.i] = f.ans.value.trim(); }
  async function submitTest(auto) {
    const Tt = S.test; if (!Tt || Tt.done) return;
    saveSubj();
    if (!auto) { const left = Tt.n - answeredCount(Tt); if (left > 0 && !(await ask(L(`Masih ada ${left} soalan belum dijawab. Hantar juga?`, `${left} question(s) are unanswered. Submit anyway?`), L('Hantar', 'Submit'), L('Sambung jawab', 'Keep going')))) return; if (Tt.done) return; }
    Tt.done = true; clearInterval(S.tick);
    let score = 0, marks = 0, maxMarks = 0; const byUnit = {};
    Tt.qs.forEach((q, i) => { const ok = isRight(q, Tt.picks[i]); maxMarks += marksOf(q); if (ok) { score++; marks += marksOf(q); } const b = (byUnit[q.unit] = byUnit[q.unit] || [0, 0]); b[1]++; if (ok) b[0]++; });
    Object.assign(Tt, { score, marks, maxMarks, dur: Math.round((Date.now() - Tt.start) / 1000) });
    const rec = { id: Tt.code + '@' + Date.now(), code: Tt.code, t: Tt.t, n: Tt.n, score, marks, maxMarks, dur: Tt.dur, date: Date.now(), byUnit, picks: Tt.picks };
    S.p.tests.unshift(rec); S.p.tests = S.p.tests.slice(0, 200);
    Object.entries(byUnit).forEach(([uid, [c, n]]) => { const k = `${Tt.t}-${uid}`, u = S.p.units[k] || { n: 0, c: 0, best: 0 }; u.n += n; u.c += c; u.last = Date.now(); S.p.units[k] = u; });
    S.p.xp += score * 12 + Tt.n * 2; touchStreak(); Store.put(S.p);
    if (pct(marks, maxMarks) >= 80) confetti();
    checkCert(Tt.t);
    const tsc = pct(marks, maxMarks); if (tsc >= 70) award(tsc >= 90 ? 2 : 1, L(`Lulus ujian ${tsc}%`, `Passed the test with ${tsc}%`));
    go('#/ujian/hasil');
  }
  const grade = (p) => (p >= 85 ? ['A', L('Cemerlang', 'Excellent')] : p >= 70 ? ['B', L('Kepujian', 'Very good')] : p >= 55 ? ['C', L('Baik', 'Good')] : p >= 40 ? ['D', L('Memuaskan', 'Satisfactory')] : ['E', L('Perlu bimbingan', 'Needs support')]);
  function viewTestResult() {
    const Tt = S.test; if (!Tt || !Tt.done) return viewTestSetup(new URLSearchParams());
    const maxM = Tt.maxMarks || Tt.n, mk = Tt.marks ?? Tt.score, sc = pct(mk, maxM), [g, gl] = grade(sc);
    const byUnit = {}; Tt.qs.forEach((q, i) => { const b = (byUnit[q.unit] = byUnit[q.unit] || { c: 0, n: 0, title: q.unitTitle }); b.n++; if (isRight(q, Tt.picks[i])) b.c++; });
    const weak = Object.entries(byUnit).filter(([, b]) => pct(b.c, b.n) < 60);
    return shell(`
      <section class="result">
        <div class="big-score ${sc >= 80 ? 'great' : sc >= 50 ? 'ok' : 'low'}">${sc}%</div>
        <h2>${L('Gred', 'Grade')} ${g} — ${gl}</h2>
        <p>${L('Markah', 'Marks')} <b>${mk}/${maxM}</b> · ${Tt.score}/${Tt.n} ${L('soalan betul', 'questions correct')} · ${fmtDur(Tt.dur)} · ${L('Kod', 'Code')} <code>${Tt.code}</code></p>
        <div class="actions-row center">
          <button class="btn primary" data-act="print-test-result">🖨️ ${L('Cetak kertas + skema', 'Print paper + scheme')}</button>
          <a class="btn" href="#/ujian?t=${Tt.t}">📝 ${L('Ujian baharu', 'New test')}</a>
        </div>
      </section>
      <h3 class="sec">${L('Prestasi mengikut topik', 'Performance by topic')}</h3>
      <div class="bars">${Object.entries(byUnit).map(([, b]) => `<div class="hbar"><span>${b.title}</span><span class="track"><i style="width:${pct(b.c, b.n)}%;background:${pct(b.c, b.n) >= 60 ? '#36b37e' : '#5b4bff'}"></i></span><b>${b.c}/${b.n}</b></div>`).join('')}</div>
      ${weak.length ? `<div class="nbox tip"><div class="nbox-t">🎯 ${L('Cadangan', 'Suggestion')}</div>${L('Ulang kaji', 'Revise')}: ${weak.map(([id, b]) => `<a href="#/unit/${Tt.t}/${id}">${b.title}</a>`).join(', ')}</div>` : ''}
      <h3 class="sec">${L('Semakan jawapan & skema', 'Answer review & scheme')}</h3>
      ${reviewList(Tt.qs, Tt.picks)}`, '#/ujian');
  }
  function startTimer() {
    clearInterval(S.tick);
    const Tt = S.test; if (!Tt || !Tt.limit || Tt.done) return;
    const upd = () => {
      const el = $('#timer'); const left = Tt.limit - Math.round((Date.now() - Tt.start) / 1000);
      if (left <= 0) { clearInterval(S.tick); toast(L('⏰ Masa tamat!', '⏰ Time is up!')); submitTest(true); return; }
      if (el) { el.textContent = `⏱️ ${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`; el.classList.toggle('warn', left < 60); }
    };
    upd(); S.tick = setInterval(upd, 1000);
  }

  // ----- print centre -----
  function viewPrint(params) {
    const t = +(params.get('t') || S.p.tahun);
    const units = C[t].units;
    return shell(`
      <h2 class="page-t">🖨️ ${L('Pusat Cetak & Muat Turun', 'Print & Download Centre')}</h2>
      <p class="lead">${L('Jana lembaran kerja, kertas ujian dan nota. Buka fail yang disimpan untuk mencetak, atau pilih <b>"Save as PDF"</b> dalam tetingkap cetak. Arahan mengikut bahasa yang dipilih (BM/EN); soalan sentiasa dalam bahasa Inggeris.', 'Make worksheets, test papers and notes. Open the saved file to print it, or choose <b>"Save as PDF"</b> in the print window. ')}</p>
      ${tahunTabs(t, '#/cetak?t=')}
      <div class="grid2">
        <form class="card" id="wsForm">
          <h3>📄 ${L('Lembaran Kerja / Kertas Ujian', 'Worksheet / Test Paper')}</h3>
          <input type="hidden" name="t" value="${t}">
          <div class="checks">${units.map((u) => `<label class="check"><input type="checkbox" name="u" value="${u.id}" ${u.id !== 'kbat' ? 'checked' : ''}> ${u.icon} ${u.title}</label>`).join('')}</div>
          <label>${L('Bilangan soalan', 'Number of questions')}<select name="n"><option>10</option><option selected>20</option><option>30</option><option>40</option></select></label>
          ${kindSelect('C')}
          <label>${L('Format', 'Format')}<select name="fmt"><option value="ws">${L('Lembaran kerja', 'Worksheet')}</option><option value="test">${L('Kertas ujian', 'Test paper')}</option></select></label>
          <label class="check"><input type="checkbox" name="kbat" checked> ${L('Sertakan soalan KBAT', 'Include HOTS questions')}</label>
          <label class="check"><input type="checkbox" name="key" checked> ${L('Sertakan skema jawapan (jawapan + penerangan) di halaman berasingan', 'Include the answer scheme (answers + explanations) on a separate page')}</label>
          <label>${L('Kod set (pilihan — untuk cetak semula kertas yang sama)', 'Set code (optional — to reprint the same paper)')}<input name="code" placeholder="${L('kosongkan untuk set baharu', 'leave empty for a new set')}" style="text-transform:uppercase"></label>
          <button class="btn primary big" type="submit">${L('Jana & Cetak', 'Generate & Print')}</button>
        </form>
        <div class="card">
          <h3>📚 ${L(`Buku Nota Tahun ${t}`, `Form ${t} Notes Book`)}</h3>
          <p class="fine">${L(`Semua nota Tahun ${t} dalam satu dokumen.`, `All Form ${t} notes in one document.`)}</p>
          <button class="btn primary" data-act="print-allnotes" data-t="${t}">${L('Cetak Buku Nota', 'Print Notes Book')}</button>
          <h3 style="margin-top:22px">📈 ${L('Laporan Kemajuan', 'Progress Report')}</h3>
          <p class="fine">${L('Ringkasan prestasi untuk ibu bapa / guru.', 'A summary for parents / teachers.')}</p>
          <button class="btn" data-act="print-report">${L('Cetak Laporan', 'Print Report')}</button>
          <h3 style="margin-top:22px">🧠 ${L(`Set KBAT Tahun ${t}`, `Form ${t} HOTS Set`)}</h3>
          <p class="fine">${L('10 soalan KBAT berserta skema jawapan.', '10 HOTS questions with an answer scheme.')}</p>
          <button class="btn dark" data-act="print-kbat" data-t="${t}">${L('Cetak Set KBAT', 'Print HOTS Set')}</button>
        </div>
      </div>`, '#/cetak');
  }

  // ----- report -----
  const examRows = () => PAPERS.filter((P) => (S.p.exams || {})[P.id]).map((P) => [P, S.p.exams[P.id]]);
  function examDone(sc, title) { touchStreak(); Store.put(S.p); if (sc >= 70) { confetti(); award(sc >= 90 ? 2 : 1, `${sc}% in ${title}`); } }
  function viewReport() {
    const p = S.p;
    const rows = [];
    [1, 2, 3, 4, 5].forEach((t) => C[t].units.forEach((u) => { const pr = unitProg(t, u.id); if (pr.n) rows.push({ t, u, pr }); }));
    const totQ = rows.reduce((a, r) => a + r.pr.n, 0), totC = rows.reduce((a, r) => a + r.pr.c, 0);
    const weak = rows.filter((r) => r.pr.pct < 60 && r.pr.n >= 5).sort((a, b) => a.pr.pct - b.pr.pct).slice(0, 4);
    const tests = p.tests.slice(0, 12).reverse();
    const badges = getBadges();
    const tp = (x) => pct(x.marks ?? x.score, x.maxMarks || x.n);
    return shell(`
      <h2 class="page-t">📈 ${L('Laporan Ibu Bapa', 'Parent Report')}</h2>
      <div class="kpis">
        <div class="kpi"><b>${totQ}</b><span>${L('soalan dijawab', 'questions answered')}</span></div>
        <div class="kpi"><b>${pct(totC, totQ)}%</b><span>${L('ketepatan', 'accuracy')}</span></div>
        <div class="kpi"><b>${p.tests.length}</b><span>${L('ujian diambil', 'tests taken')}</span></div>
        <div class="kpi"><b>${p.streak.count || 0} 🔥</b><span>${L('hari berturut', 'day streak')}</span></div>
      </div>
      ${tests.length ? `<div class="card"><h3>${L('Trend markah ujian', 'Test score trend')}</h3>${trendSvg(tests, tp)}</div>` : ''}
      ${examRows().length ? `<div class="card"><h3>🎯 Exam practice</h3><div class="bars">${examRows().map(([P, x]) => `<div class="hbar"><span>${P.title}${x.self ? ' (own mark)' : ''}</span><span class="track"><i style="width:${pct(x.best, x.max)}%;background:#5b4bff"></i></span><b>${x.best}/${x.max}</b></div>`).join('')}</div></div>` : ''}
      <div class="card"><h3>${L('Lencana', 'Badges')} 🏅</h3><div class="badges">${badges.map((b) => `<div class="badge ${b.on ? 'on' : ''}" title="${b.d}"><span>${b.i}</span>${b.n}</div>`).join('')}</div></div>
      ${weak.length ? `<div class="nbox tip"><div class="nbox-t">🎯 ${L('Fokus ulang kaji', 'Focus for revision')}</div>${weak.map((r) => `<a href="#/unit/${r.t}/${r.u.id}">F${r.t} · ${r.u.title} (${r.pr.pct}%)</a>`).join(' · ')}</div>` : ''}
      <div class="card"><h3>${L('Penguasaan topik', 'Topic mastery')}</h3>${rows.length ? `<div class="bars">${rows.map((r) => `<div class="hbar"><span>F${r.t} · ${r.u.title}</span><span class="track"><i style="width:${r.pr.pct}%;background:${r.pr.pct >= 80 ? '#36b37e' : r.pr.pct >= 60 ? '#ffab00' : '#e5484d'}"></i></span><b>${r.pr.pct}%</b></div>`).join('')}</div>` : `<p class="fine">${L('Belum ada data. Mulakan latihan!', 'No data yet. Start practising!')}</p>`}</div>
      <div class="card"><h3>${L('Sejarah ujian', 'Test history')}</h3>${p.tests.length ? `<div class="scroll"><table class="ntable"><tr><th>${L('Tarikh', 'Date')}</th><th>${L('Tingkatan', 'Form')}</th><th>${L('Kod', 'Code')}</th><th>${L('Markah', 'Marks')}</th><th>${L('Masa', 'Time')}</th><th></th></tr>${p.tests.slice(0, 30).map((x) => `<tr><td>${fmtDate(x.date)}</td><td>${x.t}</td><td><code>${x.code}</code></td><td><b>${x.marks ?? x.score}/${x.maxMarks || x.n}</b> (${tp(x)}%)</td><td>${fmtDur(x.dur)}</td><td><button class="btn sm" data-act="review-test" data-id="${esc(x.id)}">${L('Semak', 'Review')}</button></td></tr>`).join('')}</table></div>` : `<p class="fine">${L('Belum ada ujian.', 'No tests yet.')}</p>`}</div>
      <div class="actions-row"><button class="btn primary" data-act="print-report">🖨️ ${L('Cetak / PDF laporan', 'Print / PDF report')}</button><a class="btn" href="#/cetak">🖨️ ${L('Pusat Cetak (lembaran kerja, kertas ujian, nota)', 'Print Centre (worksheets, papers, notes)')}</a><a class="btn" href="#/sijil">🎓 ${L('Sijil', 'Certificates')}</a></div>`, '#/laporan');
  }
  function trendSvg(tests, tp) {
    const W = 520, H = 150, n = tests.length;
    const pts = tests.map((x, i) => [30 + (n === 1 ? (W - 50) / 2 : (i * (W - 50)) / (n - 1)), 15 + (1 - tp(x) / 100) * (H - 40)]);
    return `<svg viewBox="0 0 ${W} ${H}" class="trend">${[0, 50, 100].map((v) => `<line x1="30" x2="${W - 15}" y1="${15 + (1 - v / 100) * (H - 40)}" y2="${15 + (1 - v / 100) * (H - 40)}" stroke="#e3e7ef"/><text x="24" y="${19 + (1 - v / 100) * (H - 40)}" text-anchor="end" font-size="10" fill="#55607a">${v}</text>`).join('')}
      <polyline points="${pts.map((p) => p.join(',')).join(' ')}" fill="none" stroke="#5b4bff" stroke-width="3" stroke-linejoin="round"/>${pts.map((p, i) => `<circle cx="${p[0]}" cy="${p[1]}" r="5" fill="#fff" stroke="#5b4bff" stroke-width="3"><title>${tp(tests[i])}% · F${tests[i].t}</title></circle>`).join('')}</svg>`;
  }
  function getBadges() {
    const p = S.p, totQ = Object.values(p.units).reduce((a, u) => a + u.n, 0);
    const kb = Object.entries(p.units).filter(([k]) => k.endsWith('-kbat')).reduce((a, [, u]) => a + u.c, 0);
    const gamesPlayed = Object.keys(p.games || {}).length;
    return [
      { i: '🌱', n: L('Langkah Pertama', 'First Step'), d: L('Jawab soalan pertama', 'Answer your first question'), on: totQ > 0 },
      { i: '💯', n: L('Sempurna', 'Perfect'), d: L('Dapat 100% dalam ujian', 'Score 100% in a test'), on: p.tests.some((t) => t.score === t.n) },
      { i: '📝', n: L('Pengambil Ujian', 'Test Taker'), d: L('Ambil 5 ujian', 'Take 5 tests'), on: p.tests.length >= 5 },
      { i: '🔥', n: L('Rajin 3 Hari', '3-Day Streak'), d: L('Belajar 3 hari berturut-turut', 'Learn 3 days in a row'), on: (p.streak.count || 0) >= 3 },
      { i: '🚀', n: L('Rajin 7 Hari', '7-Day Streak'), d: L('Belajar 7 hari berturut-turut', 'Learn 7 days in a row'), on: (p.streak.count || 0) >= 7 },
      { i: '🧠', n: L('Pemikir KBAT', 'HOTS Thinker'), d: L('Betul 10 soalan KBAT', 'Get 10 HOTS questions right'), on: kb >= 10 },
      { i: '🎮', n: L('Juara Permainan', 'Game Champ'), d: L('Main 5 permainan berbeza', 'Play 5 different games'), on: gamesPlayed >= 5 },
      { i: '🗣️', n: 'Good Talker', d: 'Finish 5 different conversations', on: Object.keys(p.talks || {}).length >= 5 },
      { i: '🎯', n: 'Exam Ready', d: 'Finish 3 exam papers', on: Object.keys(p.exams || {}).length >= 3 },
      { i: '🎓', n: L('Graduan', 'Graduate'), d: L('Dapat sijil tamat tahun', 'Earn a Form certificate'), on: Object.keys(p.certs || {}).length > 0 },
      { i: '🐾', n: L('Pengumpul', 'Collector'), d: L('Kumpul 20 pelekat berbeza', 'Collect 20 different stickers'), on: Object.keys(p.stickers || {}).length >= 20 },
      { i: '🏃', n: L('100 Soalan', '100 Questions'), d: L('Jawab 100 soalan', 'Answer 100 questions'), on: totQ >= 100 },
      { i: '🏆', n: L('500 Soalan', '500 Questions'), d: L('Jawab 500 soalan', 'Answer 500 questions'), on: totQ >= 500 },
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
  const certGrade = (avg) => (avg >= 90 ? [L('Cemerlang', 'Distinction'), '🥇'] : avg >= 80 ? [L('Kepujian', 'Merit'), '🥈'] : [L('Lulus', 'Pass'), '🥉']);
  function checkCert(t) {
    if (!S.p || !C[t]) return;
    S.p.certs = S.p.certs || {};
    if (S.p.certs[t]) return;
    const st = certStatus(t); if (!st.done) return;
    const no = `ENM-${t}-${Date.now().toString(36).toUpperCase().slice(-6)}`;
    S.p.certs[t] = { date: Date.now(), avg: st.avg, bestTest: st.bestTest, no };
    Store.put(S.p);
    setTimeout(() => {
      const d = document.createElement('div'); d.className = 'gover modal reveal';
      d.innerHTML = `<div class="gover-c reveal-c r4"><div class="cert-medal">🎓</div><div class="reveal-t">${L(`Tahniah! Tamat Tahun ${t}!`, `Congratulations! Form ${t} complete!`)}</div>
        <p>${L(`${esc(S.p.name)} telah menguasai semua topik Bahasa Inggeris Tahun ${t}.`, `${esc(S.p.name)} has mastered every Form ${t} English topic.`)}<br><b>${certGrade(st.avg)[1]} ${certGrade(st.avg)[0]}</b></p>
        <div class="actions-row center"><button class="btn primary" data-c="print">🖨️ ${L('Lihat & cetak sijil', 'View & print certificate')}</button><button class="btn" data-c="ok">${L('Nanti', 'Later')}</button></div></div>`;
      document.body.appendChild(d); window.SFX && SFX.win(); confetti(); setTimeout(confetti, 900);
      d.querySelector('[data-c=print]').onclick = () => { d.remove(); go('#/sijil'); setTimeout(() => printCert(t), 300); };
      d.querySelector('[data-c=ok]').onclick = () => d.remove();
      award(2, L(`Hadiah tamat Tahun ${t} 🎓`, `Form ${t} completion prize 🎓`));
    }, 900);
  }
  function viewCerts() {
    const cards = [1, 2, 3, 4, 5].map((t) => {
      const st = certStatus(t), c = st.cert;
      return `<div class="certcard ${c ? 'earned' : ''}">
        <div class="cc-top"><span class="cc-icon">${c ? '🎓' : '🔒'}</span><div><b>${L(`Sijil Tamat Tahun ${t}`, `Form ${t} Certificate`)}</b><div class="fine">${c ? `${certGrade(c.avg)[1]} ${certGrade(c.avg)[0]} · ${fmtDate(c.date)}` : L(`${st.passed}/${st.total} topik lulus · ujian terbaik ${st.bestTest}%`, `${st.passed}/${st.total} topics passed · best test ${st.bestTest}%`)}</div></div></div>
        <div class="ubar"><i style="width:${c ? 100 : Math.round(((st.passed + (st.testOk ? 1 : 0)) / (st.total + 1)) * 100)}%;background:${c ? '#ffb300' : '#4c9aff'}"></i></div>
        ${c ? `<button class="btn primary" data-act="print-cert" data-t="${t}">🖨️ ${L('Lihat / cetak sijil', 'View / print certificate')}</button>`
          : `<details><summary>${L('Apa lagi yang perlu?', 'What is still needed?')}</summary><ul class="cc-list">${st.pr.map((x) => `<li class="${x.best >= CERT_PASS ? 'ok' : ''}">${x.best >= CERT_PASS ? '✅' : '⬜'} <a href="#/unit/${t}/${x.u.id}">${x.u.title}</a> <small>${x.best}%</small></li>`).join('')}<li class="${st.testOk ? 'ok' : ''}">${st.testOk ? '✅' : '⬜'} <a href="#/ujian?t=${t}">${L(`Satu ujian Tahun ${t} ≥ ${CERT_TEST}%`, `One Form ${t} test ≥ ${CERT_TEST}%`)}</a> <small>${st.bestTest}%</small></li></ul></details>`}
      </div>`;
    }).join('');
    return shell(`<h2 class="page-t">🎓 ${L('Sijil Saya', 'My Certificates')}</h2>
      <p class="lead">${L(`Dapatkan <b>Sijil Tamat Tahun</b> apabila semua topik tahun itu mencapai <b>${CERT_PASS}%</b> dalam latihan dan satu ujian mencapai <b>${CERT_TEST}%</b>. Sijil boleh dicetak atau disimpan sebagai PDF.`, `Earn a <b>Form Certificate</b> when every topic of that form reaches <b>${CERT_PASS}%</b> in practice and one test reaches <b>${CERT_TEST}%</b>. Certificates can be printed or saved as PDF.`)}</p>
      <div class="certs">${cards}</div>`, '#/sijil');
  }
  function certHTML(t) {
    const c = (S.p.certs || {})[t]; if (!c) return '';
    const [g, medal] = certGrade(c.avg), d = new Date(c.date);
    const dateTxt = d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
    const nStick = Object.keys(S.p.stickers || {}).length;
    return `<div class="cert-page"><div class="cert">
      <div class="cert-in">
        <div class="cert-corner tl">🐯</div><div class="cert-corner tr">🦧</div><div class="cert-corner bl">🐢</div><div class="cert-corner br">🦉</div>
        ${CFG.schoolName ? `<div class="cert-school">${esc(CFG.schoolName)}</div>` : ''}
        <svg class="cert-seal" viewBox="0 0 100 100"><g fill="#ffb300">${Array.from({ length: 16 }, (_, i) => `<path d="M50 50 L${50 + 48 * Math.cos((i * Math.PI) / 8 - 0.12)} ${50 + 48 * Math.sin((i * Math.PI) / 8 - 0.12)} L${50 + 48 * Math.cos((i * Math.PI) / 8 + 0.12)} ${50 + 48 * Math.sin((i * Math.PI) / 8 + 0.12)}Z"/>`).join('')}</g><circle cx="50" cy="50" r="36" fill="#5b4bff" stroke="#fff" stroke-width="3"/><text x="50" y="47" text-anchor="middle" font-size="12" font-weight="900" fill="#fff">${'FORM'}</text><text x="50" y="72" text-anchor="middle" font-size="30" font-weight="900" fill="#fff">${t}</text></svg>
        <div class="cert-title">${L('Sijil Pencapaian', 'Certificate of Achievement')}</div>
        <div class="cert-sub">${L('Bahasa Inggeris KSSR', 'KSSM English')} · ${esc(CFG.appName || 'EnglishMagik Menengah')}</div>
        <div class="cert-small">${L('Dengan bangganya disahkan bahawa', 'This is proudly presented to')}</div>
        <div class="cert-name">${esc(S.p.name)}</div>
        <div class="cert-small">${L(`telah berjaya menamatkan dan menguasai semua topik <b>Bahasa Inggeris Tahun ${t}</b>`, `for successfully completing and mastering every topic of <b>Form ${t} English</b>`)}</div>
        <div class="cert-grade">${medal} ${g}</div>
        <div class="cert-stats"><span><b>${c.avg}%</b>${L('purata latihan', 'practice average')}</span><span><b>${c.bestTest}%</b>${L('ujian terbaik', 'best test')}</span><span><b>${C[t].units.length - 1}</b>${L('topik dikuasai', 'topics mastered')}</span><span><b>${nStick}</b>${L('pelekat haiwan', 'animal stickers')}</span></div>
        <div class="cert-foot"><div><i></i>${L('Guru', 'Teacher')}</div><div class="cert-date">${dateTxt}<br><small>${L('No. sijil', 'Certificate no.')} ${c.no}</small></div><div><i></i>${L('Ibu bapa / penjaga', 'Parent / guardian')}</div></div>
      </div></div></div>`;
  }
  function printCert(t) { const h = certHTML(t); if (h) doPrint(h, `${L('Sijil', 'Certificate')} ${S.p.name} ${T(t)}`); }

  // ----- sticker album -----
  function viewAlbum() {
    const mine = S.p.stickers || {}, all = STICKERS.list, got = all.filter((x) => mine[x.id]).length;
    const byR = [1, 2, 3, 4].map((r) => { const l = all.filter((x) => x.r === r); return [r, l.filter((x) => mine[x.id]).length, l.length]; });
    return shell(`
      <h2 class="page-t">🐾 ${L('Album Pelekat Haiwan', 'Animal Sticker Album')}</h2>
      <p class="lead">${L('Kumpul semua pelekat! Dapatkan pelekat apabila <b>lulus latihan (80%+)</b>, <b>lulus ujian (70%+)</b>, buat <b>rekod permainan</b> atau datang belajar <b>setiap hari</b>. Ketik pelekat untuk dengar bunyinya 🔊', 'Collect them all! Win stickers when you <b>pass a practice (80%+)</b>, <b>pass a test (70%+)</b>, set a <b>game record</b> or come back to learn <b>every day</b>. Tap a sticker to hear it 🔊')}</p>
      <div class="albumbar"><div class="ab-big">${got}<small>/${all.length}</small></div><div class="ab-track"><i style="width:${pct(got, all.length)}%"></i></div>
        <div class="ab-r">${byR.map(([r, g, n]) => `<span style="--rc:${STICKERS.RARITY[r][2]}">${'★'.repeat(r)} ${L(STICKERS.RARITY[r][0], STICKERS.RARITY[r][1])} ${g}/${n}</span>`).join('')}</div></div>
      <div class="album">${all.map((x) => STICKERS.html(x, { locked: !mine[x.id], count: mine[x.id] || 0 })).join('')}</div>`, '#/album');
  }

  // ----- dictionary -----
  const wordCard = (e, q) => `<div class="dcard"><div class="dpic">${e.pic || esc(e.w[0].toUpperCase())}</div><div class="dbody">
      <div class="dhead"><b>${esc(e.w)}</b><button type="button" class="say" data-say="${esc(e.w)}" aria-label="Listen to ${esc(e.w)}">🔊</button><span class="dcls">${e.cls}</span><span class="dcls yr">${e.year ? `Form ${e.year}` : e.tag}</span></div>
      <div class="dsound"><span class="ptext">${SPEAK.beatsHtml(e.w)}</span><span class="fine">${SPEAK.count(e.w)}</span><button type="button" class="say" data-say="${esc(e.w)}" data-rate="0.55" aria-label="Listen slowly to ${esc(e.w)}">🐢</button><a href="#/speak/word/${encodeURIComponent(e.w)}">🗣️ Practise saying it</a></div>
      <p class="ddef">${e.also ? '1. ' : ''}${esc(e.def[0].toUpperCase() + e.def.slice(1))}.</p><p class="dex">“${esc(e.ex)}” <button type="button" class="say" data-say="${esc(e.ex)}" aria-label="Listen to the sentence">🔊</button></p>
      ${e.also ? `<p class="ddef">2. <i>(${e.also[0]})</i> ${esc(e.also[1][0].toUpperCase() + e.also[1].slice(1))}.</p><p class="dex">“${esc(e.also[2])}”</p>` : ''}
      ${e.forms.length ? `<p class="fine">Other forms: <b>${e.forms.map(esc).join(', ')}</b></p>` : ''}</div></div>`;
  function dictResults(q, letter) {
    if (q.trim()) {
      const { hits, near } = DICT.search(q);
      if (!hits.length) return `<div class="nbox tip">No word found for “${esc(q)}”. Check the spelling, or type only the first few letters.</div>`;
      return `<p class="fine">${near ? `“${esc(q)}” is not in the dictionary. Did you mean one of these?` : `${hits.length} ${hits.length === 1 ? 'word' : 'words'} found`}</p>${hits.slice(0, 40).map((e) => wordCard(e)).join('')}`;
    }
    if (letter) { const l = DICT.list.filter((e) => e.w[0].toLowerCase() === letter); return `<h3>${letter.toUpperCase()} · ${l.length} words</h3>${l.map((e) => wordCard(e)).join('')}`; }
    const pool = DICT.list.filter((e) => e.year && e.year <= S.p.tahun), d = new Date(), n = Math.floor((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5) * 7);
    return `<h3>⭐ Word of the day</h3>${wordCard(pool[n % pool.length])}`;
  }
  function viewDictionary(params) {
    const q = params.get('q') || '', letter = (params.get('l') || '').toLowerCase().slice(0, 1), has = new Set(DICT.list.map((e) => e.w[0].toLowerCase()));
    return shell(`
      <h2 class="page-t">📖 English Dictionary</h2>
      <p class="lead">Look up ${DICT.list.length} words: lesson words, exam words and everyday words. Each one has a simple meaning, an example and its pronunciation.</p>
      <label class="dsearch"><span>Type an English word</span><input id="dictIn" type="search" value="${esc(q)}" placeholder="e.g. sustainable" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="search"></label>
      <nav class="az" aria-label="Words by letter">${'abcdefghijklmnopqrstuvwxyz'.split('').map((c) => (has.has(c) ? `<a href="#/dictionary?l=${c}" class="${c === letter && !q ? 'on' : ''}">${c.toUpperCase()}</a>` : `<span>${c.toUpperCase()}</span>`)).join('')}</nav>
      <div id="dictOut" aria-live="polite">${dictResults(q, letter)}</div>`, '#/dictionary');
  }

  // ----- games -----
  function viewGames(params) {
    const t = +(params.get('t') || S.p.tahun), g = S.p.games || {};
    return shell(`
      <h2 class="page-t">🎮 ${L('Sudut Permainan', 'Games Corner')}</h2>
      <p class="lead">${L('Belajar sambil bermain! Setiap kali tersilap, permainan akan menerangkan jawapan supaya anda faham.', 'Learn while you play! Whenever you slip up, the game explains the answer so you understand.')}</p>
      ${tahunTabs(t, '#/main?t=')}
      <section class="units games">${window.GAMES.list.map((x) => `
        <a class="unit gamecard" href="#/main/${x.id}?t=${t}">
          <span class="uicon">${x.icon}</span><span class="utitle">${x.name}</span>
          <span class="umeta">${x.desc}</span>
          <span class="umeta"><b>🏆 ${L('Rekod', 'Best')}: ${g[x.id + '-' + t] || 0}</b></span>
        </a>`).join('')}</section>`, '#/main');
  }
  function viewGame(id, params) {
    const t = +(params.get('t') || S.p.tahun), x = window.GAMES.list.find((y) => y.id === id);
    if (!x) return viewGames(params);
    return shell(`<div class="crumbs"><a href="#/main?t=${t}">‹ ${L('Sudut Permainan', 'Games Corner')}</a> · ${T(t)}</div>
      <div class="game-title"><h2 class="page-t">${x.icon} ${x.name}</h2><div class="sndsw"><button data-act="snd" class="${window.SFX && SFX.enabled ? 'on' : ''}" title="${L('Bunyi', 'Sound')}">${window.SFX && SFX.enabled ? '🔊' : '🔇'}</button><button data-act="mus" class="${window.SFX && SFX.music ? 'on' : ''}" title="${L('Muzik', 'Music')}">🎵</button></div></div><div id="gameArea"></div>`, '#/main');
  }
  function gameDone(id, t, score, detail) {
    S.p.games = S.p.games || {};
    const k = id + '-' + t, best = S.p.games[k] || 0, rec = score > best;
    if (rec || !(k in S.p.games)) S.p.games[k] = Math.max(best, score);
    S.p.xp += score * 3; touchStreak(); Store.put(S.p);
    if (rec && score > 0) confetti();
    if ((rec && score > 0) || score >= 10) award(0, rec ? L(`Rekod baharu dalam permainan: ${score}`, `New game record: ${score}`) : L(`Skor hebat dalam permainan: ${score}`, `Great game score: ${score}`));
    const area = $('#gameArea'); if (!area) return;
    area.insertAdjacentHTML('beforeend', `<div class="gover"><div class="gover-c">
      <div class="big-score great">${score}</div><h2>${rec && score ? L('🏆 Rekod baharu!', '🏆 New record!') : L('Tamat! 👏', 'Finished! 👏')}</h2><p>${esc(detail)} · +${score * 3} ⭐</p>
      <div class="actions-row center"><a class="btn primary" href="#/main/${id}?t=${t}&r=${Date.now()}">🔁 ${L('Main lagi', 'Play again')}</a><a class="btn" href="#/main?t=${t}">🎮 ${L('Permainan lain', 'Other games')}</a></div></div></div>`);
  }

  function talkDone(id) {
    const d = S.p.talks = S.p.talks || {}, first = !d[id];
    d[id] = (d[id] || 0) + 1; S.p.xp += 20; touchStreak(); Store.put(S.p); confetti();
    if (first) award(0, 'You finished a new conversation');
  }

  // ----- profile -----
  function viewProfile() {
    const p = S.p;
    return shell(`
      <h2 class="page-t">👤 ${L('Profil & Tetapan', 'Profile & Settings')}</h2>
      <div class="grid2">
        <form class="card" id="profForm">
          <h3>${L('Maklumat murid', 'Student details')}</h3>
          <label>${L('Nama', 'Name')}<input name="name" value="${esc(p.name)}" maxlength="40"></label>
          ${dobPicker(p.dob || '', false)}
          <label>${L('Tingkatan', 'Form')}<select name="tahun"><option value="auto" ${p.tahunAuto !== false ? 'selected' : ''}>${L('Automatik', 'Automatic')} (${p.dob ? T(tahunFromDob(p.dob)) : '—'})</option>${[1, 2, 3, 4, 5].map((t) => `<option ${p.tahunAuto === false && t === p.tahun ? 'selected' : ''} value="${t}">${T(t)}</option>`).join('')}</select></label>
          <label class="check"><input type="checkbox" name="sound" ${window.SFX && SFX.enabled ? 'checked' : ''}> 🔊 ${L('Bunyi kesan', 'Sound effects')}</label>
          <label class="check"><input type="checkbox" name="music" ${window.SFX && SFX.music ? 'checked' : ''}> 🎵 ${L('Muzik latar permainan', 'Game background music')}</label>
          <button class="btn primary" type="submit">${L('Simpan', 'Save')}</button>
        </form>
        <div class="card">
          <h3>${L('Simpanan data', 'Data storage')}</h3>
          ${p.owner ? `<div class="synccode"><span>☁️ ${L('Akaun', 'Account')}</span><b>${esc(Sync.user ? Sync.user.email : '')}</b></div><p>${L('Kemajuan disimpan di awan dan mengikut akaun ini di app Android, laman web dan peranti lain.', 'Progress is saved in the cloud and follows this account to the Android app, the website and other devices.')}</p>`
            : `<div class="synccode guest"><span>👤 ${L('Tetamu', 'Guest')}</span><b>${L('Peranti ini sahaja', 'This device only')}</b></div><p>${Sync.enabled ? L('Data tetamu hanya disimpan dalam peranti ini. Daftar atau log masuk untuk menyimpannya di awan — kemajuan sekarang akan dipindahkan.', 'Guest data is saved on this device only. Sign up or log in to keep it in the cloud — current progress will be moved across.') : L('Data disimpan dalam peranti ini. Guna sandaran untuk pindah ke peranti lain.', 'Data is saved on this device. Use a backup to move to another device.')}</p>${Sync.enabled ? `<div class="actions-row"><button class="btn primary" data-act="upgrade">☁️ ${L('Daftar / Log masuk', 'Sign up / Log in')}</button></div>` : ''}`}
          <div class="actions-row">
            <button class="btn" data-act="export">⬇️ ${L('Muat turun sandaran', 'Download backup')}</button>
            <label class="btn">⬆️ ${L('Pulihkan sandaran', 'Restore backup')}<input type="file" accept="application/json,.json" id="importFile" hidden></label>
          </div>
          <h3 style="margin-top:20px">${L('Akaun', 'Account')}</h3>
          <div class="actions-row">
            ${p.owner ? `<button class="btn" data-act="kids">👨‍👩‍👧 ${L('Tukar anak', 'Switch child')}</button>` : ''}
            <button class="btn" data-act="logout">🚪 ${p.owner ? L('Log keluar', 'Log out') : L('Tukar murid', 'Switch student')}</button>
            <button class="btn danger" data-act="reset-data">🗑️ ${L('Padam kemajuan', 'Erase progress')}</button>
          </div>
          <details class="danger-zone"><summary>⚠️ ${L('Zon bahaya', 'Danger zone')}</summary>
            <p class="fine">${p.owner ? L('Padam murid ini sahaja, atau padam keseluruhan akaun beserta semua data anak di awan.', 'Delete only this student, or delete the whole account with all children\'s data in the cloud.') : L('Padam profil tetamu ini daripada peranti ini.', 'Delete this guest profile from this device.')}</p>
            <div class="actions-row">
              <button class="btn danger" data-act="del-student">❌ ${p.owner ? L('Padam murid ini', 'Delete this student') : L('Padam profil tetamu', 'Delete guest profile')}</button>
              ${p.owner ? `<button class="btn danger solid" data-act="del-account">🗑️ ${L('Padam akaun', 'Delete account')}</button>` : ''}
            </div>
          </details>
        </div>
      </div>
      ${window.claude ? '' : `<div class="card"><h3>📱 ${L('Pasang sebagai aplikasi', 'Install as an app')}</h3>
        <p>${L('<b>Android / Chrome:</b> menu ⋮ → <i>Install app / Tambah ke skrin utama</i>.<br><b>iPhone / iPad (Safari):</b> butang Kongsi → <i>Add to Home Screen</i>.<br><b>Komputer (Chrome/Edge):</b> ikon pasang ⊕ di bar alamat.', '<b>Android / Chrome:</b> ⋮ menu → <i>Install app / Add to Home screen</i>.<br><b>iPhone / iPad (Safari):</b> Share → <i>Add to Home Screen</i>.<br><b>Computer (Chrome/Edge):</b> the install ⊕ icon in the address bar.')}</p>
        ${S.deferredInstall ? `<button class="btn primary" data-act="install">⬇ ${L('Pasang sekarang', 'Install now')}</button>` : ''}
      </div>`}`, '#/profil');
  }

  // ---------------- printing ----------------
  const header = (title, t, extra = '') => `<div class="ph"><div class="ph-school">${esc(CFG.schoolName || '')}</div><h1>${title}</h1><div class="ph-sub">${L('Bahasa Inggeris', 'English')} ${T(t)}${extra}</div>
    <div class="ph-fields"><span>${L('Nama', 'Name')}: <i></i></span><span>${L('Kelas', 'Class')}: <i class="s"></i></span><span>${L('Tarikh', 'Date')}: <i class="s"></i></span></div></div>`;
  function printQuestions(title, t, qs, { key = true, code = '', fmt = 'ws' } = {}) {
    const objQ = qs.filter((q) => !q.subj), subQ = qs.filter((q) => q.subj);
    const totalMarks = qs.reduce((a, q) => a + marksOf(q), 0);
    let no = 0;
    const objHtml = objQ.map((q) => `<div class="pq"><div class="pq-n">${++no}.</div><div class="pq-b">${q.kbat ? '<span class="ptag">HOTS</span>' : ''}${math(q.q)}<div class="pch">${q.choices.map((c, j) => `<span><b>${LET[j]}</b> ${math(c)}</span>`).join('')}</div></div></div>`).join('');
    const subHtml = subQ.map((q) => `<div class="pq subjq"><div class="pq-n">${++no}.</div><div class="pq-b">${q.kbat ? '<span class="ptag">HOTS</span>' : ''}<span class="pmk">[${marksOf(q)} ${L('markah', 'marks')}]</span>${math(q.q)}<div class="ansline ${q.answer.length > 22 ? 'long' : ''}">${L('Jawapan', 'Answer')}: <i></i></div></div></div>`).join('');
    const both = objQ.length && subQ.length;
    const sec = (name, n, m) => `<div class="psec">${name} <span>(${n} ${L('soalan', 'questions')} · ${m} ${L('markah', 'marks')})</span></div>`;
    const body = (objQ.length ? (both ? sec(L('Bahagian A — Objektif', 'Section A — Objective'), objQ.length, objQ.length) : '') + objHtml : '') + (subQ.length ? (both ? '<div class="pbreak"></div>' + sec(L('Bahagian B — Subjektif', 'Section B — Subjective'), subQ.length, subQ.reduce((a, q) => a + marksOf(q), 0)) : '') + subHtml : '');
    let k = 0;
    const keyRow = (q) => { k++; return `<tr><td>${k}</td><td>${q.subj ? '' : `<b>${LET[q.choices.indexOf(q.answer)]}</b><br>`}${q.answer}</td><td><ol>${q.steps.map((x) => `<li>${x}</li>`).join('')}</ol></td><td>${marksOf(q)}</td></tr>`; };
    const keyHtml = key ? `<div class="pbreak"></div><div class="ph"><h1>${L('Skema Jawapan', 'Answer Scheme')}</h1><div class="ph-sub">${title} · ${T(t)}${code ? ' · ' + L('Kod', 'Code') + ' ' + code : ''} · ${L('Jumlah', 'Total')} ${totalMarks} ${L('markah', 'marks')}</div></div>
      ${objQ.length ? `<div class="pkey-quick">${objQ.map((q, i) => `<span>${i + 1}. <b>${LET[q.choices.indexOf(q.answer)]}</b></span>`).join('')}</div>` : ''}
      <table class="pkey"><tr><th>${L('No.', 'No.')}</th><th>${L('Jawapan', 'Answer')}</th><th>${L('Penerangan', 'Explanation')}</th><th>${L('Markah', 'Marks')}</th></tr>${[...objQ, ...subQ].map(keyRow).join('')}</table>
      ${subQ.length ? `<p class="fine">${L('Terima juga bentuk ringkas (isn’t = is not). Jangan potong markah untuk huruf besar atau tanda noktah kecuali soalan memintanya.', 'Accept short forms too (isn’t = is not). Do not take off marks for capital letters or full stops unless the question asks for them.')}</p>` : ''}` : '';
    const instr = fmt === 'test' ? `<div class="pinstr">${L(`Arahan: Jawab <b>semua</b> soalan.${objQ.length ? ' Bahagian objektif: bulatkan jawapan yang betul.' : ''}${subQ.length ? ' Bahagian subjektif: tulis jawapan dalam bahasa Inggeris.' : ''} Masa: ${Math.max(10, Math.round(objQ.length + subQ.length * 2))} minit.`, `Instructions: Answer <b>all</b> questions.${objQ.length ? ' Objective: circle the correct answer.' : ''}${subQ.length ? ' Subjective: write your answers in English.' : ''} Time: ${Math.max(10, Math.round(objQ.length + subQ.length * 2))} minutes.`)}</div>` : '';
    doPrint(`${header(title, t, code ? ` · ${L('Kod set', 'Set code')}: ${code}` : '')}${instr}<div class="pmark">${L('Markah', 'Marks')}: ______ / ${totalMarks}</div><div class="pqs">${body}</div>${keyHtml}`, `${title} ${T(t)}`);
  }
  function printNotes(t, ids) {
    const html = ids.map((id) => { const u = unitOf(t, id); return `<section class="pnote"><h2>${u.icon} ${u.title}</h2>${math(u.notes())}</section>`; }).join('<div class="pbreak"></div>');
    doPrint(`<div class="ph"><div class="ph-school">${esc(CFG.schoolName || '')}</div><h1>${ids.length > 1 ? L('Buku Nota Bahasa Inggeris', 'English Notes Book') : L('Nota Bahasa Inggeris', 'English Notes')}</h1><div class="ph-sub">${T(t)}</div></div>${html}`, `${L('Nota Bahasa Inggeris', 'English Notes')} ${T(t)}`);
  }
  function printReport() {
    const p = S.p, rows = [];
    [1, 2, 3, 4, 5].forEach((t) => C[t].units.forEach((u) => { const pr = unitProg(t, u.id); if (pr.n) rows.push(`<tr><td>${T(t)}</td><td>${u.title}</td><td>${pr.n}</td><td>${pr.pct}%</td><td>${pr.best}%</td></tr>`); }));
    const tp = (x) => pct(x.marks ?? x.score, x.maxMarks || x.n);
    doPrint(`<div class="ph"><div class="ph-school">${esc(CFG.schoolName || '')}</div><h1>${L('Laporan Kemajuan Bahasa Inggeris', 'English Progress Report')}</h1><div class="ph-sub">${esc(p.name)}${p.dob ? ' · ' + L('Lahir', 'Born') + ' ' + esc(p.dob) : ''} · ${T(p.tahun)} · ${L('Dicetak', 'Printed')} ${fmtDate(Date.now())}</div></div>
      <h3>${L('Penguasaan topik', 'Topic mastery')}</h3><table class="pkey"><tr><th>${L('Tingkatan', 'Form')}</th><th>${L('Topik', 'Topic')}</th><th>${L('Soalan', 'Questions')}</th><th>${L('Ketepatan', 'Accuracy')}</th><th>${L('Latihan terbaik', 'Best practice')}</th></tr>${rows.join('') || `<tr><td colspan=5>${L('Tiada data', 'No data')}</td></tr>`}</table>
      <h3>${L('Sejarah ujian', 'Test history')}</h3><table class="pkey"><tr><th>${L('Tarikh', 'Date')}</th><th>${L('Tingkatan', 'Form')}</th><th>${L('Kod', 'Code')}</th><th>${L('Markah', 'Marks')}</th><th>${L('Gred', 'Grade')}</th></tr>${p.tests.slice(0, 40).map((x) => `<tr><td>${fmtDate(x.date)}</td><td>${x.t}</td><td>${x.code}</td><td>${x.marks ?? x.score}/${x.maxMarks || x.n} (${tp(x)}%)</td><td>${grade(tp(x))[0]}</td></tr>`).join('') || `<tr><td colspan=5>${L('Tiada ujian', 'No tests')}</td></tr>`}</table>
      ${examRows().length ? `<h3>Exam practice</h3><table class="pkey"><tr><th>Paper</th><th>Best mark</th><th>Times</th></tr>${examRows().map(([P, x]) => `<tr><td>${P.title}${x.self ? ' (own mark)' : ''}</td><td>${x.best}/${x.max}</td><td>${x.n}</td></tr>`).join('')}</table>` : ''}
      <p class="fine">${L('Tandatangan ibu bapa', 'Parent\'s signature')}: ____________________ &nbsp;&nbsp; ${L('Tandatangan guru', 'Teacher\'s signature')}: ____________________</p>`, `${L('Laporan', 'Report')} ${p.name}`);
  }
  // Inside claude.ai the page cannot open the print window, so documents are saved as a file that prints itself when opened.
  let saver = null, inClaude = !!window.claude;
  if (inClaude && window.claude.use) Promise.resolve(window.claude.use('downloads')).then((d) => { saver = d; }).catch(() => {});
  async function saveFile(filename, data) {
    try { await saver.save({ filename, data }); return true; } catch (e) { if (!e || e.code !== 'declined') toast(L('⚠️ Fail tidak dapat disimpan. Cuba lagi.', '⚠️ The file could not be saved. Please try again.')); return false; }
  }
  const safeName = (x) => String(x).replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '').slice(0, 60) || 'EnglishMagik Menengah';
  const cssText = () => [...document.styleSheets].map((sh) => { try { return [...sh.cssRules].map((r) => r.cssText).join('\n'); } catch { return ''; } }).join('\n');
  async function doPrint(html, title) {
    const el = $('#print'); el.innerHTML = `<div class="pdoc">${html}<div class="pfoot">${esc(CFG.appName || 'EnglishMagik Menengah')} · ${L('Bahasa Inggeris KSSR', 'KSSM English')}</div></div>`;
    if (window.AndroidBridge) { window.AndroidBridge.print(title); return; } // Android app: native print / Save as PDF
    if (inClaude) {
      if (!saver) { toast(L('⚠️ Muat turun tidak tersedia dalam tetingkap ini.', '⚠️ Downloads are not available in this window.')); return; }
      const doc = `<!DOCTYPE html><html lang="${window.LANG()}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)}</title><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800&family=Space+Grotesk:wght@500;700&family=Nunito:wght@400;700;900&family=Cinzel:wght@900&family=Dancing+Script:wght@700&display=swap"><style>${cssText()}
body{background:#fff}#print{display:block!important;max-width:210mm;margin:0 auto;padding:12px}.pbar{text-align:center;padding:12px}@media print{.pbar{display:none}#print{padding:0;max-width:none}}</style></head><body class="printing"><div class="pbar"><button class="btn primary" onclick="window.print()">🖨️ ${L('Cetak / Simpan sebagai PDF', 'Print / Save as PDF')}</button></div><div id="print">${el.innerHTML}</div><script>addEventListener('load',function(){setTimeout(function(){window.print()},500)})<\/script></body></html>`;
      if (await saveFile(`${safeName(title)}.html`, doc)) toast(L('✅ Fail disimpan. Buka fail itu untuk mencetak.', '✅ File saved. Open it to print.'));
      return;
    }
    const old = document.title; document.title = title;
    document.body.classList.add('printing');
    setTimeout(() => {
      try { window.print(); } catch (e) { /* blocked */ }
      setTimeout(() => { document.title = old; document.body.classList.remove('printing'); }, 400);
    }, 150);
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
    window.SAY && window.SAY.stop();
    window.SPEAK && window.SPEAK.leave();
    window.EXAM && window.EXAM.leave();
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
      case 'dictionary': html = viewDictionary(params); break;
      case 'speak': html = shell(SPEAK.view(parts.slice(1), params, { p: S.p, tabs: tahunTabs, toast, done: talkDone, redraw: rerenderKeepScroll }), '#/speak'); break;
      case 'exam': html = shell(EXAM.view(parts.slice(1), params, { p: S.p, toast, ask, print: doPrint, save: () => S.p && Store.put(S.p), onDone: examDone }), '#/exam'); break;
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
      if (name.length < 2) { $('#loginErr').textContent = L('Sila isi nama murid.', 'Please enter the student\'s name.'); return; }
      if (!/^\d{4}-\d{2}-\d{2}$/.test(dob)) { $('#loginErr').textContent = L('Sila pilih tarikh lahir.', 'Please choose the date of birth.'); return; }
      const auto = d.tahun === 'auto';
      let p = Store.findByNameDob(name, dob);
      if (!p) p = newProfile(name, dob, auto ? tahunFromDob(dob) : +d.tahun, auto);
      else if (!auto) { p.tahunAuto = false; p.tahun = +d.tahun; }
      S.p = syncTahun(p); S.navFresh = true; Store.put(p); go('#/'); render(); toast(`${L('Selamat datang', 'Welcome')}, ${esc(p.name)}! 🎉`);
    }
    if (f.id === 'signinForm' || f.id === 'signupForm') {
      const err = $('#authErr'), btn = f.querySelector('button[type=submit]');
      const email = (d.email || '').trim().toLowerCase();
      if (f.id === 'signupForm' && d.pw !== d.pw2) { err.textContent = L('Kata laluan tidak sama.', 'Passwords do not match.'); return; }
      if (f.id === 'signupForm' && !S.upgrade && ((d.name || '').trim().length < 2 || !/^\d{4}-\d{2}-\d{2}$/.test(d.dob || ''))) { err.textContent = L('Sila isi nama dan tarikh lahir murid.', 'Please fill in the student\'s name and date of birth.'); return; }
      btn.disabled = true; const old = btn.textContent; btn.textContent = '…';
      try {
        if (f.id === 'signupForm') await Sync.signUp(email, d.pw); else await Sync.signIn(email, d.pw);
        if (S.upgrade) { // move guest progress into the account
          const g = Store.get(S.upgrade); S.upgrade = null;
          if (g && !g.owner) { g.owner = Sync.user.uid; Store.put(g); await Sync.saveNow(g); S.p = g; S.navFresh = true; go('#/'); render(); toast(L('☁️ Kemajuan dipindahkan ke akaun anda', '☁️ Progress moved into your account')); return; }
        }
        if (f.id === 'signupForm') { // first student created together with the account
          const auto = d.tahun === 'auto', kid = newProfile(d.name.trim(), d.dob, auto ? tahunFromDob(d.dob) : +d.tahun, auto); kid.owner = Sync.user.uid;
          try { await Sync.saveNow(kid); } catch (e2) { console.warn(e2); }
          S.p = syncTahun(kid); S.navFresh = true; Store.put(kid); go('#/'); render(); toast(`${L('Selamat datang', 'Welcome')}, ${esc(kid.name)}! 🎉`); return;
        }
        toast(`☁️ ${esc(email)}`); openChildren();
      } catch (e) { err.textContent = e.message; btn.disabled = false; btn.textContent = old; }
    }
    if (f.id === 'childForm') {
      const name = (d.name || '').trim(), dob = d.dob || '';
      if (name.length < 2 || !/^\d{4}-\d{2}-\d{2}$/.test(dob)) { $('#childErr').textContent = L('Isi nama dan tarikh lahir.', 'Fill in the name and date of birth.'); return; }
      const auto = d.tahun === 'auto';
      const p = newProfile(name, dob, auto ? tahunFromDob(dob) : +d.tahun, auto); p.owner = Sync.user.uid;
      try { await Sync.saveNow(p); } catch (e) { toast('⚠️ ' + esc(e.message)); }
      S.p = syncTahun(p); S.navFresh = true; Store.put(p); go('#/'); render(); toast(`${L('Selamat datang', 'Welcome')}, ${esc(p.name)}! 🎉`);
    }
    if (f.id === 'linkForm') {
      const code = (d.code || '').trim().toUpperCase().replace(/\s+/g, '');
      if (!/^ENM-[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(code)) { $('#linkErr').textContent = L('Kod Sync tidak sah. Contoh: EM-7KQ2-X9PD-4HTR', 'Invalid Sync Code. Example: EM-7KQ2-X9PD-4HTR'); return; }
      const btn = f.querySelector('button'); btn.disabled = true; btn.textContent = '…';
      try {
        const remote = await Sync.pull(code);
        if (!remote) throw new Error(L('Kod tidak dijumpai. Semak semula kod pada peranti asal.', 'Code not found. Check the code on the original device.'));
        S.p = syncTahun(Sync.merge(Store.get(code), remote)); S.navFresh = true; Store.put(S.p); go('#/'); render(); toast(`✅ ${L('Disambungkan', 'Connected')}: ${esc(S.p.name)}`);
      } catch (err) { $('#linkErr').textContent = err.message || String(err); btn.disabled = false; btn.textContent = L('Sambung', 'Connect'); }
    }
    if (f.id === 'subjForm') {
      const s = S.session; if (!s || s.picks[s.i] !== undefined) return;
      const v = (d.ans || '').trim(); if (!v) { toast(L('Tulis jawapan dahulu.', 'Type an answer first.')); return; }
      s.picks[s.i] = v; const ok = isRight(s.qs[s.i], v); if (ok) s.correct++;
      beep(ok); rerenderKeepScroll();
      const fb = $('.feedback'); fb && fb.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
    if (f.id === 'testSubj') { saveSubj(); const Tt = S.test; if (Tt.i < Tt.n - 1) { Tt.i++; render(); startTimer(); } else submitTest(false); }
    if (f.id === 'testForm') { const code = makeCode(+d.t, +d.n, !!d.kbat, d.kind); if (startTest(code, !!d.timer)) go('#/ujian/jalan'); }
    if (f.id === 'codeForm') { if (startTest(d.code, !!d.timer)) go('#/ujian/jalan'); }
    if (f.id === 'profForm') { S.p.name = d.name.trim() || S.p.name; if (d.dob) S.p.dob = d.dob; if (d.tahun === 'auto') { S.p.tahunAuto = true; syncTahun(S.p); } else { S.p.tahunAuto = false; S.p.tahun = +d.tahun; } S.p.sound = !!d.sound; if (window.SFX) { SFX.enabled = !!d.sound; SFX.music = !!d.music; } Store.put(S.p); toast(L('✅ Disimpan', '✅ Saved')); render(); }
    if (f.id === 'wsForm') {
      const t = +d.t, ids = new FormData(f).getAll('u');
      if (!ids.length) { toast(L('Pilih sekurang-kurangnya satu topik.', 'Choose at least one topic.')); return; }
      let code = (d.code || '').trim().toUpperCase();
      if (code && !parseCode(code)) { toast(L('Kod set tidak sah.', 'Invalid set code.')); return; }
      const given = !!code;
      if (!code) code = makeCode(t, +d.n, !!d.kbat, d.kind);
      const g = genTest(code, given ? null : ids);
      printQuestions(d.fmt === 'test' ? L('Kertas Ujian', 'Test Paper') : L('Lembaran Kerja', 'Worksheet'), g.t, g.qs, { key: !!d.key, code, fmt: d.fmt });
    }
  });

  document.addEventListener('input', (e) => {
    if (e.target.id === 'dictIn') { $('#dictOut').innerHTML = dictResults(e.target.value, new URLSearchParams(location.hash.split('?')[1] || '').get('l') || ''); return; }
    if (e.target.id === 'dobIn') {
      const v = e.target.value, box = $('#tahunDetect'); if (!box) return;
      if (!/^\d{4}/.test(v)) { box.textContent = ''; return; }
      const age = ageThisYear(v), t = tahunFromDob(v);
      box.innerHTML = age < 13 ? `🧒 Age ${age} this year. You will start at <b>Form 1</b>.` : age > 17 ? `🎓 Age ${age} this year. You will use <b>Form 5</b> for revision.` : `✅ Age ${age} this year: <b>Form ${t}</b>`;
    } if (e.target.closest('#testSubj')) { saveSubj(); const dots = document.querySelectorAll('.dot'); const Tt = S.test; if (dots[Tt.i]) dots[Tt.i].classList.toggle('ans', !!Tt.picks[Tt.i]); } });

  document.addEventListener('click', (e) => { // 🔊 buttons read the English aloud
    const b = e.target.closest('[data-say]'); if (!b) return;
    e.preventDefault(); e.stopPropagation();
    if (!window.SAY || !SAY.ok || !SAY.speak(b.dataset.say, +b.dataset.rate || 0.85)) toast(L('🔇 Peranti ini tiada suara bahasa Inggeris.', '🔇 This device has no English voice.'));
  }, true);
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
    if (a === 'again') { const s = S.session; const subj = b.dataset.subj ? b.dataset.subj === '1' : s.subj; const href = practiceHref(s, subj); S.navFresh = true; if (location.hash === href) render(); else go(href); }
    if (a === 'tpick') { const Tt = S.test; Tt.picks[Tt.i] = +b.dataset.i; if (Tt.i < Tt.n - 1) { setTimeout(() => { if (Tt.done) return; Tt.i++; render(); startTimer(); }, 220); } rerenderKeepScroll(); startTimer(); }
    if (a === 'tnext') { saveSubj(); S.test.i = Math.min(S.test.n - 1, S.test.i + 1); render(); startTimer(); }
    if (a === 'tprev') { saveSubj(); S.test.i = Math.max(0, S.test.i - 1); render(); startTimer(); }
    if (a === 'goto') { saveSubj(); S.test.i = +b.dataset.i; render(); startTimer(); }
    if (a === 'tsubmit') submitTest(false);
    if (a === 'print-notes') printNotes(+b.dataset.t, [b.dataset.id]);
    if (a === 'print-allnotes') printNotes(+b.dataset.t, C[+b.dataset.t].units.map((u) => u.id));
    if (a === 'print-ws') { const t = +b.dataset.t, code = makeCode(t, 20, true, 'C'); const g = genTest(code, [b.dataset.id]); printQuestions(`${L('Lembaran Kerja', 'Worksheet')}: ${unitOf(t, b.dataset.id).title}`, t, g.qs, { code }); }
    if (a === 'print-kbat') { const t = +b.dataset.t; const code = makeCode(t, 10, true, 'O'); const g = genTest(code, ['kbat']); printQuestions(L('Set Soalan KBAT', 'HOTS Question Set'), t, g.qs, { code, fmt: 'test' }); }
    if (a === 'print-session') { const s = S.session; printQuestions(`${L('Latihan', 'Practice')}: ${unitOf(s.t, s.id).title}`, s.t, s.qs, {}); }
    if (a === 'print-test-result') { const Tt = S.test; printQuestions(L('Kertas Ujian', 'Test Paper'), Tt.t, Tt.qs, { code: Tt.code, fmt: 'test' }); }
    if (a === 'print-report') printReport();
    if (a === 'review-test') {
      const x = S.p.tests.find((y) => y.id === b.dataset.id); if (!x) return;
      const g = genTest(x.code); if (!g) return;
      S.test = { ...g, picks: x.picks || [], i: 0, start: x.date - x.dur * 1000, done: true, score: x.score, marks: x.marks ?? x.score, maxMarks: x.maxMarks || x.n, dur: x.dur, limit: 0 };
      go('#/ujian/hasil');
    }
    if (a === 'switch') { const p = Store.get(b.dataset.id); if (p) { S.p = syncTahun(p); S.navFresh = true; Store.put(p); go('#/'); render(); pullLatest(); } }
    if (a === 'snd' && window.SFX) { SFX.enabled = !SFX.enabled; b.textContent = SFX.enabled ? '🔊' : '🔇'; b.classList.toggle('on', SFX.enabled); if (SFX.enabled) { SFX.correct(); if (SFX.music) SFX.startMusic(); } }
    if (a === 'mus' && window.SFX) { SFX.music = !SFX.music; b.classList.toggle('on', SFX.music); if (SFX.music && SFX.enabled) SFX.startMusic(Math.floor(Math.random() * 3)); }
    if (a === 'print-cert') { printCert(+b.dataset.t); return; }
    if (a === 'stksnd') { STICKERS.sound(b.dataset.id); b.classList.remove('wiggle'); void b.offsetWidth; b.classList.add('wiggle'); return; }
    if (a === 'del-student') {
      const pp = S.p;
      if (!(await ask(L(`Padam <b>${esc(pp.name)}</b> dan semua kemajuan, ujian dan pelekatnya? Tindakan ini tidak boleh dibatalkan.`, `Delete <b>${esc(pp.name)}</b> and all their progress, tests and stickers? This cannot be undone.`), L('Padam', 'Delete')))) return;
      try { if (pp.owner) await Sync.removeProfile(pp.id); } catch (err) { toast('⚠️ ' + esc(err.message)); return; }
      Store.remove(pp.id); S.p = null; S.session = null; S.test = null;
      toast(L('Profil dipadam.', 'Profile deleted.'));
      if (pp.owner && Sync.user) openChildren(); else { go('#/'); render(); }
      return;
    }
    if (a === 'del-account') {
      const pw = await askPassword(L(`Padam akaun <b>${esc(Sync.user ? Sync.user.email : '')}</b> dan <b>semua</b> data anak di awan? Masukkan kata laluan untuk sahkan.`, `Delete the account <b>${esc(Sync.user ? Sync.user.email : '')}</b> and <b>all</b> children's data in the cloud? Enter your password to confirm.`));
      if (!pw) return;
      const uid = Sync.user && Sync.user.uid;
      try { await Sync.deleteAccount(pw); } catch (err) { toast('⚠️ ' + esc(err.message)); return; }
      Store.list().forEach((id) => { const q = Store.get(id); if (q && q.owner === uid) Store.remove(id); });
      S.p = null; S.kids = null; S.session = null; S.test = null; S.loginTab = 'masuk';
      go('#/'); render(); toast(L('Akaun dan semua data telah dipadam.', 'The account and all its data have been deleted.'));
      return;
    }
    if (a === 'atab') { e.preventDefault(); S.loginTab = b.dataset.t; render(); return; }
    if (a === 'forgot') { e.preventDefault(); const em = ($('#signinForm') && $('#signinForm').email.value.trim()) || ''; if (!em) { $('#authErr').textContent = L('Isi e-mel dahulu, kemudian tekan "Lupa kata laluan?".', 'Type your email first, then tap "Forgot password?".'); return; } try { await Sync.resetPassword(em); $('#authErr').textContent = ''; toast(L('📧 Pautan set semula dihantar ke ', '📧 Reset link sent to ') + esc(em)); } catch (err) { $('#authErr').textContent = err.message; } return; }
    if (a === 'pickkid') { const k = (S.kids || []).find((x) => x.id === b.dataset.id); if (k) { S.p = k; S.navFresh = true; Store.put(k); go('#/'); render(); } return; }
    if (a === 'kids') { openChildren(); return; }
    if (a === 'upgrade') { S.upgrade = S.p.id; S.loginTab = 'daftar'; S.p = null; Store.clearCurrent(); go('#/'); render(); return; }
    if (a === 'copycode') { const c = S.p.id; try { await navigator.clipboard.writeText(c); toast(L('📋 Kod Sync disalin', '📋 Sync Code copied')); } catch { toast(c); } }
    if (a === 'logout') { if (S.p && S.p.owner || (!S.p && Sync.user)) { try { await Sync.signOut(); } catch { /* */ } } S.kids = null; S.p = null; S.session = null; S.test = null; Store.clearCurrent(); go('#/'); render(); }
    if (a === 'reset-data') { if (await ask(L(`Padam semua kemajuan untuk ${esc(S.p.name)}? Tindakan ini tidak boleh dibatalkan.`, `Erase all progress for ${esc(S.p.name)}? This cannot be undone.`), L('Padam', 'Erase'))) { const p = { ...newProfile(S.p.name, S.p.dob, S.p.tahun, S.p.tahunAuto !== false), id: S.p.id, owner: S.p.owner, streak: { last: today(), count: 0 } }; /* keep today so no new daily gift */ S.p = p; Store.put(p); toast(L('Kemajuan dipadam.', 'Progress erased.')); render(); } }
    if (a === 'export' && window.AndroidBridge) { const ok = window.AndroidBridge.saveText(`englishmagik-menengah-${String(S.p.name).replace(/[^a-z0-9]/gi, '_')}-${S.p.id}.json`, JSON.stringify(S.p, null, 1)); if (!ok) toast(L('⚠️ Gagal menyimpan fail.', '⚠️ Could not save the file.')); return; }
    if (a === 'export' && inClaude) { if (!saver) { toast(L('⚠️ Muat turun tidak tersedia dalam tetingkap ini.', '⚠️ Downloads are not available in this window.')); return; } if (await saveFile(`englishmagik-menengah-${safeName(S.p.name)}-${S.p.id}.json`, JSON.stringify(S.p, null, 1))) toast(L('✅ Sandaran disimpan', '✅ Backup saved')); return; }
    if (a === 'export') { const blob = new Blob([JSON.stringify(S.p, null, 1)], { type: 'application/json' }); const u = URL.createObjectURL(blob); const l = document.createElement('a'); l.href = u; l.download = `englishmagik-menengah-${String(S.p.name).replace(/[^a-z0-9]/gi, '_')}-${S.p.id}.json`; document.body.appendChild(l); l.click(); l.remove(); setTimeout(() => URL.revokeObjectURL(u), 2000); }
    if (a === 'install' && S.deferredInstall) { S.deferredInstall.prompt(); await S.deferredInstall.userChoice; S.deferredInstall = null; render(); }
  });

  document.addEventListener('change', (e) => {
    if (e.target.id === 'importFile') {
      const f = e.target.files[0]; if (!f) return;
      f.text().then(async (txt) => {
        const d = JSON.parse(txt);
        if (!/^ENM-/.test(d.id || '') || !d.units) throw new Error(L('Fail bukan sandaran EnglishMagik.', 'This is not an EnglishMagik Menengah backup file.'));
        if (S.p && d.id !== S.p.id && !(await ask(L(`Sandaran ini milik ${esc(d.name)}. Tukar ke profil itu?`, `This backup belongs to ${esc(d.name)}. Switch to that profile?`)))) return;
        S.p = syncTahun(Sync.merge(Store.get(d.id), d)); S.navFresh = true; Store.put(S.p); toast(L('✅ Sandaran dipulihkan', '✅ Backup restored')); go('#/'); render();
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
    if (S.p) { S.p.units = S.p.units || {}; S.p.tests = S.p.tests || []; S.p.streak = S.p.streak || { last: '', count: 0 }; S.p.games = S.p.games || {}; S.p.stickers = S.p.stickers || {}; S.p.certs = S.p.certs || {}; S.p.exams = S.p.exams || {}; S.p.drafts = S.p.drafts || {}; syncTahun(S.p); }
    render();
    if (Sync.enabled) {
      if (S.p && S.p.owner) pullLatest();
      else if (!S.p) Sync.init().then(() => { if (Sync.user && !S.p) openChildren(); }).catch(() => {});
    }
    // refresh when the user comes back to this tab/app (progress made on another device appears)
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') pullLatest(); });
    const Cap = window.Capacitor;
    if (window.AndroidBridge) document.documentElement.classList.add('native');
    if (Cap && Cap.isNativePlatform && Cap.isNativePlatform()) {
      const App = Cap.Plugins && Cap.Plugins.App;
      if (App) App.addListener('backButton', ({ canGoBack }) => { if ($('.modal')) { $('.modal').remove(); return; } if (location.hash && location.hash !== '#/' && canGoBack) history.back(); else App.exitApp(); });
    }
  }
  boot();
  window.EM = { S, genTest, parseCode, makeCode, checkAns };
})();
