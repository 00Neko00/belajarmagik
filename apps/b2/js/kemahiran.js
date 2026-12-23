/* Kemahiran bahasa: KOMSAS, karangan, rumusan, penyuntingan, bahasa klasik, bertutur dan mendengar.
   Data: komsas.js, tulis.js dan tulis-tambah.js. Dipanggil oleh app.js melalui window.KEMAHIRAN. */
(function () {
  const T = window.TULIS, K = window.KOMSAS, E = window.ENGINE;
  let X = null; // alat daripada app.js
  const $ = (s, el = document) => el.querySelector(s);
  const words = (s) => (String(s).trim().match(/\S+/g) || []).filter((w) => /[\p{L}\d]/u.test(w)).length;
  const P = () => X.S.p;
  const LIST = [
    ['komsas', '🎭', 'KOMSAS', 'Karya antologi dan novel mengikut zon'],
    ['karangan', '📝', 'Karangan', 'Tulis, kira perkataan dan semak sendiri'],
    ['rumusan', '✂️', 'Rumusan', 'Cari isi tersurat dan tersirat'],
    ['sunting', '🔍', 'Penyuntingan', 'Cari dan betulkan kesalahan bahasa'],
    ['klasik', '📜', 'Bahasa klasik', 'Tukarkan kepada bahasa Melayu standard'],
    ['bertutur', '🗣️', 'Bertutur', 'Tajuk individu dan kumpulan'],
    ['dengar', '🎧', 'Mendengar', 'Dengar, kemudian jawab soalan'],
  ];
  const nama = Object.fromEntries(LIST.map((x) => [x[0], x]));
  const tOf = (params) => { const t = +(params.get('t') || P().tahun); return X.YEARS.includes(t) ? t : P().tahun; };
  const cards = (t) => LIST.map(([id, i, n, d]) => `<a class="skill" href="#/${id}?t=${t}"><span>${i}</span><b>${n}</b><small>${d}</small></a>`).join('');
  const page = (id, t, body, lead = '') => X.shell(`<div class="crumbs"><a href="#/kemahiran?t=${t}">‹ Kemahiran bahasa</a></div>
    <h2 class="page-t">${nama[id][1]} ${nama[id][2]}</h2>${lead ? `<p class="lead">${lead}</p>` : ''}${body}`, '#/kemahiran');

  // ---------- draf ----------
  const draf = (k) => ((P().draf = P().draf || {})[k] = P().draf[k] || { v: '', c: [] });
  let timer = null;
  function simpan(now) { clearTimeout(timer); timer = setTimeout(() => { timer = null; if (P()) X.Store.put(P()); }, now ? 0 : 700); }
  window.addEventListener('pagehide', () => { if (timer && P()) X.Store.put(P()); });
  function siap(k, min) {
    const d = draf(k), n = words(d.v);
    if (n < min) { X.toast(`Tulis sekurang-kurangnya ${min} patah perkataan dahulu. Sekarang: ${n}.`); return; }
    if (d.done) { X.toast('✅ Latihan ini sudah ditandakan siap.'); return; }
    d.done = Date.now(); P().xp += 25; X.touchStreak(); X.Store.put(P()); X.confetti(); X.award(0, 'Siap satu latihan menulis'); X.rerenderKeepScroll();
  }

  // ---------- KOMSAS ----------
  const row = (l, v) => (v ? `<div><dt>${l}</dt><dd>${v}</dd></div>` : '');
  function karya(x) {
    return `<details class="karya"><summary><span class="tag">${x.z ? `Zon ${x.z}` : x.g}</span> <b>${X.esc(x.t)}</b>${x.a ? `<small>${X.esc(x.a)}</small>` : ''}</summary>
      <dl class="kdl">${row('Tema', x.tm)}${row(x.w ? 'Sinopsis' : 'Maksud', x.s)}${row('Watak', x.w)}${row('Latar', x.l)}${row('Nilai', x.n.join(', '))}</dl>
      ${x.q.map(([q, a]) => `<div class="nbox kbatbox"><div class="nbox-t">🧠 Fikir</div><p class="cq">${q}</p><details><summary>👀 Tunjuk jawapan</summary><p>${a}</p></details></div>`).join('')}</details>`;
  }
  function vKomsas(t, params) {
    const nv = params.get('b') === 'novel', A = K.ANTO[t];
    const g = [...new Set(A.k.map((x) => x.g))];
    return page('komsas', t, `${X.tahunTabs(t, `#/komsas?${nv ? 'b=novel&' : ''}t=`)}
      <div class="modesw"><a href="#/komsas?t=${t}" class="${nv ? '' : 'on'}">📖 Antologi</a><a href="#/komsas?b=novel&t=${t}" class="${nv ? 'on' : ''}">📕 Novel</a></div>
      ${nv ? `<h3 class="sec">Novel Tingkatan ${t} mengikut zon</h3>${K.NOVEL[t].map((x) => `<p class="fine zon">Zon ${x.z}: ${K.ZON[x.z]}</p>${karya(x)}`).join('')}`
        : `<h3 class="sec">Antologi: ${A.t}</h3>${g.map((x) => `<h4 class="genre">${x}</h4>${A.k.filter((y) => y.g === x).map(karya).join('')}`).join('')}
      <div class="actions-row"><a class="btn primary" href="#/latihan/${t}/komsas">✏️ Latihan KOMSAS</a><button class="btn" data-act="k-cetak-komsas" data-t="${t}">🖨️ Cetak nota KOMSAS</button></div>`}
      <p class="fine">Nota ini ialah ringkasan yang ditulis sendiri, bukan teks asal karya. Baca karya penuh dan semak faktanya dengan buku teks sekolah kamu.</p>`);
  }

  // ---------- karangan ----------
  const fm = (id) => T.formats.find((f) => f.id === id);
  function semakPantas(txt) {
    const low = ' ' + txt.toLowerCase().replace(/\s+/g, ' ') + ' ';
    const pw = T.penanda.flatMap((x) => x[1].split(/,\s*/)).map((x) => x.trim()).filter((x) => x && low.includes(x.toLowerCase()));
    const per = txt.split(/\n+/).filter((x) => x.trim()).length, ayat = (txt.match(/[^.!?]+[.!?]+/g) || []).length, n = words(txt);
    const salah = []; T.corak.forEach(([re, fix]) => { re.lastIndex = 0; for (const m of txt.matchAll(re)) { const s = [m[0], fix(...m)]; if (!salah.some((y) => y[0].toLowerCase() === s[0].toLowerCase())) salah.push(s); } });
    return { n, per, ayat, pw: [...new Set(pw)], salah, purata: ayat ? Math.round(n / ayat) : 0 };
  }
  function pantasHTML(txt) {
    if (words(txt) < 15) return '<p class="fine">Tulis sekurang-kurangnya 15 patah perkataan untuk melihat semakan.</p>';
    const r = semakPantas(txt);
    return `<ul class="pantas"><li>${r.per} perenggan, ${r.ayat} ayat${r.purata ? `, purata ${r.purata} patah perkataan bagi setiap ayat` : ''}.${r.purata > 28 ? ' Cuba pendekkan ayat yang terlalu panjang.' : ''}</li>
      <li>${r.pw.length ? `Penanda wacana: ${r.pw.map((x) => `<b>${x}</b>`).join(', ')}.` : 'Belum ada penanda wacana daripada senarai.'}</li>
      ${r.salah.length ? r.salah.map(([a, b]) => `<li class="bad">Semak: <s>${X.esc(a)}</s> → <b>${X.esc(b)}</b></li>`).join('') : '<li>Tiada kesalahan lazim ditemukan dalam senarai kami.</li>'}</ul>
      <p class="fine">Semakan ini mencari corak yang biasa sahaja. Minta guru menilai isi, huraian dan bahasa.</p>`;
  }
  function vKarangan(parts, t) {
    const i = parts[1] === undefined ? -1 : +parts[1], q = T.karangan[i];
    if (!q) return page('karangan', t, `${X.tahunTabs(t, '#/karangan?t=')}
      <div class="tugas">${T.karangan.map((x, j) => [x, j]).filter(([x]) => x[0] === t).map(([x, j]) => { const d = (P().draf || {})['k' + j]; return `<a class="card tugas-c" href="#/karangan/${j}"><span class="tag">${fm(x[1]).n}</span><b>${x[3]}</b><small>${d && d.done ? '✅ Siap' : d && d.v ? `✏️ Draf: ${words(d.v)} patah perkataan` : `Sekurang-kurangnya ${x[2]} patah perkataan`}</small></a>`; }).join('')}</div>
      <h3 class="sec">Format penulisan</h3>${T.formats.map((f) => `<details class="karya"><summary><b>${f.n}</b></summary><ol>${f.s.map((s) => `<li>${s}</li>`).join('')}</ol>${f.x ? `<div class="nbox contoh"><div class="nbox-t">Contoh permulaan</div>${f.x}</div>` : ''}</details>`).join('')}
      <h3 class="sec">Penanda wacana</h3><div class="scroll"><table class="ntable txt"><tr><th>Kegunaan</th><th>Contoh</th></tr>${T.penanda.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}</table></div>`, 'Pilih satu soalan dan tulis karangan kamu. Draf disimpan secara automatik.');
    const f = fm(q[1]), k = 'k' + i, d = draf(k), n = words(d.v);
    return X.shell(`<div class="crumbs"><a href="#/karangan?t=${q[0]}">‹ Karangan ${X.T(q[0])}</a></div>
      <section class="card soalan"><span class="tag">${f.n}</span><h3>${q[3]}</h3><p class="fine">Panjang: sekurang-kurangnya ${q[2]} patah perkataan.</p></section>
      <details class="karya"><summary><b>📐 Format ${f.n.toLowerCase()}</b></summary><ol>${f.s.map((s) => `<li>${s}</li>`).join('')}</ol>${f.x ? `<div class="nbox contoh"><div class="nbox-t">Contoh permulaan</div>${f.x}</div>` : ''}</details>
      <details class="karya"><summary><b>💡 Cadangan isi</b></summary><p class="fine">Fikirkan isi sendiri dahulu, kemudian bandingkan.</p><ul>${q[4].map((x) => `<li>${x}</li>`).join('')}</ul></details>
      <details class="karya"><summary><b>🔗 Penanda wacana</b></summary>${T.penanda.map(([a, b]) => `<p class="fine">${a}</p><div class="kchips">${b.split(/,\s*/).map((w) => `<button type="button" class="btn sm" data-act="k-sisip" data-w="${X.esc(w.trim())}">${w.trim()}</button>`).join('')}</div>`).join('')}</details>
      <div class="card"><label for="tulis" class="tl">Karangan kamu</label><textarea id="tulis" data-k="${k}" data-min="${q[2]}" rows="14" placeholder="Mula menulis di sini…">${X.esc(d.v)}</textarea>
        <div class="kira ${n >= q[2] ? 'ok' : ''}" id="kira" role="status">${n} / ${q[2]} patah perkataan</div>
        <h4>Semakan pantas</h4><div id="pantas">${pantasHTML(d.v)}</div>
        <h4>Senarai semak</h4><div class="checks semak">${T.semak.map((x, j) => `<label class="check"><input type="checkbox" data-semak="${k}" value="${j}" ${d.c.includes(j) ? 'checked' : ''}> ${x}</label>`).join('')}</div>
        <div class="actions-row"><button class="btn primary" data-act="k-siap" data-k="${k}" data-min="${q[2]}">${d.done ? '✅ Sudah siap' : 'Tandakan siap'}</button><button class="btn" data-act="k-cetak" data-k="${k}">🖨️ Cetak karangan</button><button class="btn ghost" data-act="k-padam" data-k="${k}">Padam draf</button></div></div>`, '#/kemahiran');
  }

  // ---------- rumusan ----------
  const had = (r) => r.had || 120;
  function vRumusan(parts, t) {
    const r = T.rumusan.find((x) => x.id === parts[1]);
    if (!r) return page('rumusan', t, `<div class="tugas">${T.rumusan.map((x) => { const d = (P().draf || {})['r' + x.id]; return `<a class="card tugas-c" href="#/rumusan/${x.id}"><span class="tag">Tingkatan ${x.t}</span><b>${x.title}</b><small>${d && d.done ? '✅ Siap' : d && d.v ? `✏️ Draf: ${words(d.v)} patah perkataan` : `Tidak lebih ${had(x)} patah perkataan`}</small></a>`; }).join('')}</div>
      <div class="nbox tip"><div class="nbox-t">💡 Susunan rumusan</div><ol><li><b>Pendahuluan:</b> nyatakan tema petikan dalam satu ayat.</li><li><b>Isi tersurat:</b> isi yang ada dalam petikan.</li><li><b>Isi tersirat:</b> isi munasabah yang tidak dinyatakan dalam petikan.</li><li><b>Kesimpulan:</b> pihak yang bertanggungjawab, cara dan harapan.</li></ol></div>`, 'Baca petikan, tulis rumusan, kemudian semak isi kamu.');
    const k = 'r' + r.id, d = draf(k), n = words(d.v), H = had(r);
    const tick = (arr, off) => arr.map((x, j) => `<label class="check"><input type="checkbox" data-semak="${k}" value="${off + j}" ${d.c.includes(off + j) ? 'checked' : ''}> ${x}</label>`).join('');
    return X.shell(`<div class="crumbs"><a href="#/rumusan?t=${t}">‹ Rumusan</a></div>
      <section class="card soalan"><span class="tag">Tingkatan ${r.t}</span><h3>${r.title}</h3><p>Baca petikan di bawah. Tulis satu rumusan tentang <b>${r.a}</b> dan <b>${r.b}</b>. Panjangnya tidak lebih <b>${H} patah perkataan</b>.</p></section>
      <article class="petikan baca">${X.paras(r.p)}</article>
      <div class="card"><label for="tulis" class="tl">Rumusan kamu</label><textarea id="tulis" data-k="${k}" data-max="${H}" rows="9" placeholder="Petikan membincangkan…">${X.esc(d.v)}</textarea>
        <div class="kira ${n > H ? 'over' : n ? 'ok' : ''}" id="kira" role="status">${n} / ${H} patah perkataan</div>
        <div class="actions-row"><button class="btn primary" data-act="k-siap" data-k="${k}" data-min="40">${d.done ? '✅ Sudah siap' : 'Tandakan siap'}</button><button class="btn" data-act="k-cetak" data-k="${k}">🖨️ Cetak</button><button class="btn ghost" data-act="k-padam" data-k="${k}">Padam draf</button></div></div>
      <details class="karya"><summary><b>✅ Semak isi tersurat</b></summary><p class="fine">Tandakan isi yang ada dalam rumusan kamu.</p><div class="checks semak">${tick(r.su, 0)}</div></details>
      <details class="karya"><summary><b>🧠 Semak isi tersirat</b></summary><p class="fine">Isi lain yang munasabah juga boleh diterima.</p><div class="checks semak">${tick(r.si, 100)}</div></details>
      <details class="karya"><summary><b>📄 Contoh rumusan (${words(r.m)} patah perkataan)</b></summary><p>${r.m}</p></details>`, '#/kemahiran');
  }

  // ---------- penyuntingan ----------
  let SU = null;
  const buang = (x) => /^(\(?di ?gugurkan\)?|gugurkan|buang|dibuang|tiada|-)$/i.test(x.trim());
  const tampal = (ayat, a, b) => { const i = ayat.toLowerCase().indexOf(a.toLowerCase()); return i < 0 || !a ? null : E.norm(ayat.slice(0, i) + (buang(b) ? ' ' : b) + ayat.slice(i + a.length)); };
  function semakSunting([ayat, salah, betul], a, b) { // terima jawapan yang menghasilkan ayat betul yang sama
    a = a.trim().replace(/\s+/g, ' '); b = b.trim().replace(/\s+/g, ' ');
    const x = tampal(ayat, a, b); return !!b && x !== null && x === tampal(ayat, salah, betul);
  }
  function vSunting(t) {
    if (!SU) SU = { q: [...T.sunting].sort(() => Math.random() - 0.5).slice(0, 8), i: 0, c: 0, a: null };
    if (SU.i >= SU.q.length) return page('sunting', t, `<section class="result"><div class="big-score ${SU.c >= 6 ? 'great' : SU.c >= 4 ? 'ok' : 'low'}">${SU.c}/${SU.q.length}</div><h2>${SU.c >= 6 ? 'Bagus! 🌟' : 'Teruskan berlatih! 💪'}</h2><div class="actions-row center"><button class="btn primary" data-act="k-sunting-baharu">🔁 Set baharu</button><a class="btn" href="#/main/detektif?t=${t}">🕵️ Main Detektif Bahasa</a></div></section>`);
    const q = SU.q[SU.i], r = SU.a;
    return page('sunting', t, `<div class="progress"><i style="width:${(SU.i / SU.q.length) * 100}%"></i></div>
      <div class="qcard ${r ? (r.ok ? 'is-ok' : 'is-bad') : ''}"><div class="qmeta"><span>Ayat ${SU.i + 1} / ${SU.q.length}</span></div><div class="qtext">${q[0]}</div>
      <form id="suntingForm" class="sform" autocomplete="off"><label>Kesalahan<input name="a" required value="${X.esc(r ? r.a : '')}" ${r ? 'disabled' : ''} autocapitalize="none" autocorrect="off" spellcheck="false"></label><label>Pembetulan<input name="b" required value="${X.esc(r ? r.b : '')}" ${r ? 'disabled' : ''} autocapitalize="none" autocorrect="off" spellcheck="false"></label>${r ? '' : '<button class="btn primary" type="submit">Semak ✔</button>'}</form>
      ${r ? `<div class="feedback ${r.ok ? 'ok' : 'bad'}"><div class="fb-title">${r.ok ? '✅ Betul!' : '💪 Belum tepat.'}</div><p><s>${q[1]}</s> → <b>${q[2]}</b>. ${q[3]}</p></div>` : '<p class="fine">Jika perkataan itu perlu dibuang, tulis "gugurkan" pada ruang pembetulan.</p>'}</div>
      ${r ? `<div class="actions-row center"><button class="btn primary big" data-act="k-sunting-next">${SU.i + 1 < SU.q.length ? 'Seterusnya ➜' : 'Lihat keputusan 🏁'}</button></div>` : ''}`, 'Setiap ayat mempunyai satu kesalahan. Cari dan betulkan.');
  }

  // ---------- klasik, bertutur, mendengar ----------
  const vKlasik = (t) => page('klasik', t, T.klasik.map(([a, b], i) => { const d = (P().draf || {})['c' + i]; return `<div class="card"><p class="klasik">${a}</p><label class="tl">Bahasa Melayu standard<textarea data-k="c${i}" rows="3" placeholder="Tulis semula dalam bahasa sekarang…">${X.esc(d ? d.v : '')}</textarea></label><details class="lihat"><summary>👀 Tunjuk jawapan</summary><p>${b}</p></details></div>`; }).join(''), 'Kekalkan semua maklumat. Gugurkan kata pangkal ayat seperti "maka" dan "hatta", kemudian susun semula ayat.');
  function vBertutur(t) {
    return page('bertutur', t, `${X.tahunTabs(t, '#/bertutur?t=')}
      <div class="card pemasa"><b id="jam" role="timer">2:00</b><button class="btn primary" data-act="k-jam">▶ Mula 2 minit</button></div>
      ${T.bertutur.filter((x) => x[0] === t).map((x) => `<div class="card"><span class="tag">${x[1] === 'individu' ? '🙋 Individu' : '👥 Kumpulan'}</span><h3>${x[2]}</h3><details class="lihat"><summary>Lihat isi yang boleh disentuh</summary><ul>${x[3].map((y) => `<li>${y}</li>`).join('')}</ul></details></div>`).join('')}
      <div class="nbox tip"><div class="nbox-t">💡 Tip bertutur</div><ul>${T.tipTutur.map((x) => `<li>${x}</li>`).join('')}</ul></div>`, 'Fikir selama seminit, kemudian bercakap selama dua minit.');
  }
  const DG = { t: 0, a: {} };
  function vDengar(t) {
    if (DG.t !== t) { DG.t = t; DG.a = {}; }
    const L = T.dengar.filter((x) => x.t === t);
    return page('dengar', t, `${X.tahunTabs(t, '#/dengar?t=')}${L.map((d) => {
      const o = d._o = d._o || d.i.map(([, a, w]) => [a, ...w].sort(() => Math.random() - 0.5)), ans = DG.a[d.id] = DG.a[d.id] || [], all = d.i.every((_, i) => ans[i] !== undefined);
      return `<div class="card"><h3>${d.title}</h3><div class="actions-row"><button class="btn primary" data-act="k-dengar" data-id="${d.id}">🔊 Dengar</button><button class="btn" data-act="k-henti">⏹ Berhenti</button></div>
        <details class="petikan" ${all ? 'open' : ''}><summary>📄 Tunjuk teks</summary>${X.paras(d.s)}</details>
        ${d.i.map(([q, a], i) => `<div class="dq"><p class="cq">${i + 1}. ${q}</p><div class="choices">${o[i].map((c, j) => `<button class="choice ${ans[i] === undefined ? '' : c === a ? 'right' : j === ans[i] ? 'wrong' : 'dim'}" data-act="k-dpilih" data-id="${d.id}" data-i="${i}" data-j="${j}" ${ans[i] === undefined ? '' : 'disabled'}><span class="lbl">${'ABCD'[j]}</span><span>${c}</span></button>`).join('')}</div></div>`).join('')}
        ${all ? `<p class="kira ok">${d.i.filter(([, a], i) => o[i][ans[i]] === a).length} / ${d.i.length} betul</p><button class="btn" data-act="k-dulang" data-id="${d.id}">🔁 Cuba semula</button>` : ''}</div>`; }).join('')}
      <p class="fine">Jika peranti kamu tiada suara Melayu, app menggunakan suara Indonesia. Sebutannya berbeza sedikit.</p>`, 'Dengar dua kali dan catat kata kunci. Jangan buka teks sebelum menjawab.');
  }
  // butang dengar pada kandungan yang ditukar selepas halaman dipasang
  function pasangSuara(x) { x.querySelectorAll('p').forEach((p) => { if (!p.querySelector('.su')) p.append(' ', SUARA.butang(() => SUARA.petik(p), {})); }); }

  // ---------- jam ----------
  let jam = null;
  function mulaJam(b) {
    if (jam) { clearInterval(jam); jam = null; $('#jam').textContent = '2:00'; b.textContent = '▶ Mula 2 minit'; return; }
    let s = 120; b.textContent = '⏹ Berhenti';
    jam = setInterval(() => { const el = $('#jam'); if (!el) { clearInterval(jam); jam = null; return; } s--; el.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; if (s <= 0) { clearInterval(jam); jam = null; b.textContent = '▶ Mula 2 minit'; X.beep(true); X.toast('⏰ Masa tamat. Syabas!'); } }, 1000);
  }

  // ---------- paparan dan peristiwa ----------
  function view(parts, params) {
    const t = tOf(params), id = parts[0];
    if (id === 'komsas') return vKomsas(t, params);
    if (id === 'karangan') return vKarangan(parts, t);
    if (id === 'rumusan') return vRumusan(parts, t);
    if (id === 'sunting') return vSunting(t);
    if (id === 'klasik') return vKlasik(t);
    if (id === 'bertutur') return vBertutur(t);
    if (id === 'dengar') return vDengar(t);
    return X.shell(`<h2 class="page-t">✍️ Kemahiran bahasa</h2><p class="lead">Latihan membaca, menulis, bertutur dan mendengar untuk Tingkatan ${t}.</p>${X.tahunTabs(t, '#/kemahiran?t=')}<section class="skills big">${cards(t)}</section>`, '#/kemahiran');
  }
  function after(parts) { document.querySelectorAll('.tahun-tabs').forEach((x) => { const on = x.querySelector('.on'); if (on) x.scrollLeft = on.offsetLeft - x.offsetLeft - (x.clientWidth - on.offsetWidth) / 2; }); document.querySelectorAll('.kdl, .klasik').forEach((x) => x.before(SUARA.butang(() => SUARA.petik(x), { teks: 'Dengar' }))); if (parts[0] !== 'bertutur' && jam) { clearInterval(jam); jam = null; } }
  document.addEventListener('input', (e) => {
    const el = e.target;
    if (el.matches('textarea[data-k]')) {
      const d = draf(el.dataset.k); d.v = el.value; simpan();
      const k = el.id === 'tulis' && $('#kira'); if (!k) return;
      const n = words(el.value), min = +el.dataset.min, max = +el.dataset.max;
      k.textContent = `${n} / ${min || max} patah perkataan`; k.className = 'kira ' + (max ? (n > max ? 'over' : n ? 'ok' : '') : n >= min ? 'ok' : '');
      if (min) { clearTimeout(after.h); after.h = setTimeout(() => { const p = $('#pantas'); if (p) p.innerHTML = pantasHTML(el.value); }, 400); }
    }
  });
  document.addEventListener('change', (e) => { const el = e.target; if (!el.matches('[data-semak]')) return; const d = draf(el.dataset.semak), v = +el.value; d.c = d.c.filter((x) => x !== v); if (el.checked) d.c.push(v); simpan(); });
  document.addEventListener('submit', (e) => {
    if (e.target.id !== 'suntingForm') return; e.preventDefault(); if (SU.a) return;
    const f = e.target, a = f.a.value, b = f.b.value, ok = semakSunting(SU.q[SU.i], a, b); SU.a = { a, b, ok }; if (ok) SU.c++; X.beep(ok); X.rerenderKeepScroll();
  });
  document.addEventListener('click', async (e) => {
    const b = e.target.closest('[data-act^="k-"]'); if (!b) return; const a = b.dataset.act;
    if (a === 'k-sisip') { const el = $('#tulis'); if (!el) return; const i = el.selectionStart ?? el.value.length, pre = el.value.slice(0, i), sp = pre && !/\s$/.test(pre) ? ' ' : ''; el.value = pre + sp + b.dataset.w + ' ' + el.value.slice(el.selectionEnd ?? i); const pos = i + sp.length + b.dataset.w.length + 1; el.focus(); el.setSelectionRange(pos, pos); el.dispatchEvent(new Event('input', { bubbles: true })); }
    if (a === 'k-siap') siap(b.dataset.k, +b.dataset.min);
    if (a === 'k-padam') { if (await X.ask('Padam draf ini? Tindakan ini tidak boleh dibatalkan.', 'Padam')) { delete P().draf[b.dataset.k]; simpan(true); X.render(); } }
    if (a === 'k-cetak') {
      const k = b.dataset.k, d = draf(k), isK = k[0] === 'k', q = isK ? T.karangan[+k.slice(1)] : null, r = isK ? null : T.rumusan.find((x) => 'r' + x.id === k);
      X.doPrint(`${X.header(isK ? 'Karangan' : 'Rumusan', isK ? q[0] : r.t)}<p><b>${isK ? q[3] : `${r.title}: ${r.a} dan ${r.b}`}</b></p>${isK ? '' : `<div class="ppetikan">${X.paras(r.p)}</div>`}<div class="karangan-p">${d.v.trim() ? X.paras(X.esc(d.v)) : '<div class="garis"></div>'.repeat(18)}</div><p class="fine">${words(d.v)} patah perkataan</p>`, isK ? 'Karangan' : 'Rumusan');
    }
    if (a === 'k-cetak-komsas') { const t = +b.dataset.t, A = K.ANTO[t]; X.doPrint(`<div class="ph"><h1>Nota KOMSAS</h1><div class="ph-sub">Tingkatan ${t} · ${A.t}</div></div>${[...A.k, ...K.NOVEL[t]].map((x) => `<section class="pkarya"><h3>${x.t} <small>${x.z ? `Novel zon ${x.z}` : x.g}${x.a ? `, ${x.a}` : ''}</small></h3><p><b>Tema:</b> ${x.tm}<br><b>${x.w ? 'Sinopsis' : 'Maksud'}:</b> ${x.s}${x.w ? `<br><b>Watak:</b> ${x.w}` : ''}${x.l ? `<br><b>Latar:</b> ${x.l}` : ''}<br><b>Nilai:</b> ${x.n.join(', ')}</p></section>`).join('')}`, `Nota KOMSAS Tingkatan ${t}`); }
    if (a === 'k-sunting-next') { SU.i++; SU.a = null; if (SU.i >= SU.q.length) { P().xp += SU.c * 10; X.touchStreak(); X.Store.put(P()); if (SU.c >= 6) { X.confetti(); X.award(0, 'Hebat dalam penyuntingan'); } } X.render(); }
    if (a === 'k-sunting-baharu') { SU = null; X.render(); }
    if (a === 'k-jam') mulaJam(b);
    if (a === 'k-dengar') SUARA.togol(b, T.dengar.find((x) => x.id === b.dataset.id).s.match(/[^.!?]+[.!?]+["”]?|[^.!?]+$/g).map((x) => ({ t: SUARA.kemas(x) })));
    if (a === 'k-henti') SUARA.berhenti();
    if (a === 'k-dpilih') { const d = T.dengar.find((x) => x.id === b.dataset.id), i = +b.dataset.i, j = +b.dataset.j; if (DG.a[d.id][i] !== undefined) return; DG.a[d.id][i] = j; const ok = d._o[i][j] === d.i[i][1]; X.beep(ok); if (ok) { P().xp += 10; X.touchStreak(); X.Store.put(P()); } X.rerenderKeepScroll(); }
    if (a === 'k-dulang') { DG.a[b.dataset.id] = []; delete T.dengar.find((x) => x.id === b.dataset.id)._o; X.rerenderKeepScroll(); }
  });
  window.KEMAHIRAN = { pasangSuara, init: (x) => { X = x; }, view, after, cards, words, semakPantas, semakSunting };
})();
