/* Album dengan akaun (emulator): pelekat lama MateMagik masuk, dua peranti digabungkan tanpa hilang, dan rekod MateMagik tidak diubah.
   Guna: node tests/album-akaun.js */
const { B, start, ctx, ok } = require('./lib');
(async () => { const b = await start(), em = `album${Date.now()}@test.com`, fb = require('firebase/compat/app').default || require('firebase/compat/app'); require('firebase/compat/auth'); fb.initializeApp({ apiKey: 'x', projectId: 'matemagic-45e80' }); fb.auth().useEmulator('http://127.0.0.1:9099');
  const e = await require('@firebase/rules-unit-testing').initializeTestEnvironment({ projectId: 'matemagic-45e80', firestore: { host: '127.0.0.1', port: 8089 } }), u = (await fb.auth().createUserWithEmailAndPassword(em, 'rahsia1')).user.uid;
  const prof = { profile: { id: 'a', name: 'Hana', dob: `${new Date().getFullYear() - 16}-05-01`, units: {}, xp: 5, stickers: { kucing: 6, penyu: 2 } } };
  await e.withSecurityRulesDisabled(async (c) => { const d = c.firestore(); await d.doc('users/' + u).set({ email: em, role: 'parent', name: 'A', plan: 'free', profiles: ['a'] }); await d.doc(`users/${u}/profiles/a`).set(prof); });
  let step = 'masuk'; try {
    const login = async () => { const p = await ctx(b); p.setDefaultTimeout(9000); await p.goto(B + '#masuk'); await p.fill('#em', em); await p.fill('#pw', 'rahsia1'); await p.click('#masuk .btn.wide'); await p.waitForSelector('.plan'); return p; };
    const synced = (p) => p.waitForFunction(() => /disimpan dalam akaun/.test((document.querySelector('#sync') || {}).textContent || '')), get = (p) => p.evaluate(() => BM_ALBUM.collect(BM.sesi().uid, BM.kid().id));
    const P = await login(); await synced(P); await P.waitForFunction(() => BM_ALBUM.collect(BM.sesi().uid, BM.kid().id).n.kucing === 6); ok((await get(P)).have === 2, 'album lama MateMagik masuk');
    const Q = await login(); await synced(Q);
    step = 'dua peranti'; const win = async (p, app, id) => { await p.goto(B + '#buka-' + app); await p.waitForFunction(() => window.BM_ALBUM); await p.evaluate(([app, id]) => { const k = BMK.kid(), s = BMK.sesi(); const f = Math.random; const i = BM_ALBUM.LIST.filter((x) => x.r === 1).findIndex((x) => x.id === id), n = BM_ALBUM.LIST.filter((x) => x.r === 1).length; let c = 0; Math.random = () => (c++ ? (i + 0.5) / n : 0); BM_ALBUM.award(s.uid, k.id, app, 0); Math.random = f; }, [app, id]); };
    await Promise.all([win(P, 'fz', 'ayam'), win(Q, 'km', 'ayam')]); await win(Q, 'km', 'semut'); await Promise.all([P.click('#bmbar a'), Q.click('#bmbar a')]); await Promise.all([synced(P), synced(Q)]);
    for (const p of [P, Q]) { await p.reload(); await synced(p); } const x = await get(P), y = await get(Q); ok(x.n.ayam === 2 && x.n.semut === 1 && JSON.stringify(Object.entries(x.n).sort()) === JSON.stringify(Object.entries(y.n).sort()), 'dua peranti sama ' + JSON.stringify([x.n, y.n]));
    await e.withSecurityRulesDisabled(async (c) => ok(JSON.stringify((await c.firestore().doc(`users/${u}/profiles/a`).get()).data().profile.stickers) === JSON.stringify(prof.profile.stickers), 'rekod MateMagik tidak diubah'));
    step = 'keluar'; await P.goto(B + '#akaun'); await P.click('[data-a=logout]'); await P.waitForSelector('.hero'); ok(await P.evaluate(() => !Object.keys(localStorage).some((k) => /^bmk\.(d|m|mate|murid)\./.test(k))), 'log keluar membersihkan peranti'); console.log(P.errs, Q.errs);
  } catch (x) { ok(0, step + ': ' + x.message.split('\n')[0]); } await b.close(); process.exit(); })();
