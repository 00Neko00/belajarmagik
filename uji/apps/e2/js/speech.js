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
    // reads a conversation: lines = [[speaker, words], …]; each speaker keeps one voice. onLine(i) is called before each line.
    script(lines, done = () => {}, onLine = () => {}) {
      if (!this.ok) return false;
      this.stop(); const me = run, who = [...new Set(lines.map((l) => l[0]))], end = (ok) => { if (me === run) { run++; done(ok); } };
      const all = synth ? synth.getVoices().filter((x) => /^en/i.test(x.lang)) : [], mine = voice ? [voice, ...all.filter((x) => x !== voice && x.lang === voice.lang), ...all.filter((x) => x.lang !== voice.lang)] : [];
      const names = ['airy', 'buttery', 'glassy', 'rounded']; let i = 0, tries = 0;
      const step = () => {
        if (me !== run) return; if (i >= lines.length) { end(true); return; }
        const [w, text] = lines[i], k = who.indexOf(w); onLine(i);
        const next = () => { if (me !== run) return; i++; tries = 0; setTimeout(step, 350); };
        if (device()) {
          const u = new SpeechSynthesisUtterance(clean(text)); u.voice = mine[k % mine.length]; u.lang = u.voice.lang; u.rate = 0.92; u.pitch = mine.length > k ? 1 : [1, 0.75, 1.25, 0.9][k % 4];
          u.onend = next; u.onerror = () => end(false); this._u = u; synth.speak(u);
        } else tts.speak([{ text: clean(text), voice: names[k % 4] }], { language: 'en', rate: 0.95 }).then(next).catch((e) => {
          if (me !== run) return;
          if (e && e.code === 'busy' && tries++ < 3) { setTimeout(step, 900); return; }
          if (e && e.code === 'not_granted') { tts = null; tell(); } window.dispatchEvent(new CustomEvent('sayfail', { detail: e && e.code })); end(false);
        });
      };
      step(); return true;
    },
    stop() { run++; if (synth) synth.cancel(); if (tts) { try { const p = tts.stop(); if (p && p.catch) p.catch(() => {}); } catch { /* */ } } },
  };
})();
