/* Rakaman suara murid: kekal dalam ingatan halaman ini sahaja. Tidak disimpan dan tidak dihantar ke mana-mana. */
(function () {
  const MAX = 8000, KEEP = 30, clips = new Map();
  let ctx = null, stream = null, rec = null, timer = 0, turn = 0, src = null;
  const audio = () => { const C = window.AudioContext || window.webkitAudioContext; ctx = ctx || new C(); if (ctx.state === 'suspended') ctx.resume(); return ctx; };
  const release = () => { clearTimeout(timer); if (stream) stream.getTracks().forEach((t) => t.stop()); stream = null; rec = null; };
  window.MIC = {
    // dalam Claude, mikrofon tidak diisytiharkan supaya halaman masih boleh dikongsi; rakaman hidup di laman web sendiri
    off: !!window.claude || !(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder && (window.AudioContext || window.webkitAudioContext)), why: 'none', key: null,
    has: (k) => clips.has(k),
    // ui(keadaan): 'ask' | 'live' | 'done' | 'quiet' | 'fail' | 'off'
    async start(k, ui) {
      this.cancel(); const me = turn; audio(); this.key = k; ui('ask');
      let s; try { s = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch (e) {
        if (me !== turn) return; this.key = null; this.off = true; this.why = e.name === 'NotFoundError' ? 'none' : 'denied'; ui('off'); return;
      }
      if (me !== turn) { s.getTracks().forEach((t) => t.stop()); return; }
      stream = s; const parts = []; const r = rec = new MediaRecorder(s);
      r.ondataavailable = (e) => { if (e.data.size) parts.push(e.data); };
      r.onstop = async () => {
        release(); if (me !== turn) return; this.key = null;
        try {
          const b = await ctx.decodeAudioData(await new Blob(parts, { type: r.mimeType }).arrayBuffer()); if (me !== turn) return;
          const d = b.getChannelData(0); let top = 0; for (let i = 0; i < d.length; i += 8) top = Math.max(top, Math.abs(d[i]));
          if (top < 0.01) { ui('quiet'); return; }
          clips.delete(k); clips.set(k, b); if (clips.size > KEEP) clips.delete(clips.keys().next().value); ui('done');
        } catch (e) { if (me === turn) ui('fail'); }
      };
      r.start(); timer = setTimeout(() => this.stop(), MAX); ui('live');
    },
    stop() { if (rec && rec.state !== 'inactive') rec.stop(); },
    cancel() { turn++; this.key = null; if (rec && rec.state !== 'inactive') rec.stop(); release(); this.quiet(); },
    play(k, done) { const b = clips.get(k); if (!b) { if (done) done(); return; } this.quiet(); const n = audio().createBufferSource(); n.buffer = b; n.connect(ctx.destination); n.onended = () => { if (src === n) { src = null; if (done) done(); } }; src = n; n.start(); },
    quiet() { const n = src; src = null; if (n) try { n.stop(); } catch (e) { /* sudah tamat */ } },
    clear() { this.cancel(); clips.clear(); },
  };
})();
