/* Rajah SVG. Semua lengkung dan bentuk dikira daripada data soalan, bukan dilukis tangan. */
'use strict';
const G = (() => {
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const step = (span) => { const k = 10 ** Math.floor(Math.log10(span / 6)); for (const m of [1, 2, 5, 10]) if (span / (m * k) <= 8) return m * k; };
  let uid = 0;
  /* o: x:[a,b] y:[c,d] fns:[{f,c,dash,dom,l,at}] pts:[{x,y,l,p,open}] area:[{f,g,a,b,c}] poly:[{p,c}] seg:[[x1,y1,x2,y2,c,dash]] txt:[{x,y,t,c}]
     xl,yl: label paksi; piX: tanda paksi-x dalam π; deg: tanda x setiap 90 */
  function plot(o) {
    const W = o.w || 360, H = o.h || 270, m = { l: 30, r: 24, t: 20, b: 24 }, [x0, x1] = o.x, [y0, y1] = o.y, id = 'c' + ++uid;
    const X = (x) => m.l + ((x - x0) / (x1 - x0)) * (W - m.l - m.r), Y = (y) => H - m.b - ((y - y0) / (y1 - y0)) * (H - m.t - m.b);
    const n1 = (v) => v.toFixed(1), xs = o.xs || step(x1 - x0), ys = o.ys || step(y1 - y0), ax = Math.min(Math.max(0, x0), x1), ay = Math.min(Math.max(0, y0), y1);
    let g = '', t = '';
    const tk = (v) => (o.piX ? (() => { const k = Math.round((v / Math.PI) * 6), q = gcd(k, 6), n = k / q, d = 6 / q; return (n === 1 ? '' : n === -1 ? '−' : String(n).replace('-', '−')) + 'π' + (d > 1 ? '/' + d : ''); })() : nf(v, 4).replace('-', '−'));
    for (let k = Math.ceil(x0 / xs - 1e-9); k * xs <= x1 + 1e-9; k++) { const v = k * xs; g += `<path class="gr" d="M${n1(X(v))} ${m.t}V${H - m.b}"/>`; if (Math.abs(v) > 1e-9 || y0 > 0) t += `<text class="tk" x="${n1(X(v))}" y="${n1(Math.min(Y(ay) + 14, H - 6))}" text-anchor="middle">${tk(v)}</text>`; }
    for (let k = Math.ceil(y0 / ys - 1e-9); k * ys <= y1 + 1e-9; k++) { const v = k * ys; g += `<path class="gr" d="M${m.l} ${n1(Y(v))}H${W - m.r}"/>`; if (Math.abs(v) > 1e-9 || x0 > 0) t += `<text class="tk" x="${n1(Math.max(X(ax) - 5, 24))}" y="${n1(Y(v) + 4)}" text-anchor="end">${nf(v, 4).replace('-', '−')}</text>`; }
    if (!o.noO && x0 <= 0 && y0 <= 0 && x1 > 0 && y1 > 0) t += `<text class="tk" x="${n1(X(0) - 5)}" y="${n1(Y(0) + 14)}" text-anchor="end">O</text>`;
    let b = '';
    const path = (f, a, c, n = 240) => { let d = '', on = false, py = 0; const lim = (y1 - y0) * 3; for (let i = 0; i <= n; i++) { const x = a + ((c - a) * i) / n, y = f(x); if (!isFinite(y) || y > y1 + lim || y < y0 - lim || (on && Math.abs(y - py) > lim)) { on = false; continue; } d += (on ? 'L' : 'M') + n1(X(x)) + ' ' + n1(Y(y)); on = true; py = y; } return d; };
    for (const a of o.area || []) { const p = [], n = 80, h = a.g || (() => 0); for (let i = 0; i <= n; i++) { const x = a.a + ((a.b - a.a) * i) / n; p.push([x, a.f(x)]); } for (let i = n; i >= 0; i--) { const x = a.a + ((a.b - a.a) * i) / n; p.push([x, h(x)]); } b += `<polygon class="ar ${a.c || 'c2'}" points="${p.map(([x, y]) => n1(X(x)) + ',' + n1(Y(y))).join(' ')}"/>`; }
    for (const a of o.poly || []) b += `<polygon class="ar ${a.c || 'c2'}" points="${a.p.map(([x, y]) => n1(X(x)) + ',' + n1(Y(y))).join(' ')}"/>`;
    for (const s of o.seg || []) b += `<path class="ln ${s[4] || 'c0'}${s[5] ? ' da' : ''}" d="M${n1(X(s[0]))} ${n1(Y(s[1]))}L${n1(X(s[2]))} ${n1(Y(s[3]))}"/>`;
    let lab = '';
    for (const f of o.fns || []) {
      const [a, c] = f.dom || [x0, x1]; b += `<path class="ln ${f.c || 'c1'}${f.dash ? ' da' : ''}" d="${path(f.f, a, c)}"/>`;
      if (f.l) { const lx = f.at ?? a + (c - a) * 0.82, ly = Math.min(Math.max(f.f(lx), y0), y1); lab += `<text class="lb ${f.c || 'c1'}" x="${n1(Math.min(X(lx) + 6, W - 8 - f.l.length * 6.4))}" y="${n1(Math.max(Y(ly) - 7, 12))}">${esc(f.l)}</text>`; }
    }
    for (const p of o.pts || []) {
      const inn = p.x >= o.x[0] - 1e-9 && p.x <= o.x[1] + 1e-9 && p.y >= o.y[0] - 1e-9 && p.y <= o.y[1] + 1e-9; if (!inn) continue;
      lab += `<circle class="pt ${p.c || 'c0'}${p.open ? ' op' : ''}" cx="${n1(X(p.x))}" cy="${n1(Y(p.y))}" r="4"/>`;
      if (p.l) { const q = p.p || 'ne'; lab += `<text class="lb c0" x="${n1(X(p.x) + (q.includes('e') ? 7 : q.includes('w') ? -7 : 0))}" y="${n1(Y(p.y) + (q.includes('n') ? -8 : q.includes('s') ? 17 : 4))}" text-anchor="${q.includes('e') ? 'start' : q.includes('w') ? 'end' : 'middle'}">${esc(p.l)}</text>`; }
    }
    for (const p of o.txt || []) lab += `<text class="lb ${p.c || 'c0'}" x="${n1(X(p.x))}" y="${n1(Y(p.y))}" text-anchor="middle">${esc(p.t)}</text>`;
    return `<svg class="plot" viewBox="0 0 ${W} ${H}" style="max-width:${o.max || W * 1.25}px" role="img" aria-label="${esc(o.alt || L('graf', 'graph'))}"><defs><clipPath id="${id}"><rect x="${m.l}" y="${m.t}" width="${W - m.l - m.r}" height="${H - m.t - m.b}"/></clipPath></defs>${o.noGrid ? '' : g}`
      + (o.noAx ? '' : `<path class="ax" d="M${m.l - 4} ${n1(Y(ay))}H${W - m.r + 8}m-6 -4l6 4l-6 4M${n1(X(ax))} ${H - m.b + 4}V${m.t - 8}m-4 6l4 -6l4 6"/>`) + `<g clip-path="url(#${id})">${b}</g>${o.noTicks ? '' : t}<text class="axl" x="${W - 12}" y="${n1(Y(ay) - 7)}" text-anchor="middle">${esc(o.xl ?? 'x')}</text><text class="axl" x="${n1(X(ax) + 9)}" y="13">${esc(o.yl ?? 'y')}</text>${lab}</svg>`;
  }
  /* rajah geometri berskala: p titik {A:[x,y]}, seg [['A','B',label,kelas]], arc [[pusat,r,a1,a2,label,kelas]], ang [[B,A,C,label]], fill [['A','B',...]], sec [[O,r,a1,a2]] */
  function geo(o) {
    const P = o.p, bx = Object.values(P).map((q) => q[0]), by = Object.values(P).map((q) => q[1]);
    for (const [c, q, a, b] of [...(o.arc || []), ...(o.sec || [])]) for (let i = 0; i <= 20; i++) { const t = a + ((b - a) * i) / 20; bx.push(P[c][0] + q * Math.cos(t)); by.push(P[c][1] + q * Math.sin(t)); }
    const x0 = Math.min(...bx), x1 = Math.max(...bx), y0 = Math.min(...by), y1 = Math.max(...by), pad = 44, S = Math.min(290 / (x1 - x0 || 1), 200 / (y1 - y0 || 1)), W = (x1 - x0) * S + 2 * pad, H = (y1 - y0) * S + 2 * pad;
    const X = (x) => +(pad + (x - x0) * S).toFixed(1), Y = (y) => +(H - pad - (y - y0) * S).toFixed(1), cx = bx.reduce((a, b) => a + b, 0) / bx.length, cy = by.reduce((a, b) => a + b, 0) / by.length;
    const arcd = (c, q, a, b, m = 'M') => `${m}${X(P[c][0] + q * Math.cos(a))} ${Y(P[c][1] + q * Math.sin(a))}A${(q * S).toFixed(1)} ${(q * S).toFixed(1)} 0 ${Math.abs(b - a) > Math.PI ? 1 : 0} ${b > a ? 0 : 1} ${X(P[c][0] + q * Math.cos(b))} ${Y(P[c][1] + q * Math.sin(b))}`;
    let s = '';
    if (o.raw) s += o.raw(X, Y, arcd);
    for (const [c, q, a, b] of o.sec || []) s += `<path class="ar c2" d="M${X(P[c][0])} ${Y(P[c][1])}${arcd(c, q, a, b, 'L')}Z"/>`;
    for (const f of o.fill || []) s += `<polygon class="ar c2" points="${f.map((k) => X(P[k][0]) + ',' + Y(P[k][1])).join(' ')}"/>`;
    for (const [c, q, a, b, l, k] of o.arc || []) { s += `<path class="ln ${k || 'c1'}" d="${arcd(c, q, a, b)}"/>`; if (l) { const t = (a + b) / 2; s += `<text class="lb c0" text-anchor="middle" x="${X(P[c][0] + q * Math.cos(t)) + (14 + l.length * 3) * Math.cos(t)}" y="${Y(P[c][1] + q * Math.sin(t)) - 12 * Math.sin(t) + 4}">${esc(l)}</text>`; } }
    for (const [a, b, l, k] of o.seg || []) {
      const [ax, ay, ex, ey] = [X(P[a][0]), Y(P[a][1]), X(P[b][0]), Y(P[b][1])], arrow = /ar/.test(k || '');
      s += `<path class="ln ${(k || 'c1').replace(/\bar\b/, '')}" d="M${ax} ${ay}L${ex} ${ey}"/>`;
      if (arrow) { const t = Math.atan2(ey - ay, ex - ax), mx = ax + (ex - ax) * 0.58, my = ay + (ey - ay) * 0.58; s += `<path class="hd ${k.replace(/\bar\b/, '')}" d="M${mx} ${my}L${mx - 10 * Math.cos(t - 0.42)} ${my - 10 * Math.sin(t - 0.42)}L${mx - 10 * Math.cos(t + 0.42)} ${my - 10 * Math.sin(t + 0.42)}Z"/>`; }
      if (l) { let nx = -(ey - ay), ny = ex - ax; const d = Math.hypot(nx, ny) || 1; nx /= d; ny /= d; const mx = (ax + ex) / 2, my = (ay + ey) / 2; if ((mx - X(cx)) * nx + (my - Y(cy)) * ny < 0) { nx = -nx; ny = -ny; } s += `<text class="lb c0" text-anchor="middle" x="${mx + nx * (12 + l.length * 2)}" y="${my + ny * 14 + 4}">${esc(l)}</text>`; }
    }
    for (const [a, v, b, l] of o.ang || []) { const f = (k) => Math.atan2(P[k][1] - P[v][1], P[k][0] - P[v][0]); let u = f(a), w = f(b); if (w - u > Math.PI) u += 2 * Math.PI; if (u - w > Math.PI) w += 2 * Math.PI; const q = 20 / S; s += `<path class="ln c3 th" d="${arcd(v, q, Math.min(u, w), Math.max(u, w))}"/>`; const t = (u + w) / 2; s += `<text class="lb sm c3" text-anchor="middle" x="${X(P[v][0]) + (36 + Math.max(0, l.length - 3) * 4) * Math.cos(t)}" y="${Y(P[v][1]) - 34 * Math.sin(t) + 4}">${esc(l)}</text>`; }
    for (const k of o.right || []) { const [a, v, b] = k, u = (q) => { const dx = X(P[q][0]) - X(P[v][0]), dy = Y(P[q][1]) - Y(P[v][1]), d = Math.hypot(dx, dy); return [(dx / d) * 11, (dy / d) * 11]; }, [p, q] = [u(a), u(b)], vx = X(P[v][0]), vy = Y(P[v][1]); s += `<path class="ln c3 th" d="M${vx + p[0]} ${vy + p[1]}L${vx + p[0] + q[0]} ${vy + p[1] + q[1]}L${vx + q[0]} ${vy + q[1]}"/>`; }
    for (const [k, q] of Object.entries(P)) { if (k[0] === '_') continue; const dx = X(q[0]) - X(cx), dy = Y(q[1]) - Y(cy), d = Math.hypot(dx, dy) || 1, z = (o.lab || {})[k]; s += `<circle class="pt c0" cx="${X(q[0])}" cy="${Y(q[1])}" r="2.6"/><text class="lb c0" text-anchor="middle" x="${X(q[0]) + (z ? z[0] : (dx / d) * 15)}" y="${Y(q[1]) + (z ? z[1] : (dy / d) * 15) + 5}">${esc(k)}</text>`; }
    return `<svg class="plot" viewBox="0 0 ${W.toFixed(0)} ${H.toFixed(0)}" style="max-width:${(W * 1.15).toFixed(0)}px" role="img" aria-label="${esc(o.alt || L('rajah', 'diagram'))}">${s}</svg>`;
  }
  /* lengkung normal piawai dengan kawasan berlorek a..b */
  const normal = (a, b, ticks = [], o = {}) => plot({ x: [-3.6, 3.6], y: [0, 0.45], h: 170, noGrid: true, noTicks: true, xl: o.xl || 'Z', yl: '', area: [{ f: phi, a: Math.max(a, -3.6), b: Math.min(b, 3.6) }], fns: [{ f: phi }], txt: ticks.map(([x, t]) => ({ x, y: -0.045, t })), alt: L('lengkung normal', 'normal curve') });
  return { plot, geo, normal };
})();
