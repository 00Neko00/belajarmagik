/* Enjin soalan / question engine.
   Soalan datang daripada bank dalam js/data dan penjana (G, dalam js/gen.js) yang melukis not atau memainkan bunyi.
   Setiap soalan: { q, choices, answer, steps[], accept?, objOnly?, fact, key } */
(function () {
  const L = (a, b) => window.L(a, b);
  // ---------- seeded random (the same set code always gives the same paper) ----------
  function hashStr(s) { let h = 1779033703 ^ s.length; for (let i = 0; i < s.length; i++) { h = Math.imul(h ^ s.charCodeAt(i), 3432918353); h = (h << 13) | (h >>> 19); } return h >>> 0; }
  function mulberry32(a) { return function () { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  let rnd = Math.random;
  const R = {
    seed(s) { rnd = s == null ? Math.random : mulberry32(hashStr(String(s))); },
    r: () => rnd(),
    int: (a, b) => Math.floor(rnd() * (b - a + 1)) + a,
    pick: (a) => a[Math.floor(rnd() * a.length)],
    chance: (p) => rnd() < p,
    shuffle(a) { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; },
  };

  // ---------- "BM|English" ----------
  const two = (s) => { s = String(s); const i = s.indexOf('|'); return i < 0 ? [s, s] : [s.slice(0, i), s.slice(i + 1)]; };
  const tx = (s) => { const [a, b] = two(s); return L(a, b); };
  const steps = (s) => tx(s).split('//').map((x) => x.trim()).filter(Boolean);
  const fill = (s, k, v) => tx(s).split(`{${k}}`).join(v);
  const cap = (s) => s.replace(/^((?:<[^>]+>)*)(\p{Ll})/u, (m, a, b) => a + b.toUpperCase());
  const nWords = (s) => s.replace(/\([^)]*\)/g, '').trim().split(/\s+/).length;
  const typable = (raw) => two(raw).every((s) => nWords(s) <= 3 && s.length <= 28); // short enough to type
  /** build one question from raw "BM|EN" strings; order of choices uses the seeded random */
  function make(q, ans, wrong, why, extra = {}) {
    const raw = R.shuffle([ans, ...wrong]);
    const answer = tx(ans);
    return { q: cap(q), answer, choices: raw.map(tx), steps: [...(Array.isArray(why) ? why : [why]), `${L('Jawapan', 'Answer')}: <b>${answer}</b>`], accept: two(ans), ...extra };
  }

  // ---------- question list of one topic ----------
  // spec = { grp, kb, typed, fact, make() }   fact: two questions on the same fact are kept apart where possible
  function specsOf(u) {
    const out = [];
    const mcq = (it, grp, i, kb) => out.push({ grp, kb, typed: !!it[6], fact: grp + i, make: () => make(tx(it[0]), it[1], it.slice(2, 5).filter(Boolean), steps(it[5]), { accept: [...two(it[1]), ...String(it[6] || '').split('/').filter(Boolean)] }) });
    u.m.forEach((it, i) => mcq(it, 'm', i, false));
    (u.b || []).forEach((it, i) => mcq(it, 'b', i, true));
    (u.T || []).forEach((T, ti) => T.rows.forEach(([x, y], ri) => {
      const others = T.rows.filter((r, j) => j !== ri && r[1] !== y && r[0] !== x);
      const why = () => `${cap(tx(x))}: ${tx(y)}.`, fact = `T${ti}-${ri}`;
      out.push({ grp: 'Tf' + ti, fact, make: () => make(fill(T.q, 'x', tx(x)), y, R.shuffle(others).slice(0, 3).map((r) => r[1]), why()) });
      if (T.r && !T.rows.some((r, j) => j !== ri && r[1] === y)) out.push({ grp: 'Tr' + ti, typed: T.s !== 0 && typable(x), fact, make: () => make(fill(T.r, 'y', tx(y)), x, R.shuffle(others).slice(0, 3).map((r) => r[0]), why()) });
    }));
    (u.K || []).forEach((K, ki) => {
      const cats = K.cats, q0 = K.q || 'Antara berikut, yang manakah contoh <b>{c}</b>?|Which of these is an example of <b>{c}</b>?';
      const either = cats.length <= 6 && cats.every((c) => two(c[0]).every((s) => nWords(s) <= 4 && s.length <= 32) && !/ (of|for)$/.test(c[0])); // typed form: “x: A atau B?”
      cats.forEach((c, ci) => {
        c[1].forEach((x, xi) => {
          const fact = `K${ki}-${ci}-${xi}`;
          if (either) out.push({ grp: 'Ks' + ki, typed: true, only: 's', fact, make: () => { const n = cats.map((o) => tx(o[0])); return make(`<b>${tx(K.h).replace(/\?$/, '')}.</b> ${cap(tx(x))}: ${n.slice(0, -1).join(', ')} ${L('atau', 'or')} ${n[n.length - 1]}?`, c[0], cats.filter((_, j) => j !== ci).map((o) => o[0]), tx(c[2])); } });
          out.push({ grp: 'Kf' + ki, fact, make: () => {
            const rest = R.shuffle(cats.filter((_, j) => j !== ci)), w = [];
            for (let k = 0; w.length < 3 && k < 5; k++) rest.forEach((o) => { const v = R.shuffle(o[1]).find((z) => !w.includes(z) && !c[1].includes(z)); if (w.length < 3 && v) w.push(v); });
            return make(fill(q0, 'c', tx(c[0])), x, w, tx(c[2]));
          } });
          if (cats.length >= 3 && (K.r || !K.q)) out.push({ grp: 'Kr' + ki, fact, make: () => make(fill(K.r || '<b>{x}</b> tergolong dalam kumpulan yang mana?|Which group does <b>{x}</b> belong to?', 'x', tx(x)), c[0], R.shuffle(cats.filter((_, j) => j !== ci)).slice(0, 3).map((o) => o[0]), tx(c[2])) });
          if (cats.length < 3 && !K.q && cats[1 - ci][1].length && c[1].length >= 3 && xi < cats[1 - ci][1].length) out.push({ grp: 'Kx' + ki, fact: `K${ki}-${1 - ci}-${xi}`, make: () => make(L(`Semua yang berikut ialah contoh <b>${tx(c[0])}</b>, <b>KECUALI</b>`, `All of these are examples of <b>${tx(c[0])}</b>, <b>EXCEPT</b>`), cats[1 - ci][1][xi], R.shuffle(c[1]).slice(0, 3), [tx(c[2]), tx(cats[1 - ci][2])]) });
        });
      });
    });
    (u.O || []).forEach((O, oi) => O.seq.forEach((x, i) => {
      const n = O.seq.length, h = tx.bind(null, O.h), why = () => O.seq.map(tx).join(' → ');
      const add = (j, after) => out.push({ grp: 'O' + oi, typed: typable(O.seq[j]), fact: `O${oi}-${Math.min(i, j)}`, make: () => {
        const w = R.shuffle([...O.seq.filter((_, k) => k !== i && k !== j), ...(O.w || [])]).slice(0, 3);
        return make(`<b>${h()}.</b> ${after ? L('Apakah yang datang sejurus <b>selepas</b>', 'What comes just <b>after</b>') : L('Apakah yang datang sejurus <b>sebelum</b>', 'What comes just <b>before</b>')} “${tx(x)}”?`, O.seq[j], w, why());
      } });
      if (i + 1 < n || O.cyc) add((i + 1) % n, true);
      if (i > 0 || O.cyc) add((i - 1 + n) % n, false);
    }));
    (u.g || []).forEach(([name, w, cfg], gi) => { for (let i = 0; i < w * 3; i++) out.push({ grp: 'g' + gi, w: w / 2, gen: name, aud: !!(window.AUD && window.AUD.has(name)), typed: true, fact: `g${gi}-${i}`, make: () => G[name](cfg || {}) }); });
    return out;
  }

  /** Draws questions without repeating. units = [{id,title,raw}], state is kept so section B never repeats section A. */
  function drawer(units, noAud) { // noAud: tanpa soalan mendengar (untuk cetakan atau tempat yang perlu senyap)
    const st = units.map((u) => ({ u, left: u.specs().filter((s) => !(noAud && s.aud)), used: new Set(), keys: new Set() }));
    function one(s, kb, subj) {
      for (let guard = 0; guard < 60; guard++) {
        let c = s.left.filter((x) => (kb === null ? true : !!x.kb === kb) && (subj || x.only !== 's'));
        if (!c.length) return null;
        if (subj) { const t = c.filter((x) => x.typed); if (t.length) c = t; }
        const fresh = c.filter((x) => !s.used.has(x.fact)); if (fresh.length) c = fresh;
        const groups = [...new Set(c.map((x) => x.grp))], ws = groups.map((g) => { const l = c.filter((x) => x.grp === g); return l[0].w || Math.min(3, l.length) * (g[0] === 'm' ? 1.4 : 1); });
        let r = R.r() * ws.reduce((a, b) => a + b, 0), gi = 0; while (gi < ws.length - 1 && (r -= ws[gi]) > 0) gi++;
        const sp = R.pick(c.filter((x) => x.grp === groups[gi]));
        s.left.splice(s.left.indexOf(sp), 1);
        const q = sp.make(), key = q.key || q.q + '#' + q.answer;
        if (s.keys.has(key)) continue;
        s.keys.add(key); s.used.add(sp.fact);
        q.kbat = !!sp.kb; q.aud = !!sp.aud; q.subj = !!subj && sp.typed && !q.objOnly; q.unit = sp.unit ? sp.unit.id : s.u.id; q.unitTitle = sp.unit ? sp.unit.title : s.u.title; q.grp = sp.grp;
        return q;
      }
      return null;
    }
    return {
      /** n questions, going round the topics; share = part of the set that should be KBAT; only = KBAT only */
      set(n, { share = 0.2, subj = false, only = false } = {}) {
        const out = []; let i = 0, dry = 0;
        while (out.length < n && dry < st.length) {
          const s = st[i % st.length]; i++;
          const wantK = only || (share > 0 && (out.length + 1) % Math.round(1 / share) === 0);
          const q = one(s, wantK, subj) || (only ? null : one(s, share > 0 ? null : false, subj)) || (s.u.id === 'kbat' ? one(s, true, subj) : null);
          if (q) { out.push(q); dry = 0; } else dry++;
        }
        return out;
      },
    };
  }

  // ================= PENJANA / GENERATORS =================
  const G = {};
  const vis = (svg) => `<div class="visbox">${svg}</div>`;
  const UNIT = { detik: 'beat', saat: 'second', bar: 'bar', not: 'note', garis: 'line' };
  /** numeric question */
  function num(q, val, unit, wrong, why, extra) {
    const f = (n) => fmt(n) + (unit ? ' ' + (UNIT[unit] ? L(unit, n === 1 ? UNIT[unit] : UNIT[unit] + 's') : unit) : '');
    const seen = new Set([val]), w = [];
    for (const x of wrong) if (x > 0 && !seen.has(x) && Number.isFinite(x) && w.length < 3) { seen.add(x); w.push(x); }
    for (let k = 1; w.length < 3; k++) { const x = val + k * (val >= 10 ? 5 : 1); if (!seen.has(x)) { seen.add(x); w.push(x); } }
    return { q, answer: f(val), choices: R.shuffle([val, ...w]).map(f), steps: [...why, `${L('Jawapan', 'Answer')}: <b>${f(val)}</b>`], accept: [f(val)], ...extra };
  }
  const fmt = (n) => (typeof n === 'number' ? String(Math.round(n * 100) / 100).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') : n);

  // ---------- semakan jawapan bertulis / checking typed answers ----------
  const norm = (s) => String(s).toLowerCase().replace(/<[^>]+>/g, '').replace(/[\p{Extended_Pictographic}\uFE0F\u200D]/gu, '').replace(/\([^)]*\)/g, ' ').replace(/[’']/g, '').replace(/ml\b/g, 'mℓ').replace(/cm\^?2\b/g, 'cm²').replace(/cm\^?3\b/g, 'cm³').replace(/[.,!?;:"“”]+(?!\d)/g, ' ').replace(/[-–]/g, ' ').replace(/\s+/g, ' ').trim().replace(/^(a|an|the|sebuah|seekor|ia|it is|ialah) /, '');
  const sing = (s) => s.split(' ').map((w) => (w.length > 4 && /[^s]s$/.test(w) ? w.slice(0, -1) : w)).join(' ');
  function near(a, b) { // one slip: a missing, extra, wrong or swapped letter
    if (Math.abs(a.length - b.length) > 1) return false;
    let i = 0; while (i < a.length && a[i] === b[i]) i++;
    const x = a.slice(i), y = b.slice(i);
    return x.slice(1) === y.slice(1) || x.slice(1) === y || x === y.slice(1) || (x[0] === y[1] && x[1] === y[0] && x.slice(2) === y.slice(2));
  }
  function check(q, input) {
    const u = sing(norm(input)); if (!u) return false;
    if (q.choices.some((c) => c !== q.answer && sing(norm(c)) === u)) return false; // e.g. BM “air” is not English “air”
    const ok = (q.accept && q.accept.length ? q.accept : [q.answer]).map((x) => sing(norm(x))).concat(sing(norm(q.answer)));
    if (ok.includes(u) || ok.includes(u.replace(/ /g, '')) || ok.some((x) => x.replace(/ /g, '') === u.replace(/ /g, ''))) return true;
    const other = q.choices.map((x) => sing(norm(x))).filter((x) => !ok.includes(x));
    if (other.includes(u)) return false;
    if (/^\d/.test(ok[0])) { // number: the unit may be left out, but a wrong unit is wrong
      const m = u.match(/^(\d+(?:[ ,]\d{3})*(?:\.\d+)?)\s*(\S.*)?$/); if (!m) return false;
      return ok.some((x) => { const n = x.match(/^(\d+(?:[ ,]\d{3})*(?:\.\d+)?)\s*(\S.*)?$/); return n && +n[1].replace(/[ ,]/g, '') === +m[1].replace(/[ ,]/g, '') && (!m[2] || m[2] === n[2] || ({ '°c': ['c'], 'km/j': ['km/h', 'kmj'], 'km/h': ['km/j', 'kmh'], jam: ['hour', 'j'], hour: ['jam', 'h'], saat: ['second', 's'], second: ['saat', 's'], detik: ['beat'], beat: ['detik'], not: ['note'], note: ['not'] }[n[2]] || []).includes(m[2])); });
    }
    return ok.some((x) => x.length >= 6 && near(x, u)) && !other.some((x) => near(x, u));
  }

  window.ENGINE = { R, G, L, fmt, tx, two, steps, cap, specsOf, drawer, make, num, vis, check, norm };
})();
