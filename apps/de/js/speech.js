/* Reads words aloud. German is only read by a German voice: first the device's own voice; if it has none and the page is open
   inside Claude, Claude's reading voice (only fixed course text is ever sent there, never a pupil's name or recording). */
(function () {
  const synth = window.speechSynthesis, can = !!(synth && window.SpeechSynthesisUtterance);
  let voices = [], cloud = null, turn = 0, finish = null;
  const changed = () => { if (window.onVoices) window.onVoices(); };
  const load = () => { voices = can ? synth.getVoices() : []; changed(); };
  if (can) { load(); if (synth.addEventListener) synth.addEventListener('voiceschanged', load); }
  if (window.claude && window.claude.use) Promise.resolve(window.claude.use('tts')).then((t) => { cloud = t || null; if (cloud) changed(); }).catch(() => {});
  const find = (lang) => { const p = lang.slice(0, 2).toLowerCase(), l = voices.filter((v) => v.lang.toLowerCase().startsWith(p)); return l.find((v) => v.lang.replace('_', '-') === lang) || l[0] || null; };
  const stop = () => { turn++; if (can) synth.cancel(); if (cloud) { try { Promise.resolve(cloud.stop()).catch(() => {}); } catch (e) { /* */ } } if (finish) { finish(false); finish = null; } };
  // resolves true when the words have been spoken, false when they could not be or were stopped
  function play(text, { rate = 0.8, lang = 'de-DE', who = '' } = {}) {
    stop(); const me = turn, v = find(lang), t = String(text).replace(/_+/g, ' … ');
    return new Promise((res) => {
      let timer; const end = (ok) => { clearTimeout(timer); if (me === turn) finish = null; res(ok); }; finish = end;
      if (!v && cloud && lang.startsWith('de')) {
        cloud.speak(t, { language: 'de', rate: rate < 0.7 ? 0.7 : 0.95, ...(who ? { voice: who === 'A' ? 'airy' : 'rounded' } : {}) }).then(() => end(true), (e) => { if (e && e.code === 'not_granted') { cloud = null; changed(); } end(false); }); return;
      }
      if (!can || (voices.length && !v)) return end(false);
      const u = new SpeechSynthesisUtterance(t); u.lang = v ? v.lang : lang; if (v) u.voice = v; u.rate = rate; if (who) u.pitch = who === 'A' ? 1.25 : 0.9;
      u.onend = () => end(true); u.onerror = () => end(false); timer = setTimeout(() => end(false), 4000 + (t.length * 160) / rate); synth.speak(u);
    });
  }
  window.SAY = {
    has: (lang) => !!find(lang),
    get ok() { return !!find('de-DE') || !!cloud; },
    // some Android browsers list no voices at all but can still speak, so an empty list is worth a try
    get maybe() { return !!cloud || (can && (!voices.length || !!find('de-DE'))); },
    play, stop,
    speak(text, rate = 0.8, lang = 'de-DE') { if (!find(lang) && !(cloud && lang.startsWith('de')) && (!can || voices.length)) return false; play(text, { rate, lang }); return true; },
  };
})();
