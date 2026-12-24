/* SATU SUARA untuk seluruh laman: Snowy, video, nota, kamus dan permainan. Dimuatkan sebelum js/bridge.js dan sebelum skrip setiap app.

   Pilihan suara murid ialah rakaman ElevenLabs dalam PEK di bawah. Suara peranti hanya digunakan untuk ayat tanpa rakaman
   (nama murid, soalan rawak, sembang bebas) atau apabila rakaman tidak dapat dimuatkan. Selagi PEK kosong, semuanya dibaca oleh suara peranti.

   Menambah rakaman, selepas lesennya disahkan:
     1. window.BM_SUARA_PEK dalam config.js: { id: 'aisyah', nama: 'Aisyah', bahasa: 'ms', tahap: 'rendah', app: ['bm', 'laman'] }
        satu baris bagi setiap suara dan bahasa; tahap = 'rendah' atau 'menengah' (tanpa tahap: kedua-duanya); app = app yang ada rakaman
     2. suara/<id>/<app>.json: { '<ayat, melalui kunci()>': '<fail>.mp3' }, dengan <app> = laman bagi halaman utama dan main bagi permainan
     3. suara/<id>/<fail>.mp3
   Kunci API ElevenLabs tidak pernah diletakkan di sini: laman hanya memainkan fail siap.

   App tidak perlu diubah. speechSynthesis.getVoices() memulangkan satu suara bagi Bahasa Melayu dan satu bagi Inggeris (bahasa lain kekal),
   dan speak() memainkan rakaman jika ada serta menyamakan kelajuan dan nada. App yang meminta bacaan perlahan tetap mendapatnya.

   BM_SUARA.buka()            panel suara
   BM_SUARA.nama('ms'|'en')   nama suara semasa, atau '' jika tiada apa-apa boleh dibaca
   BM_SUARA.baca(teks, 'ms')  janji: true apabila habis dibaca, false jika tidak
   BM_SUARA.henti() */
