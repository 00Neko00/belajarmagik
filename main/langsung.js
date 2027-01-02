/* Halaman main bersama: #/live (cikgu cipta), #/sertai (murid masuk dengan PIN), #/keluarga (ibu bapa lawan anak, dua telefon), #/duel2 (Battle Online).
   Memberi live.js, blackgate.js, rduel.js dan keluarga.js perkara yang dahulu datang daripada MateMagik: MM, CURRICULUM, Sync dan SFX.
   "Unit" di sini ialah subjek ("sn") atau satu topik dalam subjek ("sn|haba"). Tahun 1 hingga 6, kemudian 7 hingga 11 untuk Tingkatan 1 hingga 5. */
(function () {
  const BM = window.BM, G = window.BM_MAIN, A = window.BM_APPS, F = BM.F, se = BM.sesi(), kid = BM.kid(), en = !!se && se.lang === 'en', guest = !se || se.uid === BM.GUEST;
  document.documentElement.lang = en ? 'en' : 'ms'; window.L = (m, e) => (en ? e : m); window.LANG = () => (en ? 'en' : 'ms'); const L = window.L;
  const $ = (s) => document.querySelector(s), balik = '../index.html' + (!se ? '' : se.role === 'teacher' && !guest ? '#kelas' : '#main');
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const rnd = (a) => a[Math.floor(Math.random() * a.length)], kocok = (a) => a.map((x) => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map((x) => x[1]);

  // ---------- soalan ----------
  const TAHUN = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], tahun = (y) => (y > 6 ? `${L('Tingkatan', 'Form')} ${y - 6}` : `${L('Tahun', 'Year')} ${y}`), nama = (i) => L(A.SUBJEK[i][1], A.SUBJEK[i][2]);
  const BANK = {}, siap = {};
  window.CURRICULUM = Object.fromEntries(TAHUN.map((y) => [y, { units: G.boleh(y).map((i) => ({ id: i, title: nama(i), icon: '', off: A.SUBJEK[i][5] === 'b' })) }]));
  /** Muat soalan semua subjek Tahun itu. */
  const sedia = (y) => (siap[y] = siap[y] || G.muat(G.boleh(y), y, window.LANG()).then((l) => { if (!l.length) throw new Error('kosong'); BANK[y] = Object.fromEntries(l.map((b) => [b.app, b])); }).catch(() => { delete siap[y]; }));
  const label = (b, t) => { const T = window.BM_TOPIK[b.app] || {}, x = T[t] || T[`${b.lv}-${t}`]; return x ? L(x[0], x[1]) : t; };
  const topik = (y, s) => { const b = s && (BANK[y] || {})[s]; return b ? Object.keys(b.topik).map((t) => ({ id: `${s}|${t}`, title: label(b, t), icon: '' })) : window.CURRICULUM[y].units; };
  const unitOf = (y, id) => { const [app, t] = String(id).split('|'); if (!A.SUBJEK[app]) return null; const b = (BANK[y] || {})[app]; return { id, app, topik: t, title: t && b ? label(b, t) : nama(app) }; };
  /** Satu soalan dengan 2 hingga 4 pilihan yang sudah dikocok. */
  function genOne(y, u) { const b = u && (BANK[y] || {})[u.app]; if (!b) return {}; const t = u.topik || rnd(Object.keys(b.topik)), l = b.topik[t]; if (!l || !l.length) return {}; const q = rnd(l), betul = q[1][0]; return { q: q[0], choices: kocok([betul, ...kocok(q[1].slice(1)).slice(0, 3)]), answer: betul, unitTitle: `${nama(u.app)} · ${label(b, t)}` }; }

  // ---------- akaun ----------
  const mati = (e) => new Error(/network|unavailable|offline/.test((e && e.code) || '') ? L('Tiada sambungan internet.', 'No internet connection.') : L('Main dalam talian belum dibuka. Cuba lagi nanti.', 'Online play is not open yet. Please try again later.'));
  const Sync = (window.Sync = { clean: BM.clean, tidy: BM.tidy, user: null, acct: null, plan: { premium: false }, admin: false, classes: [], families: [], get db() { return F.db; }, init: () => F.init(), isAdmin() { return this.admin; },
    // pemain masuk tanpa akaun melalui app Firebase yang berasingan, jadi akaun utama tidak terusik
    liveApp() { return (this._l = this._l || (async () => { await F.init(); const app = firebase.apps.find((a) => a.name === 'bmk-lumba') || firebase.initializeApp(window.BM_CONFIG.firebase, 'bmk-lumba'), auth = app.auth(), db = app.firestore();
      if (window.BM_EMU) { auth.useEmulator('http://127.0.0.1:9099', { disableWarnings: true }); db.useEmulator('127.0.0.1', 8089); }
      await new Promise((ok) => { const off = auth.onAuthStateChanged(() => { off(); ok(); }); }); if (!auth.currentUser) { try { await auth.signInAnonymously(); } catch (e) { throw mati(e); } } return { auth, db, uid: auth.currentUser.uid }; })().catch((e) => { this._l = null; throw e; })); },
    // sekatan Blackgate oleh ibu bapa atau cikgu dalam MateMagik dihormati di sini juga
    bgBlock() { return this.admin ? '' : this.families.some((f) => f.noBlackgate) ? 'parent' : this.classes.some((c) => c.noBlackgate) ? 'teacher' : ''; },
    bgHostBlock() { const u = this.user && this.user.uid, x = (l) => l.some((g) => (g.noBgHost || []).includes(u)); return this.admin || !u ? '' : x(this.families) ? 'parent' : x(this.classes) ? 'teacher' : ''; },
    bgVia() { if (!this.user) return null; const u = this.user.uid, ok = (x) => x.premium && (x.students || []).includes(u) && !x.noBlackgate && !(x.noBgHost || []).includes(u), c = this.classes.find(ok), f = this.families.find(ok); return c ? { viaClass: c.id } : f ? { viaFam: f.id } : null; } });
  const tetamu = `${L('Pemain', 'Player')} ${10 + Math.floor(Math.random() * 90)}`;
  window.SyncDuel = { clean: BM.clean, tidy: BM.tidy, user: null, db: null, get acct() { return { name: this.nama || (Sync.acct && Sync.acct.name) || tetamu }; }, async init() { const l = await Sync.liveApp(); this.user = { uid: l.uid }; this.db = l.db; } };
  /* Ingatan hak akaun pada peranti ini (peranan, Premium, sekatan): menu terus dibuka sementara akaun disemak di belakang.
     Hanya untuk paparan. Permainan dicipta selepas semakan selesai (Sync.sah), dan firestore.rules tetap memutuskan. */
  const INGAT = 'bmk.main.' + (se ? se.uid : ''), kecil = (l, u) => l.map((x) => ({ id: x.id, premium: !!x.premium, noBlackgate: !!x.noBlackgate, noBgHost: (x.noBgHost || []).filter((i) => i === u), students: [u] }));
  const rupa = () => { const a = Sync.acct || {}, u = se.uid; return { acct: { role: a.role || '', plan: a.plan || '', planUntil: a.planUntil || null, tempUntil: a.tempUntil || 0, pilot: a.pilot === true }, premium: Sync.plan.premium, admin: Sync.admin, classes: kecil(Sync.classes, u), families: kecil(Sync.families, u) }; };
  /** Guna hak yang diingati. Memulangkan false jika tiada, atau jika Premium yang diingati sudah tamat. */
  const ingat = () => { const r = guest ? null : BM.jget(INGAT, null), a = r && r.acct; if (!a || (a.plan === 'premium' && a.planUntil && a.planUntil < Date.now())) return false; Object.assign(Sync, { acct: a, plan: { premium: r.premium }, admin: r.admin, classes: r.classes, families: r.families, user: { uid: se.uid } }); return true; };
  Sync.sah = async () => { await akaun(); if (!Sync.user) throw new Error(L('Sila log masuk semula.', 'Please log in again.')); if (!Sync.admin && Sync.acct.role !== 'teacher' && (Sync.bgBlock() || Sync.bgHostBlock())) { render(); throw new Error(L('Blackgate disekat untuk akaun ini.', 'Blackgate is blocked for this account.')); } };
  let akaunP = null; const akaun = () => (akaunP = akaunP || (async () => { if (guest) return; await F.init(); if (!F.user || F.user.uid !== se.uid) { Object.assign(Sync, { user: null, acct: null, plan: { premium: false }, admin: false }); BM.del(INGAT); return; } const u = F.user.uid, kini = Date.now();
    const q = (c) => F.db.collection(c).where('students', 'array-contains', u).get().then((r) => r.docs.map((x) => ({ id: x.id, ...BM.clean(x.data()) }))).catch(() => []); const [d, kelas, keluarga] = await Promise.all([F.u().get(), q('classes'), q('families')]), a = d.exists ? d.data() : {}; Sync.classes = kelas; Sync.families = keluarga;
    const premium = a.pilot === true || (a.tempUntil || 0) > kini || (a.plan === 'premium' && (a.planUntil == null || a.planUntil > kini)); // sama seperti premiumOf dalam firestore.rules
    if (!(premium && a.role === 'teacher')) Sync.admin = await F.db.collection('users').doc('bmk-semak-admin').get().then(() => true, () => false); // hanya admin boleh membaca dokumen akaun lain
    else Sync.admin = false;
    Sync.acct = a; Sync.plan = { premium: premium || Sync.admin }; Sync.user = F.user; BM.jset(INGAT, rupa()); })().catch((e) => { akaunP = null; throw mati(e); }));

  // ---------- paparan ----------
  let S = { p: kid ? { name: kid.name, tahun: BM.year(kid) } : null };
  const toast = (m) => { const t = $('#toast'); t.innerHTML = m; t.classList.add('show'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 2600); };
  function confetti() { if (matchMedia('(prefers-reduced-motion:reduce)').matches) return; const b = document.createElement('div'); b.className = 'confetti'; for (let i = 0; i < 28; i++) { const s = document.createElement('span'); s.textContent = '🎉⭐✨🌟🎊'.match(/./gu)[i % 5]; s.style.cssText = `left:${Math.random() * 100}vw;animation-delay:${Math.random() * 0.6}s;font-size:${18 + Math.random() * 18}px`; b.append(s); } document.body.append(b); setTimeout(() => b.remove(), 3200); }
  const shell = (x) => `<div class="tl-page"><a class="btn ghost sm" href="#/">← ${L('Kembali', 'Back')}</a>${x}</div>`, kotak = (h, t, b = '') => shell(`<div class="card tl-info"><h2>${h}</h2><p>${t}</p>${b}</div>`);
  const tunggu = () => `<div class="tl-page"><p class="tl-tunggu" role="status">${L('Memuatkan…', 'Loading…')}</p></div>`;
  let ralat = null, perlu = '';
  /** Jalankan kerja sekali, kemudian lukis semula. Memulangkan true apabila sudah siap. */
  const sudah = {}; const dulu = (k, kerja) => { if (sudah[k] === 1) return true; if (!sudah[k]) { sudah[k] = 2; ralat = null; kerja().then(() => { sudah[k] = 1; }, (e) => { sudah[k] = 3; ralat = e.message; }).then(() => render()); } return false; };
  /** Akaun untuk halaman cipta permainan: guna ingatan dahulu, dan lukis semula hanya jika semakan memberi jawapan lain. */
  const akaunCepat = (q) => { if (sudah.akaun) return sudah.akaun === 1 || (!!sudah.cepat && !q.get('pin')) || dulu('akaun', akaun); if (q.get('pin') || !ingat()) return dulu('akaun', akaun);
    const lama = JSON.stringify(rupa()); sudah.akaun = 2; sudah.cepat = 1; akaun().then(() => { sudah.akaun = 1; if (!Sync.user || JSON.stringify(rupa()) !== lama || !$('#lvSetup')) render(); }, () => { delete sudah.akaun; delete sudah.cepat; }); return true; };
  const soalan = (y) => dulu('t' + y, () => sedia(y).then(() => { if (!BANK[y]) throw new Error(L('Soalan tidak dapat dimuatkan. Semak internet dan cuba lagi.', 'The questions could not be loaded. Check the internet and try again.')); }));
  function html(parts, q) {
    const r = parts[0], y = Math.min(11, Math.max(1, +(q.get('t') || (r === 'live' && S.lvT) || (r === 'duel2' && S.rdT) || (S.p && S.p.tahun) || 4)));
    if (r === 'sertai') { if (!guest && !dulu('akaun', akaun)) return tunggu(); return window.LIVE.playerView(q); }
    if (r === 'duel') { location.replace('#/keluarga'); return tunggu(); } // pautan lama
    if (r === 'keluarga') return dulu('duel', () => window.SyncDuel.init()) ? window.KELUARGA.view(parts, q) : tunggu();
    if (r === 'duel2') return soalan(y) && dulu('duel', () => window.SyncDuel.init()) ? window.RDUEL.view(parts, q) : tunggu();
    if (r === 'live') {
      if (guest) return kotak(L('Log masuk dahulu', 'Log in first'), L('Cikgu perlu log masuk untuk mencipta permainan. Murid boleh terus masuk dengan PIN.', 'Teachers need to log in to create a game. Pupils can join with a PIN.'), `<div class="actions-row"><a class="btn primary" href="../index.html#masuk">${L('Log masuk', 'Log in')}</a><a class="btn" href="#/sertai">${L('Masuk dengan PIN', 'Join with a PIN')}</a></div>`);
      if (!akaunCepat(q)) return tunggu(); const bg = q.get('k') === 'blackgate', guru = Sync.admin || (Sync.acct && Sync.acct.role === 'teacher');
      if (bg && !guru && (Sync.bgBlock() || Sync.bgHostBlock())) return window.LIVE.blockedView(Sync.bgBlock() || Sync.bgHostBlock(), !Sync.bgBlock());
      if (!window.LIVE.canHost(q)) return bg ? kotak(L('Blackgate memerlukan Premium', 'Blackgate needs Premium'), L('Hanya seorang perlu ada Premium MateMagik untuk mencipta permainan. Pemain lain masuk percuma dengan PIN.', 'Only one person needs MateMagik Premium to create the game. Everyone else joins free with a PIN.'), `<a class="btn primary" href="#/sertai">${L('Masuk dengan PIN', 'Join with a PIN')}</a>`) : kotak(L('Kuiz kelas untuk Guru Premium', 'Class quizzes are for Premium Teachers'), L('Kuiz langsung dicipta oleh cikgu yang ada Premium MateMagik. Murid masuk percuma dengan PIN.', 'Live quizzes are created by teachers with MateMagik Premium. Pupils join free with a PIN.'), `<a class="btn primary" href="#/sertai">${L('Masuk dengan PIN', 'Join with a PIN')}</a>`);
      return q.get('pin') || bg || soalan(y) ? window.LIVE.hostView(q) : tunggu();
    }
    return null;
  }
  /** ke: lukis ke dalam elemen di luar skrin (draw() dalam live.js membandingkannya dengan skrin), atau terus ke #app. */
  function render(ke) {
    const el = ke || $('#app');
    const [p, qs] = location.hash.replace(/^#\/?/, '').split('?'), parts = p.split('/'); const x = html(parts, new URLSearchParams(qs || ''));
    if (x == null) { el.innerHTML = tunggu(); clearTimeout(perlu); perlu = setTimeout(() => location.replace(balik), 700); return; } // beri masa untuk menutup bilik
    clearTimeout(perlu); el.innerHTML = ralat && x === tunggu() ? kotak(L('Belum dapat dibuka', 'Could not open'), esc(ralat), `<button class="btn primary" onclick="location.reload()">${L('Cuba lagi', 'Try again')}</button>`) : x;
  }
  window.MM = { S, esc, toast, shell, confetti, render, tunggu, genOne, unitOf, topik, sedia, tahun, math: (x) => x, tahunOpt: (t) => TAHUN.map((y) => `<option value="${y}" ${y === t ? 'selected' : ''}>${tahun(y)}</option>`).join(''), save: () => { if (kid) { BM.markDay(se.uid, kid.id, 'main'); if (!guest) F.init().then(() => F.user && F.user.uid === se.uid && F.push(se.uid, kid.id, '_laman', true)).catch(() => {}); } } };

  // ---------- bunyi ----------
  let ac = null; const nada = (l) => { if (kid && !BM.tetapan(se.uid, kid).b) return; try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); l.forEach(([f, at, d, v = 0.12]) => { const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + at; o.type = 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.001, t + d); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + d); }); } catch (e) { /* tiada bunyi */ } };
  window.SFX = { correct: () => nada([[660, 0, 0.12], [880, 0.1, 0.2]]), wrong: () => nada([[220, 0, 0.18], [165, 0.14, 0.25]]), win: () => nada([[523, 0, 0.15], [659, 0.13, 0.15], [784, 0.26, 0.15], [1047, 0.39, 0.35]]), tick: () => nada([[740, 0, 0.08, 0.08]]), pop: () => nada([[520, 0, 0.09]]) };

  window.BM_LANGSUNG = () => { document.title = `${L('Main bersama', 'Play together')} · ${window.BM_CONFIG.name}`; addEventListener('hashchange', () => { ralat = null; for (const k in sudah) if (sudah[k] === 3) delete sudah[k]; render(); }); render(); };
})();
