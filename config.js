/* Tetapan BelajarMagik. Tukar nama laman di sini sahaja. */
window.BM_CONFIG = {
  name: 'BelajarMagik',
  owner: 'Amirul',           // untuk baris hak cipta
  contactEmail: '',          // e-mel untuk soalan privasi (wajib diisi sebelum pelancaran)
  beta: true,                // papar "Versi percubaan"; tukar kepada false (dan buang meta robots dalam index.html) semasa pelancaran
  privacyDraft: true,        // tukar kepada false selepas notis privasi disahkan
  alamatLama: 'https://00neko00.github.io/belajarmagik/',
  alamatBaru: '',            // isi (dengan / di hujung) hanya apabila laman sudah berpindah; pelawat alamat lama kemudian dibawa ke sana bersama kemajuan mereka
  // Alamat MateMagik (kemajuan Matematik dibaca sahaja, tidak pernah diubah)
  mate: { mm: 'https://00neko00.github.io/matemagik/rendah/', m2: 'https://00neko00.github.io/matemagik/menengah/' },
  // Projek Firebase yang sama dengan MateMagik, jadi satu akaun untuk kedua-duanya.
  // apiKey Firebase bukan rahsia; data dilindungi oleh firestore.rules.
  firebase: {
    apiKey: 'AIzaSyCTUenGNt_n02FvA226JezK9uT4HyOo_Xc',
    authDomain: 'matemagic-45e80.firebaseapp.com',
    projectId: 'matemagic-45e80',
    appId: '1:274829090403:web:5a3eb205b4c817857a2256',
  },
};
