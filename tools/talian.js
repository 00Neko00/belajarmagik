/* Salin permainan dalam talian MateMagik (Kuiz Langsung, Serigala, Blackgate, Duel, Battle Online) ke main/, dengan perubahan untuk semua subjek,
   dan kumpulkan gaya yang diperlukan sahaja ke main/talian.css.
   Guna: NODE_PATH=$(npm root -g) node tools/talian.js <folder matemagik>. Jangan ubah fail yang dijana dengan tangan. */
const fs = require('fs'), path = require('path');
const SRC = path.join(process.argv[2] || '', 'rendah'), OUT = path.join(__dirname, '../main');
const TAHUN = "${[1, 2, 3, 4, 5, 6].map((y) => `<option value=\"${y}\" ${y === t ? 'selected' : ''}>${L('Tahun', 'Year')} ${y}</option>`).join('')}", TAHUN2 = '${M().tahunOpt(t)}';
const ruj = [/admin perlu Publish peraturan Firestore terkini|admin perlu kemas kini Rules Firestore/g, 'cuba lagi nanti'], ruj2 = [/the admin must Publish the latest Firestore rules|the admin must update the Firestore Rules/g, 'please try again later'];
const ubah = {
  'live.js': [
    [TAHUN, TAHUN2], [/localStorage/g, 'sessionStorage'], // nama panggilan tidak ditinggalkan pada peranti kongsi
    [/\^\(b\|i\|u\|em\|/, '^(math|mrow|mi|mn|mo|mfrac|msup|msub|msubsup|msqrt|mtext|mstyle|munder|mspace|b|i|u|em|'], [/\^\(class\|viewbox\|/, '^(class|lang|dir|mathvariant|displaystyle|stretchy|viewbox|'],
    ['const units = C[t].units;', "const subj = params.get('s') || '', units = M().topik(t, subj);"],
    ["${kind === 'blackgate' ? '' : `<fieldset class=\"lv-topics\"><legend>${L('Topik', 'Topics')}</legend>", "${kind === 'blackgate' ? '' : `<label>${L('Subjek', 'Subject')}<select name=\"s\" onchange=\"location.hash='#/live?k=${kind}&t=${t}&s='+this.value\"><option value=\"\">${L('Campuran semua subjek', 'A mix of all subjects')}</option>${C[t].units.map((u) => `<option value=\"${u.id}\" ${u.id === subj ? 'selected' : ''}>${esc(u.title)}</option>`).join('')}</select></label><fieldset class=\"lv-topics\"><legend>${subj ? L('Topik', 'Topics') : L('Subjek dalam campuran', 'Subjects in the mix')}</legend>"],
    ['name="u" value="${u.id}" checked> ${u.icon} ${esc(u.title)}', 'name="u" value="${u.id}" ${u.off ? \'\' : \'checked\'}> ${esc(u.title)}'],
    ["'Pilih sekurang-kurangnya satu topik.', 'Pick at least one topic.'", "'Pilih sekurang-kurangnya satu.', 'Pick at least one.'"],
    ["const joinUrl = () => ((window.MM_CONFIG && window.MM_CONFIG.siteUrl) || location.origin + location.pathname).replace(/index\\.html$/, '').replace(/\\/?$/, '/') + '#/sertai';", "const joinUrl = () => new URL('../', location.href.split('#')[0]).href + '#sertai';"],
    ["const n = kind === 'quiz' ? +d.n : 0;\n    const qs = kind === 'quiz' ? makeQs(t, ids, n) : [];", "if (kind !== 'blackgate') await M().sedia(t);\n    const qs = kind === 'quiz' ? makeQs(t, ids, +d.n) : [], n = qs.length;\n    if (kind === 'quiz' && !n) throw new Error(L('Soalan tidak dapat dimuatkan. Semak internet dan cuba lagi.', 'The questions could not be loaded. Check the internet and try again.'));"],
    ['ids[out.length % ids.length]', 'ids[g % ids.length]'],
    ['const h = LV.h, g = h.g, r = g.round;', 'const h = LV.h, g = h.g, r = g.round; await M().sedia(g.tahun);'],
    ["(g.form ? L('Tingkatan', 'Form') + ' ' + g.form : L('Tahun', 'Year') + ' ' + g.tahun)", "(g.form ? L('Tingkatan', 'Form') + ' ' + g.form : M().tahun(g.tahun))"],
    ['Misteri matematik! Peranan', 'Misteri kampung! Peranan'], ['A maths mystery! Secret', 'A village mystery! Secret'], ['Permainan di bawah tiada unsur matematik dan', 'Permainan di bawah tiada soalan pelajaran dan'], ['The games below have no maths and', 'The games below have no lesson questions and'], ['Tanpa soalan matematik. 4', 'Tanpa soalan pelajaran. 4'], ['No maths questions. 4', 'No lesson questions. 4'],
    // sijil ditulis pada peranti ini, tanpa AI dan tanpa had Premium tambahan
    ["if (!(window.Sync.plan && window.Sync.plan.premium)) { location.hash = '#/premium?f=print'; return; }", ''], ["M().toast('🤖 ' + L('AI sedang menulis sijil…', 'AI is writing the certificates…'));", ''],
    [/const topic = g\.unitNames[^\n]*\n/, '\n'], [/const prompt = `You write[^\n]*\n/, '\n'], ['const ai = (await window.Sync.aiText(prompt, true)) || [];', 'const ai = [];'],
    ["'Juara Matematik', 'Maths Champion'", "'Juara Ilmu', 'Knowledge Champion'"], ["'Bintang Nombor', 'Number Star'", "'Bintang Kelas', 'Class Star'"], ["'Wira Kira-Kira', 'Counting Hero'", "'Wira Usaha', 'Effort Hero'"],
    ["Sijil juara (AI)', 'Champion certificates (AI)", "Sijil juara', 'Champion certificates"], ["Sijil (AI)', 'Certificates (AI)", "Sijil', 'Certificates"], ["window.MM_CONFIG.schoolName", "''"], ["print('Sijil-MateMagik')", "print('Sijil-BelajarMagik')"],
    [/MateMagik(?= <small>Live|<\/span>|<\/a>)/g, 'BelajarMagik'], ["location.href = 'menengah/index.html#/live?f=' + h.g.form; return;", "location.hash = '#/live'; return;"],
    ['Tiada kebenaran: admin perlu tampal peraturan Firestore terkini (firestore-rules.txt) dan Publish. Pastikan juga akaun ini Guru Premium.', 'Akaun ini tidak dibenarkan mencipta permainan. Kuiz langsung memerlukan akaun Guru Premium.'], ['No permission: the admin must paste the latest Firestore rules (firestore-rules.txt) and Publish. Also make sure this is a Premium Teacher account.', 'This account may not create the game. Live quizzes need a Premium Teacher account.'],
    ['const h = LV.h, R = h.key.roles || {}, aw = awakeIds();', "const h = LV.h; if (!h || !h.g || h.g.kind !== 'serigala' || !h.key) return; const R = h.key.roles || {}, aw = awakeIds();"], // cikgu sudah keluar sebelum kiraan ini
    [/https:\/\/cdnjs[^']*qrcode\.min\.js/, '../lib/qrcode.min.js'], ruj, ruj2, ['window.LIVE_CORE = { LV,', 'window.LIVE_CORE = { clean, LV,'],
    // kosongkan jawapan penyimpan lama supaya semua orang nampak soalan yang sama kemas pada projektor
    [/<div class="lv-q( sm)?">\$\{g\.q\.html\}<\/div>/g, (m) => m.replace('g.q.html', 'clean(g.q.html)')],
    // rakaman narrator Blackgate (main/blackgate-suara.js): say(ayat, klip) memainkan klip jika ada, jika tidak suara peranti membaca ayat itu
    ['function say(txt) {\n    try {\n', "function say(txt, klip, x) {\n    try {\n      const g0 = (LV.h && LV.h.g) || (LV.p && LV.p.g) || {}, hos = !(LV.p && !LV.h);\n      if (window.BGS.main(klip, { ...x, matang: !!g0.mature, senyap: LV.mute, dengung: hos ? humOn : null, ganti: txt ? () => say(txt) : null }) || !txt) return;\n"],
    ['h.g = s.data(); draw(); hostTick(); }', "const baru = !h.g; h.g = s.data(); draw(); hostTick(); if (baru && h.g.kind === 'blackgate' && h.g.state === 'lobby') say('', ['lobi']); }"],
    // lukis semula di luar skrin: kandungan lama tidak ditanggalkan, jadi animasi (kotak nama putih, kad, bulan) tidak bermula semula dan skrin tidak berkelip
    [/    const old = app \? \[\.\.\.app\.childNodes\] : \[\];\n    M\(\)\.render\(\);\n[\s\S]*?\n    \}\n(?=    window\.scrollTo\(0, y\);)/, () => "    try { const tmp = document.createElement('div'); M().render(tmp); morphChildren(app, tmp); } catch (e) { M().render(); }\n"],
    // denyut 'hb' setiap 8 saat bagi setiap pemain bukan perubahan yang perlu dilukis
    ["p.unsub.push(ref.collection('players').onSnapshot((s) => { p.all = {}; s.forEach((d) => (p.all[d.id] = window.Sync.clean(d.data()))); if (p.g && p.g.state === 'lobby') draw(); }));", "p.unsub.push(ref.collection('players').onSnapshot((s) => { const inti = () => JSON.stringify(Object.entries(p.all || {}).map(([id, { hb, ...x }]) => [id, x])), lama = inti(); p.all = {}; s.forEach((d) => (p.all[d.id] = window.Sync.clean(d.data()))); if (p.g && p.g.state === 'lobby' && inti() !== lama) draw(); }));"],
    ["const sb = $('#lvStartWrap'); if (sb) sb.innerHTML = startBtn();", "const sb = $('#lvStartWrap'); if (sb) patch(sb, startBtn());"],
    // Blackgate: apabila semua pemain sebenar sudah keluar, tinggal pemain demo sahaja, jadi jangan tunggu masa penuh
    ["if (!activeIds().some((id) => !isBot(id))) {", "if (!activeIds().some((id) => !isBot(id) && (g.kind !== 'blackgate' || (h.players[id].status || 'awake') !== 'out'))) {"],
    // menu dibuka daripada ingatan; tunggu akaun disahkan sebelum mencipta. Dua tulisan dihantar bersama (pelayan memprosesnya mengikut turutan)
    ["const db = live(), Sy = window.Sync;\n    if (!Sy.user)", "const Sy = window.Sync; await Sy.sah(); const db = live();\n    if (!Sy.user)"],
    ["await gref(db, pin).set(game);\n    await gref(db, pin).collection('secret').doc('key').set({ qs, roles: {} });", "await Promise.all([gref(db, pin).set(game), gref(db, pin).collection('secret').doc('key').set({ qs, roles: {} })]);"],
    ["LV.mute = !LV.mute; try {", "LV.mute = !LV.mute; window.BGS.henti(); try {"],
  ],
  'blackgate.js': [
    // klip narrator bagi setiap babak
    ["Read your secret file on your phone. Trust no one.'));", "Read your secret file on your phone. Trust no one.'), ['mula']);"],
    ["Don\\'t show anyone!'));", "Don\\'t show anyone!'), ['mula']);"],
    [/K\(\)\.say\(kind === 'night'\n([^\n]*\n[^\n]*)\);(?=\n)/g, (m, a) => `K().say(kind === 'night'\n${a}, klip);`],
    ["K().beep('tick');\n    if (g.mature)", "K().beep('tick'); const klip = kind === 'night' ? window.BGS.malam(r) : window.BGS.undi(r, alive().length, only);\n    if (g.mature)"],
    ["'Morning! A quiet night — every prisoner is still here.'));", "'Morning! A quiet night — every prisoner is still here.'), window.BGS.pagi(news));"],
    ["'Nobody is locked up today.'));\n    setTimeout(win", "'Nobody is locked up today.'), window.BGS.putusan(verdict));\n    setTimeout(win"],
    ["'The Leech lasted to the end! The Leech wins!') }[w]);", "'The Leech lasted to the end! The Leech wins!') }[w], [window.BGS.MENANG[w], 'main-lagi'], { sambung: true });"],
    ["if (x) x.classList.add('low'); K().beep('tick');", "if (x) { x.classList.add('low'); K().say('', ['bincang-tamat']); } K().beep('tick');"],
    // nombor malam: snapshot tempatan sudah menaikkan round sebelum await selesai, jadi round++ menjadikannya dua kali (malam 2 disebut malam 3)
    ['await base().update({ round: h.g.round + 1 }); h.g.round++;', 'const r = h.g.round + 1; await base().update({ round: r }); h.g.round = r;'],
    // telefon: narrator yang sama seperti skrin cikgu; peranti yang juga menjadi hos sudah membacanya sendiri
    ["if (!voiceOn()) return;\n", "const V = K().LV; if (!voiceOn() || (V.h && V.p && V.h.pin === V.p.pin)) return;\n    const baki = Object.values((V.p && V.p.all) || {}).filter((x) => (x.status || 'awake') !== 'out').length;\n"],
    ['if (line) setTimeout(() => speak(line), 250);', "if (line) setTimeout(() => K().say(plain(line), window.BGS.babak(g, baki), { sambung: g.state === 'end' }), 250);"],
    [/if \(d\) speak\(`\$\{L\(d\.ms, d\.en\)\}\. \$\{L\(\.\.\.d\.d\)\}\$\{Rr\.mates && Rr\.mates\.length \? '\. ' \+ (.*?) : ''\}`\); return;/, (m, a) => `if (d) { const rakan = Rr.mates && Rr.mates.length ? ${a} : ''; K().say(plain(\`\${L(d.ms, d.en)}. \${L(...d.d)}\${rakan && '. ' + rakan}\`), ['kad-' + Rr.role], { lepas: () => rakan && speak(rakan) }); } return;`],
    // tiada pemain sebenar yang tinggal: tiada siapa untuk berbincang, jadi teruskan selepas berita pagi dibaca
    ["const n = alive().length, wait = ", "const n = alive().length, demo = !alive().some((id) => !K().isBot(id)), wait = g.state === 'day' && demo ? 12000 : "],
    ["if (g.state === 'day') setTimeout(", "if (g.state === 'day' && !demo) setTimeout("],
    [/localStorage/g, 'sessionStorage'], [/MateMagik(?=<\/a>|<\/span>)/g, 'BelajarMagik'],
  ],
  'rduel.js': [[TAHUN, TAHUN2], ['const sync = () => window.Sync;', 'const sync = () => window.SyncDuel;'], [/localStorage/g, 'sessionStorage'],
    ["u ? [u] : C[t].units.filter((x) => x.id !== 'kbat')", 'u ? [u] : C[t].units.filter((x) => !x.off)'], ["C[t].units.filter((u) => u.id !== 'kbat').map((u) => `<option value=\"${u.id}\">${u.icon} ", 'C[t].units.map((u) => `<option value="${u.id}">'], ["'Topik', 'Topic'", "'Subjek', 'Subject'"], ["'Semua topik', 'All topics'", "'Semua subjek', 'All subjects'"], ['Tidak cukup soalan untuk topik ini. Pilih topik lain.', 'Tidak cukup soalan untuk subjek ini. Pilih subjek lain.'], ['Not enough questions for this topic.', 'Not enough questions for this subject.'],
    // soalan datang daripada peranti lawan: bersihkan sebelum dipapar
    ['<div class="dq">${q.h}</div>', '<div class="dq">${window.LIVE_CORE.clean(q.h)}</div>'], ['<b>${c}</b></button>', '<b>${window.LIVE_CORE.clean(c)}</b></button>'],
    ['buka MateMagik → 🎮 Main → <b>🌐 Battle Online</b> → Sertai, dan taip kod ini:', 'buka BelajarMagik, tekan Permainan, pilih <b>Battle Online</b>, dan taip kod ini:'], ['open MateMagik → 🎮 Games → <b>🌐 Online Battle</b> → Join, and type this code:', 'open BelajarMagik, press Games, choose <b>Online Battle</b>, and type this code:'],
    ['Jom battle Matematik dengan saya!', 'Jom battle ilmu dengan saya!'], ["Let's have a maths battle!", "Let's have a quiz battle!"], ["${L('Tahun', 'Year')} ${d.t} ·", '${M().tahun(d.t)} ·'], ruj, ruj2,
    // Duel Keluarga (main/keluarga.js) memakai bilik yang sama pada laluan #/keluarga, dengan jemputan dan mula sendiri
    ["const redraw = () => { if (/^#\\/duel2/.test(location.hash)) M().render(); };", "const KL = () => /^#\\/keluarga/.test(location.hash), redraw = () => { if (/^#\\/(duel2|keluarga)/.test(location.hash)) M().render(); };"],
    ["R.lobbyRound = d.round; R.ready = false;", "R.lobbyRound = d.round; R.ready = !!R.auto && d.round === 1;"],
    ["R = { code, host: true, cfg };", "R = { code, host: true, cfg, auto: cfg.auto };"], ["async function join(code) {", "async function join(code, auto) {"], ["R = { code, host: false };", "R = { code, host: false, auto };"],
    ["<b>🌐 ${L('Battle Online', 'Online Battle')}</b></div>${inner}", "<b>${KL() ? L('Duel Keluarga', 'Family Duel') : `🌐 ${L('Battle Online', 'Online Battle')}`}</b></div>${inner}"],
    ["return page(`<div class=\"card rd-lobby\">\n", "if (KL() && !d.guest) return page(window.KELUARGA.lobi(R));\n    return page(`<div class=\"card rd-lobby\">\n"],
    [/href="#\/duel2">/g, 'href="${KL() ? \'#/keluarga\' : \'#/duel2\'}">'],
    ["if (R && !/^#\\/duel2/.test(location.hash)) leave();", "if (R && !/^#\\/(duel2|keluarga)/.test(location.hash)) leave();"],
    ['q.choices.indexOf(q.answer) >= 0) out.push(', 'q.choices.indexOf(q.answer) >= 0 && !out.some((x) => x.h === String(q.q))) out.push('], // tiada soalan berulang
    // keputusan kekal pada skrin walaupun pemain lain sudah keluar
    ['if (!s.exists) { R.gone = true;', 'if (!s.exists) { if (R.akhir && R.d && R.akhir.r === R.d.round) return; R.gone = true;'],
    ["const d = R.d || {}, ps = R.ps || {}, round = d.round || 1;", "const d = R.d || {}, ps = R.ps || {}, round = d.round || 1; if (R.akhir && R.akhir.r === round) return R.akhir.pl;"],
    ['R.celebrated = R.d.round; const w = winner(pl);', 'R.celebrated = R.d.round; R.akhir = { r: R.d.round, pl }; const w = winner(pl);'],
    ['window.RDUEL = { view };', 'window.RDUEL = { view, page, buat: create, sertai: join, keluar: leave, bilik: () => R };']],
};
const js = {};
for (const [f, l] of Object.entries(ubah)) {
  let s = fs.readFileSync(path.join(SRC, 'js', f), 'utf8');
  for (const [a, b] of l) { const n = typeof a === 'string' ? s.split(a).length - 1 : (s.match(a) || []).length; if ((!n && a !== ruj[0] && a !== ruj2[0] ) || (typeof a === 'string' && n !== 1)) throw new Error(`${f}: jumpa ${n} kali: ${a}`); s = s.replace(a, typeof b === 'string' ? () => b : b); }
  const sisa = s.replace(/^\/\*[\s\S]*?\*\//, '').match(/.{30}(matematik|maths|MateMagik).{30}/gi); if (sisa) console.log(f, 'masih menyebut:', sisa);
  js[f] = s; fs.writeFileSync(path.join(OUT, f), s); console.log(f, Math.round(s.length / 1024) + ' KB');
}
// ---------- gaya: simpan peraturan yang semua kelasnya disebut dalam permainan ini ----------
(async () => {
  const b = await require('playwright').chromium.launch(), p = await b.newPage(), kod = Object.values(js).join(' ') + fs.readFileSync(path.join(OUT, 'langsung.js'), 'utf8');
  await p.setContent(`<style>${['style', 'theme'].map((x) => fs.readFileSync(path.join(SRC, 'css', x + '.css'), 'utf8')).join('\n')}</style>`);
  const css = await p.evaluate((kata) => {
    const ada = new Set(kata), KF = {}, out = [], ok = (sel) => { if (/(^|[\s,>+~])(img|header|nav|footer|section|main|aside)\b/.test(sel) && !/\./.test(sel)) return false; return [...sel.matchAll(/[.#](-?[A-Za-z_][\w-]*)/g)].every((m) => ada.has(m[1])); };
    const jalan = (rules) => { const o = []; for (const r of rules) {
      if (r instanceof CSSKeyframesRule) KF[r.name] = r.cssText; else if (r instanceof CSSStyleRule) { const s = r.selectorText.split(/,(?![^(]*\))/).filter(ok); if (s.length) o.push(s.join(',') + '{' + r.style.cssText + '}'); }
      else if (r.cssRules) { const x = jalan(r.cssRules); if (x.length) o.push(r.cssText.slice(0, r.cssText.indexOf('{')).trim() + '{' + x.join('\n') + '}'); } } return o; };
    const all = jalan(document.styleSheets[0].cssRules).join('\n'); return Object.keys(KF).filter((k) => new RegExp(`\\b${k}\\b`).test(all)).map((k) => KF[k].replace(/\s+/g, ' ')).join('\n') + '\n' + all;
  }, [...new Set(kod.match(/-?[A-Za-z_][\w-]*/g))]);
  fs.writeFileSync(path.join(OUT, 'talian.css'), '/* Dijana oleh tools/talian.js daripada gaya MateMagik. Jangan ubah dengan tangan. */\n' + css + '\n'); console.log('talian.css', Math.round(css.length / 1024) + ' KB'); await b.close();
})();
