# BelajarMagik

Semua subjek, satu akaun. Laman statik (HTML, CSS, JavaScript biasa, tiada langkah bina untuk laman itu sendiri).

Hak Cipta © 2026 Amirul. Hak cipta terpelihara.

## Isi

| Tempat | Kegunaan |
|---|---|
| `config.js` | Nama laman, e-mel privasi, alamat MateMagik, projek Firebase |
| `js/pindah.js`, `pindah.html` | Membawa pelawat dan kemajuan mereka ke alamat baharu; tidur sehingga `alamatBaru` diisi |
| `js/apps.js` | Senarai subjek dan status setiap satu (`ada`, `luar`, `nanti`, `semak`) |
| `js/app.js` | Halaman utama, daftar, log masuk, murid, ibu bapa, guru |
| `js/bm.js` | Murid, storan, penyegerakan akaun |
| `js/bridge.js` | Dimuatkan dahulu dalam setiap app supaya kemajuannya masuk ke akaun murid |
| `apps/<id>/` | Salinan setiap app subjek. Jangan ubah di sini; ubah sumbernya dan jalankan `tools/build.js` |
| `js/permainan.js`, `main/` | Geng Haiwan Piksel, Kancil Kilat dan Kedai Haiwan. Tiga fail permainan disalin daripada MateMagik dengan `tools/permainan.js` |
| `js/tugasan.js` | Tugasan guru dan ibu bapa: borang, senarai murid dan halaman menjawab. Ujian: `tests/tugasan.js` |
| `main/talian.html`, `main/langsung.js` | Kuiz kelas langsung, Serigala Nombor, Blackgate, Duel dan Battle Online. `live.js`, `blackgate.js`, `duel.js`, `rduel.js` dan `talian.css` dijana daripada MateMagik dengan `tools/talian.js`. Ujian: `tests/talian.js` |
| `soalan/` | Soalan objektif daripada setiap app untuk permainan, dijana oleh `tools/soalan.js` |
| `firestore.rules` | Peraturan MateMagik + bahagian BelajarMagik |

## Tambah subjek

1. Tambah sumber app dalam `tools/build.js`.
2. Tukar statusnya kepada `ada` dalam `SUBJEK` dan tambah baris `SIMPAN` dalam `js/apps.js`.
3. `NODE_PATH=$(npm root -g) node tools/build.js <folder sumber> <folder matemagik>`
4. `NODE_PATH=$(npm root -g) node tools/soalan.js <folder matemagik> <id>`, kemudian `node tests/soalan.js`

## Ujian

Ujian guna emulator Firebase sahaja, tidak pernah data sebenar. `npm i`, kemudian `npm run emulator` dan `npm run web` dalam dua tetingkap, dan `node tests/<nama>.js` (atau `node tests/rules.mjs`).

## Percubaan peribadi dalam talian

Paling mudah: buka `https://codespaces.new/00Neko00/belajarmagik?quickstart=1`. `.devcontainer/` menjalankan laman pada port 8080, yang peribadi secara lalai (pemilik sahaja). Jangan tukar port itu kepada Public.

Pilihan lain, Vercel: `vercel.json` dan `.vercelignore` menyediakan laman untuk Vercel. Repo peribadi tidak menjadikan laman peribadi: tetapkan Settings > Deployment Protection > Vercel Authentication > **All Deployments** supaya alamat utama juga dikunci. Enjin carian ditolak dengan `X-Robots-Tag`; buang tajuk itu semasa pelancaran (juga dalam `_headers`).

## Pindah ke Cloudflare

`wrangler.jsonc`, `.assetsignore`, `_headers` dan `_redirects` sudah sedia; tiada langkah bina. Sambungkan repo ini di Cloudflare (Workers & Pages > Create > Import a repository), dan setiap perubahan pada `main` disiarkan sendiri.

Selepas laman baharu diuji:

1. Isi `alamatBaru` dalam `config.js`. Pelawat alamat lama melihat kotak "Kami sudah berpindah", dan kemajuan pada peranti (kunci `bmk.*`) dibawa ke alamat baharu. Ujian: `node tests/pindah.js`.
2. Tukar GitHub kepada Cloudflare dalam `js/privasi.js`.
3. Tukar alamat dalam `android-app/` (`capacitor.config.json`, `offline.html`, `ApkPlugin.java`, `uji/uji.js`), naikkan versi dan bina APK baharu.
4. Jangan tutup GitHub Pages: app Android lama dan kemajuan Tetamu masih berada di sana.

## Sebelum pelancaran

- Terbitkan `firestore.rules` di Firebase Console (simpan salinan peraturan semasa dahulu). Sebelum itu, kemajuan akaun kekal pada peranti sahaja.
- Isi `contactEmail`, sahkan notis privasi, kemudian tukar `privacyDraft` kepada `false`.
- Pendidikan Islam kekal tertutup sehingga disemak ustaz atau ustazah.
- Persetujuan ibu bapa untuk akaun murid ialah kotak semak sahaja; tiada pengesahan e-mel kepada ibu bapa.
