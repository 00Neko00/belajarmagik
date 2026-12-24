/* Kandungan Tingkatan 5 (KSSM). Semua nota, ayat, petikan dan soalan ditulis sendiri. */
window.BM = window.BM || {};
window.BM[5] = [
{ id: 'morfologi5', icon: '🧱', title: 'Morfologi: Bentuk Kata dalam Teks',
n: `
Kertas 2 SPM, Bahagian A, menguji morfologi dalam **petikan sebenar**. Kamu perlu mengenal pasti bentuk kata dan fungsinya.
# Semakan pantas
|Bentuk|Cara mengenal pasti|Contoh|
|**Tunggal**|Tiada imbuhan|akur, akar, akronim|
|**Terbitan**|Ada awalan, akhiran, apitan atau sisipan|keterbukaan, telunjuk|
|**Majmuk**|Dua kata, satu maksud, tidak boleh disisipi|alat tulis, pilih kasih|
|**Ganda**|Penuh, separa atau berentak|hari-hari, jejari, kuih-muih|
# Kata ganda dan maksudnya
|Kata ganda|Maksud|
|**buku-buku**|Banyak|
|**sakit-sakit** (selalu)|Berulang|
|**kekuning-kuningan**|Menyerupai|
|**kuat-kuat**|Tahap atau penegasan|
|**bersalam-salaman**|Saling|
|**kura-kura**|Bentuk asal, tidak bermaksud banyak|
# Kata majmuk yang menerima imbuhan
- Awalan **atau** akhiran sahaja: ditulis terpisah. **berjalan kaki**, **beranak tiri**, **mengambil alih**
- Awalan **dan** akhiran serentak: ditulis bercantum. **mencampuradukkan, menganaktirikan, ketidakseimbangan**
# Penggandaan kata majmuk
- **alat-alat tulis**, **guru-guru besar**: unsur pertama digandakan.
- **kakitangan-kakitangan**, **warganegara-warganegara**: seluruh kata digandakan jika sudah bercantum.
~ "Mencampur adukkan" salah. Yang betul: **mencampuradukkan**.
? Mengapakah "kupu-kupu" bukan semestinya banyak?|Itu bentuk nama haiwan. Untuk menunjukkan banyak, gunakan bilangan, misalnya "beberapa ekor kupu-kupu".`,
p: [
 { q: 'Apakah maksud penggandaan dalam <b>{c}</b>?', o: 1, i: [
  ['kemerah-merahan', 'Menyerupai'], ['pokok-pokok', 'Banyak'], ['tolong-menolong', 'Saling'], ['berulang-ulang', 'Berulang kali'], ['cepat-cepat', 'Penegasan'], ['bersalam-salaman', 'Saling'] ] },
 { q: 'Tulis bentuk yang betul bagi kata majmuk berimbuhan: <b>{c}</b>', i: [
  ['me- + campur aduk + -kan', 'mencampuradukkan'], ['me- + anak tiri + -kan', 'menganaktirikan'], ['ber- + jalan kaki', 'berjalan kaki'], ['di- + salah guna + -kan', 'disalahgunakan'], ['ke- + tidak adil + -an', 'ketidakadilan'], ['ber- + tanggungjawab', 'bertanggungjawab'], ['ber- + kerjasama', 'bekerjasama'] ] } ],
e: [
 ['Kuasa itu telah ___ untuk kepentingan peribadi.', 'disalahgunakan', ['disalah gunakan', 'di salahgunakan', 'disalah guna-kan'], 'Awalan dan akhiran serentak menyebabkan kata majmuk ditulis bercantum.'],
 ['Bentuk jamak yang betul bagi "alat tulis" ialah ___.', 'alat-alat tulis', ['alat tulis-tulis', 'alat-tulis alat-tulis', 'alat-alat tulis-tulis'], 'Unsur pertama digandakan.'],
 ['Kata "telunjuk" mengandungi ___.', 'sisipan -el-', ['awalan te-', 'akhiran -uk', 'apitan te-...-uk'], 'Kata dasarnya "tunjuk".'],
 ['Pilih kata ganda berentak.', 'kuih-muih', ['jejari', 'rumah-rumah', 'dedaun'], 'Bunyinya berubah tetapi masih berpadanan.'] ],
tf: [['"Menganaktirikan" ditulis bercantum.', 1, 'Ia menerima awalan dan akhiran serentak.'], ['"Kura-kura" sentiasa bermaksud banyak.', 0, 'Itu bentuk asal nama haiwan.'], ['"Berjalan kaki" ditulis terpisah.', 1, 'Ia menerima awalan sahaja.'], ['"Jejari" ialah kata ganda separa.', 1, 'Suku kata pertama digandakan.'], ['Kata majmuk boleh disisipi "yang" tanpa mengubah maksud.', 0, 'Unsurnya padu.']],
k: [['"Anak-anak kapal" bermaksud ___.', 'beberapa orang kru kapal', ['kapal yang kecil', 'anak kepada kapten', 'mainan kapal'], '"Anak kapal" ialah kata majmuk.'],
 ['Antara ayat berikut, yang manakah kata gandanya menunjukkan perbuatan saling?', 'Jiran itu kunjung-mengunjungi ketika perayaan.', ['Dia berjalan-jalan di pantai.', 'Kucing-kucing itu tidur.', 'Langit kebiru-biruan.'], '"Kunjung-mengunjungi" melibatkan dua pihak.'],
 ['Apabila "garis pusat" atau mana-mana kata majmuk menerima awalan dan akhiran serentak, unsurnya ditulis ___.', 'bercantum', ['terpisah', 'dengan sempang di setiap huruf', 'dengan huruf besar'], 'Awalan dan akhiran serentak menyebabkan ejaan bercantum.']] },

{ id: 'fungsi5', icon: '🎯', title: 'Fungsi Kata dan Makna Imbuhan',
n: `
# Satu kata, fungsi berbeza
|Ayat|Fungsi|
|Dia **makan** nasi.|Kata kerja|
|**Makan** malam sudah siap.|Sebahagian kata nama majmuk|
|Suaranya **lantang**.|Kata adjektif|
|Dia bercakap **lantang**.|Keterangan cara|
# Makna imbuhan mengikut konteks
|Kata|Ayat|Makna|
|**ter-**|Dia **tertidur**.|Tidak sengaja|
|**ter-**|Gunung **tertinggi**.|Paling|
|**ter-**|Beban itu **terangkat** olehnya.|Dapat dilakukan|
|**ter-**|Papan tanda **terpampang** di situ.|Sudah sedia|
|**ber-**|Dia **berbaju** batik.|Memakai|
|**ber-**|Dia **berkereta** ke pejabat.|Menggunakan|
|**ber-**|Ayam itu **bertelur**.|Mengeluarkan|
|**se-**|Mereka **sekelas**.|Sama|
|**se-**|**Setibanya** dia di rumah...|Sebaik sahaja|
|**-an**|Makanan, tulisan|Hasil|
|**-an**|**Harian, bulanan**|Setiap|
# Soalan "bina ayat untuk menunjukkan perbezaan maksud"
Bina **dua ayat** yang membezakan maksud dengan jelas.
- **permainan / mainan**, **pengajian / pengajaran**
Contoh: "**Mainan** itu rosak." (benda) dan "**Permainan** itu berlangsung dua jam." (aktiviti)
~ Kata yang diberikan tidak boleh ditukar imbuhannya, melainkan soalan membenarkannya.
? Apakah beza "pengajian" dengan "pengajaran"?|"Pengajian" ialah proses belajar atau bidang ilmu. "Pengajaran" ialah proses mengajar atau iktibar.`,
p: [
 { q: 'Apakah makna imbuhan dalam kata bergaris: "<b>{c}</b>"?', o: 1, i: [
  ['Dia <u>terlanggar</u> meja.', 'Tidak sengaja'], ['Ini bangunan <u>tertua</u> di bandar.', 'Paling'], ['Mereka <u>sekampung</u>.', 'Sama'], ['Bayaran <u>bulanan</u> itu dinaikkan.', 'Setiap'], ['Beliau <u>berkopiah</u> putih.', 'Memakai'], ['Pokok itu sudah <u>berbunga</u>.', 'Mengeluarkan'], ['Soalan susah itu <u>terjawab</u> juga olehnya.', 'Dapat dilakukan'] ] },
 { q: 'Pilih kata yang tepat: <b>{c}</b>', i: [
  ['Kanak-kanak itu membeli ___ di kedai. (mainan/permainan)', 'mainan'], ['Kita patut mengambil ___ daripada kisah itu. (pengajian/pengajaran)', 'pengajaran'], ['Rumah itu dalam ___ yang baik. (keadaan/kejadian)', 'keadaan'], ['Beliau melanjutkan ___ ke universiti. (pengajian/pengajaran)', 'pengajian'], ['Polis menyiasat ___ rompakan itu. (kejadian/keadaan)', 'kejadian'], ['Syarikat itu mengeluarkan ___ terbaharu. (produk/produksi)', 'produk'] ] } ],
e: [
 ['Pilih pasangan ayat yang membezakan "pemalas" dengan "malas".', 'Pemalas itu dipecat. / Dia malas bekerja.', ['Dia pemalas. / Dia seorang pemalas.', 'Malas itu buruk. / Malas buruk.', 'Dia malas. / Dia malas sekali.'], '"Pemalas" kata nama orang, "malas" kata adjektif.'],
 ['"Sepulangnya dia dari pasar, hujan turun." "Sepulangnya" bermaksud ___.', 'sebaik sahaja pulang', ['sama-sama pulang', 'satu kali pulang', 'pulang bersama'], 'se-...-nya menunjukkan sebaik sahaja.'],
 ['Dalam "Kenaikan harga membimbangkan pengguna", "kenaikan" ialah ___.', 'kata nama', ['kata kerja', 'kata adjektif', 'kata tugas'], 'Ke-...-an membentuk kata nama terbitan.'] ],
tf: [['Awalan ter- hanya mempunyai satu makna.', 0, 'Maknanya bergantung pada konteks.'], ['"Harian" bermaksud setiap hari.', 1, 'Akhiran -an menunjukkan setiap.'], ['"Pengajaran" boleh bermaksud iktibar.', 1, 'Contohnya pengajaran cerita.'], ['"Mainan" merujuk kepada aktiviti.', 0, '"Mainan" ialah benda.'], ['"Sebilik" boleh bermaksud berkongsi bilik yang sama.', 1, 'Awalan se- bermaksud sama.']],
k: [['Kata "sedap" dalam "Sedapnya nasi ini!" berfungsi untuk ___.', 'menyatakan kekaguman', ['bertanya', 'memerintah', 'menafikan'], 'Ayat itu ayat seruan.'],
 ['"Kebersihan" dan "pembersihan" berbeza kerana ___.', 'satu ialah keadaan, satu lagi proses', ['kedua-duanya orang', 'satu kata kerja, satu kata tugas', 'tiada beza maksud'], 'Ke-...-an keadaan, peN-...-an proses.'],
 ['Tajuk "Keselamatan Jalan Raya" lebih tepat daripada "Penyelamatan Jalan Raya" kerana ___.', 'tumpuannya ialah keadaan selamat', ['jalan raya perlu diselamatkan', '"penyelamatan" salah ejaan', '"keselamatan" kata kerja'], 'Penyelamatan ialah tindakan menyelamatkan.']] },

{ id: 'terbitan5', icon: '🌿', title: 'Ayat Terbitan',
n: `
**Ayat terbitan** dihasilkan apabila ayat dasar melalui proses **pengguguran, penyusunan semula** atau **perluasan**.
# Pengguguran
|Yang digugurkan|Ayat asal|Ayat terbitan|
|**Subjek**|(Kamu) duduk!|Duduk!|
|**Predikat**|Siapakah yang memecahkan pasu? Ali (memecahkannya).|Ali.|
|**Frasa "oleh"**|Surat itu ditulis (oleh) Ani.|Surat itu ditulis Ani.|
# Penyusunan semula
Ayat **songsang** dengan mendahulukan predikat atau unsur predikat.
- Dasar: Pemuda itu sungguh berani.
- Terbitan: **Sungguh berani** pemuda itu.
# Perluasan
- **Penggabungan**: dua ayat atau lebih menjadi ayat majmuk.
- **Komplemen**: "Berita itu benar" dan "dia menang" menjadi "Berita **bahawa dia menang** itu benar."
- **Relatif**: "Orang **yang berbudi** dihormati."
# Ayat perintah tunggal
Subjek orang kedua lazimnya digugurkan: "Sila masuk."
~ Pengguguran hanya dibenarkan jika maksud ayat masih jelas daripada konteks.
? Apakah unsur yang digugurkan dalam "Tolong tutup pintu"?|Subjek "kamu" atau "awak".`,
p: [
 { q: 'Apakah proses yang menghasilkan ayat terbitan "<b>{c}</b>"?', o: 1, i: [
  ['Masuk!', 'Pengguguran subjek'], ['Sangat tekun murid itu.', 'Penyusunan semula'], ['Kakak menyapu dan adik mengemop.', 'Penggabungan'], ['Orang yang jujur dihormati.', 'Perluasan relatif'], ['Kuih itu dimakan Abu.', 'Pengguguran "oleh"'], ['Di sungai mereka mandi.', 'Penyusunan semula'] ] } ],
e: [
 ['Subjek yang digugurkan dalam "Jangan bising!" ialah ___.', 'kamu', ['saya', 'mereka', 'beliau'], 'Ayat perintah ditujukan kepada orang kedua.'],
 ['Pilih ayat terbitan melalui penyusunan semula.', 'Dengan pantas dia berlari.', ['Dia berlari dengan pantas.', 'Dia berlari dan melompat.', 'Lari!'], 'Keterangan didahulukan.'],
 ['Gabungkan secara relatif: "Lukisan itu mahal. Lukisan itu dicuri."', 'Lukisan yang mahal itu dicuri.', ['Lukisan itu mahal kerana dicuri.', 'Lukisan itu mahal dan lukisan.', 'Dicuri mahal lukisan itu.'], '"Yang" menggabungkan dua ayat dengan subjek sama.'],
 ['Ayat dasar bagi "Amat luas pengalamannya" ialah ___.', 'Pengalamannya amat luas.', ['Luas amat pengalamannya.', 'Pengalamannya yang luas.', 'Dia berpengalaman luas amat.'], 'Subjek dikembalikan ke hadapan.'] ],
tf: [['Ayat terbitan berasal daripada ayat dasar.', 1, 'Ia melalui proses tertentu.'], ['Ayat perintah lazimnya menggugurkan subjek.', 1, 'Pendengar sudah diketahui.'], ['Penyusunan semula menambah maklumat baharu.', 0, 'Ia hanya mengubah kedudukan unsur.'], ['"Yang" digunakan dalam perluasan relatif.', 1, 'Ia menerangkan kata nama.'], ['Predikat tidak pernah boleh digugurkan.', 0, 'Ia boleh digugurkan apabila menjawab soalan.']],
k: [['Dalam dialog, "Siapa ketua?" dijawab "Ravi." Jawapan itu boleh diterima kerana ___.', 'predikatnya difahami daripada soalan', ['Ravi kata kerja', 'subjeknya digugurkan', 'ia ayat majmuk'], 'Maksud penuhnya "Ravi ketua".'],
 ['Pilih susunan yang paling menegaskan kesunyian.', 'Sunyi sepi kampung itu selepas banjir.', ['Kampung itu sunyi sepi selepas banjir.', 'Selepas banjir ada kampung.', 'Kampung itu dilanda banjir.'], 'Unsur yang didahulukan mendapat penegasan.'],
 ['Pengguguran manakah menyebabkan maksud menjadi kabur?', '"Dia memberi" daripada "Dia memberi Siti wang"', ['"Duduk!" daripada "Kamu duduk!"', '"Ditulis Ani" daripada "ditulis oleh Ani"', '"Sila masuk" daripada "Kamu sila masuk"'], 'Objek yang penting telah hilang.']] },

{ id: 'majmuk5', icon: '🧬', title: 'Ayat Majmuk SPM: Gabung dan Cerakin',
n: `
# Bentuk soalan sintaksis SPM
- Cerakinkan ayat majmuk kepada **ayat tunggal**.
- Gabungkan ayat tunggal menjadi **ayat majmuk**.
- Tukarkan **ayat aktif kepada pasif** atau sebaliknya.
- Tukarkan **cakap ajuk kepada cakap pindah**.
- Kenal pasti **subjek, predikat, binaan frasa** dan **jenis ayat**.
# Langkah cerakin
Ayat: "Ketua kampung yang dihormati itu merasmikan jambatan kerana wakil rakyat tidak hadir."
- Ketua kampung itu dihormati.
- Ketua kampung itu merasmikan jambatan.
- Wakil rakyat tidak hadir.
# Langkah gabung
Ayat: "Syafiq menyertai pertandingan. Syafiq ingin menambah pengalaman."
- Syafiq menyertai pertandingan **untuk** menambah pengalaman.
# Cakap ajuk kepada cakap pindah
- "Saya akan datang esok," kata Mira.
- Mira berkata **bahawa dia** akan datang **pada keesokan harinya**.
|Cakap ajuk|Cakap pindah|
|saya|dia|
|hari ini|pada hari itu|
|esok|pada keesokan harinya|
|di sini|di situ|
~ Jangan kekalkan tanda petikan atau tanda soal dalam cakap pindah.
? Tukarkan "Adakah kamu lapar?" tanya ibu.|Ibu bertanya sama ada saya lapar atau tidak.`,
p: [
 { q: 'Tukarkan kata berikut daripada cakap ajuk kepada cakap pindah: <b>{c}</b>', i: [
  ['esok', 'pada keesokan harinya|keesokan harinya'], ['hari ini', 'pada hari itu|hari itu'], ['di sini', 'di situ'], ['saya (penutur lelaki atau perempuan)', 'dia'], ['ini', 'itu'] ] },
 { q: 'Berapakah ayat tunggal yang diperoleh daripada "<b>{c}</b>"?', o: 1, x: ['5'], i: [
  ['Kereta yang rosak itu ditunda.', '2'], ['Penduduk kampung menanam padi di sawah.', '1'], ['Doktor yang sibuk itu makan dan berehat.', '3'], ['Budak yang rajin itu belajar kerana dia mahu masuk universiti yang ternama.', '4'] ] } ],
e: [
 ['Tukarkan kepada cakap pindah: "Saya sudah makan," kata Daud.', 'Daud berkata bahawa dia sudah makan.', ['Daud berkata bahawa saya sudah makan.', 'Daud berkata, "Dia sudah makan."', 'Daud bertanya sama ada dia sudah makan.'], '"Saya" menjadi "dia" dan tanda petikan dibuang.'],
 ['Gabungkan: "Harga minyak naik. Harga barang turut naik."', 'Harga barang turut naik apabila harga minyak naik.', ['Harga minyak naik walaupun harga barang.', 'Harga barang naik tetapi harga minyak naik.', 'Harga minyak, harga barang, naik.'], 'Kenaikan harga barang berlaku berikutan kenaikan harga minyak.'],
 ['Tukarkan kepada ayat aktif: "Cadangan itu telah kami bincangkan."', 'Kami telah membincangkan cadangan itu.', ['Cadangan itu telah dibincangkan kami.', 'Kami telah dibincangkan cadangan itu.', 'Cadangan itu membincangkan kami.'], '"Kami" menjadi subjek dan kata kerja menerima meN-.'],
 ['Pilih cakap pindah bagi: "Tolong ambil buku itu," pinta guru kepada Lina.', 'Guru meminta Lina mengambil buku itu.', ['Guru bertanya Lina buku itu.', 'Guru meminta tolong ambil buku itu, Lina?', 'Lina meminta guru mengambil buku itu.'], 'Permintaan disampaikan tanpa petikan.'] ],
tf: [['Cakap pindah menggunakan tanda petikan.', 0, 'Tanda petikan hanya untuk cakap ajuk.'], ['"Esok" menjadi "pada keesokan harinya" dalam cakap pindah.', 1, 'Rujukan masa berubah.'], ['Hasil cerakin ialah ayat tunggal yang lengkap.', 1, 'Setiap satunya mempunyai subjek dan predikat.'], ['Semasa menggabungkan ayat, kata yang berulang boleh digugurkan.', 1, 'Hal ini menjadikan ayat lebih kemas.'], ['"Bahawa" sesuai untuk melaporkan pernyataan.', 1, 'Contohnya "berkata bahawa".']],
k: [['Cerakin manakah salah bagi "Adik yang demam itu tidak ke sekolah"?', 'Adik yang demam.', ['Adik itu demam.', 'Adik itu tidak ke sekolah.', 'Adik itu demam. Adik itu tidak ke sekolah.'], 'Ia masih frasa nama, bukan ayat lengkap.'],
 ['Mengapakah wartawan sering menggunakan cakap pindah?', 'Untuk meringkaskan kenyataan panjang', ['Untuk mengubah maksud', 'Kerana cakap ajuk salah', 'Untuk menambah pendapat sendiri'], 'Inti kenyataan dikekalkan.'],
 ['Pilih ayat gabungan yang paling gramatis dan padat.', 'Remaja yang aktif bersukan lebih cergas dan jarang sakit.', ['Remaja aktif bersukan dan remaja itu lebih cergas dan remaja itu jarang sakit.', 'Remaja yang aktif yang bersukan yang cergas.', 'Remaja aktif bersukan, cergas, jarang, sakit.'], 'Unsur berulang digugurkan dan kata hubung tepat.']] },

{ id: 'sunting5', icon: '🛠️', title: 'Penyuntingan Tahap SPM',
n: `
Soalan penyuntingan SPM meminta kamu mengenal pasti dan membetulkan kesalahan **ejaan, imbuhan, istilah** dan **tatabahasa**.
# Tiga ruangan jawapan
Tulis **kesalahan** dan **pembetulan** sahaja jika diarahkan. Jangan salin petikan.
# Kesalahan lazim
|Salah|Betul|Sebab|
|membasmikan|**membasmi**|Imbuhan berlebihan|
|mempelbagai|**mempelbagaikan**|Imbuhan tidak lengkap|
|masaalah|**masalah**|Ejaan|
|menggalakan|**menggalakkan**|galak + -kan|
|kebaikkan|**kebaikan**|baik + -an|
|diantara|**di antara**|Kata sendi|
|cendiakawan|**cendekiawan**|Ejaan|
|seorang pemain-pemain|**seorang pemain**|Bilangan|
|berbagai-bagai jenis-jenis|**pelbagai jenis**|Jamak bertindih|
|amat berguna sekali|**amat berguna**|Penguat bertindih|
# Bila ada kk?
- Kata dasar berakhir **k** + **-kan** = **kk**: menggalakkan, menaikkan, meletakkan
- Kata dasar berakhir **k** + **-an** = **satu k**: kebaikan, kenaikan, galakan
! "Pihak kami" dan "kerja keras" tidak perlu dibetulkan. Jangan ubah perkara yang sudah betul.
~ "Mengenalpasti" salah. Yang betul: **mengenal pasti**.
? "Kenaikkan" atau "kenaikan"?|"Kenaikan", kerana kata dasarnya "naik" dan akhirannya "-an".`,
p: [ { q: 'Betulkan ejaan atau frasa <b>{c}</b>.', i: [
  ['masaalah', 'masalah'], ['menggalakan', 'menggalakkan'], ['kebaikkan', 'kebaikan'], ['mengenalpasti', 'mengenal pasti'], ['membasmikan', 'membasmi'], ['cendiakawan', 'cendekiawan'], ['meletakan', 'meletakkan'], ['amat berguna sekali', 'amat berguna|berguna sekali'], ['seorang pemain-pemain', 'seorang pemain'] ] } ],
e: [
 ['Pihak sekolah akan ___ tahap disiplin murid.', 'meningkatkan', ['meningkatan', 'peningkatkan', 'meningkat'], 'Kata dasar "tingkat" + -kan.'],
 ['Pilih ayat yang tiada kesalahan.', 'Kenaikan harga barang membebankan rakyat.', ['Kenaikkan harga barang membebankan rakyat.', 'Kenaikan harga barang membebankan rakyat-rakyat semua.', 'Kenaikan harga barang membebani kepada rakyat.'], '"Naik" + -an mempunyai satu k.'],
 ['Kesalahan dalam "Pelbagai aktiviti-aktiviti menarik telah dirancang" ialah ___.', 'aktiviti-aktiviti', ['Pelbagai', 'menarik', 'dirancang'], '"Pelbagai" sudah menunjukkan jamak.'],
 ['Kesalahan dalam "Mereka telah pun berjaya mengenalpasti puncanya" ialah ___.', 'mengenalpasti', ['Mereka', 'berjaya', 'puncanya'], 'Ditulis "mengenal pasti".'],
 ['Pilih ejaan yang betul.', 'cendekiawan', ['cendikiawan', 'cendekiewan', 'cendiakawan'], 'Kata dasarnya "cendekia".'] ],
tf: [['"Menaikkan" mempunyai dua huruf k.', 1, 'naik + -kan.'], ['"Galakkan" sebagai kata nama ialah ejaan yang betul.', 0, 'Kata namanya "galakan".'], ['"Pelbagai jenis" sudah memadai tanpa kata ganda.', 1, '"Pelbagai" menunjukkan jamak.'], ['"Amat ... sekali" ialah penguat bertindih.', 1, 'Pilih satu sahaja.'], ['Semua ayat dalam petikan penyuntingan pasti salah.', 0, 'Betulkan hanya yang salah.']],
k: [['Baiki: "Program itu bertujuan bagi untuk memupukkan perpaduan."', 'Program itu bertujuan memupuk perpaduan.', ['Program itu bertujuan bagi memupukkan perpaduan.', 'Program itu tujuan untuk memupukan perpaduan.', 'Bagi program itu bertujuan memupukkan perpaduan.'], '"Bagi untuk" bertindih dan "memupuk" tidak memerlukan -kan.'],
 ['Seorang murid menukar "mempertingkatkan" kepada "mempertingkat". Penilaian yang tepat ialah ___.', 'tidak perlu, bentuk asalnya betul', ['wajib, bentuk asalnya salah', 'perlu ditukar kepada "tingkatan"', 'perlu dipisahkan'], 'Memper-...-kan ialah imbuhan yang sah.'],
 ['Kesalahan manakah paling menjejaskan maksud?', '"Dia dibayar" ditulis "dia membayar"', ['"masalah" ditulis "masaalah"', '"di antara" ditulis "diantara"', '"kebaikan" ditulis "kebaikkan"'], 'Pertukaran aktif dan pasif menukar peranan pelaku.']] },

{ id: 'klasik5', icon: '📜', title: 'Bahasa Klasik Tahap SPM',
n: `
# Ciri bahasa Melayu klasik
- Banyak **kata pangkal ayat**: maka, hatta, syahdan, adapun, sebermula
- Ayat **panjang** dan banyak susunan **songsang** atau **pasif**
- Banyak **bahasa istana** dan **kata pinjaman** Arab, Sanskrit dan Parsi
- Partikel **-lah** dan **pun ... -lah**: "Maka raja pun berangkatlah"
# Kosa kata tambahan
|Klasik|Standard|
|**upama**|contoh atau seperti|
|**tatkala**|ketika|
|**kalakian**|kemudian|
|**ayuhai, wahai**|kata seru|
|**gering**|sakit (raja)|
|**mencemar duli**|datang atau hadir (raja)|
|**bermohon**|minta diri|
|**perbuat**|buat|
|**nescaya**|pasti, tentu|
|**muafakat**|berbincang untuk mencapai persetujuan|
|**terlalu amat**|sangat|
|**seraya**|sambil|
|**barang siapa**|sesiapa|
|**sekalian**|semua|
# Contoh latihan
Klasik: "Barang siapa tiada menurut titah beta, nescaya beta buang dari negeri ini."
Standard: Sesiapa yang tidak mematuhi perintah beta pasti beta usir dari negeri ini.
~ "Beta" ialah kata ganti nama raja. Jika kamu menukar ayat kepada cerita orang ketiga, gunakan "baginda" secara konsisten.
? Mengapakah "tiada" ditukar kepada "tidak" dalam contoh?|Dalam klasik, "tiada" boleh menafikan perbuatan. Bahasa standard menggunakan "tidak".`,
p: [
 { q: 'Apakah maksud kata klasik <b>{c}</b>?', i: [ ['tatkala', 'ketika|semasa'], ['gering', 'sakit'], ['nescaya', 'pasti|tentu'], ['seraya', 'sambil'], ['barang siapa', 'sesiapa|siapa-siapa'], ['sekalian', 'semua'], ['kalakian', 'kemudian|selepas itu'], ['bermohon', 'minta diri'] ] },
 { q: 'Pilih terjemahan standard bagi: <b>{c}</b>', o: 1, i: [
  ['Maka baginda pun geringlah.', 'Baginda pun jatuh sakit.'], ['Sekalian rakyat pun berhimpunlah.', 'Semua rakyat berkumpul.'], ['Seraya tersenyum ia berkata.', 'Dia berkata sambil tersenyum.'], ['Tatkala itu hari pun malam.', 'Ketika itu, hari sudah malam.'] ] } ],
e: [
 ['"Maka ia pun bermohonlah kepada ibunya lalu berjalan." bermaksud ___.', 'Dia meminta diri daripada ibunya lalu pergi.', ['Dia meminta wang daripada ibunya.', 'Ibunya menyuruhnya duduk.', 'Dia berdoa untuk ibunya sambil tidur.'], '"Bermohon" di sini bermaksud minta diri.'],
 ['"Apa sebabnya maka tuan hamba menangis?" bermaksud ___.', 'Mengapakah tuan menangis?', ['Bilakah tuan menangis?', 'Tuan mesti menangis.', 'Siapakah yang menangis?'], '"Apa sebabnya maka" bermaksud mengapa.'],
 ['"Jikalau demikian, baiklah kita muafakat dahulu." Cadangan ini ialah ___.', 'berbincang terlebih dahulu', ['berperang segera', 'pulang ke rumah', 'menghukum seseorang'], '"Muafakat" bermaksud berbincang untuk mencapai persetujuan.'] ],
tf: [['"Gering" digunakan untuk raja yang sakit.', 1, 'Ia bahasa istana.'], ['"Nescaya" bermaksud mungkin.', 0, 'Maksudnya pasti.'], ['Bahasa klasik banyak menggunakan kata pangkal ayat.', 1, 'Contohnya maka dan hatta.'], ['Terjemahan boleh meninggalkan maklumat penting.', 0, 'Semua maksud perlu dikekalkan.'], ['"Seraya" bermaksud sambil.', 1, 'Dua perbuatan berlaku serentak.']],
k: [['Pilih terjemahan yang paling tepat: "Adapun raja itu terlalu amat pengasih akan sekalian rakyatnya."', 'Raja itu sangat mengasihi semua rakyatnya.', ['Raja itu terlalu dikasihi oleh sebahagian rakyat.', 'Raja itu memberi terlalu banyak rakyat.', 'Raja itu tidak mengasihi rakyatnya.'], 'Raja ialah pelaku yang mengasihi.'],
 ['Jawapan murid: "Baginda sakit. Cuaca buruk." bagi petikan "Maka baginda pun geringlah." Apakah kesilapannya?', 'Menambah maklumat yang tiada', ['Menukar "gering"', 'Menggunakan noktah', 'Menggunakan "baginda"'], 'Cuaca tidak disebut dalam petikan.'],
 ['Kata "tuan hamba" menunjukkan hubungan yang ___ antara penutur.', 'sopan', ['bermusuhan', 'kasar', 'tidak dapat difahami langsung'], 'Ia kata ganti nama diri orang kedua yang santun.']] },

{ id: 'peribahasa5', icon: '🌾', title: 'Peribahasa SPM II',
n: `
# Senarai peribahasa
|Peribahasa|Maksud|
|**bagai cendawan tumbuh selepas hujan**|Terlalu banyak pada sesuatu masa|
|**bagai menatang minyak yang penuh**|Memelihara dengan penuh kasih sayang|
|**bagai tikus membaiki labu**|Orang yang tidak pandai membaiki sesuatu lalu merosakkannya|
|**bagai anjing dengan kucing**|Selalu berkelahi|
|**banyak udang banyak garam, banyak orang banyak ragam**|Setiap orang mempunyai kelakuan berbeza|
|**belakang parang diasah lagikan tajam**|Orang yang kurang pandai akan pandai jika belajar|
|**biar putih tulang, jangan putih mata**|Lebih baik mati daripada menanggung malu|
|**ikut hati mati, ikut rasa binasa**|Menurut perasaan membawa bencana|
|**kais pagi makan pagi, kais petang makan petang**|Hidup yang sangat susah|
|**masuk kandang kambing mengembek, masuk kandang kerbau menguak**|Menyesuaikan diri dengan tempat|
|**sediakan payung sebelum hujan**|Bersiap sedia sebelum berlaku kesusahan|
|**sekali air bah, sekali pantai berubah**|Apabila pemimpin bertukar, peraturan turut bertukar|
|**sudah terhantuk baru tengadah**|Sedar selepas ditimpa kesusahan|
# Peribahasa yang bertentangan
- "Sediakan payung sebelum hujan" menunjukkan **persediaan**.
- "Sudah terhantuk baru tengadah" menunjukkan **kesedaran yang lewat**.
~ "Bagai cendawan tumbuh selepas hujan" menggambarkan **bilangan**, bukan kebaikan atau keburukan.
? Peribahasa apakah untuk pekerja asing yang mempelajari adat tempatan?|"Masuk kandang kambing mengembek, masuk kandang kerbau menguak."`,
p: [ { q: 'Peribahasa manakah yang bermaksud <b>{c}</b>?', i: [
  ['terlalu banyak pada sesuatu masa', 'bagai cendawan tumbuh selepas hujan'], ['memelihara dengan penuh kasih sayang', 'bagai menatang minyak yang penuh'], ['orang yang kurang pandai akan pandai jika belajar', 'belakang parang diasah lagikan tajam'], ['hidup yang sangat susah', 'kais pagi makan pagi, kais petang makan petang'], ['bersiap sedia sebelum berlaku kesusahan', 'sediakan payung sebelum hujan'], ['menurut perasaan membawa bencana', 'ikut hati mati, ikut rasa binasa'], ['selalu berkelahi', 'bagai anjing dengan kucing'], ['sedar selepas ditimpa kesusahan', 'sudah terhantuk baru tengadah'], ['menyesuaikan diri dengan tempat', 'masuk kandang kambing mengembek, masuk kandang kerbau menguak'] ] } ],
e: [
 ['Datuk membeli insurans perubatan ketika masih sihat. Beliau percaya kepada prinsip ___.', 'sediakan payung sebelum hujan', ['sudah terhantuk baru tengadah', 'bagai tikus membaiki labu', 'ikut hati mati, ikut rasa binasa'], 'Persediaan dibuat sebelum kesusahan.'],
 ['Gerai air balang muncul di setiap simpang ___.', 'bagai cendawan tumbuh selepas hujan', ['bagai anjing dengan kucing', 'bagai menatang minyak yang penuh', 'bagai tikus membaiki labu'], 'Bilangannya terlalu banyak pada satu masa.'],
 ['Selepas datanya hilang, barulah Hakimi membuat salinan. Dia ibarat ___.', 'sudah terhantuk baru tengadah', ['sediakan payung sebelum hujan', 'belakang parang diasah lagikan tajam', 'kais pagi makan pagi, kais petang makan petang'], 'Dia sedar selepas ditimpa masalah.'],
 ['Pak Long cuba membaiki komputer itu, tetapi kerosakannya bertambah teruk, ___.', 'bagai tikus membaiki labu', ['bagai cendawan tumbuh selepas hujan', 'biar putih tulang, jangan putih mata', 'bagai menatang minyak yang penuh'], 'Orang yang tidak mahir merosakkan lagi.'] ],
tf: [['"Bagai anjing dengan kucing" menggambarkan persahabatan akrab.', 0, 'Maksudnya selalu berkelahi.'], ['"Belakang parang" memberi semangat kepada orang yang lemah belajar.', 1, 'Dengan usaha, seseorang boleh menjadi pandai.'], ['"Kais pagi makan pagi" menggambarkan kemiskinan.', 1, 'Pendapatan hanya cukup untuk hari itu.'], ['"Sediakan payung" bermaksud menyesal kemudian.', 0, 'Maksudnya bersiap sedia.'], ['"Banyak orang banyak ragam" mengajar kita bertolak ansur.', 1, 'Setiap orang berbeza.']],
k: [['Ibu bapa yang terlalu memanjakan anak hingga anak tidak berdikari menunjukkan bahawa sifat dalam "bagai menatang minyak yang penuh" ___.', 'perlu diimbangi dengan didikan', ['mesti dihapuskan', 'sama dengan mendera', 'hanya untuk raja'], 'Kasih sayang yang berlebihan boleh melemahkan anak.'],
 ['Syarikat menukar semua peraturan selepas pengurus baharu dilantik. Peribahasa yang tepat ialah ___.', 'sekali air bah, sekali pantai berubah', ['belakang parang diasah lagikan tajam', 'ikut hati mati, ikut rasa binasa', 'bagai anjing dengan kucing'], 'Peraturan berubah bersama-sama pemimpin.'],
 ['Pahlawan yang enggan menyerah menggambarkan "biar putih tulang, jangan putih mata". Nilai yang ditunjukkan ialah ___.', 'mempertahankan maruah', ['berjimat cermat', 'rajin belajar', 'suka berjenaka'], 'Dia lebih rela mati daripada malu.']] },

{ id: 'rumusan5', icon: '✂️', title: 'Rumusan SPM',
n: `
Soalan rumusan SPM membawa **30 markah**. Panjangnya tidak melebihi **120 patah perkataan**.
# Struktur rumusan
|Bahagian|Isi|
|**Pendahuluan**|Satu ayat yang menyatakan tema atau fokus petikan|
|**Isi tersurat**|Diambil daripada petikan mengikut fokus soalan|
|**Isi tersirat**|Difikirkan sendiri mengikut fokus soalan|
|**Kesimpulan**|Satu ayat yang mengandungi cadangan atau harapan yang berkaitan|
# Langkah menulis
- Gariskan **kata kunci** dalam soalan. Contoh: "**kebaikan** membaca" dan "**cabaran** melaksanakannya".
- Tandakan **isi tersurat** dalam petikan.
- Senaraikan **isi tersirat** yang belum disebut.
- Tulis dalam **satu perenggan** dengan penanda wacana.
- Kira jumlah perkataan.
# Contoh ayat pendahuluan
"Petikan membincangkan **kepentingan berkebun di rumah** dan **cabaran** yang dihadapi oleh penduduk bandar."
# Penanda wacana yang menjimatkan perkataan
**Selain itu, Malah, Seterusnya, Di samping itu, Walau bagaimanapun, Kesimpulannya**
! Semak arahan terkini guru tentang pembahagian markah isi, kerana skema pemarkahan boleh berubah.
~ Isi tersirat tidak boleh sama dengan isi tersurat. Contoh yang panjang juga perlu ditinggalkan.
? Soalan bertanya "kesan" tetapi kamu menulis "cara mengatasi". Apakah akibatnya?|Isi itu tidak menepati fokus soalan, jadi markah isi tidak diberi.`,
r: [{ t: 'Berbasikal ke tempat kerja semakin mendapat perhatian penduduk bandar. Amalan ini mengurangkan pelepasan asap kenderaan. Perbelanjaan bulanan juga dapat dijimatkan kerana basikal tidak memerlukan petrol. Tubuh pula menjadi lebih cergas tanpa perlu membayar yuran gimnasium. Bagaimanapun, ramai yang masih teragak-agak. Lorong basikal di sesetengah kawasan terputus-putus, manakala cuaca panas menyebabkan penunggang tiba dalam keadaan berpeluh.', i: [
  ['Antara berikut, yang manakah isi tersurat tentang kebaikan berbasikal?', 'Mengurangkan pelepasan asap kenderaan', ['Merapatkan hubungan keluarga', 'Lorong basikal terputus-putus', 'Cuaca menjadi panas'], 'Isi ini terdapat dalam petikan dan menepati "kebaikan".'],
  ['Antara berikut, yang manakah isi tersirat yang munasabah tentang kebaikan berbasikal?', 'Mengurangkan kesesakan jalan raya', ['Menjimatkan perbelanjaan petrol', 'Menjadikan tubuh cergas', 'Menyebabkan penunggang berpeluh'], 'Isi ini tidak disebut tetapi logik.'],
  ['Kesimpulan manakah paling sesuai?', 'Kesimpulannya, pihak berkuasa perlu menyediakan lorong basikal yang selamat agar lebih ramai penduduk berbasikal.', ['Kesimpulannya, basikal saya berwarna merah.', 'Kesimpulannya, semua kereta mesti dimusnahkan segera.', 'Lorong basikal terputus-putus.'], 'Ia berkaitan dengan tema dan mengandungi cadangan.'],
  ['Pendahuluan manakah paling tepat?', 'Petikan membincangkan kebaikan dan cabaran berbasikal ke tempat kerja.', ['Saya suka berbasikal.', 'Berbasikal ke tempat kerja mengurangkan asap.', 'Petikan ini sangat menarik untuk dibaca.'], 'Ia menyatakan tema petikan secara menyeluruh.'] ] }],
p: [ { q: 'Bahagian rumusan manakah yang <b>{c}</b>?', o: 1, i: [ ['menyatakan tema petikan', 'Pendahuluan'], ['diambil terus daripada petikan', 'Isi tersurat'], ['difikirkan sendiri mengikut fokus soalan', 'Isi tersirat'], ['mengandungi cadangan atau harapan', 'Kesimpulan'] ] } ],
e: [
 ['Had panjang rumusan SPM ialah ___.', '120 patah perkataan', ['50 patah perkataan', '250 patah perkataan', '350 patah perkataan'], 'Rumusan mesti padat.'],
 ['Pilih ayat rumusan yang paling padat.', 'Berkebun mengurangkan perbelanjaan dapur.', ['Berkebun, seperti menanam cili, terung, kangkung dan bayam di belakang rumah, dapat mengurangkan perbelanjaan.', 'Saya berpendapat berkebun itu sangat bagus sekali.', 'Pada suatu hari, Pak Ali berkebun.'], 'Contoh dan cerita ditinggalkan.'],
 ['Penanda wacana untuk menunjukkan pertentangan ialah ___.', 'walau bagaimanapun', ['selain itu', 'kesimpulannya', 'seterusnya'], 'Ia menandakan perubahan arah hujah.'] ],
tf: [['Contoh yang panjang perlu dimasukkan ke dalam rumusan.', 0, 'Hanya isi penting diperlukan.'], ['Isi tersirat tidak disebut secara langsung dalam petikan.', 1, 'Ia difikirkan sendiri.'], ['Rumusan boleh melebihi 120 patah perkataan tanpa kesan.', 0, 'Had perkataan mesti dipatuhi.'], ['Kesimpulan rumusan perlu berkaitan dengan tema.', 1, 'Ia merumuskan keseluruhan isi.']],
k: [['Fokus soalan ialah "punca kemerosotan minat membaca". Isi manakah tidak diterima?', 'Perpustakaan perlu dihias dengan menarik', ['Harga buku yang mahal', 'Gangguan media sosial', 'Kurang teladan daripada ibu bapa'], 'Itu langkah mengatasi, bukan punca.'],
 ['Rumusan kamu mempunyai 145 patah perkataan. Tindakan terbaik ialah ___.', 'membuang contoh dan menggabungkan ayat', ['membuang kesimpulan', 'membuang semua noktah', 'mengecilkan tulisan'], 'Isi penting mesti dikekalkan.'],
 ['Dua isi tersurat ialah "menjimatkan wang" dan "mengurangkan perbelanjaan". Mengapakah ini berisiko?', 'Kedua-duanya membawa maksud yang sama', ['Kedua-duanya terlalu pendek', 'Kedua-duanya isi tersirat', 'Kedua-duanya kesimpulan'], 'Isi yang bertindih tidak dikira dua kali.']] },

{ id: 'wacana5', icon: '🖋️', title: 'Wacana dan Gaya Penulisan Karangan',
n: `
**Wacana** ialah kesatuan fikiran yang lengkap, contohnya karangan, ucapan atau surat.
# Ciri perenggan isi yang baik
|Unsur|Contoh|
|**Isi**|Kempen kesedaran perlu diperluas.|
|**Huraian**|Masyarakat akan memahami bahaya pembuangan sampah.|
|**Contoh**|Misalnya, sekolah boleh menganjurkan Hari Tanpa Plastik.|
|**Penutup perenggan**|Dengan ini, tabiat baik dapat dipupuk sejak kecil.|
# Penanda wacana
|Fungsi|Contoh|
|**Menambah**|selain itu, di samping itu, tambahan pula|
|**Menentang**|walau bagaimanapun, sebaliknya, namun|
|**Akibat**|oleh itu, justeru, hasilnya|
|**Contoh**|misalnya, sebagai contoh|
|**Merumus**|kesimpulannya, tuntasnya|
# Kohesi dan koheren
- **Kohesi**: ayat bertaut melalui kata ganti nama, kata hubung dan pengulangan.
- **Koheren**: idea bersambung secara logik.
# Kosa kata yang menguatkan tulisan
**membelenggu, memupuk, menangani, proaktif, holistik, kelestarian, sejagat**
~ Jangan memasukkan peribahasa atau kata hebat tanpa memahami maksudnya. Ketepatan lebih penting daripada hiasan.
? "Justeru" bermaksud "oleh sebab itu" atau "malah"?|Dalam karangan moden, "justeru" digunakan untuk menunjukkan akibat. Kamus juga memberi makna "malah" atau "bahkan".`,
p: [ { q: 'Apakah fungsi penanda wacana <b>{c}</b>?', o: 1, i: [ ['selain itu', 'Menambah isi'], ['walau bagaimanapun', 'Menunjukkan pertentangan'], ['oleh itu', 'Menunjukkan akibat'], ['misalnya', 'Memberi contoh'], ['kesimpulannya', 'Merumus'], ['tambahan pula', 'Menambah isi'], ['tuntasnya', 'Merumus'] ] },
 { q: 'Pilih kata yang tepat: <b>{c}</b>', i: [ ['Masalah pengangguran terus ___ golongan belia. (membelenggu/memupuk)', 'membelenggu'], ['Gotong-royong dapat ___ semangat bekerjasama. (memupuk/membelenggu)', 'memupuk'], ['Kerajaan perlu ___ isu banjir kilat. (menangani/menandatangani)', 'menangani'], ['Kita mesti menjaga ___ hutan untuk generasi akan datang. (kelestarian/kelesuan)', 'kelestarian'] ] } ],
e: [
 ['Banyak kempen telah dijalankan. ___, sampah masih dibuang merata-rata.', 'Walau bagaimanapun', ['Oleh itu', 'Misalnya', 'Tambahan pula'], 'Ayat kedua bertentangan dengan jangkaan.'],
 ['Harga buku semakin mahal. ___, ramai murid memilih e-buku.', 'Oleh itu', ['Sebaliknya', 'Misalnya', 'Walaupun'], 'Ayat kedua ialah akibat.'],
 ['Ayat isi yang paling jelas ialah ___.', 'Ibu bapa perlu mengehadkan masa skrin anak-anak.', ['Skrin itu berkilat.', 'Anak-anak.', 'Masa ialah emas, kata orang, dan begitulah.'], 'Ia menyatakan satu idea yang boleh dihuraikan.'] ],
tf: [['Koheren bermaksud idea bersambung secara logik.', 1, 'Pembaca dapat mengikuti hujah.'], ['Satu perenggan sebaiknya memuatkan lima isi berbeza.', 0, 'Satu perenggan sebaiknya satu isi utama.'], ['"Misalnya" memperkenalkan contoh.', 1, 'Ia menyokong huraian.'], ['Lebih banyak peribahasa pasti menghasilkan karangan lebih baik.', 0, 'Peribahasa mesti sesuai dan tepat.']],
k: [['Susun perenggan: (1) Misalnya, murid boleh menanam sayur. (2) Kebun sekolah memupuk tanggungjawab. (3) Mereka belajar menjaga benda hidup setiap hari.', '2, 3, 1', ['1, 2, 3', '3, 1, 2', '1, 3, 2'], 'Isi, huraian, kemudian contoh.'],
 ['Pilih penutup karangan yang paling baik untuk tajuk keselamatan jalan raya.', 'Tuntasnya, setiap pengguna perlu mengubah sikap agar nyawa tidak lagi melayang sia-sia.', ['Itu sahaja daripada saya.', 'Jalan raya diperbuat daripada tar.', 'Kemalangan pasti berlaku juga.'], 'Ia merumus dan memberi harapan.'],
 ['Hujah "semua remaja malas membaca" lemah kerana ___.', 'terlalu umum tanpa bukti', ['terlalu pendek', 'menggunakan kata nama', 'tiada peribahasa'], 'Tulis "sesetengah remaja" dan sokong dengan bukti.']] },

{ id: 'faham5', icon: '📖', title: 'Pemahaman dan KBAT SPM',
n: `
# Kemahiran yang diuji
- **Mentafsir** maksud rangkai kata
- **Mengesan** isi tersurat
- **Menaakul**: membuat kesimpulan daripada bukti
- **Menilai** hujah penulis
- **Mencadangkan** penyelesaian
# Menjawab soalan petikan sastera
- Kenal pasti **watak, latar** dan **peristiwa** dalam petikan.
- Untuk soalan **perwatakan**, berikan **sifat dan bukti**.
- Untuk soalan **"jika anda watak itu"**, berikan tindakan dan sebab.
- Untuk soalan **banding**, nyatakan persamaan atau perbezaan bagi **kedua-dua** teks.
# Contoh jawapan perwatakan
"Watak itu **penyabar** kerana dia tidak membalas ejekan rakannya, sebaliknya terus menyiapkan kerja."
# Pengurusan masa Kertas 2 (2 jam 30 minit)
|Bahagian|Markah|Cadangan masa|
|A: Sistem dan aplikasi bahasa|35|45 minit|
|B: Pemahaman|35|55 minit|
|C: Rumusan|30|40 minit|
|Semakan||10 minit|
Pembahagian masa ini cadangan sahaja. Ubah mengikut kekuatan kamu.
~ Jangan menulis sifat watak tanpa bukti. "Dia baik" tidak memadai.
? Apakah beza "nilai" dengan "pengajaran"?|Nilai ditulis sebagai kata atau frasa, contohnya "kegigihan". Pengajaran ditulis dalam ayat, contohnya "Kita hendaklah gigih berusaha".`,
r: [{ t: 'Surat itu sudah tiga hari terletak di atas almari. Mak Som tahu daripada siapa datangnya, dan kerana itulah dia belum membukanya. Setiap pagi dia mengelap habuk di sekelilingnya, tetapi tidak pernah menyentuh sampulnya. "Mak, baca sahajalah," kata Suhana. Mak Som tersenyum. "Selagi belum dibuka, abang kamu masih boleh pulang bulan ini." Pada petang keempat, pintu pagar berbunyi. Seorang lelaki dengan beg galas besar berdiri di halaman. "Mak tak baca surat saya?" tanyanya. Mak Som mengambil surat itu, lalu menyelitkannya ke dalam api dapur.', i: [
  ['Mengapakah Mak Som tidak membuka surat itu?', 'Dia takut berita bahawa anaknya tidak pulang', ['Dia tidak pandai membaca', 'Surat itu bukan miliknya', 'Dia terlupa'], 'Dia berkata selagi belum dibuka, abang masih boleh pulang.'],
  ['Perbuatan mengelap habuk di sekeliling surat menunjukkan bahawa Mak Som ___.', 'sentiasa memikirkan surat itu', ['membenci anaknya', 'mahu menjual almari', 'tidak peduli langsung'], 'Dia memerhatikannya setiap pagi.'],
  ['Membakar surat pada akhir cerita paling sesuai ditafsir sebagai ___.', 'kebimbangannya sudah berakhir', ['dia marah akan Suhana', 'dia mahu memasak', 'surat itu berbahaya'], 'Anaknya sudah pulang, jadi surat itu tidak bermakna lagi.'],
  ['Nilai yang paling jelas dalam petikan ialah ___.', 'kasih sayang keluarga', ['patriotisme', 'kerajinan', 'keadilan'], 'Kerinduan ibu menjadi inti cerita.'] ] },
 { t: 'Sesetengah pihak mencadangkan agar kerja rumah dihapuskan sepenuhnya. Mereka berhujah bahawa murid keletihan dan kehilangan masa bersama-sama keluarga. Hujah ini ada kebenarannya, tetapi penyelesaiannya terlalu mudah. Masalahnya bukan kewujudan kerja rumah, sebaliknya kerja rumah yang berulang-ulang tanpa tujuan. Dua soalan yang memaksa murid berfikir lebih bernilai daripada empat puluh soalan yang hanya memenatkan tangan. Guru, sekolah dan ibu bapa perlu duduk semeja menentukan kadarnya.', i: [
  ['Pendirian penulis ialah ___.', 'kerja rumah perlu dikekalkan tetapi diperbaik', ['kerja rumah mesti dihapuskan', 'kerja rumah perlu ditambah', 'ibu bapa perlu membuat kerja rumah'], 'Penulis menolak penghapusan tetapi mengkritik kerja yang berulang.'],
  ['Maksud "duduk semeja" dalam petikan ialah ___.', 'berbincang bersama-sama', ['makan bersama-sama', 'berkongsi kerusi', 'bertengkar'], 'Mereka perlu menentukan kadar bersama-sama.'],
  ['"Memenatkan tangan" membayangkan soalan yang ___.', 'banyak tetapi kurang mencabar fikiran', ['memerlukan kemahiran tinggi', 'dijawab secara lisan', 'terlalu sedikit'], 'Hanya tangan yang bekerja, bukan fikiran.'],
  ['Bagaimanakah penulis menunjukkan sikap yang adil?', 'Mengakui kebenaran hujah pihak lawan', ['Mengejek pihak lawan', 'Mengelak daripada memberi pendirian', 'Menggunakan angka palsu'], 'Penulis menyatakan "Hujah ini ada kebenarannya".'] ] }],
p: [ { q: 'Tukarkan nilai <b>{c}</b> kepada pengajaran.', o: 1, i: [ ['kegigihan', 'Kita hendaklah gigih berusaha.'], ['kejujuran', 'Kita mestilah bercakap benar.'], ['kasih sayang', 'Kita perlu menyayangi ahli keluarga.'], ['kerjasama', 'Kita hendaklah bekerjasama menyelesaikan masalah.'] ] } ],
tf: [['Sifat watak perlu disokong dengan bukti.', 1, 'Bukti diambil daripada tindakan atau dialog.'], ['Pengajaran lazimnya ditulis dalam ayat penuh.', 1, 'Nilai pula ditulis sebagai kata atau frasa.'], ['Soalan banding boleh dijawab dengan satu teks sahaja.', 0, 'Kedua-dua teks perlu disentuh.'], ['Kertas 2 SPM berlangsung selama dua jam setengah.', 1, 'Pembahagian masa amat penting.']],
k: [['"Jika anda jiran Mak Som, apakah tindakan anda?" Jawapan terbaik ialah ___.', 'Saya akan kerap menziarahinya supaya dia tidak berasa sunyi.', ['Saya akan membuka surat itu diam-diam.', 'Saya tidak tahu.', 'Mak Som ialah ibu Suhana.'], 'Ia tindakan yang munasabah bersama-sama sebab.'],
 ['Dalam satu petikan, watak berkata "Tak mengapa" sambil menggenggam tangan hingga putih. Apakah yang boleh disimpulkan?', 'Dia menyembunyikan kemarahan atau kesedihan', ['Dia benar-benar gembira', 'Dia kesejukan', 'Dia mahu bersalaman'], 'Tindakannya bertentangan dengan kata-katanya.'],
 ['Hujah manakah paling kukuh untuk menyokong waktu tidur yang cukup?', 'Murid yang cukup tidur lebih mudah memberi tumpuan di kelas.', ['Tidur itu seronok.', 'Semua orang tidur.', 'Katil saya selesa.'], 'Ia mempunyai sebab dan kesan yang jelas.']] }
];
