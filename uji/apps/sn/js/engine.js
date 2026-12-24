/* Enjin soalan / question engine.
   Soalan datang daripada bank dalam js/data/t1.js … t6.js dan beberapa penjana (G) yang melukis rajah atau menukar nombor.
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

  const PLANT = [['akar', 'akar|roots', 'Akar berada di dalam tanah. Akar menyerap air.|Roots are in the soil. They take in water.'], ['batang', 'batang|stem', 'Batang menyokong tumbuhan.|The stem holds the plant up.'], ['daun', 'daun|leaf', 'Daun membuat makanan.|Leaves make food.'], ['bunga', 'bunga|flower', 'Bunga berada di hujung batang dan boleh menjadi buah.|The flower is at the end of the stem and can become fruit.']];
  G.bahagianPokok = () => {
    const i = R.int(0, 3), p = PLANT[i];
    return make(L('Apakah nama bahagian yang ditunjukkan oleh anak panah?', 'What is the name of the part shown by the arrow?') + vis(V().pokok(p[0])), p[1], PLANT.filter((_, j) => j !== i).map((x) => x[1]), tx(p[2]), { key: 'pokok' + i, accept: [...two(p[1]), 'root', 'leaves', 'leafs'].filter((a) => i === 0 || i === 2 || two(p[1]).includes(a)).filter((a) => !(i === 0 && /lea/.test(a)) && !(i === 2 && a === 'root')) });
  };
  G.kutub = () => {
    const a = R.pick(['U', 'S']), b = R.pick(['U', 'S']), f = R.chance(0.5), same = a === b, n = (x) => (x === 'U' ? L('utara (U)', 'north (N)') : L('selatan (S)', 'south (S)'));
    return make(L('Apakah yang berlaku apabila dua magnet ini didekatkan?', 'What happens when these two magnets are brought close together?') + vis(V().magnetDua(a, b, f)), same ? 'saling menolak|they repel' : 'saling menarik|they attract', [same ? 'saling menarik|they attract' : 'saling menolak|they repel', 'tiada apa-apa berlaku|nothing happens', 'kedua-duanya mencair|both of them melt'],
      [L(`Kutub yang bertentangan: ${n(a)} dan ${n(b)}.`, `Facing poles: ${n(a)} and ${n(b)}.`), same ? L('Kutub sama saling menolak.', 'Same poles repel.') : L('Kutub berlainan saling menarik.', 'Different poles attract.')], { key: 'kutub' + a + b, accept: same ? ['menolak', 'tolak', 'saling menolak', 'repel', 'they repel'] : ['menarik', 'tarik', 'saling menarik', 'attract', 'they attract'] });
  };
  G.silinder = ({ max = 100, step = 10 }) => {
    const v = R.int(2, max / step - 1) * step;
    return num(L('Berapakah isi padu air di dalam silinder penyukat ini?', 'What is the volume of water in this measuring cylinder?') + vis(V().silinder(v, max, step)), v, 'mℓ', R.shuffle([v + step, v - step, v + 2 * step, v - 2 * step].filter((x) => x <= max)), [L(`Setiap senggatan kecil bernilai ${step} mℓ.`, `Each small mark is worth ${step} mℓ.`), L('Baca pada permukaan air, dengan mata selari dengan aras air.', 'Read at the water surface, with your eyes level with it.')], { key: 'sil' + v });
  };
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
  G.ramal = () => {
    const c = R.pick([
      { h: 'Hari|Day', y: 'Tinggi pokok kacang (cm)|Height of bean plant (cm)', u: 'cm', up: 1, s: [2, 3, 4], st: [2, 6] },
      { h: 'Minit|Minute', y: 'Suhu air dipanaskan (°C)|Temperature of heated water (°C)', u: '°C', up: 1, s: [5, 6, 10], st: [25, 30] },
      { h: 'Jam|Hour', y: 'Tinggi lilin menyala (cm)|Height of a burning candle (cm)', u: 'cm', up: 0, s: [2, 3], st: [18, 24] }]);
    const d = R.pick(c.s), s0 = R.int(c.st[0], c.st[1]), seq = [0, 1, 2, 3, 4].map((i) => (c.up ? s0 + i * d : s0 - i * d));
    return num(L('Perhatikan pola dalam jadual. Ramalkan nilai yang bertanda <b>?</b>', 'Look at the pattern in the table. Predict the value marked <b>?</b>') + table(tx(c.h), [1, 2, 3, 4, 5], tx(c.y), [...seq.slice(0, 4), '<b>?</b>']), seq[4], c.u, [seq[3], c.up ? seq[4] + d : seq[4] - d, c.up ? seq[4] + 1 : seq[4] + 1, seq[4] + 2 * d],
      [L(`Pola: nilai ${c.up ? 'bertambah' : 'berkurang'} ${d} setiap kali.`, `Pattern: the value goes ${c.up ? 'up' : 'down'} by ${d} each time.`), `${seq[3]} ${c.up ? '+' : '−'} ${d} = ${seq[4]}`], { key: 'ram' + c.h + d + s0 });
  };
  G.luas = () => {
    if (R.chance(0.45)) { // count squares
      const w = R.int(3, 6), h = R.int(2, 4), cut = R.int(0, Math.min(w - 2, 3)), a = w * h - cut;
      return num(L('Setiap petak berukuran 1 cm². Berapakah luas kawasan berwarna?', 'Each square is 1 cm². What is the area of the coloured shape?') + vis(V().petak(w, h, cut)), a, 'cm²', [w * h, a + 1, a - 1, 2 * (w + h)], [L(`Kira petak berwarna: ${a} petak.`, `Count the coloured squares: ${a} squares.`)], { key: 'pet' + w + h + cut });
    }
    const p = R.int(4, 12), l = R.int(2, 8);
    return num(L(`Sekeping kad segi empat tepat berukuran <b>${p} cm</b> panjang dan <b>${l} cm</b> lebar. Berapakah luasnya?`, `A rectangular card is <b>${p} cm</b> long and <b>${l} cm</b> wide. What is its area?`), p * l, 'cm²', [2 * (p + l), p + l, p * l + p, p * l - l], [L('Luas = panjang × lebar', 'Area = length × width'), `${p} cm × ${l} cm = ${p * l} cm²`], { key: 'lu' + p + '-' + l });
  };
  G.isipadu = () => {
    const p = R.int(3, 8), l = R.int(2, 5), t = R.int(2, 6), v = p * l * t;
    return num(L(`Sebuah kotak berukuran <b>${p} cm × ${l} cm × ${t} cm</b>. Berapakah isi padunya?`, `A box measures <b>${p} cm × ${l} cm × ${t} cm</b>. What is its volume?`) + vis(V().kuboid(p, l, t)), v, 'cm³', [p * l + t, p * l, p + l + t, v + p * l], [L('Isi padu = panjang × lebar × tinggi', 'Volume = length × width × height'), `${p} × ${l} × ${t} = ${v} cm³`], { key: 'iv' + p + l + t });
  };
  G.sesaran = () => {
    const a = R.int(4, 10) * 5, d = R.int(2, 7) * 5, b = a + d, o = R.pick(['batu|stone', 'guli kaca|glass marble', 'kunci|key', 'ketulan plastisin|lump of plasticine']);
    return num(L(`Aras air ialah <b>${a} mℓ</b>. Selepas ${tx(o)} dimasukkan, aras air menjadi <b>${b} mℓ</b>. Berapakah isi padu ${tx(o)} itu?`, `The water level is <b>${a} mℓ</b>. After a ${tx(o)} is put in, the level is <b>${b} mℓ</b>. What is the volume of the ${tx(o)}?`) + vis(V().sesaran(a, b)), d, 'mℓ', [b, a, a + b, d + 5], [L('Isi padu pepejal = aras akhir − aras awal', 'Volume of solid = final level − starting level'), `${b} mℓ − ${a} mℓ = ${d} mℓ`, L('(1 mℓ sama dengan 1 cm³)', '(1 mℓ is the same as 1 cm³)')], { key: 'ses' + a + '-' + d, accept: [`${d} mℓ`, `${d} cm³`] });
  };
  G.litmus = () => {
    const S = [['berasid|acidic', 'M', 'M', 'Asid menukar litmus biru kepada merah.|Acid turns blue litmus red.', ['asid', 'acid', 'berasid', 'acidic']], ['beralkali|alkaline', 'B', 'B', 'Alkali menukar litmus merah kepada biru.|Alkali turns red litmus blue.', ['alkali', 'beralkali', 'alkaline']], ['neutral', 'B', 'M', 'Warna kedua-dua kertas litmus tidak berubah.|Neither litmus paper changes colour.', ['neutral']]];
    const i = R.int(0, 2), s = S[i], nm = R.pick(['P', 'Q', 'R', 'X']);
    return make(L(`Rajah menunjukkan keputusan ujian litmus bagi bahan <b>${nm}</b>. Apakah sifat bahan ${nm}?`, `The diagram shows the litmus test for substance <b>${nm}</b>. What is the nature of ${nm}?`) + vis(V().litmus(s[1], s[2])), s[0], S.filter((_, j) => j !== i).map((x) => x[0]), tx(s[3]), { key: 'lm' + i, accept: s[4] });
  };
  // [cerita, dimanipulasikan, bergerak balas, dimalarkan, hipotesis] + tiga pengecoh yang munasabah
  const EKS = [
    ['Murid melarutkan gula dalam air pada suhu 30 °C, 50 °C dan 70 °C, dan mengukur masa gula larut.|Pupils dissolve sugar in water at 30 °C, 50 °C and 70 °C, and measure the time taken.', 'suhu air|temperature of the water', 'masa untuk gula larut|time for the sugar to dissolve', 'jisim gula|mass of sugar', 'Semakin tinggi suhu air, semakin singkat masa gula larut.|The higher the temperature, the shorter the time to dissolve.', 'Semakin tinggi suhu air, semakin lama masa gula larut.|The higher the temperature, the longer the time to dissolve.'],
    ['Murid menggantung pemberat berlainan jisim pada spring yang sama dan mengukur panjang spring.|Pupils hang different masses on the same spring and measure its length.', 'jisim pemberat|mass of the weight', 'panjang spring|length of the spring', 'jenis spring|type of spring', 'Semakin besar jisim pemberat, semakin panjang spring.|The larger the mass, the longer the spring.', 'Semakin besar jisim pemberat, semakin pendek spring.|The larger the mass, the shorter the spring.'],
    ['Murid menjemur tuala yang sama basah di tempat yang kelajuan anginnya berbeza dan mencatat masa tuala kering.|Pupils dry equally wet towels in places with different wind speeds and record the drying time.', 'kelajuan angin|wind speed', 'masa untuk tuala kering|time for the towel to dry', 'saiz tuala|size of the towel', 'Semakin laju angin, semakin singkat masa tuala kering.|The faster the wind, the shorter the drying time.', 'Semakin laju angin, semakin lama masa tuala kering.|The faster the wind, the longer the drying time.'],
    ['Murid menyiram pokok yang sama jenis dengan jumlah air berbeza dan mengukur tingginya selepas dua minggu.|Pupils give the same kind of plant different amounts of water and measure the height after two weeks.', 'jumlah air|amount of water', 'tinggi pokok|height of the plant', 'jenis pokok|kind of plant', 'Jumlah air mempengaruhi tinggi pokok.|The amount of water affects the height of the plant.', 'Jenis pokok mempengaruhi jumlah air.|The kind of plant affects the amount of water.'],
    ['Murid melepaskan kereta mainan yang sama dari tanjakan yang berlainan tinggi dan mengukur jarak gerakannya.|Pupils release the same toy car from ramps of different heights and measure how far it goes.', 'tinggi tanjakan|height of the ramp', 'jarak kereta bergerak|distance the car travels', 'jenis kereta mainan|kind of toy car', 'Semakin tinggi tanjakan, semakin jauh kereta bergerak.|The higher the ramp, the farther the car goes.', 'Semakin tinggi tanjakan, semakin dekat kereta bergerak.|The higher the ramp, the shorter the distance the car goes.'],
    ['Murid menyambung satu, dua dan tiga sel kering pada mentol yang sama dan memerhati kecerahan mentol.|Pupils join one, two and three dry cells to the same bulb and observe its brightness.', 'bilangan sel kering|number of dry cells', 'kecerahan mentol|brightness of the bulb', 'jenis mentol|type of bulb', 'Semakin banyak sel kering, semakin terang mentol.|The more dry cells, the brighter the bulb.', 'Semakin banyak sel kering, semakin malap mentol.|The more dry cells, the dimmer the bulb.'],
    ['Murid menjatuhkan bola yang sama dari ketinggian berbeza dan mengukur tinggi lantunan.|Pupils drop the same ball from different heights and measure how high it bounces.', 'ketinggian bola dijatuhkan|drop height', 'tinggi lantunan|bounce height', 'jenis bola|type of ball', 'Semakin tinggi bola dijatuhkan, semakin tinggi lantunannya.|The higher the drop, the higher the bounce.', 'Semakin tinggi bola dijatuhkan, semakin rendah lantunannya.|The higher the drop, the lower the bounce.'],
  ];
  G.pemboleh = () => {
    const ei = R.int(0, EKS.length - 1), e = EKS[ei], k = R.int(0, 3);
    const story = `<div class="nbox contoh">${tx(e[0])}</div>`;
    if (k === 3) return make(story + L('Apakah hipotesis yang sesuai bagi penyiasatan ini?', 'Which hypothesis suits this investigation?'), e[4], [e[5], 'Penyiasatan ini sangat menyeronokkan.|This investigation is a lot of fun.', 'Murid perlu berhati-hati semasa menjalankan penyiasatan.|Pupils must be careful during the investigation.'], [L('Hipotesis menghubungkan perkara yang diubah dengan perkara yang diukur, dan boleh diuji.', 'A hypothesis links the thing changed with the thing measured, and can be tested.')], { key: 'pbh' + ei + k, objOnly: true });
    const nm = [L('dimanipulasikan', 'manipulated'), L('bergerak balas', 'responding'), L('dimalarkan', 'constant')][k];
    const why = [L('Perkara yang sengaja diubah.', 'The thing changed on purpose.'), L('Perkara yang diukur atau diperhatikan.', 'The thing measured or observed.'), L('Perkara yang ditetapkan sama supaya ujian adil.', 'The thing kept the same so that the test is fair.')][k];
    return make(story + L(`Apakah pemboleh ubah <b>${nm}</b>?`, `What is the <b>${nm}</b> variable?`), e[k + 1], [1, 2, 3].filter((j) => j !== k + 1).map((j) => e[j]).concat('nama murid|the pupils’ names'), [cap(nm) + ': ' + why.charAt(0).toLowerCase() + why.slice(1)], { key: 'pbh' + ei + k, objOnly: true });
  };
  const POLA = [
    ['Bilangan sel kering|Number of dry cells', [1, 2, 3, 4], 'Kecerahan mentol (unit)|Brightness of the bulb (units)', [2, 4, 6, 8]],
    ['Suhu air (°C)|Water temperature (°C)', [20, 40, 60, 80], 'Masa gula larut (saat)|Time for sugar to dissolve (seconds)', [90, 60, 40, 25]],
    ['Jisim pemberat (g)|Mass of the weight (g)', [50, 100, 150, 200], 'Panjang spring (cm)|Length of the spring (cm)', [12, 14, 16, 18]],
    ['Kelajuan angin (m/s)|Wind speed (m/s)', [1, 2, 3, 4], 'Masa kain kering (minit)|Drying time (minutes)', [80, 65, 50, 35]],
    ['Tinggi tanjakan (cm)|Height of the ramp (cm)', [10, 20, 30, 40], 'Jarak kereta mainan (cm)|Distance of the toy car (cm)', [45, 80, 120, 155]],
    ['Jarak dari lampu (cm)|Distance from the lamp (cm)', [10, 20, 30, 40], 'Keamatan cahaya (unit)|Light intensity (units)', [64, 16, 7, 4]]];
  G.pola = () => {
    const i = R.int(0, POLA.length - 1), p = POLA[i], up = p[3][3] > p[3][0], strip = (s) => tx(s).replace(/ \([^)]*\)/, '').replace(/^./, (c) => c.toLowerCase());
    const x = strip(p[0]), y = strip(p[2]), tb = table(tx(p[0]), p[1], tx(p[2]), p[3]);
    if (R.chance(0.5)) return make(L(`Apakah pola perubahan <b>${y}</b>?`, `What is the pattern of change in the <b>${y}</b>?`) + tb, up ? 'bertambah|increases' : 'berkurang|decreases', [up ? 'berkurang|decreases' : 'bertambah|increases', 'tidak berubah|stays the same', 'bertambah kemudian berkurang|increases then decreases'], L(`Nilai berubah daripada ${p[3][0]} kepada ${p[3][3]}.`, `The value changes from ${p[3][0]} to ${p[3][3]}.`), { key: 'pol' + i, accept: up ? ['bertambah', 'meningkat', 'menaik', 'semakin bertambah', 'increases', 'increase', 'increasing'] : ['berkurang', 'menurun', 'semakin berkurang', 'berkurangan', 'decreases', 'decrease', 'decreasing'] });
    const C = (a, b) => L(`Apabila ${x} ${a ? 'bertambah' : 'berkurang'}, ${y} ${b ? 'bertambah' : 'berkurang'}.`, `When the ${x} ${a ? 'increases' : 'decreases'}, the ${y} ${b ? 'increases' : 'decreases'}.`);
    return make(L('Apakah kesimpulan yang betul daripada jadual ini?', 'Which conclusion from this table is correct?') + tb, C(1, up), [C(1, !up), L(`Apabila ${x} bertambah, ${y} tidak berubah.`, `When the ${x} increases, the ${y} stays the same.`)], [L(`Lihat arah kedua-dua baris: baris atas bertambah, baris bawah ${up ? 'bertambah' : 'berkurang'}.`, `Compare the two rows: the top row increases and the bottom row ${up ? 'increases' : 'decreases'}.`)], { key: 'polk' + i, objOnly: true });
  };
  G.tuasLabel = () => {
    const N = { beban: 'beban|load', daya: 'daya|effort', fulkrum: 'fulkrum|fulcrum' }, k = R.pick(Object.keys(N)), f = R.chance(0.5);
    return make(L('Apakah bahagian tuas yang bertanda <b>X</b>?', 'Which part of the lever is marked <b>X</b>?') + vis(V().tuas(k, f)), N[k], Object.keys(N).filter((x) => x !== k).map((x) => N[x]), { beban: L('Beban ialah objek yang hendak digerakkan.', 'The load is the object to be moved.'), daya: L('Daya ialah tolakan atau tarikan yang dikenakan.', 'The effort is the push or pull applied.'), fulkrum: L('Fulkrum ialah titik sokongan tuas.', 'The fulcrum is the supporting point.') }[k], { key: 'tu' + k + f, accept: [...two(N[k]), ...(k === 'daya' ? ['force'] : k === 'fulkrum' ? ['fulcrum', 'fulkrum'] : [])] });
  };
  const RANTAI = [['padi|paddy', 'tikus|rat', 'ular|snake', 'helang|eagle'], ['rumput|grass', 'belalang|grasshopper', 'katak|frog', 'ular|snake'], ['daun sawi|mustard leaf', 'ulat|caterpillar', 'burung|bird', 'kucing|cat'], ['rumpai air|water weed', 'siput air|water snail', 'ikan|fish', 'burung bangau|heron'], ['rumput|grass', 'arnab|rabbit', 'musang|fox', 'harimau|tiger']];
  G.rantai = () => {
    const ci = R.int(0, RANTAI.length - 1), c = RANTAI[ci], k = R.int(0, 3), chain = vis(V().rantai(c.map(tx)));
    if (k === 3) { // population
      const i = R.int(1, 2), x = tx(c[i]), prev = tx(c[i - 1]), next = tx(c[i + 1]);
      const A = (a, b) => L(`${prev} ${a ? 'bertambah' : 'berkurang'}, ${next} ${b ? 'bertambah' : 'berkurang'}`, `${prev}: more, ${next}: ${b ? 'more' : 'fewer'}`.replace('more', a ? 'more' : 'fewer'));
      return make(chain + L(`Apakah yang mungkin berlaku jika semua <b>${x}</b> mati?`, `What is likely to happen if every <b>${x}</b> dies?`), A(1, 0), [A(0, 1), A(1, 1), A(0, 0)], [L(`Tiada lagi yang memakan ${prev}, jadi ${prev} bertambah.`, `Nothing eats the ${prev} any more, so there is more ${prev}.`), L(`${cap(next)} kehilangan makanan, jadi berkurang.`, `The ${next} loses its food, so there are fewer.`)], { key: 'rp' + ci + i, objOnly: true });
    }
    const nm = ['pengeluar|producer', 'pengguna primer|primary consumer', 'pengguna sekunder|secondary consumer'][k];
    return make(chain + L(`Dalam rantai makanan ini, yang manakah <b>${tx(nm)}</b>?`, `In this food chain, which one is the <b>${tx(nm)}</b>?`), c[k], c.filter((_, j) => j !== k), [L('Pengeluar ialah tumbuhan; pengguna primer makan tumbuhan; pengguna sekunder makan pengguna primer.', 'The producer is a plant; the primary consumer eats plants; the secondary consumer eats the primary consumer.')], { key: 'ra' + ci + k });
  };
  G.litarJenis = () => {
    const par = R.chance(0.5), k = R.int(0, 1), n = R.int(2, 3);
    if (!k) return make(L('Apakah jenis litar ini?', 'What type of circuit is this?') + vis(V().litarJenis(par, n)), par ? 'litar selari|parallel circuit' : 'litar bersiri|series circuit', [par ? 'litar bersiri|series circuit' : 'litar selari|parallel circuit', 'litar terbuka|open circuit'], par ? L('Setiap mentol mempunyai laluan elektriknya sendiri.', 'Each bulb has its own path for electricity.') : L('Elektrik hanya ada satu laluan melalui semua mentol.', 'Electricity has only one path through all the bulbs.'), { key: 'lj' + par + n, accept: par ? ['selari', 'litar selari', 'parallel', 'parallel circuit'] : ['bersiri', 'siri', 'litar bersiri', 'litar siri', 'series', 'series circuit'] });
    return make(L('Apakah yang berlaku jika <b>satu</b> mentol dalam litar ini terbakar?', 'What happens if <b>one</b> bulb in this circuit blows?') + vis(V().litarJenis(par, n)), par ? 'mentol lain masih menyala|the others stay on' : 'semua mentol padam|all the bulbs go out', [par ? 'semua mentol padam|all the bulbs go out' : 'mentol lain masih menyala|the others stay on', 'mentol lain bertukar warna|the others change colour'], par ? L('Litar selari: elektrik masih mengalir melalui laluan lain.', 'Parallel circuit: electricity still flows along the other path.') : L('Litar bersiri: satu-satunya laluan sudah terputus.', 'Series circuit: the only path is broken.'), { key: 'ljb' + par + n, objOnly: true });
  };
  G.termometer = () => {
    const v = R.int(3, 48) * 2;
    return num(L('Berapakah suhu yang ditunjukkan oleh termometer ini?', 'What temperature does this thermometer show?') + vis(V().termometer(v)), v, '°C', R.shuffle([v + 2, v - 2, v + 10, v - 10, v + 1].filter((x) => x > 0 && x <= 100)), [L('Setiap senggatan kecil bernilai 2 °C.', 'Each small mark is worth 2 °C.'), L('Baca pada hujung turus cecair.', 'Read at the top of the liquid column.')], { key: 'ter' + v });
  };
  const PAKU = [
    ['air', 'air paip|tap water', 'berkarat|it rusts', 'Ada air dan udara, jadi paku berkarat.|There is water and air, so the nail rusts.'],
    ['garam', 'air garam|salt water', 'berkarat dengan cepat|it rusts quickly', 'Air garam mempercepatkan pengaratan.|Salt water speeds up rusting.'],
    ['kering', 'udara kering dengan kalsium klorida kontang|dry air with anhydrous calcium chloride', 'tidak berkarat|it does not rust', 'Kalsium klorida menyerap wap air, jadi tiada air.|Calcium chloride absorbs water vapour, so there is no water.'],
    ['minyak', 'air yang telah dididihkan dengan lapisan minyak di atas|boiled water with a layer of oil on top', 'tidak berkarat|it does not rust', 'Mendidihkan air mengeluarkan udara, dan minyak menghalang udara masuk.|Boiling removes the air, and the oil keeps new air out.']];
  G.paku = () => {
    const i = R.int(0, 3), p = PAKU[i];
    if (R.chance(0.4)) {
      const yes = R.chance(0.5), pool = PAKU.map((x, j) => ({ j, r: j < 2, k: x[0] })), good = R.pick(pool.filter((x) => x.r === yes)), bad = R.shuffle(pool.filter((x) => x.r !== yes)), set = R.shuffle([good, ...bad]);
      const lab = (j) => 'PQR'[set.findIndex((x) => x.j === j)];
      return make(L(`Paku besi <b>manakah ${yes ? 'akan berkarat' : 'tidak akan berkarat'}</b> selepas seminggu?`, `Which iron nail <b>${yes ? 'will rust' : 'will not rust'}</b> after a week?`) + vis(set.map((x) => V().tabungPaku(x.k, lab(x.j))).join('')) + `<ul class="legend">${set.map((x) => `<li><b>${lab(x.j)}</b>: ${tx(PAKU[x.j][1])}</li>`).join('')}</ul>`, lab(good.j), set.filter((x) => x !== good).map((x) => lab(x.j)), [L('Pengaratan memerlukan air dan udara.', 'Rusting needs both water and air.'), tx(PAKU[good.j][3])], { key: 'pk' + yes + good.j });
    }
    return make(L(`Apakah yang berlaku kepada paku besi ini selepas seminggu? Kandungan tabung uji: <b>${tx(p[1])}</b>.`, `What happens to this iron nail after a week? The test tube contains <b>${tx(p[1])}</b>.`) + vis(V().tabungPaku(p[0])), i < 2 ? 'paku berkarat|the nail rusts' : 'paku tidak berkarat|the nail does not rust', [i < 2 ? 'paku tidak berkarat|the nail does not rust' : 'paku berkarat|the nail rusts', 'paku mencair|the nail melts'], tx(p[3]), { key: 'pa' + i, objOnly: true });
  };
  const FASA = [['anak bulan|new moon', 'Bahagian yang menghadap Bumi tidak menerima cahaya Matahari.|The side facing the Earth receives no sunlight.'], ['bulan sabit|crescent moon', 'Hanya sebahagian kecil Bulan yang bercahaya dapat dilihat.|Only a thin lit part of the Moon can be seen.'], ['bulan separa|half moon', 'Separuh daripada permukaan yang kita lihat bercahaya.|Half of the face we see is lit.'], ['bulan purnama|full moon', 'Seluruh permukaan yang menghadap Bumi bercahaya.|The whole side facing the Earth is lit.']];
  G.fasaBulan = () => {
    const i = R.int(0, 3), wane = R.chance(0.5), f = FASA[i];
    return make(L('Apakah fasa Bulan yang ditunjukkan?', 'Which phase of the Moon is shown?') + vis(V().bulan(i, wane)), f[0], FASA.filter((_, j) => j !== i).map((x) => x[0]), tx(f[1]), { key: 'fb' + i, accept: [...two(f[0]), ...[['bulan baharu', 'bulan baru'], ['sabit', 'crescent'], ['separa', 'half', 'quarter moon', 'first quarter', 'last quarter', 'bulan separuh'], ['purnama', 'full', 'bulan penuh']][i]] });
  };
  G.kelajuan = () => {
    const S = R.pick([['Sebuah kereta|A car', 'km', 'jam', [40, 50, 60, 70, 80, 90], [2, 3, 4]], ['Seorang pelari|A runner', 'm', 'saat', [4, 5, 6, 8], [10, 15, 20, 25]], ['Kereta mainan|A toy car', 'cm', 'saat', [5, 10, 15, 20], [4, 6, 8, 10]], ['Sebuah kereta api|A train', 'km', 'jam', [80, 100, 120], [2, 3, 5]]]);
    const v = R.pick(S[3]), t = R.pick(S[4]), d = v * t, su = S[1] === 'km' ? 'km/j' : S[1] + '/s', sl = S[1] === 'km' ? L('km/j', 'km/h') : su, tl = S[2] === 'jam' ? L('jam', 'hours') : L('saat', 'seconds'), who = tx(S[0]), k = R.int(0, 2), key = 'kj' + S[0] + v + t + k;
    if (k === 0) return num(L(`${who} bergerak sejauh <b>${d} ${S[1]}</b> dalam masa <b>${t} ${tl}</b>. Berapakah kelajuannya?`, `${who} travels <b>${d} ${S[1]}</b> in <b>${t} ${tl}</b>. What is its speed?`), v, su, [d * t, d - t, v + t, v * 2], [L('Kelajuan = jarak ÷ masa', 'Speed = distance ÷ time'), `${d} ÷ ${t} = ${v} ${sl}`], { key });
    if (k === 1) return num(L(`${who} bergerak dengan kelajuan <b>${v} ${sl}</b> selama <b>${t} ${tl}</b>. Berapakah jarak yang dilalui?`, `${who} moves at <b>${v} ${sl}</b> for <b>${t} ${tl}</b>. How far does it travel?`), d, S[1], [v + t, d + v, d - v, v], [L('Jarak = kelajuan × masa', 'Distance = speed × time'), `${v} × ${t} = ${d} ${S[1]}`], { key });
    return num(L(`${who} bergerak sejauh <b>${d} ${S[1]}</b> dengan kelajuan <b>${v} ${sl}</b>. Berapakah masa yang diambil?`, `${who} travels <b>${d} ${S[1]}</b> at <b>${v} ${sl}</b>. How long does it take?`), t, S[2], [t + 1, t * 2, t + 2, t - 1], [L('Masa = jarak ÷ kelajuan', 'Time = distance ÷ speed'), `${d} ÷ ${v} = ${t} ${tl}`], { key });
  };
  G.bandingLaju = () => {
    const sameT = R.chance(0.5), N = R.shuffle(['Ali|Ali', 'Mei|Mei', 'Ravi|Ravi', 'Siti|Siti']).map(tx), base = sameT ? 10 : 100, vals = R.shuffle(sameT ? [45, 52, 60, 68] : [15, 17, 19, 22]), fast = R.chance(0.5);
    const best = N[vals.indexOf((sameT === fast ? Math.max : Math.min)(...vals))];
    return make(L(`Empat murid berlari ${sameT ? `selama <b>${base} saat</b>. Jadual menunjukkan jarak setiap murid.` : `sejauh <b>${base} m</b>. Jadual menunjukkan masa setiap murid.`} Siapakah yang paling <b>${fast ? 'laju' : 'perlahan'}</b>?`, `Four pupils run ${sameT ? `for <b>${base} seconds</b>. The table shows how far each one goes.` : `<b>${base} m</b>. The table shows each pupil’s time.`} Who is the <b>${fast ? 'fastest' : 'slowest'}</b>?`) + table(L('Murid', 'Pupil'), N, sameT ? L('Jarak (m)', 'Distance (m)') : L('Masa (saat)', 'Time (seconds)'), vals), best, N.filter((x) => x !== best), sameT ? L('Masa sama: yang paling jauh ialah yang paling laju.', 'Same time: the one who goes farthest is fastest.') : L('Jarak sama: masa paling singkat bermaksud paling laju.', 'Same distance: the shortest time means the fastest.'), { key: 'bl' + sameT + fast + N.join() });
  };
  G.gerhana = () => {
    const sol = R.chance(0.5), k = R.int(0, 2), b = 'gerhana Bulan|lunar eclipse', m = 'gerhana Matahari|solar eclipse';
    if (k === 0) return make(L('Apakah fenomena yang ditunjukkan dalam rajah?', 'Which event does the diagram show?') + vis(V().gerhana(sol)), sol ? m : b, [sol ? b : m, 'fasa Bulan|phases of the Moon', 'siang dan malam|day and night'], sol ? L('Bulan berada di antara Matahari dengan Bumi.', 'The Moon is between the Sun and the Earth.') : L('Bumi berada di antara Matahari dengan Bulan.', 'The Earth is between the Sun and the Moon.'), { key: 'ge0' + sol });
    if (k === 1) return make(L(`Objek manakah berada di <b>tengah</b> semasa ${sol ? 'gerhana Matahari' : 'gerhana Bulan'}?`, `Which body is in the <b>middle</b> during a ${sol ? 'solar' : 'lunar'} eclipse?`), sol ? 'Bulan|the Moon' : 'Bumi|the Earth', [sol ? 'Bumi|the Earth' : 'Bulan|the Moon', 'Matahari|the Sun', 'Marikh|Mars'], sol ? L('Matahari – Bulan – Bumi.', 'Sun – Moon – Earth.') : L('Matahari – Bumi – Bulan.', 'Sun – Earth – Moon.'), { key: 'ge1' + sol, accept: sol ? ['Bulan', 'the Moon', 'Moon'] : ['Bumi', 'the Earth', 'Earth'] });
    return make(L(`Bayang-bayang objek manakah menyebabkan ${sol ? 'gerhana Matahari' : 'gerhana Bulan'}?`, `Whose shadow causes a ${sol ? 'solar' : 'lunar'} eclipse?`), sol ? 'bayang-bayang Bulan|the Moon’s shadow' : 'bayang-bayang Bumi|the Earth’s shadow', [sol ? 'bayang-bayang Bumi|the Earth’s shadow' : 'bayang-bayang Bulan|the Moon’s shadow', 'bayang-bayang Matahari|the Sun’s shadow'], sol ? L('Bayang-bayang Bulan jatuh di Bumi.', 'The Moon’s shadow falls on the Earth.') : L('Bulan memasuki bayang-bayang Bumi.', 'The Moon enters the Earth’s shadow.'), { key: 'ge2' + sol, accept: sol ? ['bulan', 'moon', 'the moon', 'bayang-bayang bulan'] : ['bumi', 'earth', 'the earth', 'bayang-bayang bumi'] });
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

  window.ENGINE = { R, G, L, fmt, tx, two, steps, cap, specsOf, drawer, make, check, norm, EKS };
})();
