/* SUARA: butang dengar untuk app bahasa BelajarMagik (fail yang sama dalam setiap app; css/suara.css ialah gayanya).
   <script src="js/suara.js" data-lang="ms" data-ui="ms"></script>   data-lang = bahasa yang dibaca, data-ui = ms, en atau auto (ikut window.LANG)

   Pilihan suara:  1. suara peranti bagi bahasa itu (yang paling jelas didahulukan)
                   2. suara Claude, hanya apabila app dibuka dalam Claude dan bahasa itu disokong
                   3. Bahasa Melayu sahaja: suara Bahasa Indonesia sebagai ganti (seperti MateMagik), dengan nota kecil
                   4. tiada suara: beritahu murid dengan jelas. Bahasa lain tidak pernah digunakan sebagai ganti.
   Hanya teks pelajaran yang dibaca. Nama dan jawapan murid tidak dihantar ke mana-mana. */
(function () {
  const me = document.currentScript, LANG = me.dataset.lang, UI = me.dataset.ui || 'auto', AUTO = me.dataset.hias !== 'tidak';
  const en = () => (UI === 'auto' ? !!window.LANG && window.LANG() === 'en' : UI === 'en'), L = (a, b) => (en() ? b : a);
  const NAMA = { ms: ['Bahasa Melayu', 'Malay'], en: ['bahasa Inggeris', 'English'], ta: ['bahasa Tamil', 'Tamil'], zh: ['bahasa Mandarin', 'Mandarin'], ar: ['bahasa Arab', 'Arabic'], de: ['bahasa Jerman', 'German'], ja: ['bahasa Jepun', 'Japanese'] };
  const CUBA = { ms: 'Selamat pagi, kawan-kawan! Mari kita belajar.', en: 'Good morning, friends! Let us learn together.', ta: 'வணக்கம்', zh: '你好', ar: 'مَرْحَبًا', de: 'Guten Morgen!', ja: 'おはよう ございます' };
  NAMA.id = ['Bahasa Indonesia', 'Indonesian']; const GANTI = { ms: 'id' }; // sebutannya paling hampir
  const nama = (l = LANG) => L(...(NAMA[l] || [l, l]));
  const RATE = { ms: 0.9, en: 0.88, ta: 0.85, zh: 0.8, ar: 0.85, de: 0.85, ja: 0.85 };

  // ---------- pilih suara ----------
  const synth = window.speechSynthesis, can = !!(synth && window.SpeechSynthesisUtterance);
  const RANTAU = { ms: ['MY', 'BN', 'SG'], id: ['ID'], en: ['GB', 'MY', 'SG', 'AU', 'US'], ta: ['MY', 'SG', 'IN', 'LK'], zh: ['CN', 'HANS', 'SG', 'TW'], ar: ['SA', 'AE', 'EG', '001'], de: ['DE', 'AT'], ja: ['JP'] };
  // suara gurauan dan suara robot lama pada Mac dan iPhone: guna hanya jika tiada yang lain
  const LEMAH = /\b(eloquence|espeak|albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley|fred|junior|ralph|kathy|deranged|hysterical|princess)\b/i;
  const kod = (v) => String(v.lang || '').replace('_', '-');
  const padan = (v, l) => { const c = kod(v).toLowerCase(), p = c.split('-')[0]; if (l === 'zh') return (p === 'zh' || p === 'cmn') && !/hk|mo\b|yue/.test(c) && !/cantonese|粤|粵/i.test(v.name); return p === l || (l === 'ms' && p === 'zsm') || (l === 'id' && p === 'in'); };
  const markah = (v, l) => { const r = (RANTAU[l] || []).findIndex((x) => kod(v).toUpperCase().split('-').includes(x)); return (LEMAH.test(v.name) ? -200 : 0) + (/natural|neural|premium|enhanced|siri/i.test(v.name) ? 40 : 0) + (/google/i.test(v.name) ? 20 : 0) + (r < 0 ? 0 : 12 - r * 2) + (v.localService ? 1 : 0); };
  let semua = [];
  const senarai = (l = LANG) => semua.filter((v) => padan(v, l)).sort((a, b) => markah(b, l) - markah(a, l));
  const simpan = (k, v) => { try { v === undefined ? 0 : localStorage.setItem('suara-' + k, v); return localStorage.getItem('suara-' + k); } catch (e) { return null; } };
  const guna = (l) => { const a = can ? senarai(l) : []; return a.length || !GANTI[l] ? a : senarai(GANTI[l]); }; // suara bahasa itu, atau suara gantinya
  const suara = (l = LANG) => { const s = guna(l), p = l === LANG && simpan('pilih'); return (p && s.find((v) => v.name === p)) || s[0] || null; };

  let tts = null, bahasa, awanSiap = false; // suara Claude
  const awan = (l = LANG) => !!tts && (bahasa ? bahasa.some((x) => String(x).toLowerCase().split('-')[0] === l) : l !== 'ms'); // tanpa senarai bahasa, Melayu mungkin dibaca dengan bunyi bahasa lain
  const sumber = (l = LANG) => (can && senarai(l).length ? 'peranti' : awan(l) ? 'claude' : can && guna(l).length ? 'peranti' : GANTI[l] && bahasa && awan(GANTI[l]) ? 'claude' : '');
  const ganti = (l = LANG) => !!GANTI[l] && !!sumber(l) && !(can && senarai(l).length) && !awan(l); // sedang menggunakan suara ganti?
  let dulu = null; const tunggu = new Set();
  const berubah = () => { const s = sumber(); [...tunggu].forEach((f) => f()); segar(); if (s !== dulu) { dulu = s; window.dispatchEvent(new Event('sayready')); if (window.onVoices) window.onVoices(); } };
  const muat = () => { const b = synth.getVoices() || []; if (b.length || !semua.length) semua = b; berubah(); };
  function mula() {
    if (can) { muat(); if (synth.addEventListener) synth.addEventListener('voiceschanged', muat); else synth.onvoiceschanged = muat; [300, 1200, 3000].forEach((t) => setTimeout(() => { if (!semua.length) muat(); }, t)); }
    if (window.claude && window.claude.use) Promise.resolve(window.claude.use('tts')).then(async (t) => {
      if (t && t.languages) { try { bahasa = await t.languages(); } catch (e) { bahasa = undefined; } }
      tts = t || null; awanSiap = true; if (tts && tts.onLine) tts.onLine((e) => { if (kini && kini.awan && e.id) tanda(+e.id.split('.')[1], e.id.split('.')[0]); });
      berubah();
    }).catch(() => { awanSiap = true; berubah(); });
    else awanSiap = true;
  }
  // peranti dan Claude kadang-kadang lambat memberitahu suara yang ada
  const T0 = Date.now(), nanti = (l) => new Promise((res) => { const f = () => { if (sumber(l) || (awanSiap && (!can || (semua.length && Date.now() - T0 > 4000)))) tamat(); }, h = setTimeout(() => tamat(), 2500), tamat = () => { clearTimeout(h); tunggu.delete(f); res(sumber(l)); }; tunggu.add(f); f(); });

  // ---------- teks ----------
  const KATA = { ms: { kosong: ' tempat kosong ', betul: ' Betul: ', salah: ' Salah: ', atau: ' atau ', tanda: ['noktah', 'tanda seru', 'tanda tanya', 'koma'] }, en: { kosong: ' blank ', betul: ' Right: ', salah: ' Wrong: ', atau: ' or ', tanda: ['full stop', 'exclamation mark', 'question mark', 'comma'] } };
  function kemas(s, l = LANG) {
    const K = KATA[l]; let t = String(s).replace(/\s+/g, ' ');
    if (K && /^[\s.!?,]+((atau|or)[\s.!?,]+)?$/.test(t) && t.trim()) return t.trim().replace(/[.!?,]/g, (c) => K.tanda['.!?,'.indexOf(c)]).replace(/\s+/g, ' '); // sel jadual yang hanya mengandungi tanda baca
    if (K) t = t.replace(/✅/g, K.betul).replace(/❌/g, K.salah).replace(/_{2,}/g, K.kosong).replace(/(?<=\p{L}\s)\?(?=\s+\p{L})/gu, K.kosong).replace(/(\p{L})\s*\/\s*(?=\p{L})/gu, `$1${K.atau}`);
    t = t.replace(/[\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}\u{1F3FB}-\u{1F3FF}\u200D\uFE0F\u20E3]/gu, ' ').replace(/[★☆•·✦✘✔✓✗]/g, ' ');
    if (l === 'ms') t = t.replace(/\b(me|pe)N(?=[\s\-….,)]|$)/g, '$1 N').replace(/\bRM\s?(\d+(?:\.\d+)?)/g, '$1 ringgit').replace(/\b[KV]{2,}\b/g, (m) => m.split('').join(' '));
    t = t.replace(/_+/g, ', ').replace(/[“”"«»‘]|(?<!\p{L})['’]|['’](?!\p{L})/gu, '').replace(/\s*[()[\]]\s*/g, ', ').replace(/\s*(?:→|⇒|➜|=|↔)\s*/g, '. ').replace(/\s*\+\s*/g, ', ').replace(/\s+[–—-]\s+/g, ', ').replace(/[–—]/g, ', ').replace(/…|\.{3,}/g, ', ');
    t = t.replace(/(^|\s)-(?=\p{L})/gu, '$1').replace(/(\p{L})-(?=[\s,.]|$)/gu, '$1'); // imbuhan: "-kan", "ber-"
    return t.replace(/\s+([,.;:!?])/g, '$1').replace(/([,;:])(?:\s*[,;:])+/g, '$1').replace(/[,;:]\s*([.!?])/g, '$1').replace(/([.!?])(?:\s*[,.;:])+/g, '$1').replace(/^[\s,.;:!?]+|[\s,;:]+$/g, '').replace(/\s+/g, ' ').trim();
  }
  const adaHuruf = (t) => /[\p{L}\p{N}]/u.test(t);
  const BLOK = /^(P|DIV|TABLE|TBODY|THEAD|TR|TD|TH|OL|UL|LI|H[1-6]|DETAILS|SECTION|ARTICLE|BLOCKQUOTE|DL|DT|DD)$/;
  const LANGKAU = (n) => /^(BUTTON|SVG|SCRIPT|STYLE|SUMMARY|INPUT|SELECT|TEXTAREA)$/i.test(n.tagName) || n.matches('.su,[aria-hidden="true"]') || (n.tagName === 'DETAILS' && (!n.open || n.matches('.jwp'))) || (n.tagName === 'SMALL' && !!n.closest('.dlg'));
  /* pecahkan satu bahagian halaman kepada petikan pendek [{ t: teks, el: elemen }]. Jawapan yang masih tersembunyi tidak dibaca. */
  function petik(el, kecuali) {
    const out = []; let s = '', tuan = el;
    const tolak = () => { const t = kemas(s); if (adaHuruf(t)) out.push({ t, el: tuan }); s = ''; };
    const jalan = (n, bapa) => {
      if (n.nodeType === 3) { s += n.data; return; }
      if (n.nodeType !== 1 || LANGKAU(n) || (kecuali && n !== el && n.matches(kecuali))) return;
      if (n.tagName === 'BR') { s += '. '; return; }
      if (n.tagName === 'SMALL') { s += '. '; n.childNodes.forEach((c) => jalan(c, bapa)); s += ' '; return; }
      if (BLOK.test(n.tagName)) { tolak(); tuan = n; n.childNodes.forEach((c) => jalan(c, n)); tolak(); tuan = bapa; return; }
      n.childNodes.forEach((c) => jalan(c, bapa));
    };
    el.childNodes.forEach((c) => jalan(c, el)); tolak(); return out;
  }
  const potong = (t, had = 170) => { const out = []; for (const a of t.match(/[^.!?。！？؟।]+[.!?。！？؟।]*\s*/g) || [t]) { let s = a.trim(); while (s.length > had) { let k = Math.max(s.lastIndexOf(', ', had), s.lastIndexOf('、', had), s.lastIndexOf('，', had)); if (k < 40) k = s.lastIndexOf(' ', had); if (k < 40) k = had - 1; out.push(s.slice(0, k + 1).trim()); s = s.slice(k + 1).trim(); } if (adaHuruf(s)) out.push(s); } return out; };

  // ---------- baca ----------
  let run = 0, kini = null, pegang = null, perlahan = simpan('perlahan') === '1';
  const laju = (l, r) => (perlahan ? Math.min(r || 1, 0.6) : r || RATE[l] || 0.88);
  function berhenti() {
    run++; if (can && (synth.speaking || synth.pending || pegang)) synth.cancel(); pegang = null; if (radio && !radio.paused) radio.pause();
    if (kini) { const k = kini; kini = null; if (k.awan && tts) { try { Promise.resolve(tts.stop()).catch(() => {}); } catch (e) { /* */ } } padam(); if (k.siap) k.siap(null); } bar(); // null = dihentikan, false = gagal
  }
  const padam = () => document.querySelectorAll('.su-kini').forEach((x) => x.classList.remove('su-kini'));
  function tanda(i, r) {
    if (!kini || (r !== undefined && +r !== run)) return; kini.i = i; padam(); const x = kini.items[i], el = x && x.el; if (!el || !el.isConnected || kini.items.length < 2 && el.matches('td,h3')) return;
    el.classList.add('su-kini'); const b = el.getBoundingClientRect(), h = window.innerHeight; if (b.top < 80 || b.bottom > h - 130) el.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }
  const ucap = (teks, v, rate, saya, nada) => new Promise((res) => {
    const u = new SpeechSynthesisUtterance(teks); u.voice = v; u.lang = kod(v); u.rate = rate; if (nada) u.pitch = nada; pegang = u;
    let h1, h2; const end = (r) => { clearTimeout(h1); clearTimeout(h2); if (pegang === u) pegang = null; res(r); };
    h1 = setTimeout(() => { if (saya === run) synth.cancel(); end('gagal'); }, 7000); // tiada bunyi bermula
    u.onstart = () => { clearTimeout(h1); h2 = setTimeout(() => end('ok'), 5000 + (teks.length * 260) / rate); }; // sesetengah telefon tidak memberitahu tamat
    u.onend = () => end('ok'); u.onerror = (e) => end(e && /cancel|interrupt/.test(e.error || '') ? 'henti' : 'gagal');
    if (synth.paused) synth.resume(); synth.speak(u);
  });
  async function peranti(saya, k) {
    let v = suara(k.l);
    for (; k.i < k.items.length; k.i++) {
      tanda(k.i);
      for (const s of potong(k.items[k.i].t, v && !v.localService ? Math.round(170 * Math.min(1, laju(k.l, k.rate))) : 170)) { // suara Internet Chrome berhenti selepas kira-kira 14 saat
        let r = await ucap(s, v, laju(k.l, k.rate), saya, k.nada); if (saya !== run) return null;
        if (r === 'gagal' && v && !v.localService) { const w = [...senarai(k.l), ...(GANTI[k.l] ? senarai(GANTI[k.l]) : [])].find((x) => x.localService && x !== v); if (w) { v = w; r = await ucap(s, v, laju(k.l, k.rate), saya, k.nada); if (saya !== run) return null; } } // suara Internet terputus: cuba suara dalam peranti
        if (r === 'gagal') return false;
      }
      if (k.i < k.items.length - 1) { await new Promise((z) => setTimeout(z, 260)); if (saya !== run) return null; }
    }
    return true;
  }
  async function claude(saya, k) {
    k.awan = true; const bhs = awan(k.l) ? k.l : GANTI[k.l]; const mulaI = k.i, rate = perlahan || (k.rate && k.rate < 0.7) ? 0.7 : 0.92, baris = [];
    k.items.slice(mulaI).forEach((x, j) => { for (let s = x.t; s; s = s.slice(1900)) baris.push({ text: s.slice(0, 1900), language: bhs, id: `${saya}.${mulaI + j}` }); });
    tanda(mulaI); const lama = setTimeout(() => { if (saya === run) bar(L('Belum berbunyi? Jika ada butang bunyi di tepi skrin, ketik butang itu.', 'No sound yet? If a sound button shows at the edge of the screen, tap it.')); }, 3500);
    try { await tts.speak(baris.length === 1 ? baris[0].text : baris.slice(0, 100), { language: bhs, rate }); return saya === run ? true : null; } catch (e) {
      const c = e && e.code; if (saya !== run) return null; if (c === 'stopped') return null;
      if (c === 'not_granted' || c === 'unavailable') { tts = null; berubah(); }
      kata(c === 'rate_limited' || c === 'busy' ? L('Suara sedang sibuk. Cuba lagi sebentar.', 'The voice is busy. Try again in a moment.') : L('Suara tidak dapat dimainkan sekarang. Cuba lagi.', 'The voice could not play just now. Try again.')); return 'sudah';
    } finally { clearTimeout(lama); }
  }
  // ---------- rakaman (js/rakaman.js): hanya pada halaman topik yang ada rakaman ----------
  const topik = () => (location.hash.match(/^#\/unit\/(\d)\/([\w-]+)/) || []).slice(1, 3).join('-'), sama = (t) => String(t).toLowerCase().replace(/[^\p{L}\p{N}#]+/gu, ' ').trim(), indeks = {};
  /* x = teks atau petikan { t, el }. Dalam nota, bahagian "nota" didahulukan; di tempat lain bahagian "momo". */
  const klip = (x, l) => {
    const k = topik(), R = (window.RAKAMAN || {})[k]; if (!R || l !== LANG) return '';
    const m = indeks[k] || (indeks[k] = Object.fromEntries(Object.entries(R).map(([b, p]) => [b, Object.fromEntries(Object.entries(p).map(([t, n]) => [sama(t), n]))])));
    const t = sama(x.t === undefined ? x : x.t), nota = !!(x.el && x.el.closest && x.el.closest('.notes')), [a, b] = nota ? [m.nota, m.momo] : [m.momo, m.nota], n = (a && a[t]) || (b && b[t]); return n ? `suara/${k}/${n}.mp3` : '';
  };
  let radio = null;
  const main = (fail, perlahanKah) => new Promise((res) => { radio = radio || new Audio(); const a = radio; let h; const end = (r) => { clearTimeout(h); a.onended = a.onerror = a.onpause = null; res(r); }; a.src = fail; a.preservesPitch = true; a.playbackRate = perlahanKah ? 0.72 : 1; a.onended = () => end('ok'); a.onerror = () => end('gagal'); a.onpause = () => { if (!a.ended) end('henti'); }; h = setTimeout(() => { a.pause(); end('gagal'); }, 20000); Promise.resolve(a.play()).catch(() => end('gagal')); });
  async function campur(saya, k) { // rakaman jika ada, jika tidak suara peranti atau suara Claude
    for (; k.i < k.items.length; k.i++) {
      const f = klip(k.items[k.i], k.l); let r = ''; tanda(k.i); if (f) { r = await main(f, perlahan || (k.rate && k.rate < 0.7)); if (saya !== run) return null; }
      if (r !== 'ok') { const s = sumber(k.l), satu = { ...k, items: k.items.slice(0, k.i + 1), i: k.i }; if (s) { r = await (s === 'peranti' ? peranti(saya, satu) : claude(saya, satu)); if (saya !== run) return null; if (r === false && k.items.length === 1) return false; } else if (k.items.length === 1) return false; }
      if (k.i < k.items.length - 1) { await new Promise((z) => setTimeout(z, 260)); if (saya !== run) return null; }
    }
    return true;
  }
  const adaKlip = (t) => !!klip(t, LANG);
  /* baca(teks atau senarai) -> janji: true jika habis dibaca. Ketik butang yang sama sekali lagi untuk berhenti. */
  async function baca(items, { btn = null, l = LANG, rate, i = 0, nada } = {}) {
    berhenti(); items = (Array.isArray(items) ? items : [{ t: kemas(items, l) }]).filter((x) => x.t); if (!items.length) return false;
    const saya = ++run, k = kini = { items, i, btn, l, rate, nada }; bar();
    return new Promise(async (res) => {
      let beres = false; k.siap = (ok) => { if (!beres) { beres = true; res(ok); } };
      const rak = items.some((x) => klip(x, l)); const s = rak ? 'rakaman' : sumber(l) || await nanti(l); if (saya !== run) return;
      if (!s) { berhenti(); tiada(l); return; }
      const r = await (rak ? campur(saya, k) : s === 'peranti' ? peranti(saya, k) : claude(saya, k)); if (saya !== run) return;
      k.siap(r === true); kini = null; run++; padam(); bar();
      if (r === false) kata(L('Suara tidak berbunyi. Semak kelantangan, kemudian cuba lagi.', 'The voice did not play. Check the volume, then try again.'));
    });
  }
  function setPerlahan(x) { perlahan = x; simpan('perlahan', x ? '1' : '0'); segar(); if (kini) { const k = kini, lama = k.siap; k.siap = null; baca(k.items, { btn: k.btn, l: k.l, rate: k.rate, i: k.i, nada: k.nada }).then((ok) => lama && lama(ok)); } }

  // ---------- butang dan bar ----------
  const el = (tag, cls, html) => { const x = document.createElement(tag); x.className = 'su ' + cls; if (html) x.innerHTML = html; return x; };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  function kata(m) { const t = document.getElementById('toast'); if (!t) return; t.textContent = m; t.classList.add('show'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 4200); }
  /* butang(sumberTeks, { teks: label yang kelihatan, nama: label pembaca skrin }) */
  function butang(ambil, { teks = '', nama: n = '' } = {}) {
    const b = el('button', teks ? 'su-pil' : 'su-b', `<span class="su-i" aria-hidden="true">🔊</span>${teks ? `<span>${esc(teks)}</span>` : ''}`); b.type = 'button';
    b.setAttribute('aria-label', n || teks || L('Dengar', 'Listen'));
    b.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); if (kini && kini.btn === b) return berhenti(); baca(typeof ambil === 'function' ? ambil() : ambil, { btn: b }); });
    b.addEventListener('keydown', (e) => e.stopPropagation()); return b;
  }
  let player = null, aktif = null;
  function bar(pesan) {
    if (aktif && aktif.isConnected) { aktif.classList.remove('su-main'); const i = aktif.querySelector('.su-i'); if (i) i.textContent = '🔊'; } aktif = null;
    if (!kini) { if (player) player.hidden = true; return; }
    if (kini.btn) { aktif = kini.btn; aktif.classList.add('su-main'); const i = aktif.querySelector('.su-i'); if (i) i.textContent = '⏹'; }
    if (kini.items.length < 2 && !pesan && !kini.awan) { if (player) player.hidden = true; return; }
    if (!player || !player.isConnected) { player = el('div', 'su-player'); player.innerHTML = '<span class="su-st" role="status"></span><button type="button" class="su-pl" aria-pressed="false"></button><button type="button" class="su-henti"></button>'; player.querySelector('.su-pl').onclick = () => setPerlahan(!perlahan); player.querySelector('.su-henti').onclick = berhenti; document.body.appendChild(player); }
    const nav = document.querySelector('.bottomnav'), h = nav && getComputedStyle(nav).display !== 'none' ? nav.getBoundingClientRect().height : 0; player.style.bottom = `${h + 12}px`;
    player.querySelector('.su-st').textContent = pesan || L('Sedang membaca…', 'Reading…'); const p = player.querySelector('.su-pl'); p.textContent = `🐢 ${L('Perlahan', 'Slow')}`; p.setAttribute('aria-pressed', perlahan); player.querySelector('.su-henti').textContent = `⏹ ${L('Berhenti', 'Stop')}`; player.hidden = false;
  }

  // ---------- tiada suara ----------
  const ua = navigator.userAgent, ALAT = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1) ? 'ios' : /Android/.test(ua) ? 'android' : 'pc';
  const cara = (l = LANG) => ({
    pc: [L('Komputer', 'Computer'), L(`Buka halaman ini dalam <b>Microsoft Edge</b>. Edge ada suara ${nama(l)} yang jelas dan tidak perlu dipasang. Komputer perlu ada Internet.`, `Open this page in <b>Microsoft Edge</b>. Edge has clear ${nama(l)} voices with nothing to install. The computer needs the Internet.`)],
    android: [L('Telefon atau tablet Android', 'Android phone or tablet'), L(`Buka halaman ini dalam <b>Chrome</b>, bukan di dalam app lain. Kemudian buka <b>Tetapan</b> telefon, cari <b>Teks ke pertuturan</b>, pilih enjin Google dan pasang data suara <b>${nama(l)}</b>.`, `Open this page in <b>Chrome</b>, not inside another app. Then open the phone's <b>Settings</b>, search for <b>Text-to-speech</b>, choose the Google engine and install the <b>${nama(l)}</b> voice data.`)],
    ios: ['iPhone / iPad', L('Kemas kini iOS, kemudian buka halaman ini dalam <b>Safari</b>. Jika masih tiada suara, guna telefon Android atau Microsoft Edge pada komputer.', 'Update iOS, then open this page in <b>Safari</b>. If there is still no voice, use an Android phone or Microsoft Edge on a computer.')],
  });
  const kataGanti = () => L('Suara Indonesia digunakan kerana peranti ini tiada suara Bahasa Melayu. Sesetengah bunyi berbeza sedikit, contohnya “a” di hujung perkataan “saya”.', 'An Indonesian voice is used because this device has no Malay voice. Some sounds are a little different, such as the last “a” in “saya”.');
  const tajukTiada = (l = LANG) => L(`Peranti ini belum ada suara ${nama(l)}`, `This device has no ${nama(l)} voice yet`);
  let kotak = null, asalFokus = null;
  const tutup = () => { if (!kotak) return; berhenti(); kotak.remove(); kotak = null; if (asalFokus && asalFokus.isConnected) asalFokus.focus({ preventScroll: true }); };
  function panel(l = LANG) {
    if (kotak) kotak.remove(); else asalFokus = document.activeElement;
    const s = sumber(l), g = ganti(l), v = guna(l), p = suara(l), c = cara(l), lain = Object.keys(c).filter((k) => k !== ALAT), item = (k) => `<li><b>${c[k][0]}</b><br>${c[k][1]}</li>`;
    kotak = el('div', 'su-kotak'); kotak.innerHTML = `<div class="su-dlg" role="dialog" aria-modal="true" aria-labelledby="suT"><h3 id="suT">${s ? `🔊 ${L('Suara', 'Voice')} ${esc(nama(l))}` : `🔇 ${esc(tajukTiada(l))}`}</h3>
      ${g ? `<p>${kataGanti()}</p>` : ''}${s === 'peranti' ? `<label class="su-l">${L('Pilih suara yang paling jelas', 'Choose the clearest voice')}<select id="suPilih">${v.map((x) => `<option value="${esc(x.name)}" ${x === p ? 'selected' : ''}>${esc(x.name)}</option>`).join('')}</select></label>` : s === 'claude' ? (g ? '' : `<p>${L(`Peranti ini tiada suara ${esc(nama(l))}, jadi suara Claude digunakan di sini.`, `This device has no ${esc(nama(l))} voice, so a Claude voice is used here.`)}</p>`) : `<p>${L('Butang 🔊 perlukan suara bahasa itu supaya sebutannya betul. Ini caranya:', 'The 🔊 buttons need a voice for this language so that the words sound right. Here is how to get one:')}</p><ul>${item(ALAT)}</ul>`}
      ${s ? `<div class="su-row"><button type="button" class="su-pil" data-su="cuba">🔊 ${L('Cuba suara', 'Try the voice')}</button><button type="button" class="su-pil su-pl" data-su="perlahan" aria-pressed="${perlahan}">🐢 ${L('Perlahan', 'Slow')}</button></div>` : ''}
      <details><summary>${g ? L('Cara dapatkan suara Bahasa Melayu', 'How to get a Malay voice') : s ? L('Suara tidak jelas atau tiada bunyi?', 'Voice unclear, or no sound?') : L('Peranti lain', 'Other devices')}</summary><ul>${(s ? [ALAT, ...lain] : lain).map(item).join('')}</ul></details>
      <button type="button" class="su-tutup" data-su="tutup">${L('Tutup', 'Close')}</button></div>`;
    document.body.appendChild(kotak);
    kotak.onclick = (e) => { const b = e.target.closest('[data-su]'); if (e.target === kotak || (b && b.dataset.su === 'tutup')) return tutup(); if (!b) return; if (b.dataset.su === 'cuba') baca(CUBA[l], { l }); else { setPerlahan(!perlahan); b.setAttribute('aria-pressed', perlahan); } };
    const sel = kotak.querySelector('#suPilih'); if (sel) sel.onchange = () => { simpan('pilih', sel.value); baca(CUBA[l], { l }); };
    kotak.querySelector('.su-tutup').focus({ preventScroll: true });
  }
  const tiada = (l = LANG) => panel(l);
  document.addEventListener('keydown', (e) => { if (e.key !== 'Escape') return; if (kotak) { e.preventDefault(); tutup(); } else if (kini) berhenti(); });

  // ---------- pasang butang pada halaman ----------
  const siap = new WeakSet(), sekali = (x) => (siap.has(x) ? false : (siap.add(x), true));
  const KAWALAN = 'su-kawal';
  function kawal(ambilSemua, label) { // bar di atas nota
    const k = el('div', KAWALAN), a = butang(ambilSemua, { teks: label }), s = el('button', 'su-pil su-pl', `🐢 ${L('Perlahan', 'Slow')}`), o = el('button', 'su-pil su-lembut', `⚙️ ${L('Suara', 'Voice')}`); a.classList.add('su-utama');
    s.type = o.type = 'button'; s.onclick = () => setPerlahan(!perlahan); o.onclick = () => panel();
    const row = el('div', 'su-row'); row.append(a, s, o); k.append(row, el('p', 'su-petua', L('Ketik 🔊 di sebelah perkataan atau ayat untuk mendengarnya.', 'Tap 🔊 next to a word or sentence to hear it.')), el('div', 'su-amaran')); return k;
  }
  function segar() { // keadaan butang Perlahan dan amaran tiada suara
    document.querySelectorAll('.su-pl').forEach((b) => b.setAttribute('aria-pressed', perlahan));
    const s = sumber(), tahu = awanSiap && (!can || semua.length || segar.lewat);
    document.querySelectorAll('.su-amaran').forEach((a) => { const k = s ? (ganti() ? 'g' : '') : tahu ? 'x' : ''; if (a.dataset.k === k) return; a.dataset.k = k; a.textContent = ''; a.classList.toggle('su-nota', k === 'g'); if (!k) return; const t = document.createElement('b'), b = document.createElement('button'); t.textContent = k === 'g' ? `ℹ️ ${kataGanti()} ` : `🔇 ${tajukTiada()}. `; b.type = 'button'; b.className = 'su-pil'; b.textContent = k === 'g' ? L('Dapatkan suara Bahasa Melayu', 'Get a Malay voice') : L('Cara dapatkan suara', 'How to get a voice'); b.onclick = () => panel(); a.append(t, b); });
  }
  setTimeout(() => { segar.lewat = true; segar(); }, 3500);
  const hujung = (x, b) => { const d = [...x.children].find((c) => c.tagName === 'DETAILS'); if (d) d.before(' ', b, ' '); else x.append(' ', b); };
  const pendek = (x, sel = '.say') => { const p = petik(x); return p.length && !x.querySelector(sel) ? p : null; };
  function nota(n) {
    const atas = [...n.children], bahagian = (h) => { const o = petik(h); for (let x = h.nextElementSibling; x && !/^H[34]$/.test(x.tagName); x = x.nextElementSibling) if (!x.matches('.su')) o.push(...petikBlok(x)); return o; };
    const petikBlok = (x) => petik({ childNodes: [x], matches: () => false, tagName: 'X' });
    n.querySelectorAll('p, td, .cq, .cs, .jw, .nbox:not(.cuba) li').forEach((x) => { if (x.closest('.dlg') || x.matches('.passage p, .petikan p') || !pendek(x)) return; hujung(x, butang(() => petik(x), { nama: `${L('Dengar', 'Listen')}: ${petik(x).map((y) => y.t).join(' ').slice(0, 60)}` })); });
    n.querySelectorAll('.nbox').forEach((x) => { const t = x.querySelector('.nbox-t'); if (t) t.append(' ', butang(() => petik(x), { teks: L('Dengar', 'Listen'), nama: `${L('Dengar', 'Listen')}: ${kemas(t.textContent)}` })); });
    n.querySelectorAll('.dlg').forEach((x) => x.before(butang(() => petik(x), { teks: L('Dengar semua perbualan', 'Hear the whole conversation') })));
    atas.filter((x) => /^H[34]$/.test(x.tagName)).forEach((h) => h.append(' ', butang(() => bahagian(h), { teks: L('Dengar', 'Listen'), nama: `${L('Dengar bahagian', 'Listen to')}: ${h.textContent.trim()}` })));
    n.prepend(kawal(() => petik(n), L('Dengar semua nota', 'Hear all the notes')));
  }
  const PETIKAN = '.petikan, .passage';
  function hias() {
    if (!document.querySelector('#app *')) return;
    const ujian = /^#\/ujian/.test(location.hash);
    document.querySelectorAll('#app article.notes').forEach((n) => sekali(n) && nota(n));
    document.querySelectorAll(PETIKAN.split(', ').map((x) => '#app ' + x).join(',')).forEach((x) => { if (sekali(x) && petik(x).length) x.prepend(butang(() => petik(x), { teks: L('Dengar petikan', 'Hear the passage') })); });
    document.querySelectorAll('#app .qtext').forEach((x) => { if (sekali(x) && petik(x, PETIKAN).length && !x.querySelector('.say, .bigsay')) x.append(' ', butang(() => petik(x, PETIKAN), { teks: L('Dengar soalan', 'Hear the question') })); });
    if (!ujian) document.querySelectorAll('#app .choices > .choice').forEach((c) => { // butang tidak boleh berada di dalam butang jawapan, jadi letak di sebelahnya
      if (!sekali(c)) return; const t = c.lastElementChild || c, p = petik(t); if (!p.length) return; const w = el('div', 'su-pilihan'); w.classList.remove('su'); c.before(w); w.append(c, butang(() => petik(t).map((y) => ({ ...y, el: c })), { nama: `${L('Dengar pilihan', 'Listen to choice')} ${c.firstElementChild ? c.firstElementChild.textContent : ''}` })); });
    document.querySelectorAll('#app .scheme').forEach((x) => { const t = x.querySelector('.scheme-t'), o = x.querySelector('ol'); if (sekali(x) && t && o && petik(o).length) t.append(' ', butang(() => petik(o), { teks: L('Dengar', 'Listen'), nama: L('Dengar penerangan', 'Listen to the explanation') })); });
    document.querySelectorAll('#app .kkad').forEach((x) => { if (!sekali(x)) return; const h = x.querySelector('h3'), w = h && h.firstChild; if (w && w.nodeType === 3) w.after(butang(kemas(w.data), { nama: `${L('Dengar', 'Listen')} ${w.data.trim()}` }), ' '); x.querySelectorAll('p:not(.kpas)').forEach((p) => p.append(' ', butang(() => petik(p), {}))); });
    segar();
  }
  function pasang() {
    const app = document.getElementById('app'); if (!app) return;
    new MutationObserver(() => { if (kini && ((kini.btn && !kini.btn.isConnected && !kotak) || (kini.items[kini.i] && kini.items[kini.i].el && !kini.items[kini.i].el.isConnected))) berhenti(); if (AUTO) hias(); }).observe(app, { childList: true, subtree: true });
    if (AUTO) hias();
  }
  addEventListener('hashchange', () => { tutup(); berhenti(); }); addEventListener('pagehide', berhenti);

  // butang yang sudah ada dalam app: ketik untuk dengar, ketik sekali lagi untuk berhenti
  const togol = (b, teks, o = {}) => (kini && kini.btn === b ? berhenti() : baca(teks, { btn: b, ...o }));
  window.SUARA = { adaKlip, baca, togol, berhenti, butang, kemas, petik, panel, tiada, sumber, ganti, senarai, kawal, hias, segar, setPerlahan, kata, get perlahan() { return perlahan; }, get membaca() { return !!kini; } };
  mula(); if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', pasang); else pasang();
})();
