/* NOTA PELBAGAI: kad nota rawak dan video pendek bagi setiap bab. Satu fail ini dikongsi oleh semua app yang memakainya.
   Sumber: nota-video-src/ (pasang.js menyalinnya ke setiap app). Muat selepas data app dan sebelum app.js:
     pelbagai.js, pelbagai-isi.js (isi), pelbagai-app.js (sambungan app). Gaya: css/pelbagai.css.
   PELBAGAI.video(bab) -> kad video dan rajah js/rajah.js jika ada (sebelum nota app), PELBAGAI.nota(bab) -> kad nota rawak (selepas nota app); '' jika bab itu tiada isi.

   Isi: PELBAGAI.isi[bab] = { v: [[ayat, gambar], …], c: [[jenis, teks, jawapan?], …] }. Semua teks "Bahasa Melayu|English".
   jenis kad: h kehidupan, p petua ingat, b beza, k kenapa (ada jawapan tersembunyi), j jangan keliru.
   gambar: '🍎 🌍' emoji · '=F = ma' formula besar · 'A + B → C' rantaian proses · 'A · B' senarai sebaris · 'A: x ⚖ B: y' banding · 'L:a ; b' senarai
           'T:tajuk ; debit, … ; kredit, …' akaun T · 'fig:nama' rajah app. Sebahagian gambar boleh dwibahasa dengan '|'.

   Sambungan app: PELBAGAI.pasang({ lg, tajuk(bab), warna(bab), fmt(teks), fig(nama), anim(bab), contoh(bab), soal(bab), latihan(bab), sebut(html), rantai }). rantai: true melukis 'A + B' tanpa anak panah sebagai rantai (app bahasa). rtl: true menyusun rantai yang ada '+' dari kanan ke kiri (Arab). sebut menukar formula kepada perkataan untuk suara.
     contoh -> { q, steps: [html] } contoh kiraan dengan nombor rawak, atau null
     soal   -> { q, choices, answer, why } soalan daripada bank app, atau null
     anim   -> [{ say, lukis(el, p) }] babak animasi app sendiri */
