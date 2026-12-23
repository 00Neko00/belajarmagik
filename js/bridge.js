/* Dimuatkan sebelum skrip setiap app. Memberi app itu storan murid yang sedang belajar, supaya app tidak perlu diubah.
   App membaca dan menulis localStorage seperti biasa; bridge menukar setiap kunci kepada kunci murid itu dan menyimpannya ke akaun. */
(function () {
  const BM = window.BM, A = window.BM_APPS, app = document.currentScript.dataset.app, se = BM.sesi(), kid = BM.kid();
  window.BMK = BM; delete window.BM; // sesetengah app guna nama window.BM untuk kandungannya sendiri
  const home = (h) => BM.root + 'index.html#' + h;
  if (!se || !kid) { location.replace(home('buka-' + app)); document.write('<plaintext hidden>'); return; }
  const uid = se.uid, guest = uid === BM.GUEST, a = A.SIMPAN[app], pre = BM.base(uid, kid.id, app), g = BM.g(uid, kid.id, app), s = BM.s(uid, kid.id, app);
  const year = BM.year(kid), en = se.lang === 'en', L = (m, e) => ((document.documentElement.lang || (en ? 'en' : 'ms')).startsWith('en') ? e : m);
  A.seed(app, g, s, kid, year, en ? 'en' : 'ms');

  const count = () => { const r = A.read(app, g); return r ? r.xp + Object.values(r.t).reduce((n, x) => n + x[0], 0) : 0; };
  let start = count(), t1, t2, busy = false, leaving = false;
  const leave = () => { if (leaving) return; leaving = true; location.href = home('belajar'); };
  const changed = () => { BM.dirty(uid, kid.id, app); clearTimeout(t1); t1 = setTimeout(check, 800); if (!guest) { clearTimeout(t2); t2 = setTimeout(push, 5000); } };
  const check = () => { const n = count(); if (n > start) { start = n; BM.markDay(uid, kid.id, app); } };
  async function push() { if (busy || guest) return; busy = true; try { const F = BM.F; await F.init(); if (F.user && F.user.uid === uid) { await F.push(uid, kid.id, app, true); if (BM.appsOf(uid, kid.id).includes('_laman')) await F.push(uid, kid.id, '_laman', true); await F.share(uid, kid); } } catch (e) { /* cuba lagi pada simpanan seterusnya atau di laman utama */ } busy = false; }

  const P = Storage.prototype, R = BM.raw, mine = (o) => o === window.localStorage;
  P.getItem = function (k) { return R.get.call(this, mine(this) ? pre + k : k); };
  P.setItem = function (k, v) {
    if (!mine(this)) return R.set.call(this, k, v);
    if (a.inner && k === a.key) { try { const x = JSON.parse(v); if (!x[a.inner]) { a.sign(x, kid.name, year); v = JSON.stringify(x); setTimeout(leave, 50); } } catch (e) { /* */ } } // butang "keluar" app
    R.set.call(this, pre + k, v); changed();
  };
  P.removeItem = function (k) { if (!mine(this)) return R.del.call(this, k); R.del.call(this, pre + k); changed(); if (a.cur && k === a.cur) setTimeout(leave, 50); };
  try { if (navigator.serviceWorker) navigator.serviceWorker.register = () => Promise.resolve({}); } catch (e) { /* sw laman utama sudah meliputi app */ }
  addEventListener('pagehide', () => { clearTimeout(t1); check(); });
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') { check(); clearTimeout(t2); push(); } });

  // Bar kembali di atas setiap app, dan ayat "disimpan pada peranti ini" yang tidak lagi benar untuk akaun
  const css = document.createElement('style');
  css.textContent = '#bmbar{display:flex;align-items:center;gap:10px;min-height:44px;padding:0 max(12px,env(safe-area-inset-left));background:#1e1b4b;color:#fff;font:600 15px/1.2 Lexend,Nunito,Outfit,system-ui,sans-serif;position:relative;z-index:5}#bmbar a{color:#fff;text-decoration:none;display:flex;align-items:center;gap:8px;min-height:44px;font-weight:700}#bmbar a:focus-visible{outline:3px solid #ffd84d;outline-offset:-3px}#bmbar span{margin-left:auto;color:#d9d5f7;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}@media print{#bmbar{display:none}}';
  document.head.appendChild(css);
  const OLD = /(?:👤 )?[^.!<>]*(?:peranti ini sahaja|this device only|this browser on this device|belum disambungkan|not connected yet|kekal pada peranti ini|stays on this device$)[^.!]*\.?/gi;
  const now = () => L('Kemajuan disimpan dalam akaun BelajarMagik anda.', 'Progress is saved in your BelajarMagik account.').replace('BelajarMagik', window.BM_CONFIG.name);
  const fix = (n) => { if (n.nodeType === 3) { if (/peranti ini|this device|belum disambungkan|not connected/i.test(n.data) && !/[Rr]akaman|[Rr]ecording/.test(n.data)) { let once = false; const v = n.data.replace(OLD, () => { if (once) return ''; once = true; return ' ' + now() + ' '; }); if (v !== n.data) n.data = v; } } else if (n.nodeType === 1 && !/^(SCRIPT|STYLE|TEXTAREA)$/.test(n.tagName)) { if (n.matches('.synccode.guest')) { const [x, y] = n.children; if (x) x.textContent = L('Murid', 'Pupil'); if (y) y.textContent = kid.name; } n.childNodes.forEach(fix); } };
  document.addEventListener('DOMContentLoaded', () => {
    const b = document.createElement('div'); b.id = 'bmbar'; const h = document.createElement('a'); h.href = home('belajar'); h.innerHTML = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>'; h.append(window.BM_CONFIG.name);
    const w = document.createElement('span'); w.textContent = kid.name; b.append(h, w); document.body.prepend(b);
    if (!guest) { fix(document.body); new MutationObserver((l) => l.forEach((m) => m.addedNodes.forEach(fix))).observe(document.body, { childList: true, subtree: true }); }
  });
})();
