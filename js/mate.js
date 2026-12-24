/* MateMagik di dalam BelajarMagik (app mm = Tahun 1–6, m2 = Tingkatan 1–5), dengan rekod yang SAMA seperti laman MateMagik:
     users/{uid}/profiles/{id}  dan  users/{uid}/menengah/{id}   (dokumen { profile, updatedAt })
   Peraturan keselamatan data:
     1. Setiap tulisan ialah transaksi: baca rekod semasa, gabung, kemudian simpan. Rekod yang lebih baharu tidak pernah ditimpa.
     2. App hanya dibuka selepas rekod itu pernah diambil pada peranti ini, supaya profil kosong tidak dianggap sebagai yang terbaru.
     3. Salinan penuh juga disimpan dalam storan BelajarMagik (murid, app). Jika MateMagik lama pada peranti lain menimpa rekod
        dengan salinan lapuk, kemajuan dipulihkan pada segerak berikutnya.
     4. Rekod MateMagik baharu dicipta hanya selepas murid benar-benar menjawab soalan. Murid yang dipadam di MateMagik tidak dicipta semula. */
(function () {
  const BM = window.BM, F = BM.F, X = { mm: { pre: 'mm_', cur: 'mm_current', list: 'mm_list', col: 'profiles', apps: 'rendah', topik: 'units', pk: 'r' }, m2: { pre: 'mmm_', cur: 'mmm_cur', list: 'mmm_list', col: 'menengah', apps: 'menengah', topik: 'ch', pk: 'm' } };
  const kunci = (app, id) => X[app].pre + 'p_' + (app === 'mm' ? String(id).toLowerCase() : id), J = (s) => { try { return JSON.parse(s) || null; } catch (e) { return null; } }, salin = (x) => JSON.parse(JSON.stringify(x));

  // ---------- gabung: peraturan sama dengan Sync.merge MateMagik, ditambah penjagaan hari berturut-turut ----------
  const maks = (a, b) => { const o = { ...(a || {}) }; Object.entries(b || {}).forEach(([k, v]) => { o[k] = typeof v === 'number' ? Math.max(+o[k] || 0, v) : (o[k] ?? v); }); return o; };
  function pkSatu(a, b) { if (!a || !b) return a || b; const nw = (+a.t || 0) >= (+b.t || 0) ? a : b, od = nw === a ? b : a, m = salin(nw);
    ['top', 'ktop'].forEach((k) => { const v = Math.max(+a[k] || 0, +b[k] || 0); if (v) m[k] = v; });
    m.own = m.own || {}; Object.entries(od.own || {}).forEach(([an, ks]) => { m.own[an] = [...new Set([...(m.own[an] || []), ...(ks || [])])]; });
    ['lv', 'kk'].forEach((f) => Object.entries(od[f] || {}).forEach(([k, r]) => { m[f] = m[f] || {}; const q = m[f][k]; if (!q) m[f][k] = r; else if (r && typeof r === 'object' && typeof q === 'object') { m[f][k] = { ...r, ...q, done: !!(q.done || r.done), stars: Math.max(q.stars || 0, r.stars || 0) }; if (q.best || r.best) m[f][k].best = Math.min(q.best || 1e9, r.best || 1e9); } }));
    ['seen', 'tried', 'trial'].forEach((f) => { if (od[f]) m[f] = typeof od[f] === 'object' ? { ...od[f], ...(m[f] || {}) } : (m[f] ?? od[f]); }); return m; }
  const pkGabung = (x, y) => { if (!x || !y) return x || y; const o = { ...x }; Object.keys(y).forEach((k) => { o[k] = pkSatu(x[k], y[k]); }); return o; };
  const HARI = (s) => { const m = /^(\d{4})-(\d\d?)-(\d\d?)$/.exec((s && s.last) || ''); return m ? Math.round(Date.UTC(+m[1], +m[2] - 1, +m[3]) / 864e5) : 0; };
  function hari(a, b) { const x = HARI(a), y = HARI(b); if (!x || !y) return x ? a : y ? b : a || b; const n = x >= y ? a : b, o = n === a ? b : a, d = Math.abs(x - y), c = +n.count || 0, p = +o.count || 0;
    return { ...o, ...n, count: d < c || d === 1 ? Math.max(c, p + d) : c, ...(a.best || b.best ? { best: Math.max(+a.best || 0, +b.best || 0) } : {}) }; } // d < c: larian itu bersambung dengan larian yang lebih lama
  const senarai = (a, b, key, n) => { const m = new Map(); [...(a || []), ...(b || [])].forEach((t) => m.set(key(t), t)); return [...m.values()].sort((x, y) => (y.date || 0) - (x.date || 0)).slice(0, n); };
  /** Gabung dua salinan profil. Medan biasa ikut salinan yang lebih baharu; kemajuan ambil yang lebih tinggi. */
  function gabung(app, a, b) {
    if (!a || !b) return a || b; const base = { ...((b.updatedAt || 0) > (a.updatedAt || 0) ? b : a) }, T = X[app].topik, u = { ...(a[T] || {}) };
    Object.entries(b[T] || {}).forEach(([k, v]) => { const q = u[k]; if (!q) { u[k] = v; return; } const m = { ...((v.n || 0) > (q.n || 0) ? v : q) }; ['best', 'bo', 'bs', 'bk', 'bt', 'nt'].forEach((f) => { if (q[f] != null || v[f] != null) m[f] = Math.max(q[f] ?? 0, v[f] ?? 0); }); u[k] = m; }); base[T] = u;
    base.tests = senarai(a.tests, b.tests, app === 'mm' ? (t) => t.id : (t) => t.code + '|' + t.date, 200); if (app === 'm2') base.papers = senarai(a.papers, b.papers, (t) => t.kind + '|' + t.date, 200);
    ['games', 'time', 'stickers', ...(app === 'm2' ? ['badges', 'daily'] : [])].forEach((k) => { if (a[k] || b[k]) base[k] = maks(a[k], b[k]); });
    ['certs', 'lessons'].forEach((k) => { if (a[k] || b[k]) base[k] = { ...(b[k] || {}), ...(a[k] || {}) }; }); if (a.seasonOwn || b.seasonOwn) base.seasonOwn = Array.isArray(a.seasonOwn || b.seasonOwn) ? [...new Set([...(a.seasonOwn || []), ...(b.seasonOwn || [])])] : { ...(b.seasonOwn || {}), ...(a.seasonOwn || {}) };
    ['xp', 'qTotal', 'kbatRight'].forEach((k) => { if (a[k] != null || b[k] != null) base[k] = Math.max(+a[k] || 0, +b[k] || 0); });
    if (a.streak || b.streak) base.streak = hari(a.streak, b.streak); const pk = pkGabung(a.pk, b.pk); if (pk) base.pk = pk; return base;
  }
  const susun = (x) => (Array.isArray(x) ? x.map(susun) : x && typeof x === 'object' ? Object.fromEntries(Object.keys(x).sort().map((k) => [k, susun(x[k])])) : x);
  const sama = (a, b) => { const f = (p) => { const { updatedAt, ...r } = salin(p); return JSON.stringify(susun(r)); }; return f(a) === f(b); };

  // ---------- salinan pada peranti ----------
  /** Id rekod murid itu. Murid tanpa rekod MateMagik mendapat id tetap daripada id muridnya, supaya dua peranti tidak mencipta dua rekod. */
  function idBaru(kid, app) { const A = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; let h = 2166136261, o = ''; const s = app + '|' + kid; for (let i = 0; i < 12; i++) { for (const c of s + i) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619) >>> 0; } h ^= h >>> 13; o += (i && i % 4 === 0 ? '-' : '') + A[(h >>> 7) % A.length]; } return 'MM-' + o; }
  const idOf = (k, app) => k[app] || idBaru(k.id, app), B = (uid, k, app) => BM.base(uid, k.id, app);
  const baca = (uid, k, app) => { const b = B(uid, k, app), id = idOf(k, app), l = J(BM.get(b + kunci(app, id))), cur = BM.get(b + X[app].cur); if (!cur || cur === id) return l; // salinan di bawah id lama (tetamu, atau sebelum dipautkan) dibawa sekali
    const o = J(BM.get(b + kunci(app, cur))); return o ? { ...gabung(app, l, { ...o, updatedAt: l ? 0 : o.updatedAt }), id } : l; };
  const simpan = (uid, k, app, p) => { const b = B(uid, k, app), id = idOf(k, app), cur = BM.get(b + X[app].cur); if (!BM.set(b + kunci(app, id), JSON.stringify({ ...p, id }))) return false; if (cur && cur !== id) BM.del(b + kunci(app, cur)); BM.set(b + X[app].cur, id); BM.set(b + X[app].list, JSON.stringify([id])); return true; };
  const baru = (k, app) => { const y = BM.year(k), now = Date.now(), p = { id: idOf(k, app), name: k.name, dob: '', createdAt: now, updatedAt: 1, xp: 0, streak: { last: '', count: 0 }, tests: [], games: {}, stickers: {}, certs: {}, sound: true };
    return app === 'mm' ? { ...p, tahunAuto: false, tahun: Math.min(6, y), units: {} } : { ...p, form: Math.min(5, Math.max(1, y - 6)), ch: {}, papers: [], badges: {} }; };
  const ada = (app, p) => !!p && (Object.values(p[X[app].topik] || {}).some((u) => u && u.n) || !!(p.tests || []).length || !!(p.papers || []).length);

  /** Nama, Tahun dan gambar yang ditukar pada halaman Profil bersama (murid.tunda = { name, y, av }) dibawa ke rekod MateMagik. */
  const kenakan = (app, p, t) => { if (!t) return p; const o = { ...p }; if (t.name) o.name = t.name; if (t.av) o.avatar = t.av; if (t.y && app === 'mm' && t.y < 7) { o.tahun = t.y; o.tahunAuto = false; } if (t.y && app === 'm2' && t.y > 6) o.form = t.y - 6; return o; };
  const naik = (uid, k, app, p) => { const key = `bmk.m.${uid}.${k.id}.${app}.thn`, y = BM.year(k), was = +BM.get(key) || y; BM.set(key, y); return y > was && !(app === 'mm' && p.tahunAuto !== false && p.dob) ? { y } : null; }; // tahun persekolahan baharu

  /** Ringkasan yang dibaca oleh seluruh BelajarMagik (topik, pelekat, mata, hari): bmk.mate.<uid>.<murid> */
  function ringkas(uid, k, app, p) { const key = `bmk.mate.${uid}.${k.id}`, o = BM.jget(key, {}), top = Object.fromEntries(Object.entries(p[X[app].topik] || {}).map(([i, u]) => [i, [u.n || 0, u.c || 0, u.best || 0]])), st = p.streak && p.streak.last ? { last: String(p.streak.last), count: +p.streak.count || 0 } : null, pk = (p.pk || {})[X[app].pk] || null;
    o[app] = app === 'mm' ? { t: top, s: p.stickers || {}, av: p.avatar || null, sea: p.seasonOwn || [], xp: p.xp || 0, st, pk } : { t: top, xp: p.xp || 0, st, pk }; BM.jset(key, o); }

  // ---------- awan ----------
  const ref = (app, id) => F.u().collection(X[app].col).doc(id);
  /** Simpan profil: gabung dengan rekod semasa dalam satu transaksi. Pulangkan 'tiada' jika rekod itu tidak wujud (tidak dicipta semula). */
  async function tulis(app, p) { let r = 'ok'; await F.db.runTransaction(async (tx) => { const d = await tx.get(ref(app, p.id)); if (!d.exists) { r = 'tiada'; return; } const old = d.data().profile, m = salin(gabung(app, p, old)); if (old && sama(m, old)) { r = 'sama'; return; } r = 'ok'; tx.set(ref(app, p.id), { profile: m, updatedAt: Date.now() }); }); return r; }
  const HAD = (role) => (role === 'parent' ? 5 : 1);
  /** Cipta rekod MateMagik untuk murid yang belum ada, seperti "Tambah anak" di MateMagik, dan kemudian pautkan. false = had akaun sudah penuh. */
  async function cipta(uid, k, app, p) { const role = (BM.sesi() || {}).role, FV = firebase.firestore.FieldValue, all = (await F.u().collection(X[app].col).get()).docs.map((d) => ({ id: d.id, p: d.data().profile || {} }));
    if (!all.some((x) => x.id === p.id)) { if (all.filter((x) => x.p.kind !== 'parent').length >= HAD(role)) return false;
      const b = F.db.batch(); b.update(F.u(), { apps: FV.arrayUnion(X[app].apps), ...(app === 'mm' ? { profiles: FV.arrayUnion(p.id) } : {}) }); b.set(ref(app, p.id), { profile: salin({ ...p, owner: uid }), updatedAt: Date.now() }); await b.commit(); } else await tulis(app, p);
    await pautkan(uid, k, app, p.id); return true; }
  async function pautkan(uid, k, app, id) { const l = BM.kids(uid), i = l.findIndex((x) => x.id === k.id); if (i < 0) return; l[i] = { ...l[i], [app]: id, at: Date.now() }; k[app] = id; BM.setKids(uid, l); try { await F.saveKid(l[i]); } catch (e) { /* dihantar pada segerak berikutnya */ } }
  const nama = (n) => String(n || '').trim().toLowerCase().replace(/\s+/g, ' ');

  const siap = (uid, k, app) => uid === BM.GUEST || !!BM.get(`bmk.m.${uid}.${k.id}.${app}.siap`);
  /** Segerak dua hala bagi semua murid akaun ini. Dipanggil oleh laman utama. */
  async function segerak(uid) { const x = await F.mate(), gagal = new Set(), role = (BM.sesi() || {}).role;
    if (window.BM_APPS.SUBJEK.mm[8] !== 'ada') { [['mm', x.r], ['m2', x.m]].forEach(([app, l]) => BM.kids(uid).forEach((k) => { const p = (l || []).find((z) => (k[app] ? z.id === k[app] : nama(z.name) === nama(k.name))); if (p) ringkas(uid, k, app, p); })); await mainan(uid, x); return; } // app MateMagik belum dibuka di sini: baca sahaja
    for (const [app, list] of [['mm', x.r], ['m2', x.m]]) { if (!list) { BM.kids(uid).forEach((k) => gagal.add(k.id)); continue; } // gagal dibaca: jangan sentuh apa-apa
      const kids = BM.kids(uid), dipakai = new Set(kids.map((k) => k[app]).filter(Boolean));
      for (const k of kids) {
        if (!k[app]) { const bebas = list.filter((p) => !dipakai.has(p.id)), c = bebas.filter((p) => nama(p.name) === nama(k.name)), q = c.length === 1 ? c[0] : role !== 'parent' && kids.length === 1 && bebas.length === 1 ? bebas[0] : null; if (q) { const l = baca(uid, k, app); dipakai.add(q.id); await pautkan(uid, k, app, q.id); if (l) simpan(uid, k, app, { ...gabung(app, { ...l, updatedAt: 0, streak: null }, q), id: q.id }); } }
        const r = k[app] && list.find((p) => p.id === k[app]); let l = baca(uid, k, app);
        if (r) { let m = l ? gabung(app, l, r) : r; m = permainan(uid, k, app, m); const t = { ...naik(uid, k, app, m), ...k.tunda }; if (Object.keys(t).length) m = { ...kenakan(app, m, t), updatedAt: Date.now() }; if (!l || !sama(l, m)) simpan(uid, k, app, m); if (!sama(m, r)) { try { await tulis(app, { ...m, owner: r.owner || uid }); } catch (e) { if (k.tunda) gagal.add(k.id); console.warn('matemagik', e); } } l = m; }
        else if (l && !k[app] && ada(app, l)) { try { await cipta(uid, k, app, { ...l, owner: uid }); } catch (e) { console.warn('matemagik', e); } }
        if (l && !r && k.tunda) { l = kenakan(app, l, k.tunda); simpan(uid, k, app, l); } if (l) ringkas(uid, k, app, l); BM.set(`bmk.m.${uid}.${k.id}.${app}.siap`, '1');
      } }
    await mainan(uid, x);
    BM.kids(uid).forEach((k) => { if (k.tunda && !gagal.has(k.id)) BM.ubahKid(uid, k.id, { tunda: undefined }); }); }
  /** Kemajuan Piksel dan Kancil yang dimainkan di BelajarMagik dibawa ke rekod MateMagik. Syiling dikira daripada jumlah yang pernah dikumpul, jadi tiada yang hilang atau berganda. */
  function permainan(uid, k, app, p) { const c = BM.jget(`bmk.pk.${uid}.${k.id}`, null), M = window.BM_MAIN; if (!c || !M) return p; const key = X[app].pk, old = (p.pk || {})[key], a = old ? M.enc(old, c.AN) : null, h = BM.jget(BM.base(uid, k.id, '_laman') + 'haiwan', null), o = BM.merge(h, a); if (!o) return p;
    const inti = (z) => JSON.stringify(susun([z && z.e, z && z.own, z && z.lv, z && z.kk, z && z.kb, z && z.top, z && z.ktop])); if (a && inti(a) === inti(o)) return p; return { ...p, pk: { ...(p.pk || {}), [key]: { ...(old || {}), ...M.dec(o, c.AN), t: Date.now() } } }; }

  /** Geng Haiwan Piksel dan Kancil Kilat: cari semua rekod MateMagik milik murid ini, baca kemajuannya, dan hantar balik kemajuan daripada BelajarMagik.
      Sumber murid = rekod yang dipautkan (mm, m2), rekod yang dipilih sendiri (murid.pkr), dan bagi akaun bukan ibu bapa, semua rekod dalam akaun itu.
      Rekod lain yang ada kemajuan (contoh profil Ayah atau Ibu) disenaraikan dalam bmk.pkl.<uid> supaya pengguna boleh memilihnya. */
  async function mainan(uid, x) { x = x || await F.mate(); const kids = BM.kids(uid), role = (BM.sesi() || {}).role, tulisBoleh = window.BM_APPS.SUBJEK.mm[8] === 'ada', milik = new Set();
    const semua = [...(x.r || []), ...(x.ibR || [])].map((p) => ({ app: 'mm', p })).concat([...(x.m || []), ...(x.ibM || [])].map((p) => ({ app: 'm2', p })));
    // app MateMagik di pelayar yang sama menyimpan permainan pada peranti dahulu: salinan itu mungkin lebih baharu daripada akaun
    semua.forEach((s) => { const h = X[s.app].pk; s.awan = (s.p.pk || {})[h] || null; s.pk = pkSatu(s.awan, J(BM.get(`mm_piksel_${h}_${s.p.id}`))) || null; });
    for (const k of kids) { const punya = semua.filter((s) => k[s.app] === s.p.id || (k.pkr || []).includes(s.p.id) || (role !== 'parent' && kids.length === 1)); punya.forEach((s) => milik.add(s.p.id));
      if (x.r && x.m) BM.jset(`bmk.pkx.${uid}.${k.id}`, punya.map((s) => s.pk).filter(Boolean)); if (!tulisBoleh) continue;
      for (const s of punya) { const h = X[s.app].pk, q = permainan(uid, k, s.app, s.pk ? { ...s.p, pk: { ...(s.p.pk || {}), [h]: s.pk } } : s.p); if (JSON.stringify(susun((q.pk || {})[h] || null)) !== JSON.stringify(susun(s.awan))) try { await tulis(s.app, { ...q, owner: s.p.owner || uid }); } catch (e) { console.warn('permainan', e); } } }
    const n = (o) => Object.values(o || {}).filter((r) => r && r.done).length;
    if (x.r && x.m) BM.jset('bmk.pkl.' + uid, semua.filter((s) => !milik.has(s.p.id) && s.pk && (n(s.pk.lv) || n(s.pk.kk) || +s.pk.coins)).map((s) => ({ id: s.p.id, app: s.app, n: String(s.p.name || '').slice(0, 40), a: n(s.pk.lv), k: n(s.pk.kk), c: Math.round(+s.pk.coins || 0) }))); }

  /** Dipanggil oleh bridge.js sebelum app dibuka. false = rekod belum pernah diambil pada peranti ini. */
  function sedia(uid, k, app, lang) { if (!siap(uid, k, app)) return false; let p = kenakan(app, baca(uid, k, app) || baru(k, app), k.tunda); if (uid !== BM.GUEST) p = { ...p, owner: uid }; else { p = { ...p }; delete p.owner; } simpan(uid, k, app, p); return true; }
  const mergeLama = BM.mergeRaw; BM.mergeRaw = (a, b, key) => { const app = /^mmm_p_/.test(key || '') ? 'm2' : /^mm_p_/.test(key || '') ? 'mm' : ''; if (!app || a == null || b == null || a === b) return mergeLama(a, b); const x = J(a), y = J(b); return x && y ? JSON.stringify(gabung(app, x, y)) : a; };
  BM.mate = { X, kunci, gabung, sama, baca, simpan, ringkas, tulis, cipta, segerak, mainan, sedia, siap, idOf, ada };
})();
