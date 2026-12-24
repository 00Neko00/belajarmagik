/* Sambungan js/pelbagai.js untuk AddMathMagik (dwibahasa). Contoh kiraan datang daripada penjana dalam bab; soalan video daripada s dalam js/pelbagai-isi.js. mx() dalam app.js menukar $...$ kepada KaTeX. */
(function () {
  const ch = (id) => App.chapters.find((c) => c.id === id), L2 = (s) => { const [a, b] = s.split('|'); return b === undefined ? a : App.lang === 'en' ? b : a; };
  const acak = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  /** satu contoh tanpa rajah, dengan langkah yang muat dalam video jika boleh */
  const contoh = (id) => {
    let simpan = null;
    for (const g of [...acak(ch(id).gens), ...acak(ch(id).gens)]) {
      const q = App.make(g, newSeed()); if (q.fig || q.parts.length !== 1 || /<svg|<table/.test((q.stem || '') + q.parts[0].q)) continue;
      const p = q.parts[0], x = { q: mx(`${q.stem ? `${q.stem} ` : ''}${p.q}`), steps: p.s.filter((y, i, a) => y && y !== a[i - 1]).map((y) => mx(y)) };
      if (x.steps.length <= 5) return x; simpan = simpan || x;
    }
    return simpan;
  };
  /** formula LaTeX dan tanda kuasa kepada perkataan, supaya suara peranti membacanya dengan betul */
  const kuasa = (n) => (n === '2' ? L(' kuasa dua ', ' squared ') : n === '3' ? L(' kuasa tiga ', ' cubed ') : `${L(' kuasa ', ' to the power ')}${n} `);
  const kata = (t) => {
    t = t.replace(/\\(?:displaystyle|left|right|,|;|quad|qquad|!)(?![a-z])/g, ' ').replace(/\\(?:text|mathrm|operatorname|underset\{\\sim\})\s*\{([^{}]*)\}/g, ' $1 ').replace(/\\(?:overrightarrow|vec)\{([^{}]*)\}/g, L(' vektor $1 ', ' vector $1 ')).replace(/\^(?:\{\\circ\}|\\circ)/g, L(' darjah', ' degrees'));
    for (let i = 0; i < 4; i++) t = t.replace(/\\[dt]?frac\s*(?:\{([^{}]*)\}|(\w))\s*(?:\{([^{}]*)\}|(\w))/g, (m, a, b, c, d) => ` ${a ?? b}${L(' per ', ' over ')}${c ?? d} `).replace(/\\sqrt\s*(?:\{([^{}]*)\}|(\w))/g, (m, a, b) => `${L(' punca kuasa dua ', ' the square root of ')}${a ?? b} `).replace(/\^(?:\{([^{}]*)\}|(\w))/g, (m, a, b) => kuasa(a ?? b)).replace(/_(?:\{([^{}]*)\}|(\w))/g, (m, a, b) => ` ${a ?? b} `);
    const K = { times: '×', div: '÷', int: L('kamiran', 'the integral of'), infty: L('ketakterhinggaan', 'infinity'), Rightarrow: ', ', Leftrightarrow: ', ', le: L('kurang daripada atau sama dengan', 'is at most'), ge: L('lebih daripada atau sama dengan', 'is at least'), pm: L('tambah atau tolak', 'plus or minus'), cdot: '×', approx: L('lebih kurang', 'is about'), ne: L('tidak sama dengan', 'is not equal to'), neq: L('tidak sama dengan', 'is not equal to') };
    t = t.replace(/\\([A-Za-z]+)/g, (m, k) => ` ${K[k] || k} `); return / (?:begin|end|lim|sum) /.test(t) ? L(' seperti pada skrin ', ' as shown on the screen ') : t.replace(/[{}\\&]/g, ' ').replace(/-/g, '−');
  };
  const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
  const sebut = (h) => {
    const d = document.createElement('i'); d.innerHTML = h;
    d.querySelectorAll('.katex').forEach((x) => { const a = x.querySelector('annotation'); x.replaceWith(` ${a ? kata(a.textContent) : ''} `); });
    d.querySelectorAll('sup').forEach((x) => x.replaceWith(kuasa(x.textContent)));
    return d.innerHTML.replace(/√/g, L(' punca kuasa dua ', ' the square root of ')).replace(/⁻¹/g, L(' songsang', ' inverse')).replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+(?![A-Z])/g, (m) => kuasa([...m].map((x) => SUP.indexOf(x)).join('')));
  };
  PELBAGAI.pasang({
    lg: () => App.lang, tajuk: (id) => ch(id).t.join('|'), warna: () => '#2f5fb3', fmt: (s) => mx(s), latihan: (id) => `#${id}--latihan`, contoh, sebut,
    soal: (id) => { const [q, a, w, y] = acak(PELBAGAI.isi[id].s)[0]; return { q: L2(q), choices: acak([a, ...w]).map(L2), answer: L2(a), why: L2(y) }; },
  });
})();
