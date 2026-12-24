/* SNOWY HIDUP: Snowy duduk di sudut kanan bawah laman utama. Ia bernafas, berkelip, memandang, menggeliat, menjilat tapak, menguap dan tidur sebentar.
   Ketik Snowy untuk membuka perbualan (js/snowy-bual.js, dimuatkan hanya apabila diketik). Lukisan: js/snowy.js. Gaya: css/snowy.css.
   Pergerakan berhenti apabila Snowy tidak kelihatan, tab tersembunyi, perbualan dibuka, atau peranti meminta kurang pergerakan. */
(function () {
  if (!window.SNOWY) return;
  const SEMBUNYI = ['main', 'gambar', 'betulkan', 'tahap', 'masuk', 'daftar', 'tetamu', 'lengkap', 'privasi'];
  const kurang = matchMedia('(prefers-reduced-motion:reduce)'), ms = () => document.documentElement.lang !== 'en', L = (m, e) => (ms() ? m : e);
  const b = document.createElement('button'); b.id = 'snowy'; b.type = 'button'; b.hidden = true; b.setAttribute('aria-haspopup', 'dialog');
  b.innerHTML = '<span class="sw-kata" hidden></span><span class="sw-badan"></span><span class="sw-zzz" aria-hidden="true"><i>z</i><i>z</i><i>z</i></span>';
  const badan = b.querySelector('.sw-badan'), kata = b.querySelector('.sw-kata');
  const gaya = (o) => { badan.innerHTML = `<svg class="snowy sn-b" viewBox="-88 -210 206 224" aria-hidden="true" focusable="false">${SNOWY.gBadan(o)}</svg>`; pandang(0, 0); };
  const DUDUK = { rasa: 'hai', tangan: null, mulut: 0 }, ANAK = '.sn-anak';
  function pandang(x, y) { badan.querySelectorAll(ANAK).forEach((e) => { e.style.transform = `translate(${x}px,${y}px)`; }); }
  gaya(DUDUK);

  // ---------- jadual gerakan ----------
  let jam = 0, jamKelip = 0, jamHabis = 0, jaga = Date.now(), tidur = false, sibuk = false, lepas = [], main = false;
  const rawak = (a, z) => a + Math.random() * (z - a);
  const lakon = (kelas, tempoh, pose, tamat) => { sibuk = true; if (pose) gaya(pose); b.classList.add(kelas); clearTimeout(jamHabis); jamHabis = setTimeout(() => { b.classList.remove(kelas); if (pose) gaya(DUDUK); sibuk = false; tamat && tamat(); }, tempoh); };
  const kelip = () => { if (!sibuk && !tidur) { b.classList.remove('sw-kelip'); void badan.offsetWidth; b.classList.add('sw-kelip'); } jamKelip = setTimeout(kelip, Math.random() < 0.18 ? 260 : rawak(2200, 5600)); };
  /* [nama, berat, aksi] */
  const AKSI = [
    ['pandang', 5, () => { const x = rawak(-4, 4), y = rawak(-3, 2); pandang(x, y); b.style.setProperty('--sw', `${x * 1.3}deg`); lakon('sw-toleh', rawak(1300, 2600), null, () => { pandang(0, 0); }); }],
    ['telinga', 4, () => lakon(Math.random() < 0.5 ? 'sw-telinga1' : 'sw-telinga2', 700)],
    ['ekor', 4, () => lakon('sw-ekor', 1600)],
    ['geliat', 1.6, () => lakon('sw-geliat', 2200, { rasa: 'gembira', tangan: null, mulut: 0 })],
    ['jilat', 2, () => lakon('sw-jilat', 2800, { rasa: 'gembira', tangan: 128, mulut: 0.35 })],
    ['kuap', 1.6, () => lakon('sw-kuap', 1700, { rasa: 'gembira', tangan: null, mulut: 1 })],
    ['kenyit', 1.6, () => lakon('sw-angguk', 1100, { rasa: 'kenyit', tangan: null, mulut: 0.4 })],
    ['lambai', 1.4, () => lakon('sw-lambai', 2300, { rasa: 'hai', mulut: 0.4 })],
    ['lompat', 1.2, () => lakon('sw-lompat', 1100, { rasa: 'galak', tangan: null })],
  ];
  const pilih = () => { const l = AKSI.filter((a) => !lepas.includes(a[0])), j = l.reduce((s, a) => s + a[1], 0); let r = Math.random() * j; const a = l.find((x) => (r -= x[1]) < 0) || l[0]; lepas = [a[0], ...lepas].slice(0, 3); a[2](); };
  const lelap = () => { tidur = true; gaya({ rasa: 'hai', kelip: true, tangan: null, mulut: 0 }); b.classList.add('sw-tidur'); };
  const bangun = () => { jaga = Date.now(); if (!tidur) return; tidur = false; b.classList.remove('sw-tidur'); lakon('sw-telinga1', 700, DUDUK); };
  const rentak = () => { if (!sibuk && !tidur) { if (Date.now() - jaga > 75000) lelap(); else pilih(); } else if (tidur && Math.random() < 0.06) { jaga = Date.now(); bangun(); } jam = setTimeout(rentak, rawak(2600, 6200)); };
  function hidup() {
    const mahu = !b.hidden && !document.hidden && !kurang.matches && !b.classList.contains('sw-buka');
    b.classList.toggle('sw-jeda', !mahu); if (mahu === main) return; main = mahu;
    clearTimeout(jam); clearTimeout(jamKelip); if (mahu) { jaga = Date.now(); jam = setTimeout(rentak, 1500); jamKelip = setTimeout(kelip, 1800); }
  }

  // ---------- memandang penunjuk, tunduk semasa menatal ----------
  let bingkai = 0; addEventListener('pointermove', (e) => { if (!main || e.pointerType !== 'mouse') return; if (tidur) bangun(); jaga = Date.now(); if (bingkai || sibuk) return;
    bingkai = requestAnimationFrame(() => { bingkai = 0; const r = b.getBoundingClientRect(), x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height * 0.38, d = Math.hypot(x, y) || 1, k = Math.min(1, d / 220); pandang((x / d) * 4.5 * k, (y / d) * 4 * k); }); }, { passive: true });
  let tatal = 0, dulu = 0, lukis = Date.now(); /* lukis: halaman baru dilukis, jadi tatalan itu bukan daripada murid */ addEventListener('scroll', () => { const y = scrollY; if (Math.abs(y - dulu) < 6) return; dulu = y; if (Date.now() - lukis < 1500) return; if (tidur) bangun(); jaga = Date.now(); b.classList.add('sw-tunduk'); clearTimeout(tatal); tatal = setTimeout(() => b.classList.remove('sw-tunduk'), 900); }, { passive: true });

  // ---------- buka perbualan ----------
  const muat = (src) => new Promise((ok, no) => { const s = document.createElement('script'); s.src = (window.BM ? BM.root : '') + src; s.onload = ok; s.onerror = () => { s.remove(); no(new Error(src)); }; document.head.append(s); });
  let siap = null; const sedia = () => (siap = siap || muat('js/snowy-ayat.js').then(() => muat('js/snowy-bual.js')).catch((e) => { siap = null; throw e; }));
  b.addEventListener('click', async () => { kata.hidden = true; if (window.SNOWY_BUAL && SNOWY_BUAL.dibuka()) return SNOWY_BUAL.tutup(); if (tidur) bangun(); if (!kurang.matches) lakon('sw-lompat', 900, { rasa: 'gembira', tangan: null });
    try { await sedia(); SNOWY_BUAL.buka(); } catch (e) { kata.textContent = L('Saya perlukan internet untuk berbual.', 'I need the internet to chat.'); kata.hidden = false; setTimeout(() => { kata.hidden = true; }, 5000); } });
  window.SNOWY_HIDUP = { butang: b, buka: (ya) => { b.classList.toggle('sw-buka', ya); b.setAttribute('aria-expanded', ya); hidup(); } };

  // ---------- bila Snowy muncul ----------
  function kemas() { lukis = Date.now();
    const r = (decodeURIComponent(location.hash.slice(1)) || 'utama').split('?')[0], app = document.getElementById('app');
    b.hidden = !app || !app.firstChild || SEMBUNYI.includes(r) || r.startsWith('buka-') || !!app.querySelector('main.auth'); b.setAttribute('aria-label', L('Tanya Snowy', 'Ask Snowy')); if (b.hidden && window.SNOWY_BUAL) SNOWY_BUAL.tutup(); hidup();
    if (!b.hidden && !window.BM.get('bmu.snowy')) { BM.set('bmu.snowy', '1'); setTimeout(() => { if (b.hidden || b.classList.contains('sw-buka')) return; kata.textContent = L('Hai! Ketik saya jika kamu ada soalan.', 'Hi! Tap me if you have a question.'); kata.hidden = false; if (!kurang.matches) lakon('sw-lambai', 2300, { rasa: 'hai', mulut: 0.4 }); setTimeout(() => { kata.hidden = true; }, 6500); }, 1600); }
  }
  document.body.append(b); new MutationObserver(kemas).observe(document.getElementById('app'), { childList: true }); addEventListener('hashchange', () => setTimeout(kemas)); document.addEventListener('visibilitychange', hidup); kurang.addEventListener && kurang.addEventListener('change', hidup); kemas();
})();
