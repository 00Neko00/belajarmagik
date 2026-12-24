/* Tambahan kepada tulis.js: latihan ringkasan untuk Tingkatan 1 hingga 3, dan corak kesalahan lazim untuk semakan pantas.
   Petikan ditulis sendiri. "had" ialah had perkataan latihan ini. Tanpa "had", hadnya 120 patah perkataan. */
(function () {
const T = window.TULIS;
T.rumusan.unshift(
{ id: 'basikal', t: 1, had: 80, title: 'Berbasikal ke sekolah', a: 'faedah berbasikal ke sekolah', b: 'langkah keselamatan ketika berbasikal',
  p: 'Setiap pagi, Hakimi dan tiga orang rakannya berbasikal ke sekolah. Perjalanan sejauh dua kilometer itu menjadikan badan mereka lebih cergas. Ibu bapa mereka juga tidak perlu membelanjakan wang untuk tambang bas. Udara di kawasan perumahan mereka lebih bersih apabila kurang kereta digunakan.\n\nWalau bagaimanapun, jalan yang sibuk boleh membahayakan penunggang basikal. Oleh itu, mereka sentiasa memakai topi keledar. Mereka menunggang dalam satu barisan dan berhenti di persimpangan sebelum melintas. Brek dan tayar basikal pula diperiksa pada setiap hujung minggu.',
  su: ['Menjadikan badan lebih cergas', 'Menjimatkan wang tambang', 'Menjadikan udara lebih bersih', 'Langkah: memakai topi keledar', 'Langkah: menunggang dalam satu barisan', 'Langkah: berhenti di persimpangan sebelum melintas', 'Langkah: memeriksa brek dan tayar'],
  si: ['Melatih murid berdikari', 'Merapatkan hubungan dengan rakan', 'Langkah: memakai pakaian berwarna cerah'],
  m: 'Petikan membincangkan faedah berbasikal ke sekolah dan langkah keselamatannya. Berbasikal menjadikan badan cergas, menjimatkan wang tambang dan mengurangkan pencemaran udara. Murid juga belajar berdikari. Antara langkah keselamatan termasuklah memakai topi keledar, menunggang dalam satu barisan dan berhenti di persimpangan. Brek dan tayar perlu diperiksa selalu. Kesimpulannya, murid boleh berbasikal ke sekolah dengan syarat mereka mengutamakan keselamatan.' },
{ id: 'bankbuku', t: 2, had: 80, title: 'Bank buku terpakai', a: 'kebaikan bank buku terpakai', b: 'cara menjayakannya',
  p: 'Di penjuru perpustakaan sebuah sekolah di Kuantan, terdapat rak bertanda "Bank Buku". Murid boleh mengambil buku rujukan terpakai secara percuma dan memulangkannya pada akhir tahun. Keluarga yang berpendapatan rendah berasa lega kerana perbelanjaan sekolah berkurang. Buku yang masih elok pula tidak lagi dibuang ke tong sampah.\n\nBank buku itu tidak terjadi dengan sendirinya. Pengawas pusat sumber mengasingkan buku mengikut mata pelajaran dan menampal kulit yang koyak. Setiap pinjaman direkodkan. Pada hujung tahun, murid Tingkatan 5 diingatkan supaya menderma buku mereka sebelum meninggalkan sekolah.',
  su: ['Mengurangkan perbelanjaan keluarga', 'Mengelakkan pembaziran buku', 'Cara: mengasingkan buku mengikut mata pelajaran', 'Cara: membaiki buku yang koyak', 'Cara: merekodkan pinjaman', 'Cara: mengajak murid Tingkatan 5 menderma buku'],
  si: ['Memupuk sikap tolong-menolong', 'Menggalakkan amalan membaca', 'Cara: membuat hebahan melalui media sosial sekolah'],
  m: 'Petikan menerangkan kebaikan bank buku terpakai dan cara menjayakannya. Bank buku mengurangkan perbelanjaan keluarga dan mengelakkan pembaziran. Sikap tolong-menolong turut dipupuk. Untuk menjayakannya, buku perlu diasingkan mengikut mata pelajaran, dibaiki dan direkodkan. Murid Tingkatan 5 pula digalakkan menderma buku. Kesimpulannya, semua warga sekolah perlu menyokong bank buku supaya lebih banyak murid mendapat manfaat.' },
{ id: 'bising', t: 3, had: 120, title: 'Bunyi bising di bandar', a: 'punca pencemaran bunyi di bandar', b: 'kesannya kepada penduduk',
  p: 'Bagi penduduk yang tinggal di tepi lebuh raya, malam jarang benar-benar sunyi. Deruman kenderaan berat, motosikal dengan ekzos yang diubah suai dan bunyi hon bersambung hingga ke pagi. Pada waktu siang pula, tapak pembinaan memulakan kerja menggerudi seawal pukul tujuh. Beberapa pusat hiburan memasang muzik dengan kuat tanpa menghiraukan jiran.\n\nGangguan ini tidak boleh dipandang ringan. Orang yang kerap terjaga daripada tidur akan letih dan sukar menumpukan perhatian. Murid yang tinggal berhampiran jalan sibuk mengadu susah hendak mengulang kaji. Pendedahan yang lama kepada bunyi yang terlalu kuat boleh merosakkan pendengaran. Pertengkaran antara jiran juga kadang-kadang bermula daripada muzik yang terlalu bising.',
  su: ['Punca: kenderaan berat dan ekzos yang diubah suai', 'Punca: kerja di tapak pembinaan', 'Punca: muzik kuat dari pusat hiburan', 'Kesan: tidur terganggu dan badan letih', 'Kesan: sukar mengulang kaji', 'Kesan: pendengaran rosak', 'Kesan: hubungan jiran terjejas'],
  si: ['Punca: penguatkuasaan undang-undang yang lemah', 'Punca: sikap tidak bertimbang rasa', 'Kesan: tekanan perasaan bertambah'],
  m: 'Petikan membincangkan punca pencemaran bunyi di bandar dan kesannya kepada penduduk. Pencemaran ini berpunca daripada kenderaan berat, ekzos yang diubah suai, kerja pembinaan dan muzik kuat dari pusat hiburan. Sikap tidak bertimbang rasa turut menyumbang kepada masalah ini. Kesannya, tidur penduduk terganggu, murid sukar mengulang kaji dan pendengaran boleh rosak. Selain itu, hubungan jiran terjejas dan tekanan perasaan bertambah. Kesimpulannya, pihak berkuasa perlu menguatkuasakan undang-undang dengan tegas, manakala penduduk perlu lebih menghormati keselesaan orang lain.' });
/* [corak, cadangan atau fungsi] */
T.corak = [
 [/\bdi(sekolah|rumah|atas|bawah|dalam|luar|sini|sana|situ|antara|hadapan|belakang|tepi|kampung|bandar|pasar|kelas|kantin|padang|tempat|negara|taman)\b/gi, (m, a) => `di ${a}`],
 [/\bke(sekolah|rumah|atas|bawah|dalam|sana|sini|situ|hadapan|belakang|kampung|bandar|pasar|kelas|kantin|padang)\b/gi, (m, a) => `ke ${a}`],
 [/\bdi (buat|beri|ambil|tulis|bawa|jual|beli|baca|kenali|adakan|lakukan|anjurkan|sediakan|gunakan|jalankan|ajar|panggil)\b/gi, (m, a) => `di${a}`],
 [/\b(para|semua|setiap|ramai|banyak|beberapa|segala) (\p{L}+)-\2\b/giu, (m, a, b) => `${a} ${b}`],
 [/\b(amat|sangat|sungguh) (\p{L}+) sekali\b/giu, (m, a, b) => `${a} ${b} atau ${b} sekali`],
 [/\boleh kerana\b/gi, () => 'oleh sebab'],
 [/\bdi (zaman|masa|waktu|ketika)\b/gi, (m, a) => `pada ${a}`],
 [/\bterimakasih\b/gi, () => 'terima kasih'], [/\bibubapa\b/gi, () => 'ibu bapa'], [/\bjalanraya\b/gi, () => 'jalan raya'],
 [/\btanggung jawab\b/gi, () => 'tanggungjawab'], [/\bmengenalpasti\b/gi, () => 'mengenal pasti'], [/\bmengambilkira\b/gi, () => 'mengambil kira'],
 [/\banalisa\b/gi, () => 'analisis'], [/\bkebaikkan\b/gi, () => 'kebaikan'], [/\bmasaalah\b/gi, () => 'masalah'], [/\bmenyuci\b/gi, () => 'mencuci'], [/\bmerbahaya\b/gi, () => 'berbahaya'],
 [/\b(yg|dgn|utk|sbb|krn|dlm|kpd|drpd|pd|tak|nak|tu|ni|je)\b/gi, (m) => ({ yg: 'yang', dgn: 'dengan', utk: 'untuk', sbb: 'sebab', krn: 'kerana', dlm: 'dalam', kpd: 'kepada', drpd: 'daripada', pd: 'pada', tak: 'tidak', nak: 'hendak', tu: 'itu', ni: 'ini', je: 'sahaja' }[m.toLowerCase()])]
];
})();
