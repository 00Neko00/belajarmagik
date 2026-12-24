/* Tiga permainan ringkas. on(root, selesai(skor)) */
(function () {
  const sh = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const CA = [['Na^+', 1, 'Natrium|Sodium'], ['K^+', 1, 'Kalium|Potassium'], ['NH4^+', 1, 'Ammonium'], ['Mg^2+', 2, 'Magnesium'], ['Ca^2+', 2, 'Kalsium|Calcium'], ['Cu^2+', 2, 'Kuprum(II)|Copper(II)'], ['Zn^2+', 2, 'Zink|Zinc'], ['Fe^3+', 3, 'Ferum(III)|Iron(III)'], ['Al^3+', 3, 'Aluminium']];
  const AN = [['Cl^-', 1, 'klorida|chloride'], ['OH^-', 1, 'hidroksida|hydroxide'], ['NO3^-', 1, 'nitrat|nitrate'], ['SO4^2-', 2, 'sulfat|sulphate'], ['CO3^2-', 2, 'karbonat|carbonate'], ['O^2-', 2, 'oksida|oxide']];
  const gcd = (a, b) => (b ? gcd(b, a % b) : a);
  const part = (ion, n) => { const f = ion.replace(/\^.*/, ''); return n === 1 ? f : (/^[A-Z][a-z]?$/.test(f) ? f : `(${f})`) + n; };
  const salt = (c, a, x = a[1] / gcd(c[1], a[1]), y = c[1] / gcd(c[1], a[1])) => part(c[0], x) + part(a[0], y);
  window.saltFormula = salt; window.IONS = { CA, AN };
  const BAL = ['2H2(g) + O2(g) -> 2H2O(l)', 'N2(g) + 3H2(g) -> 2NH3(g)', '2Mg(s) + O2(g) -> 2MgO(s)', 'CH4(g) + 2O2(g) -> CO2(g) + 2H2O(l)', '2Na(s) + 2H2O(l) -> 2NaOH(aq) + H2(g)', 'Fe2O3(s) + 3CO(g) -> 2Fe(s) + 3CO2(g)', '2Fe(s) + 3Cl2(g) -> 2FeCl3(s)', 'C2H5OH(l) + 3O2(g) -> 2CO2(g) + 3H2O(l)', '2Al(s) + 6HCl(aq) -> 2AlCl3(aq) + 3H2(g)', 'CaCO3(s) + 2HCl(aq) -> CaCl2(aq) + H2O(l) + CO2(g)', '2Pb(NO3)2(s) -> 2PbO(s) + 4NO2(g) + O2(g)', '4NH3(g) + 5O2(g) -> 4NO(g) + 6H2O(l)', 'H2SO4(aq) + 2NaOH(aq) -> Na2SO4(aq) + 2H2O(l)', '2C4H10(g) + 13O2(g) -> 8CO2(g) + 10H2O(l)'];
  window.BAL = BAL;
  let timer = 0; window.stopGame = () => clearInterval(timer);
  const quiz = (secs, next) => ({ // permainan pilihan pantas dengan jam
    html: () => `<div class="card game"><div class="gbar"><b id="gS">0</b><div class="meter"><i id="gT"></i></div><span id="gN"></span></div><div id="gQ"><p>${T(`${secs} saat. Jawab sebanyak yang boleh. Jawapan salah menolak 2 saat.|${secs} seconds. Answer as many as you can. A wrong answer costs 2 seconds.`)}</p><button class="btn primary" id="gGo">${T('Mula|Start')}</button></div></div>`,
    on(r, done) {
      const $ = (i) => r.querySelector(i); $('#gGo').onclick = () => {
        let end = Date.now() + secs * 1000, sc = 0; const ask = () => { const [q, right, wrong] = next(); $('#gQ').innerHTML = `<p class="gq">${q}</p><div class="opts">${sh([right, ...wrong]).map((o) => `<button class="opt">${o}</button>`).join('')}</div>`; const key = $('#gQ').querySelectorAll('.opt'); const R = document.createElement('div'); R.innerHTML = right; key.forEach((b) => { b.onclick = () => { if (b.innerHTML === R.innerHTML) { sc++; $('#gS').textContent = sc; ask(); } else { b.classList.add('no'); b.disabled = true; end -= 2000; } }; }); };
        ask(); clearInterval(timer); timer = setInterval(() => { const l = end - Date.now(); if (!r.isConnected) { clearInterval(timer); return; } $('#gT').style.width = Math.max(0, l / secs / 10) + '%'; $('#gN').textContent = Math.max(0, Math.ceil(l / 1000)) + ' s'; if (l <= 0) { clearInterval(timer); $('#gQ').innerHTML = `<p class="gq">${T(`Masa tamat. Skor: ${sc}|Time is up. Score: ${sc}`)}</p><button class="btn primary" id="gA">${T('Main lagi|Play again')}</button>`; $('#gA').onclick = () => { r.innerHTML = this.html(); this.on(r, done); }; done(sc * 4); } }, 100);
      };
    },
  });
  window.GAMES = {
    simbol: { t: 'Pecut simbol|Symbol sprint', d: 'Padankan simbol unsur dengan namanya sebelum masa tamat.|Match element symbols to names before time runs out.', ...quiz(60, () => { const pool = ELEMENTS.filter((e) => Chem.AR[e.s]); const [a, b, c, d] = sh(pool), n = (e) => (LANG() === 'en' ? e.en : e.ms); return Math.random() < 0.5 ? [a.s, n(a), [b, c, d].map(n)] : [n(a), a.s, [b, c, d].map((x) => x.s)]; }) },
    formula: { t: 'Kilang formula|Formula factory', d: 'Pilih formula yang betul bagi sebatian ion.|Choose the correct formula of the ionic compound.', ...quiz(90, () => { let c, a; do { c = sh(CA)[0]; a = sh(AN)[0]; } while ((c[0] === 'NH4^+' && /^(OH|O\^)/.test(a[0])) || (c[1] === 3 && a[0] === 'CO3^2-')); const right = Chem.render(salt(c, a)), w = new Set(); for (const [x, y] of sh([[1, 1], [1, 2], [2, 1], [2, 3], [3, 2], [1, 3], [3, 1]])) { const f = Chem.render(salt(c, a, x, y)); if (f !== right && w.size < 3) w.add(f); } return [`${T(c[2])} ${T(a[2])}`, right, [...w]]; }) },
    imbang: {
      t: 'Imbang dan menang|Balance and win', d: 'Tetapkan pekali supaya kiri dan kanan sama. Lima persamaan setiap pusingan.|Set the coefficients so left and right match. Five equations a round.',
      html: () => '<div class="card game" id="bg"></div>',
      on(r, done) {
        const set = sh(BAL).slice(0, 5); let i = 0, pts = 0, tries = 0; const box = r.querySelector('#bg');
        const show = () => {
          if (i >= 5) { box.innerHTML = `<p class="gq">${T(`Siap. Skor: ${pts} daripada 15|Done. Score: ${pts} out of 15`)}</p><button class="btn primary" id="gA">${T('Main lagi|Play again')}</button>`; box.querySelector('#gA').onclick = () => this.on(r, done); done(pts * 5); return; }
          tries = 0; const p = Chem.split(set[i]), n = p.left.length, sp = [...p.left, ...p.right].map((x) => x.replace(/^\d+/, '')), co = sp.map(() => 1);
          const draw = (msg = '') => {
            const cnt = (from, to) => { const t = {}; sp.slice(from, to).forEach((x, k) => { const a = Chem.species(x).atoms; for (const e in a) t[e] = (t[e] || 0) + a[e] * co[from + k]; }); return t; }; const L = cnt(0, n), R = cnt(n, sp.length);
            box.innerHTML = `<p>${T('Persamaan|Equation')} ${i + 1} / 5</p><div class="beq">${sp.map((x, k) => `${k === n ? '<span class="bar">→</span>' : k ? '<span class="bar">+</span>' : ''}<span class="bsp"><button data-u="${k}" aria-label="+">+</button><b>${co[k]}</b><button data-v="${k}" aria-label="−">−</button><span>${Chem.render(x)}</span></span>`).join('')}</div><div class="atoms">${Object.keys(L).map((e) => `<span class="${L[e] === R[e] ? 'ok' : ''}">${e}: ${L[e]} | ${R[e]}</span>`).join('')}</div><button class="btn primary" id="gC">${T('Semak|Check')}</button><p aria-live="polite">${msg}</p>`;
            box.querySelectorAll('[data-u]').forEach((b) => { b.onclick = () => { co[b.dataset.u] = Math.min(20, co[b.dataset.u] + 1); draw(); box.querySelector(`[data-u="${b.dataset.u}"]`).focus(); }; }); box.querySelectorAll('[data-v]').forEach((b) => { b.onclick = () => { co[b.dataset.v] = Math.max(1, co[b.dataset.v] - 1); draw(); box.querySelector(`[data-v="${b.dataset.v}"]`).focus(); }; });
            box.querySelector('#gC').onclick = () => { const bal = Object.keys(L).every((e) => L[e] === R[e]), low = co.reduce((a, b) => gcd(a, b)) === 1; if (bal && low) { pts += Math.max(1, 3 - tries); i++; show(); } else { tries++; draw(bal ? T('Seimbang, tetapi ringkaskan pekali.|Balanced, but simplify the coefficients.') : T('Belum seimbang. Lihat kiraan atom.|Not balanced yet. Look at the atom count.')); } };
          }; draw();
        }; show();
      },
    },
  };
})();
