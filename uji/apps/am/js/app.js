/* AddMathMagik: paparan dan navigasi */
'use strict';
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
/* $...$ kepada KaTeX. Pecahan dan kamiran dipapar dalam saiz penuh */
const mx = (h) => String(h).replace(/\$\$([^$]+)\$\$|\$([^$]+)\$([.,;:?)]*)/g, (_, d, i, z) => {
  const t = d || i; let o; try { o = katex.renderToString((!d && /\\frac|\\int|\\lim|pmatrix|vmatrix/.test(t) ? r`\displaystyle ` : '') + t, { displayMode: !!d, throwOnError: false, strict: false }); } catch (e) { o = esc(t); }
  return d ? `<div class="dm">${o}</div>` : (z ? `<span class="nb"><span class="im">${o}</span>${z}</span>` : `<span class="im">${o}</span>`);
});

/* ---------- simpanan (peranti ini sahaja) ---------- */
const KEY = 'addmathmagik.v1';
const S = Object.assign({ lang: 'ms', name: null, pr: {}, hist: [], paper: null, prac: null, best: {} }, (() => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } })());
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* tiada storan */ } };
App.lang = S.lang;
if (window.RAJAH) RAJAH.pasang(() => App.lang === 'en');
const chap = (id) => App.chapters.find((c) => c.id === id);
/* penguasaan: setiap subtopik penuh selepas 2 jawapan betul */
const mastery = (c) => c.gens.reduce((s, g) => s + Math.min(2, (S.pr[g.id] || [0, 0])[0]), 0) / (2 * c.gens.length);
const newSeed = () => Math.random().toString(36).slice(2, 7).toUpperCase();
const toast = (m) => { const t = $('#toast'); t.innerHTML = m; t.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('on'), 2600); };

/* ---------- komponen soalan ----------
   st: {a:{'p.f':teks}, open:bool, w:{p:markah kerja}} disimpan supaya tidak hilang */
const KEYS = ['√', 'π', '^', '/', '(', ')', '≤', '≥', '<', '>', '±', ','];
function fieldHtml(f, id, st, done) {
  const v = st.a[id] ?? '', lab = f.p ? mx(`$${f.p}$`) : '';
  if (f.t === 'self') return `<p class="fine">${L('Buat pada kertas, kemudian bandingkan dengan skema.', 'Work on paper, then compare with the scheme.')}</p>`;
  const res = done ? M.check(f, v) : null, cls = done ? (res.ok ? 'ok' : 'no') : '';
  if (f.t === 'mc') return `<fieldset class="mc ${cls}"><legend>${lab || L('Pilih satu', 'Choose one')}</legend>${f.o.map((o, i) => `<label class="${done && i === f.v ? 'right' : ''}"><input type="radio" name="${id}" data-f="${id}" value="${i}" ${String(v) === String(i) ? 'checked' : ''} ${done ? 'disabled' : ''}><span>${mx(o)}</span></label>`).join('')}</fieldset>`;
  const hint = f.h || { set: '2, -5', pairs: '(1, 2)', range: '-2 < x < 5', eq: 'y = 2x + 3' }[f.t] || '';
  return `<div class="fld ${cls}"><label for="i-${id}">${lab || L('Jawapan', 'Answer')}</label><input id="i-${id}" data-f="${id}" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" value="${esc(v)}" placeholder="${hint ? L('cth. ', 'e.g. ') + esc(hint) : ''}" ${done ? 'readonly' : ''}>${f.u ? `<span class="unit">${esc(f.u)}</span>` : ''}<output data-pv="${id}"></output>${done ? `<span class="mark">${res.ok ? L('Betul', 'Correct') : L('Belum tepat', 'Not yet')}</span>${res.ok ? '' : `<span class="key">${mx(`$${ansTex(f)}$`)}</span>`}${res.note ? `<small>${mx(res.note)}</small>` : ''}` : ''}</div>`;
}
const stepsHtml = (p) => `<ol class="steps">${p.s.filter((x, i, a) => x && x !== a[i - 1]).map((x) => `<li>${mx(x)}</li>`).join('')}</ol>`;
const partOk = (p, k, st) => p.f.every((f, j) => f.t !== 'self' && M.check(f, st.a[`${k}-${j}`]).ok);
function qHtml(q, st, o = {}) {
  const many = q.parts.length > 1, pre = o.pre || 'q';
  return `${q.stem ? `<div class="stem">${mx(q.stem)}</div>` : ''}${q.fig ? `<figure>${q.fig}</figure>` : ''}${q.parts.map((p, i) => {
    const k = `${pre}-${i}`, d = st.open;
    return `<div class="part"><div class="pq">${many ? `<b>(${'abcdefg'[i]})</b>` : ''}<div>${mx(p.q)} <span class="mk">[${p.m} ${L('markah', p.m > 1 ? 'marks' : 'mark')}]</span></div></div><div class="flds">${p.f.map((f, j) => fieldHtml(f, `${k}-${j}`, st, d)).join('')}</div>${d ? '' : `<div class="keys" aria-label="${L('papan simbol', 'symbol keys')}">${KEYS.map((x) => `<button type="button" data-key="${x}">${x}</button>`).join('')}</div>`}${d ? `<details class="work" ${o.shut ? '' : 'open'}><summary>${L('Jalan kerja lengkap', 'Full working')}</summary>${stepsHtml(p)}</details>${o.selfMark && !partOk(p, k, st) ? `<label class="selfm">${p.f.some((f) => f.t === 'self') ? L('Tanda sendiri mengikut skema', 'Mark yourself from the scheme') : L('Markah kerja yang anda layak dapat', 'Method marks you earned')}: <select data-w="${k}">${Array.from({ length: p.f.some((f) => f.t === 'self') ? p.m + 1 : p.m }, (_, n) => `<option ${+(st.w[k] || 0) === n ? 'selected' : ''}>${n}</option>`).join('')}</select> / ${p.m}</label>` : ''}` : ''}</div>`;
  }).join('')}`;
}
const scoreQ = (q, st, pre) => q.parts.reduce((s, p, i) => s + (partOk(p, `${pre}-${i}`, st) ? p.m : +(st.w[`${pre}-${i}`] || 0)), 0);
/* sambung input kepada keadaan; cari medan melalui id "pre-bahagian-medan" */
function bindQ(root, st, fieldOf, onChange) {
  const pv = (el) => { const f = fieldOf(el.dataset.f), out = $(`[data-pv="${el.dataset.f}"]`, root); if (!out || !f || st.open) return; const t = M.preview(f, el.value); out.innerHTML = t === null ? `<i>${L('belum lengkap', 'incomplete')}</i>` : t ? mx(`$${t}$`) : ''; };
  $$('input[data-f]', root).forEach((el) => { if (el.type === 'text') pv(el); el.addEventListener('input', () => { st.a[el.dataset.f] = el.value; if (el.type === 'text') pv(el); onChange && onChange(); save(); }); });
  $$('[data-key]', root).forEach((b) => { b.addEventListener('pointerdown', (e) => e.preventDefault()); b.addEventListener('click', () => { const box = b.closest('.part'), el = box.contains(document.activeElement) && document.activeElement.type === 'text' ? document.activeElement : $('input[type=text]', box); if (!el) return; const [s, e] = [el.selectionStart ?? el.value.length, el.selectionEnd ?? el.value.length]; el.setRangeText(b.dataset.key, s, e, 'end'); el.focus(); el.dispatchEvent(new Event('input')); }); });
}

