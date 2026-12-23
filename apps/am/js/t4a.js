/* Tingkatan 4, Bab 1 hingga 5 */
'use strict';
/* graf fungsi dengan had y automatik */
const autoY = (f, a, b, pad = 0.12, zero = true) => { let lo = zero ? 0 : Infinity, hi = zero ? 0 : -Infinity; for (let i = 0; i <= 200; i++) { const y = f(a + ((b - a) * i) / 200); if (isFinite(y)) { lo = Math.min(lo, y); hi = Math.max(hi, y); } } const d = (hi - lo || 1) * pad; return [lo - d, hi + d]; };

/* ================= 1. FUNGSI ================= */
chapter({
  id: 't4b1', f: 4, n: 1, t: ['Fungsi', 'Functions'], s: ['fungsi gubahan, fungsi songsang', 'composite and inverse functions'],
  notes: () => N.p(r`Fungsi memadankan <b>setiap</b> objek dalam domain dengan <b>tepat satu</b> imej. Jika satu objek mempunyai dua imej, hubungan itu bukan fungsi. Pada graf, gunakan <b>ujian garis mencancang</b>: setiap garis mencancang mesti menyilang graf paling banyak sekali.`, r`A function matches <b>every</b> object in the domain with <b>exactly one</b> image. If one object has two images, the relation is not a function. On a graph, use the <b>vertical line test</b>: any vertical line may cut the graph at most once.`)
    + N.figs([
      [G.plot({ x: [-3, 3], y: [-1, 6], w: 260, h: 200, fns: [{ f: (x) => x * x, l: 'y = x²', at: 1.6 }], seg: [[1.5, -1, 1.5, 6, 'c3', 1]] }), L('Fungsi: garis mencancang menyilang sekali.', 'A function: the vertical line cuts once.')],
      [G.plot({ x: [-1, 6], y: [-3, 3], w: 260, h: 200, fns: [{ f: Math.sqrt, dom: [0, 6], l: 'y² = x', at: 3.4 }, { f: (x) => -Math.sqrt(x), dom: [0, 6] }], seg: [[4, -3, 4, 3, 'c3', 1]] }), L('Bukan fungsi: garis menyilang dua kali.', 'Not a function: the line cuts twice.')]])
    + N.h('Domain, kodomain dan julat', 'Domain, codomain and range')
    + N.p(r`Domain ialah set objek, kodomain ialah set semua imej yang mungkin, dan julat ialah imej yang benar-benar digunakan. Bagi $f(x)=\frac{1}{x-3}$, fungsi tidak tertakrif apabila $x=3$.`, r`The domain is the set of objects, the codomain is the set of possible images, and the range is the images actually used. For $f(x)=\frac{1}{x-3}$, the function is undefined at $x=3$.`)
    + N.h('Fungsi nilai mutlak', 'Absolute value functions')
    + N.p(r`$|f(x)|$ sentiasa positif atau sifar. Lakar $y=f(x)$, kemudian pantulkan bahagian di bawah paksi-$x$ ke atas.`, r`$|f(x)|$ is never negative. Sketch $y=f(x)$, then reflect the part below the $x$-axis upwards.`)
    + N.ex('f1abs')
    + N.h('Fungsi gubahan', 'Composite functions')
    + N.f([[L('buat g dahulu, kemudian f', 'do g first, then f'), 'fg(x)=f[g(x)]'], [L('f dua kali', 'f twice'), 'f^2(x)=f[f(x)]']])
    + N.ex('f1comp') + N.ex('f1inner')
    + N.h('Fungsi songsang', 'Inverse functions')
    + N.p(r`Fungsi songsang wujud hanya jika fungsi itu <b>satu dengan satu</b> (ujian garis mengufuk). Graf $y=f^{-1}(x)$ ialah pantulan $y=f(x)$ pada garis $y=x$.`, r`An inverse exists only when the function is <b>one-to-one</b> (horizontal line test). The graph of $y=f^{-1}(x)$ is the reflection of $y=f(x)$ in the line $y=x$.`)
    + N.f([[L('jika', 'if'), r`f(x)=y \iff f^{-1}(y)=x`], [L('semakan', 'check'), r`ff^{-1}(x)=f^{-1}f(x)=x`]])
    + N.fig(G.plot({ x: [-4, 6], y: [-4, 6], w: 300, h: 290, fns: [{ f: (x) => 2 * x + 1, l: 'f', at: 1.9 }, { f: (x) => (x - 1) / 2, c: 'c2', l: 'f⁻¹', at: 5 }, { f: (x) => x, c: 'c0', dash: 1, l: 'y = x', at: 4.1 }] }), L(r`f(x) = 2x + 1 dan songsangnya`, 'f(x) = 2x + 1 and its inverse'))
    + N.ex('f1inv')
    + N.bad([L(r`$f^{-1}(x)$ <b>bukan</b> $\frac{1}{f(x)}$.`, r`$f^{-1}(x)$ is <b>not</b> $\frac{1}{f(x)}$.`), L(r`$fg(x)$ dan $gf(x)$ biasanya berbeza. Baca dari kanan ke kiri.`, r`$fg(x)$ and $gf(x)$ usually differ. Work from right to left.`), L(r`$f^2(x)$ bermaksud $ff(x)$, bukan $[f(x)]^2$.`, r`$f^2(x)$ means $ff(x)$, not $[f(x)]^2$.`)]),
  gens: [
    { id: 'f1eval', l: ['Objek dan imej', 'Objects and images'], g() {
      const a = R.nz(2, 6) * R.sign(), b = R.nz(-9, 9), k = R.nz(-4, 5), x0 = R.nz(-5, 6), m = a * x0 + b;
      return one(L(r`Diberi $f(x)=${poly([a, b])}$, cari imej bagi $${k}$ dan objek yang mempunyai imej $${m}$.`, r`Given $f(x)=${poly([a, b])}$, find the image of $${k}$ and the object whose image is $${m}$.`),
        [F.num(a * k + b, { p: `f(${k})=` }), F.num(x0, { p: L(r`\text{objek}=`, r`\text{object}=`) })], 2,
        [r`$f(${k})=${a}${pr(k) === String(k) ? `(${k})` : pr(k)}${sg(b)}=${a * k + b}$`, r`$${poly([a, b])}=${m}$`, r`$${a}x=${m - b}$`, r`$x=${x0}$`], { chk: () => a * x0 + b === m }); } },
    { id: 'f1comp', l: ['Fungsi gubahan', 'Composite functions'], g() {
      const a = R.nz(2, 5) * R.sign(), b = R.nz(-7, 7), c = R.int(1, 3), d = R.nz(-6, 6), first = R.int(0, 1);
      const f = poly([a, b]), g = poly([c, 0, d]);
      const res = first ? [a * c, 0, a * d + b] : [c * a * a, 2 * c * a * b, c * b * b + d];
      return one(L(r`Diberi $f(x)=${f}$ dan $g(x)=${g}$. Cari $${first ? 'fg' : 'gf'}(x)$ dalam bentuk teringkas.`, r`Given $f(x)=${f}$ and $g(x)=${g}$. Find $${first ? 'fg' : 'gf'}(x)$ in its simplest form.`),
        F.expr(poly(res), poly(res), { p: `${first ? 'fg' : 'gf'}(x)=` }), 2,
        first ? [r`$fg(x)=f(${g})$`, r`$=${a}(${g})${sg(b)}$`, r`$=${poly(res)}$`] : [r`$gf(x)=g(${f})$`, r`$=${co(c, `(${f})^2`)}${sg(d)}$`, r`$=${co(c, `(${poly([a * a, 2 * a * b, b * b])})`)}${sg(d)}$`, r`$=${poly(res)}$`],
        { chk: () => [1.3, -2.1].every((x) => near(at(res, x), first ? a * (c * x * x + d) + b : c * (a * x + b) ** 2 + d)) }); } },
    { id: 'f1inner', l: ['Cari fungsi yang hilang', 'Find the missing function'], g() {
      const a = R.int(2, 5), b = R.nz(-7, 7), c = R.nz(1, 4), d = R.nz(-5, 5), gg = poly([c, d]), fg = [a * c, a * d + b];
      if (R.int(0, 1)) return one(L(r`Diberi $f(x)=${poly([a, b])}$ dan $fg(x)=${poly(fg)}$. Cari $g(x)$.`, r`Given $f(x)=${poly([a, b])}$ and $fg(x)=${poly(fg)}$. Find $g(x)$.`),
        F.expr(gg, gg, { p: 'g(x)=' }), 3, [r`$f[g(x)]=${poly(fg)}$`, r`$${a}g(x)${sg(b)}=${poly(fg)}$`, r`$${a}g(x)=${poly([fg[0], fg[1] - b])}$`, r`$g(x)=${gg}$`], { chk: () => near(a * (c * 1.7 + d) + b, at(fg, 1.7)) });
      return one(L(r`Diberi $g(x)=${gg}$ dan $fg(x)=${poly(fg)}$. Cari $f(x)$.`, r`Given $g(x)=${gg}$ and $fg(x)=${poly(fg)}$. Find $f(x)$.`),
        F.expr(poly([a, b]), poly([a, b]), { p: 'f(x)=' }), 3, [L(r`Katakan $y=${gg}$, maka $x=${c === 1 ? poly([1, -d], 'y') : r`\frac{${poly([1, -d], 'y')}}{${c}}`}$`, r`Let $y=${gg}$, so $x=${c === 1 ? poly([1, -d], 'y') : r`\frac{${poly([1, -d], 'y')}}{${c}}`}$`),
          r`$f(y)=${fg[0]}\left(${c === 1 ? poly([1, -d], 'y') : r`\frac{${poly([1, -d], 'y')}}{${c}}`}\right)${sg(fg[1])}$`, r`$f(y)=${a}(${poly([1, -d], 'y')})${sg(fg[1])}=${poly([a, b], 'y')}$`, r`$f(x)=${poly([a, b])}$`], { chk: () => near(a * (c * 1.7 + d) + b, at(fg, 1.7)) }); } },
    { id: 'f1inv', l: ['Fungsi songsang', 'Inverse functions'], g() {
      const [a, b, c, d] = R.until(() => { const q = [R.int(1, 5), R.nz(-7, 7), R.int(1, 3), R.nz(-6, 6)]; return q[0] * q[3] - q[1] * q[2] && gcd(q[0], q[1]) === 1 && gcd(q[2], q[3]) === 1 && q; });
      const inv = `(${-d}*x+${b})/(${c}*x-${a})`, itex = r`\frac{${b > 0 ? `${b}${sg(-d, 'x')}` : poly([-d, b])}}{${poly([c, -a])}}`;
      const n = (x) => (-d * x + b) / (c * x - a);
      return one(L(r`Diberi $f(x)=\dfrac{${poly([a, b])}}{${poly([c, d])}},\ x\neq ${fr(-d, c)}$. Cari $f^{-1}(x)$.`, r`Given $f(x)=\dfrac{${poly([a, b])}}{${poly([c, d])}},\ x\neq ${fr(-d, c)}$. Find $f^{-1}(x)$.`),
        F.expr(inv.replace(/--/g, '+').replace(/\+-/g, '-').replace(/-(-)/g, '+'), itex + r`,\ x\neq ${fr(a, c)}`, { p: 'f^{-1}(x)=' }), 3,
        [L(r`Katakan $y=\frac{${poly([a, b])}}{${poly([c, d])}}$`, r`Let $y=\frac{${poly([a, b])}}{${poly([c, d])}}$`), r`$y(${poly([c, d])})=${poly([a, b])}$`, r`$${co(c, 'xy')}${sg(-a, 'x')}=${b > 0 ? `${b}${sg(-d, 'y')}` : poly([-d, b], 'y')}$`, r`$x(${poly([c, -a], 'y')})=${b > 0 ? `${b}${sg(-d, 'y')}` : poly([-d, b], 'y')}$`, r`$f^{-1}(x)=${itex}$`],
        { chk: () => [1.37, 7.9].every((x) => near((a * n(x) + b) / (c * n(x) + d), x)) }); } },
    { id: 'f1abs', l: ['Fungsi nilai mutlak', 'Absolute value functions'], g() {
      const a = R.int(1, 3), h = R.int(1, 4), b = -a * h, p = h - R.int(2, 4), q = R.until(() => { const v = h + R.int(1, 5); return v - h !== h - p && v; });
      const hi = Math.max(a * (h - p), a * (q - h)), f = (x) => Math.abs(a * x + b);
      return one(L(r`Fungsi $f(x)=|${poly([a, b])}|$ ditakrifkan pada domain $${p}\le x\le ${q}$. Nyatakan julat $f$.`, r`The function $f(x)=|${poly([a, b])}|$ is defined for the domain $${p}\le x\le ${q}$. State the range of $f$.`),
        F.range(`0<=y<=${hi}`, r`0\le f(x)\le ${hi}`, { h: '0 <= f(x) <= 5' }), 3,
        [r`$f(${p})=|${a * p + b}|=${f(p)}$`, r`$f(${q})=|${a * q + b}|=${f(q)}$`, L(r`$f(x)=0$ apabila $x=${h}$, iaitu di dalam domain.`, r`$f(x)=0$ when $x=${h}$, which is inside the domain.`), G.plot({ x: [Math.min(p, 0) - 1, q + 1], y: [-1, hi * 1.15], w: 300, h: 210, fns: [{ f, dom: [p, q] }], pts: [{ x: p, y: f(p), l: `(${p}, ${f(p)})`, p: p < 0 ? 'ne' : 'n' }, { x: q, y: f(q), l: `(${q}, ${f(q)})`, p: 'nw' }] }), L(r`Julat: $0\le f(x)\le ${hi}$`, r`Range: $0\le f(x)\le ${hi}$`)],
        { chk: () => { let m = 0; for (let i = 0; i <= 1000; i++) m = Math.max(m, f(p + ((q - p) * i) / 1000)); return near(m, hi) && f(h) === 0; } }); } },
    { id: 'f1iter', l: ['Cari pemalar daripada f²', 'Constants from f²'], g() {
      const a = R.int(2, 5), b = R.nz(-6, 6);
      return one(L(r`Diberi $f(x)=ax+b$, dengan $a>0$, dan $f^2(x)=${poly([a * a, a * b + b])}$. Cari nilai $a$ dan nilai $b$.`, r`Given $f(x)=ax+b$, where $a>0$, and $f^2(x)=${poly([a * a, a * b + b])}$. Find the values of $a$ and $b$.`),
        [F.num(a, { p: 'a=' }), F.num(b, { p: 'b=' })], 3, [r`$f^2(x)=a(ax+b)+b=a^2x+ab+b$`, r`$a^2=${a * a}$`, L(r`$a=${a}$ kerana $a>0$`, r`$a=${a}$ because $a>0$`), r`$${a}b+b=${a * b + b}$`, r`$b=${b}$`], { chk: () => near(a * (a * 3 + b) + b, a * a * 3 + a * b + b) }); } },
  ],
});

