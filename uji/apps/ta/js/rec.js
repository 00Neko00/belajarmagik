/* Rakam suara sendiri. Rakaman kekal dalam memori halaman ini sahaja: tidak disimpan dan tidak dihantar ke mana-mana. */
(function () {
  const MAX = 10000;
  let mr = null, stream = null, timer = 0, url = '', audio = null, wanted = 0;
  // Halaman di dalam Claude tidak meminta mikrofon, supaya ia boleh dikongsi kepada umum. Di laman web sebenar rakaman berfungsi.
  const policy = document.permissionsPolicy || document.featurePolicy;
  let off = !!window.claude || !(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder) || !!(policy && policy.allowsFeature && !policy.allowsFeature('microphone'));
  const release = () => { clearTimeout(timer); if (stream) stream.getTracks().forEach((t) => t.stop()); stream = null; mr = null; };
  window.REC = {
    get available() { return !off; }, get live() { return !!mr; }, get has() { return !!url; },
    /* onDone dipanggil apabila rakaman siap. Memulangkan '' jika bermula, atau kod sebab jika gagal. */
    async start(onDone) {
      if (off) return 'off';
      this.clear(); const me = ++wanted;
      let s;
      try { s = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch (e) {
        if (e.name === 'NotFoundError') { off = true; return 'none'; }
        off = true; return 'denied';
      }
      if (me !== wanted) { s.getTracks().forEach((t) => t.stop()); return 'cancelled'; }
      stream = s;
      const parts = [], r = new MediaRecorder(s); mr = r;
      r.ondataavailable = (e) => { if (e.data.size) parts.push(e.data); };
      r.onstop = () => { const keep = me === wanted; if (mr === r) release(); if (keep && parts.length) url = URL.createObjectURL(new Blob(parts, { type: r.mimeType })); if (keep) onDone(); };
      r.start(); timer = setTimeout(() => this.stop(), MAX);
      return '';
    },
    stop() { if (mr && mr.state !== 'inactive') mr.stop(); },
    play() { return new Promise((res) => { if (!url) return res(false); if (audio) audio.pause(); audio = new Audio(url); audio.onended = () => res(true); audio.onerror = () => res(false); audio.play().catch(() => res(false)); }); },
    clear() { wanted++; if (audio) { audio.pause(); audio = null; } this.stop(); release(); if (url) URL.revokeObjectURL(url); url = ''; },
  };
})();
