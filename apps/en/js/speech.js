/* Reads English words and sentences aloud.
   1. the device's own English voice (works offline), or
   2. inside Claude, when the device has no English voice, the Claude voice (only the text to read is sent). */
(function () {
  const synth = window.speechSynthesis;
  let voice = null, tts = null, run = 0;
  const tell = () => window.dispatchEvent(new Event('sayready'));
  const choose = () => { const had = !!voice, v = synth ? synth.getVoices().filter((x) => /^en/i.test(x.lang)) : []; voice = v.find((x) => /en[-_]GB/i.test(x.lang)) || v[0] || null; if (!!voice !== had) tell(); };
  if (synth) { choose(); if (synth.addEventListener) synth.addEventListener('voiceschanged', choose); }
  if (window.claude && window.claude.use) Promise.resolve(window.claude.use('tts')).then((t) => { if (t) { tts = t; tell(); } }).catch(() => {});
  const device = () => !!(synth && window.SpeechSynthesisUtterance && voice);
  const clean = (t) => String(t).replace(/_+/g, ' … ').replace(/ \/ /g, ', ');
  window.SAY = {
    get ok() { return device() || !!tts; },
    // done(true) when the words were read to the end, done(false) when they were not
    speak(text, rate = 0.85, done = () => {}) {
      this.stop(); const me = run, end = (ok) => { if (me === run) { run++; done(ok); } };
      if (device()) {
        const u = new SpeechSynthesisUtterance(clean(text)); u.lang = voice.lang; u.voice = voice; u.rate = rate;
        u.onend = () => end(true); u.onerror = () => end(false); this._u = u; synth.speak(u); return true;
      }
      if (tts) {
        tts.speak(clean(text), { language: 'en', rate: Math.max(0.7, rate) }).then(() => end(true)).catch((e) => { if (e && e.code === 'not_granted') { tts = null; tell(); } if (me === run) window.dispatchEvent(new CustomEvent('sayfail', { detail: e && e.code })); end(false); });
        return true;
      }
      return false;
    },
    stop() { run++; if (synth) synth.cancel(); if (tts) { try { const p = tts.stop(); if (p && p.catch) p.catch(() => {}); } catch { /* */ } } },
  };
})();