/* ================= 2. FUNGSI KUADRATIK ================= */
const quadFig = (a, b, c, o = {}) => { const h = -b / (2 * a), k = c - (b * b) / (4 * a), w = o.w || Math.max(2.5, Math.sqrt(Math.abs(k / a)) * 1.35), lo = Math.min(h - w, o.zero === false ? h - w : -0.5), hi = Math.max(h + w, 0.5), f = (x) => a * x * x + b * x + c; return G.plot({ x: [lo, hi], y: autoY(f, lo, hi), w: 320, h: 230, fns: [{ f, l: o.l }], ...o.x }); };
chapter({
  id: 't4b2', f: 4, n: 2, t: ['Fungsi Kuadratik', 'Quadratic Functions'], s: ['punca, pembezalayan, ketaksamaan, verteks', 'roots, discriminant, inequalities, vertex'],
  notes: () => N.h('Menyelesaikan persamaan kuadratik', 'Solving quadratic equations')
    + N.f([[L('rumus', 'formula'), r`x=\frac{-b\pm\sqrt{b^2-4ac}}{2a}`], [L('hasil tambah punca', 'sum of roots'), r`\alpha+\beta=-\frac{b}{a}`], [L('hasil darab punca', 'product of roots'), r`\alpha\beta=\frac{c}{a}`], [L('persamaan daripada punca', 'equation from roots'), r`x^2-(\alpha+\beta)x+\alpha\beta=0`]])
    + N.ex('f2solve') + N.ex('f2roots')
    + N.h('Jenis punca', 'Types of roots')
    + N.p(r`Nilai <b>pembezalayan</b> $b^2-4ac$ menentukan bilangan titik persilangan parabola dengan paksi-$x$.`, r`The <b>discriminant</b> $b^2-4ac$ decides how many times the parabola meets the $x$-axis.`)
    + N.figs([[quadFig(1, -4, 3, { w: 2.4 }), r`$b^2-4ac>0$`], [quadFig(1, -4, 4, { w: 2.4 }), r`$b^2-4ac=0$`], [quadFig(1, -4, 5.5, { w: 2.4 }), r`$b^2-4ac<0$`]])
    + N.ex('f2disc')
    + N.h('Bentuk verteks', 'Vertex form')
    + N.p(r`Tulis $f(x)=a(x-h)^2+k$. Verteks ialah $(h,k)$ dan paksi simetri ialah $x=h$. Jika $a>0$, $k$ ialah nilai minimum. Jika $a<0$, $k$ ialah nilai maksimum.`, r`Write $f(x)=a(x-h)^2+k$. The vertex is $(h,k)$ and the axis of symmetry is $x=h$. If $a>0$, $k$ is the minimum value. If $a<0$, $k$ is the maximum value.`)
    + N.ex('f2vertex')
    + N.h('Ketaksamaan kuadratik', 'Quadratic inequalities')
    + N.p(r`Cari punca dahulu, lakar parabola, kemudian baca bahagian graf yang dikehendaki. Bagi $a>0$: $(x-p)(x-q)<0$ memberi $p<x<q$, dan $(x-p)(x-q)>0$ memberi $x<p$ atau $x>q$.`, r`Find the roots, sketch the parabola, then read off the part you need. For $a>0$: $(x-p)(x-q)<0$ gives $p<x<q$, and $(x-p)(x-q)>0$ gives $x<p$ or $x>q$.`)
    + N.ex('f2ineq')
    + N.bad([L('Tidak menyamakan persamaan kepada sifar sebelum menggunakan rumus.', 'Not setting the equation equal to zero before using the formula.'), L(r`Menulis $-2>x>5$. Dua selang berasingan mesti ditulis $x<-2$ atau $x>5$.`, r`Writing $-2>x>5$. Two separate intervals must be written $x<-2$ or $x>5$.`), L(r`Lupa menukar arah tanda ketaksamaan apabila mendarab dengan nombor negatif.`, 'Forgetting to flip the inequality sign when multiplying by a negative number.')]),
  gens: [
    { id: 'f2solve', l: ['Selesaikan dengan rumus', 'Solve by formula'], g() {
      const [a, b, c] = R.until(() => { const q = [R.int(1, 4), R.nz(-9, 9), R.nz(-9, 9)], d = q[1] ** 2 - 4 * q[0] * q[2]; return d > 0 && !isSq(d) && gcd(gcd(q[0], q[1]), q[2]) === 1 && q; });
      const d = b * b - 4 * a * c, x1 = (-b + Math.sqrt(d)) / (2 * a), x2 = (-b - Math.sqrt(d)) / (2 * a);
      return one(L(r`Selesaikan $${poly([a, b, c])}=0$. ${DP(3)}`, r`Solve $${poly([a, b, c])}=0$. ${DP(3)}`), F.set([x1, x2], { dp: 3, p: 'x=' }), 3,
        [r`$a=${a},\ b=${b},\ c=${c}$`, r`$x=\frac{-(${b})\pm\sqrt{(${b})^2-4(${a})(${c})}}{2(${a})}$`, r`$x=\frac{${-b}\pm\sqrt{${d}}}{${2 * a}}$`, r`$x=${fx(x1, 3)},\ x=${fx(x2, 3)}$`], { chk: () => [x1, x2].every((x) => Math.abs(at([a, b, c], x)) < 1e-9) }); } },
    { id: 'f2roots', l: ['Bentuk persamaan daripada punca', 'Form an equation from roots'], g() {
      const [b, c] = R.until(() => { const q = [R.nz(-7, 7), R.nz(-8, 8)]; return q[0] ** 2 - 4 * q[1] > 0 && !isSq(q[0] ** 2 - 4 * q[1]) && q; }), S = -b, P = c, k = R.int(2, 4), add = R.int(0, 1);
      const S2 = add ? S + 2 * k : k * S, P2 = add ? P + k * S + k * k : k * k * P, q = poly([1, -S2, P2]), nm = add ? r`\alpha+${k}\ \text{${L('dan', 'and')}}\ \beta+${k}` : r`${k}\alpha\ \text{${L('dan', 'and')}}\ ${k}\beta`;
      return one(L(r`$\alpha$ dan $\beta$ ialah punca persamaan $${poly([1, b, c])}=0$. Bentukkan persamaan kuadratik yang mempunyai punca $${nm}$.`, r`$\alpha$ and $\beta$ are the roots of $${poly([1, b, c])}=0$. Form the quadratic equation whose roots are $${nm}$.`),
        F.eq(`${q}=0`.replace(/[{}]/g, ''), q + '=0', { h: 'x^2 + 3x - 10 = 0' }), 4,
        [r`$\alpha+\beta=${S},\quad \alpha\beta=${P}$`, add ? r`$(\alpha+${k})+(\beta+${k})=${S}+${2 * k}=${S2}$` : r`$${k}\alpha+${k}\beta=${k}(${S})=${S2}$`, add ? r`$(\alpha+${k})(\beta+${k})=\alpha\beta+${k}(\alpha+\beta)+${k * k}=${P}+${k}(${S})+${k * k}=${P2}$` : r`$(${k}\alpha)(${k}\beta)=${k * k}(${P})=${P2}$`, r`$${q}=0$`],
        { chk: () => { const d = Math.sqrt(b * b - 4 * c); return [(-b + d) / 2, (-b - d) / 2].every((x) => Math.abs(at([1, -S2, P2], add ? x + k : k * x)) < 1e-8); } }); } },
    { id: 'f2ineq', l: ['Ketaksamaan kuadratik', 'Quadratic inequalities'], g() {
      const [p, q] = R.until(() => { const v = [R.int(-6, 4), R.int(-3, 8)]; return v[0] < v[1] && v; }), op = R.pick(['<', '>', r`\le`, r`\ge`]), s = { '<': '<', '>': '>', [r`\le`]: '<=', [r`\ge`]: '>=' }[op], inn = s[0] === '<', e = s.length > 1, le = e ? r`\le` : '<', ge = e ? r`\ge` : '>', l = e ? '<=' : '<';
      const c = [1, -(p + q), p * q], ans = inn ? r`${p}${le} x${le} ${q}` : r`x${le} ${p}\ \text{${L('atau', 'or')}}\ x${ge} ${q}`;
      const f = (x) => (x === 0 ? 'x' : poly([1, -x]));
      return one(L(r`Cari julat nilai $x$ bagi $${poly(c)}${op} 0$.`, r`Find the range of values of $x$ for which $${poly(c)}${op} 0$.`), F.range(inn ? `${p}${l}x${l}${q}` : `x${l}${p} or x${e ? '>=' : '>'}${q}`, ans, { h: 'x < -2, x > 5' }), 3,
        [r`$(${f(p)})(${f(q)})${op} 0$`, L(r`Punca: $x=${p}$ dan $x=${q}$`, r`Roots: $x=${p}$ and $x=${q}$`), G.plot({ x: [Math.min(p - 1.5, -1), Math.max(q + 1.5, 1)], y: autoY((x) => at(c, x), p - 1.2, q + 1.2), w: 300, h: 190, fns: [{ f: (x) => at(c, x) }], area: inn ? [{ f: (x) => at(c, x), a: p, b: q }] : [{ f: (x) => at(c, x), a: p - 1.2, b: p }, { f: (x) => at(c, x), a: q, b: q + 1.2 }], pts: [{ x: p, y: 0, open: !e }, { x: q, y: 0, open: !e }] }), L(r`Graf berada ${inn ? 'di bawah' : 'di atas'} paksi-$x$ apabila $${ans}$`, r`The graph is ${inn ? 'below' : 'above'} the $x$-axis when $${ans}$`)],
        { chk: () => [p - 1, (p + q) / 2, q + 1].every((x) => { const v = at(c, x); return (inn ? v < 0 : v > 0) === (inn ? x > p && x < q : x < p || x > q); }) }); } },
    { id: 'f2disc', l: ['Pembezalayan', 'Discriminant'], g() {
      const m = R.int(1, 6), a = R.pick([1, 1, 2]), c = a * m * m; // ax^2 + kx + am^2: k^2 = 4a^2m^2
      const K = 2 * a * m, ty = R.int(0, 2);
      const T = [L('dua punca nyata yang sama', 'two equal real roots'), L('dua punca nyata yang berbeza', 'two different real roots'), L('tiada punca nyata', 'no real roots')][ty];
      const f = ty === 0 ? F.set([K, -K], { p: 'k=' }) : ty === 1 ? F.range(`k<-${K} or k>${K}`, r`k<-${K}\ \text{${L('atau', 'or')}}\ k>${K}`, { h: 'k < -3, k > 3' }) : F.range(`-${K}<k<${K}`, r`-${K}<k<${K}`, { h: '-3 < k < 3' });
      return one(L(r`Persamaan $${co(a, 'x^2')}+kx+${c}=0$ mempunyai ${T}. Cari ${ty ? 'julat nilai' : 'nilai-nilai'} $k$.`, r`The equation $${co(a, 'x^2')}+kx+${c}=0$ has ${T}. Find the ${ty ? 'range of values' : 'values'} of $k$.`), f, 3,
        [r`$b^2-4ac${['=', '>', '<'][ty]} 0$`, r`$k^2-4(${a})(${c})${['=', '>', '<'][ty]} 0$`, r`$k^2${['=', '>', '<'][ty]} ${K * K}$`, ty === 0 ? r`$k=\pm ${K}$` : `$${f.a}$`], { chk: () => K * K === 4 * a * c }); } },
    { id: 'f2vertex', l: ['Penyempurnaan kuasa dua', 'Completing the square'], g() {
      const a = R.pick([1, 2, 3, -1, -2]), h = R.nz(-5, 5), k = R.nz(-9, 9), b = -2 * a * h, c = a * h * h + k;
      return one(L(r`Ungkapkan $f(x)=${poly([a, b, c])}$ dalam bentuk $a(x-h)^2+k$. Nyatakan nilai $a$, $h$ dan $k$ serta jenis nilai $k$.`, r`Express $f(x)=${poly([a, b, c])}$ in the form $a(x-h)^2+k$. State $a$, $h$ and $k$, and the type of value $k$ is.`),
        [F.num(a, { p: 'a=' }), F.num(h, { p: 'h=' }), F.num(k, { p: 'k=' }), F.mc(a > 0 ? [L('minimum', 'minimum'), L('maksimum', 'maximum')] : [L('maksimum', 'maximum'), L('minimum', 'minimum')], { p: 'k:' })], 4,
        [a === 1 ? null : r`$f(x)=${co(a, `(x^2${sg(-2 * h, 'x')})`)}${sg(c)}$`, r`$f(x)=${co(a, `\\left[(${poly([1, -h])})^2-${h * h}\\right]`)}${sg(c)}$`, r`$f(x)=${co(a, `(${poly([1, -h])})^2`)}${sg(k)}$`, L(r`$a${a > 0 ? '>' : '<'}0$, maka $${k}$ ialah nilai ${a > 0 ? 'minimum' : 'maksimum'} dan verteks ialah $(${h},\ ${k})$`, r`$a${a > 0 ? '>' : '<'}0$, so $${k}$ is a ${a > 0 ? 'minimum' : 'maximum'} value and the vertex is $(${h},\ ${k})$`)],
        { chk: () => [0, 1.5, -2.2].every((x) => near(at([a, b, c], x), a * (x - h) ** 2 + k)) }); } },
    { id: 'f2read', l: ['Baca graf kuadratik', 'Read a quadratic graph'], g() {
      const a = R.pick([1, 2, -1, -2]), h = R.pick([-3, -2, -1, 1, 2, 3]), k = R.nz(-5, 5), c = a * h * h + k, f = (x) => a * (x - h) ** 2 + k, lo = Math.min(0, h) - 2, hi = Math.max(0, h) + 2;
      return one(L(r`Rajah menunjukkan graf $y=a(x-h)^2+k$ dengan verteks $(${h},\ ${k})$ dan melalui $(0,\ ${c})$. Cari nilai $a$, $h$ dan $k$.`, r`The diagram shows the graph of $y=a(x-h)^2+k$ with vertex $(${h},\ ${k})$, passing through $(0,\ ${c})$. Find $a$, $h$ and $k$.`),
        [F.num(a, { p: 'a=' }), F.num(h, { p: 'h=' }), F.num(k, { p: 'k=' })], 3, [r`$h=${h},\ k=${k}$`, r`$${c}=a(0${sg(-h)})^2${sg(k)}$`, r`$${h * h}a=${c - k}$`, r`$a=${a}$`],
        { fig: G.plot({ x: [lo, hi], y: autoY(f, Math.min(0, h) - 0.6, Math.max(0, h) + 0.6, 0.25), w: 300, h: 230, noTicks: true, noGrid: true, fns: [{ f }], pts: [{ x: h, y: k, l: `(${h}, ${k})`, p: a > 0 ? 's' : 'n' }, { x: 0, y: c, l: `(0, ${c})`, p: h > 0 ? 'w' : 'e' }] }).replace(/−/g, '-'), chk: () => f(0) === c }); } },
  ],
});

