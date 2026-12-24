/* AkaunMagik – penghala, profil tetamu, latihan, kertas, kamus dan laporan.
   Penghala guna nama ringkas pada hash: #utama, #bab-4-2, #latih-4-2, #fmt-lejar, #spm, #kamus … */
(function () {
  'use strict';
  const { L, tx, esc, fmt, rng, newSeed, bab, drills, sheet, soalan, makmal, main } = window.AM;
  const $ = (s, e = document) => e.querySelector(s), app = $('#app');
  const BAB = Object.values(bab), byForm = (f) => BAB.filter((b) => b.f === f), drill = (id) => drills.find((d) => d.id === id), dOf = (b) => drills.filter((d) => d.bab === b);
  const pct = (c, n) => (n ? Math.round(c / n * 100) : 0), LET = 'ABCD';
  const go = (h) => { if (location.hash === '#' + h) render(); else location.hash = h; };

  /* ---------- storan ---------- */
  const DB = {
    get(k, d) { try { const v = JSON.parse(localStorage.getItem('am_' + k)); return v == null ? d : v; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('am_' + k, JSON.stringify(v)); } catch (e) { if (!DB.warn) { DB.warn = 1; toast(L('Storan peranti disekat, jadi kemajuan tidak disimpan.', 'Device storage is blocked, so progress is not saved.')); } } },
    del(k) { try { localStorage.removeItem('am_' + k); } catch (e) { /* */ } },
  };
  const S = { p: null, tab: 'tetamu', q: null, d: null, paper: null, stop: null, tick: null };
  const people = () => DB.get('list', []);
  const save = () => { S.p.at = Date.now(); DB.set('p_' + S.p.id, S.p); };
  const load = (id) => { S.p = DB.get('p_' + id, null); if (S.p) DB.set('cur', id); return S.p; };
  const today = (off = 0) => { const d = new Date(); d.setDate(d.getDate() - off); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
  const level = (xp) => Math.floor(Math.sqrt(xp / 60)) + 1;
  function gain(xp) { const p = S.p; p.xp += xp; if (p.last !== today()) { p.streak = p.last === today(1) ? p.streak + 1 : 1; p.last = today(); } save(); const e = $('#xp'); if (e) e.textContent = p.xp; }
  const chp = (id) => S.p.ch[id] || (S.p.ch[id] = { n: 0, c: 0, best: 0 });
  /** kemajuan bab: purata skor objektif terbaik dan latihan format terbaik */
  const prog = (id) => { const ds = dOf(id), a = [S.p.ch[id] ? S.p.ch[id].best : 0, ...ds.map((d) => S.p.dr[d.id] || 0)]; return Math.round(a.reduce((x, y) => x + y, 0) / a.length); };
  function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('show'); clearTimeout(t.h); t.h = setTimeout(() => t.classList.remove('show'), 2800); }
  function ask(msg, yes) { return new Promise((res) => { const d = document.createElement('dialog'); d.innerHTML = `<p>${msg}</p><div class="actions"><button class="btn primary" value="1">${yes}</button><button class="btn" value="">${L('Batal', 'Cancel')}</button></div>`; document.body.append(d); d.onclick = (e) => { if (e.target.value != null && e.target.matches('button')) d.close(e.target.value); }; d.onclose = () => { d.remove(); res(d.returnValue === '1'); }; d.showModal(); }); }

  /* ---------- rangka ---------- */
  const NAV = [['utama', '🏠', 'Utama|Home'], ['format', '📒', 'Format|Formats'], ['spm', '🎓', 'SPM|SPM'], ['kamus', '🌐', 'Kamus|Dictionary'], ['makmal', '🧪', 'Makmal|Labs'], ['main', '🎮', 'Main|Games'], ['laporan', '📈', 'Laporan|Report'], ['profil', '👤', 'Profil|Profile']];
  const lang = () => `<div class="langsw" role="group" aria-label="Bahasa / Language">${['ms', 'en'].map((l) => `<button data-act="lang" data-l="${l}" class="${window.AM.lang() === l ? 'on' : ''}" aria-pressed="${window.AM.lang() === l}">${l === 'ms' ? 'BM' : 'EN'}</button>`).join('')}</div>`;
  const logo = `<svg class="logo" viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="11" fill="#0a7f86"/><path d="M9 13h22M20 13v18" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/><path d="M11 20h5M24 20h5M11 25h5M24 25h5" stroke="#ffd84d" stroke-width="2.4" stroke-linecap="round"/></svg>`;
  const shell = (h, on) => `<header class="top"><a class="brand" href="#utama">${logo}<span>AkaunMagik</span></a><nav class="nav" aria-label="${L('Menu utama', 'Main menu')}">${NAV.map(([k, i, n]) => `<a href="#${k}" class="${on === k ? 'on' : ''}" ${on === k ? 'aria-current="page"' : ''}><i>${i}</i><span>${tx(n)}</span></a>`).join('')}</nav><div class="stats">${lang()}<span class="pill" title="XP">⭐ <span id="xp">${S.p.xp}</span></span><span class="pill" title="${L('Hari berturut-turut', 'Day streak')}">🔥 ${S.p.streak}</span></div></header><main class="wrap">${h}</main>`;
  const crumb = (...a) => `<nav class="crumbs">${a.map(([h, t], i) => (h ? `<a href="#${h}">${t}</a>` : `<span>${t}</span>`) + (i < a.length - 1 ? ' › ' : '')).join('')}</nav>`;
  const T = (f) => L(`Tingkatan ${f}`, `Form ${f}`);
  const bn = (b) => `${L('Bab', 'Chapter')} ${b.no}`;

  /* ---------- log masuk ---------- */
  function vLogin() {
    const t = S.tab, off = `<p class="notice">${L('Log masuk awan <b>belum disambungkan</b>, jadi borang ini belum berfungsi. Guna <b>Tetamu</b> buat masa ini.', 'Cloud login is <b>not connected yet</b>, so this form does not work. Use <b>Guest</b> for now.')}</p>`;
    const fake = (up) => `${off}<form><fieldset disabled>${up ? `<label>${L('Nama', 'Name')}<input id="un" autocomplete="off"></label>` : ''}<label>${L('E-mel', 'Email')}<input id="ue" type="email" autocomplete="off"></label><label>${L('Kata laluan', 'Password')}<input id="up" type="password" autocomplete="off"></label><button class="btn primary big">${up ? L('Daftar', 'Sign up') : L('Log Masuk', 'Log in')}</button></fieldset></form>`;
    const known = people().map((id) => DB.get('p_' + id, null)).filter(Boolean);
    return `<div class="login"><section class="hero"><div class="brand">${logo}<span>AkaunMagik</span></div><h1>${L('Belajar akaun dengan menulis akaun', 'Learn accounts by writing accounts')}</h1><p>${L('Prinsip Perakaunan KSSM Tingkatan 4 dan 5. Isi jurnal, lejar dan penyata; setiap angka disemak terus.', 'KSSM Principles of Accounting, Form 4 and 5. Fill in journals, ledgers and statements, with every figure checked at once.')}</p>${demoT()}</section>
      <section class="logcard"><div class="row">${lang()}</div><div class="tabs" role="tablist">${[['masuk', 'Log Masuk|Log in'], ['daftar', 'Daftar|Sign up'], ['tetamu', 'Tetamu|Guest']].map(([k, n]) => `<button role="tab" aria-selected="${t === k}" class="${t === k ? 'on' : ''}" data-act="tab" data-t="${k}">${tx(n)}</button>`).join('')}</div>
      ${t === 'tetamu' ? `<form id="guest"><label>${L('Nama kamu', 'Your name')}<input id="gname" name="n" required maxlength="40" autocomplete="off"></label><fieldset class="pick"><legend>${L('Tingkatan', 'Form')}</legend>${[4, 5].map((f) => `<label><input type="radio" name="f" id="gf${f}" value="${f}" ${f === 4 ? 'checked' : ''}><span>${T(f)}</span></label>`).join('')}</fieldset><button class="btn primary big">${L('Mula belajar', 'Start learning')}</button><p class="fine">${L('Kemajuan disimpan pada peranti ini sahaja.', 'Progress is saved on this device only.')}</p></form>${known.length ? `<div class="known"><p class="fine">${L('Sambung sebagai', 'Continue as')}</p>${known.map((p) => `<button class="chip" data-act="as" data-id="${p.id}">${esc(p.name)} · T${p.form}</button>`).join('')}</div>` : ''}` : fake(t === 'daftar')}</section></div>`;
  }
  /** akaun T contoh yang seimbang, sebagai gambar halaman utama */
  const demoT = () => `<div class="demo" aria-hidden="true"><div class="cap">${L('Akaun Bank', 'Bank Account')}</div><div class="dt"><div><p><span>${L('Modal', 'Capital')}</span><b>20 000</b></p><p><span>${L('Jualan', 'Sales')}</span><b>8 400</b></p><p class="gap"></p><p class="tt"><span></span><b>28 400</b></p></div><div><p><span>${L('Belian', 'Purchases')}</span><b>5 200</b></p><p><span>${L('Sewa', 'Rent')}</span><b>1 500</b></p><p class="hb"><span>${L('Baki h/b', 'Balance c/d')}</span><b>21 700</b></p><p class="tt"><span></span><b>28 400</b></p></div></div></div>`;

  /* ---------- utama dan bab ---------- */
  function vHome(f) {
    const p = S.p, h = new Date().getHours(), hi = h < 12 ? L('Selamat pagi', 'Good morning') : h < 19 ? L('Selamat petang', 'Good afternoon') : L('Selamat malam', 'Good evening'), cs = byForm(f);
    const dr = DB.get('draft', null), dd = dr && drill(dr.id), next = cs.find((b) => prog(b.id) < 60) || cs[0];
    return shell(`<section class="hello"><div><h1>${hi}, ${esc(p.name)}</h1><p>${L('Tahap', 'Level')} ${level(p.xp)} · ${L(`${BAB.filter((b) => prog(b.id) >= 60).length} daripada 16 bab melepasi 60%`, `${BAB.filter((b) => prog(b.id) >= 60).length} of 16 chapters above 60%`)}</p><div class="actions">${dd && p.id === dr.p ? `<a class="btn sun" href="#fmt-${dd.id}">${L('Sambung', 'Continue')}: ${tx(dd.t)}</a>` : `<a class="btn sun" href="#bab-${next.id}">${L('Mula', 'Start')}: ${tx(next.t)}</a>`}<a class="btn glass" href="#spm">${L('Kertas gaya SPM', 'SPM-style papers')}</a><a class="btn glass" href="#latih-kbat">${L('Cabaran KBAT', 'HOTS challenge')}</a></div></div>${demoT()}</section>
      <div class="tabs big" role="tablist">${[4, 5].map((x) => `<a role="tab" aria-selected="${x === f}" class="${x === f ? 'on' : ''}" href="#t${x}">${T(x)}</a>`).join('')}</div>
      <section class="units">${cs.map((b) => { const g = prog(b.id); return `<a class="unit" href="#bab-${b.id}" style="--c:${b.c}"><span class="ui">${b.i}</span><span class="un">${bn(b)}</span><b>${tx(b.t)}</b><span class="bar"><i style="width:${g}%"></i></span><span class="fine">${g ? `${g}%` : L('Belum dicuba', 'Not tried yet')} · ${L(`${dOf(b.id).length} latihan format`, `${dOf(b.id).length} format drills`)}</span></a>`; }).join('')}</section>`, 'utama');
  }
  const drillCard = (d) => { const s = S.p.dr[d.id]; return `<a class="drill" href="#fmt-${d.id}"><b>${tx(d.t)}</b><span>${tx(d.d)}</span><em class="${s >= 80 ? 'hi' : ''}">${s != null ? L(`Terbaik ${s}%`, `Best ${s}%`) : L('Baharu', 'New')}</em></a>`; };
  function vBab(id) {
    const b = bab[id]; if (!b) return vHome(S.p.form); const ds = dOf(id), all = BAB, i = all.indexOf(b), c = S.p.ch[id];
    return shell(`${crumb([`t${b.f}`, T(b.f)], ['', bn(b)])}<section class="uh" style="--c:${b.c}"><span class="ui">${b.i}</span><div><h1>${tx(b.t)}</h1><p>${c && c.n ? L(`${c.n} soalan dijawab, ${pct(c.c, c.n)}% betul`, `${c.n} questions answered, ${pct(c.c, c.n)}% correct`) : L('Baca nota, kemudian cuba latihan.', 'Read the notes, then try the practice.')}</p></div><a class="btn primary" href="#latih-${id}">${L('Latihan objektif', 'Objective practice')}</a></section>
      ${PELBAGAI.video(id)}<div class="cols"><article class="notes">${b.n.map(([t, a]) => `<h2>${tx(t)}</h2>${a.map((x) => { const s = tx(x); return /^<(table|span class="fx")/.test(s) ? s : `<p>${s}</p>`; }).join('')}`).join('')}</article>
      <aside>${ds.length ? `<h2>${L('Latihan format', 'Format drills')}</h2><div class="drills">${ds.map(drillCard).join('')}</div>` : ''}<h2>${L('Istilah penting', 'Key terms')}</h2><dl>${b.T.map(([t, d]) => `<div><dt>${tx(t)}</dt><dd>${tx(d)}</dd></div>`).join('')}</dl><div class="warn"><h2>${L('Kesilapan lazim', 'Common mistakes')}</h2><ul>${b.x.map((x) => `<li>${tx(x)}</li>`).join('')}</ul></div></aside></div>
      ${PELBAGAI.nota(id)}
      <div class="actions between">${all[i - 1] ? `<a class="btn" href="#bab-${all[i - 1].id}">‹ ${tx(all[i - 1].t)}</a>` : '<span></span>'}${all[i + 1] ? `<a class="btn" href="#bab-${all[i + 1].id}">${tx(all[i + 1].t)} ›</a>` : ''}</div>`, 'utama');
  }

  /* ---------- latihan objektif ---------- */
  const qBody = (q) => `<div class="qmeta"><span class="tag" style="--c:${bab[q.bab].c}">T${bab[q.bab].f} ${bn(bab[q.bab])}</span>${q.k ? `<span class="tag kb">${L('KBAT', 'HOTS')}</span>` : ''}</div><p class="qt">${tx(q.q)}</p>`;
  function vLatih(id) {
    const kb = id === 'kbat'; if (!kb && !bab[id]) return vHome(S.p.form);
    if (!S.q || S.q.id !== id) { const seed = newSeed(); S.q = { id, seed, i: 0, c: 0, pick: null, list: soalan.set(kb ? BAB.map((b) => b.id) : [id], 10, seed, { kbat: kb }) }; }
    const s = S.q, back = kb ? crumb(['utama', L('Utama', 'Home')], ['', L('Cabaran KBAT', 'HOTS challenge')]) : crumb([`t${bab[id].f}`, T(bab[id].f)], [`bab-${id}`, tx(bab[id].t)], ['', L('Latihan', 'Practice')]);
    if (s.i >= s.list.length) return shell(`${back}<section class="done"><p>${L('Skor', 'Score')}</p><h1>${s.c}/${s.list.length}</h1><p>${s.c >= 8 ? L('Bagus sekali! Cuba latihan format pula.', 'Well done! Now try a format drill.') : L('Semak nota, kemudian cuba set baharu.', 'Check the notes, then try a new set.')}</p><div class="actions center"><button class="btn primary" data-act="qnew">${L('Set baharu', 'New set')}</button>${kb ? '' : `<a class="btn" href="#bab-${id}">${L('Kembali ke bab', 'Back to the chapter')}</a>`}</div></section>`, 'utama');
    const q = s.list[s.i], dn = s.pick != null;
    return shell(`${back}<div class="bar top"><i style="width:${s.i / s.list.length * 100}%"></i></div><section class="qc">${qBody(q)}<div class="opts">${q.o.map((o, i) => `<button class="opt ${dn ? (i === q.a ? 'right' : i === s.pick ? 'wrong' : 'dim') : ''}" data-act="pick" data-i="${i}" ${dn ? 'disabled' : ''}><i>${LET[i]}</i><span>${tx(o)}</span></button>`).join('')}</div>${dn ? `<div class="fb ${s.pick === q.a ? 'ok' : 'no'}" role="status"><b>${s.pick === q.a ? L('Betul!', 'Correct!') : L(`Jawapan betul: ${LET[q.a]}`, `Correct answer: ${LET[q.a]}`)}</b><p>${tx(q.w)}</p></div><button class="btn primary" data-act="qnext" id="qnext">${L('Seterusnya', 'Next')}</button>` : ''}</section><p class="fine">${L(`Soalan ${s.i + 1} daripada ${s.list.length}`, `Question ${s.i + 1} of ${s.list.length}`)}</p>`, 'utama');
  }

  /* ---------- latihan format ---------- */
  function vFormat() {
    return shell(`<h1>${L('Latihan format', 'Format drills')}</h1><p class="lead">${L('Isi jurnal, lejar dan penyata mengikut format sekolah. Angka berubah setiap kali, dan semua akaun dikira supaya seimbang.', 'Fill in journals, ledgers and statements in the school format. The figures change every time, and every account is computed to balance.')}</p>${BAB.filter((b) => dOf(b.id).length).map((b) => `<h2 class="gh">${T(b.f)}, ${bn(b)}: ${tx(b.t)}</h2><div class="drills g">${dOf(b.id).map(drillCard).join('')}</div>`).join('')}`, 'format');
  }
  const mk = (d, seed, lv, gen) => sheet.build((gen || d.gen)(rng(d.id + seed)), lv);
  function openDrill(id, fresh) {
    const d = drill(id), old = DB.get('d_' + id, null), keep = !fresh && old && old.p === S.p.id;
    S.d = keep ? { ...old, id } : { id, p: S.p.id, seed: newSeed(), lv: (old && old.lv) || 1, ans: {}, res: null, show: false, paid: false };
    S.d.b = mk(d, S.d.seed, S.d.lv); return S.d;
  }
  const keepDrill = () => { const { b, ...x } = S.d; DB.set('d_' + x.id, x); DB.set('draft', { id: x.id, p: S.p.id }); };
  function whyList(b, res) { const seen = new Set(), out = []; b.cells.forEach((c) => { if (c.w && res[c.id] === false) { const s = tx(c.w); if (!seen.has(s)) { seen.add(s); out.push(`<li>${s}</li>`); } } }); return out.slice(0, 6).join(''); }
  function vDrill(id) {
    const d = drill(id); if (!d) return vFormat(); if (!S.d || S.d.id !== id || S.d.p !== S.p.id) openDrill(id); S.d.b = mk(d, S.d.seed, S.d.lv);
    const s = S.d, b = bab[d.bab], r = s.res ? sheet.check(s.b, s.ans) : null, st = { ans: s.ans, res: r && r.res, show: s.show };
    return shell(`${crumb(['format', L('Latihan format', 'Format drills')], [`bab-${b.id}`, `T${b.f} ${bn(b)}`], ['', tx(d.t)])}<div class="dh"><h1>${tx(d.t)}</h1><div class="tabs" role="group" aria-label="${L('Tahap', 'Level')}">${[1, 2].map((l) => `<button data-act="lv" data-l="${l}" class="${s.lv === l ? 'on' : ''}" aria-pressed="${s.lv === l}">${l === 1 ? L('Berpandu', 'Guided') : L('Penuh', 'Full')}</button>`).join('')}</div></div>
      <div class="work"><section class="soal"><h2>${L('Soalan', 'Question')} <small>${s.seed}</small></h2>${s.b.spec.info}<details><summary>${L('Petua', 'Tips')}</summary><ul>${d.tip.map((t) => `<li>${tx(t)}</li>`).join('')}</ul></details></section>
      <section class="ans"><h2>${s.show ? L('Skema jawapan', 'Answer scheme') : L('Jawapan', 'Answer')}</h2><div id="sheet">${sheet.render(s.b, st)}</div>
      <div id="score">${r ? scoreBox(s.b, r) : ''}</div>
      <div class="actions sticky">${s.show ? `<button class="btn" data-act="hide">${L('Kembali ke jawapan saya', 'Back to my answer')}</button>` : `<button class="btn primary" data-act="check">${L('Semak', 'Check')}</button><button class="btn" data-act="show">${L('Tunjuk jawapan', 'Show answers')}</button>`}<button class="btn" data-act="dnew">${L('Angka baharu', 'New figures')}</button></div></section></div>`, 'format');
  }
  const scoreBox = (b, r) => `<div class="fb ${r.c === r.n ? 'ok' : 'no'}" role="status"><b>${L(`${r.c} daripada ${r.n} petak betul`, `${r.c} of ${r.n} boxes correct`)} (${pct(r.c, r.n)}%)</b>${r.c === r.n ? `<p>${L('Semua tepat dan akaun seimbang.', 'Everything is right and the accounts balance.')}</p>` : `<p>${L('Betulkan petak bertanda merah, kemudian semak lagi.', 'Fix the boxes marked in red, then check again.')}</p><ul>${whyList(b, r.res)}</ul>`}</div>`;

  /* ---------- kertas SPM dan ujian ---------- */
  const PK = {
    k1: { t: 'Kertas 1: Objektif|Paper 1: Objective', n: 40, m: 75 }, k1m: { t: 'Kertas 1 mini|Mini Paper 1', n: 20, m: 38 },
    ujian: { t: 'Ujian pilihan sendiri|Custom test' }, k2: { t: 'Kertas 2: Subjektif|Paper 2: Subjective', m: 150 },
  };
  const K2A = ['pembetulan', 'kelab', 'akaun-nominal', 'pelupusan', 'hutang-ragu', 'mengira-modal'], K2B = [['buku-tunai', 'kawalan', 'jurnal-khas', 'jurnal-am', 'lejar'], ['nisbah', 'penyesuaian-bank', 'belanjawan-tunai', 'rekod-analisis'], ['pengasingan', 'pembubaran', 'terbitan-syer', 'dividen', 'pengeluaran', 'yuran-ahli']];
  function startPaper(kind, o = {}) {
    const p = { kind, seed: newSeed(), p: S.p.id, start: Date.now(), ans: {}, i: 0, done: false, n: o.n || PK[kind].n, m: o.m === undefined ? PK[kind].m : o.m, ids: o.ids || BAB.map((b) => b.id) };
    S.paper = hydrate(p); keepPaper(); go('kertas');
  }
  function hydrate(p) {
    if (p.kind !== 'k2') return Object.assign(p, { list: soalan.set(p.ids, p.n, p.seed) });
    const r = rng(p.seed), pickd = ['', 'penyata-pelarasan', r.pick(K2A), ...K2B.map((a) => r.pick(a))], mk2 = [10, 25, 25, 20, 20, 20];
    return Object.assign(p, { qs: pickd.map((id, i) => { const d = id && drill(id); return { no: i + 1, m: mk2[i], sec: i < 3 ? 'A' : 'B', t: d ? d.t : 'Istilah perakaunan|Accounting terms', b: d ? mk(d, p.seed, 2) : mk({ id: 'ist' }, p.seed, 2, soalan.istilah) }; }) });
  }
  const keepPaper = () => { const { list, qs, ...x } = S.paper; DB.set('paper', x); };
  function getPaper() { if (S.paper && S.paper.p === S.p.id) return S.paper; const p = DB.get('paper', null); return p && p.p === S.p.id ? (S.paper = hydrate(p)) : null; }
  const left = (p) => (p.m ? Math.max(0, p.m * 60 - Math.floor((Date.now() - p.start) / 1000)) : null);
  const clock = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  function markPaper(p) {
    if (p.kind !== 'k2') { const c = p.list.filter((q, i) => p.ans[i] === q.a).length; return { c, n: p.list.length }; }
    const a = p.qs.map((q, i) => { const r = sheet.check(q.b, p.ans[i] || {}); return { r, m: Math.round(r.c / r.n * q.m), tried: Object.values(p.ans[i] || {}).some((v) => String(v).trim()) }; }), B = [3, 4, 5].sort((x, y) => a[y].m - a[x].m).slice(0, 2);
    return { a, B, c: a[0].m + a[1].m + a[2].m + a[B[0]].m + a[B[1]].m, n: 100 };
  }
  function finish() {
    const p = S.paper; if (!p || p.done) return; p.done = true; const r = markPaper(p);
    S.p.papers.unshift({ k: p.kind, s: p.seed, c: r.c, n: r.n, at: Date.now() }); S.p.papers = S.p.papers.slice(0, 30);
    if (p.list) p.list.forEach((q, i) => { if (p.ans[i] == null) return; const c = chp(q.bab); c.n++; if (p.ans[i] === q.a) c.c++; });
    gain(Math.round(pct(r.c, r.n) / 2)); keepPaper(); render(); scrollTo(0, 0);
  }
  function vSpm() {
    const p = getPaper(), run = p && !p.done, rec = S.p.papers.slice(0, 5);
    return shell(`<h1>${L('Persediaan SPM (3756)', 'SPM preparation (3756)')}</h1>${run ? `<div class="notice">${L('Kamu ada kertas yang belum siap', 'You have an unfinished paper')}: <a href="#kertas"><b>${tx(PK[p.kind].t)}</b></a></div>` : ''}
      <div class="papers"><section><span class="wt">20%</span><h2>${tx(PK.k1.t)}</h2><p>${L('40 soalan, 40 markah, 1 jam 15 minit.', '40 questions, 40 marks, 1 hour 15 minutes.')}</p><div class="actions"><button class="btn primary" data-act="start" data-k="k1">${L('Mula Kertas 1', 'Start Paper 1')}</button><button class="btn" data-act="start" data-k="k1m">${L('Mini: 20 soalan', 'Mini: 20 questions')}</button></div></section>
      <section><span class="wt">60%</span><h2>${tx(PK.k2.t)}</h2><p>${L('100 markah, 2 jam 30 minit. Bahagian A: 3 soalan wajib (60 markah). Bahagian B: pilih 2 daripada 3 soalan (40 markah).', '100 marks, 2 hours 30 minutes. Section A: 3 compulsory questions (60 marks). Section B: choose 2 of 3 questions (40 marks).')}</p><div class="actions"><button class="btn primary" data-act="start" data-k="k2">${L('Mula Kertas 2', 'Start Paper 2')}</button></div></section>
      <section><span class="wt">20%</span><h2>${L('Kertas 3: Kerja projek', 'Paper 3: Project work')}</h2><p>${L('100 markah. Disiapkan di sekolah dengan bimbingan guru, jadi tiada latihan di sini. Nota nisbah dan rekod tak lengkap membantu bahagian analisis.', '100 marks. Done at school with your teacher, so there is no practice here. The ratio and incomplete-records notes help with the analysis part.')}</p><div class="actions"><a class="btn" href="#bab-5-1">${L('Nota nisbah', 'Ratio notes')}</a></div></section></div>
      <p class="fine">${L('Soalan dijana dalam gaya SPM dan bukan soalan sebenar. Format berdasarkan instrumen contoh SPM yang diterbitkan; sahkan dengan guru untuk tahun peperiksaan kamu.', 'Questions are generated in SPM style and are not real exam questions. The format follows published SPM sample instruments; confirm it with your teacher for your exam year.')}</p>
      <section class="card"><h2>${L('Ujian pilihan sendiri', 'Custom test')}</h2><form id="tform"><div class="chk">${[4, 5].map((f) => `<fieldset><legend>${T(f)}</legend>${byForm(f).map((b) => `<label><input type="checkbox" name="b" id="tb${b.id}" value="${b.id}" ${b.f === S.p.form ? 'checked' : ''}> ${b.no}. ${tx(b.t)}</label>`).join('')}</fieldset>`).join('')}</div><div class="actions"><label class="in">${L('Bilangan soalan', 'Questions')}<select name="n" id="tn"><option>10</option><option>20</option><option>30</option></select></label><label class="in">${L('Masa', 'Time')}<select name="m" id="tm"><option value="0">${L('Tanpa had', 'No limit')}</option><option value="1">${L('2 minit satu soalan', '2 minutes a question')}</option></select></label><button class="btn primary">${L('Mula ujian', 'Start test')}</button></div></form></section>
      ${rec.length ? `<section class="card"><h2>${L('Keputusan terkini', 'Recent results')}</h2>${rec.map(recRow).join('')}</section>` : ''}`, 'spm');
  }
  const recRow = (x) => `<div class="rec"><span>${tx(PK[x.k].t)}</span><span class="fine">${new Date(x.at).toLocaleDateString(L('ms-MY', 'en-GB'))}</span><b>${x.c}/${x.n}</b></div>`;
  function vPaper() {
    const p = getPaper(); if (!p) return vSpm(); const t = left(p), r = p.done && markPaper(p);
    const bar = `<div class="pbar"><b>${tx(PK[p.kind].t)}</b><span class="fine">${p.seed}</span>${p.done ? '' : `${t == null ? '' : `<span class="num" id="clock">${clock(t)}</span>`}<button class="btn primary sm" data-act="submit">${L('Hantar', 'Submit')}</button>`}</div>`;
    const res = p.done ? `<section class="done"><p>${tx(PK[p.kind].t)}</p><h1>${r.c}/${r.n}</h1><p>${pct(r.c, r.n)}%</p><div class="actions center"><a class="btn primary" href="#spm">${L('Kertas lain', 'Another paper')}</a></div></section>` : '';
    if (p.kind === 'k2') {
      const q = p.qs[p.i], st = { ans: p.ans[p.i] || {}, res: null, show: false }; let extra = '';
      if (p.done) { const a = r.a[p.i]; st.show = !S.mine; st.res = a.r.res; extra = `<div class="fb"><b>${L(`Markah: ${a.m}/${q.m}`, `Marks: ${a.m}/${q.m}`)}</b>${q.sec === 'B' && !r.B.includes(p.i) ? `<p>${L('Tidak dikira: dua soalan terbaik Bahagian B dipilih.', 'Not counted: your best two Section B questions are used.')}</p>` : ''}</div><button class="btn sm" data-act="mine">${S.mine ? L('Tunjuk skema', 'Show scheme') : L('Tunjuk jawapan saya', 'Show my answers')}</button>`; }
      return shell(`${res}${bar}<div class="tabs scroll">${p.qs.map((x, i) => `<button data-act="pg" data-i="${i}" class="${i === p.i ? 'on' : ''}">${x.sec}${x.no}${p.done ? ` · ${r.a[i].m}/${x.m}` : ''}</button>`).join('')}</div><div class="work"><section class="soal"><h2>${L('Bahagian', 'Section')} ${q.sec}, ${L('Soalan', 'Question')} ${q.no} <small>${q.m} ${L('markah', 'marks')}</small></h2><p class="fine">${q.sec === 'A' ? L('Wajib dijawab.', 'Compulsory.') : L('Jawab dua daripada tiga soalan Bahagian B. Dua yang terbaik dikira.', 'Answer two of the three Section B questions. Your best two count.')}</p><h3>${tx(q.t)}</h3>${q.b.spec.info}</section><section class="ans"><h2>${L('Jawapan', 'Answer')}</h2>${extra}<div id="sheet">${sheet.render(q.b, st)}</div><div class="actions between">${p.i ? `<button class="btn" data-act="pg" data-i="${p.i - 1}">‹ ${L('Sebelum', 'Previous')}</button>` : '<span></span>'}${p.i < 5 ? `<button class="btn" data-act="pg" data-i="${p.i + 1}">${L('Seterusnya', 'Next')} ›</button>` : ''}</div></section></div>`, 'spm');
    }
    if (p.done) return shell(`${res}<h2>${L('Semakan', 'Review')}</h2>${p.list.map((q, i) => { const a = p.ans[i], ok = a === q.a; return `<section class="qc rv ${ok ? 'ok' : 'no'}">${qBody(q).replace('class="qt">', `class="qt">${i + 1}. `)}<p>${ok ? '✓' : '✗'} ${L('Jawapan kamu', 'Your answer')}: <b>${a == null ? L('tiada', 'none') : `${LET[a]}. ${tx(q.o[a])}`}</b></p>${ok ? '' : `<p>${L('Jawapan betul', 'Correct answer')}: <b>${LET[q.a]}. ${tx(q.o[q.a])}</b></p>`}<p class="fine">${tx(q.w)}</p></section>`; }).join('')}`, 'spm');
    const q = p.list[p.i], n = p.list.length;
    return shell(`${bar}<div class="dots">${p.list.map((_, i) => `<button data-act="pg" data-i="${i}" class="${i === p.i ? 'cur' : p.ans[i] != null ? 'ans' : ''}" aria-label="${L('Soalan', 'Question')} ${i + 1}">${i + 1}</button>`).join('')}</div><section class="qc">${qBody(q)}<div class="opts">${q.o.map((o, i) => `<button class="opt ${p.ans[p.i] === i ? 'sel' : ''}" data-act="pa" data-i="${i}" aria-pressed="${p.ans[p.i] === i}"><i>${LET[i]}</i><span>${tx(o)}</span></button>`).join('')}</div><div class="actions between">${p.i ? `<button class="btn" data-act="pg" data-i="${p.i - 1}">‹ ${L('Sebelum', 'Previous')}</button>` : '<span></span>'}${p.i < n - 1 ? `<button class="btn primary" data-act="pg" data-i="${p.i + 1}">${L('Seterusnya', 'Next')} ›</button>` : `<button class="btn primary" data-act="submit">${L('Hantar', 'Submit')}</button>`}</div></section>`, 'spm');
  }

  /* ---------- kamus ---------- */
  const KL = [['z', '中文', 2, 3, 'zh', 'Mandarin|Mandarin'], ['t', 'தமிழ்', 4, 5, 'ta', 'Tamil|Tamil'], ['a', 'العربية', 6, 7, 'ar', 'Arab|Arabic'], ['d', 'Deutsch', 8, 0, 'de', 'Jerman|German'], ['j', '日本語', 9, 11, 'ja', 'Jepun|Japanese']];
  const plain = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036fʿʾ’'’]/g, '');
  function vKamus() {
    return shell(`<h1>${L('Kamus Perakaunan', 'Accounting Dictionary')}</h1><p class="lead">${L('103 istilah dalam 7 bahasa. Taip dalam mana-mana bahasa, atau taip sebutannya.', '103 terms in 7 languages. Type in any language, or type the pronunciation.')}</p><div class="kf"><label class="in">${L('Cari', 'Search')}<input id="kq" type="search" autocomplete="off" placeholder="${L('cth. lejar, ledger, fēn lèi', 'e.g. ledger, lejar, fēn lèi')}" value="${esc(S.kq || '')}"></label><label class="in">${L('Kumpulan', 'Group')}<select id="kc"><option value="">${L('Semua', 'All')}</option>${window.KAMUS.map((k, i) => `<option value="${i}" ${String(i) === S.kc ? 'selected' : ''}>${tx(k.n)}</option>`).join('')}</select></label></div><p class="fine"><span class="uv">${L('Belum disahkan', 'Unverified')}</span> ${L('bermaksud kami belum menemui padanan itu dalam glosari yang disemak. Minta guru bahasa mengesahkannya. Ejaan rumi semua bahasa ialah panduan sebutan sahaja.', 'means we have not found that translation in a glossary we checked. Ask a language teacher to confirm it. All romanised spellings are a pronunciation guide only.')}</p><p class="fine" id="kn" aria-live="polite"></p><div id="kl" class="kl"></div>`, 'kamus');
  }
  function fillKamus() {
    const box = $('#kl'); if (!box) return; const q = plain((S.kq || '').trim()), l = window.KAMUS.flatMap((k, i) => (!S.kc || +S.kc === i ? k.w : [])).filter((w) => !q || w.slice(0, 12).some((x) => plain(x).includes(q)));
    $('#kn').textContent = L(`${l.length} istilah`, `${l.length} terms`);
    box.innerHTML = l.length ? l.map((w) => `<article><h2>${w[0]} <span lang="en">${w[1]}</span></h2><ul>${KL.map(([k, n, a, b, c, nm]) => `<li><small>${n}</small><b lang="${c}" ${c === 'ar' ? 'dir="rtl"' : ''}>${w[a]}</b><span>${b ? w[b] : ''}${c === 'ja' && w[10] !== w[9] ? ` · ${w[10]}` : ''}</span>${w[12].includes(k) ? '' : `<em class="uv" title="${tx(nm)}">${L('Belum disahkan', 'Unverified')}</em>`}</li>`).join('')}</ul></article>`).join('') : `<p>${L('Tiada istilah sepadan. Cuba perkataan yang lebih pendek.', 'No matching term. Try a shorter word.')}</p>`;
  }

  /* ---------- makmal, permainan, laporan, profil ---------- */
  const tile = (h, i, t, d, x = '') => `<a class="unit" href="#${h}" style="--c:#0a7f86"><span class="ui">${i}</span><b>${tx(t)}</b><span class="fine">${tx(d)}</span>${x}</a>`;
  const vLabs = () => shell(`<h1>${L('Makmal', 'Labs')}</h1><section class="units">${makmal.map((m) => tile('makmal-' + m.id, m.i, m.t, m.d)).join('')}</section>`, 'makmal');
  function vLab(id) { const m = makmal.find((x) => x.id === id); if (!m) return vLabs(); S.after = () => m.run(); return shell(`${crumb(['makmal', L('Makmal', 'Labs')], ['', tx(m.t)])}<h1>${tx(m.t)}</h1><p class="lead">${tx(m.d)}</p>${m.html()}`, 'makmal'); }
  const vGames = () => shell(`<h1>${L('Permainan', 'Games')}</h1><section class="units">${main.GAMES.map((g) => tile('main-' + g.id, g.i, g.t, g.d, S.p.gm[g.id] ? `<span class="fine"><b>${L('Rekod', 'Best')}: ${S.p.gm[g.id]}</b></span>` : '')).join('')}</section>`, 'main');
  function vGame(id) {
    const g = main.GAMES.find((x) => x.id === id); if (!g) return vGames();
    S.after = () => { const el = $('#game'); $('#gstart').onclick = () => { S.stop = main.play(g, el, (sc, wr) => { S.stop = null; const rec = sc > (S.p.gm[id] || 0); if (rec) S.p.gm[id] = sc; gain(Math.min(20, sc)); el.innerHTML = `<div class="done"><p>${L('Skor', 'Score')}</p><h1>${sc}</h1><p>${rec ? L('Rekod baharu!', 'New record!') : L(`Rekod: ${S.p.gm[id]}`, `Best: ${S.p.gm[id]}`)}</p>${wr && wr.length ? `<ul class="wr">${wr.slice(0, 6).map((w) => `<li>${tx(w.q)}: <b>${tx(g.opts[w.a])}</b></li>`).join('')}</ul>` : ''}<button class="btn primary" data-act="again">${L('Main lagi', 'Play again')}</button></div>`; }); }; };
    return shell(`${crumb(['main', L('Permainan', 'Games')], ['', tx(g.t)])}<h1>${tx(g.t)}</h1><p class="lead">${tx(g.d)}</p><section class="game" id="game"><button class="btn primary big" id="gstart">${g.match ? L('Mula', 'Start') : L('Mula (60 saat)', 'Start (60 seconds)')}</button></section>`, 'main');
  }
  function vLaporan() {
    const p = S.p, tn = Object.values(p.ch).reduce((a, c) => a + c.n, 0), tc = Object.values(p.ch).reduce((a, c) => a + c.c, 0), dn = Object.values(p.dr).filter((x) => x >= 80).length;
    const weak = BAB.filter((b) => { const c = p.ch[b.id]; return c && c.n >= 5 && pct(c.c, c.n) < 60; });
    return shell(`<h1>${L('Laporan', 'Report')}: ${esc(p.name)}</h1><div class="kpi"><div><b>${tn}</b>${L('soalan dijawab', 'questions answered')}</div><div><b>${pct(tc, tn)}%</b>${L('betul', 'correct')}</div><div><b>${dn}/${drills.length}</b>${L('latihan format 80% ke atas', 'format drills at 80% or more')}</div><div><b>${p.papers.length}</b>${L('kertas dan ujian', 'papers and tests')}</div></div>
      ${weak.length ? `<div class="notice">${L('Ulang kaji dahulu', 'Revise first')}: ${weak.map((b) => `<a href="#bab-${b.id}">${tx(b.t)}</a>`).join(', ')}</div>` : ''}
      ${[4, 5].map((f) => `<section class="card"><h2>${T(f)}</h2>${byForm(f).map((b) => { const g = prog(b.id); return `<a class="rp" href="#bab-${b.id}"><span>${b.no}. ${tx(b.t)}</span><span class="bar" style="--c:${b.c}"><i style="width:${g}%"></i></span><b>${g}%</b></a>`; }).join('')}</section>`).join('')}${p.papers.length ? `<section class="card"><h2>${L('Kertas dan ujian', 'Papers and tests')}</h2>${p.papers.slice(0, 12).map(recRow).join('')}</section>` : ''}`, 'laporan');
  }
  const vProfil = () => shell(`<h1>${L('Profil', 'Profile')}</h1><section class="card"><form id="pform"><label>${L('Nama', 'Name')}<input name="n" id="pn" required maxlength="40" value="${esc(S.p.name)}"></label><fieldset class="pick"><legend>${L('Tingkatan', 'Form')}</legend>${[4, 5].map((f) => `<label><input type="radio" name="f" id="pf${f}" value="${f}" ${S.p.form === f ? 'checked' : ''}><span>${T(f)}</span></label>`).join('')}</fieldset><button class="btn primary">${L('Simpan', 'Save')}</button></form></section>
    <section class="card"><h2>${L('Tetamu pada peranti ini', 'Guest on this device')}</h2><p>${L('Akaun awan belum disambungkan. Kemajuan kamu tidak muncul pada peranti lain.', 'Cloud accounts are not connected yet. Your progress does not appear on other devices.')}</p><div class="actions"><button class="btn" data-act="out">${L('Tukar pelajar', 'Switch student')}</button><button class="btn danger" data-act="wipe">${L('Padam profil ini', 'Delete this profile')}</button></div></section>
    <section class="card"><h2>${L('Sumber dan semakan guru', 'Sources and teacher review')}</h2><p>${L('Topik dan fakta disemak dengan sumber ini. Nota dan soalan ditulis sendiri.', 'Topics and facts were checked against these sources. The notes and questions are original.')}</p><ul class="src"><li><a href="https://sumberpendidikan.com/wp-content/uploads/2018/07/DPK-2.0-KSSM-PRINSIP-PERAKAUNAN-T4_.pdf" target="_blank" rel="noopener">DPK KSSM Prinsip Perakaunan Tingkatan 4</a></li><li><a href="https://www.slideshare.net/slideshow/dskp-prinsip-perakaunan-tingkatan-5pdf/257755310" target="_blank" rel="noopener">DSKP Prinsip Perakaunan Tingkatan 5</a></li><li><a href="https://gurubesar.my/wp-content/uploads/2023/10/MKCSPM-2023-Prinsip-Perakaunan.pdf" target="_blank" rel="noopener">Model Kertas Cemerlang SPM 2023 (format kertas)</a></li><li><a href="https://app.pandai.org/app/learn/kssm-f4/kssm-pa/kssm-f4-pa-09/overview" target="_blank" rel="noopener">Pandai: pembetulan kesilapan</a></li><li><a href="https://pustakayakin.com/YakinClassroom/Ting.5/AKAUN/Jawapan_AKAUN_Ting.5.pdf" target="_blank" rel="noopener">Pustaka Yakin Tingkatan 5 (format jawapan)</a></li></ul><h3>${L('Perkara untuk disahkan guru', 'Points for a teacher to confirm')}</h3><ul class="src"><li>${L('Susun atur format sekolah bagi penyata dan akaun T', 'School layout of statements and T accounts')}</li><li>${L('Istilah “untung terkumpul” dan “margin caruman”', 'The terms “untung terkumpul” and “margin caruman”')}</li><li>${L('Bahagian titik pulang modal; teks penuh DSKP bahagian ini belum dapat dibaca', 'The break-even section; we could not read the full DSKP text for it')}</li><li>${L('Layanan diskaun dan bayaran pemiutang dalam Akaun Realisasi', 'Treatment of discounts and creditor payments in the Realisation Account')}</li><li>${L('Layanan yuran ahli yang luput dan pembundaran hari dalam nisbah', 'Lapsed member subscriptions, and rounding of days in ratios')}</li><li>${L('Fakta undang-undang: Seksyen 26, faedah pinjaman 8%, bilangan ahli', 'Legal facts: Section 26, 8% loan interest, number of members')}</li><li>${L('Pecahan markah Kertas 2', 'The mark split in Paper 2')}</li><li>${L('Terjemahan bertanda “Belum disahkan” dan semua ejaan rumi', 'Translations marked “Unverified” and all romanised spellings')}</li></ul></section>`, 'profil');

  /* ---------- paparan ---------- */
  function render() {
    if (S.stop) { S.stop(); S.stop = null; } clearInterval(S.tick); S.after = null;
    if (!S.p) { app.innerHTML = vLogin(); return; }
    const h = decodeURIComponent(location.hash.slice(1)) || 'utama', [, a, b] = h.match(/^([a-z]+)-(.+)$/) || [, h, ''];
    const V = { utama: () => vHome(S.p.form), t4: () => vHome(4), t5: () => vHome(5), bab: () => vBab(b), latih: () => vLatih(b), format: vFormat, fmt: () => vDrill(b), spm: vSpm, kertas: vPaper, kamus: vKamus, makmal: () => (b ? vLab(b) : vLabs()), main: () => (b ? vGame(b) : vGames()), laporan: vLaporan, profil: vProfil };
    if (a !== 'latih') S.q = null;
    app.innerHTML = (V[a] || V.utama)(); if (S.after) S.after(); if (a === 'kamus') fillKamus();
    if (S.last !== h) { scrollTo(0, 0); S.last = h; } align();
    const on = $('.nav .on'); if (on && matchMedia('(max-width:860px)').matches) { const n = on.parentElement; n.scrollLeft = on.offsetLeft - n.clientWidth / 2 + on.offsetWidth / 2; }
    if (a === 'kertas' && S.paper && !S.paper.done && S.paper.m) { const f = () => { const t = left(S.paper), c = $('#clock'); if (c) { c.textContent = clock(t); c.classList.toggle('low', t < 300); } if (t <= 0) { clearInterval(S.tick); toast(L('Masa tamat. Kertas dihantar.', 'Time is up. The paper was submitted.')); finish(); } }; S.tick = setInterval(f, 1000); f(); }
  }
  /** samakan tinggi baris kedua-dua belah akaun T supaya jumlah sebaris */
  function align() { document.querySelectorAll('.Tw').forEach((w) => { const [a, b] = w.querySelectorAll('table'); if (!b) return; const A = [...a.rows], B = [...b.rows]; [...A, ...B].forEach((r) => { r.style.height = ''; }); if (a.offsetTop !== b.offsetTop) return; const H = A.map((r, i) => (B[i] ? Math.max(r.offsetHeight, B[i].offsetHeight) : 0)); A.forEach((r, i) => { if (B[i]) r.style.height = B[i].style.height = H[i] + 'px'; }); }); }
  let rz; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(align, 120); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(align);

  document.addEventListener('click', async (e) => {
    const t = e.target.closest('[data-act]'); if (!t) return; const a = t.dataset.act, s = S.q, d = S.d, p = S.paper;
    if (a === 'lang') { window.AM.setLang(t.dataset.l); render(); }
    else if (a === 'tab') { S.tab = t.dataset.t; render(); }
    else if (a === 'as') { load(t.dataset.id); go('utama'); }
    else if (a === 'pick') { const q = s.list[s.i], c = chp(q.bab); if (s.pick != null) return; s.pick = +t.dataset.i; c.n++; if (s.pick === q.a) { s.c++; c.c++; gain(q.k ? 5 : 3); } else gain(0); render(); const n = $('#qnext'); if (n) n.focus({ preventScroll: true }), n.scrollIntoView({ block: 'nearest' }); }
    else if (a === 'qnext') { s.i++; s.pick = null; if (s.i >= s.list.length) { if (s.id !== 'kbat') { const c = chp(s.id); c.best = Math.max(c.best, pct(s.c, s.list.length)); } save(); } render(); scrollTo(0, 0); }
    else if (a === 'qnew') { S.q = null; render(); }
    else if (a === 'lv') { d.lv = +t.dataset.l; const seed = d.seed; Object.assign(d, { ans: {}, res: null, show: false, seed }); keepDrill(); render(); }
    else if (a === 'check') {
      const r = sheet.check(d.b, d.ans), sc = pct(r.c, r.n); d.res = true;
      if (!d.peek) { S.p.dr[d.id] = Math.max(S.p.dr[d.id] || 0, sc); if (!d.paid && r.c) { d.paid = true; gain(Math.round(sc / 5)); } else save(); }
      keepDrill(); render(); const x = $('#score'); if (x) x.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    } else if (a === 'show') { d.show = true; d.peek = true; keepDrill(); render(); }
    else if (a === 'hide') { d.show = false; keepDrill(); render(); }
    else if (a === 'dnew') { const has = Object.values(d.ans).some((v) => v) && !d.res; if (has && !(await ask(L('Buang jawapan ini dan dapatkan angka baharu?', 'Discard this answer and get new figures?'), L('Angka baharu', 'New figures')))) return; openDrill(d.id, true); keepDrill(); render(); scrollTo(0, 0); }
    else if (a === 'start') { const o = getPaper(); if (o && !o.done && !(await ask(L('Kertas yang belum siap akan dibuang. Teruskan?', 'Your unfinished paper will be discarded. Continue?'), L('Teruskan', 'Continue')))) return; startPaper(t.dataset.k); }
    else if (a === 'pa') { p.ans[p.i] = +t.dataset.i; keepPaper(); render(); }
    else if (a === 'pg') { p.i = +t.dataset.i; keepPaper(); render(); if (p.kind === 'k2') scrollTo(0, 0); }
    else if (a === 'mine') { S.mine = !S.mine; render(); }
    else if (a === 'submit') { const un = p.list ? p.list.length - Object.keys(p.ans).length : 0; if (await ask(un ? L(`${un} soalan belum dijawab. Hantar juga?`, `${un} questions are unanswered. Submit anyway?`) : L('Hantar kertas ini?', 'Submit this paper?'), L('Hantar', 'Submit'))) finish(); }
    else if (a === 'again') render();
    else if (a === 'out') { DB.del('cur'); S.p = null; S.d = S.paper = S.q = null; S.tab = 'tetamu'; render(); }
    else if (a === 'wipe') { if (await ask(L('Padam profil ini dan semua kemajuannya? Tindakan ini tidak boleh dibatalkan.', 'Delete this profile and all its progress? This cannot be undone.'), L('Padam', 'Delete'))) { DB.set('list', people().filter((x) => x !== S.p.id)); DB.del('p_' + S.p.id); DB.del('cur'); S.p = null; S.d = S.paper = S.q = null; render(); } }
  });
  const onCell = (e) => { const c = e.target.dataset && e.target.dataset.c; if (c == null) return; if (location.hash === '#kertas') { const p = S.paper; (p.ans[p.i] = p.ans[p.i] || {})[c] = e.target.value; keepPaper(); } else { S.d.ans[c] = e.target.value; e.target.classList.remove('ok', 'no'); const m = e.target.nextElementSibling; if (m && m.classList.contains('sr')) m.remove(); keepDrill(); } };
  document.addEventListener('input', (e) => { onCell(e); if (e.target.id === 'kq') { S.kq = e.target.value; fillKamus(); } });
  document.addEventListener('change', (e) => { if (e.target.id === 'kc') { S.kc = e.target.value; fillKamus(); } if (e.target.matches('select[data-c]')) onCell(e); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Enter' && e.target.matches('input[data-c]')) { e.preventDefault(); const all = [...document.querySelectorAll('.cin')], n = all[all.indexOf(e.target) + (e.shiftKey ? -1 : 1)]; if (n) n.focus(); } if (S.q && S.q.pick == null && /^[a-d]$/i.test(e.key) && !e.target.matches('input,select') && !e.ctrlKey && !e.metaKey) { const b = document.querySelectorAll('[data-act=pick]')[LET.indexOf(e.key.toUpperCase())]; if (b) b.click(); } });
  document.addEventListener('submit', (e) => {
    e.preventDefault(); const f = e.target, v = new FormData(f);
    if (f.id === 'guest') { const name = v.get('n').trim(); if (!name) return; const id = 'g' + Date.now().toString(36); S.p = { id, name, form: +v.get('f'), xp: 0, streak: 0, last: '', ch: {}, dr: {}, gm: {}, papers: [] }; DB.set('list', [id, ...people()].slice(0, 12)); DB.set('cur', id); save(); go('utama'); }
    if (f.id === 'pform') { S.p.name = v.get('n').trim() || S.p.name; S.p.form = +v.get('f'); save(); toast(L('Profil disimpan.', 'Profile saved.')); render(); }
    if (f.id === 'tform') { const ids = v.getAll('b'), n = +v.get('n'); if (!ids.length) { toast(L('Pilih sekurang-kurangnya satu bab.', 'Choose at least one chapter.')); return; } startPaper('ujian', { ids, n, m: +v.get('m') ? n * 2 : 0 }); }
  });
  addEventListener('hashchange', render);
  const cur = DB.get('cur', null); if (cur) load(cur); render();
})();
