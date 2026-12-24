/* Duel Keluarga: ibu atau bapa lawan anak, setiap orang pada telefon dan akaun sendiri. Laluan #/keluarga (ibu bapa mengajak) dan #/keluarga?kod=ABC123 (anak menerima).
   Bilik, soalan dan markah langsung dikendalikan oleh rduel.js (Battle Online). Di sini hanya pilihan anak, jemputan (BM.F.jemput) dan paparan menunggu.
   Soalan mengikut Tahun anak dan sama untuk kedua-duanya. Permainan bermula sendiri apabila anak masuk. */
(function () {
  const BM = window.BM, F = BM.F, L = (m, e) => window.L(m, e), M = () => window.MM, D = () => window.RDUEL, esc = (x) => M().esc(x), se = BM.sesi(), guest = !se || se.uid === BM.GUEST, SUB = window.BM_APPS.SUBJEK;
  const K = { cara: 'kuiz', anak: null, i: 0, s: '', n: 10, y: 0, ke: null, sampai: -1, qr: '', masuk: '', salah: '' }, murid = M().S.p;
  const ada = () => /^#\/keluarga/.test(location.hash), lukis = () => { if (ada()) M().render(); }, induk = () => !se || se.role === 'parent' || guest;
  const NAMA = { ibu: ['Ibu', 'Mum'], ayah: ['Ayah', 'Dad'], bapa: ['Bapa', 'Dad'] };
  const CARA = [['kuiz', 'Kuiz', 'Quiz', 'Soalan ikut Tahun anak', 'Questions at your child’s level'], ['piksel', 'Lumba Piksel', 'Pixel race', 'Nampak watak masing-masing', 'See each other’s character'], ['kancil', 'Lumba Kancil', 'Kancil race', 'Nampak watak masing-masing', 'See each other’s character']];
  let siap = 0; async function sedia() { if (siap) return; siap = 1; await null; if (!guest) { try { K.anak = await F.anak(); } catch (e) { K.anak = BM.kids(se.uid).map((k) => ({ nama: k.name, y: BM.year(k), ke: [{ kid: k.id }] })); }
      let d = {}; try { d = (await F.u().get()).data() || {}; } catch (e) { /* luar talian */ } const p = NAMA[d.ptype]; K.saya = p ? L(...p) : d.name || se.name || L('Ibu atau bapa', 'Parent'); }
    else { K.anak = []; K.saya = L('Ibu atau bapa', 'Parent'); }
    const k = BM.kid(), i = k ? K.anak.findIndex((x) => x.ke.some((t) => t.kid === k.id)) : -1; K.i = Math.max(0, i); K.y = k ? BM.year(k) : 4; lukis(); }

  const kodBox = (v = '') => `<form class="card" id="klJoin"><h3>${L('Ada kod?', 'Have a code?')}</h3><p class="fine">${L('Taip kod 6 huruf yang ada pada telefon ibu atau bapa.', 'Type the 6-letter code on your parent’s phone.')}</p><input name="kod" class="rdcode-in" maxlength="7" required autocapitalize="characters" autocomplete="off" spellcheck="false" placeholder="ABC123" aria-label="${L('Kod', 'Code')}" value="${esc(v)}"><button class="btn" type="submit">${L('Masuk', 'Join')}</button><div class="err" role="alert">${esc(K.salah)}</div></form>`;
  const tahunKini = () => (K.anak.length ? K.anak[K.i].y : K.y);
  function mulaan() {
    if (!K.anak) { sedia(); return M().tunggu(); } const y = tahunKini(), units = window.CURRICULUM[y].units; if (K.s && !units.some((u) => u.id === K.s)) K.s = '';
    return D().page(`<p class="lead">${L('Anda dan anak bermain serentak, <b>di telefon masing-masing</b>.', 'You and your child play at the same time, <b>each on your own phone</b>.')}</p>
      <form class="card" id="klNew">${K.anak.length ? `<fieldset class="kl-anak"><legend>${L('Lawan siapa?', 'Who do you want to play?')}</legend>${K.anak.map((a, i) => `<label class="${i === K.i ? 'on' : ''}"><input type="radio" name="i" value="${i}" ${i === K.i ? 'checked' : ''}><b>${esc(a.nama)}</b><small>${M().tahun(a.y)}</small></label>`).join('')}</fieldset>` : `<p class="fine">${guest ? L('Tanpa akaun, anak masuk dengan kod atau kod QR.', 'Without an account, your child joins with a code or QR code.') : L('Belum ada anak dalam akaun ini. Anak boleh masuk dengan kod atau kod QR.', 'No child in this account yet. Your child can join with a code or QR code.')}</p><label>${L('Tahun anak', 'Child’s year')}<select name="y">${M().tahunOpt(y)}</select></label>`}
        <fieldset class="kl-anak kl-cara"><legend>${L('Main apa?', 'Play what?')}</legend>${CARA.map(([k, a, b, c, d]) => `<label class="${k === K.cara ? 'on' : ''}"><input type="radio" name="cara" value="${k}" ${k === K.cara ? 'checked' : ''}><b>${L(a, b)}</b><small>${L(c, d)}</small></label>`).join('')}</fieldset>
        <div class="kl-dua" ${K.cara === 'kuiz' ? '' : 'hidden'}><label>${L('Subjek', 'Subject')}<select name="s"><option value="">${L('Semua subjek', 'All subjects')}</option>${units.map((u) => `<option value="${u.id}" ${u.id === K.s ? 'selected' : ''}>${esc(u.title)}</option>`).join('')}</select></label><label>${L('Bilangan soalan', 'Questions')}<select name="n">${[5, 10, 15].map((n) => `<option ${n === K.n ? 'selected' : ''}>${n}</option>`).join('')}</select></label></div>
        <button class="btn primary big" type="submit">${K.anak.length ? `${L('Ajak', 'Invite')} ${esc(K.anak[K.i].nama)}` : L('Buat kod', 'Make a code')}</button><div class="err" role="alert"></div></form>
      <details class="kl-kod" ${K.salah ? 'open' : ''}><summary>${L('Saya anak, dan ada kod', 'I am the child and I have a code')}</summary>${kodBox()}</details>`);
  }
  // jemputan juga diterima semasa anak menunggu di halaman ini
  let dengar = 0; const dengarSini = () => { if (dengar || guest) return; dengar = 1; const s = document.createElement('script'); s.src = '../js/jemputan.js'; document.head.append(s); };
  const anakSahaja = (v) => (dengarSini(), '') + D().page(`<div class="card"><h2>${L('Lawan ibu atau bapa', 'Play against your parent')}</h2><p>${L('Minta ibu atau bapa buka <b>Permainan</b>, kemudian tekan <b>Duel Keluarga</b> pada telefon mereka. Jemputan akan muncul di sini.', 'Ask your parent to open <b>Games</b> and press <b>Family Duel</b> on their phone. The invitation will show up here.')}</p></div>${kodBox(v)}`);

  /** Skrin ibu bapa sementara anak belum masuk. */
  function lobi(R) { const a = K.ke; if (!K.qr) buatQr(R.code);
    return `<div class="card rd-lobby"><h2>${a ? (K.sampai < 0 ? L('Menghantar jemputan…', 'Sending the invitation…') : L(`Menunggu ${esc(a.nama)}…`, `Waiting for ${esc(a.nama)}…`)) : L('Menunggu anak…', 'Waiting for your child…')}</h2>
      ${a && K.sampai ? `<p>${L(`Minta ${esc(a.nama)} buka BelajarMagik dan tekan <b>Jom!</b>. Permainan terus bermula.`, `Ask ${esc(a.nama)} to open BelajarMagik and press <b>Let’s go!</b>. The game starts right away.`)}</p>` : a ? `<p class="notice">${L('Jemputan tidak dapat dihantar. Gunakan kod di bawah.', 'The invitation could not be sent. Use the code below.')}</p>` : ''}
      <p class="fine">${a ? L('Jemputan tidak muncul? Imbas kod QR ini dengan telefon anak, atau taip kod di Permainan, Duel Keluarga.', 'No invitation? Scan this QR code with your child’s phone, or type the code in Games, Family Duel.') : L('Imbas kod QR ini dengan telefon anak, atau taip kod di Permainan, Duel Keluarga.', 'Scan this QR code with your child’s phone, or type the code in Games, Family Duel.')}</p>
      <div class="kl-qr">${K.qr && K.qr !== 'x' ? `<img src="${K.qr}" width="150" height="150" alt="${L('Kod QR untuk masuk', 'QR code to join')}">` : ''}<div class="codebig">${esc(R.code)}</div></div>
      <p class="fine">${M().tahun(R.d.t)} · ${R.d.u && SUB[R.d.u] ? esc(L(SUB[R.d.u][1], SUB[R.d.u][2])) : L('Semua subjek', 'All subjects')} · ${R.d.n} ${L('soalan', 'questions')}</p></div>`; }
  function buatQr(kod) { K.qr = 'x'; const mk = () => { try { const e = document.createElement('div'); new window.QRCode(e, { text: `${location.href.split('#')[0]}#/keluarga?kod=${kod}`, width: 300, height: 300, correctLevel: window.QRCode.CorrectLevel.M }); K.qr = e.querySelector('canvas').toDataURL(); lukis(); } catch (x) { /* kod masih ada */ } };
    if (window.QRCode) return mk(); const s = document.createElement('script'); s.src = '../lib/qrcode.min.js'; s.onload = mk; document.head.append(s); }
  const tarik = () => { const a = K.ke; if (!a || K.tarik) return; K.tarik = 1; if (!guest) F.jemput(a.ke, null); };

  async function masuk(kod) { K.salah = ''; try { M().S.p = murid; await D().sertai(kod, true); } catch (e) { K.salah = /permission/i.test(e.message || '') ? L('Akses ditolak. Cuba lagi nanti.', 'Access denied. Please try again later.') : e.message; } }
  function view(parts, q) {
    let R = D().bilik(); const kod = (q.get('kod') || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (R && !R.host && R.code !== kod && (kod || R.akhir)) { D().keluar(); R = null; } // jemputan baharu, atau kembali selepas tamat
    if (R && !R.host && R.akhir) dengarSini(); // ibu atau bapa boleh mengajak lagi
    if (R) { if (R.host && R.d && R.d.guest) tarik(); return D().view(parts, q); }
    if (kod && K.masuk !== kod) { K.masuk = kod; masuk(kod).then(lukis); return M().tunggu(); }
    if (kod) return D().page(`<div class="card"><h2>${L('Belum dapat masuk', 'Could not join')}</h2><p>${K.salah ? esc(K.salah) : L('Duel ini sudah tamat.', 'This duel has ended.')}</p><p class="fine">${L('Minta ibu atau bapa menghantar jemputan baharu.', 'Ask your parent to send a new invitation.')}</p><a class="btn primary" href="#/keluarga">${L('Duel Keluarga', 'Family Duel')}</a></div>`);
    return induk() ? mulaan() : anakSahaja('');
  }

  document.addEventListener('change', (e) => { const f = e.target.closest('#klNew'); if (!f) return; const d = Object.fromEntries(new FormData(f)); K.i = +d.i || 0; K.y = +d.y || K.y; K.s = d.s; K.n = +d.n; K.cara = d.cara; if (['i', 'y', 'cara'].includes(e.target.name)) { const nm = e.target.name, v = e.target.value; lukis(); const x = document.querySelector(`#klNew [name=${nm}]${nm !== 'y' ? `[value="${v}"]` : ''}`); if (x) x.focus(); } });
  document.addEventListener('submit', async (e) => { const f = e.target; if (!['klNew', 'klJoin'].includes(f.id)) return; e.preventDefault(); const b = f.querySelector('button'), er = f.querySelector('.err'); if (b.disabled) return; b.disabled = true; er.textContent = '';
    if (f.id === 'klJoin') { await masuk(new FormData(f).get('kod')); if (K.salah) { er.textContent = K.salah; b.disabled = false; K.salah = ''; return; } return lukis(); }
    const a = K.anak[K.i] || null, y = tahunKini();
    if (K.cara !== 'kuiz') { sessionStorage.setItem('bmk.ajak', JSON.stringify({ g: K.cara, dari: K.saya, a, at: Date.now() })); location.href = `index.html#/${K.cara}?ajak=1`; return; }
    try { M().S.p = null; window.SyncDuel.nama = K.saya; await M().sedia(y); Object.assign(K, { ke: a, sampai: -1, tarik: 0, qr: '' }); const kod = await D().buat({ t: y, u: K.s, n: K.n, auto: true }); lukis();
      if (a) { K.sampai = await F.jemput(a.ke, { kod, dari: K.saya, s: K.s, n: K.n, at: Date.now() }); lukis(); } } catch (x) { er.textContent = /permission/i.test(x.message || '') ? L('Akses ditolak. Cuba lagi nanti.', 'Access denied. Please try again later.') : x.message; b.disabled = false; } });
  addEventListener('hashchange', () => { if (!ada()) { tarik(); K.ke = null; M().S.p = murid; } }); addEventListener('pagehide', tarik);
  window.KELUARGA = { view, lobi };
})();
