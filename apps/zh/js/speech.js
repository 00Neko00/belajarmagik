/* SAY untuk app Jepun, Mandarin, Tamil, Jerman dan Arab: semua bacaan kini melalui js/suara.js, jadi ada satu suara, satu butang berhenti dan satu kelajuan.
   Fail ini mengekalkan cara lama app memanggil SAY. Muatkan selepas js/suara.js.  <script src="js/speech.js" data-lang="ja"></script> */
(function () {
  const S = window.SUARA, LANG = document.currentScript.dataset.lang, kod = (l) => String(l || LANG).slice(0, 2).toLowerCase();
  let giliran = 0, ketik = 0;
  // murid menekan butang dengar tetapi tiada suara: tunjuk cara mendapatkannya, bukan senyap
  document.addEventListener('click', (e) => { ketik = e.target.closest && e.target.closest('[data-say],[data-act="say"],[data-act="sayw"],[data-act="slow"],[data-act="playall"]') ? Date.now() : 0; }, true);
  const tiada = (l) => { if (Date.now() - ketik > 400) return false; ketik = 0; S.tiada(l); return true; };
  const ada = (l) => !!S.sumber(kod(l)), peranti = (l) => S.senarai(kod(l)).length > 0;
  const bersih = { ar: (t) => t.replace(/\u0670/g, '\u064E').replace(/ـ/g, '') }; // alif kecil dan garis panjang tidak dikenali oleh sesetengah suara
  const teks = (t, l) => (bersih[l] || ((x) => x.replace(/…+/g, ' ').replace(/\(.*?\)/g, '')))(String(t));
  // janji: true = habis, false = gagal, null = dihentikan
  const baca = (t, l, rate, nada) => { giliran++; return S.baca(teks(t, kod(l)), { l: kod(l), rate, nada }); };
  const stop = () => { giliran++; S.berhenti(); };
  const API = {
    ja: { device: peranti, source: (l) => (peranti(l) ? 'device' : ada(l) ? 'claude' : ''), ok: ada, stop,
      speak(t, l = 'ja', rate = 0.8) { if (!ada(l)) return tiada(l); baca(t, l, rate); return true; } },
    zh: { has: ada, device: peranti, stop,
      speak(t, l = 'zh', rate = 0.75) { if (!ada(l)) return tiada(l); baca(t, l, rate); return true; } },
    ta: { has: ada, get ok() { return peranti('ta'); }, get source() { return peranti('ta') ? 'device' : ada('ta') ? 'claude' : ''; }, stop,
      speak(t, l = 'ta', rate = 0.8) { if (!ada(l)) return tiada(l) ? Promise.resolve(true) : false; return baca(t, l, rate).then((x) => x !== false); } },
    de: { has: ada, get ok() { return ada('de'); }, get maybe() { return ada('de'); }, stop,
      play(t, { rate = 0.8, lang = 'de', who = '' } = {}) { return ada(lang) ? baca(t, lang, rate, who ? (who === 'A' ? 1.2 : 0.9) : 0).then((x) => x === true) : Promise.resolve(false); },
      speak(t, rate = 0.8, lang = 'de') { if (!ada(lang)) return tiada(lang); baca(t, lang, rate); return true; } },
    ar: { has: ada, cloud: (l = 'ar') => ada(l) && !peranti(l), stop,
      speak(t, l = 'ar', siap, slow) { if (!ada(l)) return tiada(l); const p = baca(t, l, (l === 'ar' ? 0.8 : 0.9) * (slow ? 0.6 : 1)), saya = giliran; p.then((x) => { if (x !== null && saya === giliran && siap) siap(); }); return true; } },
  };
  window.SAY = API[LANG];
  addEventListener('sayready', () => { document.dispatchEvent(new Event('voicechange')); window.dispatchEvent(new Event('tamilvoice')); });
})();
