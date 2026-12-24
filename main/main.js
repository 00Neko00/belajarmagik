/* Halaman permainan: #/piksel, #/kancil, #/piksel?shop=1 dan pautan bilik lumba #/piksel?room=KOD. Keluar = kembali ke #main di laman utama. */
(function () {
  const BM = window.BM, M = window.BM_MAIN, A = window.BM_APPS, F = BM.F, se = BM.sesi(), kid = BM.kid(), en = !!se && se.lang === 'en';
  document.documentElement.lang = en ? 'en' : 'ms'; window.L = (m, e) => (en ? e : m); const L = window.L;
  // app Android: landscape.js memutar telefon dan menyembunyikan bar sistem melalui AndroidBridge, seperti dalam app MateMagik
  const apk = window.BMApkNative; if (apk && !window.AndroidBridge) window.AndroidBridge = { appVersion: () => '', setLandscape: (x) => apk.setLandscape(!!x) };
  const uid = se && se.uid, guest = !se || uid === BM.GUEST, year = kid ? BM.year(kid) : 1, dari = sessionStorage.getItem('bmk.balik'), balik = /[?&]ajak=1/.test(location.hash) ? 'talian.html#/keluarga' : kid && dari && (A.SIMPAN[dari] || A.MATE[dari]) ? `../apps/${dari}/index.html` : '../index.html#main'; // dibuka dari app subjek: keluar ke app itu
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const bk = (x) => `<span>${x}</span>`; // satu bungkusan supaya pecahan dan tulisan lain tidak terpisah
  const U = window.BM_ULANG; let bank = [], t1 = 0, kini = null, busy = false, tM = Date.now(); const lepas = [];

  // ---- simpan ke akaun, seperti bridge.js ----
  async function push() { if (guest || !kid || busy) return; clearTimeout(t1); busy = true; try { await F.init(); if (F.user && F.user.uid === uid) await F.push(uid, kid.id, '_laman', true); } catch (e) { /* cuba lagi pada simpanan seterusnya atau di laman utama */ } if (Date.now() - tM > 6e4 || document.visibilityState === 'hidden') { tM = Date.now(); await BM.mate.mainan(uid).catch(() => {}); } busy = false; }
  const nanti = () => { if (!guest) { clearTimeout(t1); t1 = setTimeout(push, 4000); } };
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') push(); });

  // ---- lumba dalam talian: guna log masuk sedia ada, atau log masuk tanpa nama pada app Firebase yang berasingan ----
  // ajakan daripada Duel Keluarga: ajak = telefon ibu atau bapa (tidak menyimpan apa-apa pada rekod anak), anak=1 = telefon anak (pemain berasingan walaupun akaun sama)
  const jemput = /[?&]anak=1/.test(location.hash); let ajak = null; try { ajak = /[?&]ajak=1/.test(location.hash) ? JSON.parse(sessionStorage.getItem('bmk.ajak')) : null; } catch (e) { /* */ }
  if (!ajak && !jemput) window.BM_TERUS = null; // sambungan terus antara telefon hanya untuk jemputan keluarga
  window.Sync = { clean: BM.clean, tidy: BM.tidy, get user() { return jemput ? null : F.user; }, get db() { return F.db; }, async liveApp() { await F.init(); if (this._l) return this._l;
    const app = firebase.apps.find((a) => a.name === 'bmk-lumba') || firebase.initializeApp(window.BM_CONFIG.firebase, 'bmk-lumba'), auth = app.auth(), db = app.firestore();
    if (window.BM_EMU) { auth.useEmulator('http://127.0.0.1:9099', { disableWarnings: true }); db.useEmulator('127.0.0.1', 8089); }
    await new Promise((ok) => { const off = auth.onAuthStateChanged(() => { off(); ok(); }); });
    if (!auth.currentUser) { try { await auth.signInAnonymously(); } catch (e) { throw new Error(/network/.test(e.code) ? L('Tiada sambungan internet.', 'No internet connection.') : L('Main sebagai tetamu belum dibuka. Sila log masuk.', 'Guest play is not open yet. Please log in.')); } }
    return (this._l = { auth, db, uid: auth.currentUser.uid }); } };

  function cfg() {
    const AN = Object.fromEntries(window.PIKSEL.ANIMALS.map((a) => [a.id, a]));
    const HARGA = Object.fromEntries(window.PIKSEL.ANIMALS.map((a) => [a.id, { cost: a.cost || 0, skins: a.skins.map((x) => [x[0], 0, 0, x[3] || 0]) }])); // untuk membawa syiling kembali ke rekod MateMagik
    return { mode: 'bmk', pid: kid ? kid.id : 'tetamu', grade: year > 6 ? year - 6 : 1, name: ajak ? ajak.dari : kid ? kid.name : L('Tetamu', 'Guest'), back: '#/', shop: '#/piksel?shop=1', kancil: '#/kancil',
      cloud: () => (kid ? M.baca(uid, kid.id, AN) : null), sync: (s) => { if (!kid || ajak) return; if (!guest) BM.jset(`bmk.pk.${uid}.${kid.id}`, { AN: HARGA }); if (M.tulis(uid, kid.id, s, AN)) nanti(); },
      genQ: () => { const x = M.pilih(bank, lepas); kini = x; if (!x) return null; const t = (window.BM_TOPIK[x.app] || {})[x.kunci], s = A.SUBJEK[x.app]; return { q: `<small class="pk-subj">${esc(L(s[1], s[2]))}${t ? ' · ' + esc(L(t[0], t[1])) : ''}</small>${x.q}`, choices: x.pilihan.map(bk), answer: bk(x.betul), steps: x.sebab ? x.sebab.split('<br>') : [] }; },
      onRight: () => { if (kid && !ajak) { BM.markDay(uid, kid.id, 'main'); if (kini) U.satu(uid, kid.id, kini.app, kini.kunci, true); kini = null; nanti(); } }, onWin: () => { if (kid) nanti(); } };
  }
  function buka() {
    const [p, q] = location.hash.replace(/^#\/?/, '').split('?'), G = { piksel: window.PIKSEL, kancil: window.KANCIL }[p]; if (!G) return setTimeout(() => location.replace(balik), document.documentElement.dataset.bilik ? 500 : 0); // beri masa untuk menutup bilik dalam talian
    document.title = `${p === 'kancil' ? 'Kancil Kilat' : 'Geng Haiwan Piksel'} · ${window.BM_CONFIG.name}`; document.getElementById('muat').innerHTML = G.view(new URLSearchParams(q || ''), cfg());
  }
  /** Bilik lumba dibuat dan jemputan dihantar sendiri; pada telefon anak, "Sedia" ditekan sendiri. Paparan bilik datang daripada permainan itu. */
  function pandu(g) {
    const k = g === 'kancil' ? 'kk' : 'pk', $ = (s) => document.querySelector(s), tekan = (a) => { const b = $(`.pk-root [data-${k}="${a}"]`); if (b && !b.disabled) b.click(); return !!b; }; let kod = '', langkah = 0, n = 0, sedia = 0;
    const tarik = () => { if (kod && ajak && ajak.a && langkah === 2) { langkah = 3; F.jemput(ajak.a.ke, null); } }; if (ajak) addEventListener('pagehide', tarik);
    const t = setInterval(async () => { if (++n > 2400) return clearInterval(t);
      if (jemput) { if (!sedia && $('.pk-plist')) { sedia = 1; tekan('oready'); clearInterval(t); } return; }
      if (langkah === 0) { if ($('.pk-plist')) { langkah = 1; kod = $('.pk-codebig').textContent.trim(); const a = ajak.a, ada = a ? await F.jemput(a.ke, { g, kod, dari: ajak.dari, at: Date.now() }) : 0; langkah = 2; nota = !a ? '' : ada ? L(`Jemputan dihantar kepada ${a.nama}. Minta anak buka BelajarMagik dan tekan Jom!`, `Invitation sent to ${a.nama}. Ask them to open BelajarMagik and press Let’s go!`) : L('Jemputan tidak dapat dihantar. Kongsi kod bilik ini dengan anak.', 'The invitation could not be sent. Share this room code with your child.'); }
        else if (!$('.pk-online')) tekan('online'); else if (!tekan('oc')) tekan('oguest'); }
      const l = $('.pk-plist'); if (l && l.children.length > 1) { tarik(); nota = ''; } const e = $('#ajakNota'); if (l && nota && !e) { const p = document.createElement('p'); p.id = 'ajakNota'; p.setAttribute('role', 'status'); p.textContent = nota; l.before(p); } else if (e && !nota) e.remove(); if (!document.querySelector('.pk-root')) { tarik(); clearInterval(t); } }, 250);
  } let nota = '';
  window.BM_MULA = async () => {
    const m = document.getElementById('muat'), room = /[?&]room=/.test(location.hash); m.textContent = L('Memuatkan permainan…', 'Loading the game…');
    if (!kid && !room) return location.replace('../index.html#' + (se ? 'belajar' : 'masuk'));
    const y = year, apps = kid ? M.subjek(uid, kid) : M.boleh(1).filter((i) => A.SUBJEK[i][5] !== 'b');
    const muat = M.muat(apps, y, en ? 'en' : 'ms').then((b) => { bank = b; }).catch(() => {});
    // ambil kemajuan terkini daripada rekod MateMagik dahulu; tanpa internet, permainan bermula dengan salinan pada peranti
    const mate = guest || !kid ? null : F.init().then(() => F.user && F.user.uid === uid && BM.mate.mainan(uid)).catch(() => {}), had = BM.get(`bmk.pkx.${uid}.${kid && kid.id}`) ? 3000 : 9000; if (guest || !kid) F.init().catch(() => {});
    if (mate) await Promise.race([mate, new Promise((ok) => setTimeout(ok, had))]);
    await Promise.race([muat, new Promise((ok) => setTimeout(ok, 6000))]); if (!guest && room) await F.init().catch(() => {});
    addEventListener('hashchange', () => setTimeout(buka, 0)); if (ajak && !guest) await F.init().catch(() => {}); buka(); if (ajak || jemput) pandu(/^#\/kancil/.test(location.hash) ? 'kancil' : 'piksel');
  };
  // jawapan salah dicatat untuk "Betulkan kesilapan"; soalan panjang diberi tulisan lebih kecil
  const salah = () => { if (!kid || !kini || !document.querySelector('.pk-unlock-c.no')) return; const x = kini; kini = null; U.satu(uid, kid.id, x.app, x.kunci, false); U.catat(uid, kid.id, x.app, x.lv, x.l, x.topik, x.asal); nanti(); };
  new MutationObserver(() => { salah(); document.querySelectorAll('.pk-unlock-c:not(.pjg)').forEach((c) => { if (c.querySelector('.pk-qb') && c.textContent.length > 170) c.classList.add('pjg'); }); }).observe(document.documentElement, { childList: true, subtree: true });
})();
