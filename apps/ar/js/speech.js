/* Bacaan suara: suara peranti dahulu. Jika tiada, dan app dibuka dalam Claude, guna suara Claude (hanya teks kursus dihantar, bukan suara murid). */
(function () {
  const synth = window.speechSynthesis;
  let voices = [], cloud = null, turn = 0, dead = false;
  const told = () => { if (window.onVoices) window.onVoices(); };
  const load = () => { voices = synth ? synth.getVoices() : []; told(); };
  if (synth) { load(); if (synth.addEventListener) synth.addEventListener('voiceschanged', load); }
  if (window.claude && window.claude.use) window.claude.use('tts').then((t) => { cloud = t; if (t) told(); }).catch(() => { /* tiada */ });
  const find = (lang) => voices.find((v) => v.lang.toLowerCase().replace('_', '-').startsWith(lang));
  const CODE = { ar: 'ar-SA', ms: 'ms-MY', en: 'en-GB', zh: 'zh-CN', ta: 'ta-IN', de: 'de-DE', ja: 'ja-JP' };
  const device = (lang) => { if (!synth || !window.SpeechSynthesisUtterance) return false; return voices.length ? !!find(lang) : dead ? false : null; };
  window.SAY = {
    // true = ada suara, false = tiada, null = peranti belum memberitahu
    has(lang = 'ar') { return cloud ? true : device(lang); },
    cloud: (lang = 'ar') => !!cloud && device(lang) !== true,
    speak(text, lang = 'ar', done, slow) {
      const me = ++turn, own = device(lang);
      const t = lang === 'ar' ? String(text).replace(/\u0670/g, '\u064E').replace(/ـ/g, '') : String(text).replace(/…+/g, ' ').replace(/\(.*?\)/g, '');
      const end = () => { if (me === turn && done) done(); };
      if (own !== true && cloud) {
        if (synth) synth.cancel();
        cloud.speak(t, { language: lang, rate: slow ? 0.7 : 0.9 }).then(end, (e) => {
          if (me !== turn) return; const c = e && e.code; if (c === 'not_granted') { cloud = null; } if (c !== 'viewer_stopped' && window.onVoiceFail) window.onVoiceFail(); end();
        });
        return true;
      }
      if (own === false) return false;
      synth.cancel();
      const u = new SpeechSynthesisUtterance(t), v = find(lang);
      u.lang = v ? v.lang : CODE[lang]; if (v) u.voice = v; u.rate = (lang === 'ar' ? 0.8 : 0.9) * (slow ? 0.6 : 1);
      u.onend = end; u.onerror = end;
      // sesetengah peranti tidak menyenaraikan suara: jika tiada bunyi bermula, anggap tiada suara
      if (own === null) { const h = setTimeout(() => { if (me !== turn || voices.length) return; dead = true; synth.cancel(); if (window.onVoiceFail) window.onVoiceFail(true); end(); }, 3000); u.onstart = () => clearTimeout(h); }
      synth.speak(u); return true;
    },
    stop() { turn++; if (synth) synth.cancel(); if (cloud) try { cloud.stop(); } catch (e) { /* */ } },
  };
})();
