/* Permainan bersama: Geng Haiwan Piksel, Kancil Kilat dan Kedai Haiwan, dengan soalan daripada semua subjek murid.
   Disimpan sebagai app '_laman':
     haiwan { e, own: { haiwan: { warna: 1 } }, lv: { peringkat: bintang }, kk: { peringkat: bintang }, kb: { peringkat: -saat }, ... }
     soalan  senarai subjek pilihan murid, contoh "bm,sn"
   Peranti berlainan digabungkan dengan BM.merge (nombor lebih besar menang). Jadi syiling disimpan sebagai jumlah yang PERNAH dikumpul (e),
   dan baki dikira semula: e tolak harga semua yang sudah dibeli. Dengan itu syiling yang sudah dibelanjakan tidak kembali selepas penyegerakan. */
(function () {
  const BM = window.BM, A = window.BM_APPS, { SUBJEK } = A, base = (u, k) => BM.base(u, k, '_laman');
  const obj = (x) => (x && typeof x === 'object' && !Array.isArray(x) ? x : {});

  // ---------- simpanan ----------
  const harga = (own, AN) => Object.entries(obj(own)).reduce((n, [a, ks]) => { const x = AN[a]; return x ? n + (x.cost || 0) + Object.keys(ks).reduce((m, k) => m + ((x.skins.find((s) => s[0] === k) || [])[3] || 0), 0) : n; }, 0);
  /** simpanan permainan -> bentuk yang selamat digabungkan */
  function enc(s, AN) {
    if (!s) return null; const o = { v: 1, t: +s.t || 0, own: {}, lv: {}, kk: {}, kb: {}, music: s.music === false ? 'tidak' : 'ya' };
    Object.entries(obj(s.own)).forEach(([a, ks]) => { o.own[a] = Object.fromEntries((ks || []).map((k) => [k, 1])); });
    ['lv', 'kk'].forEach((f) => Object.entries(obj(s[f])).forEach(([k, r]) => { if (r && r.done) o[f][k] = r.stars || 0; if (f === 'kk' && r && r.best) o.kb[k] = -r.best; }));
    ['top', 'ktop'].forEach((k) => { if (s[k]) o[k] = +s[k]; }); ['sel', 'ksel', 'seen', 'tried', 'trial'].forEach((k) => { if (s[k] != null) o[k] = s[k]; }); if (Array.isArray(s.party)) o.party = JSON.stringify(s.party);
    o.e = (+s.coins || 0) + harga(o.own, AN); return o;
  }
  function dec(o, AN) {
    if (!o) return null; const s = { t: o.t || 0, coins: Math.max(0, Math.round((o.e || 0) - harga(o.own, AN))), own: {}, lv: {}, kk: {}, music: o.music !== 'tidak' };
    Object.entries(obj(o.own)).forEach(([a, ks]) => { s.own[a] = Object.keys(ks); }); if (!s.own.kucing) s.own.kucing = ['oren'];
    Object.entries(obj(o.lv)).forEach(([k, n]) => { s.lv[k] = { done: true, stars: n }; });
    Object.entries(obj(o.kk)).forEach(([k, n]) => { s.kk[k] = { done: true, stars: n, ...(obj(o.kb)[k] ? { best: -o.kb[k] } : {}) }; });
    ['top', 'ktop', 'sel', 'ksel', 'seen', 'tried', 'trial'].forEach((k) => { if (o[k] != null) s[k] = o[k]; }); try { s.party = JSON.parse(o.party || '[]'); } catch (e) { s.party = []; } return s;
  }
  const simpan = (u, k) => BM.jget(base(u, k) + 'haiwan', null);
  /** Kemajuan murid, digabungkan dengan kemajuan permainan yang sama dalam MateMagik. */
  const baca = (u, k, AN) => { const m = BM.jget(`bmu.mate.${u}.${k}`, null) || {}; return dec([(m.mm || {}).pk, (m.m2 || {}).pk, ...BM.jget(`bmu.pkx.${u}.${k}`, [])].filter(Boolean).reduce((o, p) => BM.merge(o, enc(p, AN)), simpan(u, k)), AN); };
  const tulis = (u, k, s, AN) => { const key = base(u, k) + 'haiwan', n = JSON.stringify(BM.merge(enc(s, AN), simpan(u, k))); if (n === BM.get(key)) return false; BM.set(key, n); BM.dirty(u, k, '_laman'); return true; };
  /** { a: peringkat tertinggi Piksel, k: peringkat tertinggi Kancil, b: jumlah bintang } */
  const ringkas = (u, k) => { const h = simpan(u, k) || {}, m = BM.jget(`bmu.mate.${u}.${k}`, null) || {}, o = { lv: { ...obj(h.lv) }, kk: { ...obj(h.kk) } };
    [(m.mm || {}).pk, (m.m2 || {}).pk, ...BM.jget(`bmu.pkx.${u}.${k}`, [])].forEach((p) => ['lv', 'kk'].forEach((f) => Object.entries(obj(p && p[f])).forEach(([i, r]) => { if (r && r.done) o[f][i] = Math.max(+o[f][i] || 0, +r.stars || 0); }))); // supaya kemajuan MateMagik kelihatan sebelum permainan dibuka
    const n = (x) => Object.values(obj(x)).reduce((a, b) => a + (+b || 0), 0), d = (x) => Object.keys(obj(x)).length; return { a: d(o.lv), k: d(o.kk), b: n(o.lv) + n(o.kk) }; };

  // ---------- subjek ----------
  const boleh = (y) => Object.keys(SUBJEK).filter((i) => { const s = SUBJEK[i]; return ['ada', 'luar'].includes(s[8]) && (s[5] === 'b' || (s[5] === (y > 6 ? 'm' : 'r') && y >= s[6] && y <= s[7])); });
  /** Subjek yang disoal: pilihan murid, atau semua subjek Tahun itu dan bahasa yang pernah dipelajari. */
  function subjek(u, k) { const all = boleh(BM.year(k)), p = BM.jget(base(u, k.id) + 'soalan', null); if (typeof p === 'string') { const l = p.split(',').filter((i) => all.includes(i)); if (l.length) return l; } const pr = BM.progress(u, k); return all.filter((i) => SUBJEK[i][5] !== 'b' || (pr[i] && pr[i].n)); }
  const setSubjek = (u, k, l) => { BM.jset(base(u, k.id) + 'soalan', l.join(',')); BM.dirty(u, k.id, '_laman'); };

  // ---------- soalan ----------
  const fail = {}, ambil = (f) => (fail[f] = fail[f] || fetch(`${BM.root}soalan/${f}.json`).then((r) => (r.ok ? r.json() : Promise.reject(new Error(f)))).catch((e) => { delete fail[f]; throw e; }));
  /** Muat soalan subjek itu. Memulangkan [{ app, topik, soalan: [[q, [betul, salah...], sebab]] }] */
  async function muat(apps, y, lang) {
    const S = await ambil('senarai'), out = [];
    await Promise.all(apps.map(async (app) => { const s = SUBJEK[app], v = Math.min(s[7], Math.max(s[6], y)), lv = s[5] === 'b' ? 0 : v > 6 ? v - 6 : v, n = (S[app] || {})[lv]; if (!n) return;
      const l = n === 2 && lang === 'en' ? 'en' : 'ms'; try { const d = await ambil(`${app}-${lv}-${l}`); out.push({ app, topik: d, lv, l }); } catch (e) { /* subjek ini belum disimpan pada peranti */ } }));
    return out;
  }
  const rnd = (a) => a[Math.floor(Math.random() * a.length)];
  /** Pilih satu soalan rawak: subjek dahulu, kemudian topik, supaya subjek kecil juga kerap keluar. `lepas` = soalan yang baru keluar. */
  function pilih(bank, lepas) { let x = null; for (let i = 0; i < 30 && bank.length; i++) { const b = rnd(bank), t = rnd(Object.keys(b.topik)), q = rnd(b.topik[t]); x = { app: b.app, lv: b.lv, l: b.l, asal: q, topik: t, kunci: ((window.BM_TOPIK || {})[b.app] || {})[t] ? t : `${b.lv}-${t}`, q: q[0], betul: q[1][0], pilihan: q[1], sebab: q[2] }; if (!lepas.includes(q[0])) break; } if (x) { lepas.push(x.q); if (lepas.length > 60) lepas.shift(); } return x; }

  window.BM_MAIN = { enc, dec, baca, tulis, ringkas, boleh, subjek, setSubjek, muat, pilih };
})();
