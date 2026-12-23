/* =========================================================
   TETAPAN GEOGRAFIMAGIK MENENGAH
   Tanpa Firebase: kemajuan murid disimpan pada peranti ini (tab Tetamu).
   Dengan Firebase: tab Log Masuk dan Daftar boleh digunakan. Isi nilai daripada
   Firebase Console → Project settings → Your apps → Web app.
   Guna projek Firebase yang khusus untuk laman ini.
   ========================================================= */
window.GG = {}; // kandungan topik: js/t1.js hingga t5.js
window.GG_CONFIG = {
  appName: 'GeografiMagik Menengah',
  subject: 'Geografi',
  years: [1, 2, 3, 4, 5],
  anim: 'm', // set animasi (r: rendah, m: menengah)
  schoolName: '', // dipaparkan pada kertas cetakan dan sijil
  firebase: { apiKey: '', authDomain: '', projectId: '', appId: '' },
};
