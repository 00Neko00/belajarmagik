/* Enjin soalan Bahasa Melayu Menengah: menukar kandungan BM[tingkatan] (js/t1.js hingga t5.js dan komsas.js) kepada nota dan soalan.
   Setiap topik: { id, icon, title, n nota, p kumpulan petunjuk, e soalan objektif, r petikan, tf betul/salah, k KBAT, nokamus }
   Setiap soalan: { q, passage, choices, answer, alts, others, steps, kbat, unit, unitTitle, key, strict }
   Untuk menambah topik atau soalan, sunting fail kandungan sahaja. */
(function () {
  const BM = window.BM, CFG = window.BMM_CONFIG || {};
  const YEARS = CFG.years || [1, 2, 3, 4, 5];
  const V = window.V;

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
      else if (s[0] === '!') out.push(box('ingat', '📌 Ingat', inline(rest)));
      else if (s.startsWith('* ')) out.push(box('tip', '💡 Tip', inline(rest)));
      else if (s[0] === '~') out.push(box('salah', '⚠️ Kesilapan lazim', inline(rest)));
      else if (s[0] === '?') { const [q, a] = rest.split('|'); out.push(box('kbatbox', '🧠 Fikir', `<p class="cq">${inline(q)}</p><details><summary>👀 Tunjuk jawapan</summary><p>${inline(a)}</p></details>`)); }
      else if (s[0] === '@') out.push(`<div class="nvis1">${V[rest] ? V[rest]() : ''}</div>`);
      else out.push(`<p>${inline(s)}</p>`);
    });
    flush();
    return out.join('\n');
  }
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  // tiga contoh rawak, berlainan setiap kali nota dibuka
  const acak = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  function contohOf(u) { // empat contoh berserta jawapan
    const g = acak(u.p).map((x) => acak(x.i).map((y) => [x.q.replace('{c}', y[0]), first(y[1])])), out = [];
    for (let k = 0; out.length < 4 && k < 12; k++) for (const x of g) if (x[k] && out.length < 4) out.push(x[k]);
    return `<ul class="contoh-l">${out.map(([q, a]) => `<li><p class="cuba-s">${q}</p><p class="contoh-j">➜ <b>${a}</b></p></li>`).join('')}</ul>`;
  }
  function cubaOf(u) {
    const g = u.p.map((x) => acak(x.i).map((y) => [x.q.replace('{c}', y[0]), first(y[1]), y[2]])), out = [];
    for (let k = 0; out.length < 3 && k < 9; k++) for (const x of acak(g)) if (x[k] && out.length < 3) out.push(x[k]);
    return `<ol>${out.map(([q, a, why]) => `<li><p class="cuba-s">${q}</p><details><summary>👀 Tunjuk jawapan</summary><p class="cuba-j"><b>${a}</b>${why ? `<br>${why}` : ''}</p></details></li>`).join('')}</ol>`;
  }
  function notesOf(u) {
    let h = renderNotes(u.n);
    h += box('contoh', '📖 Contoh', `<div class="cuba-list">${contohOf(u)}</div><button type="button" class="btn sm" data-act="cuba-lain" data-j="contoh">🔄 Contoh lain</button>`);
    h += box('cuba', '✏️ Cuba sendiri', `<div class="cuba-list">${cubaOf(u)}</div><button type="button" class="btn sm" data-act="cuba-lain" data-j="cuba">🔄 Contoh lain</button>`);
    return h;
  }
  const kbatNotes = (t) => `<p><b>KBAT</b> bermaksud <b>Kemahiran Berfikir Aras Tinggi</b>. Jawapannya tidak disalin terus daripada petikan. Kita perlu menilai, memberi sebab dan mengaitkan petikan dengan kehidupan.</p>
    <h4>Kata tugas yang perlu difahami</h4>
    <div class="scroll"><table class="ntable txt"><tr><th>Kata tugas</th><th>Apa yang perlu dibuat</th></tr>
    <tr><td><b>Pada pendapat anda</b></td><td>Beri pandangan sendiri dan sebabnya. Jangan salin petikan.</td></tr>
    <tr><td><b>Mengapakah</b></td><td>Beri sebab. Gunakan "kerana", "supaya" atau "oleh sebab".</td></tr>
    <tr><td><b>Jika anda ...</b></td><td>Letakkan diri dalam situasi itu, kemudian nyatakan tindakan dan alasannya.</td></tr>
    <tr><td><b>Bandingkan</b></td><td>Cari persamaan dan perbezaan.</td></tr>
    <tr><td><b>Apakah pengajaran</b></td><td>Mulakan dengan "Kita hendaklah" atau "Kita janganlah".</td></tr>
    <tr><td><b>Cadangkan</b></td><td>Beri idea yang munasabah dan huraikan kesannya.</td></tr></table></div>
    ${box('tip', '💡 Empat langkah menjawab', '<ol><li>Baca soalan dahulu, kemudian baca petikan.</li><li>Gariskan kata tugas dan kata kunci.</li><li>Cari bukti dalam petikan atau karya.</li><li>Tulis isi, huraian dan contoh dalam ayat yang lengkap.</li></ol>')}
    ${box('kbatbox', '🧠 Contoh soalan', `${acak(BM[t]).slice(0, 3).map((u) => acak(u.k)[0]).map((k) => `<p class="cq">${k[0]}</p><details><summary>👀 Tunjuk jawapan</summary><p><b>${k[1]}</b>. ${k[3]}</p></details>`).join('')}`)}`;

  // ---------- bina kolam soalan ----------
  const first = (a) => a.split('|')[0];
  const uniq = (a) => [...new Set(a)];
  const ROMAN = ['I', 'II', 'III', 'IV'];
  const mcq = (ans, wrong) => R.shuffle([ans, ...R.shuffle(uniq(wrong).filter((x) => x !== ans)).slice(0, 3)]);

  function poolOf(u) { // penerangan ringkas setiap soalan yang boleh dijana, tanpa menggunakan R
    if (u._pool) return u._pool;
    const pool = [];
    u.p.forEach((g, gi) => g.i.forEach((it, j) => pool.push({ key: `p${gi}.${j}`, w: 0, subj: !g.o, make: (subj) => {
      const [clue, a, why] = it, ans = first(a), all = uniq(g.i.map((x) => first(x[1])));
      const same = new Set(a.toLowerCase().split('|'));
      const others = all.filter((x) => x !== ans && !same.has(x.toLowerCase()));
      return { q: g.q.replace('{c}', clue), answer: ans, alts: a.split('|'), clue, others, choices: subj ? [] : mcq(ans, [...others, ...(g.x || []).filter((x) => !same.has(x.toLowerCase()))]), steps: [`Kata kunci: <i>${clue}</i>`, `Jawapan: <b>${ans}</b>`, why].filter(Boolean) };
    } })));
    const tf = u.tf || [], T = tf.filter((x) => x[1]), F = tf.filter((x) => !x[1]);
    tf.forEach(([s, ok, why], j) => pool.push({ key: `tf${j}`, w: 0.45, subj: false, make: () => ({ q: `Adakah pernyataan ini betul atau salah?<div class="stmt">${s}</div>`, answer: ok ? 'Betul' : 'Salah', choices: ['Betul', 'Salah'], steps: [why] }) }));
    if (F.length >= 3) T.forEach((s, j) => pool.push({ key: `ty${j}`, w: 0.2, subj: false, make: () => ({ q: 'Antara pernyataan berikut, yang manakah <b>benar</b>?', answer: s[0], choices: mcq(s[0], F.map((x) => x[0])), steps: [s[2]] }) }));
    if (T.length >= 3) F.forEach((s, j) => pool.push({ key: `tn${j}`, w: 0.2, subj: false, make: () => ({ q: 'Antara pernyataan berikut, yang manakah <b>tidak benar</b>?', answer: s[0], choices: mcq(s[0], T.map((x) => x[0])), steps: [s[2]] }) }));
    if (T.length >= 2 && F.length >= 2) pool.push({ key: 'rom', w: 0.1, subj: false, make: () => {
      const four = R.shuffle([...R.shuffle(T).slice(0, 2), ...R.shuffle(F).slice(0, 2)]);
      const pair = (a, b) => `${ROMAN[a]} dan ${ROMAN[b]}`, idx = four.map((x, i) => (x[1] ? i : -1)).filter((i) => i >= 0), ans = pair(idx[0], idx[1]);
      const all = [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]].map(([a, b]) => pair(a, b));
      return { q: `Pilih dua pernyataan yang <b>benar</b>.<div class="stmts">${four.map((x, i) => `<div><b>${ROMAN[i]}</b> ${x[0]}</div>`).join('')}</div>`, answer: ans, choices: mcq(ans, all), steps: four.map((x, i) => `${ROMAN[i]}: ${x[1] ? 'benar' : 'tidak benar'}. ${x[2]}`) };
    } });
    (u.e || []).forEach(([q, a, wrong, why], j) => pool.push({ key: `e${j}`, w: 0, subj: false, make: () => ({ q, answer: a, choices: mcq(a, wrong), steps: [why].filter(Boolean) }) }));
    (u.r || []).forEach((r, ri) => r.i.forEach(([q, a, wrong, why], j) => pool.push({ key: `r${ri}.${j}`, w: 0, subj: false, make: () => ({ q, passage: r.t, pkey: `${u.id}:${ri}`, answer: a, choices: mcq(a, wrong), steps: [why].filter(Boolean) }) })));
    u.k.forEach(([q, a, wrong, why], j) => pool.push({ key: `k${j}`, w: 0, kbat: true, subj: false, make: () => ({ q, answer: a, choices: mcq(a, wrong), steps: [why] }) }));
    return (u._pool = pool);
  }
  const realize = (u, d, subj) => ({ ...d.make(subj), kbat: !!d.kbat, subj, strict: u.id !== 'komsas', bidal: /^peribahasa/.test(u.id), unit: u.id, unitTitle: u.title, key: u.id + ':' + d.key });

  const COLORS = ['#ff7a59', '#4c9aff', '#36b37e', '#ffab00', '#6554c0', '#00b8d9', '#ff5d8f', '#8bc34a', '#e5484d', '#a259ff', '#0d9488', '#c2410c'];
  const C = {};
  YEARS.forEach((t) => {
    const units = BM[t].map((u, i) => ({ id: u.id, title: u.title, icon: u.icon, color: COLORS[i % COLORS.length], data: u, notes: () => notesOf(u) }));
    units.push({ id: 'kbat', title: 'Cabaran KBAT', icon: '🧠', color: '#24304f', kbat: true, notes: () => kbatNotes(t) });
    C[t] = { units };
  });

  /* Pilih n soalan tanpa ulangan. mode: 'all' | 'kbat'. kbatShare = nisbah KBAT (objektif sahaja). used = kunci yang sudah diambil. */
  function group(qs) { // soalan daripada petikan yang sama disusun berturut-turut
    const out = [], seen = new Set();
    qs.forEach((q) => { if (!q.pkey) { out.push(q); return; } if (seen.has(q.pkey)) return; seen.add(q.pkey); out.push(...qs.filter((x) => x.pkey === q.pkey)); });
    return out;
  }
  function build(t, ids, n, { subj = false, mode = 'all', kbatShare = 0, used = new Set() } = {}) {
    const kOnly = mode === 'kbat' || (ids.length === 1 && ids[0] === 'kbat');
    const want = kOnly || ids.every((i) => i === 'kbat') ? BM[t].filter((u) => kOnly && ids.includes('kbat') ? true : ids.includes(u.id)) : BM[t].filter((u) => ids.includes(u.id));
    const order = R.shuffle(want);
    const q = order.map((u) => {
      const p = poolOf(u).filter((d) => !used.has(u.id + ':' + d.key) && (subj ? d.subj : true)).map((d) => [R.r() + d.w, d]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
      return { u, n: kOnly ? [] : p.filter((d) => !d.kbat), k: subj ? [] : p.filter((d) => d.kbat) };
    });
    const out = [], nK = kOnly ? n : subj ? 0 : Math.round(n * kbatShare);
    const take = (f, m) => { let i = 0, idle = 0; const got = []; while (got.length < m && idle < q.length) { const x = q[i++ % q.length], d = x[f].shift(); if (!d) { idle++; continue; } idle = 0; used.add(x.u.id + ':' + d.key); got.push(realize(x.u, d, subj)); } return got; };
    out.push(...take('k', nK));
    if (!kOnly) { R.shuffle(q).forEach((x, i) => (q[i] = x)); out.push(...take('n', n - out.length)); }
    return group(R.shuffle(out));
  }

  // ---------- semakan jawapan bertulis ----------
  // Ejaan, imbuhan, jarak dan tanda sempang diuji dalam Bahasa Melayu, jadi jawapan mesti dieja dengan tepat.
  // Huruf besar atau kecil, tanda baca dan jarak berlebihan tidak dikira. Nama dan karya KOMSAS dibenarkan silap kecil.
  const norm = (s) => String(s).toLowerCase().replace(/<[^>]+>/g, '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[\u2010-\u2015]/g, '-').replace(/['’‘`"“”.,;:()!?]/g, '').replace(/[+/]/g, ' ').replace(/\s*-\s*/g, '-').replace(/\s+/g, ' ').trim();
  const soft = (s) => norm(s).replace(/-/g, ' ').replace(/\s+/g, ' ').trim();
  const HON = /\b(tan sri|datuk seri|dato seri|tun|dato|datuk|haji|hj|dr|sir)\b/g;
  const strip = (s, re) => s.replace(re, ' ').replace(/\s+/g, ' ').trim();
  const banding = (s) => s.replace(/^(bagai|seperti|umpama|laksana|bak|ibarat|macam) /, 'bagai ');
  function lev(a, b) { const m = a.length, n = b.length; if (Math.abs(m - n) > 3) return 9; let p = Array.from({ length: n + 1 }, (_, i) => i); for (let i = 1; i <= m; i++) { const c = [i]; for (let j = 1; j <= n; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = c; } return p[n]; }
  const sq = (s) => s.replace(/[ -]/g, '');
  function exact(q, input) {
    const f = q.bidal ? (x) => banding(norm(x)) : norm, u = f(input);
    return !!u && (q.alts || [q.answer]).some((a) => f(a) === u);
  }
  function lenient(q, input) { // nama pengarang dan tema KOMSAS
    const u = strip(soft(input), HON); if (!u) return false;
    const al = (q.alts || [q.answer]).map((x) => strip(soft(x), HON)), ot = (q.others || []).map((x) => strip(soft(x), HON)).filter((x) => !al.includes(x));
    if (al.some((x) => x === u || sq(x) === sq(u))) return true;
    if (ot.includes(u)) return false;
    const best = (arr) => Math.min(9, ...arr.map((x) => lev(u, x))), d = best(al), lim = u.length >= 9 ? 2 : u.length >= 5 ? 1 : 0;
    return d <= lim && d < best(ot);
  }
  const check = (q, input) => exact(q, input) || (q.strict === false && lenient(q, input));
  // hampir betul: huruf, jarak atau tanda sempang sahaja yang silap
  function near(q, input) {
    if (check(q, input)) return false;
    const u = norm(input); if (!u) return false;
    const al = (q.alts || [q.answer]).map(norm);
    if (q.clue && norm(q.clue) === u) return false;
    if ((q.others || []).some((o) => norm(o) === u)) return false;
    return al.some((a) => sq(a) === sq(u) || (a.length >= 5 && lev(a, u) <= (a.length >= 12 ? 2 : 1)));
  }

  window.ENGINE = { R, build, group, check, near, renderNotes, cuba: cubaOf, contoh: contohOf, poolOf, realize, first, cap, uniq, years: YEARS, norm };
  window.CURRICULUM = C;
})();
