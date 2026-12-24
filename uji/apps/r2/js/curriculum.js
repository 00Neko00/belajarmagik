/* Kurikulum RBT KSSM Tingkatan 1–3. Data setiap tingkatan berada dalam js/data/t1.js, t2.js, t3.js.
   Nota dibina daripada data yang sama dengan soalan, jadi nota dan jawapan sentiasa sepadan.

   Satu topik:
   id, i (ikon), n (nama), c (warna), v (rajah), ds (standard DSKP), s (keselamatan), p (isi penting), x (kesilapan lazim)
   T  jadual istilah [{h, q, r, s, rows:[[istilah, maksud]]}]
   K  pengelasan     [{h, q, r, cats:[[kumpulan, [contoh], sebab]]}]
   O  urutan         [{h, cyc, seq:[…]}]
   m  soalan objektif, b  soalan KBAT: [soalan, jawapan, salah1, salah2, salah3, sebab, jawapan bertulis yang diterima]
   g  penjana        [[nama, pemberat, tetapan]]                      Semua teks: "BM|English" */
(function () {
  const L = (a, b) => window.L(a, b);
  const { tx, steps, specsOf, cap } = window.ENGINE;
  const box = (cls, title, html) => `<div class="nbox ${cls}"><div class="nbox-t">${title}</div>${html}</div>`;
  const li = (a) => a.map((x) => `<li>${x}</li>`).join('');
  const C = {};

  function notes(u) {
    const h = [];
    h.push(`<p class="fine dskp">${L('Rujukan DSKP KSSM, Standard Kandungan', 'KSSM curriculum standard (DSKP), Content Standard')} ${u.ds}</p>`);
    h.push(`<ul class="points">${li(u.p.map(tx))}</ul>`);
    (u.v || []).forEach((v) => h.push(`<div class="visbox">${window.V[v]()}</div>`));
    if (u.s) h.push(box('selamatbox', L('🦺 Keselamatan', '🦺 Safety'), `<ul>${li(u.s.map(tx))}</ul>`));
    (u.T || []).forEach((T) => h.push(`<h4>${tx(T.h)}</h4><table class="ntable terms">${T.rows.map(([a, b]) => `<tr><td><b>${cap(tx(a))}</b></td><td>${cap(tx(b))}</td></tr>`).join('')}</table>`));
    (u.K || []).forEach((K) => h.push(`<h4>${tx(K.h)}</h4><div class="cats">${K.cats.map(([n, items, why]) => `<div class="cat"><div class="cat-t">${cap(tx(n))}</div><div class="cat-i">${items.map((x) => `<span>${tx(x)}</span>`).join('')}</div>${why ? `<p>${tx(why)}</p>` : ''}</div>`).join('')}</div>`));
    (u.O || []).forEach((O) => h.push(`<h4>${tx(O.h)}</h4><ol class="flow">${li(O.seq.map((x) => cap(tx(x))))}</ol>${O.cyc ? `<p class="fine">🔁 ${L('Kitaran ini berulang semula dari awal.', 'The cycle then starts again.')}</p>` : ''}`));
    if (u.x && u.x.length) h.push(box('salah', L('⚠️ Kesilapan lazim', '⚠️ Common mistakes'), `<ul>${li(u.x.map(tx))}</ul>`));
    const k = u.b && u.b[0];
    if (k) h.push(box('kbatbox', L('🧠 Contoh KBAT', '🧠 HOTS example'), `<div class="cq">${tx(k[0])}</div><ol class="steps">${li([...steps(k[5]), `${L('Jawapan', 'Answer')}: <b>${tx(k[1])}</b>`])}</ol>`));
    if (u.m.length) h.push(box('cuba', L('🎯 Cuba sendiri', '🎯 Try it yourself'), `<ol>${li(u.m.slice(0, 3).map((q) => `${tx(q[0])} <details><summary>${L('Jawapan', 'Answer')}</summary> <b>${tx(q[1])}</b></details>`))}</ol>`));
    return h.join('');
  }

  window.RBT = (t, raw) => {
    const units = raw.map((u) => ({ id: u.id, icon: u.i, color: u.c, raw: u, get title() { return tx(u.n); }, notes: () => notes(u), specs: () => specsOf(u) }));
    units.push({
      id: 'kbat', icon: '🧠', color: '#24304f', raw: null,
      get title() { return L(`Cabaran KBAT Tingkatan ${t}`, `Form ${t} HOTS Challenge`); },
      notes: () => `<p>${L('Soalan <b>KBAT</b> (Kemahiran Berfikir Aras Tinggi) meminta kamu <b>mengaplikasi, menganalisis, menilai dan mencipta</b>, bukan sekadar mengingat fakta.', '<b>HOTS</b> (Higher Order Thinking Skills) questions ask you to <b>apply, analyse, evaluate and create</b>, not just remember facts.')}</p>
        <h4>${L('Cara menjawab', 'How to answer')}</h4><ol class="flow">${li([L('Baca situasi dua kali. Apakah yang <b>berubah</b> atau <b>berlaku</b>?', 'Read the situation twice. What <b>changes</b> or <b>happens</b>?'), L('Ingat semula <b>fakta RBT</b> yang berkaitan.', 'Recall the <b>design fact</b> that fits.'), L('Sambungkan fakta dengan situasi: gunakan perkataan <b>“kerana”</b>.', 'Link the fact to the situation: use the word <b>“because”</b>.'), L('Semak setiap pilihan. Pilih yang menjawab soalan, bukan yang sekadar betul.', 'Check each choice. Pick the one that answers the question, not one that is merely true.')])}</ol>
        ${raw.filter((u) => u.b && u.b.length > 1).slice(0, 4).map((u) => box('kbatbox', `${u.i} ${tx(u.n)}`, `<div class="cq">${tx(u.b[1][0])}</div><ol class="steps">${li([...steps(u.b[1][5]), `${L('Jawapan', 'Answer')}: <b>${tx(u.b[1][1])}</b>`])}</ol>`)).join('')}`,
      specs: () => units.filter((u) => u.raw).flatMap((u) => u.specs().filter((s) => s.kb).map((s) => ({ ...s, unit: u, grp: u.id, fact: u.id + s.fact }))),
    });
    C[t] = { units };
  };

  /** all terms, for the glossary page: [{ms, en, dms, den, t, unit}] */
  window.GLOSARI = () => {
    const two = window.ENGINE.two, out = [];
    Object.keys(C).forEach((t) => C[t].units.forEach((u) => { if (!u.raw) return; (u.raw.T || []).forEach((T) => T.rows.forEach(([a, b]) => { const [ms, en] = two(a), [dms, den] = two(b); out.push({ ms, en: en.replace(/^(a|an|the) /, ''), dms, den, h: T.h, t: +t, id: u.id }); }));
      (u.raw.K || []).forEach((K) => K.cats.forEach(([a, items, why]) => { const [ms, en] = two(a); if (why && ms.split(' ').length <= 3) { const [dms, den] = two(why); out.push({ ms, en: en.replace(/^(a|an|the) /, ''), dms, den, h: K.h, t: +t, id: u.id }); } })); }));
    return out;
  };
  window.CURRICULUM = C;
})();
