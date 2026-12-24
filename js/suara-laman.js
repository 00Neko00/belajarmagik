/* SATU SUARA untuk seluruh laman: Snowy, video, nota, kamus dan permainan. Dimuatkan sebelum js/bridge.js dan sebelum skrip setiap app.
   Pilihan disimpan pada peranti, kerana senarai suara berbeza pada setiap peranti.

   App tidak perlu diubah: speechSynthesis.getVoices() hanya memulangkan suara yang dipilih bagi Bahasa Melayu dan Inggeris (bahasa lain kekal),
   dan speak() menyamakan kelajuan serta nada. App yang meminta bacaan perlahan tetap mendapat bacaan perlahan.

   BM_SUARA.buka()            panel pilihan suara
   BM_SUARA.nama('ms'|'en')   nama suara semasa, atau '' jika tiada
   BM_SUARA.baca(teks, 'ms')  janji: true apabila habis dibaca, false jika tidak
   BM_SUARA.henti() */
(function () {
  const S = window.speechSynthesis, KUNCI = 'bmk.suara', G = Storage.prototype.getItem, T = Storage.prototype.setItem; // sebelum bridge menukarnya
  const simpanan = () => { try { return JSON.parse(G.call(localStorage, KUNCI)) || {}; } catch (e) { return {}; } };
  let pilih = simpanan();
  const simpan = () => { try { T.call(localStorage, KUNCI, JSON.stringify(pilih)); } catch (e) { /* storan penuh: pilihan kekal sehingga halaman ditutup */ } };
  const en = () => (document.documentElement.lang || 'ms').startsWith('en'), L = (m, e) => (en() ? e : m);
  const boleh = !!(S && window.SpeechSynthesisUtterance), permainan = /\/main\/[^/]*$/.test(location.pathname);

  // ---------- senarai suara ----------
  const kod = (v) => String(v.lang || '').toLowerCase().replace('_', '-'), awal = (v) => kod(v).split('-')[0];
  const bahasa = (v) => ({ ms: 'ms', zsm: 'ms', id: 'id', in: 'id', en: 'en' }[awal(v)] || '');
  const LEMAH = /\b(eloquence|espeak|albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley|fred|junior|ralph|kathy|deranged|hysterical|princess)\b/i;
  const RANTAU = { ms: ['my', 'bn', 'sg'], en: ['gb', 'my', 'sg', 'au', 'us'], id: ['id'] };
  const markah = (v) => { const r = RANTAU[bahasa(v)].indexOf(kod(v).split('-')[1]); return (LEMAH.test(v.name) ? -200 : 0) + (/natural|neural|premium|enhanced|siri/i.test(v.name) ? 40 : 0) + (/google/i.test(v.name) ? 20 : 0) + (r < 0 ? 0 : 12 - r * 2) + (v.localService ? 1 : 0); };
  const asal = boleh ? S.getVoices.bind(S) : () => [], semua = () => { try { return Array.from(asal() || []); } catch (e) { return []; } };
  /* Suara Indonesia hanya ditawarkan jika peranti tiada suara Melayu. */
  const senarai = (l) => { const a = semua(), b = a.filter((v) => bahasa(v) === l), c = b.length || l !== 'ms' ? b : a.filter((v) => bahasa(v) === 'id'); return c.sort((x, y) => markah(y) - markah(x)); };
  const id = (v) => v.voiceURI || v.name;
  const suara = (l) => { const a = senarai(l), p = a.find((v) => id(v) === pilih[l]); return (p && (p.localService || navigator.onLine !== false) ? p : a.find((v) => v.localService || navigator.onLine !== false)) || p || a[0] || null; };
  const kemas = (v) => v.name.replace(/^(Microsoft|Google)\s+/i, '').replace(/\s*Online\s*\(Natural\)/i, '').replace(/\s+-\s+.*$/, '').trim() || v.name;
  const TEMPAT = { my: 'Malaysia', gb: 'Britain', us: ['Amerika', 'United States'], au: 'Australia', sg: ['Singapura', 'Singapore'], id: 'Indonesia', in: 'India', bn: 'Brunei', ie: 'Ireland', nz: 'New Zealand', ca: ['Kanada', 'Canada'], za: ['Afrika Selatan', 'South Africa'] };
  const tempat = (v) => { const t = TEMPAT[kod(v).split('-')[1]]; return Array.isArray(t) ? L(...t) : t || kod(v).split('-')[1] || ''; };

  // ---------- satu suara untuk semua app ----------
  let penuh = false, dialog = false;
  if (boleh) {
    const CANTIK = /natural|neural|enhanced|premium|online|siri|google|wavenet|amira|damayanti|daniel|serena|moira|karen|kate|arthur/i; // sesetengah app mendahulukan nama ini
    S.getVoices = () => { const a = semua(); if (penuh) return a; const lain = a.filter((v) => !bahasa(v)), out = [];
      for (const l of ['ms', 'en']) { const v = suara(l); if (!v) continue; out.push(v); if (!v.localService) { const g = a.find((x) => x.localService && kod(x) === kod(v) && !CANTIK.test(x.name)); if (g) out.push(g); } } // simpanan jika Internet terputus
      return out.concat(lain); };
    const cakap = S.speak.bind(S);
    S.speak = (u) => { const l = u.voice ? bahasa(u.voice) : bahasa(u); if (l) { if (!u.voice) { const v = suara(l === 'en' ? 'en' : 'ms'); if (v) { u.voice = v; u.lang = v.lang; } }
      if (!permainan && !dialog && !u.bmSiap) { u.rate = u.rate < 0.76 ? 0.7 : 0.92; u.pitch = 1; } if (!u.bmSiap) u.rate = Math.max(0.5, Math.min(1.5, u.rate * (pilih.laju || 1))); u.bmSiap = true; } return cakap(u); };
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
  const CSS = `#bmsuara{width:min(560px,calc(100vw - 24px));max-height:min(86vh,760px);padding:0;border:0;border-radius:20px;background:#fff;color:#1e1b4b;font:500 16px/1.45 Lexend,Nunito,Outfit,system-ui,sans-serif;text-align:left;letter-spacing:0}
#bmsuara::backdrop{background:#0f0d2ccc}#bmsuara *{box-sizing:border-box}#bmsuara .i{padding:20px}#bmsuara h2{font-family:inherit;font-weight:800;font-size:22px;line-height:1.2;margin:0 0 4px;color:inherit}#bmsuara p{margin:0 0 12px;color:#4b4770}
#bmsuara fieldset{border:0;margin:0 0 16px;padding:0;min-width:0}#bmsuara legend{font-weight:800;font-size:17px;margin:0 0 6px;padding:0;color:inherit}
#bmsuara .r{display:flex;gap:8px;margin:0 0 8px}#bmsuara label{flex:1;min-width:0;display:flex;align-items:center;gap:10px;min-height:48px;padding:6px 14px;border:2px solid #d9d5f7;border-radius:14px;cursor:pointer;background:#fff;color:inherit;font:inherit;margin:0}
#bmsuara label:has(:checked){border-color:#6246ea;background:#f1eeff;font-weight:700}#bmsuara label small{color:#4b4770;font-size:14px;font-weight:500}#bmsuara label span{min-width:0;overflow-wrap:anywhere}
#bmsuara input{accent-color:#6246ea;width:20px;height:20px;flex:none;margin:0}#bmsuara button{min-height:48px;padding:0 16px;border:0;border-radius:14px;background:#e4deff;color:#1e1b4b;font:inherit;font-weight:700;cursor:pointer;flex:none;width:auto;margin:0;box-shadow:none}
#bmsuara button:hover{background:#d3c9ff}#bmsuara .t{background:#6246ea;color:#fff;width:100%}#bmsuara .t:hover{background:#4f35d1}#bmsuara :focus-visible{outline:3px solid #ff9f1c;outline-offset:2px}
#bmsuara summary{cursor:pointer;min-height:44px;padding:10px 0;font-weight:700}#bmsuara .l label{flex-direction:column;justify-content:center;padding:8px 4px;gap:4px}#bmsuara .t{position:sticky;bottom:12px;box-shadow:0 14px 0 14px #fff}`;
  let kotak = null;
  const tiada = (l) => `<p>${l === 'ms' ? L('Peranti ini tiada suara Bahasa Melayu.', 'This device has no Malay voice.') : L('Peranti ini tiada suara bahasa Inggeris.', 'This device has no English voice.')} ${bantu()}</p>`;
  const bantu = () => (/Android/i.test(navigator.userAgent) ? L('Buka Tetapan telefon, cari "Teks ke pertuturan" dan pasang data suara Google.', 'Open the phone Settings, search for "Text-to-speech" and install the Google voice data.') : /iPhone|iPad|Macintosh/.test(navigator.userAgent) ? L('Buka Tetapan, Kebolehcapaian, Kandungan Dituturkan, Suara, kemudian muat turun suara itu.', 'Open Settings, Accessibility, Spoken Content, Voices, then download the voice.') : L('Buka laman ini dalam Microsoft Edge. Suaranya jelas dan tidak perlu dipasang.', 'Open this site in Microsoft Edge. Its voices are clear and need no installing.'));
  const baris = (l, v, on) => `<div class="r"><label><input type="radio" name="bms-${l}" value="${esc(id(v))}" ${on ? 'checked' : ''}><span>${esc(kemas(v))} <small>${esc(tempat(v))}${v.localService ? '' : L(', perlu Internet', ', needs the Internet')}</small></span></label><button type="button" data-c="${l}" data-v="${esc(id(v))}" aria-label="${L('Dengar suara', 'Hear the voice')} ${esc(kemas(v))}">${L('Dengar', 'Listen')}</button></div>`;
  function kumpulan(l) { const a = senarai(l), s = suara(l), elok = a.filter((v) => !LEMAH.test(v.name)), atas = (elok.length ? elok : a).slice(0, 5); if (s && !atas.includes(s)) atas.push(s); const lagi = a.filter((v) => !atas.includes(v));
    return `<fieldset><legend>${l === 'ms' ? L('Suara Bahasa Melayu', 'Malay voice') : L('Suara bahasa Inggeris', 'English voice')}</legend>${!a.length ? tiada(l) : (l === 'ms' && bahasa(a[0]) === 'id' ? `<p>${L('Peranti ini tiada suara Melayu, jadi suara Indonesia digunakan.', 'This device has no Malay voice, so an Indonesian voice is used.')} ${bantu()}</p>` : '') + atas.map((v) => baris(l, v, v === s)).join('') + (lagi.length ? `<details><summary>${L(`Tunjuk ${lagi.length} suara lagi`, `Show ${lagi.length} more voices`)}</summary>${lagi.map((v) => baris(l, v, false)).join('')}</details>` : '')}</fieldset>`; }
  const isi = () => { const n = pilih.laju || 1; kotak.innerHTML = `<div class="i"><h2 id="bmsT">${L('Pilih suara', 'Choose a voice')}</h2><p>${L('Suara ini digunakan oleh Snowy, semua video dan nota dalam setiap subjek. Pilihan disimpan pada peranti ini.', 'Snowy, every video and every note use this voice in all subjects. Your choice is saved on this device.')}</p>${kumpulan('ms')}${kumpulan('en')}
<fieldset><legend>${L('Kelajuan', 'Speed')}</legend><div class="r l">${[[0.8, L('Perlahan', 'Slow')], [1, L('Biasa', 'Normal')], [1.2, L('Laju', 'Fast')]].map(([v, t]) => `<label><input type="radio" name="bms-laju" value="${v}" ${v === n ? 'checked' : ''}><span>${t}</span></label>`).join('')}</div></fieldset><button type="button" class="t" data-t>${L('Siap', 'Done')}</button></div>`; };
  function buka() {
    if (!document.getElementById('bmsuaracss')) { const s = document.createElement('style'); s.id = 'bmsuaracss'; s.textContent = CSS; document.head.append(s); }
    if (kotak) kotak.remove(); kotak = document.createElement('dialog'); kotak.id = 'bmsuara'; kotak.setAttribute('aria-labelledby', 'bmsT'); isi(); document.body.append(kotak);
    const k = kotak, muat = () => { if (!k.contains(document.activeElement) || document.activeElement === k.querySelector('[data-t]')) isi(); }; // suara peranti kadang-kadang lambat siap
    if (S && S.addEventListener) S.addEventListener('voiceschanged', muat);
    k.addEventListener('close', () => { henti(); if (S && S.removeEventListener) S.removeEventListener('voiceschanged', muat); k.remove(); if (kotak === k) kotak = null; });
    k.addEventListener('click', (e) => { const b = e.target.closest('button'); if (e.target === k || (b && 't' in b.dataset)) return k.close(); if (b && b.dataset.c) sebut(CUBA[b.dataset.c], senarai(b.dataset.c).find((v) => id(v) === b.dataset.v)); });
    k.addEventListener('change', (e) => { const x = e.target, l = x.name.slice(4); if (l === 'laju') pilih.laju = +x.value; else pilih[l] = x.value; berubah(); const c = l === 'laju' ? L('ms', 'en') : l; sebut(CUBA[c], suara(c)); });
    k.showModal();
  }
  // butang "Suara" dalam nota app membuka panel yang sama
  document.addEventListener('click', (e) => { if (e.target.closest && e.target.closest('.su-kawal .su-lembut') && suara(L('ms', 'en'))) { e.preventDefault(); e.stopImmediatePropagation(); buka(); } }, true);

  window.BM_SUARA = { buka, baca, henti, nama: (l) => { const v = suara(l === 'en' ? 'en' : 'ms'); return v ? kemas(v) : ''; } };
})();