/* ================= 3. SISTEM PERSAMAAN ================= */
const lin3 = (c, n = ['x', 'y', 'z']) => { let s = ''; c.forEach((k, i) => { if (k) s += s ? sg(k, n[i]) : co(k, n[i]); }); return s; };
chapter({
  id: 't4b3', f: 4, n: 3, t: ['Sistem Persamaan', 'Systems of Equations'], s: ['tiga pemboleh ubah, linear dan tak linear', 'three variables, linear and non-linear'],
  notes: () => N.h('Tiga pemboleh ubah', 'Three variables')
    + N.p('Setiap persamaan linear dalam tiga pemboleh ubah mewakili satu satah. Jika tiga satah bertemu pada satu titik, ada satu penyelesaian. Sistem juga boleh mempunyai penyelesaian tak terhingga banyaknya atau tiada penyelesaian.', 'Each linear equation in three variables represents a plane. If three planes meet at one point there is one solution. A system may also have infinitely many solutions or none.')
    + N.ul([L('Pilih satu pemboleh ubah untuk dihapuskan.', 'Choose one variable to eliminate.'), L('Hapuskan pemboleh ubah itu daripada dua pasang persamaan.', 'Eliminate it from two pairs of equations.'), L('Selesaikan dua persamaan yang tinggal, kemudian gantikan semula.', 'Solve the two equations left, then substitute back.'), L('Semak dalam ketiga-tiga persamaan asal.', 'Check in all three original equations.')])
    + N.ex('f3three')
    + N.h('Satu linear dan satu tak linear', 'One linear and one non-linear')
    + N.p('Jadikan satu pemboleh ubah sebagai perkara rumus dalam persamaan <b>linear</b>, gantikan ke dalam persamaan tak linear, kemudian selesaikan persamaan kuadratik. Jawapan ialah titik persilangan dua graf.', 'Make one variable the subject of the <b>linear</b> equation, substitute into the non-linear one, then solve the quadratic. The answers are the points where the two graphs meet.')
    + N.fig(G.plot({ x: [-6, 6], y: [-6, 6], w: 300, h: 300, fns: [{ f: (x) => Math.sqrt(25 - x * x), dom: [-5, 5], c: 'c1' }, { f: (x) => -Math.sqrt(25 - x * x), dom: [-5, 5], c: 'c1' }, { f: (x) => x + 1, c: 'c2', l: 'y = x + 1', at: 0.4 }], pts: [{ x: 3, y: 4, l: '(3, 4)', p: 'e' }, { x: -4, y: -3, l: '(-4, -3)', p: 'nw' }] }), L('x² + y² = 25 dan y = x + 1 bertemu pada dua titik.', 'x² + y² = 25 and y = x + 1 meet at two points.'))
    + N.ex('f3non') + N.ex('f3dp')
    + N.bad([L('Memberi nilai <i>x</i> sahaja. Setiap <i>x</i> mesti dipasangkan dengan <i>y</i>.', 'Giving only <i>x</i>. Each <i>x</i> must be paired with its <i>y</i>.'), L('Membundarkan terlalu awal. Simpan sekurang-kurangnya 4 tempat perpuluhan semasa mengira.', 'Rounding too early. Keep at least 4 decimal places while working.')]),
  gens: [
    { id: 'f3three', l: ['Tiga persamaan linear', 'Three linear equations'], g() {
      const [x, y, z] = [R.nz(-4, 5), R.nz(-4, 5), R.nz(-4, 5)];
      const [a, b, c, d, e, h] = [R.nz(-3, 4), R.nz(-3, 3), R.nz(2, 4), R.nz(-3, 3), R.nz(-3, 3), R.nz(-3, 3)];
      // z dihapuskan: persamaan 1 mempunyai z sahaja berpekali 1
      const A = [1, a, 1], B = [c, b, d], C = [e, h, d > 0 ? 1 : -1]; const dt = (m) => m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) - m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) + m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0]);
      if (!dt([A, B, C])) return { chk: () => false, parts: [] };
      const v = (k) => k[0] * x + k[1] * y + k[2] * z, r1 = v(A), r2 = v(B), r3 = v(C);
      const p = [B[0] - B[2], B[1] - B[2] * a], P = r2 - B[2] * r1, q = [C[0] - C[2], C[1] - C[2] * a], Q = r3 - C[2] * r1;
      if (!p[0] || !p[1] || !q[0] || !q[1]) return { chk: () => false, parts: [] };
      const dd = p[0] * q[1] - q[0] * p[1];
      return one(L(r`Selesaikan sistem persamaan berikut.`, r`Solve the following system of equations.`) + r`$$\begin{aligned}${lin3(A)}&=${r1}\\ ${lin3(B)}&=${r2}\\ ${lin3(C)}&=${r3}\end{aligned}$$`,
        [F.num(x, { p: 'x=' }), F.num(y, { p: 'y=' }), F.num(z, { p: 'z=' })], 5,
        [L(r`Daripada persamaan pertama: $z=${r1}${sg(-1, 'x')}${sg(-a, 'y')}$`, r`From the first equation: $z=${r1}${sg(-1, 'x')}${sg(-a, 'y')}$`), L(r`Gantikan ke dalam persamaan kedua: $${lin3([...p, 0])}=${P}$`, r`Substitute into the second equation: $${lin3([...p, 0])}=${P}$`), L(r`Gantikan ke dalam persamaan ketiga: $${lin3([...q, 0])}=${Q}$`, r`Substitute into the third equation: $${lin3([...q, 0])}=${Q}$`), L(r`Hapuskan $y$: $${co(dd, 'x')}=${P * q[1] - Q * p[1]}$, maka $x=${x}$`, r`Eliminate $y$: $${co(dd, 'x')}=${P * q[1] - Q * p[1]}$, so $x=${x}$`), r`$${pr(p[0])}(${x})${sg(p[1], 'y')}=${P}$, $y=${y}$`, r`$z=${r1}-(${x})-(${a})(${y})=${z}$`],
        { chk: () => p[0] * x + p[1] * y === P && q[0] * x + q[1] * y === Q && dd !== 0 && dd * x === P * q[1] - Q * p[1] && r1 - x - a * y === z }); } },
    { id: 'f3non', l: ['Linear dan tak linear', 'Linear and non-linear'], g() {
      const m = R.pick([1, -1, 2, -2]), c = R.nz(-4, 5), [x1, x2] = R.until(() => { const q = [R.int(-4, 4), R.int(-4, 4)]; return q[0] < q[1] && q; }), y1 = m * x1 + c, y2 = m * x2 + c;
      const B = R.int(-3, 3), A = -(x1 + x2) - m * (y1 + y2) - B * m, K = x1 * x1 + y1 * y1 + A * x1 + B * y1, k = 1 + m * m, q2 = [k, 2 * m * c + A + B * m, c * c + B * c - K];
      const lhs = 'x^2+y^2' + sg(A, 'x') + sg(B, 'y');
      return one(L(r`Selesaikan persamaan serentak $y=${poly([m, c])}$ dan $${lhs}=${K}$.`, r`Solve the simultaneous equations $y=${poly([m, c])}$ and $${lhs}=${K}$.`), F.pairs([[x1, y1], [x2, y2]], { p: '(x,y):', h: '(1, 2), (3, 4)' }), 5,
        [L(r`Gantikan $y=${poly([m, c])}$:`, r`Substitute $y=${poly([m, c])}$:`) + r` $x^2+(${poly([m, c])})^2${sg(A, 'x')}${B ? sg(B, `(${poly([m, c])})`) : ''}=${K}$`, r`$${poly(q2)}=0$`, r`$${poly([1, q2[1] / k, q2[2] / k])}=0$`, r`$(${x1 ? poly([1, -x1]) : 'x'})(${x2 ? poly([1, -x2]) : 'x'})=0$`, L(r`$x=${x1}$, $y=${y1}$ dan $x=${x2}$, $y=${y2}$`, r`$x=${x1}$, $y=${y1}$ and $x=${x2}$, $y=${y2}$`)],
        { chk: () => [[x1, y1], [x2, y2]].every(([x, y]) => x * x + y * y + A * x + B * y === K && y === m * x + c) && K !== 0 && Math.abs(A) < 22 }); } },
    { id: 'f3dp', l: ['Jawapan perpuluhan', 'Decimal answers'], g() {
      const [a, c, d, x] = R.until(() => { const a = R.int(1, 3), c = R.int(3, 9), d = R.int(3, 14), q = [1 - a + a * a * 1, -(2 * a * c) + c, c * c - d]; const D0 = q[1] ** 2 - 4 * q[0] * q[2]; if (D0 <= 0 || isSq(D0)) return null; const s = Math.sqrt(D0); return [a, c, d, [(-q[1] + s) / (2 * q[0]), (-q[1] - s) / (2 * q[0])], q]; });
      const q = [1 - a + a * a, c - 2 * a * c, c * c - d], D0 = q[1] ** 2 - 4 * q[0] * q[2], ys = x.map((t) => c - a * t);
      return one(L(r`Selesaikan $${co(a, 'x')}+y=${c}$ dan $x^2+xy+y^2=${d}$. ${DP(3)}`, r`Solve $${co(a, 'x')}+y=${c}$ and $x^2+xy+y^2=${d}$. ${DP(3)}`), F.pairs(x.map((t, i) => [t, ys[i]]), { dp: 3, p: '(x,y):', h: '(1.234, 2.345), (3.456, 4.567)' }), 5,
        [r`$y=${c}${sg(-a, 'x')}$`, r`$x^2+x(${c}${sg(-a, 'x')})+(${c}${sg(-a, 'x')})^2=${d}$`, r`$${poly(q)}=0$`, r`$x=\frac{${-q[1]}\pm\sqrt{${D0}}}{${2 * q[0]}}$`, r`$x=${fx(x[0], 3)},\ y=${fx(ys[0], 3)}$`, r`$x=${fx(x[1], 3)},\ y=${fx(ys[1], 3)}$`],
        { chk: () => x.every((t, i) => near(t * t + t * ys[i] + ys[i] ** 2, d)) }); } },
    { id: 'f3rect', l: ['Masalah segi empat tepat', 'Rectangle problem'], g() {
      const [w, l] = R.until(() => { const q = [R.int(3, 14), R.int(5, 22)]; return q[0] < q[1] && q; }), per = 2 * (w + l), A = w * l;
      return one(L(r`Sebuah taman berbentuk segi empat tepat mempunyai perimeter $${per}$ m dan luas $${A}\text{ m}^2$. Cari panjang dan lebarnya, dalam m.`, r`A rectangular garden has a perimeter of $${per}$ m and an area of $${A}\text{ m}^2$. Find its length and width, in m.`), [F.num(l, { p: L(r`\text{panjang}=`, r`\text{length}=`), u: 'm' }), F.num(w, { p: L(r`\text{lebar}=`, r`\text{width}=`), u: 'm' })], 4,
        [r`$2x+2y=${per}\Rightarrow y=${w + l}-x$`, r`$xy=${A}\Rightarrow x(${w + l}-x)=${A}$`, r`$x^2-${w + l}x+${A}=0$`, r`$(x-${l})(x-${w})=0$`, L(r`Panjang $=${l}$ m, lebar $=${w}$ m`, r`Length $=${l}$ m, width $=${w}$ m`)], { chk: () => 2 * (l + w) === per && l * w === A }); } },
    { id: 'f3word', l: ['Masalah tiga harga', 'Three-price problem'], g() {
      const [a, b, c] = [R.int(4, 9), R.int(2, 6), R.int(1, 5)], M0 = [[1, 1, 1], [2, 1, 3], [1, 3, 2]], S = M0.map((m) => m[0] * a + m[1] * b + m[2] * c), n = [L('sebuah buku', 'a book'), L('sebatang pen', 'a pen'), L('sebatang pembaris', 'a ruler')];
      return one(L(r`1 buku, 1 pen dan 1 pembaris berharga RM${S[0]}. 2 buku, 1 pen dan 3 pembaris berharga RM${S[1]}. 1 buku, 3 pen dan 2 pembaris berharga RM${S[2]}. Cari harga ${n.join(', ')}, dalam RM.`, r`1 book, 1 pen and 1 ruler cost RM${S[0]}. 2 books, 1 pen and 3 rulers cost RM${S[1]}. 1 book, 3 pens and 2 rulers cost RM${S[2]}. Find the price of ${n.join(', ')}, in RM.`),
        [F.num(a, { p: L(r`\text{buku}=`, r`\text{book}=`) }), F.num(b, { p: r`\text{pen}=` }), F.num(c, { p: L(r`\text{pembaris}=`, r`\text{ruler}=`) })], 5,
        [r`$x+y+z=${S[0]}\ (1),\quad 2x+y+3z=${S[1]}\ (2),\quad x+3y+2z=${S[2]}\ (3)$`, r`$(2)-(1):\ x+2z=${S[1] - S[0]}\ (4)$`, r`$3(1)-(3):\ 2x+z=${3 * S[0] - S[2]}\ (5)$`, r`$2(5)-(4):\ 3x=${2 * (3 * S[0] - S[2]) - (S[1] - S[0])}\Rightarrow x=${a}$`, r`$z=${3 * S[0] - S[2]}-2(${a})=${c}$`, r`$y=${S[0]}-${a}-${c}=${b}$`],
        { chk: () => 2 * (3 * S[0] - S[2]) - (S[1] - S[0]) === 3 * a && 3 * S[0] - S[2] - 2 * a === c && S[0] - a - c === b }); } },
  ],
});

