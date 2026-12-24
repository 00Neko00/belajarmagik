/* Dijalankan oleh app Android sebelum skrip setiap halaman. Memberi laman perkara yang tiada dalam WebView:
   speechSynthesis, window.print() dan muat turun fail. Laman tidak perlu tahu ia dibuka dalam app. */
(function () {
  const N = window.BMApkNative;
  if (!N || window.__bmApk) return;
  const on = {};
  window.__bmApk = (event, id) => { if (on[event]) on[event](id); };

  // ---------- suara ----------
  class Voice { constructor(v) { this.name = this.voiceURI = v.name; this.lang = v.lang; this.localService = v.local; this.default = false; } }
  class Utterance extends EventTarget {
    constructor(text) { super(); Object.assign(this, { text: String(text === undefined ? '' : text), lang: '', voice: null, rate: 1, pitch: 1, volume: 1, onstart: null, onend: null, onerror: null, onpause: null, onresume: null, onmark: null, onboundary: null }); }
  }
  const fire = (target, type, extra) => { const e = Object.assign(new Event(type), extra); target.dispatchEvent(e); if (typeof target['on' + type] === 'function') target['on' + type](e); };
  let voices = [], queue = [], now = null, count = 0;
  const id = () => String(count);
  const next = () => {
    if (now || !queue.length) return;
    now = queue.shift(); count++;
    const u = now, lang = u.lang || document.documentElement.lang || '', clamp = (x, a, b) => Math.min(b, Math.max(a, Number(x) || 1));
    if (!u.text.trim() || !N.speak(id(), u.text, u.voice ? u.voice.name : '', lang, clamp(u.rate, 0.1, 4), clamp(u.pitch, 0.1, 2), u.volume === 0 ? 0 : clamp(u.volume, 0, 1))) {
      now = null; setTimeout(() => { fire(u, u.text.trim() ? 'error' : 'end', { error: 'synthesis-failed', utterance: u }); next(); });
    }
  };
  const finish = (type, extra) => { const u = now; now = null; fire(u, type, { utterance: u, ...extra }); next(); };
  on.start = (x) => { if (now && x === id()) fire(now, 'start', { utterance: now }); };
  on.end = (x) => { if (now && x === id()) finish('end'); };
  on.error = (x) => { if (now && x === id()) finish('error', { error: 'synthesis-failed' }); };
  class Synth extends EventTarget {
    constructor() { super(); this.onvoiceschanged = null; }
    get speaking() { return !!now; }
    get pending() { return queue.length > 0; }
    get paused() { return false; }
    getVoices() { return voices.slice(); }
    speak(u) { queue.push(u); next(); }
    cancel() {
      const stopped = [...(now ? [now] : []), ...queue], first = now; now = null; queue = []; count++; // peristiwa lewat daripada bacaan lama diabaikan
      N.stopSpeaking();
      setTimeout(() => stopped.forEach((u) => fire(u, 'error', { error: u === first ? 'interrupted' : 'canceled', utterance: u })));
    }
    pause() {}
    resume() {}
  }
  const synth = new Synth(), load = () => { voices = JSON.parse(N.voices()).map((v) => new Voice(v)); };
  on.voices = () => { load(); if (voices.length) fire(synth, 'voiceschanged'); };
  load();
  // Enjin suara boleh berkata "sedia" sebelum senarai suaranya siap, jadi tanya lagi selama setengah minit.
  let tries = 0; const poll = setInterval(() => { if (voices.length || ++tries > 30) clearInterval(poll); else on.voices(); }, 1000);
  for (const [k, value] of Object.entries({ speechSynthesis: synth, SpeechSynthesisUtterance: Utterance, SpeechSynthesisVoice: Voice })) Object.defineProperty(window, k, { value, configurable: true, writable: true });
  addEventListener('pagehide', () => N.stopSpeaking());

  // ---------- cetak ----------
  // Android melukis cetakan selepas print() pulang, tetapi app membuang kelas "printing" serta-merta. Kekalkannya sehingga dialog ditutup.
  let release = null;
  on.printed = () => { if (release) release(); };
  window.print = () => {
    const body = document.body;
    if (release) release();
    if (body.classList.contains('printing')) {
      let dropped = false;
      const watch = new MutationObserver(() => { if (!body.classList.contains('printing')) { dropped = true; body.classList.add('printing'); } });
      watch.observe(body, { attributes: true, attributeFilter: ['class'] });
      release = () => { release = null; watch.disconnect(); if (dropped) body.classList.remove('printing'); };
    }
    N.print(document.title);
  };

  // ---------- muat turun ----------
  const isFile = (a) => a && a.hasAttribute('download') && /^(blob|data):/.test(a.href);
  const save = async (a) => {
    const name = a.download || 'BelajarMagik', blob = await (await fetch(a.href)).blob(), r = new FileReader();
    r.onload = () => N.saveFile(name, (blob.type || 'application/octet-stream').split(';')[0], r.result.slice(r.result.indexOf(',') + 1));
    r.readAsDataURL(blob);
  };
  const click = HTMLAnchorElement.prototype.click;
  HTMLAnchorElement.prototype.click = function () { if (isFile(this)) save(this); else click.call(this); };
  addEventListener('click', (e) => { const a = e.target.closest && e.target.closest('a[download]'); if (isFile(a) && !e.defaultPrevented) { e.preventDefault(); save(a); } });

  // ---------- AndroidBridge ----------
  // Permainan dan app yang berasal daripada MateMagik mencari AndroidBridge untuk memutar skrin, mencetak dan menyimpan sandaran.
  // appVersion kosong supaya MateMagik tidak menawarkan APK MateMagik di sini.
  const base64 = (text) => { let b = ''; new TextEncoder().encode(text).forEach((x) => { b += String.fromCharCode(x); }); return btoa(b); };
  window.AndroidBridge = {
    appVersion: () => '',
    print: (title) => N.print(title || document.title),
    saveText: (name, text) => N.saveFile(name, 'application/json', base64(text)),
    setLandscape: (x) => N.setLandscape(!!x),
  };
  if (window === top) N.setLandscape(false); // jika halaman sebelumnya ditinggalkan semasa skrin melintang
})();
