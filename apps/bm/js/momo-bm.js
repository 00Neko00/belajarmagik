/* Pelajaran Snowy untuk BahasaMagik. Ayat pendek, satu perkara bagi setiap kad. Isinya ikut nota setiap topik (js/curriculum.js). */
(function () {
  const M = window.MOMO, { kotak, besar, kata, padan, beza, hai } = M;
  const jom = (q, c, a, say = 'Giliran kamu! 💪') => ({ say, try: { q, c, a } });
  const P = {};

  // ---------- Tahun 1 ----------
  P['1-suku'] = [
    { say: 'Hai! Saya <b>Snowy</b>. Jom belajar bunyi dan suku kata!', pic: hai() },
    { say: 'Ini huruf <b>vokal</b>. Ada lima semuanya. Ketik setiap satu dan ikut Snowy!', pic: kata(['|a', '|e', '|i', '|o', '|u']) },
    { say: 'Huruf lain ialah <b>konsonan</b>. Konsonan dan vokal bercantum menjadi <b>suku kata</b>.', pic: besar('b + a = ba') },
    { say: 'Dua suku kata boleh menjadi satu perkataan. Ketik dan dengar!', pic: kata(['|bo', '|la', '⚽|bola']) },
    { say: 'Tepuk tangan bagi setiap suku kata: <b>ru</b>, <b>mah</b>. Dua tepukan! 👏👏', pic: kata(['|ru', '|mah', '🏠|rumah']) },
    { say: 'Kadang-kadang <b>dua huruf</b> berbunyi satu sahaja. Cari <b>ng</b>, <b>ny</b> dan <b>sy</b>.', pic: kata(['🌸|bunga', '🦟|nyamuk', '🐢|penyu', '🏢|syarikat']) },
    jom('Berapakah suku kata dalam "<b>sekolah</b>"? 🏫', ['2', '3', '4'], 1, 'Giliran kamu! Tepuk tangan sambil menyebut. 👏'),
  ];
  P['1-nama'] = [
    { say: 'Hai! Semua benda ada <b>nama</b>. Nama itu dipanggil <b>kata nama</b>.', pic: hai() },
    { say: 'Kata nama menamakan <b>orang</b>, <b>haiwan</b>, <b>benda</b> dan <b>tempat</b>.', pic: kata(['👩‍🏫|guru', '🐱|kucing', '✏️|pensel', '🏫|sekolah']) },
    { say: '<b>Kata nama am</b> ialah nama umum. Tulis dengan huruf <b>kecil</b>.', pic: kata(['🏙️|bandar', '🏞️|sungai', '⛰️|gunung']) },
    { say: '<b>Kata nama khas</b> ialah nama tertentu. Mulakan setiap perkataan dengan huruf <b>BESAR</b>.', pic: padan([['bandar', 'Kota Kinabalu'], ['sungai', 'Sungai Pahang'], ['gunung', 'Gunung Kinabalu']]) },
    { say: 'Hati-hati! Nama bahasa dan nama hari juga kata nama khas.', pic: beza('Kami cuti pada hari sabtu.', 'Kami cuti pada hari <b>S</b>abtu.') },
    jom('Yang manakah <b>kata nama khas</b>?', ['bandar', 'gunung', 'Johor Bahru'], 2),
  ];
  P['1-ganti'] = [
    { say: 'Hai! Kita tidak perlu ulang nama setiap kali. Kita guna <b>kata ganti nama</b>.', pic: hai() },
    { say: '<b>Saya</b> dan <b>aku</b> bermaksud diri sendiri. Guna <b>aku</b> dengan kawan rapat sahaja.', pic: kata(['🙋|saya', '🙋|aku']) },
    { say: '<b>Awak</b> atau <b>kamu</b> untuk orang yang kita lawan bercakap. <b>Dia</b> untuk seorang yang lain. <b>Mereka</b> untuk ramai orang.', pic: kata(['👉|awak', '🧒|dia', '👨‍👩‍👧‍👦|mereka']) },
    { say: '<b>Kita</b>: kamu pun ikut sekali! <b>Kami</b>: kamu tidak termasuk.', pic: padan([['kita', 'Kawan-kawan, mari <b>kita</b> bermain.'], ['kami', 'Cikgu, <b>kami</b> sudah siap.']]) },
    { say: '<b>Ini</b> untuk benda yang dekat. <b>Itu</b> untuk benda yang jauh.', pic: padan([['ini', '📕 Buku <b>ini</b> milik saya.'], ['itu', '🐦 Burung <b>itu</b> terbang tinggi.']]) },
    jom('Aina dan Mei Ling rajin. ___ selalu belajar bersama-sama.', ['Dia', 'Mereka', 'Saya'], 1),
  ];
  P['1-penjodoh'] = [
    { say: 'Hai! Kita sebut <b>dua ekor kucing</b>, bukan "dua kucing". <b>Ekor</b> ialah <b>penjodoh bilangan</b>.', pic: kotak('<div class="k-eq">🐱🐱</div>') },
    { say: '<b>Orang</b> untuk manusia. <b>Ekor</b> untuk haiwan.', pic: kata(['🧒|seorang murid', '🐔|seekor ayam', '🐟|seekor ikan']) },
    { say: '<b>Buah</b> untuk benda besar. <b>Biji</b> untuk benda bulat atau kecil dan buah-buahan.', pic: kata(['🏠|sebuah rumah', '🚗|sebuah kereta', '🥚|sebiji telur', '🍎|sebiji epal']) },
    { say: '<b>Batang</b> untuk benda panjang seperti tongkat. <b>Helai</b> untuk benda nipis.', pic: kata(['✏️|sebatang pensel', '🌳|sebatang pokok', '👕|sehelai baju', '🍃|sehelai daun']) },
    { say: 'Awas! Kucing ialah haiwan.', pic: beza('dua <b>buah</b> kucing', 'dua <b>ekor</b> kucing') },
    jom('empat ___ baju 👕👕👕👕', ['helai', 'batang', 'ekor'], 0),
  ];
  P['1-kerja'] = [
    { say: 'Hai! Apakah yang kamu buat sekarang? Membaca! <b>Membaca</b> ialah <b>kata kerja</b>.', pic: hai() },
    { say: '<b>Kata kerja</b> menunjukkan <b>perbuatan</b>. Ketik dan buat gayanya!', pic: kata(['🏃|berlari', '📖|membaca', '😴|tidur', '🏊|berenang', '🎤|menyanyi']) },
    { say: 'Cari kata kerja dengan bertanya: <b>Apakah yang dia buat?</b>', pic: besar('🥛 Adik <b>minum</b> susu.') },
    { say: 'Ini cara Snowy menguji: letakkan <b>sedang</b> di hadapan perkataan.', pic: beza('sedang <b>meja</b>', 'sedang <b>makan</b>') },
    { say: 'Setiap tempat ada perbuatannya.', pic: padan([['🍳 dapur', 'memasak'], ['⚽ padang', 'menendang bola'], ['📚 perpustakaan', 'meminjam buku']]) },
    jom('Cari kata kerja: "Kakak menyapu lantai." 🧹', ['Kakak', 'lantai', 'menyapu'], 2),
  ];
  P['1-adjektif'] = [
    { say: 'Hai! Snowy comel. <b>Comel</b> ialah <b>kata adjektif</b>.', pic: hai() },
    { say: '<b>Kata adjektif</b> menerangkan <b>sifat</b> atau <b>keadaan</b>.', pic: kata(['🍎|merah', '🐘|besar', '😊|gembira', '🍬|manis']) },
    { say: 'Uji dengan perkataan <b>sangat</b>.', pic: beza('sangat <b>kerusi</b>', 'sangat <b>cantik</b>') },
    { say: 'Kata adjektif ada <b>lawannya</b>. Ketik dan dengar!', pic: kata(['🐘|besar', '🐜|kecil', '🔥|panas', '🧊|sejuk']) },
    { say: 'Ini lawan kata yang lain. Baca kuat-kuat!', pic: padan([['bersih', 'kotor'], ['rajin', 'malas'], ['cepat', 'lambat']]) },
    jom('Apakah lawan bagi "<b>panjang</b>"?', ['pendek', 'tinggi', 'panas'], 0),
  ];
  P['1-tugas'] = [
    { say: 'Hai! <b>Kata tugas</b> ialah perkataan kecil. Walaupun kecil, tugasnya besar!', pic: hai() },
    { say: '<b>Dan</b> untuk menambah. <b>Atau</b> untuk memilih. <b>Tetapi</b> untuk berlawanan. <b>Kerana</b> untuk sebab.', pic: padan([['dan', 'epal <b>dan</b> oren 🍎🍊'], ['atau', 'teh <b>atau</b> susu? ☕🥛'], ['tetapi', 'kecil <b>tetapi</b> kuat 💪']]) },
    { say: '<b>Di</b> untuk tempat. <b>Ke</b> untuk arah yang dituju. <b>Dari</b> untuk tempat bermula.', pic: padan([['di', '🍜 <b>di</b> kantin'], ['ke', '🏫 <b>ke</b> sekolah'], ['dari', '🚌 <b>dari</b> Ipoh']]) },
    { say: 'Hendak bertanya? Guna <b>kata tanya</b>.', pic: padan([['siapa', 'orang'], ['di mana', 'tempat'], ['bila', 'masa'], ['mengapa', 'sebab']]) },
    { say: 'Awas! Kita bergerak <b>ke</b> sesuatu tempat.', pic: beza('Saya pergi <b>di</b> sekolah.', 'Saya pergi <b>ke</b> sekolah.') },
    jom('Ibu membeli ikan ___ sayur. 🐟🥬', ['tetapi', 'dan', 'kerana'], 1),
  ];
  P['1-ayat'] = [
    { say: 'Hai! <b>Ayat</b> ialah susunan perkataan yang lengkap maksudnya.', pic: hai() },
    { say: 'Ayat bermula dengan <b>huruf besar</b> dan berakhir dengan <b>tanda baca</b>.', pic: beza('ali suka makan durian', '<b>A</b>li suka makan durian<b>.</b>') },
    { say: 'Ada empat jenis ayat. Dengar baik-baik!', pic: padan([['penyata', 'Adik saya berumur lima tahun.'], ['tanya', 'Siapakah nama awak?'], ['perintah', 'Tutup pintu itu.'], ['seruan', 'Wah, indahnya pemandangan ini!']]) },
    { say: 'Ayat ada dua bahagian. <b>Subjek</b>: siapa atau apa. <b>Predikat</b>: cerita tentang subjek.', pic: padan([['Kucing kesayangan saya', 'tidur di atas sofa. 🐱']]) },
    { say: 'Jangan lupa ucapan yang sopan!', pic: kata(['🎁|Terima kasih', '🙏|Maaf', '🌞|Selamat pagi, cikgu', '🚶|Tumpang lalu']) },
    jom('Apakah tanda baca bagi "Siapakah nama awak"?', ['.', '!', '?'].map((x) => `<b style="font-size:30px">${x}</b> <small>${{ '.': 'noktah', '!': 'tanda seru', '?': 'tanda tanya' }[x]}</small>`), 2),
  ];
  P['1-faham'] = [
    { say: 'Hai! Membaca bukan setakat menyebut. Kita perlu <b>faham</b> ceritanya.', pic: hai() },
    { say: 'Baca bersama-sama Snowy.', pic: besar('🐱 Saya ada seekor kucing. Namanya Si Putih. Si Putih suka makan ikan. 🐟') },
    { say: 'Soalan <b>siapakah</b> mencari nama orang. Soalan <b>di manakah</b> mencari tempat.', pic: padan([['Siapakah', 'nama orang 🧒'], ['Di manakah', 'nama tempat 🏠'], ['Bilakah', 'waktu, hari atau tarikh ⏰'], ['Mengapakah', 'sebab 💭']]) },
    { say: 'Baca soalan dahulu. Kemudian baca cerita <b>dua kali</b>. Akhir sekali, cari jawapannya.', pic: besar('❓ ➜ 📖📖 ➜ 🔎') },
    jom('Namanya Si Putih. Si Putih suka makan ikan. Apakah yang Si Putih suka makan?', ['🍎 epal', '🐟 ikan', '🍚 nasi'], 1),
  ];
  P['1-kbat'] = [
    { say: 'Hai! Soalan <b>KBAT</b> mengajak kita <b>berfikir</b>. Snowy suka!', pic: hai() },
    { say: 'Cari <b>kata petunjuk</b> dalam ayat. <b>Tetapi</b> bermaksud berlawanan.', pic: besar('👕 Baju Ali kotor, <b>tetapi</b> baju Abu bersih.') },
    { say: 'Baca <b>semua</b> pilihan. Kemudian buang yang jelas salah.', pic: besar('A ✔️ &nbsp; <s>B</s> &nbsp; <s>C</s>') },
    { say: 'Akhir sekali, tanya diri: <b>Mengapakah jawapan ini betul?</b>', pic: besar('🤔 ➜ 💡') },
    jom('Gajah itu besar, tetapi semut itu ___. 🐘🐜', ['kecil', 'berat', 'tinggi'], 0),
  ];

  window.KIDS = (t, id) => P[`${t}-${id}`] || [];
  window.KIDS.semua = P;
})();
