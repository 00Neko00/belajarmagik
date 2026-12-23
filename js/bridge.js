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
  const check = () => { const n = count(); if (n <= start) return; start = n; const first = !(BM.days(uid, kid.id)[BM.day()] || {})[app]; BM.markDay(uid, kid.id, app); if (AL) gift(first); };

  /* App tanpa album sendiri: pelekat dimenangi di sini dan masuk ke album bersama. Kad kecil di bucu, supaya soalan atau ujian tidak terganggu. */
  let AL = null; const queue = [];
  if (A.TANPA_ALBUM.includes(app)) { const s = document.createElement('script'); s.src = BM.root + 'js/album.js'; s.onload = () => { AL = window.BM_ALBUM; AL.begin(uid, kid.id, app, A.read(app, g) || { t: {} }); }; document.head.appendChild(s); }
  const WHY = { hari: ['Hadiah belajar hari ini', 'Today’s learning gift'], topik: ['Satu topik mencapai 80%', 'A topic reached 80%'], betul: ['20 jawapan betul lagi', '20 more correct answers'] };
  function gift(first) { const r = A.read(app, g); if (!r) return; AL.earned(uid, kid.id, app, r, first).forEach(([why, luck]) => { const x = AL.award(uid, kid.id, app, luck); if (x) queue.push({ ...x, why }); }); if (queue.length && !document.getElementById('bmgift')) show(); }
  function show() { const x = queue.shift(); if (!x || !document.body) return; const s = x.s, st = AL.STAGE[AL.stageOf(s, x.n)], d = document.createElement('div'); d.id = 'bmgift'; d.setAttribute('role', 'status');
    d.innerHTML = `<i aria-hidden="true">${AL.face(s, x.n)}</i><div><b>${x.n === 1 ? L('Pelekat baharu', 'New sticker') : x.grew ? L('Haiwan anda membesar', 'Your animal grew') : L('Dapat lagi', 'Got it again')}: ${L(s.ms, s.en)}</b><span>${x.grew ? L(st[0], st[1]) + ' · ' : ''}${L(...WHY[x.why])}</span></div><button type="button" aria-label="${L('Tutup', 'Close')}">×</button>`;
    const off = () => { clearTimeout(t); d.remove(); setTimeout(show, 300); }, t = setTimeout(off, 6000); d.querySelector('button').onclick = off; document.body.append(d); }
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
  css.textContent = '#bmbar{display:flex;align-items:center;gap:10px;min-height:44px;padding:0 max(12px,env(safe-area-inset-left));background:#1e1b4b;color:#fff;font:600 15px/1.2 Lexend,Nunito,Outfit,system-ui,sans-serif;position:relative;z-index:5}#bmbar a{color:#fff;text-decoration:none;display:flex;align-items:center;gap:8px;min-height:44px;font-weight:700}#bmbar a:focus-visible{outline:3px solid #ffd84d;outline-offset:-3px}#bmbar span{margin-left:auto;color:#d9d5f7;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#bmbar .lk{padding:0 12px;border-radius:99px;min-height:34px;background:rgba(255,255,255,.16);font-size:14px;flex:none}@media(max-width:420px){#bmbar{gap:6px}#bmbar span{display:none}#bmbar .lk{padding:0 10px}#bmbar a:first-child{margin-right:auto}}#bmgift{position:fixed;right:12px;bottom:max(84px,calc(env(safe-area-inset-bottom) + 72px));z-index:9999;display:flex;align-items:center;gap:12px;width:min(340px,calc(100vw - 24px));box-sizing:border-box;padding:10px 6px 10px 14px;border-radius:20px;border:3px solid #ffd84d;background:#1e1b4b;color:#fff;font:500 14px/1.35 Lexend,Nunito,Outfit,system-ui,sans-serif;text-align:left;box-shadow:0 10px 30px #0006;animation:bmgift .35s ease-out}#bmgift i{font:normal 42px/1 system-ui,sans-serif}#bmgift div{flex:1;min-width:0}#bmgift b{display:block;font-size:15px}#bmgift span{color:#d9d5f7}#bmgift button{width:44px;height:44px;border:0;background:none;color:#fff;font-size:24px;cursor:pointer}@keyframes bmgift{from{transform:translateY(24px);opacity:0}}@media(prefers-reduced-motion:reduce){#bmgift{animation:none}}@media print{#bmbar,#bmgift{display:none}}';
  document.head.appendChild(css);
  const OLD = /(?:👤 )?[^.!<>]*(?:peranti ini sahaja|this device only|this browser on this device|belum disambungkan|not connected yet|kekal pada peranti ini|disimpan (?:dalam|pada) peranti ini|stays on this device$|(?:kept|saved|stored) (?:on|in) this device)[^.!]*\.?(?:\s*(?:Guna sandaran untuk pindah ke peranti lain|Use a backup to move to another device|Daftar atau log masuk untuk menyimpan[^.]*|Sign up or log in to keep[^.]*)\.)?/gi;
  const now = () => L('Kemajuan disimpan dalam akaun BelajarMagik anda.', 'Progress is saved in your BelajarMagik account.').replace('BelajarMagik', window.BM_CONFIG.name);
  const fix = (n) => { if (n.nodeType === 3) { if (/peranti ini|this device|belum disambungkan|not connected/i.test(n.data) && !/[Rr]akaman|[Rr]ecording|tidak dapat|cannot|can[’']t/.test(n.data)) { let once = false; const v = n.data.replace(OLD, () => { if (once) return ''; once = true; return ' ' + now() + ' '; }); if (v !== n.data) n.data = v; } } else if (n.nodeType === 1 && !/^(SCRIPT|STYLE|TEXTAREA)$/.test(n.tagName)) { if (n.matches('.synccode.guest')) { const [x, y] = n.children; if (x) x.textContent = L('Murid', 'Pupil'); if (y) y.textContent = kid.name; } n.childNodes.forEach(fix); } };
  document.addEventListener('DOMContentLoaded', () => {
    const b = document.createElement('div'); b.id = 'bmbar'; const h = document.createElement('a'); h.href = home('belajar'); h.innerHTML = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>'; h.append(window.BM_CONFIG.name);
    const w = document.createElement('span'); w.textContent = kid.name; const link = (r, t) => { const x = document.createElement('a'); x.href = home(r); x.className = 'lk'; x.textContent = t; return x; }; b.append(h, w, link('album', 'Album'), link('main', L('Permainan', 'Games'))); document.body.prepend(b);
    if (!guest) { fix(document.body); new MutationObserver((l) => l.forEach((m) => m.addedNodes.forEach(fix))).observe(document.body, { childList: true, subtree: true }); }
  });
})();
