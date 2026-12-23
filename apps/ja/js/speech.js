/* Reads text aloud. First choice: the device's own voices. If the device has no Japanese voice and the page is open
   inside Claude, Claude's reading voice is used for Japanese. Only the course's own text is ever read this way. */
(function () {
  const synth = window.speechSynthesis;
  let claudeVoice = null;
  const voices = () => (synth ? synth.getVoices() : []);
  const find = (lang) => { const v = voices().filter((x) => x.lang.toLowerCase().replace('_', '-').startsWith(lang)); return v.find((x) => x.localService) || v[0] || null; };
  const device = (lang) => !!(synth && window.SpeechSynthesisUtterance && find(lang));
  const changed = () => document.dispatchEvent(new Event('voicechange'));
  if (synth) { voices(); if (synth.addEventListener) synth.addEventListener('voiceschanged', changed); } // some browsers load the list only after the first ask
  if (window.claude && window.claude.use) window.claude.use('tts').then((t) => { claudeVoice = t; changed(); }).catch(() => { /* not offered here */ });
  window.SAY = {
    device,
    source(lang = 'ja') { return device(lang) ? 'device' : lang === 'ja' && claudeVoice ? 'claude' : ''; },
    ok(lang = 'ja') { return !!this.source(lang); },
    speak(text, lang = 'ja', rate = 0.8, failed) {
      const src = this.source(lang); if (!src) return false;
      this.stop();
      if (src === 'claude') {
        claudeVoice.speak(String(text), { language: 'ja', rate: Math.max(0.7, Math.min(1, rate + 0.1)) })
          .catch((e) => { if (e && e.code === 'not_granted') { claudeVoice = null; changed(); if (failed) failed(); } });
        return true;
      }
      const v = find(lang), u = new SpeechSynthesisUtterance(String(text)); u.lang = v.lang; u.voice = v; u.rate = rate;
      synth.speak(u); return true;
    },
    stop() { if (synth) synth.cancel(); if (claudeVoice) try { claudeVoice.stop(); } catch { /* nothing was playing */ } },
  };
})();
