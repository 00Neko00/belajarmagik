/* Suara haiwan untuk album, dijana dengan Web Audio (daripada MateMagik js/sound.js). Dimuatkan oleh halaman album, dan oleh js/bridge.js untuk pelekat yang dimenangi dalam setiap subjek.
   SUIS: window.BM_BUNYI_RAKAMAN = true dalam config.js memuatkan rakaman daripada js/bunyi-data.js ({ '<id pelekat>': '<mp3 base64>' }).
   Tanpa suis itu, dan bagi haiwan tanpa rakaman atau rakaman yang gagal, suara Web Audio dimainkan. */
(function () {
  let ctx = null, sfxGain = null;
  function ac() {
    if (!ctx) { const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null; ctx = new AC(); sfxGain = ctx.createGain(); sfxGain.gain.value = 0.5; sfxGain.connect(ctx.destination); }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }
  const play = (fn) => { try { if (ac()) fn(ctx.currentTime + 0.01); } catch (e) { /* tiada audio */ } };
  const NOTE = (n) => 440 * Math.pow(2, (n - 69) / 12); // MIDI → Hz
  function tone(freq, start, dur, { type = 'sine', vol = 0.5, slide = 0, attack = 0.005, out } = {}) {
    const c = ac(); if (!c) return;
    const o = c.createOscillator(), g = c.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, start);
    if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, freq * slide), start + dur);
    g.gain.setValueAtTime(0.0001, start);
    g.gain.exponentialRampToValueAtTime(vol, start + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, start + dur);
    o.connect(g); g.connect(out || sfxGain); o.start(start); o.stop(start + dur + 0.02);
  }
  function noise(start, dur, { vol = 0.3, hp = 1000, out } = {}) {
    const c = ac(); if (!c) return;
    const len = Math.floor(c.sampleRate * dur), buf = c.createBuffer(1, len, c.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    f.type = 'highpass'; f.frequency.value = hp; g.gain.value = vol;
    s.buffer = buf; s.connect(f); f.connect(g); g.connect(out || sfxGain); s.start(start);
  }
  function animal(kind, stage = 2) {
      play((t) => {
        const c = ctx, st = Math.max(0, Math.min(3, stage | 0));
        const pm = [1.7, 1.3, 1, 0.84][st] * (0.95 + Math.random() * 0.1), dm = [0.72, 0.88, 1, 1.18][st];
        // legendary: a soft echo on everything it says
        let out = sfxGain;
        if (st === 3) { const dl = c.createDelay(1), fb = c.createGain(), wet = c.createGain(), mix = c.createGain(); dl.delayTime.value = 0.19; fb.gain.value = 0.35; wet.gain.value = 0.45; mix.connect(sfxGain); mix.connect(dl); dl.connect(fb); fb.connect(dl); dl.connect(wet); wet.connect(sfxGain); out = mix; setTimeout(() => { try { mix.disconnect(); } catch (e) { /* */ } }, 4000); }
        const voice0 = (f0, f1, dur, o = {}) => voiceRaw(f0 * pm, f1 * pm, dur * dm, { ...o, at: o.at == null ? t : t + (o.at - t) * dm });
        const voiceRaw = (f0, f1, dur, { type = 'sawtooth', vol = 0.35, vib = 0, vibF = 6, at = t, q = 1 } = {}) => {
          const o = c.createOscillator(), g = c.createGain(), flt = c.createBiquadFilter();
          o.type = type; o.frequency.setValueAtTime(f0, at); o.frequency.exponentialRampToValueAtTime(Math.max(30, f1), at + dur);
          if (vib) { const l = c.createOscillator(), lg = c.createGain(); l.frequency.value = vibF; lg.gain.value = vib; l.connect(lg); lg.connect(o.frequency); l.start(at); l.stop(at + dur); }
          flt.type = 'lowpass'; flt.frequency.value = Math.max(f0, f1) * 4; flt.Q.value = q;
          g.gain.setValueAtTime(0.0001, at); g.gain.exponentialRampToValueAtTime(vol, at + 0.03); g.gain.setValueAtTime(vol, at + dur * 0.7); g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
          o.connect(flt); flt.connect(g); g.connect(out); o.start(at); o.stop(at + dur + 0.05);
          // a little breath makes it sound alive
          if (type !== 'sine' && st > 0) noise(at, Math.min(dur, 0.25), { vol: vol * 0.12, hp: 1500 });
        };
        const voice = voice0;
        const S = {
          meow: () => { voice(500, 900, 0.18, { type: 'triangle' }); voice(900, 420, 0.45, { type: 'triangle', at: t + 0.17, vib: 25 }); },
          cluck: () => [0, 0.14, 0.28, 0.5].forEach((d, i) => voice(i === 3 ? 900 : 650, i === 3 ? 1300 : 500, i === 3 ? 0.3 : 0.09, { type: 'square', vol: 0.18, at: t + d })),
          ribbit: () => [0, 0.22].forEach((d) => voice(180, 260, 0.16, { type: 'square', vol: 0.25, vib: 60, vibF: 40, at: t + d })),
          baa: () => voice(420, 380, 0.7, { type: 'sawtooth', vol: 0.25, vib: 30, vibF: 9 }),
          moo: () => voice(140, 95, 1.0, { type: 'sawtooth', vol: 0.35, vib: 6, vibF: 4 }),
          woof: () => [0, 0.25].forEach((d) => { voice(420, 180, 0.16, { type: 'sawtooth', vol: 0.35, at: t + d }); noise(t + d, 0.06, { vol: 0.2, hp: 800 }); }),
          roar: () => { voice(180, 90, 1.0, { type: 'sawtooth', vol: 0.45, vib: 25, vibF: 30 }); noise(t, 0.9, { vol: 0.25, hp: 200 }); },
          hoot: () => [0, 0.35, 0.55].forEach((d, i) => voice(420, 380, i ? 0.18 : 0.3, { type: 'sine', vol: 0.4, at: t + d })),
          quack: () => [0, 0.2].forEach((d) => voice(700, 450, 0.15, { type: 'sawtooth', vol: 0.25, q: 8, at: t + d })),
          trumpet: () => { voice(300, 700, 0.25, { type: 'sawtooth', vol: 0.3, vib: 20 }); voice(700, 650, 0.6, { type: 'sawtooth', vol: 0.3, vib: 30, at: t + 0.22 }); },
          bubble: () => [0, 0.08, 0.15, 0.24, 0.3].forEach((d, i) => voice(300 + i * 120, 900 + i * 150, 0.07, { type: 'sine', vol: 0.3, at: t + d })),
          buzz: () => voice(220, 240, 0.8, { type: 'sawtooth', vol: 0.2, vib: 40, vibF: 50 }),
          chirp: () => [0, 0.1, 0.2].forEach((d) => voice(2000, 3200, 0.07, { type: 'sine', vol: 0.25, at: t + d })),
          squeak: () => [0, 0.12].forEach((d) => voice(1400, 2200, 0.09, { type: 'sine', vol: 0.3, at: t + d })),
          honk: () => [0, 0.25].forEach((d) => voice(330, 300, 0.2, { type: 'square', vol: 0.2, q: 5, at: t + d })),
          grunt: () => voice(110, 80, 0.4, { type: 'sawtooth', vol: 0.4, vib: 15, vibF: 25 }),
          growl: () => voice(130, 110, 0.7, { type: 'sawtooth', vol: 0.4, vib: 30, vibF: 35 }),
          snore: () => { voice(120, 90, 0.6, { type: 'sawtooth', vol: 0.2, vib: 20, vibF: 20 }); noise(t + 0.65, 0.5, { vol: 0.12, hp: 2000 }); },
          boing: () => voice(150, 800, 0.35, { type: 'sine', vol: 0.4, vib: 30, vibF: 18 }),
          splash: () => { noise(t, 0.4, { vol: 0.35, hp: 1200 }); voice(800, 200, 0.3, { type: 'sine', vol: 0.2 }); },
          chomp: () => [0, 0.18].forEach((d) => { noise(t + d, 0.05, { vol: 0.5, hp: 300 }); voice(200, 90, 0.08, { type: 'square', vol: 0.25, at: t + d }); }),
          kaching: () => { tone(NOTE(88), t, 0.08, { type: 'square', vol: 0.2 }); tone(NOTE(95), t + 0.08, 0.4, { type: 'triangle', vol: 0.25 }); noise(t + 0.08, 0.3, { vol: 0.1, hp: 6000 }); },
          fanfare: () => [67, 72, 76, 79].forEach((n, i) => tone(NOTE(n), t + i * 0.1, 0.35, { type: 'sawtooth', vol: 0.18 })),
          neigh: () => { voice(500, 1100, 0.2, { type: 'sawtooth', vol: 0.25, vib: 40, vibF: 18 }); voice(1100, 380, 0.7, { type: 'sawtooth', vol: 0.25, vib: 70, vibF: 22, at: t + 0.18 }); },
          hiss: () => noise(t, 0.9 * dm, { vol: 0.3, hp: 4500 }),
          screech: () => { voice(1800, 2600, 0.12, { type: 'sawtooth', vol: 0.18, q: 6 }); voice(2600, 1400, 0.55, { type: 'sawtooth', vol: 0.18, vib: 80, vibF: 30, q: 6, at: t + 0.1 }); },
          coo: () => [0, 0.35].forEach((d) => voice(380, 300, 0.3, { type: 'sine', vol: 0.4, vib: 12, vibF: 7, at: t + d })),
        };
        (S[kind] || S.boing)();
        if (st === 0) [0.05, 0.14].forEach((d) => tone(NOTE(96), t + 0.6 + d, 0.08, { type: 'sine', vol: 0.08 }));
        if (st === 3) [84, 88, 91, 96].forEach((n, i) => tone(NOTE(n), t + 0.75 + i * 0.07, 0.4, { type: 'triangle', vol: 0.1 }));
      });
  }
  // ---------- rakaman ----------
  const ROOT = document.currentScript.src.replace(/bunyi\.js.*$/, ''), siap = {}; let kini = null, giliran = 0;
  const data = !window.BM_BUNYI_RAKAMAN || window.BM_BUNYI_DATA ? null : new Promise((ok) => { const e = document.createElement('script'); e.src = ROOT + 'bunyi-data.js'; e.onload = e.onerror = ok; document.head.append(e); });
  const buka = (id) => (siap[id] = siap[id] || new Promise((res, rej) => { const b = atob(window.BM_BUNYI_DATA[id]), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); ctx.decodeAudioData(u.buffer, res, rej); }));
  function bunyi(kind, stage, id) {
    const g = ++giliran; if (kini) { try { kini.stop(); } catch (e) { /* sudah tamat */ } kini = null; }
    const main = () => { if (g !== giliran) return; if (!(window.BM_BUNYI_DATA || {})[id] || !ac()) return animal(kind, stage);
      buka(id).then((b) => { if (g !== giliran) return; kini = ctx.createBufferSource(); kini.buffer = b; kini.connect(ctx.destination); kini.start(); }).catch(() => { if (g === giliran) animal(kind, stage); }); };
    if (!window.BM_BUNYI_RAKAMAN) return animal(kind, stage);
    if (window.BM_BUNYI_DATA || !data) return main();
    ac(); Promise.race([data, new Promise((ok) => setTimeout(ok, 5000))]).then(main); // rakaman masih dimuat: tunggu sebentar supaya bunyinya sama seperti biasa
  }
  addEventListener('click', ac, { capture: true, once: true }); // iPhone hanya membenarkan bunyi selepas satu ketikan
  window.BM_BUNYI = bunyi;
})();