/* contoh dalam nota: soalan daripada penjana, dengan butang contoh lain */
function fillEx(root) {
  $$('.ex[data-ex]', root).forEach((b) => {
    const draw = () => { const q = App.make(App.gen(b.dataset.ex), b.dataset.seed); b.innerHTML = `<h4>${L('Contoh', 'Example')}: ${L(...App.gen(b.dataset.ex).l)}</h4>${q.stem ? mx(q.stem) : ''}<div class="exq">${q.parts.map((p) => mx(p.q)).join('')}</div>${q.fig ? `<figure>${q.fig}</figure>` : ''}${q.parts.map(stepsHtml).join('')}<p class="exa"><b>${L('Jawapan', 'Answer')}:</b> ${q.parts.map((p) => p.f.map((f) => (f.t === 'mc' ? mx(f.o[f.v]) : mx(`$${f.p || ''}${/^.text.(maks|min|max)[a-z]+.$/.test(f.p || '') ? r`\ ` : ''}${ansTex(f)}$`))).join('; ')).join('; ')}</p><button type="button" class="btn sm">${L('Contoh lain', 'Another example')}</button>`; $('button', b).onclick = () => { b.dataset.seed = newSeed(); draw(); }; };
    draw();
  });
}

/* ---------- rangka ---------- */
const NAV = [['laman', 'Laman', 'Home'], ['kertas', 'Kertas SPM', 'SPM papers'], ['makmal', 'Makmal graf', 'Graph lab'], ['main', 'Permainan', 'Games'], ['rumus', 'Rumus', 'Formulae'], ['kamus', 'Kamus', 'Dictionary']];
const ring = (p) => `<span class="ring" style="--p:${Math.round(p * 100)}" role="img" aria-label="${Math.round(p * 100)}%"><i>${Math.round(p * 100)}%</i></span>`;
let timer = null;
function render() {
  clearInterval(timer); document.documentElement.lang = App.lang;
  const h = location.hash.slice(1) || 'laman', app = $('#app');
  if (S.name === null) { app.innerHTML = loginV(); loginB(); return; }
  const [page, sub] = h.split('--'), V = chap(page) ? 'bab' : VIEWS[page] ? page : 'laman';
  app.innerHTML = `<header><a class="brand" href="#laman"><svg viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="10"/><path d="M7 29C13 29 14 11 20 11S27 29 33 29" /><circle cx="20" cy="11" r="3.6"/></svg>AddMathMagik</a><nav>${NAV.map(([k, a, b]) => `<a href="#${k}" ${V === k || (V === 'bab' && k === 'laman') ? 'aria-current="page"' : ''}>${L(a, b)}</a>`).join('')}</nav><div class="tools"><button type="button" id="lang" aria-label="${L('Tukar ke English', 'Switch to Bahasa Melayu')}"><b class="${App.lang === 'ms' ? 'on' : ''}">BM</b><b class="${App.lang === 'en' ? 'on' : ''}">EN</b></button><a class="me" href="#profil" aria-label="${L('Profil', 'Profile')}">${esc((S.name || 'T')[0].toUpperCase())}</a></div></header><main id="view" class="v-${V}">${VIEWS[V](page, sub)}</main>`;
  $('#lang').onclick = () => { S.lang = App.lang = App.lang === 'ms' ? 'en' : 'ms'; save(); const y = scrollY; render(); scrollTo(0, y); };
  const cur = $('nav [aria-current]'), nv = $('nav'); if (cur) nv.scrollLeft = cur.offsetLeft - nv.offsetLeft - 60;
  AFTER[V] && AFTER[V](page, sub);
}

/* ---------- log masuk ---------- */
let tab = 'tetamu';
const loginV = () => `<div class="login"><section class="lp"><p class="lb1">AddMathMagik</p><h1>${L('Matematik Tambahan, langkah demi langkah', 'Additional Mathematics, step by step')}</h1>${G.plot({ x: [-3.2, 4.4], y: [-4, 6], w: 420, h: 300, noTicks: true, noO: true, xl: '', yl: '', fns: [{ f: (t) => t ** 3 / 3 - t * t - t + 2 }, { f: (t) => -2 * (t - 1) + 1 / 3, c: 'c2' }], pts: [{ x: 1, y: 1 / 3, c: 'c2' }], max: 520 })}</section><section class="lf"><div class="tabs" role="tablist">${[['masuk', 'Log Masuk', 'Log In'], ['daftar', 'Daftar', 'Sign Up'], ['tetamu', 'Tetamu', 'Guest']].map(([k, a, b]) => `<button type="button" role="tab" data-t="${k}" aria-selected="${tab === k}">${L(a, b)}</button>`).join('')}</div>${tab === 'tetamu' ? `<form id="lform"><label for="nm">${L('Nama panggilan (tidak wajib)', 'Nickname (optional)')}</label><input id="nm" maxlength="24" autocomplete="nickname"><button class="btn pri">${L('Mula belajar', 'Start learning')}</button><p class="fine">${L('Kemajuan disimpan dalam pelayar pada peranti ini sahaja.', 'Progress is saved only in this browser on this device.')}</p></form>` : `<p class="warn"><b>${L('Akaun awan belum disambungkan.', 'Cloud accounts are not connected yet.')}</b> ${L('Log Masuk dan Daftar belum boleh digunakan. Buat masa ini, sila guna Tetamu.', 'Log In and Sign Up cannot be used yet. For now, please use Guest.')}</p><fieldset disabled class="off"><label>${L('E-mel', 'Email')}<input type="email"></label><label>${L('Kata laluan', 'Password')}<input type="password" autocomplete="off"></label><button type="button" class="btn">${tab === 'masuk' ? L('Log Masuk', 'Log In') : L('Daftar', 'Sign Up')}</button></fieldset><button type="button" class="btn pri" data-t="tetamu">${L('Guna Tetamu', 'Use Guest')}</button>`}<button type="button" class="btn sm" id="lang2">${L('Tukar ke English', 'Tukar ke Bahasa Melayu')}</button></section></div>`;
function loginB() {
  $$('[data-t]').forEach((b) => (b.onclick = () => { tab = b.dataset.t; render(); }));
  $('#lang2').onclick = () => { S.lang = App.lang = App.lang === 'ms' ? 'en' : 'ms'; save(); render(); };
  const f = $('#lform'); if (f) f.onsubmit = (e) => { e.preventDefault(); S.name = $('#nm').value.trim(); save(); render(); };
}

