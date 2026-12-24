/* Pasang APK baharu yang ditandatangani di atas versi lama dan pastikan data dalam telefon kekal.
   Guna: node naik-taraf.js <lama.apk> <baharu.apk> <folder gambar>
   Emulator google_apis membenarkan Playwright melihat WebView app release. Hanya mod Tetamu digunakan. */
const { _android } = require('playwright-core'), fs = require('fs'), path = require('path');
const [, , LAMA, BAHARU, OUT] = process.argv, PKG = 'com.belajarmagik.app', SITE = 'https://00neko00.github.io/belajarmagik/';
const wait = (ms) => new Promise((r) => setTimeout(r, ms)), must = (x, m) => { if (!x) throw new Error(m); };
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const [d] = await _android.devices(), sh = async (c) => (await d.shell(c)).toString().trim();
  const versi = async () => (await sh(`dumpsys package ${PKG} | grep -E "versionCode|versionName|firstInstallTime"`)).replace(/\s+/g, ' ');
  const open = async () => { await sh(`am start -W -n ${PKG}/com.belajarmagik.app.MainActivity`); const p = await (await d.webView({ pkg: PKG }, { timeout: 60000 })).page(); p.setDefaultTimeout(30000); return p; };
  /* IndexedDB juga diuji kerana Firebase menyimpan sesi log masuk di situ. */
  const simpanan = (p) => p.evaluate(async () => { const db = await new Promise((ok, no) => { const r = indexedDB.open('uji-naik-taraf', 1); r.onupgradeneeded = () => r.result.createObjectStore('s'); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); }); const v = await new Promise((ok) => { const r = db.transaction('s').objectStore('s').get('k'); r.onsuccess = () => ok(r.result); }); db.close(); return { v, tanda: localStorage.getItem('uji-naik-taraf'), kunci: Object.keys(localStorage).sort(), nama: Object.values(localStorage).some((x) => x.includes('UjiNaikTaraf')) }; });
  await sh(`pm uninstall ${PKG}`); await d.installApk(fs.readFileSync(LAMA)); console.log('lama  ', await versi());
  let p = await open(); await p.goto(SITE + '#tetamu'); await p.fill('#n', 'UjiNaikTaraf'); await p.selectOption('#y', '4'); await p.click('#tetamu .btn.wide'); await p.waitForSelector('.plan');
  await p.evaluate(async () => { localStorage.setItem('uji-naik-taraf', 'kekal'); const db = await new Promise((ok) => { const r = indexedDB.open('uji-naik-taraf', 1); r.onupgradeneeded = () => r.result.createObjectStore('s'); r.onsuccess = () => ok(r.result); }); await new Promise((ok) => { const t = db.transaction('s', 'readwrite'); t.objectStore('s').put('kekal', 'k'); t.oncomplete = ok; }); db.close(); });
  await wait(3000); const dulu = await simpanan(p); must(dulu.nama, 'nama tidak disimpan sebelum naik taraf'); await d.screenshot({ path: path.join(OUT, 'a-lama.png') });
  await sh('input keyevent 3'); await wait(3000);
  await d.installApk(fs.readFileSync(BAHARU)); console.log('baharu', await versi());
  p = await open(); await p.waitForSelector('.plan'); await wait(1500); await d.screenshot({ path: path.join(OUT, 'b-baharu.png') });
  const kini = await simpanan(p), hilang = dulu.kunci.filter((k) => !kini.kunci.includes(k));
  must(kini.nama && kini.tanda === 'kekal' && kini.v === 'kekal' && !hilang.length, 'data hilang ' + JSON.stringify([kini, hilang]));
  must(/UjiNaikTaraf/.test(await p.textContent('body')), 'nama tidak dipapar'); must(!(await p.evaluate(() => !!document.querySelector('#masuk'))), 'diminta log masuk semula');
  console.log('Naik taraf lulus: masih masuk, kunci simpanan', kini.kunci.length, 'laman versi', await p.evaluate(() => (window.BM_VERSI || [])[0]?.v || 'tidak dimuat di halaman ini'));
  await d.close(); process.exit(0);
})().catch((e) => { console.log('GAGAL naik taraf', e.message); process.exit(1); });
