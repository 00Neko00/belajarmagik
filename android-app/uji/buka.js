/* Buka app dari mula berulang kali TANPA menyambung penyahpepijat, dan kira berapa kali skrin kekal putih.
   Guna: node buka.js <apk> <folder gambar> [bilangan] [sambung]   ("sambung": sambung Playwright semasa laman dimuat, seperti uji.js) */
const { _android } = require('playwright-core'), fs = require('fs'), path = require('path');
const [, , APK, OUT, N = '16', MOD] = process.argv, PKG = process.env.PKG || 'com.belajarmagik.app';
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const [d] = await _android.devices(), sh = async (c) => (await d.shell(c)).toString().trim(); let putih = 0;
  await sh(`pm uninstall ${PKG}`); await d.installApk(fs.readFileSync(APK));
  for (let i = 1; i <= +N; i++) {
    await sh(i % 2 ? `pm clear ${PKG}` : `am force-stop ${PKG}`); await wait(700); await sh('logcat -c');
    await sh(`am start -W -n ${PKG}/com.belajarmagik.app.MainActivity`);
    if (MOD) await (await d.webView({ pkg: PKG }, { timeout: 60000 })).page().catch(() => {});
    /* skrin putih memampat menjadi PNG yang kecil */
    let g, ms = 0; for (; ms < 20000; ms += 2000) { await wait(2000); g = await d.screenshot(); if (g.length > 45000) break; }
    const ok = g.length > 45000; console.log(ok ? 'ok    buka' : 'PUTIH buka', i, i % 2 ? 'data kosong' : 'biasa', ms + 2000, 'ms', g.length);
    if (ok) continue; putih++; fs.writeFileSync(path.join(OUT, `putih-${i}.png`), g);
    const log = (await sh('logcat -d -v time')).split('\n').filter((l) => /chromium|cr_|Capacitor|WebView|net_error|ActivityManager.*belajar/i.test(l)); console.log(log.slice(-40).map((l) => 'LOG ' + l.slice(0, 260)).join('\n'));
    const p = await Promise.race([d.webView({ pkg: PKG }).then((w) => w.page()), wait(15000)]).catch(String);
    console.log('KEADAAN', p && p.evaluate ? JSON.stringify(await Promise.race([p.evaluate(() => [location.href, document.readyState, document.documentElement.outerHTML.slice(0, 400), document.documentElement.outerHTML.length, !!navigator.serviceWorker.controller, innerWidth, innerHeight, performance.getEntriesByType('resource').length]), wait(8000).then(() => 'tidak menjawab')]).catch(String)) : 'tidak dapat disambung ' + p);
  }
  console.log(`JUMLAH ${putih} putih daripada ${N}`); await d.close(); process.exit(putih ? 1 : 0);
})().catch((e) => { console.log('RALAT', e); process.exit(1); });
