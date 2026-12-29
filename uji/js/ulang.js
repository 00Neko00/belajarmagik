/* Tiga alat belajar: betulkan kesilapan, masa belajar untuk ringkasan mingguan, dan kuiz penempatan. Logik sahaja; halamannya dalam js/alat.js.
   Dipakai oleh laman utama, permainan (main/main.js) dan setiap app (melalui bridge.js). Disimpan sebagai app '_laman':
     salah  { "<app>|<tahap>|<bahasa>|<topik>|<cap soalan>": { w: minit terakhir salah, r: minit dibetulkan, r2: minit betul sekali lagi, seminggu selepas itu } }
     masa   { tarikh: { "<peranti>|<app>": saat } }
     kerja  { tarikh: { "<peranti>|<app>|<topik>": { n: soalan, c: betul } } }
     tahap  { app: { tarikh: tahap yang dicadangkan } }
   Dua peranti digabungkan dengan BM.merge (nombor lebih besar menang). Sebab itu masa terakhir disimpan, bukan senarai yang dipadam,
   dan setiap peranti mempunyai kiraannya sendiri. Soalan itu sendiri tidak disimpan, hanya capnya; teksnya diambil daripada soalan/. */
(function () {
  const BM = window.BMK || window.BM, A = window.BM_APPS, { SUBJEK } = A, TOPIK = () => window.BM_TOPIK || {};
  const JEDA = 2, SEMAK = 7, HAD = 100, SIMPAN_HARI = 35, DIAM = 120, LANGKAH = 10; // hari sebelum soalan datang semula; hari selepas dibetulkan sebelum disemak sekali lagi; had soalan terbuka; hari rekod disimpan; saat tanpa sentuhan sebelum masa berhenti; saat setiap kiraan
  const kunci = (u, k, n) => BM.base(u, k, '_laman') + n, baca = (u, k, n) => { const x = BM.jget(kunci(u, k, n), {}); return x && typeof x === 'object' && !Array.isArray(x) ? x : {}; };
  const tulis = (u, k, n, x) => { BM.jset(kunci(u, k, n), x); BM.dirty(u, k, '_laman'); };
  const minit = () => Math.floor(Date.now() / 6e4), hariKe = (m) => { const d = new Date(m * 6e4); return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); };
  const teks = (h) => String(h == null ? '' : h).replace(/<[^>]*>/g, '').replace(/&[a-z#0-9]+;/gi, '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '');
  const cap = (q) => { const s = teks(q[0]) + '|' + teks(q[1][0]); let h = 5381; for (let i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0; return h.toString(36); };
  const peranti = () => { let p = BM.get('bmu.peranti'); if (!p) { p = Math.random().toString(36).slice(2, 7); BM.set('bmu.peranti', p); } return p; };
  const kocok = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  // ---------- fail soalan ----------
  const simpan = {}, ambil = (f) => (simpan[f] = simpan[f] || fetch(`${BM.root}soalan/${f}.json`).then((r) => (r.ok ? r.json() : Promise.reject(new Error(f)))).catch((e) => { delete simpan[f]; throw e; }));
  /** Kunci topik app ("3-nama") -> { lv, t } dalam fail soalan, atau null. */
  const tempat = (app, k) => { const x = (TOPIK()[app] || {})[k]; if (!x || !SUBJEK[app]) return null; return { lv: SUBJEK[app][5] === 'b' ? 0 : x[2] || 0, t: k }; };
  const bank = async (app, lv, lang) => { const n = ((await ambil('senarai'))[app] || {})[lv]; if (!n) return null; const l = n === 2 && lang === 'en' ? 'en' : 'ms'; return { l, d: await ambil(`${app}-${lv}-${l}`) }; };
  const dalam = (d, lv, t) => (d[t] ? t : t.startsWith(lv + '-') && d[t.slice(String(lv).length + 1)] ? t.slice(String(lv).length + 1) : '');
  const kunciTopik = (app, lv, t) => ((TOPIK()[app] || {})[t] ? t : `${lv}-${t}`);

  // ---------- betulkan kesilapan ----------
  const buka = (e) => e && (+e.w || 0) > (+e.r || 0), sampai = (e) => buka(e) && hariKe(minit()) - hariKe(+e.w) >= JEDA;
  /** Catat satu soalan yang dijawab salah. q = [soalan, [betul, salah...], sebab] daripada fail soalan. */
  function catat(u, k, app, lv, lang, t, q) {
    const s = baca(u, k, 'salah'), id = [app, lv, lang, t, cap(q)].join('|');
    if (!buka(s[id]) && Object.values(s).filter(buka).length >= HAD) return false;
    if (!sampai(s[id]) && buka(s[id])) return false; // sudah menunggu gilirannya
    s[id] = { ...s[id], w: Math.max(minit(), (+(s[id] || {}).r || 0) + 1) }; const lama = minit() - 60 * 1440; Object.keys(s).forEach((i) => { if (!buka(s[i]) && (+s[i].r || 0) < lama) delete s[i]; }); tulis(u, k, 'salah', s); return true;
  }
  const jawab = (u, k, id, betul) => { const s = baca(u, k, 'salah'), e = s[id] || {}, m = Math.max(minit(), (+e.w || 0) + 1); s[id] = betul ? (buka(e) || !e.r ? { ...e, r: m } : { ...e, r2: Math.max(m, +e.r + 1) }) : { ...e, w: Math.max(minit(), (+e.r || 0) + 1) }; tulis(u, k, 'salah', s); };
  const giliran = (u, k) => Object.entries(baca(u, k, 'salah')).filter(([i, e]) => sampai(e) && SUBJEK[i.split('|')[0]]).sort((a, b) => a[1].w - b[1].w).map(([i]) => i);
  /** Soalan yang sudah dibetulkan seminggu lalu dan belum disemak sekali lagi (pelan harian). */
  const semula = (u, k) => Object.entries(baca(u, k, 'salah')).filter(([i, e]) => e && !buka(e) && e.r && !(+e.r2 > +e.r) && hariKe(minit()) - hariKe(+e.r) >= SEMAK && SUBJEK[i.split('|')[0]]).sort((a, b) => a[1].r - b[1].r).map(([i]) => i);
  const terbuka = (u, k) => Object.entries(baca(u, k, 'salah')).filter(([, e]) => buka(e)).map(([i]) => i);
  const menunggu = (u, k) => Object.values(baca(u, k, 'salah')).filter((e) => buka(e) && !sampai(e)).length;
  /** Muat soalan yang sudah sampai giliran. Soalan yang tiada lagi dalam fail diganti dengan soalan lain daripada topik yang sama. */
  async function cari(id) { const [app, lv, l, t, c] = id.split('|'), b = await bank(app, +lv, l), T = b && dalam(b.d, lv, t), q = T && (b.d[T].find((x) => cap(x) === c) || kocok(b.d[T])[0]); return q ? { id, app, t: kunciTopik(app, lv, T), f: T, q } : null; }
  async function muat(u, k, n = 10) {
    const out = []; for (const id of giliran(u, k)) { if (out.length >= n) break; try { const x = await cari(id); if (x) out.push(x); } catch (e) { continue; } }
    return out;
  }

  /* Dalam app: app hanya memberitahu "topik ini, n soalan, c betul". Soalan yang salah dikenal pasti daripada teks pada skrin.
     Jika app menjana soalannya sendiri dan teksnya tiada dalam fail, soalan lain daripada topik yang sama dipakai (paling banyak 2 bagi satu latihan). */
  function salahPadaSkrin(soalan, n, doc) {
    const T = (l) => teks(l.map((e) => { const c = e.cloneNode(true); c.querySelectorAll('script,style').forEach((x) => x.remove()); return c.textContent; }).join(' ')), ada = (s) => soalan.filter((q) => { const x = teks(q[0]); return x.length >= 8 && s.includes(x); });
    const tanda = ada(T([...doc.querySelectorAll('.bad,.no,.salah,.wrong')].map((e) => e.closest('details') || e))), semua = ada(T([doc.body])), pasti = [...new Set([...tanda, ...(semua.length <= n ? semua : [])])].slice(0, n);
    return pasti.length ? pasti : kocok(soalan).slice(0, Math.min(n, 2));
  }
  const kira = (app, g) => { const r = A.read(app, g); if (!r) return {}; if (app !== 'ak') return r.t; // AkaunMagik: latih tubi tidak menyimpan bilangan betul, jadi kira bab sahaja
    const p = BM.jget(BM.base(mu.u, mu.k, app) + A.SIMPAN.ak.key, {}) || {}; return Object.fromEntries(Object.entries(p.ch || {}).map(([k, c]) => [k, [c.n || 0, c.c || 0]])); };
  const mu = { u: '', k: '', app: '', dulu: {} };
  function mula(u, k, app) { Object.assign(mu, { u, k, app }); mu.dulu = kira(app, BM.g(u, k, app)); jam(u, k, app); }
  /** Dipanggil oleh bridge.js selepas app menyimpan. */
  async function semak() {
    const { u, k, app } = mu, kini = kira(app, BM.g(u, k, app)), dulu = mu.dulu; mu.dulu = kini; const w = baca(u, k, 'kerja'), t = BM.day(), salah = [];
    Object.entries(kini).forEach(([x, [n, c]]) => { const [n0, c0] = dulu[x] || [0, 0], dn = n - n0, dc = Math.max(0, c - c0); if (dn <= 0 || dn > 200) return; kerja(w, t, app, x, dn, Math.min(dn, dc)); if (dn > dc) salah.push([x, dn - dc]); });
    if (JSON.stringify(w) !== JSON.stringify(baca(u, k, 'kerja'))) tulis(u, k, 'kerja', buang(w));
    const lang = (document.documentElement.lang || 'ms').startsWith('en') ? 'en' : 'ms';
    for (const [x, n] of salah) { const p = tempat(app, x); if (!p) continue; try { const b = await bank(app, p.lv, lang), T = b && dalam(b.d, p.lv, p.t); if (T) salahPadaSkrin(b.d[T], Math.min(n, 10), document).forEach((q) => catat(u, k, app, p.lv, b.l, T, q)); } catch (e) { /* luar talian: dilangkau */ } }
  }

  // ---------- masa dan kerja setiap hari ----------
  const buang = (o) => { Object.keys(o).sort().slice(0, -SIMPAN_HARI).forEach((d) => delete o[d]); return o; };
  const kerja = (w, t, app, topik, n, c) => { const i = [peranti(), app, topik].join('|'), d = (w[t] = w[t] || {}), e = d[i] || { n: 0, c: 0 }; d[i] = { n: e.n + n, c: e.c + c }; };
  /** Satu soalan dijawab di luar app (tugasan, permainan, betulkan kesilapan). */
  const satu = (u, k, app, topik, betul) => { const w = baca(u, k, 'kerja'); kerja(w, BM.day(), app, topik, 1, betul ? 1 : 0); tulis(u, k, 'kerja', buang(w)); };
  let J = null, sentuh = 0;
  const tuang = () => { if (!J || !J.s) return; const m = baca(J.u, J.k, 'masa'), t = BM.day(), i = peranti() + '|' + J.app, d = (m[t] = m[t] || {}); d[i] = (d[i] || 0) + J.s; J.s = 0; tulis(J.u, J.k, 'masa', buang(m)); };
  /** Kira masa untuk app ini. Masa hanya berjalan apabila halaman dilihat dan murid masih menyentuh skrin, atau video sedang dimainkan. */
  function jam(u, k, app) {
    if (J && J.u === u && J.k === k && J.app === app) return; tuang(); if (!J) { ['pointerdown', 'keydown', 'scroll', 'touchmove', 'pointermove'].forEach((e) => addEventListener(e, () => { sentuh = Date.now(); }, { passive: true, capture: true })); addEventListener('pagehide', tuang);
      setInterval(() => { if (!J || !J.app || document.visibilityState === 'hidden') return; const main = [...document.querySelectorAll('video,audio')].some((v) => !v.paused && !v.ended && !v.loop); if (Date.now() - sentuh > DIAM * 1000 && !main) return; J.s += LANGKAH; if (J.s >= 60) tuang(); }, LANGKAH * 1000); }
    sentuh = Date.now(); J = { u, k, app, s: 0 };
  }
  const berhenti = () => { tuang(); if (J) J.app = ''; };

  // ---------- ringkasan mingguan ----------
  /** apps = medan `apps` daripada BM.F.card (anak sendiri) atau rekod ahli kelas/keluarga. sejak = masa rekod itu dibuat. */
  function ringkas(apps, at = Date.now()) {
    const had = new Date(); had.setDate(had.getDate() - 6); const awal = BM.day(had), hari = new Set(), masa = [], T = TOPIK(), mg = [], sm = []; let s = 0, n = 0, c = 0;
    Object.entries(apps || {}).forEach(([a, x]) => { if (!SUBJEK[a] || !x) return; const w = x.w || {}, hr = Object.entries(w.h || {}).filter(([d]) => d >= awal && d <= BM.day()); let sa = 0;
      hr.forEach(([d, v]) => { hari.add(d); sa += +v || 0; }); if (sa) { s += sa; masa.push([a, sa]); }
      if (hr.length) Object.entries(w.t || {}).forEach(([k, v]) => { const [q, b] = v || [], N = +q || 0, C = Math.min(N, +b || 0); n += N; c += C; if (N >= 5 && (T[a] || {})[k]) mg.push({ a, k, s: Math.round((C / N) * 100) }); });
      Object.entries(x.t || {}).forEach(([k, v]) => { if ((T[a] || {})[k]) sm.push({ a, k, s: Math.min(100, Math.max(0, +v || 0)) }); }); });
    const pelan = Object.keys((((apps || {})._pelan || {}).h) || {}).filter((d) => d >= awal && d <= BM.day()).length, pilih = (l) => ({ kuat: l.filter((x) => x.s >= 80).sort((p, q) => q.s - p.s).slice(0, 3), lemah: l.filter((x) => x.s < 70).sort((p, q) => p.s - q.s).slice(0, 3) }), m = pilih(mg), a = pilih(sm);
    return { awal, pelan, hari: hari.size, saat: s, n, c, masa: masa.sort((p, q) => q[1] - p[1]), kuat: m.kuat.length ? m.kuat : a.kuat, lemah: m.lemah.length ? m.lemah : a.lemah, kuatMinggu: !!m.kuat.length, lemahMinggu: !!m.lemah.length, at };
  }

  // ---------- kuiz penempatan ----------
  const JUMLAH = 10;
  /** Tahap subjek yang ada soalan. Bahasa untuk pemula tiada tahap, jadi tiada kuiz. */
  const tahapApp = async (app) => Object.keys((await ambil('senarai'))[app] || {}).map(Number).filter(Boolean).sort((a, b) => a - b);
  const subjekTahap = async (y) => { const S = await ambil('senarai'); return Object.keys(SUBJEK).filter((i) => { const s = SUBJEK[i]; return s[5] !== 'b' && ['ada', 'luar'].includes(s[8]) && s[5] === (y > 6 ? 'm' : 'r') && y >= s[6] && y <= s[7] && Object.keys(S[i] || {}).length > 1; }); };
  /* Bagi setiap tahap yang mungkin (termasuk "di bawah tahap paling rendah"), simpan sejauh mana ia sepadan dengan jawapan murid: soalan pada atau di bawah
     tahapnya biasanya betul (BETUL), soalan di atasnya hanya betul jika diteka (TEKA). Soalan seterusnya datang dari tahap yang paling belum pasti. */
  const BETUL = 0.9, TEKA = 0.33;
  function kuiz(tahap, y) { const v = y > 6 ? y - 6 : y, z = { tahap, log: [], i: tahap.indexOf(tahap.reduce((a, b) => (Math.abs(b - v) < Math.abs(a - v) ? b : a))) }; z.w = [0.5, ...tahap.map((x, j) => (j === z.i ? 2 : 1))]; return z; }
  function langkah(z, betul) { z.log.push([z.tahap[z.i], betul ? 1 : 0]); z.w = z.w.map((w, j) => { const p = j > z.i ? BETUL : TEKA; return w * (betul ? p : 1 - p); }); const n = z.w.reduce((a, b) => a + b, 0); z.w = z.w.map((w) => w / n);
    let atas = 0, dekat = 2; for (let j = z.tahap.length; j > 0; j--) { atas += z.w[j]; const d = Math.abs(atas - 0.5); if (d < dekat) { dekat = d; z.i = j - 1; } } return z.log.length >= JUMLAH; }
  /** Tahap yang paling sepadan dengan semua jawapan. */
  const cadang = (z) => z.tahap[Math.max(0, z.w.indexOf(Math.max(...z.w)) - 1)];
  async function soalanTahap(app, lv, lang, guna) { const b = await bank(app, lv, lang), l = kocok(Object.entries(b.d).flatMap(([t, a]) => a.map((q) => ({ t: kunciTopik(app, lv, t), q })))).filter((x) => !guna.includes(cap(x.q))), topik = {}; // utamakan topik yang belum keluar
    guna.topik = guna.topik || []; l.forEach((x) => { topik[x.t] = topik[x.t] || x; }); const x = kocok(Object.values(topik)).find((v) => !guna.topik.includes(v.t)) || l[0]; if (x) { guna.push(cap(x.q)); guna.topik.push(x.t); } return x; }
  const simpanTahap = (u, k, app, lv) => { const t = baca(u, k, 'tahap'); t[app] = { ...t[app], [BM.day()]: lv }; tulis(u, k, 'tahap', t); };
  const tahapAkhir = (u, k, app) => { const t = baca(u, k, 'tahap')[app] || {}, d = Object.keys(t).sort().pop(); return d ? t[d] : 0; };

  window.BM_ULANG = { JEDA, JUMLAH, SEMAK, baca, tulis, ambil, bank, dalam, tempat, kunciTopik, cari, semula, terbuka, teks, cap, kocok, catat, jawab, giliran, menunggu, muat, salahPadaSkrin, mula, semak, satu, jam, berhenti, tuang, ringkas, tahapApp, subjekTahap, kuiz, langkah, cadang, soalanTahap, simpanTahap, tahapAkhir };
})();
