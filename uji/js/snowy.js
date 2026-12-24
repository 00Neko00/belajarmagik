/* SNOWY: kucing Bengal salji BelajarMagik. Satu lukisan untuk seluruh laman, setiap app dan video.
   SNOWY.kepala(rasa) / SNOWY.badan(rasa) -> SVG penuh. rasa: 'hai' | 'gembira' | 'fikir' | 'kenyit' | 'galak'
   SNOWY.gKepala(o) / SNOWY.gBadan(o) -> isi <g> untuk video dan animasi: { rasa, kelip, mulut: 0–1, ekor: darjah, tangan: darjah | null, warna: kolar }
   Kepala berpusat di 0,0 (lebih kurang 120 lebar). Badan: tapak kaki di 0,0, tinggi lebih kurang 212. Gaya gerakan: css/snowy.css. */
(function () {
  const G = '#5b4640', BULU = '#fdf6ea', TERANG = '#fffdf8', TANDA = '#a57f63', GELAP = '#7a5a47', ISI = '#dcbfa2';
  let n = 0; const f = (x) => Math.round(x * 10) / 10;
  const defs = (u) => `<defs><radialGradient id="${u}b" cx=".5" cy=".3" r=".8"><stop offset="0" stop-color="${TERANG}"/><stop offset=".62" stop-color="${BULU}"/><stop offset="1" stop-color="#eed9bf"/></radialGradient><linearGradient id="${u}m" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2577cf"/><stop offset=".5" stop-color="#4db4f2"/><stop offset="1" stop-color="#b5efff"/></linearGradient><linearGradient id="${u}t" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b79274"/><stop offset=".55" stop-color="#f3e2cc"/><stop offset="1" stop-color="${BULU}"/></linearGradient></defs>`;
  /* roset: cincin coklat terputus dengan isi lebih muda, ciri kucing Bengal */
  const roset = (x, y, r, p = 0) => `<g transform="translate(${x} ${y}) rotate(${p}) scale(${r / 10})"><ellipse rx="8" ry="6.4" fill="${ISI}"/><path d="M-9 1C-10 -6 -4 -9 1 -8M5 -7C10 -4 10 1 8 4M4 7C-1 9 -6 8 -8 5" fill="none" stroke="${GELAP}" stroke-width="4" stroke-linecap="round"/></g>`;
  const garis = (d, w = 4, c = TANDA) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const cermin = (s) => s + `<g transform="scale(-1 1)">${s}</g>`;

  function mata(u, x, jenis) {
    if (jenis === 'tutup') return `<path d="M${x - 13} 5Q${x} -12 ${x + 13} 5" fill="none" stroke="${G}" stroke-width="5" stroke-linecap="round"/>`;
    if (jenis === 'kelip') return `<path d="M${x - 13} 3Q${x} 12 ${x + 13} 3" fill="none" stroke="${G}" stroke-width="4.5" stroke-linecap="round"/>`;
    const s = x < 0 ? -1 : 1, dy = jenis === 'atas' ? -4 : 0, dx = jenis === 'atas' ? 3 : 0;
    return `<ellipse cx="${x}" cy="2" rx="15" ry="17" fill="#fff"/><g class="sn-anak"><ellipse cx="${x + dx}" cy="${2.5 + dy * 0.4}" rx="13.6" ry="15.6" fill="url(#${u}m)"/><ellipse cx="${x + dx}" cy="${2 + dy}" rx="7.6" ry="10.4" fill="#1d2440"/><circle cx="${x + dx + 4.4}" cy="${-4.5 + dy * 0.6}" r="4.7" fill="#fff"/><circle cx="${x + dx - 4.6}" cy="${8 + dy * 0.4}" r="2.4" fill="#fff" opacity=".95"/></g><path d="M${x - 15 * s} 0C${x - 13 * s} -19 ${x + 10 * s} -20 ${x + 15 * s} -4L${x + 20 * s} -9" fill="none" stroke="${G}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M${x - 9 * s} 15.5Q${x} 21 ${x + 10 * s} 14" fill="none" stroke="${G}" stroke-width="1.8" stroke-linecap="round" opacity=".55"/>`;
  }
  const RASA = { hai: ['buka', 'buka', 0.35], gembira: ['tutup', 'tutup', 1], fikir: ['atas', 'atas', 0], kenyit: ['buka', 'tutup', 0.75], galak: ['buka', 'buka', 0.8] };
  function gKepala(o = {}) {
    const u = o.u || 'sn' + ++n, r = RASA[o.rasa] || RASA.hai, m = o.mulut === undefined ? r[2] : o.mulut, [a, b] = o.kelip ? ['kelip', 'kelip'] : r;
    const telinga = `<path d="M21 -42C27 -61 40 -76 49 -76C58 -75 64 -48 60 -20Z" fill="url(#${u}t)" stroke="${G}" stroke-width="3.4" stroke-linejoin="round"/><path d="M32 -42C36 -54 43 -63 48 -63C53 -61 55 -44 53 -30Z" fill="#f8b9b7"/><path d="M31 -39L38 -52L40 -42L46 -50L46 -36Z" fill="${TERANG}"/>`;
    const tanda = garis('M12 -29C13 -37 17 -43 20 -47', 5) + garis('M25 -26C29 -31 33 -35 37 -37', 4.4) + garis('M62 4C56 3 51 5 47 8', 4.6) + garis('M61 17C55 15 50 17 46 19', 4) + garis('M54 -21C51 -21 47 -19 45 -17', 3.6);
    return `${o.u ? '' : defs(u)}${cermin(`<g class="sn-telinga">${telinga}</g>`)}
<path d="M0 -51C35 -51 62 -31 65 0C66 11 63 21 57 29L61 36L50 37C38 48 20 53 0 53C-20 53 -38 48 -50 37L-61 36L-57 29C-63 21 -66 11 -65 0C-62 -31 -35 -51 0 -51Z" fill="url(#${u}b)" stroke="${G}" stroke-width="3.4" stroke-linejoin="round"/>
${garis('M0 -47V-33', 5)}${cermin(tanda)}<circle cx="-5.5" cy="-25" r="2.2" fill="${TANDA}"/><circle cx="5.5" cy="-25" r="2.2" fill="${TANDA}"/>
<ellipse cy="27" rx="27" ry="18" fill="${TERANG}"/><ellipse cx="-43" cy="23" rx="9.5" ry="6" fill="#ff9fa8" opacity=".5"/><ellipse cx="43" cy="23" rx="9.5" ry="6" fill="#ff9fa8" opacity=".5"/>
<g transform="translate(0 -1) scale(1.08)"><g class="sn-mata">${mata(u, -26, a)}${mata(u, 26, b)}</g></g>
${o.rasa === 'fikir' ? garis('M-39 -25Q-29 -31 -19 -26', 3.4, G) + garis('M18 -30Q29 -36 39 -29', 3.4, G) : ''}
${m > 0.08 ? `<path d="M${f(-6 - m * 5)} 27Q0 ${f(30 + m * 2)} ${f(6 + m * 5)} 27Q${f(5 + m * 4)} ${f(29 + m * 17)} 0 ${f(29 + m * 17)}Q${f(-5 - m * 4)} ${f(29 + m * 17)} ${f(-6 - m * 5)} 27Z" fill="#a5394e" stroke="${G}" stroke-width="2.6" stroke-linejoin="round"/>${m > 0.3 ? `<ellipse cy="${f(27 + m * 14)}" rx="${f(2 + m * 4)}" ry="${f(m * 4.5)}" fill="#ff93a0"/>` : ''}` : ''}
<path d="M0 20V25M-13 24Q-9 31 0 25Q9 31 13 24" fill="none" stroke="${G}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M-7 13Q0 10 7 13Q6 19 0 21.5Q-6 19 -7 13Z" fill="#f28a92" stroke="#a8545c" stroke-width="2" stroke-linejoin="round"/><ellipse cx="-2" cy="14.6" rx="2.2" ry="1.1" fill="#fff" opacity=".7"/>
${cermin(`<path d="M31 28Q52 24 76 25M31 33Q50 34 72 40" fill="none" stroke="${G}" stroke-width="1.8" stroke-linecap="round" opacity=".55"/><circle cx="17" cy="25" r="1.1" fill="${TANDA}"/><circle cx="20" cy="30" r="1.1" fill="${TANDA}"/>`)}`;
  }
  function gBadan(o = {}) {
    const u = 'sn' + ++n, ek = o.ekor || 0, w = o.warna || '#6246ea', tg = o.tangan === undefined ? { hai: -122, gembira: -132, kenyit: -122, galak: -128 }[o.rasa || 'hai'] ?? null : o.tangan;
    const EKOR = 'M44 -14C80 -6 100 -28 91 -54C86 -68 92 -78 102 -81';
    const kaki = `<path d="M8 2C8 -14 38 -14 38 2C38 5 34 6 23 6C12 6 8 5 8 2Z" fill="${TERANG}" stroke="${G}" stroke-width="3.2"/><path d="M18 5V-1M27 5V-1" stroke="${G}" stroke-width="2.2" stroke-linecap="round"/>`;
    const paha = `<path d="M22 -8C18 -34 34 -46 48 -42C66 -37 70 -14 62 -1C56 5 28 5 22 -8Z" fill="url(#${u}b)" stroke="${G}" stroke-width="3.4" stroke-linejoin="round"/>`, fikir = o.rasa === 'fikir' && tg === null;
    const lengan = (x, sudut, gerak, k = 1) => `<g transform="translate(${x} -68) rotate(${f(sudut)}) scale(${k})"><g${gerak ? ' class="sn-tangan"' : ''}><path d="M-10 -3C-12 15 -12 30 -11 40C-10 52 11 52 12 40C12 30 12 15 10 -3C8 -12 -8 -12 -10 -3Z" fill="url(#${u}b)" stroke="${G}" stroke-width="3.2" stroke-linejoin="round"/><path d="M-7 13Q0 17 8 13M-8 23Q0 27 9 23" fill="none" stroke="${TANDA}" stroke-width="4" stroke-linecap="round"/>${gerak ? '<ellipse cx="0.5" cy="42" rx="4.6" ry="3.6" fill="#f8a5a8"/><circle cx="-6" cy="36" r="2.1" fill="#f8a5a8"/><circle cx="0.5" cy="34" r="2.1" fill="#f8a5a8"/><circle cx="7" cy="36" r="2.1" fill="#f8a5a8"/>' : `<path d="M-3 48V43M4 48V43" stroke="${G}" stroke-width="2" stroke-linecap="round"/>`}</g></g>`;
    return `${defs(u)}<ellipse cy="5" rx="58" ry="7" fill="#24304f" opacity=".14"/><g class="sn-nafas">
<g transform="rotate(${f(ek)} 34 -14)"><g class="sn-ekor"><path d="${EKOR}" fill="none" stroke="${G}" stroke-width="25" stroke-linecap="round"/><path d="${EKOR}" fill="none" stroke="${BULU}" stroke-width="18.6" stroke-linecap="round"/><path d="M81 -34L97 -25M82 -53L100 -56" stroke="${TANDA}" stroke-width="6.5" fill="none"/><path d="M92.5 -72Q95.5 -78 102 -81" stroke="${GELAP}" stroke-width="18.6" fill="none" stroke-linecap="round"/></g></g>
<path d="M-31 -84C-49 -56 -52 -24 -45 -6C-42 3 42 3 45 -6C52 -24 49 -56 31 -84Z" fill="url(#${u}b)" stroke="${G}" stroke-width="3.4" stroke-linejoin="round"/>
<path d="M-17 -78C-23 -52 -20 -30 0 -27C20 -30 23 -52 17 -78Z" fill="${TERANG}"/>
${cermin(paha)}${roset(-46, -27, 8.2, 20)}${roset(-37, -11, 6.4, 100)}${roset(-55, -11, 5.6, -20)}${roset(-28, -26, 5, 60)}${roset(47, -27, 8.2, -30)}${roset(37, -12, 6.4, 10)}${roset(55, -11, 5.6, 80)}${roset(29, -27, 5, 140)}${roset(33, -50, 5.6, 30)}
${cermin(kaki)}${lengan(-29, 7)}${tg === null && !fikir ? lengan(29, -7) : ''}
<path d="M-32 -83Q0 -62 32 -83L30 -71Q0 -50 -30 -71Z" fill="${w}" stroke="${G}" stroke-width="3" stroke-linejoin="round"/><path d="M0 -63l3.7 7.4 8.2 1.2-5.9 5.8 1.4 8.1-7.4-3.9-7.4 3.9 1.4-8.1-5.9-5.8 8.2-1.2Z" fill="#ffd84d" stroke="${G}" stroke-width="2.4" stroke-linejoin="round"/>
<g transform="translate(0 -127)"><g class="sn-kepala">${gKepala({ ...o, u })}</g></g>${tg === null ? '' : lengan(38, tg, 1)}${fikir ? lengan(40, 118, 0, 0.8) : ''}</g>`;
  }
  const bungkus = (vb, isi, kelas, nama) => `<svg class="snowy ${kelas}" viewBox="${vb}" ${nama ? `role="img" aria-label="${nama}"` : 'aria-hidden="true" focusable="false"'}>${isi}</svg>`;
  window.SNOWY = { gKepala, gBadan, kepala: (rasa, nama) => bungkus('-80 -82 160 140', gKepala({ rasa }), 'sn-h', nama), badan: (rasa, nama) => bungkus('-88 -210 206 224', gBadan({ rasa }), 'sn-b', nama) };
})();
