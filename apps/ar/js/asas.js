/* ASAS: bahagian yang sama dalam app Jepun, Mandarin, Tamil, Jerman dan Arab.
   Atas topik : bar dengar (semua, perlahan, pilih suara, amaran jika tiada suara), butang "Contoh lain" dan tiga kad contoh.
   Hujung topik: kotak "Cuba sendiri", empat soalan yang bertukar. Jawapannya diambil terus daripada data pelajaran app itu, jadi sentiasa sama dengan nota.
   Yang bertukar hanya contoh dan soalan. Nota, senarai perkataan dan peraturan tetap sama.
   Contoh bertukar apabila topik dibuka semula atau butang ditekan, tidak semasa membaca, mendengar atau mencetak.
   ASAS.unit({ id, items }) memulangkan { atas, cuba }.  item: { k: 'kata' | 'huruf' | 'ayat', t: html, s: teks untuk suara, a: nilai atribut butang asal, r: cara baca, b: bunyi jika r kosong, m: maksud, p: gambar }.  kadR: false = kad tidak menunjukkan cara baca */
(function () {
  const S = window.SUARA, LANG = document.currentScript.dataset.lang, KUNCI = 'asas-nota', L = (a, b) => (window.LANG && window.LANG() === 'en' ? b : a);
  const NAMA = { ja: ['bahasa Jepun', 'Japanese'], zh: ['bahasa Mandarin', 'Mandarin'], ta: ['bahasa Tamil', 'Tamil'], de: ['bahasa Jerman', 'German'], ar: ['bahasa Arab', 'Arabic'] }[LANG], nama = () => L(...NAMA);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])), polos = (s) => String(s || '').replace(/<[^>]+>/g, '').toLowerCase().trim();
  let T = {}, kini = null; const buka = {};
  try { T = JSON.parse(localStorage.getItem(KUNCI)) || {}; } catch (e) { T = {}; }
  const nombor = (id) => (Number.isInteger(T[id]) ? T[id] : (T[id] = Math.floor(Math.random() * 60)));
  const baharu = (id) => { T[id] = nombor(id) + 1; buka[id] = 1; try { localStorage.setItem(KUNCI, JSON.stringify(T)); } catch (e) { /* mod persendirian */ } };
  const benih = (s) => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.codePointAt(0), 16777619); return h >>> 0 || 1; };
  const kocok = (l, s) => { const a = [...l]; let h = benih(s); for (let i = a.length - 1; i > 0; i--) { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; h >>>= 0; const j = h % (i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  // ---------- pilih contoh dan soalan ----------
  const kira = (l, f) => l.reduce((m, x) => { const k = polos(f(x)); if (k) m[k] = (m[k] || 0) + 1; return m; }, {});
  /* jenis soalan yang ada satu jawapan sahaja bagi item ini */
  function jenis(items) {
    const m = kira(items, (x) => x.m), r = kira(items, (x) => x.b || x.r || x.s), s = kira(items, (x) => x.s), t = kira(items, (x) => x.t);
    return (x) => { const satuR = r[polos(x.b || x.r || x.s)] === 1 && s[polos(x.s)] === 1, satuT = t[polos(x.t)] === 1;
      if (x.k === 'huruf') return ['baca', satuR && 'tulis', satuR && 'dengarH'].filter(Boolean);
      if (x.k === 'ayat') return [satuT && 'maksud', satuR && satuT && 'dengar'].filter(Boolean);
      return [satuT && 'maksud', m[polos(x.m)] === 1 && 'sebut', satuR && satuT && 'dengar'].filter(Boolean); };
  }
  function pilih(u, n = nombor(u.id)) {
    const kataT = new Set(u.items.filter((x) => x.k === 'kata').map((x) => polos(x.t))), items = u.items.filter((x) => x.k !== 'huruf' || !kataT.has(polos(x.t))); // め ialah huruf dan juga perkataan: guna perkataannya
    const J = jenis(items), boleh = items.filter((x) => J(x).length), P = kocok(boleh.filter((x) => x.k !== 'ayat'), u.id + '|p'), A = kocok(boleh.filter((x) => x.k === 'ayat'), u.id + '|a');
    const utama = P.length >= 4 ? P : [...P, ...A], bilA = P.length >= 4 && A.length ? 1 : 0, bil = Math.min(4 - bilA, Math.max(1, utama.length - (utama.length > 4 ? 2 : 1))), kad = Math.min(3, utama.length - bil);
    const mula = (n * bil) % utama.length, ambil = (d, b) => Array.from({ length: b }, (_, i) => utama[(mula + d + i) % utama.length]); // kad hari ini menjadi soalan pada lawatan seterusnya
    const soal = ambil(0, bil).map((x, i) => { const j = J(x); return [x, j[(i + n + Math.floor((n * bil) / utama.length)) % j.length]]; });
    if (bilA) { const x = A[n % A.length], j = J(x); soal.push([x, j[(n + Math.floor(n / A.length)) % j.length]]); }
    return { kad: ambil(bil, kad), soal };
  }

  // ---------- paparan ----------
  const dgr = (x, slow, teks) => `<button type="button" class="su ${teks ? 'su-pil' : 'su-b'}" data-as="${esc(x.s)}"${slow ? ' data-as-perlahan' : ''} aria-label="${slow ? L('Dengar perlahan', 'Listen slowly') : L('Dengar', 'Listen')}"><span class="su-i" aria-hidden="true" data-asal="${slow ? '🐢' : '🔊'}">${slow ? '🐢' : '🔊'}</span>${teks ? `<span>${teks}</span>` : ''}</button>`;
  const rumi = (x) => (x.r ? `<span class="as-r">${x.r}</span>` : ''), gambar = (x) => (x.p ? `<span class="as-p" aria-hidden="true">${x.p}</span>` : ''), kata = (x) => `<span class="as-t" lang="${LANG === 'zh' ? 'zh-Hans' : LANG}">${x.t}</span>`;
  const SOAL = {
    maksud: (x) => [`${x.k === 'ayat' ? L('Apakah maksud ayat ini?', 'What does this sentence mean?') : L('Apakah maksud perkataan ini?', 'What does this word mean?')}<div class="as-q">${kata(x)} ${dgr(x)}</div>`, `${gambar(x)} ${x.m}`],
    sebut: (x) => [`${L(`Apakah perkataan ${nama()} untuk ini?`, `What is the ${nama()} word for this?`)}<div class="as-q">${gambar(x)} <b>${x.m}</b></div>`, `${kata(x)} ${rumi(x)} ${dgr(x)}`],
    dengar: (x) => [`${L('Dengar, kemudian beritahu maksudnya.', 'Listen, then say what it means.')}<div class="as-q">${dgr(x, 0, L('Dengar', 'Listen'))} ${dgr(x, 1)}<span class="as-xsuara">${L('Tiada suara? Baca ini', 'No voice? Read this')}: ${x.r || kata(x)}</span></div>`, `${gambar(x)} ${kata(x)} ${rumi(x)} = ${x.m}`],
    baca: (x) => [`${L('Bagaimanakah huruf ini dibaca?', 'How do you read this letter?')}<div class="as-q">${kata(x)}</div>`, `${rumi(x)} ${dgr(x)}`],
    tulis: (x) => [`${L('Huruf manakah ini? Tulis di atas kertas.', 'Which letter is this? Write it on paper.')}<div class="as-q">${rumi(x)}</div>`, `${kata(x)} ${dgr(x)}`],
    dengarH: (x) => [`${L('Dengar, kemudian tulis hurufnya di atas kertas.', 'Listen, then write the letter on paper.')}<div class="as-q">${dgr(x, 0, L('Dengar', 'Listen'))} ${dgr(x, 1)}<span class="as-xsuara">${L('Tiada suara? Baca ini', 'No voice? Read this')}: ${rumi(x)}</span></div>`, `${kata(x)} ${rumi(x)}`],
  };
  const lain = (id, teks, cls) => `<button type="button" class="an-lain ${cls}" data-as-lain="${esc(id)}"><span aria-hidden="true">🎲</span> ${teks}</button>`;
  const htmlKad = (u) => { const p = pilih(u); return `<div class="an-atas">${lain(u.id, L('Contoh lain', 'New examples'), 'as-atas-b')}<span>${L('Tukar contoh di sini dan soalan “Cuba sendiri” di bawah. Nota tetap sama.', 'Changes the examples here and the “Try it yourself” questions below. The notes stay the same.')}</span></div>
    ${p.kad.length ? `<div class="as-kad">${p.kad.map((x) => `<div class="as-k">${gambar(x)}<span class="as-tx">${kata(x)}${u.kadR === false ? '' : rumi(x)}${x.m ? `<b class="as-m">${x.m}</b>` : ''}</span><span class="as-b">${dgr(x)}${dgr(x, 1)}</span></div>`).join('')}</div>` : ''}`; };
  const htmlCuba = (u) => `<ol>${pilih(u).soal.map(([x, j]) => { const [q, a] = SOAL[j](x); return `<li><div class="cs">${q}</div><details class="jwp"><summary><span class="tunjuk">👀 ${L('Tunjuk jawapan', 'Show the answer')}</span><span class="sorok">🙈 ${L('Sorok jawapan', 'Hide the answer')}</span></summary><div class="jw">${a}</div></details></li>`; }).join('')}</ol>${lain(u.id, L('Soalan lain', 'New questions'), 'an-kecil')}`;
  function unit(u) {
    kini = u; if (!buka[u.id]) baharu(u.id); if (pilih(u).soal.length < 2) return { atas: '<div class="as-bar"></div>', cuba: '' };
    return { atas: `<div class="as-bar"></div><section class="as-contoh" data-as-id="${esc(u.id)}">${htmlKad(u)}</section>`, cuba: `<section class="nbox cuba as-cuba" data-as-id="${esc(u.id)}"><div class="nbox-t">🎯 ${L('Cuba sendiri', 'Try it yourself')}</div><div class="as-isi">${htmlCuba(u)}</div></section>` };
  }

  // ---------- semua perkataan ----------
  const atrib = (el) => el.dataset.say || el.dataset.z || el.dataset.t || el.dataset.a, KAD = '.vw,.wc,.wcard,.scard,.srow,.sline,.word,.sent,.sn,.lrow,.bub,.card,.dlg > div';
  function semua() {
    const peta = new Map(); document.querySelectorAll('#app [data-say], #app [data-act="say"], #app [data-act="sayw"]').forEach((b) => { const k = atrib(b); if (k && !peta.has(k)) peta.set(k, b.closest(KAD) || b); });
    const sudah = new Set(); return (kini ? kini.items : []).filter((x) => !sudah.has(x.s) && sudah.add(x.s)).map((x) => ({ t: S.kemas(x.s, LANG), el: peta.get(x.a || x.s) })).filter((x) => x.t);
  }
  function bacaanRuby(el) { const g = el.cloneNode(true); g.querySelectorAll('ruby').forEach((r) => { const rt = [...r.querySelectorAll('rt')].map((x) => x.textContent).join(''); if (rt) r.replaceWith(rt); }); g.querySelectorAll('rt,rp,.rj,small,i').forEach((x) => x.remove()); return g.textContent.trim(); }
  const SASAR = { ar: '.notes .ar', ta: '.nbox.tip .ta', ja: '.notes .ja' }[LANG]; // perkataan asing di dalam ayat nota: ketik untuk dengar
  const siap = new WeakSet();
  function hias() {
    document.querySelectorAll('#app .as-bar').forEach((b) => { if (siap.has(b)) return; siap.add(b); b.append(S.kawal(semua, L('Dengar semua', 'Hear them all'))); S.segar(); });
    if (SASAR) document.querySelectorAll('#app ' + SASAR.split(', ').join(', #app ')).forEach((x) => {
      if (siap.has(x)) return; siap.add(x); if (x.closest('button,a,.vw,.sline,.dlg,.as-contoh,.cuba,.three3') || x.querySelector('button')) return; const t = bacaanRuby(x).replace(/[→+=…]/g, ' ').trim(); if (!t || /[゛゜ـ]/.test(t)) return;
      x.classList.add('as-ketik'); x.setAttribute('role', 'button'); x.tabIndex = 0; x.dataset.as = t; x.setAttribute('aria-label', `${t}, ${L('dengar', 'listen')}`); });
    segar();
  }
  const segar = () => document.body.classList.toggle('as-tiadasuara', !S.sumber(LANG));
  const bersih = (t) => (LANG === 'ar' ? t.replace(/\u0670/g, '\u064E').replace(/ـ/g, '') : t);
  const main = (b) => S.togol(b, bersih(b.dataset.as), { rate: b.hasAttribute('data-as-perlahan') ? 0.5 : undefined });
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-as]'); if (b) { e.preventDefault(); e.stopPropagation(); return main(b); }
    const c = e.target.closest('[data-as-lain]'); if (!c || !kini || kini.id !== c.dataset.asLain) return; e.preventDefault(); e.stopPropagation(); S.berhenti(); baharu(kini.id);
    const kecil = c.classList.contains('an-kecil'), y = c.getBoundingClientRect().top, k = document.querySelector('#app .as-contoh'), q = document.querySelector('#app .as-isi'); if (k) k.innerHTML = htmlKad(kini); if (q) q.innerHTML = htmlCuba(kini);
    const f = document.querySelector(kecil ? '#app .as-isi .an-kecil' : '#app .as-atas-b'); if (f) { f.focus({ preventScroll: true }); const d = f.getBoundingClientRect().top - y; if (Math.abs(d) > 4) window.scrollBy(0, d); } // butang kekal di bawah jari
    const m = document.getElementById('anKata') || document.body.appendChild(Object.assign(document.createElement('div'), { id: 'anKata', className: 'an-sr' })); m.setAttribute('role', 'status'); m.textContent = L('Contoh baharu sudah siap.', 'New examples are ready.');
  }, true);
  document.addEventListener('keydown', (e) => { const b = (e.key === 'Enter' || e.key === ' ') && e.target.closest && e.target.closest('.as-ketik'); if (b) { e.preventDefault(); main(b); } });
  // buka semula topik = contoh baharu
  let laluan = location.hash; addEventListener('hashchange', () => { if (location.hash !== laluan && kini) for (const k in buka) delete buka[k]; laluan = location.hash; });
  addEventListener('sayready', segar);
  const mula = () => { const app = document.getElementById('app'); if (!app) return; new MutationObserver(hias).observe(app, { childList: true, subtree: true }); hias(); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mula); else mula();
  window.ASAS = { unit, pilih, jenis, SOAL, get kini() { return kini; } };
})();