/* ---------- halaman ---------- */
const VIEWS = {}, AFTER = {};
let heroX = 0.4;
const heroF = (t) => t ** 3 / 3 - t * t - t + 2, heroG = (t) => t * t - 2 * t - 1;
const heroSvg = () => { const m = heroG(heroX), y = heroF(heroX); return G.plot({ x: [-3, 5], y: [-4.5, 6.5], w: 460, h: 320, max: 640, xl: 'x', yl: 'y', fns: [{ f: heroF }, { f: (t) => m * (t - heroX) + y, c: 'c2' }], pts: [{ x: heroX, y, c: 'c2' }], alt: L('Lengkung dengan garis tangen yang boleh digerakkan', 'A curve with a movable tangent line') }); };
const heroTxt = () => mx(`$x=${fx(heroX, 1)}\\qquad\\dfrac{dy}{dx}=${fx(heroG(heroX), 2)}$`);
VIEWS.laman = () => {
  const card = (c) => `<a class="ch" href="#${c.id}"><span class="no">${c.n}</span><span class="ct"><b>${L(...c.t)}</b><small>${L(...c.s)}</small></span>${ring(mastery(c))}</a>`;
  return `<section class="hero"><div class="ht"><h1>${L('Matematik Tambahan SPM', 'SPM Additional Mathematics')}</h1><p>${L('Nota, latihan tanpa had dengan jalan kerja penuh, dan kertas gaya SPM untuk Tingkatan 4 dan 5.', 'Notes, unlimited practice with full working, and SPM-style papers for Form 4 and Form 5.')}</p><div class="row"><a class="btn acc" href="#${S.prac ? S.prac.ch + '--latihan' : 't4b1'}">${S.prac ? L('Sambung latihan', 'Continue practice') : L('Mula Bab 1', 'Start Chapter 1')}</a><a class="btn inv" href="#kertas">${L('Cuba kertas SPM', 'Try an SPM paper')}</a></div></div><div class="hg"><div id="hsvg">${heroSvg()}</div><label for="hx">${L('Gerakkan titik di sepanjang lengkung', 'Move the point along the curve')}</label><input id="hx" type="range" min="-2.4" max="4.2" step="0.1" value="${heroX}"><output id="hv">${heroTxt()}</output></div></section>
  ${[4, 5].map((f) => `<section class="band"><h2>${L('Tingkatan', 'Form')} ${f}</h2><div class="chs">${App.chapters.filter((c) => c.f === f).map(card).join('')}</div></section>`).join('')}
  <p class="fine wrapm">${L('Mengikut susunan bab DSKP KSSM Matematik Tambahan Tingkatan 4 dan 5. Untuk Matematik biasa, guna MateMagik Menengah.', 'Follows the chapter order of the KSSM Additional Mathematics DSKP for Form 4 and 5. For ordinary Mathematics, use MateMagik Menengah.')}</p>`;
};
AFTER.laman = () => { $('#hx').oninput = (e) => { heroX = +e.target.value; $('#hsvg').innerHTML = heroSvg(); $('#hv').innerHTML = heroTxt(); }; };

