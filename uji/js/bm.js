/* Teras BelajarMagik: sesi, murid, storan setiap murid, dan penyegerakan awan. Dipakai oleh laman utama dan oleh setiap app (melalui bridge.js).
   Storan peranti:
     bmk.sesi                       { uid, email, role, name, kid }   uid = 'tetamu' untuk tetamu
     bmk.murid.<uid>                [ { id, name, y, ys, mm, m2, groups, at } ]
     bmk.d.<uid>.<murid>.<app>|<k>  data asal app itu, tidak diubah
     bmk.m.<uid>.<murid>.<app>      { dirty, rat }   rat = masa salinan awan yang terakhir digabungkan
   Awan: users/{uid}/belajar/murid_<id> dan users/{uid}/belajar/data_<id>_<app>. Rekod MateMagik dibaca sahaja. */
(function () {
  const C = window.BM_CONFIG, A = window.BM_APPS, LS = window.localStorage, P = Storage.prototype;
  const raw = { get: P.getItem, set: P.setItem, del: P.removeItem }; // asal, sebelum bridge menukarnya
  const get = (k) => { try { return raw.get.call(LS, k); } catch (e) { return null; } };
  const set = (k, v) => { try { raw.set.call(LS, k, v); return true; } catch (e) { return false; } };
  const del = (k) => { try { raw.del.call(LS, k); } catch (e) { /* */ } };
  const jget = (k, d) => { try { const v = JSON.parse(get(k)); return v == null ? d : v; } catch (e) { return d; } };
  const jset = (k, v) => set(k, JSON.stringify(v));
  const keys = (pre) => { const o = []; for (let i = 0; i < LS.length; i++) { const k = LS.key(i); if (k.startsWith(pre)) o.push(k); } return o; };
  const isObj = (x) => x && typeof x === 'object' && !Array.isArray(x);
  const day = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

  /* Gabung dua salinan supaya kemajuan tidak pernah hilang: nombor ambil yang lebih besar, senarai disatukan, teks ikut salinan `a`. */
  function merge(a, b) {
    if (a == null) return b; if (b == null) return a;
    if (typeof a === 'number' && typeof b === 'number') return Math.max(a, b);
    if (Array.isArray(a) && Array.isArray(b)) {
      if (a.length === b.length && a.length < 4 && [...a, ...b].every((x) => typeof x === 'number')) return a.map((x, i) => Math.max(x, b[i]));
      const seen = new Set(a.map((x) => JSON.stringify(x))); return [...a, ...b.filter((x) => !seen.has(JSON.stringify(x)))].slice(0, 200);
    }
    if (isObj(a) && isObj(b)) { const o = { ...a }; for (const k of Object.keys(b)) o[k] = merge(a[k], b[k]); return o; }
    return a;
  }
  /* Pelan 10 minit (js/harian.js): jika dua peranti membuat pelan berlainan pada hari yang sama, pelan yang lebih banyak dijawab dipakai. */
  const pelan = (a, b, o) => { const n = (x) => Object.keys((x && x.j) || {}).length; Object.keys(b).forEach((d) => { if (a[d] && n(b[d]) > n(a[d])) o[d] = { ...o[d], q: b[d].q, s: b[d].s }; }); return o; };
  const mergeRaw = (a, b, k) => { if (a == null) return b; if (b == null || a === b) return a; try { const x = JSON.parse(a), y = JSON.parse(b), o = merge(x, y); return JSON.stringify(k === 'pelan' ? pelan(x, y, o) : o); } catch (e) { return a; } };

  // ---------- sesi dan murid ----------
  const BM = { raw, get, set, del, jget, jset, day, merge, mergeRaw, GUEST: 'tetamu' };
  BM.sesi = () => jget('bmu.sesi', null);
  BM.setSesi = (x) => (x ? jset('bmu.sesi', x) : del('bmu.sesi'));
  BM.kids = (uid) => jget('bmu.murid.' + uid, []);
  BM.setKids = (uid, l) => jset('bmu.murid.' + uid, l);
  BM.kid = () => { const s = BM.sesi(); return s ? BM.kids(s.uid).find((k) => k.id === s.kid) || null : null; };
  /** Tahun persekolahan sekarang: 1–6 = Tahun, 7–11 = Tingkatan 1–5. Naik sendiri setiap tahun baharu. */
  BM.year = (k) => Math.min(11, Math.max(1, (+k.y || 1) + Math.max(0, new Date().getFullYear() - (+k.ys || new Date().getFullYear()))));
  BM.newId = () => 'm' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  const base = (uid, kid, app) => `bmu.d.${uid}.${kid}.${app}|`, mkey = (uid, kid, app) => `bmu.m.${uid}.${kid}.${app}`;
  BM.base = base;
  BM.g = (uid, kid, app) => (k) => get(base(uid, kid, app) + k);
  BM.s = (uid, kid, app) => (k, v) => set(base(uid, kid, app) + k, v);
  BM.dirty = (uid, kid, app) => { const m = jget(mkey(uid, kid, app), {}); if (!m.dirty) jset(mkey(uid, kid, app), { ...m, dirty: 1 }); };
  BM.dump = (uid, kid, app) => { const b = base(uid, kid, app), o = {}; keys(b).forEach((k) => { o[k.slice(b.length)] = get(k); }); return o; };
  BM.load = (uid, kid, app, o) => { const b = base(uid, kid, app); return Object.entries(o).every(([k, v]) => set(b + k, v)); };
  BM.appsOf = (uid, kid) => { const b = `bmu.d.${uid}.${kid}.`; return [...new Set(keys(b).map((k) => k.slice(b.length).split('|')[0]))]; };
  BM.wipeKid = (uid, kid) => { [...keys(`bmu.d.${uid}.${kid}.`), ...keys(`bmu.m.${uid}.${kid}.`)].forEach(del); };
  BM.wipeUser = (uid) => { [...keys(`bmu.d.${uid}.`), ...keys(`bmu.m.${uid}.`), ...keys(`bmu.mate.${uid}.`), ...keys(`bmu.jumlah.${uid}.`), ...keys(`bmu.pk.${uid}.`), ...keys(`bmu.pkx.${uid}.`), 'bmu.pkl.' + uid, 'bmu.main.' + uid, 'bmu.murid.' + uid].forEach(del); };
  /** Salin semua kemajuan tetamu kepada murid akaun (digabungkan, tidak menggantikan). */
  BM.move = (u1, k1, u2, k2) => { BM.appsOf(u1, k1).forEach((a) => { const x = BM.dump(u1, k1, a), y = BM.dump(u2, k2, a), o = { ...x }; Object.keys(y).forEach((k) => { o[k] = BM.mergeRaw(y[k], x[k], k); }); BM.load(u2, k2, a, o); BM.dirty(u2, k2, a); }); };

  // ---------- tetapan bersama (halaman Profil dan Tetapan) ----------
  /* Disimpan pada rekod murid: set = { b: bunyi kesan, m: muzik permainan, s: mod senyap Muzik }. Bahasa dan Mod Lancar mengikut peranti (bmk.sesi.lang, bmk.ringan). */
  BM.ubahKid = (uid, id, f) => { const l = BM.kids(uid), i = l.findIndex((k) => k.id === id); if (i < 0) return null; l[i] = { ...l[i], ...f, at: Date.now() }; BM.setKids(uid, l); if (uid !== BM.GUEST) F.init().then(() => F.user && F.user.uid === uid && F.saveKid(l[i])).catch(() => {}); return l[i]; };
  BM.tetapan = (uid, k) => { if (k.set) return { b: true, m: true, s: false, ...k.set }; // belum pernah disimpan: ambil daripada app lama. Bunyi dimatikan hanya jika semua app yang ada pilihan memilih "mati"
    const all = BM.appsOf(uid, k.id).map((a) => A.bunyi(a) && jget(base(uid, k.id, a) + A.bunyi(a), null)).filter(Boolean), off = (f) => all.length > 0 && all.every((x) => x[f] === false);
    return { b: !off('enabled'), m: !off('music'), s: ['mz', 'z2'].some((a) => (jget(base(uid, k.id, a) + A.SIMPAN[a].key, null) || {}).senyap === true) }; };
  BM.ringan = () => { const v = get('bmu.ringan'), k = v == null && BM.kid(); return v != null ? v === '1' : k ? get(base(BM.sesi().uid, k.id, 'mm') + 'mm_lite') === '1' : false; };
  BM.bahasa = (l) => { const s = BM.sesi(); l = l === 'en' ? 'en' : 'ms'; if (s && s.lang !== l) BM.setSesi({ ...s, lang: l }); const p = jget('bmu.laman', {}); if (p.lang !== l) jset('bmu.laman', { ...p, lang: l }); };
  /** Tulis tetapan bersama ke storan satu app sebelum app itu dibuka. */
  BM.guna = (uid, k, app, lang) => { const b = base(uid, k.id, app), t = BM.tetapan(uid, k), a = A.SIMPAN[app] || A.MATE[app], s = A.bunyi(app); if (s) jset(b + s, { enabled: t.b, music: t.m }); if (a.langKey) set(b + a.langKey, lang);
    if (app === 'mm' && get('bmu.ringan') != null) set(b + 'mm_lite', get('bmu.ringan')); const ubah = app === 'am' ? { lang } : app === 'mz' || app === 'z2' ? { senyap: t.s } : null, p = ubah && jget(b + a.key, null); if (p) jset(b + a.key, { ...p, ...ubah }); };
  /** Padam kemajuan satu subjek. Album, haiwan dan syiling (_laman) tidak disentuh. */
  BM.padamApp = (uid, kid, app) => { keys(base(uid, kid, app)).forEach(del); BM.dirty(uid, kid, app); };

  // ---------- kemajuan ----------
  const T = () => window.BM_TOPIK || {};
  /* Tajuk topik subjek satu bahasa sama dalam kedua-dua bahasa laman. Tajuk asal disimpan dalam `cari` supaya carian Snowy masih menjumpainya. */
  for (const a in A.SATU_BAHASA) for (const t of Object.values(T()[a] || {})) if (t[0] !== t[1]) { t.cari = `${t[0]} ${t[1]}`; if (A.SATU_BAHASA[a] === 'en') t[0] = t[1]; else t[1] = t[0]; }
  const inYear = (app, k, y) => { const t = (T()[app] || {})[k], lv = t && t[2]; if (!t) return false; if (!lv) return true; const s = A.SUBJEK[app], v = Math.min(s[7], Math.max(s[6], y)); return lv === (v > 6 ? v - 6 : v); };
  /** { p: % tahun ini, n: soalan dijawab, t: { topik: skor% } } */
  BM.sum = (app, r, y) => { const all = Object.keys(T()[app] || {}).filter((k) => inYear(app, k, y)); let n = 0; const t = {};
    Object.entries((r && r.t) || {}).forEach(([k, [q, c, b]]) => { n += q; if (q >= 5 && (T()[app] || {})[k]) t[k] = Math.min(100, Math.round((c / q) * 100)); });
    return { p: all.length ? Math.min(100, Math.round(all.reduce((a, k) => a + Math.min(100, (((r && r.t) || {})[k] || [0, 0, 0])[2]), 0) / all.length)) : 0, n, t }; };
  BM.progress = (uid, kid) => { const o = {}, y = BM.year(kid); BM.appsOf(uid, kid.id).forEach((a) => { if (!A.SIMPAN[a]) return; const r = A.read(a, BM.g(uid, kid.id, a)); if (r) o[a] = BM.sum(a, r, y); });
    const m = jget(`bmu.mate.${uid}.${kid.id}`, null); if (m) Object.keys(m).forEach((a) => { o[a] = BM.sum(a, m[a], y); }); return o; };
  BM.weak = (pr, n = 3) => Object.entries(pr).flatMap(([a, x]) => Object.entries(x.t).filter(([k, s]) => s < 70 && (T()[a] || {})[k]).map(([k, s]) => ({ a, k, s }))).sort((x, y) => x.s - y.s).slice(0, n);
  /** Hari belajar: { '2026-12-23': { bm: 1 } }, disimpan sebagai app '_laman'. */
  BM.days = (uid, kid) => jget(base(uid, kid, '_laman') + 'hari', {});
  BM.markDay = (uid, kid, app) => { const d = BM.days(uid, kid), t = day(); if (d[t] && d[t][app]) return; d[t] = { ...d[t], [app]: 1 }; Object.keys(d).sort().slice(0, -120).forEach((k) => delete d[k]); jset(base(uid, kid, '_laman') + 'hari', d); if (BM.beza(d) >= BM.BEZA) { const b = base(uid, kid, '_laman') + 'bonus'; jset(b, { ...jget(b, {}), [t]: 1 }); } BM.dirty(uid, kid, '_laman'); };
  /** Bonus pelbagai subjek: 20 mata bagi setiap hari murid belajar sekurang-kurangnya 3 subjek berbeza. Tarikhnya disimpan dalam '_laman' (bonus). */
  BM.BEZA = 3; BM.beza = (d) => Object.keys(d[day()] || {}).filter((a) => A.SUBJEK[a]).length;
  BM.streak = (d) => { const x = new Date(); let n = 0; if (!d[day(x)]) x.setDate(x.getDate() - 1); while (d[day(x)]) { n++; x.setDate(x.getDate() - 1); } return n; };

  /** Hari belajar bersama hari berturut-turut MateMagik (dibaca sahaja, tidak disimpan semula). */
  BM.hari = (uid, kid) => { const d = { ...BM.days(uid, kid) }, m = jget(`bmu.mate.${uid}.${kid}`, null) || {};
    ['mm', 'm2'].forEach((a) => { const s = (m[a] || {}).st, p = s && /^(\d{4})-(\d\d?)-(\d\d?)$/.exec(s.last); if (p) for (let i = 0; i < Math.min(+s.count || 0, 1000); i++) { const t = day(new Date(+p[1], +p[2] - 1, +p[3] - i)); d[t] = { ...d[t], [a]: 1 }; } }); return d; };
  /** Jumlah yang sama di semua tempat: xp = mata semua subjek, MateMagik dan permainan; lv = tahap; n = hari berturut-turut.
      Salinan kecil (bmk.jumlah) dibaca oleh bar atas dalam MateMagik. */
  BM.total = (uid, kid) => { const m = jget(`bmu.mate.${uid}.${kid}`, null) || {}, h = jget(base(uid, kid, '_laman') + 'haiwan', null) || {}, sum = (x) => Object.values(x || {}).reduce((a, b) => a + (+b || 0), 0), mx = (+(m.mm || {}).xp || 0) + (+(m.m2 || {}).xp || 0);
    const xp = BM.appsOf(uid, kid).reduce((n, a) => { const r = A.SIMPAN[a] && A.read(a, BM.g(uid, kid, a)); return n + (r ? +r.xp || Object.values(r.t).reduce((p, x) => p + (+x[0] || 0), 0) : 0); }, 0) + mx + (sum(h.lv) + sum(h.kk)) * 10 + ['bonus', 'harian'].reduce((n, x) => n + Object.keys(jget(base(uid, kid, '_laman') + x, {})).length * 20, 0); // app tanpa XP: bilangan soalan
    const o = { xp, lv: Math.floor(Math.sqrt(xp / 50)) + 1, n: BM.streak(BM.hari(uid, kid)) }, k = `bmu.jumlah.${uid}.${kid}`, v = JSON.stringify({ xp: o.xp, n: o.n }); if (get(k) !== v) BM.set(k, v); return o; };

  // ---------- Firebase ----------
  const L = (a, b) => (document.documentElement.lang === 'en' ? b : a);
  const ERR = { 'auth/invalid-email': ['E-mel tidak sah.', 'That email is not valid.'], 'auth/user-not-found': ['Akaun tidak dijumpai. Sila daftar dahulu.', 'No account found. Please sign up first.'],
    'auth/wrong-password': ['Kata laluan salah.', 'Wrong password.'], 'auth/invalid-credential': ['E-mel, ID atau kata laluan salah.', 'Wrong email, ID or password.'], 'auth/invalid-login-credentials': ['E-mel, ID atau kata laluan salah.', 'Wrong email, ID or password.'],
    'auth/email-already-in-use': ['E-mel ini sudah ada akaun, mungkin daripada MateMagik. Log masuk dengan kata laluan yang sama.', 'This email already has an account, maybe from MateMagik. Log in with the same password.'],
    'auth/weak-password': ['Kata laluan mesti sekurang-kurangnya 8 aksara.', 'The password needs at least 8 characters.'], 'auth/too-many-requests': ['Terlalu banyak cubaan. Cuba lagi sebentar.', 'Too many tries. Please try again shortly.'],
    'auth/network-request-failed': ['Tiada sambungan internet.', 'No internet connection.'], unavailable: ['Tiada sambungan internet.', 'No internet connection.'],
    'permission-denied': ['Simpanan akaun belum dibuka untuk laman ini. Kemajuan selamat pada peranti ini.', 'Account saving is not switched on for this website yet. Progress is safe on this device.'] };
  const nice = (e) => { const m = ERR[e && e.code]; const x = new Error(m ? L(m[0], m[1]) : (e && e.message) || String(e)); x.code = e && e.code; return x; };
  const here = document.currentScript.src.replace(/js\/bm\.js.*$/, '');
  BM.root = here;
  const script = (src) => new Promise((ok, no) => { const s = document.createElement('script'); s.src = here + src; s.async = false; s.onload = ok; s.onerror = () => no(new Error(L('Tiada sambungan internet.', 'No internet connection.'))); document.head.appendChild(s); });
  let up = null; const F = { user: null };
  F.nice = nice;
  F.init = () => (up = up || (async () => {
    await Promise.all(['app', 'auth', 'firestore'].map((x) => script(`lib/firebase-${x}-compat.js`))); // muat turun serentak, dijalankan mengikut turutan
    const fa = firebase.initializeApp(C.firebase, 'bmuji'); F.auth = fa.auth(); F.db = fa.firestore();
    if (window.BM_EMU) { F.auth.useEmulator('http://127.0.0.1:9099', { disableWarnings: true }); F.db.useEmulator('127.0.0.1', 8089); } // ujian tempatan sahaja
    await new Promise((ok) => { const off = F.auth.onAuthStateChanged((u) => { F.user = u; off(); ok(); }); });
    F.auth.onAuthStateChanged((u) => { F.user = u; });
  })().catch((e) => { up = null; throw e; }));
  const ID_DOMAIN = '@murid.matemagik.app'; // ID murid MateMagik ("aiman.t3") boleh log masuk di sini juga
  F.toLogin = (s) => { s = String(s || '').trim().toLowerCase(); return s.includes('@') ? s : s.replace(/\s+/g, '') + ID_DOMAIN; };
  F.shown = (em) => (em || '').replace(ID_DOMAIN, '');
  // teks dan soalan daripada rekod akaun lain dikemaskan sebelum dipaparkan (sama seperti Sync.clean dan Sync.tidy dalam MateMagik)
  const SWAP = { '<': '‹', '>': '›', '"': '”' };
  const clean = (v) => (typeof v === 'string' ? v.replace(/[<>"]/g, (c) => SWAP[c]) : Array.isArray(v) ? v.map(clean) : v && Object.getPrototypeOf(v) === Object.prototype ? Object.fromEntries(Object.entries(v).map(([k, x]) => [clean(k), clean(x)])) : v);
  const safeHtml = (h) => {
    const t = document.createElement('template'); t.innerHTML = h;
    t.content.querySelectorAll('script,style,iframe,object,embed,link,meta,base,form,template,animate,set,animateMotion,animateTransform,noscript,noembed,noframes,xmp,plaintext,textarea,title,input,button,select,video,audio,annotation-xml,foreignObject').forEach((e) => e.remove());
    t.content.querySelectorAll('*').forEach((e) => [...e.attributes].forEach((a) => { const v = a.value.replace(/\s+/g, '').toLowerCase(); if (/^on/i.test(a.name) || a.name === 'srcdoc' || (/^(href|src|xlink:href|action|formaction)$/i.test(a.name) && !/^(#|data:image\/)/.test(v)) || (a.name === 'style' && /url\(|position:(fixed|sticky|absolute)|expression|@import|\\/.test(v))) e.removeAttribute(a.name); else if (/[<>]/.test(a.value)) a.value = a.value.replace(/[<>]/g, (c) => SWAP[c]); }));
    return t.innerHTML;
  };
  const tidy = (v) => (typeof v === 'string' ? (v.includes('<') ? safeHtml(v) : v) : Array.isArray(v) ? v.map(tidy) : v && Object.getPrototypeOf(v) === Object.prototype ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, tidy(x)])) : v);
  BM.clean = clean; BM.tidy = tidy;
  F.u = () => F.db.collection('users').doc(F.user.uid);
  F.col = () => F.u().collection('belajar');
  F.signIn = async (em, pw) => { await F.init(); try { F.user = (await F.auth.signInWithEmailAndPassword(F.toLogin(em), pw)).user; } catch (e) { throw nice(e); } return F.user; };
  // choosing a password for a new account (same rule as MateMagik); old passwords still log in
  const PW_COMMON = new Set('password pass passw passwd passcode katalaluan kata laluan rahsia rahasia qwerty qwertyuiop qwert qwer asdf asdfgh asdfghjkl zxcvbnm zxcv abc abcd abcde abcdef abcdefg abcdefgh test tes testing ujian contoh admin administrator welcome letmein login masuk user hello iloveyou love sayang sayangku sayangkamu cinta cintaku malaysia malaysiaku kualalumpur matemagik mate magik magic belajar belajarmagik matematik math maths murid pelajar student cikgu guru teacher sekolah school anak ibu ayah mama papa mak abah allah bismillah alhamdulillah princess football superman batman minecraft roblox pokemon naruto google facebook kucing bluecat kucingbiru'.split(' '));
  F.pwCheck = (pw, ...who) => {
    pw = String(pw || '');
    if (pw.length < 8) return L('Kata laluan mesti sekurang-kurangnya 8 aksara.', 'The password must be at least 8 characters.');
    if (/^[^\p{L}]+$/u.test(pw)) return L('Jangan guna nombor sahaja. Tambah perkataan, contohnya kucingbiru472.', 'Do not use numbers only. Add words, for example bluecat472.');
    const letters = (x) => String(x || '').toLowerCase().split('@')[0].replace(/^[^\p{L}]+|[^\p{L}]+$/gu, '').replace(/[@4]/g, 'a').replace(/0/g, 'o').replace(/3/g, 'e').replace(/[1!]/g, 'i').replace(/[$5]/g, 's').replace(/[^\p{L}]/gu, '');
    let t = letters(pw.replace(/@/g, 'a')).replace(/^(.+?)\1+$/u, '$1');
    who.flatMap((w) => [letters(w), ...String(w || '').toLowerCase().split('@')[0].split(/[^\p{L}]+/u)]).filter((w) => w.length > 2).sort((a, b) => b.length - a.length).forEach((w) => { t = t.split(w).join(''); });
    if (t.length < 3 || PW_COMMON.has(t)) return L('Kata laluan ini mudah diteka. Guna dua perkataan dan nombor, contohnya kucingbiru472.', 'This password is easy to guess. Use two words and a number, for example bluecat472.');
    return '';
  };
  F.signUp = async (em, pw) => { const bad = F.pwCheck(pw, em); if (bad) throw new Error(bad); await F.init(); try { F.user = (await F.auth.createUserWithEmailAndPassword(em.trim(), pw)).user; } catch (e) { throw nice(e); } return F.user; };
  F.reset = async (em) => { await F.init(); F.auth.languageCode = L('ms', 'en'); try { await F.auth.sendPasswordResetEmail(em.trim()); } catch (e) { throw nice(e); } };
  F.signOut = async () => { try { await F.init(); await F.auth.signOut(); } catch (e) { /* luar talian */ } F.user = null; };

  /** Dokumen akaun yang dikongsi dengan MateMagik. Dicipta sekali sahaja; dokumen yang sudah ada tidak diubah. */
  F.account = async (info) => { const ref = F.u(), email = (F.user.email || '').toLowerCase(), pend = 'bmu.daftar.' + email; if (info) jset(pend, info); else info = jget(pend, null);
    try { const d = await ref.get(); if (d.exists) { del(pend); return d.data(); }
      const x = { email, role: (info && info.role) || 'parent', name: (info && info.name) || '', school: '', ...(info && info.ptype ? { ptype: info.ptype } : {}), profiles: [], apps: ['belajar'], plan: 'free', planUntil: null, pilot: false, createdAt: Date.now(), consentAt: info ? Date.now() : null };
      await ref.set(x); del(pend); await F.db.collection('emails').doc(email).set({ uid: F.user.uid, role: x.role, name: x.name }).catch(() => {}); return x;
    } catch (e) { throw nice(e); } };

  // ---------- segerak ----------
  F.pullKids = async (uid) => { const q = await F.col().where('jenis', '==', 'murid').get(), cloud = q.docs.map((d) => d.data()), local = BM.kids(uid), out = [];
    for (const c of cloud) { const l = local.find((k) => k.id === c.id); if (c.padam) { if (l) BM.wipeKid(uid, c.id); continue; } const { jenis, ...k } = c; out.push(l && (l.at || 0) > (k.at || 0) ? l : k); }
    for (const l of local) if (!cloud.some((c) => c.id === l.id)) { out.push(l); }
    BM.setKids(uid, out); for (const k of out) { const c = cloud.find((x) => x.id === k.id); if (!c || (c.at || 0) < (k.at || 0)) await F.saveKid(k); } return out; };
  F.saveKid = (k) => F.col().doc('murid_' + k.id).set({ ...JSON.parse(JSON.stringify(k)), jenis: 'murid' });
  F.dropKid = async (k) => { const q = await F.col().where('murid', '==', k.id).get(); await Promise.all(q.docs.map((d) => d.ref.delete())); await F.col().doc('murid_' + k.id).set({ id: k.id, jenis: 'murid', padam: true, at: Date.now() }); };
  const docId = (kid, app) => `data_${kid}_${app}`;
  /** Hantar satu app ke awan. Jika peranti lain sudah menyimpan versi lain, kedua-duanya digabungkan dalam satu transaksi.
      live = app sedang dibuka: jangan ubah storan di bawahnya; gabungan ditulis ke peranti apabila kembali ke laman utama. */
  F.push = async (uid, kid, app, live) => { const mk = mkey(uid, kid, app), before = JSON.stringify(BM.dump(uid, kid, app)), m = jget(mk, {}), ref = F.col().doc(docId(kid, app)); let out, mixed = false; const at = Date.now();
    await F.db.runTransaction(async (tx) => { const d = await tx.get(ref), c = d.exists ? d.data() : null; out = JSON.parse(before); mixed = false;
      if (c && c.at !== m.rat) { mixed = true; const r = JSON.parse(c.data); Object.keys(r).forEach((k) => { out[k] = BM.mergeRaw(out[k], r[k], k); }); }
      tx.set(ref, { jenis: 'data', murid: kid, app, at, data: JSON.stringify(out) }); });
    const same = JSON.stringify(BM.dump(uid, kid, app)) === before;
    if (mixed && !live && same) BM.load(uid, kid, app, out);
    if (!mixed || (!live && same)) jset(mk, { rat: at, ...(same ? {} : { dirty: 1 }) }); };
  /** Segerak semua murid akaun ini (laman utama). */
  F.syncAll = async (uid) => { const q = await F.col().where('jenis', '==', 'data').get(), kids = BM.kids(uid), seen = {};
    for (const d of q.docs) { const c = d.data(); if (!kids.some((k) => k.id === c.murid)) continue; seen[c.murid + '|' + c.app] = 1; const mk = mkey(uid, c.murid, c.app), m = jget(mk, {});
      if (m.dirty) await F.push(uid, c.murid, c.app); else if (c.at !== m.rat) { if (c.data === '{}') keys(base(uid, c.murid, c.app)).forEach(del); /* kemajuan subjek ini dipadam pada peranti lain */ if (BM.load(uid, c.murid, c.app, JSON.parse(c.data))) jset(mk, { rat: c.at }); } }
    for (const k of kids) for (const a of BM.appsOf(uid, k.id)) if (!seen[k.id + '|' + a]) await F.push(uid, k.id, a); };

  /** Padam semua data laman ini. Log masuk itu sendiri dipadam hanya jika ia tidak pernah digunakan untuk MateMagik. */
  F.wipe = async (pw, kids) => { await F.init(); await F.user.reauthenticateWithCredential(firebase.auth.EmailAuthProvider.credential(F.user.email, pw));
    for (const k of kids) for (const g of k.groups || []) await F.leave(g.gid, k.id);
    const g = await F.group(); if (g) { for (const m of await F.members()) await F.kick(m.mid); await F.db.collection('bmCodes').doc(g.code).delete(); await G(F.user.uid).delete(); }
    const q = await F.col().get(); await Promise.all(q.docs.map((d) => d.ref.delete()));
    const d = await F.u().get(), a = d.exists ? d.data() : {}; if (Array.isArray(a.apps) && a.apps.length === 1 && a.apps[0] === 'belajar') { await F.db.collection('emails').doc(F.user.email.toLowerCase()).delete().catch(() => {}); await F.u().delete(); await F.user.delete(); }
    await F.signOut(); };

  // ---------- MateMagik: senarai profil dalam akaun ini (null = gagal dibaca). Penyegerakan ada dalam js/mate.js ----------
  F.mate = async () => { const one = async (c) => { try { return (await F.u().collection(c).get()).docs.map((d) => d.data().profile).filter((p) => p && p.id); } catch (e) { return null; } }, anak = (l) => l && l.filter((p) => p.kind !== 'parent'), dewasa = (l) => (l || []).filter((p) => p.kind === 'parent');
    const [r, m] = await Promise.all([one('profiles'), one('menengah')]); return { r: anak(r), m: anak(m), ibR: dewasa(r), ibM: dewasa(m) }; }; // ib = profil Ayah dan Ibu: hanya untuk kemajuan permainan
  F.mateYear = (p) => (p.form ? +p.form + 6 : p.tahunAuto !== false && p.dob ? Math.min(11, Math.max(1, new Date().getFullYear() - +String(p.dob).slice(0, 4) - 6)) : +p.tahun || 1);

  // ---------- kelas guru dan kod keluarga ----------
  const G = (id) => F.db.collection('bmGroups').doc(id);
  const ABC = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  F.group = async () => { try { const d = await G(F.user.uid).get(); return d.exists ? d.data() : null; } catch (e) { throw nice(e); } };
  F.makeGroup = async (kind, name, by) => { const code = Array.from(crypto.getRandomValues(new Uint8Array(6)), (n) => ABC[n % ABC.length]).join(''), g = { owner: F.user.uid, kind, name, by, code, at: Date.now() };
    try { const b = F.db.batch(); b.set(G(g.owner), g); b.set(F.db.collection('bmCodes').doc(code), { gid: g.owner, kind, name, by }); await b.commit(); return g; } catch (e) { throw nice(e); } };
  F.members = async () => { try { return (await G(F.user.uid).collection('members').get()).docs.map((d) => ({ ...d.data(), mid: d.id })); } catch (e) { throw nice(e); } };
  F.approve = (mid, tugas) => G(F.user.uid).collection('members').doc(mid).update({ ok: true, ...((tugas || []).length ? { tugas } : {}) }).catch((e) => { throw nice(e); });
  F.kick = (mid) => G(F.user.uid).collection('members').doc(mid).delete().catch((e) => { throw nice(e); });
  F.findCode = async (code) => { code = code.trim().toUpperCase(); if (!/^[A-Z0-9]{6}$/.test(code)) return null; try { const d = await F.db.collection('bmCodes').doc(code).get(); return d.exists ? { ...d.data(), code } : null; } catch (e) { throw nice(e); } };
  const mdoc = (gid, kid) => G(gid).collection('members').doc(F.user.uid + '_' + kid);
  /** Tujuh hari terakhir satu app: { h: { tarikh: saat }, t: { topik: [soalan, betul] } }. Dibaca oleh ringkasan mingguan (js/ulang.js). */
  const minggu = (uid, kid, a) => { const had = new Date(), o = { h: {}, t: {} }; had.setDate(had.getDate() - 6); const awal = day(had), L7 = (n) => Object.entries(jget(base(uid, kid, '_laman') + n, {})).filter(([d]) => d >= awal);
    L7('masa').forEach(([d, x]) => Object.entries(x).forEach(([i, s]) => { if (i.split('|')[1] === a) o.h[d] = (o.h[d] || 0) + s; }));
    L7('kerja').forEach(([d, x]) => Object.entries(x).forEach(([i, e]) => { const [, app, t] = i.split('|'); if (app !== a) return; o.h[d] = o.h[d] || 0; const r = (o.t[t] = o.t[t] || [0, 0]); r[0] += e.n; r[1] += e.c; })); return Object.keys(o.h).length ? o : null; };
  const card = (uid, k) => { const pr = BM.progress(uid, k), apps = {}; Object.keys(A.SUBJEK).forEach((a) => { const w = minggu(uid, k.id, a), x = pr[a] || (w && { p: 0, n: 0, t: {} }); if (x && (x.n || w)) apps[a] = { ...x, ...(w ? { w } : {}) }; });
    const had = new Date(); had.setDate(had.getDate() - 6); const h = Object.keys(jget(base(uid, k.id, '_laman') + 'harian', {})).filter((d) => d >= day(had)); if (h.length) apps._pelan = { h: Object.fromEntries(h.map((d) => [d, 1])) }; // hari pelan 10 minit disiapkan
    return { name: k.name, y: BM.year(k), apps, streak: BM.streak(BM.hari(uid, k.id)), at: Date.now() }; };
  BM.kad = card;
  F.join = async (uid, k, g) => { try { await mdoc(g.gid, k.id).set({ uid: F.user.uid, cid: k.id, code: g.code, ok: false, ...card(uid, k) }); } catch (e) { throw nice(e); } };
  F.leave = (gid, kid) => mdoc(gid, kid).delete().catch(() => {});
  /** Hantar ringkasan kepada kelas/keluarga yang murid ini sertai. Pulangkan kumpulan yang masih ada. */
  F.share = async (uid, k) => { const keep = []; for (const g of k.groups || []) { try { await mdoc(g.gid, k.id).update(card(uid, k)); keep.push(g); } catch (e) { if (e.code !== 'not-found') keep.push(g); } } return keep; };
  /* Tugasan: senarai disimpan pada kumpulan dan disalin ke rekod setiap murid yang diterima. Murid hanya membaca rekod sendiri dan menulis `hasil`. */
  F.setTugas = async (list, mids) => { try { const b = F.db.batch(), g = G(F.user.uid); b.update(g, { tugas: list }); mids.forEach((m) => b.update(g.collection('members').doc(m), { tugas: list })); await b.commit(); } catch (e) { throw nice(e); } };
  F.tugas = async (k) => { const out = []; for (const g of k.groups || []) { try { const d = await mdoc(g.gid, k.id).get(), x = d.exists ? d.data() : {}; if (x.ok) (x.tugas || []).forEach((t) => out.push({ ...t, gid: g.gid, dari: g.by, r: (x.hasil || {})[t.id] })); } catch (e) { /* luar talian */ } } return out; };
  /* Jemputan Duel Keluarga. Anak yang memakai akaun ibu bapa menerimanya melalui belajar/duel_<murid>; anak yang ada akaun sendiri melalui rekod keluarganya:
     hanya ibu atau bapa yang memiliki keluarga itu boleh menulis senarai `tugas`, jadi jemputan diletakkan di situ sebagai { id: 'duel', ... } dan peraturan tidak berubah. */
  const samaNama = (a, b) => String(a).trim().toLowerCase() === String(b).trim().toLowerCase();
  F.anak = async () => { await F.init(); const l = BM.kids(F.user.uid).map((k) => ({ nama: k.name, y: BM.year(k), ke: [{ kid: k.id }] })); const g = await F.group().catch(() => null); if (!g || g.kind !== 'keluarga') return l;
    (await F.members().catch(() => [])).filter((m) => m.ok).forEach((m) => { const s = l.find((x) => samaNama(x.nama, m.name)); if (s) { s.ke.push({ mid: m.mid }); s.y = +m.y || s.y; } else l.push({ nama: m.name, y: +m.y || 1, ke: [{ mid: m.mid }] }); }); return l; };
  /** Hantar jemputan kepada seorang anak, atau tarik balik jika inv kosong. Memulangkan bilangan tempat yang menerimanya. */
  F.jemput = async (ke, inv) => (await Promise.all(ke.map(async (t) => { try {
    if (t.kid) { const r = F.col().doc('duel_' + t.kid); await (inv ? r.set({ jenis: 'duel', murid: t.kid, ...inv }) : r.delete()); }
    else { const r = G(F.user.uid).collection('members').doc(t.mid); await F.db.runTransaction(async (tx) => { const d = await tx.get(r); if (d.exists) tx.update(r, { tugas: [...(d.data().tugas || []).filter((x) => x.id !== 'duel'), ...(inv ? [{ id: 'duel', ...inv }] : [])] }); }); }
    return 1; } catch (e) { return 0; } }))).reduce((a, b) => a + b, 0);
  /** Dengar jemputan untuk semua murid pada akaun ini. cb(murid, jemputan atau null). Memulangkan fungsi berhenti. */
  F.dengar = (kids, cb) => { const off = []; kids.forEach((k) => { const l = {}, beri = (i, v) => { l[i] = v; cb(k, Object.values(l).find(Boolean) || null); }; off.push(F.col().doc('duel_' + k.id).onSnapshot((d) => beri('a', d.exists ? d.data() : null), () => {}));
    (k.groups || []).filter((g) => g.kind !== 'kelas').forEach((g) => off.push(mdoc(g.gid, k.id).onSnapshot((d) => { const x = d.exists ? d.data() : {}; beri(g.gid, x.ok ? (x.tugas || []).find((t) => t.id === 'duel') || null : null); }, () => {}))); }); return () => off.forEach((f) => f()); };
  /** Simpan markah satu cubaan. Markah terbaik dikekalkan; hasil tugasan yang sudah dipadam dibuang. */
  F.hantar = async (gid, kid, id, m) => { try { const ref = mdoc(gid, kid), d = (await ref.get()).data() || {}, h = {}; (d.tugas || []).forEach((t) => { const r = (d.hasil || {})[t.id]; if (r) h[t.id] = r; }); const o = h[id] || {}, r = (h[id] = { b: Math.max(+o.b || 0, m), k: (+o.k || 0) + 1, at: Date.now() }); await ref.update({ hasil: h }); return r; } catch (e) { throw nice(e); } };
  if (BM.ringan()) { document.documentElement.classList.add('bm-ringan', 'lite'); const s = document.createElement('style'); s.textContent = 'html.bm-ringan *,html.bm-ringan *::before,html.bm-ringan *::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;backdrop-filter:none!important}'; document.head.appendChild(s); }
  BM.F = F; window.BM = BM;
})();
