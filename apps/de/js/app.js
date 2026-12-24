/* DeutschMagik: main app (hash routes, guest profiles, lessons, practice, tests, dictionary, games, album). */
(function () {
  const C = window.COURSE, E = window.ENGINE, K = window.KAMUS, L = (a, b) => window.L(a, b);
  const $ = (s, el = document) => el.querySelector(s);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const { de, mean, pron, spk } = E;
  const T = (u) => L(u.title[0], u.title[1]);
  const pct = (c, n) => (n ? Math.round((c / n) * 100) : 0);
  const day = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const PASS = 70;

  // ---------------- storage (this device only) ----------------
  const store = { get(k, d) { try { return JSON.parse(localStorage.getItem('dm_' + k)) ?? d; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem('dm_' + k, JSON.stringify(v)); return true; } catch (e) { return false; } }, del(k) { try { localStorage.removeItem('dm_' + k); } catch (e) { /* */ } } };
  const People = {
    all: () => store.get('list', []).map((id) => store.get('p_' + id, null)).filter(Boolean),
    save(p) { p.updatedAt = Date.now(); const ok = store.set('p_' + p.id, p); store.set('list', [p.id, ...store.get('list', []).filter((x) => x !== p.id)].slice(0, 12)); store.set('current', p.id); if (!ok && !S.warned) { S.warned = true; toast(L('⚠️ Kemajuan tidak dapat disimpan pada peranti ini.', '⚠️ Progress can’t be saved on this device.')); } },
    remove(id) { store.del('p_' + id); store.set('list', store.get('list', []).filter((x) => x !== id)); store.del('current'); },
    make: (name) => ({ id: Math.random().toString(36).slice(2, 10), name, createdAt: Date.now(), xp: 0, streak: { last: '', count: 0 }, units: {}, tests: [], games: {}, stickers: {}, talks: {}, said: {}, lv: 1 }),
  };
  const S = { p: null, tab: 'tetamu', ses: null, test: null, hide: false, kq: '', ku: '', kl: '', kn: 30 };

  // ---------------- small helpers ----------------
  function toast(h) { const t = $('#toast'); t.innerHTML = h; t.classList.add('show'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 2800); }
  function dialog(html, cls = '') { const d = document.createElement('div'); d.className = 'gover modal ' + cls; d.innerHTML = `<div class="gover-c" role="dialog" aria-modal="true">${html}</div>`; document.body.appendChild(d); const b = d.querySelector('button'); if (b) b.focus(); return d; }
  function ask(msg, yes) { return new Promise((res) => { const d = dialog(`<p class="askp">${msg}</p><div class="actions-row center"><button class="btn primary" data-y>${yes}</button><button class="btn" data-n>${L('Batal', 'Cancel')}</button></div>`); d.querySelector('[data-y]').onclick = () => { d.remove(); res(true); }; d.querySelector('[data-n]').onclick = () => { d.remove(); res(false); }; }); }
  function confetti() { if (matchMedia('(prefers-reduced-motion: reduce)').matches) return; const b = document.createElement('div'); b.className = 'confetti'; b.innerHTML = Array.from({ length: 26 }, (_, i) => `<span style="left:${Math.random() * 100}vw;animation-delay:${Math.random() * 0.6}s;font-size:${18 + Math.random() * 18}px">${['🎉', '⭐', '✨', '🌟', '🥨'][i % 5]}</span>`).join(''); document.body.appendChild(b); setTimeout(() => b.remove(), 3200); }
  const say = (t) => { if (!SAY.speak(t)) toast(L('🔇 Peranti ini tiada suara Jerman. Ikut panduan sebutan di bawah perkataan.', '🔇 This device has no German voice. Follow the sounds written under the word.')); };
  const level = (xp) => Math.floor(Math.sqrt(xp / 50)) + 1;
  const prog = (id) => S.p.units[id] || { n: 0, c: 0, best: 0 };
  const stars = (b) => (b >= 90 ? '⭐⭐⭐' : b >= 70 ? '⭐⭐☆' : b >= 40 ? '⭐☆☆' : '☆☆☆');
  const lvName = (n) => L(C.LEVELS[n][0], C.LEVELS[n][1]);

  // ---------------- stickers & streak ----------------
  const queue = [];
  function award(luck, why) { const st = STICKERS.pick(luck), n = (S.p.stickers[st.id] = (S.p.stickers[st.id] || 0) + 1); People.save(S.p); queue.push({ st, n, why }); if (queue.length === 1) setTimeout(reveal, 600); }
  function reveal() {
    const { st, n, why } = queue[0];
    const d = dialog(`<div class="reveal-t">${n === 1 ? L('🎁 Pelekat baharu!', '🎁 New sticker!') : L(`🎁 Dapat lagi! ×${n}`, `🎁 Got it again! ×${n}`)}</div><div class="fine">${why}</div>${STICKERS.html(st, { big: true })}<div class="actions-row center"><button class="btn primary" data-ok>${L('Yeay!', 'Yay!')} 🎉</button></div>`, 'reveal');
    window.SFX && SFX.win(); if (n === 1) confetti(); setTimeout(() => SAY.speak(st.de), 900);
    d.querySelector('[data-ok]').onclick = () => { d.remove(); queue.shift(); if (queue.length) setTimeout(reveal, 300); };
  }
  function touchDay() {
    const s = S.p.streak, d = day(); if (s.last === d) return;
    const y = new Date(); y.setDate(y.getDate() - 1); s.count = s.last === day(y) ? s.count + 1 : 1; s.last = d; People.save(S.p);
    award(s.count >= 7 ? 2 : s.count >= 3 ? 1 : 0, L(`Hadiah harian: 🔥 ${s.count} hari berturut-turut`, `Daily gift: 🔥 ${s.count}-day streak`));
  }

  // ---------------- layout ----------------
  const langsw = (long) => `<div class="langsw ${long ? 'center' : ''}" role="group" aria-label="Bahasa / Language">${[['ms', 'BM', 'Bahasa Melayu'], ['en', 'EN', 'English']].map(([k, a, b]) => `<button data-act="lang" data-l="${k}" class="${LANG() === k ? 'on' : ''}" aria-pressed="${LANG() === k}">${long ? b : a}</button>`).join('')}</div>`;
  function shell(inner, on) {
    const nav = [['utama', '🏠', L('Utama', 'Home')], ['cakap', '💬', L('Cakap', 'Talk')], ['kamus', '📚', L('Kamus', 'Dictionary')], ['main', '🎮', L('Main', 'Games')], ['ujian', '📝', L('Ujian', 'Test')], ['album', '🐾', 'Album'], ['profil', '👤', L('Profil', 'Profile')]];
    const a = (cls) => nav.map(([h, i, l]) => `<a href="#${h}" class="${on === h ? 'on' : ''} n-${h}" ${on === h ? 'aria-current="page"' : ''}>${cls ? `<b>${i}</b>${l}` : `${i} <span>${l}</span>`}</a>`).join('');
    return `<header class="top"><a class="brand" href="#utama"><span class="logo">✦</span><span>DeutschMagik</span></a><nav class="topnav">${a()}</nav><div class="stats">${langsw()}<span class="pill">⭐ ${S.p.xp}</span><span class="pill">🔥 ${S.p.streak.count}</span></div></header><main class="wrap">${inner}</main><nav class="bottomnav">${a(1)}</nav>`;
  }

  // ---------------- log in ----------------
  function viewLogin() {
    const off = `<div class="notice">⚙️ ${L('Log masuk dan pendaftaran belum disambungkan. Buat masa ini, sila guna <b>Tetamu</b>.', 'Log in and sign up are not connected yet. For now, please use <b>Guest</b>.')}</div>`;
    const field = (l, t, n) => `<label>${l}<input type="${t}" name="${n}" disabled></label>`;
    const known = People.all();
    return `<div class="login"><div class="login-card">${langsw(true)}<div class="hero-mark">✦</div><h1>DeutschMagik</h1><div class="flag" aria-hidden="true"><i></i><i></i><i></i></div>
      <p class="sub">${L('Bahasa Jerman untuk pemula', 'German for beginners')}<br>${L('Sebutan · Perkataan · Perbualan · Permainan', 'Sounds · Words · Conversations · Games')}</p>
      <div class="authtabs">${[['masuk', '🔑 ' + L('Log Masuk', 'Log In')], ['daftar', '✨ ' + L('Daftar', 'Sign Up')], ['tetamu', '👤 ' + L('Tetamu', 'Guest')]].map(([k, l]) => `<button data-act="tab" data-t="${k}" class="${S.tab === k ? 'on' : ''}">${l}</button>`).join('')}</div>
      ${S.tab === 'tetamu' ? `<form id="guest" autocomplete="off"><label>${L('Nama murid', 'Pupil’s name')}<input id="gname" name="name" required maxlength="30" placeholder="${L('cth: Nur Aisyah', 'e.g. Nur Aisyah')}"></label><button class="btn big primary" type="submit">${L('Main sebagai Tetamu', 'Play as Guest')} 🚀</button><p class="fine">${L('Kemajuan disimpan dalam peranti ini sahaja.', 'Progress is saved on this device only.')}</p></form>${known.length ? `<div class="known">${known.map((k) => `<button class="chip" data-act="who" data-id="${esc(k.id)}">👤 ${esc(k.name)}</button>`).join('')}</div>` : ''}`
      : `${off}<form>${field(L('E-mel ibu bapa / murid', 'Parent / pupil email'), 'email', 'email')}${field(L('Kata laluan', 'Password'), 'password', 'pw')}${S.tab === 'daftar' ? field(L('Ulang kata laluan', 'Repeat password'), 'password', 'pw2') + field(L('Nama murid', 'Pupil’s name'), 'text', 'pupil') : ''}<button class="btn big primary" type="button" disabled>${S.tab === 'daftar' ? L('Daftar', 'Sign Up') : L('Log Masuk', 'Log In')} ☁️</button></form>`}
    </div></div>`;
  }

  // ---------------- home & lessons ----------------
  const tabs = (lv, base) => `<div class="tahun-tabs">${[1, 2, 3, 4].map((n) => `<a href="#${base}-${n}" class="tt c${n} ${n === lv ? 'on' : ''}">${L('Tahap', 'Level')} ${n}</a>`).join('')}</div>`;
  function levelState(lv) { const us = C.units.filter((u) => u.lv === lv), ok = us.filter((u) => prog(u.id).best >= PASS).length, t = Math.max(0, ...S.p.tests.filter((x) => x.lv === lv).map((x) => x.pct)); return { us, ok, t, done: ok === us.length && t >= PASS }; }
  function viewHome(lv) {
    lv = lv || S.p.lv || 1; if (S.p.lv !== lv) { S.p.lv = lv; People.save(S.p); }
    const h = new Date().getHours(), [g, gm] = h < 11 ? ['Guten Morgen', L('Selamat pagi', 'Good morning')] : h < 18 ? ['Guten Tag', L('Selamat sejahtera', 'Good day')] : ['Guten Abend', L('Selamat malam', 'Good evening')];
    const st = levelState(lv), w = C.all[Math.floor(Date.now() / 864e5) % C.all.length];
    return shell(`<section class="hello"><div><h2><span lang="de">${g}</span>, ${esc(S.p.name)}! 👋</h2><p>${gm} · ${L('Bintang tahap', 'Star level')} ${level(S.p.xp)}</p></div>
        <div class="wotd"><small>${L('Perkataan hari ini', 'Word of the day')}</small><div lang="de">${w.pic} ${de(w)} ${spk(w.de)}</div><span>${mean(w)}</span></div></section>
      <div class="duo"><a class="duoc" href="#bunyi"><b>👄</b><span><strong>${L('Cara menyebut', 'How to say it')}</strong><small>${L('Mulut, bunyi dan sebutan perlahan', 'Mouth tips, sounds and slow speech')}</small></span></a><a class="duoc" href="#cakap-${lv}"><b>💬</b><span><strong>${L('Jom bercakap', 'Let’s talk')}</strong><small>${L('Berlakon dalam perbualan pendek', 'Act a part in a short conversation')}</small></span></a></div>
      ${tabs(lv, 'tahap')}
      <a class="certstrip ${st.done ? 'earned' : ''}" href="#ujian-${lv}"><span>${st.done ? '🎓' : '🏁'}</span><div><b>${L('Tahap', 'Level')} ${lv}: ${lvName(lv)}</b><div class="ubar"><i style="width:${Math.round(((st.ok + (st.t >= PASS ? 1 : 0)) / (st.us.length + 1)) * 100)}%"></i></div><small>${st.done ? L('Tahap ini sudah tamat. Syabas!', 'Level complete. Well done!') : L(`${st.ok}/${st.us.length} topik ≥ ${PASS}% · ujian tahap ${st.t >= PASS ? '✅' : '⬜'}`, `${st.ok}/${st.us.length} topics ≥ ${PASS}% · level test ${st.t >= PASS ? '✅' : '⬜'}`)}</small></div></a>
      <section class="units">${st.us.map((u) => { const p = prog(u.id); return `<a class="unit" href="#u-${u.id}" style="--uc:${u.color}"><span class="uicon">${u.icon}</span><span class="utitle">${T(u)}</span><span class="ustars">${stars(p.best)}</span><span class="ubar"><i style="width:${p.best}%"></i></span><span class="umeta">${L(`${u.words.length} perkataan`, `${u.words.length} words`)}${u.sents.length ? L(` · ${u.sents.length} ayat`, ` · ${u.sents.length} sentences`) : ''}</span></a>`; }).join('')}</section>`, 'utama');
  }
  const tap = (s) => s.split(' ').map((w) => `<button type="button" class="w" data-act="word" data-w="${w.replace(/[.,!?]/g, '')}">${w}</button>`).join(' ');
  const PKEY = [['ii · uu · aa', 'bunyi panjang', 'ee · oo · ah', 'long sounds'], ['é', 'e seperti epal', 'ay', 'as in day'], ['e', 'e seperti emak', 'uh', 'as in the'], ['ü', 'sebut i, bibir muncung', 'ü', 'say ee with rounded lips'], ['ö', 'sebut é, bibir bulat', 'ö', 'say ay with rounded lips'], ['ai · au', 'seperti pandai, pulau', 'ai · au', 'as in Thai, cow'], ['kh', 'seperti akhir', 'kh', 'throaty, as in loch'], ['hy', 'ch lembut: h + y', 'hy', 'soft ch, like the start of huge'], ['ts', 't + s bersama', 'ts', 'as in cats']];
  const pronKey = () => `<details class="pkeybox"><summary>👄 ${L('Cara membaca panduan sebutan', 'How to read the sound guide')}</summary><p>${L('Suku kata yang <b>BERHURUF BESAR</b> disebut lebih kuat. Panduan ini hampir sama dengan bunyi sebenar, bukan tepat.', 'Say the part in <b>CAPITALS</b> more strongly. The guide is close to the real sound, not exact.')}</p><ul>${PKEY.map((k) => `<li><b>${L(k[0], k[2])}</b> ${L(k[1], k[3])}</li>`).join('')}</ul></details>`;
  const voiceNote = () => (SAY.maybe ? '' : `<div class="notice">🔇 ${L('Peranti ini tiada suara Jerman, jadi butang 🔊 tidak berbunyi. Pada Android: Tetapan → Teks ke pertuturan → pasang <b>Deutsch</b>. Pada iPhone: Tetapan → Kebolehcapaian → Kandungan Pertuturan → Suara → <b>German</b>.', 'This device has no German voice, so the 🔊 buttons are silent. On Android: Settings → Text-to-speech → install <b>German</b>. On iPhone: Settings → Accessibility → Spoken Content → Voices → <b>German</b>.')}</div>`);
  function table(u) {
    if (u.table === 'letters') return `<h3 class="sec">🔤 ${L('Nama huruf', 'Letter names')}</h3><div class="letters">${C.LETTERS.map(([a, n]) => `<button type="button" data-act="say" data-t="${n}"><b>${a} ${a.toLowerCase()}</b><span>${pron(n)}</span></button>`).join('')}</div>`;
    if (u.table === 'verbs') return `<h3 class="sec">🧩 ${L('Kata kerja berubah mengikut orang', 'Verbs change with the person')}</h3><div class="scroll"><table class="ntable" lang="de"><tr><th></th><th>ich<small>${L('saya', 'I')}</small></th><th>du<small>${L('kamu', 'you')}</small></th><th>er / sie<small>${L('dia', 'he / she')}</small></th><th>wir<small>${L('kami', 'we')}</small></th></tr>${C.VERBS.map((v) => `<tr><td><b>${v[0]}</b></td>${v.slice(1).map((x) => `<td>${x}</td>`).join('')}</tr>`).join('')}</table></div>`;
    return '';
  }
  // huruf, perkataan dan ayat topik ini untuk "Contoh lain" dan "Cuba sendiri" (js/asas.js)
  const isi = (u) => [...(u.table === 'letters' ? C.LETTERS.map(([a, n]) => ({ k: 'huruf', t: `${a} ${a.toLowerCase()}`, s: n, r: pron(n) })) : []), ...u.words.map((w) => ({ k: 'kata', t: de(w), s: w.de, r: pron(w.de), m: mean(w), p: w.pic })), ...u.sents.map((x) => ({ k: 'ayat', t: x.de, s: x.de, r: pron(x.de), m: L(x.ms, x.en) }))];
  function viewUnit(u) {
    const as = ASAS.unit({ id: 'de-' + u.id, items: isi(u) });
    const p = prog(u.id);
    return shell(`<div class="crumbs"><a href="#tahap-${u.lv}">‹ ${L('Tahap', 'Level')} ${u.lv}</a></div>
      <section class="unit-head" style="--uc:${u.color}"><span class="uicon big">${u.icon}</span><div><h2>${T(u)}</h2><p>${stars(p.best)} ${p.n ? L(`Skor terbaik ${p.best}%`, `Best score ${p.best}%`) : L('Belum dicuba', 'Not tried yet')}</p></div></section>
      <div class="actions-row"><a class="btn primary" href="#l-${u.id}">✏️ ${L('Latihan pilihan', 'Choose the answer')}</a><a class="btn" href="#lt-${u.id}">✍️ ${L('Latihan menulis', 'Write the answer')}</a><a class="btn" href="#s-${u.id}">👄 ${L('Latihan menyebut', 'Practise saying it')}</a></div>
      ${as.atas}${window.PELBAGAI ? PELBAGAI.video(u.id) : ''}
      <section class="notes"><h3>💡 ${L('Nota ringkas', 'Quick notes')}</h3><ul class="tips">${u.tips.map((t) => `<li>${L(t[0], t[1])}</li>`).join('')}</ul></section>
      ${window.PELBAGAI ? PELBAGAI.nota(u.id) : ''}${table(u)}
      <div class="sechead"><h3 class="sec">🗣️ ${L('Perkataan', 'Words')}</h3><button class="btn sm" data-act="hide" aria-pressed="${S.hide}">${S.hide ? '👁️ ' + L('Tunjuk maksud', 'Show meanings') : '🙈 ' + L('Sorok maksud', 'Hide meanings')}</button></div>
      ${pronKey()}
      <div class="words ${S.hide ? 'hidemean' : ''}">${u.words.map((w) => `<article class="wcard ${w.art ? 'b-' + w.art : ''}"><div class="wpic">${w.pic || '<i>✦</i>'}</div><div class="wtxt"><div class="wde" lang="de">${de(w)}</div>${how(w.de)}<div class="wmean" data-act="peek">${mean(w)}</div>${w.pl ? `<div class="wpl">${L('jamak', 'plural')}: <span lang="de">die ${w.pl}</span></div>` : ''}</div>${spk(w.de)}</article>`).join('')}</div>
      ${u.sents.length ? `<h3 class="sec">💬 ${L('Ayat', 'Sentences')}</h3><p class="fine">${L('Ketik mana-mana perkataan Jerman untuk melihat maksudnya.', 'Tap any German word to see what it means.')}</p><div class="sents ${S.hide ? 'hidemean' : ''}">${u.sents.map((s) => `<article class="scard"><div><div class="sde" lang="de">${tap(s.de)}</div>${how(s.de)}<div class="wmean" data-act="peek">${L(s.ms, s.en)}</div></div>${spk(s.de)}</article>`).join('')}</div>` : ''}
      ${as.cuba}<div class="actions-row center"><a class="btn primary big" href="#l-${u.id}">${L('Mula latihan', 'Start practising')} ➜</a></div>`, 'utama');
  }
  function wordPop(w) {
    const g = C.gloss(w), known = C.all.find((x) => x.noun === w), show = known ? de(known) : w;
    const d = dialog(`<div class="qword" lang="de">${known && known.pic ? known.pic + ' ' : ''}${show} ${spk(known ? known.de : w)}</div><div class="pron">${pron(known ? known.de : w)}</div><p class="askp">${g ? L(g[0], g[1]) : ''}</p><button class="btn primary" data-x>${L('Tutup', 'Close')}</button>`, 'wordpop');
    d.onclick = (e) => { if (e.target === d || e.target.closest('[data-x]')) d.remove(); }; say(w);
  }

  // ---------------- how to say it ----------------
  const B = window.SEBUT, how = (t) => `<button type="button" class="pron how" data-act="how" data-t="${esc(t)}" aria-label="${L('Cara menyebut', 'How to say')}: ${esc(t)}">${pron(t)} <i>👄 ${L('cara sebut', 'how to say it')}</i></button>`;
  const beats = (t) => { const ws = pron(t).split(' '), flat = pron(t) === pron(t).toLowerCase(); return `<div class="beats">${ws.map((w, i) => `<span class="bw">${w.split('-').map((x) => `<span class="${x !== x.toLowerCase() || (flat && i === ws.length - 1) ? 'st' : ''}">${x}</span>`).join('')}</span>`).join('')}</div>`; };
  const hear = (t) => !SAY.maybe ? '' : `<div class="actions-row center"><button type="button" class="btn sm" data-act="say" data-t="${esc(t)}">🔊 ${L('Biasa', 'Normal')}</button><button type="button" class="btn sm" data-act="slow" data-t="${esc(t)}">🐢 ${L('Perlahan', 'Slow')}</button></div>`;
  function mic(t) {
    const on = REC.text === t;
    if (REC.blocked) return `<p class="fine center">🗣️ ${L('Sekarang giliran kamu. Sebut kuat-kuat, tiga kali!', 'Now you. Say it out loud, three times!')}</p>`;
    if (on && REC.state === 'ask') return `<p class="center">🎙️ ${L('Minta izin ibu bapa, kemudian benarkan mikrofon.', 'Ask a parent, then allow the microphone.')}</p>`;
    if (on && REC.state === 'on') return `<div class="actions-row center"><button type="button" class="btn sm recon" data-act="recstop"><i></i> ${L('Sedang merakam. Ketik untuk berhenti', 'Recording. Tap to stop')}</button></div>`;
    return `<div class="actions-row center"><button type="button" class="btn sm" data-act="rec" data-t="${esc(t)}">🎙️ ${REC.has(t) ? L('Rakam lagi', 'Record again') : L('Rakam suara saya', 'Record my voice')}</button>${REC.has(t) ? `<button type="button" class="btn sm" data-act="mine">▶️ ${L('Suara saya', 'My voice')}</button><button type="button" class="btn sm primary" data-act="both" data-t="${esc(t)}">🔁 ${L('Banding', 'Compare')}</button>` : ''}</div>${REC.has(t) ? `<p class="fine center">${L('Dengar dua-dua. Bunyinya hampir sama? Kalau belum, cuba lagi. Rakaman ini tidak disimpan atau dihantar ke mana-mana.', 'Listen to both. Do they sound alike? If not, try again. This recording isn’t saved or sent anywhere.')}</p>` : ''}`;
  }
  const micBox = (t) => `<div class="mic" data-mic="${esc(t)}" aria-live="polite">${mic(t)}</div>`;
  REC.onchange = () => document.querySelectorAll('[data-mic]').forEach((x) => { x.innerHTML = mic(x.dataset.mic); });
  const tipRow = (s) => `<li><b class="tl" lang="de">${s.l}</b><div><b class="tg">${L(s.g[0], s.g[1])}</b> ${L(s.tip[0], s.tip[1])} <span class="fine">${L(s.cmp[0], s.cmp[1])}</span></div></li>`;
  function sayPanel(t, head) {
    const ts = B.tips(t, t.split(' ').length > 3 ? 3 : 4), p = pron(t), n = t.split(' ').length === 1 || /^(der|die|das) \S+$/.test(t) ? p.split(' ').pop().split('-').length : 0, long = /aa|éé|ii|oo|uu|üü|öö/i.test((window.PRON[t] || [''])[0]);
    return `${head}${beats(t)}<p class="fine center">${n > 1 ? L(`${n} suku kata. Tepuk tangan ${n} kali! `, `${n} syllables. Clap ${n} times! `) : ''}${L('Bahagian yang gelap disebut paling kuat.', 'Say the dark part the loudest.')}${long ? ' ' + L('Huruf berganda = tahan bunyi itu.', 'Hold the long sounds.') : ''}</p>${hear(t)}${micBox(t)}${ts.length ? `<h4 class="tiph">${L('Bentuk mulut', 'What your mouth does')}</h4><ul class="mouth">${ts.map(tipRow).join('')}</ul>` : ''}`;
  }
  const headOf = (t) => { const w = C.all.find((x) => x.de === t), s = !w && C.sents.find((x) => x.de === t); return `<div class="qword center" lang="de">${w ? `${w.pic} ${de(w)}` : t}</div><p class="center">${w ? mean(w) : s ? L(s.ms, s.en) : ''}</p>`; };
  function howPop(t) {
    REC.clear(); const d = dialog(`${sayPanel(t, headOf(t))}<div class="actions-row center"><button type="button" class="btn primary" data-x>${L('Tutup', 'Close')}</button></div>`, 'wordpop how-pop');
    d.onclick = (e) => { if (e.target === d || e.target.closest('[data-x]')) { REC.clear(); SAY.stop(); d.remove(); } }; if (SAY.ok) SAY.speak(t);
  }
  function viewSounds() {
    return shell(`<h2 class="page-t">👄 ${L('Cara menyebut', 'How to say it')}</h2><p class="lead">${L('Bunyi Jerman yang berbeza daripada bahasa Melayu. Baca, dengar, kemudian tiru.', 'German sounds that differ from English. Read, listen, then copy.')}</p>${voiceNote()}
      <section class="notes"><h3>💡 ${L('Tiga petua mudah', 'Three easy rules')}</h3><ul class="tips"><li>${L('Kebanyakan perkataan Jerman kuat pada <b>suku kata pertama</b>: <b>KA</b>tze, <b>SCHU</b>le.', 'Most German words are loudest on the <b>first syllable</b>: <b>KA</b>tze, <b>SCHU</b>le.')}</li><li>${L('Vokal <b>pendek</b> sebelum dua konsonan (<b>Bett</b>), <b>panjang</b> sebelum h atau dalam ie (<b>Uhr</b>, <b>Biene</b>).', 'A vowel is <b>short</b> before a double consonant (<b>Bett</b>) and <b>long</b> before h or in ie (<b>Uhr</b>, <b>Biene</b>).')}</li><li>${L('Hampir semua huruf disebut, termasuk <b>‑e</b> di hujung kata.', 'Almost every letter is said, even an <b>‑e</b> at the end of a word.')}</li></ul></section>${pronKey()}
      <div class="soundg">${B.SOUNDS.map((s) => `<article class="soundc"><div class="shead"><b lang="de">${s.l}</b><span>${L(s.g[0], s.g[1])}</span></div><p>👄 ${L(s.tip[0], s.tip[1])}</p><p class="fine">${L(s.cmp[0], s.cmp[1])}</p><div class="exs">${s.ex.map((t) => { const w = C.all.find((x) => x.de === t); return `<button type="button" class="ex" data-act="how" data-t="${t}"><b lang="de">${w.noun}</b><small>${pron(t).split(' ').slice(w.art ? 1 : 0).join(' ')}</small></button>`; }).join('')}</div></article>`).join('')}</div>`, 'utama');
  }
  function viewSay(u) {
    let s = S.say; if (!s || s.id !== u.id) s = S.say = { id: u.id, i: 0 }; keepPlace();
    const items = [...u.words, ...u.sents], crumbs = `<div class="crumbs"><a href="#u-${u.id}">‹ ${T(u)}</a></div>`;
    if (s.i >= items.length) return shell(`${crumbs}<section class="result"><div class="big-score great">👄</div><h2>Super! 🎉</h2><p>${L(`Kamu sudah menyebut ${items.length} perkataan dan ayat.`, `You have said ${items.length} words and sentences.`)}</p><div class="actions-row center"><button class="btn primary" data-act="sayagain">🔁 ${L('Ulang', 'Again')}</button><a class="btn" href="#cakap-${u.lv}">💬 ${L('Jom bercakap', 'Let’s talk')}</a></div></section>`, 'utama');
    const x = items[s.i];
    return shell(`${crumbs}${voiceNote()}<div class="progress"><i style="width:${(s.i / items.length) * 100}%"></i></div><div class="qcard"><div class="qmeta"><span>${s.i + 1} / ${items.length}</span><span class="tag">${L('Dengar dan ulang', 'Listen and repeat')}</span></div>${sayPanel(x.de, headOf(x.de))}</div><div class="actions-row between"><button class="btn" data-act="saygo" data-n="-1" ${s.i ? '' : 'disabled'}>‹ ${L('Sebelum', 'Back')}</button><button class="btn primary big" data-act="saygo" data-n="1">${L('Sudah sebut', 'I said it')} ➜</button></div>`, 'utama');
  }

  // ---------------- conversations ----------------
  let beat = 0;                       // changes whenever the talk moves on, so an old read-aloud never advances a new line
  const talkBy = (id) => B.TALKS.find((t) => t.id === id), whoName = (t, k) => L(t.who[k][1], t.who[k][2]);
  // the page may reload when the microphone is allowed: remember the place for this visit only
  const keepPlace = () => { try { sessionStorage.setItem('dm_place', JSON.stringify({ say: S.say, talk: S.talk })); } catch (e) { /* */ } };
  function viewTalks(lv) {
    return shell(`<h2 class="page-t">💬 ${L('Jom bercakap', 'Let’s talk')}</h2><p class="lead">${L('Pilih perbualan, pilih watak, kemudian bercakap baris demi baris.', 'Pick a conversation, pick a part, then speak line by line.')}</p>${tabs(lv, 'cakap')}<section class="units">${B.TALKS.filter((t) => t.lv === lv).map((t) => `<a class="unit" href="#c-${t.id}" style="--uc:${['', '#e4572e', '#2f7de1', '#36a35b', '#7a4fd0'][lv]}"><span class="uicon">${t.icon}</span><span class="utitle">${L(t.title[0], t.title[1])}</span><span class="umeta">${t.who.A[0]} ${t.who.B[0]} · ${L(`${t.lines.length} baris`, `${t.lines.length} lines`)}</span><span class="umeta"><b>${S.p.talks[t.id] ? L(`✅ Dilakonkan ${S.p.talks[t.id]} kali`, `✅ Played ${S.p.talks[t.id]}×`) : L('Belum dicuba', 'Not tried yet')}</b></span></a>`).join('')}</section>
      <a class="duoc wide" href="#bunyi"><b>👄</b><span><strong>${L('Cara menyebut', 'How to say it')}</strong><small>${L('Bunyi yang susah? Lihat bentuk mulut di sini.', 'Tricky sound? See what your mouth does here.')}</small></span></a>`, 'cakap');
  }
  const bubble = (t, l, me, body = '') => `<article class="bub ${me ? 'me' : ''}"><span class="av" aria-hidden="true">${t.who[l.by][0]}</span><div class="bb"><small>${me ? L('Kamu', 'You') + ' · ' : ''}${whoName(t, l.by)}</small><div class="sde" lang="de">${l.de}</div><div class="pron">${pron(l.de)}</div><div>${L(l.ms, l.en)}</div>${body}</div>${body ? '' : spk(l.de)}</article>`;
  function viewTalk(t) {
    let s = S.talk; if (!s || s.id !== t.id) s = S.talk = { id: t.id, role: '', i: 0, hide: false }; keepPlace();
    const crumbs = `<div class="crumbs"><a href="#cakap-${t.lv}">‹ ${L('Jom bercakap', 'Let’s talk')}</a></div>`, title = `<h2 class="page-t">${t.icon} ${L(t.title[0], t.title[1])}</h2>`;
    if (!s.role) return shell(`${crumbs}${title}<p class="lead">${L(t.scene[0], t.scene[1])}</p>${voiceNote()}<h3 class="sec">${L('Kamu mahu jadi siapa?', 'Who do you want to be?')}</h3><div class="roles">${['A', 'B'].map((k) => `<button type="button" class="role" data-act="role" data-k="${k}"><b>${t.who[k][0]}</b>${whoName(t, k)}</button>`).join('')}</div>
      <div class="sechead"><h3 class="sec">${L('Baca dan dengar dahulu', 'Read and listen first')}</h3>${SAY.maybe ? `<button class="btn sm" data-act="talkall">🔊 ${L('Dengar semua', 'Hear it all')}</button>` : ''}</div><div class="chat">${t.lines.map((l) => bubble(t, l, false)).join('')}</div>`, 'cakap');
    if (s.i >= t.lines.length) return shell(`${crumbs}<section class="result"><div class="big-score great">💬</div><h2>Sehr gut! 🌟</h2><p>${L(`Kamu sudah berlakon sebagai ${whoName(t, s.role)}.`, `You played ${whoName(t, s.role)}.`)}</p><div class="actions-row center"><button class="btn primary" data-act="role" data-k="${s.role === 'A' ? 'B' : 'A'}">🔄 ${L('Jadi', 'Now be')} ${whoName(t, s.role === 'A' ? 'B' : 'A')}</button><button class="btn" data-act="role" data-k="${s.role}" data-h="1">🙈 ${L('Cabaran: tanpa melihat ayat', 'Challenge: without seeing the words')}</button><a class="btn" href="#cakap-${t.lv}">💬 ${L('Perbualan lain', 'Other conversations')}</a></div></section>`, 'cakap');
    const l = t.lines[s.i], me = l.by === s.role, own = /\bLena\b|\bTim\b/.test(l.de) && /Ich heiße|hier ist/.test(l.de);
    const now = me ? (s.hide ? `<article class="bub me now"><span class="av" aria-hidden="true">${t.who[l.by][0]}</span><div class="bb"><small>${L('Giliran kamu! Sebut dalam bahasa Jerman:', 'Your turn! Say it in German:')}</small><div class="sde">${L(l.ms, l.en)}</div><div class="actions-row center"><button class="btn sm" data-act="unhide">👁️ ${L('Tunjuk ayat', 'Show the words')}</button></div>${micBox(l.de)}</div></article>`
      : `<article class="bub me now"><span class="av" aria-hidden="true">${t.who[l.by][0]}</span><div class="bb"><small>${L('Giliran kamu! Dengar, kemudian sebut:', 'Your turn! Listen, then say:')}</small><div class="sde" lang="de">${l.de}</div>${how(l.de)}<div>${L(l.ms, l.en)}</div>${own ? `<p class="fine">✨ ${L('Kamu boleh sebut nama kamu sendiri di sini.', 'You can say your own name here.')}</p>` : ''}${hear(l.de)}${micBox(l.de)}</div></article>`) : bubble(t, l, false).replace('class="bub ', 'class="now bub ');
    return shell(`${crumbs}<div class="progress"><i style="width:${(s.i / t.lines.length) * 100}%"></i></div><div class="chat">${t.lines.slice(0, s.i).map((x) => bubble(t, x, x.by === s.role)).join('')}${now}</div><div class="actions-row center" id="talkgo"><button class="btn primary big" data-act="talknext">${me ? L('Sudah sebut', 'I said it') : L('Seterusnya', 'Next')} ➜</button></div>`, 'cakap');
  }
  function talkMove() {
    const s = S.talk, t = talkBy(s.id); beat++; REC.clear(); SAY.stop(); render(true); const go = $('#talkgo'); if (go) go.scrollIntoView({ block: 'end', behavior: 'smooth' });
    if (s.i >= t.lines.length) { window.scrollTo(0, 0); S.p.talks[t.id] = (S.p.talks[t.id] || 0) + 1; S.p.xp += 30; People.save(S.p); window.SFX && SFX.win(); if (S.p.talks[t.id] === 1) { confetti(); award(1, L('Perbualan pertama kali', 'First time in this conversation')); } return; }
    if (s.role && t.lines[s.i].by !== s.role) partner();
  }
  // the other person speaks, then it is the child's turn; without a voice the child reads the line and taps Next
  async function partner() { const s = S.talk, t = talkBy(s.id), l = t.lines[s.i], me = beat; if (await SAY.play(l.de, { who: l.by }) && me === beat) { s.i++; talkMove(); } }
  async function talkAll() { const t = talkBy(S.talk.id), me = ++beat; const els = document.querySelectorAll('.chat .bub'); for (let i = 0; i < t.lines.length && me === beat; i++) { els.forEach((e, k) => e.classList.toggle('now', k === i)); if (els[i]) els[i].scrollIntoView({ block: 'nearest', behavior: 'smooth' }); if (!(await SAY.play(t.lines[i].de, { who: t.lines[i].by }))) break; } if (me === beat) els.forEach((e) => e.classList.remove('now')); }

  // ---------------- practice ----------------
  const back = (q) => C.byId[q.unit];
  function card(q, state, ans, i, n, live) {
    const done = state !== undefined;
    const foot = done && live ? `<div class="feedback ${state.ok ? 'ok' : 'bad'}" role="status"><div class="fb-title">${state.ok ? L('🎉 Betul!', '🎉 Correct!') : `💪 ${L('Belum tepat.', 'Not quite.')}`}</div>${state.hint ? `<p>${state.hint}</p>` : ''}<p>${q.why()} ${q.say ? spk(q.say) : ''}</p>${q.say && pron(q.say) ? `<div class="pron">${pron(q.say)}</div>` : ''}</div>` : '';
    const body = q.opts ? `<div class="choices">${q.opts.map((o, k) => `<button class="choice ${done && live ? (o.ok ? 'right' : k === ans ? 'wrong' : 'dim') : k === ans ? 'sel' : ''}" data-act="pick" data-i="${k}" ${done && live ? 'disabled' : ''}><span class="lbl">${'ABCD'[k]}</span><span ${o.de ? 'lang="de"' : ''}>${o.text()}${done && live && o.note && o.note() ? `<small>${o.note()}</small>` : ''}</span></button>`).join('')}</div>`
      : `<form id="typed" class="subj" autocomplete="off"><div class="subj-row"><input id="ans" name="ans" lang="de" autocapitalize="none" autocorrect="off" spellcheck="false" value="${esc(ans || '')}" ${done ? 'disabled' : ''} aria-label="${L('Jawapan', 'Answer')}" placeholder="${L('Tulis di sini', 'Type here')}"><button class="btn primary" type="submit" ${done ? 'hidden' : ''}>${L('Semak', 'Check')} ✔</button></div>${done ? '' : `<div class="umkeys">${['ä', 'ö', 'ü', 'ß', 'Ä', 'Ö', 'Ü'].map((c) => `<button type="button" data-act="key" data-c="${c}">${c}</button>`).join('')}</div>`}</form>`;
    return `<div class="progress"><i style="width:${(i / n) * 100}%"></i></div><div class="qcard ${done && live ? (state.ok ? 'is-ok' : 'is-bad') : ''}"><div class="qmeta"><span>${L('Soalan', 'Question')} ${i + 1} / ${n}</span><span class="tag">${T(back(q))}</span></div>${q.ask()}${body}${foot}</div>`;
  }
  function viewPractice(u, writing) {
    let s = S.ses;
    if (!s || s.id !== u.id || s.writing !== writing || s.fresh) s = S.ses = { id: u.id, writing, qs: E.set([u], 10, writing), i: 0, ans: [], res: [] };
    const crumbs = `<div class="crumbs"><a href="#u-${u.id}">‹ ${T(u)}</a></div>`;
    if (s.i >= s.qs.length) {
      const ok = s.res.filter((r) => r.ok).length, sc = pct(ok, s.qs.length);
      return shell(`${crumbs}<section class="result"><div class="big-score ${sc >= 80 ? 'great' : sc >= 50 ? 'ok' : 'low'}">${sc}%</div><h2>${sc >= 90 ? 'Super! 🏆' : sc >= 70 ? 'Sehr gut! 🌟' : sc >= 50 ? 'Gut! 👍' : L('Cuba lagi! 💪', 'Try again! 💪')}</h2><p>${L(`${ok} daripada ${s.qs.length} betul`, `${ok} out of ${s.qs.length} correct`)}</p><div class="actions-row center"><button class="btn primary" data-act="again">🔁 ${L('Set baharu', 'New set')}</button><a class="btn" href="#u-${u.id}">📖 ${L('Baca nota', 'Read the lesson')}</a><a class="btn" href="#main-${u.lv}">🎮 ${L('Main', 'Play')}</a></div></section>${review(s.qs, s.res, s.ans)}`, 'utama');
    }
    const st = s.res[s.i];
    return shell(`${crumbs}${card(s.qs[s.i], st, s.ans[s.i], s.i, s.qs.length, true)}${st ? `<div class="actions-row center"><button class="btn primary big" data-act="next">${s.i + 1 < s.qs.length ? L('Seterusnya', 'Next') : L('Lihat keputusan', 'See results')} ➜</button></div>` : ''}`, 'utama');
  }
  const shown = (q, a) => (a === undefined || a === '' ? '—' : q.opts ? q.opts[a].text() : esc(a));
  const review = (qs, res, ans) => `<h3 class="sec">${L('Semakan jawapan', 'Answer review')}</h3><div class="review">${qs.map((q, i) => `<div class="rv ${res[i].ok ? 'ok' : 'bad'}"><b>${i + 1}. ${res[i].ok ? '✅' : '❌'}</b> ${q.why()}${res[i].ok ? '' : `<div class="fine">${L('Jawapan anda', 'Your answer')}: ${shown(q, ans[i])}${q.kind === 'own' ? ` · ${L('Jawapan betul', 'Right answer')}: <b>${q.opts.find((o) => o.ok).text()}</b>` : ''}</div>`}</div>`).join('')}</div>`;
  function answer(val) {
    const s = S.ses, q = s.qs[s.i]; if (s.res[s.i]) return;
    s.ans[s.i] = val; s.res[s.i] = q.opts ? { ok: !!q.opts[val].ok } : E.check(q, val);
    window.SFX && (s.res[s.i].ok ? SFX.correct() : SFX.wrong()); if (q.say && SAY.ok) setTimeout(() => SAY.speak(q.say), 500);
    render(true); const n = $('[data-act=next]'); if (n) { n.focus({ preventScroll: true }); n.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
  }
  function finishPractice() {
    const s = S.ses, ok = s.res.filter((r) => r.ok).length, sc = pct(ok, s.qs.length), p = prog(s.id);
    S.p.units[s.id] = { n: p.n + s.qs.length, c: p.c + ok, best: Math.max(p.best, sc) }; S.p.xp += ok * 10 + 10; People.save(S.p);
    if (sc >= 80) { confetti(); award(sc === 100 ? 1 : 0, L(`Latihan ${sc}%`, `Practice ${sc}%`)); }
  }

  // ---------------- test ----------------
  function viewTest(lv) {
    const h = S.p.tests.slice(0, 8);
    return shell(`<h2 class="page-t">📝 ${L('Ujian rawak', 'Random test')}</h2><p class="lead">${L('15 soalan daripada semua topik dalam satu tahap. Jawapan ditunjukkan selepas ujian tamat.', '15 questions from every topic in one level. Answers are shown at the end.')}</p>
      <section class="units">${[1, 2, 3, 4].map((n) => { const st = levelState(n); return `<button class="unit tcard ${n === lv ? 'sel' : ''}" data-act="test" data-n="${n}" style="--uc:${['', '#e4572e', '#2f7de1', '#36a35b', '#7a4fd0'][n]}"><span class="utitle">${L('Tahap', 'Level')} ${n}</span><span>${lvName(n)}</span><span class="umeta">🏆 ${L('Terbaik', 'Best')}: ${st.t}%</span><span class="go">${L('Mula ujian', 'Start test')} ➜</span></button>`; }).join('')}</section>
      ${h.length ? `<h3 class="sec">${L('Ujian lepas', 'Past tests')}</h3><div class="scroll"><table class="ntable"><tr><th>${L('Tarikh', 'Date')}</th><th>${L('Tahap', 'Level')}</th><th>${L('Markah', 'Score')}</th></tr>${h.map((t) => `<tr><td>${new Date(t.date).toLocaleDateString(LANG() === 'en' ? 'en-GB' : 'ms-MY', { day: 'numeric', month: 'short' })}</td><td>${t.lv}</td><td><b>${t.pct}%</b></td></tr>`).join('')}</table></div>` : ''}`, 'ujian');
  }
  function viewTestRun() {
    const t = S.test; if (!t) return viewTest();
    if (t.done) { const sc = t.pct; return shell(`<section class="result"><div class="big-score ${sc >= 80 ? 'great' : sc >= 50 ? 'ok' : 'low'}">${sc}%</div><h2>${L('Ujian Tahap', 'Level')} ${t.lv}${L('', ' test')}</h2><p>${sc >= PASS ? L('Lulus. Syabas!', 'Passed. Well done!') : L(`Perlu ${PASS}% untuk lulus. Ulang kaji dan cuba lagi.`, `You need ${PASS}% to pass. Review and try again.`)}</p><div class="actions-row center"><button class="btn primary" data-act="test" data-n="${t.lv}">🔁 ${L('Ujian baharu', 'New test')}</button><a class="btn" href="#tahap-${t.lv}">🏠 ${L('Topik', 'Topics')}</a></div></section>${review(t.qs, t.res, t.ans)}`, 'ujian'); }
    const left = t.qs.filter((_, i) => t.ans[i] === undefined).length;
    return shell(`<div class="dots">${t.qs.map((_, i) => `<button class="dot ${t.ans[i] !== undefined ? 'ans' : ''} ${i === t.i ? 'cur' : ''}" data-act="dot" data-i="${i}" aria-label="${L('Soalan', 'Question')} ${i + 1}">${i + 1}</button>`).join('')}</div>${card(t.qs[t.i], undefined, t.ans[t.i], t.i, t.qs.length, false)}<div class="actions-row between"><button class="btn" data-act="dot" data-i="${t.i - 1}" ${t.i ? '' : 'disabled'}>‹ ${L('Sebelum', 'Back')}</button>${t.i < t.qs.length - 1 ? `<button class="btn primary" data-act="dot" data-i="${t.i + 1}">${L('Seterusnya', 'Next')} ›</button>` : ''}<button class="btn dark" data-act="submit">${L('Hantar', 'Finish')}${left ? ` (${left} ${L('kosong', 'left')})` : ''} 🏁</button></div>`, 'ujian');
  }
  async function submitTest() {
    const t = S.test, left = t.qs.filter((_, i) => t.ans[i] === undefined).length;
    if (left && !(await ask(L(`${left} soalan belum dijawab. Hantar juga?`, `${left} questions are not answered. Finish anyway?`), L('Hantar', 'Finish')))) return;
    t.res = t.qs.map((q, i) => ({ ok: t.ans[i] !== undefined && !!q.opts[t.ans[i]].ok })); const ok = t.res.filter((r) => r.ok).length; t.pct = pct(ok, t.qs.length); t.done = true;
    S.p.tests.unshift({ date: Date.now(), lv: t.lv, pct: t.pct }); S.p.tests = S.p.tests.slice(0, 60); S.p.xp += ok * 12; People.save(S.p); render();
    if (t.pct >= PASS) { confetti(); award(t.pct >= 90 ? 2 : 1, L(`Lulus ujian ${t.pct}%`, `Passed a test with ${t.pct}%`)); }
  }

  // ---------------- dictionary ----------------
  const bare = (s) => String(s).toLowerCase().replace(/ß/g, 'ss').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’‘'ʼ]/g, '');
  const idx = C.all.map((w) => { const k = K.get(w.de); return { w, k, hay: bare([w.de, w.pl, w.ms, w.en, ...k.flat()].join(' | ')) + ' ' + bare([w.de, w.pl].join(' ').replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/Ä/g, 'Ae').replace(/Ö/g, 'Oe').replace(/Ü/g, 'Ue')) }; });
  const LANGS = [['ms', 'Bahasa Melayu', 'ms-MY'], ['en', 'English', 'en-GB'], ...K.LANGS.map((l) => [l[0], l[1], l[4], l[2], l[3]])];
  function kRow([id, label, code, nms, nen], { w, k }) {
    const i = K.LANGS.findIndex((l) => l[0] === id), [t, r] = i < 0 ? [w[id], ''] : k[i];
    return `<div class="krow"><span class="klang">${nms ? L(nms, nen) : label}</span><span class="ktxt"><b lang="${id === 'zh' ? 'zh-Hans' : id}" ${id === 'ar' ? 'dir="rtl"' : ''}>${t}</b>${r ? `<i>${r}</i>` : ''}${K.unchecked(w.de, id) ? `<em title="${L('Belum disemak penutur', 'Not yet checked by a speaker')}">◦ ${L('belum disemak', 'not yet checked')}</em>` : ''}</span>${SAY.has(code) ? `<button type="button" class="spk sm" data-act="sayin" data-c="${code}" data-t="${esc(t.replace(/\s*\(.*\)/, '').split(';')[0])}" aria-label="${L('Dengar', 'Listen')}">🔊</button>` : ''}</div>`;
  }
  function kList() {
    const q = bare(S.kq.trim()), hits = idx.filter((x) => (!S.ku || C.byId[S.ku].words.some((w) => w.de === x.w.de)) && (!q || x.hay.includes(q)));
    if (q) { const rank = (x) => { const f = [x.w.noun, x.w.de, ...x.w.ms.split('; '), ...x.w.en.split('; '), ...x.k.flat()].map(bare); return f.includes(q) ? 0 : f.some((t) => t.startsWith(q)) ? 1 : 2; }; hits.sort((a, b) => rank(a) - rank(b)); }
    const rows = LANGS.filter((l) => !S.kl || l[0] === S.kl);
    return `<p class="fine" role="status">${hits.length ? L(`${hits.length} perkataan`, `${hits.length} words`) : L('Tiada dalam kamus ini. Kamus ini mengandungi perkataan kursus sahaja.', 'Not in this dictionary. It holds the words of this course only.')}</p><div class="klist">${hits.slice(0, S.kn).map((x) => `<article class="kcard ${x.w.art ? 'b-' + x.w.art : ''}"><div class="khead"><div><div class="wde" lang="de">${x.w.pic} ${de(x.w)}</div>${how(x.w.de)}</div>${spk(x.w.de)}</div>${rows.map((l) => kRow(l, x)).join('')}</article>`).join('')}</div>${hits.length > S.kn ? `<div class="actions-row center"><button class="btn" data-act="more">${L('Tunjuk lagi', 'Show more')}</button></div>` : ''}`;
  }
  const viewKamus = () => shell(`<h2 class="page-t">📚 ${L('Kamus 7 Bahasa', '7-Language Dictionary')}</h2><p class="lead">${L('Cari dalam mana-mana bahasa: Jerman, Melayu, Inggeris, Mandarin, Tamil, Arab atau Jepun.', 'Search in any language: German, Malay, English, Mandarin, Tamil, Arabic or Japanese.')}</p>
      <div class="ktools"><input id="kq" type="search" value="${esc(S.kq)}" placeholder="${L('Cari: kucing, cat, Katze, 猫…', 'Search: cat, kucing, Katze, 猫…')}" aria-label="${L('Cari perkataan', 'Search words')}"><select id="ku" aria-label="${L('Topik', 'Topic')}"><option value="">${L('Semua topik', 'All topics')}</option>${C.units.map((u) => `<option value="${u.id}" ${S.ku === u.id ? 'selected' : ''}>${T(u)}</option>`).join('')}</select><select id="kl" aria-label="${L('Terjemah ke', 'Translate into')}"><option value="">${L('Semua bahasa', 'All languages')}</option>${LANGS.map((l) => `<option value="${l[0]}" ${S.kl === l[0] ? 'selected' : ''}>→ ${l[3] ? L(l[3], l[4]) : l[1]}</option>`).join('')}</select></div><div id="klist">${kList()}</div>`, 'kamus');

  // ---------------- games, album, profile ----------------
  function viewGames(lv) {
    return shell(`<h2 class="page-t">🎮 ${L('Sudut Permainan', 'Games Corner')}</h2>${tabs(lv, 'main')}<section class="units">${GAMES.list.map((g) => `<a class="unit gamecard" href="#g-${g.id}-${lv}"><span class="uicon">${g.icon}</span><span class="utitle">${g.name}</span><span class="umeta">${g.desc}</span><span class="umeta"><b>🏆 ${S.p.games[g.id + '-' + lv] || 0}</b></span></a>`).join('')}</section>`, 'main');
  }
  function viewGame(id, lv) {
    const g = GAMES.list.find((x) => x.id === id), on = (k) => window.SFX && SFX[k];
    return shell(`<div class="crumbs"><a href="#main-${lv}">‹ ${L('Permainan', 'Games')}</a> · ${L('Tahap', 'Level')} ${lv}</div><div class="game-title"><h2 class="page-t">${g.icon} ${g.name}</h2><div class="sndsw"><button data-act="snd" data-k="enabled" class="${on('enabled') ? 'on' : ''}" aria-pressed="${!!on('enabled')}" aria-label="${L('Bunyi', 'Sound')}">🔊</button><button data-act="snd" data-k="music" class="${on('music') ? 'on' : ''}" aria-pressed="${!!on('music')}" aria-label="${L('Muzik', 'Music')}">🎵</button></div></div><div id="gameArea"></div>`, 'main');
  }
  function gameDone(id, lv, score, detail) {
    const k = id + '-' + lv, best = S.p.games[k] || 0, rec = score > best; S.p.games[k] = Math.max(best, score); S.p.xp += score * 3; People.save(S.p); if (rec) confetti(); if (rec || score >= 10) award(0, L(`Skor permainan: ${score}`, `Game score: ${score}`));
    const a = $('#gameArea'); if (a) a.innerHTML = `<section class="result"><div class="big-score great">${score}</div><h2>${rec ? L('🏆 Rekod baharu!', '🏆 New record!') : L('Tamat! 👏', 'Finished! 👏')}</h2><p>${detail}</p><div class="actions-row center"><button class="btn primary" data-act="replay">🔁 ${L('Main lagi', 'Play again')}</button><a class="btn" href="#main-${lv}">🎮 ${L('Permainan lain', 'Other games')}</a></div></section>`;
  }
  function viewAlbum() {
    const m = S.p.stickers, got = STICKERS.list.filter((x) => m[x.id]).length, n = STICKERS.list.length;
    return shell(`<h2 class="page-t">🐾 ${L('Album Pelekat Haiwan', 'Animal Sticker Album')}</h2><p class="lead">${L('Setiap pelekat ialah satu nama haiwan dalam bahasa Jerman. Dapatkannya dengan latihan (80%+), ujian, permainan dan belajar setiap hari.', 'Each sticker is an animal name in German. Win them with practice (80%+), tests, games and learning every day.')}</p><div class="albumbar"><div class="ab-big">${got}<small>/${n}</small></div><div class="ubar"><i style="width:${pct(got, n)}%"></i></div></div><div class="album">${STICKERS.list.map((x) => STICKERS.html(x, { locked: !m[x.id], count: m[x.id] || 0 })).join('')}</div>`, 'album');
  }
  function viewProfile() {
    const p = S.p, us = Object.values(p.units), n = us.reduce((a, u) => a + u.n, 0), c = us.reduce((a, u) => a + u.c, 0);
    const weak = C.units.filter((u) => prog(u.id).n && prog(u.id).best < PASS);
    return shell(`<h2 class="page-t">👤 ${esc(p.name)}</h2><div class="kpis">${[[n, L('soalan dijawab', 'questions answered')], [pct(c, n) + '%', L('ketepatan', 'accuracy')], [us.filter((u) => u.best >= PASS).length + '/' + C.units.length, L('topik dikuasai', 'topics mastered')], [p.streak.count + ' 🔥', L('hari berturut-turut', 'day streak')]].map(([a, b]) => `<div class="kpi"><b>${a}</b><span>${b}</span></div>`).join('')}</div>
      ${weak.length ? `<div class="card"><h3>🎯 ${L('Ulang kaji topik ini', 'Review these topics')}</h3><div class="known left">${weak.map((u) => `<a class="chip" href="#u-${u.id}">${u.icon} ${T(u)} · ${prog(u.id).best}%</a>`).join('')}</div></div>` : ''}
      <div class="card"><h3>💾 ${L('Simpanan', 'Saved progress')}</h3><p>${L('Kemajuan disimpan dalam peranti ini sahaja. Akaun awan belum disambungkan.', 'Progress is saved on this device only. Cloud accounts are not connected yet.')}</p><p class="fine">${L('Untuk pindah ke peranti lain, salin kod ini dan tampal di sana.', 'To move to another device, copy this code and paste it there.')}</p><textarea id="bak" rows="3" spellcheck="false" aria-label="${L('Kod sandaran', 'Backup code')}">${esc(JSON.stringify(p))}</textarea><div class="actions-row"><button class="btn" data-act="copy">📋 ${L('Salin kod', 'Copy code')}</button><button class="btn" data-act="restore">⬆️ ${L('Guna kod yang ditampal', 'Use pasted code')}</button></div></div>
      <div class="actions-row"><a class="btn" href="#album">🐾 ${L('Album pelekat', 'Sticker album')}</a><button class="btn" data-act="logout">🚪 ${L('Tukar murid', 'Switch pupil')}</button><button class="btn danger" data-act="wipe">🗑️ ${L('Padam profil ini', 'Delete this profile')}</button></div>`, 'profil');
  }

  // ---------------- router ----------------
  const route = () => location.hash.slice(1).split('?')[0] || 'utama';
  const num = (x) => (/^[1-4]$/.test(x) ? +x : 0);
  function render(keep) {
    GAMES.stop(); const y = window.scrollY, app = $('#app');
    if (!S.p) { app.innerHTML = viewLogin(); return; }
    const [a, b, c] = route().split('-'), u = C.byId[b], tk = a === 'c' && talkBy(b); let h;
    if (a === 'tahap') h = viewHome(num(b)); else if (a === 'u' && u) h = viewUnit(u); else if ((a === 'l' || a === 'lt') && u) h = viewPractice(u, a === 'lt');
    else if (a === 's' && u) h = viewSay(u); else if (a === 'bunyi') h = viewSounds(); else if (a === 'cakap') h = viewTalks(num(b) || S.p.lv); else if (tk) h = viewTalk(tk);
    else if (a === 'kamus') h = viewKamus(); else if (a === 'main') h = viewGames(num(b) || S.p.lv); else if (a === 'g' && GAMES.list.some((g) => g.id === b)) h = viewGame(b, num(c) || S.p.lv);
    else if (a === 'ujian') h = b === 'jalan' ? viewTestRun() : viewTest(num(b)); else if (a === 'album') h = viewAlbum(); else if (a === 'profil') h = viewProfile(); else h = viewHome();
    app.innerHTML = h;
    if ($('#gameArea')) GAMES.start(b, $('#gameArea'), num(c) || S.p.lv, (s, d) => gameDone(b, num(c) || S.p.lv, s, d));
    const q = S.ses && !S.ses.res[S.ses.i] && (a === 'l' || a === 'lt') ? S.ses.qs[S.ses.i] : null; if (q && q.auto && !keep) SAY.speak(q.say);
    const inp = $('#ans:not([disabled])'); if (inp && innerWidth > 820) inp.focus();
    window.scrollTo(0, keep ? y : 0);
  }
  function enter(p) { S.p = { ...People.make(p.name), ...p }; People.save(S.p); S.ses = S.test = null; if (route() !== 'utama') location.hash = 'utama'; else render(); touchDay(); render(true); }

  // ---------------- events ----------------
  addEventListener('hashchange', () => { if (S.ses) S.ses.fresh = true; beat++; REC.clear(); SAY.stop(); S.say = null; S.talk = null; document.querySelectorAll('.wordpop').forEach((x) => x.remove()); render(); });
  document.addEventListener('submit', (e) => { e.preventDefault(); const f = e.target; if (f.id === 'guest') { const n = f.name.value.trim() || $('#gname').value.trim(); if (n) enter(People.all().find((p) => p.name.toLowerCase() === n.toLowerCase()) || People.make(n)); } if (f.id === 'typed') { const v = $('#ans').value; if (v.trim()) answer(v); } });
  document.addEventListener('input', (e) => { if (e.target.id === 'kq') { S.kq = e.target.value; S.kn = 30; $('#klist').innerHTML = kList(); } });
  document.addEventListener('change', (e) => { const i = e.target.id; if (i === 'ku' || i === 'kl') { S[i] = e.target.value; S.kn = 30; $('#klist').innerHTML = kList(); } });
  const ACT = {
    lang: (d) => { setLang(d.l); render(true); },
    tab: (d) => { S.tab = d.t; render(); },
    who: (d) => { const p = store.get('p_' + d.id, null); if (p) enter(p); },
    say: (d) => say(d.t), slow: (d) => { if (!SAY.speak(d.t, 0.45)) say(d.t); }, how: (d) => howPop(d.t),
    rec: (d) => REC.start(d.t), recstop: () => REC.finish(), mine: () => { SAY.stop(); REC.play().then((ok) => ok || toast(L('Ketik ▶️ sekali lagi.', 'Tap ▶️ once more.'))); },
    both: async (d) => { const t = REC.text; if (SAY.maybe) await SAY.play(d.t); if (REC.has(t) && !(await REC.play()) && REC.has(t)) toast(L('Ketik ▶️ untuk dengar suara kamu.', 'Tap ▶️ to hear your voice.')); },
    saygo: (d) => { const s = S.say, u = C.byId[s.id]; REC.clear(); SAY.stop(); s.i = Math.max(0, s.i + +d.n); const x = [...u.words, ...u.sents][s.i]; if (!x && !S.p.said[u.id]) { S.p.said[u.id] = 1; S.p.xp += 30; People.save(S.p); confetti(); } render(); if (x && SAY.ok) SAY.speak(x.de); },
    sayagain: () => { S.say.i = 0; render(); },
    role: (d) => { S.talk = { id: S.talk.id, role: d.k, i: 0, hide: !!d.h }; render(); talkMove(); }, talknext: () => { S.talk.i++; talkMove(); }, talkall: talkAll,
    unhide: () => { S.talk.hide = false; render(true); S.talk.hide = true; },
    sayin: (d) => SAY.speak(d.t, 0.85, d.c), word: (d) => wordPop(d.w),
    hide: () => { S.hide = !S.hide; render(true); }, peek: (d, el) => el.classList.toggle('peek'),
    pick: (d) => { if (route().startsWith('ujian')) { S.test.ans[S.test.i] = +d.i; render(true); } else answer(+d.i); },
    next: () => { const s = S.ses; s.i++; if (s.i === s.qs.length) finishPractice(); render(); },
    again: () => { S.ses.fresh = true; render(); },
    key: (d) => { const i = $('#ans'), a = i.selectionStart ?? i.value.length, z = i.selectionEnd ?? a; i.value = i.value.slice(0, a) + d.c + i.value.slice(z); i.focus(); i.setSelectionRange(a + 1, a + 1); },
    test: (d) => { const lv = +d.n; S.test = { lv, i: 0, ans: [], qs: E.set(E.shuffle(C.units.filter((u) => u.lv === lv)), 15, false) }; if (route() === 'ujian-jalan') render(); else location.hash = 'ujian-jalan'; },
    dot: (d) => { S.test.i = +d.i; render(); const q = S.test.qs[S.test.i]; if (q.auto) SAY.speak(q.say); },
    submit: submitTest,
    more: () => { S.kn += 40; $('#klist').innerHTML = kList(); },
    snd: (d) => { SFX[d.k] = !SFX[d.k]; document.querySelectorAll('.sndsw button').forEach((b) => { b.classList.toggle('on', SFX[b.dataset.k]); b.setAttribute('aria-pressed', SFX[b.dataset.k]); }); if (d.k === 'music' && SFX.music) SFX.startMusic(0); },
    replay: () => render(),
    stksnd: (d, el) => { STICKERS.sound(d.id); SAY.speak(STICKERS.byId[d.id].de); el.classList.remove('wiggle'); void el.offsetWidth; el.classList.add('wiggle'); },
    copy: () => { const t = $('#bak'); navigator.clipboard.writeText(t.value).then(() => toast(L('Kod disalin.', 'Code copied.')), () => { t.select(); toast(L('Tekan lama untuk menyalin.', 'Press and hold to copy.')); }); },
    restore: async () => { let p; try { p = JSON.parse($('#bak').value); } catch (e) { /* */ } if (!p || typeof p.name !== 'string' || !/^\w+$/.test(p.id) || typeof p.units !== 'object') return toast(L('Kod itu tidak sah.', 'That code is not valid.')); if (await ask(L(`Guna kemajuan ${esc(p.name)} daripada kod ini?`, `Use ${esc(p.name)}’s progress from this code?`), L('Guna', 'Use it'))) enter(clean(p)); },
    logout: () => { store.del('current'); S.p = null; location.hash = 'utama'; render(); },
    wipe: async () => { if (await ask(L(`Padam semua kemajuan ${esc(S.p.name)}? Ini tidak boleh dibatalkan.`, `Delete all of ${esc(S.p.name)}’s progress? This can’t be undone.`), L('Padam', 'Delete'))) { People.remove(S.p.id); S.p = null; location.hash = 'utama'; render(); } },
  };
  // a pasted code is outside data: keep only numbers under names this app knows
  const N = (x) => Math.max(0, Math.round(+x) || 0);
  function clean(p) {
    const o = People.make(p.name.slice(0, 30)); o.id = p.id.slice(0, 12); o.xp = N(p.xp); o.streak = { last: /^\d{4}-\d\d-\d\d$/.test(p.streak?.last) ? p.streak.last : '', count: N(p.streak?.count) };
    C.units.forEach(({ id }) => { const u = p.units?.[id]; if (u) o.units[id] = { n: N(u.n), c: N(u.c), best: Math.min(100, N(u.best)) }; });
    STICKERS.list.forEach(({ id }) => { if (N(p.stickers?.[id])) o.stickers[id] = N(p.stickers[id]); });
    GAMES.list.forEach(({ id }) => [1, 2, 3, 4].forEach((l) => { const k = id + '-' + l; if (N(p.games?.[k])) o.games[k] = N(p.games[k]); }));
    B.TALKS.forEach(({ id }) => { if (N(p.talks?.[id])) o.talks[id] = N(p.talks[id]); }); C.units.forEach(({ id }) => { if (p.said?.[id]) o.said[id] = 1; });
    if (Array.isArray(p.tests)) o.tests = p.tests.slice(0, 60).map((t) => ({ date: N(t.date), lv: num(String(t.lv)) || 1, pct: Math.min(100, N(t.pct)) }));
    return o;
  }
  document.addEventListener('click', (e) => { const el = e.target.closest('[data-act]'); if (el && !el.disabled && ACT[el.dataset.act]) ACT[el.dataset.act](el.dataset, el); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') document.querySelectorAll('.wordpop').forEach((x) => { REC.clear(); SAY.stop(); x.remove(); }); if (/^[1-4]$/.test(e.key) && !/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) { const b = document.querySelectorAll('.choice')[e.key - 1]; if (b) b.click(); } });
  let had = SAY.maybe; window.onVoices = () => { if (S.p && had !== SAY.maybe) { had = SAY.maybe; if (/^(u-|kamus|bunyi|c-|s-)/.test(route()) && REC.state === 'idle' && !REC.text) render(true); } };

  const cur = store.get('current', null), saved = cur && store.get('p_' + cur, null); if (saved) S.p = { ...People.make(saved.name), ...saved };
  try { const pl = JSON.parse(sessionStorage.getItem('dm_place')); if (pl) { S.say = pl.say || null; S.talk = pl.talk || null; } } catch (e) { /* */ }
  // a new version of the page must not lose a half-typed name
  const hot = window.claude && window.claude.hot; if (hot && hot.snapshot) hot.snapshot(() => ({ name: ($('#gname') || {}).value || '' }));
  const boot = (d) => { render(); if (S.p) touchDay(); if (d && d.name && $('#gname')) $('#gname').value = d.name; };
  if (hot && hot.ready) hot.ready(boot); else boot(hot && hot.data);
  if (!window.claude && 'serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
})();
