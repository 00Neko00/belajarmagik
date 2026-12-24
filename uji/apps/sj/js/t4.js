/* Kandungan Tahun 4 — tema: Sejarah Awal Negara (KSSR Semakan 2017). Nota dan soalan ditulis sendiri.
   n  = nota (lihat js/engine.js untuk tanda: # tajuk, - senarai, | jadual, ! ingat, * tip, ~ kesilapan lazim, ? fikir|jawapan, @ gambar)
   p  = kumpulan padanan {q: soalan dengan {c}, x: pengganggu tambahan, o: objektif sahaja, i: [[petunjuk, jawapan (boleh ada |ejaan lain), penerangan]]}
   tf = [pernyataan, betul?, penerangan]   tl = [tahun, peristiwa]   k = KBAT [soalan, jawapan, [3 salah], penerangan] */
window.SJ = window.SJ || {};
window.SJ[4] = [
{ id: 'mengenali', icon: '🔎', title: 'Mengenali Sejarah',
n: `
Sejarah ialah kajian tentang **peristiwa penting yang benar-benar berlaku pada masa lalu**. Kita mengkajinya melalui bukti, bukan sekadar cerita.
# Apa kata tokoh?
|Tokoh|Kaitan dengan sejarah|
|Herodotus|Sejarawan Yunani yang digelar **Bapa Sejarah**|
|Ibn Khaldun|Sarjana Islam yang mengkaji perubahan masyarakat dan peradaban|
|E.H. Carr|Sejarah ialah dialog berterusan antara masa lalu dengan masa kini|
|Khoo Kay Kim|Sejarawan terkenal negara kita|
Perkataan *sejarah* dikaitkan dengan perkataan Arab **syajaratun** yang bermaksud **pokok**. Salasilah keluarga pun bercabang seperti pokok!
# Sumber sejarah
- **Sumber primer** (sumber pertama): bahan asal yang belum ditafsir, contohnya manuskrip, surat, diari, batu bersurat dan artifak.
- **Sumber sekunder** (sumber kedua): bahan yang sudah diolah, contohnya buku teks, majalah, ensiklopedia dan akhbar.
# Tiga kaedah penyelidikan
- **Kaedah lisan**: menemu bual orang yang tahu atau mengalami peristiwa itu.
- **Kaedah bertulis**: membaca dokumen, buku dan rekod.
- **Kaedah arkeologi**: mencari gali tinggalan di dalam tanah atau di dasar air.
# Ruang dan masa
|Istilah|Tempoh|
|Dekad|10 tahun|
|Abad|100 tahun|
|Alaf|1000 tahun|
**Ruang** ialah tempat peristiwa berlaku. **Masa** ialah bila peristiwa itu berlaku.
* Cara kira abad: tahun 1511 → 15 + 1 = abad ke-**16**. Tahun 1500 pula masih abad ke-15.
# Sebab dan akibat
Setiap peristiwa ada **sebab** (mengapa berlaku) dan **akibat** (kesan selepasnya). Contoh: hujan lebat berhari-hari (sebab) → banjir besar (akibat).
~ Buku teks bukan sumber primer. Ia sumber sekunder kerana penulisnya sudah mengolah maklumat.
? Mengapakah kita perlu belajar sejarah?|Supaya kita mengenali asal usul, mengambil iktibar daripada kesilapan lalu dan menghargai jasa orang terdahulu.`,
p: [
 { q: 'Apakah istilah bagi maksud ini: <b>{c}</b>?', i: [
  ['tempoh 10 tahun', 'Dekad'], ['tempoh 100 tahun', 'Abad'], ['tempoh 1000 tahun', 'Alaf'],
  ['tempat sesuatu peristiwa berlaku', 'Ruang'], ['kajian tentang peristiwa penting yang benar-benar berlaku pada masa lalu', 'Sejarah'],
  ['kesan selepas sesuatu peristiwa berlaku', 'Akibat'] ] },
 { q: 'Cikgu mahu murid <b>{c}</b>. Apakah kaedah penyelidikan yang digunakan?', x: ['Kaedah uji kaji'], i: [
  ['menemu bual orang tua di kampung', 'Kaedah lisan|lisan'], ['mencari gali tinggalan di dalam tanah', 'Kaedah arkeologi|arkeologi'], ['membaca dokumen lama di arkib', 'Kaedah bertulis|bertulis'] ] },
 { q: 'Siapakah <b>{c}</b>?', i: [
  ['sejarawan Yunani yang digelar Bapa Sejarah', 'Herodotus'], ['sarjana Islam yang mengkaji perubahan masyarakat dan peradaban', 'Ibn Khaldun|Ibnu Khaldun'], ['tokoh yang menyatakan sejarah ialah dialog berterusan antara masa lalu dengan masa kini', 'E.H. Carr|EH Carr|Carr'], ['sejarawan terkenal negara kita dalam senarai ini', 'Khoo Kay Kim'] ] },
 { q: '<b>{c}</b> tergolong dalam jenis sumber apa?', x: ['Sumber lisan sahaja', 'Bukan sumber sejarah'], i: [
  ['Diari asal seorang pejuang', 'Sumber primer|primer|sumber pertama', 'Diari ialah bahan asal yang belum ditafsir.'], ['Batu bersurat', 'Sumber primer|primer|sumber pertama', 'Batu bersurat ialah tinggalan asal.'], ['Ensiklopedia', 'Sumber sekunder|sekunder|sumber kedua', 'Maklumatnya sudah diolah oleh penulis.'], ['Buku teks', 'Sumber sekunder|sekunder|sumber kedua', 'Maklumatnya sudah diolah oleh penulis.'] ] } ],
tf: [['Sejarah mesti disokong oleh bukti.', 1, 'Bukti membezakan sejarah daripada cerita rekaan.'], ['Satu abad bersamaan dengan 1000 tahun.', 0, 'Satu abad = 100 tahun. 1000 tahun ialah satu alaf.'], ['Tahun 1957 berada dalam abad ke-19.', 0, 'Tahun 1957 berada dalam abad ke-20 (1901–2000).'], ['Artifak ialah sumber primer.', 1, 'Artifak ialah bahan asal buatan manusia.'], ['Kaedah lisan dilakukan dengan menggali tanah.', 0, 'Itu kaedah arkeologi. Kaedah lisan ialah temu bual.'], ['Perkataan sejarah dikaitkan dengan perkataan Arab yang bermaksud pokok.', 1, 'Syajaratun bermaksud pokok.']],
k: [['Dua orang saksi menceritakan peristiwa yang sama secara berbeza. Apakah tindakan terbaik seorang pengkaji sejarah?', 'Membandingkan cerita mereka dengan sumber lain', ['Memilih cerita yang paling menarik', 'Menolak semua sumber lisan', 'Mencipta cerita baharu'], 'Pengkaji perlu menyemak beberapa sumber supaya fakta lebih tepat.'],
 ['Tahun 1786 berada dalam abad yang keberapa?', 'Abad ke-18', ['Abad ke-17', 'Abad ke-16', 'Abad ke-19'], '17 + 1 = 18, jadi tahun 1786 berada dalam abad ke-18 (1701–1800).'],
 ['Aina mahu tahu keadaan kampungnya 60 tahun dahulu tetapi tiada rekod bertulis. Kaedah manakah paling sesuai?', 'Menemu bual penduduk warga emas', ['Membaca novel', 'Menunggu buku teks baharu', 'Melukis peta dunia'], 'Warga emas pernah mengalami zaman itu, jadi kaedah lisan paling sesuai.']] },

{ id: 'keluarga', icon: '👨‍👩‍👧', title: 'Saya dan Keluarga',
n: `
Sejarah bermula dengan **diri kita sendiri**. Tarikh lahir, tempat lahir dan nama kita semuanya fakta sejarah peribadi.
# Biodata diri
Biodata ialah maklumat ringkas tentang seseorang: nama penuh, tarikh dan tempat lahir, alamat, hobi dan cita-cita.
- **Sijil kelahiran**: dokumen rasmi yang merekodkan kelahiran kita.
- **MyKid**: kad pengenalan untuk kanak-kanak warganegara Malaysia.
- **MyKad**: kad pengenalan untuk warganegara berumur 12 tahun ke atas.
# Jenis keluarga
|Jenis|Ahli|
|Keluarga asas|Bapa, ibu dan anak-anak|
|Keluarga kembangan|Keluarga asas bersama datuk, nenek, bapa saudara, ibu saudara dan sepupu|
# Salasilah keluarga
**Salasilah** ialah carta susur galur keluarga dari satu generasi ke generasi seterusnya.
@salasilah
# Peranan ahli keluarga
- **Ibu bapa**: memberi kasih sayang, menyediakan keperluan, mendidik anak.
- **Anak-anak**: menghormati ibu bapa, membantu kerja rumah, belajar bersungguh-sungguh.
# Perkembangan diri
Kita berubah dari bayi, belajar berjalan, masuk prasekolah lalu ke sekolah rendah. Susun peristiwa ini mengikut tahun untuk membina **garis masa** diri.
* Sumber sejarah keluarga: album gambar, sijil, surat lama dan cerita datuk serta nenek.
~ Sepupu bukan ahli keluarga asas. Sepupu termasuk dalam keluarga kembangan.
? Mengapakah kita perlu mengetahui salasilah keluarga?|Supaya kita mengenali asal usul, mengeratkan silaturahim dan menghargai jasa ahli keluarga terdahulu.`,
p: [
 { q: 'Apakah yang dimaksudkan dengan <b>{c}</b>?', i: [
  ['carta susur galur keluarga', 'Salasilah|salasilah keluarga'], ['maklumat ringkas tentang diri seseorang', 'Biodata'], ['keluarga yang terdiri daripada bapa, ibu dan anak-anak sahaja', 'Keluarga asas'], ['keluarga yang tinggal bersama datuk, nenek dan saudara-mara', 'Keluarga kembangan'], ['dokumen rasmi yang merekodkan kelahiran seseorang', 'Sijil kelahiran|surat beranak'], ['susunan peristiwa diri mengikut urutan tahun', 'Garis masa'] ] },
 { q: 'Apakah panggilan bagi <b>{c}</b>?', i: [
  ['anak kepada bapa saudara kita', 'Sepupu'], ['bapa kepada ibu kita', 'Datuk|atuk'], ['ibu kepada bapa kita', 'Nenek'], ['adik-beradik lelaki kepada bapa kita', 'Bapa saudara|pak cik|pakcik'], ['adik-beradik perempuan kepada ibu kita', 'Ibu saudara|mak cik|makcik|emak saudara'] ] } ],
tf: [['Keluarga asas terdiri daripada bapa, ibu dan anak-anak.', 1, 'Datuk dan nenek termasuk dalam keluarga kembangan.'], ['Sepupu ialah ahli keluarga asas.', 0, 'Sepupu ialah ahli keluarga kembangan.'], ['Sijil kelahiran boleh menjadi sumber sejarah diri.', 1, 'Ia merekodkan tarikh dan tempat lahir.'], ['Hanya ibu bapa mempunyai peranan dalam keluarga.', 0, 'Setiap ahli keluarga, termasuk anak-anak, ada peranan.'], ['Salasilah menunjukkan alamat rumah jiran.', 0, 'Salasilah menunjukkan hubungan ahli keluarga antara generasi.'], ['MyKid ialah kad pengenalan untuk kanak-kanak.', 1, 'MyKad pula untuk warganegara berumur 12 tahun ke atas.']],
k: [['Badrul menjumpai gambar lama keluarganya tanpa tarikh. Siapakah yang paling sesuai ditanya?', 'Datuk dan nenek yang ada dalam gambar itu', ['Rakan sekelas', 'Penjual bingkai gambar', 'Adik yang berumur tiga tahun'], 'Orang yang mengalami peristiwa itu ialah sumber lisan terbaik.'],
 ['Apakah kesan jika semua ahli keluarga menjalankan peranan masing-masing?', 'Keluarga menjadi harmoni dan bahagia', ['Keluarga sering bertengkar', 'Anak-anak tidak perlu belajar', 'Rumah menjadi lebih kecil'], 'Kerjasama mengeratkan hubungan kekeluargaan.'],
 ['Mengapakah garis masa membantu kita memahami perkembangan diri?', 'Peristiwa tersusun mengikut urutan masa', ['Gambar menjadi lebih cantik', 'Semua peristiwa berlaku serentak', 'Tarikh lahir boleh ditukar'], 'Urutan masa menunjukkan perubahan dari dahulu hingga sekarang.']] },

{ id: 'sekolah', icon: '🏫', title: 'Sejarah Sekolah',
n: `
Setiap sekolah ada cerita tersendiri: bila dibina, siapa guru besar pertama dan bagaimana sekolah itu berkembang.
# Lokasi sekolah
Nyatakan alamat, daerah, negeri dan mercu tanda berhampiran. **Pelan lokasi** membantu orang mencari sekolah.
# Sejarah penubuhan
- Tahun sekolah ditubuhkan dan bilangan murid pertama.
- Asal nama sekolah: mungkin daripada nama kampung, sungai, taman atau tokoh.
- Perubahan bangunan dari dahulu hingga kini.
# Identiti sekolah
|Identiti|Fungsi|
|Lencana|Lambang rasmi pada baju dan bendera|
|Lagu sekolah|Menyemai rasa sayang akan sekolah|
|Moto|Kata-kata semangat yang menjadi pegangan|
|Bendera sekolah|Dikibarkan semasa perhimpunan dan acara|
# Organisasi sekolah
**Guru besar** mengetuai sekolah rendah. Guru besar dibantu oleh tiga guru penolong kanan: pentadbiran, hal ehwal murid dan kokurikulum.
@organisasi
# Mencari maklumat
- **Buku log sekolah**: catatan peristiwa penting di sekolah.
- **Majalah sekolah**: rekod pencapaian dan aktiviti tahunan.
- **Temu bual** bekas murid, guru lama atau penduduk setempat.
~ Ketua sekolah **rendah** ialah *guru besar*. *Pengetua* pula mengetuai sekolah **menengah**.
? Bagaimanakah kita boleh menunjukkan rasa sayang akan sekolah?|Menjaga kebersihan dan harta sekolah, mematuhi peraturan serta mengharumkan nama sekolah.`,
p: [
 { q: 'Di sekolah, apakah <b>{c}</b>?', i: [
  ['lambang rasmi yang dipakai pada baju', 'Lencana|lencana sekolah'], ['kata-kata semangat yang menjadi pegangan warga sekolah', 'Moto|moto sekolah|cogan kata'], ['buku yang mencatat peristiwa penting sekolah', 'Buku log|buku log sekolah'], ['terbitan tahunan yang merekodkan aktiviti dan pencapaian murid', 'Majalah sekolah|majalah'], ['lukisan yang menunjukkan kedudukan sekolah', 'Pelan lokasi|pelan'], ['nyanyian yang menyemai rasa sayang akan sekolah', 'Lagu sekolah'] ] },
 { q: 'Siapakah yang <b>{c}</b>?', i: [
  ['mengetuai sebuah sekolah rendah', 'Guru besar'], ['mengetuai sebuah sekolah menengah', 'Pengetua'], ['membantu urusan disiplin dan kebajikan murid sebagai penolong guru besar', 'Guru penolong kanan hal ehwal murid|PK HEM|penolong kanan hal ehwal murid'], ['mengurus dan membimbing sebuah kelas setiap hari', 'Guru kelas'], ['mengetuai pengawas dalam kalangan murid', 'Ketua pengawas|ketua murid'] ] } ],
tf: [['Buku log sekolah mencatat peristiwa penting sekolah.', 1, 'Ia sumber yang baik untuk sejarah sekolah.'], ['Pengetua mengetuai sekolah rendah.', 0, 'Sekolah rendah diketuai oleh guru besar.'], ['Lencana sekolah ialah sebahagian daripada identiti sekolah.', 1, 'Lencana, moto, lagu dan bendera ialah identiti sekolah.'], ['Nama sekolah tidak pernah berkait dengan nama tempat.', 0, 'Banyak sekolah dinamai mengikut kampung, sungai atau taman.'], ['Bekas murid boleh ditemu bual untuk mendapatkan sejarah sekolah.', 1, 'Mereka ialah sumber lisan.'], ['Semua sekolah di Malaysia mempunyai moto yang sama.', 0, 'Setiap sekolah ada moto dan identiti tersendiri.']],
k: [['Bangunan lama sekolah akan dirobohkan. Apakah cara terbaik mengekalkan sejarahnya?', 'Merakam gambar dan menyimpan rekodnya', ['Melupakan bangunan itu', 'Membuang semua dokumen lama', 'Menukar nama semua murid'], 'Rekod bergambar membolehkan generasi akan datang mengenalinya.'],
 ['Mengapakah menyanyikan lagu sekolah penting?', 'Memupuk rasa bangga dan sayang akan sekolah', ['Menggantikan waktu belajar', 'Membolehkan murid pulang awal', 'Mengurangkan bilangan guru'], 'Lagu sekolah membina semangat bersama.'],
 ['Rekod menunjukkan sekolah bermula dengan 40 orang murid dan kini mempunyai 900 orang murid. Apakah kesimpulan yang sesuai?', 'Penduduk di kawasan itu bertambah', ['Sekolah itu telah ditutup', 'Semua murid berpindah keluar', 'Tiada perubahan berlaku'], 'Pertambahan murid biasanya menunjukkan kawasan itu semakin membangun.']] },

{ id: 'tempat', icon: '🏡', title: 'Sejarah Tempat Tinggal',
n: `
Tempat tinggal kita juga mempunyai sejarah. Ada tempat yang dahulu hutan, kini menjadi bandar.
# Jenis kawasan tempat tinggal
|Kawasan|Ciri-ciri|
|Kampung|Banyak tanaman, rumah berjauhan, penduduk saling mengenali|
|Bandar|Bangunan tinggi, banyak kemudahan, penduduk ramai|
|Taman perumahan|Rumah tersusun dan dibina oleh pemaju|
|Rumah panjang|Kediaman tradisional masyarakat Iban di Sarawak|
|Kampung air|Rumah bertiang di atas air, banyak di Sabah|
# Asal usul nama tempat
Nama tempat selalunya berasal daripada **pokok, sungai, bentuk muka bumi, tokoh atau peristiwa**.
|Tempat|Asal nama yang popular|
|Kuala Lumpur|Kuala sungai yang berlumpur|
|Ipoh|Pokok ipoh|
|Pulau Pinang|Pokok pinang|
|Kota Kinabalu|Gunung Kinabalu (dahulu bernama Jesselton)|
# Tokoh setempat
**Tokoh setempat** ialah orang yang banyak berjasa kepada penduduk, contohnya penghulu, guru, imam, bidan atau sukarelawan.
# Perubahan tempat tinggal
Jalan tanah merah menjadi jalan berturap. Lampu minyak diganti dengan elektrik. Air perigi diganti dengan air paip.
* Tanya penduduk lama, lihat papan tanda, peta lama dan gambar lama untuk mencari asal usul nama tempat.
? Bagaimanakah kita boleh menjaga warisan di tempat tinggal kita?|Menjaga kebersihan, tidak merosakkan bangunan lama dan merekod cerita penduduk lama.`,
p: [
 { q: 'Nama tempat manakah yang dikaitkan dengan <b>{c}</b>?', i: [
  ['kuala sungai yang berlumpur', 'Kuala Lumpur'], ['pokok ipoh', 'Ipoh'], ['pokok pinang', 'Pulau Pinang|Penang'], ['gunung tertinggi di Malaysia', 'Kota Kinabalu', 'Kota Kinabalu mengambil nama Gunung Kinabalu. Dahulu bandar ini bernama Jesselton.'] ] },
 { q: 'Apakah jenis kediaman atau kawasan ini: <b>{c}</b>?', i: [
  ['kediaman tradisional masyarakat Iban', 'Rumah panjang'], ['kawasan dengan bangunan tinggi, penduduk ramai dan banyak kemudahan', 'Bandar'], ['rumah bertiang yang dibina di atas air', 'Kampung air'], ['rumah tersusun yang dibina oleh pemaju', 'Taman perumahan'], ['kawasan yang banyak tanaman dan rumahnya berjauhan', 'Kampung'] ] },
 { q: 'Dahulu penduduk menggunakan <b>{c}</b>. Apakah penggantinya pada masa kini?', i: [
  ['lampu minyak tanah', 'Lampu elektrik|elektrik'], ['air perigi', 'Air paip'], ['jalan tanah merah', 'Jalan berturap|jalan tar|jalan raya'], ['dapur kayu', 'Dapur gas|dapur elektrik'] ] } ],
tf: [['Kota Kinabalu dahulu dikenali sebagai Jesselton.', 1, 'Nama itu ditukar kepada Kota Kinabalu.'], ['Rumah panjang ialah kediaman tradisional masyarakat Iban.', 1, 'Banyak keluarga tinggal sebaris di bawah satu bumbung.'], ['Nama tempat tidak pernah berasal daripada nama pokok.', 0, 'Ipoh dan Pulau Pinang dikaitkan dengan nama pokok.'], ['Tokoh setempat mestilah seorang menteri.', 0, 'Sesiapa yang berjasa kepada penduduk boleh menjadi tokoh setempat.'], ['Peta lama membantu kita mengkaji sejarah tempat tinggal.', 1, 'Peta menunjukkan perubahan kawasan.'], ['Semua kawasan kampung kekal sama sejak dahulu.', 0, 'Kebanyakan kampung berubah dengan jalan, elektrik dan air paip.']],
k: [['Sebuah kampung nelayan kini menjadi kawasan pelancongan. Apakah kesan baiknya kepada penduduk?', 'Peluang pekerjaan bertambah', ['Laut menjadi kering', 'Semua penduduk mesti berpindah', 'Kampung kehilangan namanya'], 'Pelancongan membuka peluang berniaga dan bekerja.'],
 ['Mengapakah semangat gotong-royong penting di tempat tinggal?', 'Kerja menjadi ringan dan hubungan bertambah erat', ['Setiap orang boleh bersendirian', 'Kerja menjadi lebih mahal', 'Jiran tidak perlu dikenali'], 'Gotong-royong mengeratkan perpaduan penduduk.'],
 ['Terdapat dua cerita berbeza tentang asal nama sebuah kampung. Apakah yang patut dilakukan?', 'Merekod kedua-duanya dan mencari bukti lain', ['Memadam cerita yang lebih panjang', 'Menukar nama kampung', 'Mempercayai cerita rakan sahaja'], 'Sejarah boleh ada beberapa versi, jadi bukti tambahan diperlukan.']] },

{ id: 'airbatu', icon: '🧊', title: 'Zaman Air Batu',
n: `
**Zaman Air Batu** ialah zaman apabila suhu bumi sangat sejuk dan sebahagian besar permukaan bumi diliputi glasier (ais tebal).
# Dua epok yang perlu dikenali
|Epok|Keadaan|
|**Pleistosen**|Bumi sejuk, ais meluas. Zaman Air Batu berlaku pada epok ini|
|**Holosen**|Bumi semakin panas, ais mencair. Kita hidup dalam epok ini|
# Zaman Air Batu Akhir
Zaman Air Batu Akhir berakhir kira-kira **10 000 tahun dahulu**. Selepas itu suhu bumi meningkat.
- Ais mencair → **aras laut meningkat**.
- Bentuk muka bumi berubah: ada daratan yang tenggelam, pulau baharu terbentuk.
- Haiwan besar seperti **mamot** dan harimau bertaring panjang **pupus**.
- Manusia berpindah dan mula menetap di tempat yang lebih sesuai.
# Pentas Sunda
Semasa air laut surut, Semenanjung Tanah Melayu, Sumatera, Jawa dan Borneo bercantum menjadi satu daratan luas yang dipanggil **Pentas Sunda**.
@pentas
Apabila ais mencair, bahagian rendah Pentas Sunda ditenggelami air. Terbentuklah **Selat Melaka, Laut China Selatan dan Laut Jawa**. Manusia dan haiwan pula berpindah ke kawasan lain.
! Pentas Sunda ialah nama daratan di **Asia Tenggara**, bukan nama sebuah kerajaan.
~ Holosen ialah epok selepas Pleistosen. Jangan terbalik!
? Apakah yang boleh kita pelajari daripada perubahan suhu bumi?|Perubahan suhu memberi kesan besar kepada hidupan. Kita perlu menjaga alam sekitar supaya pemanasan bumi terkawal.`,
p: [
 { q: 'Apakah istilah bagi <b>{c}</b>?', i: [
  ['daratan luas Asia Tenggara yang wujud ketika air laut surut', 'Pentas Sunda'], ['ais tebal yang meliputi permukaan bumi', 'Glasier'], ['epok bumi sejuk semasa Zaman Air Batu', 'Pleistosen|epok pleistosen'], ['epok bumi yang kita hidup sekarang', 'Holosen|epok holosen'], ['haiwan besar berbulu dan bergading yang telah pupus', 'Mamot|mammoth|mamoth'], ['keadaan apabila sesuatu haiwan sudah tiada langsung', 'Pupus|kepupusan'] ] },
 { q: 'Apakah kesan apabila <b>{c}</b>?', o: 1, i: [
  ['glasier mencair', 'Aras laut meningkat'], ['bahagian rendah Pentas Sunda ditenggelami air', 'Terbentuk selat, laut dan pulau'], ['mamot tidak dapat menyesuaikan diri dengan perubahan', 'Mamot menjadi pupus'], ['kawasan tempat tinggal manusia ditenggelami air', 'Manusia berpindah ke kawasan lain'] ] } ],
tf: [['Aras laut meningkat apabila ais mencair.', 1, 'Air daripada ais mengalir ke laut.'], ['Pentas Sunda terletak di Eropah.', 0, 'Pentas Sunda terletak di Asia Tenggara.'], ['Kita kini hidup dalam epok Holosen.', 1, 'Holosen bermula selepas Pleistosen.'], ['Mamot masih hidup di hutan Malaysia.', 0, 'Mamot telah pupus.'], ['Semasa Zaman Air Batu, suhu bumi sangat panas.', 0, 'Suhu bumi sangat sejuk.'], ['Borneo pernah bercantum dengan Semenanjung Tanah Melayu.', 1, 'Kedua-duanya sebahagian daripada Pentas Sunda.'], ['Zaman Air Batu Akhir berakhir kira-kira 100 tahun dahulu.', 0, 'Ia berakhir kira-kira 10 000 tahun dahulu.']],
k: [['Fosil haiwan yang sama ditemukan di Borneo dan di Jawa. Apakah penjelasan yang paling sesuai?', 'Kedua-dua tempat pernah bercantum sebagai satu daratan', ['Haiwan itu menaiki kapal', 'Fosil itu dibawa oleh pelancong', 'Haiwan itu boleh terbang jauh'], 'Pentas Sunda membolehkan haiwan bergerak melalui daratan.'],
 ['Jika ais di kutub mencair dengan banyak pada masa kini, kawasan manakah paling terjejas?', 'Kawasan pantai yang rendah', ['Puncak gunung', 'Kawasan tanah tinggi', 'Gurun di tengah benua'], 'Aras laut yang naik akan menenggelamkan pantai yang rendah dahulu.'],
 ['Mengapakah sebahagian haiwan pupus pada akhir Zaman Air Batu?', 'Tidak dapat menyesuaikan diri dengan perubahan iklim', ['Terlalu banyak makanan', 'Bumi berhenti berputar', 'Laut menjadi kering'], 'Perubahan suhu dan habitat menyukarkan haiwan besar untuk hidup.']] },

{ id: 'prasejarah', icon: '🪨', title: 'Zaman Prasejarah',
n: `
**Zaman Prasejarah** ialah zaman **sebelum manusia mengenal tulisan**. Kita mengetahuinya melalui tinggalan seperti alat batu, tulang dan tembikar.
# Empat tahap mengikut urutan
|Zaman|Cara hidup|
|**Paleolitik**|Berpindah-randah, berburu, alat batu kasar|
|**Mesolitik**|Tinggal di gua, alat batu lebih kemas|
|**Neolitik**|Mula menetap, bercucuk tanam, alat batu licin, tembikar|
|**Logam**|Menggunakan gangsa dan besi, berdagang secara tukar barang|
* Cara ingat urutan: **P-M-N-L** → "**P**ak **M**at **N**aik **L**ori".
# Tapak prasejarah di Malaysia
|Tapak|Negeri|
|Lembah Lenggong (Bukit Jawa, Kota Tampan)|Perak|
|Gua Niah|Sarawak|
|Gua Cha|Kelantan|
|Bukit Tengkorak, Semporna|Sabah|
|Gua Bewah|Terengganu|
|Gua Kechil, Raub|Pahang|
# Penemuan hebat
- **Perak Man**: rangka manusia prasejarah berusia lebih kurang 11 000 tahun, ditemukan di Gua Gunung Runtuh, Lenggong.
- **Kota Tampan**: bengkel membuat alat batu berusia kira-kira 74 000 tahun.
- **Gua Niah**: tengkorak manusia berusia kira-kira 40 000 tahun.
- Lembah Lenggong (2012) dan Taman Negara Niah (2024) diiktiraf **Tapak Warisan Dunia UNESCO**.
# Sumbangan teknologi prasejarah
Kapak batu, periuk tanah, rakit dan cara bercucuk tanam menjadi asas kepada peralatan moden hari ini.
~ Zaman Paleolitik **bukan** zaman bercucuk tanam. Pertanian bermula pada Zaman Neolitik.
? Mengapakah gua sesuai menjadi tempat tinggal manusia prasejarah?|Gua melindungi mereka daripada hujan, panas dan haiwan buas.`,
p: [
 { q: 'Di negeri manakah terletaknya tapak prasejarah <b>{c}</b>?', i: [
  ['Lembah Lenggong', 'Perak'], ['Gua Niah', 'Sarawak'], ['Gua Cha', 'Kelantan'], ['Bukit Tengkorak', 'Sabah'], ['Gua Bewah', 'Terengganu'], ['Gua Kechil', 'Pahang'] ] },
 { q: 'Pada zaman manakah manusia <b>{c}</b>?', i: [
  ['mula bercucuk tanam dan menggunakan alat batu licin', 'Neolitik|zaman neolitik'], ['menggunakan alat batu yang kasar dan hidup berpindah-randah', 'Paleolitik|zaman paleolitik'], ['mula menggunakan gangsa dan besi', 'Logam|zaman logam'], ['hidup selepas Paleolitik tetapi sebelum Neolitik', 'Mesolitik|zaman mesolitik'] ] },
 { q: 'Apakah penemuan yang dikaitkan dengan <b>{c}</b>?', o: 1, i: [
  ['Gua Gunung Runtuh, Lenggong', 'Rangka Perak Man'], ['Kota Tampan', 'Bengkel alat batu'], ['Gua Niah', 'Tengkorak manusia berusia kira-kira 40 000 tahun'], ['Zaman Logam', 'Peralatan gangsa dan besi'] ] } ],
tl: [['2012', 'Lembah Lenggong diiktiraf Tapak Warisan Dunia UNESCO'], ['2024', 'Taman Negara Niah diiktiraf Tapak Warisan Dunia UNESCO']],
tf: [['Zaman Prasejarah ialah zaman sebelum manusia mengenal tulisan.', 1, 'Kajiannya bergantung pada tinggalan.'], ['Manusia mula bercucuk tanam pada Zaman Paleolitik.', 0, 'Pertanian bermula pada Zaman Neolitik.'], ['Perak Man ditemukan di Lenggong.', 1, 'Rangka itu ditemukan di Gua Gunung Runtuh.'], ['Gua Niah terletak di Pahang.', 0, 'Gua Niah terletak di Sarawak.'], ['Zaman Logam berlaku sebelum Zaman Neolitik.', 0, 'Urutannya Paleolitik, Mesolitik, Neolitik, Logam.'], ['Masyarakat Zaman Logam berdagang secara tukar barang.', 1, 'Mereka belum menggunakan wang seperti kita.']],
k: [['Ahli arkeologi menemukan alat batu licin, tembikar dan biji padi di sebuah tapak. Tapak itu mungkin dari zaman apa?', 'Neolitik', ['Paleolitik', 'Mesolitik', 'Zaman moden'], 'Alat batu licin, tembikar dan pertanian ialah ciri Neolitik.'],
 ['Mengapakah manusia Neolitik mula menetap di satu tempat?', 'Mereka perlu menjaga tanaman', ['Mereka takut akan laut', 'Mereka sudah ada kereta', 'Mereka mahu pergi ke sekolah'], 'Tanaman mengambil masa untuk tumbuh, jadi mereka perlu menetap.'],
 ['Apakah tindakan yang betul jika kamu menjumpai serpihan tembikar lama di hutan?', 'Melaporkan kepada pihak muzium', ['Menyimpannya sebagai mainan', 'Memecahkannya', 'Menjualnya kepada rakan'], 'Pakar perlu mengkaji artifak di lokasi asalnya.']] },

{ id: 'kerajaan', icon: '⛵', title: 'Kerajaan Melayu Awal',
n: `
Sebelum Kesultanan Melayu Melaka, sudah ada banyak kerajaan awal di **Alam Melayu**. Kerajaan ini hidup melalui pertanian dan perdagangan laut.
# Kerajaan mengikut abad
|Abad|Kerajaan|Lokasi|
|Ke-1|Funan|Lembah Sungai Mekong (Kemboja dan selatan Vietnam)|
|Ke-2|Champa|Tengah Vietnam|
|Ke-5|Kedah Tua|Kedah (Lembah Bujang)|
|Ke-6|Gangga Negara|Perak|
|Ke-7|Srivijaya|Palembang, Sumatera|
|Ke-9|Mataram|Jawa Tengah|
|Ke-10|Santubong|Sarawak|
|Ke-13|Majapahit|Jawa Timur|
|Ke-15|Beruas|Perak|
Penemuan di **Sungai Batu, Kedah** menunjukkan kegiatan melebur besi yang lebih awal lagi daripada abad ke-5.
# Hubungan diplomatik
**Hubungan diplomatik** ialah hubungan baik antara kerajaan. Contohnya menghantar utusan dan hadiah, mengadakan perkahwinan diraja serta saling membantu.
- **Politik**: mendapat perlindungan daripada kerajaan besar.
- **Ekonomi**: membolehkan perdagangan berjalan lancar.
- **Sosial**: bertukar budaya, agama dan bahasa.
# Kegiatan ekonomi
- **Pertanian**: menanam padi di lembah sungai yang subur.
- **Perdagangan**: pelabuhan menjadi tempat singgah pedagang China, India dan Arab.
- **Hasil hutan dan laut**: gaharu, damar, rotan, mutiara, kulit penyu.
- **Perlombongan dan pembuatan**: emas, bijih timah, besi, manik dan tembikar.
! Srivijaya menjadi kuasa laut yang kuat kerana menguasai perdagangan di **Selat Melaka**.
~ Majapahit berpusat di **Jawa**, Srivijaya berpusat di **Sumatera**.
? Mengapakah kebanyakan kerajaan awal terletak berhampiran sungai atau laut?|Mudah untuk pengangkutan, perdagangan, mendapatkan air dan makanan.`,
p: [
 { q: 'Di manakah lokasi kerajaan <b>{c}</b>?', i: [
  ['Funan', 'Lembah Sungai Mekong|sungai mekong|mekong|kemboja'], ['Champa', 'Tengah Vietnam|vietnam'], ['Kedah Tua', 'Lembah Bujang, Kedah|lembah bujang|kedah'], ['Srivijaya', 'Palembang, Sumatera|palembang|sumatera'], ['Santubong', 'Sarawak'], ['Majapahit', 'Jawa Timur|jawa'], ['Beruas', 'Perak'] ] },
 { q: 'Kerajaan <b>{c}</b> wujud sejak abad yang keberapa?', i: [
  ['Funan', 'Abad ke-1|1|pertama'], ['Champa', 'Abad ke-2|2|kedua'], ['Kedah Tua', 'Abad ke-5|5|kelima'], ['Srivijaya', 'Abad ke-7|7|ketujuh'], ['Santubong', 'Abad ke-10|10|kesepuluh'], ['Majapahit', 'Abad ke-13|13'] ] },
 { q: 'Apakah istilah bagi <b>{c}</b>?', i: [
  ['hubungan baik antara dua kerajaan', 'Hubungan diplomatik|diplomatik'], ['orang yang dihantar oleh raja untuk mewakili kerajaannya', 'Utusan|utusan diraja'], ['tempat kapal singgah untuk berdagang', 'Pelabuhan'], ['kawasan kepulauan dan daratan tempat kerajaan Melayu awal berkembang', 'Alam Melayu'] ] } ],
tf: [['Srivijaya berpusat di Palembang, Sumatera.', 1, 'Srivijaya menguasai perdagangan Selat Melaka.'], ['Funan muncul lebih lewat daripada Majapahit.', 0, 'Funan sejak abad ke-1, Majapahit abad ke-13.'], ['Lembah Bujang terletak di Kedah.', 1, 'Lembah Bujang ialah kawasan Kedah Tua.'], ['Majapahit berpusat di Sarawak.', 0, 'Majapahit berpusat di Jawa Timur.'], ['Pertukaran utusan menunjukkan hubungan diplomatik.', 1, 'Utusan mewakili raja masing-masing.'], ['Kerajaan awal hanya bergantung pada kilang moden.', 0, 'Mereka bertani, berdagang, melombong dan memungut hasil hutan serta laut.']],
k: [['Apakah yang mungkin berlaku kepada Srivijaya jika kapal dagang tidak lagi melalui Selat Melaka?', 'Pendapatannya berkurang dan kerajaan menjadi lemah', ['Tentera lautnya bertambah kuat', 'Palembang berpindah ke Kedah', 'Hasil padi terus berganda'], 'Kekayaan Srivijaya bergantung pada perdagangan laut.'],
 ['Manik dari India ditemukan di Kedah. Apakah yang dibuktikan oleh penemuan ini?', 'Kedah Tua pernah berdagang dengan India', ['Orang Kedah tidak pandai bertani', 'India terletak di Kedah', 'Manik tumbuh di Kedah'], 'Barang dari luar menunjukkan hubungan perdagangan.'],
 ['Mengapakah kerajaan kecil menghantar hadiah kepada kerajaan besar?', 'Untuk mendapatkan perlindungan dan persahabatan', ['Untuk memulakan peperangan', 'Untuk membuang barang lama', 'Untuk menutup pelabuhan'], 'Hubungan diplomatik memberi keselamatan dan peluang berdagang.']] },

{ id: 'terbilang', icon: '👑', title: 'Tokoh Terbilang Kesultanan Melayu Melaka',
n: `
**Tokoh terbilang** ialah orang yang masyhur kerana sifat baik dan jasanya yang besar kepada negara.
# Struktur masyarakat Melaka
@piramid
|Lapisan|Peranan|
|**Sultan**|Ketua kerajaan, ketua agama dan lambang perpaduan|
|**Pembesar**|Membantu Sultan mentadbir|
|**Rakyat**|Petani, nelayan, pedagang, tukang|
|**Hamba**|Lapisan paling bawah: hamba raja, hamba berhutang dan hamba biasa|
# Pembesar Berempat
|Pembesar|Tugas utama|
|**Bendahara**|Ketua pembesar dan penasihat Sultan|
|**Penghulu Bendahari**|Menjaga perbendaharaan dan hasil negeri|
|**Temenggung**|Menjaga keamanan di dalam kota|
|**Laksamana**|Ketua angkatan laut dan pengawal Sultan|
# Ciri-ciri tokoh terbilang
- Gigih berusaha dan rajin.
- Mempertahankan negara.
- Sanggup berkorban untuk raja, rakyat dan negara.
- Bijaksana, jujur dan amanah.
* Bendahara = ketua **pembesar**. Laksamana = ketua di **laut**.
~ Temenggung menjaga keamanan di darat dalam kota, bukan mengetuai angkatan laut.
? Bagaimanakah murid boleh mencontohi tokoh terbilang?|Rajin belajar, jujur, bertanggungjawab dan sanggup membantu orang lain.`,
p: [
 { q: 'Siapakah pembesar Melaka yang bertugas sebagai <b>{c}</b>?', i: [
  ['ketua pembesar dan penasihat Sultan', 'Bendahara'], ['penjaga perbendaharaan dan hasil negeri', 'Penghulu Bendahari|bendahari'], ['penjaga keamanan di dalam kota', 'Temenggung'], ['ketua angkatan laut', 'Laksamana'] ] },
 { q: 'Dalam struktur masyarakat Melaka, lapisan manakah <b>{c}</b>?', i: [
  ['paling atas dan menjadi ketua kerajaan', 'Sultan'], ['membantu Sultan mentadbir negeri', 'Pembesar'], ['terdiri daripada petani, nelayan dan tukang', 'Rakyat|rakyat biasa'], ['paling bawah', 'Hamba'] ] },
 { q: 'Apakah nilai yang ditunjukkan apabila seseorang <b>{c}</b>?', i: [
  ['sentiasa bercakap benar', 'Jujur|kejujuran'], ['menyiapkan tugas dengan penuh amanah tanpa disuruh', 'Bertanggungjawab|tanggungjawab'], ['tidak berputus asa walaupun gagal', 'Gigih|kegigihan'], ['berani mempertahankan negara daripada musuh', 'Berani|keberanian'] ] } ],
tf: [['Bendahara ialah ketua pembesar Melaka.', 1, 'Bendahara juga menasihati Sultan.'], ['Laksamana menjaga perbendaharaan negeri.', 0, 'Itu tugas Penghulu Bendahari. Laksamana mengetuai angkatan laut.'], ['Sultan berada di lapisan paling atas masyarakat Melaka.', 1, 'Urutannya Sultan, pembesar, rakyat, hamba.'], ['Temenggung menjaga keamanan di dalam kota.', 1, 'Temenggung seperti ketua keselamatan.'], ['Tokoh terbilang mementingkan diri sendiri.', 0, 'Tokoh terbilang sanggup berkorban untuk negara.'], ['Melaka mempunyai sepuluh pembesar utama yang dipanggil Pembesar Berempat.', 0, 'Pembesar Berempat bermaksud empat orang pembesar utama.']],
k: [['Apakah kesan jika semua kuasa dan tugas diberi kepada seorang pembesar sahaja?', 'Pentadbiran menjadi lambat dan kurang teratur', ['Semua kerja siap serta-merta', 'Pelabuhan bertambah banyak', 'Rakyat menjadi pembesar'], 'Pembahagian tugas menjadikan pentadbiran lancar.'],
 ['Pedagang mengadu barangnya dicuri di dalam kota Melaka. Pembesar manakah yang bertanggungjawab?', 'Temenggung', ['Laksamana', 'Penghulu Bendahari', 'Nakhoda'], 'Keamanan di dalam kota ialah tugas Temenggung.'],
 ['Antara jawatan hari ini, yang manakah paling hampir dengan tugas Bendahara?', 'Perdana Menteri', ['Pemandu bas', 'Pengutip hasil', 'Ketua polis daerah'], 'Bendahara menasihati Sultan dan mengetuai pembesar, seperti Perdana Menteri mengetuai Kabinet.']] },

{ id: 'pengasas', icon: '🌳', title: 'Pengasas Kesultanan Melayu Melaka',
n: `
**Parameswara** ialah pengasas Kesultanan Melayu Melaka. Baginda putera raja dari **Palembang**, Sumatera. Melaka diasaskan sekitar tahun **1400**.
# Sumber tentang pengasasan
- **Sulalatus Salatin** (Sejarah Melayu): menamakan pengasas sebagai **Raja Iskandar Syah**.
- **Suma Oriental**: ditulis oleh **Tome Pires**, seorang Portugis.
# Perjalanan Parameswara
|Urutan|Tempat|Peristiwa|
|1|Palembang|Meninggalkan negeri selepas menentang Majapahit|
|2|Temasik|Membunuh Temagi, wakil Siam, lalu memerintah|
|3|Muar|Singgah dan cuba membuka penempatan|
|4|Sening Ujong|Meneruskan perjalanan|
|5|Melaka|Membuka kerajaan baharu|
# Kisah pelanduk putih
Menurut Sulalatus Salatin, baginda berehat di bawah sebatang pokok. Seekor **pelanduk putih** menendang anjing perburuan baginda hingga jatuh ke sungai. Baginda kagum lalu memilih tempat itu. Pokok tempat bersandar itu bernama **pokok melaka**.
# Asal nama Melaka
|Sumber|Asal nama|
|Sulalatus Salatin|Nama pokok melaka|
|Arab|**Malakat**: tempat pertemuan pedagang|
|India|**Amalaka**: nama pokok dalam bahasa Sanskrit|
|Suma Oriental|Dikaitkan dengan maksud orang yang melarikan diri secara bersembunyi|
# Keistimewaan Melaka
- Terlindung daripada tiupan kuat **angin monsun**.
- Kedudukan **strategik** di tengah laluan perdagangan timur dan barat.
- Pemerintah yang bijaksana.
! Pelbagai sumber memberi cerita yang berbeza. Itulah sebabnya sejarawan membandingkan sumber.
? Apakah nilai yang boleh dicontohi daripada Parameswara?|Tidak berputus asa, berani dan bijak memilih tempat.`,
p: [
 { q: 'Apakah atau siapakah <b>{c}</b>?', i: [
  ['pengasas Kesultanan Melayu Melaka', 'Parameswara'], ['karya Melayu yang menamakan pengasas Melaka sebagai Raja Iskandar Syah', 'Sulalatus Salatin|Sejarah Melayu|Sulalat al-Salatin'], ['penulis Suma Oriental', 'Tome Pires'], ['wakil Siam di Temasik yang dibunuh oleh Parameswara', 'Temagi'], ['haiwan yang menendang anjing perburuan baginda', 'Pelanduk putih|pelanduk|kancil putih'], ['pokok tempat baginda berehat', 'Pokok melaka|melaka'] ] },
 { q: 'Dalam perjalanan Parameswara, tempat manakah <b>{c}</b>?', i: [
  ['asal baginda di Sumatera', 'Palembang'], ['baginda membunuh Temagi', 'Temasik|singapura'], ['menjadi pusat kerajaan baharu baginda', 'Melaka'], ['disinggahi selepas Temasik dan sebelum Sening Ujong', 'Muar'] ] },
 { q: 'Menurut <b>{c}</b>, dari manakah asal nama Melaka?', o: 1, i: [
  ['Sulalatus Salatin', 'Nama pokok melaka tempat baginda bersandar'], ['sumber Arab', 'Malakat, iaitu tempat pertemuan pedagang'], ['sumber India', 'Amalaka, nama pokok dalam bahasa Sanskrit'], ['Suma Oriental', 'Maksud orang yang melarikan diri secara bersembunyi'] ] } ],
tf: [['Parameswara berasal dari Palembang.', 1, 'Palembang terletak di Sumatera.'], ['Suma Oriental ditulis oleh Hang Tuah.', 0, 'Suma Oriental ditulis oleh Tome Pires.'], ['Temasik ialah nama lama Singapura.', 1, 'Parameswara pernah memerintah di sana.'], ['Melaka diasaskan sekitar tahun 1800.', 0, 'Melaka diasaskan sekitar tahun 1400.'], ['Kedudukan Melaka strategik untuk perdagangan.', 1, 'Melaka berada di laluan perdagangan timur dan barat.'], ['Semua sumber memberi asal nama Melaka yang sama.', 0, 'Sumber Melayu, Arab, India dan Portugis memberi versi berbeza.']],
k: [['Mengapakah tempat yang terlindung daripada angin monsun penting kepada Melaka?', 'Kapal dagang dapat berlabuh dengan selamat', ['Kapal tidak dapat masuk', 'Penduduk tidak perlu bekerja', 'Hujan tidak pernah turun'], 'Pelabuhan yang selamat menarik ramai pedagang.'],
 ['Parameswara meninggalkan beberapa tempat sebelum membuka Melaka. Apakah sikap yang ditunjukkan?', 'Tidak berputus asa', ['Mudah mengalah', 'Tidak suka berubah', 'Malas berusaha'], 'Baginda terus mencari hingga menemui tempat sesuai.'],
 ['Apakah maksud kisah pelanduk putih kepada Parameswara?', 'Tempat itu membawa semangat berani', ['Tempat itu tiada air', 'Anjing baginda sakit', 'Pelanduk itu haiwan peliharaan'], 'Pelanduk yang kecil berani melawan anjing, lalu baginda menganggap tempat itu baik.']] },

{ id: 'tunperak', icon: '🧠', title: 'Tun Perak Bendahara Terbilang',
n: `
**Tun Perak** ialah Bendahara Melaka yang paling masyhur kerana kebijaksanaannya. Beliau bergelar **Bendahara Paduka Raja**.
# Riwayat hidup
- Bapanya **Tun Perpatih Sedang**, juga pembesar Melaka.
- Pernah menjadi **Penghulu Klang** dan **Penghulu Bendahari**.
- Dilantik sebagai Bendahara pada tahun **1456** oleh Sultan Muzaffar Shah.
# Berkhidmat kepada empat orang sultan
Sultan Muzaffar Shah → Sultan Mansur Shah → Sultan Alauddin Riayat Shah → Sultan Mahmud Shah.
# Menewaskan serangan Siam
- **1445**: Tun Perak membawa orang Klang **bersama keluarga** ke Melaka supaya mereka berjuang bersungguh-sungguh. Siam berundur.
- **1456**: Siam menyerang melalui laut. Tun Perak mengarahkan **obor dinyalakan pada pokok bakau** di tepi pantai. Siam menyangka angkatan Melaka sangat besar lalu berundur.
# Peranan Bendahara
- Ketua pembesar dan penasihat Sultan.
- Ketua turus angkatan perang.
- Ketua diplomat yang menjalin hubungan baik dengan negara luar.
# Kebijaksanaan Tun Perak
Pentadbiran yang adil, pertahanan yang kukuh, hubungan baik dengan China dan Siam serta galakan penyebaran Islam.
! Anak Tun Perak dibunuh oleh **Raja Muhammad**, tetapi beliau tidak membalas dendam kerana taat setia kepada Sultan.
~ Tun Perak ialah **Bendahara**, bukan Laksamana.
? Apakah pengajaran daripada strategi obor Tun Perak?|Kebijaksanaan boleh mengalahkan musuh yang lebih ramai tanpa banyak korban.`,
p: [
 { q: 'Dalam kisah Tun Perak, siapakah <b>{c}</b>?', i: [
  ['bapa Tun Perak', 'Tun Perpatih Sedang'], ['Sultan yang melantik Tun Perak sebagai Bendahara', 'Sultan Muzaffar Shah'], ['putera Sultan yang membunuh anak Tun Perak', 'Raja Muhammad'], ['Sultan Melaka terakhir yang dinasihati oleh Tun Perak', 'Sultan Mahmud Shah'] ] },
 { q: 'Lengkapkan fakta tentang Tun Perak: <b>{c}</b>', x: ['Majapahit', 'Penghulu Muar', 'Laksamana Melaka'], i: [
  ['gelaran beliau selepas menjadi Bendahara ialah ...', 'Bendahara Paduka Raja|paduka raja'], ['jawatan beliau sebelum berpindah ke Melaka ialah ...', 'Penghulu Klang'], ['kerajaan yang menyerang Melaka dua kali dan ditewaskan oleh strategi beliau ialah ...', 'Siam'], ['benda yang dinyalakan pada pokok bakau untuk mengelirukan musuh ialah ...', 'Obor|obor api'] ] } ],
tl: [['1445', 'serangan pertama Siam ditewaskan oleh Melaka'], ['1456', 'Tun Perak dilantik sebagai Bendahara Melaka']],
tf: [['Tun Perak berkhidmat kepada empat orang sultan.', 1, 'Muzaffar, Mansur, Alauddin Riayat dan Mahmud Shah.'], ['Tun Perak membalas dendam terhadap Raja Muhammad.', 0, 'Beliau tidak membalas dendam kerana taat setia.'], ['Tun Perak pernah menjadi Penghulu Klang.', 1, 'Dari Klang beliau membawa orangnya membantu Melaka.'], ['Strategi obor digunakan untuk menewaskan Portugis.', 0, 'Strategi itu digunakan terhadap Siam.'], ['Tun Perak ialah Laksamana Melaka.', 0, 'Beliau Bendahara. Hang Tuah ialah Laksamana.'], ['Tun Perak membina hubungan baik dengan China dan Siam.', 1, 'Beliau seorang diplomat yang bijak.']],
k: [['Mengapakah Tun Perak membawa keluarga orang Klang ke Melaka?', 'Supaya mereka berjuang bersungguh-sungguh', ['Supaya Klang menjadi kosong selamanya', 'Supaya mereka dapat berehat', 'Supaya Siam berasa gembira'], 'Mereka akan mempertahankan Melaka kerana keluarga ada di situ.'],
 ['Apakah yang mungkin berlaku jika Tun Perak membalas dendam atas kematian anaknya?', 'Melaka menjadi huru-hara dan lemah', ['Melaka bertambah kuat', 'Siam membantu Melaka', 'Perdagangan bertambah maju'], 'Perbalahan antara pembesar dengan istana melemahkan kerajaan.'],
 ['Selepas berdamai, Siam menghantar kayu jati dan beras ke Melaka. Apakah kesimpulannya?', 'Perdamaian membawa keuntungan kepada kedua-dua pihak', ['Peperangan lebih menguntungkan', 'Melaka tidak perlu pelabuhan', 'Siam menjajah Melaka'], 'Diplomasi yang baik membuka peluang perdagangan.']] },

{ id: 'hangtuah', icon: '⚔️', title: 'Hang Tuah Laksamana Terbilang',
n: `
**Hang Tuah** ialah Laksamana Melaka yang terkenal kerana keberanian dan kesetiaannya.
# Riwayat hidup
- Berasal dari Kampung **Sungai Duyung**, Melaka.
- Bapanya **Hang Mahmud**, ibunya **Dang Merdu Wati**.
- Empat sahabatnya: **Hang Jebat, Hang Kasturi, Hang Lekir dan Hang Lekiu**.
- Belajar ilmu persilatan dan pandai beberapa bahasa.
# Dilantik menjadi Laksamana
Hang Tuah dan sahabatnya menyelamatkan Bendahara daripada orang yang mengamuk. Sultan tertarik dengan keberanian mereka, lalu Hang Tuah akhirnya dilantik sebagai Laksamana.
# Peranan Laksamana
- Ketua angkatan laut.
- Pengawal peribadi Sultan.
- Menjaga keselamatan perairan dan melindungi pedagang.
- Mengetuai utusan ke negara luar seperti China.
# Difitnah tetapi tetap setia
Hang Tuah pernah difitnah dan dijatuhi hukuman bunuh. **Bendahara menyembunyikannya**. Apabila Hang Jebat menderhaka, Hang Tuah dipanggil semula dan menewaskan sahabatnya itu.
! Kata-kata yang dikaitkan dengan Hang Tuah: **"Takkan Melayu hilang di dunia."**
* Kerisnya bernama **Taming Sari**, diperoleh di Majapahit.
~ Kisah ini banyak diambil daripada *Hikayat Hang Tuah* dan *Sulalatus Salatin*. Butirannya berbeza antara sumber.
? Apakah pengajaran daripada kisah fitnah terhadap Hang Tuah?|Jangan mudah percaya akan fitnah. Siasat dahulu sebelum membuat keputusan.`,
p: [
 { q: 'Dalam kisah Hang Tuah, siapakah <b>{c}</b>?', i: [
  ['bapa Hang Tuah', 'Hang Mahmud'], ['ibu Hang Tuah', 'Dang Merdu Wati|Dang Merdu'], ['sahabat yang menderhaka kerana Hang Tuah dihukum', 'Hang Jebat|jebat'], ['pembesar yang menyembunyikan Hang Tuah daripada hukuman', 'Bendahara|tun perak'] ] },
 { q: 'Lengkapkan fakta tentang Hang Tuah: <b>{c}</b>', x: ['Bendahara', 'Pasir Salak'], i: [
  ['tempat asalnya ialah Kampung ...', 'Sungai Duyung|duyung'], ['jawatannya di Melaka ialah ...', 'Laksamana'], ['nama kerisnya ialah ...', 'Taming Sari'], ['keris itu diperoleh di kerajaan ...', 'Majapahit'], ['ilmu mempertahankan diri yang dipelajarinya ialah ...', 'Silat|persilatan|ilmu persilatan'] ] },
 { q: 'Apakah sifat Hang Tuah yang ditunjukkan apabila beliau <b>{c}</b>?', i: [
  ['menghadapi orang yang mengamuk', 'Berani|keberanian'], ['tetap patuh kepada Sultan walaupun difitnah', 'Setia|taat setia|kesetiaan'], ['belajar banyak bahasa dan strategi', 'Bijaksana|bijak|kebijaksanaan'], ['menjaga amanah mengetuai utusan Sultan', 'Amanah|beramanah'] ] } ],
tf: [['Hang Tuah berasal dari Kampung Sungai Duyung.', 1, 'Kampung itu terletak di Melaka.'], ['Hang Jebat ialah bapa Hang Tuah.', 0, 'Hang Jebat sahabatnya. Bapanya Hang Mahmud.'], ['Laksamana melindungi pedagang di perairan Melaka.', 1, 'Laut yang selamat menarik pedagang.'], ['Hang Tuah dilantik sebagai Penghulu Bendahari.', 0, 'Hang Tuah dilantik sebagai Laksamana.'], ['Hang Tuah mempunyai empat sahabat karib.', 1, 'Jebat, Kasturi, Lekir dan Lekiu.'], ['Hang Tuah tidak pernah difitnah.', 0, 'Beliau difitnah hingga dijatuhi hukuman bunuh.']],
k: [['Mengapakah kebolehan bertutur dalam pelbagai bahasa penting kepada Laksamana?', 'Memudahkan tugas sebagai utusan ke negara luar', ['Menjadikan kapal lebih laju', 'Mengelakkan hujan', 'Menggantikan keris'], 'Utusan perlu berunding dengan raja dan pedagang asing.'],
 ['Rakan kamu dituduh mencuri tanpa bukti. Berdasarkan kisah Hang Tuah, apakah tindakan yang wajar?', 'Menyiasat perkara sebenar dahulu', ['Terus menghukumnya', 'Menyebarkan cerita itu', 'Memulaukannya'], 'Fitnah boleh menzalimi orang yang tidak bersalah.'],
 ['Apakah kesan kepada Melaka jika perairannya tidak dikawal?', 'Lanun berleluasa dan pedagang tidak mahu singgah', ['Pedagang semakin ramai', 'Harga barang menjadi percuma', 'Pelabuhan bertambah besar'], 'Keselamatan laut penting untuk perdagangan.']] },
];
