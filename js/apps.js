/* Senarai subjek BelajarMagik. Untuk menambah subjek: letak foldernya dalam apps/, tambah satu baris di SUBJEK dan satu di SIMPAN,
   tambah sumbernya dalam tools/build.js, kemudian jalankan: node tools/build.js */
(function () {
  // id: [nama app, subjek BM, subjek EN, tahap ms, tahap en, peringkat (r|m|b), tahun minimum, tahun maksimum, status]
  // Tahun 1–6 = 1–6, Tingkatan 1–5 = 7–11. Status: 'ada' | 'luar' (dibuka di laman MateMagik) | 'nanti' | 'semak' (menunggu ustaz/ustazah)
  const SUBJEK = {
    mm: ['MateMagik', 'Matematik', 'Mathematics', 'Tahun 1–6', 'Year 1–6', 'r', 1, 6, 'ada'],
    bm: ['BahasaMagik', 'Bahasa Melayu', 'Bahasa Melayu', 'Tahun 1–6', 'Year 1–6', 'r', 1, 6, 'ada'],
    en: ['EnglishMagik', 'Bahasa Inggeris', 'English', 'Tahun 1–6', 'Year 1–6', 'r', 1, 6, 'ada'],
    sn: ['SainsMagik', 'Sains', 'Science', 'Tahun 1–6', 'Year 1–6', 'r', 1, 6, 'ada'],
    sj: ['SejarahMagik', 'Sejarah', 'History', 'Tahun 4–6', 'Year 4–6', 'r', 4, 6, 'ada'],
    rb: ['RekaMagik', 'Reka Bentuk dan Teknologi', 'Design and Technology', 'Tahun 4–6', 'Year 4–6', 'r', 4, 6, 'ada'],
    pi: ['NurIlmu', 'Pendidikan Islam', 'Islamic Education', 'Tahun 1–6', 'Year 1–6', 'r', 1, 6, 'semak'],
    mz: ['MuzikMagik', 'Pendidikan Muzik', 'Music', 'Tahun 1–6', 'Year 1–6', 'r', 1, 6, 'ada'],
    m2: ['MateMagik Menengah', 'Matematik', 'Mathematics', 'Tingkatan 1–5', 'Form 1–5', 'm', 7, 11, 'ada'],
    b2: ['BahasaMagik Menengah', 'Bahasa Melayu', 'Bahasa Melayu', 'Tingkatan 1–5', 'Form 1–5', 'm', 7, 11, 'ada'],
    e2: ['EnglishMagik Menengah', 'Bahasa Inggeris', 'English', 'Tingkatan 1–5', 'Form 1–5', 'm', 7, 11, 'ada'],
    n2: ['SainsMagik Menengah', 'Sains', 'Science', 'Tingkatan 1–5', 'Form 1–5', 'm', 7, 11, 'ada'],
    s2: ['SejarahMagik Menengah', 'Sejarah', 'History', 'Tingkatan 1–5', 'Form 1–5', 'm', 7, 11, 'ada'],
    g2: ['GeografiMagik Menengah', 'Geografi', 'Geography', 'Tingkatan 1–5', 'Form 1–5', 'm', 7, 11, 'ada'],
    am: ['AddMathMagik', 'Matematik Tambahan', 'Additional Mathematics', 'Tingkatan 4–5', 'Form 4–5', 'm', 10, 11, 'ada'],
    fz: ['FizikMagik', 'Fizik', 'Physics', 'Tingkatan 4–5', 'Form 4–5', 'm', 10, 11, 'ada'],
    km: ['KimiaMagik', 'Kimia', 'Chemistry', 'Tingkatan 4–5', 'Form 4–5', 'm', 10, 11, 'ada'],
    bi: ['BioMagik', 'Biologi', 'Biology', 'Tingkatan 4–5', 'Form 4–5', 'm', 10, 11, 'ada'],
    ak: ['AkaunMagik', 'Prinsip Perakaunan', 'Principles of Accounting', 'Tingkatan 4–5', 'Form 4–5', 'm', 10, 11, 'ada'],
    r2: ['RekaMagik Menengah', 'Reka Bentuk dan Teknologi', 'Design and Technology', 'Tingkatan 1–3', 'Form 1–3', 'm', 7, 9, 'ada'],
    p2: ['', 'Pendidikan Islam', 'Islamic Education', 'Tingkatan 1–5', 'Form 1–5', 'm', 7, 11, 'semak'],
    z2: ['MuzikMagik Menengah', 'Pendidikan Muzik', 'Music', 'Tingkatan 1–5', 'Form 1–5', 'm', 7, 11, 'ada'],
    ta: ['TamilMagik', 'Bahasa Tamil', 'Tamil', 'Untuk pemula', 'For beginners', 'b', 1, 11, 'ada'],
    zh: ['MandarinMagik', 'Bahasa Mandarin', 'Mandarin', 'Untuk pemula', 'For beginners', 'b', 1, 11, 'ada'],
    ar: ['ArabMagik', 'Bahasa Arab', 'Arabic', 'Untuk pemula', 'For beginners', 'b', 1, 11, 'ada'],
    de: ['DeutschMagik', 'Bahasa Jerman', 'German', 'Untuk pemula', 'For beginners', 'b', 1, 11, 'ada'],
    ja: ['JepunMagik', 'Bahasa Jepun', 'Japanese', 'Untuk pemula', 'For beginners', 'b', 1, 11, 'ada'],
  };
  /* Bahasa kandungan. Subjek dalam senarai ini satu bahasa sahaja, walaupun laman dalam bahasa lain; subjek lain dwibahasa.
     Senarai ini ditetapkan oleh pemilik laman (24 Disember 2026). */
  const SATU_BAHASA = { bm: 'ms', b2: 'ms', sj: 'ms', s2: 'ms', rb: 'ms', r2: 'ms', mz: 'ms', z2: 'ms', g2: 'ms', pi: 'ms', p2: 'ms', en: 'en', e2: 'en' };
  const bahasa = (app, lang) => SATU_BAHASA[app] || (lang === 'en' ? 'en' : 'ms');
  const IKON = { b2: 'bm', e2: 'en', n2: 'sn', r2: 'rb', p2: 'pi', z2: 'mz' }; // subjek menengah guna ikon rendah
  const WARNA = { ta: '#c2185b,#ff8f00', zh: '#c8102e,#ffc53d', ar: '#7a3fc4,#d65db1', de: '#d7263d,#ffc21a', ja: '#d93a5e,#ff8f6b' };

  const NOW = () => Date.now(), ID = 'saya', clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const J = (g, k, d) => { try { const v = JSON.parse(g(k)); return v == null ? d : v; } catch (e) { return d; } };
  const strk = () => ({ last: '', count: 0 });
  /* Setiap app menyimpan satu profil murid. `cur` = kunci profil semasa, `key` = profil, `list` = senarai, `make` = profil baharu,
     `lv` = tukar Tahun/Tingkatan pada profil sedia ada, `top` = [bilangan soalan, betul, terbaik %] bagi setiap topik. */
  const unitTop = (p) => { const o = {}; for (const k in p.units || {}) { const u = p.units[k] || {}; o[k] = [u.n || 0, u.c || 0, u.best || 0]; } return o; };
  const std = (pre, cur, json, make, lv, extra) => ({ pre, cur: pre + cur, json, key: pre + 'p_' + ID, list: pre + 'list', nm: 'name', make, lv, top: unitTop, langKey: pre + 'lang', ...extra });
  const tahun = (a) => (y) => clamp(y, a, 6);
  const sekolah = (pre, min, map) => { const T = (y) => { const t = tahun(min)(y); return map ? map(t) : t; };
    return std(pre, 'current', false, (n, y) => ({ id: ID, name: n, dob: '', tahunAuto: false, tahun: T(y), createdAt: NOW(), updatedAt: NOW(), xp: 0, streak: strk(), units: {}, tests: [], games: {}, sound: true }), (p, y) => { p.tahun = T(y); p.tahunAuto = false; }); };
  const form = (y) => clamp(y - 6, 4, 5);
  const ratio = (n, c) => (n ? Math.round((c / Math.max(n, 10)) * 100) : 0); // app yang tidak simpan markah terbaik: perlu sekurang-kurangnya 10 soalan
  /* App menengah menyimpan Tingkatan 1–5 dalam `tahun` */
  const menengah = (pre, max) => { const T = (y) => clamp(y - 6, 1, max); return std(pre, 'current', false, (n, y) => ({ id: ID, name: n, dob: '', tahunAuto: false, tahun: T(y), createdAt: NOW(), updatedAt: NOW(), xp: 0, streak: strk(), units: {}, tests: [], games: {}, sound: true }), (p, y) => { p.tahun = T(y); p.tahunAuto = false; }); };
  /* BioMagik dan SainsMagik Menengah berkongsi susunan simpanan yang sama */
  const bab = (pre, f) => std(pre, 'cur', true, (n, y) => ({ id: ID, name: n, form: f(y), guest: false, xp: 0, st: { d: '', n: 0 }, ch: {}, tests: [], day: {}, seen: {}, g: {} }), (p, y) => { p.form = f(y); }, {
      top: (p) => { const o = {}; for (const k in p.ch || {}) { const u = p.ch[k]; o[k] = [u.n || 0, u.c || 0, u.b || 0]; } return o; } });
  const SIMPAN = {
    bm: sekolah('bm_', 1), en: sekolah('em_', 1), sj: sekolah('sj_', 4), rb: sekolah('rk_', 4), mz: sekolah('mz_', 1),
    b2: menengah('bmm_', 5), e2: menengah('emm_', 5), s2: menengah('sjm_', 5), g2: menengah('ggm_', 5), r2: menengah('rt_', 3), z2: menengah('mm_', 5),
    // Kurikulum 2027 menukar Sains Tahun 1; app Sains menamakannya tahun 7
    sn: sekolah('sm_', 1, (t) => (t === 1 && new Date().getFullYear() >= 2027 ? 7 : t)),
    ta: std('tm_', 'current', false, (n) => ({ id: ID, name: n, lv: 1, createdAt: NOW(), xp: 0, streak: strk(), units: {}, words: {}, tests: [], games: {}, stickers: {}, showRo: true, showTr: true })),
    ja: std('jp_', 'current', false, (n) => ({ id: ID, name: n, createdAt: NOW(), xp: 0, streak: strk(), units: {}, tests: {}, stamps: {}, kana: {}, miss: {}, games: {}, stickers: {} })),
    ar: std('arm_', 'cur', true, (n) => ({ id: ID, name: n, xp: 0, streak: 0, units: {}, games: {}, stage: 1 })),
    zh: std('mdr_', 'cur', true, (n) => ({ id: ID, name: n, createdAt: NOW(), xp: 0, streak: strk(), units: {}, tests: [], games: {}, stickers: {}, writes: {}, talks: {} })),
    de: std('dm_', 'current', true, (n) => ({ id: ID, name: n, createdAt: NOW(), xp: 0, streak: strk(), units: {}, tests: [], games: {}, stickers: {}, talks: {}, said: {}, lv: 1 })),
    ak: std('am_', 'cur', true, (n, y) => ({ id: ID, name: n, form: form(y), xp: 0, streak: 0, last: '', ch: {}, dr: {}, gm: {}, papers: [] }), (p, y) => { p.form = form(y); }, {
      top: (p, T) => { const o = {}; for (const k in T) { const c = (p.ch || {})[k] || {}, ds = (T[k][3] || []).map((d) => (p.dr || {})[d] || 0), a = [c.best || 0, ...ds]; if (c.n || ds.some(Boolean)) o[k] = [(c.n || 0) + ds.filter(Boolean).length, c.c || 0, Math.round(a.reduce((x, v) => x + v, 0) / a.length)]; } return o; } }),
    bi: bab('bio_', form), n2: bab('snm_', (y) => clamp(y - 6, 1, 5)),
    fz: { pre: 'fz_', key: 'fz_state', langKey: 'fz_lang', inner: 'user', make: (n, y) => ({ user: { name: n, form: form(y) }, xp: 0, log: {}, sub: {}, read: {}, days: [], k1: [], k2: {}, best: {} }),
      sign: (p, n, y) => { p.user = { ...(p.user || {}), name: n, form: form(y) }; }, top: (p) => { const o = {}; for (const k in p.log || {}) { const [n, c] = p.log[k]; o[k] = [n, c, ratio(n, c)]; } return o; } },
    am: { pre: 'addmathmagik', key: 'addmathmagik.v1', inner: 'name', make: (n, y, lang) => ({ lang, name: n, pr: {}, hist: [], paper: null, prac: null, best: {} }),
      sign: (p, n) => { p.name = n; }, top: (p, T) => { const o = {}; for (const k in T) { let n = 0, c = 0, m = 0; const gs = T[k][3] || []; gs.forEach((g) => { const [ok, all] = (p.pr || {})[g] || [0, 0]; n += all; c += ok; m += Math.min(2, ok); }); if (n) o[k] = [n, c, Math.round((m / (2 * gs.length)) * 100)]; } return o; } },
    km: { pre: 'km_', key: 'km_d_' + ID, langKey: 'km_lang', users: 'km_users', cur: 'km_cur', json: true, make: () => ({ xp: 0, read: {}, st: {}, hist: [], days: [], wrong: [], last: '', daily: '' }),
      top: (p) => { const o = {}; for (const k in p.st || {}) { const [n, c] = p.st[k]; o[k] = [n, c, ratio(n, c)]; } return o; } },
  };

  /* MateMagik (js/mate.js): kunci profil mengikut id rekod MateMagik murid itu. Tidak disenaraikan dalam SIMPAN kerana ringkasannya dibaca daripada bmk.mate. */
  const MATE = { mm: { cur: 'mm_current', pre: 'mm_p_', langKey: 'mm_lang', top: unitTop }, m2: { cur: 'mmm_cur', pre: 'mmm_p_', langKey: 'mm_lang', top: (p) => unitTop({ units: p.ch }) } };
  const kunci = (app, g) => (SIMPAN[app] ? SIMPAN[app].key : MATE[app] ? MATE[app].pre + (app === 'mm' ? String(g(MATE[app].cur)).toLowerCase() : g(MATE[app].cur)) : '');
  /** Pastikan app ada profil murid ini (nama + Tahun) sebelum ia dibuka. g/s = baca/tulis storan app itu. */
  function seed(app, g, s, kid, year, lang) {
    const a = SIMPAN[app]; if (!a) return;
    const old = J(g, a.key, null), mark = kid.name + '|' + year, was = g('_tanda');
    let p = old || a.make(kid.name, year, lang);
    if (!old && a.langKey && !g(a.langKey)) s(a.langKey, lang);
    if (old && was !== mark) { if (a.nm) p[a.nm] = kid.name; if (a.lv) a.lv(p, year); }
    if (a.sign && (!old || was !== mark || !p[a.inner])) a.sign(p, kid.name, year);
    if (!old || was !== mark || a.sign) s(a.key, JSON.stringify(p));
    if (a.list) s(a.list, JSON.stringify([ID]));
    if (a.users) s(a.users, JSON.stringify([{ id: ID, n: kid.name, f: form(year) }]));
    if (a.cur) s(a.cur, a.json ? JSON.stringify(ID) : ID);
    if (was !== mark) s('_tanda', mark);
  }
  /** Ringkasan satu app: { xp, t: { topik: [soalan, betul, terbaik%] } } */
  function read(app, g) {
    const a = SIMPAN[app] || MATE[app], p = a && J(g, kunci(app, g), null); if (!p) return null;
    let t = {}; try { t = a.top(p, (window.BM_TOPIK || {})[app] || {}); } catch (e) { /* profil rosak: anggap kosong */ }
    return { xp: p.xp || 0, t };
  }
  /** Alamat nota satu topik dalam app subjeknya, atau '' jika app itu dibuka di halaman depannya sahaja. */
  const nota = (i, k) => { const p = k.indexOf('-'), a = k.slice(0, p), b = k.slice(p + 1);
    if (['mm', 'bm', 'en', 'sn', 'sj', 'rb', 'mz', 'b2', 'e2', 's2', 'g2', 'r2', 'z2'].includes(i)) return `apps/${i}/index.html#/unit/${a}/${b}`;
    if (i === 'm2') return `apps/m2/index.html#/bab/${a}/${b}`; if (['fz', 'bi', 'n2', 'ak', 'km'].includes(i)) return `apps/${i}/index.html#bab-${k}`; return i === 'am' ? `apps/am/index.html#${k}` : ''; };
  const TANPA_ALBUM = ['am', 'fz', 'km', 'bi', 'ak', 'n2', 'ar', 'm2']; // app yang tiada album pelekat sendiri: bridge.js memberi pelekat untuknya
  /* Profil dan Tetapan dikongsi (index.html#profil). `hala` = laluan profil lama setiap app: dibuka di halaman bersama.
     KEKAL = app yang halaman profilnya mengandungi kemajuan atau panduan subjek: halaman itu kekal dengan nama baharu, tanpa tetapan. */
  const KEKAL = { am: ['📈', 'Kemajuan', 'Progress'], km: ['📈', 'Kemajuan', 'Progress'], ar: ['📈', 'Kemajuan', 'Progress'], de: ['📈', 'Kemajuan', 'Progress'], zh: ['📈', 'Kemajuan', 'Progress'], ja: ['📈', 'Kemajuan', 'Progress'], ta: ['📖', 'Panduan', 'Guide'], ak: ['ℹ️', 'Sumber', 'Sources'] };
  const LAGI = { m2: [['#/kad', 'Kad Pemain', 'Player Card'], ['#/sijil', 'Sijil saya', 'My certificates']], bi: [['#laporan', 'Laporan', 'Report']], n2: [['#laporan', 'Laporan', 'Report']] }; // pautan yang dahulu hanya ada pada halaman profil app itu
  const bunyi = (app) => (MATE[app] ? 'mm_sound' : ['am', 'km', 'ak'].includes(app) || !SIMPAN[app] ? '' : SIMPAN[app].pre + 'sound');
  window.BM_APPS = { nota, SATU_BAHASA, bahasa, KEKAL, LAGI, bunyi, SUBJEK, IKON, WARNA, SIMPAN, MATE, kunci, TANPA_ALBUM, seed, read };
})();