(function () {
  let A = null; const isi = {}, C = {}, daftar = new Map(); let no = 0, kini = null;
  const en = () => A.lg() === 'en', L = (a, b) => (en() ? b : a);
  const tx = (s) => { s = String(s == null ? '' : s); const i = s.indexOf('|'); return i < 0 ? s : en() ? s.slice(i + 1) : s.slice(0, i); };
  const F = (s) => A.fmt(tx(s));
  const esc = (s) => String(s).replace(/&(?!#?\w+;)/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const polos = (h) => { const d = document.createElement('i'); d.innerHTML = String(h).includes('katex') ? h : String(h).replace(/<br\s*\/?>|<\/(p|li|span|div)>/g, ' '); d.querySelectorAll('.katex-mathml').forEach((x) => x.remove()); return d.textContent.replace(/\s+/g, ' ').trim(); };
  const diam = matchMedia('(prefers-reduced-motion: reduce)');
  const acak = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const cuba = (f) => { try { return f() || null; } catch (e) { console.error(e); return null; } };

  // ---------- kad nota rawak ----------
  const JENIS = { h: ['🌏', 'Dalam kehidupan sebenar|In real life'], p: ['💡', 'Petua ingat|Memory tip'], b: ['⚖️', 'Apa bezanya?|What is the difference?'], k: ['🤔', 'Kenapa?|Why?'], j: ['🚫', 'Jangan keliru|Do not mix up'] };
  /** tiga kad: yang belum dilihat dahulu, jenis berlainan jika boleh */
  function pilih(id) {
    const k = isi[id].c, s = C[id] || (C[id] = { lihat: new Set(), kad: [] }); let baki = k.map((_, i) => i).filter((i) => !s.lihat.has(i));
    if (baki.length < 3) { s.lihat = new Set(s.kad); baki = baki.concat(k.map((_, i) => i).filter((i) => !s.lihat.has(i) && !baki.includes(i))); }
    const out = [], j = new Set(); for (const i of acak(baki)) if (out.length < 3 && !j.has(k[i][0])) { out.push(i); j.add(k[i][0]); }
    for (const i of acak(baki)) if (out.length < 3 && !out.includes(i)) out.push(i);
    out.forEach((i) => s.lihat.add(i)); s.kad = out;
  }
  const kad = (k) => `<li class="np-k jk-${k[0]}"><b class="np-j"><span aria-hidden="true">${JENIS[k[0]][0]}</span> ${tx(JENIS[k[0]][1])}</b><p>${F(k[1])}</p>${k[2] ? `<details><summary>${L('Fikir dahulu, kemudian buka jawapan', 'Think first, then open the answer')}</summary><p>${F(k[2])}</p></details>` : ''}</li>`;
  const isiKad = (id) => `<ul class="np-ks">${C[id].kad.map((i) => kad(isi[id].c[i])).join('')}</ul>`;
  const isiContoh = (c) => `<p class="np-q">${c.q}</p><ol>${c.steps.map((s) => `<li>${s}</li>`).join('')}</ol>`;
  const nota = (id) => { pilih(id); const c = cuba(() => A.contoh && A.contoh(id));
    return `<section class="np" data-np="${esc(id)}"><div class="np-h"><h2>🎲 ${L('Nota rawak', 'Random notes')}</h2><button type="button" class="np-b" data-nx="kad">${L('Nota lain', 'Other notes')}</button></div><p class="np-f">${L(`Tiga daripada ${isi[id].c.length} nota tambahan bab ini. Nota bertukar setiap kali bab dibuka.`, `Three of the ${isi[id].c.length} extra notes for this chapter. They change every time you open it.`)}</p><div data-kad aria-live="polite">${isiKad(id)}</div>
      ${c ? `<div class="np-c"><div class="np-h"><h3>🔢 ${L('Contoh kiraan rawak', 'Random worked example')}</h3><button type="button" class="np-b" data-nx="contoh">${L('Contoh lain', 'Another example')}</button></div><div data-contoh aria-live="polite">${isiContoh(c)}</div></div>` : ''}</section>`; };

  // ---------- babak video ----------
  const masuk = (a, h, o = '') => `<div class="nv-i ${o}" data-a="${a.toFixed(2)}">${h}</div>`;
  const emo = /^((?:[\p{Extended_Pictographic}\p{Regional_Indicator}\u200d\ufe0f\u{1f3fb}-\u{1f3ff}])+)\s*(.*)$/su;
  const benda = (s) => { const m = emo.exec(s.trim()); return m ? `<span class="nv-e">${m[1]}</span>${m[2] ? `<span class="nv-l">${A.fmt(m[2])}</span>` : ''}` : `<span class="nv-l t">${A.fmt(s.trim())}</span>`; };
  // jumlah perkataan terpanjang setiap simpul: jika banyak, kecilkan huruf supaya kotak tidak bertindih
  const padat = (l) => l.filter((x, j) => j % 2 === 0).reduce((n, x) => n + Math.max(...polos(x).split(/\s+/).map((w) => w.length)), 0);
  function gambar(pic, say) {
    const s = tx(pic || '').trim().replace(/(\d) (?=\d{3})/g, '$1\u00a0'), kunci = (say.match(/<b>.*?<\/b>/g) || []).map((x) => x.slice(3, -4)).filter((k) => polos(k).length < 34).slice(0, 3);
    const kk = (a) => (kunci.length ? `<div class="nv-kk">${kunci.map((k, i) => masuk(a + i * 0.1, k, 'pil')).join('')}</div>` : '');
    if (s.startsWith('fig:')) { const g = cuba(() => A.fig(s.slice(4))); return g ? { rajah: true, h: `<div class="nv-g">${masuk(0, g, 'pudar')}</div>` } : { h: kk(0.1) }; }
    if (s.startsWith('=')) return { h: masuk(0.05, A.fmt(s.slice(1)), polos(A.fmt(s.slice(1))).length > 17 ? 'rumus panjang' : 'rumus') + kk(0.35) };
    if (s.startsWith('L:')) return { h: `<div class="nv-s">${s.slice(2).split(' ; ').map((x, i, a) => masuk(0.04 + (i * 0.6) / a.length, benda(x), 'kiri')).join('')}</div>` };
    if (s.startsWith('T:')) { const [t, d, k] = s.slice(2).split(' ; '), sisi = (x, a) => `<div>${(x || '').split(', ').filter(Boolean).map((r, i) => { const m = /^(.*?)\s([\d\u00a0]+)$/.exec(r); return masuk(a + i * 0.12, `<span>${m ? m[1] : r}</span><b>${m ? m[2] : ''}</b>`, 'baris'); }).join('')}</div>`;
      return { h: `<div class="nv-t"><div class="nv-tt"><small>${L('Debit', 'Debit')}</small><b>${t}</b><small>${L('Kredit', 'Credit')}</small></div><div class="nv-tb">${sisi(d, 0.1)}${sisi(k, 0.45)}</div></div>` + kk(0.7) }; }
    if (s.includes(' ⚖ ')) return { h: `<div class="nv-b">${s.split(' ⚖ ').map((x, i) => { const j = x.indexOf(': '); return masuk(0.05 + i * 0.3, j < 0 ? benda(x) : `<b>${A.fmt(x.slice(0, j))}</b>${x.slice(j + 2).split(', ').map((y) => `<span>${A.fmt(y)}</span>`).join('')}`, 'kotak'); }).join('')}</div>` };
    if (/ [→·] /.test(s) || (A.rantai && s.includes(' + '))) { const l = s.split(/ ([→·+]) /), n = (l.length + 1) / 2, kiri = A.rtl && s.includes(' + '); return { h: `<div${kiri ? ' dir="rtl"' : ''} class="nv-r n${n}${padat(l) > 34 ? ' padat p2' : padat(l) > 21 ? ' padat' : ''}">${l.map((x, j) => (j % 2 ? masuk(0.02 + (j * 0.31) / n, x === '·' ? '' : kiri && x === '→' ? '←' : x, 'anak') : masuk(0.06 + (j * 0.31) / n, benda(x), 'simpul'))).join('')}</div>` + kk(0.72) }; }
    if (/\p{L}/u.test(s)) return { h: masuk(0.05, benda(s), 'tunggal') + kk(0.4) };
    const l = s.split(/\s+/).filter(Boolean); return { h: `<div class="nv-r e n${l.length}">${l.map((x, i) => masuk(0.03 + (i * 0.4) / l.length, `<span class="nv-e">${x}</span>`, 'simpul apung')).join('')}</div>` + kk(0.35) };
  }
  // ---------- soalan dalam video (tools/video-soalan.js) ----------
  const tetap = (id) => ((window.SOALAN_VIDEO || {})[lgS()] || {})[id] || null, lgS = () => (en() ? 'en' : 'ms');
  const noktah = (s) => { s = polos(s).trim(); return /[.!?]$/.test(s) ? s : s + '.'; };
  function babak(id, lagi) {
    const B = [], add = (say, h, o = {}) => B.push({ say, h, ...o });
    add(`${L('Hari ini kita belajar', 'Today we are learning')}: <b>${tx(A.tajuk(id))}</b>.`, masuk(0, '🎬', 'besar') + masuk(0.2, tx(A.tajuk(id)), 'tajuk'), { sec: 3 });
    isi[id].v.forEach(([a, b]) => { const say = F(a), g = gambar(b, say); add(say, g.h, { rajah: g.rajah, sec: g.rajah ? 7 : 4 }); });
    if (window.RAJAH) B.push(...RAJAH.babak(id));
    (cuba(() => A.anim && A.anim(id)) || []).forEach((x) => add(F(x.say), '<div class="nv-g" data-lukis></div>', { lukis: x.lukis, sec: x.sec || 5, rajah: true }));
    let c = null; for (let i = 0; i < 12 && !c; i++) { const x = cuba(() => A.contoh && A.contoh(id)); if (x && !/<svg|<table/.test(x.q + x.steps.join('')) && polos(x.q).length < 260) c = x; }
    if (c) { const t = `<div class="nv-ct">${L('Contoh kiraan', 'Worked example')}</div><div class="nv-cq">${c.q}</div>`; add(`${L('Mari cuba satu contoh.', 'Let us try an example.')} ${c.q}`, t, { sec: 7, rawak: true });
      c.steps.slice(0, 5).forEach((s, i, all) => add(`${L('Langkah', 'Step')} ${i + 1}: ${s}`, `${t}<div class="nv-cs">${all.slice(0, i + 1).map((x, j) => (j < i ? `<div class="nv-i lama">${x}</div>` : masuk(0.05, x, 'kiri'))).join('')}</div>`, { sec: 5, rawak: true })); }
    let q = lagi ? null : tetap(id); for (let i = 0; i < 30 && !q; i++) { const x = cuba(() => A.soal && A.soal(id)); if (x && x.choices.includes(x.answer) && polos(x.q).length < 150 && !/<svg|<table|<img/.test(x.q + x.choices.join('')) && x.choices.every((y) => polos(y).length < 70)) q = x; }
    if (q) { const p = (jwb) => `<div class="nv-sq">${q.q}</div><div class="nv-so">${q.choices.map((o, i) => (jwb ? `<div class="nv-i pilihan ${o === q.answer ? 'ya' : 'pudar2'}"><b>${'ABCDEF'[i]}</b><span>${o}</span>${o === q.answer ? '<i>✓</i>' : ''}</div>` : masuk(0.08 + i * 0.06, `<b>${'ABCDEF'[i]}</b><span>${o}</span>`, 'pilihan').replace('<div ', `<div role="button" tabindex="0" data-jw="${i}" `))).join('')}</div>${jwb ? '' : '<div class="nv-masa"><i></i></div>'}`;
      add(`${L('Jeda dan fikir.', 'Pause and think.')} ${q.q}`, p(false), { sec: 9, rawak: true, soal: true, baca: [L('Jeda dan fikir.', 'Pause and think.'), q.sebut || q.q, ...q.choices.map((o, i) => `${'ABCDEF'[i]}: ${noktah(o)}`)] }); add(`${L('Jawapannya', 'The answer is')} <b>${q.answer}</b>. ${q.why || ''}`, p(true), { sec: 6, rawak: true, betul: q.choices.indexOf(q.answer), baca: [`${L('Jawapannya', 'The answer is')} ${noktah(q.answer)}`, ...(polos(q.why || '').trim() ? [q.why] : [])] }); }
    add(L('Itu sahaja untuk video ini. Sekarang cuba latihan bab ini.', 'That is all for this video. Now try the practice for this chapter.'), masuk(0, '⭐', 'besar') + masuk(0.2, L('Giliran anda!', 'Your turn!'), 'tajuk'), { sec: 4, akhir: true });
    return B;
  }

  // ---------- suara peranti ----------
  const S = window.speechSynthesis; let suara = []; const muat = () => { try { suara = S.getVoices(); } catch (e) { suara = []; } document.querySelectorAll('.nv').forEach((el) => el._v && el._v.ui()); };
  if (S) { muat(); try { S.addEventListener('voiceschanged', muat); } catch (e) { /* pelayar lama */ } }
  const pilihSuara = () => { const v = (x) => suara.filter((s) => s.lang.toLowerCase().replace('_', '-').startsWith(x)); const l = en() ? v('en') : v('ms').concat(v('id')); return l.find((s) => /natural|online|neural/i.test(s.name)) || l[0] || null; };
  const sebutan = (s) => polos(A.sebut ? A.sebut(s) : s).replace(/−/g, L(' tolak ', ' minus ')).replace(/×/g, L(' darab ', ' times ')).replace(/÷/g, L(' bahagi ', ' divided by ')).replace(/=/g, L(' sama dengan ', ' equals ')).replace(/→/g, ', ').replace(/\p{Extended_Pictographic}/gu, '').replace(/\s+/g, ' ');
  const simpan = (v) => { try { if (v != null) localStorage.setItem('np-suara', v); return localStorage.getItem('np-suara'); } catch (e) { return null; } };

  // ---------- pemain ----------
  const masa = (b) => Math.max(b.sec || 4, polos((b.baca || [b.say]).join(' ')).split(' ').length * 0.42 + 1.2), lama = (B) => Math.max(1, Math.round(B.reduce((a, b) => a + masa(b), 0) / 60));
  function video(id) {
    const n = 'nv' + ++no; daftar.set(n, id); const B = babak(id), m = lama(B);
    return `<section class="nv" data-nv="${n}" style="--nv:${A.warna(id) || '#3b3bff'}" aria-label="${L('Video pendek', 'Short video')}"><div class="np-h"><h2>🎬 ${L('Video pendek', 'Short video')}</h2><span class="np-f">${L(`kira-kira ${m} minit`, `about ${m} min`)}</span><button type="button" class="np-b" data-nx="lompat">🎲 ${L('Nota rawak', 'Random notes')}</button></div>
      <div class="nv-p"><div class="nv-d"><div class="nv-f">${B[0].h}</div></div><button type="button" class="nv-m" data-nx="main" aria-label="${L('Mainkan video', 'Play the video')}">▶</button></div>
      <div class="nv-w" hidden><p class="nv-c"></p><input type="range" min="0" max="${B.length - 1}" value="0" aria-label="${L('Babak video', 'Video scene')}">
      <div class="nv-bt"><button type="button" class="np-b" data-nx="undur" aria-label="${L('Babak sebelum', 'Previous scene')}">⏮</button><button type="button" class="np-b u" data-nx="main"></button><button type="button" class="np-b" data-nx="maju" aria-label="${L('Babak seterusnya', 'Next scene')}">⏭</button><button type="button" class="np-b" data-nx="lambat" aria-pressed="false">${L('Perlahan', 'Slow')}</button><button type="button" class="np-b" data-nx="suara"></button><button type="button" class="np-b" data-nx="penuh">${L('Skrin penuh', 'Full screen')}</button></div>
      <p class="np-f nv-n" hidden>${L('Peranti ini tiada suara untuk bahasa ini, jadi baca sari kata di atas.', 'This device has no voice for this language, so read the captions above.')}</p>${A.latihan ? `<a class="np-b u nv-l8" href="${A.latihan(id)}" hidden>${L('Cuba latihan bab ini', 'Practise this chapter')}</a>` : ''}</div></section>`;
  }
  const lembut = (x) => { x = Math.max(0, Math.min(1, x)); return 1 - Math.pow(1 - x, 3); };
  function buka(el) {
    if (el._v) return el._v; const id = daftar.get(el.dataset.nv), $ = (q) => el.querySelector(q), papan = $('.nv-d');
    const V = el._v = { el, B: babak(id), i: 0, p: 0, T: 0, on: false, lambat: false, suara: simpan() !== '0', pilih: null, baca: 0, sebut: false };
    $('.nv-w').hidden = false; $('[data-nx=penuh]').hidden = !document.fullscreenEnabled;
    const gerak = () => { const p = diam.matches ? 1 : V.p, b = V.B[V.i];
      papan.querySelectorAll('[data-a]').forEach((x) => { const q = lembut((p - x.dataset.a) / 0.13), k = x.classList; x.style.opacity = q; x.style.transform = k.contains('pudar') ? '' : k.contains('kiri') || k.contains('baris') ? `translateX(${(1 - q) * -6}%)` : `scale(${0.7 + 0.3 * q})${k.contains('apung') && !diam.matches ? ` translateY(${Math.sin(V.T * 2 + x.dataset.a * 20) * 4}%)` : ''}`; });
      const m = papan.querySelector('.nv-masa i'); if (m) m.style.transform = `scaleX(${1 - p})`; if (b.lukis) b.lukis(papan.querySelector('[data-lukis]'), Math.min(1, p * 1.25)); };
    // Babak yang panjang dikecilkan supaya muat. Babak soalan dan contoh mencuba beberapa susunan dahulu dan memilih yang tulisannya paling besar.
    const muatkan = () => { const f = papan.firstElementChild, nisbah = () => Math.min(1, papan.clientHeight * 0.9 / f.offsetHeight, papan.clientWidth / f.scrollWidth); f.style.transform = ''; f.classList.remove('dua', 'sisi', 'ringkas'); if (V.B[V.i].rajah) return;
      let g = nisbah(); if (g < 1 && f.querySelector('.nv-so, .nv-cs')) { let baik = ''; const melimpah = () => [...f.querySelectorAll('.nv-sq, .nv-sq > *, .nv-cq, .nv-i')].some((x) => x.scrollWidth > x.clientWidth + 1 && x.clientWidth); ['dua', 'sisi', 'ringkas', 'sisi ringkas'].map((k) => k.split(' ')).forEach((k) => { f.classList.add(...k); const x = melimpah() ? 0 : nisbah(); f.classList.remove(...k); if (x > g + 0.02) { g = x; baik = k; } }); if (baik) f.classList.add(...baik); }
      if (g < 1) f.style.transform = `scale(${g})`; };
    new ResizeObserver(muatkan).observe(papan);
    const senyap = () => { V.baca++; if (V.sebut) { V.sebut = false; S.cancel(); } };
    const tutur = () => { senyap(); const v = S && V.on && V.suara && pilihSuara(); if (!v) return; const n = V.baca, b = V.B[V.i], depan = b.betul === undefined || V.pilih === null ? [] : [V.pilih === b.betul ? L('Betul!', 'Correct!') : L('Belum tepat.', 'Not quite.')];
      V.sebut = true; V.had = performance.now() + 45000; S.cancel();
      V.u = [...depan, ...(b.baca || [b.say])].map((t, i, semua) => { const u = new SpeechSynthesisUtterance(sebutan(t)); u.voice = v; u.lang = v.lang; u.rate = V.lambat ? 0.75 : 1;
        if (b.soal) u.onstart = () => { if (n === V.baca) papan.querySelectorAll('[data-jw]').forEach((x) => x.classList.toggle('dibaca', +x.dataset.jw === i - 2)); };
        u.onend = u.onerror = () => { if (n === V.baca && i === semua.length - 1) { V.sebut = false; papan.querySelectorAll('.dibaca').forEach((x) => x.classList.remove('dibaca')); } }; return u; }); V.u.forEach((u) => S.speak(u)); };
    V.ui = () => { const b = V.B[V.i], v = !!pilihSuara(), s = $('[data-nx=suara]'); $('.nv-bt [data-nx=main]').textContent = V.on ? L('Jeda', 'Pause') : b.akhir ? L('Ulang dengan contoh baharu', 'Replay with a new example') : L('Main', 'Play'); $('.nv-m').hidden = true; s.hidden = !v; s.textContent = V.suara ? L('Suara: buka', 'Voice: on') : L('Suara: tutup', 'Voice: off'); s.setAttribute('aria-pressed', V.suara); $('.nv-n').hidden = v; $('[data-nx=lambat]').setAttribute('aria-pressed', V.lambat); const a = $('.nv-l8'); if (a) a.hidden = !b.akhir; };
    const pergi = (i) => { V.i = Math.max(0, Math.min(V.B.length - 1, i)); const b = V.B[V.i], r = $('input'); V.p = V.on ? 0 : 0.95; papan.innerHTML = `<div class="nv-f">${b.h}</div>`; papan.classList.toggle('rajah', !!b.rajah); muatkan(); $('.nv-c').innerHTML = b.say; if (b.soal) V.pilih = null;
      if (b.betul !== undefined && V.pilih !== null) { const x = papan.querySelectorAll('.pilihan')[V.pilih], ya = V.pilih === b.betul; if (x && !ya) { x.classList.add('salah'); x.insertAdjacentHTML('beforeend', '<i>✗</i>'); } $('.nv-c').innerHTML = `<b class="${ya ? 'nv-ya' : 'nv-tak'}">${ya ? L('Betul!', 'Correct!') : L('Belum tepat.', 'Not quite.')}</b> ${b.say}`; } r.max = V.B.length - 1; r.value = V.i; r.setAttribute('aria-valuetext', `${V.i + 1} / ${V.B.length}`); gerak(); tutur(); V.ui(); };
    V.henti = () => { V.on = false; cancelAnimationFrame(V.raf); senyap(); if (kini === V) kini = null; V.ui(); };
    const tik = (now) => { if (!V.on) return; if (!el.isConnected) { V.henti(); return; } const b = V.B[V.i], dt = Math.min(0.1, (now - V.akhir) / 1000) * (V.lambat ? 0.6 : 1); V.akhir = now; V.T += dt; V.p = Math.min(b.soal && V.sebut && now < V.had ? Math.max(V.p, 0.35) : 1, V.p + dt / masa(b)); // masa berfikir bermula selepas pilihan habis dibaca
      if (V.p >= 1 && !(V.sebut && now < V.had)) { if (V.i < V.B.length - 1) pergi(V.i + 1); else { V.henti(); return; } } gerak(); V.raf = requestAnimationFrame(tik); };
    V.main = () => { if (kini && kini !== V) kini.henti(); kini = V; V.on = true; if (V.B[V.i].akhir) { V.B = babak(id, true); V.i = 0; } V.akhir = performance.now(); pergi(V.i); V.raf = requestAnimationFrame(tik); };
    V.jawab = (j) => { if (!V.B[V.i].soal) return; V.pilih = j; const dulu = j; pergi(V.i + 1); V.pilih = dulu; }; V.pergi = pergi; V.set = (i, p) => { V.on = false; pergi(i); V.p = p; gerak(); }; $('input').addEventListener('input', (e) => pergi(+e.target.value)); pergi(0); return V;
  }

  const tekan = (e) => { const x = e.target.closest && e.target.closest('.nv-f [data-jw]'); if (!x || (e.type === 'keydown' && e.key !== 'Enter' && e.key !== ' ')) return; e.preventDefault(); buka(x.closest('.nv')).jawab(+x.dataset.jw); };
  document.addEventListener('click', tekan); document.addEventListener('keydown', tekan);
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-nx]'); if (!b || !A) return; const x = b.dataset.nx; if (x === 'lompat') { const n = document.querySelector('.np'); if (n) n.scrollIntoView({ behavior: diam.matches ? 'auto' : 'smooth' }); return; } const np = b.closest('.np');
    if (np) { const id = np.dataset.np; if (x === 'kad') { pilih(id); np.querySelector('[data-kad]').innerHTML = isiKad(id); } else if (x === 'contoh') { const el = np.querySelector('[data-contoh]'), dulu = el.innerHTML; for (let i = 0; i < 8 && el.innerHTML === dulu; i++) { const c = cuba(() => A.contoh(id)); if (c) el.innerHTML = isiContoh(c); } } return; }
    const el = b.closest('.nv'), V = buka(el);
    if (x === 'main') { if (V.on) V.henti(); else V.main(); } else if (x === 'undur') V.pergi(V.i - 1); else if (x === 'maju') V.pergi(V.i + 1); else if (x === 'lambat') { V.lambat = !V.lambat; V.pergi(V.i); } else if (x === 'suara') { V.suara = !V.suara; simpan(V.suara ? '1' : '0'); V.pergi(V.i); }
    else if (x === 'penuh') { if (document.fullscreenElement) document.exitFullscreen(); else el.requestFullscreen().catch(() => { b.hidden = true; }); }
  });
  addEventListener('hashchange', () => { if (kini) kini.henti(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden && kini) kini.henti(); });
  /** soalan pilihan daripada senarai kata app bahasa: X = [{ t: tulisan, r: rumi, m: jawapan }], tanya(x) -> teks soalan. Pilihan lain diambil daripada senarai yang sama. */
  function pilihan(X, tanya) {
    const kocok = (a) => a.map((x) => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map((x) => x[1]), M = [...new Map(kocok(X.filter((x) => x.m)).map((x) => [x.m, x])).values()];
    if (M.length < 3) return null;
    const x = M[0]; return { q: tanya(x), choices: kocok(M.slice(0, 4).map((y) => y.m)), answer: x.m, why: '' };
  }
  window.PELBAGAI = { isi, pilihan, skrip: (id) => babak(id).map((b) => ({ teks: polos(b.say), sebut: sebutan(b.say), rawak: !!b.rawak })), pasang: (o) => { A = { fmt: (s) => s, ...o }; if (window.RAJAH) RAJAH.pasang(en); }, video: (id) => (A && isi[id] ? video(id) : '') + (A && window.RAJAH ? RAJAH.nota(id) : ''), nota: (id) => (A && isi[id] ? nota(id) : ''), babak, buka };
})();
