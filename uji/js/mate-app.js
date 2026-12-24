/* MateMagik di dalam BelajarMagik (apps/mm dan apps/m2). Dimuatkan selepas js/sync.js app itu dan sebelum js/app.js.
   Rupa dan soalan app kekal. Yang ditukar hanyalah cara ia menyimpan: rekod MateMagik yang sama, melalui BM.mate (js/mate.js),
   supaya setiap tulisan digabung dan tidak menimpa. Log masuk, murid, kelas, album dan permainan bersama diuruskan oleh BelajarMagik. */
(function () {
  const BM = window.BMK, Sync = window.Sync, app = document.querySelector('script[data-app]').dataset.app, M = BM.mate, F = BM.F, se = BM.sesi(), kid = BM.kid(), C = window.BM_CONFIG; if (!se || !kid || !Sync) return;
  const uid = se.uid, guest = uid === BM.GUEST, home = (h) => BM.root + 'index.html#' + h, pergi = (h) => async () => { location.href = home(h); };
  const asal = { compute: Sync.computePlan, daftar: Sync.registered }; let admin = false;

  // ---------- akaun: sesi BelajarMagik digunakan, tiada log masuk kedua ----------
  Sync.enabled = true; // tetamu mendapat had Percuma yang sama seperti di MateMagik
  Sync.init = async () => { if (guest) { Sync.ready = true; return; } await F.init(); Sync.auth = F.auth; Sync.db = F.db; Sync.user = F.user && F.user.uid === uid ? F.user : null; Sync.ready = true; Sync.online = true; if (Sync.user && C.pentadbir) admin = (await cincang(Sync.user.email)) === C.pentadbir; };
  const cincang = async (s) => { try { return [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(String(s || '').toLowerCase())))].map((n) => n.toString(16).padStart(2, '0')).join(''); } catch (e) { return ''; } };
  Sync.isAdmin = () => admin;
  Sync.registered = () => true; // jangan minta daftar sekali lagi; pelan masih dikira dengan peraturan asal MateMagik
  Sync.computePlan = function () { Sync.registered = asal.daftar; try { return asal.compute.call(Sync); } finally { Sync.registered = () => true; } };
  Sync.ensureAccount = async () => { await Sync.init(); if (!Sync.user) return null; try { const d = await Sync.udoc().get(); if (d.exists) Sync.acct = d.data(); } catch (e) { /* luar talian */ }
    if (!Sync.acct) Sync.acct = { role: se.role || 'parent', profiles: [], plan: 'free', pilot: false, offline: true }; await Sync.loadClasses(); if (Sync.acct.pilot) await Sync.pilotInfo(); Sync.computePlan(); return Sync.acct; };

  // ---------- simpanan ----------
  const milik = (p) => p && Sync.user && p.owner === uid && p.id === M.idOf(kid, app); let giliran = Promise.resolve();
  Sync.merge = (a, b) => M.gabung(app, a, b);
  Sync.saveNow = (p) => { const kerja = async () => { await Sync.init(); if (!milik(p)) return; try { if (kid[app]) await M.tulis(app, p); else if (M.ada(app, p)) await M.cipta(uid, kid, app, p); Sync.online = true; } catch (e) { Sync.online = false; throw F.nice(e); } }; giliran = giliran.then(kerja, kerja); return giliran; }; // satu demi satu, supaya rekod baharu tidak dicipta dua kali
  Sync.addProfile = async () => {}; Sync.removeProfile = async () => {}; Sync.listProfiles = async () => [];
  Sync.signOut = Sync.signIn = Sync.signUp = Sync.deleteAccount = pergi('akaun');

  try { document.startViewTransition = undefined; } catch (e) { /* */ } // kesan peralihan halaman menengah menyebabkan enjin Safari terhenti semasa diuji; halaman bertukar terus

  // ---------- halaman yang dikongsi oleh semua subjek ----------
  const RUMAH = { album: app === 'mm' ? 'album' : '', avatar: 'gambar', anak: 'belajar' }, LUAR = ['premium', 'langgan', 'kelas', 'pantau', 'anak-id', 'admin'];
  const arah = (h) => { const m = /^#\/?([a-z0-9-]+)(.*)$/.exec(h || ''); if (!m) return ''; const r = m[1], sisa = m[2];
    if (['piksel', 'kancil', 'kubus'].includes(r)) return `${BM.root}main/index.html#/${r === 'kubus' ? 'piksel' : r}${sisa}`;
    if (['duel', 'duel2', 'sertai'].includes(r) || (r === 'live' && app === 'mm')) return `${BM.root}main/talian.html#/${r}${sisa}`;
    if (RUMAH[r]) return home(RUMAH[r]); return LUAR.includes(r) ? C.mate[app] + h : ''; };
  const buka = (u) => { sessionStorage.setItem('bmu.balik', app); location.replace(u); };
  const mula = arah(location.hash); if (mula) { history.replaceState(null, '', location.pathname + '#/'); buka(mula); }
  addEventListener('hashchange', (e) => { const u = arah(location.hash); if (!u) return; e.stopImmediatePropagation(); if (/^https?:/.test(u) && new URL(u).pathname.startsWith(new URL(C.mate[app]).pathname)) { history.replaceState(null, '', '#/'); location.href = u; } else buka(u); }, true);

  // ---------- butang akaun MateMagik yang sudah ada di BelajarMagik ----------
  const css = document.createElement('style');
  css.textContent = (app === 'mm' ? '.tt.c1:not(.on),.tt.c2:not(.on),.tt.c3:not(.on){background:#fff;animation:none}.tt.c2::before{display:none}' : '') + ['logout', 'signout', 'reset-data', 'del-pupil', 'del-account', 'delete', 'kids', 'switch', 'install', 'apk', 'feedback', 'export', 'import', 'link-start', 'relogin', 'mkparent', 'kidtoid', 'chkupd'].map((x) => `[data-act="${x}"]`).join() + ',.danger-zone,.mineprof,.stucls,.sec-link,.login-foot,.fbpill,.pill.install,.langsw+.install,header a[href="#/kelas"],nav a[href="#/kelas"],nav a[href="#/pantau"],main .pk-banner,main .pk-banner-m,label:has(#importFile),label:has([data-act="import"]),.x-sorok{display:none!important}';
  document.head.appendChild(css); document.documentElement.classList.add('x-mate');
  const kemas = () => { if (!/^#\/profil/.test(location.hash)) return;
    document.querySelectorAll('#app .card').forEach((c) => { const h = c.querySelector('h3'); if (h && /^\s*(ℹ️|📱|💾|☁️)/u.test(h.textContent)) c.classList.add('x-sorok'); });
    document.querySelectorAll('#app .card h3').forEach((h) => { if (/^(Akaun|Account)$/.test(h.textContent.trim())) h.classList.add('x-sorok'); }); };
  document.addEventListener('DOMContentLoaded', () => new MutationObserver(kemas).observe(document.getElementById('app'), { childList: true })); addEventListener('hashchange', () => setTimeout(kemas, 0));
})();