VIEWS.bab = (id, sub) => {
  const c = chap(id), i = App.chapters.indexOf(c), p = App.chapters[i - 1], n = App.chapters[i + 1], pr = sub === 'latihan', lab = LABS.find((l) => l.ch === id);
  return `<div class="chead"><p>${L('Tingkatan', 'Form')} ${c.f}, ${L('Bab', 'Chapter')} ${c.n}</p><h1>${L(...c.t)}</h1><div class="tabs"><a href="#${id}" ${pr ? '' : 'aria-current="page"'}>${L('Nota', 'Notes')}</a><a href="#${id}--latihan" ${pr ? 'aria-current="page"' : ''}>${L('Latihan', 'Practice')}</a>${lab ? `<a href="#makmal--${lab.id}">${L('Makmal graf', 'Graph lab')}</a>` : ''}</div></div>
  ${pr ? `<div class="prac"><aside><h2>${L('Subtopik', 'Subtopics')}</h2><div class="subs"><button type="button" data-g="" >${L('Campuran', 'Mixed')}</button>${c.gens.map((g) => { const [ok, all] = S.pr[g.id] || [0, 0]; return `<button type="button" data-g="${g.id}">${L(...g.l)}<small>${all ? `${ok}/${all}` : ''}</small></button>`; }).join('')}</div></aside><section id="q" class="sheet"></section></div>` : `${window.PELBAGAI ? PELBAGAI.video(id) : ''}<article class="notes">${mx(c.notes())}</article>${window.PELBAGAI ? PELBAGAI.nota(id) : ''}`}
  <div class="pn">${p ? `<a href="#${p.id}">${L('Sebelum', 'Previous')}: ${L(...p.t)}</a>` : '<span></span>'}${n ? `<a href="#${n.id}">${L('Seterusnya', 'Next')}: ${L(...n.t)}</a>` : ''}</div>`;
};
AFTER.bab = (id, sub) => {
  const c = chap(id); if (sub !== 'latihan') { fillEx($('.notes')); return; }
  const pickG = (sel) => sel || (() => { const w = [...c.gens].sort((a, b) => (S.pr[a.id] || [0])[0] - (S.pr[b.id] || [0])[0] || Math.random() - 0.5); return w[Math.floor(Math.random() * Math.min(3, w.length))].id; })();
  const next = (sel) => { S.prac = { ch: id, sel, gen: pickG(sel), seed: newSeed(), st: { a: {}, w: {}, open: false } }; save(); };
  if (!S.prac || S.prac.ch !== id || !App.gen(S.prac.gen)) next('');
  const draw = () => {
    const P = S.prac, g = App.gen(P.gen), q = App.make(g, P.seed), st = P.st, box = $('#q'), all = st.open && q.parts.every((p, i) => partOk(p, `q-${i}`, st));
    $$('.subs button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.g === P.sel)));
    box.innerHTML = `<h2 class="qt">${L(...g.l)}</h2>${qHtml(q, st)}${st.open ? `<p class="verdict ${all ? 'ok' : 'no'}" role="status">${all ? L('Betul! Bandingkan jalan kerja anda dengan skema.', 'Correct! Compare your working with the scheme.') : L('Belum tepat. Cari langkah pertama yang berbeza daripada kerja anda.', 'Not yet. Find the first step that differs from yours.')}</p>` : '<p class="err" role="status"></p>'}<div class="row">${st.open ? `<button type="button" class="btn pri" id="nx">${L('Soalan seterusnya', 'Next question')}</button>` : `<button type="button" class="btn pri" id="ck">${L('Semak jawapan', 'Check answer')}</button><button type="button" class="btn" id="sh">${L('Tunjuk jalan kerja', 'Show working')}</button><button type="button" class="btn" id="nx">${L('Tukar soalan', 'Change question')}</button>`}</div>`;
    const fo = (k) => { const [, i, j] = k.split('-'); return q.parts[i].f[j]; };
    bindQ(box, st, fo);
    const fin = (count) => { st.open = true; if (count) { const s = (S.pr[P.gen] ??= [0, 0]); s[1]++; if (q.parts.every((p, i) => partOk(p, `q-${i}`, st))) s[0]++; } save(); const y = scrollY; render(); scrollTo(0, y); };
    const ck = $('#ck'); if (ck) { ck.onclick = () => { for (const [i, p] of q.parts.entries()) for (const [j, f] of p.f.entries()) { const v = st.a[`q-${i}-${j}`], res = M.check(f, v); if (res.blank || v === undefined) { $('.err').textContent = L('Isi semua jawapan dahulu.', 'Fill in every answer first.'); return; } if (res.ok === null) { $('.err').innerHTML = mx(res.note || L('Jawapan tidak dapat dibaca. Semak kurungan dan simbol, atau ikut contoh dalam kotak.', 'That answer could not be read. Check brackets and symbols, or follow the example in the box.')); return; } } fin(true); }; $('#sh').onclick = () => fin(false); $$('input[type=text]', box).forEach((e) => (e.onkeydown = (k) => k.key === 'Enter' && ck.click())); }
    $('#nx').onclick = () => { next(P.sel); draw(); $('#q').scrollIntoView({ block: 'nearest' }); };
  };
  $$('.subs button').forEach((b) => (b.onclick = () => { next(b.dataset.g); draw(); if (innerWidth < 860) $('#q').scrollIntoView(); }));
  draw();
};

/* ---------- kertas ---------- */
VIEWS.kertas = () => {
  if (S.paper) return `<div id="paper"></div>`;
  return `<div class="ph"><h1>${L('Kertas gaya SPM', 'SPM-style papers')}</h1><p>${L('Soalan dijana baharu setiap kali mengikut struktur kod 3472. Kod set yang sama memberi soalan yang sama, jadi guru boleh memberi satu kod kepada seluruh kelas.', 'Questions are generated fresh each time, following the 3472 structure. The same set code gives the same questions, so a teacher can give one code to a whole class.')}</p></div>
  <div class="papers">${[['k1', L('80 markah, 2 jam', '80 marks, 2 hours'), [[64, L('Bahagian A: 12 soalan, jawab semua', 'Section A: 12 questions, answer all')], [16, L('Bahagian B: 3 soalan, jawab 2', 'Section B: 3 questions, answer 2')]]], ['k2', L('100 markah, 2 jam 30 minit', '100 marks, 2 hours 30 minutes'), [[50, L('Bahagian A: 7 soalan, jawab semua', 'Section A: 7 questions, answer all')], [30, L('Bahagian B: 4 soalan, jawab 3', 'Section B: 4 questions, answer 3')], [20, L('Bahagian C: 4 soalan, jawab 2', 'Section C: 4 questions, answer 2')]]]].map(([k, d, b]) => `<section><h2>${L(...Paper.KIND[k].t)}</h2><p>${d}</p>${b.map(([m, t]) => `<div class="bar"><span>${t}</span><i style="width:${m}%">${m}</i></div>`).join('')}<button type="button" class="btn pri" data-k="${k}">${L('Mula', 'Start')} ${L(...Paper.KIND[k].t)}</button></section>`).join('')}</div>
  <section class="quick"><h2>${L('Ujian pendek', 'Short test')}</h2><p>${L('10 soalan campuran.', '10 mixed questions.')}</p><div class="row"><button type="button" class="btn" data-k="u4">${L('Tingkatan 4', 'Form 4')}</button><button type="button" class="btn" data-k="u5">${L('Tingkatan 5', 'Form 5')}</button></div><label for="code">${L('Kod set (tidak wajib)', 'Set code (optional)')}</label><input id="code" maxlength="8" placeholder="A7K2Q"></section>
  ${S.hist.length ? `<section class="quick"><h2>${L('Keputusan lalu', 'Past results')}</h2>${S.hist.slice(0, 8).map((h) => `<div class="bar"><span>${L(...Paper.KIND[h.k].t)}, ${esc(h.c)}, ${esc(h.d)}</span><i style="width:${Math.max(12, Math.round((100 * h.s) / h.m))}%">${h.s}/${h.m}</i></div>`).join('')}</section>` : ''}
  <p class="fine">${L('Ini bukan soalan SPM sebenar dan bukan ramalan. Bilangan soalan, markah dan masa mengikut format yang diterbitkan; pilihan topik adalah rawak.', 'These are not real SPM questions and not predictions. The number of questions, marks and time follow the published format; topics are chosen at random.')}</p>`;
};
AFTER.kertas = () => {
  if (S.paper) return paperB();
  $$('[data-k]').forEach((b) => (b.onclick = () => { const c = ($('#code').value.toUpperCase().replace(/[^A-Z0-9]/g, '') || newSeed()); S.paper = { k: b.dataset.k, c, t0: Date.now(), st: { a: {}, w: {}, open: false } }; save(); render(); scrollTo(0, 0); }));
};
function paperB() {
  const P = S.paper, K = Paper.KIND[P.k], secs = Paper.build(P.k, P.c), st = P.st, el = $('#paper'), tot = secs.reduce((s, x) => s + x.m, 0); let n = 0; const fields = {};
  const body = secs.map((s, si) => `<section class="psec"><h2>${L(...s.t)} <small>[${s.m} ${L('markah', 'marks')}]</small></h2><p>${L(...s.d)}</p>${s.q.map((q, qi) => { n++; return `<div class="sheet pq2"><h3>${n}. <small>${L(...chap(q.ch).t)}</small></h3>${q.items.map((it, k) => { it.parts.forEach((p, i) => p.f.forEach((f, j) => (fields[`${si}_${qi}_${k}-${i}-${j}`] = f))); return `${q.items.length > 1 ? `<h4>(${['i', 'ii', 'iii', 'iv', 'v'][k]})</h4>` : ''}${qHtml(it, st, { pre: `${si}_${qi}_${k}`, selfMark: true, shut: true })}`; }).join('')}<p class="qs" data-s="${si}_${qi}"></p></div>`; }).join('')}</section>`).join('');
  el.innerHTML = `<div class="pbar"><b>${L(...K.t)}</b><span>${L('Kod', 'Code')} ${esc(P.c)}</span><span id="clk"></span><button type="button" class="btn sm" id="quit">${st.open ? L('Tutup', 'Close') : L('Berhenti', 'Quit')}</button></div>${st.open ? `<section class="result"><div><strong id="sc"></strong><p id="gr"></p></div><p>${L('Jawapan akhir ditanda secara automatik. SPM memberi markah untuk langkah, jadi buka jalan kerja dan tambah markah kerja yang anda layak dapat.', 'Final answers are marked automatically. SPM gives marks for steps, so open the working and add the method marks you earned.')}</p></section>` : `<p class="fine">${L('Sediakan kertas, kalkulator saintifik dan jadual taburan normal (halaman Rumus). Jawapan disimpan secara automatik.', 'Have paper, a scientific calculator and the normal distribution table ready (Formulae page). Answers save automatically.')}</p>`}${body}${st.open ? `<button type="button" class="btn pri" id="again">${L('Set baharu', 'New set')}</button>` : `<div class="row"><button type="button" class="btn pri" id="sub">${L('Hantar dan semak', 'Submit and mark')}</button></div><p class="err" role="status"></p>`}`;
  bindQ(el, st, (k) => fields[k]);
  const clk = () => { const s = Math.max(0, Math.round(((P.t1 || Date.now()) - P.t0) / 1000)), left = K.min * 60 - s, f = (x) => `${Math.floor(x / 3600)}:${String(Math.floor(x / 60) % 60).padStart(2, '0')}:${String(x % 60).padStart(2, '0')}`; $('#clk').textContent = st.open ? L('Masa ', 'Time ') + f(s) : left >= 0 ? L('Baki ', 'Left ') + f(left) : L('Masa tamat, lebih ', 'Time up, over by ') + f(-left); };
  clk(); if (!st.open) timer = setInterval(clk, 1000);
  const tally = () => { let sum = 0; secs.forEach((s, si) => { const v = s.q.map((q, qi) => { const x = q.items.reduce((a, it, k) => a + scoreQ(it, st, `${si}_${qi}_${k}`), 0); $(`[data-s="${si}_${qi}"]`).textContent = `${x} / ${q.m}`; return x; }).sort((a, b) => b - a).slice(0, s.take); sum += v.reduce((a, b) => a + b, 0); }); $('#sc').textContent = `${sum} / ${tot}`; $('#gr').textContent = `${Math.round((100 * sum) / tot)}%`; const h = S.hist.find((x) => x.id === P.t0); if (h) h.s = sum; save(); };
  if (st.open) { tally(); $$('[data-w]', el).forEach((s) => (s.onchange = () => { st.w[s.dataset.w] = +s.value; tally(); })); $('#again').onclick = $('#quit').onclick = () => { S.paper = null; save(); render(); scrollTo(0, 0); }; } else {
    let arm = 0; const twice = (b, msg, fn) => (b.onclick = () => { if (arm === b.id) return fn(); arm = b.id; b.textContent = msg; setTimeout(() => { if (arm === b.id) { arm = 0; } }, 4000); });
    twice($('#sub'), L('Tekan sekali lagi untuk hantar', 'Press again to submit'), () => { st.open = true; P.t1 = Date.now(); S.hist.unshift({ id: P.t0, k: P.k, c: P.c, s: 0, m: tot, d: new Date().toLocaleDateString('en-GB') }); S.hist = S.hist.slice(0, 20); save(); render(); scrollTo(0, 0); });
    twice($('#quit'), L('Pasti? Jawapan akan hilang', 'Sure? Answers will be lost'), () => { S.paper = null; save(); render(); });
  }
}

/* ---------- makmal ---------- */
const labV = {};
VIEWS.makmal = (p, sub) => { const l = LABS.find((x) => x.id === sub) || LABS[0]; return `<h1>${L('Makmal graf', 'Graph lab')}</h1><div class="chips">${LABS.map((x) => `<a href="#makmal--${x.id}" ${x === l ? 'aria-current="page"' : ''}>${L(...x.t)}</a>`).join('')}</div><section class="lab"><div id="lg"></div><div><h2>${L(...l.t)}</h2><p>${L(...l.d)}</p>${l.c.map(([n, a, b, s, v, k]) => `<div class="sl"><label for="s-${k || n}">${mx(`$${n}$`)}</label><input type="range" id="s-${k || n}" min="${a}" max="${b}" step="${s}" value="${(labV[l.id] || {})[k || n] ?? v}"><output></output></div>`).join('')}<dl id="ld"></dl><a class="btn" href="#${l.ch}">${L('Nota bab ini', 'Notes for this chapter')}</a></div></section>`; };
AFTER.makmal = (p, sub) => { const l = LABS.find((x) => x.id === sub) || LABS[0]; const go = () => { const v = {}; $$('.sl input').forEach((e) => { v[e.id.slice(2)] = +e.value; e.nextElementSibling.textContent = nf(+e.value); }); labV[l.id] = v; const [g, d] = l.draw(v); $('#lg').innerHTML = g; $('#ld').innerHTML = d.map(([a, b]) => `<div><dt>${/[\\^_]|^[a-zA-Z]$|^P\(|b\^2/.test(a) ? mx(`$${a}$`) : a}</dt><dd>${mx(`$${b}$`)}</dd></div>`).join(''); }; $$('.sl input').forEach((e) => (e.oninput = go)); go(); };

/* ---------- rumus ---------- */
const RUMUS = [
  [['Algebra', 'Algebra'], [r`x=\frac{-b\pm\sqrt{b^2-4ac}}{2a}`, r`a^m\times a^n=a^{m+n}`, r`a^m\div a^n=a^{m-n}`, r`(a^m)^n=a^{mn}`, r`\log_a mn=\log_a m+\log_a n`, r`\log_a\frac mn=\log_a m-\log_a n`, r`\log_a m^n=n\log_a m`, r`\log_a b=\frac{\log_c b}{\log_c a}`]],
  [['Janjang', 'Progressions'], [r`T_n=a+(n-1)d`, r`S_n=\frac n2[2a+(n-1)d]`, r`T_n=ar^{n-1}`, r`S_n=\frac{a(r^n-1)}{r-1},\ r\neq1`, r`S_\infty=\frac{a}{1-r},\ |r|<1`]],
  [['Kalkulus', 'Calculus'], [r`\frac{d}{dx}(uv)=u\frac{dv}{dx}+v\frac{du}{dx}`, r`\frac{d}{dx}\left(\frac uv\right)=\frac{v\frac{du}{dx}-u\frac{dv}{dx}}{v^2}`, r`\frac{dy}{dx}=\frac{dy}{du}\times\frac{du}{dx}`, r`\int_a^b y\,dx`, r`\int_a^b x\,dy`, r`\pi\int_a^b y^2\,dx`, r`\pi\int_a^b x^2\,dy`]],
  [['Statistik', 'Statistics'], [r`I=\frac{Q_1}{Q_0}\times100`, r`\bar I=\frac{\sum w_iI_i}{\sum w_i}`, r`{}^nP_r=\frac{n!}{(n-r)!}`, r`{}^nC_r=\frac{n!}{(n-r)!\,r!}`, r`P(X=r)={}^nC_r\,p^rq^{n-r}`, r`\mu=np,\ \sigma=\sqrt{npq}`, r`Z=\frac{X-\mu}{\sigma}`]],
  [['Geometri', 'Geometry'], [r`\left(\frac{nx_1+mx_2}{m+n},\ \frac{ny_1+my_2}{m+n}\right)`, r`\tfrac12|(x_1y_2+x_2y_3+x_3y_1)-(x_2y_1+x_3y_2+x_1y_3)|`, r`|${vv('r')}|=\sqrt{x^2+y^2}`, r`\hat{${vv('r')}}=\frac{x${vv('i')}+y${vv('j')}}{\sqrt{x^2+y^2}}`, r`s=r\theta`, r`\tfrac12r^2\theta`]],
  [['Trigonometri', 'Trigonometry'], [r`\sin^2A+\cos^2A=1`, r`\sec^2A=1+\tan^2A`, r`\operatorname{cosec}^2A=1+\cot^2A`, r`\sin2A=2\sin A\cos A`, r`\cos2A=2\cos^2A-1=1-2\sin^2A`, r`\tan2A=\frac{2\tan A}{1-\tan^2A}`, r`\sin(A\pm B)=\sin A\cos B\pm\cos A\sin B`, r`\cos(A\pm B)=\cos A\cos B\mp\sin A\sin B`, r`\tan(A\pm B)=\frac{\tan A\pm\tan B}{1\mp\tan A\tan B}`, r`\frac{a}{\sin A}=\frac{b}{\sin B}=\frac{c}{\sin C}`, r`a^2=b^2+c^2-2bc\cos A`, r`\tfrac12ab\sin C`]],
];
VIEWS.rumus = () => `<h1>${L('Rumus dan jadual normal', 'Formulae and normal table')}</h1><p>${L('Kertas SPM mempunyai senarai rumus di halaman hadapan, tetapi anda perlu tahu rumus mana yang sesuai.', 'SPM papers have a formula list on the front pages, but you need to know which one to use.')}</p><div class="fsheet">${RUMUS.map(([t, a]) => `<section><h2>${L(...t)}</h2>${a.map((x) => `<div>${mx(`$${x}$`)}</div>`).join('')}</section>`).join('')}</div><section class="ztab"><h2>${L('Kebarangkalian hujung atas', 'Upper tail probability')} ${mx('$Q(z)=P(Z>z)$')}</h2><div class="zc"><label for="zz">z</label><input id="zz" inputmode="decimal" value="1.25"><output id="zo"></output></div><div class="scroll"><table><tr><th>z</th>${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => `<th>${d}</th>`).join('')}</tr>${Array.from({ length: 31 }, (_, i) => `<tr><th>${(i / 10).toFixed(1)}</th>${Array.from({ length: 10 }, (_, d) => `<td>${Qz(i / 10 + d / 100).toFixed(4)}</td>`).join('')}</tr>`).join('')}</table></div></section>`;
AFTER.rumus = () => { const f = () => { const z = parseFloat($('#zz').value.replace('−', '-')); $('#zo').innerHTML = isFinite(z) ? mx(`$P(Z>${z})=${fx(Qz(z), 4)}\\qquad P(Z<${z})=${fx(1 - Qz(z), 4)}$`) : ''; }; $('#zz').oninput = f; f(); };

/* ---------- kamus ---------- */
const LNG = { ms: 'Bahasa Melayu', en: 'English', zh: '中文', ta: 'தமிழ்', ar: 'العربية', de: 'Deutsch', ja: '日本語' };
const fold = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[ʿʾ]/g, '');
const kq = { q: '', c: '' };
VIEWS.kamus = () => `<h1>${L('Kamus Matematik Tambahan', 'Additional Mathematics dictionary')}</h1><p>${L(`${KAMUS.length} istilah dalam 7 bahasa. Cari dalam mana-mana bahasa, termasuk pinyin atau romaji.`, `${KAMUS.length} terms in 7 languages. Search in any language, including pinyin or romaji.`)}</p><div class="ks"><div><label for="kq">${L('Cari istilah', 'Search terms')}</label><input id="kq" type="search" value="${esc(kq.q)}" placeholder="terbitan, derivative, 导数"></div><div><label for="kc">${L('Bab', 'Chapter')}</label><select id="kc"><option value="">${L('Semua bab', 'All chapters')}</option>${App.chapters.map((c) => `<option value="${c.id}" ${kq.c === c.id ? 'selected' : ''}>T${c.f} B${c.n}: ${L(...c.t)}</option>`).join('')}</select></div></div><p class="fine"><mark class="uv">${L('belum disahkan', 'unverified')}</mark> ${L('bermaksud terjemahan itu belum ditemui dalam rujukan yang disemak, dan perlu disahkan oleh guru atau penutur bahasa itu.', 'means the translation was not found in the references checked, and needs confirming by a teacher or speaker of that language.')}</p><p id="kn" role="status"></p><div id="kl"></div>`;
AFTER.kamus = () => {
  const go = () => { kq.q = $('#kq').value; kq.c = $('#kc').value; const s = fold(kq.q.trim()), rs = KAMUS.filter((k) => (!kq.c || k[0] === kq.c) && (!s || k.slice(1, 13).some((x) => fold(x).includes(s) || fold(x).replace(/ /g, '').includes(s.replace(/ /g, '')))));
    $('#kn').textContent = `${rs.length} ${L('istilah', 'terms')}`; $('#kl').innerHTML = rs.map((k) => { const un = k[13].split(' '), it = (l, a, b) => `<div><dt>${LNG[l]}</dt><dd><span lang="${l}" ${l === 'ar' ? 'dir="rtl"' : ''}>${esc(a)}</span>${b ? ` <i>${esc(b)}</i>` : ''}${un.includes(l) ? ` <mark class="uv">${L('belum disahkan', 'unverified')}</mark>` : ''}</dd></div>`, c = chap(k[0]);
      return `<article class="kt"><h2>${esc(App.lang === 'ms' ? k[1] : k[2])}</h2><p>${esc(App.lang === 'ms' ? k[2] : k[1])}</p><a href="#${c.id}">T${c.f} B${c.n}</a><dl>${it('zh', k[3], k[4])}${it('ta', k[5], k[6])}${it('ar', k[7], k[8])}${it('de', k[9])}${it('ja', k[10], [k[11], k[12]].filter(Boolean).join(', '))}</dl></article>`; }).join('') || `<p>${L('Tiada padanan. Cuba ejaan lain atau pilih Semua bab.', 'No match. Try another spelling or choose All chapters.')}</p>`; };
  $('#kq').oninput = go; $('#kc').onchange = go; go();
};

