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
  const mergeRaw = (a, b) => { if (a == null) return b; if (b == null || a === b) return a; try { return JSON.stringify(merge(JSON.parse(a), JSON.parse(b))); } catch (e) { return a; } };

  // ---------- sesi dan murid ----------
  const BM = { raw, get, set, del, jget, jset, day, merge, mergeRaw, GUEST: 'tetamu' };
  BM.sesi = () => jget('bmk.sesi', null);
  BM.setSesi = (x) => (x ? jset('bmk.sesi', x) : del('bmk.sesi'));
  BM.kids = (uid) => jget('bmk.murid.' + uid, []);
  BM.setKids = (uid, l) => jset('bmk.murid.' + uid, l);
  BM.kid = () => { const s = BM.sesi(); return s ? BM.kids(s.uid).find((k) => k.id === s.kid) || null : null; };
  /** Tahun persekolahan sekarang: 1–6 = Tahun, 7–11 = Tingkatan 1–5. Naik sendiri setiap tahun baharu. */
  BM.year = (k) => Math.min(11, Math.max(1, (+k.y || 1) + Math.max(0, new Date().getFullYear() - (+k.ys || new Date().getFullYear()))));
  BM.newId = () => 'm' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  const base = (uid, kid, app) => `bmk.d.${uid}.${kid}.${app}|`, mkey = (uid, kid, app) => `bmk.m.${uid}.${kid}.${app}`;
  BM.base = base;
  BM.g = (uid, kid, app) => (k) => get(base(uid, kid, app) + k);
  BM.s = (uid, kid, app) => (k, v) => set(base(uid, kid, app) + k, v);
  BM.dirty = (uid, kid, app) => { const m = jget(mkey(uid, kid, app), {}); if (!m.dirty) jset(mkey(uid, kid, app), { ...m, dirty: 1 }); };
  BM.dump = (uid, kid, app) => { const b = base(uid, kid, app), o = {}; keys(b).forEach((k) => { o[k.slice(b.length)] = get(k); }); return o; };
  BM.load = (uid, kid, app, o) => { const b = base(uid, kid, app); return Object.entries(o).every(([k, v]) => set(b + k, v)); };
  BM.appsOf = (uid, kid) => { const b = `bmk.d.${uid}.${kid}.`; return [...new Set(keys(b).map((k) => k.slice(b.length).split('|')[0]))]; };
  BM.wipeKid = (uid, kid) => { [...keys(`bmk.d.${uid}.${kid}.`), ...keys(`bmk.m.${uid}.${kid}.`)].forEach(del); };
  BM.wipeUser = (uid) => { [...keys(`bmk.d.${uid}.`), ...keys(`bmk.m.${uid}.`), ...keys(`bmk.mate.${uid}.`), ...keys(`bmk.jumlah.${uid}.`), 'bmk.murid.' + uid].forEach(del); };
  /** Salin semua kemajuan tetamu kepada murid akaun (digabungkan, tidak menggantikan). */
  BM.move = (u1, k1, u2, k2) => { BM.appsOf(u1, k1).forEach((a) => { const x = BM.dump(u1, k1, a), y = BM.dump(u2, k2, a), o = { ...x }; Object.keys(y).forEach((k) => { o[k] = mergeRaw(y[k], x[k]); }); BM.load(u2, k2, a, o); BM.dirty(u2, k2, a); }); };

  // ---------- kemajuan ----------
  const T = () => window.BM_TOPIK || {};
  const inYear = (app, k, y) => { const t = (T()[app] || {})[k], lv = t && t[2]; if (!t) return false; if (!lv) return true; const s = A.SUBJEK[app], v = Math.min(s[7], Math.max(s[6], y)); return lv === (v > 6 ? v - 6 : v); };
  /** { p: % tahun ini, n: soalan dijawab, t: { topik: skor% } } */
  BM.sum = (app, r, y) => { const all = Object.keys(T()[app] || {}).filter((k) => inYear(app, k, y)); let n = 0; const t = {};
    Object.entries((r && r.t) || {}).forEach(([k, [q, c, b]]) => { n += q; if (q >= 5 && (T()[app] || {})[k]) t[k] = Math.min(100, Math.round((c / q) * 100)); });
    return { p: all.length ? Math.min(100, Math.round(all.reduce((a, k) => a + Math.min(100, (((r && r.t) || {})[k] || [0, 0, 0])[2]), 0) / all.length)) : 0, n, t }; };
  BM.progress = (uid, kid) => { const o = {}, y = BM.year(kid); BM.appsOf(uid, kid.id).forEach((a) => { if (!A.SIMPAN[a]) return; const r = A.read(a, BM.g(uid, kid.id, a)); if (r) o[a] = BM.sum(a, r, y); });
    const m = jget(`bmk.mate.${uid}.${kid.id}`, null); if (m) Object.keys(m).forEach((a) => { o[a] = BM.sum(a, m[a], y); }); return o; };
  BM.weak = (pr, n = 3) => Object.entries(pr).flatMap(([a, x]) => Object.entries(x.t).filter(([k, s]) => s < 70 && (T()[a] || {})[k]).map(([k, s]) => ({ a, k, s }))).sort((x, y) => x.s - y.s).slice(0, n);
  /** Hari belajar: { '2026-12-23': { bm: 1 } }, disimpan sebagai app '_laman'. */
  BM.days = (uid, kid) => jget(base(uid, kid, '_laman') + 'hari', {});
  BM.markDay = (uid, kid, app) => { const d = BM.days(uid, kid), t = day(); if (d[t] && d[t][app]) return; d[t] = { ...d[t], [app]: 1 }; Object.keys(d).sort().slice(0, -120).forEach((k) => delete d[k]); jset(base(uid, kid, '_laman') + 'hari', d); if (BM.beza(d) >= BM.BEZA) { const b = base(uid, kid, '_laman') + 'bonus'; jset(b, { ...jget(b, {}), [t]: 1 }); } BM.dirty(uid, kid, '_laman'); };
  /** Bonus pelbagai subjek: 20 mata bagi setiap hari murid belajar sekurang-kurangnya 3 subjek berbeza. Tarikhnya disimpan dalam '_laman' (bonus). */
  BM.BEZA = 3; BM.beza = (d) => Object.keys(d[day()] || {}).filter((a) => A.SUBJEK[a]).length;
  BM.streak = (d) => { const x = new Date(); let n = 0; if (!d[day(x)]) x.setDate(x.getDate() - 1); while (d[day(x)]) { n++; x.setDate(x.getDate() - 1); } return n; };

  /** Hari belajar bersama hari berturut-turut MateMagik (dibaca sahaja, tidak disimpan semula). */
  BM.hari = (uid, kid) => { const d = { ...BM.days(uid, kid) }, m = jget(`bmk.mate.${uid}.${kid}`, null) || {};
    ['mm', 'm2'].forEach((a) => { const s = (m[a] || {}).st, p = s && /^(\d{4})-(\d\d?)-(\d\d?)$/.exec(s.last); if (p) for (let i = 0; i < Math.min(+s.count || 0, 1000); i++) { const t = day(new Date(+p[1], +p[2] - 1, +p[3] - i)); d[t] = { ...d[t], [a]: 1 }; } }); return d; };
  /** Jumlah yang sama di semua tempat: xp = mata semua subjek, MateMagik dan permainan; lv = tahap; n = hari berturut-turut.
      Salinan kecil (bmk.jumlah) dibaca oleh bar atas dalam MateMagik. */
  BM.total = (uid, kid) => { const m = jget(`bmk.mate.${uid}.${kid}`, null) || {}, h = jget(base(uid, kid, '_laman') + 'haiwan', null) || {}, sum = (x) => Object.values(x || {}).reduce((a, b) => a + (+b || 0), 0), mx = (+(m.mm || {}).xp || 0) + (+(m.m2 || {}).xp || 0);
    const xp = BM.appsOf(uid, kid).reduce((n, a) => { const r = A.SIMPAN[a] && A.read(a, BM.g(uid, kid, a)); return n + (r ? +r.xp || Object.values(r.t).reduce((p, x) => p + (+x[0] || 0), 0) : 0); }, 0) + mx + (sum(h.lv) + sum(h.kk)) * 10 + Object.keys(jget(base(uid, kid, '_laman') + 'bonus', {})).length * 20; // app tanpa XP: bilangan soalan
    const o = { xp, lv: Math.floor(Math.sqrt(xp / 50)) + 1, n: BM.streak(BM.hari(uid, kid)) }, k = `bmk.jumlah.${uid}.${kid}`, v = JSON.stringify({ xp: o.xp, n: o.n }); if (get(k) !== v) BM.set(k, v); return o; };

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
  const script = (src) => new Promise((ok, no) => { const s = document.createElement('script'); s.src = here + src; s.onload = ok; s.onerror = () => no(new Error(L('Tiada sambungan internet.', 'No internet connection.'))); document.head.appendChild(s); });
  let up = null; const F = { user: null };
  F.nice = nice;
  F.init = () => (up = up || (async () => {
    for (const x of ['app', 'auth', 'firestore']) await script(`lib/firebase-${x}-compat.js`);
    firebase.initializeApp(C.firebase); F.auth = firebase.auth(); F.db = firebase.firestore();
    if (window.BM_EMU) { F.auth.useEmulator('http://127.0.0.1:9099', { disableWarnings: true }); F.db.useEmulator('127.0.0.1', 8089); } // ujian tempatan sahaja
    await new Promise((ok) => { const off = F.auth.onAuthStateChanged((u) => { F.user = u; off(); ok(); }); });
    F.auth.onAuthStateChanged((u) => { F.user = u; });
  })().catch((e) => { up = null; throw e; }));
  const ID_DOMAIN = '@murid.matemagik.app'; // ID murid MateMagik ("aiman.t3") boleh log masuk di sini juga
  F.toLogin = (s) => { s = String(s || '').trim().toLowerCase(); return s.includes('@') ? s : s.replace(/\s+/g, '') + ID_DOMAIN; };
  F.shown = (em) => (em || '').replace(ID_DOMAIN, '');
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
  F.account = async (info) => { const ref = F.u(), email = (F.user.email || '').toLowerCase(), pend = 'bmk.daftar.' + email; if (info) jset(pend, info); else info = jget(pend, null);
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
      if (c && c.at !== m.rat) { mixed = true; const r = JSON.parse(c.data); Object.keys(r).forEach((k) => { out[k] = mergeRaw(out[k], r[k]); }); }
      tx.set(ref, { jenis: 'data', murid: kid, app, at, data: JSON.stringify(out) }); });
    const same = JSON.stringify(BM.dump(uid, kid, app)) === before;
    if (mixed && !live && same) BM.load(uid, kid, app, out);
    if (!mixed || (!live && same)) jset(mk, { rat: at, ...(same ? {} : { dirty: 1 }) }); };
  /** Segerak semua murid akaun ini (laman utama). */
  F.syncAll = async (uid) => { const q = await F.col().where('jenis', '==', 'data').get(), kids = BM.kids(uid), seen = {};
    for (const d of q.docs) { const c = d.data(); if (!kids.some((k) => k.id === c.murid)) continue; seen[c.murid + '|' + c.app] = 1; const mk = mkey(uid, c.murid, c.app), m = jget(mk, {});
      if (m.dirty) await F.push(uid, c.murid, c.app); else if (c.at !== m.rat) { if (BM.load(uid, c.murid, c.app, JSON.parse(c.data))) jset(mk, { rat: c.at }); } }
    for (const k of kids) for (const a of BM.appsOf(uid, k.id)) if (!seen[k.id + '|' + a]) await F.push(uid, k.id, a); };

  /** Padam semua data laman ini. Log masuk itu sendiri dipadam hanya jika ia tidak pernah digunakan untuk MateMagik. */
  F.wipe = async (pw, kids) => { await F.init(); await F.user.reauthenticateWithCredential(firebase.auth.EmailAuthProvider.credential(F.user.email, pw));
    for (const k of kids) for (const g of k.groups || []) await F.leave(g.gid, k.id);
    const g = await F.group(); if (g) { for (const m of await F.members()) await F.kick(m.mid); await F.db.collection('bmCodes').doc(g.code).delete(); await G(F.user.uid).delete(); }
    const q = await F.col().get(); await Promise.all(q.docs.map((d) => d.ref.delete()));
    const d = await F.u().get(), a = d.exists ? d.data() : {}; if (Array.isArray(a.apps) && a.apps.length === 1 && a.apps[0] === 'belajar') { await F.db.collection('emails').doc(F.user.email.toLowerCase()).delete().catch(() => {}); await F.u().delete(); await F.user.delete(); }
    await F.signOut(); };

  // ---------- MateMagik (baca sahaja) ----------
  F.mate = async () => { const one = async (c) => { try { return (await F.u().collection(c).get()).docs.map((d) => d.data().profile).filter((p) => p && p.id && p.kind !== 'parent'); } catch (e) { return []; } }; const [r, m] = await Promise.all([one('profiles'), one('menengah')]); return { r, m }; };
  F.mateYear = (p) => (p.form ? +p.form + 6 : p.tahunAuto !== false && p.dob ? Math.min(11, Math.max(1, new Date().getFullYear() - +String(p.dob).slice(0, 4) - 6)) : +p.tahun || 1);
  F.saveMate = (uid, kids, x) => { const st = (p) => (p.streak && p.streak.last ? { last: String(p.streak.last), count: +p.streak.count || 0 } : null), top = (o) => Object.fromEntries(Object.entries(o || {}).map(([k, u]) => [k, [u.n || 0, u.c || 0, u.best || 0]])); kids.forEach((k) => { const o = {}, a = x.r.find((p) => p.id === k.mm), b = x.m.find((p) => p.id === k.m2); if (a) o.mm = { t: top(a.units), s: a.stickers || {}, av: a.avatar || null, sea: a.seasonOwn || [], xp: a.xp || 0, st: st(a), pk: (a.pk || {}).r || null }; if (b) o.m2 = { t: top(b.ch), xp: b.xp || 0, st: st(b), pk: (b.pk || {}).m || null }; if (a || b) jset(`bmk.mate.${uid}.${k.id}`, o); }); };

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
  const card = (uid, k) => { const pr = BM.progress(uid, k), apps = {}; Object.entries(pr).forEach(([a, x]) => { if (x.n) apps[a] = x; }); return { name: k.name, y: BM.year(k), apps, streak: BM.streak(BM.hari(uid, k.id)), at: Date.now() }; };
  F.join = async (uid, k, g) => { try { await mdoc(g.gid, k.id).set({ uid: F.user.uid, cid: k.id, code: g.code, ok: false, ...card(uid, k) }); } catch (e) { throw nice(e); } };
  F.leave = (gid, kid) => mdoc(gid, kid).delete().catch(() => {});
  /** Hantar ringkasan kepada kelas/keluarga yang murid ini sertai. Pulangkan kumpulan yang masih ada. */
  F.share = async (uid, k) => { const keep = []; for (const g of k.groups || []) { try { await mdoc(g.gid, k.id).update(card(uid, k)); keep.push(g); } catch (e) { if (e.code !== 'not-found') keep.push(g); } } return keep; };
  /* Tugasan: senarai disimpan pada kumpulan dan disalin ke rekod setiap murid yang diterima. Murid hanya membaca rekod sendiri dan menulis `hasil`. */
  F.setTugas = async (list, mids) => { try { const b = F.db.batch(), g = G(F.user.uid); b.update(g, { tugas: list }); mids.forEach((m) => b.update(g.collection('members').doc(m), { tugas: list })); await b.commit(); } catch (e) { throw nice(e); } };
  F.tugas = async (k) => { const out = []; for (const g of k.groups || []) { try { const d = await mdoc(g.gid, k.id).get(), x = d.exists ? d.data() : {}; if (x.ok) (x.tugas || []).forEach((t) => out.push({ ...t, gid: g.gid, dari: g.by, r: (x.hasil || {})[t.id] })); } catch (e) { /* luar talian */ } } return out; };
  /** Simpan markah satu cubaan. Markah terbaik dikekalkan; hasil tugasan yang sudah dipadam dibuang. */
  F.hantar = async (gid, kid, id, m) => { try { const ref = mdoc(gid, kid), d = (await ref.get()).data() || {}, h = {}; (d.tugas || []).forEach((t) => { const r = (d.hasil || {})[t.id]; if (r) h[t.id] = r; }); const o = h[id] || {}, r = (h[id] = { b: Math.max(+o.b || 0, m), k: (+o.k || 0) + 1, at: Date.now() }); await ref.update({ hasil: h }); return r; } catch (e) { throw nice(e); } };
  BM.F = F; window.BM = BM;
})();
