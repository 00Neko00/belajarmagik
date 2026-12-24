/* Kandungan Tingkatan 3 (KSSM). Semua nota, ayat, petikan dan soalan ditulis sendiri. */
window.BM = window.BM || {};
window.BM[3] = [
{ id: 'pinjaman', icon: '🌍', title: 'Kata Pinjaman',
n: `
**Kata pinjaman** ialah perkataan daripada bahasa lain yang diserap ke dalam bahasa Melayu.
# Sumber kata pinjaman
|Bahasa|Contoh|
|**Sanskrit**|bahasa, guru, negara, pustaka|
|**Arab**|ilmu, dunia, wajib, masyarakat|
|**Inggeris**|televisyen, komputer, polisi, universiti|
|**Portugis**|almari, bendera, garpu, mentega|
|**Cina**|cawan, teko, tauke, kuih|
|**Tamil**|kapal, kedai, katil, mempelam|
# Penyesuaian ejaan daripada bahasa Inggeris
|Inggeris|Melayu|Pola|
|-tion|**-si**|organisasi, komunikasi|
|-ity|**-iti**|universiti, kualiti|
|-ism|**-isme**|nasionalisme|
|-ist|**-is**|artis, novelis|
|c (bunyi k)|**k**|kabinet, kolum|
|ph|**f**|fizik, telefon|
# Imbuhan pada kata pinjaman
Huruf pertama kata pinjaman yang baharu biasanya **tidak luluh**: **mempopularkan, mentafsirkan, mengkritik, pensintesis**.
! Kata pinjaman yang sudah lama dan mantap boleh mengikut peraturan biasa. Rujuk Kamus Dewan jika ragu.
~ "Analisa" bukan bentuk baku. Yang betul: **analisis**.
? Mengapakah bahasa Melayu meminjam perkataan asing?|Untuk menamakan konsep, benda atau bidang baharu yang belum mempunyai perkataan, dan kerana hubungan perdagangan, agama dan ilmu.`,
p: [
 { q: 'Daripada bahasa manakah perkataan <b>{c}</b> dipinjam?', o: 1, i: [
  ['pustaka', 'Sanskrit'], ['ilmu', 'Arab'], ['televisyen', 'Inggeris'], ['bendera', 'Portugis'], ['cawan', 'Cina'], ['kapal', 'Tamil'], ['wajib', 'Arab'], ['almari', 'Portugis'] ] },
 { q: 'Apakah ejaan bahasa Melayu bagi kata Inggeris <b>{c}</b>?', i: [
  ['organisation', 'organisasi'], ['quality', 'kualiti'], ['telephone', 'telefon'], ['analysis', 'analisis'], ['nationalism', 'nasionalisme'], ['cabinet', 'kabinet'], ['physics', 'fizik'], ['novelist', 'novelis'] ] } ],
e: [
 ['Para saintis menjalankan ___ terhadap sampel air itu.', 'analisis', ['analisa', 'analisiskan', 'analysis'], '"Analisis" ialah ejaan yang baku.'],
 ['Pengacara itu berjaya ___ permainan tradisional dalam kalangan remaja.', 'mempopularkan', ['memopularkannya', 'mepopularkan', 'mempopular'], 'Huruf p pada kata pinjaman ini tidak luluh.'],
 ['Pilih ejaan yang betul.', 'aktiviti', ['activiti', 'aktibiti', 'aktifiti'], 'Pola -ity menjadi -iti dan c menjadi k.'],
 ['Imbuhan "-isme" dalam "patriotisme" membawa maksud ___.', 'fahaman atau semangat', ['orang', 'tempat', 'alat'], '-isme menunjukkan fahaman atau aliran.'] ],
tf: [['"Komunikasi" mengikut pola -tion menjadi -si.', 1, 'Communication menjadi komunikasi.'], ['"Analisa" ialah ejaan baku.', 0, 'Yang baku ialah "analisis".'], ['"Bahasa" berasal daripada bahasa Sanskrit.', 1, 'Ia sudah lama diserap.'], ['Semua kata pinjaman berasal daripada bahasa Inggeris.', 0, 'Terdapat juga pinjaman Arab, Sanskrit, Tamil dan lain-lain.'], ['Dalam "mengkritik", huruf k tidak luluh.', 1, 'Ia mengandungi gugus konsonan kr.'], ['Akhiran "-is" boleh menunjukkan orang.', 1, 'Contohnya novelis.']],
k: [['Rakan kamu menulis "Program ini best dan sangat happening". Cara terbaik memperbaikinya dalam karangan rasmi ialah ___.', '"Program ini menarik dan meriah"', ['"Program ini best sangat"', '"Program ini heppening"', '"Program ini cool"'], 'Gunakan perkataan Melayu apabila padanannya sudah ada.'],
 ['Bahasa Melayu mempunyai banyak kata Arab dalam bidang agama dan ilmu. Apakah kesimpulan yang munasabah?', 'Penyebaran Islam mempengaruhi kosa kata Melayu', ['Bahasa Arab berasal daripada Melayu', 'Bahasa Melayu tiada kata asli', 'Orang Melayu tidak berdagang'], 'Kata pinjaman mencerminkan hubungan sejarah.'],
 ['Antara perkataan berikut, yang manakah paling tepat menggantikan "download" dalam tulisan rasmi?', 'muat turun', ['donlod', 'turunkan', 'ambil naik'], 'Istilah Melayu "muat turun" sudah diterima.']] },

{ id: 'hubung', icon: '⛓️', title: 'Kata Hubung',
n: `
**Kata hubung** menyambungkan perkataan, frasa atau klausa.
# Kata hubung gabungan
Menyambung klausa yang **setara**: **dan, atau, tetapi, serta, malahan, sambil, lalu, kemudian, manakala**
# Kata hubung pancangan
Menyambung klausa kecil kepada klausa utama.
|Jenis|Kata hubung|Contoh|
|**Relatif**|yang|Buku **yang** tebal itu mahal.|
|**Komplemen**|bahawa, untuk|Dia berkata **bahawa** dia sakit.|
|**Keterangan**|kerana, jika, supaya, walaupun, apabila, sejak, hingga, agar|Kami bertolak awal **supaya** tidak lewat.|
# Maksud kata hubung keterangan
- **Sebab**: kerana, oleh sebab
- **Syarat**: jika, kalau, sekiranya
- **Tujuan**: supaya, agar, untuk
- **Pertentangan**: walaupun, meskipun, sungguhpun
- **Akibat**: hingga, sehingga, sampai
- **Waktu**: apabila, ketika, sejak, setelah
# manakala atau apabila?
- **manakala**: membandingkan dua perkara. "Ali membaca, **manakala** Abu melukis."
- **apabila**: menunjukkan waktu. "**Apabila** hujan turun, kami berhenti."
~ "Walaupun dia miskin tetapi dia pemurah" salah. Gunakan **satu** kata hubung sahaja.
~ "Manakala" tidak boleh memulakan ayat.
? Apakah kesan jika "kerana" ditukar kepada "walaupun" dalam "Dia hadir kerana hujan"?|Hubungan sebab bertukar menjadi pertentangan. Maksud ayat berubah sama sekali.`,
p: [
 { q: 'Apakah hubungan yang ditunjukkan oleh kata hubung <b>{c}</b>?', i: [
  ['kerana', 'Sebab'], ['sekiranya', 'Syarat'], ['agar', 'Tujuan'], ['meskipun', 'Pertentangan'], ['sehingga', 'Akibat'], ['ketika', 'Waktu|masa'], ['sungguhpun', 'Pertentangan'] ] },
 { q: 'Apakah jenis kata hubung yang bergaris: "<b>{c}</b>"?', o: 1, x: ['Kata sendi nama'], i: [
  ['Rumah <u>yang</u> usang itu dibaiki.', 'Pancangan relatif'], ['Dia percaya <u>bahawa</u> usahanya akan berjaya.', 'Pancangan komplemen'], ['Dia bangun <u>lalu</u> membuka tingkap.', 'Gabungan'], ['Kami berhenti <u>kerana</u> penat.', 'Pancangan keterangan'], ['Adik menyanyi <u>dan</u> menari.', 'Gabungan'] ] } ],
e: [
 ['Dia berusaha gigih ___ beberapa kali gagal.', 'walaupun', ['supaya', 'kerana itu', 'bahawa'], 'Terdapat pertentangan antara gagal dengan usaha.'],
 ['Kakak memasak di dapur, ___ abang membersihkan halaman.', 'manakala', ['apabila', 'bahawa', 'supaya'], '"Manakala" membandingkan dua perbuatan serentak.'],
 ['Pilih ayat yang gramatis.', 'Meskipun hujan lebat, perlawanan itu diteruskan.', ['Meskipun hujan lebat tetapi perlawanan itu diteruskan.', 'Meskipun hujan lebat namun begitu perlawanan itu diteruskan.', 'Tetapi hujan lebat, perlawanan itu diteruskan.'], 'Satu kata hubung pertentangan sudah mencukupi.'],
 ['___ loceng berbunyi, semua murid beratur.', 'Apabila', ['Manakala', 'Bahawa', 'Malahan'], '"Apabila" menunjukkan waktu.'],
 ['Kami menjimatkan elektrik ___ bil bulanan berkurang.', 'supaya', ['walaupun', 'sungguhpun', 'sejak'], '"Supaya" menunjukkan tujuan.'],
 ['Pengetua memaklumkan ___ sekolah akan ditutup pada hari Isnin.', 'bahawa', ['kerana', 'yang', 'agar supaya'], '"Bahawa" memperkenalkan komplemen.'] ],
tf: [['"Manakala" sesuai memulakan ayat.', 0, '"Manakala" menyambung dua klausa.'], ['"Dan" ialah kata hubung gabungan.', 1, 'Ia menyambung unsur setara.'], ['"Jika" menunjukkan syarat.', 1, 'Contohnya "Jika rajin, kamu berjaya".'], ['"Walaupun ... tetapi" ialah pasangan yang betul.', 0, 'Pilih salah satu.'], ['"Yang" ialah kata hubung relatif.', 1, 'Ia menerangkan kata nama di hadapannya.'], ['"Agar" menunjukkan sebab.', 0, '"Agar" menunjukkan tujuan.']],
k: [['Gabungkan "Dia sakit. Dia tetap hadir." tanpa mengubah maksud.', 'Dia tetap hadir walaupun sakit.', ['Dia tetap hadir kerana sakit.', 'Dia tetap hadir supaya sakit.', 'Dia tetap hadir jika sakit.'], 'Kehadirannya bertentangan dengan keadaannya.'],
 ['Kontrak menyatakan "Bayaran dibuat setelah kerja siap". Apakah maksudnya?', 'Kerja mesti siap dahulu', ['Bayaran dibuat dahulu', 'Bayaran tidak perlu', 'Kerja dan bayaran serentak'], '"Setelah" menunjukkan urutan waktu.'],
 ['Ayat manakah mempunyai hubungan akibat?', 'Angin bertiup kencang sehingga bumbung rumah tercabut.', ['Angin bertiup kencang ketika kami tiba.', 'Jika angin kencang, tutup tingkap.', 'Angin bertiup kencang tetapi nyaman.'], '"Sehingga" menunjukkan akibat.']] },

{ id: 'sendi', icon: '📍', title: 'Kata Sendi Nama',
n: `
**Kata sendi nama** hadir di hadapan frasa nama untuk membentuk frasa sendi nama.
# Penggunaan utama
|Kata sendi|Digunakan untuk|Contoh|
|**di**|Tempat|di sekolah|
|**ke**|Arah atau tempat dituju|ke bandar|
|**dari**|Tempat, arah, waktu|dari utara, dari semalam|
|**daripada**|Manusia, sumber, bahan, perbandingan, pencegahan|daripada kaca, melindungi daripada hujan|
|**pada**|Waktu, tempat pada badan, keterangan|pada petang, pada dinding|
|**kepada**|Penerima, perubahan, bahagian|kepada guru, dibahagikan kepada tiga|
|**bagi, untuk**|Kegunaan, wakil|ubat untuk batuk|
|**dengan**|Cara, alat, bersama|dengan pisau|
|**tentang**|Perkara yang dibincangkan|tentang alam|
|**terhadap**|Sasaran sikap atau tindakan|kasih terhadap ibu|
|**dalam**|Keadaan, tempoh, bidang|dalam kegelapan, dalam sejarah|
# dalam atau di dalam?
- **dalam**: tidak nyata. "dalam perbincangan", "dalam hati"
- **di dalam**: ruang yang nyata. "di dalam almari"
~ "Di zaman ini" dan "di masa lapang" salah. Gunakan **pada**: "pada zaman ini", "pada masa lapang".
~ "Dalam kalangan" betul. "Di kalangan" tidak tepat.
? Mengapakah "perubahan dari ulat ke rama-rama" kurang tepat?|Perubahan keadaan menggunakan "daripada ... kepada": "daripada ulat kepada rama-rama".`,
p: [
 { q: 'Isi dengan kata sendi nama yang tepat: <b>{c}</b>', i: [
  ['Kek itu dibahagikan ___ lapan bahagian.', 'kepada'], ['Kami berkunjung ke rumah datuk ___ hari Ahad.', 'pada'], ['Payung melindungi kita ___ panas matahari.', 'daripada'], ['Layang-layang itu bergerak ___ arah timur.', 'ke|dari'], ['Dia memotong tali itu ___ gunting.', 'dengan'], ['Sikapnya ___ rakan sangat baik.', 'terhadap'], ['Air berubah daripada cecair ___ wap.', 'kepada'], ['Isu ini hangat dibincangkan ___ kalangan remaja.', 'dalam'] ] } ],
e: [
 ['___ masa lapang, saya membaca komik.', 'Pada', ['Di', 'Ke', 'Oleh'], 'Waktu menggunakan "pada".'],
 ['Pilih ayat yang gramatis.', 'Dalam mesyuarat itu, mereka membuat keputusan penting.', ['Di dalam mesyuarat itu, mereka membuat keputusan penting.', 'Di mesyuarat dalam itu, mereka membuat keputusan penting.', 'Pada dalam mesyuarat itu, mereka membuat keputusan penting.'], 'Mesyuarat ialah acara, bukan ruang fizikal.'],
 ['Meja itu diperbuat ___ kayu jati.', 'daripada', ['dari', 'dengan dari', 'pada'], 'Bahan asal menggunakan "daripada".'],
 ['Buku itu ditulis ___ sejarah kampung kami.', 'tentang', ['pada', 'ke', 'kepada'], '"Tentang" menunjukkan perkara yang dibincangkan.'],
 ['Duit syiling itu disimpan ___ tabung.', 'di dalam', ['dalam pada', 'pada di', 'ke di'], 'Tabung ialah ruang yang nyata.'] ],
tf: [['"Dalam kalangan murid" ialah frasa yang tepat.', 1, 'Kalangan bukan ruang yang nyata.'], ['"Di zaman moden" ialah frasa yang tepat.', 0, 'Yang betul: "pada zaman moden".'], ['"Dari Johor" betul kerana Johor tempat.', 1, '"Dari" digunakan untuk tempat.'], ['"Daripada" digunakan untuk arah.', 0, 'Arah menggunakan "dari".'], ['"Terhadap" menunjukkan sasaran sikap.', 1, 'Contohnya "sayang terhadap alam".'], ['"Dihantar kepada Kuantan" ialah frasa yang tepat.', 0, 'Tempat menggunakan "ke".']],
k: [['Ayat manakah bermaksud Hana ialah penerima?', 'Surat itu dihantar kepada Hana.', ['Surat itu daripada Hana.', 'Surat itu tentang Hana.', 'Surat itu oleh Hana.'], '"Kepada" menunjukkan penerima.'],
 ['Pilih pasangan yang tepat bagi "berubah ___ malas ___ rajin".', 'daripada, kepada', ['dari, ke', 'daripada, ke', 'dari, pada'], 'Perubahan keadaan menggunakan "daripada ... kepada".'],
 ['Tajuk manakah menggunakan kata sendi dengan tepat?', 'Kepentingan Sukan dalam Kehidupan Remaja', ['Kepentingan Sukan di Dalam Kehidupan Remaja', 'Kepentingan Sukan pada di Kehidupan Remaja', 'Kepentingan Sukan ke Kehidupan Remaja'], '"Kehidupan" bukan ruang yang nyata.']] },

{ id: 'imbuhkerja', icon: '⚙️', title: 'Imbuhan Kata Kerja dan Peluluhan',
n: `
# Imbuhan kata kerja
|Imbuhan|Fungsi|Contoh|
|**meN-**|Perbuatan aktif|membaca, menulis, mengejar|
|**beR-**|Mempunyai, memakai, melakukan|berbaju, bertani|
|**teR-**|Tidak sengaja, dapat, keadaan|terpijak, terangkat|
|**di-**|Pasif|dibaca|
|**ke-...-an**|Mengalami|kehujanan, kecurian|
|**beR-...-an**|Berbalas atau berulang|berpelukan, bersalaman|
|**beR-...-kan**|Menjadikan sesuatu sebagai|berbantalkan lengan|
|**memper-**|Menjadikan lebih atau sebagai|memperindah|
# Peluluhan k, p, s, t
Huruf **k, p, s, t** luluh apabila menerima meN- atau peN-.
|Kata dasar|Kata kerja|
|kira|**mengira**|
|pukul|**memukul**|
|susun|**menyusun**|
|tolong|**menolong**|
# Yang tidak luluh
- **Gugus konsonan**: mengkritik, memproses, menstruktur
- **Kata pinjaman**: mempopularkan, mentadbir
- **Huruf c, j, d, z, sy**: mencuci, menjual, mendengar, menziarahi, mensyaratkan
- **Kata dasar satu suku kata**: mengecat, mengepam
~ "Menyuci" salah. Yang betul: **mencuci**. Huruf c tidak luluh.
? Apakah beza "termakan" dengan "dimakan"?|"Termakan" menunjukkan perbuatan tidak sengaja. "Dimakan" ialah ayat pasif biasa.`,
p: [
 { q: 'Tambah awalan meN- pada kata dasar <b>{c}</b>.', i: [
  ['susun', 'menyusun'], ['pukul', 'memukul'], ['cuci', 'mencuci'], ['proses', 'memproses'], ['kira', 'mengira'], ['kritik', 'mengkritik'], ['cat', 'mengecat'], ['tolong', 'menolong'], ['ziarah (dengan -i)', 'menziarahi'], ['syarat (dengan -kan)', 'mensyaratkan'] ] },
 { q: 'Apakah maksud imbuhan dalam <b>{c}</b>?', o: 1, x: ['Menjadikan lebih'], i: [
  ['terpijak', 'Tidak sengaja'], ['kecurian', 'Mengalami sesuatu'], ['bersalaman', 'Perbuatan berbalas'], ['berkaca mata', 'Memakai'], ['kehujanan', 'Mengalami sesuatu'], ['tersilap', 'Tidak sengaja'] ] } ],
e: [
 ['Rumah Encik Ravi ___ ketika dia bercuti.', 'kecurian', ['tercuri-curian', 'mencuri', 'berpencuri'], '"Kecurian" bermaksud mengalami kejadian dicuri.'],
 ['Pengembara itu tidur ___ beg galasnya.', 'berbantalkan', ['membantal', 'terbantal', 'dibantali'], '"Berbantalkan" bermaksud menjadikan sesuatu sebagai bantal.'],
 ['Kilang itu ___ getah menjadi sarung tangan.', 'memproses', ['memeroses', 'menproses', 'mempross'], 'Gugus konsonan pr tidak luluh.'],
 ['Majlis itu diadakan untuk ___ suasana raya.', 'memeriahkan', ['mempermeriahkan', 'bermeriah', 'termeriah'], 'meN- + meriah + -kan.'],
 ['Tanpa disedari, dia ___ kaki orang di sebelahnya.', 'terpijak', ['memijaki', 'berpijak', 'pijakkan'], 'Ter- menunjukkan perbuatan tidak sengaja.'] ],
tf: [['Huruf s luluh dalam "menyapu".', 1, 'Kata dasarnya "sapu".'], ['"Menyuci pakaian" ialah bentuk yang betul.', 0, 'Yang betul: "mencuci".'], ['"Mengkritik" betul kerana kr ialah gugus konsonan.', 1, 'Gugus konsonan tidak luluh.'], ['"Kehausan" bermaksud mengalami rasa haus.', 1, 'Ke-...-an menunjukkan mengalami.'], ['"Mengecat" menggunakan awalan menge-.', 1, 'Kata dasarnya satu suku kata.'], ['Huruf t kekal dalam "menulis".', 0, 'Kata dasarnya "tulis"; t luluh.']],
k: [['Pesuruh berkata, "Pasu itu terpecah oleh saya." Apakah yang ditekankan?', 'Kejadian itu tidak disengajakan', ['Pasu itu mahal', 'Dia bangga', 'Pasu itu masih elok'], 'Ter- menunjukkan perbuatan tidak sengaja.'],
 ['Perkataan baharu "skrol" menerima awalan meN- dan akhiran -kan. Bentuk yang munasabah ialah ___.', 'menskrolkan', ['menyekrolkan', 'mengkrolkan', 'mekrolkan'], 'Gugus konsonan pada kata pinjaman tidak luluh.'],
 ['Apakah beza "berkawan" dengan "mengawani"?', 'Yang kedua memerlukan objek', ['Yang pertama memerlukan objek', 'Kedua-duanya pasif', 'Tiada beza langsung'], '"Mengawani seseorang" ialah kata kerja transitif.']] },

{ id: 'imbuhadj', icon: '✨', title: 'Imbuhan Kata Adjektif',
n: `
# Imbuhan kata adjektif Melayu
|Imbuhan|Contoh|Maksud|
|**teR-**|tertinggi, terbaik|Paling|
|**se-**|setinggi, secantik|Sama|
|**ke-...-an**|kemelayuan, kebaratan|Bersifat|
|**-em-, -in-**|gemilang, sinambung|Sisipan|
# Imbuhan pinjaman
|Bahasa|Imbuhan|Contoh|
|**Sanskrit**|maha-|Mahakuasa, mahasiswa|
|**Arab**|bi-, -i, -wi, -iah|duniawi, badani, alamiah|
|**Inggeris**|anti-, pro-, sub-, -al, -ik, -is, -if|antidadah, rasional, saintifik, praktis, aktif|
# Contoh dalam ayat
- Pemikirannya sangat **rasional**.
- Kita perlu mengimbangi kehidupan **duniawi** dengan **ukhrawi**.
- Dasar itu bersifat **proaktif**.
! **Maha** dieja bercantum dengan kata dasar tunggal (**Mahakuasa**), tetapi terpisah jika kata itu berimbuhan (**Maha Pengasih**).
~ "Paling terbaik" salah kerana ter- sudah bermaksud paling.
? Apakah kesan awalan "anti-" pada "antirasuah"?|Maksudnya menentang rasuah.`,
p: [
 { q: 'Apakah kata yang bermaksud <b>{c}</b>?', i: [
  ['menentang dadah', 'antidadah'], ['berkaitan dengan dunia', 'duniawi'], ['paling baik', 'terbaik'], ['sama tinggi', 'setinggi|sama tinggi'], ['mengikut kaedah sains', 'saintifik'], ['berkaitan dengan akhirat', 'ukhrawi'], ['menggunakan akal yang waras', 'rasional'] ] },
 { q: 'Daripada bahasa manakah imbuhan dalam <b>{c}</b> berasal?', o: 1, x: ['Portugis', 'Tamil'], i: [ ['mahasiswa', 'Sanskrit'], ['alamiah', 'Arab'], ['rasional', 'Inggeris'], ['duniawi', 'Arab'], ['antirasuah', 'Inggeris'] ] } ],
e: [
 ['Penjelasan yang berasaskan fakta itu sangat ___.', 'rasional', ['rasionalisme', 'rasionalis', 'merasionalkan'], 'Kata adjektif diperlukan selepas "sangat".'],
 ['Pasukan sekolah kami menghasilkan persembahan yang ___.', 'terbaik', ['paling terbaik', 'lebih terbaik', 'terbaik sekali-kali'], 'Ter- sudah bermaksud paling.'],
 ['Kempen ___ itu mendapat sokongan masyarakat.', 'antirokok', ['kontrarokok', 'prorokok', 'subrokok'], '"Anti-" bermaksud menentang.'],
 ['Pilih ejaan yang betul.', 'Mahakuasa', ['Maha kuasa', 'Maha-kuasa', 'mahaKuasa'], 'Maha dieja bercantum dengan kata dasar tunggal.'] ],
tf: [['"Terkaya" bermaksud paling kaya.', 1, 'Ter- pada kata adjektif bermaksud paling.'], ['"-iah" ialah imbuhan daripada bahasa Arab.', 1, 'Contohnya "ilmiah".'], ['"Prokerajaan" bermaksud menentang kerajaan.', 0, '"Pro-" bermaksud menyokong.'], ['"Secantik" bermaksud paling cantik.', 0, 'Maksudnya sama cantik.'], ['"Aktif" ialah kata adjektif.', 1, 'Contohnya "murid yang aktif".'], ['"Kebaratan" boleh bermaksud bersifat Barat.', 1, 'Biasanya digandakan: "kebarat-baratan".']],
k: [['Penulis mahu menyatakan sokongan kepada alam sekitar dalam satu kata. Kata yang sesuai ialah ___.', 'proalam', ['antialam', 'subalam', 'alamiah'], '"Pro-" bermaksud menyokong.'],
 ['Mengapakah "sangat tertinggi" tidak sesuai?', 'Dua penanda tahap digunakan bersama', ['"Tertinggi" kata nama', '"Sangat" kata nafi', 'Ejaannya salah'], 'Ter- sudah menunjukkan tahap penghabisan.'],
 ['Laporan makmal perlu bersifat ___ supaya hasilnya dipercayai.', 'saintifik', ['duniawi', 'kebudak-budakan', 'terkaya'], 'Laporan mesti mengikut kaedah sains.']] },

{ id: 'frasakerja', icon: '🧠', title: 'Frasa Kerja dan Frasa Sendi Nama',
n: `
# Frasa kerja (FK)
Kata intinya ialah kata kerja.
|Binaan|Contoh|
|Kata kerja tak transitif|**menangis**|
|Kata kerja + pelengkap|**menjadi** guru|
|Kata kerja + objek|**membaca** novel|
|Kata kerja + dua objek|**membelikan** adik basikal|
|Kata bantu + FK|**sedang** membaca novel|
# Frasa sendi nama (FSN)
Bermula dengan kata sendi nama.
|Binaan|Contoh|
|Sendi + FN|**di** pasar|
|Sendi + kata arah + FN|**di dalam** almari|
|Sendi + FN + keterangan|**ke** pekan pada waktu pagi|
# Fungsi FSN
- **Predikat**: Hadiah itu **untuk ibu**.
- **Penerang kata nama**: Ucapan **daripada pengetua** itu ringkas.
- **Keterangan**: Mereka berjalan **ke perpustakaan**.
- **Pelengkap**: Dia berada **di hospital**.
~ Kata arah perlukan kata sendi nama jika menunjukkan tempat. "Buku itu atas meja" sepatutnya "Buku itu **di atas** meja".
? Bagaimanakah kamu membezakan FK dengan FSN sebagai predikat?|Lihat kata pertama predikat selepas kata bantu. Jika kata kerja, ia FK. Jika kata sendi, ia FSN.`,
p: [
 { q: 'Apakah jenis frasa <b>{c}</b>?', o: 1, i: [
  ['sedang menyiram pokok', 'Frasa kerja'], ['daripada datuk', 'Frasa sendi nama'], ['tiga buah kereta', 'Frasa nama'], ['sungguh menarik', 'Frasa adjektif'], ['di sebelah masjid', 'Frasa sendi nama'], ['telah menjadi jurutera', 'Frasa kerja'], ['guru muda itu', 'Frasa nama'], ['terlalu letih', 'Frasa adjektif'] ] },
 { q: 'Apakah fungsi frasa bergaris: <b>{c}</b>', o: 1, x: ['Subjek'], i: [
  ['Kunci itu <u>di dalam laci</u>.', 'Predikat'], ['Surat <u>daripada peguam</u> itu penting.', 'Penerang'], ['Kami bersukan <u>di stadium</u>.', 'Keterangan'], ['Ibu berada <u>di pejabat</u>.', 'Pelengkap'] ] } ],
e: [
 ['Pilih ayat yang gramatis.', 'Kasut saya di bawah kerusi.', ['Kasut saya bawah kerusi.', 'Kasut saya dibawah kerusi.', 'Kasut saya ke bawah di kerusi.'], 'Kata arah didahului kata sendi "di" yang ditulis terpisah.'],
 ['Predikat ayat "Nenek menghadiahi cucunya seutas rantai" ialah ___.', 'menghadiahi cucunya seutas rantai', ['Nenek', 'seutas rantai', 'cucunya'], 'Predikat ialah frasa kerja dengan dua objek.'],
 ['Ayat manakah berpredikat frasa sendi nama?', 'Tempat duduk itu untuk warga emas.', ['Warga emas itu duduk.', 'Tempat duduk itu selesa.', 'Itu tempat duduk.'], 'Predikatnya bermula dengan "untuk".'] ],
tf: [['Frasa kerja mempunyai kata inti kata kerja.', 1, 'Contohnya "sedang makan".'], ['"Di hadapan rumah" ialah frasa kerja.', 0, 'Itu frasa sendi nama.'], ['FSN boleh menjadi penerang kata nama.', 1, 'Contohnya "hadiah daripada ayah".'], ['"Buku itu atas meja" sudah gramatis.', 0, 'Yang betul: "di atas meja".'], ['Kata bantu boleh hadir di hadapan frasa kerja.', 1, 'Contohnya "akan pergi".']],
k: [['Ayat "Anak kucing jiran di atas pagar mengiau" boleh mengelirukan. Versi yang lebih jelas ialah ___.', 'Anak kucing jiran mengiau di atas pagar.', ['Jiran di atas pagar mengiau.', 'Di atas pagar jiran anak kucing.', 'Pagar jiran mengiau.'], 'Letakkan keterangan berhampiran kata kerja.'],
 ['Apakah beza "kek untuk ibu" dengan "kek daripada ibu"?', 'Yang pertama ibu penerima, yang kedua ibu pemberi', ['Kedua-duanya sama', 'Yang pertama ibu pemberi', 'Yang kedua ibu penerima'], 'Kata sendi menentukan peranan.'],
 ['Pilih ayat yang mengembangkan frasa kerja "membaca".', 'Dia sedang membaca novel sejarah dengan tekun.', ['Pembacaannya baik.', 'Bacaan itu panjang.', 'Pembaca itu tekun.'], 'Kata bantu, objek dan keterangan ditambah.']] },

{ id: 'majmuk', icon: '🧬', title: 'Ayat Majmuk',
n: `
**Ayat majmuk** terbentuk daripada **dua klausa atau lebih**.
# Tiga jenis
|Jenis|Ciri|Contoh|
|**Gabungan**|Klausa setara|Ali membaca **dan** Abu melukis.|
|**Pancangan**|Klausa utama + klausa kecil|Buku **yang dibelinya** mahal.|
|**Campuran**|Gabungan jenis di atas|Dia pulang **dan** tidur **kerana** penat.|
# Ayat majmuk pancangan
- **Relatif** (yang): Budak **yang berbaju biru** itu adik saya.
- **Komplemen** (bahawa, untuk): Dia menegaskan **bahawa** dia tidak bersalah.
- **Keterangan** (kerana, jika, supaya, walaupun...): Kami pulang **sebelum** senja.
# Mencerakinkan ayat majmuk
"Lelaki yang menolong ibu itu doktor."
- Lelaki itu doktor.
- Lelaki itu menolong ibu.
# Menggabungkan ayat
Buang kata yang berulang, kemudian pilih kata hubung mengikut maksud.
~ Dua ayat tidak boleh disambung dengan koma sahaja. "Hujan turun, kami berteduh" sebaiknya "Kami berteduh **kerana** hujan turun."
? Adakah "Ibu membeli ikan, sayur dan buah" ayat majmuk?|Ia berasal daripada tiga ayat dengan subjek dan kata kerja yang sama, jadi ia ayat majmuk gabungan yang unsur berulangnya digugurkan.`,
p: [
 { q: 'Apakah jenis ayat majmuk "<b>{c}</b>"?', o: 1, x: ['Ayat tunggal'], i: [
  ['Kakak menyapu lantai sambil abang mengelap tingkap.', 'Gabungan'], ['Novel yang dipinjamnya itu sudah hilang.', 'Pancangan relatif'], ['Beliau menyatakan bahawa projek itu berjaya.', 'Pancangan komplemen'], ['Kami membawa payung kerana cuaca mendung.', 'Pancangan keterangan'], ['Dia datang, tetapi saya sudah pulang.', 'Gabungan'], ['Jika kamu rajin, kamu akan berjaya.', 'Pancangan keterangan'] ] },
 { q: 'Pilih kata hubung untuk menggabungkan: <b>{c}</b>', i: [
  ['Dia lapar. Dia belum makan. (sebab)', 'kerana|sebab'], ['Kereta itu lama. Kereta itu masih elok. (pertentangan)', 'tetapi|walaupun|namun'], ['Murid itu menang. Murid itu adik saya. (relatif)', 'yang'], ['Kami belajar. Kami mahu lulus. (tujuan)', 'supaya|untuk|agar'], ['Saya memasak. Kakak mencuci. (serentak)', 'manakala|sambil|dan'] ] } ],
e: [
 ['Gabungkan: "Guru itu tegas. Guru itu disayangi murid."', 'Guru yang tegas itu disayangi murid.', ['Guru itu tegas disayangi murid yang.', 'Guru itu tegas kerana guru itu disayangi murid tetapi.', 'Yang guru tegas itu murid sayangi.'], 'Subjek yang sama digabungkan dengan "yang".'],
 ['Cerakinkan: "Basikal yang rosak itu milik Hadi."', 'Basikal itu rosak. Basikal itu milik Hadi.', ['Basikal itu rosak kerana Hadi.', 'Hadi rosak. Basikal milik.', 'Basikal itu baharu. Hadi rosakkannya.'], 'Setiap klausa menjadi satu ayat tunggal.'],
 ['Pilih ayat majmuk campuran.', 'Dia bangun awal dan bersarapan sebelum bertolak ke sekolah.', ['Dia bangun awal.', 'Dia bangun awal dan bersarapan.', 'Dia bertolak ke sekolah.'], 'Terdapat gabungan "dan" serta keterangan "sebelum".'] ],
tf: [['Ayat majmuk mempunyai sekurang-kurangnya dua klausa.', 1, 'Ayat tunggal satu klausa sahaja.'], ['"Yang" membentuk ayat majmuk pancangan relatif.', 1, 'Ia menerangkan kata nama.'], ['Klausa dalam ayat gabungan tidak setara.', 0, 'Klausanya setara.'], ['"Bahawa" membentuk pancangan komplemen.', 1, 'Contohnya "percaya bahawa".'], ['Koma sahaja cukup untuk menggabungkan dua ayat dalam tulisan rasmi.', 0, 'Kata hubung diperlukan.']],
k: [['Karangan yang penuh dengan ayat tunggal pendek terasa tersekat-sekat. Cara terbaik memperbaikinya ialah ___.', 'menggabungkan idea yang berkaitan menjadi ayat majmuk', ['membuang semua tanda baca', 'mengulang setiap ayat', 'menukar semua ayat kepada ayat tanya'], 'Variasi ayat melancarkan bacaan.'],
 ['"Pekerja yang cuai itu dipecat" berbeza daripada "Pekerja itu dipecat kerana cuai" kerana ayat kedua ___.', 'menekankan sebab dipecat', ['tidak menyebut kecuaian', 'bukan ayat majmuk', 'tiada subjek'], '"Kerana" menonjolkan hubungan sebab.'],
 ['Berapakah klausa dalam "Saya tahu bahawa dia pulang kerana ibunya sakit"?', 'Tiga', ['Satu', 'Dua', 'Lima'], 'Saya tahu; dia pulang; ibunya sakit.']] },

{ id: 'aktifpasif', icon: '🔄', title: 'Ayat Aktif, Pasif dan Songsang',
n: `
# Ayat aktif dan pasif
- **Ayat aktif** mengutamakan pelaku: "Murid **membersihkan** kelas."
- **Ayat pasif** mengutamakan perkara yang dikenai perbuatan: "Kelas **dibersihkan** oleh murid."
# Cara memasifkan ayat
|Pelaku|Bentuk pasif|Contoh|
|**Orang ketiga** atau nama|di- + kata kerja (+ oleh)|Surat itu **dibaca oleh** Lim.|
|**Orang pertama**|kata ganti + kata dasar|Surat itu **saya baca**.|
|**Orang kedua**|kata ganti + kata dasar|Surat itu **kamu baca**.|
# Pasif yang lain
- **beR-**: Pakaian itu sudah **berjahit**.
- **teR-**: Batu itu **terangkat** olehnya.
- **ke-...-an**: Rumahnya **kecurian**.
- **kena**: Budak itu **kena marah**.
# Susunan songsang
Predikat atau sebahagian predikat didahulukan untuk penegasan.
- Biasa: Dia sudah pulang ke kampung.
- Songsang: **Sudah pulang** dia ke kampung.
- Songsang: **Ke kampung** dia pulang.
! "Oleh" boleh digugurkan jika pelaku terletak betul-betul selepas kata kerja pasif: "dibaca Lim".
~ "Buku itu telah dibaca oleh saya" bukan bentuk yang baik. Tulis "Buku itu **telah saya baca**". Kata bantu hadir sebelum kata ganti nama.
? Bilakah penulis berita memilih ayat pasif?|Apabila mangsa atau hasil lebih penting daripada pelaku, atau pelakunya tidak diketahui.`,
p: [
 { q: 'Tukarkan kepada ayat pasif: <b>{c}</b>', i: [
  ['Saya sudah membaca surat itu.', 'Surat itu sudah saya baca'], ['Polis menahan pencuri itu.', 'Pencuri itu ditahan oleh polis|pencuri itu ditahan polis'], ['Kamu mesti menyiapkan tugasan ini.', 'Tugasan ini mesti kamu siapkan'], ['Tukang masak menyediakan hidangan.', 'Hidangan disediakan oleh tukang masak|hidangan disediakan tukang masak'], ['Kami akan menghantar borang itu.', 'Borang itu akan kami hantar'] ] },
 { q: 'Tukarkan kepada susunan biasa: <b>{c}</b>', i: [
  ['Sangat indah pemandangan di situ.', 'Pemandangan di situ sangat indah'], ['Di dalam laci kunci itu.', 'Kunci itu di dalam laci'], ['Sedang menunggu mereka di stesen.', 'Mereka sedang menunggu di stesen'], ['Guru yang berdedikasi beliau.', 'Beliau guru yang berdedikasi'] ] } ],
e: [
 ['Pilih ayat pasif yang gramatis.', 'Tawaran itu telah saya terima.', ['Tawaran itu saya telah terima.', 'Tawaran itu telah diterima oleh saya.', 'Tawaran itu telah saya menerima.'], 'Kata bantu hadir sebelum kata ganti nama diri orang pertama.'],
 ['Pilih ayat susunan songsang.', 'Lama sungguh dia menunggu.', ['Dia menunggu lama.', 'Dia sungguh penyabar.', 'Penantiannya lama.'], 'Predikat atau keterangan didahulukan.'],
 ['Ayat aktif bagi "Rumah itu dilanda ribut" ialah ___.', 'Ribut melanda rumah itu.', ['Rumah itu melanda ribut.', 'Ribut dilanda rumah itu.', 'Rumah itu ribut.'], 'Pelaku dalam ayat pasif menjadi subjek ayat aktif.'],
 ['Pilih ayat yang menggugurkan "oleh" dengan betul.', 'Kuih itu dimakan adik dengan lahap.', ['Kuih itu dimakan dengan lahap adik.', 'Kuih itu makan adik dengan lahap.', 'Kuih itu dimakan dengan adik lahap.'], 'Pelaku mesti terletak betul-betul selepas kata kerja pasif.'] ],
tf: [['"Surat itu saya tulis" ialah ayat pasif.', 1, 'Pelakunya orang pertama.'], ['"Oleh" wajib digunakan dalam semua ayat pasif.', 0, 'Ia boleh digugurkan jika pelaku terletak selepas kata kerja.'], ['Ayat songsang digunakan untuk penegasan.', 1, 'Bahagian yang penting didahulukan.'], ['"Buku itu saya sudah baca" gramatis.', 0, 'Yang betul: "Buku itu sudah saya baca".'], ['Ayat aktif mengutamakan pelaku.', 1, 'Pelaku menjadi subjek.']],
k: [['Tajuk berita "Dua Lelaki Diselamatkan" menggunakan ayat pasif supaya ___.', 'perhatian tertumpu pada mangsa', ['pelaku ditonjolkan', 'ayat menjadi panjang', 'berita menjadi soalan'], 'Subjek ayat pasif ialah perkara yang dikenai perbuatan.'],
 ['Pengarang cerpen menulis "Terdiam seketika Pak Leman mendengar berita itu." Kesannya ialah ___.', 'reaksi watak lebih ditekankan', ['ayat menjadi salah', 'watak hilang', 'masa berubah'], 'Susunan songsang mendahulukan "terdiam".'],
 ['Ayat "Pokok itu ditanam" tidak menyebut pelaku. Bilakah hal ini sesuai?', 'Apabila pelaku tidak diketahui atau tidak penting', ['Apabila ayat mesti salah', 'Apabila pelaku ialah saya', 'Apabila objek tiada'], 'Ayat pasif membolehkan pelaku digugurkan.']] },

{ id: 'kesalahan3', icon: '🛠️', title: 'Penyuntingan: Kesalahan Ayat',
n: `
# Kesalahan yang perlu dikesan
|Salah|Betul|
|Bagi mengelakkan **dari** jatuh|Bagi mengelakkan **daripada** jatuh|
|Dia **adalah merupakan** ketua|Dia **ialah** ketua|
|tempat **di mana** saya belajar|tempat saya belajar|
|Beliau **mengucapkan** ribuan terima kasih **di atas** sokongan|Beliau mengucapkan ribuan terima kasih **atas** sokongan|
|**Oleh kerana** hujan|**Oleh sebab** hujan|
|setiap murid-murid|**setiap murid**|
|masing-masing murid|**murid masing-masing** atau **setiap murid**|
# Ayat tergantung
"Dengan adanya kempen ini menyedarkan masyarakat." Ayat ini **tiada subjek**.
Betul: "**Kempen ini** menyedarkan masyarakat."
# Langkah menyunting petikan
- Baca keseluruhan petikan dahulu.
- Semak **imbuhan**, **kata sendi**, **penanda jamak**, **kata hubung** dan **ejaan**.
- Tulis kesalahan dan pembetulannya. Jangan salin semula seluruh ayat jika tidak diminta.
~ "Di mana" ialah kata tanya. Jangan gunakan untuk menyambung ayat seperti "where" dalam bahasa Inggeris.
? Mengapakah "Dalam laporan itu menyatakan..." salah?|Kata sendi "dalam" menyebabkan ayat hilang subjek. Yang betul: "Laporan itu menyatakan..."`,
p: [
 { q: 'Betulkan frasa atau ayat: <b>{c}</b>', i: [
  ['Oleh kerana', 'Oleh sebab'], ['setiap murid-murid', 'setiap murid'], ['adalah merupakan', 'ialah|merupakan'], ['terima kasih di atas sokongan', 'terima kasih atas sokongan'], ['mengelakkan dari bahaya', 'mengelakkan daripada bahaya'], ['rumah di mana saya tinggal', 'rumah yang saya diami|rumah tempat saya tinggal|rumah saya tinggal'] ] } ],
e: [
 ['Pilih ayat yang gramatis.', 'Kajian itu menunjukkan remaja kurang tidur.', ['Dalam kajian itu menunjukkan remaja kurang tidur.', 'Daripada kajian itu menunjukkan remaja kurang tidur.', 'Melalui kajian itu menunjukkan remaja kurang tidur.'], 'Ayat mesti mempunyai subjek yang jelas.'],
 ['Pilih ayat yang gramatis.', 'Setiap pelajar menerima sebuah buku.', ['Setiap pelajar-pelajar menerima sebuah buku.', 'Masing-masing pelajar-pelajar menerima sebuah buku.', 'Setiap para pelajar menerima sebuah buku.'], '"Setiap" merujuk satu demi satu.'],
 ['Kesalahan dalam "Beliau adalah merupakan jurutera yang berpengalaman" ialah ___.', 'adalah merupakan', ['Beliau', 'jurutera', 'berpengalaman'], 'Gunakan "ialah" atau "merupakan".'],
 ['Pilih ayat yang gramatis.', 'Oleh sebab jalan sesak, mereka tiba lewat.', ['Oleh kerana jalan sesak, mereka tiba lewat.', 'Oleh sebab jalan sesak oleh itu mereka tiba lewat.', 'Kerana jalan sesak sebab mereka tiba lewat.'], 'Ungkapan yang tepat ialah "oleh sebab".'] ],
tf: [['"Dengan adanya program ini menggalakkan murid membaca" ayat yang lengkap.', 0, 'Subjeknya hilang.'], ['"Terima kasih atas bantuan" ialah ungkapan yang tepat.', 1, '"Atas" bermaksud disebabkan oleh.'], ['"Di mana" boleh digunakan sebagai kata tanya.', 1, 'Contohnya "Di manakah rumahmu?"'], ['"Setiap orang-orang" gramatis.', 0, 'Yang betul: "setiap orang".'], ['"Mengelakkan daripada" ialah gabungan yang betul.', 1, '"Daripada" menunjukkan pencegahan.']],
k: [['Baiki ayat: "Bagi murid yang ingin menyertai diminta mendaftar."', 'Murid yang ingin menyertai diminta mendaftar.', ['Bagi murid diminta yang ingin menyertai mendaftar.', 'Bagi murid yang ingin menyertai adalah diminta mendaftar.', 'Murid diminta bagi menyertai mendaftar yang ingin.'], 'Buang "bagi" supaya "murid" menjadi subjek.'],
 ['Dalam satu petikan, "bersama-sama rakan-rakan" dibetulkan menjadi "bersama-sama rakan". Adakah pembetulan ini perlu?', 'Tidak, "rakan-rakan" tidak semestinya salah di situ', ['Ya, kata ganda sentiasa salah', 'Ya, "rakan" kata kerja', 'Ya, "bersama-sama" mesti dibuang'], 'Kata ganda hanya salah apabila hadir bersama penanda jamak.'],
 ['Pilih tajuk poster yang tiada kesalahan bahasa.', 'Bersama-sama Menjaga Alam Sekitar', ['Bersama Kita Menjaga Alam-Alam Sekitar', 'Jaga-lah Alam Sekitar Kita Semua-Semua', 'Demi Untuk Alam Sekitar'], 'Tajuk itu ringkas dan gramatis.']] },

{ id: 'peribahasa3', icon: '🌾', title: 'Peribahasa: Bidalan, Pepatah, Perbilangan',
n: `
# Jenis peribahasa
|Jenis|Ciri|Contoh|
|**Simpulan bahasa**|Dua patah kata atau lebih, maksud khusus|tulang belakang|
|**Perumpamaan**|Bermula dengan bagai, seperti, umpama|bagai aur dengan tebing|
|**Bidalan**|Mengandungi nasihat, sering bermula dengan jangan, biar, kalau|jangan disangka air yang tenang tiada buaya|
|**Pepatah**|Berpatah-patah, berkaitan adat|biar mati anak, jangan mati adat|
|**Perbilangan**|Berpasangan dan berbilang|hidup dikandung adat, mati dikandung tanah|
# Peribahasa untuk Tingkatan 3
|Peribahasa|Maksud|
|**tulang belakang**|Orang yang menjadi harapan atau sokongan utama|
|**hendak seribu daya, tak hendak seribu dalih**|Orang yang mahu akan berusaha, yang enggan memberi alasan|
|**sikit-sikit, lama-lama jadi bukit**|Kumpulan yang sedikit akan menjadi banyak|
|**bapa borek anak rintik**|Sifat anak menurut bapanya|
|**harapkan pagar, pagar makan padi**|Orang yang dipercayai mengkhianati amanah|
|**alah bisa tegal biasa**|Kesukaran menjadi mudah apabila sudah biasa|
|**yang berat sama dipikul, yang ringan sama dijinjing**|Bekerjasama dalam semua keadaan|
|**sesal dahulu pendapatan, sesal kemudian tidak berguna**|Fikir sebelum bertindak|
~ "Sikit-sikit, lama-lama jadi bukit" juga ditulis "sedikit-sedikit, lama-lama menjadi bukit".
? Mengapakah "harapkan pagar" sesuai untuk pengawal yang mencuri?|Pagar sepatutnya melindungi padi. Pengawal pula sepatutnya melindungi harta, tetapi dia mengkhianati amanah.`,
p: [
 { q: 'Peribahasa manakah yang bermaksud <b>{c}</b>?', i: [
  ['orang yang dipercayai mengkhianati amanah', 'harapkan pagar, pagar makan padi'], ['sifat anak menurut bapanya', 'bapa borek anak rintik'], ['kesukaran menjadi mudah kerana sudah biasa', 'alah bisa tegal biasa'], ['orang yang menjadi sokongan utama', 'tulang belakang'], ['yang mahu berusaha, yang enggan memberi alasan', 'hendak seribu daya, tak hendak seribu dalih'], ['bekerjasama dalam semua keadaan', 'yang berat sama dipikul, yang ringan sama dijinjing'], ['fikir sebelum bertindak', 'sesal dahulu pendapatan, sesal kemudian tidak berguna'], ['simpanan yang sedikit akhirnya menjadi banyak', 'sikit-sikit, lama-lama jadi bukit|sedikit-sedikit, lama-lama menjadi bukit'] ] },
 { q: 'Apakah jenis peribahasa "<b>{c}</b>"?', o: 1, x: ['Pepatah'], i: [ ['kaki bangku', 'Simpulan bahasa'], ['bagai isi dengan kuku', 'Perumpamaan'], ['jangan disangka air yang tenang tiada buaya', 'Bidalan'], ['hidup dikandung adat, mati dikandung tanah', 'Perbilangan'] ] } ],
e: [
 ['Bendahari persatuan yang diamanahkan menjaga dana didapati menyeleweng. Kejadian ini umpama ___.', 'harapkan pagar, pagar makan padi', ['alah bisa tegal biasa', 'bapa borek anak rintik', 'tulang belakang'], 'Orang yang dipercayai mengkhianati amanah.'],
 ['Pada mulanya Mei Ling takut berucap, tetapi kini dia yakin. Benarlah kata orang, ___.', 'alah bisa tegal biasa', ['harapkan pagar, pagar makan padi', 'bapa borek anak rintik', 'hidup dikandung adat'], 'Latihan menjadikan perkara sukar terasa mudah.'],
 ['Kapten itu ___ pasukan hoki sekolah.', 'tulang belakang', ['kaki bangku', 'bapa borek anak rintik', 'buah tangan'], 'Dia sokongan utama pasukan.'],
 ['Syukri menyimpan RM1 setiap hari dan kini mempunyai RM700. Amalannya bertepatan dengan ___.', 'sikit-sikit, lama-lama jadi bukit', ['harapkan pagar, pagar makan padi', 'alah bisa tegal biasa', 'biar mati anak, jangan mati adat'], 'Simpanan kecil bertambah banyak.'] ],
tf: [['Bidalan lazimnya mengandungi nasihat.', 1, 'Ia sering bermula dengan "jangan", "biar" atau "kalau".'], ['"Bapa borek anak rintik" sentiasa memuji.', 0, 'Ia boleh digunakan untuk sifat baik atau buruk.'], ['"Kaki bangku" bermaksud orang yang tidak pandai bermain bola.', 1, 'Ia simpulan bahasa.'], ['"Tulang belakang" sebagai simpulan bahasa bermaksud anggota badan.', 0, 'Maksudnya sokongan utama.'], ['"Sesal dahulu pendapatan" mengingatkan kita supaya berfikir dahulu.', 1, 'Penyesalan kemudian tidak berguna.']],
k: [['Dua situasi: (i) murid memberi alasan tidak siap kerja; (ii) murid lain menyiapkannya walaupun bekalan elektrik terputus. Peribahasa yang merangkumi kedua-duanya ialah ___.', 'hendak seribu daya, tak hendak seribu dalih', ['sikit-sikit, lama-lama jadi bukit', 'bapa borek anak rintik', 'harapkan pagar, pagar makan padi'], 'Bahagian pertama menggambarkan usaha, bahagian kedua alasan.'],
 ['"Biar mati anak, jangan mati adat" perlu ditafsir sebagai ___.', 'penekanan bahawa adat sangat dihormati', ['arahan mencederakan anak', 'larangan mempunyai anak', 'cerita tentang keluarga'], 'Peribahasa membawa maksud kiasan, bukan harfiah.'],
 ['Pilih ayat yang menggunakan "alah bisa tegal biasa" dengan tepat.', 'Kerja menoreh yang memenatkan itu terasa ringan baginya kerana alah bisa tegal biasa.', ['Dia alah bisa tegal biasa kerana digigit ular.', 'Alah bisa tegal biasa itu mahal.', 'Kami makan alah bisa tegal biasa.'], 'Ayat itu menunjukkan kesukaran yang menjadi mudah.']] },

{ id: 'faham3', icon: '📖', title: 'Pemahaman, Rumusan dan Ulasan',
n: `
# Ulasan
**Ulasan** menilai sesuatu petikan, buku atau karya.
- Nyatakan **tajuk dan pengarang**.
- Terangkan isi secara ringkas.
- Nyatakan **kekuatan** dan **kelemahan** dengan bukti.
- Beri **cadangan** atau pandangan akhir.
# Beza ringkasan, rumusan dan ulasan
|Bentuk|Isi|Pendapat sendiri|
|**Ringkasan**|Isi petikan dipendekkan|Tiada|
|**Rumusan**|Tema, isi tersurat dan tersirat, kesimpulan|Pada isi tersirat dan kesimpulan|
|**Ulasan**|Penilaian terhadap karya|Banyak, disertai bukti|
# Bahan grafik
- Baca **tajuk** dan **unit** pada carta atau jadual.
- Cari nilai **tertinggi, terendah** dan **perubahan**.
- Tulis dalam ayat penuh: "Bilangan peminjam **meningkat** sebanyak 20 orang."
~ Jangan memberikan penilaian tanpa bukti. "Buku ini tidak bagus" bukan ulasan yang lengkap.
? Apakah soalan yang perlu kamu tanya semasa membaca iklan?|Siapakah penulisnya, apakah tujuannya dan adakah dakwaannya disokong bukti?`,
r: [{ t: 'Apabila telefon berbunyi, Irfan membacanya sekali imbas lalu menekan butang "kongsi". Mesej itu mendakwa air kelapa yang dibekukan boleh menyembuhkan semua penyakit. Dalam masa sejam, mesej tersebut tersebar kepada tiga ratus orang. Petang itu, bapa saudaranya yang menghidap penyakit jantung berhenti mengambil ubat. Irfan tergamam. Dia tidak berniat jahat, tetapi niat tidak dapat menarik semula mesej yang sudah tersebar. Sejak hari itu, Irfan bertanya tiga soalan sebelum berkongsi: siapa sumbernya, apa buktinya dan siapa yang mungkin terjejas.', i: [
  ['Apakah kesilapan Irfan?', 'Berkongsi maklumat tanpa menyemaknya', ['Menghubungi bapa saudaranya', 'Membeli air kelapa', 'Memadam mesej'], 'Dia membaca sekali imbas lalu berkongsi.'],
  ['Apakah maksud "niat tidak dapat menarik semula mesej yang sudah tersebar"?', 'Niat baik tidak menghapuskan kesan perbuatan', ['Mesej boleh dipadam dengan mudah', 'Niat tidak penting langsung', 'Telefon Irfan rosak'], 'Ini maksud tersirat tentang tanggungjawab.'],
  ['Antara tiga soalan Irfan, yang manakah menunjukkan sikap prihatin terhadap orang lain?', 'Siapa yang mungkin terjejas', ['Siapa sumbernya', 'Apa buktinya', 'Bila mesej diterima'], 'Soalan itu memikirkan kesan kepada orang lain.'],
  ['Mesej utama petikan ialah ___.', 'sahkan maklumat sebelum berkongsi', ['elakkan minum air kelapa', 'jangan gunakan telefon', 'berhenti mengambil ubat'], 'Perubahan sikap Irfan menunjukkan mesej ini.'] ] },
 { t: 'Perpustakaan Bergerak Kampung Sinaran mencatatkan 40 orang peminjam pada bulan Januari, 55 orang pada bulan Februari dan 90 orang pada bulan Mac. Menurut pustakawannya, Cik Rubini, lonjakan pada bulan Mac berlaku selepas waktu lawatan ditukar daripada pagi kepada petang. "Kami menyangka anak-anak di sini tidak minat membaca," katanya. "Rupa-rupanya kami yang datang pada waktu yang salah."', i: [
  ['Berapakah pertambahan peminjam dari bulan Januari hingga bulan Mac?', '50 orang', ['35 orang', '15 orang', '90 orang'], '90 tolak 40 ialah 50.'],
  ['Mengapakah bilangan peminjam melonjak pada bulan Mac?', 'Waktu lawatan ditukar kepada petang', ['Buku baharu dibeli', 'Hadiah diberikan', 'Sekolah ditutup'], 'Maklumat ini tersurat.'],
  ['Apakah pengajaran daripada kata-kata Cik Rubini?', 'Kenal pasti punca sebenar sebelum menyalahkan orang lain', ['Kanak-kanak memang malas', 'Waktu pagi tidak sesuai untuk belajar', 'Pustakawan tidak perlu bekerja'], 'Dia menyedari andaiannya salah.'] ] }],
p: [ { q: 'Bentuk penulisan manakah yang <b>{c}</b>?', x: ['Surat rasmi'], i: [ ['memendekkan petikan tanpa pendapat sendiri', 'Ringkasan'], ['mengandungi isi tersurat, isi tersirat dan kesimpulan', 'Rumusan'], ['menilai kekuatan dan kelemahan sesuatu karya', 'Ulasan'] ] } ],
tf: [['Ulasan perlu disokong dengan bukti.', 1, 'Bukti menjadikan penilaian meyakinkan.'], ['Ringkasan mengandungi cadangan penulis.', 0, 'Ringkasan hanya memendekkan petikan.'], ['Unit pada carta perlu dibaca sebelum mentafsir data.', 1, 'Unit menentukan maksud angka.'], ['Maklumat yang tular sudah pasti benar.', 0, 'Setiap maklumat perlu disemak.']],
k: [['Ulasan manakah paling baik?', 'Plot novel ini menarik kerana setiap bab diakhiri dengan persoalan, tetapi latarnya kurang diterangkan.', ['Novel ini best.', 'Novel ini ada 200 halaman.', 'Saya tidak suka membaca.'], 'Ia menyatakan kekuatan dan kelemahan dengan bukti.'],
 ['Jualan aiskrim dan kes lemas sama-sama meningkat pada musim panas. Kesimpulan yang wajar ialah ___.', 'kedua-duanya mungkin dipengaruhi oleh cuaca panas', ['aiskrim menyebabkan orang lemas', 'orang lemas suka aiskrim', 'data itu pasti palsu'], 'Dua perkara yang meningkat serentak tidak semestinya sebab dan akibat.'],
 ['Kamu menerima dua sumber yang bercanggah tentang sesuatu berita. Apakah tindakan terbaik?', 'Menyemak sumber rasmi dan membandingkan bukti', ['Memilih yang lebih panjang', 'Berkongsi kedua-duanya', 'Memilih yang paling mengejutkan'], 'Sumber dan bukti menentukan kebolehpercayaan.']] }
];
