/* Kandungan Tingkatan 4 (KSSM). Semua nota, ayat, petikan dan soalan ditulis sendiri. */
window.BM = window.BM || {};
window.BM[4] = [
{ id: 'bentukkata', icon: '🧱', title: 'Bentuk Kata: Morfologi',
n: `
**Morfologi** ialah bidang yang mengkaji struktur, bentuk dan golongan kata.
# Empat bentuk kata
|Bentuk|Maksud|Contoh|
|**Kata tunggal**|Satu kata dasar tanpa imbuhan|buku, lari, dan|
|**Kata terbitan**|Kata dasar + imbuhan|pembaca, berlari|
|**Kata majmuk**|Dua kata dasar atau lebih yang membawa satu maksud|jalan raya, ibu bapa|
|**Kata ganda**|Seluruh atau sebahagian kata diulang|buku-buku, lelangit|
# Kata tunggal
- **Satu suku kata**: cat, wang, bas
- **Dua suku kata**: meja, lari
- **Tiga suku kata atau lebih**: kerusi, masyarakat
- **Akronim**: tergolong sebagai kata tunggal. Contoh: **tadika, pawagam, LRT**
# Akronim dan singkatan huruf
- Dilafazkan sebagai kata: **cerpen, ADUN, Bernama**
- Disebut huruf demi huruf: **SPM, UKM**
# Kata majmuk
- **Rangkai kata bebas**: nasi lemak, guru besar
- **Istilah khusus**: mata pelajaran, segi tiga
- **Yang bermaksud kiasan**: kaki ayam, anak emas
- **Mantap, ditulis bercantum**: tanggungjawab, warganegara, kakitangan, setiausaha, matahari
~ "Tanggung jawab" dan "warga negara" salah. Kedua-duanya ditulis bercantum.
? Mengapakah "tadika" digolongkan sebagai kata tunggal?|Ia berfungsi sebagai satu kata yang tidak menerima imbuhan, walaupun berasal daripada gabungan taman, didikan dan kanak-kanak.`,
p: [
 { q: 'Apakah bentuk kata <b>{c}</b>?', o: 1, i: [
  ['kejujuran', 'Kata terbitan'], ['kapal terbang', 'Kata majmuk'], ['gunung-ganang', 'Kata ganda'], ['almari', 'Kata tunggal'], ['tatabahasa', 'Kata majmuk'], ['pawagam', 'Kata tunggal'], ['membersihkan', 'Kata terbitan'], ['jejaka', 'Kata ganda'], ['kakitangan', 'Kata majmuk'] ] },
 { q: 'Apakah akronim atau singkatan bagi <b>{c}</b>?', i: [
  ['panggung wayang gambar', 'pawagam'], ['taman didikan kanak-kanak', 'tadika'], ['cerita pendek', 'cerpen'], ['Berita Nasional Malaysia', 'Bernama'], ['pusat sumber sekolah', 'PSS'], ['Ahli Dewan Undangan Negeri', 'ADUN'] ] } ],
e: [
 ['Pilih kata majmuk yang ejaannya betul.', 'setiausaha', ['setia usaha', 'tanggung jawab', 'warga negara'], '"Setiausaha", "tanggungjawab" dan "warganegara" ditulis bercantum.'],
 ['Pilih kata majmuk yang bersifat kiasan.', 'anak emas', ['jalan raya', 'segi tiga', 'kapal terbang'], '"Anak emas" bermaksud orang yang disayangi.'],
 ['Kata "ketidakadilan" ialah ___.', 'kata terbitan', ['kata tunggal', 'kata majmuk', 'kata ganda'], 'Ia menerima imbuhan ke-...-an.'],
 ['Kata tunggal yang mempunyai satu suku kata ialah ___.', 'wang', ['meja', 'masa', 'kerusi'], '"Wang" disebut dalam satu suku kata.'] ],
tf: [['Akronim tergolong dalam kata tunggal.', 1, 'Contohnya tadika dan pawagam.'], ['"Matahari" ditulis bercantum.', 1, 'Ia kata majmuk yang mantap.'], ['Kata terbitan tidak menerima imbuhan.', 0, 'Kata terbitan terbentuk melalui imbuhan.'], ['"Lelangit" ialah kata ganda separa.', 1, 'Suku kata pertama digandakan.'], ['Morfologi mengkaji binaan ayat.', 0, 'Binaan ayat dikaji dalam sintaksis.']],
k: [['Kata majmuk "ibu kota" berbeza daripada frasa "ibu Farah" kerana "ibu kota" ___.', 'membawa satu maksud khusus yang padu', ['mempunyai dua orang ibu', 'boleh disisipi kata lain', 'ialah kata ganda'], 'Unsur kata majmuk membentuk satu konsep.'],
 ['Antara kata berikut, yang manakah dibentuk sebagai akronim?', 'kugiran (kumpulan gitar rancak)', ['pembaca', 'buku-buku', 'lapangan terbang'], 'Ia dibentuk daripada bahagian beberapa perkataan.'],
 ['Mengapakah "nasi lemak itu" betul tetapi "nasi yang lemak" tidak semestinya hidangan yang sama?', 'Kata majmuk tidak boleh disisipi unsur lain tanpa mengubah maksud', ['"Yang" kata nama', '"Lemak" kata kerja', 'Nasi ialah kata ganda'], 'Ujian penyisipan membezakan kata majmuk dengan frasa.']] },

{ id: 'terbitan', icon: '🔧', title: 'Kata Terbitan dan Proses Peluluhan',
n: `
# Kata nama terbitan
|Imbuhan|Contoh|
|**peN-**|pelari, penulis, pengurus|
|**peR-, pe-**|pertapa, petani, pesara|
|**juru-**|juruterbang|
|**-an**|tulisan, makanan|
|**peN-...-an**|pembacaan, penulisan|
|**peR-...-an**|perjuangan, perikanan|
|**ke-...-an**|kejayaan, kesihatan|
# pe- dengan peN-
- **pe-** bermaksud orang yang melakukan sesuatu dan padanannya kata kerja **beR-**: pelajar (belajar), petinju (bertinju), pesukan.
- **peN-** berpadanan dengan **meN-**: penulis (menulis), penyapu (menyapu).
# Kata kerja terbitan
- **-kan** menunjukkan melakukan sesuatu untuk orang lain atau menyebabkan: membelikan, membesarkan.
- **-i** menunjukkan tempat, berulang atau memberi: menduduki, memukuli, menghadiahi.
|Dengan -kan|Dengan -i|
|menghadiahkan **buku** kepada adik|menghadiahi **adik** buku|
|menyiramkan **air** pada pokok|menyirami **pokok** dengan air|
# Peluluhan
Huruf **k, p, s, t** luluh, kecuali pada gugus konsonan dan sebahagian kata pinjaman.
Contoh: tafsir jadi **mentafsir**, syukur jadi **mensyukuri**, taat jadi **mentaati**.
! Dalam "mempertahankan", huruf **t** tidak luluh kerana didahului **per-**.
~ "Pengkaji" betul kerana ejaan ini membezakannya daripada "pengaji" (orang yang mengaji).
? Mengapakah "penyair" bukan "pensyair"?|Bentuk "penyair" sudah mantap dalam bahasa Melayu.`,
p: [
 { q: 'Bentukkan kata terbitan yang sesuai: <b>{c}</b>', i: [
  ['Orang yang bertinju ialah ___.', 'petinju'], ['Perbuatan membaca disebut ___.', 'pembacaan'], ['Hasil daripada menulis ialah ___.', 'tulisan'], ['Orang yang mengurus ialah ___.', 'pengurus'], ['Bidang berkaitan ikan ialah ___.', 'perikanan'], ['Keadaan yang sihat disebut ___.', 'kesihatan'] ] },
 { q: 'Lengkapkan dengan bentuk -kan atau -i: <b>{c}</b>', i: [
  ['Datuk ___ cucunya sebuah basikal. (hadiah)', 'menghadiahi'], ['Kakak ___ adik sepasang kasut. (beli)', 'membelikan'], ['Tetamu itu ___ kerusi hadapan. (duduk)', 'menduduki'], ['Ibu ___ pokok bunga dengan air. (siram)', 'menyirami|menyiram'], ['Mereka ___ jalan yang sempit itu. (besar)', 'membesarkan'], ['Kita mesti ___ undang-undang. (patuh)', 'mematuhi'] ] } ],
e: [
 ['Pilih ayat yang gramatis.', 'Kerajaan menganugerahi pahlawan itu pingat keberanian.', ['Kerajaan menganugerahkan pahlawan itu pingat keberanian.', 'Kerajaan dianugerahi pahlawan itu pingat keberanian.', 'Kerajaan beranugerah pahlawan itu pingat keberanian.'], '"Menganugerahi" diikuti oleh penerima.'],
 ['Pilih ejaan yang betul.', 'mensyukuri', ['menyukuri', 'mesyukuri', 'mengsyukuri'], 'Digraf sy tidak luluh.'],
 ['Askar itu ___ negara daripada pencerobohan.', 'mempertahankan', ['mempernahankan', 'memertahankan', 'mempertahani'], 'Huruf t kekal selepas "per-".'],
 ['Pilih kata terbitan yang menunjukkan alat.', 'penyapu', ['pesara', 'kejujuran', 'perikanan'], 'Penyapu ialah alat untuk menyapu.'] ],
tf: [['"Pelajar" berpadanan dengan "belajar".', 1, 'Kedua-duanya mempunyai bentuk khas pel- dan bel-.'], ['"Membelikan adik baju" bermaksud adik penerima.', 1, 'Akhiran -kan membawa makna untuk orang lain.'], ['"Menghadiahi buku kepada adik" ialah bentuk yang tepat.', 0, 'Yang betul: "menghadiahkan buku kepada adik".'], ['Huruf p dalam "mempertingkatkan" tidak luluh.', 1, 'Awalan "per-" kekal.'], ['"Mentaati" betul walaupun huruf t tidak luluh.', 1, 'Kata "taat" ialah kata pinjaman Arab.']],
k: [['"Penulisan buku itu mengambil masa dua tahun, tetapi tulisannya kemas." Apakah bezanya?', '"Penulisan" ialah proses, "tulisan" ialah hasil', ['"Penulisan" ialah hasil, "tulisan" ialah proses', 'Kedua-duanya orang', 'Kedua-duanya alat'], 'Apitan peN-...-an menunjukkan proses.'],
 ['"Dia melempari anjing itu" bermaksud ___.', 'membaling sesuatu ke arah anjing itu', ['mencampakkan anjing itu', 'memberi anjing itu makanan', 'dilempar oleh anjing'], 'Dengan -i, objeknya ialah sasaran.'],
 ['Pilih pasangan yang berpadanan tepat.', 'pesukan, bersukan', ['penulis, bertulis', 'pesara, menyara', 'petinju, meninju-ninju'], 'pe- berpadanan dengan beR-.']] },

{ id: 'golongan', icon: '🗂️', title: 'Golongan Kata',
n: `
# Empat golongan kata utama
|Golongan|Fungsi|Contoh|
|**Kata nama**|Menamakan|sekolah, Zarina, beliau|
|**Kata kerja**|Menunjukkan perbuatan atau keadaan|berlari, menulis|
|**Kata adjektif**|Menerangkan sifat atau keadaan|tekun, biru|
|**Kata tugas**|Menghubung, menegas, membantu dan lain-lain|dan, sangat, telah|
# Kata adjektif
Sembilan jenis: **sifat, warna, ukuran, bentuk, waktu, jarak, cara, perasaan, pancaindera**.
# Kata tugas
|Kumpulan|Contoh|
|**Penyambung ayat**|dan, tetapi, yang, bahawa, kerana|
|**Praklausa**|kata seru, kata tanya, kata perintah, kata pangkal ayat, kata pembenar|
|**Prafrasa**|kata bantu, penguat, penegas, nafi, pemeri, sendi nama, arah, bilangan|
|**Pascakata**|kata pembenda (-nya), penekan (-nya)|
# ialah atau adalah?
- **ialah** diikuti **frasa nama**: Ibu kota Malaysia **ialah** Kuala Lumpur.
- **adalah** diikuti **frasa adjektif** atau **frasa sendi nama**: Hujah itu **adalah** benar. Hadiah ini **adalah** untuk ibu.
# -nya sebagai pembenda dan penekan
- **Pembenda**: "**Lajunya** seperti kilat." Kata adjektif dijadikan kata nama.
- **Penekan**: "**Sesungguhnya** dia jujur."
~ "Adalah" tidak boleh hadir di hadapan kata nafi atau frasa kerja. "Tujuan kami adalah tidak..." salah.
? Bagaimanakah "cantik" dalam "Lukisan yang cantik itu dijual" dikenal pasti?|"Cantik" boleh didahului "sangat", jadi ia kata adjektif.`,
p: [
 { q: 'Apakah golongan kata yang bergaris: "<b>{c}</b>"?', o: 1, i: [
  ['Kejujuran Mina <u>dipuji</u>.', 'Kata kerja'], ['<u>Kejujuran</u> Mina dipuji.', 'Kata nama'], ['Dia berjalan dengan <u>perlahan</u>.', 'Kata adjektif'], ['Dia hadir <u>tetapi</u> diam sahaja.', 'Kata tugas'], ['<u>Beliau</u> tokoh negara.', 'Kata nama'], ['Kami <u>akan</u> pulang esok.', 'Kata tugas'], ['Kain <u>biru</u> itu mahal.', 'Kata adjektif'] ] },
 { q: 'Apakah jenis kata tugas <b>{c}</b>?', o: 1, i: [
  ['sudah', 'Kata bantu'], ['amat', 'Kata penguat'], ['ialah', 'Kata pemeri'], ['bukan', 'Kata nafi'], ['jangan', 'Kata perintah'], ['hatta', 'Kata pangkal ayat'], ['juga', 'Kata penegas'], ['wah', 'Kata seru'] ] } ],
e: [
 ['Punca kemalangan itu ___ kecuaian pemandu.', 'ialah', ['adalah', 'bagi', 'oleh'], '"Kecuaian pemandu" ialah frasa nama.'],
 ['Sumbangan ini ___ daripada orang ramai.', 'adalah', ['ialah', 'bukan ialah', 'merupakan'], '"Daripada orang ramai" ialah frasa sendi nama.'],
 ['Dia ___ doktor. Dia jururawat.', 'bukan', ['tidak', 'tiada', 'belum'], '"Bukan" menafikan frasa nama.'],
 ['Kata adjektif pancaindera ialah ___.', 'harum', ['bulat', 'segera', 'biru tua'], '"Harum" dikesan melalui deria bau.'],
 ['Dalam "Indahnya pemandangan ini", -nya ditulis ___.', 'bercantum dengan kata di hadapannya', ['terpisah daripada kata itu', 'dengan sempang', 'dengan huruf besar'], '-nya sentiasa ditulis bercantum.'] ],
tf: [['"Ialah" boleh diikuti frasa adjektif.', 0, '"Adalah" digunakan di hadapan frasa adjektif.'], ['"Hatta" dan "maka" ialah kata pangkal ayat.', 1, 'Ia sering ditemukan dalam prosa klasik.'], ['Kata bantu aspek menunjukkan masa.', 1, 'Contohnya telah, sedang, akan.'], ['Kata ganti nama tergolong dalam kata kerja.', 0, 'Ia tergolong dalam kata nama.'], ['"Amat" hadir di hadapan kata adjektif.', 1, 'Contohnya "amat rajin".']],
k: [['Pilih ayat yang gramatis.', 'Matlamat program ini adalah untuk membantu petani.', ['Matlamat program ini ialah adalah membantu petani.', 'Matlamat program ini ialah untuk adalah petani.', 'Matlamat program ini untuk ialah petani.'], '"Untuk membantu petani" bermula dengan "untuk", jadi "adalah" sesuai.'],
 ['Kata "makan" dalam "Makan pagi penting untuk murid" berfungsi sebagai ___.', 'sebahagian daripada subjek', ['kata bantu', 'kata hubung', 'predikat'], '"Makan pagi" menjadi perkara yang diterangkan.'],
 ['Mengapakah ayat "Dia bukan malas, tetapi sakit" boleh diterima?', '"Bukan" menunjukkan pertentangan', ['"Malas" kata nama', '"Sakit" kata kerja', '"Bukan" sama dengan "belum"'], '"Bukan" boleh menafikan frasa adjektif dalam ayat pertentangan.']] },

{ id: 'frasa4', icon: '🧩', title: 'Frasa dan Ayat Dasar',
n: `
**Sintaksis** ialah bidang yang mengkaji hukum pembentukan frasa, klausa dan ayat.
# Empat pola ayat dasar
|Pola|Binaan|Contoh|
|1|**FN + FN**|Ayah saya jurutera.|
|2|**FN + FK**|Murid itu sedang membaca.|
|3|**FN + FA**|Bilik itu sangat luas.|
|4|**FN + FSN**|Kunci itu di dalam laci.|
# Subjek dan predikat
- **Subjek** ialah perkara yang diterangkan.
- **Predikat** ialah bahagian yang menerangkan subjek.
- Ayat **songsang**: predikat didahulukan. "Sudah sampai | tetamu itu."
# Binaan frasa nama
Frasa nama boleh mengandungi **bilangan + penjodoh + gelaran + inti + penerang + penentu**.
Contoh: **dua orang guru muda itu**
# Konstituen ayat
Dalam "Pemuda yang berani itu menyelamatkan mangsa":
- Subjek: **Pemuda yang berani itu**
- Predikat: **menyelamatkan mangsa**
- Objek: **mangsa**
~ Subjek tidak semestinya perkataan pertama. Dalam ayat songsang, subjek berada di belakang.
? Apakah subjek "Di hadapan sekolah gerai Pak Mat"?|"Gerai Pak Mat". Ayat ini songsang. Susunan biasanya "Gerai Pak Mat di hadapan sekolah".`,
p: [
 { q: 'Apakah subjek bagi ayat "<b>{c}</b>"?', i: [
  ['Pelajar yang cemerlang itu menerima biasiswa.', 'Pelajar yang cemerlang itu'], ['Sudah pulang tetamu itu.', 'tetamu itu'], ['Rumah di tepi sungai itu dilanda banjir.', 'Rumah di tepi sungai itu'], ['Sungguh merdu suara penyanyi itu.', 'suara penyanyi itu'], ['Dua buah lori besar berlanggar.', 'Dua buah lori besar'] ] },
 { q: 'Apakah pola ayat "<b>{c}</b>"?', o: 1, i: [
  ['Beliau pegawai daerah.', 'FN + FN'], ['Para petani menuai padi.', 'FN + FK'], ['Keputusan itu amat mengejutkan.', 'FN + FA'], ['Pejabatnya di tingkat dua.', 'FN + FSN'], ['Bapanya bekas askar.', 'FN + FN'], ['Ombak malam ini ganas.', 'FN + FA'] ] } ],
e: [
 ['Predikat bagi "Peserta dari Perak itu memenangi hadiah utama" ialah ___.', 'memenangi hadiah utama', ['Peserta dari Perak itu', 'hadiah utama', 'dari Perak itu'], 'Predikat bermula dengan kata kerja.'],
 ['Pilih ayat yang berpola FN + FSN.', 'Sumbangan ini daripada alumni.', ['Alumni menyumbang.', 'Sumbangan ini besar.', 'Ini sumbangan alumni.'], 'Predikatnya bermula dengan "daripada".'],
 ['Susunan biasa bagi "Amat mengecewakan keputusan itu" ialah ___.', 'Keputusan itu amat mengecewakan', ['Mengecewakan amat keputusan itu', 'Itu keputusan mengecewakan amat', 'Keputusan amat itu mengecewakan'], 'Subjek diletakkan sebelum predikat.'],
 ['Pilih frasa nama yang binaannya betul.', 'tiga orang pelajar baharu itu', ['tiga pelajar orang baharu itu', 'pelajar itu tiga orang baharu', 'orang tiga baharu pelajar itu'], 'Urutannya bilangan, penjodoh, inti, penerang, penentu.'] ],
tf: [['Predikat menerangkan subjek.', 1, 'Setiap ayat dasar mempunyai kedua-duanya.'], ['Ayat dasar bahasa Melayu mempunyai empat pola.', 1, 'FN+FN, FN+FK, FN+FA dan FN+FSN.'], ['Dalam ayat songsang, subjek sentiasa hilang.', 0, 'Subjek hanya berpindah ke belakang.'], ['Sintaksis mengkaji bunyi bahasa.', 0, 'Bunyi dikaji dalam fonetik dan fonologi.'], ['"Kunci itu di dalam laci" berpola FN + FSN.', 1, 'Predikatnya frasa sendi nama.']],
k: [['Pilih ayat yang boleh dihasilkan daripada pola FN + FK dengan memperluas predikat.', 'Nelayan itu sudah menurunkan pukat di tengah laut.', ['Nelayan tua yang tabah itu gigih.', 'Nelayan itu di jeti.', 'Itu nelayan Kuala Kedah.'], 'Kata bantu, objek dan keterangan ditambah pada predikat.'],
 ['Ayat "Kucing Aminah yang comel" belum lengkap kerana ___.', 'tiada predikat', ['tiada kata nama', 'terlalu panjang', 'tiada kata adjektif'], 'Itu hanya frasa nama.'],
 ['Mengapakah penyair sering menggunakan susunan songsang?', 'Untuk penegasan dan rima', ['Kerana subjek tidak wujud', 'Kerana tatabahasa tidak penting', 'Untuk menambah imbuhan'], 'Bahagian yang didahulukan mendapat perhatian.']] },

{ id: 'ayat4', icon: '🔗', title: 'Ayat Tunggal, Ayat Majmuk dan Cerakin',
n: `
# Ayat tunggal
Mengandungi **satu klausa** sahaja: satu subjek dan satu predikat.
- Susunan biasa: **Penduduk kampung** | membaiki jambatan.
- Susunan songsang: **Membaiki jambatan** | penduduk kampung.
# Ayat majmuk
|Jenis|Kata hubung|Contoh|
|**Gabungan susun tambah**|dan, lalu, serta|Dia mandi lalu bersarapan.|
|**Gabungan pertentangan**|tetapi, sedangkan, namun|Dia miskin tetapi jujur.|
|**Gabungan pilihan**|atau|Kamu mahu ikut atau tinggal?|
|**Pancangan relatif**|yang|Kedai yang baharu itu ramai pelanggan.|
|**Pancangan komplemen**|bahawa, untuk|Dia sedar bahawa dia bersalah.|
|**Pancangan keterangan**|kerana, supaya, jika, walaupun...|Dia berjaya kerana tekun.|
|**Campuran**|Lebih daripada satu jenis|Dia yang sakit itu bangun dan makan.|
# Mencerakinkan ayat
- Kenal pasti **kata kerja** dan **kata hubung**.
- Tulis setiap klausa sebagai **ayat tunggal yang lengkap**.
- Kembalikan **subjek** yang digugurkan.
Contoh: "Kakak membeli baju dan memakainya."
- Kakak membeli baju.
- Kakak memakai baju itu.
~ Ayat cerakin tidak boleh mengekalkan kata hubung "dan" atau "yang" di awal ayat.
? Berapakah ayat tunggal dalam "Budak yang menangis itu mencari ibunya"?|Dua: "Budak itu menangis." dan "Budak itu mencari ibunya."`,
p: [
 { q: 'Apakah jenis ayat "<b>{c}</b>"?', o: 1, i: [
  ['Dia mengambil kunci lalu membuka pintu.', 'Ayat majmuk gabungan'], ['Gadis yang menari itu sepupu saya.', 'Ayat majmuk pancangan'], ['Penduduk kampung itu bergotong-royong pada hari Ahad.', 'Ayat tunggal'], ['Lelaki yang cedera itu duduk dan menunggu.', 'Ayat majmuk campuran'], ['Kami bersorak kerana pasukan kami menang.', 'Ayat majmuk pancangan'], ['Abang bekerja, tetapi kakak masih belajar.', 'Ayat majmuk gabungan'] ] },
 { q: 'Berapakah klausa dalam "<b>{c}</b>"?', o: 1, x: ['5'], i: [
  ['Hujan turun dengan lebat.', '1'], ['Adik menangis kerana jatuh.', '2'], ['Dia balik, mandi dan tidur.', '3'], ['Saya percaya bahawa budak yang rajin akan berjaya jika dia tabah.', '4'] ] } ],
e: [
 ['Gabungkan: "Encik Tan membuka kedai. Encik Tan menjual alat tulis. Kedai itu dekat dengan sekolah."', 'Encik Tan membuka kedai yang dekat dengan sekolah dan menjual alat tulis.', ['Encik Tan membuka kedai, dekat sekolah, jual alat tulis.', 'Encik Tan yang kedai dan sekolah menjual alat tulis.', 'Encik Tan membuka sekolah yang dekat dengan kedai alat tulis.'], '"Yang" menerangkan kedai, "dan" menambah perbuatan.'],
 ['Cerakinkan: "Pelajar yang tekun itu berjaya."', 'Pelajar itu tekun. Pelajar itu berjaya.', ['Pelajar yang tekun. Itu berjaya.', 'Pelajar itu tekun dan berjaya.', 'Yang tekun itu pelajar. Dia berjaya.'], 'Setiap klausa ditulis sebagai ayat lengkap.'],
 ['Pilih ayat majmuk pancangan komplemen.', 'Saksi itu mengesahkan bahawa lampu isyarat sudah merah.', ['Saksi itu berdiri dan bersumpah.', 'Saksi yang tua itu penat.', 'Saksi itu datang kerana dipanggil.'], '"Bahawa" memperkenalkan komplemen.'],
 ['Kata hubung "sedangkan" menunjukkan ___.', 'pertentangan', ['sebab', 'tujuan', 'syarat'], 'Contohnya "Dia kaya sedangkan adiknya miskin".'] ],
tf: [['Ayat tunggal hanya mempunyai satu klausa.', 1, 'Satu subjek dan satu predikat.'], ['Ayat tunggal semestinya pendek.', 0, 'Ia boleh panjang selagi hanya ada satu klausa.'], ['"Dia miskin tetapi jujur" ialah ayat majmuk gabungan.', 1, 'Klausanya setara.'], ['Semasa mencerakinkan ayat, subjek yang digugurkan dikembalikan.', 1, 'Setiap ayat mesti lengkap.'], ['"Supaya" membentuk ayat majmuk gabungan.', 0, 'Ia membentuk pancangan keterangan.']],
k: [['Pilih gabungan ayat yang tidak mengubah maksud "Dia tidak lulus. Dia malas."', 'Dia tidak lulus kerana malas.', ['Dia tidak lulus walaupun malas.', 'Dia tidak lulus supaya malas.', 'Dia tidak lulus lalu malas.'], 'Malas ialah sebab.'],
 ['"Guru itu menegur murid yang bising" berbeza daripada "Guru yang bising itu menegur murid" kerana ___.', '"yang bising" menerangkan kata nama yang berlainan', ['kedua-duanya ayat tunggal', 'ayat kedua tiada subjek', 'ayat pertama tiada objek'], 'Kedudukan klausa relatif menentukan maksud.'],
 ['Ayat majmuk yang terlalu panjang dalam karangan sebaiknya ___.', 'dipecahkan kepada dua ayat yang jelas', ['ditambah tiga kata hubung lagi', 'dibuang semua subjek', 'ditulis tanpa noktah'], 'Kejelasan lebih penting daripada panjang ayat.']] },

{ id: 'sunting4', icon: '🛠️', title: 'Penyuntingan Kata dan Tatabahasa',
n: `
# Kesalahan ejaan
|Salah|Betul|
|menfokuskan|**memfokuskan**|
|analisa|**analisis**|
|menyuci|**mencuci**|
|kereta baru|**kereta baharu**|
|mahu pun|**mahupun**|
|tanggung jawab|**tanggungjawab**|
# baru atau baharu?
- **baru** menunjukkan **masa**: Dia **baru** pulang.
- **baharu** menunjukkan **sifat**, lawan lama: Kereta **baharu**.
# pun
- Bercantum dalam: **walaupun, meskipun, adapun, sungguhpun, mahupun, kalaupun, biarpun**
- Terpisah apabila bermaksud juga: **dia pun, sedikit pun**
# Kesalahan tatabahasa yang kerap
- **Penjodoh bilangan** yang tidak tepat: "sebuah pisau" jadi **sebilah pisau**
- **Kata sendi**: "dari kayu" jadi **daripada kayu**
- **Kata ganda** selepas penanda jamak: "banyak rumah-rumah" jadi **banyak rumah**
- **Kata ganti nama diri** yang tidak hormat: "Sultan dan dia" jadi **Sultan dan baginda**
- **Hukum D-M**: "lain negeri" jadi **negeri lain**
~ Semasa menyunting, pastikan pembetulan kamu tidak menghasilkan kesalahan baharu.
? "Dia tidak bercakap sepatah pun." Mengapakah "pun" terpisah?|"Pun" di sini berfungsi menegaskan "sepatah", bukan sebahagian kata hubung.`,
p: [
 { q: 'Betulkan kesalahan dalam <b>{c}</b>.', i: [
  ['sebuah pisau', 'sebilah pisau'], ['banyak rumah-rumah', 'banyak rumah'], ['diperbuat dari kayu', 'diperbuat daripada kayu'], ['lain negeri', 'negeri lain'], ['kasut baru saya mahal', 'kasut baharu saya mahal'], ['menfokuskan perhatian', 'memfokuskan perhatian'], ['mahu pun', 'mahupun'], ['diapun', 'dia pun'] ] } ],
e: [
 ['Pilih ayat yang gramatis.', 'Beberapa orang penduduk menyerahkan bantahan bertulis.', ['Beberapa orang penduduk-penduduk menyerahkan bantahan bertulis.', 'Beberapa penduduk-penduduk menyerahkan bantahan bertulis.', 'Beberapa buah penduduk menyerahkan bantahan bertulis.'], 'Penanda jamak tidak diikuti kata ganda.'],
 ['Abang ___ sahaja membeli komputer ___.', 'baru, baharu', ['baharu, baru', 'baru, baru', 'baharu, baharu'], '"Baru" menunjukkan masa, "baharu" menunjukkan sifat.'],
 ['Pilih ejaan yang betul.', 'sungguhpun', ['sungguh pun', 'sungguh-pun', 'sungguhkun'], 'Kata hubung ini ditulis bercantum.'],
 ['Kesalahan dalam "Sultan berkenan menghadiri majlis itu dan dia menyampaikan hadiah" ialah ___.', 'dia', ['berkenan', 'menghadiri', 'menyampaikan'], 'Gunakan "baginda" untuk raja.'],
 ['Kesalahan dalam "Antara punca kemalangan ialah pemandu mabuk, jalan licin dan lain-lain lagi punca" terletak pada ___.', 'lain-lain lagi punca', ['Antara', 'jalan licin', 'ialah'], 'Tulis "dan punca-punca lain" atau berhenti selepas butiran.'] ],
tf: [['"Kereta baharu" ialah frasa yang betul.', 1, '"Baharu" menunjukkan sifat.'], ['"Walau pun" ditulis terpisah.', 0, 'Yang betul: "walaupun".'], ['"Sebilah pisau" menggunakan penjodoh yang betul.', 1, '"Bilah" digunakan untuk senjata dan alat tajam.'], ['"Beliau" sesuai untuk raja.', 0, 'Gunakan "baginda".'], ['"Sedikit pun" ditulis terpisah.', 1, '"Pun" menegaskan "sedikit".']],
k: [['Seorang murid membetulkan "ramai pelajar" menjadi "ramai pelajar-pelajar". Penilaian yang tepat ialah ___.', 'ayat asal betul dan pembetulannya salah', ['pembetulan itu perlu', 'kedua-duanya salah', '"ramai" mesti dibuang'], '"Ramai" sudah menunjukkan jamak.'],
 ['Frasa "tiga hari dua malam percutian" dibaiki mengikut hukum D-M menjadi ___.', 'percutian tiga hari dua malam', ['tiga percutian hari dua malam', 'malam dua hari tiga percutian', 'percutian hari malam tiga dua'], 'Yang diterangkan hadir dahulu.'],
 ['Pilih ayat yang bebas daripada kesalahan.', 'Kerjasama semua pihak amat diperlukan untuk menjayakan program ini.', ['Kerjasama semua pihak-pihak amat diperlukan untuk menjayakan program ini.', 'Kerjasama semua pihak amat diperlukan sekali demi menjayakan program ini.', 'Kerjasama dari semua pihak adalah amat-amat diperlu untuk program ini.'], 'Ayat itu tiada unsur berlebihan.']] },

{ id: 'klasik4', icon: '📜', title: 'Bahasa Melayu Klasik',
n: `
Dalam SPM, murid menukarkan petikan **prosa klasik** kepada **bahasa Melayu standard** tanpa mengubah maksud.
# Kosa kata klasik
|Klasik|Standard|
|**hatta, syahdan, arakian**|selepas itu, kemudian|
|**sebermula**|pada mulanya|
|**maka**|lalu, kemudian (sering boleh digugurkan)|
|**titah**|kata (raja)|
|**sembah**|kata (rakyat kepada raja)|
|**persembahkan**|memberitahu atau memberikan kepada raja|
|**santap**|makan (raja)|
|**beradu**|tidur (raja)|
|**mangkat**|meninggal dunia (raja)|
|**hamba tuan, patik**|saya|
|**inang**|pengasuh|
|**biduanda**|hamba atau pengawal istana|
|**bejana**|bekas|
|**syak**|ragu|
|**oleh**|dapat atau kerana, mengikut konteks|
# Langkah menukar
- Baca dan fahami **maksud keseluruhan**.
- Buang **kata pangkal ayat** jika tidak diperlukan.
- Tukarkan kosa kata lama.
- Susun semula ayat supaya jelas dan gramatis.
# Contoh
Klasik: "Hatta maka titah baginda, 'Hai Bendahara, apa bicara tuan hamba?'"
Standard: Selepas itu, baginda bertanya kepada Bendahara tentang pendapatnya.
~ Jangan meringkaskan petikan atau menambah maklumat. Ini bukan rumusan.
? Apakah kesilapan menukarkan "beradu" kepada "bertanding"?|Dalam konteks raja, "beradu" bermaksud tidur. Konteks menentukan maksud.`,
p: [
 { q: 'Apakah maksud kata klasik <b>{c}</b> dalam bahasa Melayu standard?', i: [
  ['beradu (raja)', 'tidur'], ['santap', 'makan'], ['mangkat', 'meninggal dunia|meninggal'], ['hatta', 'selepas itu|kemudian'], ['sebermula', 'pada mulanya'], ['syak', 'ragu|curiga'], ['inang', 'pengasuh'], ['patik', 'saya'] ] },
 { q: 'Tukarkan kepada bahasa Melayu standard: <b>{c}</b>', o: 1, i: [
  ['Maka baginda pun beradulah.', 'Baginda pun tidur.'], ['Setelah sudah santap, maka baginda pun berangkat.', 'Selepas makan, baginda pun bertolak.'], ['Maka raja itu pun mangkatlah.', 'Raja itu pun meninggal dunia.'], ['Hatta berapa lamanya, maka sampailah ia ke negeri itu.', 'Tidak lama kemudian, dia tiba di negeri itu.'] ] } ],
e: [
 ['"Maka sembah Bendahara, \'Mohon patik barang tujuh hari.\'" bermaksud Bendahara ___.', 'meminta tempoh tujuh hari', ['menghadiahkan tujuh barang', 'beribadat tujuh hari', 'membayar tujuh kali'], '"Barang" di sini bermaksud kira-kira atau tempoh.'],
 ['"Maka titah baginda" bermaksud ___.', 'baginda berkata', ['baginda menulis', 'baginda makan', 'baginda pergi'], '"Titah" ialah kata raja.'],
 ['Kata "ia" dalam prosa klasik boleh merujuk kepada ___.', 'orang', ['kata kerja', 'waktu sahaja', 'warna'], 'Dalam bahasa standard, gunakan "dia".'],
 ['"Adapun akan baginda itu terlalu adil" paling tepat ditukar kepada ___.', 'Baginda sangat adil.', ['Baginda akan menjadi adil.', 'Baginda terlebih adil sehingga zalim.', 'Adakah baginda adil?'], '"Terlalu" dalam klasik bermaksud sangat.'] ],
tf: [['"Hatta" ialah kata pangkal ayat.', 1, 'Ia menandakan sambungan cerita.'], ['"Beradu" bagi raja bermaksud berlawan.', 0, 'Maksudnya tidur.'], ['Petikan klasik perlu diringkaskan kepada satu ayat.', 0, 'Maksud penuh perlu dikekalkan.'], ['"Santap" digunakan untuk raja makan.', 1, 'Ia bahasa istana.'], ['"Terlalu" dalam teks klasik boleh bermaksud "sangat".', 1, 'Contohnya "terlalu elok parasnya".']],
k: [['Pilih terjemahan terbaik: "Syahdan, maka orang itu pun terlalulah dukacitanya kerana anaknya hilang."', 'Orang itu sangat sedih kerana anaknya hilang.', ['Orang itu lalu di situ dan anaknya hilang.', 'Orang itu hilang bersama-sama anaknya.', 'Orang itu tidak peduli anaknya hilang.'], '"Terlalulah dukacitanya" bermaksud sangat sedih.'],
 ['Mengapakah "maka" banyak digugurkan apabila ditukar kepada bahasa standard?', 'Fungsinya sebagai penanda ayat sudah diganti tanda baca', ['Maksudnya sudah hilang dalam sejarah', '"Maka" kata kasar', '"Maka" ialah nama orang'], 'Naskhah lama tidak menggunakan noktah seperti sekarang.'],
 ['"Jika sudi tuan hamba, singgahlah ke rumah hamba." Nada ayat ini ialah ___.', 'sopan dan menjemput', ['marah', 'mengancam', 'menghina'], '"Jika sudi" menunjukkan kesantunan.']] },

{ id: 'peribahasa4', icon: '🌾', title: 'Peribahasa SPM I',
n: `
# Cara menjawab soalan peribahasa SPM
- Kenal pasti **situasi utama**, bukan kata kunci semata-mata.
- Tulis peribahasa dengan **ejaan dan susunan yang lengkap**.
- Jika diminta membina ayat, tunjukkan **maksud** dengan jelas.
# Senarai peribahasa
|Peribahasa|Maksud|
|**ada air adalah ikan**|Setiap negeri ada rezekinya|
|**air dicincang tidak akan putus**|Perselisihan adik-beradik tidak akan berkekalan|
|**bagai mencurahkan air ke daun keladi**|Nasihat yang sia-sia|
|**bagai kaca terhempas ke batu**|Sangat sedih atau kecewa|
|**berani kerana benar, takut kerana salah**|Berani mempertahankan kebenaran|
|**bersatu teguh, bercerai roboh**|Perpaduan membawa kekuatan|
|**bulat air kerana pembetung, bulat manusia kerana muafakat**|Kata sepakat dicapai melalui perundingan|
|**di mana ada kemahuan, di situ ada jalan**|Kemahuan membuka jalan kejayaan|
|**genggam bara api, biar sampai jadi arang**|Bersabar melakukan kerja sukar hingga selesai|
|**ke bukit sama didaki, ke lurah sama dituruni**|Bersama-sama ketika susah dan senang|
|**kerana mulut badan binasa**|Mendapat susah kerana tersilap berkata|
|**melentur buluh biarlah dari rebungnya**|Mendidik anak sejak kecil|
~ "Berat sama dipikul" dan "ke bukit sama didaki" hampir sama. Yang pertama menekankan **kerjasama**, yang kedua menekankan **kesetiaan dalam susah dan senang**.
? Bilakah "air dicincang tidak akan putus" tidak sesuai?|Apabila perselisihan berlaku antara orang yang tiada pertalian keluarga.`,
p: [ { q: 'Peribahasa manakah yang bermaksud <b>{c}</b>?', i: [
  ['nasihat yang sia-sia', 'bagai mencurahkan air ke daun keladi'], ['mendidik anak sejak kecil', 'melentur buluh biarlah dari rebungnya'], ['mendapat susah kerana tersilap berkata', 'kerana mulut badan binasa'], ['perselisihan adik-beradik tidak berkekalan', 'air dicincang tidak akan putus'], ['bersabar melakukan kerja sukar hingga selesai', 'genggam bara api, biar sampai jadi arang'], ['setiap negeri ada rezekinya', 'ada air adalah ikan'], ['kata sepakat dicapai melalui perundingan', 'bulat air kerana pembetung, bulat manusia kerana muafakat'], ['sangat sedih atau kecewa', 'bagai kaca terhempas ke batu'], ['bersama-sama ketika susah dan senang', 'ke bukit sama didaki, ke lurah sama dituruni'] ] } ],
e: [
 ['Dua beradik itu bertengkar pada waktu pagi, tetapi petangnya makan semeja. Benarlah, ___.', 'air dicincang tidak akan putus', ['kerana mulut badan binasa', 'ada air adalah ikan', 'bagai kaca terhempas ke batu'], 'Perselisihan adik-beradik tidak lama.'],
 ['Encik Kumar berpindah ke Kelantan dan perniagaannya maju. Dia yakin bahawa ___.', 'ada air adalah ikan', ['air dicincang tidak akan putus', 'kerana mulut badan binasa', 'melentur buluh biarlah dari rebungnya'], 'Rezeki ada di mana-mana.'],
 ['Selepas menghina ketuanya dalam media sosial, dia dibuang kerja. Itulah akibatnya ___.', 'kerana mulut badan binasa', ['genggam bara api, biar sampai jadi arang', 'bersatu teguh, bercerai roboh', 'ada air adalah ikan'], 'Dia susah kerana kata-katanya.'],
 ['Puan Lim mengajar anaknya menabung sejak berumur lima tahun kerana percaya ___.', 'melentur buluh biarlah dari rebungnya', ['bagai mencurahkan air ke daun keladi', 'air dicincang tidak akan putus', 'bagai kaca terhempas ke batu'], 'Didikan bermula sejak kecil.'] ],
tf: [['"Bagai mencurahkan air ke daun keladi" menggambarkan nasihat yang tidak diendahkan.', 1, 'Air tidak melekat pada daun keladi.'], ['"Genggam bara api" menasihati kita supaya cepat berputus asa.', 0, 'Maksudnya bersabar hingga selesai.'], ['"Bersatu teguh, bercerai roboh" sesuai untuk tema perpaduan.', 1, 'Ia menekankan kekuatan bersama.'], ['"Ada air adalah ikan" berkaitan dengan rezeki.', 1, 'Setiap tempat ada rezekinya.'], ['"Berani kerana benar" menggalakkan pembohongan.', 0, 'Ia menggalakkan orang mempertahankan kebenaran.']],
k: [['Majlis perwakilan pelajar berbincang selama dua jam sebelum bersetuju. Peribahasa yang paling tepat ialah ___.', 'bulat air kerana pembetung, bulat manusia kerana muafakat', ['bersatu teguh, bercerai roboh', 'ke bukit sama didaki, ke lurah sama dituruni', 'ada air adalah ikan'], 'Tumpuannya ialah mencapai kata sepakat.'],
 ['Pilih ayat yang menunjukkan maksud peribahasa dengan jelas.', 'Hatinya bagai kaca terhempas ke batu apabila mengetahui rumah pusakanya hangus.', ['Hatinya bagai kaca terhempas ke batu.', 'Bagai kaca terhempas ke batu itu peribahasa.', 'Kaca itu terhempas ke batu lalu pecah.'], 'Ayat itu menyatakan sebab kesedihan.'],
 ['Kawan yang sentiasa bersama-sama ketika muflis dan berjaya digambarkan melalui ___.', 'ke bukit sama didaki, ke lurah sama dituruni', ['air dicincang tidak akan putus', 'melentur buluh biarlah dari rebungnya', 'kerana mulut badan binasa'], 'Bukit dan lurah melambangkan senang dan susah.']] },

{ id: 'laras', icon: '🎭', title: 'Laras Bahasa dan Bahasa Berirama',
n: `
**Laras bahasa** ialah gaya bahasa yang digunakan mengikut bidang dan situasi.
|Laras|Ciri|
|**Rasmi**|Tatabahasa tepat, sopan, istilah sesuai|
|**Akademik, sains**|Objektif, fakta, istilah khusus|
|**Iklan**|Ringkas, memujuk, menarik|
|**Undang-undang**|Tepat, terperinci, tidak kabur|
|**Berita**|Padat, menjawab siapa, apa, bila, di mana|
|**Sastera**|Kiasan, imejan, emosi|
|**Bahasa istana**|Titah, beta, santap, berangkat|
# Bahasa berirama
|Bentuk|Ciri utama|
|**Pantun empat kerat**|4 baris, rima a-b-a-b, pembayang dan maksud|
|**Syair**|4 baris, rima a-a-a-a, semua baris membawa maksud|
|**Gurindam**|2 baris berpasangan, syarat dan hasil, nasihat|
|**Seloka**|Sindiran atau jenaka, bentuk lebih bebas|
# Contoh pantun yang ditulis untuk aplikasi ini
- Pokok sena di tepi kali,
- Tempat merbah membina sarang;
- Ilmu dicari setiap hari,
- Hidup menjadi bertambah terang.
~ Pantun mempunyai pembayang. Syair tidak.
? Apakah laras bagi "Rebut peluang! Diskaun hebat hujung minggu ini"?|Laras iklan, kerana ayatnya ringkas dan memujuk pembeli.`,
p: [
 { q: 'Apakah laras bagi "<b>{c}</b>"?', o: 1, x: ['Laras undang-undang'], i: [
  ['Air mendidih pada suhu 100°C pada tekanan atmosfera normal.', 'Laras sains'], ['Beli satu, percuma satu! Hari ini sahaja!', 'Laras iklan'], ['Baginda berangkat ke istana selepas santap.', 'Bahasa istana'], ['Seorang lelaki ditemukan selamat pagi tadi di Gunung Ledang.', 'Laras berita'], ['Bulan mengintai malu di balik awan.', 'Laras sastera'] ] },
 { q: 'Bentuk bahasa berirama manakah yang <b>{c}</b>?', o: 1, i: [
  ['mempunyai pembayang dan maksud', 'Pantun'], ['berima a-a-a-a dan bercerita', 'Syair'], ['dua baris dengan syarat dan hasil', 'Gurindam'], ['mengandungi sindiran atau jenaka', 'Seloka'] ] } ],
e: [
 ['Dua baris pembayang pantun: "Burung merpati terbang seiring / Hinggap berehat di pohon ara". Baris ketiga perlu berakhir dengan bunyi ___.', '-ing', ['-ara', '-uh', '-an'], 'Rima a-b-a-b memerlukan baris ketiga sebunyi dengan "seiring".'],
 ['"Beta amat berbesar hati" biasanya diucapkan oleh ___.', 'raja', ['guru', 'peguam', 'pembaca berita'], '"Beta" ialah kata ganti nama diri raja.'],
 ['Ciri laras undang-undang yang paling penting ialah ___.', 'ketepatan maksud', ['unsur jenaka', 'rima', 'bahasa slanga'], 'Maksud yang kabur boleh menimbulkan pertikaian.'] ],
tf: [['Semua baris syair membawa maksud.', 1, 'Syair tiada pembayang.'], ['Rima pantun empat kerat ialah a-a-a-a.', 0, 'Rimanya a-b-a-b.'], ['Laras iklan sering memujuk.', 1, 'Tujuannya mempengaruhi pembeli.'], ['Gurindam biasanya mengandungi nasihat.', 1, 'Baris pertama syarat, baris kedua hasil.'], ['Laras sains menggunakan banyak emosi.', 0, 'Laras sains bersifat objektif.']],
k: [['Kamu perlu menukar laporan sains menjadi poster untuk murid sekolah rendah. Apakah perubahan utama?', 'Ringkaskan ayat dan gunakan kata yang mudah', ['Tambah istilah khusus', 'Tukar semua fakta', 'Tulis sebagai syair istana'], 'Laras disesuaikan dengan khalayak.'],
 ['Laporan rasmi menulis "Jalan tu teruk gila". Pembetulan yang sesuai ialah ___.', 'Keadaan jalan itu sangat teruk.', ['Jalan tu teruk sangat gila.', 'Teruk gila jalan itu, bro.', 'Oh jalan, betapa luka wajahmu.'], 'Laras rasmi mengelakkan bahasa pasar.'],
 ['Pilih gurindam yang binaannya betul.', 'Jika bekerja tanpa teliti, / Hasilnya kelak mengecewakan hati.', ['Buah cempedak di luar pagar.', 'Hari ini cuaca panas.', 'Beli sekarang!'], 'Baris pertama syarat, baris kedua akibat.']] },

{ id: 'faham4', icon: '📖', title: 'Pemahaman Umum dan KBAT',
n: `
# Jenis soalan pemahaman SPM
|Soalan|Cara menjawab|
|**Maksud rangkai kata**|Berikan maksud mengikut **konteks** petikan|
|**Isi tersurat**|Ambil isi dari petikan, tulis dalam ayat lengkap|
|**Isi tersirat atau KBAT**|Fikir sendiri, beri **sebab, cara, kesan** yang munasabah|
# Struktur jawapan KBAT
- **Isi**: nyatakan pandangan
- **Huraian**: sebab atau cara
- **Contoh** atau **kesan**
Contoh: "Saya akan mengadakan kempen di sekolah **supaya** murid sedar tentang bahaya sampah plastik."
# Tip markah
- Lihat **peruntukan markah**. Soalan 4 markah biasanya memerlukan lebih daripada satu isi.
- Gunakan **ayat lengkap** dan bahasa sendiri.
- Jawab dengan kata tanya yang betul: **mengapa** perlukan sebab, **bagaimana** perlukan cara.
~ Jangan menyalin keseluruhan perenggan. Pemeriksa mahu melihat isi yang tepat.
? "Pada pendapat anda, apakah langkah..." memerlukan jawapan jenis apa?|Langkah atau tindakan yang kamu fikirkan sendiri, bukan salinan daripada petikan.`,
r: [{ t: 'Bandar kita kian terang, tetapi langit kita kian kosong. Pencahayaan jalan, papan iklan dan bangunan yang menyala sepanjang malam telah menyembunyikan ribuan bintang. Kesannya bukan sekadar pada pemandangan. Anak penyu yang baru menetas bergantung pada pantulan cahaya di laut untuk mencari arah. Apabila lampu resort lebih terang daripada laut, mereka merangkak ke jalan raya. Manusia turut terkesan kerana cahaya pada waktu malam mengganggu tidur. Penyelesaiannya tidak memerlukan kita kembali kepada pelita. Lampu yang bertudung, waktu padam yang tetap dan cahaya yang lebih malap sudah memadai untuk memulangkan malam kepada pemiliknya.', i: [
  ['Maksud "langit kita kian kosong" dalam petikan ialah ___.', 'bintang semakin sukar dilihat', ['kapal terbang berkurang', 'awan sudah tiada', 'bulan telah hilang'], 'Ayat seterusnya menjelaskan bintang tersembunyi.'],
  ['Mengapakah anak penyu merangkak ke jalan raya?', 'Mereka terkeliru dengan cahaya lampu resort', ['Mereka mencari makanan', 'Laut terlalu sejuk', 'Mereka mengikut ibunya'], 'Lampu lebih terang daripada pantulan laut.'],
  ['Antara berikut, yang manakah cadangan penulis?', 'Menetapkan waktu lampu dipadamkan', ['Menggunakan pelita', 'Menutup semua resort', 'Memindahkan penyu'], 'Penulis menyebut waktu padam yang tetap.'],
  ['Ayat akhir membayangkan bahawa malam ___.', 'bukan milik manusia sahaja', ['patut dihapuskan', 'tidak berguna', 'dimiliki pemilik resort'], 'Haiwan dan alam turut memerlukan malam.'] ] },
 { t: 'Setiap hari Khamis, Kedai Gunting Rambut Encik Murugan dibuka dua jam lebih awal. Pada waktu itu, tiada bayaran dikenakan kepada warga emas dari rumah kebajikan. "Orang bertanya, tidakkah saya rugi?" ujarnya sambil mengibas kain. "Saya jawab, saya bukan memberi rambut. Saya memberi dua puluh minit supaya seseorang mendengar mereka bercerita." Kini tiga buah kedai lain di deretan yang sama melakukan perkara serupa.', i: [
  ['Apakah pemberian sebenar Encik Murugan menurut kata-katanya?', 'Masa dan perhatian', ['Gunting percuma', 'Wang tunai', 'Kain baharu'], 'Dia memberi dua puluh minit untuk mendengar.'],
  ['Apakah nilai yang paling jelas pada Encik Murugan?', 'Prihatin', ['Cermat', 'Patriotik', 'Berdikari'], 'Dia mengambil berat tentang warga emas.'],
  ['Fakta tentang tiga buah kedai lain menunjukkan ___.', 'kebaikan boleh mencetuskan ikutan', ['persaingan harga', 'pelanggan semakin kurang', 'kedai itu bangkrap'], 'Mereka melakukan perkara serupa.'] ] }],
p: [ { q: 'Kata tanya <b>{c}</b> memerlukan jawapan tentang apa?', o: 1, i: [ ['mengapa', 'Sebab'], ['bagaimana', 'Cara'], ['bila', 'Masa'], ['siapa', 'Orang'], ['di mana', 'Tempat'] ] } ],
tf: [['Maksud rangkai kata bergantung pada konteks petikan.', 1, 'Satu frasa boleh membawa maksud berlainan.'], ['Jawapan KBAT mesti disalin daripada petikan.', 0, 'Jawapan KBAT memerlukan pemikiran sendiri.'], ['Peruntukan markah membantu menentukan bilangan isi.', 1, 'Lebih markah biasanya memerlukan lebih isi.'], ['Soalan "bagaimana" memerlukan cara.', 1, 'Ia bertanya tentang kaedah.']],
k: [['Jawapan KBAT manakah paling lengkap bagi "Bagaimanakah remaja dapat menghargai warga emas?"', 'Remaja boleh melawat rumah warga emas setiap bulan supaya mereka tidak berasa terpinggir.', ['Lawat.', 'Warga emas ialah orang tua.', 'Kerana mereka sudah tua.'], 'Ia mempunyai cara dan kesan dalam ayat lengkap.'],
 ['Penulis menyatakan "kita bukan kekurangan air, tetapi kekurangan rasa bersalah apabila membazirkannya". Maksudnya ialah ___.', 'pembaziran berpunca daripada sikap manusia', ['air tidak akan habis', 'manusia patut dihukum', 'air tidak penting'], 'Penulis mengkritik sikap, bukan bekalan.'],
 ['Kamu diminta memberikan dua kesan. Jawapan "Kesihatan terjejas dan badan menjadi sakit" bermasalah kerana ___.', 'kedua-dua isi hampir sama', ['terlalu panjang', 'tiada kata kerja', 'terlalu ramai orang'], 'Isi yang bertindih dikira sebagai satu isi.']] }
];
