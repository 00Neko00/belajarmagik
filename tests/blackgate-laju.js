/* Blackgate dibuka laju (emulator): menu daripada ingatan tanpa menunggu akaun, sekatan baharu tetap dihormati, permainan dicipta selepas semakan, dan log keluar memadam ingatan. */
const { B, start, ctx, ok } = require('./lib');
(async () => { const b = await start(), fb = require('firebase/compat/app').default || require('firebase/compat/app'); require('firebase/compat/auth'); fb.initializeApp({ apiKey: 'x', projectId: 'matemagic-45e80' }); fb.auth().useEmulator('http://127.0.0.1:9099', { disableWarnings: true });
  const e = await require('@firebase/rules-unit-testing').initializeTestEnvironment({ projectId: 'matemagic-45e80', firestore: { host: '127.0.0.1', port: 8089 } }), em = `bl${Date.now()}${Math.random().toString(36).slice(2, 7)}@test.com`, uid = (await fb.auth().createUserWithEmailAndPassword(em, 'bolabiru77')).user.uid, K = (/uji/.test(B) ? 'bmu' : 'bmk') + '.main.' + uid;
  const db = (f) => e.withSecurityRulesDisabled((c) => f(c.firestore())), akaun = (x) => db((d) => d.doc('users/' + uid).set({ email: em, name: 'Aina', role: 'student', plan: 'premium', planUntil: Date.now() + 864e6, createdAt: Date.now(), ...x })); await akaun({});
  const G = await ctx(b, { viewport: { width: 800, height: 1200 }, hasTouch: true, isMobile: true }); G.setDefaultTimeout(12000); let kod = 0, tahan = 0;
  await G.route(/identitytoolkit/, async (r) => { if (tahan) await new Promise((x) => setTimeout(x, tahan)); await r.continue(); });
  const buka = async () => { await G.goto('about:blank'); const t = Date.now(); await G.goto(B + 'main/talian.html#/live?k=blackgate'); await G.waitForSelector('#lvSetup'); return Date.now() - t; };
  try { await G.goto(B + '#masuk'); await G.fill('#em', em); await G.fill('#pw', 'bolabiru77'); await G.click('#masuk .btn.wide'); await G.waitForFunction((u) => (BM.sesi() || {}).uid === u, uid);
    await buka(); ok(await G.evaluate((k) => !!localStorage.getItem(k), K), 'hak akaun diingati selepas kali pertama');
    tahan = 3000; const ms = await buka(); ok(ms < 1500 && !(await G.evaluate(() => !!Sync.db && !!firebase.auth && !!BM.F.user)), `menu muncul dalam ${ms} ms walaupun akaun lambat 3 saat`);
    await G.check('#lvSetup [name=mature]'); await G.waitForFunction(() => BM.F.user); await G.waitForTimeout(900); ok(await G.isChecked('#lvSetup [name=mature]'), 'pilihan murid tidak hilang selepas akaun disahkan');
    await buka(); await G.click('#lvSetup [type=submit]'); await G.waitForSelector('.lv-pin'); ok(1, 'tekan Cipta sebelum akaun disahkan: permainan tetap dicipta'); tahan = 1500;
    await db((d) => d.doc('families/f' + uid).set({ owner: 'x', name: 'K', students: [uid], noBlackgate: true })); await buka(); await G.waitForFunction(() => !document.querySelector('#lvSetup') && /disekat|blocked/i.test(document.querySelector('#app').textContent)); ok(1, 'sekatan ibu bapa yang baharu menggantikan menu');
    await db((d) => d.doc('families/f' + uid).delete()); await G.goto('about:blank'); await G.goto(B + 'main/talian.html#/live?k=blackgate'); await G.waitForSelector('#lvSetup'); ok(1, 'sekatan dibuang: menu kembali');
    await akaun({ plan: 'free', planUntil: null }); await buka(); await G.waitForFunction(() => !document.querySelector('#lvSetup')); ok(/Premium/.test(await G.textContent('#app')), 'Premium tamat: menu digantikan dengan penjelasan');
    await G.evaluate((u) => BM.wipeUser(u), uid); ok(!(await G.evaluate((k) => localStorage.getItem(k), K)), 'log keluar memadam ingatan');
    const r = G.errs.filter((x) => !/permission/i.test(x)); ok(!r.length, 'tiada ralat ' + r.slice(0, 3).join(' | ')); } catch (x) { kod = 1; ok(0, x.message.slice(0, 300)); }
  await b.close(); await e.cleanup(); process.exit(kod); })();
