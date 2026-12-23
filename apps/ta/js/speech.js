/* Membaca kuat. Pilihan 1: suara pada peranti. Pilihan 2 (hanya di dalam Claude): suara Claude, masih percubaan untuk bahasa Tamil.
   SAY.ok = suara Tamil peranti sahaja; soalan "Dengar" yang diberi markah hanya guna suara ini. */
(function () {
  const synth = window.speechSynthesis;
  const cache = {};
  let tts = null, turn = 0;
  const find = (lang) => {
    if (cache[lang]) return cache[lang];
    const v = synth ? synth.getVoices().filter((x) => x.lang.toLowerCase().split(/[-_]/)[0] === lang) : [];
    return (cache[lang] = v.find((x) => /MY|SG|GB|CN/.test(x.lang)) || v[0] || null);
  };
  const changed = () => window.dispatchEvent(new Event('tamilvoice'));
  if (synth && synth.addEventListener) synth.addEventListener('voiceschanged', () => { Object.keys(cache).forEach((k) => delete cache[k]); if (find('ta')) changed(); });
  if (window.claude && window.claude.use) Promise.resolve(window.claude.use('tts')).then((t) => { tts = t; if (t) changed(); }).catch(() => { /* tiada */ });

  const device = (voice, text, rate) => new Promise((res) => {
    synth.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = voice.lang; u.voice = voice; u.rate = rate;
    u.onend = () => res(true); u.onerror = (e) => res(e.error === 'canceled' || e.error === 'interrupted');
    setTimeout(() => res(true), 3000 + text.length * 400); // sesetengah telefon tidak menghantar onend
    synth.speak(u);
  });
  window.SAY = {
    has: (lang) => !!find(lang) || !!tts,
    get ok() { return !!find('ta'); },
    get source() { return find('ta') ? 'device' : tts ? 'claude' : ''; },
    /* false = tiada suara langsung; jika ada, janji yang selesai apabila habis dibaca (nilai false = gagal) */
    speak(text, lang = 'ta', rate = 0.8) {
      const voice = find(lang), me = ++turn;
      if (voice) return device(voice, text, rate);
      if (!tts) return false;
      return tts.speak(text, { language: lang, rate: Math.max(0.7, rate) }).then(() => true, (e) => {
        if (e && e.code === 'not_granted') { tts = null; changed(); }
        return me !== turn; // digantikan oleh bacaan baharu bukan kegagalan
      });
    },
    stop() { turn++; if (synth) synth.cancel(); if (tts) try { Promise.resolve(tts.stop()).catch(() => {}); } catch (e) { /* */ } },
  };
})();
