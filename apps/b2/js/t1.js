/* Kandungan Tingkatan 1 (KSSM). Semua nota, ayat, petikan dan soalan ditulis sendiri.
   Format topik: n = nota, p = kumpulan soalan pendek, e = soalan pilihan [soalan, jawapan, [salah], sebab],
   r = petikan pemahaman, tf = betul/salah, k = KBAT. Lihat js/engine.js. */
window.BM = window.BM || {};
window.BM[1] = [
{ id: 'katanama', icon: '🏷️', title: 'Kata Nama Am dan Khas',
n: `
**Kata nama** ialah perkataan yang menamakan orang, haiwan, tempat, benda atau konsep.
# Dua jenis utama
|Jenis|Maksud|Contoh|
|**Kata nama am**|Nama umum, ditulis dengan huruf kecil|guru, kucing, sekolah, kejujuran|
|**Kata nama khas**|Nama khusus, bermula dengan huruf besar|Cikgu Aminah, Si Tompok, Sungai Perak|
# Kata nama khas
- **Hidup manusia**: Hang Tuah, Puan Lim, Muthu
- **Hidup bukan manusia**: Si Belang (kucing), Sang Kancil
- **Tak hidup**: Gunung Tahan, Proton, Bulan Bahasa Kebangsaan
# Kata nama majmuk
Dua perkataan atau lebih yang membawa satu maksud. Ejaannya biasanya terpisah: **alat tulis, jalan raya, kapal terbang, ibu bapa**.
Beberapa kata majmuk yang sudah **mantap** dieja bercantum: **warganegara, setiausaha, kakitangan, tandatangan, matahari, jawatankuasa**.
# Kata majmuk apabila digandakan
- Ejaan terpisah: gandakan perkataan pertama. **alat-alat tulis**, **balai-balai raya**
- Ejaan bercantum: gandakan semuanya. **setiausaha-setiausaha**, **warganegara-warganegara**
! Gelaran ditulis dengan huruf besar jika diikuti nama. Contoh: **Cikgu Salmah**, tetapi "seorang **cikgu**".
~ Ejaan "ibubapa" dan "terimakasih" salah. Yang betul ialah **ibu bapa** dan **terima kasih**.
? Mengapakah "sungai" ditulis dengan huruf kecil dalam ayat "Kami mandi di sungai" tetapi huruf besar dalam "Sungai Pahang"?|Dalam ayat pertama, sungai ialah nama umum. "Sungai Pahang" ialah nama khusus bagi sebatang sungai.`,
p: [
 { q: 'Apakah jenis kata nama bagi <b>{c}</b>?', o: 1, x: ['Kata nama khas tak hidup', 'Kata nama am'], i: [
  ['Tun Mamat', 'Kata nama khas hidup manusia'], ['Si Comel, kucing Aida', 'Kata nama khas hidup bukan manusia'], ['Tasik Kenyir', 'Kata nama khas tak hidup'], ['Bukit Bintang', 'Kata nama khas tak hidup'], ['doktor', 'Kata nama am'], ['keberanian', 'Kata nama am', 'Keberanian ialah konsep, bukan nama khusus.'] ] },
 { q: 'Tulis bentuk ganda yang betul bagi kata majmuk <b>{c}</b>.', i: [
  ['alat tulis', 'alat-alat tulis'], ['guru besar', 'guru-guru besar'], ['setiausaha', 'setiausaha-setiausaha', 'Ejaannya bercantum, jadi keseluruhan perkataan digandakan.'], ['kapal terbang', 'kapal-kapal terbang'], ['warganegara', 'warganegara-warganegara', 'Ejaannya bercantum, jadi keseluruhan perkataan digandakan.'], ['balai raya', 'balai-balai raya'] ] },
 { q: 'Betulkan ejaan <b>{c}</b>.', i: [
  ['ibubapa', 'ibu bapa'], ['terimakasih', 'terima kasih'], ['kaki tangan (pekerja)', 'kakitangan'], ['jawatan kuasa', 'jawatankuasa'], ['jalanraya', 'jalan raya'] ] } ],
e: [
 ['Antara ayat berikut, yang manakah menggunakan huruf besar dengan betul?', 'Kami berkelah di Pantai Cahaya Bulan.', ['Kami berkelah di pantai Cahaya bulan.', 'Kami berkelah di Pantai cahaya Bulan.', 'kami berkelah di Pantai Cahaya Bulan.'], 'Setiap kata dalam nama khas tempat bermula dengan huruf besar.'],
 ['Mesyuarat itu dihadiri oleh semua ___ sekolah.', 'jawatankuasa', ['jawatan kuasa', 'Jawatan-kuasa', 'jawatan-jawatan kuasa'], '"Jawatankuasa" ialah kata majmuk yang mantap, jadi ejaannya bercantum.'],
 ['Perpustakaan itu menyediakan ___ untuk murid baharu.', 'buku-buku teks', ['buku teks-buku teks', 'buku teks-teks', 'bukuteks-bukuteks'], 'Bagi kata majmuk yang dieja terpisah, hanya perkataan pertama digandakan.'] ],
tf: [['Nama hari dan bulan bermula dengan huruf besar.', 1, 'Isnin dan Januari ialah kata nama khas.'], ['Perkataan "sekolah" sentiasa ditulis dengan huruf besar.', 0, 'Huruf besar hanya digunakan jika ia sebahagian daripada nama khas.'], ['"Matahari" dieja bercantum.', 1, 'Matahari ialah kata majmuk yang mantap.'], ['"Kejujuran" ialah kata nama khas.', 0, 'Kejujuran ialah kata nama am.'], ['Si Belang boleh menjadi kata nama khas bagi haiwan.', 1, 'Ia nama khusus bagi haiwan peliharaan.'], ['Bentuk ganda "rumah sakit" ialah "rumah sakit-sakit".', 0, 'Yang betul ialah "rumah-rumah sakit".']],
k: [['Aiman menulis "Saya tinggal di taman Seri Indah." Apakah pembetulan yang tepat?', 'Tukar "taman" kepada "Taman"', ['Tukar "Saya" kepada "saya"', 'Tukar "Indah" kepada "indah"', 'Ayat itu sudah betul'], '"Taman" ialah sebahagian daripada nama khas tempat.'],
 ['Mengapakah bentuk ganda "alat tulis" berbeza daripada bentuk ganda "tandatangan"?', 'Satu dieja terpisah dan satu lagi dieja bercantum', ['Satu kata kerja dan satu lagi kata adjektif', 'Satu kata nama khas dan satu lagi kata nama am', 'Satu benda hidup dan satu lagi benda tak hidup'], 'Cara menggandakan kata majmuk bergantung pada ejaannya.'],
 ['Pilih ayat yang tidak mempunyai kesalahan.', 'Encik Raju ialah setiausaha persatuan ibu bapa.', ['encik Raju ialah setia usaha persatuan ibu bapa.', 'Encik Raju ialah setiausaha persatuan ibubapa.', 'Encik raju ialah setiausaha persatuan ibu bapa.'], 'Semak ejaan kata majmuk dan huruf besar bagi nama khas.']] },

{ id: 'adjektif1', icon: '🎨', title: 'Kata Adjektif: Warna, Bentuk, Perasaan, Waktu',
n: `
**Kata adjektif** menerangkan sifat atau keadaan sesuatu kata nama.
# Empat jenis untuk Tingkatan 1
|Jenis|Contoh|Contoh ayat|
|**Warna**|merah, hijau muda, kuning langsat, biru laut|Kulitnya kuning langsat.|
|**Bentuk**|bulat, bujur, leper, lonjong, bengkok|Meja itu bulat.|
|**Perasaan**|rindu, benci, sayang, bimbang, gembira|Emak rindu akan abang.|
|**Waktu**|baharu, lama, awal, lewat, lampau|Dia tiba awal.|
# Kata adjektif perasaan dan "akan"
Kata adjektif perasaan biasanya diikuti **akan** atau **terhadap** apabila ada penyambut.
- Kami sayang **akan** negara ini.
- Dia benci **akan** perbuatan itu.
# Warna yang lebih tepat
**hitam legam, putih melepak, merah menyala, kuning langsat, hijau lumut, biru laut**
* Uji kata adjektif dengan meletakkan **sangat** atau **sekali**: "sangat bulat", "gembira sekali".
~ "Saya rindukan kampung" boleh diterima kerana **-kan** sudah menggantikan "akan". Jangan gunakan kedua-duanya: "rindukan akan".
? Mengapakah "awal" dalam ayat "Bas itu tiba awal" ialah kata adjektif waktu?|Kerana "awal" menerangkan keadaan masa ketibaan bas dan boleh menerima kata penguat, contohnya "sangat awal".`,
p: [
 { q: 'Apakah jenis kata adjektif <b>{c}</b>?', x: ['Jarak'], i: [
  ['lonjong', 'Bentuk'], ['kuning langsat', 'Warna'], ['bimbang', 'Perasaan'], ['lampau', 'Waktu'], ['leper', 'Bentuk'], ['jingga', 'Warna'], ['terharu', 'Perasaan'], ['lewat', 'Waktu'] ] },
 { q: 'Lengkapkan frasa warna: <b>{c} ___</b>', i: [ ['hitam', 'legam'], ['putih', 'melepak'], ['kulit kuning', 'langsat'], ['merah', 'menyala'] ] } ],
e: [
 ['Dia sangat ___ akan masakan ibunya di kampung.', 'rindu', ['bulat', 'lewat', 'lampau'], 'Kata adjektif perasaan boleh diikuti "akan".'],
 ['Telur ayam berbentuk ___.', 'bujur', ['leper', 'bengkok', 'persegi'], 'Bujur bermaksud bulat panjang.'],
 ['Kami bangga ___ pencapaian pasukan sekolah.', 'akan', ['pada', 'ke', 'oleh'], 'Kata adjektif perasaan "bangga" sesuai dengan "akan".'],
 ['Pokok itu tumbang kerana sudah terlalu ___.', 'lama', ['bulat', 'rindu', 'jingga'], '"Lama" ialah kata adjektif waktu.'],
 ['Kayu yang ___ itu tidak sesuai dijadikan tiang.', 'bengkok', ['bimbang', 'awal', 'benci'], '"Bengkok" menerangkan bentuk yang tidak lurus.'] ],
tf: [['Kata adjektif boleh menerima kata penguat "sangat".', 1, 'Contohnya "sangat gembira".'], ['"Bujur" ialah kata adjektif warna.', 0, '"Bujur" menerangkan bentuk.'], ['"Benci" ialah kata adjektif perasaan.', 1, 'Ia menyatakan perasaan.'], ['Ayat "Saya cinta akan negara" gramatis.', 1, 'Kata adjektif perasaan diikuti "akan".'], ['"Rindukan akan" ialah gabungan yang betul.', 0, 'Pilih satu: "rindu akan" atau "rindukan".'], ['"Lampau" menerangkan bentuk sesuatu benda.', 0, '"Lampau" ialah kata adjektif waktu.']],
k: [['Penulis menukar "langit merah" kepada "langit merah menyala". Apakah kesannya?', 'Gambaran menjadi lebih jelas dan hidup', ['Ayat menjadi salah', 'Kata adjektif hilang', 'Maksudnya bertentangan'], 'Kata adjektif yang khusus membantu pembaca membayangkan suasana.'],
 ['Antara ayat berikut, yang manakah menggunakan kata adjektif perasaan?', 'Puan Devi risau akan kesihatan anaknya.', ['Kereta itu berwarna biru.', 'Jalan itu bengkang-bengkok.', 'Tetamu datang lewat.'], '"Risau" menyatakan perasaan.'],
 ['Apakah yang membezakan "lewat" dalam "Dia datang lewat" daripada "Dia datang lewat jalan ini"?', 'Ayat pertama menerangkan waktu, ayat kedua bermaksud melalui', ['Kedua-duanya menerangkan warna', 'Ayat pertama kata nama khas', 'Tiada perbezaan'], 'Golongan kata ditentukan oleh fungsinya dalam ayat.']] },

{ id: 'tugas1', icon: '❗', title: 'Kata Praklausa: Seru, Tanya, Perintah',
n: `
**Kata praklausa** ialah kata tugas yang hadir di hadapan klausa.
# Lima jenis
|Jenis|Fungsi|Contoh|
|**Kata seru**|Melahirkan perasaan|aduh, amboi, wah, cis, eh, syabas|
|**Kata tanya**|Menanyakan sesuatu|apa, siapa, mengapa, bagaimana, bila, berapa|
|**Kata perintah**|Menyuruh, melarang, meminta|jangan, usah, sila, jemput, tolong, minta, harap|
|**Kata pembenar**|Mengesahkan sesuatu|ya, benar, betul|
|**Kata pangkal ayat**|Memulakan cerita atau wacana lama|hatta, maka, adapun, sebermula, syahadan|
# Kata seru dan perasaannya
- **Aduh**: sakit atau kagum
- **Amboi**: kagum atau hairan
- **Cis**: marah atau benci
- **Syabas**: pujian
- **Wahai**: panggilan
# Kata perintah
- **Larangan**: jangan, usah, tak usah
- **Silaan**: sila, jemput
- **Permintaan**: tolong, minta
- **Harapan**: harap, moga-moga
# Kata tanya dengan -kah
**-kah** digunakan apabila kata tanya berada di hadapan ayat atau untuk menekankan soalan.
- **Siapakah** guru itu? (betul)
- Guru itu **siapa**? (betul)
~ "Guru itu siapakah?" tidak betul kerana kata tanya sudah berada di belakang ayat.
? Apakah kesan jika "Tutup pintu itu!" ditukar kepada "Tolong tutup pintu itu"?|Arahan menjadi permintaan yang lebih sopan.`,
p: [
 { q: 'Apakah jenis kata praklausa <b>{c}</b>?', x: ['Kata hubung'], i: [
  ['amboi', 'Kata seru'], ['bagaimana', 'Kata tanya'], ['usah', 'Kata perintah'], ['benar', 'Kata pembenar'], ['hatta', 'Kata pangkal ayat'], ['syabas', 'Kata seru'], ['jemput', 'Kata perintah'], ['sebermula', 'Kata pangkal ayat'] ] },
 { q: 'Kata tanya apakah yang sesuai untuk menanyakan <b>{c}</b>?', i: [
  ['orang', 'Siapa|siapakah'], ['sebab', 'Mengapa|mengapakah|kenapa'], ['cara', 'Bagaimana|bagaimanakah'], ['jumlah', 'Berapa|berapakah'], ['waktu', 'Bila|bilakah'] ] } ],
e: [
 ['"___, sakitnya kakiku!" jerit Danish.', 'Aduh', ['Syabas', 'Hatta', 'Jemput'], '"Aduh" melahirkan rasa sakit.'],
 ['___ menuang sampah di kawasan ini.', 'Jangan', ['Sila', 'Jemput', 'Syabas'], '"Jangan" ialah kata perintah larangan.'],
 ['___ Tuan duduk di hadapan.', 'Sila', ['Usah', 'Cis', 'Adapun'], '"Sila" ialah kata perintah silaan.'],
 ['Pilih ayat tanya yang gramatis.', 'Di manakah kamu tinggal?', ['Kamu tinggal di manakah?', 'Kamu di tinggal mana?', 'Di mana kamu tinggalkah?'], 'Partikel -kah digunakan apabila kata tanya berada di hadapan.'],
 ['"___, kamu mendapat tempat pertama!" kata guru itu.', 'Syabas', ['Cis', 'Aduh', 'Usah'], '"Syabas" digunakan untuk memuji.'],
 ['"___, memang saya yang menulis surat itu," jawab Farah.', 'Ya', ['Cis', 'Hatta', 'Jangan'], '"Ya" ialah kata pembenar.'] ],
tf: [['"Tolong" ialah kata perintah permintaan.', 1, 'Ia menjadikan suruhan lebih sopan.'], ['"Hatta" lazim digunakan dalam cerita lama.', 1, 'Ia kata pangkal ayat dalam bahasa klasik.'], ['"Cis" menyatakan pujian.', 0, '"Cis" menyatakan marah atau benci.'], ['"Kamu hendak ke manakah?" ialah ayat yang gramatis.', 0, 'Yang betul: "Ke manakah kamu hendak pergi?" atau "Kamu hendak ke mana?"'], ['Kata seru biasanya melahirkan perasaan.', 1, 'Contohnya kagum, sakit atau marah.'], ['"Benar" ialah kata tanya.', 0, '"Benar" ialah kata pembenar.']],
k: [['Papan tanda di hospital perlu melarang orang ramai merokok dengan sopan. Yang manakah paling sesuai?', 'Harap maaf, jangan merokok di sini.', ['Cis, jangan merokok!', 'Sila merokok di sini.', 'Amboi, siapa merokok?'], 'Ayat itu melarang dengan nada yang sopan.'],
 ['Apakah maksud tersirat ibu apabila berkata "Amboi, rajinnya kamu hari ini!" kepada anak yang jarang membantu?', 'Ibu hairan dan menyindir secara lembut', ['Ibu berasa sakit', 'Ibu melarang anaknya', 'Ibu mengesahkan jawapan'], 'Maksud kata seru bergantung pada situasi dan nada.'],
 ['Cikgu mahu murid menerangkan langkah membuat wau. Soalan yang manakah paling sesuai?', 'Bagaimanakah wau dihasilkan?', ['Siapakah wau itu?', 'Bilakah wau dihasilkan?', 'Berapakah harga wau?'], '"Bagaimana" menanyakan cara.']] },

{ id: 'taktransitif', icon: '🏃', title: 'Kata Kerja Tak Transitif',
n: `
**Kata kerja tak transitif** ialah kata kerja yang **tidak memerlukan objek**.
# Dua jenis
|Jenis|Ciri|Contoh|
|**Tak berpelengkap**|Ayat sudah lengkap tanpa tambahan|Bayi itu **tidur**. Mereka **berlari**.|
|**Berpelengkap**|Perlu pelengkap supaya maksudnya sempurna|Dia **menjadi** ketua. Kami **tinggal** di Ipoh.|
# Kata kerja yang perlukan pelengkap
**ada, menjadi, tinggal, berbantalkan, berasaskan, berdasarkan, beransur**
- Dia menjadi ... (belum lengkap)
- Dia menjadi **jurutera**. (lengkap)
# Keterangan bukan objek
"Murid-murid berlari **di padang**." Frasa "di padang" ialah keterangan tempat, bukan objek.
* Cara menguji: cuba tukar kepada ayat pasif. "Bayi itu tidur" tidak boleh dipasifkan, jadi "tidur" tidak transitif.
~ Kata kerja beR-...-kan memerlukan pelengkap. "Kumpulan itu berpandukan" belum lengkap. Yang betul: "Kumpulan itu berpandukan **peta**."
? Adakah "buku" dalam ayat "Dia membaca buku" objek atau pelengkap?|Objek. "Membaca" ialah kata kerja transitif kerana ayat itu boleh dipasifkan: "Buku dibaca oleh dia."`,
p: [
 { q: 'Apakah jenis kata kerja dalam ayat "<b>{c}</b>"?', o: 1, x: ['Kata kerja bantu'], i: [
  ['Adik menangis.', 'Tak transitif tak berpelengkap'], ['Abangnya menjadi askar.', 'Tak transitif berpelengkap'], ['Ibu menggoreng ikan.', 'Transitif'], ['Mereka tinggal di Kuantan.', 'Tak transitif berpelengkap'], ['Matahari terbit.', 'Tak transitif tak berpelengkap'], ['Pekerja itu mengecat dinding.', 'Transitif'] ] },
 { q: 'Nyatakan kata kerja dalam ayat "<b>{c}</b>"', i: [
  ['Burung itu terbang tinggi.', 'terbang'], ['Rombongan kami bertolak pada waktu subuh.', 'bertolak'], ['Kanak-kanak itu tertawa riang.', 'tertawa'], ['Harga barang meningkat setiap tahun.', 'meningkat'], ['Pelancong itu berehat di pondok.', 'berehat'] ] } ],
e: [
 ['Pilih ayat yang mengandungi kata kerja tak transitif.', 'Hujan turun dengan lebat.', ['Petani menuai padi.', 'Tukang kayu membina almari.', 'Kerani menaip surat.'], '"Turun" tidak memerlukan objek.'],
 ['Ayat yang manakah belum lengkap?', 'Jejaka itu menjadi.', ['Jejaka itu tersenyum.', 'Jejaka itu berlari.', 'Jejaka itu tidur.'], '"Menjadi" memerlukan pelengkap.'],
 ['Penerokaan mereka berpandukan ___.', 'kompas', ['pantas', 'sangat', 'dengan'], 'Kata kerja "berpandukan" memerlukan kata nama sebagai pelengkap.'],
 ['Orang tua itu ___ di serambi sambil menikmati kopi.', 'duduk', ['menduduki', 'didudukkan oleh', 'pendudukan'], '"Duduk" ialah kata kerja tak transitif.'] ],
tf: [['Kata kerja tak transitif memerlukan objek.', 0, 'Kata kerja transitif yang memerlukan objek.'], ['"Kami berada di perpustakaan" mempunyai pelengkap.', 1, '"Di perpustakaan" melengkapkan "berada".'], ['"Mandi" ialah kata kerja tak transitif.', 1, 'Contohnya "Adik mandi".'], ['Ayat "Mereka menjadi" sudah lengkap.', 0, 'Pelengkap diperlukan, contohnya "menjadi juara".'], ['"Di padang" dalam "Kami bermain di padang" ialah objek.', 0, 'Itu keterangan tempat.'], ['"Bunga itu layu" tidak mengandungi objek.', 1, 'Tiada penerima perbuatan dalam ayat itu.']],
k: [['Mengapakah ayat "Dia tidur" tidak boleh dijadikan ayat pasif?', 'Kerana tiada objek yang boleh menjadi subjek', ['Kerana ayat itu terlalu pendek', 'Kerana "dia" kata ganti nama', 'Kerana "tidur" kata adjektif'], 'Ayat pasif memerlukan objek ayat aktif.'],
 ['Kata "makan" dalam ayat manakah digunakan tanpa objek?', 'Kami sudah makan.', ['Kami makan nasi lemak.', 'Kambing itu makan rumput.', 'Dia makan ubat.'], 'Kata kerja yang sama boleh hadir dengan atau tanpa objek.'],
 ['Ayat "Pokok itu berbuah" ditambah menjadi "Pokok itu berbuah lebat". Apakah fungsi "lebat"?', 'Keterangan', ['Objek', 'Subjek', 'Kata hubung'], '"Lebat" menerangkan cara atau keadaan berbuah.']] },

{ id: 'ganda1', icon: '👯', title: 'Kata Ganda Penuh',
n: `
**Kata ganda penuh** terhasil apabila keseluruhan kata dasar diulang.
# Tiga bentuk untuk Tingkatan 1
|Bentuk|Contoh|
|**Ganda penuh**|buku-buku, tinggi-tinggi, sekali-sekala|
|**Ganda penuh berimbuhan**|ajaran-ajaran, berlari-lari, tertanya-tanya, kebudak-budakan, bersalam-salaman|
|**Ganda kata majmuk**|alat-alat tulis, balai-balai raya|
# Maksud kata ganda
- **Banyak**: pokok-pokok di tepi jalan
- **Berulang atau berterusan**: mengangguk-angguk
- **Berbalas**: tolong-menolong, bantu-membantu
- **Menyerupai**: rama-rama, langit-langit
- **Tidak tentu**: siapa-siapa, bila-bila
# Tanda sempang
Kata ganda dieja dengan **tanda sempang** (-) dan ditulis penuh. Angka dua (buku2) tidak digunakan dalam tulisan rasmi.
~ Jangan gandakan kata nama selepas penanda jamak. "**Para** guru", "**semua** murid", "**banyak** rumah" dan "**pelbagai** bangsa" sudah menunjukkan jamak.
? Apakah beza "langit" dengan "langit-langit"?|"Langit" ialah ruang di atas bumi. "Langit-langit" ialah bahagian atas mulut atau siling, iaitu benda yang menyerupai langit.`,
p: [
 { q: 'Apakah maksud kata ganda dalam "<b>{c}</b>"?', o: 1, x: ['Tidak tentu'], i: [
  ['Kereta-kereta tersusun di tempat letak kereta.', 'Banyak'], ['Penduduk kampung tolong-menolong.', 'Berbalas'], ['Dia menepuk-nepuk bahu adiknya.', 'Berulang'], ['Kanak-kanak itu bermain kuda-kuda.', 'Menyerupai'] ] },
 { q: 'Betulkan frasa <b>{c}</b>.', i: [
  ['para guru-guru', 'para guru'], ['semua murid-murid', 'semua murid'], ['banyak buku-buku', 'banyak buku'], ['pelbagai kaum-kaum', 'pelbagai kaum'], ['kebanyakan rumah-rumah', 'kebanyakan rumah'] ] } ],
e: [
 ['Mereka ___ selepas solat sunat Aidilfitri.', 'bersalam-salaman', ['salam-bersalam-salam', 'bersalaman-bersalaman', 'salam-salaman-ber'], 'Kata ganda berimbuhan "bersalam-salaman" bermaksud saling bersalam.'],
 ['Pilih ayat yang gramatis.', 'Para peserta diminta beratur.', ['Para peserta-peserta diminta beratur.', 'Para-para peserta diminta beratur.', 'Semua para peserta-peserta diminta beratur.'], '"Para" sudah menunjukkan jamak.'],
 ['Sikapnya yang ___ itu tidak sesuai dengan usianya.', 'kebudak-budakan', ['berbudak-budak', 'budak-membudak', 'perbudak-budak'], '"Kebudak-budakan" bermaksud seperti budak.'],
 ['Kami singgah di rumah nenek ___ sahaja.', 'sekali-sekala', ['kali-sekali', 'berkali-kalian', 'sekalian-kali'], '"Sekali-sekala" bermaksud kadang-kadang.'] ],
tf: [['"Kupu-kupu" sentiasa bermaksud banyak.', 0, '"Seekor kupu-kupu" merujuk satu sahaja.'], ['Kata ganda ditulis dengan tanda sempang.', 1, 'Contohnya "buku-buku".'], ['"Semua pelajar" ialah frasa yang betul.', 1, '"Semua" sudah menunjukkan jamak.'], ['"Bantu-membantu" bermaksud saling membantu.', 1, 'Kata ganda ini menyatakan perbuatan berbalas.'], ['"Buku2" sesuai dalam karangan rasmi.', 0, 'Tulis penuh: "buku-buku".'], ['"Pelbagai bangsa-bangsa" ialah frasa yang gramatis.', 0, 'Yang betul: "pelbagai bangsa".']],
k: [['Apakah beza maksud "Dia berlari ke sekolah" dengan "Dia berlari-lari di padang"?', 'Ayat kedua menunjukkan perbuatan berulang atau bersantai', ['Ayat kedua bermaksud ramai orang', 'Ayat kedua bermaksud lebih laju', 'Tiada perbezaan'], 'Kata ganda boleh mengubah cara perbuatan dilakukan.'],
 ['Editor mahu membuang perkataan berlebihan dalam "Ramai penduduk-penduduk hadir". Ayat manakah terbaik?', 'Ramai penduduk hadir.', ['Ramai-ramai penduduk-penduduk hadir.', 'Penduduk-penduduk ramai-ramai hadir.', 'Ramai para penduduk hadir.'], '"Ramai" sudah menunjukkan jamak.'],
 ['Antara ayat berikut, yang manakah menggunakan kata ganda dengan maksud menyerupai?', 'Adik takut melihat orang-orang di sawah.', ['Orang-orang kampung bergotong-royong.', 'Rumah-rumah itu baharu dicat.', 'Dia terbatuk-batuk.'], '"Orang-orang" di sawah ialah patung yang menyerupai orang.']] },

{ id: 'imbuhan1', icon: '🧩', title: 'Awalan dan Akhiran Kata Nama',
n: `
Imbuhan ditambah pada kata dasar untuk membentuk **kata nama terbitan**.
# Awalan kata nama
|Awalan|Contoh|
|**pe-**|pelari, perawat, pewangi|
|**pem-**|pembaca, pembeli, pemfitnah|
|**pen-**|penulis, pendengar, pencuri|
|**peng-**|penggali, penghantar, pengarang|
|**penge-**|pengecat, pengelap, pengetin|
|**pel-**|pelajar|
|**per-**|pertapa, persegi|
|**ke-**|ketua, kekasih|
|**juru-**|jurugambar, jurulatih|
# Akhiran kata nama
|Akhiran|Contoh|
|**-an**|makanan, lukisan, pakaian|
|**-wan, -wati**|sukarelawan, seniwati|
|**-man**|seniman, budiman|
# Huruf k, p, t, s luluh
**karang** menjadi **pengarang**, **pukul** menjadi **pemukul**, **tulis** menjadi **penulis**, **sapu** menjadi **penyapu**.
! Awalan **penge-** digunakan pada kata dasar satu suku kata: cat, lap, bom, tin.
~ "Pengedar" berasal daripada "edar", bukan awalan penge-. Ejaannya **peng + edar**.
? Apakah beza "penyapu" dengan "sapuan"?|"Penyapu" ialah alat. "Sapuan" ialah hasil perbuatan menyapu.`,
p: [
 { q: 'Bina kata nama dengan awalan yang betul daripada kata dasar <b>{c}</b> (orang atau alat).', i: [
  ['cat', 'pengecat'], ['sapu', 'penyapu'], ['tulis', 'penulis'], ['karang', 'pengarang'], ['pukul', 'pemukul'], ['ajar (murid universiti)', 'pelajar'], ['lap', 'pengelap'], ['gali', 'penggali'] ] },
 { q: 'Apakah kata nama berakhiran bagi <b>{c}</b>?', i: [
  ['hasil melukis', 'lukisan'], ['benda yang dimakan', 'makanan'], ['orang yang bekerja secara sukarela', 'sukarelawan'], ['pesan yang disampaikan', 'pesanan'], ['orang lelaki dalam bidang seni', 'seniman'] ] } ],
e: [
 ['___ itu merakam detik perkahwinan mereka.', 'Jurugambar', ['Penggambar', 'Gambaran', 'Pergambaran'], 'Awalan "juru-" bermaksud orang yang mahir.'],
 ['Hadiah itu disampaikan kepada ___ terpantas.', 'pelari', ['pelarian', 'penglari', 'larian'], '"Pelari" ialah orang yang berlari. "Pelarian" bermaksud orang yang melarikan diri.'],
 ['Ejaan yang manakah betul?', 'pengetin', ['pentin', 'pengtin', 'petin'], '"Tin" satu suku kata, jadi menerima penge-.'],
 ['Karangan ialah ___ yang menguji kemahiran menulis.', 'latihan', ['pelatih', 'jurulatih', 'perlatih'], '"Latihan" ialah aktiviti atau bahan untuk berlatih.'],
 ['___ rumah itu berwarna putih.', 'Binaan', ['Pembinakan', 'Pebina', 'Perbina'], '"Binaan" ialah hasil membina.'] ],
tf: [['Awalan "juru-" bermaksud orang yang mahir dalam sesuatu bidang.', 1, 'Contohnya juruterbang dan jurulatih.'], ['"Pengebom" menggunakan awalan penge-.', 1, 'Kata dasarnya "bom", satu suku kata.'], ['Huruf "t" dalam "tulis" kekal dalam "penulis".', 0, 'Huruf t luluh.'], ['"Pakaian" ialah kata nama terbitan.', 1, 'Kata dasarnya "pakai".'], ['"Sukarelawati" merujuk lelaki.', 0, '-wati merujuk perempuan.'], ['"Pencuri" berasal daripada kata dasar "curi".', 1, 'Awalan pen- ditambah pada "curi".']],
k: [['Apakah beza "pelatih" dengan "jurulatih"?', 'Pelatih menerima latihan, jurulatih memberikan latihan', ['Kedua-duanya memberikan latihan', 'Pelatih ialah alat', 'Jurulatih menerima latihan'], 'Imbuhan yang berbeza menghasilkan makna berbeza.'],
 ['Kata "tolak" menjadi "penolak". Kata manakah mengikut pola peluluhan yang sama?', 'tapis menjadi penapis', ['dengar menjadi pendengar', 'cuci menjadi pencuci', 'jual menjadi penjual'], 'Huruf t luluh dalam kedua-duanya.'],
 ['Syarikat mahu menamakan alat untuk mengelap cermin. Nama yang manakah gramatis?', 'pengelap cermin', ['penglap cermin', 'pelap cermin', 'lapan cermin'], '"Lap" satu suku kata, jadi menerima penge-.']] },

{ id: 'frasanama', icon: '🧱', title: 'Frasa Nama',
n: `
**Frasa nama (FN)** ialah susunan kata yang kata intinya ialah kata nama. Frasa nama boleh menjadi subjek, predikat atau objek.
# Unsur frasa nama
|Unsur|Contoh|
|**Bilangan**|**tiga**|
|**Penjodoh bilangan**|**orang**|
|**Kata inti**|**murid**|
|**Penerang**|**cemerlang**|
|**Penentu**|**itu**|
Contoh lengkap: **tiga orang murid cemerlang itu**
# Hukum D-M
**D-M** bermaksud **Diterangkan, Menerangkan**. Perkara yang diterangkan hadir dahulu.
- **rumah besar** (rumah = D, besar = M)
- **kedai kopi**, bukan "kopi kedai"
# Pengecualian hukum D-M
Beberapa jawatan dan gelaran dikecualikan: **Perdana Menteri, timbalan pengarah, naib canselor, ketua kampung**.
# Penjodoh bilangan
**sebatang** jalan, **sekaki** payung, **sebidang** tanah, **secarik** kertas, **sebutir** permata, **sesisir** pisang, **sekuntum** bunga, **sepucuk** surat
~ "Ali kedai" dan "Setia Restoran" mengikut susunan bahasa Inggeris. Yang betul: **Kedai Ali**, **Restoran Setia**.
? Mengapakah "ini hari" kurang tepat?|Mengikut hukum D-M, penentu hadir di belakang. Yang betul ialah "hari ini".`,
p: [
 { q: 'Betulkan frasa <b>{c}</b> mengikut hukum D-M.', i: [
  ['ini malam', 'malam ini'], ['Lazat Restoran', 'Restoran Lazat'], ['lain orang', 'orang lain'], ['mini pasar', 'pasar mini'], ['Harmoni Butik', 'Butik Harmoni'] ] },
 { q: 'Apakah penjodoh bilangan yang sesuai: <b>{c}</b>?', i: [
  ['se___ payung', 'kaki'], ['se___ tanah', 'bidang'], ['se___ pisang (satu baris dalam tandan)', 'sisir|sikat'], ['se___ surat', 'pucuk'], ['se___ bunga ros', 'kuntum'], ['se___ sungai', 'batang'], ['se___ kain', 'helai'] ] } ],
e: [
 ['Pilih susunan frasa nama yang betul.', 'dua orang doktor muda itu', ['doktor dua orang itu muda', 'dua doktor orang muda itu', 'itu dua orang muda doktor'], 'Bilangan, penjodoh, inti, penerang dan penentu disusun mengikut urutan.'],
 ['Kata inti bagi frasa "beberapa buah rumah kayu lama" ialah ___.', 'rumah', ['kayu', 'lama', 'beberapa'], 'Kata inti ialah kata nama utama yang diterangkan.'],
 ['Datuk memiliki ___ tanah di hujung kampung.', 'sebidang', ['sebatang', 'sekaki', 'secarik'], '"Bidang" ialah penjodoh bilangan bagi tanah dan sawah.'],
 ['Bahagian manakah yang diterangkan dalam frasa "baju kurung"?', 'baju', ['kurung', 'kedua-duanya', 'tiada'], 'Dalam hukum D-M, kata pertama diterangkan.'] ],
tf: [['Frasa nama boleh menjadi subjek ayat.', 1, 'Contohnya "Murid itu rajin".'], ['"Air sejuk" mengikut hukum D-M.', 1, '"Air" diterangkan oleh "sejuk".'], ['"Perdana Menteri" ialah pengecualian hukum D-M.', 1, 'Istilah jawatan ini diterima.'], ['Penjodoh bilangan bagi payung ialah "batang".', 0, 'Yang betul ialah "sekaki payung".'], ['Penentu "itu" hadir di hadapan kata nama.', 0, 'Penentu hadir di belakang: "rumah itu".'], ['"Lain-lain negeri" ialah susunan yang betul.', 0, 'Yang betul: "negeri lain" atau "negeri-negeri lain".']],
k: [['Papan tanda tertulis "Jaya Kedai Runcit". Bagaimanakah kamu membetulkannya?', 'Kedai Runcit Jaya', ['Jaya Runcit Kedai', 'Runcit Kedai Jaya', 'Kedai Jaya Runcit'], 'Kata yang diterangkan, "Kedai Runcit", hadir dahulu.'],
 ['Apakah beza "rumah baharu guru" dengan "rumah guru baharu"?', 'Yang pertama rumahnya baharu, yang kedua gurunya baharu', ['Kedua-duanya sama', 'Yang pertama gurunya baharu', 'Yang kedua rumahnya baharu'], 'Kedudukan penerang mengubah perkara yang diterangkan.'],
 ['Frasa manakah boleh melengkapkan "___ menerima anugerah itu" sebagai subjek?', 'Lima orang sukarelawan', ['Sangat gembira', 'Di dewan besar', 'Berlari pantas'], 'Subjek diisi oleh frasa nama.']] },

{ id: 'polaayat', icon: '🏗️', title: 'Pola Ayat Dasar',
n: `
Setiap ayat dasar mempunyai **subjek** dan **predikat**. Subjek ialah perkara yang diterangkan. Predikat menerangkan subjek.
# Empat pola
|Pola|Subjek|Predikat|
|**FN + FN**|Ayah Sarah|jurutera|
|**FN + FK**|Pekerja itu|sedang mengecat pagar|
|**FN + FA**|Bilik itu|sangat kemas|
|**FN + FSN**|Hadiah itu|untuk ibu|
FN = frasa nama, FK = frasa kerja, FA = frasa adjektif, FSN = frasa sendi nama.
# Langkah menentukan pola
- Cari subjek. Tanya "siapa" atau "apa".
- Lihat kata utama dalam predikat.
- Kata utama itu kata nama, kata kerja, kata adjektif atau kata sendi nama?
# Kata pemeri
- **ialah** hadir di hadapan FN: Kucing **ialah** haiwan peliharaan.
- **adalah** hadir di hadapan FA dan FSN: Tindakan itu **adalah** wajar.
~ "Dia adalah guru" tidak tepat. Yang betul: "Dia **ialah** guru" atau "Dia guru".
? Apakah pola ayat "Kedai itu di hadapan stesen"?|FN + FSN. Predikatnya bermula dengan kata sendi nama "di".`,
p: [
 { q: 'Apakah pola ayat "<b>{c}</b>"?', i: [
  ['Bapa saudaranya seorang nelayan.', 'FN + FN|fn fn'], ['Pemain itu menendang bola.', 'FN + FK|fn fk'], ['Suara penyanyi itu sungguh merdu.', 'FN + FA|fn fa'], ['Bungkusan ini daripada nenek.', 'FN + FSN|fn fsn'], ['Kek itu terlalu manis.', 'FN + FA|fn fa'], ['Kunci kereta di dalam laci.', 'FN + FSN|fn fsn'], ['Rakannya juara catur.', 'FN + FN|fn fn'], ['Murid-murid sedang berbincang.', 'FN + FK|fn fk'] ] },
 { q: 'Nyatakan subjek ayat "<b>{c}</b>"', i: [
  ['Penulis muda itu menerima anugerah.', 'Penulis muda itu'], ['Jalan raya di kampung kami sempit.', 'Jalan raya di kampung kami'], ['Kakak saya pelukis.', 'Kakak saya'], ['Bas sekolah itu sudah bertolak.', 'Bas sekolah itu'] ] } ],
e: [
 ['Hormat-menghormati ___ amalan yang mulia.', 'ialah', ['adalah', 'ada', 'akan'], '"Ialah" digunakan sebelum frasa nama.'],
 ['Sumbangan itu ___ untuk anak-anak yatim.', 'adalah', ['ialah', 'oleh', 'yang'], '"Adalah" digunakan sebelum frasa sendi nama.'],
 ['Pilih ayat yang berpola FN + FA.', 'Penjelasan guru itu jelas sekali.', ['Guru itu menjelaskan soalan.', 'Penjelasan itu daripada guru.', 'Beliau guru kami.'], '"Jelas sekali" ialah frasa adjektif.'],
 ['Predikat ayat "Para pelancong menaiki bot ke pulau" ialah ___.', 'menaiki bot ke pulau', ['Para pelancong', 'ke pulau', 'bot'], 'Predikat menerangkan perbuatan subjek.'] ],
tf: [['Setiap ayat dasar mempunyai subjek dan predikat.', 1, 'Kedua-duanya unsur wajib.'], ['"Cuaca hari ini panas" berpola FN + FA.', 1, '"Panas" ialah kata adjektif.'], ['"Dia ke pasar" berpola FN + FK.', 0, 'Polanya FN + FSN kerana predikatnya bermula dengan "ke".'], ['"Ialah" digunakan di hadapan kata adjektif.', 0, '"Adalah" digunakan di hadapan kata adjektif.'], ['Subjek ayat ialah perkara yang diterangkan.', 1, 'Predikat pula menerangkan subjek.'], ['Terdapat enam pola ayat dasar.', 0, 'Terdapat empat pola.']],
k: [['"Di atas meja itu buku saya" ditulis semula dalam susunan biasa. Yang manakah betul?', 'Buku saya di atas meja itu.', ['Meja itu di atas buku saya.', 'Buku meja itu di atas saya.', 'Di atas buku saya meja itu.'], 'Dalam susunan biasa, subjek hadir sebelum predikat.'],
 ['Ayat manakah mempunyai pola yang sama dengan "Harga sayur mahal"?', 'Kolam itu dalam.', ['Kolam itu di belakang rumah.', 'Mereka menggali kolam.', 'Itu kolam ikan.'], '"Mahal" dan "dalam" ialah kata adjektif.'],
 ['Mengapakah "Berlari di padang" bukan ayat yang lengkap?', 'Subjeknya tiada', ['Predikatnya tiada', 'Kata kerjanya salah', 'Ayat itu terlalu panjang'], 'Kita tidak tahu siapa yang berlari.']] },

{ id: 'kesalahan1', icon: '🛠️', title: 'Kesalahan Bahasa Mudah',
n: `
Dalam ujian, kamu perlu **mencari kesalahan** dan **membetulkannya** tanpa mengubah maksud ayat.
# Jenis kesalahan yang selalu diuji
|Jenis|Salah|Betul|
|Kata sendi nama|dari emak|**daripada** emak|
|Kata pemeri|adalah guru|**ialah** guru|
|Jamak berlebihan|para murid-murid|**para murid**|
|Imbuhan|di makan|**dimakan**|
|Ejaan|merbahaya|**berbahaya**|
|Hukum D-M|lain masa|**masa lain**|
# "di" bersambung atau terpisah?
- **di** sebagai **kata sendi** (tempat) ditulis terpisah: **di rumah, di dalam**
- **di-** sebagai **awalan** (kata kerja) ditulis bercantum: **dimakan, ditulis**
# dari atau daripada?
- **dari**: tempat, arah, waktu. Contoh: dari Melaka, dari pagi
- **daripada**: manusia, sumber, bahan, perbandingan. Contoh: daripada ibu, daripada kayu, lebih tinggi daripada
* Baca ayat perlahan-lahan dan semak satu jenis kesalahan pada satu masa.
~ Jangan ubah kata yang sudah betul. Ayat yang dibetulkan mesti mengekalkan maksud asal.
? Bagaimanakah kamu tahu "di pukul" salah?|"Pukul" ialah kata kerja, bukan tempat. Awalan di- mesti dicantumkan: "dipukul".`,
p: [
 { q: 'Betulkan kesalahan: <b>{c}</b>', i: [
  ['di tulis oleh guru', 'ditulis oleh guru|ditulis'], ['dibelakang rumah', 'di belakang rumah|di belakang'], ['surat dari Encik Kumar', 'surat daripada Encik Kumar|daripada'], ['daripada Ipoh ke Taiping', 'dari Ipoh ke Taiping|dari'], ['merbahaya', 'berbahaya'], ['di sapu oleh pekerja', 'disapu oleh pekerja|disapu'] ] },
 { q: 'Pilih kata yang tepat: <b>{c}</b>', o: 1, x: ['oleh'], i: [
  ['Kerusi itu dibuat ___ rotan.', 'daripada'], ['Kami bertolak ___ rumah pada pukul tujuh.', 'dari'], ['Abang belajar ___ universiti.', 'di'], ['Dia menyerahkan buku itu ___ guru.', 'kepada'], ['Rombongan itu pergi ___ muzium.', 'ke'] ] } ],
e: [
 ['Pilih ayat yang gramatis.', 'Cadangan itu diterima oleh semua ahli.', ['Cadangan itu di terima oleh semua ahli.', 'Cadangan itu diterima oleh semua ahli-ahli.', 'Cadangan itu diterima dari semua ahli.'], 'Awalan di- dicantumkan dan "semua" sudah jamak.'],
 ['Kesalahan dalam ayat "Khairul lebih rajin dari abangnya" ialah ___.', 'dari', ['lebih', 'rajin', 'abangnya'], 'Perbandingan menggunakan "daripada".'],
 ['Pilih ayat yang gramatis.', 'Lubang di jalan itu sangat berbahaya.', ['Lubang dijalan itu sangat berbahaya.', 'Lubang di jalan itu sangat merbahaya.', 'Lubang di jalan itu sangat berbahaya sekali.'], '"Di" sebagai kata sendi dieja terpisah, dan "sangat" tidak digunakan bersama "sekali".'],
 ['Kami menunggu bas ___ pukul enam pagi.', 'dari', ['daripada', 'kepada', 'ke'], '"Dari" digunakan untuk waktu.'] ],
tf: [['"Di dapur" dieja terpisah.', 1, '"Dapur" ialah tempat.'], ['"Di baca" ialah ejaan yang betul.', 0, 'Yang betul: "dibaca".'], ['"Daripada" digunakan untuk perbandingan.', 1, 'Contohnya "lebih besar daripada".'], ['"Sangat cantik sekali" ialah penggunaan yang tepat.', 0, 'Gunakan satu kata penguat sahaja.'], ['"Merbahaya" ialah perkataan yang betul.', 0, 'Yang betul: "berbahaya".'], ['Ayat yang dibetulkan mesti mengekalkan maksud asal.', 1, 'Itu syarat penyuntingan.']],
k: [['Ayat "Semua guru-guru di beri sijil dari pengetua" mempunyai berapa kesalahan?', 'Tiga', ['Satu', 'Dua', 'Lima'], 'semua guru-guru, di beri, dan dari.'],
 ['Rakan kamu membetulkan "Saya suka makan durian" menjadi "Saya gemar menikmati durian". Apakah masalahnya?', 'Ayat asal tiada kesalahan, jadi tidak perlu diubah', ['Ejaannya salah', 'Kata "durian" mesti digandakan', 'Subjeknya hilang'], 'Penyuntingan hanya membetulkan kesalahan.'],
 ['Pilih ayat yang paling sesuai untuk surat rasmi.', 'Sumbangan daripada pihak tuan amat kami hargai.', ['Sumbangan dari pihak tuan amat kami hargai sekali.', 'Sumbangan dari tuan kami suka sangat.', 'Sumbangan daripada pihak tuan di hargai.'], 'Ayat itu gramatis dan sopan.']] },

{ id: 'peribahasa1', icon: '🌾', title: 'Peribahasa dan Perbandingan Semacam',
n: `
**Peribahasa** ialah susunan kata yang tetap dan membawa maksud tersirat.
# Simpulan bahasa
|Simpulan bahasa|Maksud|
|**ada hati**|Berkeinginan melakukan sesuatu yang melebihi kemampuan|
|**ringan tulang**|Rajin bekerja|
|**kaki ayam**|Tidak memakai kasut|
|**buah tangan**|Hadiah yang dibawa apabila melawat|
|**lidah bercabang**|Kata-kata yang tidak boleh dipercayai|
|**berat hati**|Enggan atau tidak sampai hati|
# Perumpamaan
Bermula dengan **bagai, seperti, umpama, laksana**.
|Perumpamaan|Maksud|
|**seperti aur dengan tebing**|Saling membantu|
|**bagai menatang minyak yang penuh**|Menjaga dengan penuh kasih sayang|
|**seperti cacing kepanasan**|Sangat gelisah|
|**bagai kaca terhempas ke batu**|Sangat kecewa|
|**seperti kacang lupakan kulit**|Tidak mengenang jasa|
# Perbandingan semacam
Membandingkan dua perkara menggunakan **se-**, **bagai** atau **macam**: **secantik bidadari, setinggi gunung, putih seperti kapas**
* Gunakan peribahasa dalam ayat dengan menunjukkan maksudnya. Jangan hanya menulis semula maksudnya.
~ Jangan ubah perkataan dalam peribahasa. "Seperti aur dan pantai" salah.
? Bilakah "ada hati" bukan simpulan bahasa?|Apabila digunakan dengan maksud biasa, contohnya "Masih ada hati ayam di dalam peti sejuk".`,
p: [
 { q: 'Peribahasa manakah yang bermaksud <b>{c}</b>?', i: [
  ['rajin bekerja', 'ringan tulang'], ['saling membantu', 'seperti aur dengan tebing|bagai aur dengan tebing'], ['tidak mengenang jasa', 'seperti kacang lupakan kulit|bagai kacang lupakan kulit'], ['menjaga dengan penuh kasih sayang', 'bagai menatang minyak yang penuh|seperti menatang minyak yang penuh'], ['sangat kecewa', 'bagai kaca terhempas ke batu|seperti kaca terhempas ke batu'], ['sangat gelisah', 'seperti cacing kepanasan|bagai cacing kepanasan'], ['hadiah yang dibawa ketika melawat', 'buah tangan'], ['kata-katanya tidak boleh dipercayai', 'lidah bercabang'] ] },
 { q: 'Lengkapkan perbandingan: <b>{c} ___</b>', i: [ ['putih seperti', 'kapas'], ['merah seperti', 'saga|biji saga'], ['manis seperti', 'madu'], ['cepat seperti', 'kilat'] ] } ],
e: [
 ['Jiran-jiran di taman itu hidup ___ apabila berlaku banjir.', 'seperti aur dengan tebing', ['seperti cacing kepanasan', 'seperti kacang lupakan kulit', 'bagai kaca terhempas ke batu'], 'Mereka saling membantu.'],
 ['Puan Rokiah menjaga anak angkatnya ___.', 'bagai menatang minyak yang penuh', ['seperti cacing kepanasan', 'bagai kaca terhempas ke batu', 'seperti kacang lupakan kulit'], 'Anak itu dijaga dengan penuh kasih sayang.'],
 ['Setelah berjaya, dia melupakan guru yang mendidiknya. Dia ___.', 'seperti kacang lupakan kulit', ['ringan tulang', 'seperti aur dengan tebing', 'kaki ayam'], 'Dia tidak mengenang jasa.'],
 ['Hakim ___ kerana selalu membantu ibunya tanpa disuruh.', 'ringan tulang', ['lidah bercabang', 'berat hati', 'ada hati'], 'Ringan tulang bermaksud rajin.'] ],
tf: [['Perumpamaan biasanya bermula dengan "seperti" atau "bagai".', 1, 'Kata itu menunjukkan perbandingan.'], ['"Kaki ayam" bermaksud pandai menternak ayam.', 0, 'Maksudnya tidak memakai kasut.'], ['Perkataan dalam peribahasa boleh ditukar sesuka hati.', 0, 'Susunan peribahasa adalah tetap.'], ['"Buah tangan" bermaksud hadiah.', 1, 'Biasanya dibawa ketika melawat.'], ['"Berat hati" bermaksud hati yang sakit.', 0, 'Maksudnya enggan atau tidak sampai hati.'], ['"Sepantas kilat" ialah perbandingan semacam.', 1, 'Ia membandingkan kepantasan dengan kilat.']],
k: [['Situasi: Azman memulakan perniagaan besar tanpa modal dan pengalaman. Peribahasa manakah sesuai?', 'Ada hati', ['Ringan tulang', 'Buah tangan', 'Kaki ayam'], 'Keinginannya melebihi kemampuan.'],
 ['Mengapakah aur dan tebing dipilih untuk melambangkan kerjasama?', 'Akar aur menguatkan tebing dan tebing menjadi tempat aur tumbuh', ['Kedua-duanya berwarna hijau', 'Kedua-duanya mahal', 'Aur merosakkan tebing'], 'Kedua-duanya saling memerlukan.'],
 ['Ayat manakah menunjukkan maksud "berat hati" dengan jelas?', 'Dia berat hati meninggalkan ibunya yang uzur di kampung.', ['Dia berat hati.', 'Hatinya berat dua kilogram.', 'Berat hati itu baik.'], 'Ayat yang baik menunjukkan situasi yang sesuai dengan maksud peribahasa.']] },

{ id: 'faham1', icon: '📖', title: 'Pemahaman dan Ringkasan',
n: `
# Teknik membaca
- Baca soalan dahulu, kemudian baca petikan.
- Gariskan **kata kunci** dalam soalan.
- Cari jawapan dalam petikan dan tulis dengan ayat yang lengkap.
# Jenis soalan
|Soalan|Cara menjawab|
|**Maklumat tersurat**|Jawapan ada dalam petikan|
|**Maklumat tersirat**|Buat kesimpulan daripada petunjuk|
|**Maksud kata**|Lihat ayat sebelum dan selepas kata itu|
|**Pendapat**|Beri pandangan sendiri dan sebab yang munasabah|
# Menulis ringkasan
- Cari **isi penting** sahaja. Tinggalkan contoh dan huraian.
- Gabungkan isi dengan penanda wacana: **selain itu, seterusnya, akhir sekali**.
- Tulis dalam bentuk perenggan, bukan senarai.
- Patuhi had patah perkataan.
! Jangan masukkan pendapat sendiri dalam ringkasan.
~ Menyalin satu perenggan penuh daripada petikan bukan ringkasan.
? Bagaimanakah kamu mengenal isi penting?|Isi penting ialah idea utama perenggan. Jika ayat itu dibuang, maksud perenggan hilang.`,
r: [{ t: 'Setiap pagi Sabtu, sekumpulan murid SMK Seri Damai menyusuri tebing Sungai Kelubi sambil membawa guni dan penyepit sampah. Projek itu bermula apabila Nadia, murid Tingkatan 1, mendapati ikan di sungai itu semakin berkurang. Dia mengajak lima orang rakannya mengutip sampah. Kini, lebih empat puluh orang murid dan penduduk menyertai mereka. Hasil kutipan dikitar semula, manakala wang jualan digunakan untuk membeli anak pokok bakau. "Sungai ini dapur nelayan kampung," kata Nadia. "Jika sungai sakit, dapur mereka turut kosong."', i: [
  ['Apakah punca Nadia memulakan projek itu?', 'Ikan di sungai semakin berkurang', ['Dia disuruh oleh guru', 'Dia ingin memenangi hadiah', 'Sungai itu melimpah'], 'Lihat ayat kedua petikan.'],
  ['Bagaimanakah wang jualan bahan kitar semula digunakan?', 'Untuk membeli anak pokok bakau', ['Untuk membeli guni', 'Untuk membayar nelayan', 'Untuk membeli ikan'], 'Maklumat ini tersurat dalam petikan.'],
  ['Apakah maksud "Sungai ini dapur nelayan kampung"?', 'Sungai itu sumber rezeki nelayan', ['Nelayan memasak di dalam sungai', 'Sungai itu dekat dengan dapur', 'Nelayan membuang sisa dapur ke sungai'], 'Ini maksud tersirat. "Dapur" melambangkan punca makanan dan pendapatan.'],
  ['Apakah nilai yang ditunjukkan oleh Nadia?', 'Prihatin terhadap alam sekitar', ['Mementingkan diri', 'Suka berlawan', 'Boros'], 'Dia bertindak apabila melihat sungai tercemar.'] ] },
 { t: 'Permainan congkak dipercayai sudah lama dimainkan di Alam Melayu. Papan congkak biasanya berbentuk seperti perahu dan mempunyai dua baris lubang yang dipanggil kampung, serta satu lubang besar di setiap hujung yang dipanggil rumah. Dua orang pemain mengisi lubang dengan biji guli atau biji getah secara bergilir-gilir. Pemain perlu mengira dan merancang sebelum memilih lubang. Oleh itu, congkak bukan sekadar hiburan, malah melatih kemahiran berfikir dan kesabaran.', i: [
  ['Apakah nama lubang besar di hujung papan congkak?', 'Rumah', ['Kampung', 'Perahu', 'Guli'], 'Maklumat ini tersurat.'],
  ['Mengapakah congkak dikatakan melatih kemahiran berfikir?', 'Pemain perlu mengira dan merancang', ['Papannya berbentuk perahu', 'Ia dimainkan oleh dua orang', 'Bijinya diperbuat daripada getah'], 'Lihat ayat keempat.'],
  ['Kata "bergilir-gilir" dalam petikan bermaksud ___.', 'satu demi satu mengikut giliran', ['serentak', 'dengan cepat', 'berulang kali tanpa henti'], 'Pemain bermain mengikut giliran.'] ] }],
p: [
 { q: 'Apakah penanda wacana yang sesuai untuk <b>{c}</b>?', i: [
  ['menambah maklumat', 'Selain itu|tambahan pula|di samping itu'], ['menyatakan kesimpulan', 'Kesimpulannya|konklusinya'], ['menyatakan pertentangan', 'Walau bagaimanapun|namun begitu|namun'], ['menyatakan akibat', 'Oleh itu|oleh sebab itu|justeru'] ] } ],
tf: [['Ringkasan boleh mengandungi pendapat peribadi.', 0, 'Ringkasan hanya mengandungi isi daripada petikan.'], ['Maklumat tersurat dinyatakan terus dalam petikan.', 1, 'Maklumat tersirat perlu ditafsir.'], ['Ringkasan ditulis dalam bentuk perenggan.', 1, 'Isi digabungkan dengan penanda wacana.'], ['Semua contoh mesti dimasukkan dalam ringkasan.', 0, 'Contoh dan huraian ditinggalkan.']],
k: [['Petikan menyatakan "Kedai itu tutup lebih awal sejak lampu jalan rosak." Apakah kesimpulan yang munasabah?', 'Pemilik kedai bimbang akan keselamatan', ['Kedai itu menjual lampu', 'Pelanggan bertambah pada waktu malam', 'Pemilik kedai berpindah'], 'Kawasan gelap boleh menjejaskan keselamatan.'],
 ['Antara yang berikut, yang manakah isi penting, bukan contoh?', 'Riadah menyihatkan tubuh badan', ['Contohnya, Ali berjoging setiap petang', 'Misalnya, berbasikal di taman', 'Seperti berenang pada hujung minggu'], 'Kata "contohnya", "misalnya" dan "seperti" menandakan contoh.'],
 ['Apakah langkah terbaik jika ringkasan melebihi had perkataan?', 'Buang huraian dan gabungkan ayat', ['Buang kesimpulan ayat terakhir sahaja', 'Kecilkan tulisan', 'Tambah satu perenggan'], 'Kekalkan isi penting dan ringkaskan ayat.']] }
];
