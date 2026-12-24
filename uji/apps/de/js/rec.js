/* Record and compare, for the version hosted as a website. Inside Claude the microphone is off (asking for it can stop the page
   being shared publicly), so the pages there simply say "say it out loud". The recording stays in this page's memory: it is never saved, uploaded or checked by a computer. */
(function () {
  const MAX = 8000; let stream = null, rec = null, timer = 0, url = '', audio = null, asked = 0;
  const R = {
    state: 'idle', text: '', onchange: null, blocked: !!window.claude || !(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder),
    has: (t) => !!url && R.text === t,
    async start(text) {
      if (R.blocked || R.state !== 'idle') return; const me = ++asked; R.clear(); asked = me; R.text = text; set('ask');
      window.SAY.stop(); let s;
      try { s = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch (e) { if (me === asked) { R.blocked = true; set('idle'); } return; }
      if (me !== asked) { s.getTracks().forEach((t) => t.stop()); return; }     // the child has already moved on
      stream = s; const parts = [];
      try { rec = new MediaRecorder(s); } catch (e) { release(); R.blocked = true; set('idle'); return; }
      rec.ondataavailable = (e) => { if (e.data.size) parts.push(e.data); };
      const mine = rec; rec.onstop = () => { if (me === asked && parts.length) url = URL.createObjectURL(new Blob(parts, { type: mine.mimeType })); if (me === asked) { release(); set('idle'); } };
      rec.start(); set('on'); timer = setTimeout(R.finish, MAX);
    },
    finish() { clearTimeout(timer); if (rec && rec.state !== 'inactive') rec.stop(); },
    play() { return new Promise((res) => { if (!url) return res(false); if (audio) audio.pause(); audio = new Audio(url); audio.onended = () => res(true); audio.onerror = () => res(false); audio.play().catch(() => res(false)); }); },
    clear() { asked++; clearTimeout(timer); if (rec && rec.state !== 'inactive') { rec.onstop = null; rec.stop(); } release(); if (audio) { audio.pause(); audio = null; } if (url) URL.revokeObjectURL(url); url = ''; R.text = ''; R.state = 'idle'; },
  };
  function release() { if (stream) stream.getTracks().forEach((t) => t.stop()); stream = rec = null; }
  function set(s) { R.state = s; if (R.onchange) R.onchange(); }
  addEventListener('pagehide', () => R.clear());
  window.REC = R;
})();
