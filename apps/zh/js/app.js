/* MandarinMagik main app: pages, practice, tests, dictionary, character writing, stickers and progress. */
(function () {
  const L = (a, b) => window.L(a, b), W = window.WORDS, LS = window.LESSONS, DICT = window.DICT, P = window.PRON;
  const $ = (s, el = document) => el.querySelector(s);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const pct = (c, n) => (n ? Math.round((c / n) * 100) : 0);
  const byId = Object.fromEntries(LS.map((l) => [l.id, l]));
  const wordsOf = (l) => l.w.split(' ').map((z) => W[z]);
  const mean = (w) => L(w.ms, w.en);
  const S = { p: null, sess: null, tab: 'tetamu', q: '', more: 40, langs: null };

  // ---------- storage ----------
  const get = (k, d) => { try { return JSON.parse(localStorage.getItem('mdr_' + k)) ?? d; } catch (e) { return d; } };
  const set = (k, v) => { try { localStorage.setItem('mdr_' + k, JSON.stringify(v)); return true; } catch (e) { return false; } };
  const save = () => { S.p.updatedAt = Date.now(); if (!set('p_' + S.p.id, S.p)) toast(L('⚠️ Kemajuan tidak dapat disimpan pada peranti ini.', '⚠️ Progress cannot be saved on this device.')); set('list', [S.p.id, ...get('list', []).filter((x) => x !== S.p.id)].slice(0, 12)); set('cur', S.p.id); };
  const profiles = () => get('list', []).map((id) => get('p_' + id, null)).filter(Boolean);
  const newProfile = (name) => ({ id: 'MD' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), name, createdAt: Date.now(), xp: 0, streak: { last: '', count: 0 }, units: {}, tests: [], games: {}, stickers: {}, writes: {}, talks: {} });
  let showPy = get('py', true);

  // ---------- random (seeded for shared tests) ----------
  let seeded = null;
  const R = {
    f: () => (seeded ? seeded() : Math.random()),
    int: (a, b) => a + Math.floor(R.f() * (b - a + 1)),
    pick: (a) => a[Math.floor(R.f() * a.length)],
    shuffle: (a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(R.f() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; },
    seed: (s) => { if (s == null) { seeded = null; return; } let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); seeded = () => { h = (h + 0x6d2b79f5) | 0; let t = Math.imul(h ^ (h >>> 15), 1 | h); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; },
  };

  // ---------- pinyin and characters ----------
  const MARK = { 1: '\u0304', 2: '\u0301', 3: '\u030c', 4: '\u0300' };
  const toneOf = (s) => { const n = s.normalize('NFD'); for (const k of [1, 2, 3, 4]) if (n.includes(MARK[k])) return k; return 0; };
  const strip = (s) => s.normalize('NFD').replace(/[\u0304\u0301\u030c\u0300]/g, '').normalize('NFC');
  const setTone = (s, k) => { const n = s.normalize('NFD'), old = MARK[toneOf(s)]; return n.replace(old, MARK[k]).normalize('NFC'); };
  const plainKey = (s) => strip(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '');
  const chars = (z, syl, cls = '') => `<span class="hz ${cls}" lang="zh-Hans">${[...z].map((c, i) => `<span class="ch"><i class="py t${toneOf(syl[i])}">${syl[i]}</i><b>${c}</b></span>`).join('')}</span>`;
  const hz = (w, cls) => chars(w.z, w.syl, cls);
  const bare = (z, cls = '') => `<span class="hz bare ${cls}" lang="zh-Hans"><b>${z}</b></span>`;
  window.TONE = {
    name: (k) => (k ? L(`Nada ${k}`, `Tone ${k}`) : L('Nada ringan', 'Light tone')),
    desc: (k) => [L('pendek dan ringan', 'short and light'), L('tinggi dan rata', 'high and flat'), L('naik, seperti bertanya “hah?”', 'rising, like asking “huh?”'), L('rendah, turun kemudian naik', 'low, dips then rises'), L('jatuh cepat, seperti memberi arahan', 'falls fast, like a command')][k],
    svg: (k) => `<svg class="tsvg t${k}" viewBox="0 0 60 40" aria-hidden="true"><path d="${{ 0: 'M28 24h4', 1: 'M8 8h44', 2: 'M8 28L52 7', 3: 'M8 20Q24 46 34 32T52 12', 4: 'M10 6L50 34' }[k]}"/></svg>`,
  };
  const DG = [...'零一二三四五六七八九'];
  const numZ = (n) => (n < 10 ? DG[n] : (n >= 20 ? DG[Math.floor(n / 10)] : '') + '十' + (n % 10 ? DG[n % 10] : ''));
  const numS = (n) => [...numZ(n)].map((c) => W[c].syl[0]);
  window.NUM = { zh: numZ, py: (n) => numS(n).join(' '), html: (n) => chars(numZ(n), numS(n)) };

  // ---------- sentences ----------
  const parse = (str) => str.split(' ').map((t) => { const m = t.match(/^([^，。！？]+)([，。！？]?)$/); return { w: W[m[1]], pn: m[2] }; });
  const SENT = {};
  LS.forEach((l) => { l.sents = [...l.s, ...(l.d || []).map((x) => x.slice(1))].map(([z, ms, en], i) => { const o = { id: `${l.id}:${i}`, l, toks: parse(z), plain: z.replace(/ /g, ''), ms, en, mean: () => L(ms, en) }; SENT[o.id] = o; return o; }); });
  // every conversation: the everyday ones, then those from the lessons
  const TK = [...window.TALKS.map((t) => ({ ...t, lines: t.d.map(([who, z, ms, en]) => ({ who, toks: parse(z), plain: z.replace(/ /g, ''), mean: () => L(ms, en) })) })),
    ...LS.filter((l) => l.d).map((l) => ({ id: l.id, icon: l.icon, ms: l.ms, en: l.en, lesson: l, lines: l.d.map((x, i) => ({ who: x[0], ...l.sents[l.s.length + i], mean: () => L(x[2], x[3]) })) }))];
  /* How the tones are really said: 3+3 becomes 2+3, 不 and 一 change before other tones. Returns null when nothing changes,
     or when three or more third tones meet, because speakers group those in different ways. */
  function spoken(words) {
    const u = words.flatMap((w) => w.syl.map((y, i) => ({ y, c: w.z[i], w }))), t = u.map((x) => toneOf(x.y)), out = u.map((x) => x.y); let ch = false;
    for (let i = 0; i < u.length; i++) {
      if (t[i] === 3) { let j = i; while (t[j + 1] === 3) j++; if (j - i > 1) return null; if (j > i) { out[i] = setTone(u[i].y, 2); ch = true; } i = j; }
      else if (u[i].c === '不' && t[i + 1] === 4) { out[i] = 'bú'; ch = true; }
      else if (u[i].c === '一' && t[i + 1] && ['一', '一起', '一点'].includes(u[i].w.z) && (u[i].w.z !== '一' || u[i + 1].w.z === '个' || u[i + 1].w.z === '只' || u[i + 1].w.z === '本')) { out[i] = t[i + 1] === 4 || u[i + 1].c === '个' ? 'yí' : 'yì'; ch = true; }
    }
    return ch ? out : null;
  }
  const clauses = (s) => { const r = [[]]; s.toks.forEach((t) => { r[r.length - 1].push(t.w); if (t.pn) r.push([]); }); return r.filter((x) => x.length); };
  const spokenHtml = (parts) => { const o = parts.map(spoken); return o.some(Boolean) ? `<p class="spk">👄 ${L('Semasa bercakap', 'When you say it')}: ${o.map((x, i) => (x || parts[i].flatMap((w) => w.syl)).map((y) => `<span class="t${toneOf(y)}">${y}</span>`).join(' ')).join(', ')}</p>` : ''; };
  const sent = (s, gap) => `<span class="sent">${s.toks.map((t) => (gap === t.w.z ? '<span class="blank">？</span>' : `<button class="tok" data-act="gloss" data-z="${t.w.z}">${hz(t.w)}</button>`) + (t.pn ? `<span class="pn">${t.pn}</span>` : '')).join('')}</span>`;
  const say = (z, label = '') => (SAY.has() ? `<button class="say" data-act="say" data-z="${esc(z)}" aria-label="${L('Dengar', 'Listen')} ${esc(label)}">🔊</button>` : '');
  const slow = (z, label = '') => (SAY.has() ? `<button class="say" data-act="slow" data-z="${esc(z)}" aria-label="${L('Dengar perlahan', 'Listen slowly')} ${esc(label)}">🐢</button>` : '');
  const how = (z) => `<button class="how" data-act="how" data-z="${z}">👄 ${L('Cara sebut', 'How to say it')}</button>`;
  const sayW = (z, rate) => { const w = W[z], k = w && w.syl.length === 1 ? toneOf(w.syl[0]) : 0; if (!SAY.speak(P.SAYAS[z] || z, 'zh', rate) && k) TUNE(k); };

  // ---------- feedback helpers ----------
  function toast(html) { const t = $('#toast'); t.innerHTML = html; t.classList.add('show'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 3200); }
  function confetti() { const b = document.createElement('div'); b.className = 'confetti'; b.innerHTML = Array.from({ length: 26 }, (_, i) => `<span style="left:${Math.random() * 100}vw;animation-delay:${Math.random() * 0.6}s;font-size:${18 + Math.random() * 16}px">${['🎉', '⭐', '🏮', '✨'][i % 4]}</span>`).join(''); document.body.append(b); setTimeout(() => b.remove(), 3200); }
  const ymd = (d) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
  function touchStreak() { const st = S.p.streak, d = new Date(), t = ymd(d); if (st.last === t) return; d.setDate(d.getDate() - 1); st.count = st.last === ymd(d) ? st.count + 1 : 1; st.last = t; award(st.count >= 7 ? 2 : st.count >= 3 ? 1 : 0, L(`Hadiah harian, hari ke-${st.count}`, `Daily gift, day ${st.count}`)); }
  const queue = [];
  function award(luck, why) { const s = STICKERS.pick(luck), n = (S.p.stickers[s.id] || 0) + 1; S.p.stickers[s.id] = n; queue.push({ s, n, why }); if (queue.length === 1) setTimeout(reveal, 600); }
  function reveal() {
    const q = queue[0]; if (!q) return; const d = document.createElement('div'); d.className = 'gover modal'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true');
    d.innerHTML = `<div class="gover-c reveal-c r${q.s.r}"><div class="reveal-t">${q.n === 1 ? L('🎁 Pelekat baharu!', '🎁 New sticker!') : L(`🎁 Dapat lagi! ×${q.n}`, `🎁 Got it again! ×${q.n}`)}</div><div class="fine">${esc(q.why)}</div><div class="pack">${STICKERS.html(q.s, { big: true })}</div><button class="btn primary" data-act="closereveal">${L('Yeay! 🎉', 'Yay! 🎉')}</button></div>`;
    document.body.append(d); SFX.win(); d.querySelector('.btn').focus();
  }

  // ---------- questions ----------
  const parts = (s) => s.toLowerCase().replace(/\(.*?\)/g, '').split(/[,;]/).map((x) => x.trim()).filter(Boolean);
  const conflict = (a, b) => a.z === b.z || a.p === b.p || (a.pic && a.pic === b.pic) || parts(a.ms).some((x) => parts(b.ms).includes(x)) || parts(a.en).some((x) => parts(b.en).includes(x));
  function distract(w, pool) { const out = []; for (const x of [...R.shuffle(pool), ...R.shuffle(LS.flatMap(wordsOf))]) { if (out.length === 3) break; if (![w, ...out].some((y) => conflict(x, y))) out.push(x); } return out; }
  function makeQ(lessons, type) {
    const l = R.pick(lessons), pool = wordsOf(l), w = R.pick(pool);
    if (type === 'num') { if (l.id !== 'nombor') return null; const n = R.int(11, 99), s = new Set([n]); while (s.size < 4) s.add(R.int(11, 99)); return { t: 'num', l: l.id, n, flip: R.f() < 0.5, a: n, ch: R.shuffle([...s]) }; }
    if (type === 'tone') { const c = pool.filter((x) => x.syl.length === 1 && toneOf(x.syl[0])); if (!c.length) return null; const x = R.pick(c), k = toneOf(x.syl[0]); return { t: 'tone', l: l.id, z: x.z, a: setTone(x.syl[0], k), ch: [1, 2, 3, 4].map((n) => setTone(x.syl[0], n)) }; }
    if (type === 'sm') { const s = R.pick(l.sents), ch = [s]; for (const x of [...R.shuffle(l.sents), ...R.shuffle(LS.flatMap((y) => y.sents))]) { if (ch.length === 4) break; if (!ch.some((y) => y.ms === x.ms || y.en === x.en || y.plain === x.plain)) ch.push(x); } return { t: 'sm', l: l.id, s: s.id, a: s.id, ch: R.shuffle(ch.map((x) => x.id)) }; }
    if (type === 'gap') { const c = l.sents.filter((s) => s.toks.length > 2 && s.toks.some((t) => pool.includes(t.w))); if (!c.length) return null; const s = R.pick(c), x = R.pick(s.toks.filter((t) => pool.includes(t.w))).w; if (s.toks.filter((t) => t.w === x).length > 1) return null; return { t: 'gap', l: l.id, s: s.id, z: x.z, a: x.z, ch: R.shuffle([x, ...distract(x, pool)].map((y) => y.z)) }; }
    return { t: type, l: l.id, z: w.z, a: w.z, ch: R.shuffle([w, ...distract(w, pool)].map((x) => x.z)) };
  }
  function makeSet(lessons, n, types) {
    const out = [], seen = new Set();
    for (let g = 0; out.length < n && g < 900; g++) { const q = makeQ(lessons, types[out.length % types.length === 0 || g % 3 ? R.int(0, types.length - 1) : out.length % types.length]); if (!q) continue; const k = q.t + (q.s || q.z || q.n); if (seen.has(k) || (g < 600 && out.length && (q.z && out[out.length - 1].z === q.z))) continue; seen.add(k); out.push(q); }
    return out;
  }
  const TYPES = { zm: () => L('Apakah maksudnya?', 'What does it mean?'), mz: () => L('Pilih perkataan Mandarin', 'Choose the Mandarin word'), tone: () => L('Nada yang mana betul?', 'Which tone is right?'), sm: () => L('Apakah maksud ayat ini?', 'What does this sentence mean?'), gap: () => L('Lengkapkan ayat', 'Complete the sentence'), num: () => L('Nombor berapa?', 'Which number?'), lz: () => L('Dengar dan pilih', 'Listen and choose') };
  const qBody = (q) => { const w = W[q.z], s = SENT[q.s];
    if (q.t === 'zm') return `<div class="ask">${hz(w, 'xl')}</div>`;
    if (q.t === 'mz') return `<div class="ask">${w.pic ? `<span class="bigpic">${w.pic}</span>` : ''}<span class="bigword">${mean(w)}</span></div>`;
    if (q.t === 'tone') return `<div class="ask">${bare(w.z, 'xl')}<span class="bigword">${w.pic} ${mean(w)}</span></div>`;
    if (q.t === 'sm') return `<div class="ask">${sent(s)}</div>`;
    if (q.t === 'gap') return `<div class="ask">${sent(s, q.z)}</div><p class="tr">${s.mean()}</p>`;
    if (q.t === 'num') return `<div class="ask">${q.flip ? `<span class="bignum">${q.n}</span>` : chars(numZ(q.n), numS(q.n), 'xl')}</div>`;
    return `<div class="ask"><button class="bigsay" data-act="say" data-z="${q.z}" aria-label="${L('Dengar', 'Listen')}">🔊</button></div>`; };
  const chBody = (q, c) => { if (q.t === 'zm') return `${W[c].pic} ${mean(W[c])}`; if (q.t === 'tone') return `<span class="pyc t${toneOf(c)}">${c}</span>`; if (q.t === 'sm') return SENT[c].mean(); if (q.t === 'num') return q.flip ? chars(numZ(c), numS(c)) : c; return hz(W[c]); };
  const why = (q) => { if (q.t === 'num') return `${chars(numZ(q.n), numS(q.n))} = <b>${q.n}</b>`; if (q.t === 'sm' || q.t === 'gap') { const s = SENT[q.s]; return `${sent(s)} ${say(s.plain)}<p class="tr">${s.mean()}</p>`; } const w = W[q.z], k = toneOf(w.syl[0]); return `${hz(w)} ${say(w.z)} = <b>${mean(w)}</b>${q.t === 'tone' ? `<p class="tr">${TONE.name(k)}: ${TONE.desc(k)}</p>` : ''}`; };
  const LET = 'ABCD';
  const right = (q, p) => (q.type ? plainKey(W[q.z].p) === plainKey(String(p).replace(/v/gi, 'u')) : p === q.a);

  // ---------- layout ----------
  const NAV = [['utama', '🏠', 'Utama', 'Home'], ['kamus', '📕', 'Kamus', 'Dictionary'], ['main', '🎮', 'Main', 'Games'], ['ujian', '📝', 'Ujian', 'Tests'], ['cakap', '🗣️', 'Cakap', 'Talk'], ['album', '🐾', 'Album', 'Album'], ['profil', '👤', 'Profil', 'Profile']];
  const langsw = () => `<div class="langsw" role="group" aria-label="Bahasa / Language"><button data-act="lang" data-l="ms" class="${LANG() === 'ms' ? 'on' : ''}" aria-pressed="${LANG() === 'ms'}">BM</button><button data-act="lang" data-l="en" class="${LANG() === 'en' ? 'on' : ''}" aria-pressed="${LANG() === 'en'}">EN</button></div>`;
  const pysw = () => `<button class="pysw ${showPy ? 'on' : ''}" data-act="py" aria-pressed="${showPy}">pīnyīn</button>`;
  const shell = (inner, on) => `<header class="top"><a class="brand" href="#utama"><span class="logo" lang="zh-Hans">你</span><span>MandarinMagik</span></a>
    <nav class="topnav">${NAV.map(([h, i, a, b]) => `<a href="#${h}" class="${on === h ? 'on' : ''}">${i} <span>${L(a, b)}</span></a>`).join('')}</nav>
    <div class="stats">${pysw()}${langsw()}<span class="pill" title="XP">⭐ ${S.p.xp}</span></div></header>
    <main class="wrap">${inner}</main>
    <nav class="bottomnav">${NAV.filter((n) => n[0] !== 'album').map(([h, i, a, b]) => `<a href="#${h}" class="${on === h ? 'on' : ''}"><b>${i}</b>${L(a, b)}</a>`).join('')}</nav>`;
  const stars = (b) => (b >= 90 ? '⭐⭐⭐' : b >= 70 ? '⭐⭐☆' : b >= 40 ? '⭐☆☆' : '☆☆☆');
  const novoice = () => (SAY.device() ? '' : SAY.has() ? `<p class="fine">🔊 ${L('Peranti ini tiada suara Mandarin, jadi suara Claude digunakan.', 'This device has no Mandarin voice, so a Claude voice is used.')}</p>` : `<div class="notice">🔇 ${L('Peranti ini tiada suara Mandarin, jadi bacaan kuat dimatikan. Tambah suara bahasa Cina (Mandarin) dalam tetapan teks ke pertuturan peranti, kemudian buka semula.', 'This device has no Mandarin voice, so read-aloud is off. Add a Chinese (Mandarin) voice in the device text-to-speech settings, then open the page again.')}</div>`);

  // ---------- pages ----------
  function viewLogin() {
    const off = `<div class="notice">☁️ ${L('Akaun awan belum disambungkan, jadi borang ini belum boleh digunakan. Buat masa ini, masuk sebagai Tetamu.', 'Cloud accounts are not connected yet, so this form does not work for now. Please continue as a Guest.')} <button class="btn sm" data-act="atab" data-t="tetamu">👤 ${L('Masuk sebagai Tetamu', 'Continue as Guest')}</button></div>`;
    const f = (label, type) => `<label>${label}<input type="${type}" disabled></label>`, known = profiles();
    return `<div class="login"><div class="login-card">${langsw()}<div class="hero-mark" lang="zh-Hans">你好</div><h1>MandarinMagik</h1><p class="sub">${L('Bahasa Mandarin untuk pemula<br>18 pelajaran ringkas, latihan dan permainan', 'Mandarin for beginners<br>18 short lessons, practice and games')}</p>
      <div class="authtabs">${[['masuk', '🔑 ' + L('Log Masuk', 'Log In')], ['daftar', '✨ ' + L('Daftar', 'Sign Up')], ['tetamu', '👤 ' + L('Tetamu', 'Guest')]].map(([k, l]) => `<button data-act="atab" data-t="${k}" class="${S.tab === k ? 'on' : ''}">${l}</button>`).join('')}</div>
      ${S.tab === 'masuk' ? `${off}<form>${f(L('E-mel', 'Email'), 'email')}${f(L('Kata laluan', 'Password'), 'password')}<button class="btn big primary" disabled>${L('Log Masuk', 'Log In')}</button></form>`
        : S.tab === 'daftar' ? `${off}<form>${f(L('Nama murid', "Pupil's name"), 'text')}${f(L('E-mel ibu bapa', "Parent's email"), 'email')}${f(L('Kata laluan', 'Password'), 'password')}<button class="btn big primary" disabled>${L('Daftar', 'Sign Up')}</button></form>`
          : `<form id="guest" autocomplete="off"><label>${L('Nama murid', "Pupil's name")}<input id="gname" name="name" required maxlength="40" value="${esc(S.gname || '')}" placeholder="${L('cth: Aisyah', 'e.g. Aisyah')}"></label><button class="btn big primary">${L('Mula belajar 🚀', 'Start learning 🚀')}</button><p class="fine">${L('Kemajuan disimpan pada peranti ini sahaja.', 'Progress is saved on this device only.')}</p></form>${known.length ? `<p class="fine">${L('Sambung sebagai:', 'Continue as:')}</p><div class="known">${known.map((p) => `<button class="chip" data-act="switch" data-id="${p.id}">👤 ${esc(p.name)} · ⭐ ${p.xp}</button>`).join('')}</div>` : ''}`}</div></div>`;
  }
  function viewHome() {
    const all = LS.flatMap(wordsOf).filter((w) => w.pic), w = all[Math.floor(Date.now() / 864e5) % all.length];
    const next = LS.find((l) => !((S.p.units[l.id] || {}).best >= 70)) || LS[0];
    return shell(`<section class="hello"><div class="hi"><h2>你好, ${esc(S.p.name)}!</h2><p>${L('Pelajaran seterusnya', 'Next lesson')}: <b>${L(next.ms, next.en)}</b></p><div class="hello-actions"><a class="btn gold" href="#p-${next.id}">${next.icon} ${L('Mula belajar', 'Start learning')}</a><a class="btn" href="#cakap">🗣️ ${L('Jom bercakap', "Let's talk")}</a><a class="btn" href="#main">🎮 ${L('Main', 'Play')}</a></div></div>
      <button class="wod" data-act="say" data-z="${w.z}"><small>${L('Perkataan hari ini', 'Word of the day')}</small><span class="wodpic">${w.pic}</span>${hz(w)}<b>${mean(w)}</b></button></section>
      ${STAGES.map((st) => `<h3 class="stage-t"><span>${st.icon}</span> ${L('Peringkat', 'Stage')} ${st.n}: ${L(st.ms, st.en)}</h3><section class="units three">${LS.filter((l) => l.st === st.n).map((l) => { const u = S.p.units[l.id] || { best: 0, n: 0 }; const f = l.id === 'nada' ? W['妈'] : W[l.w.split(' ')[0]]; return `<a class="unit" href="#p-${l.id}" style="--uc:${l.color}"><span class="uz" lang="zh-Hans" aria-hidden="true">${f.z[0]}</span><span class="uicon">${l.icon}</span><span class="utitle">${L(l.ms, l.en)}</span><span class="ustars">${stars(u.best)}</span><span class="ubar"><i style="width:${u.best}%"></i></span><span class="umeta">${u.n ? L(`Skor terbaik ${u.best}%`, `Best score ${u.best}%`) : L(`${wordsOf(l).length} perkataan`, `${wordsOf(l).length} words`)}</span></a>`; }).join('')}</section>`).join('')}`, 'utama');
  }
  function toneGuide() {
    const ex = ['吗', '妈', '麻', '马', '骂'];
    const T = [['b, d, g', 'seperti p, t, k dalam “pagi, tali, kaki”, tanpa hembusan', 'like p, t, k in “spin, stop, sky”, with no puff of air'], ['p, t, k', 'sama, tetapi dengan hembusan angin yang kuat', 'like “pen, ten, key”, with a strong puff of air'], ['j', 'hampir seperti j dalam “jari”, bibir tersenyum', 'close to j in “jeep”, lips smiling'], ['q', 'hampir seperti c dalam “cium”, dengan hembusan', 'close to ch in “cheese”, with a puff of air'], ['x', 'antara s dan sy, bibir tersenyum', 'between s and sh, lips smiling'], ['zh, ch, sh', 'seperti j, c, sy, tetapi lidah digulung ke belakang', 'like j, ch, sh with the tongue curled back'], ['z, c', 'z seperti ds, c seperti ts dengan hembusan', 'z like ds in “kids”, c like ts in “cats”'], ['ü', 'sebut i, tetapi bulatkan bibir (nǚ, lǜ)', 'say ee but round your lips (nǚ, lǜ)']];
    return `<h3 class="sec">${L('Empat nada dan satu nada ringan', 'Four tones and one light tone')}</h3><div class="tones">${[1, 2, 3, 4, 0].map((k) => `<div class="tonecard t${k}">${TONE.svg(k)}<b>${TONE.name(k)}</b>${hz(W[ex[k]], 'lg')}<small>${TONE.desc(k)}</small><small class="tr">${mean(W[ex[k]])}</small><span class="tbtns">${k ? `<button class="btn sm" data-act="tune" data-n="${k}">🎵 ${L('Lagu nada', 'Tune')}</button>` : ''}${say(ex[k])}</span></div>`).join('')}</div>
      <p class="fine">${L('“Lagu nada” ialah siulan naik turun nada, bukan suara sebutan.', '“Tune” hums the shape of the tone. It is not a spoken voice.')}</p>
      <details class="card snd" open><summary>${L('Huruf pinyin yang bunyinya berbeza', 'Pinyin letters that sound different')}</summary><dl>${T.map(([a, m, e]) => `<div><dt>${a}</dt><dd>${L(m, e)}</dd></div>`).join('')}</dl><p class="fine">${L('Ini panduan kasar. Dengar dan tiru suara sebenar.', 'This is a rough guide. Listen and copy a real voice.')}</p></details>
      <details class="card snd"><summary>${L('Nada yang berubah semasa bercakap', 'Tones that change when you speak')}</summary><dl><div><dt>3 + 3</dt><dd>${L('Nada 3 pertama menjadi nada 2: 你好 nǐ hǎo disebut ní hǎo.', 'The first tone 3 becomes tone 2: 你好 nǐ hǎo is said ní hǎo.')}</dd></div><div><dt>不 bù</dt><dd>${L('Sebelum nada 4, disebut bú: 不是 disebut bú shì.', 'Before a tone 4, say bú: 不是 is said bú shì.')}</dd></div><div><dt>一 yī</dt><dd>${L('Sebelum nada 4, disebut yí. Sebelum nada 1, 2 dan 3, disebut yì. Semasa membilang, kekal yī.', 'Before a tone 4, say yí. Before tones 1, 2 and 3, say yì. When counting, keep yī.')}</dd></div></dl><p class="fine">${L('Aplikasi ini menulis nada asal seperti dalam kamus.', 'This app writes the original tones, as a dictionary does.')}</p></details>`;
  }
  // perkataan dan ayat pelajaran ini untuk "Contoh lain" dan "Cuba sendiri" (js/asas.js)
  const isi = (l) => [...wordsOf(l).map((w) => ({ k: 'kata', t: hz(w), s: P.SAYAS[w.z] || w.z, a: w.z, b: w.p, m: mean(w), p: w.pic })), ...l.sents.map((s) => ({ k: 'ayat', t: sent(s), s: s.plain, m: s.mean() }))];
  function viewLesson(id) {
    const as = ASAS.unit({ id: 'zh-' + id, items: isi(byId[id]) });
    const l = byId[id], ws = wordsOf(l), u = S.p.units[id] || { best: 0 }, i = LS.indexOf(l), nx = LS[i + 1];
    return shell(`<div class="crumbs"><a href="#utama">‹ ${L('Semua pelajaran', 'All lessons')}</a></div>
      <section class="unit-head" style="--uc:${l.color}"><span class="uicon big">${l.icon}</span><div><h2>${L(l.ms, l.en)}</h2><p>${stars(u.best)} ${u.best ? u.best + '%' : ''}</p></div></section>
      <div class="actions-row"><a class="btn primary" href="#l-${id}">✏️ ${L('Latihan', 'Practice')}</a><a class="btn" href="#t-${id}">⌨️ ${L('Taip pinyin', 'Type the pinyin')}</a><a class="btn" href="#w-${id}">🖌️ ${L('Tulis aksara', 'Write characters')}</a></div>${as.atas}${window.PELBAGAI ? PELBAGAI.video(id) : ''}
      ${id === 'nada' ? toneGuide() : ''}
      <h3 class="sec">${L('Perkataan', 'Words')}</h3><section class="vocab">${ws.map((w) => `<div class="vw"><button class="vwb" data-act="sayw" data-z="${w.z}"><span class="vp">${w.pic || '<span class="nopic" lang="zh-Hans">' + w.z[0] + '</span>'}</span>${hz(w, 'lg')}<b class="vm">${mean(w)}</b></button>${how(w.z)}</div>`).join('')}</section>
      <h3 class="sec">${L('Ayat', 'Sentences')}</h3><p class="fine">${L('Ketik mana-mana perkataan untuk melihat maksudnya.', 'Tap any word to see what it means.')}</p><section class="sents">${l.sents.slice(0, l.s.length).map((s) => `<div class="srow"><span class="says">${say(s.plain)}${slow(s.plain)}</span><div>${sent(s)}<p class="tr">${s.mean()}</p>${spokenHtml(clauses(s))}</div></div>`).join('')}</section>
      ${l.d ? `<h3 class="sec">${L('Perbualan', 'Conversation')}</h3><div class="dlg">${l.sents.slice(l.s.length).map((s, k) => `<div class="${l.d[k][0].toLowerCase()}">${sent(s)} ${say(s.plain)}<p class="tr">${s.mean()}</p></div>`).join('')}</div><div class="actions-row"><a class="btn primary" href="#c-${id}">🗣️ ${L('Lakonkan perbualan ini', 'Act out this conversation')}</a></div>` : ''}
      <div class="nbox tip"><div class="nbox-t">💡 ${L('Tahukah awak?', 'Did you know?')}</div><span>${L(l.tip.ms, l.tip.en)}</span></div>
      ${window.PELBAGAI ? PELBAGAI.nota(id) : ''}${as.cuba}<div class="actions-row between"><a class="btn primary big" href="#l-${id}">✏️ ${L('Jom berlatih', "Let's practise")}</a>${nx ? `<a class="btn big" href="#p-${nx.id}">${nx.icon} ${L(nx.ms, nx.en)} ›</a>` : ''}</div>`, 'utama');
  }

  // ---------- practice and tests ----------
  function startPractice(id, typing) {
    const l = byId[id]; let qs;
    if (typing) qs = R.shuffle(wordsOf(l)).slice(0, 8).map((w) => ({ type: 1, z: w.z, l: id }));
    else { const t = ['zm', 'mz', 'sm', 'gap']; if (id === 'nada') t.splice(0, 9, 'tone', 'tone', 'zm', 'mz'); else if (id === 'nombor') t.push('num', 'num', 'tone'); else t.push('zm', 'mz', 'tone'); if (SAY.has()) t.push('lz', 'lz'); qs = makeSet([l], 10, t); }
    S.sess = { mode: typing ? 't' : 'l', id, qs, i: 0, picks: [], done: false };
  }
  const pool = (st) => LS.filter((l) => !st || l.st === st);
  function startTest(code) {
    const m = code.trim().toUpperCase().match(/^M([0-3])-(10|20)-([A-Z0-9]{5})$/); if (!m) return false;
    R.seed(m[0]); const qs = makeSet(pool(+m[1]), +m[2], ['zm', 'mz', 'sm', 'gap', 'zm', 'mz', 'tone', 'num']); R.seed(null);
    S.sess = { mode: 'u', code: m[0], st: +m[1], qs, i: 0, picks: [], done: false }; return true;
  }
  function viewSession() {
    const s = S.sess; if (s.done) return viewDone();
    const q = s.qs[s.i], p = s.picks[s.i], test = s.mode === 'u', ans = p !== undefined, reveal = ans && !test, ok = reveal && right(q, p);
    const back = test ? '#ujian' : '#p-' + s.id;
    return shell(`<div class="crumbs"><a href="${back}">‹ ${test ? L('Ujian', 'Tests') + ' · ' + s.code : L(byId[s.id].ms, byId[s.id].en)}</a></div><div class="progress"><i style="width:${(s.i / s.qs.length) * 100}%"></i></div>
      <div class="qcard ${reveal ? (ok ? 'is-ok' : 'is-bad') : ''}"><div class="qmeta"><span>${s.i + 1} / ${s.qs.length}</span><span class="tag">${q.type ? L('Taip pinyin tanpa tanda nada', 'Type the pinyin without tone marks') : TYPES[q.t]()}</span></div>
      ${q.type ? `<div class="ask">${bare(q.z, 'xl')}<span class="bigword">${W[q.z].pic} ${mean(W[q.z])}</span></div><form id="typed" class="subj" autocomplete="off"><div class="subj-row"><input id="ans" name="ans" autocapitalize="none" autocorrect="off" spellcheck="false" value="${esc(p || '')}" ${ans ? 'disabled' : ''} placeholder="${L('cth: nihao', 'e.g. nihao')}" aria-label="Pinyin">${ans ? '' : `<button class="btn primary">${L('Semak', 'Check')}</button>`}</div><p class="fine">${L('Tulis ü sebagai u atau v.', 'Write ü as u or v.')}</p></form>`
        : `${qBody(q)}<div class="choices">${q.ch.map((c, i) => `<button class="choice ${reveal ? (c === q.a ? 'right' : c === p ? 'wrong' : 'dim') : c === p ? 'sel' : ''}" data-act="pick" data-i="${i}" ${reveal ? 'disabled' : ''}><span class="lbl">${LET[i]}</span><span>${chBody(q, c)}</span></button>`).join('')}</div>`}
      ${reveal ? `<div class="feedback ${ok ? 'ok' : 'bad'}" role="status"><div class="fb-title">${ok ? L('🎉 Betul! 很好！', '🎉 Correct! 很好！') : L('💪 Belum tepat. Jawapannya:', '💪 Not quite. The answer is:')}</div>${why(q.type ? { z: q.z } : q)}</div>` : ''}</div>
      <div class="actions-row ${test ? 'between' : 'center'}">${test ? `<button class="btn" data-act="prev" ${s.i ? '' : 'disabled'}>‹ ${L('Kembali', 'Back')}</button>` : ''}${ans || test ? `<button class="btn primary big" data-act="next" ${ans ? '' : 'disabled'}>${s.i + 1 < s.qs.length ? L('Seterusnya ›', 'Next ›') : L('Lihat keputusan 🏁', 'See results 🏁')}</button>` : ''}</div>`, test ? 'ujian' : 'utama');
  }
  function finishSession() {
    const s = S.sess, c = s.qs.filter((q, i) => right(q, s.picks[i])).length, sc = pct(c, s.qs.length); s.done = true; s.c = c; S.p.xp += c * 10;
    if (s.mode === 'u') { S.p.tests = [{ code: s.code, c, n: s.qs.length, date: Date.now() }, ...S.p.tests].slice(0, 30); if (sc >= 70) award(1, L(`Lulus ujian ${sc}%`, `Passed a test with ${sc}%`)); }
    else { const u = S.p.units[s.id] || { n: 0, c: 0, best: 0 }; u.n += s.qs.length; u.c += c; if (s.mode === 'l') u.best = Math.max(u.best, sc); S.p.units[s.id] = u; if (sc >= 80) award(sc === 100 ? 1 : 0, L(`Lulus latihan ${sc}%`, `Passed practice with ${sc}%`)); }
    touchStreak(); save(); if (sc >= 80) confetti();
  }
  function viewDone() {
    const s = S.sess, sc = pct(s.c, s.qs.length), test = s.mode === 'u';
    return shell(`<section class="result"><div class="big-score ${sc >= 80 ? 'great' : sc >= 50 ? 'ok' : 'low'}">${sc}%</div><h2>${sc >= 80 ? L('Hebat! 太好了！', 'Excellent! 太好了！') : sc >= 50 ? L('Bagus, teruskan!', 'Good, keep going!') : L('Jangan putus asa. 加油！', 'Keep trying. 加油！')}</h2><p>${L(`${s.c} daripada ${s.qs.length} betul`, `${s.c} out of ${s.qs.length} correct`)} · +${s.c * 10} ⭐</p>
      <div class="actions-row center">${test ? `<button class="btn primary" data-act="copy" data-c="${s.code}">📋 ${L('Salin kod', 'Copy code')} ${s.code}</button><a class="btn" href="#ujian">📝 ${L('Ujian lain', 'Another test')}</a>` : `<button class="btn primary" data-act="again">🔁 ${L('Set baharu', 'New set')}</button><a class="btn" href="#p-${s.id}">📖 ${L('Lihat pelajaran', 'See the lesson')}</a>`}</div></section>
      <h3 class="sec">${L('Semakan jawapan', 'Answer review')}</h3><div class="review">${s.qs.map((q, i) => { const p = s.picks[i], ok = right(q, p); return `<div class="rv ${ok ? 'ok' : 'bad'}"><b>${i + 1}. ${ok ? '✅' : '❌'}</b> ${why(q.type ? { z: q.z } : q)}${ok ? '' : `<p class="fine">${L('Jawapan awak', 'Your answer')}: ${q.type ? esc(p) : chBody(q, p)}</p>`}</div>`; }).join('')}</div>`, test ? 'ujian' : 'utama');
  }
  const viewTests = () => shell(`<h2 class="page-t">📝 ${L('Ujian', 'Tests')}</h2><div class="grid2"><form class="card" id="newtest"><h3>${L('Ujian baharu', 'New test')}</h3><label>${L('Peringkat', 'Stage')}<select id="tst" name="st"><option value="0">${L('Semua peringkat', 'All stages')}</option>${STAGES.map((x) => `<option value="${x.n}">${x.n}: ${L(x.ms, x.en)}</option>`).join('')}</select></label><label>${L('Bilangan soalan', 'Number of questions')}<select id="tn" name="n"><option>10</option><option>20</option></select></label><button class="btn primary big">${L('Mula ujian', 'Start test')}</button></form>
      <form class="card" id="codetest"><h3>${L('Guna kod ujian', 'Use a test code')}</h3><label>${L('Kod daripada guru atau kawan', 'Code from a teacher or friend')}<input id="tcode" name="code" placeholder="M1-10-ABCDE" autocapitalize="characters" autocomplete="off" required></label><button class="btn">${L('Buka ujian', 'Open test')}</button><p class="fine">${L('Kod yang sama memberi soalan yang sama.', 'The same code gives the same questions.')}</p><div class="err" id="cerr" role="alert"></div></form></div>
      ${S.p.tests.length ? `<h3 class="sec">${L('Keputusan lepas', 'Past results')}</h3><div class="card">${S.p.tests.slice(0, 10).map((t) => `<div class="hbar"><span>${esc(t.code)}</span><span class="track"><i style="width:${pct(t.c, t.n)}%;background:var(--pri)"></i></span><b>${pct(t.c, t.n)}%</b></div>`).join('')}</div>` : ''}`, 'ujian');

  // ---------- dictionary ----------
  const LGS = [['ms', 'Bahasa Melayu', 'Malay'], ['en', 'Bahasa Inggeris', 'English'], ['ta', 'Bahasa Tamil', 'Tamil'], ['ar', 'Bahasa Arab', 'Arabic'], ['de', 'Bahasa Jerman', 'German'], ['ja', 'Bahasa Jepun', 'Japanese']];
  const INDEX = Object.values(W).map((w) => { const d = DICT[w.z] || {}; return { w, d, keys: [w.z, w.p, w.ms, w.en, d.ta, d.taR, d.ar, d.arR, d.de, d.ja, d.jaK, d.jaR].filter(Boolean).map((x) => x.normalize('NFD').replace(/[\u0300-\u036f\u064b-\u0652]/g, '').toLowerCase()) }; });
  function search(q) {
    const k = q.trim().normalize('NFD').replace(/[\u0300-\u036f\u064b-\u0652]/g, '').toLowerCase(); if (!k) return INDEX;
    const nk = k.replace(/[\s']/g, ''), rank = (e) => Math.min(...e.keys.map((x) => { const ws = x.split(/[\s,;()]+/); return x === k || ws.includes(k) || x.replace(/[\s']/g, '') === nk ? 0 : ws.some((y) => y.startsWith(k)) || x.replace(/[\s']/g, '').startsWith(nk) ? 1 : k.length > 2 && x.includes(k) ? 2 : 9; }));
    return INDEX.map((e) => [rank(e), e]).filter((x) => x[0] < 9).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
  }
  function dictList() {
    const r = search(S.q), on = S.langs, sp = { ta: 'ta', ar: 'ar', de: 'de', ja: 'ja', en: 'en', ms: 'ms' };
    if (!r.length) return `<div class="card">${L('Tiada dalam kamus kursus ini. Cuba perkataan lain, contohnya “kucing” atau “water”.', 'Not in this course dictionary. Try another word, such as “kucing” or “water”.')}</div>`;
    return `<p class="fine">${L(`${r.length} perkataan`, `${r.length} words`)}</p><div class="dict">${r.slice(0, S.more).map(({ w, d }) => `<article class="dw"><div class="dw-h"><span class="dwp">${w.pic}</span>${hz(w, 'lg')}<span class="dwb">${say(w.z, w.z)}${how(w.z)}</span></div><dl>${LGS.filter(([k]) => on.includes(k) && (k === 'ms' || k === 'en' || d[k])).map(([k, a, b]) => { const t = k === 'ms' || k === 'en' ? w[k] : d[k], ro = d[k + 'R']; return `<div><dt>${L(a, b)}</dt><dd><span lang="${k}" ${k === 'ar' ? 'dir="rtl"' : ''} class="dt-${k}">${t}</span>${k === 'ja' && d.jaK ? ` <span lang="ja" class="kana">${d.jaK}</span>` : ''}${ro ? ` <i>${ro}</i>` : ''}${(d.un || []).includes(k) ? ` <span class="unv" title="${L('Belum disahkan', 'Not confirmed yet')}">?</span>` : ''}${SAY.has(sp[k]) ? `<button class="say sm" data-act="say" data-lang="${sp[k]}" data-z="${esc(t.replace(/\(.*?\)/g, ''))}" aria-label="${L('Dengar', 'Listen')} ${L(a, b)}">🔊</button>` : ''}</dd></div>`; }).join('')}</dl></article>`).join('')}</div>${r.length > S.more ? `<div class="actions-row center"><button class="btn" data-act="more">${L('Tunjuk lagi', 'Show more')}</button></div>` : ''}`;
  }
  const viewDict = () => shell(`<h2 class="page-t">📕 ${L('Kamus', 'Dictionary')}</h2><p class="lead">${L('Cari dalam mana-mana bahasa: aksara, pinyin, Melayu, Inggeris, Tamil, Arab, Jerman atau Jepun.', 'Search in any language: characters, pinyin, Malay, English, Tamil, Arabic, German or Japanese.')}</p>
      <input id="dq" class="dq" type="search" value="${esc(S.q)}" placeholder="${L('Cari: kucing, cat, mao, 猫', 'Search: cat, kucing, mao, 猫')}" aria-label="${L('Cari dalam kamus', 'Search the dictionary')}" autocomplete="off">
      <div class="lgs" role="group" aria-label="${L('Bahasa yang ditunjukkan', 'Languages shown')}">${LGS.map(([k, a, b]) => `<button data-act="lg" data-l="${k}" class="${S.langs.includes(k) ? 'on' : ''}" aria-pressed="${S.langs.includes(k)}">${L(a.replace('Bahasa ', ''), b)}</button>`).join('')}</div>
      <p class="fine"><span class="unv">?</span> ${L('Terjemahan ini belum disahkan dengan kamus terbitan.', 'This translation has not been confirmed in a published dictionary yet.')}</p><div id="dl">${dictList()}</div>
      <p class="fine src">${L('Disemak dengan', 'Checked with')} CC-CEDICT, Wiktionary (CC BY-SA 4.0), JMdict (EDRDG), Unicode CLDR.</p>`, 'kamus');

  // ---------- writing ----------
  let hw = null;
  function viewWrite(id) {
    const l = byId[id], cs = [...l.hz]; if (!cs.includes(S.ch)) S.ch = cs[0];
    const n = STROKES[S.ch].strokes.length;
    return shell(`<div class="crumbs"><a href="#p-${id}">‹ ${L(l.ms, l.en)}</a></div><h2 class="page-t">🖌️ ${L('Tulis aksara', 'Write characters')}</h2><div class="hzpick">${cs.map((c) => `<button data-act="ch" data-c="${c}" lang="zh-Hans" class="${c === S.ch ? 'on' : ''} ${S.p.writes[c] ? 'did' : ''}">${c}</button>`).join('')}</div>
      <div class="writebox"><div id="hw" role="img" aria-label="${L('Kotak menulis', 'Writing box')} ${S.ch}"><svg class="mi" viewBox="0 0 100 100" aria-hidden="true"><path d="M50 0V100M0 50H100M0 0L100 100M100 0L0 100"/></svg></div><div class="wside"><p><b>${n}</b> ${L('garisan', n === 1 ? 'stroke' : 'strokes')}</p><button class="btn" data-act="anim">▶️ ${L('Tunjuk cara', 'Show me')}</button><button class="btn primary" data-act="trace">🖌️ ${L('Saya cuba', 'My turn')}</button>${say(S.ch, S.ch)}<div class="gmsg" id="wm" aria-live="polite">${L('Lihat susunan garisan dahulu, kemudian cuba dengan jari.', 'Watch the stroke order first, then try with your finger.')}</div></div></div>`, 'utama');
  }
  function mountWriter() {
    const el = $('#hw'); if (!el) return; const size = el.clientWidth;
    hw = HanziWriter.create(el, S.ch, { width: size, height: size, padding: size * 0.06, charDataLoader: (c, cb) => cb(STROKES[c]), strokeColor: '#24304f', radicalColor: '#c8102e', outlineColor: '#e2d8c6', drawingColor: '#c8102e', drawingWidth: size / 16, strokeAnimationSpeed: 1.2, delayBetweenStrokes: 250, highlightColor: '#ffb627' });
  }
  function trace() { const c = S.ch, m = $('#wm'); let miss = 0; hw.quiz({ showHintAfterMisses: 2, onMistake: () => { miss++; m.className = 'gmsg bad'; m.textContent = L('Hampir! Ikut garisan yang berkelip.', 'Close! Follow the flashing stroke.'); }, onCorrectStroke: (d) => { SFX.click(); m.className = 'gmsg ok'; m.textContent = L(`Baki ${d.strokesRemaining} garisan`, `${d.strokesRemaining} strokes to go`); }, onComplete: () => { SFX.correct(); if (!S.p.writes[c]) S.p.xp += 10; S.p.writes[c] = (S.p.writes[c] || 0) + 1; touchStreak(); save(); m.className = 'gmsg ok'; m.textContent = miss ? L('Siap! Cuba sekali lagi tanpa silap.', 'Done! Try again with no slips.') : L('Sempurna! 很好！', 'Perfect! 很好！'); const b = [...document.querySelectorAll('.hzpick button')].find((x) => x.dataset.c === c); if (b) b.classList.add('did'); } }); m.className = 'gmsg'; m.textContent = L('Mula menulis dalam kotak.', 'Start writing in the box.'); }

  // ---------- games, album, profile ----------
  const gst = () => get('gst', 1);
  const viewGames = () => shell(`<h2 class="page-t">🎮 ${L('Permainan', 'Games')}</h2><div class="tahun-tabs" role="group">${STAGES.map((s) => `<button class="tt ${gst() === s.n ? 'on' : ''}" data-act="gst" data-n="${s.n}" aria-pressed="${gst() === s.n}">${s.icon} ${L('Peringkat', 'Stage')} ${s.n}</button>`).join('')}</div><section class="units">${GAMES.list.map((g) => { const off = g.voice && !SAY.has(), k = g.nopool ? g.id : g.id + gst(); return `<${off ? 'div' : `a href="#g-${g.id}"`} class="unit gamecard ${off ? 'off' : ''}"><span class="uicon">${g.icon}</span><span class="utitle">${g.name()}</span><span class="umeta">${off ? L('Perlu suara Mandarin pada peranti ini.', 'Needs a Mandarin voice on this device.') : g.desc()}</span><span class="umeta"><b>🏆 ${S.p.games[k] || 0}</b></span></${off ? 'div' : 'a'}>`; }).join('')}</section>`, 'main');
  const viewGame = (g) => shell(`<div class="crumbs"><a href="#main">‹ ${L('Permainan', 'Games')}</a></div><div class="game-title"><h2 class="page-t">${g.icon} ${g.name()}</h2><div class="sndsw"><button data-act="snd" class="${SFX.enabled ? 'on' : ''}" aria-label="${L('Bunyi', 'Sound')}" aria-pressed="${SFX.enabled}">${SFX.enabled ? '🔊' : '🔇'}</button></div></div><div id="gameArea"></div>`, 'main');
  function runGame(g) {
    const ls = pool(gst()).filter((l) => l.id !== 'nada'), area = $('#gameArea');
    g.run(area, { pool: ls.flatMap(wordsOf), sentences: ls.flatMap((l) => l.sents), R, conflict, hz, mean, say: (z) => SAY.speak(z), end(score, detail) {
      const k = g.nopool ? g.id : g.id + gst(), rec = score > (S.p.games[k] || 0); if (rec) S.p.games[k] = score; S.p.xp += score * 2; if (rec && score > 2) award(0, L(`Rekod baharu: ${score}`, `New record: ${score}`)); touchStreak(); save();
      area.insertAdjacentHTML('beforeend', `<div class="gover"><div class="gover-c"><div class="big-score great">${score}</div><h2>${rec ? L('🏆 Rekod baharu!', '🏆 New record!') : L('Tamat! 👏', 'Finished! 👏')}</h2><p>${detail} · +${score * 2} ⭐</p><div class="actions-row center"><button class="btn primary" data-act="replay">🔁 ${L('Main lagi', 'Play again')}</button><a class="btn" href="#main">🎮 ${L('Permainan lain', 'Other games')}</a></div></div></div>`); } });
  }
  const viewAlbum = () => { const m = S.p.stickers, n = STICKERS.list.filter((x) => m[x.id]).length; return shell(`<h2 class="page-t">🐾 ${L('Album pelekat', 'Sticker album')}</h2><p class="lead">${L('Dapatkan pelekat apabila lulus latihan (80%), lulus ujian (70%), membuat rekod permainan atau belajar setiap hari.', 'Win stickers when you pass a practice (80%), pass a test (70%), set a game record or learn every day.')}</p><div class="albumbar"><div class="ab-big">${n}<small>/${STICKERS.list.length}</small></div><div class="ab-track"><i style="width:${pct(n, STICKERS.list.length)}%"></i></div></div><div class="album">${STICKERS.list.map((x) => STICKERS.html(x, { locked: !m[x.id], count: m[x.id] })).join('')}</div>`, 'album'); };
  const viewProfile = () => { const p = S.p, d = Object.values(p.units).filter((u) => u.best >= 70).length; return shell(`<h2 class="page-t">👤 ${esc(p.name)}</h2><div class="kpis">${[['⭐ ' + p.xp, L('Mata', 'Points')], ['🔥 ' + p.streak.count, L('Hari berturut-turut', 'Day streak')], [`${d}/18`, L('Pelajaran lulus', 'Lessons passed')], ['🖌️ ' + Object.keys(p.writes).length, L('Aksara ditulis', 'Characters written')]].map(([a, b]) => `<div class="kpi"><b>${a}</b><span>${b}</span></div>`).join('')}</div>
      <div class="certs">${STAGES.map((s) => { const ls = pool(s.n), k = ls.filter((l) => (p.units[l.id] || {}).best >= 70).length, ok = k === ls.length; return `<div class="certcard ${ok ? 'earned' : ''}"><div class="cc-top"><span class="cc-icon">${ok ? '🎓' : s.icon}</span><div><b>${ok ? L('Tahniah! Sijil', 'Well done! Certificate for') : ''} ${L('Peringkat', 'Stage')} ${s.n}: ${L(s.ms, s.en)}</b><br><small>${ok ? esc(p.name) : L(`${k}/${ls.length} pelajaran dengan skor 70% ke atas`, `${k}/${ls.length} lessons with 70% or more`)}</small></div></div><span class="ubar"><i style="width:${pct(k, ls.length)}%;background:var(--pri)"></i></span></div>`; }).join('')}</div>
      <h3 class="sec">${L('Kemajuan pelajaran', 'Lesson progress')}</h3><div class="card bars">${LS.map((l) => { const b = (p.units[l.id] || {}).best || 0; return `<a class="hbar" href="#p-${l.id}"><span>${l.icon} ${L(l.ms, l.en)}</span><span class="track"><i style="width:${b}%;background:${l.color}"></i></span><b>${b}%</b></a>`; }).join('')}</div>
      <div class="actions-row"><a class="btn" href="#album">🐾 ${L('Album pelekat', 'Sticker album')}</a><button class="btn" data-act="logout">🔄 ${L('Tukar murid', 'Change pupil')}</button></div><p class="fine">${L('Kemajuan disimpan pada peranti ini sahaja. Akaun awan belum disambungkan.', 'Progress is saved on this device only. Cloud accounts are not connected yet.')}</p>`, 'profil'); };

  // ---------- how to say it ----------
  const tipRow = (k, t) => `<div><dt>${k}</dt><dd>${L(t[0], t[1])}</dd></div>`;
  function sylCard(w, i) {
    const y = w.syl[i], c = [...w.z][i], k = toneOf(y), s = P.split(strip(y)), solo = !P.UNSAFE.has(c + y);
    return `<div class="syl"><div class="syl-h">${chars(c, [y], 'lg')}${TONE.svg(k)}</div><dl>${s.ini ? tipRow(s.ini, P.INITIAL[s.ini]) : ''}${tipRow(s.show, P.FINAL[s.fin])}<div><dt class="t${k}">${TONE.name(k)}</dt><dd>${TONE.desc(k)}</dd></div></dl><span class="tbtns">${k ? `<button class="btn sm" data-act="tune" data-n="${k}">🎵 ${L('Lagu nada', 'Tune')}</button>` : ''}${solo && w.syl.length > 1 ? say(c, y) : ''}</span></div>`;
  }
  let opener = null;
  function closeSheet() { const d = $('.sheet'); if (!d) return; d.remove(); REC.reset(); SAY.stop(); if (opener && opener.isConnected) opener.focus({ preventScroll: true }); opener = null; }
  function openSheet(z, from) {
    closeSheet(); opener = from; const w = W[z], d = document.createElement('div'); d.className = 'gover modal sheet'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-label', L('Cara sebut', 'How to say it'));
    d.innerHTML = `<div class="gover-c"><button class="x" data-act="closesheet" aria-label="${L('Tutup', 'Close')}">✕</button>${hz(w, 'xl')}<p class="tr">${w.pic} ${mean(w)}</p>${spokenHtml([[w]])}
      ${SAY.has() ? `<div class="actions-row center"><button class="btn primary" data-act="say" data-z="${z}">🔊 ${L('Dengar', 'Listen')}</button><button class="btn" data-act="slow" data-z="${z}">🐢 ${L('Perlahan', 'Slow')}</button></div>` : novoice()}
      <div class="syls">${w.syl.map((_, i) => sylCard(w, i)).join('')}</div>
      <div class="turn"><b>🗣️ ${L('Giliran awak: sebut kuat-kuat tiga kali.', 'Your turn: say it out loud three times.')}</b>${REC.html()}</div></div>`;
    document.body.append(d); d.querySelector('.x').focus();
  }
  const exFor = (test) => LS.flatMap(wordsOf).filter((w) => w.syl.length < 3).sort((a, b) => a.syl.length - b.syl.length).find((w) => test(P.split(strip(w.syl[0])))) || Object.values(W).find((w) => w.syl.some((y) => test(P.split(strip(y)))));
  function viewSounds() {
    const row = (k, t, w) => `<div class="snd-r"><b class="snd-k">${k}</b><span>${L(t[0], t[1])}</span>${w ? `<button class="snd-w" data-act="how" data-z="${w.z}">${hz(w)}<small>${mean(w)}</small></button>` : ''}</div>`;
    const lab = { zi: 'z c s + i', zhi: 'zh ch sh r + i' };
    return shell(`<div class="crumbs"><a href="#cakap">‹ ${L('Cakap', 'Talk')}</a></div><h2 class="page-t">👄 ${L('Cara sebut', 'How to say it')}</h2><p class="lead">${L('Setiap suku kata Mandarin ada bunyi depan, bunyi belakang dan nada. Ketik contoh untuk melihat cara menyebutnya.', 'Each Mandarin syllable has a first sound, an ending and a tone. Tap an example to see how to say it.')}</p>${novoice()}
      <div class="actions-row"><a class="btn" href="#p-nada">🎵 ${L('Belajar empat nada', 'Learn the four tones')}</a></div>
      <h3 class="sec">${L('Pasangan yang mengelirukan', 'Sounds that are easy to mix up')}</h3><div class="pairs">${P.PAIRS.map(([a, b, n]) => `<div class="pair"><small>${n}</small><button data-act="how" data-z="${a}">${hz(W[a], 'lg')}</button><button data-act="how" data-z="${b}">${hz(W[b], 'lg')}</button></div>`).join('')}</div>
      <h3 class="sec">${L('Bunyi depan', 'First sounds')}</h3><div class="card sndlist">${Object.entries(P.INITIAL).map(([k, t]) => row(k, t, exFor((s) => s.ini === k))).join('')}</div>
      <h3 class="sec">${L('Bunyi belakang', 'Endings')}</h3><div class="card sndlist">${Object.entries(P.FINAL).map(([k, t]) => row(lab[k] || k, t, exFor((s) => s.fin === k))).join('')}</div>
      <p class="fine">${L('Perbandingan ini panduan kasar untuk pemula. Telinga ialah guru terbaik: dengar suara sebenar dan tiru.', 'These comparisons are a rough guide for beginners. Your ears are the best teacher: listen to a real voice and copy it.')}</p>`, 'cakap');
  }

  // ---------- conversations to act out ----------
  const role = (t, r) => (t.a ? L(...(r === 'A' ? t.a : t.b)) : L('Pelakon ', 'Speaker ') + r);
  const viewTalkHub = () => { const card = (t) => `<a class="unit" href="#c-${t.id}" style="--uc:${t.lesson ? t.lesson.color : 'var(--pri)'}"><span class="uicon">${t.icon}</span><span class="utitle">${L(t.ms, t.en)}</span><span class="umeta">${(S.p.talks || {})[t.id] ? '✅ ' + L('Sudah dilakonkan', 'Acted out') : L(`${t.lines.length} ayat`, `${t.lines.length} lines`)}</span></a>`;
    return shell(`<h2 class="page-t">🗣️ ${L('Jom bercakap', "Let's talk")}</h2><a class="sayban" href="#sebutan"><span>👄</span><div><b>${L('Cara sebut setiap bunyi', 'How to say every sound')}</b><small>${L('Bunyi depan, bunyi belakang dan pasangan yang mengelirukan', 'First sounds, endings and sounds that are easy to mix up')}</small></div></a>${novoice()}
      <h3 class="sec">${L('Situasi harian', 'Everyday situations')}</h3><section class="units three">${TK.filter((t) => !t.lesson).map(card).join('')}</section><h3 class="sec">${L('Perbualan daripada pelajaran', 'Conversations from the lessons')}</h3><section class="units three">${TK.filter((t) => t.lesson).map(card).join('')}</section>`, 'cakap'); };
  function viewTalk(id) {
    const t = TK.find((x) => x.id === id), s = S.talk && S.talk.id === id ? S.talk : null, head = `<div class="crumbs"><a href="#cakap">‹ ${L('Cakap', 'Talk')}</a></div><h2 class="page-t">${t.icon} ${L(t.ms, t.en)}</h2>`;
    if (!s) return shell(`${head}${novoice()}<div class="card pickrole"><h3>${L('Pilih cara berlatih', 'Choose how to practise')}</h3><button class="btn big" data-act="talk" data-m="R" data-id="${id}">👂 ${L('Dengar dan ulang setiap ayat', 'Listen and repeat every line')}</button>${['A', 'B'].map((r) => `<button class="btn big primary" data-act="talk" data-m="${r}" data-id="${id}">🎭 ${L('Saya jadi', 'I play')} ${esc(role(t, r))}</button>`).join('')}<label class="check"><input type="checkbox" id="hideme" ${S.hide ? 'checked' : ''}> ${L('Cabaran: sembunyikan ayat saya', 'Challenge: hide my lines')}</label><p class="fine">${L('Boleh juga berlatih berdua: seorang jadi A, seorang jadi B.', 'You can also practise in pairs: one plays A, the other plays B.')}</p></div>
      <div class="dlg">${t.lines.map((l) => `<div class="${l.who.toLowerCase()}"><small class="who">${esc(role(t, l.who))}</small>${sent(l)}<p class="tr">${l.mean()}</p></div>`).join('')}</div>`, 'cakap');
    if (s.i >= t.lines.length) return shell(`${head}<section class="result"><div class="bigpic">🎭</div><h2>${L('Syabas, perbualan tamat! 说得好！', 'Well done, you finished! 说得好！')}</h2><p>+15 ⭐</p><div class="actions-row center">${s.m === 'R' ? '' : `<button class="btn primary" data-act="talk" data-m="${s.m === 'A' ? 'B' : 'A'}" data-id="${id}">🔄 ${L('Tukar watak', 'Swap roles')}</button>`}<button class="btn" data-act="talkreset">🔁 ${L('Lakonkan lagi', 'Act it out again')}</button><a class="btn" href="#cakap">🗣️ ${L('Perbualan lain', 'Other conversations')}</a></div></section>`, 'cakap');
    const l = t.lines[s.i], mine = s.m === 'R' || s.m === l.who, hidden = mine && s.hide && s.m !== 'R' && !s.show;
    return shell(`${head}<div class="progress"><i style="width:${(s.i / t.lines.length) * 100}%"></i></div><div class="dlg past">${t.lines.slice(0, s.i).map((x) => `<div class="${x.who.toLowerCase()}"><small class="who">${esc(role(t, x.who))}</small>${sent(x)}<p class="tr">${x.mean()}</p></div>`).join('')}</div>
      <div class="qcard nowline ${mine ? 'mine' : ''}"><div class="qmeta"><span class="tag">${mine ? (s.m === 'R' ? '👂 ' + L('Dengar, kemudian ulang', 'Listen, then repeat') : '🗣️ ' + L('Giliran awak!', 'Your turn!')) : '👂 ' + L('Dengar', 'Listen')}</span><span>${esc(role(t, l.who))} · ${s.i + 1} / ${t.lines.length}</span></div>
        ${hidden ? `<p class="bigword">${l.mean()}</p><button class="btn" data-act="talkshow">👀 ${L('Tunjuk ayat', 'Show the line')}</button>` : `<div class="ask">${sent(l)}</div><p class="tr">${l.mean()}</p>${spokenHtml(clauses(l))}${SAY.has() ? `<div class="actions-row"><button class="btn sm2" data-act="say" data-z="${l.plain}">🔊 ${L('Dengar', 'Listen')}</button><button class="btn sm2" data-act="slow" data-z="${l.plain}">🐢 ${L('Perlahan', 'Slow')}</button></div>` : mine ? '' : `<p class="fine">${L('Minta kawan atau ibu bapa membaca ayat ini.', 'Ask a friend or parent to read this line.')}</p>`}`}
        ${mine ? REC.html() : ''}</div>
      <div class="actions-row between"><button class="btn" data-act="talkreset">✕ ${L('Berhenti', 'Stop')}</button><button class="btn primary big" data-act="talknext">${mine ? L('Sudah sebut', 'I said it') : L('Seterusnya', 'Next')} ›</button></div>`, 'cakap');
  }
  /* Read the new line aloud, except when it is the child's own turn in a role. */
  function cue() { const s = S.talk, t = s && TK.find((x) => x.id === s.id), l = t && t.lines[s.i]; const el = $('.nowline'); if (el) el.scrollIntoView({ block: 'center' }); if (l && (s.m === 'R' || s.m !== l.who)) SAY.speak(l.plain); }
  function talkAct(a, b) {
    const s = S.talk;
    if (a === 'slow') sayW(b.dataset.z, 0.45); else if (a === 'how') { openSheet(b.dataset.z, b); sayW(b.dataset.z); } else if (a === 'closesheet') closeSheet();
    else if (a === 'recstart') REC.start(); else if (a === 'recstop') REC.stop(); else if (a === 'recplay') REC.play();
    else if (a === 'talk') { const h = $('#hideme'); if (h) S.hide = h.checked; S.talk = { id: b.dataset.id, m: b.dataset.m, i: 0, hide: !!S.hide, show: false }; render(); cue(); }
    else if (a === 'talkshow') { s.show = true; render(true); } else if (a === 'talkreset') { S.talk = null; render(); }
    else if (a === 'talknext') { s.i++; s.show = false; if (s.i === TK.find((x) => x.id === s.id).lines.length) { S.p.talks = S.p.talks || {}; S.p.talks[s.id] = (S.p.talks[s.id] || 0) + 1; S.p.xp += 15; touchStreak(); save(); SFX.win(); } render(); cue(); }
    else return false;
    return true;
  }
  document.addEventListener('keydown', (e) => {
    const d = $('.sheet'); if (!d) return; if (e.key === 'Escape') { closeSheet(); return; }
    if (e.key === 'Tab') { const f = [...d.querySelectorAll('button')], i = f.indexOf(document.activeElement); if (e.shiftKey ? i <= 0 : i === f.length - 1) { e.preventDefault(); f[e.shiftKey ? f.length - 1 : 0].focus(); } }
  });
  window.onVoiceBusy = () => toast(L('Suara sedang sibuk. Cuba lagi sebentar.', 'The voice is busy. Try again in a moment.'));

  // ---------- router ----------
  const sessKey = (h) => (S.sess ? (S.sess.mode === 'u' ? 'soalan' : `${S.sess.mode}-${S.sess.id}`) === h : false);
  function render(keep) {
    const y = window.scrollY, app = $('#app'); GAMES.stop(); hw = null; if (!keep) { REC.reset(); SAY.stop(); closeSheet(); } document.body.classList.toggle('nopy', !showPy);
    if (S.talk && location.hash !== '#c-' + S.talk.id) S.talk = null;
    if (!S.p) { app.innerHTML = viewLogin(); return; }
    let h = location.hash.slice(1) || 'utama'; const m = h.match(/^([pltwgc])-([a-z]+)$/), k = m && m[1], id = m && m[2], game = k === 'g' && GAMES.list.find((g) => g.id === id && !(g.voice && !SAY.has()));
    let html;
    if (game) html = viewGame(game);
    else if (k === 'c' && TK.some((t) => t.id === id)) html = viewTalk(id);
    else if (m && byId[id] && k === 'p') html = viewLesson(id);
    else if (m && byId[id] && k === 'w') html = viewWrite(id);
    else if (k !== 'c' && m && byId[id]) { if (!sessKey(h)) startPractice(id, k === 't'); html = viewSession(); } else if (h === 'soalan' && sessKey(h)) html = viewSession();
    else html = ({ kamus: viewDict, main: viewGames, ujian: viewTests, soalan: viewTests, album: viewAlbum, cakap: viewTalkHub, sebutan: viewSounds, profil: viewProfile }[h] || viewHome)();
    app.innerHTML = html;
    if (game) runGame(game); else if (k === 'w') mountWriter();
    window.scrollTo(0, keep ? y : 0);
    const s = S.sess, q = s && !s.done && sessKey(h) && s.qs[s.i];
    if (q && s.picks[s.i] === undefined) { if (q.t === 'lz' && !keep) SAY.speak(q.z); if (q.type) $('#ans').focus({ preventScroll: true }); }
  }
  const go = (h) => { if (location.hash === '#' + h) render(); else location.hash = h; };

  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-act]'); if (!b) return; const a = b.dataset.act, s = S.sess;
    if (talkAct(a, b)) return;
    if (a === 'lang') { closeSheet(); setLang(b.dataset.l); render(true); } else if (a === 'py') { showPy = !showPy; set('py', showPy); document.body.classList.toggle('nopy', !showPy); b.classList.toggle('on', showPy); b.setAttribute('aria-pressed', showPy); }
    else if (a === 'atab') { S.tab = b.dataset.t; render(true); } else if (a === 'switch') { S.p = get('p_' + b.dataset.id, null); set('cur', b.dataset.id); render(); } else if (a === 'logout') { S.p = null; S.sess = null; set('cur', null); S.tab = 'tetamu'; render(); }
    else if (a === 'say') { const lg = b.dataset.lang || 'zh'; if (lg === 'zh') sayW(b.dataset.z); else SAY.speak(b.dataset.z, lg, 0.85); } else if (a === 'sayw') { sayW(b.dataset.z); b.classList.add('hit'); setTimeout(() => b.classList.remove('hit'), 300); }
    else if (a === 'gloss') { const w = W[b.dataset.z]; sayW(w.z); toast(`<span class="gl"><b lang="zh-Hans">${w.z}</b> <i>${w.p}</i><br>${mean(w)}</span>`); } else if (a === 'tune') TUNE(+b.dataset.n);
    else if (a === 'pick') { const q = s.qs[s.i]; s.picks[s.i] = q.ch[+b.dataset.i]; if (s.mode !== 'u') SFX[right(q, s.picks[s.i]) ? 'correct' : 'wrong'](); render(true); }
    else if (a === 'next') { if (s.i + 1 < s.qs.length) s.i++; else finishSession(); render(); } else if (a === 'prev') { s.i--; render(); } else if (a === 'again') { startPractice(s.id, s.mode === 't'); render(); }
    else if (a === 'copy') { const c = b.dataset.c; Promise.resolve().then(() => navigator.clipboard.writeText(c)).then(() => toast(L('Kod disalin.', 'Code copied.'))).catch(() => toast(L('Tidak dapat menyalin. Kod: ', 'Could not copy. Code: ') + c)); }
    else if (a === 'lg') { const l = b.dataset.l; S.langs = S.langs.includes(l) ? S.langs.filter((x) => x !== l) : [...S.langs, l]; set('langs', S.langs); render(true); } else if (a === 'more') { S.more += 40; $('#dl').innerHTML = dictList(); }
    else if (a === 'ch') { S.ch = b.dataset.c; render(true); } else if (a === 'anim') { hw.cancelQuiz(); hw.showOutline(); hw.animateCharacter(); } else if (a === 'trace') trace();
    else if (a === 'gst') { set('gst', +b.dataset.n); render(true); } else if (a === 'replay') render(); else if (a === 'snd') { SFX.enabled = !SFX.enabled; b.textContent = SFX.enabled ? '🔊' : '🔇'; b.classList.toggle('on', SFX.enabled); b.setAttribute('aria-pressed', SFX.enabled); }
    else if (a === 'stk') { const x = STICKERS.byId[b.dataset.id]; if (!SAY.speak(x.z)) SFX.animal(x.snd); b.classList.add('wiggle'); setTimeout(() => b.classList.remove('wiggle'), 700); }
    else if (a === 'closereveal') { b.closest('.modal').remove(); queue.shift(); if (queue.length) setTimeout(reveal, 250); }
  });
  document.addEventListener('input', (e) => { if (e.target.id === 'dq') { S.q = e.target.value; S.more = 40; $('#dl').innerHTML = dictList(); } if (e.target.id === 'gname') S.gname = e.target.value; });
  document.addEventListener('submit', (e) => {
    e.preventDefault(); const f = e.target;
    if (f.id === 'guest') { const n = f.elements.name.value.trim(); if (!n) return; S.p = newProfile(n); S.gname = ''; save(); go('utama'); }
    else if (f.id === 'typed') { const v = f.elements.ans.value.trim(); if (!v) return; const s = S.sess; s.picks[s.i] = v; SFX[right(s.qs[s.i], v) ? 'correct' : 'wrong'](); render(true); $('[data-act=next]').focus({ preventScroll: true }); }
    else if (f.id === 'newtest') { const a = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; startTest(`M${f.elements.st.value}-${f.elements.n.value}-${Array.from({ length: 5 }, () => a[Math.floor(Math.random() * a.length)]).join('')}`); go('soalan'); }
    else if (f.id === 'codetest') { if (startTest(f.elements.code.value)) go('soalan'); else $('#cerr').textContent = L('Kod tidak sah. Contoh: M1-10-ABCDE', 'That code is not valid. Example: M1-10-ABCDE'); }
  });
  window.addEventListener('hashchange', () => render());
  let hadVoice = SAY.has(); window.onVoices = () => { if (SAY.has() !== hadVoice) { hadVoice = SAY.has(); if (!/^#g-/.test(location.hash)) render(true); } };

  // ---------- start (keeps an open exercise when the page updates itself) ----------
  S.langs = get('langs', LGS.map((x) => x[0]));
  const start = (d) => { const c = get('cur', null); S.p = c && get('p_' + c, null); if (d) { S.sess = d.sess || null; S.q = d.q || ''; S.talk = d.talk || null; S.gname = d.gname || ''; } render(); };
  const hot = window.claude && window.claude.hot;
  if (hot && hot.snapshot) hot.snapshot(() => ({ sess: S.sess, talk: S.talk, q: S.q, gname: S.gname }));
  if (hot && hot.ready) hot.ready(start); else start(hot && hot.data);
  if (!window.claude && 'serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
  window.MDR = { S, TK, spoken, clauses, makeSet, SENT, right, search, conflict, wordsOf };
})();
