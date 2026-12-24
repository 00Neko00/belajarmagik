/* Pemain animasi Sejarah. Setiap langkah dilukis sebagai SVG daripada data (animdata.js), jadi murid boleh jeda, ulang dan melangkah. */
(function () {
  const W = 400, H = 300, GEO = window.GEO, P = window.ANIM_TEMPAT, still = matchMedia('(prefers-reduced-motion: reduce)');
  const lerp = (a, b, k) => a + (b - a) * k, clamp = (x) => Math.max(0, Math.min(1, x)), ease = (x) => { x = clamp(x); return x * x * (3 - 2 * x); }, part = (p, a, b) => ease((p - a) / (b - a));
  const f1 = (n) => Math.round(n * 10) / 10;
  // teks mengikut bahasa (js/anim-en.js); label yang tiada dalam senarai kekal dalam bahasa Melayu
  const EN = () => (window.LANG && window.LANG.en ? window.ANIM_EN : null), L = (ms, en) => (EN() ? en : ms), kata = (s) => { const e = EN(); return (e && e.word[s]) || s; };
  const title = (A) => { const e = EN(); return (e && e.title[A.id]) || A.title; }, nota = (A) => { const e = EN(); return (e && e.nota[A.id]) || A.nota || ''; }, capt = (A, i) => { const e = EN(); return e ? e.cap[A.id][i] : A.s[i].c; };
  const LAND = '#f3e6c4', SEA = '#bfe0f7';
  const textW = (s, z) => [...s].reduce((w, c) => w + (/[A-Z]/.test(c) ? 0.72 : 0.58), 0) * z;
  const label = (x, y, s, z = 13, o = {}) => `<text x="${f1(x)}" y="${f1(y)}" font-size="${z}" font-weight="800" text-anchor="${o.a || 'middle'}" fill="${o.f || '#24304f'}" ${o.halo === false ? '' : 'stroke="#fff" stroke-width="3.5" stroke-linejoin="round" paint-order="stroke"'} ${o.op !== undefined ? `opacity="${f1(o.op * 10) / 10}"` : ''}>${s}</text>`;
  const emoji = (x, y, e, z, op = 1) => `<text x="${f1(x)}" y="${f1(y)}" font-size="${f1(z)}" text-anchor="middle" dominant-baseline="central" opacity="${f1(op * 10) / 10}">${e}</text>`;
  const plate = (x, y, s, z = 14, op = 1, c = '#24304f') => { const w = textW(s, z) + 22; return `<g opacity="${op.toFixed(2)}"><rect x="${f1(x - w / 2)}" y="${f1(y - z)}" width="${f1(w)}" height="${z * 1.9}" rx="8" fill="#fff" stroke="${c}" stroke-width="2"/><text x="${f1(x)}" y="${f1(y + z * 0.3)}" font-size="${z}" font-weight="900" text-anchor="middle" fill="${c}">${s}</text></g>`; };
  const star = (x, y, R, r, n, f) => `<polygon fill="${f}" points="${Array.from({ length: n * 2 }, (_, i) => { const q = i % 2 ? r : R, a = (Math.PI * i) / n - Math.PI / 2; return `${f1(x + q * Math.cos(a))},${f1(y + q * Math.sin(a))}`; }).join(' ')}"/>`;

  // ---------- bendera ----------
  function flag(x, y, w, kind) {
    if (kind === 'uk') {
      const h = w / 2;
      return `<svg x="${f1(x)}" y="${f1(y)}" width="${w}" height="${h}" viewBox="0 0 60 30"><rect width="60" height="30" fill="#012169"/><path d="M0 0 60 30M60 0 0 30" stroke="#fff" stroke-width="6"/><path d="M0 0 60 30M60 0 0 30" stroke="#c8102e" stroke-width="2.4"/><path d="M30 0V30M0 15H60" stroke="#fff" stroke-width="10"/><path d="M30 0V30M0 15H60" stroke="#c8102e" stroke-width="6"/></svg>`;
    }
    const n = kind === 'ptm' ? 11 : 14, h = w / 2, s = h / n, ch = s * (kind === 'ptm' ? 6 : 8);
    return `<g transform="translate(${f1(x)} ${f1(y)})">${Array.from({ length: n }, (_, i) => `<rect y="${(i * s).toFixed(2)}" width="${w}" height="${(s + 0.2).toFixed(2)}" fill="${i % 2 ? '#fff' : '#cc0001'}"/>`).join('')}<rect width="${w / 2}" height="${ch.toFixed(2)}" fill="#010066"/>${crescent(w * 0.2, ch / 2, ch * 0.36)}${star(w * 0.31, ch / 2, ch * 0.27, ch * 0.15, n, '#fc0')}<rect width="${w}" height="${h}" fill="none" stroke="#24304f" stroke-width=".8"/></g>`;
  }
  const crescent = (x, y, r) => `<path fill="#fc0" d="M${f1(x + r * 0.62)} ${f1(y - r * 0.78)} A${f1(r)} ${f1(r)} 0 1 0 ${f1(x + r * 0.62)} ${f1(y + r * 0.78)} A${f1(r * 0.86)} ${f1(r * 0.86)} 0 1 1 ${f1(x + r * 0.62)} ${f1(y - r * 0.78)}Z"/>`;

  // ---------- peta ----------
  const at = (q) => (typeof q === 'string' ? P[q] : q);
  function camOf(M, c) { const w = c[2] * M.k; return { x: (c[0] - M.b[0]) * M.k, y: (M.b[3] - c[1]) * M.k, z: W / w }; }
  function baseMap(M) { return `<rect x="-900" y="-900" width="2400" height="2400" fill="${SEA}"/><g data-shelf></g>` + Object.entries(M.c).map(([k, d]) => `<path data-c="${k}" d="${d}" fill="${LAND}" stroke="#b79f68" stroke-width=".7" vector-effect="non-scaling-stroke"/>`).join(''); }
  function drawMap(A, i, p, root) {
    const M = GEO[A.s[i].map || A.map], s = A.s, move = part(p, 0, 0.35);
    let c1 = null, c0 = null;
    for (let j = 0; j <= i; j++) if (s[j].cam) { c0 = j < i ? s[j].cam : c0; c1 = s[j].cam; }
    c0 = c0 || c1; if (!s[i].cam) c0 = c1;
    const a = camOf(M, c0), b = camOf(M, c1), z = Math.exp(lerp(Math.log(a.z), Math.log(b.z), move)), cx = lerp(a.x, b.x, move), cy = lerp(a.y, b.y, move);
    const X = (q) => { const [lo, la] = at(q); return [W / 2 + ((lo - M.b[0]) * M.k - cx) * z, H / 2 + ((M.b[3] - la) * M.k - cy) * z]; };
    root.base.setAttribute('transform', `translate(${(W / 2 - cx * z).toFixed(2)} ${(H / 2 - cy * z).toFixed(2)}) scale(${z.toFixed(4)})`);
    // keadaan terkumpul sehingga langkah ini
    let from = 0; for (let j = 0; j <= i; j++) if (s[j].x) from = j;
    const col = {}; let shelf = 0;
    let lines = '', dots = '', tips = '', lab = ''; const names = [], last = {}, used = s[i].y ? [[0, 0, kata(s[i].y).length * 10.5 + 34, 38]] : [];
    for (let j = from; j <= i; j++) (s[j].d || []).forEach((d) => { last[Array.isArray(d) ? d[0] : d] = j; });
    for (let j = from; j <= i; j++) {
      const st = s[j], k = j < i ? 1 : p;
      if (st.shelf !== undefined) shelf = j < i ? st.shelf : lerp(shelf, st.shelf, part(k, 0.25, 0.95));
      if (st.h) Object.entries(st.h).forEach(([id, c]) => { if (k > 0.35) col[id] = c; });
      (st.r || []).forEach((r) => {
        const q = part(k, 0.25, 0.95), pts = r.p.map(X); let L = 0; const seg = pts.slice(1).map((v, m) => { const l = Math.hypot(v[0] - pts[m][0], v[1] - pts[m][1]); L += l; return l; });
        let left = L * q, out = [pts[0]], tip = pts[0], ang = 0;
        for (let m = 0; m < seg.length && left > 0; m++) { const g = Math.min(1, left / (seg[m] || 1)), A0 = pts[m], B0 = pts[m + 1]; tip = [lerp(A0[0], B0[0], g), lerp(A0[1], B0[1], g)]; out.push(tip); ang = (Math.atan2(B0[1] - A0[1], B0[0] - A0[0]) * 180) / Math.PI; left -= seg[m]; }
        const c = r.c || '#d9372c', old = j < i && !r.riv;
        lines += `<polyline points="${out.map((v) => v.map(f1).join(',')).join(' ')}" fill="none" stroke="${c}" stroke-width="${r.riv ? 5 : 3}" ${r.riv ? '' : 'stroke-dasharray="7 5"'} stroke-linecap="round" stroke-linejoin="round" opacity="${old ? 0.55 : 1}"/>`;
        if (q > 0.01 && !r.riv) tips += `<path d="M7 0L-5 -6L-2 0L-5 6Z" fill="${c}" transform="translate(${f1(tip[0])} ${f1(tip[1])}) rotate(${f1(ang)})"/>` + (r.e && j === i ? emoji(tip[0], tip[1] - 13, r.e, 22) : ''); if (q > 0.01 && r.e && j === i) used.push([tip[0] - 11, tip[1] - 24, tip[0] + 11, tip[1] - 3]);
      });
      (st.d || []).forEach((d, m) => {
        const id = Array.isArray(d) ? d[0] : d; if (last[id] !== j) return;
        const over = Array.isArray(d) ? d[1] : null, q = j < i ? 1 : part(k, st.r ? 0.7 : 0.3 + m * 0.06, st.r ? 0.95 : 0.6 + m * 0.06); if (!q) return;
        const [x, y] = X(id), [, , name, side = 'r'] = P[id], now = j === i, t = kata(over === null ? name : over);
        if (x < -5 || x > W + 5 || y < -5 || y > H + 5) return;
        dots += (now && p < 1 && !still.matches ? `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(6 + 12 * ((p * 3) % 1))}" fill="none" stroke="#d9372c" stroke-width="2" opacity="${(1 - ((p * 3) % 1)).toFixed(2)}"/>` : '') + `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(5.5 * q)}" fill="${now ? '#d9372c' : '#24304f'}" stroke="#fff" stroke-width="2"/>`;
        if (t) names.push({ x, y, t, side, op: q, now });
      });
      (st.t || []).forEach((t) => { const [x, y] = X(t); names.push({ x, y, t: kata(t[2]), z: t[3] || 13, f: t[4] || '#5b6685', side: 'c', op: j < i ? 1 : part(k, 0.3, 0.6), now: j === i }); });
      if (j === i) (st.a || []).forEach((v) => { const [x, y] = X(v); tips += emoji(x, y, v[2], (v[3] || 26) * part(p, 0.3, 0.6)); });
    }
    // letak nama tanpa bertindih: langkah kini didahulukan, nama lama digugurkan jika tiada ruang
    names.sort((u, v) => v.now - u.now).forEach((n) => {
      const z = n.z || 13, wd = textW(n.t, z) + 4, sides = n.side === 'c' ? ['c'] : [n.side, 'r', 'l', 't', 'b'];
      const spot = (d) => ({ c: [n.x - wd / 2, n.y - z], r: [n.x + 8, n.y - z + 4], l: [n.x - 8 - wd, n.y - z + 4], t: [n.x - wd / 2, n.y - z - 11], b: [n.x - wd / 2, n.y + 7] }[d]);
      const box = ([x, y]) => [x, y, x + wd, y + z + 3], inside = (b) => b[0] > 1 && b[1] > 1 && b[2] < W - 1 && b[3] < H - 1;
      let b = sides.map((d) => box(spot(d))).find((v) => inside(v) && !used.some((g) => v[0] < g[2] && g[0] < v[2] && v[1] < g[3] && g[1] < v[3]));
      if (!b) { if (!n.now) return; const [x, y] = spot(n.side); b = box([Math.max(3, Math.min(W - wd - 3, x)), Math.max(3, Math.min(H - z - 6, y))]); }
      used.push(b); lab += label((b[0] + b[2]) / 2, b[1] + z, n.t, z, { f: n.f, op: n.op });
    });
    root.base.querySelectorAll('[data-c]').forEach((e) => { const c = col[e.dataset.c] || LAND; if (e._c !== c) { e._c = c; e.setAttribute('fill', c); } });
    const sh = root.base.querySelector('[data-shelf]');
    if (A.shelf) { if (!sh.firstChild) sh.innerHTML = `<polygon points="${A.shelf.map(([lo, la]) => `${f1((lo - M.b[0]) * M.k)},${f1((M.b[3] - la) * M.k)}`).join(' ')}" fill="#dfe0a4"/>`; sh.setAttribute('opacity', shelf.toFixed(2)); }
    return lines + dots + lab + tips;
  }

  // ---------- latar cerita ----------
  const SKY = (a, b) => `<rect width="400" height="300" fill="${a}"/><rect y="150" width="400" height="150" fill="${b}"/>`;
  const LATAR = {
    laut: SKY('#cfeaff', '#5fb0e0') + '<path d="M0 158 Q25 148 50 158 T100 158 T150 158 T200 158 T250 158 T300 158 T350 158 T400 158 V175 H0Z" fill="#7cc4ec"/><circle cx="340" cy="50" r="24" fill="#ffd257"/>',
    hutan: SKY('#d9f2e4', '#8fc27a') + [20, 80, 330, 385].map((x) => `<rect x="${x - 6}" y="90" width="12" height="80" fill="#8a5a36"/><circle cx="${x}" cy="80" r="38" fill="#4f9a55"/>`).join(''),
    gua: '<rect width="400" height="300" fill="#6f665f"/><path d="M40 300 C30 120 110 50 200 50 C300 50 370 120 360 300Z" fill="#2f2a2b"/><path d="M80 300 C80 160 130 95 200 95 C280 95 325 160 322 300Z" fill="#4a4143"/><rect y="245" width="400" height="55" fill="#8a7a69"/>',
    kampung: SKY('#dff3ff', '#a9d17c') + '<path d="M0 200H400V240H0Z" fill="#cfe39a"/><g transform="translate(40 90)"><path d="M-8 44L42 4L92 44Z" fill="#9a5b34"/><rect x="4" y="44" width="76" height="42" fill="#d9a869"/><rect x="34" y="54" width="18" height="32" fill="#7a4a2a"/><path d="M10 86V104M74 86V104" stroke="#7a4a2a" stroke-width="5"/></g>',
    istana: SKY('#fff0cf', '#b9d48b') + '<g transform="translate(110 40)"><path d="M0 60L90 8L180 60Z" fill="#a4502e"/><path d="M40 34L90 -6L140 34Z" fill="#c4683c"/><rect x="12" y="60" width="156" height="62" fill="#f1c069"/>' + [24, 56, 112, 144].map((x) => `<rect x="${x}" y="60" width="10" height="62" fill="#a4502e"/>`).join('') + '<rect x="76" y="76" width="28" height="46" fill="#7a3a20"/></g>',
    bandar: SKY('#e2efff', '#d8cdb8') + [0, 1, 2, 3, 4, 5].map((k) => { const x = 8 + k * 65, c = ['#f6d9a8', '#cfe3d4', '#f3c9b8'][k % 3]; return `<rect x="${x}" y="98" width="62" height="74" fill="${c}" stroke="#a98658"/><path d="M${x - 3} 98L${x + 8} 76H${x + 54}L${x + 65} 98Z" fill="#a4502e"/><path d="M${x + 10} 108V128M${x + 31} 108V128M${x + 52} 108V128" stroke="#5d7a6a" stroke-width="9"/><path d="M${x - 1} 136H${x + 63}" stroke="#a4502e" stroke-width="5"/><rect x="${x + 20}" y="140" width="22" height="32" fill="#7a4a2a"/>`; }).join(''),
    padang: SKY('#d6efff', '#8ccf7c') + '<path d="M0 150Q200 118 400 150V170H0Z" fill="#b8dba4"/>',
    malam: '<rect width="400" height="300" fill="#1d2550"/>' + [[40, 40], [90, 80], [150, 30], [230, 60], [300, 28], [350, 84], [380, 44], [20, 110]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.8" fill="#fff"/>`).join('') + '<rect y="215" width="400" height="85" fill="#2f4a3c"/>',
    dewan: '<rect width="400" height="300" fill="#f4e9da"/><rect y="215" width="400" height="85" fill="#c79a6b"/>' + [30, 110, 270, 350].map((x) => `<rect x="${x - 9}" y="30" width="18" height="185" fill="#e2cfb2"/>`).join('') + '<rect y="18" width="400" height="16" fill="#b88a58"/>',
    kosong: '<rect width="400" height="300" fill="#fff8ea"/>',
  };
  function drawScene(st, p, time) {
    const live = still.matches ? 0 : time;
    let o = LATAR[st.b] || LATAR.kosong;
    (st.a || []).forEach((v) => { const [e, x0, y0, x1 = x0, y1 = y0, z = 40, d = 0] = v, q = part(p, d, Math.min(1, d + 0.6)), bob = /[⛵🚢🛶]/u.test(e) ? Math.sin(live * 2.4 + x0) * 2.5 : 0; o += emoji(lerp(x0, x1, q), lerp(y0, y1, q) + bob, e, z, part(p, d, d + 0.15)); });
    (st.f || []).forEach(([kind, x, y0, y1, w, d = 0]) => { const q = part(p, d, d + 0.5); o += `<path d="M${x} ${Math.min(y0, y1) - 8}V262" stroke="#8b93a5" stroke-width="5" stroke-linecap="round"/>` + flag(x + 2, lerp(y0, y1, q), w, kind); });
    (st.n || []).forEach(([s, x, y, z = 14, d = 0.3, c]) => { o += plate(x, y, kata(s), z, part(p, d, d + 0.25), c); });
    if (st.big) { const q = part(p, 0.35, 0.7); o += `<g transform="translate(200 ${st.bigY || 60}) scale(${(0.6 + 0.4 * q).toFixed(3)})" opacity="${q.toFixed(2)}">${label(0, 0, kata(st.big), Math.min(40, 620 / kata(st.big).length), { f: '#c22a1c' })}</g>`; }
    return o;
  }

  // ---------- lakaran khas ----------
  const KHAS = {
    bendera(k, p) {
      const x = 60, y = 62, w = 280, h = 140, s = 10, q = (n, a = 0, b = 0.8) => (k > n ? 1 : k === n ? part(p, a, b) : 0);
      let o = LATAR.kosong;
      for (let i = 0; i < 14; i++) { const g = k > 0 ? 1 : part(p, i * 0.05, i * 0.05 + 0.3); o += `<rect x="${x}" y="${y + i * s}" width="${f1(w * g)}" height="${s}" fill="${i % 2 ? '#fff' : '#cc0001'}"/>`; }
      if (q(1)) o += `<rect x="${x}" y="${y}" width="140" height="${f1(80 * q(1))}" fill="#010066"/>`;
      if (q(2)) o += `<g opacity="${q(2).toFixed(2)}">${crescent(x + 52, y + 40, 28)}</g>`;
      if (q(3)) o += `<g transform="rotate(${f1((1 - q(3)) * 180)} ${x + 84} ${y + 40})">${star(x + 84, y + 40, 21 * q(3), 11.5 * q(3), 14, '#fc0')}</g>`;
      if (k > 0 || p > 0.9) o += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="#24304f" stroke-width="1.5"/>`;
      const t = ['14 jalur', 'Biru tua: perpaduan rakyat', 'Bulan sabit: agama Islam', 'Bintang 14 bucu', 'Jalur Gemilang'].map(kata)[k];
      return o + plate(200, 244, t, 17, part(p, 0.4, 0.7), k === 4 ? '#c22a1c' : '#24304f');
    },
    roda(k, p, st) {
      const N = ['Negeri Sembilan', 'Selangor', 'Perlis', 'Terengganu', 'Kedah', 'Kelantan', 'Pahang', 'Johor', 'Perak'], cx = 200, cy = 150, Y = [1957, 1960, 1960, 1965, 1970, 1975, 1979, 1984, 1989];
      const pos = (i) => { const a = (i / 9) * 2 * Math.PI - Math.PI / 2; return [cx + 142 * Math.cos(a), cy + 112 * Math.sin(a)]; };
      const t = st.on === undefined ? -1 : st.on === 'semua' ? p * 9 : st.on, on = Math.min(8, Math.floor(t));
      let o = LATAR.kosong + `<ellipse cx="${cx}" cy="${cy}" rx="142" ry="112" fill="none" stroke="#e4d6b4" stroke-width="5"/>`;
      N.forEach((n, i) => { const [x, y] = pos(i), g = st.mula ? part(p, i * 0.07, i * 0.07 + 0.25) : 1; o += plate(x, y, n, 11.5, g, i === on ? '#c22a1c' : '#24304f'); });
      if (on >= 0) { const [x, y] = pos(on); o += emoji(x, y - 24, '👑', 24); if (st.on === 'semua') o += label(cx, cy + 12, Y[on], 34, { f: '#c22a1c' }); }
      if (st.mid) o += emoji(cx, cy - 20, st.mid, 46 * part(p, 0.2, 0.6)) + label(cx, cy + 26, kata(st.txt || ''), 14);
      return o;
    },
    tiang(k, p) {
      const R = ['Kepercayaan kepada Tuhan', 'Kesetiaan kepada Raja dan Negara', 'Keluhuran Perlembagaan', 'Kedaulatan Undang-undang', 'Kesopanan dan Kesusilaan'], I = ['🙏', '👑', '📖', '⚖️', '🤝'], C = ['#ff7a59', '#ffab00', '#36b37e', '#4c9aff', '#8a5cff'];
      const n = k - 1; let o = '<rect width="400" height="300" fill="#e7f4ff"/><rect y="236" width="400" height="64" fill="#a9d17c"/><rect x="40" y="226" width="320" height="14" fill="#8d98ad"/>';
      for (let i = 0; i < 5; i++) { const g = i < n ? 1 : i === n ? part(p, 0, 0.6) : 0; if (!g) continue; const x = 54 + i * 62, h = 120 * g; o += `<rect x="${x}" y="${f1(226 - h)}" width="44" height="${f1(h)}" rx="4" fill="${C[i]}"/>` + (g > 0.8 ? emoji(x + 22, 160, I[i], 26) + label(x + 22, 212, i + 1, 18) : ''); }
      if (n >= 5) { const g = part(p, 0, 0.6), y = lerp(-80, 0, g); o += `<g transform="translate(0 ${f1(y)})"><path d="M32 106L200 34L368 106Z" fill="#24304f"/>${label(200, 92, kata('PERPADUAN'), 22, { f: '#ffd257', halo: false })}</g>`; }
      if (k === 0) o += emoji(200, 130, '📜', 70 * part(p, 0.1, 0.6)) + label(200, 196, kata('31 Ogos 1970'), 20);
      else if (n < 5) o += plate(200, 268, kata(R[n]), 15, part(p, 0.3, 0.6), '#24304f');
      return o;
    },
  };

  // ---------- pemain ----------
  let cur = null;
  const mine = () => window.ANIMASI.map((A) => ({ A, at: (A.at || {})[window.SJ_CONFIG.anim] || [] })).filter((x) => x.at.length);
  const find = (id) => { const x = mine().find((v) => v.A.id === id); return x || null; };
  const list = (t, u) => mine().filter((x) => x.at.some((q) => { const [a, b] = q.split('/'); return +a === t && (!u || b === u); })).map((x) => x.A);
  function view(id) {
    const { A } = find(id);
    return `<div class="animbox" data-id="${id}">
      <div class="animstage"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${title(A)}"><defs><clipPath id="ac"><rect width="${W}" height="${H}" rx="10"/></clipPath></defs><g clip-path="url(#ac)"><g data-base></g><g data-over></g></g></svg><b class="animyear" hidden></b></div>
      <p class="animcap" aria-live="polite"></p>
      <div class="animsteps" role="group" aria-label="${L('Langkah', 'Steps')}">${A.s.map((s, i) => `<button type="button" data-as="${i}" aria-label="${L('Langkah', 'Step')} ${i + 1}${s.y ? ', ' + kata(s.y) : ''}">${kata(s.y) || i + 1}</button>`).join('')}</div>
      <div class="animctl">
        <button type="button" class="btn sm" data-ac="prev">${L('⏮ Undur', '⏮ Back')}</button>
        <button type="button" class="btn primary" data-ac="play">${L('▶️ Main', '▶️ Play')}</button>
        <button type="button" class="btn sm" data-ac="next">${L('Maju ⏭', 'Next ⏭')}</button>
        <button type="button" class="btn sm" data-ac="again">${L('🔁 Ulang', '🔁 Replay')}</button>
        <button type="button" class="btn sm" data-ac="talk" aria-pressed="false">${L('🔈 Baca kuat', '🔈 Read aloud')}</button>
      </div></div>`;
  }
  const voice = () => { if (!('speechSynthesis' in window)) return null; const v = speechSynthesis.getVoices(); if (EN()) return v.find((x) => /^en[-_]GB/i.test(x.lang)) || v.find((x) => /^en/i.test(x.lang)) || null; return v.find((x) => /^ms/i.test(x.lang)) || v.find((x) => /^id/i.test(x.lang)) || null; };
  const hold = (c) => Math.max(2.6, c.split(' ').length * 0.36);
  function paint() {
    const { A, i, el } = cur, s = A.s[i], p = still.matches ? 1 : clamp(cur.t / 2.4);
    const isMap = A.map && !s.b && !s.fn, mp = s.map || A.map;
    if (isMap && cur.map !== mp) { cur.map = mp; cur.base.innerHTML = baseMap(GEO[mp]); }
    cur.base.style.display = isMap ? '' : 'none';
    cur.over.innerHTML = isMap ? drawMap(A, i, p, cur) : s.fn || A.fn ? KHAS[s.fn || A.fn](i, p, s) : drawScene(s, p, cur.clock);
    if (cur.shown !== i) {
      cur.shown = i; el.querySelector('.animcap').innerHTML = capt(A, i);
      const y = el.querySelector('.animyear'); y.hidden = !s.y; y.textContent = kata(s.y) || '';
      el.querySelectorAll('[data-as]').forEach((b, k) => { b.className = k === i ? 'on' : k < i ? 'done' : ''; if (k === i) { b.setAttribute('aria-current', 'step'); const box = b.parentNode; box.scrollLeft = b.offsetLeft - box.clientWidth / 2 + b.offsetWidth / 2; } else b.removeAttribute('aria-current'); });
    }
  }
  function say() {
    if (!cur || !cur.talk) return; const v = voice(); speechSynthesis.cancel(); cur.speaking = false; if (!v) return;
    const d = document.createElement('i'); d.innerHTML = capt(cur.A, cur.i); const u = new SpeechSynthesisUtterance(d.textContent), me = cur, n = cur.i; u.voice = v; u.lang = v.lang; u.rate = 0.92;
    me.speaking = true; const done = () => { if (me.i === n) me.speaking = false; }; u.onend = done; u.onerror = done; speechSynthesis.speak(u);
  }
  function step(i) { cur.i = Math.max(0, Math.min(cur.A.s.length - 1, i)); cur.t = 0; paint(); say(); }
  function setPlay(on) { cur.play = on; const b = cur.el.querySelector('[data-ac=play]'); b.textContent = on ? L('⏸ Jeda', '⏸ Pause') : L('▶️ Main', '▶️ Play'); }
  function frame(now) {
    if (!cur) return; if (!cur.el.isConnected) { stop(); return; }
    const dt = Math.min(0.1, (now - cur.last) / 1000); cur.last = now; cur.clock += dt;
    if (cur.play || cur.t < 2.4) {
      const was = cur.t; cur.t += dt;
      const s = cur.A.s[cur.i], scene = !cur.A.map || s.b;
      if (was < 2.45 || (scene && cur.play)) paint();
      if (cur.play && cur.t > 2.4 + hold(capt(cur.A, cur.i)) && !(cur.speaking && cur.t < 40)) { if (cur.i < cur.A.s.length - 1) step(cur.i + 1); else { setPlay(false); cur.end && cur.end(); } }
    }
    cur.raf = requestAnimationFrame(frame);
  }
  function mount(el, opt = {}) {
    stop(); const { A } = find(el.dataset.id), svg = el.querySelector('svg');
    cur = { A, el, i: 0, t: 0, clock: 0, play: false, last: performance.now(), base: svg.querySelector('[data-base]'), over: svg.querySelector('[data-over]'), shown: -1, end: opt.end };
    el.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b || !cur) return;
      if (b.dataset.as !== undefined) { setPlay(false); step(+b.dataset.as); return; }
      const a = b.dataset.ac;
      if (a === 'play') { if (!cur.play && cur.i === cur.A.s.length - 1 && cur.t > 2.4) step(0); setPlay(!cur.play); if (!cur.play && cur.talk) { speechSynthesis.cancel(); cur.speaking = false; } }
      if (a === 'prev') { setPlay(false); step(cur.i - 1); }
      if (a === 'next') { setPlay(false); step(cur.i + 1); }
      if (a === 'again') { step(0); setPlay(true); }
      if (a === 'talk') {
        if (!cur.talk && !voice()) { opt.toast && opt.toast(L('Suara bahasa Melayu tiada pada peranti ini.', 'This device has no English voice.')); return; }
        cur.talk = !cur.talk; b.setAttribute('aria-pressed', cur.talk); b.classList.toggle('dark', cur.talk); b.textContent = cur.talk ? L('🔊 Baca kuat', '🔊 Read aloud') : L('🔈 Baca kuat', '🔈 Read aloud'); if (cur.talk) say(); else { speechSynthesis.cancel(); cur.speaking = false; }
      }
    });
    paint(); if (!still.matches) setPlay(true); cur.raf = requestAnimationFrame(frame);
  }
  function stop() { if (!cur) return; cancelAnimationFrame(cur.raf); if (cur.talk) speechSynthesis.cancel(); cur = null; }
  /** untuk Video Snowy: lukis satu langkah di dalam svg lain (640 × 360) -> f(langkah, kemajuan, masa) */
  function lukis(svg, A) {
    svg.innerHTML = '<rect width="640" height="360" fill="#fff7e6"/><svg x="80" y="0" width="480" height="360" viewBox="0 0 400 300"><g data-base></g><g data-over></g></svg>';
    const r = { base: svg.querySelector('[data-base]'), over: svg.querySelector('[data-over]') };
    return (i, k, jam) => {
      const s = A.s[i], p = still.matches ? 1 : clamp(k * 1.8), isMap = A.map && !s.b && !s.fn, mp = s.map || A.map;
      if (isMap && r.map !== mp) { r.map = mp; r.base.innerHTML = baseMap(GEO[mp]); }
      r.base.style.display = isMap ? '' : 'none';
      r.over.innerHTML = (isMap ? drawMap(A, i, p, r) : s.fn || A.fn ? KHAS[s.fn || A.fn](i, p, s) : drawScene(s, p, jam)) + (s.y ? `<g transform="translate(${(textW(s.y, 16) + 22) / 2 + 8} 24)">${plate(0, 0, s.y, 16)}</g>` : '');
    };
  }
  window.ANIM = { lukis, capt, title, nota, list, find, view, mount, stop, seek(i, t) { setPlay(false); cur.i = i; cur.t = t; paint(); cur.t = 9; } };
})();
