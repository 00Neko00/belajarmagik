/* ANEKA: contoh dan soalan yang bertukar setiap kali topik dibuka, atau apabila butang "Contoh lain" ditekan.
   Peraturan dan penerangan dalam nota tetap sama. Yang bertukar hanya contoh perkataan, contoh berpandu, "Cuba sendiri" dan soalan Snowy.
   Semua pilihan datang daripada senarai yang sudah disemak (js/aneka-bm.js atau js/aneka-en.js), jadi jawapannya sentiasa betul.
   Pilihan berputar: contoh yang baru dilihat tidak diulang sehingga yang lain sudah digunakan.
   Isi tidak bertukar semasa murid membaca, mendengar atau mencetak. Muatkan fail ini sebelum curriculum.js. */
(function () {
  const en = (document.currentScript.dataset.ui || 'ms') === 'en', L = (a, b) => (en ? b : a);
  const data = {}, KUNCI = 'aneka-nota', KOSONG = { cuba: [], contoh: [], kbat: [], salah: [], x: {}, uji: [], kad: {} };
  const D = (k) => data[k] || KOSONG;
  let kini = '', T = {}, buka = {}, paksa = null, saiz = 1;
  try { T = JSON.parse(localStorage.getItem(KUNCI)) || {}; } catch (e) { T = {}; }
  const simpan = () => { try { localStorage.setItem(KUNCI, JSON.stringify(T)); } catch (e) { /* mod persendirian */ } };
  const benih = (s) => { let h = 2166136261; for (const c of String(s)) h = Math.imul(h ^ c.codePointAt(0), 16777619); return h >>> 0; };
  const kocok = (n, s) => { const a = [...Array(n).keys()]; let h = benih(s) || 1; for (let i = n - 1; i > 0; i--) { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; h >>>= 0; const j = h % (i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const lihat = (k) => { if (!T[k] || typeof T[k] !== 'object') T[k] = { n: Math.floor(Math.random() * 60), m: Math.floor(Math.random() * 60) }; return T[k]; };
  const asli = {}, rak = (k) => !!(window.RAKAMAN || {})[k]; // topik yang ada rakaman suara bermula dengan contoh asal, iaitu contoh yang dirakam
  const baharu = (k, tukar) => { const x = lihat(k); x.n++; x.m++; buka[k] = 1; asli[k] = rak(k) && !tukar; simpan(); };
  const guna = (k) => { kini = k; contohKini = ''; if (!buka[k] && !paksa) baharu(k); }; // lawatan pertama selepas app dibuka
  const nota = () => (paksa ? paksa.i : lihat(kini).n), soal = (k) => (paksa ? paksa.i : lihat(k).m);
  /* n item daripada senarai, tanpa ulangan dalam satu nota; putaran seterusnya menyambung dari tempat yang terakhir */
  function amb(nama, l, n = 1) {
    if (l.length > saiz) saiz = l.length; if (l.length <= n) return l.slice();
    if (!paksa && asli[kini]) return l.slice(0, n); const p = paksa ? [...l.keys()] : kocok(l.length, `${kini}|${nama}`), a = (nota() * n) % l.length;
    return Array.from({ length: n }, (_, i) => l[p[(a + i) % l.length]]);
  }
  const X = (nama, asal) => amb('x' + nama, [asal, ...(D(kini).x[nama] || [])])[0];
  const polos = (h) => String(h).replace(/<[^>]+>/g, '').toLowerCase().trim();
  let contohKini = '';
  const satu = (jenis, asal) => { const x = amb(jenis, [asal, ...D(kini)[jenis]])[0]; contohKini = polos(x[0] + ' ' + x[1].join(' ')); return x; };
  const senarai = (jenis, asal, bil) => {
    const l = [...asal, ...D(kini)[jenis]], n = bil || asal.length, a = amb(jenis, l, n); if (jenis !== 'cuba' || paksa || !contohKini) return a;
    const bocor = ([q, j]) => { const p = (q.match(/["“]([^"”]+)["”]/) || [])[1]; return (polos(j).length > 3 && contohKini.includes(polos(j))) || (p && polos(p).length > 3 && contohKini.includes(polos(p))); }; // jawapannya sudah ada dalam contoh di atas
    const elok = a.filter((x) => !bocor(x)), lain = l.filter((x) => !a.includes(x) && !bocor(x)); while (elok.length < n && lain.length) elok.push(lain.splice((nota() * 7) % lain.length, 1)[0]); return elok.length === n ? elok : a;
  };

  // ---------- Snowy ----------
  const pusing = (t, n) => { const c = t.c.length, r = n % c; return { q: t.q, c: t.c.map((_, i) => t.c[(i + r) % c]), a: (t.a - r + c) % c }; }; // kedudukan jawapan turut bertukar
  function kids(asal) {
    return (t, id) => {
      const k = `${t}-${id}`, sl = asal(t, id), d = D(k); if (!sl.length || (asli[k] && !paksa)) return sl; const n = soal(k), h = kini; kini = k;
      const out = sl.map((x, i) => {
        if (x.try) { const l = [x.try, ...d.uji]; if (l.length > saiz) saiz = l.length; const p = paksa ? [...l.keys()] : kocok(l.length, k + '|uji'); return { ...x, try: pusing(l[p[n % l.length]], Math.floor(n / l.length) + n) }; }
        const v = d.kad[i]; if (!v) return x; const l = [{}, ...v]; if (l.length > saiz) saiz = l.length; return { ...x, ...l[n % l.length] };
      });
      kini = h; return out;
    };
  }
  const uji = (k) => D(k).uji.length > 0;

  // ---------- butang ----------
  const ada = (k) => !!data[k];
  const butang = (k, teks, cls = '') => (ada(k) ? `<button type="button" class="an-lain ${cls}" data-aneka="${k}"><span aria-hidden="true">🎲</span> ${teks}</button>` : '');
  const atas = (k) => (ada(k) ? `<div class="an-atas">${butang(k, L('Contoh lain', 'New examples'))}<span>${L('Tukar contoh, soalan dan kad Snowy. Peraturannya tetap sama.', 'Changes the examples, questions and Snowy cards. The rules stay the same.')}</span></div>` : '');
  const bawah = () => (!paksa ? butang(kini, L('Soalan lain', 'New questions'), 'an-kecil') : '');
  let ctx = null;
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-aneka]'); if (!b || !ctx) return; e.preventDefault(); const k = b.dataset.aneka, kecil = b.classList.contains('an-kecil'); if (window.SUARA) window.SUARA.berhenti();
    baharu(k, true); const n = document.querySelector('#app article.notes'), y = b.getBoundingClientRect().top; if (!n) return;
    const g = n.cloneNode(false); g.innerHTML = ctx.nota(k); n.replaceWith(g); if (window.MOMO && window.MOMO.semula) window.MOMO.semula();
    setTimeout(() => { const f = document.querySelector(kecil ? '#app .notes .an-kecil' : '#app .an-atas .an-lain'); if (!f) return; f.focus({ preventScroll: true }); const d = f.getBoundingClientRect().top - y; if (Math.abs(d) > 4) window.scrollBy(0, d); }, 0); // butang kekal di bawah jari
    const m = document.getElementById('anKata') || document.body.appendChild(Object.assign(document.createElement('div'), { id: 'anKata', className: 'an-sr' })); m.setAttribute('role', 'status'); m.textContent = L('Contoh baharu sudah siap.', 'New examples are ready.');
  });
  // buka semula topik = contoh baharu (berjalan sebelum app melukis halaman)
  let laluan = location.hash; addEventListener('hashchange', () => { const m = location.hash.match(/^#\/unit\/(\d)\/([\w-]+)/); if (m && location.hash !== laluan) baharu(`${m[1]}-${m[2]}`); laluan = location.hash; });

  /* tambah(topik, dari, hingga, { cuba, contoh, kbat, salah, x, uji, kad }) */
  function tambah(id, dari, hingga, o) {
    for (let t = dari; t <= hingga; t++) { const k = `${t}-${id}`, d = data[k] || (data[k] = { cuba: [], contoh: [], kbat: [], salah: [], x: {}, uji: [], kad: {} });
      const baris = (l) => l.map((s) => (typeof s === 'string' ? s.split('|') : s));
      d.cuba.push(...baris(o.cuba || [])); d.salah.push(...baris(o.salah || [])); for (const j of ['contoh', 'kbat']) d[j].push(...(o[j] || []).map(([q, ...l]) => [q, l]));
      d.uji.push(...(o.uji || []).map((s) => { const [q, betul, ...lain] = s.split('|'); return { q, c: [betul, ...lain], a: 0 }; })); for (const n in o.x || {}) d.x[n] = [...(d.x[n] || []), ...o.x[n]]; for (const n in o.kad || {}) d.kad[n] = [...(d.kad[n] || []), ...o.kad[n]]; }
  }
  window.ANEKA = { guna, baharu, amb, X, satu, senarai, kids, uji, atas, bawah, butang, tambah, ada, data, soalanMomo: (k) => { lihat(k).m++; asli[k] = false; simpan(); }, pasang: (c) => { ctx = c; },
    jumlah: (k) => { saiz = 1; paksa = { i: 0 }; const [t, ...r] = k.split('-'), u = window.CURRICULUM[t].units.find((x) => x.id === r.join('-')); u.notes(); window.KIDS && window.KIDS(+t, u.id); paksa = null; return saiz; }, set: (k, i) => { paksa = i === null ? null : { i }; kini = k; } };
})();