/* ---------- permainan ---------- */
const PAIRS = [[r`\frac{d}{dx}(x^n)`, 'nx^{n-1}'], [r`\int x^n\,dx`, r`\frac{x^{n+1}}{n+1}+c`], [r`\sin2A`, r`2\sin A\cos A`], [r`1+\tan^2A`, r`\sec^2A`], [r`\log_a xy`, r`\log_a x+\log_a y`], [r`S_\infty`, r`\frac{a}{1-r}`], [r`s\ (\text{lengkok})`, r`r\theta`], [r`m_1m_2\ (\perp)`, '-1'], [r`{}^nC_r`, r`\frac{n!}{r!(n-r)!}`], [r`{}^nP_r`, r`\frac{n!}{(n-r)!}`], [r`\mu\ (\text{binomial})`, 'np'], [r`\sigma^2\ (\text{binomial})`, 'npq'], [r`\cos2A`, r`1-2\sin^2A`], [r`\alpha+\beta`, r`-\frac ba`], [r`\alpha\beta`, r`\frac ca`], [r`\log_a x^n`, r`n\log_a x`], [r`T_n\ (\text{geometri})`, 'ar^{n-1}'], [r`Z`, r`\frac{X-\mu}{\sigma}`], [r`v`, r`\frac{ds}{dt}`], [r`a\ (\text{pecutan})`, r`\frac{dv}{dt}`], [r`\operatorname{cosec}A`, r`\frac{1}{\sin A}`], [r`(a+\sqrt b)(a-\sqrt b)`, 'a^2-b']];
/* soalan pantas: [soalan, betul, salah, salah] */
const SPRINT = [
  () => { const a = R.int(2, 9), n = R.int(2, 6); return [r`\frac{d}{dx}(${a}x^{${n}})`, co(a * n, n === 2 ? 'x' : `x^{${n - 1}}`), co(a * n, `x^{${n}}`), co(a, n === 2 ? 'x' : `x^{${n - 1}}`)]; },
  () => { const n = R.int(2, 6), k = R.int(2, 5); return [r`\int ${k * (n + 1)}x^{${n}}\,dx`, `${k}x^{${n + 1}}+c`, `${k * (n + 1) * n}x^{${n - 1}}+c`, `${k * (n + 1)}x^{${n + 1}}+c`]; },
  () => { const b = R.int(2, 5), e = R.int(2, 4); return [r`\log_{${b}}${b ** e}`, String(e), String(e + 1), String(b)]; },
  () => { const p = R.pick([2, 3, 5, 7]), a = R.int(2, 6); return [r`\sqrt{${a * a * p}}`, r`${a}\sqrt{${p}}`, r`${p}\sqrt{${a}}`, r`${a * a}\sqrt{${p}}`]; },
  () => { const [d, t] = R.pick([[30, r`\frac{\pi}{6}`], [45, r`\frac{\pi}{4}`], [60, r`\frac{\pi}{3}`], [90, r`\frac{\pi}{2}`], [120, r`\frac{2\pi}{3}`]]); return [`${d}${D}`, t + r`\text{ rad}`, r`\frac{\pi}{${d === 90 ? 3 : d === 60 ? 2 : 5}}\text{ rad}`, r`\frac{3\pi}{4}\text{ rad}`]; },
  () => { const n = R.int(5, 9), k = 2; return [`{}^{${n}}C_{${k}}`, String(nCr(n, k)), String(nPr(n, k)), String(nCr(n, k) + n)]; },
  () => { const a = R.int(2, 7), b = R.int(1, 8), x = R.int(2, 5); return [r`f(x)=${a}x-${b},\ f(${x})`, String(a * x - b), String(a * x + b), String(a * (x - b) === a * x - b ? a * x - b - 1 : a * (x - b))]; },
  () => { const m = R.int(2, 6); return [r`m=${m},\ m_{\perp}`, r`-\frac{1}{${m}}`, r`\frac{1}{${m}}`, String(-m)]; },
];
let G0 = null;
VIEWS.main = () => `<h1>${L('Permainan', 'Games')}</h1><div class="papers"><section><h2>${L('Padan rumus', 'Match the formulae')}</h2><p>${L('Padankan 6 pasangan secepat mungkin.', 'Match 6 pairs as fast as you can.')}</p><p class="fine">${L('Terbaik', 'Best')}: ${S.best.pad ? S.best.pad + ' s' : '-'}</p><button type="button" class="btn pri" data-m="pad">${L('Main', 'Play')}</button></section><section><h2>${L('Pecut 60 saat', '60-second sprint')}</h2><p>${L('Jawab seberapa banyak soalan ringkas yang boleh.', 'Answer as many quick questions as you can.')}</p><p class="fine">${L('Terbaik', 'Best')}: ${S.best.pec ?? '-'}</p><button type="button" class="btn pri" data-m="pec">${L('Main', 'Play')}</button></section></div><section id="game" class="sheet" hidden></section>`;
AFTER.main = () => { $$('[data-m]').forEach((b) => (b.onclick = () => { clearInterval(timer); const g = $('#game'); g.hidden = false; (b.dataset.m === 'pad' ? padan : pecut)(g); g.scrollIntoView({ block: 'nearest' }); })); };
function padan(g) {
  R.seed(newSeed()); const seen = new Set(), P = R.shuffle(PAIRS).slice(0, 6), A = R.shuffle(P.map((p, i) => [i, p[0]])), B = R.shuffle(P.map((p, i) => [i, p[1]])), t0 = Date.now(); let sel = null, ok = 0, miss = 0;
  const col = (a, s) => `<div>${a.map(([i, t]) => `<button type="button" data-i="${i}" data-s="${s}">${mx(`$${App.lang === 'en' ? t.replace('lengkok', 'arc').replace('geometri', 'geometric').replace('pecutan', 'acceleration') : t}$`)}</button>`).join('')}</div>`;
  g.innerHTML = `<div class="match">${col(A, 0)}${col(B, 1)}</div><p role="status" class="gmsg">${L('Pilih satu di kiri dan satu di kanan.', 'Pick one on the left and one on the right.')}</p>`;
  $$('button', g).forEach((b) => (b.onclick = () => { if (b.disabled) return; if (!sel || sel.dataset.s === b.dataset.s) { sel && sel.classList.remove('on'); sel = b; b.classList.add('on'); return; } if (sel.dataset.i === b.dataset.i) { [sel, b].forEach((x) => { x.disabled = true; x.classList.remove('on'); x.classList.add('done'); }); ok++; if (ok === 6) { const s = Math.round((Date.now() - t0) / 1000); if (!S.best.pad || s < S.best.pad) S.best.pad = s; save(); $('.gmsg', g).textContent = L(`Selesai dalam ${s} saat dengan ${miss} kesilapan.`, `Done in ${s} seconds with ${miss} ${miss === 1 ? 'mistake' : 'mistakes'}.`); } } else { miss++; const a = sel; [a, b].forEach((x) => x.classList.add('bad')); setTimeout(() => [a, b].forEach((x) => x.classList.remove('bad')), 450); sel.classList.remove('on'); } sel = null; }));
}
function pecut(g) {
  R.seed(newSeed()); let ok = 0, n = 0, left = 60;
  g.innerHTML = `<div class="pbar"><b id="pl">60</b><span id="ps">0</span></div><div id="pq"></div>`;
  const ask = () => { const q = R.pick(SPRINT)(), o = R.shuffle([...new Set(q.slice(1))]); $('#pq').innerHTML = `<div class="sq">${mx(`$$${q[0]}=\\ ?$$`)}</div><div class="so">${o.map((x) => `<button type="button" class="btn">${mx(`$${x}$`)}</button>`).join('')}</div>`; $$('#pq button').forEach((b, i) => (b.onclick = () => { if (left <= 0) return; n++; const c = o[i] === q[1]; if (c) ok++; $('#ps').textContent = `${ok} / ${n}`; if (c) ask(); else { b.classList.add('bad'); b.disabled = true; $$('#pq button')[o.indexOf(q[1])].classList.add('good'); setTimeout(() => left > 0 && ask(), 900); } })); };
  ask(); timer = setInterval(() => { if (!$('#pl')) return clearInterval(timer); left--; $('#pl').textContent = left; if (left <= 0) { clearInterval(timer); if (ok > (S.best.pec || 0)) S.best.pec = ok; save(); $('#pq').innerHTML = `<p class="verdict ok">${L(`Masa tamat. ${ok} betul daripada ${n}.`, `Time is up. ${ok} correct out of ${n}.`)}</p>`; } }, 1000);
}

