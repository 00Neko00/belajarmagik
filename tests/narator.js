/* Narator Blackgate (emulator): rakaman dimainkan mengikut babak dalam BM dan English, mod biasa dan Mod Matang; telefon pemain; dan suara peranti apabila fail gagal.
   Perlu laman yang ada BM_NARATOR, contohnya BM_URL=http://127.0.0.1:8077/uji/ node tests/narator.js */
const { B, start, ctx, ok } = require('./lib');
(async () => { const b = await start(), fb = require('firebase/compat/app').default || require('firebase/compat/app'); require('firebase/compat/auth'); fb.initializeApp({ apiKey: 'x', projectId: 'matemagic-45e80' }); fb.auth().useEmulator('http://127.0.0.1:9099');
  const e = await require('@firebase/rules-unit-testing').initializeTestEnvironment({ projectId: 'matemagic-45e80', firestore: { host: '127.0.0.1', port: 8089 } }), T = Date.now(), H = B + 'main/talian.html';
  const mata = async (p) => p.context().addInitScript(() => { window.MAIN = []; window.HABIS = []; window.SEBUT = []; const m = HTMLMediaElement.prototype.play; HTMLMediaElement.prototype.play = function () { if (/blackgate/.test(this.src)) { const f = this.src.split('/').pop().replace('.mp3', ''); this.addEventListener('playing', () => MAIN.push(f), { once: true }); this.addEventListener('ended', () => HABIS.push(f), { once: true }); } return m.call(this); };
    const s = window.speechSynthesis; if (s) s.speak = (u) => { SEBUT.push(u.text); setTimeout(() => u.onend && u.onend({}), 20); }; });
  const jalan = async (l, matang) => { const n = `${l} ${matang ? 'matang' : 'biasa'}`, em = `n${l}${+matang}${T}@test.com`, set = matang ? 'menengah' : 'rendah', K = (x) => `bg-${set}-${x}-${l}`;
    const uid = (await fb.auth().createUserWithEmailAndPassword(em, 'bolabiru77')).user.uid; await e.withSecurityRulesDisabled((c) => c.firestore().doc('users/' + uid).set({ email: em, name: 'Cikgu Aina', role: 'teacher', plan: 'premium', planUntil: null, lang: l, profiles: [] }));
    const G = await ctx(b); await mata(G); G.setDefaultTimeout(15000); await G.goto(B + '#masuk'); await G.fill('#em', em); await G.fill('#pw', 'bolabiru77'); await G.click('#masuk .btn.wide'); await G.waitForFunction((u) => (BM.sesi() || {}).uid === u, uid);
    await G.evaluate((x) => BM.bahasa(x), l);
    await G.goto(H + '#/live?k=blackgate'); await G.waitForSelector('#lvSetup'); if (await G.evaluate(() => LANG()) !== l) throw new Error('bahasa ' + await G.evaluate(() => LANG()));
    if (matang) await G.check('#lvSetup [name=mature]'); await G.click('#lvSetup [type=submit]'); await G.waitForSelector('.lv-pin'); const pin = (await G.textContent('.lv-pin')).replace(/\D/g, '');
    const dengar = async (p, f, m) => { const j = await p.waitForFunction((x) => MAIN.some((y) => x.includes(y)), [].concat(f), { timeout: 15000 }).then(() => 1, () => 0); ok(j, `${n}: ${m || f}${j ? '' : ' | ' + JSON.stringify(await p.evaluate(() => [MAIN, SEBUT]))}`); };
    await dengar(G, K('lobi'));
    await G.click('[data-lv=bots]'); await G.waitForFunction(() => document.querySelectorAll('#lvPlayers .lv-chip').length === 5);
    const M = await ctx(b, { viewport: { width: 390, height: 844 }, hasTouch: true }); await mata(M);
    await M.goto(B); await M.waitForFunction(() => window.BM && BM.sesi); await M.evaluate((x) => { if (!BM.sesi()) BM.setSesi({ uid: BM.GUEST, lang: x }); BM.bahasa(x); }, l); await M.goto(`${B}#sertai?pin=${pin}`); await M.waitForSelector('#lvJoin'); await M.fill('#lvJoin [name=name]', 'Helang9'); await M.click('#lvJoin [type=submit]'); await M.click('[data-lv=ready]');
    await G.waitForSelector('[data-lv=start]:not([disabled])'); await G.click('[data-lv=start]'); await dengar(G, K('mula'));
    await M.waitForSelector('.bg-card'); await M.click('[data-lv=bgread]'); await M.waitForFunction(() => MAIN.some((x) => /^bg-kad-/.test(x)), null, { timeout: 8000 }).catch(() => {}); const kad = await M.evaluate(() => String(MAIN.at(-1))); ok(/^bg-kad-\w+-/.test(kad) && kad.endsWith('-' + l), `${n}: telefon membaca kad ${kad}`);
    await M.click('[data-lv=bgvoice]'); await G.click('.bg-go'); await dengar(G, K('malam-1')); await dengar(M, K('malam-1'), 'telefon malam-1');
    await G.click('[data-lv=skip]'); await G.waitForSelector('.bg-news'); const pagi = ['pagi-seorang', 'pagi-ramai', 'pagi-selamat', 'pagi-sunyi'].map(K); await dengar(G, pagi, 'pagi'); const hilang = await G.locator('.bg-gone').count(), kp = await G.evaluate((a) => MAIN.find((x) => a.includes(x)), pagi);
    ok(hilang ? kp === K(hilang > 1 ? 'pagi-ramai' : 'pagi-seorang') : /selamat|sunyi/.test(kp), `${n}: ${kp} sepadan dengan ${hilang} yang hilang`);
    if (await G.$('[data-lv=bgvote]')) { await dengar(G, K('bincang')); await G.click('[data-lv=bgvote]'); await dengar(G, K('undi')); await G.click('[data-lv=skip]'); await dengar(G, ['kurung-seorang', 'seri', 'tiada', 'terowong'].map(K), 'putusan'); }
    // teruskan sehingga tamat
    for (let i = 0; i < 80 && !(await G.$('.bg-reveal')); i++) { const x = await G.waitForSelector('.bg-reveal, .bg-go, [data-lv=skip]'); await x.click().catch(() => {}); await G.waitForTimeout(250); }
    await G.waitForSelector('.bg-reveal'); await dengar(G, ['banduan', 'pemburu', 'rune', 'perahu', 'jiwa', 'lintah'].map((x) => K('menang-' + x)), 'tamat'); await dengar(G, K('main-lagi'));
    ok(!(await G.evaluate(() => SEBUT.length)), `${n}: suara peranti tidak digunakan pada skrin cikgu`); console.log('     ', (await G.evaluate(() => MAIN)).join(' ')); 
    const mlm = await G.evaluate(() => MAIN.filter((x) => /-malam-/.test(x)).map((x) => x.split('-')[3])), betul = ['1', '2', '3', '4']; ok(mlm.every((x, i) => x === (betul[i] || 'lain')), `${n}: malam mengikut turutan ${mlm.join(', ')}`);
    // senyap
    const sebelum = await G.evaluate(() => { LIVE_CORE.LV.mute = true; LIVE_CORE.say('x', ['undi']); LIVE_CORE.LV.mute = false; return BGS.kini(); }); ok(sebelum === '', `${n}: butang senyap dihormati`);
    // fail gagal dimuatkan
    await G.context().route('**/suara/blackgate/**', (r) => r.abort()); await G.evaluate(() => LIVE_CORE.say('Ayat ujian.', ['undi'])); ok(await G.waitForFunction(() => SEBUT.includes('Ayat ujian.'), null, { timeout: 7000 }).then(() => 1, () => 0), `${n}: suara peranti mengganti fail yang gagal`);
    for (const p of [G, M]) { const r = p.errs.filter((x) => !/suara\/blackgate|ERR_FAILED/.test(x)); ok(!r.length, `${n}: tiada ralat ${r.slice(0, 3).join(' | ')}`); await p.context().close(); } };
  // semua nama klip yang boleh dipilih oleh permainan mesti ada failnya
  const p = await ctx(b); await p.goto(H); const nama = await p.evaluate(() => { const o = new Set(['lobi', 'mula', 'bincang-tamat', 'main-lagi', ...Object.values(BGS.MENANG)]), t = (a) => a.forEach((x) => o.add(x)); for (let r = 1; r < 9; r++) { t(BGS.malam(r)); t(BGS.undi(r, 25, false)); } t(BGS.undi(1, 5, true)); for (const n of [{ outs: ['a'] }, { outs: ['a', 'b'] }, { outs: [], saved: 1 }, { outs: [] }]) t(BGS.pagi(n));
    for (const v of [{ cancel: true }, { locked: ['a'], smoke: 'b', extra: ['c'] }, { locked: ['a', 'b'] }, { locked: [], tie: [1, 2] }, { locked: [] }]) t(BGS.putusan(v)); return [...['rendah', 'menengah'].flatMap((s) => [...o].map((x) => `${s}-${x}`)), ...Object.keys(BG.R).map((r) => 'kad-' + r)]; });
  const tiada = []; for (const l of ['ms', 'en']) for (const n of nama) { const r = await p.request.get(`${B}suara/blackgate/${l}/bg-${n}-${l}.mp3`); if (!r.ok()) tiada.push(n + '-' + l); } ok(nama.length === 79 && !tiada.length, `${nama.length} klip setiap bahasa, tiada: ${tiada.join(', ') || '-'}`);
  const mahu = process.argv[2] ? [process.argv[2].split('-')] : [['ms', 0], ['ms', 1], ['en', 0], ['en', 1]];
  await Promise.all(mahu.map(([l, m]) => jalan(l, !!+m).catch((x) => ok(0, `${l} ${m}: ${x.message.slice(0, 400)}`))));
  await b.close(); await e.cleanup(); process.exit(); })();