(function () {
  const ROOT = document.currentScript.src.replace(/js\/suara-laman\.js.*$/, ''), APP = (location.pathname.match(/\/apps\/(\w+)\//) || [])[1] || (/\/main\/[^/]*$/.test(location.pathname) ? 'main' : 'laman');
  const PEK = (window.BM_SUARA_PEK || []).filter((p) => !p.app || p.app.includes(APP)); // app tanpa rakaman terus guna suara peranti
  if (PEK.length && !window.speechSynthesis) { const X = class extends EventTarget { getVoices() { return []; } speak(u) { setTimeout(() => u.onerror && u.onerror({ error: 'voice-unavailable' })); } cancel() {} pause() {} resume() {} }; Object.defineProperty(window, 'speechSynthesis', { value: new X(), configurable: true }); window.SpeechSynthesisUtterance = window.SpeechSynthesisUtterance || class { constructor(t) { this.text = t; } }; }
  const S = window.speechSynthesis, KUNCI = 'bmu.suara', G = Storage.prototype.getItem, T = Storage.prototype.setItem; // sebelum bridge menukarnya
  const simpanan = () => { try { return JSON.parse(G.call(localStorage, KUNCI)) || {}; } catch (e) { return {}; } };
  let pilih = simpanan();
  const simpan = () => { try { T.call(localStorage, KUNCI, JSON.stringify(pilih)); } catch (e) { /* storan penuh: pilihan kekal sehingga halaman ditutup */ } };
  const en = () => (document.documentElement.lang || 'ms').startsWith('en'), L = (m, e) => (en() ? e : m);
  const boleh = !!(S && window.SpeechSynthesisUtterance), permainan = APP === 'main';

  // ---------- senarai suara ----------
  const kod = (v) => String(v.lang || '').toLowerCase().replace('_', '-'), awal = (v) => kod(v).split('-')[0];
  const bahasa = (v) => ({ ms: 'ms', zsm: 'ms', id: 'id', in: 'id', en: 'en' }[awal(v)] || '');
  const LEMAH = /\b(eloquence|espeak|albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley|fred|junior|ralph|kathy|deranged|hysterical|princess)\b/i;
  const RANTAU = { ms: ['my', 'bn', 'sg'], en: ['gb', 'my', 'sg', 'au', 'us'], id: ['id'] };
  const markah = (v) => { const r = RANTAU[bahasa(v)].indexOf(kod(v).split('-')[1]); return (LEMAH.test(v.name) ? -200 : 0) + (/natural|neural|premium|enhanced|siri/i.test(v.name) ? 40 : 0) + (/google/i.test(v.name) ? 20 : 0) + (r < 0 ? 0 : 12 - r * 2) + (v.localService ? 1 : 0); };
  const asal = boleh ? S.getVoices.bind(S) : () => [], semua = () => { try { return Array.from(asal() || []); } catch (e) { return []; } };
  /* Suara Indonesia hanya digunakan jika peranti tiada suara Melayu. */
  const senarai = (l) => { const a = semua(), b = a.filter((v) => bahasa(v) === l), c = b.length || l !== 'ms' ? b : a.filter((v) => bahasa(v) === 'id'); return c.sort((x, y) => markah(y) - markah(x)); };
  const peranti = (l) => { const a = senarai(l); return a.find((v) => v.localService || navigator.onLine !== false) || a[0] || null; };
  /** Peringkat: daripada app itu sendiri, atau daripada Tahun murid semasa di laman utama dan permainan. Tetamu dan akaun tanpa murid: rendah. */
  const tahap = () => { try { const x = ((window.BM_APPS || {}).SUBJEK || {})[APP], g = x && x[5]; if (g === 'r' || g === 'm') return g === 'm' ? 'menengah' : 'rendah'; const k = window.BM && window.BM.kid(); return k && window.BM.year(k) > 6 ? 'menengah' : 'rendah'; } catch (e) { return 'rendah'; } };
  /** Suara untuk peringkat ini. Jika belum ada (contohnya suara menengah), guna yang ada untuk app ini. */
  const pilihan = (l) => { const a = PEK.filter((p) => p.bahasa === l), t = tahap(), b = a.filter((p) => !p.tahap || p.tahap === t); return b.length ? b : a; };
  const pek = (l) => { const a = pilihan(l); return a.find((p) => p.id === pilih[l]) || a[0] || null; };
  const wajah = new Map(PEK.map((p) => [p, { name: p.nama, voiceURI: 'bm-' + p.id, lang: p.bahasa === 'en' ? 'en-GB' : 'ms-MY', localService: true, default: false, bmPek: p }])); // rakaman menyamar sebagai suara peranti
  const suara = (l) => wajah.get(pek(l)) || peranti(l);

  // ---------- rakaman ----------
  const kunci = (t) => String(t).toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim(), indeks = new Map();
  const muatIndeks = (p) => { if (!indeks.has(p)) { const x = { siap: null }; x.janji = fetch(`${ROOT}suara/${p.id}/${APP}.json`).then((r) => (r.ok ? r.json() : {})).catch(() => ({})).then((j) => (x.siap = j)); indeks.set(p, x); } return indeks.get(p); };
  /* Ayat pendek yang sama dalam dua bahasa ("1", "pupa"): klip Inggeris disimpan di bawah 'en|<kunci>'. */
  const alamat = (p, j, t) => { const k = kunci(t), f = (p.bahasa === 'en' && j['en|' + k]) || j[k]; return f ? `${ROOT}suara/${p.id}/${f}` : ''; };

  // ---------- satu suara untuk semua app ----------
  let penuh = false, dialog = false;
  if (boleh) {
    const CANTIK = /natural|neural|enhanced|premium|online|siri|google|wavenet|amira|damayanti|daniel|serena|moira|karen|kate|arthur/i; // sesetengah app mendahulukan nama ini
    S.getVoices = () => { const a = semua(); if (penuh) return [suara('en'), ...a].filter(Boolean); const lain = a.filter((v) => !bahasa(v)), out = [];
      for (const l of ['ms', 'en']) { const v = suara(l); if (!v) continue; out.push(v); if (!v.localService) { const g = a.find((x) => x.localService && kod(x) === kod(v) && !CANTIK.test(x.name)); if (g) out.push(g); } } // simpanan jika Internet terputus
      return out.concat(lain); };
    const cakap = S.speak.bind(S), batal = S.cancel.bind(S), Asli = window.SpeechSynthesisUtterance;
    const samakan = (u) => { const l = u.voice ? bahasa(u.voice) : bahasa(u); if (!l || u.bmSiap) return; if (!u.voice) { const v = suara(l === 'en' ? 'en' : 'ms'); if (v) { u.voice = v; u.lang = v.lang; } }
      if (!permainan && !dialog) { u.rate = u.rate < 0.76 ? 0.7 : 0.92; u.pitch = 1; } u.rate = Math.max(0.5, Math.min(1.5, u.rate * (pilih.laju || 1))); u.bmSiap = true; };
    if (!PEK.length) S.speak = (u) => { samakan(u); return cakap(u); };
    else { // rakaman dan suara peranti dalam satu giliran, dengan peristiwa yang sama seperti speechSynthesis
      window.SpeechSynthesisUtterance = class extends EventTarget { constructor(t) { super(); Object.assign(this, { text: String(t === undefined ? '' : t), lang: '', voice: null, rate: 1, pitch: 1, volume: 1, onstart: null, onend: null, onerror: null }); } };
      PEK.forEach((p) => { if (p === pek(p.bahasa)) muatIndeks(p); });
      const radio = new Audio(); let baris = [], kini = null; radio.preservesPitch = true;
      const DIAM = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA='; // iPhone hanya membenarkan bunyi selepas satu ketikan
      addEventListener('click', () => { if (!kini) { radio.src = DIAM; Promise.resolve(radio.play()).catch(() => {}); } }, { capture: true, once: true });
      const lapor = (u, jenis, x) => { const e = Object.assign(new Event(jenis), { utterance: u, ...x }); u.dispatchEvent(e); if (typeof u['on' + jenis] === 'function') u['on' + jenis](e); };
      const tamat = (k, jenis, x) => { if (kini !== k) return; kini = null; lapor(k.u, jenis, x); jalan(); };
      const denganPeranti = (k) => { const u = k.u, l = bahasa(u.voice || u), v = u.voice && !u.voice.bmPek ? u.voice : peranti(l === 'en' ? 'en' : 'ms'); if (!v) return tamat(k, 'error', { error: 'voice-unavailable' });
        const n = new Asli(u.text); n.voice = v; n.lang = v.lang; n.rate = u.rate; n.pitch = u.pitch; n.volume = u.volume; n.onstart = () => kini === k && lapor(u, 'start'); n.onend = () => tamat(k, 'end'); n.onerror = (e) => tamat(k, 'error', { error: (e && e.error) || 'synthesis-failed' }); k.n = n; cakap(n); };
      const denganRakaman = (k, url) => { const gagal = () => { if (kini === k && !k.gagal) { k.gagal = true; radio.pause(); denganPeranti(k); } }; radio.onplaying = () => { if (kini === k && !k.mula) { k.mula = true; lapor(k.u, 'start'); } }; radio.onended = () => tamat(k, 'end'); radio.onerror = gagal;
        radio.src = url; radio.playbackRate = Math.max(0.6, Math.min(1.4, k.u.rate / 0.92)); radio.volume = k.u.volume; Promise.resolve(radio.play()).catch(gagal); };
      const jalan = () => { if (kini || !baris.length) return; const k = kini = { u: baris.shift() }, p = k.u.voice && k.u.voice.bmPek; if (!p) return denganPeranti(k);
        const x = muatIndeks(p), main = (j) => { if (kini !== k) return; const url = alamat(p, j, k.u.text); if (url) denganRakaman(k, url); else denganPeranti(k); }; if (x.siap) main(x.siap); else x.janji.then(main); };
      S.speak = (u) => { samakan(u); baris.push(u); jalan(); };
      S.cancel = () => { const lama = [...(kini ? [kini.u] : []), ...baris], dulu = kini; kini = null; baris = []; radio.onended = radio.onerror = radio.onplaying = null; if (!radio.paused) radio.pause(); if (dulu && dulu.n) batal(); lama.forEach((u, i) => setTimeout(() => lapor(u, 'error', { error: dulu && !i ? 'interrupted' : 'canceled' }))); };
      Object.defineProperty(S, 'speaking', { get: () => !!kini, configurable: true }); Object.defineProperty(S, 'pending', { get: () => baris.length > 0, configurable: true });
    }
    /* English menengah: perbualan perlukan beberapa suara, jadi watak kedua dan seterusnya boleh guna suara lain. */
    addEventListener('DOMContentLoaded', () => { const Y = window.SAY; if (!Y || !Y.script) return; const skrip = Y.script, stop = Y.stop;
      Y.stop = function () { dialog = false; return stop.call(this); };
      Y.script = function (baris, siap, ...x) { penuh = true; const lama = this.stop; this.stop = function () { lama.call(this); dialog = true; }; try { return skrip.call(this, baris, (ok) => { dialog = false; if (siap) siap(ok); }, ...x); } finally { penuh = false; this.stop = lama; } }; });
  }
  const berubah = () => { simpan(); if (S && S.dispatchEvent) S.dispatchEvent(new Event('voiceschanged')); dispatchEvent(new Event('bmsuara')); };
  addEventListener('storage', (e) => { if (e.key === KUNCI) { pilih = simpanan(); if (S && S.dispatchEvent) S.dispatchEvent(new Event('voiceschanged')); } });
  for (const x of ['online', 'offline']) addEventListener(x, () => { if (S && S.dispatchEvent) S.dispatchEvent(new Event('voiceschanged')); });

  // ---------- baca ----------
  let giliran = 0, u0 = null;
  const henti = () => { giliran++; if (u0) { u0 = null; S.cancel(); } };
  const sebut = (teks, v) => new Promise((res) => { henti(); if (!v) return res(false); const me = giliran, bahagian = String(teks).match(/[^.!?]+[.!?]*\s*/g) || []; S.cancel(); // ayat pendek: suara Internet Chrome berhenti selepas kira-kira 14 saat
    const seterusnya = () => { if (me !== giliran) return res(false); const s = bahagian.shift(); if (!s) { u0 = null; return res(true); } const u = u0 = new SpeechSynthesisUtterance(s.trim()); u.voice = v; u.lang = v.lang; u.onend = seterusnya; u.onerror = () => { if (me === giliran) u0 = null; res(false); }; S.speak(u); }; seterusnya(); });
  const baca = (teks, l) => sebut(teks, boleh ? suara(l === 'en' || (!l && en()) ? 'en' : 'ms') : null);

  // ---------- panel ----------
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const CUBA = { ms: 'Hai, saya Snowy! Jom kita belajar bersama-sama.', en: 'Hi, I am Snowy! Let us learn together.' };
  /** Ayat contoh. Jika ayat biasa tiada rakaman, guna ayat rakaman pertama supaya "Dengar" memperdengarkan suara yang dipilih. */
  const contoh = (l, v) => { const j = v && v.bmPek && muatIndeks(v.bmPek).siap; if (!j || j[kunci(CUBA[l].split('!')[0])]) return CUBA[l]; const k = Object.keys(j)[0]; return k ? k[0].toUpperCase() + k.slice(1) + '.' : CUBA[l]; };
  const CSS = `#bmsuara{width:min(560px,calc(100vw - 24px));max-height:min(86vh,760px);padding:0;border:0;border-radius:20px;background:#fff;color:#1e1b4b;font:500 16px/1.45 Lexend,Nunito,Outfit,system-ui,sans-serif;text-align:left;letter-spacing:0}
#bmsuara::backdrop{background:#0f0d2ccc}#bmsuara *{box-sizing:border-box}#bmsuara .i{padding:20px}#bmsuara h2{font-family:inherit;font-weight:800;font-size:22px;line-height:1.2;margin:0 0 4px;color:inherit}#bmsuara p{margin:0 0 12px;color:#4b4770}
#bmsuara fieldset{border:0;margin:0 0 16px;padding:0;min-width:0}#bmsuara legend{font-weight:800;font-size:17px;margin:0 0 6px;padding:0;color:inherit}
#bmsuara .r{display:flex;gap:8px;margin:0 0 8px}#bmsuara label{flex:1;min-width:0;display:flex;align-items:center;gap:10px;min-height:48px;padding:6px 14px;border:2px solid #d9d5f7;border-radius:14px;cursor:pointer;background:#fff;color:inherit;font:inherit;margin:0}
#bmsuara label:has(:checked){border-color:#6246ea;background:#f1eeff;font-weight:700}#bmsuara label span{min-width:0;overflow-wrap:anywhere}
#bmsuara input{accent-color:#6246ea;width:20px;height:20px;flex:none;margin:0}#bmsuara button{min-height:48px;padding:0 16px;border:0;border-radius:14px;background:#e4deff;color:#1e1b4b;font:inherit;font-weight:700;cursor:pointer;flex:none;width:auto;margin:0;box-shadow:none}
#bmsuara button:hover{background:#d3c9ff}#bmsuara .t{background:#6246ea;color:#fff;width:100%}#bmsuara .t:hover{background:#4f35d1}#bmsuara :focus-visible{outline:3px solid #ff9f1c;outline-offset:2px}
#bmsuara .l label{flex-direction:column;justify-content:center;padding:8px 4px;gap:4px}#bmsuara .t{position:sticky;bottom:12px;box-shadow:0 14px 0 14px #fff}`;
  let kotak = null;
  const baris = (l, p, on) => `<div class="r"><label><input type="radio" name="bms-${l}" value="${esc(p.id)}" ${on ? 'checked' : ''}><span>${esc(p.nama)}</span></label><button type="button" data-c="${l}" data-v="${esc(p.id)}" aria-label="${L('Dengar suara', 'Hear the voice')} ${esc(p.nama)}">${L('Dengar', 'Listen')}</button></div>`;
  const kumpulan = (l) => { const a = pilihan(l), s = pek(l); return a.length ? `<fieldset><legend>${l === 'ms' ? L('Suara Bahasa Melayu', 'Malay voice') : L('Suara bahasa Inggeris', 'English voice')}</legend>${a.map((p) => baris(l, p, p === s)).join('')}</fieldset>` : ''; };
  const bantu = () => (/Android/i.test(navigator.userAgent) ? L('Buka Tetapan telefon, cari "Teks ke pertuturan" dan pasang data suara Google.', 'Open the phone Settings, search for "Text-to-speech" and install the Google voice data.') : /iPhone|iPad|Macintosh/.test(navigator.userAgent) ? L('Buka Tetapan, Kebolehcapaian, Kandungan Dituturkan, Suara, kemudian muat turun suara itu.', 'Open Settings, Accessibility, Spoken Content, Voices, then download the voice.') : L('Buka laman ini dalam Microsoft Edge. Suaranya jelas dan tidak perlu dipasang.', 'Open this site in Microsoft Edge. Its voices are clear and need no installing.'));
  const isi = () => { const n = pilih.laju || 1, l = L('ms', 'en'); kotak.innerHTML = `<div class="i"><h2 id="bmsT">${L('Suara', 'Voice')}</h2><p>${PEK.length ? L('Snowy, semua video dan nota guna suara ini. Pilihan disimpan pada peranti ini.', 'Snowy, every video and every note use this voice. Your choice is saved on this device.') : suara(l) ? L('Snowy, video dan nota dibaca oleh suara peranti ini.', 'Snowy, the videos and the notes are read by the voice on this device.') : L('Peranti ini belum ada suara untuk membaca.', 'This device has no voice for reading yet.') + ' ' + bantu()}</p>${kumpulan('ms')}${kumpulan('en')}
<fieldset><legend>${L('Kelajuan', 'Speed')}</legend><div class="r l">${[[0.8, L('Perlahan', 'Slow')], [1, L('Biasa', 'Normal')], [1.2, L('Laju', 'Fast')]].map(([v, t]) => `<label><input type="radio" name="bms-laju" value="${v}" ${v === n ? 'checked' : ''}><span>${t}</span></label>`).join('')}</div></fieldset><button type="button" class="t" data-t>${L('Siap', 'Done')}</button></div>`; };
  function buka() {
    if (!document.getElementById('bmsuaracss')) { const s = document.createElement('style'); s.id = 'bmsuaracss'; s.textContent = CSS; document.head.append(s); }
    if (kotak) kotak.remove(); kotak = document.createElement('dialog'); kotak.id = 'bmsuara'; kotak.setAttribute('aria-labelledby', 'bmsT'); isi(); document.body.append(kotak);
    const k = kotak, muat = () => { if (!k.contains(document.activeElement) || document.activeElement === k.querySelector('[data-t]')) isi(); }; // suara peranti kadang-kadang lambat siap
    if (S && S.addEventListener) S.addEventListener('voiceschanged', muat);
    k.addEventListener('close', () => { henti(); if (S && S.removeEventListener) S.removeEventListener('voiceschanged', muat); k.remove(); if (kotak === k) kotak = null; });
    k.addEventListener('click', (e) => { const b = e.target.closest('button'); if (e.target === k || (b && 't' in b.dataset)) return k.close(); if (b && b.dataset.c) { const v = wajah.get(PEK.find((p) => p.bahasa === b.dataset.c && p.id === b.dataset.v)); sebut(contoh(b.dataset.c, v), v); } });
    k.addEventListener('change', (e) => { const x = e.target, l = x.name.slice(4); if (l === 'laju') pilih.laju = +x.value; else pilih[l] = x.value; berubah(); const c = l === 'laju' ? L('ms', 'en') : l; sebut(contoh(c, suara(c)), suara(c)); });
    k.showModal();
  }
  // butang "Suara" dalam nota app membuka panel yang sama
  document.addEventListener('click', (e) => { if (e.target.closest && e.target.closest('.su-kawal .su-lembut') && suara(L('ms', 'en'))) { e.preventDefault(); e.stopImmediatePropagation(); buka(); } }, true);

  window.BM_SUARA = { buka, baca, henti, kunci, nama: (l) => { const v = suara(l === 'en' ? 'en' : 'ms'); return !v ? '' : v.bmPek ? v.bmPek.nama : L('Suara peranti', 'Device voice'); } };
})();