/* ---------- profil ---------- */
VIEWS.profil = () => { const tot = Object.values(S.pr).reduce((a, b) => [a[0] + b[0], a[1] + b[1]], [0, 0]); return `<h1>${S.name ? esc(S.name) : L('Tetamu', 'Guest')}</h1><p>${L(`${tot[0]} betul daripada ${tot[1]} soalan latihan.`, `${tot[0]} correct out of ${tot[1]} practice questions.`)}</p><section class="quick"><h2>${L('Penguasaan mengikut bab', 'Mastery by chapter')}</h2>${App.chapters.map((c) => `<a class="bar" href="#${c.id}--latihan"><span>T${c.f} B${c.n}: ${L(...c.t)}</span><i style="width:${Math.max(9, Math.round(mastery(c) * 100))}%">${Math.round(mastery(c) * 100)}%</i></a>`).join('')}<p class="fine">${L('Setiap subtopik penuh selepas 2 jawapan betul.', 'Each subtopic is full after 2 correct answers.')}</p></section><p class="warn"><b>${L('Akaun awan belum disambungkan.', 'Cloud accounts are not connected yet.')}</b> ${L('Kemajuan disimpan dalam pelayar ini sahaja dan akan hilang jika data pelayar dipadam.', 'Progress is kept in this browser only and is lost if browser data is cleared.')}</p><div class="row"><button type="button" class="btn" id="out">${L('Tukar pengguna', 'Switch user')}</button><button type="button" class="btn" id="rst">${L('Padam kemajuan', 'Delete progress')}</button></div>`; };
AFTER.profil = () => { $('#out').onclick = () => { S.name = null; save(); render(); }; let a = 0; $('#rst').onclick = (e) => { if (!a) { a = 1; e.target.textContent = L('Tekan sekali lagi untuk padam', 'Press again to delete'); return; } Object.assign(S, { pr: {}, hist: [], paper: null, prac: null, best: {} }); save(); render(); toast(L('Kemajuan dipadam.', 'Progress deleted.')); }; };

addEventListener('hashchange', () => { render(); scrollTo(0, 0); });
render();
if ('serviceWorker' in navigator && window.top === window && location.protocol === 'https:' && !/claude/.test(location.host)) navigator.serviceWorker.register('sw.js').catch(() => {});
