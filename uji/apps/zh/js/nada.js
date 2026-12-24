/* A hummed tune for each Mandarin tone (works without any voice). */
(function () {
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
