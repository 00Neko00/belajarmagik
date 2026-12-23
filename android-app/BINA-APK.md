# App Android BelajarMagik

App ini membuka laman sebenar, https://00neko00.github.io/belajarmagik/ (`server.url` dalam `capacitor.config.json`), sama seperti app MateMagik.
Setiap kemas kini laman terus sampai ke app. APK baharu hanya perlu apabila bahagian Android berubah: ikon, kebenaran, `MainActivity.java`, `ApkPlugin.java` atau `apk.js`.

| Fail | Kegunaan |
|---|---|
| `offline.html` | Dipapar apabila tiada internet dan laman belum pernah disimpan |
| `android/.../ApkPlugin.java` dan `res/raw/apk.js` | Memberi laman suara telefon, cetak dan simpan fail, yang tiada dalam WebView Android |
| `uji/uji.js` | Ujian pada telefon maya, terhadap laman sebenar dalam mod Tetamu |

## Bina

Tab **Actions** > **Bina APK Android** > **Run workflow**. Ia turut berjalan apabila folder ini berubah pada satu cabang. APK dan gambar ujian dilampirkan pada larian itu sebagai `BelajarMagik-apk`.

Untuk versi baharu, naikkan `versionCode` dan `versionName` dalam `android/app/build.gradle` dahulu.

## Tandatangan

- Setiap versi mesti ditandatangani dengan kunci yang sama (`belajarmagik-release.jks`, alias `belajarmagik`). Jika tidak, app lama perlu dibuang sebelum yang baharu dipasang.
- Kunci dan kata laluannya **tidak** disimpan dalam repo ini, yang boleh dilihat oleh semua orang.
- GitHub boleh menandatangani sendiri jika rahsia repo `BM_KEYSTORE_B64` (fail .jks sebagai base64) dan `BM_KEY_PASS` diisi. Tanpanya, APK release tidak ditandatangani.
- APK yang siap ditandatangani diletakkan dalam `download/BelajarMagik.apk`.
