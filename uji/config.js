/* Tetapan BelajarMagik. Tukar nama laman di sini sahaja. */
window.BM_CONFIG = {
  name: 'BelajarMagik Uji',
  owner: 'Amirul',           // untuk baris hak cipta
  guru: ['Wafiy', 'Hafizi', 'Huzaifah', 'Firdaus', 'Lukman'], // penghargaan guru di laman utama
  contactEmail: '',          // e-mel untuk soalan privasi (wajib diisi sebelum pelancaran)
  beta: true,                // papar "Versi percubaan"; tukar kepada false (dan buang meta robots dalam index.html) semasa pelancaran
  privacyDraft: true,        // tukar kepada false selepas notis privasi disahkan
  // Alamat laman MateMagik (langganan, kelas dan pantauan masih di sana)
  mate: { mm: 'https://00neko00.github.io/matemagik/rendah/', m2: 'https://00neko00.github.io/matemagik/menengah/' },
  pentadbir: '1fbb68910b4fa5db70061419668ee5e04f53c63f276ffa3d896f84009ab03daf', // cap SHA-256 e-mel pentadbir MateMagik (pelan penuh dalam app Matematik)
  // Harga akan datang: anggaran sahaja, belum ditetapkan [BM, Inggeris, keterangan BM, keterangan Inggeris, sebulan, setahun (bayar 11 bulan, percuma 1 bulan)]. Kosongkan senarai untuk menyembunyikannya.
  harga: [['Murid', 'Pupil', '1 anak', '1 child', '20', '220'], ['Keluarga', 'Family', 'hingga 5 anak, serta ibu dan bapa', 'up to 5 children, plus both parents', '35', '385'], ['Guru', 'Teacher', '', '', '50', '550']],
  // App Android (halaman #muatturun). Kemas kini v dan mb setiap kali fail APK diganti.
  apk: { url: 'https://00neko00.github.io/belajarmagik/download/BelajarMagik.apk', v: '1.0.1', mb: '3', android: '6.0' },
  // Projek Firebase yang sama dengan MateMagik, jadi satu akaun untuk kedua-duanya.
  // apiKey Firebase bukan rahsia; data dilindungi oleh firestore.rules.
  firebase: {
    apiKey: 'AIzaSyCTUenGNt_n02FvA226JezK9uT4HyOo_Xc',
    authDomain: 'matemagic-45e80.firebaseapp.com',
    projectId: 'matemagic-45e80',
    appId: '1:274829090403:web:5a3eb205b4c817857a2256',
  },
};

/* Rakaman suara (fail dalam suara/<id>/). app = app yang ada rakaman; subjek lain guna suara peranti. Cara menambah: js/suara-laman.js.
   Diluluskan untuk laman awam pada 24 Disember 2026. Rakaman baharu masuk ke uji/suara dan PEK dalam tools/uji.js dahulu. */
window.BM_SUARA_PEK = [
  { id: 'aisyah', nama: 'Aisyah', bahasa: 'ms', tahap: 'rendah', app: ['bm', 'sj', 'rb', 'mz', 'sn', 'mm', 'laman'] },
  { id: 'aisyah', nama: 'Aisyah', bahasa: 'en', tahap: 'rendah', app: ['en', 'sn', 'mm', 'laman'] },
  { id: 'shahrul', nama: 'Shahrul', bahasa: 'ms', tahap: 'menengah', app: ['b2'] },
  { id: 'shahrul', nama: 'Shahrul', bahasa: 'en', tahap: 'menengah', app: ['e2'] }, // r2 ditambah apabila semua 20 video siap dirakam
];
/* Rakaman narator Blackgate dalam suara/blackgate/<ms|en>/, dimainkan oleh main/blackgate-suara.js. Buang baris ini untuk kembali kepada suara peranti. */
window.BM_NARATOR = { ms: 'Zain', en: 'Callum' };
/* Bunyi haiwan album dalam js/bunyi-data.js. Buang baris ini untuk kembali kepada bunyi asal; jika ElevenLabs tidak membenarkannya, padam juga js/bunyi-data.js. */
window.BM_BUNYI_RAKAMAN = true;
window.BM_SUARA_PEK = [{"id":"aisyah","nama":"Aisyah","bahasa":"ms","tahap":"rendah","app":["bm","sj","rb","mz","sn","mm","laman"]},{"id":"aisyah","nama":"Aisyah","bahasa":"en","tahap":"rendah","app":["en","sn","mm","laman"]},{"id":"shahrul","nama":"Shahrul","bahasa":"ms","tahap":"menengah","app":["b2"]},{"id":"shahrul","nama":"Shahrul","bahasa":"en","tahap":"menengah","app":["e2"]}];
window.BM_NARATOR = {"ms":"Zain","en":"Callum"};