/* ================= 4. INDEKS, SURD DAN LOGARITMA ================= */
chapter({
  id: 't4b4', f: 4, n: 4, t: ['Indeks, Surd dan Logaritma', 'Indices, Surds and Logarithms'], s: ['hukum, persamaan, menisbahkan penyebut', 'laws, equations, rationalising'],
  notes: () => N.h('Hukum indeks', 'Laws of indices')
    + N.f([['', r`a^m\times a^n=a^{m+n}`], ['', r`a^m\div a^n=a^{m-n}`], ['', r`(a^m)^n=a^{mn}`], ['', r`a^{-n}=\frac{1}{a^n},\quad a^{\frac{m}{n}}=\sqrt[n]{a^m}`]]) + N.ex('f4ind')
    + N.h('Surd', 'Surds')
    + N.p(r`Surd ialah punca kuasa yang tidak boleh ditulis sebagai nombor nisbah, contohnya $\sqrt2$. $\sqrt9$ bukan surd kerana $\sqrt9=3$. Untuk menisbahkan penyebut $a+\sqrt b$, darabkan dengan konjugatnya $a-\sqrt b$.`, r`A surd is a root that cannot be written as a rational number, such as $\sqrt2$. $\sqrt9$ is not a surd because $\sqrt9=3$. To rationalise the denominator $a+\sqrt b$, multiply by its conjugate $a-\sqrt b$.`)
    + N.f([['', r`\sqrt a\times\sqrt b=\sqrt{ab}`], ['', r`\sqrt a\div\sqrt b=\sqrt{\tfrac ab}`], ['', r`(a+\sqrt b)(a-\sqrt b)=a^2-b`]]) + N.ex('f4rat')
    + N.h('Logaritma', 'Logarithms')
    + N.p(r`$\log_a N=x$ sama maksudnya dengan $a^x=N$, dengan $a>0$, $a\neq1$ dan $N>0$. Logaritma nombor negatif atau sifar tidak tertakrif.`, r`$\log_a N=x$ means the same as $a^x=N$, where $a>0$, $a\neq1$ and $N>0$. The logarithm of zero or a negative number is undefined.`)
    + N.f([['', r`\log_a xy=\log_a x+\log_a y`], ['', r`\log_a \frac xy=\log_a x-\log_a y`], ['', r`\log_a x^n=n\log_a x`], [L('tukar asas', 'change of base'), r`\log_a b=\frac{\log_c b}{\log_c a}`]])
    + N.fig(G.plot({ x: [-3, 6], y: [-3, 6], w: 300, h: 280, fns: [{ f: (x) => 2 ** x, l: 'y = 2ˣ', at: 1.5 }, { f: (x) => Math.log2(x), dom: [0.05, 6], c: 'c2', l: 'y = log₂ x', at: 3.6 }, { f: (x) => x, c: 'c0', dash: 1 }] }), L('Graf logaritma ialah pantulan graf eksponen pada y = x.', 'The logarithm graph is the exponential graph reflected in y = x.'))
    + N.ex('f4pq') + N.ex('f4eq') + N.ex('f4exp')
    + N.bad([L(r`$\log(x+y)\neq\log x+\log y$.`, r`$\log(x+y)\neq\log x+\log y$.`), L(r`$\sqrt{a+b}\neq\sqrt a+\sqrt b$.`, r`$\sqrt{a+b}\neq\sqrt a+\sqrt b$.`), L('Tidak menolak jawapan yang menjadikan logaritma negatif atau sifar.', 'Not rejecting an answer that makes the logarithm of a negative number or zero.')]),
  gens: [
    { id: 'f4ind', l: ['Persamaan indeks', 'Index equations'], g() {
      const b = R.pick([2, 3, 5]), [p, q, s, x] = R.until(() => { const v = [R.int(2, 3), R.nz(-4, 5), R.int(1, 2), R.nz(-3, 5)]; return v[0] !== v[2] && v; }), k = p * x + q - s * x; // b^{px+q} = b^{sx+k}
      const P = b ** p, Sx = b ** s;
      return one(L(r`Selesaikan $${P}^{x}\times ${b}^{${q}}=${Sx}^{x}\times ${b}^{${k}}$.`, r`Solve $${P}^{x}\times ${b}^{${q}}=${Sx}^{x}\times ${b}^{${k}}$.`), F.num(x, { p: 'x=' }), 3,
        [r`$${b}^{${p}x}\times ${b}^{${q}}=${b}^{${co(s, 'x')}}\times ${b}^{${k}}$`, r`$${poly([p, q])}=${poly([s, k])}$`, r`$${co(p - s, 'x')}=${k - q}$`, r`$x=${x}$`], { chk: () => near(P ** x * b ** q, Sx ** x * b ** k) && k !== 0 }); } },
    { id: 'f4surd', l: ['Permudahkan surd', 'Simplify surds'], g() {
      const p = R.pick([2, 3, 5, 6, 7]), [a, b, c] = R.until(() => { const q = [R.int(2, 6), R.int(2, 6), R.int(2, 6)]; return new Set(q).size === 3 && q[0] + q[1] !== q[2] && q; }), v = a + b - c;
      return one(L(r`Permudahkan $\sqrt{${a * a * p}}+\sqrt{${b * b * p}}-\sqrt{${c * c * p}}$ dalam bentuk $k\sqrt{${p}}$. Cari nilai $k$.`, r`Simplify $\sqrt{${a * a * p}}+\sqrt{${b * b * p}}-\sqrt{${c * c * p}}$ in the form $k\sqrt{${p}}$. Find the value of $k$.`), F.num(v, { p: 'k=' }), 2,
        [r`$=\sqrt{${a * a}\times ${p}}+\sqrt{${b * b}\times ${p}}-\sqrt{${c * c}\times ${p}}$`, r`$=${a}\sqrt{${p}}+${b}\sqrt{${p}}-${c}\sqrt{${p}}$`, r`$=${co(v, r`\sqrt{${p}}`)}$`, r`$k=${v}$`], { chk: () => near(Math.sqrt(a * a * p) + Math.sqrt(b * b * p) - Math.sqrt(c * c * p), v * Math.sqrt(p)) }); } },
    { id: 'f4rat', l: ['Menisbahkan penyebut', 'Rationalise the denominator'], g() {
      const [a, b, k, m, s] = R.until(() => { const a = R.int(2, 5), b = R.pick([2, 3, 5, 6, 7]), m = a * a - b; if (!m) return null; return [a, b, Math.abs(m) * R.int(1, 3), m, R.sign()]; });
      const A = (k * a) / m, B = (-s * k) / m, den = r`${a}${s > 0 ? '+' : '-'}\sqrt{${b}}`, con = r`${a}${s > 0 ? '-' : '+'}\sqrt{${b}}`, sB = sg(B, r`\sqrt{${b}}`);
      return one(L(r`Nisbahkan penyebut $\dfrac{${k}}{${den}}$ dan permudahkan.`, r`Rationalise the denominator of $\dfrac{${k}}{${den}}$ and simplify.`), F.expr(`${A}+(${B})*sqrt(${b})`, A + sB, { noRoot: 1, vars: [], h: '2 + 3√5' }), 3,
        [r`$=\frac{${k}}{${den}}\times\frac{${con}}{${con}}$`, r`$=\frac{${k}(${con})}{${a * a}-${b}}$`, r`$=\frac{${k}(${con})}{${m}}$`, r`$=${A}${sB}$`], { chk: () => near(k / (a + s * Math.sqrt(b)), A + B * Math.sqrt(b)) }); } },
    { id: 'f4pq', l: ['Logaritma dalam sebutan p dan q', 'Logarithms in terms of p and q'], g() {
      const a = R.pick(['a', 'm']), [i, j, k] = R.until(() => { const q = [R.int(0, 3), R.int(0, 2), R.int(-2, 2)]; return q[0] + q[1] > 1 && q[0] && q[1] && q; }), n = 2 ** i * 3 ** j, arg = k > 0 ? `${n}${a}${k > 1 ? `^{${k}}` : ''}` : k < 0 ? r`\frac{${n}}{${a}${k < -1 ? `^{${-k}}` : ''}}` : String(n), ans = `${co(i, 'p')}${sg(j, 'q')}${sg(k)}`;
      return one(L(r`Diberi $\log_${a}2=p$ dan $\log_${a}3=q$. Ungkapkan $\log_${a}${k < 0 ? `\\left(${arg}\\right)` : ` ${arg}`}$ dalam sebutan $p$ dan $q$.`, r`Given $\log_${a}2=p$ and $\log_${a}3=q$. Express $\log_${a}${k < 0 ? `\\left(${arg}\\right)` : ` ${arg}`}$ in terms of $p$ and $q$.`), F.expr(ans, ans, { vars: ['p', 'q'], h: '2p + q - 1' }), 3,
        [r`$${n}=2^{${i}}\times 3^{${j}}$`, r`$=${co(i, `\\log_${a}2`)}${sg(j, `\\log_${a}3`)}${k ? sg(k, `\\log_${a}${a}`) : ''}$`, r`$=${ans}$`], { chk: () => { const A = 7.3, p = Math.log(2) / Math.log(A), q = Math.log(3) / Math.log(A); return near(Math.log(n * A ** k) / Math.log(A), i * p + j * q + k); } }); } },
    { id: 'f4eq', l: ['Persamaan logaritma', 'Logarithmic equations'], g() {
      // log_b (x+u) + log_b (x+v) = d, punca x0 sah
      const [b, u, v, d, x0, y0] = R.until(() => { const b = R.pick([2, 3, 6]), d = R.int(1, 3), N0 = b ** d, u = R.int(-4, 6), v = R.int(-4, 6); if (u === v) return null; const D0 = (u + v) ** 2 - 4 * (u * v - N0); if (!isSq(D0)) return null; const x = (-(u + v) + Math.sqrt(D0)) / 2, y = (-(u + v) - Math.sqrt(D0)) / 2; return Number.isInteger(x) && x + u > 0 && x + v > 0 && !(y + u > 0 && y + v > 0) && x !== 0 && [b, u, v, d, x, y]; });
      const lg = (w) => (w ? r`\log_${b}(x${sg(w)})` : r`\log_${b}x`), t = (w) => (w ? `(x${sg(w)})` : 'x');
      return one(L(r`Selesaikan $${lg(u)}+${lg(v)}=${d}$.`, r`Solve $${lg(u)}+${lg(v)}=${d}$.`), F.num(x0, { p: 'x=' }), 4,
        [r`$\log_${b}${t(u)}${t(v)}=${d}$`, r`$${t(u)}${t(v)}=${b}^{${d}}=${b ** d}$`, r`$${poly([1, u + v, u * v - b ** d])}=0$`, r`$x=${x0}$ ${L('atau', 'or')} $x=${y0}$`, L(r`$x=${y0}$ ditolak kerana menjadikan logaritma nombor negatif. Maka $x=${x0}$.`, r`$x=${y0}$ is rejected because it gives the logarithm of a negative number. So $x=${x0}$.`)],
        { chk: () => near((Math.log(x0 + u) + Math.log(x0 + v)) / Math.log(b), d) }); } },
    { id: 'f4base', l: ['Tukar asas', 'Change of base'], g() {
      const b = R.pick([2, 3]), e = 2 * R.int(1, 3), n = 2, s = e + e / n; // log_b x + log_{b^2} x
      return one(L(r`Selesaikan $\log_${b}x+\log_{${b ** n}}x=${s}$.`, r`Solve $\log_${b}x+\log_{${b ** n}}x=${s}$.`), F.num(b ** e, { p: 'x=' }), 3,
        [r`$\log_{${b ** n}}x=\frac{\log_${b}x}{\log_${b}${b ** n}}=\frac{\log_${b}x}{${n}}$`, r`$\frac{3}{2}\log_${b}x=${s}$`, r`$\log_${b}x=${e}$`, r`$x=${b}^{${e}}=${b ** e}$`], { chk: () => near(Math.log(b ** e) / Math.log(b) + Math.log(b ** e) / Math.log(b ** n), s) }); } },
    { id: 'f4exp', l: ['Selesaikan dengan log', 'Solve using logs'], g() {
      const [a, b, k] = R.until(() => { const q = [R.int(2, 5), R.int(2, 9), R.nz(-2, 3)]; return Math.abs(2 * Math.log(q[0]) - Math.log(q[1])) > 0.1 && !(q[0] === 2 && [2, 4, 8].includes(q[1])) && !(q[0] === 3 && [3, 9].includes(q[1])) && q[0] !== q[1] && !(q[0] === 4 && [2, 4, 8].includes(q[1])) && q; });
      const x = (-k * Math.log(a)) / (2 * Math.log(a) - Math.log(b)), la = Math.log10(a), lb = Math.log10(b);
      return one(L(r`Selesaikan $${a}^{${poly([2, k])}}=${b}^{x}$. ${DP(3)}`, r`Solve $${a}^{${poly([2, k])}}=${b}^{x}$. ${DP(3)}`), F.num(x, { dp: 3, p: 'x=' }), 3,
        [r`$(${poly([2, k])})\log_{10}${a}=x\log_{10}${b}$`, r`$2x\log_{10}${a}-x\log_{10}${b}=${co(-k, r`\log_{10}${a}`)}$`, r`$x=\frac{${co(-k, r`\log_{10}${a}`)}}{2\log_{10}${a}-\log_{10}${b}}$`, r`$x\approx${fx(x, 3)}$`], { chk: () => near((2 * x + k) * la, x * lb) }); } },
    { id: 'f4quad', l: ['Persamaan indeks jadi kuadratik', 'Index equation as a quadratic'], g() {
      const b = R.pick([2, 3]), [m, n] = R.until(() => { const q = [R.int(0, 3), R.int(1, 4)]; return q[0] < q[1] && b ** q[1] < 100 && q; }), S = b ** m + b ** n, P = b ** (m + n);
      return one(L(r`Selesaikan $${b * b}^{x}-${S}(${b}^{x})+${P}=0$.`, r`Solve $${b * b}^{x}-${S}(${b}^{x})+${P}=0$.`), F.set([m, n], { p: 'x=' }), 4, [L(r`Katakan $u=${b}^x$, maka $${b * b}^x=u^2$`, r`Let $u=${b}^x$, so $${b * b}^x=u^2$`), r`$u^2-${S}u+${P}=0$`, r`$(u-${b ** m})(u-${b ** n})=0$`, r`$${b}^x=${b ** m}$ ${L('atau', 'or')} $${b}^x=${b ** n}$`, r`$x=${m},\ x=${n}$`], { chk: () => [m, n].every((x) => near(b ** (2 * x) - S * b ** x + P, 0)) }); } },
  ],
});

