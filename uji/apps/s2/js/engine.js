/* Enjin soalan sejarah: menukar kandungan SJ[tahun] (js/t4.js, t5.js, t6.js) kepada nota dan soalan.
   Setiap soalan: { q, choices, answer, alts, others, steps, kbat, unit, unitTitle, key }
   Untuk menambah topik atau soalan, sunting fail kandungan sahaja. Enjin ini tidak perlu diubah. */
(function () {
  const SJ = window.SJ, CFG = window.SJ_CONFIG || {};
  const YEARS = CFG.years || [4, 5, 6];
  const V = window.V;
  const L = window.LANG ? window.LANG.L : (ms) => ms; // teks mengikut bahasa paparan (js/lang.js)

  // ---------- rawak berbenih (kod set yang sama = kertas yang sama) ----------
  function hashStr(s) { let h = 1779033703 ^ s.length; for (let i = 0; i < s.length; i++) { h = Math.imul(h ^ s.charCodeAt(i), 3432918353); h = (h << 13) | (h >>> 19); } return h >>> 0; }
  function mulberry32(a) { return function () { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  let rnd = Math.random;
  const R = {
    seed(s) { rnd = s == null ? Math.random : mulberry32(hashStr(String(s))); },
    r: () => rnd(),
    int: (a, b) => Math.floor(rnd() * (b - a + 1)) + a,
    pick: (a) => a[Math.floor(rnd() * a.length)],
    chance: (p) => rnd() < p,
    shuffle(a) { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; },
  };

  // ---------- nota ----------
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const inline = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\*(.+?)\*/g, '<i>$1</i>');
  const box = (cls, title, html) => `<div class="nbox ${cls}"><div class="nbox-t">${title}</div>${html}</div>`;
  function renderNotes(src) {
    const out = []; let list = [], table = [];
    const flush = () => {
      if (list.length) { out.push(`<ul>${list.map((x) => `<li>${x}</li>`).join('')}</ul>`); list = []; }
      if (table.length) { out.push(`<div class="scroll"><table class="ntable txt">${table.map((r, i) => `<tr>${r.map((c) => (i ? `<td>${c}</td>` : `<th>${c}</th>`)).join('')}</tr>`).join('')}</table></div>`); table = []; }
    };
    src.trim().split('\n').forEach((raw) => {
      const s = raw.trim(); if (!s) return;
      if (s.startsWith('- ')) { if (table.length) flush(); list.push(inline(s.slice(2))); return; }
      if (s[0] === '|') { if (list.length) flush(); table.push(s.split('|').slice(1, -1).map(inline)); return; }
      flush();
      const rest = s.slice(1).trim();
      if (s.startsWith('# ')) out.push(`<h4>${inline(rest)}</h4>`);
      else if (s[0] === '!') out.push(box('ingat', L('📌 Ingat', '📌 Remember'), inline(rest)));
      else if (s.startsWith('* ')) out.push(box('tip', L('💡 Tip', '💡 Tip'), inline(rest)));
      else if (s[0] === '~') out.push(box('salah', L('⚠️ Kesilapan lazim', '⚠️ Common mistake'), inline(rest)));
      else if (s[0] === '?') { const [q, a] = rest.split('|'); out.push(box('kbatbox', L('🧠 Fikir', '🧠 Think'), `<p class="cq">${inline(q)}</p><details><summary>${L('Lihat cadangan jawapan', 'See a suggested answer')}</summary><p>${inline(a)}</p></details>`)); }
      else if (s[0] === '@') out.push(`<div class="nvis1">${V[rest] ? V[rest]() : ''}</div>`);
      else out.push(`<p>${inline(s)}</p>`);
    });
    flush();
    return out.join('\n');
  }
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const sortTl = (tl) => [...tl].sort((a, b) => +a[0] - +b[0]);
  function notesOf(u) {
    let h = renderNotes(u.n);
    if ((u.tl || []).length >= 3) h += `<h4>${L('🕰️ Garis masa', '🕰️ Timeline')}</h4><ol class="tline">${sortTl(u.tl).map(([y, e]) => `<li><b>${y}</b><span>${inline(cap(e))}</span></li>`).join('')}</ol>`;
    const cuba = u.p.slice(0, 3).map((g) => [g.q.replace('{c}', g.i[0][0]), first(g.i[0][1])]);
    h += box('cuba', L('✏️ Cuba sendiri', '✏️ Try it yourself'), `<ol>${cuba.map(([q, a]) => `<li>${q} <details><summary>${L('Jawapan', 'Answer')}</summary> <b>${a}</b></details></li>`).join('')}</ol>`);
    return h;
  }
  const KATA = () => L([['Mengapakah', 'Beri sebab. Mulakan dengan "kerana" atau "supaya".'], ['Bagaimanakah', 'Terangkan cara atau langkah.'], ['Apakah kesan', 'Nyatakan apa yang berlaku selepas peristiwa itu.'], ['Bandingkan', 'Cari persamaan dan perbezaan.'], ['Ramalkan', 'Fikirkan apa yang mungkin berlaku, berdasarkan bukti.'], ['Cadangkan', 'Beri idea yang munasabah dan sebabnya.']],
    [['Why (<i>Mengapakah</i>)', 'Give reasons. Begin with "because" or "so that".'], ['How (<i>Bagaimanakah</i>)', 'Explain the way or the steps.'], ['What are the effects (<i>Apakah kesan</i>)', 'State what happened after the event.'], ['Compare (<i>Bandingkan</i>)', 'Find what is the same and what is different.'], ['Predict (<i>Ramalkan</i>)', 'Think about what might happen, based on evidence.'], ['Suggest (<i>Cadangkan</i>)', 'Give a sensible idea and the reason for it.']]);
  const LANGKAH = () => L(['Baca soalan dua kali.', 'Gariskan kata tugas dan kata kunci.', 'Ingat semula fakta daripada nota.', 'Tolak pilihan yang tidak munasabah, kemudian pilih jawapan terbaik.'], ['Read the question twice.', 'Underline the task word and the key words.', 'Recall the facts from the notes.', 'Rule out the choices that do not make sense, then choose the best answer.']);
  const kbatNotes = (t) => `<p>${L('<b>KBAT</b> bermaksud <b>Kemahiran Berfikir Aras Tinggi</b>. Soalan KBAT tidak cukup dijawab dengan hafalan. Kita perlu berfikir, memberi sebab dan membuat kesimpulan.', '<b>KBAT</b> (<i>Kemahiran Berfikir Aras Tinggi</i>) means <b>Higher Order Thinking Skills</b>. Memorising is not enough to answer a KBAT question. We need to think, give reasons and draw conclusions.')}</p>
    <h4>${L('Kata tugas yang perlu difahami', 'Task words to understand')}</h4>
    <div class="scroll"><table class="ntable txt"><tr><th>${L('Kata tugas', 'Task word')}</th><th>${L('Apa yang perlu dibuat', 'What to do')}</th></tr>${KATA().map(([a, b]) => `<tr><td><b>${a}</b></td><td>${b}</td></tr>`).join('')}</table></div>
    ${box('tip', L('💡 Empat langkah menjawab', '💡 Four steps to answer'), `<ol>${LANGKAH().map((x) => `<li>${x}</li>`).join('')}</ol>`)}
    ${box('kbatbox', L('🧠 Contoh soalan', '🧠 Sample questions'), `${SJ[t].slice(0, 3).map((u) => `<p class="cq">${u.k[0][0]}</p><details><summary>${L('Lihat jawapan', 'See the answer')}</summary><p><b>${u.k[0][1]}</b>. ${u.k[0][3]}</p></details>`).join('')}`)}`;

  // ---------- bina kolam soalan ----------
  const first = (a) => a.split('|')[0];
  const uniq = (a) => [...new Set(a)];
  const ROMAN = ['I', 'II', 'III', 'IV'];
  const mcq = (ans, wrong) => R.shuffle([ans, ...R.shuffle(uniq(wrong).filter((x) => x !== ans)).slice(0, 3)]);

  function poolOf(u) { // penerangan ringkas setiap soalan yang boleh dijana, tanpa menggunakan R
    if (u._pool) return u._pool;
    const pool = [], ms = u._ms; // ms: topik yang sama dalam bahasa Melayu, supaya jawapan Melayu turut diterima
    u.p.forEach((g, gi) => g.i.forEach((it, j) => pool.push({ key: `p${gi}.${j}`, w: 0, subj: !g.o, make: (subj) => {
      const [clue, a, why] = it, ans = first(a), all = uniq(g.i.map((x) => first(x[1])));
      const same = new Set(a.toLowerCase().split('|'));
      const others = all.filter((x) => x !== ans && !same.has(x.toLowerCase()));
      return { q: g.q.replace('{c}', clue), answer: ans, alts: [...a.split('|'), ...(ms ? ms.p[gi].i[j][1].split('|') : [])], others: ms ? [...others, ...uniq(ms.p[gi].i.map((x) => first(x[1]))).filter((x) => !ms.p[gi].i[j][1].split('|').includes(x))] : others, choices: subj ? [] : mcq(ans, [...others, ...(g.x || []).filter((x) => !same.has(x.toLowerCase()))]), steps: [`${L('Kata kunci', 'Key words')}: <i>${clue}</i>`, `${L('Jawapan', 'Answer')}: <b>${ans}</b>`, why].filter(Boolean) };
    } })));
    const T = u.tf.filter((x) => x[1]), F = u.tf.filter((x) => !x[1]);
    u.tf.forEach(([s, ok, why], j) => pool.push({ key: `tf${j}`, w: 0.45, subj: false, make: () => ({ q: `${L('Adakah pernyataan ini betul atau salah?', 'Is this statement true or false?')}<div class="stmt">${s}</div>`, answer: ok ? L('Betul', 'True') : L('Salah', 'False'), choices: L(['Betul', 'Salah'], ['True', 'False']), steps: [why] }) }));
    if (F.length >= 3) T.forEach((s, j) => pool.push({ key: `ty${j}`, w: 0.2, subj: false, make: () => ({ q: L('Antara pernyataan berikut, yang manakah <b>benar</b>?', 'Which of these statements is <b>true</b>?'), answer: s[0], choices: mcq(s[0], F.map((x) => x[0])), steps: [s[2]] }) }));
    if (T.length >= 3) F.forEach((s, j) => pool.push({ key: `tn${j}`, w: 0.2, subj: false, make: () => ({ q: L('Antara pernyataan berikut, yang manakah <b>tidak benar</b>?', 'Which of these statements is <b>not true</b>?'), answer: s[0], choices: mcq(s[0], T.map((x) => x[0])), steps: [s[2]] }) }));
    if (T.length >= 2 && F.length >= 2) pool.push({ key: 'rom', w: 0.1, subj: false, make: () => {
      const four = R.shuffle([...R.shuffle(T).slice(0, 2), ...R.shuffle(F).slice(0, 2)]);
      const pair = (a, b) => `${ROMAN[a]} ${L('dan', 'and')} ${ROMAN[b]}`, idx = four.map((x, i) => (x[1] ? i : -1)).filter((i) => i >= 0), ans = pair(idx[0], idx[1]);
      const all = [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]].map(([a, b]) => pair(a, b));
      return { q: `${L('Pilih dua pernyataan yang <b>benar</b>.', 'Choose the two statements that are <b>true</b>.')}<div class="stmts">${four.map((x, i) => `<div><b>${ROMAN[i]}</b> ${x[0]}</div>`).join('')}</div>`, answer: ans, choices: mcq(ans, all), steps: four.map((x, i) => `${ROMAN[i]}: ${x[1] ? L('benar', 'true') : L('tidak benar', 'not true')}. ${x[2]}`) };
    } });
    const tl = u.tl || [], ys = uniq(tl.map((x) => x[0]));
    tl.forEach(([y, e], j) => pool.push({ key: `tl${j}`, w: 0, subj: true, make: (subj) => {
      const near = [-12, -7, -3, 4, 8, 11, 15].map((d) => String(+y + d)).filter((v) => +v < 2025);
      const real = R.shuffle(ys.filter((v) => v !== y)).slice(0, 3);
      const wrong = [...real, ...R.shuffle(near.filter((v) => !ys.includes(v)))].slice(0, 3);
      return { q: L(`Pada tahun berapakah <b>${e}</b>?`, `In which year did this happen? <b>${cap(e)}</b>`), answer: y, alts: [y], others: ys.filter((v) => v !== y), choices: subj ? [] : R.shuffle([y, ...wrong]), steps: [`${cap(e)}: <b>${y}</b>`, ys.length > 1 ? `${L('Lihat garis masa', 'See the timeline')}: ${sortTl(tl).map((x) => x[0]).filter((v, i, a) => a.indexOf(v) === i).join(' → ')}` : ''].filter(Boolean) };
    } }));
    if (ys.length >= 4) ['awal', 'akhir'].forEach((w) => pool.push({ key: 'tl' + w, w: 0.1, subj: false, make: () => {
      const seen = new Set(), four = R.shuffle(tl).filter((x) => !seen.has(x[0]) && seen.add(x[0])).slice(0, 4), s = sortTl(four), a = w === 'awal' ? s[0] : s[3];
      return { q: L(`Antara peristiwa berikut, yang manakah berlaku <b>paling ${w}</b>?`, `Which of these events happened <b>${w === 'awal' ? 'first' : 'last'}</b>?`), answer: cap(a[1]), choices: R.shuffle(four.map((x) => cap(x[1]))), steps: s.map((x) => `${x[0]}: ${cap(x[1])}`) };
    } }));
    u.k.forEach(([q, a, wrong, why], j) => pool.push({ key: `k${j}`, w: 0, kbat: true, subj: false, make: () => ({ q, answer: a, choices: mcq(a, wrong), steps: [why] }) }));
    return (u._pool = pool);
  }
  const realize = (u, d, subj) => ({ ...d.make(subj), kbat: !!d.kbat, subj, unit: u.id, unitTitle: u.title, key: u.id + ':' + d.key });

  const COLORS = ['#ff7a59', '#4c9aff', '#36b37e', '#ffab00', '#6554c0', '#00b8d9', '#ff5d8f', '#8bc34a', '#e5484d', '#a259ff', '#0d9488', '#c2410c'];
  const C = {};
  function susun() { // dipanggil semula apabila bahasa ditukar
    YEARS.forEach((t) => {
      const units = SJ[t].map((u, i) => ({ id: u.id, title: u.title, icon: u.icon, color: COLORS[i % COLORS.length], data: u, notes: () => notesOf(u) }));
      units.push({ id: 'kbat', title: L('Cabaran KBAT', 'KBAT Challenge'), icon: '🧠', color: '#24304f', kbat: true, notes: () => kbatNotes(t) });
      C[t] = { units };
    });
  }
  susun(); if (window.LANG) window.LANG.onSet.push(susun);

  /* Pilih n soalan tanpa ulangan. mode: 'all' | 'kbat'. kbatShare = nisbah KBAT (objektif sahaja). used = kunci yang sudah diambil. */
  function build(t, ids, n, { subj = false, mode = 'all', kbatShare = 0, used = new Set() } = {}) {
    const kOnly = mode === 'kbat' || (ids.length === 1 && ids[0] === 'kbat');
    const want = kOnly || ids.every((i) => i === 'kbat') ? SJ[t].filter((u) => kOnly && ids.includes('kbat') ? true : ids.includes(u.id)) : SJ[t].filter((u) => ids.includes(u.id));
    const order = R.shuffle(want);
    const q = order.map((u) => {
      const p = poolOf(u).filter((d) => !used.has(u.id + ':' + d.key) && (subj ? d.subj : true)).map((d) => [R.r() + d.w, d]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
      return { u, n: kOnly ? [] : p.filter((d) => !d.kbat), k: subj ? [] : p.filter((d) => d.kbat) };
    });
    const out = [], nK = kOnly ? n : subj ? 0 : Math.round(n * kbatShare);
    const take = (f, m) => { let i = 0, idle = 0; const got = []; while (got.length < m && idle < q.length) { const x = q[i++ % q.length], d = x[f].shift(); if (!d) { idle++; continue; } idle = 0; used.add(x.u.id + ':' + d.key); got.push(realize(x.u, d, subj)); } return got; };
    out.push(...take('k', nK));
    if (!kOnly) { R.shuffle(q).forEach((x, i) => (q[i] = x)); out.push(...take('n', n - out.length)); }
    return R.shuffle(out);
  }

  // ---------- semakan jawapan bertulis ----------
  const norm = (s) => String(s).toLowerCase().replace(/<[^>]+>/g, '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/['’‘`".,;:()!?]/g, '').replace(/[-–/]/g, ' ').replace(/\s+/g, ' ').trim();
  const HON = /\b(tan sri|datuk seri|dato seri|tun|dato|datuk|sultan|tuanku|tunku|haji|dr|sir|raja)\b/g, SOFT = /\b(tan sri|datuk seri|dato seri|tun|dato|datuk|haji|dr|sir|yab|encik|the|a|an)\b/g;
  const strip = (s, re) => s.replace(re, ' ').replace(/\s+/g, ' ').trim();
  function lev(a, b) { const m = a.length, n = b.length; if (Math.abs(m - n) > 3) return 9; let p = Array.from({ length: n + 1 }, (_, i) => i); for (let i = 1; i <= m; i++) { const c = [i]; for (let j = 1; j <= n; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = c; } return p[n]; }
  const TITLES = ['tunku', 'tuanku', 'sultan'];
  function forms(a) { const n = norm(a), s = strip(n, HON), f = [n]; if (s && s !== n && s.split(' ').length >= 2) f.push(s); return f; }
  function check(q, input) {
    const u0 = norm(input); if (!u0) return false;
    const alts = (q.alts || [q.answer]).flatMap(forms), oth = (q.others || []).flatMap(forms).filter((o) => !alts.includes(o));
    const us = uniq([u0, strip(u0, SOFT)]).filter(Boolean);
    const an = norm(q.answer).split(' '), ut = u0.split(' ');
    for (const x of TITLES) if (ut.includes(x) && !an.includes(x) && TITLES.some((y) => an.includes(y))) return false; // Tunku lawan Tuanku
    if (us.some((u) => alts.includes(u))) return true;
    if (us.some((u) => oth.includes(u))) return false;
    if (/\d/.test(norm(q.answer)) && !/[a-z]{4}/.test(norm(q.answer))) return false; // tahun dan nombor mesti tepat
    const sq = (s) => s.replace(/ /g, '');
    if (us.some((u) => alts.some((a) => sq(a) === sq(u)))) return true;
    const best = (u, arr) => Math.min(9, ...arr.map((a) => lev(u, a)));
    for (const u of us) {
      const d = best(u, alts), lim = u.length >= 9 ? 2 : u.length >= 5 ? 1 : 0;
      if (d <= lim && d < best(u, oth)) return true;
      const w = u.split(' ');
      for (const a of alts) if (a.length >= 4 && (' ' + u + ' ').includes(' ' + a + ' ') && w.length <= a.split(' ').length + 2 && !/\b(bukan|tidak|dan|atau|not|and|or|no)\b/.test(strip(u, new RegExp('\\b' + a.replace(/[^a-z0-9 ]/g, '') + '\\b', 'g'))) && !oth.some((o) => (' ' + u + ' ').includes(' ' + o + ' '))) return true;
    }
    return false;
  }

  window.ENGINE = { R, build, check, poolOf, realize, first, cap, uniq, years: YEARS, norm };
  window.CURRICULUM = C;
})();
