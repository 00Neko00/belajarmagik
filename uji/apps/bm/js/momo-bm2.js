/* Pelajaran Snowy Tahun 2 hingga 6 untuk BahasaMagik (sambungan js/momo-bm.js). Isinya ikut nota setiap topik. */
(function () {
  const { besar, kata, padan, beza, hai } = window.MOMO, P = window.KIDS.semua;
  const s = (say, pic) => ({ say, pic }), jom = (q, c, a, say = 'Giliran kamu! 💪') => ({ say, try: { q, c, a } });
  const pel = (id, tahun) => Object.entries(tahun).forEach(([t, l]) => { P[`${t}-${id}`] = l; });

  // ---------- Ejaan ----------
  const huruf2 = [s('Hai! Jom jadi juara <b>ejaan</b> bersama-sama Snowy!', hai()), s('<b>Digraf</b>: dua konsonan, satu bunyi.', kata(['🌸|bunga', '🦟|nyamuk', '📜|syarat', '🔚|akhir']))];
  pel('ejaan', {
    2: [...huruf2,
      s('<b>Diftong</b>: dua vokal dalam <b>satu</b> suku kata. Pulau ada dua suku kata: pu, lau.', kata(['🏖️|pantai', '🏝️|pulau', '😲|amboi'])),
      s('<b>Vokal berganding</b>: dua vokal dalam <b>dua</b> suku kata. Laut: la, ut.', kata(['🍇|buah', '🌊|laut', '🧵|kain'])),
      s('Hati-hati dengan perkataan ini!', beza('besikal', 'b<b>a</b>sikal 🚲')),
      jom('Ejaan manakah yang betul? 🏥', ['hospitel', 'hospital', 'hosepital'], 1)],
    3: [...huruf2,
      s('<b>di</b> bersama kata kerja: tulis <b>rapat</b>. <b>di</b> bersama tempat: tulis <b>jarak</b>.', padan([['rapat', '<b>di</b>makan, <b>di</b>beli, <b>di</b>tulis'], ['jarak', '<b>di</b> rumah, <b>di</b> sekolah, <b>di</b> atas']])),
      s('Beri ialah kata kerja. Jadi, kita tulis rapat.', beza('Ali <b>di beri</b> hadiah.', 'Ali <b>diberi</b> hadiah. 🎁')),
      s('Perkataan ini selalu tersilap. Baca dan ingat!', kata(['👥|mesyuarat', '⛺|khemah', '🍽️|restoran', '📜|ijazah'])),
      jom('Ejaan manakah yang betul?', ['pepereksaan', 'peperiksaan', 'peperiksan'], 1)],
    4: [s('Hai! Penulis yang baik selalu <b>menyemak ejaan</b>.', hai()),
      s('Perkataan pinjaman ada ejaan Melayu yang betul. Baca satu demi satu.', padan([['❌ kwaliti', '✅ kualiti'], ['❌ technologi', '✅ teknologi'], ['❌ univercity', '✅ universiti']])),
      s('Jangan tertinggal huruf!', beza('persekitran', 'persekit<b>a</b>ran 🌳')),
      s('Ingat: <b>di</b> dan kata kerja ditulis rapat. <b>Di</b> dan tempat ditulis jarak.', padan([['rapat', 'dibaca, dihantar'], ['jarak', 'di kantin, di bawah']])),
      jom('Ejaan manakah yang betul?', ['khidmat', 'kidmat', 'khitmad'], 0)],
    5: [s('Hai! Hari ini kita jadi <b>penyunting</b>. Cari kesalahan, kemudian betulkan!', hai()),
      s('Perkataan pinjaman: ikut ejaan Melayu.', padan([['❌ creatif', '✅ kreatif'], ['❌ system', '✅ sistem'], ['❌ activiti', '✅ aktiviti']])),
      s('Baca perlahan-lahan. Semua suku kata mesti ada.', beza('anugerh', 'anuge<b>rah</b> 🏆')),
      s('Kata ganda ditulis penuh dengan tanda sempang.', beza('bersunguh2', 'bersun<b>gg</b>uh-sun<b>gg</b>uh')),
      jom('Ucapan manakah yang dieja dengan betul? 🎉', ['tahnia', 'tahniyah', 'tahniah'], 2)],
    6: [s('Hai! Semak ejaan sebelum menghantar karangan. Itu rahsia Snowy!', hai()),
      s('Semak <b>di</b> dahulu. Kata kerja rapat, tempat jarak.', padan([['rapat', 'dianugerahkan, ditangkap'], ['jarak', 'di hadapan, di universiti']])),
      s('Semak <b>gabungan huruf</b>: sy, kh, ng dan ny.', kata(['👥|mesyuarat', '🤝|khidmat', '🏢|syarikat', '🙏|bersungguh-sungguh'])),
      s('Semak perkataan pinjaman juga.', beza('technologi', '<b>tek</b>nologi 💻')),
      jom('Ayat manakah yang ejaannya betul?', ['Dia di beri anugerah.', 'Dia diberi anugerah.', 'Dia diberi anugerh.'], 1)],
  });

  // ---------- Kata nama ----------
  const nama = (contoh, jawab) => [s('Hai! <b>Kata nama</b> menamakan orang, haiwan, tumbuhan, benda dan tempat.', kata(['👩‍🏫|guru', '🐘|gajah', '🌻|bunga', '🏫|sekolah'])),
    s('<b>Kata nama am</b> ditulis dengan huruf kecil. <b>Kata nama khas</b> bermula dengan huruf <b>BESAR</b>.', padan(contoh)),
    s('Nama bahasa ialah kata nama khas.', beza('Saya belajar bahasa melayu.', 'Saya belajar <b>B</b>ahasa <b>M</b>elayu.')),
    s('Tanya diri sendiri: <b>Adakah ini nama yang tertentu?</b> Jika ya, guna huruf besar.', besar('bulan ➜ <b>O</b>gos')), jawab];
  pel('nama', { 2: nama([['bandar', 'Kuala Lumpur'], ['sungai', 'Sungai Rajang'], ['gunung', 'Gunung Kinabalu']], jom('Yang manakah ditulis dengan betul?', ['sungai Pahang', 'Sungai pahang', 'Sungai Pahang'], 2)),
    3: nama([['pulau', 'Pulau Langkawi'], ['gunung', 'Gunung Ledang'], ['bandar', 'Johor Bahru']], jom('Ayat manakah yang betul?', ['Kami pergi ke Pulau Tioman.', 'Kami pergi ke pulau tioman.', 'kami pergi ke Pulau Tioman.'], 0)) });

  // ---------- Kata ganti nama ----------
  pel('ganti', {
    2: [s('Hai! <b>Kata ganti nama</b> menggantikan nama supaya nama itu tidak diulang.', hai()),
      s('<b>Kita</b>: orang yang mendengar ikut sekali. <b>Kami</b>: orang yang mendengar tidak termasuk.', padan([['kita', 'Kawan-kawan, mari <b>kita</b> bermain.'], ['kami', 'Cikgu, <b>kami</b> sudah siap.']])),
      s('Untuk orang yang dihormati, guna <b>beliau</b>. Untuk raja, sultan atau nabi, guna <b>baginda</b>.', padan([['beliau', '👨‍🏫 guru besar'], ['baginda', '👑 sultan']])),
      s('<b>Anda</b> digunakan dalam iklan, borang dan pengumuman.', besar('📢 <b>Anda</b> dijemput hadir!')),
      jom('Encik Rahman ialah guru besar kami. ___ sangat ramah.', ['Beliau', 'Baginda', 'Mereka'], 0)],
    3: [s('Hai! Hari ini Snowy masuk istana! 👑 Jom belajar kata ganti nama istana.', hai()),
      s('Raja menyebut dirinya <b>beta</b>. Rakyat memanggil raja <b>tuanku</b>. Rakyat menyebut dirinya <b>patik</b>.', padan([['beta', '👑 raja, diri sendiri'], ['tuanku', '🙇 panggilan kepada raja'], ['patik', '🙇 rakyat, diri sendiri']])),
      s('<b>Beliau</b> untuk orang yang dihormati. <b>Baginda</b> untuk raja, sultan atau nabi.', padan([['beliau', 'guru besar'], ['baginda', 'sultan']])),
      s('Untuk kawan, guna <b>saya</b> atau <b>aku</b>. Untuk guru, guna <b>saya</b>.', besar('Cikgu, <b>saya</b> sudah siap. 🙋')),
      jom('Sultan berangkat ke masjid. ___ disambut oleh rakyat.', ['Beliau', 'Mereka', 'Baginda'], 2)],
    4: [s('Hai! Pilih kata ganti nama ikut <b>siapa</b> yang kita sebut.', hai()),
      s('Diri sendiri: <b>saya</b>, <b>aku</b>, <b>kami</b>, <b>kita</b>. Orang lain: <b>dia</b>, <b>beliau</b>, <b>baginda</b>, <b>mereka</b>.', padan([['kami', 'pendengar tidak termasuk'], ['kita', 'pendengar termasuk']])),
      s('Untuk benda yang dekat, guna <b>ini</b>. Untuk benda yang jauh, guna <b>itu</b>.', padan([['ini', '📕 yang dekat'], ['itu', '⛰️ yang jauh']])),
      s('Bahasa istana ada perkataannya sendiri.', kata(['👑|beta', '🙇|patik', '🙏|tuanku'])),
      jom('"Ampun, ___. Patik mohon pulang." 👑', ['Beta', 'Tuanku', 'Beliau'], 1)],
    5: [s('Hai! Kata ganti nama menjadikan karangan kita lebih <b>kemas</b>.', hai()),
      s('Jangan ulang nama. Ganti dengan kata ganti nama.', beza('Aina rajin. <b>Aina</b> suka membaca.', 'Aina rajin. <b>Dia</b> suka membaca.')),
      s('Ramai orang? Guna <b>mereka</b>. Orang yang dihormati? Guna <b>beliau</b>.', padan([['mereka', 'Aina dan Mei Ling'], ['beliau', 'Puan Guru Besar']])),
      s('Dalam ayat pasif, <b>saya</b>, <b>kami</b> dan <b>kita</b> tidak menggunakan <b>oleh</b>.', beza('Buku itu dibaca oleh saya.', 'Buku itu <b>saya baca</b>.')),
      jom('Dato\' Menteri tiba pada pukul lapan. ___ merasmikan sukan sekolah.', ['Baginda', 'Beta', 'Beliau'], 2)],
    6: [s('Hai! Jom ulang kaji <b>kata ganti nama</b> untuk ujian.', hai()),
      s('Tanya dahulu: siapa yang <b>bercakap</b>, siapa yang <b>mendengar</b>, siapa yang <b>dibicarakan</b>?', padan([['bercakap', 'saya, kami, beta, patik'], ['mendengar', 'awak, kamu, anda, tuanku'], ['dibicarakan', 'dia, beliau, baginda, mereka']])),
      s('<b>Anda</b> sesuai untuk iklan dan pengumuman kepada orang ramai.', besar('📢 Daftarkan diri <b>anda</b> sekarang!')),
      s('<b>Kita</b> dan <b>kami</b> selalu tertukar. Kita termasuk pendengar.', padan([['kita', 'Mari <b>kita</b> jaga sungai ini.'], ['kami', 'Datanglah ke rumah <b>kami</b>.']])),
      jom('Rakyat berkata kepada raja: "Ampun Tuanku, ___ datang mengadap."', ['patik', 'beta', 'beliau'], 0)],
  });

  // ---------- Penjodoh bilangan ----------
  pel('penjodoh', {
    2: [s('Hai! <b>Penjodoh bilangan</b> duduk di antara nombor dengan nama benda.', besar('🐱🐱 dua <b>ekor</b> kucing')),
      s('<b>Keping</b> untuk benda leper. <b>Pucuk</b> untuk surat.', kata(['🖼️|sekeping gambar', '🍪|sekeping biskut', '✉️|sepucuk surat'])),
      s('<b>Kuntum</b> untuk bunga. <b>Pasang</b> untuk benda yang ada pasangannya.', kata(['🌹|sekuntum mawar', '👟|sepasang kasut', '🧦|sepasang stoking'])),
      s('Untuk satu benda, tulis <b>se</b> dan rapatkan.', beza('se ekor ayam', '<b>seekor</b> ayam 🐔')),
      jom('tiga ___ mawar 🌹🌹🌹', ['pucuk', 'kuntum', 'keping'], 1)],
    3: [s('Hai! Tahun ini ada <b>penjodoh bilangan</b> baharu. Jom!', hai()),
      s('<b>Bilah</b> untuk benda tajam. <b>Bentuk</b> untuk cincin.', kata(['🔪|sebilah pisau', '💍|sebentuk cincin'])),
      s('<b>Utas</b> untuk tali dan rantai. <b>Kaki</b> untuk payung.', kata(['📿|seutas rantai', '☂️|sekaki payung'])),
      s('Meriam pun <b>pucuk</b>, sama seperti surat!', kata(['✉️|sepucuk surat', '💥|sepucuk meriam'])),
      jom('dua ___ payung ☂️☂️', ['batang', 'kaki', 'bilah'], 1)],
    4: [s('Hai! Sekarang kita belajar penjodoh bilangan yang <b>istimewa</b>.', hai()),
      s('<b>Rangkap</b> untuk pantun. <b>Patah</b> untuk perkataan. <b>Ulas</b> untuk isi buah.', kata(['📜|serangkap pantun', '💬|sepatah perkataan', '🍊|seulas limau'])),
      s('<b>Gulung</b> untuk tikar. <b>Ikat</b> untuk sayur.', kata(['|segulung tikar', '🥬|seikat bayam'])),
      s('Untuk <b>kumpulan</b>, ada perkataannya sendiri.', kata(['🐘|sekawan gajah', '🍌|sesikat pisang', '🥥|setandan kelapa'])),
      jom('tiga ___ pantun 📜', ['rangkap', 'patah', 'gulung'], 0)],
    5: [s('Hai! Snowy ada penjodoh bilangan yang jarang didengar.', hai()),
      s('<b>Papan</b> untuk petai. <b>Rumpun</b> untuk buluh dan serai. <b>Das</b> untuk tembakan.', kata(['🫛|sepapan petai', '🎋|serumpun buluh', '💥|sedas tembakan'])),
      s('Untuk kumpulan orang dan benda:', kata(['💂|sepasukan askar', '🔑|segugus kunci', '🎻|sekumpulan pemuzik'])),
      s('Lihat <b>sifat</b> benda itu: panjang, nipis, leper, tajam atau berkumpulan.', padan([['nipis', 'helai'], ['leper', 'keping'], ['tajam', 'bilah']])),
      jom('Ibu membeli dua ___ petai di pasar.', ['tandan', 'rumpun', 'papan'], 2)],
    6: [s('Hai! Jom uji ingatan tentang <b>penjodoh bilangan</b>.', hai()),
      s('Satu benda boleh menggunakan penjodoh yang berbeza, ikut keadaannya.', padan([['sesikat pisang', '🍌 satu sikat'], ['setandan pisang', '🍌🍌 banyak sikat']])),
      s('Kumpulan <b>haiwan</b>, <b>orang</b> dan <b>benda</b>:', kata(['🐘|sekawan gajah', '💂|sepasukan askar', '🔑|segugus kunci'])),
      s('Dalam karangan, semak penjodoh bilangan sebelum menghantar.', beza('sebuah payung', '<b>sekaki</b> payung ☂️')),
      jom('Frasa manakah yang betul?', ['sebuah rantai emas', 'seutas rantai emas', 'sebilah rantai emas'], 1)],
  });

  // ---------- Kata kerja; ayat aktif dan pasif ----------
  pel('kerja', {
    2: [s('Hai! <b>Kata kerja</b> menunjukkan perbuatan. Buat gayanya bersama-sama Snowy!', kata(['🤸|melompat', '✍️|menulis', '🍳|memasak', '🏊|berenang'])),
      s('Tanya: <b>Apakah yang dia buat?</b>', besar('🥛 Adik <b>minum</b> susu di dapur.')),
      s('Uji dengan <b>sedang</b>.', beza('sedang <b>meja</b>', 'sedang <b>makan</b>')),
      s('Di padang kita berlari. Di perpustakaan kita membaca.', padan([['⚽ padang', 'berlari'], ['📚 perpustakaan', 'membaca'], ['🏊 kolam renang', 'berenang']])),
      jom('Apakah yang kita lakukan dengan pensel? ✏️', ['menulis', 'berenang', 'tidur'], 0)],
    3: [s('Hai! Ada dua jenis kata kerja: <b>transitif</b> dan <b>tak transitif</b>.', hai()),
      s('<b>Transitif</b> memerlukan objek. Ibu memasak apa? Nasi!', besar('🍚 Ibu <b>memasak</b> nasi.')),
      s('<b>Tak transitif</b> sudah lengkap tanpa objek.', besar('👶 Bayi itu <b>tidur</b>.')),
      s('Cara menguji: selepas kata kerja, tanya <b>apa?</b> atau <b>siapa?</b>', padan([['ada jawapan', 'transitif'], ['tiada jawapan', 'tak transitif']])),
      jom('"Burung itu terbang." 🐦 Apakah jenis kata kerjanya?', ['transitif', 'tak transitif'], 1)],
  });
  const pasif = (awal, soal) => [awal, s('<b>Ayat aktif</b> bermula dengan <b>pelaku</b>. <b>Ayat pasif</b> bermula dengan <b>objek</b>.', padan([['aktif', 'Ibu <b>memasak</b> nasi. 🍚'], ['pasif', 'Nasi <b>dimasak oleh</b> ibu.']])),
    s('Cara menukar: objek pergi ke hadapan. Awalan <b>me</b> menjadi <b>di</b>. Tambah <b>oleh</b>.', padan([['aktif', 'Kakak membasuh baju.'], ['pasif', 'Baju <b>dibasuh oleh</b> kakak.']])),
    s('Hati-hati dengan <b>saya</b>, <b>kami</b>, <b>kita</b>, <b>awak</b> dan <b>kamu</b>! Jangan guna di dan oleh.', beza('Buku itu dibaca oleh saya.', 'Buku itu <b>saya baca</b>.')), ...soal];
  pel('aktif', {
    4: pasif(s('Hai! Satu cerita boleh ditulis dengan dua cara: <b>aktif</b> dan <b>pasif</b>.', hai()), [jom('Tukarkan kepada ayat pasif: "Polis menangkap pencuri itu."', ['Pencuri itu ditangkap oleh polis.', 'Pencuri itu menangkap polis.', 'Polis ditangkap oleh pencuri itu.'], 0)]),
    5: pasif(s('Hai! Jom tukar ayat <b>aktif</b> kepada <b>pasif</b>, dan sebaliknya.', hai()), [jom('Tukarkan kepada ayat aktif: "Sampah dikutip oleh murid-murid."', ['Sampah mengutip murid-murid.', 'Murid-murid mengutip sampah.', 'Murid-murid dikutip sampah.'], 1)]),
    6: pasif(s('Hai! Ulang kaji ayat <b>aktif</b> dan <b>pasif</b> bersama-sama Snowy.', hai()), [s('Ayat tanpa objek tidak boleh dipasifkan. Adik tidur: tiada objek!', besar('😴 Adik tidur.')), jom('Ayat pasif manakah yang betul?', ['Surat itu dihantar oleh kami.', 'Surat itu telah kami hantar.', 'Surat itu kami dihantar.'], 1)]),
  });

  // ---------- Kata adjektif ----------
  const banding = s('Membandingkan: <b>lebih</b> dan <b>daripada</b> untuk dua benda. <b>Paling</b> untuk yang teratas.', padan([['sama', 'Ali <b>setinggi</b> Abu.'], ['lebih', 'Ali <b>lebih tinggi daripada</b> Abu.'], ['paling', 'Ali <b>paling tinggi</b> dalam kelas.']]));
  pel('adjektif', {
    2: [s('Hai! <b>Kata adjektif</b> menerangkan sifat atau keadaan.', kata(['🍋|masam', '🧊|sejuk', '😢|sedih', '⚪|bulat'])),
      s('Lawan kata: maksudnya <b>bertentangan</b>.', padan([['terang', 'gelap'], ['berat', 'ringan'], ['basah', 'kering'], ['berani', 'takut']])),
      s('Kata seerti: maksudnya <b>hampir sama</b>.', padan([['pandai', 'bijak'], ['cepat', 'pantas'], ['wangi', 'harum']])), banding,
      jom('Apakah lawan bagi "<b>mahal</b>"? 💰', ['murah', 'besar', 'berat'], 0)],
    3: [s('Hai! Kata adjektif boleh menerangkan warna, ukuran, bentuk, perasaan dan rasa.', kata(['🟣|ungu', '📏|panjang', '😨|takut', '🍯|manis'])),
      s('Jom baca lawan kata yang baharu.', padan([['tajam', 'tumpul'], ['menang', 'kalah'], ['pemurah', 'kedekut'], ['tenang', 'gelisah']])),
      s('Kata seerti menjadikan ayat lebih menarik.', padan([['sedih', 'pilu'], ['letih', 'penat'], ['kemas', 'rapi']])), banding,
      jom('Ayat manakah yang betul?', ['Rumah itu paling besar sekali.', 'Ali lebih tinggi dari Abu.', 'Ali lebih tinggi daripada Abu.'], 2)],
    4: [s('Hai! Kata adjektif juga menerangkan <b>waktu</b> dan <b>cara</b>.', padan([['waktu', 'lama, lampau, lewat'], ['cara', 'cepat, lambat, deras']])),
      s('Lawan kata yang lebih mencabar:', padan([['maju', 'mundur'], ['setia', 'khianat'], ['purba', 'moden'], ['pasang', 'surut']])),
      s('Kata seerti untuk karangan:', padan([['murah hati', 'dermawan'], ['terkenal', 'masyhur'], ['teliti', 'cermat']])),
      s('Jangan guna dua kata penguat serentak.', beza('paling cantik sekali', '<b>paling</b> cantik 🌷')),
      jom('Apakah kata seerti bagi "<b>teliti</b>"?', ['cuai', 'cermat', 'pantas'], 1)],
    5: [s('Hai! Pilih kata adjektif yang <b>tepat</b> supaya pembaca dapat membayangkannya.', hai()),
      s('Air boleh mengalir <b>deras</b>. Kereta bergerak <b>laju</b>.', padan([['sungai', 'deras 🌊'], ['kereta', 'laju 🚗'], ['suara', 'merdu 🎤']])),
      s('Lawan kata dan kata seerti:', padan([['sementara', 'lawannya kekal'], ['musuh', 'seertinya seteru'], ['hebat', 'seertinya ulung']])), banding,
      jom('Suara penyanyi itu sangat ___. 🎤', ['harum', 'merdu', 'deras'], 1)],
    6: [s('Hai! Jom ulang kaji <b>lawan kata</b> dan <b>kata seerti</b>.', hai()),
      s('Lawan kata peringkat tinggi:', padan([['optimis', 'pesimis'], ['maksimum', 'minimum'], ['eksport', 'import']])),
      s('Lawan kata tentang sikap:', padan([['pemurah', 'kedekut'], ['sombong', 'rendah hati'], ['tenang', 'gelisah']])), banding,
      jom('Negara kita menjual barang ke luar negara. Itu <b>eksport</b>. Apakah lawannya?', ['import', 'maksimum', 'untung'], 0)],
  });

  // ---------- Kata tugas ----------
  pel('tugas', {
    2: [s('Hai! <b>Kata tugas</b> menyambung dan melengkapkan ayat.', hai()),
      s('<b>Supaya</b> untuk tujuan. <b>Sambil</b> untuk dua perbuatan serentak.', padan([['supaya', 'Rajinlah belajar <b>supaya</b> berjaya.'], ['sambil', 'Ayah minum <b>sambil</b> membaca. ☕']])),
      s('<b>Dari</b> untuk tempat dan waktu. <b>Daripada</b> untuk orang dan bahan.', padan([['dari', '<b>dari</b> Ipoh'], ['daripada', 'surat <b>daripada</b> nenek ✉️']])),
      s('<b>Ke</b> untuk tempat. <b>Kepada</b> untuk orang.', beza('Dia memberi bunga <b>ke</b> ibu.', 'Dia memberi bunga <b>kepada</b> ibu. 💐')),
      jom('Saya menerima hadiah ___ datuk. 🎁', ['dari', 'daripada', 'ke'], 1)],
    3: [s('Hai! Tahun ini kata tugas kita lebih <b>hebat</b>.', hai()),
      s('<b>Walaupun</b>: berlawanan dengan jangkaan. <b>Jika</b>: ada syarat.', padan([['walaupun', 'Dia pergi <b>walaupun</b> hujan. 🌧️'], ['jika', '<b>Jika</b> hujan, kita tunggu di sini.']])),
      s('<b>Bukan</b> untuk nama. <b>Tidak</b> untuk perbuatan dan sifat.', padan([['bukan', 'Dia <b>bukan</b> doktor.'], ['tidak', 'Dia <b>tidak</b> datang.']])),
      s('<b>Ialah</b> bersama nama. <b>Adalah</b> bersama sifat atau kata sendi.', padan([['ialah', 'Kuala Lumpur <b>ialah</b> ibu negara Malaysia.'], ['adalah', 'Hadiah ini <b>adalah</b> untuk ibu.']])),
      jom('Dia ___ pandai menyanyi. 🎤', ['bukan', 'tidak', 'ialah'], 1)],
    4: [s('Hai! Kata kecil boleh mengubah maksud ayat. Pilih dengan <b>teliti</b>.', hai()),
      s('<b>Oleh</b> untuk pelaku dalam ayat pasif. <b>Terhadap</b> untuk sasaran.', padan([['oleh', 'ditulis <b>oleh</b> Ali'], ['terhadap', 'sayang <b>terhadap</b> ibu bapa 💕']])),
      s('<b>Manakala</b> membandingkan dua perkara.', besar('Kakak memasak <b>manakala</b> abang menyapu. 🍳🧹')),
      s('<b>Daripada</b> untuk orang, asal bahan dan perbandingan.', padan([['orang', 'daripada nenek'], ['bahan', 'daripada kayu 🪵'], ['banding', 'lebih tinggi daripada Abu']])),
      jom('Kasut itu dibuat ___ kulit. 👞', ['dari', 'daripada', 'kepada'], 1)],
    5: [s('Hai! Kata tugas yang betul menjadikan karangan <b>lancar</b>.', hai()),
      s('Pilih kata hubung ikut hubungan dua ayat itu.', padan([['sebab', 'kerana'], ['tujuan', 'supaya, agar'], ['syarat', 'jika, kalau'], ['berlawanan', 'tetapi, walaupun']])),
      s('Contoh yang menarik:', besar('Dia tetap berlari <b>walaupun</b> kakinya sakit. 🏃')),
      s('<b>Pada</b> untuk waktu. <b>Di</b> untuk tempat.', beza('<b>di</b> hari Isnin', '<b>pada</b> hari Isnin 📅')),
      jom('Kita mesti menjaga sungai ___ airnya kekal bersih.', ['supaya', 'walaupun', 'manakala'], 0)],
    6: [s('Hai! Jom ulang kaji kata tugas yang selalu <b>tertukar</b>.', hai()),
      s('<b>Dari</b> atau <b>daripada</b>?', padan([['dari', 'tempat, arah, waktu'], ['daripada', 'orang, bahan, perbandingan']])),
      s('<b>Ke</b> atau <b>kepada</b>?', padan([['ke', 'tempat atau arah'], ['kepada', 'orang yang menerima']])),
      s('<b>Bukan</b> atau <b>tidak</b>?', padan([['bukan', 'kata nama dan kata sendi'], ['tidak', 'kata kerja dan kata adjektif']])),
      jom('Ini ___ beg saya. Beg saya berwarna merah. 🎒', ['tidak', 'bukan', 'adalah'], 1)],
  });
  const tugas2 = (soal, x) => [s('Hai! Jom kenal kata <b>pemeri</b>, <b>penguat</b>, <b>bantu</b> dan <b>nafi</b>.', hai()),
    s('<b>Ialah</b> diikuti nama. <b>Adalah</b> diikuti sifat atau kata sendi seperti untuk dan daripada.', padan([['ialah', 'Bapa saya <b>ialah</b> seorang guru. 👨‍🏫'], ['adalah', 'Hadiah ini <b>adalah</b> untuk ibu. 🎁']])),
    s('<b>Kata bantu</b> memberitahu waktu.', padan([['lepas', 'telah, sudah, pernah'], ['kini', 'sedang, masih'], ['akan datang', 'akan, belum']])),
    s('<b>Kata penguat</b> menguatkan sifat. Guna satu sahaja!', beza(...x)), soal];
  pel('tugas2', {
    4: tugas2(jom('Harimau ___ haiwan pemangsa. 🐅', ['adalah', 'ialah', 'sangat'], 1), ['Bunga itu <b>paling</b> cantik <b>sekali</b>.', 'Bunga itu cantik <b>sekali</b>. 🌷']),
    5: tugas2(jom('Sumbangan itu ___ untuk mangsa banjir.', ['ialah', 'adalah', 'terlalu'], 1), ['<b>terlalu</b> panas <b>sangat</b>', '<b>terlalu</b> panas ☀️']),
    6: tugas2(jom('Mereka ___ tiba. Kita tunggu sebentar lagi. ⏳', ['belum', 'telah', 'pernah'], 0), ['Dia <b>ialah sangat</b> rajin.', 'Dia <b>sangat</b> rajin. 💪']),
  });

  // ---------- Imbuhan ----------
  pel('imbuhan', {
    2: [s('Hai! <b>Imbuhan</b> ditambah pada kata dasar. Jadi perkataan baharu!', besar('main ➜ <b>ber</b>main ⚽')),
      s('<b>Awalan</b> di hadapan. <b>Akhiran</b> di belakang.', padan([['awalan', '<b>ber</b>lari, <b>ter</b>jatuh'], ['akhiran', 'makan<b>an</b>, minum<b>an</b>']])),
      s('Awalan <b>me</b> berubah ikut huruf pertama.', padan([['lukis', '<b>me</b>lukis'], ['baca', '<b>mem</b>baca'], ['cari', '<b>men</b>cari'], ['ambil', '<b>meng</b>ambil']])),
      s('Huruf s gugur, jadi <b>meny</b>.', beza('mensapu', '<b>meny</b>apu 🧹')),
      jom('Adik suka ___ sejuk. 🥤', ['minum', 'minuman', 'meminum'], 1)],
    3: [s('Hai! Tahun ini kita belajar <b>apitan</b>: imbuhan di hadapan dan di belakang.', besar('bersih ➜ <b>ke</b>bersih<b>an</b> ✨')),
      s('Huruf <b>p</b>, <b>t</b>, <b>k</b> dan <b>s</b> gugur selepas awalan me.', padan([['pukul', '<b>mem</b>ukul'], ['tulis', '<b>men</b>ulis'], ['kira', '<b>meng</b>ira'], ['sapu', '<b>meny</b>apu']])),
      s('Kata dasar satu suku kata menggunakan <b>menge</b>.', beza('mencat', '<b>menge</b>cat 🎨')),
      s('Awalan <b>pe</b>: orang atau alat.', kata(['🎤|penyanyi', '🧹|penyapu', '💃|penari'])),
      jom('Awalan me + <b>potong</b> menjadi ...', ['mempotong', 'memotong', 'mengpotong'], 1)],
    4: [s('Hai! Akhiran <b>i</b> dan <b>kan</b> hampir sama, tetapi maksudnya berbeza.', hai()),
      s('<b>i</b> diikuti tempat atau orang. <b>kan</b> menjadikan sesuatu.', padan([['i', 'menduduk<b>i</b> kerusi 🪑'], ['kan', 'menduduk<b>kan</b> adik 👶']])),
      s('<b>Ter</b> boleh bermaksud tidak sengaja atau paling.', padan([['tidak sengaja', '<b>ter</b>jatuh'], ['paling', '<b>ter</b>tinggi 🏔️']])),
      s('Awalan <b>di</b> bersama kata kerja ditulis rapat.', beza('di panggil', '<b>di</b>panggil')),
      jom('Ayah ___ rumah kami supaya lebih selesa. 🏠', ['membesari', 'membesarkan', 'terbesar'], 1)],
    5: [s('Hai! Ada imbuhan yang bersembunyi di <b>tengah</b> perkataan. Namanya <b>sisipan</b>!', hai()),
      s('Sisipan: <b>el</b>, <b>em</b> dan <b>er</b>.', padan([['tunjuk', 't<b>el</b>unjuk ☝️'], ['guruh', 'g<b>em</b>uruh ⛈️'], ['gigi', 'g<b>er</b>igi'], ['suling', 's<b>er</b>uling 🎶']])),
      s('Jadi, kita ada empat jenis imbuhan.', padan([['awalan', 'di hadapan'], ['akhiran', 'di belakang'], ['apitan', 'hadapan dan belakang'], ['sisipan', 'di tengah']])),
      jom('Apakah kata dasar bagi "<b>telunjuk</b>"? ☝️', ['telunjuk', 'tunjuk', 'unjuk'], 1)],
    6: [s('Hai! Jom ulang kaji keempat-empat jenis <b>imbuhan</b>.', hai()),
      s('Lihat tempat imbuhan itu.', padan([['awalan', '<b>men</b>ari 💃'], ['akhiran', 'tulis<b>an</b>'], ['apitan', '<b>per</b>sahabat<b>an</b>'], ['sisipan', 'g<b>em</b>ilang']])),
      s('Makna boleh berubah dengan imbuhan.', padan([['bersih', 'sifat'], ['kebersihan', 'keadaan'], ['pembersihan', 'proses membersihkan']])),
      s('Semak huruf yang gugur: p, t, k dan s.', beza('mentulis', 'men<b>ulis</b> ✍️')),
      jom('Kerja ___ longkang itu mengambil masa dua jam.', ['kebersihan', 'pembersihan', 'bersihan'], 1)],
  });

  // ---------- Kata ganda dan majmuk ----------
  pel('ganda', {
    2: [s('Hai! <b>Kata ganda</b>: perkataan yang diulang. Buku-buku bermaksud banyak buku.', kata(['📚|buku-buku', '🏠|rumah-rumah', '🌸|bunga-bunga'])),
      s('Jangan guna <b>banyak</b> bersama kata ganda.', beza('Banyak buku-buku', '<b>Banyak buku</b> 📚')),
      s('Tulis dengan sempang. Jangan guna nombor 2!', beza('kawan2', 'kawan<b>-</b>kawan')),
      s('<b>Kata majmuk</b>: dua perkataan, satu maksud.', kata(['✈️|kapal terbang', '💧|air mata', '🛣️|jalan raya'])),
      jom('Ketua sekolah rendah dipanggil ... 🏫', ['guru besar', 'guru tinggi', 'guru-guru'], 0)],
    3: [s('Hai! Kata ganda ada <b>tiga</b> jenis.', padan([['penuh', 'murid-murid'], ['separa', 'lelaki, jejari'], ['berentak', 'kuih-muih, sayur-mayur']])),
      s('<b>Berentak</b>: bunyinya berubah. Dengar rentaknya!', kata(['🍰|kuih-muih', '🥬|sayur-mayur', '🍛|lauk-pauk', '⛰️|gunung-ganang'])),
      s('Kata majmuk ada yang <b>dijarakkan</b> dan ada yang <b>dirapatkan</b>.', padan([['jarak', 'kapal terbang, meja tulis'], ['rapat', 'matahari, setiausaha, kakitangan']])),
      s('Untuk menggandakan, ulang perkataan pertama.', beza('guru besar-besar', '<b>guru-guru</b> besar')),
      jom('Apakah jenis kata ganda "<b>kuih-muih</b>"? 🍰', ['penuh', 'separa', 'berentak'], 2)],
    4: [s('Hai! Jom bezakan jenis kata ganda dan kata majmuk.', hai()),
      s('Kata ganda penuh, separa dan berentak:', kata(['👩‍🏫|guru-guru', '🌳|pepohon', '⛰️|bukit-bukau'])),
      s('Kata majmuk <b>mantap</b> dieja rapat.', kata(['☀️|matahari', '🏃|olahraga', '🌍|antarabangsa'])),
      s('Apabila mendapat <b>apitan</b>, kata majmuk dirapatkan.', besar('ambil alih ➜ <b>peng</b>ambilalih<b>an</b>')),
      jom('Ejaan manakah yang betul?', ['tanggungjawab', 'tanggung-jawab', 'tangungjawab'], 0)],
    5: [s('Hai! Ada kata majmuk yang maksudnya <b>kiasan</b>. Jangan tertipu!', hai()),
      s('Contoh kata majmuk kiasan:', padan([['kaki ayam', 'tidak memakai kasut 🦶'], ['makan angin', 'bersiar-siar 🚗'], ['anak emas', 'orang yang disayangi 💛']])),
      s('Kata ganda berentak menjadikan karangan lebih indah.', kata(['🍛|lauk-pauk', '🥬|sayur-mayur', '⛰️|gunung-ganang'])),
      s('Ingat, dua petunjuk banyak tidak boleh bersama-sama.', beza('semua murid-murid', '<b>semua murid</b>')),
      jom('Pada cuti sekolah, kami pergi ___ ke Melaka. 🚗', ['makan angin', 'kaki ayam', 'anak emas'], 0)],
    6: [s('Hai! Ulang kaji <b>kata ganda</b> dan <b>kata majmuk</b>.', hai()),
      s('Kenali jenisnya.', padan([['penuh', 'rumah-rumah'], ['separa', 'dedaun, bebola'], ['berentak', 'cerai-berai, bukit-bukau']])),
      s('Kata majmuk: dijarakkan, dirapatkan atau kiasan.', padan([['jarak', 'papan hitam'], ['rapat', 'jawatankuasa'], ['kiasan', 'ringan tulang']])),
      jom('Bentuk jamak yang betul bagi "guru besar" ialah ...', ['guru besar-besar', 'guru-guru besar', 'banyak guru-guru besar'], 1)],
  });

  // ---------- Ayat ----------
  pel('ayat', {
    2: [s('Hai! Ayat bermula dengan <b>huruf besar</b> dan berakhir dengan <b>tanda baca</b>.', beza('di manakah awak tinggal.', '<b>D</b>i manakah awak tinggal<b>?</b>')),
      s('Ayat ada <b>subjek</b> dan <b>predikat</b>.', padan([['Rumah batu itu', 'sangat besar. 🏠'], ['Murid rajin itu', 'membaca buku. 📖']])),
      s('<b>Ayat tunggal</b>: satu cerita. <b>Ayat majmuk</b>: dua cerita digabungkan.', padan([['tunggal', 'Ali membaca buku.'], ['majmuk', 'Ali membaca buku <b>dan</b> Abu melukis.']])),
      s('Susun ayat dengan bertanya: siapa, buat apa, di mana?', besar('Ali + bermain bola + di padang')),
      jom('Apakah <b>subjek</b> dalam "Kucing itu tidur."? 🐱', ['tidur', 'Kucing itu', 'itu tidur'], 1)],
    3: [s('Hai! Jom bina ayat yang <b>lengkap</b> dan <b>betul</b>.', hai()),
      s('Empat jenis ayat:', padan([['penyata', 'Adik saya berumur lima tahun.'], ['tanya', 'Siapakah nama awak?'], ['perintah', 'Tutup pintu itu.'], ['seruan', 'Wah, indahnya!']])),
      s('Gabungkan dua ayat tunggal dengan kata hubung.', padan([['ayat 1', 'Ali membaca.'], ['ayat 2', 'Abu melukis.'], ['majmuk', 'Ali membaca <b>dan</b> Abu melukis.']])),
      s('Jangan lupa huruf besar pada nama orang.', beza('Saya dan siti pulang.', 'Saya dan <b>S</b>iti pulang.')),
      jom('"Tolong tutup pintu itu." Apakah jenis ayat ini? 🚪', ['ayat tanya', 'ayat seruan', 'ayat perintah'], 2)],
    4: [s('Hai! Hari ini kita terbalikkan ayat. Namanya <b>ayat songsang</b>! 🙃', hai()),
      s('Ayat biasa bermula dengan subjek. Ayat songsang bermula dengan <b>predikat</b>.', padan([['biasa', 'Adik saya rajin membaca.'], ['songsang', '<b>Rajin membaca</b> adik saya.']])),
      s('Kita guna ayat songsang untuk memberi <b>penekanan</b>.', besar('🎤 <b>Merdu sekali</b> suara penyanyi itu!')),
      s('Dua ayat boleh dicantumkan dengan kata hubung.', padan([['asal', 'Dia letih. Dia terus bekerja.'], ['cantum', 'Dia letih <b>tetapi</b> terus bekerja.']])),
      jom('Ayat songsang bagi "Pemandangan itu sungguh indah." ialah ... 🏞️', ['Pemandangan sungguh itu indah.', 'Sungguh indah pemandangan itu.', 'Itu pemandangan sungguh indah.'], 1)],
    5: [s('Hai! Ayat majmuk ada dua jenis: <b>gabungan</b> dan <b>pancangan</b>.', hai()),
      s('<b>Gabungan</b>: dua ayat setara disambung dengan dan, atau, tetapi.', besar('Dia kaya <b>tetapi</b> dia tidak sombong.')),
      s('<b>Pancangan</b>: satu ayat masuk ke dalam ayat lain. Selalu guna <b>yang</b>.', padan([['ayat 1', 'Budak itu menangis.'], ['ayat 2', 'Budak itu jatuh.'], ['pancangan', 'Budak <b>yang</b> jatuh itu menangis.']])),
      jom('Kata hubung manakah untuk ayat majmuk <b>gabungan</b>?', ['yang', 'tetapi', 'bahawa'], 1)],
    6: [s('Hai! Jom ulang kaji <b>jenis ayat</b> dan <b>binaan ayat</b>.', hai()),
      s('Susunan biasa dan songsang:', padan([['biasa', 'Hadiah ini untuk ibu.'], ['songsang', '<b>Untuk ibu</b> hadiah ini. 🎁']])),
      s('Ayat majmuk gabungan dan pancangan:', padan([['gabungan', 'Ali membaca <b>dan</b> Abu melukis.'], ['pancangan', 'Budak <b>yang</b> jatuh itu menangis.']])),
      s('Dalam karangan, campurkan ayat pendek dan ayat panjang.', besar('✏️ pendek + panjang = menarik')),
      jom('"Murid yang rajin itu mendapat hadiah." Apakah jenis ayat ini? 🏅', ['ayat tunggal', 'majmuk gabungan', 'majmuk pancangan'], 2)],
  });

  // ---------- Peribahasa ----------
  pel('peri', {
    2: [s('Hai! <b>Peribahasa</b> ialah kata-kata indah. Maksudnya tersembunyi! 🕵️', hai()),
      s('<b>Ringan tulang</b>: rajin bekerja. <b>Berat tulang</b>: malas bekerja.', padan([['ringan tulang', 'rajin 🧹'], ['berat tulang', 'malas 🛋️']])),
      s('<b>Kaki ayam</b> bukan sahaja kaki seekor ayam!', padan([['kaki ayam', 'tidak memakai kasut 🦶'], ['buah tangan', 'hadiah yang dibawa 🎁'], ['cahaya mata', 'anak 👶']])),
      jom('Aiman selalu menolong ibunya tanpa disuruh. Aiman seorang yang ...', ['ringan tulang', 'berat tulang', 'kaki ayam'], 0)],
    3: [s('Hai! Jom teka maksud <b>peribahasa</b>.', hai()),
      s('Peribahasa tentang sikap:', padan([['tangkai jering', 'sangat kedekut'], ['berat mulut', 'pendiam'], ['besar kepala', 'degil']])),
      s('<b>Perumpamaan</b> bermula dengan seperti, bagai, bak atau umpama.', padan([['seperti anjing dengan kucing', 'selalu bergaduh 🐶🐱'], ['bagai aur dengan tebing', 'saling membantu 🤝']])),
      s('Simpan duit sedikit demi sedikit. 🐷💰', besar('Sikit-sikit, lama-lama jadi bukit.')),
      jom('Penduduk kampung saling membantu. Apakah peribahasa yang sesuai?', ['seperti anjing dengan kucing', 'bagai aur dengan tebing', 'tangan kosong'], 1)],
    4: [s('Hai! Peribahasa menjadikan karangan kita <b>indah</b>.', hai()),
      s('Perumpamaan Tahun 4:', padan([['seperti lipas kudung', 'cekap dan pantas'], ['seperti isi dengan kuku', 'sangat rapat'], ['seperti cacing kepanasan', 'gelisah']])),
      s('Bersedia sebelum masalah datang!', besar('☂️ Sediakan payung sebelum hujan.')),
      s('Jika kita berusaha, pasti ada caranya.', besar('💪 Di mana ada kemahuan, di situ ada jalan.')),
      jom('Dia kaya sekarang, tetapi melupakan orang yang pernah menolongnya. Dia seperti ...', ['lipas kudung', 'kacang lupakan kulit', 'isi dengan kuku'], 1)],
    5: [s('Hai! Peribahasa Tahun 5 penuh dengan <b>nasihat</b>.', hai()),
      s('Baca dan fikirkan maksudnya.', padan([['katak di bawah tempurung', 'cetek pengetahuan 🐸'], ['mencurah air ke daun keladi', 'nasihat yang sia-sia 💧'], ['ada udang di sebalik batu', 'ada maksud tersembunyi 🦐']])),
      s('Susah dan senang kita bersama-sama.', besar('🤝 Berat sama dipikul, ringan sama dijinjing.')),
      s('Didik anak sejak kecil.', besar('🎋 Melentur buluh biarlah dari rebungnya.')),
      jom('Dia menjaga anaknya dengan penuh kasih sayang. Peribahasanya: bagai ...', ['menatang minyak yang penuh', 'mencurah air ke daun keladi', 'katak di bawah tempurung'], 0)],
    6: [s('Hai! Jom kenal <b>peribahasa Tahun 6</b>. Nasihatnya mendalam.', hai()),
      s('Tidak akan berjaya tanpa usaha.', besar('Kalau tidak dipecahkan ruyung, manakan dapat sagunya.')),
      s('Buat kerja yang sukar dengan sabar sehingga berjaya.', besar('🔥 Genggam bara api biar sampai jadi arang.')),
      s('Pandai menyesuaikan diri di tempat baharu.', besar('🐐 Masuk kandang kambing mengembek, masuk kandang kerbau menguak. 🐃')),
      jom('Ali mahukan kerja baharu. Kerja baharu tidak dapat, kerja lama pula hilang. Apakah peribahasanya?', ['Yang dikejar tidak dapat, yang dikendong berciciran.', 'Hujan emas di negeri orang, hujan batu di negeri sendiri.', 'Genggam bara api biar sampai jadi arang.'], 0)],
  });

  // ---------- Pemahaman ----------
  const cari = s('Lihat <b>kata tanya</b> dalam soalan. Ia memberitahu apa yang perlu dicari.', padan([['Siapakah', 'nama orang 🧒'], ['Di manakah', 'tempat 🏠'], ['Bilakah', 'waktu ⏰'], ['Mengapakah', 'sebab 💭']]));
  pel('faham', {
    2: [s('Hai! Baca dan <b>faham</b> cerita bersama-sama Snowy.', hai()), s('Dengar cerita ini.', besar('🌱 Datuk mempunyai sebuah kebun di belakang rumah. Datuk menanam cili, bayam dan tomato.')), cari,
      s('Cari ayat dalam cerita yang menjawab soalan itu.', besar('❓ ➜ 📖 ➜ 🔎 ➜ ✍️')), jom('Datuk mempunyai sebuah kebun di belakang rumah. Di manakah kebun datuk?', ['di tepi sungai', 'di belakang rumah', 'di sekolah'], 1)],
    3: [s('Hai! Jom jadi <b>detektif cerita</b>. 🔎', hai()), cari,
      s('Tidak faham satu perkataan? Baca ayat <b>sebelum</b> dan <b>selepasnya</b>.', besar('⬅️ perkataan ➡️')),
      s('Dengar petikan ini.', besar('🧹 Pada hari Sabtu, penduduk Taman Harmoni mengadakan gotong-royong. Seramai lapan puluh orang menyertainya.')),
      jom('Berapakah penduduk yang menyertai gotong-royong itu?', ['lapan orang', 'lapan belas orang', 'lapan puluh orang'], 2)],
    4: [s('Hai! Ada jawapan yang <b>ditulis</b>, ada jawapan yang perlu <b>difikirkan</b>.', hai()),
      s('<b>Tersurat</b>: ditulis terus. <b>Tersirat</b>: kita fikirkan daripada petunjuk.', padan([['tersurat', '👀 cari dalam petikan'], ['tersirat', '🧠 fikir daripada petunjuk']])),
      s('Dengar petikan ini.', besar('♻️ Tong biru untuk kertas, tong coklat untuk kaca, dan tong jingga untuk tin aluminium dan plastik.')), cari,
      jom('Botol kaca dimasukkan ke dalam tong ... 🍾', ['biru', 'coklat', 'jingga'], 1)],
    5: [s('Hai! Teks yang panjang? Jangan takut. Kita baca <b>sedikit demi sedikit</b>.', hai()),
      s('Setiap perenggan ada <b>satu isi penting</b>. Cari dan garis.', besar('📄 1 perenggan = 1 isi 🖍️')),
      s('Dengar petikan ini.', besar('📱 Murid yang terlalu lama melayari media sosial sering mengabaikan pelajaran dan kurang tidur.')),
      s('Soalan <b>pada pendapat kamu</b>: beri pendapat, kemudian beri <b>sebab</b>.', besar('💬 pendapat + 💭 sebab')),
      jom('Apakah akibat terlalu lama melayari media sosial?', ['pandai memasak', 'kurang tidur', 'rajin bersukan'], 1)],
    6: [s('Hai! Jom berlatih memahami teks <b>maklumat</b>.', hai()),
      s('Dengar petikan ini.', besar('☀️ Panel suria menukarkan cahaya matahari kepada tenaga elektrik. Malaysia sesuai kerana menerima cahaya matahari sepanjang tahun.')),
      s('Perkataan <b>kerana</b> menunjukkan <b>sebab</b>. Perkataan <b>manakala</b> menunjukkan perbandingan.', padan([['kerana', 'sebab'], ['manakala', 'perbandingan'], ['oleh itu', 'akibat']])),
      s('Bezakan <b>tersurat</b> dengan <b>tersirat</b>.', padan([['tersurat', 'ditulis dalam teks'], ['tersirat', 'fikir daripada petunjuk']])),
      jom('Mengapakah Malaysia sesuai menggunakan tenaga suria? ☀️', ['Hujan turun setiap hari.', 'Malaysia ada banyak gunung.', 'Matahari bersinar sepanjang tahun.'], 2)],
  });

  // ---------- Penulisan ----------
  pel('tulis', {
    4: [s('Hai! Karangan ibarat <b>burger</b>! 🍔 Ada tiga bahagian.', padan([['🍞 atas', 'pendahuluan'], ['🥩 tengah', 'isi'], ['🍞 bawah', 'penutup']])),
      s('Satu <b>perenggan</b> untuk satu isi. Tambah huraian dan contoh.', besar('isi + huraian + contoh')),
      s('Jadikan ayat lebih menarik.', padan([['biasa', 'Kami pergi ke pantai.'], ['menarik', 'Pada pagi yang nyaman, kami sekeluarga pergi ke pantai yang indah. 🏖️']])),
      s('Semak lima perkara sebelum menghantar.', kata(['🔠|huruf besar', '❗|tanda baca', '✏️|ejaan', '🧩|imbuhan', '🔢|penjodoh bilangan'])),
      jom('Bahagian manakah yang memperkenalkan tajuk?', ['pendahuluan', 'isi', 'penutup'], 0)],
    5: [s('Hai! <b>Penanda wacana</b> ialah jambatan antara ayat. 🌉', hai()),
      s('Pilih penanda wacana ikut kegunaannya.', padan([['menambah', 'Selain itu, Di samping itu'], ['bertentangan', 'Walau bagaimanapun, Sebaliknya'], ['akibat', 'Oleh sebab itu, Akibatnya'], ['merumus', 'Kesimpulannya']])),
      s('Karangan ulasan: beri <b>pandangan</b>, <b>sebab</b> dan <b>contoh</b>.', besar('💬 + 💭 + 📌')),
      jom('Hujan turun dengan lebat. ___, perlawanan bola ditangguhkan. ⚽🌧️', ['Selain itu', 'Oleh sebab itu', 'Kesimpulannya'], 1)],
    6: [s('Hai! Jom tulis karangan yang <b>matang</b>.', hai()),
      s('Mulakan dengan <b>rangka</b>. Kemudian barulah menulis.', padan([['1', 'pendahuluan'], ['2', 'isi, huraian, contoh'], ['3', 'penutup dan harapan']])),
      s('Hubungkan perenggan dengan <b>penanda wacana</b>.', kata(['➕|Selain itu', '↩️|Sebaliknya', '➡️|Akibatnya', '🏁|Kesimpulannya'])),
      s('Masukkan satu <b>peribahasa</b> yang sesuai.', besar('🤝 bagai aur dengan tebing')),
      jom('Penanda wacana manakah sesuai untuk <b>penutup</b>?', ['Di samping itu', 'Sebaliknya', 'Kesimpulannya'], 2)],
  });

  // ---------- KBAT ----------
  const kbat = (a, ...x) => [s(a, hai()), ...x];
  const langkah = s('Langkah Snowy: baca <b>semua</b> pilihan, buang yang salah, kemudian cari kata petunjuk.', besar('📖 ➜ <s>B</s> ➜ 🔎 ➜ 💡'));
  pel('kbat', {
    2: kbat('Hai! Soalan <b>KBAT</b> ialah teka-teki untuk otak. 🧠', langkah, s('<b>Tetapi</b> menunjukkan perkara yang berlawanan.', besar('Baju Ali kotor <b>tetapi</b> baju Abu bersih. 👕')), jom('Kura-kura berjalan lambat, tetapi arnab berlari ___. 🐢🐇', ['lambat', 'cepat', 'berat'], 1)),
    3: kbat('Hai! KBAT meminta kita <b>membandingkan</b> dan memberi <b>sebab</b>.', langkah, s('Malas ialah kata adjektif. Jadi, kita guna <b>tidak</b>.', beza('Dia <b>bukan</b> malas.', 'Dia <b>tidak</b> malas.')), jom('Ayat manakah yang betul?', ['Kucing itu bukan lapar.', 'Kucing itu tidak lapar.', 'Kucing itu ialah lapar.'], 1)),
    4: kbat('Hai! Fikir seperti saintis: cari <b>sebab</b> bagi setiap jawapan. 🔬', langkah, s('Adik tidur tidak boleh dipasifkan. Sebabnya: <b>tiada objek</b>.', besar('😴 Adik tidur. ➜ ❌ pasif')), jom('Ayat manakah <b>boleh</b> ditukar kepada ayat pasif?', ['Bayi itu menangis.', 'Burung itu terbang.', 'Ali membaca buku.'], 2)),
    5: kbat('Hai! KBAT Tahun 5 meminta kita <b>menilai</b>. Pilih yang paling sesuai.', langkah, s('Dua jawapan nampak betul? Cari yang <b>paling tepat</b> dengan situasi.', besar('👍 betul ➜ 🏆 paling tepat')), jom('Sudah kemalangan, barulah dia memakai tali pinggang keledar. Peribahasa yang paling sesuai ialah ... 🚗', ['Ada udang di sebalik batu.', 'Sudah terhantuk baru tengadah.', 'Berat sama dipikul, ringan sama dijinjing.'], 1)),
    6: kbat('Hai! KBAT Tahun 6: <b>analisis</b>, <b>nilai</b> dan <b>cipta</b>.', langkah, s('Beri jawapan yang lengkap: <b>pendapat</b>, <b>sebab</b> dan <b>bukti</b> daripada petikan.', padan([['pendapat', 'Saya setuju'], ['sebab', 'kerana ...'], ['bukti', 'petikan menyatakan ...']])), jom('Ayat manakah yang betul dan lengkap?', ['Surat itu dibaca oleh saya.', 'Surat itu saya baca.', 'Surat itu saya dibaca.'], 1)),
  });
})();