/* ================= 5. JANJANG ================= */
chapter({
  id: 't4b5', f: 4, n: 5, t: ['Janjang', 'Progressions'], s: ['aritmetik, geometri, ketakterhinggaan', 'arithmetic, geometric, sum to infinity'],
  notes: () => N.table([[L('', ''), L('Janjang aritmetik (JA)', 'Arithmetic (AP)'), L('Janjang geometri (JG)', 'Geometric (GP)')], [L('Ciri', 'Pattern'), L('tambah beza sepunya $d$', 'add common difference $d$'), L('darab nisbah sepunya $r$', 'multiply by common ratio $r$')], [L('Uji', 'Test'), '$d=T_{n+1}-T_n$', r`$r=\frac{T_{n+1}}{T_n}$`], [L('Sebutan ke-$n$', '$n$th term'), '$T_n=a+(n-1)d$', '$T_n=ar^{n-1}$'], [L('Hasil tambah', 'Sum'), r`$S_n=\frac n2[2a+(n-1)d]$`, r`$S_n=\frac{a(r^n-1)}{r-1}$`]])
    + N.p(r`Rumus yang berguna untuk kedua-duanya: $T_n=S_n-S_{n-1}$. Hasil tambah dari sebutan ke-$m$ hingga ke-$n$ ialah $S_n-S_{m-1}$.`, r`Useful for both: $T_n=S_n-S_{n-1}$. The sum from the $m$th to the $n$th term is $S_n-S_{m-1}$.`)
    + N.ex('f5ap') + N.ex('f5range') + N.ex('f5gp')
    + N.h('Hasil tambah hingga ketakterhinggaan', 'Sum to infinity')
    + N.p(r`Jika $|r|<1$, sebutan semakin menghampiri sifar dan hasil tambah menuju satu nilai.`, r`If $|r|<1$, the terms approach zero and the sum approaches a fixed value.`)
    + N.f([['$|r|<1$', r`S_\infty=\frac{a}{1-r}`]])
    + N.fig(G.plot({ x: [0, 9], y: [0, 18], w: 320, h: 210, xl: 'n', yl: 'Sₙ', seg: [[0, 16, 9, 16, 'c3', 1]], pts: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => ({ x: n, y: 16 * (1 - 0.5 ** n), c: 'c1' })), txt: [{ x: 1.7, y: 16.5, t: 'S∞ = 16', c: 'c3' }] }), L('8 + 4 + 2 + 1 + … menghampiri 16', '8 + 4 + 2 + 1 + … approaches 16'))
    + N.ex('f5inf') + N.ex('f5rec')
    + N.bad([L(r`Menggunakan $S_n-S_m$ dan bukannya $S_n-S_{m-1}$ untuk jumlah dari sebutan ke-$m$.`, r`Using $S_n-S_m$ instead of $S_n-S_{m-1}$ for a sum starting at the $m$th term.`), L(r`Menggunakan $S_\infty$ apabila $|r|\ge1$.`, r`Using $S_\infty$ when $|r|\ge1$.`), L(r`Tahun ke-$n$: semak sama ada tahun pertama ialah $T_1$ atau $T_2$.`, r`For year $n$, check whether the first year is $T_1$ or $T_2$.`)]),
  gens: [
    { id: 'f5ap', l: ['Cari a dan d', 'Find a and d'], g() {
      const a = R.nz(-9, 15), d = R.nz(-6, 7), p = R.int(3, 5), q = R.int(7, 12), T = (n) => a + (n - 1) * d;
      return one(L(r`Dalam suatu janjang aritmetik, sebutan ke-${p} ialah $${T(p)}$ dan sebutan ke-${q} ialah $${T(q)}$. Cari sebutan pertama dan beza sepunya.`, r`In an arithmetic progression, term ${p} is $${T(p)}$ and term ${q} is $${T(q)}$. Find the first term and the common difference.`), [F.num(a, { p: 'a=' }), F.num(d, { p: 'd=' })], 3,
        [r`$a+${p - 1}d=${T(p)}\ (1)$`, r`$a+${q - 1}d=${T(q)}\ (2)$`, r`$(2)-(1):\ ${q - p}d=${T(q) - T(p)}$`, r`$d=${d}$`, r`$a=${T(p)}-${p - 1}(${d})=${a}$`], { chk: () => T(p) === a + (p - 1) * d }); } },
    { id: 'f5range', l: ['Jumlah sebahagian sebutan', 'Sum of part of an AP'], g() {
      const a = R.int(2, 12), d = R.int(2, 7), m = R.int(5, 9), n = m + R.int(6, 12), S = (k) => (k / 2) * (2 * a + (k - 1) * d), v = S(n) - S(m - 1);
      return one(L(r`Bagi janjang aritmetik $${a},\ ${a + d},\ ${a + 2 * d},\ldots$, cari hasil tambah dari sebutan ke-${m} hingga sebutan ke-${n}.`, r`For the arithmetic progression $${a},\ ${a + d},\ ${a + 2 * d},\ldots$, find the sum from term ${m} to term ${n}.`), F.num(v), 3,
        [r`$a=${a},\ d=${d}$`, r`$S_{${n}}=\frac{${n}}{2}[2(${a})+${n - 1}(${d})]=${nf(S(n))}$`, r`$S_{${m - 1}}=\frac{${m - 1}}{2}[2(${a})+${m - 2}(${d})]=${nf(S(m - 1))}$`, r`$S_{${n}}-S_{${m - 1}}=${nf(S(n))}-${nf(S(m - 1))}=${nf(v)}$`], { chk: () => { let s = 0; for (let k = m; k <= n; k++) s += a + (k - 1) * d; return s === v; } }); } },
    { id: 'f5count', l: ['Cari bilangan sebutan', 'Find the number of terms'], g() {
      const a = R.int(1, 9), d = 2 * R.int(1, 4), n = R.int(8, 20), S = (n / 2) * (2 * a + (n - 1) * d), h = d / 2, b = a - h;
      return one(L(r`Hasil tambah $n$ sebutan pertama janjang aritmetik $${a},\ ${a + d},\ ${a + 2 * d},\ldots$ ialah ${S}. Cari $n$.`, r`The sum of the first $n$ terms of the arithmetic progression $${a},\ ${a + d},\ ${a + 2 * d},\ldots$ is ${S}. Find $n$.`), F.num(n, { p: 'n=' }), 3,
        [r`$\frac n2[2(${a})+(n-1)(${d})]=${S}$`, r`$${poly([h, b, -S], 'n')}=0$`, r`$(n-${n})(${poly([h, b + h * n], 'n')})=0$`, L(r`$n=${n}$ kerana $n$ mesti integer positif.`, r`$n=${n}$ because $n$ must be a positive integer.`)], { chk: () => near(h * n * n + b * n, S) && near(-n * (b + h * n), -S) && b + h * n > 0 }); } },
    { id: 'f5gp', l: ['Cari a dan r', 'Find a and r'], g() {
      const a = R.pick([2, 3, 4, 5, 6]), k = R.pick([2, 3, -2, -3]), p = R.int(2, 3), q = p + 3, T = (n) => a * k ** (n - 1);
      return one(L(r`Dalam suatu janjang geometri, sebutan ke-${p} ialah $${T(p)}$ dan sebutan ke-${q} ialah $${T(q)}$. Cari sebutan pertama dan nisbah sepunya.`, r`In a geometric progression, term ${p} is $${T(p)}$ and term ${q} is $${T(q)}$. Find the first term and the common ratio.`), [F.num(a, { p: 'a=' }), F.num(k, { p: 'r=' })], 3,
        [r`$ar^{${p - 1}}=${T(p)}\ (1),\quad ar^{${q - 1}}=${T(q)}\ (2)$`, r`$(2)\div(1):\ r^3=${k ** 3}$`, r`$r=${k}$`, r`$a=\frac{${T(p)}}{${p === 2 ? k : `(${k})^{${p - 1}}`}}=${a}$`], { chk: () => near(T(q) / T(p), k ** 3) }); } },
    { id: 'f5inf', l: ['Hasil tambah hingga ketakterhinggaan', 'Sum to infinity'], g() {
      const [n, d] = R.pick([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5], [-1, 2], [-1, 3]]), a = (d - n) * R.int(2, 7), S = (a * d) / (d - n);
      return one(L(r`Sebutan pertama suatu janjang geometri ialah ${a} dan hasil tambah hingga ketakterhinggaan ialah ${S}. Cari nisbah sepunya dan sebutan kedua.`, r`The first term of a geometric progression is ${a} and its sum to infinity is ${S}. Find the common ratio and the second term.`), [F.num(n / d, { p: 'r=' }), F.num((a * n) / d, { p: 'T_2=' })], 3,
        [r`$\frac{${a}}{1-r}=${S}$`, r`$1-r=\frac{${a}}{${S}}=${fr(a, S)}$`, r`$r=${fr(n, d)}$`, r`$T_2=${a}\left(${fr(n, d)}\right)=${fr(a * n, d)}$`], { chk: () => { let s = 0, t = a; for (let i = 0; i < 400; i++) { s += t; t *= n / d; } return near(s, S); } }); } },
    { id: 'f5rec', l: ['Perpuluhan berulang', 'Recurring decimals'], g() {
      const k = R.until(() => { const v = R.int(12, 96); return v % 11 && v; }), g = gcd(k, 99);
      return one(L(r`Tulis perpuluhan berulang $0.${k}${k}${k}\ldots$ sebagai pecahan termudah.`, r`Write the recurring decimal $0.${k}${k}${k}\ldots$ as a fraction in its simplest form.`), F.num(k / 99, { strict: 1, a: fr(k, 99), h: '3/11' }), 3,
        [r`$0.${k}+0.00${k}+0.0000${k}+\ldots$`, r`$a=0.${k},\ r=0.01$`, r`$S_\infty=\frac{0.${k}}{1-0.01}=\frac{0.${k}}{0.99}=\frac{${k}}{99}$`, g > 1 ? r`$=${fr(k, 99)}$` : null], { chk: () => near(k / 99, (k * 1010101) / 1e8, 1e-7) }); } },
    { id: 'f5word', l: ['Masalah gaji dan simpanan', 'Salary and savings'], g() {
      const a = 1200 * R.int(20, 35), p = R.pick([3, 4, 5, 6]), n = R.int(5, 10), q = 1 + p / 100, S = (a * (q ** n - 1)) / (q - 1);
      return one(L(r`Gaji tahunan Farah pada tahun pertama ialah ${RM(a, 0)} dan meningkat ${p}% setiap tahun. Cari jumlah gajinya bagi ${n} tahun pertama, betul kepada RM terhampir.`, r`Farah's annual salary in the first year is ${RM(a, 0)} and it rises by ${p}% each year. Find her total salary for the first ${n} years, to the nearest RM.`), F.num(S, { dp: 0, tol: S * 1e-4, p: r`\text{RM}` }), 3,
        [r`$a=${a},\ r=${nf(q)},\ n=${n}$`, r`$S_{${n}}=\frac{${a}(${nf(q)}^{${n}}-1)}{${nf(q)}-1}$`, r`$\approx ${fx(S, 0)}$`, L(`Jumlah gaji: ${RM(S, 0)}`, `Total salary: ${RM(S, 0)}`)], { chk: () => { let s = 0; for (let i = 0; i < n; i++) s += a * q ** i; return near(s, S); } }); } },
    { id: 'f5sn', l: ['Daripada rumus Sₙ', 'From a formula for Sₙ'], g() {
      const p = R.int(1, 5), q = R.nz(-4, 7), n = R.int(6, 12), d = 2 * p, a = p + q, T = a + (n - 1) * d, S = (k) => p * k * k + q * k;
      return one(L(r`Hasil tambah $n$ sebutan pertama suatu janjang aritmetik ialah $S_n=${poly([p, q, 0], 'n')}$. Cari sebutan pertama dan sebutan ke-${n}.`, r`The sum of the first $n$ terms of an arithmetic progression is $S_n=${poly([p, q, 0], 'n')}$. Find the first term and term ${n}.`), [F.num(a, { p: 'a=' }), F.num(T, { p: `T_{${n}}=` })], 3,
        [r`$a=S_1=${p}${sg(q)}=${a}$`, r`$T_{${n}}=S_{${n}}-S_{${n - 1}}$`, r`$=${S(n)}-${S(n - 1)}=${T}$`], { chk: () => S(n) - S(n - 1) === T && a !== 0 }); } },
  ],
});
