/* ANEKA untuk app yang ada bank soalan (Sains, Sejarah, Reka Bentuk, Muzik). Rupa dan butang sama seperti app bahasa (css/cuba.css, css/aneka.css, css/momo.css).
   Fakta dan penerangan nota tetap sama. Yang bertukar setiap kali topik dibuka, atau apabila "Contoh lain" ditekan:
     contoh KBAT, kotak "Cuba sendiri", kad contoh Snowy dan soalan Snowy.
   Semua soalan datang daripada bank soalan app, jadi jawapannya ialah jawapan bank itu. Soalan yang baru dilihat tidak diulang sehingga yang lain habis.
   Isi kekal semasa membaca, mendengar dan mencetak.
   Muat selepas engine.js dan data, sebelum momo.js dan app.js. Isi kad Snowy: js/data/momo.js -> window.MOMO_ISI[tahun][topik] = [[ayat, gambar], …] ("BM|English"). */
(function () {
  const L = (a, b) => (window.L ? window.L(a, b) : a), E = window.ENGINE, R = E.R, H = 'ABCD';
  const tx = (s) => (E.tx ? E.tx(s) : String(s).split('|')[0]), cap = (s) => String(s).replace(/^((?:<[^>]+>|[^\p{L}<&])*)(\p{Ll})/u, (m, a, b) => a + b.toUpperCase()), polos = (h) => String(h).replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<[^>]+>/g, '');
  const cari = (k) => { const i = k.indexOf('-'), c = window.CURRICULUM[k.slice(0, i)]; return c && c.units.find((u) => u.id === k.slice(i + 1)); };
  const benih = (s, f) => { R.seed(s); try { return f(); } finally { R.seed(null); } };

  // ---------- bank soalan pendek ----------
  function bank(u) {
    if (u._bank) return u._bank;
    if (u.data) return (u._bank = E.poolOf(u.data).filter((d) => /^(p|tl\d)/.test(d.key) && !d.kbat).map((d) => ({ g: d.key.split('.')[0], f: d.key, make: () => d.make(false) })));
    return (u._bank = u.specs().filter((s) => !s.gen && !s.kb && !s.only && !/^Kx/.test(s.grp)).map((s) => ({ g: s.grp, f: s.fact, m: s.grp === 'm', make: () => s.make() })));
  }
  const elok = (q) => q.choices.length >= 2 && q.choices.length <= 4 && polos(q.q).length < 230 && q.choices.every((c) => polos(c).length < 90);
  const nampak = {}; // soalan yang sudah dilihat bagi setiap topik
  function pilih(k, u, n, momo) {
    const b = bank(u), s = nampak[k] || (nampak[k] = new Set()), out = [], fakta = new Set(), jwb = new Set(), g = {};
    const cuba = (senarai) => { for (let had = 1; had < 4 && out.length < n; had++) for (const i of senarai) { if (out.length === n) return; const x = b[i]; if (fakta.has(x.f) || (g[x.g] || 0) >= had) continue; const sd = `${k}|${i}|${Math.random()}`; const q = benih(sd, x.make); if (!elok(q)) { fakta.add(x.f); continue; } const j = polos(q.answer) || q.answer; const sl = '?' + polos(q.q); if (had < 3 && (jwb.has(j) || jwb.has(sl))) continue; jwb.add(j).add(sl); /* elak jawapan atau ayat soalan yang sama */ fakta.add(x.f); g[x.g] = (g[x.g] || 0) + 1; out.push({ i, sd }); } };
    const semua = b.map((_, i) => i).sort(() => Math.random() - 0.5), mesra = momo ? semua.filter((i) => b[i].m) : [], a = mesra.length > 2 ? mesra : semua;
    cuba(a.filter((i) => !s.has(b[i].f))); if (out.length < n) { a.forEach((i) => s.delete(b[i].f)); cuba(a); } out.forEach((x) => s.add(b[x.i].f)); return out;
  }
  const buat = (u, x) => benih(x.sd, bank(u)[x.i].make);
  const sebab = (q) => (q.steps || []).map(String).filter((s) => !/^(Jawapan|Answer): /.test(s) && !/^(Kata kunci|Key words)/.test(s)).join(' ');

  // ---------- keadaan setiap topik ----------
  const C = {};
  const acakBeza = (n, lama) => { if (n < 2) return 0; let x; do x = Math.floor(Math.random() * n); while (x === lama); return x; };
  function baharu(k, apa) {
    const u = cari(k); if (!u || !bank2(u)) return; const c = C[k] || (C[k] = {});
    if (!apa || apa === 'cuba') c.cuba = pilih(k, u, 3);
    if (!apa || apa === 'momo') c.momo = pilih('m' + k, u, 1, true)[0];
    if (!apa || apa === 'kad') c.kad = acakBeza(contoh(u).length, c.kad);
    if (!apa || apa === 'kbat') c.kbat = acakBeza(u.raw && u.raw.b ? u.raw.b.length : 0, c.kbat);
  }
  const bank2 = (u) => (u.raw || u.data) && bank(u).length > 0;
  const lihat = (k) => { if (!C[k]) baharu(k); return C[k]; };
  let laluan = location.hash;
  addEventListener('hashchange', () => { const m = location.hash.match(/^#\/unit\/(\d+)\/([\w-]+)/); if (m && location.hash !== laluan) { baharu(`${m[1]}-${m[2]}`); delete KB[m[1]]; } laluan = location.hash; }); // sebelum app melukis halaman

  // ---------- kotak dalam nota ----------
  const butang = (k, apa, teks) => `<button type="button" class="an-lain an-kecil" data-aneka="${k}" data-apa="${apa}"><span aria-hidden="true">🎲</span> ${teks}</button>`;
  const kunciUnit = (t, u) => `${t}-${u.id}`;
  function cuba(t, u0) {
    const k = kunciUnit(t, u0), c = lihat(k), u = cari(k); if (!c || !c.cuba.length) return '';
    return `<div class="nbox cuba" data-kotak="cuba"><div class="nbox-t">🎯 ${L('Cuba sendiri', 'Try it yourself')}</div><ol>${c.cuba.map((x) => { const q = buat(u, x), w = sebab(q);
      return `<li data-a="${q.choices.indexOf(q.answer)}"><div class="cs">${q.q}<div class="cs-o">${q.choices.map((o, i) => `<div role="button" tabindex="0" class="cs-p" data-i="${i}"><b>${H[i]}.</b> ${o}</div>`).join('')}</div></div><details class="jwp"><summary><span class="tunjuk">👀 ${L('Tunjuk jawapan', 'Show answer')}</span><span class="sorok">🙈 ${L('Sembunyikan jawapan', 'Hide answer')}</span></summary><div class="jw">${q.answer}${w ? `<p class="cs-w">${w}</p>` : ''}</div></details></li>`; }).join('')}</ol>${butang(k, 'cuba', L('Soalan lain', 'New questions'))}</div>`;
  }
  const isiKbat = (b) => `<div class="cq">${tx(b[0])}</div><ol class="steps">${[...E.steps(b[5]), `${L('Jawapan', 'Answer')}: <b>${tx(b[1])}</b>`].map((x) => `<li>${x}</li>`).join('')}</ol>`;
  function kbat(t, u0) {
    const k = kunciUnit(t, u0), c = lihat(k), b = u0.b; if (!c || !b || !b.length) return '';
    return `<div class="nbox kbatbox" data-kotak="kbat"><div class="nbox-t">🧠 ${L('Contoh KBAT', 'HOTS example')}</div>${isiKbat(b[c.kbat] || b[0])}${b.length > 1 ? butang(k, 'kbat', L('Contoh lain', 'Another example')) : ''}</div>`;
  }
  /** empat contoh rawak untuk halaman Cabaran KBAT */
  const KB = {};
  function cabaran(t, raw) {
    const a = raw.filter((u) => u.b && u.b.length), p = KB[t] || (KB[t] = a.map((u, i) => [i, Math.floor(Math.random() * u.b.length)]).sort(() => Math.random() - 0.5).slice(0, 4));
    return `<div data-kotak="cabaran">${p.map(([i, j]) => `<div class="nbox kbatbox"><div class="nbox-t">${a[i].i} ${tx(a[i].n)}</div>${isiKbat(a[i].b[j])}</div>`).join('')}${butang(t + '-kbat', 'cabaran', L('Contoh lain', 'New examples'))}</div>`;
  }
  const atas = (k) => { const u = cari(k); return u && bank2(u) ? `<div class="an-atas"><button type="button" class="an-lain" data-aneka="${k}"><span aria-hidden="true">🎲</span> ${L('Contoh lain', 'New examples')}</button><span>${L('Tukar contoh, soalan dan kad Snowy. Faktanya tetap sama.', 'Changes the examples, questions and Snowy cards. The facts stay the same.')}</span></div>` : ''; };

  // ---------- kad Snowy ----------
  function contoh(u) { // semua contoh daripada nota topik ini
    if (u._contoh) return u._contoh; const o = [];
    if (u.data) { u.data.p.forEach((g) => g.i.forEach((x) => o.push(() => ({ say: g.q.replace('{c}', x[0]), pic: `<div class="k-big">${String(x[1]).split('|')[0]}</div>` })))); return (u._contoh = o); }
    const r = u.raw, h = (s) => `<small class="kl-h">${tx(s)}</small>`;
    (r.K || []).forEach((K) => K.cats.forEach((c) => c[1].forEach((x) => o.push(() => ({ say: `${h(K.h)}<b>${cap(tx(x))}</b> ➜ <b>${tx(c[0])}</b>. ${c[2] ? tx(c[2]) : ''}`, pic: `<div class="k-big">${cap(tx(x))}</div>` })))));
    (r.T || []).forEach((T) => T.rows.forEach(([a, b]) => o.push(() => ({ say: `${h(T.h)}<b>${cap(tx(a))}</b>: ${tx(b)}.`, pic: `<div class="k-big">${cap(tx(a))}</div>` }))));
    (r.O || []).forEach((O) => o.push(() => ({ say: `${h(O.h)}${L('Lihat urutannya.', 'Look at the order.')}`, pic: `<div class="k-big">${O.seq.map(tx).join(' ➜ ')}</div>` })));
    return (u._contoh = o);
  }
  const gambar = (p) => { p = tx(p || ''); return !p ? '' : p[0] === '<' ? p : p[0] === '=' ? `<div class="k-big">${p.slice(1)}</div>` : `<div class="k-pic"><div class="k-eq">${p.split(' ; ').map((x) => `<span>${x.replace(/🐱/g, SNOWY.kepala('hai'))}</span>`).join('')}</div></div>`; };
  window.KIDS = (t, id) => {
    const k = `${t}-${id}`, isi = ((window.MOMO_ISI || {})[t] || {})[id], u = isi && cari(k); if (!u) return []; const c = lihat(k), s = isi.map(([a, b]) => ({ say: tx(a), pic: gambar(b) })); if (!c) return s;
    const e = contoh(u); if (e.length) s.push({ ...(e[c.kad] || e[0])(), lain: 'kad' });
    if (c.momo) { const q = buat(u, c.momo), w = q.choices.filter((x) => x !== q.answer).slice(0, 2), o = benih('o' + c.momo.sd, () => R.shuffle([q.answer, ...w])); s.push({ say: L('Giliran kamu! 💪', 'Your turn! 💪'), try: { q: q.q, c: o, a: o.indexOf(q.answer), w: sebab(q) }, lain: 'momo' }); }
    return s;
  };

  // ---------- klik ----------
  const ganti = (sel, html) => { const x = document.querySelector(sel); if (!x || !html) return; const d = document.createElement('div'); d.innerHTML = html; x.replaceWith(d.firstElementChild); };
  document.addEventListener('click', (e) => {
    if (window.SUARA && e.target.closest('[data-act="mplay"]')) SUARA.berhenti(); // muzik dan suara tidak serentak
    const p = e.target.closest('.cs-p'); if (p) return jawab(p);
    const b = e.target.closest('[data-aneka]'); if (!b) return; const k = b.dataset.aneka, apa = b.dataset.apa, y = b.getBoundingClientRect().top, t = k.slice(0, k.indexOf('-')), u = cari(k); if (window.SUARA) SUARA.berhenti(); if (window.SFX && SFX.flip) SFX.flip();
    if (apa === 'cabaran') { delete KB[t]; ganti('#app [data-kotak="cabaran"]', cabaran(t, window.CURRICULUM[t].units.filter((x) => x.raw).map((x) => x.raw))); }
    else { baharu(k, apa); if (!apa || apa === 'cuba') ganti('#app [data-kotak="cuba"]', cuba(t, u.raw || u.data)); if (!apa || apa === 'kbat') ganti('#app [data-kotak="kbat"]', u.raw ? kbat(t, u.raw) : ''); if (!apa && window.MOMO) MOMO.semula(); }
    if (window.SUARA) { const n = document.querySelector('#app article.notes'); if (n && SUARA.kotak) n.querySelectorAll('[data-kotak]').forEach(SUARA.kotak); }
    setTimeout(() => { const f = document.querySelector(`#app [data-aneka="${k}"]${apa ? `[data-apa="${apa}"]` : ':not([data-apa])'}`); if (!f) return; f.focus({ preventScroll: true }); const d = f.getBoundingClientRect().top - y; if (Math.abs(d) > 4) scrollBy(0, d); }, 0); // butang kekal di bawah jari
    const m = document.getElementById('anKata') || document.body.appendChild(Object.assign(document.createElement('div'), { id: 'anKata', className: 'an-sr' })); m.setAttribute('role', 'status'); m.textContent = L('Contoh baharu sudah siap.', 'New examples are ready.');
  });
  addEventListener('keydown', (e) => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('.cs-p')) { e.preventDefault(); jawab(e.target); } });
  function jawab(p) { const li = p.closest('li'); if (li.classList.contains('siap')) return; const ok = p.dataset.i === li.dataset.a; p.classList.add(ok ? 'ya' : 'tak'); if (window.SFX) { ok ? SFX.correct() : SFX.wrong(); } if (ok) { li.classList.add('siap'); li.querySelector('details.jwp').open = true; } }

  window.ANEKA = { cuba, kbat, cabaran, atas, baharu, bank, contoh, keadaan: C, soalanMomo: (k) => baharu(k, 'momo'), kadMomo: (k) => baharu(k, 'kad'), uji: () => true };
})();
