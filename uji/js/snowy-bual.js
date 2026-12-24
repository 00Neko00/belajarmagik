/* TANYA SNOWY: perbualan di laman utama. Dimuatkan hanya apabila Snowy diketik.
   Snowy bukan AI: ia mencari dalam nota (js/snowy-tahu-r.json dan -m.json), senarai topik (js/topik.js) dan bank soalan (soalan/).
   Tiada mesej disimpan atau dihantar keluar. Ayat tetap: js/snowy-ayat.js. */
(function () {
  const A = window.BM_APPS, { SUBJEK } = A, TOPIK = window.BM_TOPIK, BM = window.BM, MN = window.BM_MAIN, AYAT = window.SNOWY_AYAT, H = window.SNOWY_HIDUP;
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt() + ';'), rnd = (a) => a[Math.floor(Math.random() * a.length)];
  const lamanBM = () => document.documentElement.lang !== 'en';
  let bm = lamanBM(), tahunPilih = 0, tunggu = null, lepasSoalan = [], topikAkhir = null, gagal = 0;
  const L = (m, e) => (bm ? m : e), ayat = (id, v = {}) => AYAT[id][bm ? 1 : 2].replace(/\{(\w+)\}/g, (_, k) => v[k] || '');
  const tahun = () => { if (tahunPilih) return tahunPilih; const s = BM.sesi(), k = s && BM.kid(); return k ? BM.year(k) : 0; };
  const namaTahun = (y) => (y > 6 ? L('Tingkatan ', 'Form ') + (y - 6) : L('Tahun ', 'Year ') + y);
  const subj = (i) => L(SUBJEK[i][1], SUBJEK[i][2]), buka = (i) => ['ada', 'luar'].includes(SUBJEK[i][8]);
  /* Tahun sebenar (1–11) sesuatu topik; 0 = bahasa untuk pemula */
  const tahunTopik = (a, k) => { const n = (TOPIK[a][k] || [])[2] || 0; return n && SUBJEK[a][5] === 'm' && n < 6 ? n + 6 : n; };

  // ---------- bahasa dan perkataan ----------
  const rata = (s) => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’'`]/g, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  const HENTI_MS = 'apa apakah itu ini ialah adalah saya aku kamu awak nak mahu hendak boleh tolong yang dan atau di ke dari daripada pada dengan untuk bagaimana macam mana kenapa mengapa siapa bila berapa tentang pasal maksud erti jelaskan terangkan terang ajar ajarkan belajar cari tunjuk tunjukkan beri bagi buka topik subjek bab nota satu lagi soalan latihan kuiz cikgu snowy dalam ada tak tidak faham susah sukar lah ya la contoh maksudnya beritahu ceritakan jawapan perkataan tahun tingkatan darjah'.split(' ');
  const HENTI_EN = 'what whats is are was were the a an of to in on for and or how do does did i im me my you your can could please help explain tell about learn study find show give open topic subject chapter notes one another question questions quiz practice meaning mean means define definition want need why who when where which it this that with understand dont not hard difficult some example word year form teach'.split(' ');
  const HM = new Set(HENTI_MS), HE = new Set(HENTI_EN), henti = (w) => HM.has(w) || HE.has(w);
  const bahasa = (t) => { let m = 0, e = 0; t.split(' ').forEach((w) => { if (HM.has(w)) m++; if (HE.has(w)) e++; }); return m > e ? true : e > m ? false : lamanBM(); };
  const kata = (t) => [...new Set(rata(t).split(' ').filter((w) => w.length > 1 && !henti(w)))];

  // ---------- nama subjek ----------
  const NAMA = [[/\b(add ?maths?|additional math\w*|matematik tambahan)\b/, 'am'], [/\b(matematik|maths?|mathematics|matemagik)\b/, 'mm', 'm2'], [/\b(bahasa melayu|bahasa malaysia|malay)\b/, 'bm', 'b2'], [/\b(bahasa inggeris|inggeris|english)\b/, 'en', 'e2'], [/\b(sains|science)\b/, 'sn', 'n2'], [/\b(sejarah|history)\b/, 'sj', 's2'], [/\b(rbt|reka bentuk( dan teknologi)?|design and technology)\b/, 'rb', 'r2'], [/\b(pendidikan islam|agama islam|islamic( education)?|ustaz|ustazah)\b/, 'pi', 'p2'], [/\b(pendidikan muzik|muzik|music)\b/, 'mz', 'z2'],
    [/\b(geografi|geography)\b/, 'g2'], [/\b(fizik|physics)\b/, 'fz'], [/\b(kimia|chemistry)\b/, 'km'], [/\b(biologi|biology)\b/, 'bi'], [/\b(prinsip perakaunan|perakaunan|accounting)\b/, 'ak'], [/\b(bahasa )?tamil\b/, 'ta'], [/\b(bahasa )?(mandarin|cina|chinese)\b/, 'zh'], [/\b(bahasa )?(arab|arabic)\b/, 'ar'], [/\b(bahasa )?(jerman|german)\b/, 'de'], [/\b(bahasa )?(jepun|japanese)\b/, 'ja']];
  /** Subjek yang disebut: { i: id untuk Tahun murid, baki: teks tanpa nama subjek, tiada: subjek itu tiada untuk Tahun itu } */
  function cariSubjek(t, y) {
    if (/^(bm|bi)$/.test(t)) return { i: t === 'bm' ? (y > 6 ? 'b2' : 'bm') : y > 6 ? 'e2' : 'en', baki: '' };
    for (const [re, r, m] of NAMA) if (re.test(t)) { const baki = t.replace(re, ' ').replace(/\s+/g, ' ').trim(), l = [r, m].filter(Boolean), i = l.find((x) => !y || (y >= SUBJEK[x][6] && y <= SUBJEK[x][7])); return { i: i || l[0], baki, tiada: !i, dua: !y && l.length > 1 }; }
    return null;
  }
  const cariTahun = (t) => { const a = /\b(?:tahun|darjah|year|standard)\s*([1-6])\b/.exec(t), b = /\b(?:tingkatan|form|ting)\s*([1-5])\b/.exec(t); return a ? +a[1] : b ? +b[1] + 6 : 0; };

  // ---------- pautan ----------
  function pautan(i, k) {
    const s = BM.sesi(), kid = s && BM.kid(); if (!k || !kid || !TOPIK[i][k] || (A.MATE[i] && !BM.mate.siap(s.uid, kid, i)) || SUBJEK[i][8] !== 'ada') return `#buka-${i}`;
    const p = k.indexOf('-'), a = k.slice(0, p), b = k.slice(p + 1);
    if (['mm', 'bm', 'en', 'sn', 'sj', 'rb', 'mz', 'b2', 'e2', 's2', 'g2', 'r2', 'z2'].includes(i)) return `apps/${i}/index.html#/unit/${a}/${b}`;
    if (i === 'm2') return `apps/m2/index.html#/bab/${a}/${b}`; if (['fz', 'bi', 'n2', 'ak', 'km'].includes(i)) return `apps/${i}/index.html#bab-${k}`; if (i === 'am') return `apps/am/index.html#${k}`; return `#buka-${i}`;
  }
  const namaTopik = (i, k) => L(TOPIK[i][k][0], TOPIK[i][k][1]);
  const bTopik = (i, k, u) => ({ t: `${L('Buka', 'Open')} ${namaTopik(i, k)}`, h: pautan(i, k), u }), bSoal = (i, k) => ({ t: L('Beri saya soalan', 'Give me a question'), f: () => soal(i, k) });

  // ---------- cari dalam nota ----------
  const fail = {}, ambil = (n) => (fail[n] = fail[n] || fetch(`${BM.root}js/snowy-tahu-${n}.json`).then((r) => (r.ok ? r.json() : Promise.reject(new Error(n)))).then(indeks).catch((e) => { delete fail[n]; throw e; }));
  function indeks(D) {
    const isi = [], df = new Map(), tambah = (x) => { x.w = new Set(rata(x.teks).split(' ').filter((w) => w.length > 1)); x.w.forEach((w) => df.set(w, (df.get(w) || 0) + 1)); isi.push(x); };
    for (const i in D) { for (const g of D[i].g) tambah({ j: 'g', i, k: g[4], a: rata(g[0]), b: rata(g[1]), g, teks: `${g[0]} ${g[1]}` }); for (const k in D[i].t) D[i].t[k].forEach((f) => tambah({ j: 'f', i, k, f, teks: f.join(' ') })); }
    for (const i in TOPIK) if (SUBJEK[i] && buka(i)) { const r = D.mm ? SUBJEK[i][5] !== 'm' : SUBJEK[i][5] === 'm'; if (r) for (const k in TOPIK[i]) { const t = TOPIK[i][k]; tambah({ j: 't', i, k, a: rata(t[0]), b: rata(t[1]), teks: t.cari || `${t[0]} ${t[1]}` }); } }
    return { isi, df, n: isi.length };
  }
  /* Padanan perkataan: sama, atau satu bentuk kata yang lain (tumbuhan/tumbuh, plants/plant). */
  const sama = (q, W) => { if (W.has(q)) return 1; if (q.length < 4) return 0; for (const w of W) if (w.length > 3 && Math.abs(w.length - q.length) < 4 && (w.startsWith(q) || q.startsWith(w))) return 0.75; return 0; };
  const BAHASA = ['bm', 'b2', 'en', 'e2'];
  async function cari(t, { y, i: hanya, kamus }) {
    const Q = kata(t); if (!Q.length) return null; const frasa = Q.join(' ');
    const nama = !y ? ['r', 'm'] : y > 6 ? ['m', 'r'] : ['r', 'm'], X = await Promise.all(nama.map(ambil)); let g = null, f = null; const T = [], tajuk = {};
    X.forEach((x, n) => { const bobot = Q.map((q) => { let d = x.df.get(q) || 0; return Math.log(1 + x.n / (1 + d)); }), jum = bobot.reduce((a, b) => a + b, 0);
      for (const e of [...x.isi.filter((z) => z.j === 't'), ...x.isi.filter((z) => z.j !== 't')]) { if (hanya && e.i !== hanya) continue; let s = 0; for (let q = 0; q < Q.length; q++) s += bobot[q] * sama(Q[q], e.w); if (!s) continue; const p = s / jum; if (p < 0.5) continue;
        const ty = e.k ? tahunTopik(e.i, e.k) : 0, dekat = (y && ty ? (ty === y ? 1.5 : ty < y ? 1.2 - 0.15 * (y - ty) : 0.6 - 0.3 * (ty - y)) : 0) - (y ? n * 1.2 : n * 0.2); let v = p * 5 + dekat; e.p = p;
        if (e.j === 'g') { const tepat = e.a === frasa || e.b === frasa || e.a === rata(t) || e.b === rata(t); if (!tepat && e.w.size > Q.length + 2) v -= 1.5; v += (tepat ? 3 : 0) + (BAHASA.includes(e.i) ? (kamus ? 1.5 : -1.5) : 0) + (kamus ? 0.5 : 0); if (!g || v > g.v) g = { e, v, p, tepat }; }
        else if (e.j === 't') { v += e.a === frasa || e.b === frasa ? 3 : 0.8 * (Q.length / Math.max(2, e.w.size)); T.push({ e, v, p }); tajuk[e.i + e.k] = p; }
        else { if (p < 0.7) continue; v += 1.6 * (tajuk[e.i + e.k] || 0); const s0 = rata(e.f[0]) + ' ', s1 = rata(e.f[1]) + ' '; if (new RegExp(`^(\\w+ ){0,2}${frasa} (ialah|adalah|bermaksud|merupakan)`).test(s0) || new RegExp(`^(an? |the )?${frasa} (is|are|means?)\\b`).test(s1 + s0)) v += 2.5; if (!e.f[1] && !bm) v -= 0.6; if (BAHASA.includes(e.i)) v -= 0.8; if (!f || v > f.v) f = { e, v, p }; } } });
    T.sort((a, b) => b.v - a.v); return { g, f, T: T.filter((x, n) => !n || !y || tahunTopik(x.e.i, x.e.k) <= y + 1) };
  }

  // ---------- kira ----------
  const fpb = (a, b) => { a = a < 0n ? -a : a; while (b) [a, b] = [b, a % b]; return a; }, pec = (a, b) => { if (b < 0n) { a = -a; b = -b; } const d = fpb(a, b) || 1n; return [a / d, b / d]; };
  function kira(teks) {
    let s = ' ' + teks.toLowerCase().replace(/[,](?=\d{3}\b)/g, '').replace(/(\d) (?=\d{3}\b)/g, '$1') + ' ';
    s = s.replace(/[−–]/g, '-').replace(/\b(darab|didarab dengan|kali|times|multiplied by)\b|[×*]/g, ' * ').replace(/(\d)\s*x\s*(?=\d)/g, '$1 * ').replace(/\b(dibahagi(kan)?( dengan)?|bahagi|divided by)\b|÷/g, ' : ').replace(/\b(ditambah|tambah|campur|plus)\b/g, ' + ').replace(/\b(ditolak|tolak|minus)\b/g, ' - ').replace(/\b(peratus|percent|per cent)\b/g, '%').replace(/%\s*(daripada|dari|of)\b/g, ' % * ').replace(/\b(berapakah|berapa|apakah|apa|kira|kirakan|hitung|cari|jawapan|nilai|tolong|snowy|whats|what|what's|is|calculate|work out|the|answer|to|for|dengan|ialah|sama|equals?)\b|[?=!]/g, ' ').trim();
    if (!/^[\d.\s+\-*:/%()]+$/.test(s) || !/\d\s*(%\s*)?[+\-*:/]\s*[\d(-]/.test(s) || s.length > 60 || /\d{10}/.test(s) || /\d\s+\d/.test(s)) return null;
    const tk = s.match(/\d+(?:\.\d+)?|[+\-*:/%()]/g); let n = 0; const op = new Set(tk.filter((x, i) => i && /[+\-*:/%]/.test(x))), pecahan = tk.includes('/');
    const angka = () => { const x = tk[n++]; if (x === '(') { const v = tambah(); if (tk[n++] !== ')') throw 0; return v; } if (x === '-') { const v = angka(); return [-v[0], v[1]]; } if (!/^\d/.test(x || '')) throw 0; const [a, b = ''] = x.split('.'); return pec(BigInt(a + b), 10n ** BigInt(b.length)); };
    const bagi = (a, b) => { if (!b[0]) throw 1; return pec(a[0] * b[1], a[1] * b[0]); };
    const rapat = () => { let v = angka(); while (tk[n] === '/' || tk[n] === '%') { if (tk[n++] === '%') v = pec(v[0], v[1] * 100n); else v = bagi(v, angka()); } return v; };
    const darab = () => { let v = rapat(); while (tk[n] === '*' || tk[n] === ':') { const o = tk[n++], w = rapat(); v = o === '*' ? pec(v[0] * w[0], v[1] * w[1]) : bagi(v, w); } return v; };
    const tambah = () => { let v = darab(); while (tk[n] === '+' || tk[n] === '-') { const o = tk[n++], w = darab(); v = pec(v[0] * w[1] + (o === '+' ? 1n : -1n) * w[0] * v[1], v[1] * w[1]); } return v; };
    const papar = tk.join(' ').replace(/ \/ /g, '/').replace(/\*/g, '×').replace(/:/g, '÷').replace(/-/g, '−').replace(/\( /g, '(').replace(/ \)/g, ')').replace(/ %/g, '%');
    try { const v = tambah(); if (n !== tk.length) return null; let d = v[1]; while (d % 2n === 0n) d /= 2n; while (d % 5n === 0n) d /= 5n;
      const pcs = `${v[0]}/${v[1]}`.replace('-', '−'), per = Number(v[0]) / Number(v[1]), dec = String(+per.toFixed(8)).replace('-', '−'); let j = v[1] === 1n ? String(v[0]).replace('-', '−') : pecahan ? pcs + (d === 1n ? ` = ${dec}` : '') : d === 1n ? dec : pcs;
      if (tk.length === 3 && tk[1] === ':' && v[1] !== 1n && !/\./.test(s)) { const a = BigInt(tk[0]), b = BigInt(tk[2]); j = `${a / b} ${L('baki', 'remainder')} ${a % b} (${j})`; }
      return { papar, j, nilai: v, p: op.has('%') ? 'peratus' : pecahan && (op.has('+') || op.has('-')) ? 'pecahan' : [...op].filter((x) => x !== '/').length > 1 ? 'campur' : op.has('*') ? 'darab' : op.has('+') ? 'tambah' : op.has('-') ? 'tolak' : 'bahagi' };
    } catch (e) { return e === 1 ? { sifar: 1 } : null; }
  }
  const samaNilai = (t, v) => { const m = /^\s*[-−]?\s*(\d{1,12}(?:[ ,]\d{3})*(?:\.\d{1,8})?)(?:\s*\/\s*(\d{1,9}))?\s*$/.exec(t); if (!m) return null; const neg = /^\s*[-−]/.test(t), [a, b = ''] = m[1].replace(/[ ,]/g, '').split('.'); if (m[2] && !+m[2]) return false; const x = pec(BigInt(a + b) * (neg ? -1n : 1n), 10n ** BigInt(b.length) * BigInt(m[2] || 1)); return x[0] === v[0] && x[1] === v[1]; };

  // ---------- soalan latihan ----------
  async function soal(i, k) {
    if (!i) { const y = tahun(); if (!y) return tanyaTahun(() => soal()); return kata_('subjek-pilih', [], MN.boleh(y).filter((x) => SUBJEK[x][5] !== 'b').map((x) => ({ t: subj(x), f: () => soal(x) }))); }
    const y = k ? tahunTopik(i, k) || 1 : tahun() || SUBJEK[i][6], bank = await MN.muat([i], y, bm ? 'ms' : 'en'); const b = bank[0]; if (b && k) { const tk = b.topik[k] ? k : k.slice(k.indexOf('-') + 1); if (b.topik[tk]) b.topik = { [tk]: b.topik[tk] }; else return kata_('soalan-tiada', [], [bTopik(i, k, 1)]); }
    const x = b && MN.pilih(bank, lepasSoalan); if (!x) return kata_('soalan-tiada'); topikAkhir = [i, k];
    const el = kata_(lepasSoalan.length > 1 ? 'soalan-2' : 'soalan-1'), d = document.createElement('div'), l = [...x.pilihan].sort(() => Math.random() - 0.5), kunci = TOPIK[i][x.kunci] ? x.kunci : '';
    d.innerHTML = `<small>${esc(subj(i))}${kunci ? ` · ${esc(namaTopik(i, kunci))}` : ''}</small><div>${x.q}</div><div class="bl-pilih">${l.map((o, n) => `<button type="button" data-n="${n}">${o}</button>`).join('')}</div><div class="bl-but"></div>`; el.append(d); skrol(el);
    let salah = 0; const but = d.querySelector('.bl-but'), P = [...d.querySelectorAll('.bl-pilih button')], hidupLagi = () => P.filter((p) => !p.disabled && l[p.dataset.n] !== x.betul);
    const habis = (id, terang) => { P.forEach((p) => { p.disabled = true; if (l[p.dataset.n] === x.betul) p.classList.add('betul'); }); but.innerHTML = ''; const e = kata_(id, terang ? [{ html: x.sebab }] : [], [{ t: L('Satu lagi', 'Another one'), f: () => soal(i, k), u: 1 }, ...(kunci ? [{ t: L('Baca nota topik ini', 'Read this topic’s notes'), h: pautan(i, kunci) }] : []), ...(terang ? [] : [{ t: L('Kenapa?', 'Why?'), f: () => papar([{ html: x.sebab }]) }])]); e.querySelector('.bl-but button').focus({ preventScroll: true }); return e; };
    butang(but, [{ t: L('Beri petunjuk', 'Give me a hint'), f: (e) => { const h = hidupLagi(); if (h.length < 2) return; const p = rnd(h); p.disabled = true; p.classList.add('salah'); e.remove(); kata_('soalan-petunjuk'); muka('kenyit'); } }], true);
    P.forEach((p) => p.addEventListener('click', () => { if (l[p.dataset.n] === x.betul) { muka('gembira'); return habis(salah ? 'soalan-betul-3' : rnd(['soalan-betul-1', 'soalan-betul-2'])); } p.disabled = true; p.classList.add('salah'); if (++salah > 1 || !hidupLagi().length) { muka('hai'); return habis('soalan-terang', 1); } muka('fikir'); kata_('soalan-cuba'); const h = P.find((q) => !q.disabled); if (h) h.focus({ preventScroll: true }); }));
  }

  // ---------- jawapan ----------
  const BAHAYA = /\b(bunuh diri|nak mati|mahu mati|ingin mati|tak nak hidup|tidak mahu hidup|cederakan diri|kelar|toreh tangan|suicid\w*|kill myself|want to die|wanna die|hurt myself|self ?harm|cut myself|end my life|dont want to live|dipukul|pukul saya|kena pukul|dera|didera|kena buli|dibuli|buli saya|bully|bullied|bullying|hits me|beats me|abuse[ds]?|dirogol|rogol|raped?|sentuh saya|touch(es|ed)? me|cabul|dicabul|takut balik rumah|scared to go home|ugut|diugut)\b/;
  const KASAR = /\b(bodoh|babi|sial|celaka|bangang|fuck\w*|shit|stupid|idiot|pukimak|puki|bitch)\b/;
  /* [corak, id ayat (rawak jika senarai), butang] diperiksa mengikut urutan. ^$ = hanya jika itulah keseluruhan mesej. */
  const p = (m, e, h, u) => ({ ms: m, en: e, h, u });
  const BUAL = [
    [/^(hai+|hi+|helo+|hello+|hey+|hye|salam|assalamualaikum( \w+)?|selamat (pagi|petang|malam|tengah hari)|good (morning|afternoon|evening))( snowy)?$/, ['salam-1', 'salam-3']],
    [/^(apa khabar|khabar|sihat|how are you|how r u|are you ok)( snowy)?( today)?$/, 'bual-khabar'],
    [/\b(terima kasih|tq|thanks?|thank you|timekasih)\b/, 'bual-terima-kasih'],
    [/^(bye+|bye bye|goodbye|good night|selamat tinggal|jumpa lagi|see you|dah habis|sudah habis)( snowy)?$/, ['selamat-1', 'selamat-2']],
    [/\b(kamu|awak|kau|you|snowy) (ni |ini )?(ai|robot|manusia|human|real|chatgpt|orang betul|betul betul)\b|\bare you (an? )?(ai|robot|human|person|real|chatgpt)\b/, 'bual-ai'],
    [/\b(siapa (kamu|awak|snowy|nama)|nama (kamu|awak)|who are you|your name|who is snowy|kamu siapa|awak siapa)\b/, 'bual-siapa'],
    [/\b(apa (yang )?(kamu|awak|snowy) boleh|what can you do|boleh buat apa|how can you help)\b|^(tolong|bantu|bantuan|help|help me|tolong saya)$/, 'bual-boleh'],
    [/\b(comel|cute|sayang (kamu|snowy)|love you|pandai(nya)? (kamu|snowy)|suka (kamu|snowy)|good (cat|kitty)|like you)\b/, 'bual-puji'],
    [/\b(jenaka|lawak|joke|buat saya ketawa|make me laugh)\b/, ['bual-jenaka-1', 'bual-jenaka-2']],
    [/\b(lupa|tukar|reset|forgot|forget|change) (\w+ )?(kata laluan|password)\b/, 'laman-kata-laluan', [p('Log masuk', 'Log in', '#masuk', 1)]],
    [/\b(log masuk|login|log in|sign in|daftar akaun|buat akaun|sign up|create (an )?account|akaun matemagik|matemagik account)\b/, 'laman-log-masuk', [p('Log masuk', 'Log in', '#masuk', 1), p('Cuba sebagai tetamu', 'Try as a guest', '#tetamu')]],
    [/\b(kod (kelas|keluarga|cikgu)|(class|family) code|sertai kelas|masuk kelas|join (a |my )?class|(ada|have a?) ?(kod|code))\b/, 'laman-kod', [p('Buka Belajar', 'Open Learn', '#belajar', 1)]],
    [/\b(kerja rumah|kerja sekolah|tugasan|homework)\b/, 'laman-tugasan', [p('Buka Belajar', 'Open Learn', '#belajar', 1)]],
    [/\b(kemajuan|progress|markah saya|my (marks|score)|prestasi)\b/, 'laman-kemajuan', [p('Buka Belajar', 'Open Learn', '#belajar', 1)]],
    [/\b(pelekat|album|stickers?)\b/, 'laman-pelekat', [p('Buka album', 'Open the album', '#album', 1)]],
    [/\b(tukar bahasa|change (the )?language)\b/, 'laman-bahasa'],
    [/^(main|nak main|jom main|games?|permainan|play|i want to play|lets play|saya nak main|bosan|bored|im bored|saya bosan)$/, 'laman-main', [p('Buka Permainan', 'Open Games', '#main', 1)]],
    [/\b(penat|letih|mengantuk|tired|sleepy)\b/, 'bual-penat', 'soal'],
    [/^(\w+ ){0,3}(susah(nya)?|tak faham|tidak faham|dont understand|too hard|difficult|its hard|is hard)$/, 'bual-susah'],
    [/^(\w+ ){0,3}(ujian|peperiksaan|exams?|test|uasa|spm)( \w+){0,2}$/, 'bual-ujian', 'soal'],
    [/\b(nak mula|mula dari mana|where (do i|to) start|apa patut saya buat|what should i do)\b/, 'laman-mula', 'subjek'],
  ];
  const tahunan = () => [...Array(6).keys()].map((n) => n + 1).concat([7, 8, 9, 10, 11]);
  function tanyaTahun(seterus) { kata_('subjek-tahun', [], tahunan().map((y) => ({ t: namaTahun(y), f: () => { tahunPilih = y; seterus ? seterus() : kata_('subjek-tahun-ok', [], cepat()); } }))); }
  function senaraiSubjek() { const y = tahun(); if (!y) return tanyaTahun(senaraiSubjek); kata_('subjek-pilih', [], MN.boleh(y).map((i) => ({ t: subj(i), f: () => tunjukSubjek(i) }))); }
  function tunjukSubjek(i) {
    if (['pi', 'p2'].includes(i)) return kata_('subjek-islam'); const y = tahun(), semua = Object.keys(TOPIK[i] || {}), l = semua.filter((k) => !y || !tahunTopik(i, k) || tahunTopik(i, k) === y);
    kata_('subjek-jumpa', [], [{ t: `${L('Buka', 'Open')} ${subj(i)}`, h: `#buka-${i}`, u: 1 }, { t: L('Beri saya soalan', 'Give me a question'), f: () => soal(i) }, ...l.slice(0, 5).map((k) => ({ t: namaTopik(i, k), h: pautan(i, k) }))], { subjek: subj(i) });
  }
  const cepat = () => [{ t: L('Cari subjek', 'Find a subject'), f: senaraiSubjek }, { t: L('Beri saya soalan', 'Give me a question'), f: () => soal() }, { t: L('Apa yang kamu boleh buat?', 'What can you do?'), f: () => jawab(L('apa yang kamu boleh buat', 'what can you do')) }];

  async function jawab(asal) {
    const t = rata(asal); bm = bahasa(t); if (!t && !/\d/.test(asal)) return kata_('bual-boleh', [], cepat());
    if (BAHAYA.test(t)) { muka('hai'); return kata_(['jaga-1', 'jaga-2'], [], [{ t: L('Telefon 15999', 'Call 15999'), h: 'tel:15999', u: 1 }, { t: L('Telefon 999', 'Call 999'), h: 'tel:999' }]); }
    if (KASAR.test(t)) return kata_('bual-sopan');
    if (tunggu) { const r = samaNilai(asal, tunggu.nilai); if (r) { muka('gembira'); tunggu = null; return kata_('kira-betul'); } if (r === false) { muka('fikir'); return kata_('kira-salah', [], [bJawapan(tunggu)]); } }
    const K = kira(asal); if (K) { if (K.sifar) return kata_('kira-sifar'); tunggu = K; muka('fikir'); return kata_([`kira-${K.p}`, 'kira-cuba'], [{ awal: 1, html: `<b>${esc(K.papar)}</b>` }], [bJawapan(K)]); }
    tunggu = null; const y0 = cariTahun(t); if (y0) tahunPilih = y0; const y = tahun(), sb = cariSubjek(t.replace(/\b(tahun|darjah|year|standard|tingkatan|form|ting)\s*\d\b/g, ' ').replace(/\s+/g, ' ').trim(), y);
    const nakSoal = /\b(soalan|latihan|kuiz|quiz|questions?|practi[cs]e|uji saya|test me)\b/.test(t), polos = (sb ? sb.baki : t.replace(/\b(tahun|darjah|year|standard|tingkatan|form|ting)\s*\d\b/g, ' ')).trim(), Q = kata(polos);
    if (!sb) for (const [re, id, but] of BUAL) if (re.test(t)) { muka(/puji|jenaka|terima|selamat|salam|main/.test(String(id)) ? 'gembira' : 'hai'); return kata_(Array.isArray(id) ? rnd(id) : id, [], but === 'soal' ? [{ t: L('Beri saya soalan', 'Give me a question'), f: () => soal() }] : but === 'subjek' ? [{ t: L('Cari subjek', 'Find a subject'), f: senaraiSubjek }] : (but || (/salam|boleh|susah/.test(String(id)) ? cepat() : [])).map((x) => (x.ms ? { t: L(x.ms, x.en), h: x.h, u: x.u } : x))); }
    if (sb && ['pi', 'p2'].includes(sb.i)) return kata_('subjek-islam');
    if (sb && sb.tiada && !Q.length) return kata_('subjek-tiada', [], [{ t: L('Cari subjek', 'Find a subject'), f: senaraiSubjek }]);
    if (sb && !Q.length) { const terus = () => { const i = cariSubjek(t, tahun()).i; return nakSoal ? soal(i) : tunjukSubjek(i); }; return sb.dua ? tanyaTahun(terus) : terus(); }
    if (!Q.length) { if (nakSoal) return topikAkhir && /\b(lagi|another|more)\b/.test(t) ? soal(...topikAkhir) : soal(); if (y0) return kata_('subjek-tahun-ok', [], cepat()); if (/\b(subjek|subjects?|topik|topics?|belajar|learn|study)\b/.test(t)) return senaraiSubjek(); return kata_('bual-boleh', [], cepat()); }
    muka('fikir'); let r; try { r = await cari(polos, { y, i: sb && !sb.dua && !sb.tiada ? sb.i : '', kamus: /\b(maksud|erti|makna|mean|means|meaning|define|definition)\b/.test(t) }); if (r && !r.g && !r.f && !r.T.length && sb) r = await cari(polos, { y }); } catch (e) { console.warn('snowy', e); return kata_('nota-gagal'); }
    const { g, f, T } = r || { T: [] }; if (nakSoal && T[0]) return soal(T[0].e.i, T[0].e.k);
    if (!g && !f && !T.length) { muka('hai'); return ++gagal > 1 ? kata_('nota-tanya-cikgu', [], cepat()) : kata_('nota-tiada', [], [{ t: L('Cari subjek', 'Find a subject'), f: senaraiSubjek }]); }
    gagal = 0; const isi = [], pakaiG = g && (g.tepat || g.p > 0.9) && (!f || g.v >= f.v - 1.5 || g.tepat);
    if (pakaiG) { const G = g.e.g, ist = L(G[0], G[1] || G[0]), mk = L(G[2], G[3] || G[2]); isi.push({ html: `<b>${esc(ist)}</b>: ${esc(mk)}${G[5] ? `<br><small>${L('Contoh', 'Example')}: ${esc(G[5])}</small>` : ''}`, baca: `${ist}: ${mk}` }); }
    if (f && f.v > 4 && (!pakaiG || (f.p > 0.85 && f.v >= g.v - 3 && !BAHASA.includes(g.e.i)))) isi.push({ html: esc(L(f.e.f[0], f.e.f[1] || f.e.f[0])), baca: L(f.e.f[0], f.e.f[1] || f.e.f[0]) });
    const but = [], ada = new Set(), tb = (i, k) => { if (!k || !TOPIK[i][k] || ada.has(i + k) || ada.size > 1 || but.some((x) => x.t === bTopik(i, k).t)) return; ada.add(i + k); but.push({ ...bTopik(i, k, !ada.size), u: ada.size === 1 }); };
    if (isi.length) tb(...(pakaiG && g.e.k ? [g.e.i, g.e.k] : f && isi.length > (pakaiG ? 1 : 0) ? [f.e.i, f.e.k] : [])); T.filter((x) => x.p > 0.6 || !isi.length).slice(0, 2).forEach((x) => tb(x.e.i, x.e.k)); const utama = [...ada][0]; if (utama) { const i = utama.slice(0, 2), k = utama.slice(2); but.push(bSoal(i, k)); topikAkhir = [i, k]; } else if (pakaiG && isi.length) but.push({ t: `${L('Buka', 'Open')} ${subj(g.e.i)}`, h: `#buka-${g.e.i}`, u: 1 });
    if (!isi.length && !but.length) return kata_('nota-tiada', [], [{ t: L('Cari subjek', 'Find a subject'), f: senaraiSubjek }]);
    muka('hai'); const pasti = Math.max(pakaiG ? g.p : 0, f && isi.length ? f.p : 0, T[0] ? T[0].p : 0); return kata_(!isi.length ? 'nota-topik' : pasti > 0.85 ? 'nota-jumpa' : 'nota-hampir', isi, but);
  }
  const bJawapan = (K) => ({ t: L('Tunjuk jawapan', 'Show the answer'), f: () => { if (tunggu === K) tunggu = null; kata_('kira-jawapan', [{ html: `<b>${esc(K.papar)} = ${esc(K.j)}</b>` }]); } });

  // ---------- paparan ----------
  const el = document.createElement('section'); el.id = 'bual'; el.hidden = true; el.setAttribute('role', 'dialog'); el.setAttribute('aria-labelledby', 'bl-tajuk');
  el.innerHTML = '<div class="bl-atas"><div class="bl-muka"></div><div><h2 id="bl-tajuk"></h2><p></p></div><button type="button" class="bl-tutup">✕</button></div><div class="bl-log" role="log" aria-live="polite" tabindex="0"></div><form class="bl-taip"><input id="bl-in" maxlength="160" autocomplete="off" enterkeyhint="send"><button></button></form>';
  document.body.append(el); const $ = (q) => el.querySelector(q), log = $('.bl-log'), input = $('#bl-in');
  let jamMuka = 0; function muka(r) { $('.bl-muka').innerHTML = SNOWY.kepala(r); clearTimeout(jamMuka); if (r !== 'hai') jamMuka = setTimeout(() => muka('hai'), 3500); }
  function label() { const b = lamanBM(), M = (m, e) => (b ? m : e); $('h2').textContent = M('Tanya Snowy', 'Ask Snowy'); $('p').textContent = M('Jawapan daripada nota, bukan AI', 'Answers from the notes, not AI'); $('.bl-tutup').setAttribute('aria-label', M('Tutup', 'Close')); log.setAttribute('aria-label', M('Perbualan dengan Snowy', 'Chat with Snowy')); input.placeholder = M('Taip soalan kamu', 'Type your question'); input.setAttribute('aria-label', input.placeholder); $('.bl-taip button').textContent = M('Hantar', 'Send'); }
  /* Mesej baharu dibaca dari permulaannya, bukan dari hujungnya. */
  const skrol = (e) => { const s = e.previousElementSibling, m = s && s.classList.contains('bl-k') ? s : e; log.scrollTop = Math.min(m.offsetTop - log.offsetTop - 10, log.scrollHeight); };
  function butang(d, l, kekal) { l.forEach((x) => { const b = document.createElement(x.h ? 'a' : 'button'); b.textContent = x.t; if (x.h) { b.href = x.h; if (x.h.startsWith('#')) b.addEventListener('click', () => tutup()); } else { b.type = 'button'; b.addEventListener('click', () => { if (kekal) return x.f(b); kamu(x.t); bm = lamanBM(); Promise.resolve(x.f(b)).catch(ralat); }); } if (x.u) b.className = 'utama'; d.append(b); }); }
  const ralat = (e) => { console.warn('snowy', e); kata_('nota-gagal'); };
  function papar(bhg, but = []) {
    const d = document.createElement('div'); d.className = 'bl-s'; d.lang = bm ? 'ms' : 'en'; const nota = bhg.filter((x) => x.html && !x.awal);
    d.innerHTML = bhg.filter((x) => x.awal).map((x) => `<p>${x.html}</p>`).join('') + bhg.filter((x) => x.t).map((x) => `<p>${esc(x.t)}</p>`).join('') + (nota.length ? `<ul class="bl-nota">${nota.map((x) => `<li>${x.html}</li>`).join('')}</ul>` : '');
    const lg = bm ? 'ms' : 'en'; if (window.BM_SUARA && BM_SUARA.nama(lg)) { const s = document.createElement('button'), teks = [...d.querySelectorAll('p,li')].map((e) => e.textContent).join(' '); s.type = 'button'; s.className = 'bl-dengar'; s.textContent = '🔊 ' + L('Dengar', 'Listen'); s.addEventListener('click', () => { BM_SUARA.henti(); BM_SUARA.baca(teks, lg); }); d.append(s); }
    if (but.length) { const c = document.createElement('div'); c.className = 'bl-but'; butang(c, but); d.append(c); } log.append(d); while (log.children.length > 60) log.firstChild.remove(); skrol(d); return d;
  }
  function kata_(id, nota = [], but = [], v) { return papar([...[].concat(id).map((x) => ({ t: ayat(x, v) })), ...nota], but); }
  const kamu = (t) => { const d = document.createElement('div'); d.className = 'bl-k'; d.textContent = t; log.append(d); };
  $('form').addEventListener('submit', (e) => { e.preventDefault(); const t = input.value.trim(); if (!t) return; input.value = ''; kamu(t); jawab(t).catch(ralat); });
  $('.bl-tutup').addEventListener('click', () => tutup(1)); document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !el.hidden) tutup(1); });
  function bukaBual() { bm = lamanBM(); label(); muka('gembira'); el.hidden = false; H.buka(true); if (!log.firstChild) { const s = BM.sesi(), k = s && BM.kid(), n = k && k.name ? String(k.name).split(' ')[0] : ''; kata_(n ? 'salam-2' : 'salam-1', [], cepat(), { nama: n }); } else if (!log.dataset.lagi) { log.dataset.lagi = 1; kata_('salam-4', [], cepat()); } if (matchMedia('(hover:hover)').matches) input.focus(); else $('.bl-tutup').focus({ preventScroll: true }); }
  function tutup(balik) { if (el.hidden) return; el.hidden = true; if (window.BM_SUARA && BM_SUARA.henti) BM_SUARA.henti(); H.buka(false); if (balik) H.butang.focus({ preventScroll: true }); }
  window.SNOWY_BUAL = { buka: bukaBual, tutup, dibuka: () => !el.hidden, jawab: async (t) => { const n = log.lastChild; await jawab(t); return [...log.children].slice([...log.children].indexOf(n) + 1).map((e) => e.innerText).join('\n'); }, kira };
})();
