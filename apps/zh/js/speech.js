/* Read-aloud with the device's own voices (inside Claude, a Claude voice when the device has no Mandarin one), and a hummed tune for each Mandarin tone (works without any voice). */
(function () {
  const synth = window.speechSynthesis;
  let voices = [], tts = null;
  if (window.claude && window.claude.use) Promise.resolve(window.claude.use('tts')).then((t) => { if (!t) return; tts = t; if (!SAY.device() && window.onVoices) window.onVoices(); }).catch(() => {});
  const load = () => { voices = synth ? synth.getVoices() : []; if (window.onVoices) window.onVoices(); };
  // Mandarin only: zh-HK and yue are Cantonese voices and would teach the wrong sounds.
  const isMandarin = (v) => /^(zh|cmn)/i.test(v.lang) && !/HK|MO|yue/i.test(v.lang) && !/cantonese|粤|粵/i.test(v.name);
  const find = (lang) => (lang === 'zh'
    ? voices.filter(isMandarin).sort((a, b) => /CN|Hans|SG/i.test(b.lang) - /CN|Hans|SG/i.test(a.lang))[0]
    : voices.find((v) => v.lang.toLowerCase().startsWith(lang))) || null;
  if (synth) { load(); if (synth.addEventListener) synth.addEventListener('voiceschanged', load); }
  window.SAY = {
    has: (lang = 'zh') => SAY.device(lang) || (lang === 'zh' && !!tts),
    device: (lang = 'zh') => !!(synth && window.SpeechSynthesisUtterance && find(lang)),
    speak(text, lang = 'zh', rate = 0.75) {
      const v = synth && window.SpeechSynthesisUtterance && find(lang);
      if (!v) {
        if (lang !== 'zh' || !tts) return false;
        tts.speak(String(text), { language: 'zh-CN', rate: rate < 0.6 ? 0.7 : 0.9 }).catch((e) => { if (e && e.code === 'not_granted') { tts = null; if (window.onVoices) window.onVoices(); } else if (e && e.code === 'rate_limited' && window.onVoiceBusy) window.onVoiceBusy(); });
        return true;
      }
      synth.cancel();
      const u = new SpeechSynthesisUtterance(String(text)); u.voice = v; u.lang = v.lang; u.rate = rate;
      synth.speak(u); return true;
    },
    stop() { if (synth) synth.cancel(); if (tts) { try { tts.stop(); } catch (e) { /* nothing playing */ } } },
  };

  let ctx = null;
  // [seconds from start, pitch in Hz]: 1 high and flat, 2 rising, 3 low dip, 4 falling
  const SHAPE = { 1: [[0, 262], [0.55, 262]], 2: [[0, 185], [0.5, 270]], 3: [[0, 185], [0.32, 128], [0.7, 190]], 4: [[0, 290], [0.38, 135]] };
  window.TUNE = (n, delay = 0) => {
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC || !SHAPE[n]) return;
    ctx = ctx || new AC(); if (ctx.state === 'suspended') ctx.resume();
    const t = ctx.currentTime + 0.05 + delay, o = ctx.createOscillator(), f = ctx.createBiquadFilter(), g = ctx.createGain(), p = SHAPE[n], end = t + p[p.length - 1][0];
    o.type = 'sawtooth'; f.type = 'lowpass'; f.frequency.value = 900;
    p.forEach(([s, hz], i) => (i ? o.frequency.linearRampToValueAtTime(hz, t + s) : o.frequency.setValueAtTime(hz, t)));
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.3, t + 0.05); g.gain.setValueAtTime(0.3, end - 0.08); g.gain.linearRampToValueAtTime(0.0001, end);
    o.connect(f); f.connect(g); g.connect(ctx.destination); o.start(t); o.stop(end + 0.05);
  };
})();
