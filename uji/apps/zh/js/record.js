/* Record and compare. The recording stays in this page's memory: it is never saved, uploaded or scored.
   Only on the real website: inside Claude the microphone is not declared, so it is never asked for there.
   The clip is dropped when the child records again or leaves the page. */
(function () {
  const L = (a, b) => window.L(a, b);
  let rec = null, stream = null, url = null, timer = 0, state = 'idle', embedded = !!window.claude || window.top !== window, blocked = embedded || !(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder), player = null, run = 0;
  const inner = () => (blocked
    ? `<p class="fine">${SAY.has() ? L('Dengar, sebut kuat-kuat, kemudian dengar sekali lagi. Sama tak bunyinya? Minta kawan atau ibu bapa dengar juga.', 'Listen, say it out loud, then listen again. Did it sound the same? Ask a friend or parent to listen too.') : L('Baca pinyin kuat-kuat dan ikut nadanya. Minta kawan atau ibu bapa dengar.', 'Read the pinyin out loud and follow the tones. Ask a friend or parent to listen.')}</p>`
    : state === 'live' ? `<button class="btn danger solid" data-act="recstop">⏹️ ${L('Berhenti', 'Stop')}</button><span class="live" role="status">● ${L('Sedang merakam', 'Recording')}</span>`
      : state === 'ask' ? `<span class="fine" role="status">${L('Benarkan mikrofon dahulu…', 'Please allow the microphone…')}</span>`
        : `<button class="btn" data-act="recstart">🎤 ${url ? L('Rakam semula', 'Record again') : L('Rakam suara saya', 'Record my voice')}</button>${url ? `<button class="btn primary" data-act="recplay">▶️ ${L('Suara saya', 'My voice')}</button>` : ''}<p class="fine">${L('Rakaman kekal pada peranti ini dan tidak disimpan.', 'The recording stays on this device and is not saved.')}</p>`);
  const paint = () => document.querySelectorAll('[data-rec]').forEach((el) => { el.innerHTML = inner(); });
  const release = () => { clearTimeout(timer); if (stream) stream.getTracks().forEach((t) => t.stop()); stream = null; };
  const REC = {
    html: () => `<div class="rec" data-rec>${inner()}</div>`,
    async start() {
      REC.reset(); SAY.stop(); const me = ++run; state = 'ask'; paint();
      try {
        const got = await navigator.mediaDevices.getUserMedia({ audio: true });
        if (me !== run) { got.getTracks().forEach((t) => t.stop()); return; } // the child has moved on
        stream = got; const chunks = []; rec = new MediaRecorder(stream);
        rec.ondataavailable = (e) => { if (e.data.size) chunks.push(e.data); };
        rec.onstop = () => { if (me !== run) return; release(); if (chunks.length) url = URL.createObjectURL(new Blob(chunks, { type: rec.mimeType })); state = 'idle'; paint(); };
        rec.start(); state = 'live'; paint(); timer = setTimeout(REC.stop, 10000);
      } catch (e) { if (me !== run) return; release(); state = 'idle'; blocked = true; paint(); }
    },
    stop() { if (rec && rec.state === 'recording') rec.stop(); },
    play() { if (!url) return; SAY.stop(); if (player) player.pause(); player = new Audio(url); player.play().catch(() => {}); },
    reset() { run++; if (rec && rec.state === 'recording') rec.stop(); release(); if (player) player.pause(); player = null; if (url) URL.revokeObjectURL(url); url = null; state = 'idle'; paint(); },
  };
  window.REC = REC;
})();
