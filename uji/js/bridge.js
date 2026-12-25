/* Dimuatkan sebelum skrip setiap app. Memberi app itu storan murid yang sedang belajar, supaya app tidak perlu diubah.
   App membaca dan menulis localStorage seperti biasa; bridge menukar setiap kunci kepada kunci murid itu dan menyimpannya ke akaun. */
(function () {
  const BM = window.BM, A = window.BM_APPS, app = document.currentScript.dataset.app, se = BM.sesi(), kid = BM.kid();
  window.BMK = BM; delete window.BM; // sesetengah app guna nama window.BM untuk kandungannya sendiri
  const home = (h) => BM.root + 'index.html#' + h;
  if (!se || !kid) { location.replace(home('buka-' + app)); document.write('<plaintext hidden>'); return; }
  const uid = se.uid, guest = uid === BM.GUEST, a = A.SIMPAN[app] || A.MATE[app], mate = BM.mate && A.MATE[app] ? BM.mate : null, pre = BM.base(uid, kid.id, app), g = BM.g(uid, kid.id, app), s = BM.s(uid, kid.id, app);
  const year = BM.year(kid), satu = A.SATU_BAHASA[app], en = A.bahasa(app, se.lang) === 'en', L = (m, e) => ((document.documentElement.lang || (en ? 'en' : 'ms')).startsWith('en') ? e : m);
  if (A.MATE[app] && !(mate && mate.sedia(uid, kid, app, en ? 'en' : 'ms'))) { location.replace(home('buka-' + app)); document.write('<plaintext hidden>'); return; } // rekod MateMagik mesti diambil dahulu
  A.seed(app, g, s, kid, year, en ? 'en' : 'ms'); BM.guna(uid, kid, app, en ? 'en' : 'ms');

  /* Profil dan Tetapan ialah satu halaman untuk semua subjek (index.html#profil). Laluan profil lama app ini dibuka di sana. */
  const PROF = /^#\/?profil\b/, kekal = A.KEKAL[app], keProfil = () => { sessionStorage.setItem('bmu.balik', app); location.replace(home('profil')); };
  if (!kekal) { if (PROF.test(location.hash)) { history.replaceState(null, '', location.pathname); keProfil(); }
    addEventListener('hashchange', (e) => { if (!PROF.test(location.hash)) return; e.stopImmediatePropagation(); const o = e.oldURL.split('#')[1]; history.replaceState(null, '', location.pathname + (o ? '#' + o : '')); sessionStorage.setItem('bmu.balik', app); location.href = home('profil'); }, true); }
  /* Butang bunyi atau bahasa di dalam app mengubah tetapan bersama juga. */
  const kongsi = (k, v) => { try { if (k === A.bunyi(app)) { const x = JSON.parse(v), t = BM.tetapan(uid, kid), n = { ...t, b: x.enabled !== false, m: x.music !== false }; if (n.b !== t.b || n.m !== t.m) { kid.set = n; BM.ubahKid(uid, kid.id, { set: n }); } }
    else if (k === a.langKey) { if (!satu) BM.bahasa(v); } else if (app === 'am' && k === a.key) { const l = JSON.parse(v).lang; if (l && l !== (BM.sesi() || {}).lang) BM.bahasa(l); } } catch (e) { /* */ } };

  /* Hari berturut-turut dikira daripada semua subjek, jadi app ini bermula dengan bilangan yang sama. */
  (() => { if (mate) return; const k = a.key, p = BM.jget(pre + k, null), o = p && p.streak; if (!o || typeof o !== 'object' || typeof o.count !== 'number' || typeof o.last !== 'string') return;
    const y = new Date(), t = BM.day(), d = { ...BM.hari(uid, kid.id) }; delete d[t]; y.setDate(y.getDate() - 1); const n = BM.streak(d), last = o.last, c = o.count;
    if (last === t) o.count = Math.max(c, n + 1); else if (n) { o.last = BM.day(y); o.count = n; } if (o.last !== last || o.count !== c) BM.set(pre + k, JSON.stringify(p)); })();

  BM.set('bmu.akhir.' + kid.id, app); // untuk butang Sambung di laman utama
  const count = () => { const r = A.read(app, g); return r ? r.xp + Object.values(r.t).reduce((n, x) => n + x[0], 0) : 0; };
  let repaint = () => {}, start = count(), t1, t2, laju = false, busy = false, leaving = false;
  const leave = () => { if (leaving) return; leaving = true; location.href = home('belajar'); };
  const changed = () => { BM.dirty(uid, kid.id, app); clearTimeout(t1); t1 = setTimeout(() => { if (mate) { const p = mate.baca(uid, kid, app); if (p) mate.ringkas(uid, kid, app, p); } check(); repaint(); }, 800); if (guest) return; laju = laju || !mate || count() !== start; clearTimeout(t2); t2 = setTimeout(push, laju ? 5000 : 3e5); }; // MateMagik mengira masa belajar setiap minit: itu sahaja tidak perlu dihantar serta-merta
  const check = () => { pelekatApp(); const n = count(); if (n <= start) return; start = n; if (UL) UL.semak(); const first = !(BM.days(uid, kid.id)[BM.day()] || {})[app]; BM.markDay(uid, kid.id, app); if (AL && TANPA) gift(first); };

  { const s = document.createElement('script'); s.src = BM.root + 'js/zum.js'; document.head.appendChild(s); } // butang Besarkan bagi rajah berlabel kecil
  let UL = null; { const s = document.createElement('script'); s.src = BM.root + 'js/ulang.js'; s.onload = () => { UL = window.BM_ULANG; UL.mula(uid, kid.id, app); }; document.head.appendChild(s); } // kesilapan dan masa belajar
  if (!guest) setTimeout(() => { const s = document.createElement('script'); s.src = BM.root + 'js/jemputan.js'; document.head.appendChild(s); }, 2500); // jemputan Duel Keluarga

  /* App tanpa album sendiri: pelekat dimenangi di sini dan masuk ke album bersama. App yang ada album sendiri: setiap pelekatnya turut memberi satu pelekat halaman penggal.
     Kad kecil di bucu, supaya soalan atau ujian tidak terganggu. */
  let AL = null; const queue = [], TANPA = A.TANPA_ALBUM.includes(app);
  const milikApp = () => { try { return Object.values(JSON.parse(g(A.kunci(app, g))).stickers || {}).reduce((x, y) => x + (Math.floor(+y) || 0), 0); } catch (e) { return -1; } };
  let punya = TANPA ? 0 : milikApp();
  function pelekatApp() { if (TANPA || !AL) return; const n = milikApp(); if (n < 0) return; const d = punya < 0 ? 0 : Math.min(2, n - punya); punya = n; for (let i = 0; i < d; i++) { const x = AL.bonus(uid, kid.id, app); if (x && (x.n === 1 || x.grew)) queue.push({ ...x, why: 'album' }); } if (d > 0) tunggu(); }
  function tunggu() { if (document.querySelector('.reveal,.gover.modal,dialog[open]')) setTimeout(tunggu, 600); else if (queue.length && !document.getElementById('bmgift')) show(); } // selepas app menutup kad pelekatnya sendiri
  { const s = document.createElement('script'); s.src = BM.root + 'js/album.js'; s.onload = () => { AL = window.BM_ALBUM; if (TANPA) AL.begin(uid, kid.id, app, A.read(app, g) || { t: {} }); }; document.head.appendChild(s); }
  const WHY = { hari: ['Hadiah belajar hari ini', 'Today’s learning gift'], topik: ['Satu topik mencapai 80%', 'A topic reached 80%'], betul: ['20 jawapan betul lagi', '20 more correct answers'], album: ['Bonus album penggal ini', 'This term’s album bonus'] };
  /* Bunyi pelekat dalam setiap subjek sama seperti dalam album bersama (js/bunyi.js). Lukisan haiwan menentukan padanannya, kerana app bahasa dunia menggunakan id sendiri.
     Pelekat yang tiada dalam album, contohnya simbol matematik, kekal dengan bunyi app. */
  let bunyi = null; const muatBunyi = () => (bunyi = bunyi || new Promise((ok) => { const e = document.createElement('script'); e.src = BM.root + 'js/bunyi.js'; e.onload = e.onerror = ok; document.head.append(e); }));
  const bunyiOn = () => (window.SFX && 'enabled' in window.SFX ? window.SFX.enabled : BM.tetapan(uid, kid).b) !== false;
  const bunyiHaiwan = (s, n) => { if (bunyiOn()) muatBunyi().then(() => window.BM_BUNYI && window.BM_BUNYI(s.snd, AL.stageOf(s, Math.max(1, n || 1)), s.id)); };
  addEventListener('load', () => { const S = window.STICKERS, asal = S && S.sound;
    if (asal && app !== 'm2') S.sound = (id, n) => { const x = S.byId[id], a = x && (x.a === '🐴' ? '🐎' : x.a), s = x && AL && (AL.LIST.find((y) => y.a === a) || AL.BYID[id]); if (!s) return asal(id, n); bunyiHaiwan(s, AL.collect(uid, kid.id).n[s.id] || +n); };
    if (!(navigator.connection || {}).saveData) setTimeout(muatBunyi, 4000); }); // disediakan awal supaya bunyi tidak lewat; selepas itu ia tersimpan pada peranti
  function gift(first) { const r = A.read(app, g); if (!r) return; AL.earned(uid, kid.id, app, r, first).forEach(([why, luck]) => { const x = AL.award(uid, kid.id, app, luck); if (x) queue.push({ ...x, why }); }); if (queue.length && !document.getElementById('bmgift')) show(); }
  function show() { const x = queue.shift(); if (!x || !document.body) return; const s = x.s, st = s && AL.STAGE[AL.stageOf(s, x.n)], d = document.createElement('div'); d.id = 'bmgift'; d.setAttribute('role', 'status'); if (x.siap) queue.unshift({ trofi: x.siap });
    d.innerHTML = x.trofi ? `<i aria-hidden="true">🏆</i><div><b>${L('Trofi baharu', 'New trophy')}: ${L(x.trofi.ms, x.trofi.en)}</b><span>${L('Semua haiwan halaman ini sudah dikumpul', 'Every animal on this page is collected')}</span></div><button type="button" aria-label="${L('Tutup', 'Close')}">×</button>` : `<i aria-hidden="true">${AL.face(s, x.n)}</i><div><b>${x.n === 1 ? L('Pelekat baharu', 'New sticker') : x.grew ? L('Haiwan anda membesar', 'Your animal grew') : L('Dapat lagi', 'Got it again')}: ${L(s.ms, s.en)}</b><span>${x.grew ? L(st[0], st[1]) + ' · ' : ''}${L(...WHY[x.why])}</span></div><button type="button" aria-label="${L('Tutup', 'Close')}">×</button>`;
    const off = () => { clearTimeout(t); d.remove(); setTimeout(show, 300); }, t = setTimeout(off, 6000); d.querySelector('button').onclick = off; document.body.append(d); if (s) bunyiHaiwan(s, x.n); }
  async function push() { if (busy || guest) return; busy = true; laju = false; try { const F = BM.F; await F.init(); if (F.user && F.user.uid === uid) { await F.push(uid, kid.id, app, true); if (BM.appsOf(uid, kid.id).includes('_laman')) await F.push(uid, kid.id, '_laman', true); await F.share(uid, kid); } } catch (e) { /* cuba lagi pada simpanan seterusnya atau di laman utama */ } busy = false; }

  const P = Storage.prototype, R = BM.raw, mine = (o) => o === window.localStorage;
  P.getItem = function (k) { return R.get.call(this, mine(this) ? pre + k : k); };
  P.setItem = function (k, v) {
    if (!mine(this)) return R.set.call(this, k, v);
    if (a.inner && k === a.key) { try { const x = JSON.parse(v); if (!x[a.inner]) { a.sign(x, kid.name, year); v = JSON.stringify(x); setTimeout(leave, 50); } } catch (e) { /* */ } } // butang "keluar" app
    R.set.call(this, pre + k, v); kongsi(k, v); changed();
  };
  P.removeItem = function (k) { if (!mine(this)) return R.del.call(this, k); R.del.call(this, pre + k); changed(); if (a.cur && k === a.cur) setTimeout(leave, 50); };
  try { if (navigator.serviceWorker) navigator.serviceWorker.register = () => Promise.resolve({}); } catch (e) { /* sw laman utama sudah meliputi app */ }
  addEventListener('pagehide', () => { clearTimeout(t1); check(); });
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') { check(); if (UL) UL.tuang(); clearTimeout(t2); push(); } });

  // Bar kembali di atas setiap app, dan ayat "disimpan pada peranti ini" yang tidak lagi benar untuk akaun
  const css = document.createElement('style');
  css.textContent = '#bmbar{min-height:56px;background:#1e1b4b}header.top,header#top{top:var(--bmh,56px)!important;padding-inline:max(12px,calc(50% - var(--bmw,1024px)/2))!important}header.top>nav,header#top>nav{margin-left:0!important}header.kosong{display:none!important}html{scroll-padding-top:130px}.bmoff,body header a.brand{display:none!important}#bmgift{position:fixed;right:12px;bottom:max(84px,calc(env(safe-area-inset-bottom) + 72px));z-index:9999;display:flex;align-items:center;gap:12px;width:min(340px,calc(100vw - 24px));box-sizing:border-box;padding:10px 6px 10px 14px;border-radius:20px;border:3px solid #ffd84d;background:#1e1b4b;color:#fff;font:500 14px/1.35 Lexend,Nunito,Outfit,system-ui,sans-serif;text-align:left;box-shadow:0 10px 30px #0006;animation:bmgift .35s ease-out}#bmgift i{font:normal 42px/1 system-ui,sans-serif}#bmgift div{flex:1;min-width:0}#bmgift b{display:block;font-size:15px}#bmgift span{color:#d9d5f7}#bmgift button{width:44px;height:44px;border:0;background:none;color:#fff;font-size:24px;cursor:pointer}@keyframes bmgift{from{transform:translateY(24px);opacity:0}}@media(prefers-reduced-motion:reduce){#bmgift{animation:none}}@media print{#bmgift{display:none}}';
  if (satu) css.textContent += '.langsw,.langrow{display:none!important}'; // subjek satu bahasa: tiada butang BM/EN
  /* Tetapan, tukar murid, sandaran dan padam kini berada pada halaman Profil dan Tetapan bersama. */
  if (kekal) css.textContent += { am: '#out,#rst', km: '#out,.card:has(#bk)', ar: '.optbar:has([data-act=snd]),[data-act=out-user],[data-act=del]', de: '.card:has(#bak),[data-act=logout],[data-act=wipe]', zh: '[data-act=logout]', ja: '#prof,[data-act=logout],[data-act=erase]', ta: '#profForm,[data-act=logout],[data-act=del]', ak: '.card:has(#pform),.card:has([data-act=wipe])' }[app] + '{display:none!important}';
  /* Kaca kabur (backdrop-filter) yang banyak menyebabkan skrin telefon berkelip semasa menatal: diganti dengan latar biasa. */
  css.textContent += '@media(max-width:900px),(pointer:coarse){*,*::before,*::after{-webkit-backdrop-filter:none!important;backdrop-filter:none!important}.top,.bottomnav,.utabs,.toc{background-color:#fffffff7!important}}';
  /* Gaya mengikut peringkat: rendah = angkasa ceria, menengah = panel matang. Hanya rupa; susun atur app tidak berubah. */
  css.textContent += year > 6
    ? 'html:not(.x-km) .hello,html:not(.x-km) .hero{background:linear-gradient(#ffffff0a 1px,#0000 1px) 0 0/100% 32px,linear-gradient(90deg,#ffffff0a 1px,#0000 1px) 0 0/32px 100%,radial-gradient(60% 90% at 100% 0,#0e6d8a99,#0000),#0c1524!important;color:#fff!important;border-radius:16px!important;border-color:#0c1524!important}.unit,.card{border-radius:14px!important}.unit:hover{transform:translateY(-2px)!important}.unit::before{height:4px!important}'
    : '.hello,.hero{background:radial-gradient(2px 2px at 9% 22%,#fff,#fff0),radial-gradient(2px 2px at 46% 14%,#ffe58a,#fff0),radial-gradient(3px 3px at 72% 30%,#fff,#fff0),radial-gradient(2px 2px at 90% 70%,#9be8ff,#fff0),radial-gradient(60% 90% at 100% 100%,#ff5fa86b,#fff0),linear-gradient(160deg,#1e1b4b,#3b2a9b 60%,#5a37c4)!important;color:#fff!important;border-radius:28px!important}.unit{border-radius:26px!important}';
  document.head.appendChild(css); document.documentElement.classList.add('x-' + app); document.documentElement.style.setProperty('--bmw', ({ n2: 1080, bi: 1080, fz: 1080, km: 1088, am: 1120, ak: 1200 }[app] || 1024) + 'px'); // lebar kandungan app ini, supaya bar sejajar dengannya
  const OLD = /(?:👤 )?[^.!<>]*(?:peranti ini sahaja|this device only|this browser on this device|belum disambungkan|not connected yet|kekal pada peranti ini|disimpan (?:dalam|pada) peranti ini|stays on this device$|(?:kept|saved|stored) (?:on|in) this device)[^.!]*\.?(?:\s*(?:Guna sandaran untuk pindah ke peranti lain|Use a backup to move to another device|Daftar atau log masuk untuk menyimpan[^.]*|Sign up or log in to keep[^.]*)\.)?/gi;
  const now = () => L('Kemajuan disimpan dalam akaun BelajarMagik anda.', 'Progress is saved in your BelajarMagik account.').replace('BelajarMagik', window.BM_CONFIG.name);
  const fix = (n) => { if (n.nodeType === 3) { if (/peranti ini|this device|belum disambungkan|not connected/i.test(n.data) && !/[Rr]akaman|[Rr]ecording|tidak dapat|cannot|can[’']t/.test(n.data)) { let once = false; const v = n.data.replace(OLD, () => { if (once) return ''; once = true; return ' ' + now() + ' '; }); if (v !== n.data) n.data = v; } } else if (n.nodeType === 1 && !/^(SCRIPT|STYLE|TEXTAREA)$/.test(n.tagName)) { if (n.matches('.synccode.guest')) { const [x, y] = n.children; if (x) x.textContent = L('Murid', 'Pupil'); if (y) y.textContent = kid.name; } n.childNodes.forEach(fix); } };
  /* Bar atas (js/bar.js) sama dengan laman utama: subjek semasa, jumlah semua subjek, Album dan Permainan bersama. */
  const DUNIA = ['de', 'ja', 'ta', 'zh', 'm2'].includes(app); // pelekat app ini mengajar nama haiwan dalam bahasa itu, jadi halamannya kekal
  const ALB = /^#\/?album\b/, FRONT = /^#?\/?(utama|home|laman)?$/, MAINP = /^#\/?(main|permainan)$/;
  if (!DUNIA) { // album app lama membuka album bersama
    if (ALB.test(location.hash)) history.replaceState(null, '', location.pathname + '#/');
    addEventListener('hashchange', (e) => { if (ALB.test(location.hash)) { e.stopImmediatePropagation(); location.replace(home('album')); } }, true);
  }
  const lang = () => ((document.documentElement.lang || (en ? 'en' : 'ms')).startsWith('en') ? 'en' : 'ms');
  function bar(b, q) {
    const S = A.SUBJEK[app]; let t0 = '';
    const front = () => { const x = document.querySelector('a.brand'); if (x) x.click(); else location.hash = '#/'; scrollTo(0, 0); };
    /* Tukar subjek terus dari sini, tanpa kembali ke laman utama. */
    const senarai = () => Object.keys(A.SUBJEK).filter((i) => { const x = A.SUBJEK[i]; return x[8] === 'ada' && (x[5] === 'b' ? !!(BM.appsOf(uid, kid.id).includes(i)) : year >= x[6] && year <= x[7]); }).map((i) => ({ id: i, href: `${BM.root}apps/${i}/index.html`, icon: `${BM.root}icons/subjek/${i}.svg`, name: L(A.SUBJEK[i][1], A.SUBJEK[i][2]) }));
    const paint = () => { if (!window.BM_BAR) return; const t = BM.total(uid, kid.id), l = lang(), v = l + t.xp + '|' + t.n; if (v === t0) return; t0 = v; if (TH) TH.tulis(); const o = { root: BM.root, lang: l };
      window.BM_BAR(b, { ...o, tema: year > 6 ? 'm' : 'r', name: window.BM_CONFIG.name, kid: kid.name, profil: BM.get('bmu.muka.' + kid.id) || '', sub: { id: app, icon: BM.root + 'icons/subjek/' + app + '.svg', name: L(S[1], S[2]), go: front, senarai }, t: se.role === 'teacher' ? null : t }); window.BM_BAR.quick(q, o); };
    /* Permainan bersama diletakkan di atas halaman Main app. App tanpa halaman Main menunjukkannya di hujung halaman depan. */
    const ADA_MAIN = 'nav a[href="#/main"],nav a[href="#main"],nav a[href="#/permainan"],nav a[href="#permainan"]';
    /* Tahukah Anda? (js/tahukah.js): di hujung halaman depan app ini sahaja, tidak pernah pada nota, soalan, ujian atau permainan. */
    const th = document.createElement('div'); th.id = 'tahukah'; th.hidden = true; let TH = null;
    { const s = document.createElement('script'); s.src = BM.root + 'js/tahukah.js'; s.onload = () => { TH = window.BM_TAHU(th, { root: BM.root, app, menengah: year > 6 }); later(); }; document.head.appendChild(s); }
    const hujung = () => { const m = document.querySelector('main'), z = !q.hidden && q.className === 'bawah' ? q : m, ya = !!(TH && m && FRONT.test(location.hash) && !MAINP.test(location.hash)); if (th.hidden === ya) th.hidden = !ya; if (ya && z.nextElementSibling !== th) z.after(th); };
    const where = () => { const m = document.querySelector('main'), top = MAINP.test(location.hash), end = !top && FRONT.test(location.hash) && !document.querySelector(ADA_MAIN); q.hidden = !m || !(top || end); if (q.hidden) return; q.className = end ? 'bawah' : ''; if (top && m.previousElementSibling !== q) m.before(q); if (end && m.nextElementSibling !== q) m.after(q); };
    const kosong = () => document.querySelectorAll('header.top,header#top').forEach((h) => { h.classList.remove('kosong'); if (![...h.querySelectorAll('a,button')].some((e) => e.offsetWidth)) h.classList.add('kosong'); }); // telefon: menu app ada di bawah, jadi baris atas yang kosong disembunyikan
    // nombor bintang dan hari app sendiri disembunyikan: jumlah semua subjek sudah ada di bar. Tab album lama juga, kerana Album ada di bar.
    /* Pautan profil lama dalam menu app: disembunyikan kerana Profil ada di bar atas, atau dinamakan semula jika halamannya mengandungi kemajuan. */
    const profil = () => { document.querySelectorAll('header a,nav a').forEach((e) => { if (e.closest('#bmbar') || !/^#\/?(profil|saya)$/.test(e.getAttribute('href') || '')) return;
      if (!kekal) { if (A.LAGI[app] && app !== 'm2') { const x = A.LAGI[app][0]; e.setAttribute('href', x[0]); e.textContent = '📈 ' + L(x[1], x[2]); e.removeAttribute('title'); e.removeAttribute('aria-label'); } else e.classList.add('bmoff'); return; }
      const t = L(kekal[1], kekal[2]); if (e.textContent.includes(t)) return; let ada = false; const w = document.createTreeWalker(e, NodeFilter.SHOW_TEXT); while (w.nextNode()) { const n = w.currentNode; n.data = n.data.replace(/👤/u, kekal[0]).replace(/Profile?|Profil|Saya|Me\b/, () => { ada = true; return t; }); } if (!ada) { e.textContent = t; e.style.cssText = 'width:auto;border-radius:12px;padding:0 12px'; } e.removeAttribute('title'); e.removeAttribute('aria-label'); });
      if (kekal) document.querySelectorAll('main h1,main h2,#app h1,#app h2').forEach((h) => { if (/^(👤\s*)?(Profil|Profile)$/u.test(h.textContent.trim())) h.textContent = L(kekal[1], kekal[2]); }); };
    const tidy = () => { profil(); document.querySelectorAll('header *').forEach((e) => { if (e.children.length > 3) return; const x = e.textContent.trim(); if (/^\d+\s*XP$/.test(x) || /^(⭐|🔥)/u.test(x) || /^[\d,. ]+\s*(⭐|🔥)$/u.test(x)) e.classList.add('bmoff'); });
      document.querySelectorAll('header a[href="#/album"], header a[href="#album"], nav a[href="#/album"], nav a[href="#album"]' + (DUNIA ? '' : ', .album-btn')).forEach((e) => { if (e.closest('#bmbar')) return; if (!DUNIA) e.classList.add('bmoff'); else [...e.childNodes, ...e.querySelectorAll('*')].forEach((n) => { const w = n.nodeType === 3 ? n : n.children.length ? null : n.firstChild; if (w && w.nodeType === 3 && /Album/.test(w.data)) w.data = w.data.replace('Album', app === 'm2' ? L('Kad', 'Cards') : L('Haiwan', 'Animals')); }); }); };
    let w; const later = () => { if (!w) w = requestAnimationFrame(() => { w = 0; tidy(); where(); hujung(); kosong(); }); };
    paint();
    q.addEventListener('click', () => sessionStorage.setItem('bmu.balik', app)); later(); addEventListener('hashchange', later); addEventListener('resize', later);
    new MutationObserver(later).observe(document.body, { childList: true, subtree: true, characterData: true }); new MutationObserver(paint).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    repaint = paint;
  }
  document.addEventListener('DOMContentLoaded', () => {
    const b = document.createElement('div'), q = document.createElement('div'); b.id = 'bmbar'; q.id = 'bmquick'; q.hidden = true; document.body.prepend(b); document.body.append(q); bar(b, q);
    if (!guest) { fix(document.body); new MutationObserver((l) => l.forEach((m) => m.addedNodes.forEach(fix))).observe(document.body, { childList: true, subtree: true }); }
  });
})();
