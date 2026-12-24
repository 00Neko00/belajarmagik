/* Rakam skrin semasa berpindah halaman dan cari bingkai putih atau perubahan mengejut (kelipan). Perlu ffmpeg.
   Guna: node kelip.js <apk debug> <folder> */
const { _android } = require('playwright-core'), fs = require('fs'), path = require('path'), { execFileSync, execSync } = require('child_process');
const [, , APK, OUT] = process.argv, PKG = process.env.PKG || 'com.belajarmagik.app', SITE = process.env.SITE || 'https://00neko00.github.io/belajarmagik/';
const wait = (ms) => new Promise((r) => setTimeout(r, ms)), W = 90, H = 200;
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const [d] = await _android.devices(), sh = async (c) => (await d.shell(c)).toString().trim();
  await sh(`pm uninstall ${PKG}`); await d.installApk(fs.readFileSync(APK)); await sh(`am start -W -n ${PKG}/com.belajarmagik.app.MainActivity`);
  const p = await (await d.webView({ pkg: PKG }, { timeout: 60000 })).page(); p.setDefaultTimeout(20000);
  await p.goto(SITE + '#tetamu'); await p.fill('#n', 'Uji'); await p.selectOption('#y', '4'); await p.click('#tetamu .btn.wide'); await p.waitForSelector('.plan'); await wait(3000);
  const rakam = async (nama, f) => {
    const vid = `/sdcard/${nama}.mp4`, rec = d.shell(`screenrecord --size 540x1200 --time-limit 25 ${vid}`), t0 = Date.now(); await wait(1500);
    const tanda = []; await f((n) => tanda.push([n, Date.now() - t0])); await rec; await wait(500);
    const lokal = path.join(OUT, nama + '.mp4'); execSync(`adb -s emulator-5554 pull ${vid} ${lokal}`, { stdio: 'ignore' });
    const raw = execFileSync('ffmpeg', ['-v', 'error', '-i', lokal, '-vsync', '0', '-vf', `scale=${W}:${H}`, '-pix_fmt', 'gray', '-f', 'rawvideo', '-'], { maxBuffer: 1 << 30 });
    const pts = execSync(`ffprobe -v error -select_streams v -show_entries frame=pts_time -of csv=p=0 ${lokal}`).toString().trim().split('\n').map(parseFloat);
    const n = raw.length / (W * H), px = (i, k) => raw[i * W * H + k], F = [];
    for (let i = 0; i < n; i++) { let putih = 0, beza = 0, balik = 0; for (let k = W * 12; k < W * (H - 12); k++) { if (px(i, k) > 250) putih++; if (i) beza += Math.abs(px(i, k) - px(i - 1, k)); if (i > 1) balik += Math.abs(px(i, k) - px(i - 2, k)); } const s = W * (H - 24); F.push([putih / s, beza / s, balik / s]); }
    console.log(`RAKAM ${nama} bingkai=${n} tanda=${JSON.stringify(tanda)}`);
    F.forEach(([w, b, r], i) => { if (b > 1.5) console.log(`  t=${(pts[i] ?? 0).toFixed(2)} putih=${(w * 100).toFixed(0)}% beza=${b.toFixed(1)}${w > 0.985 ? ' KOSONG' : ''}${i > 1 && r < b / 4 ? ' KELIP(kembali seperti sebelumnya)' : ''}`); });
  };
  await rakam('diam-setLandscape', async (t) => { for (let i = 0; i < 12; i++) { t(i); await p.evaluate(() => BMApkNative.setLandscape(false)); await wait(1200); } });
  await rakam('pindah', async (t) => { for (const u of ['apps/bm/', '#belajar', 'apps/en/', '#belajar', 'apps/sn/', '#belajar']) { t(u); await p.goto(SITE + u).catch((e) => console.log(u, e.message.split('\n')[0])); await wait(1800); } });
  await d.close(); process.exit(0);
})().catch((e) => { console.log('RALAT', e); process.exit(1); });
