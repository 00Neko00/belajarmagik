/* Halaman permainan: #/piksel, #/kancil, #/piksel?shop=1 dan pautan bilik lumba #/piksel?room=KOD. Keluar = kembali ke #main di laman utama. */
(function () {
  const BM = window.BM, M = window.BM_MAIN, A = window.BM_APPS, F = BM.F, se = BM.sesi(), kid = BM.kid(), en = !!se && se.lang === 'en';
  document.documentElement.lang = en ? 'en' : 'ms'; window.L = (m, e) => (en ? e : m); const L = window.L;
  // app Android: landscape.js memutar telefon dan menyembunyikan bar sistem melalui AndroidBridge, seperti dalam app MateMagik
  const apk = window.BMApkNative; if (apk && !window.AndroidBridge) window.AndroidBridge = { appVersion: () => '', setLandscape: (x) => apk.setLandscape(!!x) };
  const uid = se && se.uid, guest = !se || uid === BM.GUEST, year = kid ? BM.year(kid) : 1, dari = sessionStorage.getItem('bmu.balik'), balik = kid && dari && (A.SIMPAN[dari] || A.MATE[dari]) ? `../apps/${dari}/index.html` : '../index.html#main'; // dibuka dari app subjek: keluar ke app itu
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const bk = (x) => `<span>${x}</span>`; // satu bungkusan supaya pecahan dan tulisan lain tidak terpisah
  const U = window.BM_ULANG; let bank = [], t1 = 0, kini = null, busy = false, tM = Date.now(); const lepas = [];

  // ---- simpan ke akaun, seperti bridge.js ----
  async function push() { if (guest || !kid || busy) return; clearTimeout(t1); busy = true; try { await F.init(); if (F.user && F.user.uid === uid) await F.push(uid, kid.id, '_laman', true); } catch (e) { /* cuba lagi pada simpanan seterusnya atau di laman utama */ } if (Date.now() - tM > 6e4 || document.visibilityState === 'hidden') { tM = Date.now(); await BM.mate.mainan(uid).catch(() => {}); } busy = false; }
  const nanti = () => { if (!guest) { clearTimeout(t1); t1 = setTimeout(push, 4000); } };
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') push(); });

  // ---- lumba dalam talian: guna log masuk sedia ada, atau log masuk tanpa nama pada app Firebase yang berasingan ----
  window.Sync = { clean: BM.clean, tidy: BM.tidy, get user() { return F.user; }, get db() { return F.db; }, async liveApp() { await F.init(); if (this._l) return this._l;
    const app = firebase.apps.find((a) => a.name === 'bmu-lumba') || firebase.initializeApp(window.BM_CONFIG.firebase, 'bmu-lumba'), auth = app.auth(), db = app.firestore();
    if (window.BM_EMU) { auth.useEmulator('http://127.0.0.1:9099', { disableWarnings: true }); db.useEmulator('127.0.0.1', 8089); }
    await new Promise((ok) => { const off = auth.onAuthStateChanged(() => { off(); ok(); }); });
    if (!auth.currentUser) { try { await auth.signInAnonymously(); } catch (e) { throw new Error(/network/.test(e.code) ? L('Tiada sambungan internet.', 'No internet connection.') : L('Main sebagai tetamu belum dibuka. Sila log masuk.', 'Guest play is not open yet. Please log in.')); } }
    return (this._l = { auth, db, uid: auth.currentUser.uid }); } };

  function cfg() {
    const AN = Object.fromEntries(window.PIKSEL.ANIMALS.map((a) => [a.id, a]));
    const HARGA = Object.fromEntries(window.PIKSEL.ANIMALS.map((a) => [a.id, { cost: a.cost || 0, skins: a.skins.map((x) => [x[0], 0, 0, x[3] || 0]) }])); // untuk membawa syiling kembali ke rekod MateMagik
    return { mode: 'bmk', pid: kid ? kid.id : 'tetamu', grade: year > 6 ? year - 6 : 1, name: kid ? kid.name : L('Tetamu', 'Guest'), back: '#/', shop: '#/piksel?shop=1', kancil: '#/kancil',
      cloud: () => (kid ? M.baca(uid, kid.id, AN) : null), sync: (s) => { if (!kid) return; if (!guest) BM.jset(`bmu.pk.${uid}.${kid.id}`, { AN: HARGA }); if (M.tulis(uid, kid.id, s, AN)) nanti(); },
      genQ: () => { const x = M.pilih(bank, lepas); kini = x; if (!x) return null; const t = (window.BM_TOPIK[x.app] || {})[x.kunci], s = A.SUBJEK[x.app]; return { q: `<small class="pk-subj">${esc(L(s[1], s[2]))}${t ? ' · ' + esc(L(t[0], t[1])) : ''}</small>${x.q}`, choices: x.pilihan.map(bk), answer: bk(x.betul), steps: x.sebab ? x.sebab.split('<br>') : [] }; },
      onRight: () => { if (kid) { BM.markDay(uid, kid.id, 'main'); if (kini) U.satu(uid, kid.id, kini.app, kini.kunci, true); kini = null; nanti(); } }, onWin: () => { if (kid) nanti(); } };
  }
  function buka() {
    const [p, q] = location.hash.replace(/^#\/?/, '').split('?'), G = { piksel: window.PIKSEL, kancil: window.KANCIL }[p]; if (!G) return location.replace(balik);
    document.title = `${p === 'kancil' ? 'Kancil Kilat' : 'Geng Haiwan Piksel'} · ${window.BM_CONFIG.name}`; document.getElementById('muat').innerHTML = G.view(new URLSearchParams(q || ''), cfg());
  }
  window.BM_MULA = async () => {
    const m = document.getElementById('muat'), room = /[?&]room=/.test(location.hash); m.textContent = L('Memuatkan permainan…', 'Loading the game…');
    if (!kid && !room) return location.replace('../index.html#' + (se ? 'belajar' : 'masuk'));
    const y = year, apps = kid ? M.subjek(uid, kid) : M.boleh(1).filter((i) => A.SUBJEK[i][5] !== 'b');
    const muat = M.muat(apps, y, en ? 'en' : 'ms').then((b) => { bank = b; }).catch(() => {});
    // ambil kemajuan terkini daripada rekod MateMagik dahulu; tanpa internet, permainan bermula dengan salinan pada peranti
    const mate = guest || !kid ? null : F.init().then(() => F.user && F.user.uid === uid && BM.mate.mainan(uid)).catch(() => {}), had = BM.get(`bmu.pkx.${uid}.${kid && kid.id}`) ? 3000 : 9000; if (guest || !kid) F.init().catch(() => {});
    if (mate) await Promise.race([mate, new Promise((ok) => setTimeout(ok, had))]);
    await Promise.race([muat, new Promise((ok) => setTimeout(ok, 6000))]); if (!guest && room) await F.init().catch(() => {});
    addEventListener('hashchange', () => setTimeout(buka, 0)); buka();
  };
  // jawapan salah dicatat untuk "Betulkan kesilapan"; soalan panjang diberi tulisan lebih kecil
  const salah = () => { if (!kid || !kini || !document.querySelector('.pk-unlock-c.no')) return; const x = kini; kini = null; U.satu(uid, kid.id, x.app, x.kunci, false); U.catat(uid, kid.id, x.app, x.lv, x.l, x.topik, x.asal); nanti(); };
  new MutationObserver(() => { salah(); document.querySelectorAll('.pk-unlock-c:not(.pjg)').forEach((c) => { if (c.querySelector('.pk-qb') && c.textContent.length > 170) c.classList.add('pjg'); }); }).observe(document.documentElement, { childList: true, subtree: true });
})();
