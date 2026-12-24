/* VIDEO MOMO: video mengajar bagi setiap topik (Sains, Sejarah, Reka Bentuk). Dilukis dengan kod, jadi tiada fail video dan boleh ditonton tanpa Internet.
   <script src="js/video.js"></script> selepas engine.js, data, anim.js, aneka.js dan suara.js, sebelum app.js. Gaya: css/video.css.
   VIDEO.html(tahun, topik) -> kad video untuk halaman topik ('' jika topik itu tiada isi).
   Babak dibina daripada isi app yang sama: tajuk, kad Momo (MOMO_ISI), animasi topik (ANIM), rajah (V), isi penting, urutan atau garis masa, satu soalan daripada bank, penutup.
   Satu babak = { say: ayat, full: penuh skrin?, sec: masa paling singkat, d(p, T) -> isi SVG 640 × 360 } atau { say, mount(svg) -> d(p, T) }. */
(function () {
  const LG = () => (window.LANG && window.LANG() === 'en' ? 'en' : 'ms'), L = (a, b) => (LG() === 'en' ? b : a);
  const tx = (s) => (window.ENGINE && window.ENGINE.tx ? window.ENGINE.tx(s) : String(s).split('|')[0]);
  const still = matchMedia('(prefers-reduced-motion: reduce)'), INK = '#24304f';
  const f1 = (n) => Math.round(n * 10) / 10, cl = (x) => Math.max(0, Math.min(1, x)), ez = (x) => { x = cl(x); return x * x * (3 - 2 * x); }, sg = (p, a, b) => ez((p - a) / (b - a));
  const pop = (q) => (q <= 0 ? 0 : q >= 1 ? 1 : 1 + 2.2 * Math.pow(q - 1, 3) + 1.2 * Math.pow(q - 1, 2)); // melantun sedikit
  const esc = (s) => String(s).replace(/&(?!#?\w+;)/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const plain = (h) => { const d = document.createElement('i'); d.innerHTML = String(h).replace(/<br\s*\/?>/g, ' '); return d.textContent.replace(/\s+/g, ' ').trim(); };
  const lebar = (s, z) => [...s].reduce((w, c) => w + (c.codePointAt(0) > 0x2190 ? 1.15 : /[A-Z]/.test(c) ? 0.74 : /[il.,'’ ]/.test(c) ? 0.32 : 0.6), 0) * z;
  const balut = (s, w, z) => { const out = ['']; String(s).split(' ').forEach((k) => { const u = out[out.length - 1], v = u ? u + ' ' + k : k; if (u && lebar(v, z) > w) out.push(k); else out[out.length - 1] = v; }); return out; };
  /** teks berbalut, dikecilkan sehingga muat; y = tengah blok */
  const teks = (x, y, s, w, h, z, o = {}) => { let l; for (; z > 11; z -= 1) { l = balut(s, w, z); if (l.length * z * 1.22 <= h && l.every((k) => lebar(k, z) <= w)) break; } const y0 = y - (l.length - 1) * z * 0.61 + z * 0.35; return l.map((k, i) => `<text x="${f1(x)}" y="${f1(y0 + i * z * 1.22)}" text-anchor="${o.a || 'middle'}" font-size="${z}" font-weight="${o.b || 800}" fill="${o.f || INK}">${esc(k)}</text>`).join(''); };
  const emo = (x, y, e, z, o = 1) => `<text x="${f1(x)}" y="${f1(y)}" font-size="${f1(z)}" text-anchor="middle" dominant-baseline="central" opacity="${cl(o).toFixed(2)}">${esc(e)}</text>`;
  const kotak = (x, y, w, h, f, s = INK, sw = 3, r = 16) => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="${r}" fill="${f}" stroke="${s}" stroke-width="${sw}"/>`;
  const skala = (x, y, k, s) => (k <= 0.01 ? '' : `<g transform="translate(${f1(x)} ${f1(y)}) scale(${k.toFixed(3)})">${s}</g>`);

  // ---------- Momo ----------
  /** kepala Momo berpusat di 0,0, lebih kurang 100 lebar */
  function kepala(T, cakap) {
    const kelip = !still.matches && T % 3.4 > 3.25, m = cakap && !still.matches ? Math.abs(Math.sin(T * 11) * Math.sin(T * 4.3 + 1)) : 0.15;
    const mata = (x) => (kelip ? `<path d="M${x - 9} -2q9 7 18 0" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>` : `<ellipse cx="${x}" cy="-3" rx="9" ry="11" fill="${INK}"/><circle cx="${x + 3}" cy="-7" r="3.4" fill="#fff"/><circle cx="${x - 3}" cy="2" r="1.6" fill="#fff"/>`);
    return `<path d="M-44 -14L-42 -54Q-40 -60 -34 -56L-10 -40Z" fill="#f6a13c" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/><path d="M44 -14L42 -54Q40 -60 34 -56L10 -40Z" fill="#f6a13c" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/><path d="M-37 -28L-36 -46L-22 -38Z" fill="#ffc9c0"/><path d="M37 -28L36 -46L22 -38Z" fill="#ffc9c0"/>
      <ellipse cy="2" rx="50" ry="42" fill="#f6a13c" stroke="${INK}" stroke-width="3.5"/><path d="M-8 -39Q-6 -28 -9 -22M0 -40V-24M8 -39Q6 -28 9 -22" stroke="#d97b1c" stroke-width="4.5" fill="none" stroke-linecap="round"/><ellipse cy="19" rx="25" ry="18" fill="#fff4e3"/>${mata(-21)}${mata(21)}
      <circle cx="-34" cy="14" r="6.5" fill="#ff9d8a" opacity=".7"/><circle cx="34" cy="14" r="6.5" fill="#ff9d8a" opacity=".7"/><path d="M-5 8h10l-5 6Z" fill="#e0556a"/><ellipse cy="${f1(22 + m * 3)}" rx="${f1(7 + m * 2)}" ry="${f1(1.5 + m * 8)}" fill="#8f2b3b" stroke="${INK}" stroke-width="2.5"/>
      <path d="M-30 16L-58 11M-30 21L-57 24M30 16L58 11M30 21L57 24" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>`;
  }
  /** Momo penuh, kaki di x,y */
  function momo(x, y, k, T, cakap, warna, lambai) {
    const q = still.matches ? 0 : Math.sin(T * 2.2) * 2, ekor = still.matches ? 0 : Math.sin(T * 1.7) * 12, a = lambai && !still.matches ? -118 + Math.sin(T * 7) * 16 : lambai ? -118 : -32 + q * 2;
    return `<g transform="translate(${x} ${y}) scale(${k})"><ellipse cy="2" rx="52" ry="8" fill="#24304f" opacity=".15"/><path d="M30 -16Q${f1(76 + ekor)} -20 ${f1(64 + ekor)} -66" fill="none" stroke="${INK}" stroke-width="18" stroke-linecap="round"/><path d="M30 -16Q${f1(76 + ekor)} -20 ${f1(64 + ekor)} -66" fill="none" stroke="#f6a13c" stroke-width="11.5" stroke-linecap="round"/>
      <path d="M-36 0Q-44 -76 0 -80Q44 -76 36 0Z" fill="#f6a13c" stroke="${INK}" stroke-width="3.5"/><path d="M-19 0Q-24 -52 0 -54Q24 -52 19 0Z" fill="#fff4e3"/><ellipse cx="-20" cy="-3" rx="15" ry="8" fill="#fff4e3" stroke="${INK}" stroke-width="3"/><ellipse cx="20" cy="-3" rx="15" ry="8" fill="#fff4e3" stroke="${INK}" stroke-width="3"/>
      <g transform="translate(29 -56) rotate(${f1(a)})"><rect x="-8" y="-4" width="16" height="42" rx="8" fill="#f6a13c" stroke="${INK}" stroke-width="3.5"/><circle cy="34" r="6.5" fill="#fff4e3"/></g><g transform="translate(-29 -56) rotate(${f1(14 - q)})"><rect x="-8" y="-4" width="16" height="38" rx="8" fill="#f6a13c" stroke="${INK}" stroke-width="3.5"/></g>
      <path d="M-33 -74Q0 -56 33 -74L30 -62Q0 -44 -30 -62Z" fill="${warna}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><g transform="translate(0 ${f1(-112 + q)})">${kepala(T, cakap)}</g></g>`;
  }

  // ---------- latar ----------
  const latar = (c, T) => `<rect width="640" height="360" fill="#fff7e6"/><rect width="640" height="360" fill="${c}" opacity=".16"/>${[[60, 44], [250, 26], [604, 40], [30, 170], [618, 200]].map(([x, y], i) => `<circle cx="${x}" cy="${f1(y + (still.matches ? 0 : Math.sin(T * 0.8 + i) * 5))}" r="${7 + (i % 3) * 4}" fill="${c}" opacity=".22"/>`).join('')}<rect y="306" width="640" height="54" fill="${c}" opacity=".4"/><path d="M0 306H640" stroke="${INK}" stroke-width="3" opacity=".5"/>`;
  const PX = 204, PY = 26, PW = 412, PH = 264, CX = PX + PW / 2, CY = PY + PH / 2; // papan
  const pentas = (S, p, T, isi, o = {}) => latar(S.c, T) + kotak(PX + 5, PY + 6, PW, PH, 'rgba(36,48,79,.16)', 'none', 0) + kotak(PX, PY, PW, PH, o.f || '#fff') + isi + momo(102, 326, 1.12, T, S.cakap, S.c, o.lambai);
  const penuh = (S, vb, isi) => { const [, , w, h] = vb.split(/[\s,]+/).map(Number), k = Math.min(628 / w, 348 / h); return `<rect width="640" height="360" fill="#fff"/><rect width="640" height="360" fill="${S.c}" opacity=".1"/><svg x="${f1(320 - (w * k) / 2)}" y="${f1(180 - (h * k) / 2)}" width="${f1(w * k)}" height="${f1(h * k)}" viewBox="${vb}">${isi}</svg>`; };

  // ---------- jenis babak ----------
  const gambarMomo = (S, say, pic, lambai) => {
    const besar = /^=/.test(pic || ''), l = besar ? [] : String(pic || '').split(' ; ').filter(Boolean), kunci = (say.match(/<b>.*?<\/b>/g) || []).map(plain).filter((k) => lebar(k, 20) < 370 && !/^momo$/i.test(k)).slice(0, 4);
    const besarT = besar ? plain(tx(pic.slice(1))) : '';
    return { say, d: (p, T) => {
      const n = l.length, z = Math.min(92, 350 / Math.max(1, n + 0.2)), ada = kunci.length, y = ada ? CY - 34 : CY; let o = '';
      if (besar) o += skala(CX, y, pop(sg(p, 0.05, 0.3)), teks(0, 0, besarT, 370, 130, 44));
      l.forEach((e, i) => { const x = CX + (i - (n - 1) / 2) * (z * 1.12), a = 0.04 + (i * 0.45) / n; o += skala(x, y + (still.matches ? 0 : Math.sin(T * 2 + i * 1.3) * 4), pop(sg(p, a, a + 0.16)), emo(0, 0, e, [...e].length > 4 && !/\u200d/.test(e) ? z * 0.5 : z)); });
      if (ada) { // kata kunci
        const W = kunci.map((k) => lebar(k, 20) + 30), baris = [[]]; let w = 0; W.forEach((x, i) => { if (w + x > 390 && baris[baris.length - 1].length) { baris.push([]); w = 0; } baris[baris.length - 1].push(i); w += x + 10; });
        baris.slice(0, 2).forEach((b, r) => { const t = b.reduce((a, i) => a + W[i] + 10, -10); let x = CX - t / 2; b.forEach((i) => { const a = 0.3 + i * 0.12, cx = x + W[i] / 2; o += skala(cx, PY + PH - (baris.length > 1 ? 74 : 48) + r * 46, pop(sg(p, a, a + 0.14)), kotak(-W[i] / 2, -19, W[i], 38, S.c, INK, 2.5, 19) + `<rect x="${f1(-W[i] / 2 + 4)}" y="-15" width="${f1(W[i] - 8)}" height="30" rx="15" fill="#fff" opacity=".86"/>` + teks(0, 0, kunci[i], W[i], 30, 20)); x += W[i] + 10; }); });
      }
      return pentas(S, p, T, o, { lambai });
    } };
  };
  const isiPenting = (S, say, i, n) => ({ say, d: (p, T) => { // kad isi penting: ayat muncul baris demi baris
    const s = plain(say), tebal = []; say.split(/(<b>.*?<\/b>)/).forEach((g) => { const b = /^<b>/.test(g), x = plain(g); if (x) x.split(' ').forEach((w) => { if (b || /[\p{L}\d]/u.test(w)) tebal.push([w, b]); }); }); let z = 27, l, at = 0; for (; z > 15; z -= 1) { l = balut(s, 336, z); if (l.length * z * 1.4 < 190) break; }
    const y0 = CY + 20 - ((l.length - 1) * z * 1.4) / 2;
    const merah = l.map((k) => k.split(' ').map((w) => { const c = (y) => y.replace(/[^\p{L}\d]/gu, ''), t = c(w); if (!t) return false; for (let j = at; j < tebal.length; j++) if (c(tebal[j][0]) === t) { at = j + 1; return tebal[j][1]; } return false; }));
    const o = `<g transform="translate(${PX} ${PY})">${kotak(14, 12, 150, 32, S.c, INK, 2.5, 16)}<rect x="18" y="16" width="142" height="24" rx="12" fill="#fff" opacity=".86"/>${teks(89, 28, `${L('Isi penting', 'Key point')} ${i}/${n}`, 136, 22, 16)}</g>` + l.map((k, r) => { const a = sg(p, 0.03 + r * 0.08, 0.16 + r * 0.08); return `<text x="${f1(PX + 32 - (1 - a) * 18)}" y="${f1(y0 + r * z * 1.4 + z * 0.35)}" font-size="${z}" font-weight="700" fill="${INK}" opacity="${a.toFixed(2)}">${k.split(' ').map((w, m) => (merah[r][m] ? `<tspan font-weight="900" fill="#b4320f">${esc(w)}</tspan>` : esc(w))).join(' ')}</text>`; }).join('');
    return pentas(S, p, T, o, { f: '#fffdf5' });
  } });
  const urutan = (S, tajuk, seq, i, kitar) => ({ say: `${i ? '' : `<b>${tajuk}</b>. `}${i + 1}. ${seq[i]}${kitar && i === seq.length - 1 ? L('. Kemudian ia bermula semula.', '. Then it starts again.') : ''}`, sec: 3.2, d: (p, T) => {
    const n = seq.length, h = Math.min(44, 204 / n), y0 = PY + 50 + (204 - h * n) / 2;
    return pentas(S, p, T, teks(CX, PY + 26, tajuk, 380, 34, 19, { f: '#b4320f', b: 900 }) + seq.map((s, j) => { if (j > i) return ''; const q = j < i ? 1 : sg(p, 0.02, 0.22), y = y0 + j * h; return `<g opacity="${q.toFixed(2)}" transform="translate(${f1((1 - q) * 30)} 0)">${kotak(PX + 22, y + 2, 368, h - 5, j === i ? '#fff3cf' : '#f4f7fb', j === i ? INK : '#c4cede', j === i ? 2.5 : 1.5, 10)}<circle cx="${PX + 42}" cy="${f1(y + h / 2 - 0.5)}" r="${f1(h * 0.31)}" fill="${INK}"/>${teks(PX + 42, y + h / 2 - 0.5, String(j + 1), 30, 20, 13, { f: '#fff' })}${teks(PX + 62, y + h / 2 - 0.5, s, 316, h - 7, 17, { a: 'start' })}</g>`; }).join('') + (kitar && i === n - 1 ? emo(PX + PW - 26, PY + 26, '🔄', 24, sg(p, 0.4, 0.6)) : ''));
  } });
  const garisMasa = (S, tl, i) => ({ say: `<b>${tl[i][0]}</b>: ${tl[i][1]}`, sec: 4, d: (p, T) => {
    const n = tl.length, X = (j) => PX + 40 + (n > 1 ? (j * (PW - 80)) / (n - 1) : (PW - 80) / 2), y = PY + 206, q = sg(p, 0.02, 0.3), x = i ? X(i - 1) + (X(i) - X(i - 1)) * q : X(0), kad = sg(p, 0.2, 0.42);
    return pentas(S, p, T, `<path d="M${PX + 24} ${y}H${PX + PW - 24}" stroke="#d5dce8" stroke-width="8" stroke-linecap="round"/><path d="M${PX + 24} ${y}H${f1(x)}" stroke="${S.c}" stroke-width="8" stroke-linecap="round"/>` + tl.map((e, j) => `<circle cx="${f1(X(j))}" cy="${y}" r="${j === i ? 13 : 9}" fill="${j < i || (j === i && q > 0.9) ? INK : '#fff'}" stroke="${INK}" stroke-width="3"/>${(n < 6 || j === i) ? teks(X(j), y + 32, String(e[0]), Math.max(62, (PW - 60) / Math.max(1, n < 6 ? n : 3)), 34, j === i ? 16 : 13, { b: j === i ? 900 : 700 }) : ''}`).join('')
      + skala(CX, PY + 96, 0.85 + 0.15 * kad, `<g opacity="${kad.toFixed(2)}">${teks(0, -48, String(tl[i][0]), 360, 44, 38, { f: '#b4320f', b: 900 })}${teks(0, 26, plain(tl[i][1]), 366, 96, 23)}</g>`));
  } });
  const rajah = (S, svg, say) => { const vb = (/viewBox="([^"]+)"/.exec(svg) || [])[1]; if (!vb || /NaN/.test(svg)) return null; const isi = svg.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
    return { say, full: true, sec: 7, d: (p) => penuh(S, vb, `<g opacity="${sg(p, 0, 0.12).toFixed(2)}">${isi}</g>`) }; };
  function soalan(S, u) {
    if (!window.ANEKA || !ANEKA.bank) return []; const b = ANEKA.bank(u); let q = null;
    for (let i = 0; i < 40 && !q; i++) { const x = b[Math.floor(Math.random() * b.length)], y = x && x.make(); if (y && y.choices && y.choices.length > 2 && y.choices.length < 5 && !/<svg|<img|<table/.test(y.q + y.choices.join('')) && plain(y.q).length < 130 && y.choices.every((c) => plain(c).length < 60) && y.choices.includes(y.answer)) q = y; }
    if (!q) return []; const s = plain(q.q), C = q.choices.map(plain), a = q.choices.indexOf(q.answer), sebab = (q.steps || []).map(plain).filter((x) => !/→|: \d{4}\.?$/.test(x) && !/^(Kata kunci|Key words?|Clue|Petunjuk|Jawapan|Answer)/i.test(x)).join(' ');
    const lukis = (p, T, jwb) => { const h = Math.min(42, 164 / C.length); return pentas(S, p, T, teks(CX, PY + 46, s, 380, 72, 21) + C.map((c, j) => { const y = PY + 90 + j * h, ok = jwb && j === a, r = sg(p, 0.1 + j * 0.06, 0.22 + j * 0.06); return `<g opacity="${(jwb ? (ok ? 1 : 0.4) : r).toFixed(2)}">${kotak(PX + 28, y, 356, h - 7, ok ? '#c9f2df' : '#f4f7fb', ok ? '#168a5c' : '#b9c4d6', ok ? 4 : 2, 11)}${teks(PX + 48, y + h / 2 - 3.5, 'ABCD'[j], 24, 24, 16, { b: 900 })}${teks(PX + 70, y + h / 2 - 3.5, c, 286, h - 9, 18, { a: 'start' })}${ok ? emo(PX + 366, y + h / 2 - 3.5, '✅', 20, sg(p, 0.05, 0.2)) : ''}</g>`; }).join('') + (jwb ? '' : `<path d="M${PX + 24} ${PY + PH - 10}H${f1(PX + 24 + (PW - 48) * (1 - p))}" stroke="${S.c}" stroke-width="6" stroke-linecap="round"/>`)); };
    return [{ say: `${L('Berhenti dan fikir!', 'Stop and think!')} ${s}`, sec: 9, d: (p, T) => lukis(p, T, false) }, { say: `${L('Jawapannya', 'The answer is')} <b>${esc(C[a])}</b>. ${esc(sebab)}`, sec: 5, d: (p, T) => lukis(p, T, true) }];
  }
  function sejarahPoin(n) { // ayat dan jadual nota Sejarah yang ada kata tebal
    const mk = (l) => l.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\*(.+?)\*/g, '$1'), L1 = [], L2 = []; let dulu = '';
    String(n).split('\n').forEach((l) => { if (/^\|/.test(l)) { const c = l.split('|').slice(1, -1).map((x) => x.trim()); if (/^\|/.test(dulu) && c.length === 2) L2.push(`<b>${c[0].replace(/\*/g, '')}</b>: ${mk(c[1]).replace(/<\/?b>/g, '')}`); } else if (/^(- )?[^#>!|{\[-].*\*\*/.test(l)) L1.push(mk(l.replace(/^[-*~] /, ''))); dulu = l; });
    const ok = (l) => { const k = plain(l); return k.length > 16 && k.length < 200 && !/^((\S+ ){0,2}(ini|itu)\b|(Ia|Mereka|Beliau|Baginda|Kerana|This|These|That|It|They|He|She)\b)/.test(k); }, a = L1.filter(ok).slice(0, 5); return a.concat(L2.filter(ok).slice(0, 6 - a.length));
  }

  function babak(t, id) {
    const C = window.CURRICULUM[t], u = C && C.units.find((x) => x.id === id), M = ((window.MOMO_ISI || {})[t] || {})[id]; if (!u || !M) return null;
    const S = { c: u.color || '#ffb648', cakap: false, u, t, id, title: plain(u.title) }, r = u.raw, D = u.data, B = [];
    B.push({ say: `${L('Topik hari ini', 'Today’s topic')}: <b>${u.title}</b>.`, sec: 3, d: (p, T) => pentas(S, p, T, skala(CX, CY - 44, pop(sg(p, 0, 0.35)), emo(0, 0, plain(u.icon), 104)) + `<g opacity="${sg(p, 0.15, 0.4).toFixed(2)}">${teks(CX, CY + 66, S.title, 370, 92, 34, { b: 900 })}</g>`, { lambai: true }) });
    M.forEach(([a, b], i) => B.push(gambarMomo(S, tx(a), tx(b || ''), i === 0)));
    // animasi topik
    const A = window.ANIM;
    if (A && A.forUnit) A.forUnit(+t, id).slice(0, 2).forEach((k) => { const a = A.list[k]; a.s.forEach((s, i) => B.push({ say: tx(s), full: true, sec: 5, d: (p, T) => penuh(S, `0 0 360 ${a.h}`, a.d(i, p, T)) })); });
    else if (A && A.lukis) A.list(+t, id).slice(0, 1).forEach((a) => a.s.forEach((s, i) => B.push({ say: A.capt ? A.capt(a, i) : s.c, full: true, sec: 5, mount: (g) => { const f = A.lukis(g, a); return (p, T) => f(i, p, T); } })));
    // rajah dan isi penting
    if (r) {
      (r.v || []).slice(0, 3).forEach((k) => { let h = ''; try { h = window.V[k](); } catch (e) { return; } const x = /^\s*<svg/.test(h) && rajah(S, h, L('Perhatikan rajah ini. Sebut nama setiap bahagian yang kamu nampak.', 'Look at this picture. Name each part that you see.')); if (x) B.push(x); });
      const P = (r.p || []).map(tx); P.forEach((s, i) => B.push(isiPenting(S, s, i + 1, P.length)));
      const O = (r.O || []).find((o) => o.seq.length < 9); if (O) { const q = O.seq.map((x) => plain(tx(x))); q.forEach((_, i) => B.push(urutan(S, plain(tx(O.h)), q, i, O.cyc))); }
    } else if (D) {
      const P = sejarahPoin(D.n); P.forEach((s, i) => B.push(isiPenting(S, s, i + 1, P.length)));
      const tl = (D.tl || []).slice(0, 8); if (tl.length > 1) tl.forEach((_, i) => B.push(garisMasa(S, tl, i)));
    }
    B.push(...soalan(S, u));
    B.push({ say: L('Syabas! Sekarang giliran kamu. Cuba latihan topik ini.', 'Well done! Now it is your turn. Try the practice for this topic.'), sec: 4, akhir: true, d: (p, T) => pentas(S, p, T, ['⭐', '⭐', '⭐'].map((e, i) => skala(CX + (i - 1) * 104, CY - 40 - (i === 1 ? 16 : 0), pop(sg(p, 0.05 + i * 0.12, 0.25 + i * 0.12)), emo(0, 0, e, 80))).join('') + teks(CX, CY + 66, L('Syabas!', 'Well done!'), 370, 60, 44, { b: 900, f: '#b4320f' }), { lambai: true }) });
    S.B = B; return S;
  }

  // ---------- pemain ----------
  let kini = null, no = 0; const simpan = (k, v) => { try { if (v !== undefined) localStorage.setItem('vm-' + k, v); return localStorage.getItem('vm-' + k); } catch (e) { return null; } };
  const masa = (b) => Math.max(b.sec || 3.6, plain(b.say).split(' ').length * 0.42 + 1);
  const adaSuara = () => !!(window.SUARA && SUARA.sumber && SUARA.sumber());
  function html(t, id) {
    const S = babak(t, id); if (!S) return ''; const n = 'vm' + ++no, m = Math.max(1, Math.round(S.B.reduce((a, b) => a + masa(b), 0) / 60)); S.cakap = false;
    daftar.set(n, { t, id });
    return `<section class="vm" data-vm="${n}" aria-label="${L('Video Momo', 'Momo video')}"><div class="vm-t">🎬 ${L('Tonton video Momo', 'Watch the Momo video')} <small>${L(`kira-kira ${m} minit`, `about ${m} min`)}</small></div>
      <div class="vm-s"><svg viewBox="0 0 640 360" role="img" aria-label="${esc(S.title)}">${S.B[0].d(1, 0.4)}</svg><button type="button" class="vm-big" data-vx="play" aria-label="${L('Mainkan video', 'Play the video')}">▶</button></div>
      <div class="vm-k" hidden><div class="vm-c"><svg class="vm-m" viewBox="-62 -62 124 110" aria-hidden="true"></svg><p aria-live="off"></p></div>
      <input type="range" class="vm-r" min="0" max="${S.B.length - 1}" value="0" step="1" aria-label="${L('Babak video', 'Video scene')}">
      <div class="vm-b"><button type="button" data-vx="prev" aria-label="${L('Babak sebelum', 'Previous scene')}">⏮</button><button type="button" class="pl" data-vx="play"></button><button type="button" data-vx="next" aria-label="${L('Babak seterusnya', 'Next scene')}">⏭</button><button type="button" data-vx="slow" aria-pressed="false">🐢 ${L('Perlahan', 'Slow')}</button><button type="button" data-vx="say"></button><button type="button" data-vx="full" aria-label="${L('Skrin penuh', 'Full screen')}">⛶</button></div>
      <p class="vm-n fine" hidden></p><a class="btn primary vm-go" href="#/latihan/${t}/${id}" hidden>✏️ ${L('Cuba latihan', 'Try the practice')}</a></div></section>`;
  }
  const daftar = new Map();
  function buka(el) {
    if (el._v) return el._v; const d = daftar.get(el.dataset.vm), S = babak(d.t, d.id), $ = (q) => el.querySelector(q), svg = $('.vm-s svg');
    const V = el._v = { el, S, i: 0, p: 0, T: 0, on: false, slow: false, suara: simpan('suara') !== '0', bacaan: 0, baca: false, raf: 0, last: 0, lukis: null };
    $('.vm-k').hidden = false; $('.vm-r').max = S.B.length - 1; if (!document.fullscreenEnabled) $('[data-vx=full]').hidden = true;
    const draw = () => { const b = S.B[V.i], p = still.matches ? 1 : V.p; S.cakap = V.on && (V.baca || (!V.suara || !adaSuara()) && V.p < 0.8); if (b.mount) { if (V.lukis !== b) { V.lukis = b; svg.innerHTML = ''; V.f = b.mount(svg); } V.f(p, V.T); } else { V.lukis = null; svg.innerHTML = b.d(p, V.T); } const m = $('.vm-m'); if (b.full) m.innerHTML = kepala(V.T, S.cakap); };
    const senyap = () => { V.bacaan++; if (V.baca) { V.baca = false; SUARA.berhenti(); } };
    const sebut = () => { senyap(); if (!V.on || !V.suara || !adaSuara()) return; const n = ++V.bacaan, l = LG(); V.baca = true; V.had = performance.now() + 40000; Promise.resolve(SUARA.baca(SUARA.kemas(plain(S.B[V.i].say), l), { l, rate: V.slow ? 0.7 : undefined })).then(() => { if (n === V.bacaan) V.baca = false; }); };
    const ui = () => { const b = S.B[V.i]; $('.vm-b .pl').textContent = V.on ? `⏸ ${L('Jeda', 'Pause')}` : `▶ ${L('Main', 'Play')}`; $('.vm-big').hidden = true; $('[data-vx=slow]').setAttribute('aria-pressed', V.slow); const s = $('[data-vx=say]'), a = adaSuara(); s.hidden = !a; s.textContent = V.suara ? `🔊 ${L('Suara', 'Voice')}` : `🔇 ${L('Suara', 'Voice')}`; s.setAttribute('aria-pressed', V.suara); const n = $('.vm-n'); n.hidden = a; if (!a) n.textContent = L('Peranti ini belum ada suara, jadi baca sari kata di atas. Dalam Microsoft Edge pada komputer, Momo boleh bercakap.', 'This device has no voice yet, so read the captions above. In Microsoft Edge on a computer, Momo can speak.'); $('.vm-m').style.display = b.full ? '' : 'none'; $('.vm-go').hidden = !b.akhir; document.body.classList.toggle('vm-on', !!kini); };
    const pergi = (i) => { V.i = Math.max(0, Math.min(S.B.length - 1, i)); V.p = 0; const b = S.B[V.i], r = $('.vm-r'); $('.vm-c p').innerHTML = b.say; r.value = V.i; r.setAttribute('aria-valuetext', `${V.i + 1} / ${S.B.length}`); r.style.setProperty('--k', `${(V.i / (S.B.length - 1)) * 100}%`); if (!V.on) V.p = 0.9; draw(); sebut(); ui(); };
    const henti = () => { V.on = false; cancelAnimationFrame(V.raf); senyap(); if (kini === V) kini = null; draw(); ui(); };
    const tik = (now) => {
      if (!V.on) return; if (!el.isConnected) { henti(); return; }
      const dt = Math.min(0.1, (now - V.last) / 1000) * (V.slow ? 0.6 : 1), b = S.B[V.i]; V.last = now; V.T += dt; V.p = Math.min(1, V.p + dt / masa(b));
      if (V.p >= 1 && !(V.baca && now < V.had)) { if (V.i < S.B.length - 1) pergi(V.i + 1); else { henti(); return; } }
      if (!still.matches || V.p < 0.05) draw(); V.raf = requestAnimationFrame(tik);
    };
    const main = () => { if (kini && kini !== V) kini.henti(); if (window.ANIM && ANIM.stop) ANIM.stop(); kini = V; V.on = true; if (V.i === S.B.length - 1) V.i = 0; V.last = performance.now(); pergi(V.i); V.raf = requestAnimationFrame(tik); };
    Object.assign(V, { henti, main, pergi, ui, draw, set: (i, p, T = 1) => { V.on = false; pergi(i); V.p = p; V.T = T; draw(); } });
    $('.vm-r').addEventListener('input', (e) => pergi(+e.target.value));
    pergi(0); return V;
  }
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-vx]');
    if (!b) { if (kini && e.target.closest('.anim [data-x], .su-b, .animbox, .momo button')) kini.henti(); return; }
    const el = b.closest('.vm'), V = buka(el), x = b.dataset.vx;
    if (x === 'play') { if (V.on) V.henti(); else V.main(); } else if (x === 'prev') V.pergi(V.i - 1); else if (x === 'next') V.pergi(V.i + 1);
    else if (x === 'slow') { V.slow = !V.slow; V.pergi(V.i); } else if (x === 'say') { V.suara = !V.suara; simpan('suara', V.suara ? '1' : '0'); V.pergi(V.i); }
    else if (x === 'full') { if (document.fullscreenElement) document.exitFullscreen(); else el.requestFullscreen().catch(() => { b.hidden = true; }); }
  });
  window.addEventListener('hashchange', () => { if (kini) kini.henti(); });
  window.addEventListener('sayready', () => document.querySelectorAll('.vm').forEach((el) => el._v && el._v.ui()));
  document.addEventListener('visibilitychange', () => { if (document.hidden && kini) kini.henti(); });
  window.VIDEO = { html, buka, babak, ada: (t, id) => !!(((window.MOMO_ISI || {})[t] || {})[id]) };
})();
