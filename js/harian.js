/* Pelan 10 minit setiap hari untuk setiap murid. Logik sahaja; halaman #harian ada dalam js/alat.js dan kadnya dalam js/app.js.
   Soalan datang daripada tiga tempat, mengikut turutan ini:
     1. kesilapan lama  soalan yang pernah dijawab salah (js/ulang.js): 2 hari selepas salah, dan sekali lagi 7 hari selepas dibetulkan
     2. topik lemah     topik di bawah 80%, daripada jawapan 28 hari ini atau semua latihan
     3. topik baharu    topik seterusnya pada tahap murid, bergilir antara subjek setiap hari
   Disimpan sebagai app '_laman' (tiada peraturan Firestore baharu):
     pelan   { tarikh: { s: keadaan semasa pelan dibuat, q: "<jenis>~<id soalan>" sebaris satu, j: { "<id soalan>": 1 betul | 0 salah }, t: saat } }   7 hari terakhir
     harian  { tarikh: { n: soalan dijawab, c: betul } }   hanya hari yang siap; 20 mata setiap satu (BM.total)
   id soalan sama seperti dalam `salah`: "<app>|<tahap>|<bahasa>|<topik>|<cap>". Pelan yang belum dimulakan dibuat semula apabila rekod murid berubah. */
(function () {
  const BM = window.BM, A = window.BM_APPS, U = window.BM_ULANG, { SUBJEK } = A, T = window.BM_TOPIK;
  const MASA = 600, LEMAH = 80, SIMPAN = 7; // saat sebelum pelan dikira cukup; % di bawahnya dikira lemah; hari pelan disimpan
  const TERAS = { r: ['mm', 'bm', 'en', 'sn'], m: ['m2', 'b2', 'e2', 'n2'] }; // untuk murid yang belum membuka banyak subjek
  const bilangan = (y) => (y <= 2 ? 8 : y <= 6 ? 10 : 12);
  const boleh = (a) => !!SUBJEK[a] && ['ada', 'luar'].includes(SUBJEK[a][8]); // subjek yang masih disemak (Pendidikan Islam) tidak pernah dipilih
  const lepas = (n) => { const d = new Date(); d.setDate(d.getDate() - n); return BM.day(d); }, bahasa = () => ((BM.sesi() || {}).lang === 'en' ? 'en' : 'ms');

  // ---------- rekod murid ----------
  /** Semua jawapan setakat ini { app: { topik: [soalan, betul] } } dan markah setiap topik { app: { topik: % } }. */
  function rekod(u, kid) {
    const m = BM.jget(`bmk.mate.${u}.${kid.id}`, null) || {}, ada = BM.appsOf(u, kid.id), semua = {}, baru = {}, markah = {}, awal = lepas(28);
    Object.keys(SUBJEK).filter(boleh).forEach((a) => { const r = A.SIMPAN[a] ? ada.includes(a) && A.read(a, BM.g(u, kid.id, a)) : m[a]; Object.entries((r && r.t) || {}).forEach(([t, [n, c]]) => { if (n && (T[a] || {})[t]) (semua[a] = semua[a] || {})[t] = [n, c]; }); });
    Object.entries(U.baca(u, kid.id, 'kerja')).forEach(([d, x]) => { if (d >= awal) Object.entries(x).forEach(([i, e]) => { const [, a, t] = i.split('|'); if (!boleh(a) || !(T[a] || {})[t]) return; const r = ((baru[a] = baru[a] || {})[t] = baru[a][t] || [0, 0]); r[0] += e.n; r[1] += e.c; }); });
    for (const a of new Set([...Object.keys(semua), ...Object.keys(baru)])) for (const t of new Set([...Object.keys(semua[a] || {}), ...Object.keys(baru[a] || {})])) {
      const k = (baru[a] || {})[t] || [0, 0], s = (semua[a] || {})[t] || [0, 0], x = k[0] >= 4 ? k : s[0] >= 5 ? s : null;
      (semua[a] = semua[a] || {})[t] = [Math.max(k[0], s[0]), Math.max(k[1], s[1])]; if (x) (markah[a] = markah[a] || {})[t] = Math.min(100, Math.round((x[1] / x[0]) * 100)); }
    return { semua, markah };
  }
  /** Topik lemah, paling lemah dahulu. Topik dalam pelan terakhir diundurkan sedikit supaya topik lain mendapat giliran. */
  function lemah(r, akhir) { return Object.entries(r.markah).flatMap(([a, x]) => Object.entries(x).filter(([, s]) => s < LEMAH).map(([t, s]) => ({ a, t, s, k: s + (akhir.has(`${a}|${t}`) ? 30 : 0) }))).sort((x, y) => x.k - y.k); }
  const tahap = (u, k, a, y) => { if (SUBJEK[a][5] === 'b') return 0; const t = U.baca(u, k, 'tahap')[a] || {}, d = Object.keys(t).sort().pop(); return d && d >= lepas(120) ? +t[d] : y > 6 ? y - 6 : y; }; // kuiz penempatan 120 hari terakhir, atau Tahun murid

  // ---------- pelan hari ini ----------
  const semua = (u, k) => U.baca(u, k, 'pelan'), siapPada = (u, k) => U.baca(u, k, 'harian');
  const urai = (p) => String((p && p.q) || '').split('\n').filter(Boolean).map((x) => { const [j, id] = [x[0], x.slice(2)], [a, lv, l, t] = id.split('|'); return { j, id, a, lv: +lv, l, t: U.kunciTopik(a, +lv, t) }; }).filter((x) => boleh(x.a));
  const tanda = (u, kid, r, akhir) => JSON.stringify([BM.year(kid), bahasa(), U.giliran(u, kid.id).slice(0, 5), U.semula(u, kid.id).slice(0, 2), lemah(r, akhir).slice(0, 2).map((x) => x.a + x.t), Object.keys(r.semua).sort()]);
  const topikAkhir = (u, k) => { const p = semua(u, k), d = Object.keys(p).filter((x) => x < BM.day()).sort().pop(); return new Set(urai(p[d]).filter((x) => x.j === 'l').map((x) => `${x.a}|${x.t}`)); };
  /** Keadaan pelan hari ini untuk dipaparkan. kum = kumpulan soalan mengikut jenis dan topik. */
  function keadaan(u, k) {
    const p = semua(u, k)[BM.day()], h = siapPada(u, k)[BM.day()], l = urai(p), j = (p && p.j) || {}, dijawab = l.filter((x) => x.id in j), kum = [];
    l.forEach((x) => { const lama = x.j === 's' || x.j === 'r', z = kum.find((y) => (lama ? y.lama : y.j === x.j && y.a === x.a && y.t === x.t)) || kum[kum.push({ j: x.j, lama, a: x.a, t: x.t, app: [], n: 0, d: 0 }) - 1]; z.n++; if (x.id in j) z.d++; if (!z.app.includes(x.a)) z.app.push(x.a); });
    return { ada: l.length > 0, siap: !!h, n: l.length, d: dijawab.length, c: dijawab.filter((x) => j[x.id]).length, hasil: h ? { n: +h.n || 0, c: +h.c || 0 } : null, kum, l, j, t: (p && p.t) || 0 };
  }
  const perlu = (u, kid) => { const z = keadaan(u, kid.id); return !z.siap && !z.d && (!z.ada || semua(u, kid.id)[BM.day()].s !== tanda(u, kid, rekod(u, kid), topikAkhir(u, kid.id))); };

  /** Pilih soalan hari ini dan simpan. Memulangkan true jika pelan berubah. */
  async function bina(u, kid) {
    if (!perlu(u, kid)) return false;
    const k = kid.id, y = BM.year(kid), n = bilangan(y), r = rekod(u, kid), akhir = topikAkhir(u, k), s = tanda(u, kid, r, akhir), lang = bahasa(), S = await U.ambil('senarai');
    const guna = new Set(Object.values(semua(u, k)).flatMap((p) => urai(p).map((x) => x.id))), tunggu = new Set(U.terbuka(u, k)), out = [], tambah = (j, id) => { if (out.length < n && !out.some((x) => x.id === id)) out.push({ j, id, a: id.split('|')[0] }); };
    // 1. kesilapan lama
    const giliran = [...U.giliran(u, k).map((id) => ['s', id]), ...U.semula(u, k).slice(0, 2).map((id) => ['r', id])], had = Math.round(n * 0.4); let i = 0;
    for (; i < giliran.length && out.length < had; i++) if (await U.cari(giliran[i][1]).catch(() => null)) tambah(...giliran[i]);
    // 2 dan 3: soalan segar daripada satu topik; yang keluar minggu ini dielakkan jika ada pilihan lain
    const segar = async (j, a, t, m) => { const p = U.tempat(a, t); let b; try { b = p && (await U.bank(a, p.lv, lang)); } catch (e) { return 0; } const f = b && U.dalam(b.d, p.lv, p.t); if (!f) return 0;
      const l = U.kocok(b.d[f]).map((q) => [a, p.lv, b.l, f, U.cap(q)].join('|')).filter((id) => !tunggu.has(id)), awal = out.length; [...l.filter((id) => !guna.has(id)), ...l.filter((id) => guna.has(id))].forEach((id) => { if (out.length - awal < m) tambah(j, id); }); return out.length - awal; };
    const L = lemah(r, akhir), kuota = Math.round(n * 0.4); let dapat = 0, pertama = '';
    for (const x of [...L.filter((v, q) => q < 1 || v.a !== L[0].a), ...L]) { if (dapat >= kuota || (pertama && x.a + x.t === pertama)) continue; const c = await segar('l', x.a, x.t, Math.min(kuota - dapat, Math.ceil(kuota / 2))); dapat += c; if (c && !pertama) pertama = x.a + x.t; }
    // 3. topik seterusnya
    const kum = y > 6 ? 'm' : 'r', hari = Math.floor(Date.UTC(...BM.day().split('-').map((v, q) => (q === 1 ? v - 1 : +v))) / 864e5), pusing = (l) => l.map((_, q) => l[(q + hari) % l.length]), sesuai = (a) => boleh(a) && S[a] && (SUBJEK[a][5] === 'b' || (SUBJEK[a][5] === kum && y >= SUBJEK[a][6] && y <= SUBJEK[a][7]));
    const punya = Object.keys(r.semua).filter(sesuai), teras = TERAS[kum].filter((a) => sesuai(a) && !punya.includes(a)), bhs = pusing(punya.filter((a) => SUBJEK[a][5] === 'b')).slice(0, 1), sek = [...pusing(punya.filter((a) => SUBJEK[a][5] !== 'b')), ...(punya.length < 3 ? pusing(teras) : [])], calon = [...sek.slice(0, 1), ...bhs, ...sek.slice(1)], // paling banyak satu bahasa baharu, hanya jika murid pernah membukanya
       sudah = (a) => out.some((x) => x.a === a);
    const urut = [...calon.filter((a) => !sudah(a)), ...calon.filter(sudah)], topik = Math.min(3, Math.ceil((n - out.length) / 4)); let baki = topik;
    for (const a of urut) { if (baki <= 0 || out.length >= n) break; const lv = tahap(u, k, a, y); if (!(S[a] || {})[lv]) continue; if (a === 'sn' && lv === 1 && +BM.day().slice(0, 4) >= 2027) continue; // Sains Tahun 1 bertukar kurikulum pada 2027; soalan lama tidak sepadan
      const x = (r.semua[a] = r.semua[a] || {}), t = Object.keys(T[a] || {}).filter((v) => (T[a][v][2] || 0) === lv || !lv), belum = t.filter((v) => (x[v] || [0])[0] < 5), lama = t.filter((v) => !belum.includes(v)).sort((p, q) => ((r.markah[a] || {})[p] || 0) - ((r.markah[a] || {})[q] || 0));
      for (const v of [...belum, ...lama]) if (await segar(belum.includes(v) ? 'b' : 'k', a, v, Math.ceil((n - out.length) / baki))) { baki--; break; } }
    for (; i < giliran.length && out.length < n; i++) if (await U.cari(giliran[i][1]).catch(() => null)) tambah(...giliran[i]);
    if (!out.length) throw new Error('tiada soalan');
    if (keadaan(u, k).d) return false; // dimulakan semasa soalan dimuatkan
    const turut = 'srlbk', p = semua(u, k), t = BM.day(); out.sort((a, b) => turut.indexOf(a.j) - turut.indexOf(b.j)); p[t] = { s, q: out.map((x) => `${x.j}~${x.id}`).join('\n'), j: {}, t: 0 }; Object.keys(p).sort().slice(0, -SIMPAN).forEach((d) => delete p[d]); U.tulis(u, k, 'pelan', p); return true;
  }

  /** Soalan yang belum dijawab hari ini, dengan teksnya. */
  async function muat(u, k) { const z = keadaan(u, k), out = []; for (const x of z.l) { if (x.id in z.j) continue; const c = await U.cari(x.id); if (c) out.push({ ...x, q: c.q, f: c.f }); } return out; }
  /** Simpan satu jawapan. Soalan yang salah masuk ke giliran kesilapan. */
  function jawab(u, k, x, ok) {
    const p = semua(u, k), t = BM.day(), h = (p[t] = p[t] || { q: '', j: {}, t: 0 }); h.j = { ...h.j, [x.id]: ok ? 1 : 0 }; U.tulis(u, k, 'pelan', p);
    if (x.j === 's' || x.j === 'r') U.jawab(u, k, x.id, ok); else if (!ok) U.catat(u, k, x.a, x.lv, x.l, x.f, x.q); U.satu(u, k, x.a, x.t, ok);
  }
  /** Tambah masa belajar (saat). Memulangkan true apabila 10 minit sudah cukup. */
  function masa(u, k, s) { const p = semua(u, k), h = p[BM.day()]; if (!h) return false; h.t = (h.t || 0) + Math.min(90, Math.max(0, Math.round(s))); U.tulis(u, k, 'pelan', p); return h.t >= MASA; }
  function tamat(u, k) { const z = keadaan(u, k), h = siapPada(u, k); if (!z.d || h[BM.day()]) return z; h[BM.day()] = { n: z.d, c: z.c }; U.tulis(u, k, 'harian', h); return keadaan(u, k); }

  window.BM_HARIAN = { MASA, lemah: (u, kid) => lemah(rekod(u, kid), new Set()), bilangan, keadaan, perlu, bina, muat, jawab, masa, tamat };
})();
