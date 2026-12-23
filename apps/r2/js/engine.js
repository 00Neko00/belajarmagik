/* Enjin soalan / question engine.
   Soalan datang daripada bank dalam js/data/t1.js … t3.js dan beberapa penjana (G) yang melukis rajah atau menukar nombor.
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
    (u.g || []).forEach(([name, w, cfg], gi) => { for (let i = 0; i < w * 3; i++) out.push({ grp: 'g' + gi, w: w / 2, gen: name, typed: true, fact: `g${gi}-${i}`, make: () => G[name](cfg || {}) }); });
    return out;
  }

  /** Draws questions without repeating. units = [{id,title,raw}], state is kept so section B never repeats section A. */
  function drawer(units) {
    const st = units.map((u) => ({ u, left: u.specs(), used: new Set(), keys: new Set() }));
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
        q.kbat = !!sp.kb; q.subj = !!subj && sp.typed && !q.objOnly; q.unit = sp.unit ? sp.unit.id : s.u.id; q.unitTitle = sp.unit ? sp.unit.title : s.u.title; q.grp = sp.grp;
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
  const V = () => window.V;
  const vis = (svg) => `<div class="visbox">${svg}</div>`;
  /** numeric question */
  function num(q, val, unit, wrong, why, extra) {
    const f = (n) => fmt(n) + (unit ? ' ' + (unit === 'km/j' ? L('km/j', 'km/h') : unit === 'jam' ? L('jam', n === 1 ? 'hour' : 'hours') : unit === 'saat' ? L('saat', n === 1 ? 'second' : 'seconds') : unit) : '');
    const seen = new Set([val]), w = [];
    for (const x of wrong) if (x > 0 && !seen.has(x) && Number.isFinite(x) && w.length < 3) { seen.add(x); w.push(x); }
    for (let k = 1; w.length < 3; k++) { const x = val + k * (val >= 10 ? 5 : 1); if (!seen.has(x)) { seen.add(x); w.push(x); } }
    return { q, answer: f(val), choices: R.shuffle([val, ...w]).map(f), steps: [...why, `${L('Jawapan', 'Answer')}: <b>${f(val)}</b>`], accept: [f(val)], ...extra };
  }
  const fmt = (n) => (typeof n === 'number' ? String(Math.round(n * 100) / 100).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') : n);

  const LIT = [
    { k: 'ok', on: true, w: 'Litar lengkap: sel kering, wayar, suis tertutup dan mentol bersambung.|The circuit is complete: dry cell, wires, closed switch and bulb are all joined.' },
    { k: 'suis', on: false, w: 'Suis terbuka, jadi litar terputus.|The switch is open, so the circuit is broken.' },
    { k: 'putus', on: false, w: 'Wayar terputus, jadi elektrik tidak dapat mengalir.|The wire is broken, so electricity cannot flow.' },
    { k: 'sel', on: false, w: 'Tiada sel kering, jadi tiada punca tenaga elektrik.|There is no dry cell, so there is no source of electricity.' }];
  G.litarRingkas = () => {
    const c = R.pick(LIT);
    if (!c.on && R.chance(0.6)) return make(L('Mentol ini tidak menyala. Apakah sebabnya?', 'This bulb does not light up. Why?') + vis(V().litar(c.k)), { suis: 'suis terbuka|the switch is open', putus: 'wayar terputus|the wire is broken', sel: 'tiada sel kering|there is no dry cell' }[c.k], ['suis terbuka|the switch is open', 'wayar terputus|the wire is broken', 'tiada sel kering|there is no dry cell', 'tiada mentol|there is no bulb'].filter((_, i) => i !== { suis: 0, putus: 1, sel: 2 }[c.k]), tx(c.w), { key: 'litS' + c.k, objOnly: true });
    return make(L('Adakah mentol dalam litar ini akan menyala?', 'Will the bulb in this circuit light up?') + vis(V().litar(c.k)), c.on ? 'ya, litar lengkap|yes, the circuit is complete' : 'tidak, litar tidak lengkap|no, the circuit is not complete', [c.on ? 'tidak, litar tidak lengkap|no, the circuit is not complete' : 'ya, litar lengkap|yes, the circuit is complete', 'ya, walaupun litar terputus|yes, even though the circuit is broken'], tx(c.w), { key: 'lit' + c.k, objOnly: true });
  };
  const table = (h1, r1, h2, r2) => `<div class="scroll"><table class="ntable qtable"><tr><th>${h1}</th>${r1.map((x) => `<td>${x}</td>`).join('')}</tr><tr><th>${h2}</th>${r2.map((x) => `<td>${x}</td>`).join('')}</tr></table></div>`;

  // ----- RBT -----
  const keysOf = (o) => Object.keys(o);
  const SK = { larang: ['tanda larangan|prohibition sign', 'Bulatan merah bergaris bermaksud dilarang.|A red circle with a bar means not allowed.'], amar: ['tanda amaran|warning sign', 'Segi tiga kuning memberi amaran bahaya.|A yellow triangle warns of danger.'], wajib: ['tanda wajib|mandatory sign', 'Bulatan biru bermaksud wajib dilakukan.|A blue circle means you must do it.'], selamat: ['tanda keadaan selamat|safe condition sign', 'Hijau menunjukkan jalan selamat atau bantuan kecemasan.|Green shows a safe way out or emergency help.'] };
  G.tanda = () => {
    const S = V().SG, k = R.pick(keysOf(S)), [c, n] = S[k], pic = vis(V().tandaSatu(k));
    if (R.chance(0.35)) return make(L('Apakah jenis tanda ini?', 'What type of sign is this?') + pic, SK[c][0], keysOf(SK).filter((x) => x !== c).map((x) => SK[x][0]), tx(SK[c][1]), { key: 'tdj' + k, objOnly: true });
    return make(L('Apakah maksud tanda keselamatan ini?', 'What does this safety sign mean?') + pic, n, R.shuffle(keysOf(S).filter((x) => x !== k)).slice(0, 3).map((x) => S[x][1]), [`${cap(tx(n))}.`, tx(SK[c][1])], { key: 'td' + k, objOnly: true });
  };
  G.garis = () => { const S = V().GR, k = R.pick(keysOf(S)); return make(L('Apakah jenis garisan ini?', 'What type of line is this?') + vis(V().garisSatu(k)), S[k][0], R.shuffle(keysOf(S).filter((x) => x !== k)).slice(0, 3).map((x) => S[x][0]), L('Garisan ialah elemen asas reka bentuk.', 'Line is a basic element of design.'), { key: 'gr' + k, accept: k === 'ombak' ? ['beralun', 'berombak', 'wavy'] : k === 'pilin' ? ['berpilin', 'pilin', 'lingkaran', 'spiral'] : k === 'putus' ? ['putus-putus', 'putus', 'dashed'] : two(S[k][0]) }); };
  const JW = { halus: 'Pendek dan sekata: jelujur halus, untuk jahitan kekal.|Short and even: running stitch, for permanent seams.', kasar: 'Panjang dan longgar: jelujur kasar, untuk jahitan sementara.|Long and loose: tacking, for temporary seams.', kia: 'Rapat tanpa ruang: jahitan kia, kuat dan mematikan jahitan.|Close with almost no gaps: back stitch, strong and secures the seam.', pari: 'Bentuk seperti sikat di tepi fabrik: insang pari.|Comb-like along the fabric edge: blanket stitch.', silang: 'Bentuk X: silang pangkah.|X shapes: cross stitch.', sembat: 'Condong pada tepi kelepet: jahitan sembat.|Slanting along the hem: hemming stitch.' };
  G.jahitan = () => { const S = V().JH, k = R.pick(keysOf(S)); return make(L('Apakah nama jahitan tangan ini?', 'What is the name of this hand stitch?') + vis(V().jahitSatu(k)), S[k][0], R.shuffle(keysOf(S).filter((x) => x !== k)).slice(0, 3).map((x) => S[x][0]), tx(JW[k]), { key: 'jh' + k, accept: [...two(S[k][0]), ...({ kia: ['kia', 'jahit kia', 'backstitch'], sembat: ['sembat', 'jahit sembat', 'hem stitch', 'hemming'], kasar: ['tacking stitch', 'basting'], pari: ['jahitan insang pari'], silang: ['jahitan silang pangkah'] }[k] || [])] }); };
  G.simbol = () => { const S = V().FC, k = R.pick(keysOf(S)); return make(L('Apakah kegunaan simbol carta alir ini?', 'What is this flowchart symbol used for?') + vis(V().simbolSatu(k)), S[k][0], R.shuffle(keysOf(S).filter((x) => x !== k)).slice(0, 3).map((x) => S[x][0]), L('Setiap simbol carta alir mempunyai kegunaan yang tetap.', 'Every flowchart symbol has a fixed use.'), { key: 'sy' + k, objOnly: true }); };

  const rm = (sen) => 'RM' + (sen / 100).toFixed(2);
  const BHN = [['kad manila|sheets of card', [60, 80, 100]], ['batang gam|glue sticks', [120, 150, 180]], ['reben (meter)|metres of ribbon', [50, 70, 90]], ['pelekat|stickers', [20, 30, 40]], ['butang|buttons', [20, 30, 50]], ['roti (keping)|slices of bread', [20, 25, 30]], ['batang aiskrim|ice-cream sticks', [5, 10]], ['tomato ceri|cherry tomatoes', [15, 20, 25]]];
  G.kos = () => {
    if (R.chance(0.35)) { // pack price, only what is used is counted
      const n = R.pick([5, 10, 20]), u = R.pick([20, 30, 40, 50]), k = R.int(2, n === 5 ? 4 : 6), v = k * u;
      return money(L(`Sebungkus <b>${n}</b> keping kad berharga <b>${rm(n * u)}</b>. Projek ini menggunakan <b>${k}</b> keping sahaja. Berapakah kos kad untuk projek?`, `A pack of <b>${n}</b> cards costs <b>${rm(n * u)}</b>. The project uses only <b>${k}</b> cards. What is the cost of card for the project?`), v, [n * u, u, v + u], [L(`Harga sekeping: ${rm(n * u)} ÷ ${n} = ${rm(u)}`, `Price of one: ${rm(n * u)} ÷ ${n} = ${rm(u)}`), L(`Bahan digunakan: ${k} × ${rm(u)} = ${rm(v)}`, `Material used: ${k} × ${rm(u)} = ${rm(v)}`)], 'kp' + n + u + k);
    }
    const its = R.shuffle(BHN).slice(0, 3).map(([n, p]) => [tx(n), R.int(2, 6), R.pick(p)]), v = its.reduce((a, [, q, p]) => a + q * p, 0);
    const tb = `<div class="scroll"><table class="ntable qtable"><tr><th>${L('Bahan', 'Material')}</th><th>${L('Bilangan', 'Number')}</th><th>${L('Harga seunit', 'Unit price')}</th></tr>${its.map(([n, q, p]) => `<tr><td>${n}</td><td>${q}</td><td>${rm(p)}</td></tr>`).join('')}</table></div>`;
    return money(L('Berapakah jumlah kos bahan bagi produk ini?', 'What is the total cost of materials for this product?') + tb, v, [its.reduce((a, x) => a + x[2], 0), v + 50, v - its[0][2], v + 100], [...its.map(([n, q, p]) => `${cap(n)}: ${q} × ${rm(p)} = ${rm(q * p)}`), `${its.map(([, q, p]) => rm(q * p)).join(' + ')} = ${rm(v)}`], 'ks' + its.map((x) => x.join('')).join());
  };
  function money(q, v, wr, why, key) { const w = [...new Set(wr)].filter((x) => x > 0 && x !== v); for (let i = 1; w.length < 3; i++) if (!w.includes(v + i * 10)) w.push(v + i * 10); return { q, answer: rm(v), choices: R.shuffle([v, ...w.slice(0, 3)]).map(rm), steps: [...why, `${L('Jawapan', 'Answer')}: <b>${rm(v)}</b>`], accept: [rm(v), (v / 100).toFixed(2), String(v / 100), 'RM' + v / 100, 'RM ' + (v / 100).toFixed(2)], money: true, key }; }

  const DIR = [[0, -1], [1, 0], [0, 1], [-1, 0]];
  const ARAH = () => [L('atas', 'up'), L('kanan', 'right'), L('bawah', 'down'), L('kiri', 'left')];
  const cell = (H, x, y) => 'ABCDEFG'[x] + (H - y);
  /** follow the commands and say where the robot ends */
  G.robotJalan = ({ n = 5 } = {}) => {
    const W = 5, H = 5; let r, cmds, trail, st;
    for (let g = 0; g < 400; g++) {
      st = { x: R.int(0, 4), y: R.int(0, 4), d: R.int(0, 3) }; r = { ...st }; cmds = []; trail = []; let ok = true;
      while (cmds.length < n && ok) { const last = cmds[cmds.length - 1], c = !cmds.length || last === 'L' || last === 'R' || R.chance(0.6) ? 'F' : R.pick(['L', 'R']); if (c === 'F') { r.x += DIR[r.d][0]; r.y += DIR[r.d][1]; if (r.x < 0 || r.y < 0 || r.x >= W || r.y >= H) ok = false; } else r.d = (r.d + (c === 'R' ? 1 : 3)) % 4; cmds.push(c); trail.push({ ...r }); }
      if (ok && cmds[n - 1] === 'F' && cmds.some((c) => c !== 'F') && (r.x !== st.x || r.y !== st.y)) break;
    }
    const N = { F: L('maju 1 petak', 'forward 1'), L: L('pusing kiri', 'turn left'), R: L('pusing kanan', 'turn right') }, A = ARAH(), ans = cell(H, r.x, r.y);
    const w = []; const add = (x, y) => { if (x >= 0 && y >= 0 && x < W && y < H) { const c = cell(H, x, y); if (c !== ans && !w.includes(c)) w.push(c); } };
    // the usual slip: turning the wrong way
    const m = { ...st }; cmds.forEach((c) => { if (c === 'F') { m.x += DIR[m.d][0]; m.y += DIR[m.d][1]; } else m.d = (m.d + (c === 'R' ? 3 : 1)) % 4; }); add(m.x, m.y);
    R.shuffle(DIR).forEach(([a, b]) => add(r.x + a, r.y + b)); add(st.x, st.y); for (let i = 0; w.length < 3; i++) add(i % 5, Math.floor(i / 5));
    return { q: L('Robot mengikut atur cara ini. Di petak manakah robot berhenti?', 'The robot follows this program. On which square does it stop?') + `<div class="cmds">${cmds.map((c, i) => `<span class="cmd c${c}">${i + 1}. ${N[c]}</span>`).join('')}</div>` + vis(V().grid(W, H, st)), answer: ans, choices: R.shuffle([ans, ...w.slice(0, 3)]),
      steps: [L(`Mula di ${cell(H, st.x, st.y)}, menghadap ke ${A[st.d]}.`, `Start on ${cell(H, st.x, st.y)}, facing ${A[st.d]}.`), ...cmds.map((c, i) => (c === 'F' ? `${N[c]} → ${cell(H, trail[i].x, trail[i].y)}` : `${N[c]} → ${L('menghadap ke', 'facing')} ${A[trail[i].d]}`)), `${L('Jawapan', 'Answer')}: <b>${ans}</b>`], accept: [ans], key: 'rb' + st.x + st.y + st.d + cmds.join('') };
  };
  G.ulang = () => {
    const a = R.int(3, 9), b = R.pick([2, 5, 10]), k = R.int(0, 2);
    if (k === 0) return num(L(`Ulang <b>${a}</b> kali: maju <b>${b}</b> langkah. Berapakah jumlah langkah watak?`, `Repeat <b>${a}</b> times: move <b>${b}</b> steps. How many steps does the sprite move in total?`), a * b, L('langkah', 'steps'), [a + b, a * b + b, a * b - b], [`${a} × ${b} = ${a * b}`], { key: 'ul' + a + b });
    if (k === 1) return num(L(`Robot perlu bergerak <b>${a * b} cm</b>. Setiap ulangan bergerak <b>${b} cm</b>. Berapa kali perlu diulang?`, `A robot must travel <b>${a * b} cm</b>. Each loop moves it <b>${b} cm</b>. How many times must it repeat?`), a, L('kali', 'times'), [a + 1, a - 1, b], [`${a * b} ÷ ${b} = ${a}`], { key: 'um' + a + b });
    const s = R.pick([[4, 'segi empat sama|square', 90], [3, 'segi tiga sama sisi|equilateral triangle', 120], [6, 'heksagon sekata|regular hexagon', 60]]);
    return num(L(`Watak melukis <b>${tx(s[1])}</b> dengan blok: maju, kemudian pusing. Berapa kali perlu diulang?`, `A sprite draws a <b>${tx(s[1])}</b> with the blocks: move, then turn. How many times must they repeat?`), s[0], L('kali', 'times'), [s[0] + 1, s[0] - 1, s[0] + 2], [L(`Bentuk ini ada ${s[0]} sisi: satu ulangan bagi setiap sisi.`, `This shape has ${s[0]} sides: one loop for each side.`)], { key: 'us' + s[0] });
  };
  const JK = [
    ['suhu|temperature', '°C', 'lebih daripada|is more than', 1, [28, 30, 32], 'hidupkan kipas|turn on the fan', 'matikan kipas|turn off the fan'], ['jarak|distance', 'cm', 'kurang daripada|is less than', -1, [10, 15, 20], 'berhenti|stop', 'maju|go forward'],
    ['kelembapan tanah|soil moisture', '%', 'kurang daripada|is less than', -1, [30, 40], 'hidupkan pam|turn on the pump', 'matikan pam|turn off the pump'], ['tahap cahaya|light level', '', 'kurang daripada|is less than', -1, [50, 80, 100], 'hidupkan LED|turn on the LED', 'matikan LED|turn off the LED']];
  G.jika = () => {
    const [n, u, w, sg, lim, y, z] = R.pick(JK), m = R.pick(lim), d = R.pick([-8, -5, -3, 0, 3, 5, 8]), v = m + d, yes = sg > 0 ? v > m : v < m, U = u && ' ' + u;
    return make(`<div class="pseudo">${L('JIKA', 'IF')} ${tx(n)} ${tx(w)} ${m}${U}<br>&emsp;${tx(y)}<br>${L('JIKA TIDAK', 'ELSE')}<br>&emsp;${tx(z)}</div>` + L(`Bacaan penderia ialah <b>${v}${U}</b>. Apakah yang berlaku?`, `The sensor reads <b>${v}${U}</b>. What happens?`), yes ? y : z, [yes ? z : y, 'kedua-duanya serentak|both at the same time', 'atur cara dipadam|the program is deleted'],
      d === 0 ? L(`${v} sama dengan ${m}, jadi syarat “${tx(w)}” tidak dipenuhi.`, `${v} equals ${m}, so “${tx(w)}” is not true.`) : L(`${v} ${yes ? '' : 'tidak '}${tx(w)} ${m}, jadi syarat ${yes ? 'dipenuhi' : 'tidak dipenuhi'}.`, `${v} ${yes ? tx(w) : tx(w).replace('is', 'is not')} ${m}, so the condition is ${yes ? 'true' : 'false'}.`), { key: 'jk' + two(n)[0] + m + v, objOnly: true });
  };
  G.gear = () => {
    const S = ['ikut arah jam|clockwise', 'lawan arah jam|anticlockwise'];
    if (R.chance(0.5)) {
      const n = R.int(2, 4), cw = R.chance(0.5), Rr = Array.from({ length: n }, () => R.pick([22, 28, 34])), i = n - 1, same = i % 2 === 0, a = same === cw ? 0 : 1;
      return make(L(`Gear A berputar <b>${tx(S[cw ? 0 : 1])}</b>. Ke arah manakah gear <b>${'ABCD'[i]}</b> berputar?`, `Gear A turns <b>${tx(S[cw ? 0 : 1])}</b>. Which way does gear <b>${'ABCD'[i]}</b> turn?`) + vis(V().gearBaris(Rr, cw)), S[a], [S[1 - a], 'tidak berputar|it does not turn'], [L('Gear bersebelahan berputar pada arah bertentangan.', 'Neighbouring gears turn in opposite directions.'), Array.from({ length: n }, (_, k) => `${'ABCD'[k]}: ${tx(S[(k % 2 === 0) === cw ? 0 : 1])}`).join(' → ')], { key: 'ga' + n + cw, objOnly: true });
    }
    const t1 = R.pick([8, 10, 12]), k = R.int(2, 4), t2 = t1 * k, tr = R.int(1, 5);
    if (R.chance(0.6)) return num(L(`Gear kecil ada <b>${t1}</b> gigi dan memutarkan gear besar yang ada <b>${t2}</b> gigi. Berapa pusingan gear kecil diperlukan supaya gear besar berpusing <b>${tr}</b> kali?`, `A small gear with <b>${t1}</b> teeth drives a big gear with <b>${t2}</b> teeth. How many turns of the small gear make the big gear turn <b>${tr}</b> time${tr > 1 ? 's' : ''}?`), tr * k, L('pusingan', 'turns'), [tr, tr * k + 1, tr + k, tr * k * 2], [`${t2} ÷ ${t1} = ${k}`, L(`Satu pusingan gear besar memerlukan ${k} pusingan gear kecil.`, `One turn of the big gear needs ${k} turns of the small gear.`), `${tr} × ${k} = ${tr * k}`], { key: 'gb' + t1 + t2 + tr });
    const T4 = R.shuffle([8, 12, 16, 24, 32, 40]).slice(0, 4), fast = R.chance(0.5), best = (fast ? Math.min : Math.max)(...T4), g = (x) => L(`gear ${x} gigi`, `the ${x}-tooth gear`);
    return { q: L(`Gear-gear ini bercantum antara satu sama lain. Yang manakah berputar paling <b>${fast ? 'laju' : 'perlahan'}</b>?`, `These gears mesh with one another. Which one turns the <b>${fast ? 'fastest' : 'slowest'}</b>?`), answer: g(best), choices: T4.map(g), steps: [L('Semakin sedikit gigi, semakin laju gear berputar.', 'The fewer the teeth, the faster the gear turns.'), `${L('Jawapan', 'Answer')}: <b>${g(best)}</b>`], accept: [g(best), String(best)], objOnly: true, key: 'gc' + T4.join() + fast };
  };
  G.jarak = () => { const m = R.pick([10, 15, 20, 25]), d = R.int(1, 9) * 5, v = d === m ? d + 5 : d, stop = v < m; return make(L(`Atur cara robot: <b>JIKA jarak kurang daripada ${m} cm, belok. JIKA TIDAK, maju.</b> Apakah tindakan robot?`, `Robot program: <b>IF distance is less than ${m} cm, turn. ELSE go forward.</b> What does the robot do?`) + vis(V().ultrasonik(v)), stop ? 'belok|turns' : 'maju|goes forward', [stop ? 'maju|goes forward' : 'belok|turns', 'mengundur|reverses', 'matikan kuasa|switches off'], L(`Jarak ialah ${v} cm. ${v} ${stop ? 'kurang' : 'tidak kurang'} daripada ${m}.`, `The distance is ${v} cm. ${v} is ${stop ? '' : 'not '}less than ${m}.`), { key: 'jr' + m + v, accept: stop ? ['belok', 'membelok', 'turn', 'turns'] : ['maju', 'ke hadapan', 'forward', 'go forward', 'goes forward'] }); };
  G.jadual = () => {
    const N = ['rancang|plan', 'lakar|sketch', 'bina|build', 'uji|test', 'bentang|present'], W = R.int(6, 8); let c = 1; const rows = N.map((n, i) => { const left = W - c - (4 - i), len = i === 4 ? 1 : 1 + R.int(0, Math.max(0, Math.min(2, left))), a = c; c = Math.min(W, a + len); return [n, a, Math.min(W, a + len - 1)]; });
    const i = R.int(0, 4), [n, a, b] = rows[i], pic = vis(V().ganttR(rows, W)), key = 'jd' + rows.map((r) => r[1] + '' + r[2]).join();
    const k = R.int(0, 1);
    if (k === 0) return num(L(`Berapa minggu diperuntukkan untuk <b>${tx(n)}</b>?`, `How many weeks are planned for <b>${tx(n)}</b>?`) + pic, b - a + 1, L('minggu', 'weeks'), [b - a + 2, b - a, b], [L(`Dari minggu ${a} hingga minggu ${b}.`, `From week ${a} to week ${b}.`)], { key: key + 'a' + i });
    const j = R.int(1, 4); return num(L(`Pada minggu ke berapakah tugas <b>${tx(rows[j][0])}</b> bermula? Tulis nombor minggu.`, `In which week does <b>${tx(rows[j][0])}</b> start? Give the week number.`) + pic, rows[j][1], '', [rows[j][1] + 1, rows[j][1] - 1, rows[j][1] + 2], [L('Lihat tepi kiri bar tugas itu.', 'Look at the left edge of that task’s bar.')], { key: key + 'b' + j });
  };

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
      return ok.some((x) => { const n = x.match(/^(\d+(?:[ ,]\d{3})*(?:\.\d+)?)\s*(\S.*)?$/); return n && +n[1].replace(/[ ,]/g, '') === +m[1].replace(/[ ,]/g, '') && (!m[2] || m[2] === n[2] || ({ '°c': ['c'], 'km/j': ['km/h', 'kmj'], 'km/h': ['km/j', 'kmh'], jam: ['hour', 'j'], hour: ['jam', 'h'], saat: ['second', 's'], second: ['saat', 's'] }[n[2]] || []).includes(m[2])); });
    }
    return ok.some((x) => x.length >= 6 && near(x, u)) && !other.some((x) => near(x, u));
  }

  window.ENGINE = { R, G, L, fmt, tx, two, steps, cap, specsOf, drawer, make, check, norm, DIR, h: { num, money, rm, vis, table } };
})();
