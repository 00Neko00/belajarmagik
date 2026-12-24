/* CSS=<fail>: guna CSS cabang ini pada halaman pertama, sebelum ia sampai ke laman sebenar. */
/* Uji app Android pada telefon atau emulator yang disambung dengan adb, terhadap laman sebenar.
   Guna: node uji.js <app-awam-debug.apk> <folder gambar> [APK yang ditandatangani] [app-uji-debug.apk]   (perlu playwright-core)
   PKG=com.belajarmagik.app.uji SITE=<laman ujian> menguji app ujian dengan cara yang sama.
   Hanya mod Tetamu digunakan. Satu log masuk yang sengaja salah menguji sambungan Firebase; tiada akaun dibuat. */
const { _android } = require('playwright-core'), fs = require('fs'), path = require('path');
const [, , APK, OUT, SIGNED, UJI] = process.argv, PKG = process.env.PKG || 'com.belajarmagik.app', SITE = process.env.SITE || 'https://00neko00.github.io/belajarmagik/';
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
let failed = 0, at = '';
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const [d] = await _android.devices(), sh = async (c) => (await d.shell(c)).toString().trim();
  const shot = (n) => d.screenshot({ path: path.join(OUT, n + '.png') });
  const step = async (name, f) => { try { const r = await f(); console.log('ok   ', name, r === undefined ? '' : JSON.stringify(r)); } catch (e) { failed++; console.log('GAGAL', name, at && `(${at})`, e.message.split('\n')[0]); await shot('gagal-' + failed).catch(() => {}); } };
  const must = (x, m) => { if (!x) throw new Error(m); };
  const open = async () => { await sh(`am start -W -n ${PKG}/com.belajarmagik.app.MainActivity`); const p = await (await d.webView({ pkg: PKG }, { timeout: 60000 })).page(); p.setDefaultTimeout(20000); return p; };
  const until = async (f, m, ms = 15000) => { for (const t = Date.now(); Date.now() - t < ms; await wait(400)) { const r = await f().catch(() => 0); if (r) return r; } throw new Error(m); };

  await sh(`pm uninstall ${PKG}`); await d.installApk(fs.readFileSync(APK));
  await sh(`pm grant ${PKG} android.permission.RECORD_AUDIO`);
  let p;
  await step('buka laman', async () => { p = await open(); await p.waitForSelector('#masuk'); await wait(1500); if (process.env.CSS) await p.addStyleTag({ content: fs.readFileSync(process.env.CSS, 'utf8') }); await wait(300); await shot('1-mula'); const kad = await p.evaluate(() => getComputedStyle(document.querySelector('#masuk')).backgroundColor); must(kad === 'rgb(255, 255, 255)', 'kad log masuk ' + kad); return [p.url(), await p.title(), await p.evaluate(() => navigator.userAgent.match(/Chrome\/[\d.]+/)[0])]; });
  await step('log masuk sampai ke Firebase (kata laluan salah ditolak)', async () => { await p.fill('#em', 'uji-apk@example.com'); await p.fill('#pw', 'salah-sengaja'); await p.click('#masuk .btn.wide'); return until(() => p.textContent('#err'), 'tiada jawapan'); });
  await step('mod Tetamu', async () => { await p.goto(SITE + '#tetamu'); await p.fill('#n', 'Uji'); await p.selectOption('#y', '4'); await p.click('#tetamu .btn.wide'); await p.waitForSelector('.plan'); await wait(1000); await shot('2-belajar'); });
  await step('suara telefon', () => until(() => p.evaluate(() => { const l = [...new Set(speechSynthesis.getVoices().map((v) => v.lang))]; return l.length && l; }), 'tiada suara'));
  await step('baca ayat Inggeris', () => p.evaluate(() => new Promise((res, rej) => { const u = new SpeechSynthesisUtterance('Good morning'); u.lang = 'en-US'; u.voice = speechSynthesis.getVoices().find((v) => /^en/.test(v.lang) && v.localService) || null; u.onend = () => res('habis'); u.onerror = (e) => rej(new Error(e.error)); setTimeout(() => rej(new Error('tiada peristiwa')), 15000); speechSynthesis.speak(u); })));
  await step('setiap subjek dibuka', async () => { const ids = await p.evaluate(() => Object.entries(BM_APPS.SUBJEK).filter((x) => x[1][8] === 'ada').map((x) => x[0])), bad = []; for (const id of ids) { at = id; await p.goto(SITE + `apps/${id}/`); await p.waitForSelector('#bmbar').catch(() => bad.push(id)); await wait(300); if (await p.evaluate(() => document.body.innerText.length) < 150) bad.push(id + ' kosong'); if (id === 'bm') await shot('3-subjek'); } must(!bad.length, bad.join()); return ids.length; });
  await step('mikrofon', () => p.evaluate(async () => { const s = await navigator.mediaDevices.getUserMedia({ audio: true }); const n = s.getAudioTracks().length; s.getTracks().forEach((t) => t.stop()); return n; }));
  await step('butang kembali', async () => { await p.goto(SITE + '#belajar'); await p.goto(SITE + 'apps/bm/'); await p.waitForSelector('#bmbar'); await sh('input keyevent 4'); await until(async () => /#belajar$/.test(p.url()), 'kekal di ' + p.url()); });
  await step('simpan fail', async () => { await p.goto(SITE + '#akaun'); await p.click('[data-a=export]'); return until(async () => (await sh('ls /sdcard/Download')).match(/BelajarMagik.*json/)?.[0], 'fail tiada'); });
  await step('cetak', async () => { await p.evaluate(() => { print(); }); await until(async () => /printspooler/.test(await sh('dumpsys activity activities | grep -i ResumedActivity')), 'dialog cetak tidak dibuka'); await wait(2500); await shot('4-cetak'); await sh('input keyevent 4'); });
  await step('permainan memutar skrin', async () => { await wait(1000); await p.goto(SITE + '#belajar'); const lebar = () => p.evaluate(() => innerWidth > innerHeight); await p.evaluate(() => AndroidBridge.setLandscape(true)); await until(lebar, 'skrin tidak berputar'); await p.goto(SITE + 'apps/bm/'); await until(async () => !(await lebar()), 'skrin kekal melintang selepas keluar'); });
  await step('sandaran app', async () => { must(await p.evaluate(() => AndroidBridge.saveText('sandaran-uji.json', '{"nama":"Aïsyah ✓"}')), 'ditolak'); const t = await sh('cat /sdcard/Download/sandaran-uji.json'); must(t === '{"nama":"Aïsyah ✓"}', t); });
  await step('MateMagik dalam app', async () => { await wait(1000); await p.goto('https://00neko00.github.io/matemagik/rendah/'); await wait(4000); await shot('5-matemagik'); const r = await p.evaluate(() => [document.title, typeof AndroidBridge, !!document.querySelector('.install-c')]); must(r[1] === 'object' && !r[2], JSON.stringify(r)); return r[0]; });
  await step('luar talian: laman yang tersimpan dibuka', async () => { await p.goto(SITE + '#belajar'); await p.evaluate(() => navigator.serviceWorker.ready.then(() => 1)); await p.reload(); await p.waitForSelector('.plan'); await wait(3000); await sh('svc wifi disable; svc data disable'); await wait(3000); await sh(`am force-stop ${PKG}`); await wait(1000); p = await open(); await wait(3000); await shot('6-luar-talian'); await p.waitForSelector('.plan'); });
  await step('luar talian kali pertama: halaman Tiada sambungan', async () => { await sh(`pm clear ${PKG}`); p = await open(); await wait(2500); await shot('7-tiada-sambungan'); const t = await p.textContent('h1'); must(/Tiada sambungan/.test(t), t); });
  await sh('svc wifi enable; svc data enable');
  if (SIGNED && fs.existsSync(SIGNED)) await step('APK yang ditandatangani dipasang dan dibuka', async () => { await wait(8000); await sh(`pm uninstall ${PKG}`); await d.installApk(fs.readFileSync(SIGNED)); await sh(`am start -W -n ${PKG}/com.belajarmagik.app.MainActivity`); await wait(9000); await shot('8-ditandatangani'); must(await sh(`pidof ${PKG}`), 'app terhenti'); const f = await sh(`dumpsys package ${PKG} | grep -E "versionName|versionCode" | head -2`); return f; });
  if (UJI) await step('app ujian dipasang di sebelah app awam', async () => { await d.installApk(fs.readFileSync(UJI)); const ada = await sh(`pm list packages ${PKG}`); must(ada.split('\n').length === 2, ada); await sh(`am start -W -n ${PKG}.uji/${PKG}.MainActivity`); const q = await (await d.webView({ pkg: PKG + '.uji' }, { timeout: 60000 })).page(); await until(async () => /belajarmagik\/uji\//.test(q.url() + (await q.content())), 'alamat ' + q.url()); /* halaman Tiada sambungan dipapar selagi laman ujian belum ada */ await wait(2000); await shot('9-app-ujian'); return [q.url(), await q.title()]; });
  await d.close(); console.log(failed ? `${failed} ujian gagal` : 'Semua ujian lulus'); process.exit(failed ? 1 : 0);
})().catch((e) => { console.log('RALAT', e); process.exit(1); });
