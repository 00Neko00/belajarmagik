/* ArabMagik: aplikasi utama (halaman, latihan, kamus, profil). */
(function () {
  const S = window.SOAL, L = (a, b) => window.L(a, b), $ = (s, el = document) => el.querySelector(s);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const en = () => window.LANG() === 'en', li = (a) => a[en() && a[1] !== undefined ? 1 : 0];
  const PASS = 80, pct = (c, n) => (n ? Math.round((c / n) * 100) : 0);
  const sfx = (k) => window.SFX && SFX[k]();

  // ---------- simpanan (peranti ini sahaja) ----------
  const DB = {
    get(k, d) { try { return JSON.parse(localStorage.getItem('arm_' + k)) ?? d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('arm_' + k, JSON.stringify(v)); return true; } catch (e) { return false; } },
    del(k) { try { localStorage.removeItem('arm_' + k); } catch (e) { /* */ } },
  };
  const opt = Object.assign({ rumi: true, tr: true }, DB.get('opt', {}));
  let list = DB.get('list', []), me = null, ses = null, tab = 'tetamu', stop = [], view = '', q = '', shown = 24, traceI = 0, talk = null, ear = null, run = 0;
  const load = (id) => DB.get('p_' + id, null);
  const save = () => { if (me && !DB.set('p_' + me.id, me) && !save.told) { save.told = 1; toast(L('Kemajuan tidak dapat disimpan pada peranti ini.', 'Progress cannot be saved on this device.')); } };
  me = DB.get('cur', null) && load(DB.get('cur'));
  const day = (d = new Date()) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
  function streak() { const y = new Date(); y.setDate(y.getDate() - 1); if (me.last !== day()) { me.streak = me.last === day(y) ? (me.streak || 0) + 1 : 1; me.last = day(); } }
  const prog = (id) => (me.units && me.units[id]) || { n: 0, c: 0, best: 0 };
  const stars = (b) => (b >= 90 ? '⭐⭐⭐' : b >= 70 ? '⭐⭐☆' : b >= 40 ? '⭐☆☆' : '☆☆☆');

  // ---------- teks ----------
  const ar = (t, c = '') => `<span class="ar ${c}" lang="ar">${t}</span>`;
  const ru = (t, c = '') => `<span class="ru ${c}">${RUMI(t)}</span>`;
  const note = (s) => s.replace(/[٠-٩]+/g, '<bdi class="ar">$&</bdi>').replace(/ ([,.])(?=\s|$)/g, '$1').replace(/\[\[(.+?)\]\]/g, (_, a) => { const one = ARUNITS(a).length < 2 || (a.includes(' ') && !/[\u064B-\u0652]/.test(a)) || a.includes('ـ'); return ar(a) + (one ? '' : ` ${ru(a)}`); });
  const pic = (p) => (p ? `<span class="pic ${/[٠-٩]/.test(p) ? 'num' : ''}">${p}</span>` : '');
  const TITLE = [null, ['Huruf', 'Letters'], ['Perkataan', 'Words'], ['Ayat', 'Sentences'], ['Perbualan', 'Talking']];
  const title = (u) => L(u.ms, u.en);
  const icon = (u, c = '') => `<span class="uicon ${c} ${/[\u0600-\u06FF]/.test(u.icon) ? 'ari' : ''}">${u.icon}</span>`;
  function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('show'); clearTimeout(toast.h); toast.h = setTimeout(() => t.classList.remove('show'), 3200); }
  const LN = { ar: ['Arab', 'Arabic'], ms: ['Melayu', 'Malay'], en: ['Inggeris', 'English'], zh: ['Mandarin', 'Mandarin'], ta: ['Tamil', 'Tamil'], de: ['Jerman', 'German'], ja: ['Jepun', 'Japanese'] };
  function say(t, lang = 'ar', quiet) { if (!t) return; if (!SAY.speak(t, lang) && !quiet) toast(L(`Peranti ini tiada suara bahasa ${LN[lang][0]}. Baca ejaan rumi.`, `This device has no ${LN[lang][1]} voice. Use the romanised spelling.`)); }
  const voiceNote = () => (SAY.cloud('ar') ? `<p class="fine">🔊 ${L('Peranti ini tiada suara Arab, jadi app menggunakan suara Claude. Sebutannya mungkin kurang tepat.', 'This device has no Arabic voice, so the app uses a Claude voice. Its pronunciation may not be exact.')}</p>` : SAY.has('ar') === false ? `<div class="notice vnote">🔇 ${L('Peranti ini tiada suara bahasa Arab, jadi butang 🔊 tidak berbunyi. Suara Arab boleh ditambah dalam tetapan “Text-to-speech” pada kebanyakan telefon. Sementara itu, guna ejaan rumi.', 'This device has no Arabic voice, so the 🔊 buttons are silent. Most phones let you add one in their text-to-speech settings. Until then, use the romanised spelling.')}</div>` : '');
  const optbar = () => `<div class="optbar"><button class="opt" data-act="opt" data-k="rumi" aria-pressed="${opt.rumi}">${opt.rumi ? '✔ ' : ''}${L('Ejaan rumi', 'Romanised spelling')}</button><button class="opt" data-act="opt" data-k="tr" aria-pressed="${opt.tr}">${opt.tr ? '✔ ' : ''}${L('Terjemahan', 'Translation')}</button></div>`;
  const langsw = (c = '') => `<div class="langsw ${c}" role="group" aria-label="Bahasa / Language"><button data-act="lang" data-l="ms" class="${en() ? '' : 'on'}" aria-pressed="${!en()}">BM</button><button data-act="lang" data-l="en" class="${en() ? 'on' : ''}" aria-pressed="${en()}">EN</button></div>`;

  // ---------- rangka ----------
  const NAV = () => [['utama', '🏠', L('Utama', 'Home')], ['cakap', '🗣️', L('Cakap', 'Talk')], ['main', '🎮', L('Main', 'Games')], ['kamus', '🌐', L('Kamus', 'Dictionary')], ['pasport', '🛂', L('Pasport', 'Passport')], ['profil', '👤', L('Profil', 'Profile')]];
  const shell = (inner, on) => `<header class="top"><a class="brand" href="#utama" aria-label="ArabMagik"><span class="logo">✦</span><span>ArabMagik</span></a>
    <nav class="topnav">${NAV().map(([h, i, l]) => `<a href="#${h}" class="${on === h ? 'on' : ''}">${i} ${l}</a>`).join('')}</nav>
    <div class="stats">${langsw()}<span class="pill">⭐ ${me.xp || 0}</span><span class="pill">🔥 ${me.streak || 0}</span></div></header>
    <main class="wrap">${inner}</main><nav class="bottomnav">${NAV().filter(([h]) => h !== 'pasport').map(([h, i, l]) => `<a href="#${h}" class="${on === h ? 'on' : ''}"><b>${i}</b>${l}</a>`).join('')}</nav>`;

  // ---------- log masuk ----------
  function vLogin() {
    const off = `<div class="notice">⚙️ ${L('Log masuk dan pendaftaran belum disambungkan. Buat masa ini, sila guna <b>Tetamu</b>.', 'Log in and sign up are not connected yet. For now, please use <b>Guest</b>.')}</div>`;
    const known = list.map(load).filter(Boolean);
    const mail = `<label>${L('E-mel', 'Email')}<input type="email" id="em" disabled placeholder="nama@contoh.com"></label><label>${L('Kata laluan', 'Password')}<input type="password" id="pw" disabled></label>`;
    return `<div class="login"><div class="login-card">${langsw('center')}<div class="hero-mark">ع</div><h1>ArabMagik</h1>
      <p class="sub">${L('Belajar bahasa Arab dari kosong:<br>huruf, perkataan, ayat dan perbualan', 'Learn Arabic from zero:<br>letters, words, sentences and talking')}</p>
      <div class="authtabs">${[['masuk', L('Log Masuk', 'Log In')], ['daftar', L('Daftar', 'Sign Up')], ['tetamu', L('Tetamu', 'Guest')]].map(([k, l]) => `<button data-act="tab" data-t="${k}" class="${tab === k ? 'on' : ''}" aria-pressed="${tab === k}">${l}</button>`).join('')}</div>
      ${tab !== 'tetamu' ? `${off}<form>${mail}<button class="btn big primary" type="button" disabled>${tab === 'masuk' ? L('Log Masuk', 'Log In') : L('Daftar', 'Sign Up')}</button></form><p><button class="btn" data-act="tab" data-t="tetamu">${L('Guna Tetamu', 'Use Guest')}</button></p>`
        : `<form id="guest" autocomplete="off"><label>${L('Nama murid', 'Pupil’s name')}<input id="gname" name="name" required maxlength="30" placeholder="${L('cth: Aisyah', 'e.g. Aisyah')}"></label><button class="btn big primary" type="submit">${L('Mula belajar', 'Start learning')} 🚀</button><p class="fine">${L('Kemajuan disimpan pada peranti ini sahaja.', 'Progress is saved on this device only.')}</p></form>
        ${known.length ? `<div class="known">${known.map((p) => `<button class="chip" data-act="use" data-id="${esc(p.id)}">👤 ${esc(p.name)}</button>`).join('')}</div>` : ''}`}</div></div>`;
  }

  // ---------- utama ----------
  function vHome(st) {
    st = st || me.stage || 1; me.stage = st;
    const us = S.STAGES[st], got = S.UNITS.filter((u) => prog(u.id).best >= PASS).length;
    return shell(`<section class="hello"><div><h2>${ar('مَرْحَبًا')} ${esc(me.name)}! 👋</h2><p><a href="#pasport">🛂 ${L(`${got} daripada ${S.UNITS.length} cop pasport dikumpul`, `${got} of ${S.UNITS.length} passport stamps collected`)}</a></p></div>
      <div class="hello-actions"><a class="btn" href="#cakap">🗣️ ${L('Sebut dan cakap', 'Say it and talk')}</a><a class="btn game-btn" href="#main">🎮 ${L('Jom Main', 'Play')}</a><a class="btn" href="#kamus">🌐 ${L('Kamus 7 bahasa', '7-language dictionary')}</a></div></section>
      <div class="tahun-tabs">${[1, 2, 3, 4].map((k) => `<a class="tt ${k === st ? 'on' : ''}" href="#tahap-${k}"><small>${L('Tahap', 'Stage')} ${k}</small>${li(TITLE[k])}</a>`).join('')}</div>
      <section class="units">${us.map((u) => { const p = prog(u.id); return `<a class="unit" href="#unit-${u.id}" style="--uc:${u.color}">${icon(u)}<span class="utitle">${title(u)}</span><span class="ustars" aria-label="${p.best}%">${stars(p.best)}</span><span class="ubar"><i style="width:${p.best}%"></i></span><span class="umeta">${p.n ? L(`Terbaik ${p.best}%`, `Best ${p.best}%`) : L('Belum dicuba', 'Not tried yet')}</span></a>`; }).join('')}</section>`, 'utama');
  }

  // ---------- unit ----------
  const how = (a) => `<button class="how" data-act="how" data-a="${a}">👄 ${L('Cara sebut', 'How to say it')}</button>`;
  const wcard = (w) => `<div class="wc">${w.g ? `<span class="gtag ${w.g}" title="${w.g === 'm' ? L('kata nama lelaki', 'masculine') : L('kata nama perempuan', 'feminine')}">${w.g === 'm' ? L('L', 'M') : L('P', 'F')}</span>` : ''}
    ${ROW[w.ar] ? `<button class="dbtn" data-act="dict" data-a="${w.ar}" aria-label="${L('Bahasa lain', 'Other languages')}">🌐</button>` : ''}
    <button class="wc-main" data-act="say" data-a="${w.ar}">${pic(w.pic)}${ar(w.ar)}${ru(w.ar)}<span class="tr hid">${L(w.ms, w.en)}</span>${w.fem ? `<span class="fem">${ar(w.fem)}${ru(w.fem)}<small class="fine">${L('bentuk perempuan', 'feminine form')}</small></span>` : ''}</button>${how(w.ar)}</div>`;
  const sline = (s) => `<div class="sn"><button class="say" data-act="say" data-a="${s.ar}" aria-label="${L('Dengar', 'Listen')}">🔊</button>${ar(s.ar)}${ru(s.ar)}<span class="tr hid" data-act="reveal">${L(s.ms, s.en)}</span>${how(s.ar)}</div>`;
  function letters(u) {
    const ls = LETTERS.slice(...u.letters);
    if (!ls[traceI]) traceI = 0;
    return `<h3 class="sec">${L('Huruf dan bentuknya', 'Letters and their shapes')}</h3><div class="ltable">${ls.map((l) => { const f = S.forms(l); return `<div class="lrow"><button class="lbig" data-act="say" data-a="${l.nameAr}">${ar(l.c)}<b>${li(l.r)}</b></button>
      <div class="forms">${['s', 'm', 'e'].map((k) => `<div>${ar(f[k])}<small>${{ s: L('awal', 'start'), m: L('tengah', 'middle'), e: L('akhir', 'end') }[k]}</small></div>`).join('')}</div>
      <button class="lex" data-act="say" data-a="${l.w.ar}"><span class="pic">${l.w.pic}</span><span>${ar(l.w.ar)}${ru(l.w.ar)}<span class="tr hid"><b>${L(l.w.ms, l.w.en)}</b></span></span></button><p class="ltip">👄 ${li(l.tip)}${l.joins ? '' : ' ' + L('Tidak bersambung dengan huruf selepasnya.', 'Does not join the next letter.')} <a href="#bunyi-${l.i}">${L('Cara sebut', 'How to say it')} ›</a></p></div>`; }).join('')}</div>
      <h3 class="sec">✍️ ${L('Tulis dengan jari', 'Write with your finger')}</h3><div class="trace"><div class="lpick">${ls.map((l, i) => `<button data-act="trace" data-i="${i}" class="${i === traceI ? 'on' : ''}" aria-label="${li(l.r)}">${ar(l.c)}</button>`).join('')}</div><canvas id="pad" aria-label="${L('Ruang menulis', 'Writing area')}"></canvas><div class="actions-row"><button class="btn" data-act="clear">${L('Padam', 'Clear')}</button><button class="btn primary" data-act="checkpad">${L('Semak', 'Check')} ✔</button></div><div class="fine" id="padmsg" aria-live="polite">${L('Ikut bentuk huruf yang kelabu.', 'Trace over the grey letter.')}</div></div>`;
  }
  // huruf, bunyi, perkataan dan ayat topik ini untuk "Contoh lain" dan "Cuba sendiri" (js/asas.js)
  const isi = (u) => [...(u.letters ? LETTERS.slice(...u.letters).map((l) => ({ k: 'huruf', t: l.c, s: l.nameAr, r: li(l.r) })) : []),
    ...(u.on && !u.letters ? [...u.on].flatMap((c) => (u.kind === 'long' ? ['َا', 'ِي', 'ُو'] : ['َ', 'ِ', 'ُ']).map((v) => ({ k: 'huruf', t: c + v, s: c + v, r: RUMI(c + v) }))) : []),
    ...S.words(u).map((w) => ({ k: 'kata', t: w.ar, s: w.ar, r: RUMI(w.ar), m: L(w.ms, w.en), p: pic(w.pic) })), ...S.sents(u).map((x) => ({ k: 'ayat', t: x.ar, s: x.ar, r: RUMI(x.ar), m: L(x.ms, x.en) }))];
  function vUnit(id) {
    const u = S.unit(id); if (!u) return vHome(); const as = ASAS.unit({ id: 'ar-' + id, items: isi(u), kadR: opt.rumi }); const p = prog(id), w = S.words(u);
    let body = '';
    if (u.letters) body = letters(u);
    else if (u.on) { const V = u.kind === 'long' ? [['َ', 'ا'], ['ِ', 'ي'], ['ُ', 'و']] : [['َ', ''], ['ِ', ''], ['ُ', '']]; body = `<h3 class="sec">${L('Ketik untuk dengar', 'Tap to listen')}</h3><div class="vgrid">${[...u.on].map((c) => V.map((v) => { const s = c + v[0] + v[1]; return `<button data-act="say" data-a="${s}">${ar(s)}<b>${RUMI(s)}</b></button>`; }).join('')).join('')}</div>`; }
    if (u.d) body = `<div class="actions-row"><a class="btn game-btn" href="#cakap-${u.id}">🎭 ${L('Main peranan', 'Play a part')}</a><button class="btn dark" data-act="playall">▶ ${L('Dengar semua', 'Play all')}</button></div><div class="dlgs">${u.d.map(([k, a, ms, e], i) => { const f = u.who[k === 'a' ? 0 : 1]; return `<div class="bub ${k}"><div class="face">${f[0]}<small>${L(f[1], f[2])}</small></div><button data-act="say" data-a="${a}" data-line="${i}">${ar(a)}${ru(a)}<span class="tr hid">${L(ms, e)}</span></button></div>`; }).join('')}</div>`;
    if (!u.letters && w.length) body += `<h3 class="sec">${L('Perkataan', 'Words')}</h3><div class="wgrid">${w.map(wcard).join('')}</div>`;
    if (u.s && u.s.length) body += `<h3 class="sec">${L('Ayat', 'Sentences')}</h3><div class="slist">${S.sents(u).map(sline).join('')}</div>`;
    const go = `<a class="btn primary big" href="#latihan-${id}">✏️ ${L('Mula latihan', 'Start practice')}</a>`;
    return shell(`<div class="crumbs"><a href="#tahap-${u.stage}">‹ ${li(TITLE[u.stage])}</a></div><section class="unit-head" style="--uc:${u.color}">${icon(u, 'big')}<div><h2>${title(u)}</h2><p>${stars(p.best)} ${p.n ? L(`Terbaik ${p.best}%`, `Best ${p.best}%`) : ''}</p></div></section>
      <div class="actions-row">${go}</div>${optbar()}${as.atas}${window.PELBAGAI ? PELBAGAI.video(id) : ''}<article class="notes">${u.notes.map((n) => `<p>${note(li(n))}</p>`).join('')}</article>${window.PELBAGAI ? PELBAGAI.nota(id) : ''}${body}${as.cuba}<div class="actions-row center">${go}</div>`, 'utama');
  }

  // ---------- latihan ----------
  const cell = (x, noru) => [x.p ? pic(x.p) : '', x.s ? `<button class="say" data-act="say" data-a="${x.s}" style="width:88px;height:88px;font-size:38px" aria-label="${L('Dengar lagi', 'Listen again')}">🔊</button>` : '', x.m ? ar(x.m, 'mark') : '', x.a ? ar(x.a) + (noru ? '' : ' ' + ru(x.a)) : '', x.r ? `<span class="ru keep tx">${li(x.r)}</span>` : '', x.t ? `<span class="tx">${li(x.t)}</span>` : ''].join(' ');
  function start(id) { const u = S.unit(id); ses = { id, qs: S.set(u, 10, SAY.has('ar') === true), i: 0, c: 0, done: null, put: [], log: [] }; }
  function vPractice() {
    const u = S.unit(ses.id), back = `<div class="crumbs"><a href="#unit-${ses.id}">‹ ${title(u)}</a></div>`;
    if (ses.i >= ses.qs.length) {
      const s = pct(ses.c, ses.qs.length), wrong = ses.log.map((ok, i) => (ok ? null : ses.qs[i])).filter(Boolean);
      return shell(`${back}<section class="result"><div class="big-score ${s >= 80 ? 'great' : s >= 50 ? 'ok' : 'low'}">${s}%</div><h2>${s >= PASS ? L('Syabas! Kamu dapat cop pasport 🛂', 'Well done! You earned a passport stamp 🛂') : L('Usaha yang baik! Cuba lagi untuk 80%', 'Good try! Aim for 80% next time')}</h2><p>${L(`${ses.c} daripada ${ses.qs.length} betul`, `${ses.c} out of ${ses.qs.length} correct`)}</p>
        <div class="actions-row center"><button class="btn primary" data-act="again">🔁 ${L('Set baharu', 'New set')}</button><a class="btn" href="#unit-${ses.id}">📖 ${L('Baca semula', 'Read again')}</a><a class="btn" href="#tahap-${u.stage}">🏠 ${L('Topik lain', 'Other topics')}</a></div></section>
        ${wrong.length ? `<h3 class="sec">${L('Ulang kaji yang ini', 'Go over these')}</h3><div class="slist">${wrong.map((x) => `<div class="why">${why(x)}</div>`).join('')}</div>` : ''}`, 'utama');
    }
    const x = ses.qs[ses.i], d = ses.done, ans = d !== null, ok = ans && d.ok;
    let body;
    if (x.k === 'ord') body = `<div class="tray2 ${ans ? (ok ? 'ok' : 'bad') : ''}">${ses.put.length ? ses.put.map((k, j) => `<button data-act="out" data-j="${j}" ${ans ? 'disabled' : ''}>${ar(x.tok[k])}</button>`).join('') : `<em>${L('Mula dari kanan', 'Start from the right')}</em>`}</div>${ans ? '' : `<div class="bank2">${x.tok.map((t, k) => `<button data-act="put" data-k="${k}" ${ses.put.includes(k) ? 'disabled' : ''}>${ar(t)}</button>`).join('')}</div>`}`;
    else body = `<div class="choices">${x.c.map((c, i) => `<button class="choice ${ans ? (i === x.ok ? 'right' : i === d.i ? 'wrong' : 'dim') : ''}" data-act="pick" data-i="${i}" ${ans ? 'disabled' : ''}><span class="lbl">${'ABCD'[i]}</span><span>${cell(c)}</span></button>`).join('')}</div>`;
    return shell(`${back}<div class="progress"><i style="width:${(ses.i / ses.qs.length) * 100}%"></i></div><div class="qcard ${ans ? (ok ? 'is-ok' : 'is-bad') : ''}"><div class="qmeta"><span>${L('Soalan', 'Question')} ${ses.i + 1}/${ses.qs.length}</span></div><div class="qask">${li(x.ask)}</div><div class="qbig">${x.q.map((c) => `<div>${cell(c, x.noru && !ans)}</div>`).join('')}</div>${body}
      ${ans ? `<div class="feedback ${ok ? 'ok' : 'bad'}" aria-live="polite"><div class="fb-title">${ok ? L('🎉 Betul!', '🎉 Correct!') : L('💪 Belum tepat. Jawapannya:', '💪 Not quite. The answer is:')}</div><div class="why">${why(x)}</div></div>` : ''}</div>
      ${ans ? `<div class="actions-row center">${x.say ? `<button class="btn" data-act="say" data-a="${x.say}">🔊 ${L('Dengar', 'Listen')}</button>` : ''}<button class="btn primary big" data-act="next">${ses.i + 1 < ses.qs.length ? L('Seterusnya', 'Next') : L('Lihat keputusan', 'See your result')} ➜</button></div>` : ''}`, 'utama');
  }
  const why = (x) => x.why.map((c) => `<div>${cell({ ...c, t: undefined })} ${c.t && li(c.t) ? (c.a || c.m || c.r ? '= ' : '') + `<b>${li(c.t)}</b>` : ''}</div>`).join('');
  function answer(ok, i) {
    ses.done = { ok, i }; ses.log[ses.i] = ok; if (ok) ses.c++; sfx(ok ? 'correct' : 'wrong');
    if (ok) say(ses.qs[ses.i].say, 'ar', true);
    if (ses.i === ses.qs.length - 1) { const p = prog(ses.id), s = pct(ses.c, ses.qs.length); me.units = me.units || {}; me.units[ses.id] = { n: p.n + ses.qs.length, c: p.c + ses.c, best: Math.max(p.best, s) }; me.xp = (me.xp || 0) + ses.c * 10; streak(); save(); }
    render(true);
  }

  // ---------- permainan ----------
  const THEMES = S.UNITS.filter((u) => u.stage === 2 || u.id === 'sifat' || u.id === 'harian');
  const pool = () => (me.theme && S.unit(me.theme) ? S.words(S.unit(me.theme)) : S.STAGES[2].filter((u) => u.id !== 'salam').flatMap(S.words).filter((w) => !w.ar.includes(' ')));
  function vGames() {
    return shell(`<h2 class="page-t">🎮 ${L('Permainan', 'Games')}</h2><label style="max-width:340px">${L('Tema perkataan', 'Word theme')}<select id="theme"><option value="">${L('Semua tema', 'All themes')}</option>${THEMES.map((u) => `<option value="${u.id}" ${me.theme === u.id ? 'selected' : ''}>${title(u)}</option>`).join('')}</select></label>
      <div class="ggrid">${Object.entries(GAMES).map(([k, g]) => `<button class="gcard" data-act="game" data-g="${k}"><span class="gi">${g.icon}</span><b>${li(g.n)}</b><span class="fine">${li(g.d)}</span>${(me.games || {})[k] ? `<span class="fine">🏆 ${me.games[k]}%</span>` : ''}</button>`).join('')}</div>`, 'main');
  }
  function clean() { run++; MIC.cancel(); stop.forEach((f) => f()); stop = []; if (window.SFX) SFX.stopMusic(); SAY.stop(); }
  function vGame(k) { const g = GAMES[k]; if (!g) return vGames(); return shell(`<div class="crumbs"><a href="#main">‹ ${L('Permainan', 'Games')}</a></div><h2>${g.icon} ${li(g.n)}</h2>${g.voice && SAY.has('ar') === false ? `<div class="notice">🔇 ${L('Permainan ini memerlukan suara bahasa Arab, tetapi peranti ini tiada. Cuba permainan lain.', 'This game needs an Arabic voice, and this device has none. Try another game.')}</div>` : '<div class="game" id="ga"></div>'}`, 'main'); }
  function play(k) {
    const el = $('#ga'), g = GAMES[k]; if (!el || !g) return;
    let live = true; const th = me.theme && S.unit(me.theme);
    let ss = th && !g.own ? S.sents(th) : []; if (ss.length < 4) ss = S.UNITS.filter((u) => u.stage === 2 || u.stage === 3).flatMap(S.sents);
    const ctx = {
      pool: pool(), sents: ss, say: (t) => say(t, 'ar', true),
      later(f, ms) { const h = setTimeout(() => live && f(), ms); stop.push(() => clearTimeout(h)); },
      every(f, ms) { const h = setInterval(() => live && f(), ms); stop.push(() => clearInterval(h)); },
      frame(f) { let h; const r = (t) => { if (!live) return; f(t); h = requestAnimationFrame(r); }; h = requestAnimationFrame(r); stop.push(() => cancelAnimationFrame(h)); },
      end(s, n) {
        if (!live) return; live = false; clean(); const p = Math.min(100, pct(s, n)); me.games = me.games || {}; me.games[k] = Math.max(me.games[k] || 0, p); me.xp = (me.xp || 0) + s * 5; streak(); save(); sfx(p >= 50 ? 'win' : 'lose');
        el.innerHTML = `<div class="result" style="box-shadow:none"><div class="big-score ${p >= 80 ? 'great' : p >= 50 ? 'ok' : 'low'}">${p}%</div><h2>${p >= 80 ? L('Hebat!', 'Brilliant!') : L('Permainan tamat', 'Game over')}</h2><p>+${s * 5} ⭐</p><div class="actions-row center"><button class="btn primary" data-act="replay">🔁 ${L('Main lagi', 'Play again')}</button><a class="btn" href="#main">${L('Permainan lain', 'Other games')}</a></div></div>`;
      },
    };
    stop.push(() => { live = false; }); g.run(el, ctx);
  }

  // ---------- kamus ----------
  const ROW = Object.fromEntries(KAMUS.map((r) => [r[0], r]));
  const fold = (s) => S.base(String(s)).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/[ʿʾ‘’']/g, '').toLowerCase();
  const ENT = (() => {
    const m = new Map(); const add = (w) => { if (ROW[w.ar] && !m.has(w.ar)) m.set(w.ar, w); };
    STAGE2.concat(STAGE3).flatMap(S.words).forEach(add); LETTERS.forEach((l) => add({ ...l.w, g: '', fem: '' })); STAGE1.flatMap((u) => (u.w ? S.words(u) : [])).forEach(add);
    return [...m.values()].map((w) => { const r = ROW[w.ar]; return { ...w, r, key: [w.ar, w.fem, RUMI(w.ar, false).replace(/[()]/g, ''), RUMI(w.ar, true).replace(/[()]/g, ''), RUMI(w.ar, true).replace(/\(.*?\)/g, ''), w.ms, w.en, ...r.slice(1), r[2].replace(/ /g, '')].map(fold) }; });
  })();
  const SENT = [...new Map(S.UNITS.concat(BUAL).flatMap(S.sents).map((s) => [s.ar, s])).values()].map((s) => ({ ...s, key: [s.ar, s.ms, s.en].map(fold) }));
  function entry(w) {
    const [, zh, py, ta, tr, de, ja, kana, ro] = w.r, rows = [['ms', w.ms], ['en', w.en], ['zh', zh, py], ['ta', ta, tr], ['de', de], ['ja', ja, [kana, ro].filter(Boolean).join(' · ')]];
    return `<div class="dent"><div class="dtop">${pic(w.pic)}<div class="grow">${ar(w.ar)}<div>${ru(w.ar, 'keep')}${w.g ? ` · <span class="fine">${w.g === 'm' ? L('lelaki', 'masculine') : L('perempuan', 'feminine')}</span>` : ''}</div>${w.fem ? `<div>${L('Perempuan', 'Feminine')}: ${ar(w.fem)} ${ru(w.fem, 'keep')}</div>` : ''}</div><button class="say" data-act="say" data-a="${w.ar}" aria-label="${L('Dengar bahasa Arab', 'Listen in Arabic')}">🔊</button></div>${how(w.ar)}
      <dl class="dlang">${rows.map(([l, t, s]) => `<div><dt>${li(LN[l])}</dt><dd lang="${l}">${esc(t)}${s ? `<small lang="${l}-Latn">${esc(s)}</small>` : ''}</dd><button class="say sm" data-act="say" data-l="${l}" data-a="${esc(l === 'ja' && kana ? kana : t)}" aria-label="${L('Dengar', 'Listen')}: ${li(LN[l])}">🔊</button></div>`).join('')}</dl></div>`;
  }
  function results() {
    const f = fold(q.trim()), hit = f ? ENT.filter((w) => w.key.some((k) => k.includes(f))) : ENT, rank = (w) => (w.key.some((k) => k === f) ? 0 : w.key.some((k) => k.startsWith(f)) ? 1 : 2);
    if (f) hit.sort((a, b) => rank(a) - rank(b));
    const ss = f.length > 1 ? SENT.filter((s) => s.key.some((k) => k.includes(f))).slice(0, 8) : [];
    return `<p class="fine" aria-live="polite">${L(`${hit.length} perkataan`, `${hit.length} ${hit.length === 1 ? 'word' : 'words'}`)}</p>${hit.slice(0, shown).map(entry).join('')}${hit.length > shown ? `<div class="actions-row center"><button class="btn" data-act="more">${L('Tunjuk lagi', 'Show more')}</button></div>` : ''}
      ${!hit.length && !ss.length ? `<div class="card">${L('Tiada dalam kamus ini. Kamus ini hanya ada perkataan daripada kursus. Cuba perkataan lain, contohnya “kucing” atau “buku”.', 'Not in this dictionary, which holds only words from this course. Try another word, such as “cat” or “book”.')}</div>` : ''}${ss.length ? `<h3 class="sec">${L('Dalam ayat', 'In sentences')}</h3><div class="slist">${ss.map(sline).join('')}</div>` : ''}`;
  }
  const vDict = () => shell(`<h2 class="page-t">🌐 ${L('Kamus 7 bahasa', '7-language dictionary')}</h2><p class="lead">${L('Taip dalam mana-mana bahasa: Arab, Melayu, Inggeris, Mandarin, Tamil, Jerman atau Jepun.', 'Type in any language: Arabic, Malay, English, Mandarin, Tamil, German or Japanese.')}</p><div class="dsearch"><input type="search" id="q" dir="auto" value="${esc(q)}" placeholder="${L('cth: kucing, cat, 猫', 'e.g. cat, kucing, 猫')}" aria-label="${L('Cari perkataan', 'Search for a word')}"></div>
    <div id="res">${results()}</div><p class="fine">${L('Terjemahan Tamil dan ungkapan panjang belum disemak oleh penutur asli.', 'The Tamil translations and longer phrases have not been checked by native speakers yet.')}</p>`, 'kamus');
  // ---------- sebut dan cakap ----------
  const LET = Object.fromEntries(LETTERS.map((l) => [l.c, l]));
  const HARD = 'عحخغقصضطظثذر';
  const syl = (a) => `<div class="syl" aria-label="${L('Suku kata', 'Syllables')}">${SUKU(a).map((w) => `<span>${w.map((x) => (x.s ? `<b class="st">${x.t}</b>` : `<i>${x.t}</i>`)).join('')}</span>`).join('')}</div>`;
  const strip = (k) => `<div class="strip" role="img" aria-label="${L('Tempat bunyi', 'Where the sound is made')}: ${li(TEMPAT[k])}">${TEMPAT.map((t, i) => `<span class="${i === k ? 'on' : ''}"><small>${li(t)}</small></span>`).join('')}</div>`;
  const listen = (a) => `<div class="actions-row center"><button class="btn primary" data-act="say" data-a="${a}">🔊 ${L('Dengar', 'Listen')}</button><button class="btn" data-act="slow" data-a="${a}">🐢 ${L('Perlahan', 'Slowly')}</button></div>`;
  // rakam dan banding: key = kunci klip, a = teks Arab, st = keadaan daripada MIC
  const repTxt = (n) => (n > 2 ? L('🌟 Bagus! Tiga kali siap', '🌟 Great! All three done') : `👏 ${L('Sudah sebut', 'I said it')} ${'●'.repeat(n)}${'○'.repeat(3 - n)}`);
  function recIn(key, a, st) {
    if (MIC.off) return `<button class="btn rep" data-act="rep" data-n="0">${repTxt(0)}</button><p class="fine">${MIC.why === 'denied' ? L('Mikrofon tidak dibenarkan di sini. ', 'The microphone is not allowed here. ') : ''}${L('Dengar, sebut kuat-kuat, kemudian ketik. Ulang tiga kali.', 'Listen, say it out loud, then tap. Do it three times.')}</p>`;
    if (st === 'ask') return `<p class="fine">🎤 ${L('Benarkan mikrofon untuk merakam…', 'Allow the microphone to record…')}</p>`;
    if (st === 'live') return `<button class="btn danger live" data-act="recstop"><span class="dot"></span> ${L('Sedang merakam. Ketik untuk berhenti', 'Recording. Tap to stop')}</button>`;
    const msg = st === 'quiet' ? L('Suara kamu tidak kedengaran. Cuba lagi dekat dengan mikrofon.', 'I could not hear you. Try again, closer to the microphone.') : st === 'fail' ? L('Rakaman tidak menjadi. Cuba lagi.', 'That recording did not work. Try again.') : '';
    const got = MIC.has(key), d = `data-key="${esc(key)}" data-a="${a}"`;
    return `<div class="actions-row center"><button class="btn" data-act="rec" ${d}>🎤 ${got ? L('Rakam semula', 'Record again') : L('Rakam suara saya', 'Record my voice')}</button>${got ? `<button class="btn" data-act="mine" ${d}>▶ ${L('Suara saya', 'My voice')}</button><button class="btn" data-act="comp" ${d}>👂 ${L('Banding', 'Compare')}</button>` : ''}</div>${msg ? `<p class="fine">${msg}</p>` : got ? `<p class="fine">${L('Dengar kedua-duanya. Adakah bunyi dan panjangnya sama?', 'Listen to both. Are the sounds and lengths the same?')}</p>` : ''}`;
  }
  const recBox = (key, a) => `<div class="rec" aria-live="polite">${recIn(key, a)}</div>`;
  const privacy = () => (MIC.off ? '' : `<p class="fine">🔒 ${L('Rakaman kekal pada peranti ini dan hilang apabila halaman ditutup. Rakaman tidak dihantar kepada sesiapa.', 'Recordings stay on this device and disappear when the page is closed. They are not sent to anyone.')}</p>`);
  function tips(a) {
    const out = [], seen = new Set(), add = (k, h) => { if (!seen.has(k)) { seen.add(k); out.push(h); } };
    for (const w of a.split(/\s+/)) {
      const u = ARUNITS(w); let sun = -1;
      u.forEach((x, i) => {
        const p = u[i - 1], n = u[i + 1], z = u[i + 2];
        if (x.c === 'ا' && !x.m && n && z && n.c === 'ل' && !/[\u064B-\u0650]/.test(n.m) && (!i || (i === 1 && 'وفبك'.includes(p.c)))) {
          if (z.m.includes('\u0651')) { sun = i + 2; add('sun', L(`${ar('الـ')} Huruf matahari: “l” tidak dibaca. Terus tekan huruf selepasnya.`, `${ar('الـ')} Sun letter: the “l” is silent. Press the next letter instead.`)); } else add('moon', L(`${ar('الـ')} Huruf bulan: sebut “l” dengan jelas.`, `${ar('الـ')} Moon letter: say the “l” clearly.`));
        }
        if (HARD.includes(x.c)) add(x.c, `<a href="#bunyi-${LET[x.c].i}">${ar(x.c)}</a> ${li(BUNYI[x.c].slice(2))}`);
        if (x.m.includes('\u0651') && i !== sun) add('sh', L(`${ar(x.c + '\u0651')} Huruf berganda: tahan bunyinya sekejap.`, `${ar(x.c + '\u0651')} Double letter: hold the sound a little longer.`));
        if (x.c === 'ة' && i === u.length - 1) add('ta', L(`${ar('ة')} Apabila berhenti, akhiri dengan “a”, bukan “t”.`, `${ar('ة')} When you stop here, end on “a”, not “t”.`));
      });
    }
    if (/[āīū]/.test(RUMI(a))) add('lg', L('Tahan ā, ī dan ū kira-kira dua kali lebih lama.', 'Hold ā, ī and ū about twice as long.'));
    return out.length ? out : [L('Tiada bunyi sukar di sini. Sebut dengan jelas.', 'There are no hard sounds here. Say it clearly.')];
  }
  function mean(a) { const l = LETTERS.find((x) => x.w.ar === a), hit = (x) => x.ar === a, w = ENT.find(hit) || (l && l.w) || SENT.find(hit) || S.UNITS.flatMap(S.words).find(hit); return w ? { t: L(w.ms, w.en), pic: w.pic } : { t: '' }; }
  function sayCard(a) { const m = mean(a); return `<div class="sayc">${pic(m.pic)}<div class="sbig">${ar(a)}</div><div>${ru(a, 'keep')}</div>${m.t ? `<div><b>${m.t}</b></div>` : ''}${syl(a)}${listen(a)}${recBox(a, a)}<ul class="tips">${tips(a).map((t) => `<li>${t}</li>`).join('')}</ul></div>`; }

  const stat = (id) => (me.talk || {})[id] || '';
  const CONV = BUAL.concat(S.STAGES[4]), conv = (id) => CONV.find((x) => x.id === id);
  const vTalkHome = () => shell(`<h2 class="page-t">🗣️ ${L('Sebut dan cakap', 'Say it and talk')}</h2>${voiceNote()}
    <a class="card bigl" href="#sebut"><span class="gi">👄</span><span><b>${L('Cara sebut', 'How to say it')}</b><span class="fine">${L('28 huruf: tempat lidah, bunyi yang serupa dan uji telinga', 'All 28 letters: where your tongue goes, similar sounds and an ear test')}</span></span></a>
    <h3 class="sec">🎭 ${L('Main peranan', 'Play a part')}</h3><p class="lead">${L('Pilih satu watak dan cakap bahagiannya. App membaca bahagian kawan kamu.', 'Choose a character and say their lines. The app reads your friend’s lines.')}</p>
    <section class="units">${CONV.map((u) => `<a class="unit" href="#cakap-${u.id}" style="--uc:${u.color}">${icon(u)}<span class="utitle">${title(u)}</span><span class="umeta">${stat(u.id).length > 1 ? '⭐⭐ ' + L('Kedua-dua watak siap', 'Both parts done') : stat(u.id) ? '⭐ ' + L('Satu watak siap', 'One part done') : L(`${u.d.length} ayat`, `${u.d.length} lines`)}</span></a>`).join('')}</section>${privacy()}`, 'cakap');
  const pairs = () => PASANG.map((p, i) => { const on = ear && ear.i === i; return `<div class="pair ${on ? 'on' : ''}">${p.map((x, j) => `<button data-act="ear" data-i="${i}" data-j="${j}">${pic(x[1])}${ar(x[0])}${ru(x[0], 'keep')}<span class="fine">${L(x[2], x[3])}</span></button>`).join('')}${SAY.has('ar') === false ? '' : `<button class="btn" data-act="eartest" data-i="${i}">${on ? '🔁 ' + L('Dengar lagi, kemudian pilih', 'Hear it again, then choose') : '❓ ' + L('Uji telinga', 'Test my ears')}</button>`}</div>`; }).join('');
  const vSounds = () => shell(`<div class="crumbs"><a href="#cakap">‹ ${L('Sebut dan cakap', 'Say it and talk')}</a></div><h2 class="page-t">👄 ${L('Cara sebut', 'How to say it')}</h2>${voiceNote()}<p class="lead">${L('Huruf disusun mengikut tempat bunyinya, dari bibir hingga ke tekak. Ketik satu huruf.', 'The letters are sorted by where you make them, from the lips to the throat. Tap one.')}</p>
    ${TEMPAT.map((t, k) => `<h3 class="sec">${li(t)}</h3><div class="sgrid">${LETTERS.filter((l) => BUNYI[l.c][0] === k).map((l) => `<a href="#bunyi-${l.i}" class="${HARD.includes(l.c) ? 'hard' : ''}">${ar(l.c)}<b>${li(l.r)}</b></a>`).join('')}</div>`).join('')}<p class="fine">${L('Kotak ungu: bunyi yang perlu lebih latihan.', 'Purple boxes: sounds that need more practice.')}</p>
    <h3 class="sec">👂 ${L('Bunyi yang mudah tertukar', 'Sounds that are easy to mix up')}</h3><p class="lead">${SAY.has('ar') === false ? L('Minta seseorang membaca satu daripada dua perkataan, kemudian teka yang mana.', 'Ask someone to read one of the two words, then guess which it was.') : L('Dengar kedua-duanya, kemudian tekan “Uji telinga” dan teka yang mana dibaca.', 'Listen to both, then press “Test my ears” and guess which one was read.')}</p><div class="pairs" id="pairs">${pairs()}</div>
    <h3 class="sec">🥁 ${L('Rentak perkataan', 'The beat of a word')}</h3><article class="notes"><p>${L('Kad “Cara sebut” membahagikan perkataan kepada suku kata. Suku kata yang berwarna gelap disebut lebih kuat.', 'Each “How to say it” card splits a word into syllables. Say the dark one more strongly.')}</p>${syl('كِتَابٌ')}<p>${L('Jika tiada yang gelap, tekanannya boleh berbeza mengikut negara. Ikut suara yang kamu dengar.', 'If none is dark, the stress can change from country to country. Follow the voice you hear.')}</p></article>`, 'cakap');
  function vSound(i) {
    const l = LETTERS[i]; if (!l) return vSounds();
    const b = BUNYI[l.c], alif = l.c === 'ا', txt = (x) => note(li(x).replace(/[\u0621-\u064A]/g, '[[$&]]')), go = (k) => { const n = LETTERS[(i + k + 28) % 28]; return `<a class="btn" href="#bunyi-${n.i}" aria-label="${li(n.r)}">${ar(n.c)}</a>`; };
    const set = alif ? ['أَ', 'إِ', 'أُ', 'آ', 'إِي', 'أُو'] : ['َ', 'ِ', 'ُ', 'َا', 'ِي', 'ُو'].map((v) => l.c + v);
    return shell(`<div class="crumbs"><a href="#sebut">‹ ${L('Cara sebut', 'How to say it')}</a></div><section class="snd"><button class="lbig" data-act="say" data-a="${l.nameAr}">${ar(l.c)}<b>${li(l.r)} 🔊</b></button><div>${strip(b[0])}<p><b>${L('Caranya:', 'How:')}</b> ${txt(b.slice(2))}</p><p><b>${L('Bandingkan:', 'Compare:')}</b> ${txt(l.tip)}</p><p><b>${L('Awas:', 'Watch out:')}</b> ${txt(b.slice(4))}</p>
      ${alif ? '' : `<p>✋ ${b[1] ? L('Sentuh leher kamu. Ia <b>bergetar</b> semasa bunyi ini.', 'Touch your neck. It <b>buzzes</b> on this sound.') : L('Sentuh leher kamu. Ia <b>tidak bergetar</b> semasa bunyi ini.', 'Touch your neck. It does <b>not</b> buzz on this sound.')}</p>`}</div></section>
      ${voiceNote()}<h3 class="sec">${L('Dengar dan tiru', 'Listen and copy')}</h3><div class="vgrid">${set.map((s) => `<button data-act="say" data-a="${s}">${ar(s)}<b>${RUMI(s)}</b></button>`).join('')}</div>
      <h3 class="sec">${L('Dalam perkataan', 'In a word')}</h3><div class="card">${sayCard(l.w.ar)}</div>${privacy()}<div class="actions-row center">${go(-1)}<a class="btn" href="#sebut">${L('Semua huruf', 'All letters')}</a>${go(1)}</div>`, 'cakap');
  }

  // main peranan: talk.i = baris murid yang sedang menunggu, atau d.length apabila tamat
  const turnOf = (u, i) => { while (i < u.d.length && u.d[i][0] !== talk.role) i++; return i; };
  const ck = (u, i) => `${u.id}:${i}`;
  function vTalk(id) {
    const u = conv(id); if (!u) return vTalkHome();
    if (!talk || talk.id !== id) talk = { id, role: '', i: 0, mem: false, peek: false };
    const back = `<div class="crumbs"><a href="#cakap">‹ ${L('Sebut dan cakap', 'Say it and talk')}</a></div><h2>${u.icon} ${title(u)}</h2>`, who = (k) => u.who[k === 'a' ? 0 : 1], nm = (k) => L(who(k)[1], who(k)[2]);
    if (!talk.role) return shell(`${back}${voiceNote()}<p class="lead">${L('Kamu mahu jadi siapa?', 'Who do you want to be?')}</p><div class="roles">${['a', 'b'].map((k) => `<button data-act="role" data-k="${k}"><span class="face">${who(k)[0]}</span><b>${nm(k)}</b>${stat(id).includes(k) ? '⭐' : ''}</button>`).join('')}</div>
      <label class="check"><input type="checkbox" id="mem"> ${L('Cabaran: sembunyikan ayat saya, tunjuk maksudnya sahaja', 'Challenge: hide my lines and show only the meaning')}</label>${privacy()}`, 'cakap');
    const bub = (l, i) => `<div class="bub ${l[0] === talk.role ? 'b' : 'a'}"><div class="face">${who(l[0])[0]}<small>${nm(l[0])}</small></div><button data-act="say" data-a="${l[1]}" data-line="${i}">${ar(l[1])}${ru(l[1])}<span class="tr hid">${L(l[2], l[3])}</span></button></div>`;
    const log = `<div class="dlgs">${u.d.slice(0, talk.i).map(bub).join('')}</div>`;
    if (talk.i >= u.d.length) return shell(`${back}<section class="result"><h2>🎉 ${L(`Syabas! Kamu sudah jadi ${nm(talk.role)}.`, `Well done! You played ${nm(talk.role)}.`)}</h2><div class="actions-row center"><button class="btn primary" data-act="role" data-k="${talk.role === 'a' ? 'b' : 'a'}">🔄 ${L('Tukar watak', 'Swap parts')}</button><button class="btn" data-act="replaytalk">▶ ${u.d.some((l, i) => MIC.has(ck(u, i))) ? L('Dengar dengan suara saya', 'Hear it with my voice') : L('Dengar semua', 'Play all')}</button><a class="btn" href="#cakap">${L('Perbualan lain', 'Other conversations')}</a></div></section>${log}`, 'cakap');
    const l = u.d[talk.i];
    return shell(`${back}<div class="progress"><i style="width:${(talk.i / u.d.length) * 100}%"></i></div>${talk.i < 2 ? voiceNote() : ''}${log}<section class="myturn" id="turn"><div class="qask">${who(talk.role)[0]} ${L('Giliran kamu. Cakap:', 'Your turn. Say:')}</div><div class="tx">${L(l[2], l[3])}</div>${talk.mem && !talk.peek ? `<button class="btn" data-act="peek">👀 ${L('Tunjuk ayat Arab', 'Show the Arabic')}</button>` : `<div class="sbig">${ar(l[1])}</div>${ru(l[1], 'keep')}${syl(l[1])}${listen(l[1])}`}
      ${recBox(ck(u, talk.i), l[1])}<div class="actions-row center"><button class="btn primary big" data-act="said">✔ ${L('Saya sudah cakap', 'I have said it')}</button></div></section>`, 'cakap');
  }
  // app membaca baris kawan, satu demi satu; berhenti jika halaman berubah
  function chain(from, to, line) { const mine = ++run; let i = from; const go = () => { if (mine === run && i < to) { const k = i++; line(k, () => setTimeout(go, 350)); } else if (mine === run) document.querySelectorAll('.now').forEach((x) => x.classList.remove('now')); }; go(); }
  function step(from) {
    const u = conv(talk.id); render(true);
    const t = $('#turn'); if (t) t.scrollIntoView({ block: 'center' }); else scrollTo(0, 0);
    chain(from, talk.i, (k, nx) => { if (u.d[k][0] === talk.role || !SAY.speak(u.d[k][1], 'ar', nx)) nx(); });
  }
  function modal(html) { const d = document.createElement('div'); d.className = 'gover modal'; d.setAttribute('role', 'dialog'); d.innerHTML = `<div class="gover-c">${html}<div class="actions-row center"><button class="btn primary" data-act="close">${L('Tutup', 'Close')}</button></div></div>`; d.onclick = (e) => { if (e.target === d || e.target.closest('a')) ACT.close(); }; document.body.appendChild(d); $('[data-act=close]', d).focus({ preventScroll: true }); return d; }

  // ---------- pasport & profil ----------
  const vPass = () => shell(`<h2 class="page-t">🛂 ${L('Pasport Bahasa Arab', 'Arabic Passport')}</h2><p class="lead">${L('Dapatkan 80% dalam latihan sesuatu topik untuk mendapat copnya.', 'Score 80% in a topic’s practice to earn its stamp.')}</p>${[1, 2, 3, 4].map((st) => `<h3 class="sec">${L('Tahap', 'Stage')} ${st}: ${li(TITLE[st])}</h3><div class="stamps">${S.STAGES[st].map((u) => { const g = prog(u.id).best >= PASS; return `<a class="stamp ${g ? 'got' : ''}" href="#unit-${u.id}" style="--uc:${u.color}"><span class="si">${u.icon}</span>${title(u)}${g ? ar('مُمْتَازٌ') : `<br>${prog(u.id).best}%`}</a>`; }).join('')}</div>`).join('')}`, 'pasport');
  function vProfile() {
    const us = S.UNITS.filter((u) => prog(u.id).n), n = us.reduce((a, u) => a + prog(u.id).n, 0), c = us.reduce((a, u) => a + prog(u.id).c, 0);
    return shell(`<h2 class="page-t">👤 ${esc(me.name)}</h2><div class="kpis"><div class="kpi"><b>${me.xp || 0}</b><span>${L('mata', 'points')}</span></div><div class="kpi"><b>${n}</b><span>${L('soalan dijawab', 'questions answered')}</span></div><div class="kpi"><b>${pct(c, n)}%</b><span>${L('jawapan betul', 'answers correct')}</span></div><div class="kpi"><b>${me.streak || 0}</b><span>${L('hari berturut-turut', 'days in a row')}</span></div></div>
      <div class="card"><h3>${L('Kemajuan topik', 'Topic progress')}</h3>${us.length ? `<div class="bars">${us.map((u) => { const p = prog(u.id), v = pct(p.c, p.n); return `<div class="hbar"><span>${title(u)}</span><span class="track"><i style="width:${v}%;background:${v >= 80 ? '#36b37e' : v >= 50 ? '#ffab00' : '#e5484d'}"></i></span><b>${v}%</b></div>`; }).join('')}</div>` : `<p class="fine">${L('Belum ada latihan. Pilih satu topik di halaman Utama.', 'No practice yet. Choose a topic on the Home page.')}</p>`}</div>
      <div class="card"><h3>${L('Tetapan', 'Settings')}</h3>${optbar()}<div class="optbar"><button class="opt" data-act="snd" aria-pressed="${SFX.enabled}">${SFX.enabled ? '✔ ' : ''}${L('Bunyi kesan', 'Sound effects')}</button></div><p class="fine">${L('Kemajuan disimpan pada peranti ini sahaja. Akaun awan belum disambungkan.', 'Progress is saved on this device only. Cloud accounts are not connected yet.')}</p>
      <div class="actions-row"><button class="btn" data-act="out-user">${L('Tukar murid', 'Switch pupil')}</button><button class="btn danger" data-act="del">${L('Padam murid ini', 'Delete this pupil')}</button></div></div>`, 'profil');
  }

  // ---------- ruang menulis ----------
  let pad = null;
  function setupPad() {
    const cv = $('#pad'), u = S.unit(view.slice(5)); if (!cv || !u || !u.letters) { pad = null; return; }
    const W = (cv.width = 600), H = (cv.height = 480), g = cv.getContext('2d'), ink = document.createElement('canvas'), gl = document.createElement('canvas'); ink.width = gl.width = W; ink.height = gl.height = H;
    const l = LETTERS.slice(...u.letters)[traceI] || LETTERS[u.letters[0]], k = gl.getContext('2d'), i = ink.getContext('2d', { willReadFrequently: true });
    const draw = () => { g.clearRect(0, 0, W, H); g.globalAlpha = 0.22; g.drawImage(gl, 0, 0); g.globalAlpha = 1; g.drawImage(ink, 0, 0); };
    const glyph = () => { let z = 340; k.direction = 'rtl'; k.textAlign = 'center'; k.fillStyle = '#24304f'; const set = () => { k.font = `700 ${z}px Arab, serif`; return k.measureText(l.c); }; let m = set(); const w = m.actualBoundingBoxLeft + m.actualBoundingBoxRight, h = m.actualBoundingBoxAscent + m.actualBoundingBoxDescent; z *= Math.min(460 / w, 360 / h); m = set(); k.clearRect(0, 0, W, H); k.fillText(l.c, W / 2 + (m.actualBoundingBoxLeft - m.actualBoundingBoxRight) / 2, H / 2 + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2); draw(); };
    i.lineCap = i.lineJoin = 'round'; i.lineWidth = 34; i.strokeStyle = '#7a3fc4'; let last = null;
    const pt = (e) => { const r = cv.getBoundingClientRect(); return [((e.clientX - r.left) / r.width) * W, ((e.clientY - r.top) / r.height) * H]; };
    const line = (p) => { i.beginPath(); i.moveTo(...(last || p)); i.lineTo(p[0] + 0.1, p[1]); i.stroke(); last = p; draw(); };
    cv.onpointerdown = (e) => { cv.setPointerCapture(e.pointerId); last = null; line(pt(e)); }; cv.onpointermove = (e) => { if (last) line(pt(e)); }; cv.onpointerup = cv.onpointercancel = () => { last = null; };
    pad = { clear() { i.clearRect(0, 0, W, H); draw(); }, l, check() { const a = k.getImageData(0, 0, W, H).data, b = i.getImageData(0, 0, W, H).data; let t = 0, hit = 0, out = 0; for (let x = 3; x < a.length; x += 16) { if (a[x] > 120) { t++; if (b[x]) hit++; } else if (b[x]) out++; } return { cover: hit / t, spill: out / t }; } };
    glyph(); if (document.fonts) document.fonts.load('700 100px Arab', l.c).then(glyph).catch(() => {});
  }

  // ---------- laluan & acara ----------
  function render(keep) {
    clean(); document.querySelectorAll('.modal').forEach((m) => m.remove());
    const h = decodeURIComponent(location.hash.slice(1)) || 'utama', app = $('#app'), nv = h !== view; view = h; const y = scrollY;
    document.body.className = (opt.rumi ? '' : 'no-rumi ') + (opt.tr ? '' : 'no-tr');
    const [a, ...r] = h.split('-'), b = r.join('-'); let html;
    if (a !== 'cakap' || !b) talk = null;
    if (!me) html = vLogin();
    else if (a === 'tahap' && S.STAGES[+b]) { html = vHome(+b); save(); } else if (a === 'unit') { if (nv) traceI = 0; html = vUnit(b); } else if (a === 'latihan' && S.unit(b)) { if (!ses || ses.id !== b || (nv && ses.i >= ses.qs.length)) start(b); html = vPractice(); } else if (a === 'main') html = b ? vGame(b) : vGames(); else if (a === 'kamus') html = vDict(); else if (a === 'cakap') html = b ? vTalk(b) : vTalkHome(); else if (a === 'sebut') { if (nv) ear = null; html = vSounds(); } else if (a === 'bunyi') html = vSound(+b); else if (a === 'pasport') html = vPass(); else if (a === 'profil') html = vProfile(); else html = vHome();
    app.innerHTML = html; if (me && a === 'unit') setupPad(); if (me && a === 'main' && b) play(b);
    if (nv && !keep) scrollTo(0, 0); else scrollTo(0, y);
    if (me && a === 'latihan' && ses.i < ses.qs.length && ses.done === null && ses.qs[ses.i].auto) say(ses.qs[ses.i].play, 'ar', true);
    if (me && a === 'latihan' && ses.done) { const nx = $('[data-act=next]'); if (nx) nx.focus({ preventScroll: true }), nx.scrollIntoView({ block: 'nearest' }); }
  }
  const ACT = {
    lang(d) { setLang(d.l); render(true); }, tab(d) { tab = d.t; render(true); },
    use(d) { me = load(d.id); DB.set('cur', d.id); location.hash === '#utama' ? render() : (location.hash = 'utama'); },
    opt(d) { opt[d.k] = !opt[d.k]; DB.set('opt', opt); render(true); },
    say(d, el) { el.querySelectorAll('.hid').forEach((x) => x.classList.add('shown')); say(d.a, d.l || 'ar'); }, reveal(d, el) { el.classList.toggle('shown'); },
    slow(d) { if (!SAY.speak(d.a, 'ar', null, true)) toast(L('Peranti ini tiada suara bahasa Arab. Baca suku kata satu demi satu.', 'This device has no Arabic voice. Read the syllables one by one.')); },
    how(d) { document.querySelectorAll('.modal').forEach((m) => m.remove()); modal(sayCard(d.a) + privacy()); },
    rec(d, el) {
      const box = el.closest('.rec'); run++; SAY.stop();
      MIC.start(d.key, (st) => {
        if (!box.isConnected) return;
        if (st === 'off') document.querySelectorAll('.rec').forEach((x) => { x.innerHTML = recIn(d.key, d.a); }); else box.innerHTML = recIn(d.key, d.a, st);
        const b = $('button', box); if (b) b.focus({ preventScroll: true });
      });
    },
    rep(d, el) { const n = (+d.n % 3) + 1; el.dataset.n = n; el.innerHTML = repTxt(n); sfx(n > 2 ? 'correct' : 'click'); },
    recstop() { MIC.stop(); }, mine(d) { run++; SAY.stop(); MIC.play(d.key); },
    comp(d) { const me2 = ++run, then = () => setTimeout(() => { if (me2 === run) MIC.play(d.key); }, 350); MIC.quiet(); if (!SAY.speak(d.a, 'ar', then)) then(); },
    role(d) { const m = $('#mem'); if (m) talk.mem = m.checked; talk.role = d.k; talk.peek = false; talk.i = turnOf(conv(talk.id), 0); step(0); },
    peek() { talk.peek = true; render(true); },
    said() {
      const u = conv(talk.id), from = talk.i + 1; talk.i = turnOf(u, from); talk.peek = false;
      if (talk.i >= u.d.length) { const t = stat(u.id); me.talk = me.talk || {}; if (!t.includes(talk.role)) { me.talk[u.id] = t + talk.role; me.xp = (me.xp || 0) + 30; } streak(); save(); sfx('win'); } else sfx('click');
      step(from);
    },
    replaytalk() { const u = conv(talk.id); SAY.stop(); MIC.quiet(); chain(0, u.d.length, (k, nx) => { document.querySelectorAll('.now').forEach((x) => x.classList.remove('now')); const b = $(`[data-line="${k}"]`); if (b) { b.classList.add('now'); b.scrollIntoView({ block: 'nearest' }); } if (MIC.has(ck(u, k))) MIC.play(ck(u, k), nx); else if (!SAY.speak(u.d[k][1], 'ar', nx)) nx(); }); },
    eartest(d) { if (!ear || ear.i !== +d.i) ear = { i: +d.i, ok: Math.random() < 0.5 ? 0 : 1 }; $('#pairs').innerHTML = pairs(); say(PASANG[ear.i][ear.ok][0]); },
    ear(d) {
      if (!ear || ear.i !== +d.i) { say(PASANG[+d.i][+d.j][0]); return; }
      const ok = +d.j === ear.ok, r = RUMI(PASANG[ear.i][ear.ok][0]).replace(/\(.*?\)/, ''); ear = null; sfx(ok ? 'correct' : 'wrong'); $('#pairs').innerHTML = pairs();
      toast(ok ? L('🎉 Betul! Telinga kamu tajam.', '🎉 Correct! Sharp ears.') : L(`Belum tepat. Itu “${r}”. Dengar kedua-duanya lagi.`, `Not quite. That was “${r}”. Listen to both again.`));
    },
    dict(d) { modal(entry(ENT.find((w) => w.ar === d.a))); }, close() { if (!$('.modal')) return; document.querySelectorAll('.modal').forEach((m) => m.remove()); run++; SAY.stop(); MIC.cancel(); },
    pick(d) { if (!ses.done) answer(+d.i === ses.qs[ses.i].ok, +d.i); },
    put(d) { const x = ses.qs[ses.i]; ses.put.push(+d.k); if (ses.put.length === x.tok.length) answer(ses.put.map((k) => x.tok[k]).join(' ') === x.ans); else render(true); },
    out(d) { ses.put.splice(+d.j, 1); render(true); },
    next() { ses.i++; ses.done = null; ses.put = []; if (ses.i >= ses.qs.length && pct(ses.c, ses.qs.length) >= PASS) sfx('win'); render(true); scrollTo(0, 0); }, again() { start(ses.id); render(); scrollTo(0, 0); },
    playall() { const u = S.unit(view.slice(5)); let i = 0; const go = () => { document.querySelectorAll('.now').forEach((x) => x.classList.remove('now')); if (i >= u.d.length || view !== 'unit-' + u.id) return; const b = $(`[data-line="${i}"]`); if (b) b.classList.add('now'); if (!SAY.speak(u.d[i++][1], 'ar', () => setTimeout(go, 350))) { b.classList.remove('now'); say('x'); } }; go(); },
    trace(d) { traceI = +d.i; document.querySelectorAll('.lpick button').forEach((b, i) => b.classList.toggle('on', i === traceI)); setupPad(); if (pad) say(pad.l.nameAr, 'ar', true); $('#padmsg').textContent = L('Ikut bentuk huruf yang kelabu.', 'Trace over the grey letter.'); },
    clear() { if (pad) pad.clear(); },
    checkpad() { if (!pad) return; const { cover, spill } = pad.check(), ok = cover > 0.75 && spill < 1.6; sfx(ok ? 'correct' : 'wrong'); $('#padmsg').textContent = ok ? L('🌟 Cantik! Cuba huruf seterusnya.', '🌟 Lovely! Try the next letter.') : cover <= 0.75 ? L('Belum lengkap. Tulis atas semua bahagian kelabu, termasuk titiknya.', 'Not complete yet. Cover all of the grey, including the dots.') : L('Terlalu banyak di luar garisan. Padam dan cuba lagi.', 'Too much outside the lines. Clear it and try again.'); },
    game(d) { location.hash = 'main-' + d.g; }, replay() { render(); },
    more() { shown += 40; $('#res').innerHTML = results(); }, snd() { SFX.enabled = !SFX.enabled; render(true); },
    'out-user'() { MIC.clear(); me = null; DB.del('cur'); render(); },
    del() { const d = modal(`<p style="font-weight:800">${L('Padam murid ini dan semua kemajuannya? Ini tidak boleh dipulihkan.', 'Delete this pupil and all their progress? This cannot be undone.')}</p><button class="btn danger" data-act="del2">${L('Ya, padam', 'Yes, delete')}</button>`); return d; },
    del2() { MIC.clear(); DB.del('p_' + me.id); list = list.filter((x) => x !== me.id); DB.set('list', list); DB.del('cur'); me = null; render(); },
  };
  document.addEventListener('click', (e) => { const el = e.target.closest('[data-act]'); if (!el || el.disabled || !ACT[el.dataset.act]) return; ACT[el.dataset.act](el.dataset, el); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') ACT.close(); const i = 'abcd'.indexOf(e.key.toLowerCase()), b = i >= 0 && !/INPUT|SELECT/.test(e.target.tagName) && !e.ctrlKey && !e.metaKey && document.querySelectorAll('.choice')[i]; if (b && !b.disabled) b.click(); });
  document.addEventListener('submit', (e) => { e.preventDefault(); if (e.target.id !== 'guest') return; const name = $('#gname').value.trim(); if (!name) return; me = { id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), name, xp: 0, streak: 0, units: {}, games: {}, stage: 1 }; list = [me.id, ...list].slice(0, 12); DB.set('list', list); DB.set('cur', me.id); save(); location.hash === '#utama' ? render() : (location.hash = 'utama'); });
  document.addEventListener('input', (e) => { if (e.target.id === 'q') { q = e.target.value; shown = 24; $('#res').innerHTML = results(); } });
  document.addEventListener('change', (e) => { if (e.target.id === 'theme') { me.theme = e.target.value; save(); } });
  addEventListener('hashchange', () => { if (location.hash.slice(1) !== view || $('#guest')) render(); });
  // suara peranti kerap dimuatkan lewat: kemas kini nota “tiada suara” sekali sahaja, tanpa mengganggu latihan atau permainan
  window.onVoices = () => { if (me && SAY.has('ar')) document.querySelectorAll('.vnote').forEach((x) => x.remove()); };
  let failAt = 0; window.onVoiceFail = (none) => { if (none) { toast(L('Peranti ini tiada suara bahasa Arab. Baca ejaan rumi.', 'This device has no Arabic voice. Use the romanised spelling.')); return; } if (Date.now() - failAt < 8000) return; failAt = Date.now(); toast(L('Suara tidak dapat dimainkan sekarang. Cuba sebentar lagi.', 'The voice cannot play right now. Try again shortly.')); };
  const hot = window.claude && window.claude.hot;
  if (hot && hot.snapshot) hot.snapshot(() => ({ ses, talk, q, tab, name: $('#gname') ? $('#gname').value : '' }));
  const boot = (d) => { if (d && d.ses && d.ses.qs) ses = d.ses; if (d && d.talk) talk = d.talk; if (d && d.q) q = d.q; if (d && d.tab) tab = d.tab; render(); if (d && d.name && $('#gname')) $('#gname').value = d.name; };
  if (hot && hot.ready) hot.ready(boot); else boot(hot && hot.data);
  if ('serviceWorker' in navigator && location.protocol === 'https:' && !/claude/.test(location.hostname) && window.top === window) navigator.serviceWorker.register('sw.js').catch(() => {});
})();
