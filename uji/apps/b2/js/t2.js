/* Kandungan Tingkatan 2 (KSSM). Semua nota, ayat, petikan dan soalan ditulis sendiri. */
window.BM = window.BM || {};
window.BM[2] = [
{ id: 'gantinama', icon: '🙋', title: 'Kata Ganti Nama dan Akronim',
n: `
**Kata ganti nama** menggantikan kata nama supaya nama tidak diulang.
# Kata ganti nama diri orang
|Jenis|Merujuk|Contoh|
|**Pertama**|Orang yang bercakap|saya, aku, kami, kita, patik, beta|
|**Kedua**|Orang yang dilawan bercakap|kamu, awak, anda, engkau, tuanku|
|**Ketiga**|Orang yang diperkatakan|dia, beliau, mereka, ia, baginda|
# Kata ganti nama yang lain
- **Tunjuk**: ini, itu, sini, situ, sana
- **Tanya**: apa, siapa, mana
- **Tak tentu**: siapa-siapa, sesiapa
# Kita atau kami?
- **Kita** termasuk orang yang dilawan bercakap.
- **Kami** tidak termasuk orang yang dilawan bercakap.
# Singkatan dan akronim
- **Akronim** ialah gabungan huruf atau suku kata yang **disebut sebagai satu perkataan**: **cerpen** (cerita pendek), **pawagam** (panggung wayang gambar), **tadika** (taman didikan kanak-kanak), **jentolak** (jentera penolak).
- **Singkatan** disebut huruf demi huruf: **IPT** (institusi pengajian tinggi), **SPM**.
! **Beliau** digunakan untuk orang yang dihormati. **Baginda** digunakan untuk raja dan nabi. **Ia** digunakan untuk benda, haiwan atau konsep.
~ "Ibu bapa saya sangat baik. **Dia** bekerja keras." Salah, kerana ibu bapa dua orang. Yang betul: **Mereka**.
? Mengapakah menteri menggunakan "kita" semasa berucap kepada rakyat?|"Kita" merangkumi pendengar, jadi pendengar berasa dilibatkan.`,
p: [
 { q: 'Apakah jenis kata ganti nama <b>{c}</b>?', i: [
  ['beliau', 'Kata ganti nama diri orang ketiga|orang ketiga'], ['kami', 'Kata ganti nama diri orang pertama|orang pertama'], ['engkau', 'Kata ganti nama diri orang kedua|orang kedua'], ['patik', 'Kata ganti nama diri orang pertama|orang pertama'], ['sana', 'Kata ganti nama tunjuk|tunjuk'], ['baginda', 'Kata ganti nama diri orang ketiga|orang ketiga'], ['sesiapa', 'Kata ganti nama tak tentu|tak tentu'] ] },
 { q: 'Apakah akronim atau singkatan bagi <b>{c}</b>?', i: [
  ['cerita pendek', 'cerpen'], ['panggung wayang gambar', 'pawagam'], ['taman didikan kanak-kanak', 'tadika'], ['jentera penolak', 'jentolak'], ['institusi pengajian tinggi', 'IPT'], ['Pertubuhan Bangsa-Bangsa Bersatu', 'PBB'] ] } ],
e: [
 ['Setelah berunding, juruacara mengumumkan bahawa Tuanku Raja Muda akan tiba. ___ berkenan merasmikan majlis itu.', 'Baginda', ['Beliau', 'Dia', 'Ia'], '"Baginda" digunakan untuk raja dan kerabat diraja yang layak.'],
 ['"Puan, ___ mahu menjemput puan ke majlis di sekolah," kata wakil murid.', 'kami', ['kita', 'mereka', 'beliau'], '"Kami" tidak termasuk orang yang dilawan bercakap.'],
 ['Pengarah itu tegas, tetapi ___ sangat dihormati.', 'beliau', ['ia', 'mereka', 'baginda'], '"Beliau" merujuk seorang yang dihormati.'],
 ['"Ampun Tuanku, ___ menjunjung kasih," sembah Bendahara.', 'patik', ['beta', 'saya', 'aku'], 'Rakyat menggunakan "patik" apabila bercakap dengan raja.'],
 ['Adik-beradik itu yatim piatu. ___ dijaga oleh nenek.', 'Mereka', ['Dia', 'Beliau', 'Kita'], 'Kata ganti nama jamak diperlukan.'] ],
tf: [['"Kita" termasuk orang yang dilawan bercakap.', 1, '"Kami" pula tidak termasuk.'], ['"Beta" digunakan oleh rakyat biasa.', 0, '"Beta" digunakan oleh raja.'], ['Akronim disebut sebagai satu perkataan.', 1, 'Contohnya "cerpen".'], ['"SPM" ialah akronim yang disebut sebagai satu perkataan.', 0, 'SPM disebut huruf demi huruf.'], ['"Ia" sesuai untuk merujuk guru.', 0, 'Gunakan "beliau" atau "dia".'], ['"Mereka" ialah kata ganti nama jamak.', 1, 'Ia merujuk lebih daripada seorang.']],
k: [['Ayat "Ali memberitahu Abu bahawa dia menang" kurang jelas. Mengapa?', '"Dia" boleh merujuk Ali atau Abu', ['"Dia" kata ganti nama jamak', '"Dia" hanya untuk haiwan', 'Ayat itu tiada subjek'], 'Kata ganti nama mesti merujuk seseorang dengan jelas.'],
 ['Ketua kelas berkata kepada rakan sekelas, "Marilah ___ membersihkan bilik ini bersama-sama." Kata yang tepat ialah ___.', 'kita', ['kami', 'mereka', 'beliau'], 'Rakan yang diajak turut terlibat.'],
 ['Pilih ayat yang gramatis.', 'Cadangan itu baik dan saya menyokongnya.', ['Cadangan itu baik dan saya menyokong beliau.', 'Cadangan itu baik dan saya menyokong baginda.', 'Cadangan itu baik dan saya menyokong mereka.'], '"-nya" merujuk cadangan, iaitu bukan manusia.']] },

{ id: 'adjektif2', icon: '👃', title: 'Kata Adjektif: Jarak, Pancaindera, Ukuran, Sifatan',
n: `
# Empat lagi jenis kata adjektif
|Jenis|Maksud|Contoh|
|**Jarak**|Ruang antara dua perkara|jauh, dekat, hampir|
|**Pancaindera**|Dirasai oleh deria|manis, wangi, merdu, kasar, cantik|
|**Ukuran**|Saiz atau jumlah|tinggi, rendah, tebal, gemuk, luas|
|**Sifatan (keperian)**|Sifat atau keadaan|baik, cerdik, jahat, kuat, lemah|
# Lima deria
- **Rasa**: masin, pahit, payau, kelat
- **Lihat**: cantik, jelita, tampan
- **Dengar**: merdu, nyaring, bingit
- **Bau**: harum, busuk, hapak, tengik
- **Sentuh**: licin, kasar, lembut
# Darjah perbandingan
|Darjah|Contoh|
|**Biasa**|tinggi|
|**Bandingan**|lebih tinggi daripada, setinggi|
|**Penghabisan**|paling tinggi, tertinggi|
~ "Paling tertinggi" dan "lebih tertinggi" salah kerana darjah perbandingannya bertindan.
? "Kopi itu pahit" dan "Pengalaman itu pahit". Adakah maksud "pahit" sama?|Tidak. Ayat pertama merujuk rasa. Ayat kedua membawa maksud kiasan, iaitu pengalaman yang menyedihkan.`,
p: [
 { q: 'Apakah jenis kata adjektif <b>{c}</b>?', i: [
  ['hampir', 'Jarak'], ['merdu', 'Pancaindera'], ['luas', 'Ukuran'], ['jujur', 'Sifatan|keperian|sifatan atau keperian'], ['kelat', 'Pancaindera'], ['tebal', 'Ukuran'], ['jauh', 'Jarak'], ['cerdik', 'Sifatan|keperian|sifatan atau keperian'] ] },
 { q: 'Deria apakah yang mengesan sifat <b>{c}</b>?', i: [ ['nyaring', 'Dengar|pendengaran'], ['tengik', 'Bau|hidu'], ['payau', 'Rasa'], ['licin', 'Sentuh|sentuhan'], ['jelita', 'Lihat|penglihatan'] ] } ],
e: [
 ['Minyak kelapa yang lama itu berbau ___.', 'tengik', ['harum', 'nyaring', 'payau'], '"Tengik" ialah bau minyak atau lemak yang rosak.'],
 ['Gunung Tahan ialah gunung yang ___ di Semenanjung Malaysia.', 'tertinggi', ['paling tertinggi', 'lebih tertinggi', 'tertinggi sekali-kali'], 'Awalan ter- sudah bermaksud paling.'],
 ['Air di muara sungai itu ___ kerana bercampur dengan air laut.', 'payau', ['tengik', 'merdu', 'hapak'], '"Payau" bermaksud agak masin.'],
 ['Stor yang lama tidak dibuka itu berbau ___.', 'hapak', ['kelat', 'bingit', 'licin'], '"Hapak" ialah bau lembap atau lapuk.'],
 ['Suaranya ___ sehingga semua penonton terpegun.', 'merdu', ['tengik', 'payau', 'tebal'], '"Merdu" bermaksud sedap didengar.'] ],
tf: [['"Paling cantik sekali" tidak gramatis.', 1, 'Dua penanda darjah penghabisan digunakan serentak.'], ['"Wangi" ialah kata adjektif pancaindera.', 1, 'Ia dikesan oleh deria bau.'], ['"Dekat" ialah kata adjektif ukuran.', 0, '"Dekat" ialah kata adjektif jarak.'], ['"Setinggi" menunjukkan dua perkara yang sama tinggi.', 1, 'Se- bermaksud sama.'], ['"Bingit" dikesan oleh deria rasa.', 0, '"Bingit" berkaitan dengan bunyi.'], ['"Baik" ialah kata adjektif sifatan.', 1, 'Ia menerangkan sifat.']],
k: [['Penulis menerangkan pasar malam dengan "aroma sate yang harum, suara penjual yang nyaring dan lantai yang licin". Apakah tekniknya?', 'Menggunakan beberapa deria untuk menghidupkan suasana', ['Menggunakan peribahasa', 'Menggunakan ayat perintah', 'Menggunakan akronim'], 'Kata adjektif pancaindera membantu pembaca merasai suasana.'],
 ['Pilih ayat yang membandingkan dengan tepat.', 'Rumah Lina lebih dekat daripada rumah Amin.', ['Rumah Lina lebih terdekat dari rumah Amin.', 'Rumah Lina paling dekat dari rumah Amin.', 'Rumah Lina sedekat daripada rumah Amin.'], 'Darjah bandingan menggunakan "lebih ... daripada".'],
 ['Antara berikut, yang manakah menggunakan "manis" secara kiasan?', 'Kenangan manis di asrama masih segar di ingatannya.', ['Teh itu manis.', 'Mangga yang masak rasanya manis.', 'Dia mengurangkan kuih manis.'], '"Kenangan manis" bermaksud kenangan yang indah.']] },

{ id: 'prafrasa', icon: '🔗', title: 'Kata Prafrasa dan Pascakata',
n: `
**Kata prafrasa** hadir di hadapan frasa. **Pascakata** hadir di belakang kata.
# Jenis kata prafrasa
|Jenis|Contoh|
|**Kata bantu**|sudah, telah, sedang, akan, masih, belum, boleh, mesti, harus|
|**Kata penguat**|terlalu, paling, agak, sekali, amat, sangat, sungguh|
|**Kata penegas**|juga, sahaja, pun, -lah, -kah, -tah|
|**Kata nafi**|bukan, tidak|
|**Kata pemeri**|ialah, adalah|
|**Kata sendi nama**|di, ke, dari, daripada, kepada, untuk, bagi|
|**Kata arah**|atas, bawah, dalam, tepi, antara|
|**Kata bilangan**|satu, beberapa, semua, separuh|
# Kata nafi
- **bukan** menafikan **FN dan FSN**: Dia **bukan** doktor. Surat itu **bukan** untuk saya.
- **tidak** menafikan **FK dan FA**: Dia **tidak** datang. Bilik itu **tidak** luas.
- **bukan** boleh hadir sebelum FK atau FA jika ada pertentangan: Dia **bukan** malas, **tetapi** sakit.
# Kata penguat
- Di hadapan sahaja: **terlalu, paling, agak**
- Di belakang sahaja: **sekali, benar, nian**
- Bebas: **amat, sangat, sungguh**
# Kata bantu
- **Aspek** (waktu): telah, sudah, sedang, masih, akan
- **Ragam** (perasaan atau kemestian): hendak, mahu, harus, mesti, boleh, dapat
# Pascakata
- **Penekan -nya**: Nampak**nya** hujan akan turun.
- **Pembenda -nya**: Sakit**nya** tidak terperi.
~ "Telah pun sudah siap" berlebihan. Gunakan satu kata bantu aspek yang tepat.
? Mengapakah "Dia tidak guru" salah?|"Guru" ialah kata nama. Kata nama dinafikan dengan "bukan".`,
p: [
 { q: 'Apakah jenis kata prafrasa <b>{c}</b>?', i: [
  ['sedang', 'Kata bantu'], ['terlalu', 'Kata penguat'], ['juga', 'Kata penegas'], ['bukan', 'Kata nafi'], ['ialah', 'Kata pemeri'], ['daripada', 'Kata sendi nama|sendi nama'], ['beberapa', 'Kata bilangan'], ['mesti', 'Kata bantu'] ] },
 { q: 'Bukan atau tidak? <b>{c}</b>', o: 1, x: ['ialah', 'adalah'], i: [
  ['Encik Tan ___ pengurus syarikat itu.', 'bukan', '"Pengurus" ialah kata nama.'], ['Makanan itu ___ pedas.', 'tidak', '"Pedas" ialah kata adjektif.'], ['Bungkusan itu ___ daripada saya.', 'bukan', '"Daripada saya" ialah FSN.'], ['Dia ___ menghadiri mesyuarat semalam.', 'tidak', '"Menghadiri" ialah kata kerja.'], ['Dia ___ sombong, tetapi pemalu.', 'bukan', 'Terdapat pertentangan dengan "tetapi".'] ] } ],
e: [
 ['Ketika saya tiba, mereka ___ makan malam.', 'sedang', ['belum pernah', 'telah akan', 'paling'], '"Sedang" menunjukkan perbuatan sedang berlaku.'],
 ['Pilih ayat yang gramatis.', 'Pemandangan di situ indah sekali.', ['Pemandangan di situ sangat indah sekali.', 'Pemandangan di situ sekali indah.', 'Pemandangan di situ paling indah nian.'], '"Sekali" hadir di belakang dan tidak digandingkan dengan penguat lain.'],
 ['Tujuan kempen ini ___ untuk mendidik masyarakat.', 'adalah', ['ialah', 'bukan', 'oleh'], '"Adalah" hadir sebelum FSN.'],
 ['Beg yang hilang itu ___ milik saya.', 'bukan', ['tidak', 'belum', 'jangan'], '"Milik saya" ialah frasa nama.'],
 ['Kata penegas dalam ayat "Hanya kamu sahaja yang tahu" berlebihan. Pembetulannya ialah ___.', 'Kamu sahaja yang tahu', ['Hanya sahaja kamu yang tahu', 'Kamu hanya sahaja tahu', 'Sahaja hanya kamu tahu'], '"Hanya" dan "sahaja" membawa maksud yang sama. Gunakan satu sahaja.'] ],
tf: [['"Tidak" menafikan frasa kerja dan frasa adjektif.', 1, '"Bukan" menafikan FN dan FSN.'], ['"Terlalu" boleh hadir di belakang kata adjektif.', 0, '"Terlalu" hadir di hadapan sahaja.'], ['"Sangat" ialah kata penguat bebas.', 1, '"Sangat cantik" dan "cantik sangat" boleh digunakan, tetapi yang pertama lebih sesuai dalam penulisan rasmi.'], ['"Harus" ialah kata bantu ragam.', 1, 'Ia menunjukkan kemungkinan atau kewajaran.'], ['"-nya" dalam "Agaknya dia lupa" ialah kata ganti nama.', 0, 'Itu penekan.'], ['"Adalah" digunakan di hadapan kata nama.', 0, 'Gunakan "ialah" sebelum frasa nama.']],
k: [['Apakah perbezaan maksud "Dia belum makan" dengan "Dia tidak makan"?', 'Yang pertama mungkin makan kemudian, yang kedua tidak makan', ['Kedua-duanya sama', 'Yang pertama sudah makan', 'Yang kedua sedang makan'], 'Kata bantu "belum" menunjukkan perbuatan yang mungkin berlaku.'],
 ['Pilih ayat yang menunjukkan kewajipan paling kuat.', 'Murid mesti memakai tali pinggang keledar.', ['Murid boleh memakai tali pinggang keledar.', 'Murid mungkin memakai tali pinggang keledar.', 'Murid hendak memakai tali pinggang keledar.'], '"Mesti" menyatakan kemestian.'],
 ['Editor menukar "Ini bukan mahal" kepada "Ini tidak mahal". Apakah sebabnya?', '"Mahal" ialah kata adjektif dan tiada pertentangan', ['"Mahal" ialah kata nama', '"Ini" ialah kata kerja', '"Bukan" hanya untuk manusia'], 'Kata adjektif dinafikan dengan "tidak".']] },

{ id: 'transitif', icon: '🎯', title: 'Kata Kerja Transitif',
n: `
**Kata kerja transitif** ialah kata kerja yang **memerlukan objek** sebagai penyambut.
# Kata kerja transitif aktif
Biasanya menerima awalan **meN-** dan boleh ditambah **-kan** atau **-i**.
|Bentuk|Contoh|
|**meN-**|menulis surat|
|**meN-...-kan**|membelikan adik baju|
|**meN-...-i**|menghadiri majlis|
|**memper-**|memperbesar gambar|
|**memper-...-kan**|memperjuangkan nasib|
|**memper-...-i**|memperingati jasa|
# -kan atau -i?
- **-kan**: objek berpindah atau menjadi sesuatu. "Dia **menyerahkan** borang."
- **-i**: objek ialah tempat atau penerima. "Dia **mendekati** rumah itu."
- **Dua objek**: "Ibu **membelikan** adik kasut."
# Kata kerja transitif pasif
|Aktif|Pasif|
|Ali **membaca** buku.|Buku **dibaca** oleh Ali.|
|Saya **menulis** surat.|Surat **saya tulis**.|
! Awalan **memper-** pada kata adjektif bermaksud "menjadikan lebih". Jadi, **memperbesar** sudah lengkap tanpa akhiran -kan.
~ "Memperbesarkan" dan "memperkecilkan" tidak tepat. Gunakan **membesarkan** atau **memperbesar**.
~ Kata kerja transitif bertemu terus dengan objek: "membincangkan **tentang** isu" salah. Yang betul: "membincangkan isu" atau "berbincang tentang isu".
? Mengapakah "Surat itu ditulis oleh saya" kurang tepat?|Pelaku kata ganti nama diri orang pertama menggunakan bentuk "Surat itu saya tulis".`,
p: [
 { q: 'Pasifkan bahagian ini: <b>{c}</b>', i: [
  ['Pelajar mengutip sampah.', 'Sampah dikutip oleh pelajar|sampah dikutip pelajar'], ['Saya membaca novel itu.', 'Novel itu saya baca'], ['Kamu membersihkan bilik ini.', 'Bilik ini kamu bersihkan'], ['Hakim menjatuhkan hukuman.', 'Hukuman dijatuhkan oleh hakim|hukuman dijatuhkan hakim'], ['Kami menanam pokok itu.', 'Pokok itu kami tanam'] ] },
 { q: 'Nyatakan objek dalam ayat "<b>{c}</b>"', i: [ ['Jurutera itu merancang jambatan baharu.', 'jambatan baharu'], ['Ibu menyiram pokok bunga.', 'pokok bunga'], ['Wartawan menemu ramah mangsa banjir.', 'mangsa banjir'], ['Pasukan kami menewaskan juara bertahan.', 'juara bertahan'] ] } ],
e: [
 ['Pengerusi ___ mesyuarat itu dengan ucapan aluan.', 'memulakan', ['bermula', 'permulaan', 'dimulai oleh'], 'Kata kerja transitif diperlukan kerana ada objek "mesyuarat itu".'],
 ['Kerajaan berusaha ___ taraf hidup rakyat.', 'mempertinggi', ['mempertinggikan', 'pertinggi', 'bertinggi'], 'Memper- + kata adjektif tidak menerima -kan.'],
 ['Beribu-ribu orang ___ pameran buku itu.', 'mengunjungi', ['mengunjungkan', 'berkunjung', 'kunjungan'], '-i digunakan kerana objeknya tempat atau acara.'],
 ['Pilih ayat yang gramatis.', 'Mereka membincangkan masalah disiplin.', ['Mereka membincangkan tentang masalah disiplin.', 'Mereka berbincang masalah disiplin.', 'Mereka membincangkan mengenai masalah disiplin.'], 'Kata kerja transitif bertemu terus dengan objek.'],
 ['Abang ___ saya sebuah basikal.', 'menghadiahi', ['menghadiahkan kepada', 'berhadiah', 'penghadiah'], '"Menghadiahi saya" (penerima) atau "menghadiahkan basikal kepada saya".'] ],
tf: [['Kata kerja transitif memerlukan objek.', 1, 'Objek menerima perbuatan.'], ['"Memperbesarkan gambar" ialah bentuk yang tepat.', 0, 'Gunakan "memperbesar" atau "membesarkan".'], ['"Buku itu saya beli" ialah ayat pasif.', 1, 'Pelakunya kata ganti nama diri orang pertama.'], ['"Dimakan oleh saya" ialah bentuk pasif yang digalakkan.', 0, 'Yang betul: "saya makan".'], ['"Menghadiri" memerlukan objek.', 1, 'Contohnya "menghadiri kursus".'], ['"Membincangkan tentang" ialah penggunaan yang tepat.', 0, 'Buang "tentang".']],
k: [['Apakah beza "Dia menduduki kerusi itu" dengan "Dia mendudukkan adiknya di kerusi"?', 'Yang pertama dia sendiri duduk, yang kedua adiknya yang duduk', ['Kedua-duanya sama', 'Yang pertama adiknya yang duduk', 'Yang kedua tiada objek'], 'Akhiran -i merujuk tempat, manakala -kan menyebabkan sesuatu berlaku.'],
 ['Wartawan mahu menonjolkan mangsa, bukan pelaku. Ayat manakah paling sesuai?', 'Seorang murid diselamatkan oleh nelayan.', ['Nelayan menyelamatkan seorang murid.', 'Nelayan berani.', 'Nelayan itu ada murid.'], 'Ayat pasif menonjolkan perkara yang dikenai perbuatan.'],
 ['"Ayah menanam pokok di halaman." Jika imbuhan ditukar kepada "menanami", apakah objek yang sesuai?', 'halaman itu', ['pokok', 'cangkul', 'baja'], '"Menanami halaman itu dengan pokok" kerana -i memerlukan tempat sebagai objek.']] },

{ id: 'ganda2', icon: '🎵', title: 'Kata Ganda Separa dan Berentak',
n: `
# Kata ganda separa
Sebahagian kata dasar sahaja yang diulang.
|Jenis|Contoh|
|**Separa tunggal**|lelaki, cecair, pepejal, jejari, kekabu, bebola|
|**Separa berimbuhan**|surat-menyurat, tarik-menarik, berkejar-kejaran, dari sehari ke sehari|
# Cara membentuk separa tunggal
Suku kata pertama diulang dan vokalnya menjadi **e**: jari → **jejari**, bola → **bebola**, tikus → **tetikus**.
# Kata ganda berentak (berirama)
|Rentak|Contoh|
|**Pengulangan vokal**|kuih-muih, sayur-mayur, lauk-pauk|
|**Pengulangan konsonan**|gunung-ganang, bukit-bukau, batu-batan|
|**Bebas**|saudara-mara, ipar-duai, anak-pinak|
# Maksud
Kebanyakan kata ganda berentak bermaksud **pelbagai jenis** atau **banyak**.
~ "Pelbagai kuih-muih" berlebihan. Tulis "pelbagai kuih" atau "kuih-muih".
? Mengapakah alat komputer dinamakan "tetikus"?|Bentuk alat itu menyerupai tikus. Kata ganda separa boleh membawa maksud menyerupai.`,
p: [
 { q: 'Lengkapkan kata ganda berentak: <b>{c}-___</b>', i: [
  ['kuih', 'muih'], ['gunung', 'ganang'], ['lauk', 'pauk'], ['bukit', 'bukau'], ['saudara', 'mara'], ['ipar', 'duai'], ['batu', 'batan'], ['sayur', 'mayur'], ['kayu', 'kayan'] ] },
 { q: 'Apakah kata ganda separa bagi <b>{c}</b>?', i: [
  ['benda yang bersifat cair', 'cecair'], ['bahagian logam pada roda basikal (daripada "jari")', 'jejari'], ['bahan yang bersifat pejal', 'pepejal'], ['makanan berbentuk bola kecil', 'bebola'], ['alat komputer yang menyerupai tikus', 'tetikus'] ] } ],
e: [
 ['Majlis kenduri itu dihadiri oleh ___ dari jauh dan dekat.', 'saudara-mara', ['saudara-muda', 'saudari-saudara-mara', 'saudara-saudaraan'], '"Saudara-mara" bermaksud kaum keluarga.'],
 ['Kanak-kanak itu ___ di tepi pantai.', 'berkejar-kejaran', ['kejar-berkejaran', 'mengejar-kejaran-ngejar', 'berkejaran-berkejaran'], '"Berkejar-kejaran" bermaksud saling mengejar.'],
 ['Pilih ayat yang gramatis.', 'Ibu menghidangkan kuih-muih.', ['Ibu menghidangkan pelbagai kuih-muih.', 'Ibu menghidangkan kuih-kuih-muih.', 'Ibu menghidangkan semua kuih-muih-muih.'], '"Kuih-muih" sudah bermaksud pelbagai kuih.'],
 ['Kedua-dua pasukan ___ dengan penuh tenaga dalam acara tarik tali.', 'tarik-menarik', ['menarik-tarikan', 'tarik-tarikan-me', 'bertarik-bertarik'], '"Tarik-menarik" menunjukkan perbuatan berbalas.'] ],
tf: [['"Lelaki" ialah kata ganda separa.', 1, 'Kata dasarnya "laki".'], ['"Gunung-ganang" bermaksud sebuah gunung.', 0, 'Maksudnya banyak gunung.'], ['"Surat-menyurat" ialah kata ganda separa berimbuhan.', 1, 'Bahagian kedua menerima imbuhan.'], ['Vokal suku kata pertama kata ganda separa menjadi "a".', 0, 'Vokalnya menjadi "e".'], ['"Lauk-pauk" ialah kata ganda berentak.', 1, 'Kedua-dua bahagian mempunyai bunyi "auk".'], ['"Pelbagai sayur-mayur" ialah frasa yang tepat.', 0, 'Maksud jamaknya berlebihan.']],
k: [['Istilah baharu diperlukan untuk objek kecil seperti "layang". Mengikut pola "jejari", bentuk yang sesuai ialah ___.', 'lelayang', ['layang-melayang', 'layangan-layang', 'layah-layang'], 'Suku kata pertama diulang dengan vokal e.'],
 ['Antara kumpulan berikut, yang manakah semuanya kata ganda berentak?', 'bukit-bukau, lauk-pauk, ipar-duai', ['buku-buku, meja-meja, batu-batan', 'jejari, cecair, lelaki', 'surat-menyurat, tarik-menarik, makan-makan'], 'Semuanya mempunyai rentak bunyi atau bentuk bebas.'],
 ['Apakah kesan kata ganda berentak dalam penulisan?', 'Menjadikan bahasa lebih berirama dan menggambarkan kepelbagaian', ['Menjadikan ayat pasif', 'Menunjukkan masa lampau', 'Menafikan maksud'], 'Pengulangan bunyi menghasilkan irama.']] },

{ id: 'apitan', icon: '🥪', title: 'Apitan dan Sisipan Kata Nama',
n: `
**Apitan** ialah imbuhan yang mengapit kata dasar di hadapan dan di belakang.
# Apitan kata nama
|Apitan|Contoh|Maksud|
|**ke-...-an**|kejayaan, kebersihan, kedutaan|Keadaan, hal atau tempat|
|**pe-...-an**|pelaksanaan, pewarnaan|Proses|
|**pem-...-an**|pembangunan, pembacaan|Proses|
|**pen-...-an**|penulisan, pendidikan|Proses|
|**peng-...-an**|penggunaan, pengajian|Proses|
|**penge-...-an**|pengeposan, pengesahan|Proses bagi kata satu suku kata|
|**per-...-an**|perjuangan, pertanian, perikanan|Hal, bidang atau hasil|
|**pel-...-an**|pelajaran|Hal|
# Sisipan kata nama
Imbuhan yang disisipkan di tengah kata dasar: **-el-, -er-, -em-**
- tunjuk → **telunjuk**
- gigi → **gerigi**
- kuning → **kemuning**
# Proses lawan hasil
- **pembinaan** = proses membina. **binaan** = hasil.
- **penulisan** = proses menulis. **tulisan** = hasil.
~ "Pengajian" dan "pengkajian" berbeza. **Pengajian** ialah hal belajar. **Pengkajian** ialah proses mengkaji.
? Mengapakah "pengesahan" menggunakan penge-?|Kata dasarnya "sah", iaitu satu suku kata.`,
p: [
 { q: 'Bina kata nama berapitan yang bermaksud <b>{c}</b>.', i: [
  ['proses membangun', 'pembangunan'], ['proses menulis', 'penulisan'], ['keadaan bersih', 'kebersihan'], ['bidang tani', 'pertanian'], ['proses mengesahkan', 'pengesahan'], ['proses menggunakan', 'penggunaan'], ['hal belajar yang diterima di sekolah', 'pelajaran'], ['proses mengepos', 'pengeposan'] ] },
 { q: 'Apakah kata bersisipan daripada kata dasar <b>{c}</b>?', i: [ ['tunjuk', 'telunjuk'], ['gigi', 'gerigi'], ['kuning', 'kemuning'], ['tapak', 'telapak'] ] } ],
e: [
 ['___ jambatan itu mengambil masa dua tahun.', 'Pembinaan', ['Binaan', 'Pembina', 'Bina-bina'], '"Pembinaan" ialah proses membina.'],
 ['___ pasukan negara di pentas dunia membanggakan rakyat.', 'Kejayaan', ['Penjayaan', 'Berjaya', 'Jayaan'], 'Kata nama abstrak menggunakan ke-...-an.'],
 ['Sektor ___ menyumbang hasil laut kepada negara.', 'perikanan', ['ikanan', 'pengikanan', 'pemikanan'], '"Perikanan" ialah bidang berkaitan ikan.'],
 ['Dia menuding dengan jari ___.', 'telunjuk', ['petunjuk', 'tunjukan', 'pertunjukan'], '"Telunjuk" mengandungi sisipan -el-.'],
 ['Abang menyambung ___ di luar negara.', 'pengajian', ['pengkajian', 'kajian', 'pengaji'], '"Pengajian" bermaksud hal belajar.'] ],
tf: [['"Kejayaan" mengandungi apitan ke-...-an.', 1, 'Kata dasarnya "jaya".'], ['"Binaan" bermaksud proses membina.', 0, 'Itu hasil. Prosesnya "pembinaan".'], ['Sisipan berada di tengah kata dasar.', 1, 'Contohnya "gerigi".'], ['"Perjuangan" ialah kata nama.', 1, 'Apitan per-...-an membentuk kata nama.'], ['"Pengeposan" ejaannya salah.', 0, '"Pos" satu suku kata, jadi menerima penge-.'], ['"Telunjuk" berasal daripada kata dasar "telun".', 0, 'Kata dasarnya "tunjuk".']],
k: [['Apakah beza "pertunjukan" dengan "petunjuk"?', 'Pertunjukan ialah persembahan, petunjuk ialah panduan', ['Kedua-duanya sama', 'Petunjuk ialah persembahan', 'Pertunjukan ialah jari'], 'Imbuhan berbeza menghasilkan makna berbeza.'],
 ['Ayat "Pembangunan itu setinggi 20 tingkat" kurang tepat. Kata yang sesuai ialah ___.', 'Bangunan', ['Membangun', 'Pembangun', 'Bangun-bangun'], '"Bangunan" ialah benda, manakala "pembangunan" ialah proses.'],
 ['Kata manakah tidak mengikut pola yang sama dengan yang lain?', 'gerigi', ['kebersihan', 'pendidikan', 'perusahaan'], '"Gerigi" bersisipan, yang lain berapitan.']] },

{ id: 'frasaadj', icon: '🌈', title: 'Frasa Adjektif dan Kata Penguat',
n: `
**Frasa adjektif (FA)** ialah frasa yang kata intinya kata adjektif.
# Susunan frasa adjektif
|Susunan|Contoh|
|Kata adjektif sahaja|**cantik**|
|Penguat + adjektif|**sangat** cantik, **agak** lewat|
|Adjektif + penguat|cantik **sekali**, pandai **benar**|
|Adjektif + adjektif|tinggi lampai, cantik jelita|
|Kata bantu + adjektif|**masih** muda|
# Dua kata adjektif
- Kata adjektif kedua **menerangkan** yang pertama: **biru laut, sakit teruk**
- Maksud yang **sama atau selari**: **susah payah, cantik jelita, aman damai**
- Maksud yang **bertentangan**: **baik buruk, tinggi rendah, jauh dekat**
# Fungsi frasa adjektif
- **Predikat**: Pokok itu **sangat rendang**.
- **Penerang kepada kata nama**: gadis **tinggi lampai** itu
- **Keterangan cara**: Dia berjalan **dengan pantas**.
~ Satu penguat sudah memadai. "Terlalu amat sangat besar" salah.
? Mengapakah "agak sangat panas" tidak logik?|"Agak" melemahkan sifat, manakala "sangat" menguatkannya. Maksudnya bercanggah.`,
p: [
 { q: 'Lengkapkan frasa adjektif: <b>{c} ___</b>', i: [
  ['cantik (sangat cantik)', 'jelita'], ['susah (kesukaran)', 'payah'], ['aman (tenteram)', 'damai'], ['tinggi (langsing)', 'lampai'], ['kaya (sangat kaya)', 'raya'], ['muda (usia belia)', 'belia|remaja'] ] },
 { q: 'Di manakah kedudukan kata penguat <b>{c}</b>?', o: 1, x: ['Di tengah kata'], i: [
  ['terlalu', 'Di hadapan sahaja'], ['sekali', 'Di belakang sahaja'], ['amat', 'Di hadapan atau di belakang'], ['agak', 'Di hadapan sahaja'], ['nian', 'Di belakang sahaja'], ['sungguh', 'Di hadapan atau di belakang'] ] } ],
e: [
 ['Pilih ayat yang gramatis.', 'Kuih itu terlalu manis.', ['Kuih itu manis terlalu.', 'Kuih itu terlalu manis sekali.', 'Kuih itu paling terlalu manis.'], '"Terlalu" hadir di hadapan kata adjektif.'],
 ['Rakyat hidup dalam keadaan ___.', 'aman damai', ['aman bising', 'aman jelita', 'damai lampai'], '"Aman damai" terdiri daripada dua kata adjektif yang selari maksudnya.'],
 ['Kita perlu menilai ___ sesuatu perkara sebelum membuat keputusan.', 'baik buruk', ['baik cantik', 'buruk benar', 'baik jelita'], 'Dua kata adjektif yang berlawanan menunjukkan semua sudut.'],
 ['Frasa adjektif dalam ayat "Pemuda berani itu menerima pingat" ialah ___.', 'berani', ['Pemuda', 'menerima', 'pingat'], '"Berani" menerangkan "pemuda".'] ],
tf: [['Kata inti frasa adjektif ialah kata nama.', 0, 'Kata intinya kata adjektif.'], ['"Tinggi rendah" terdiri daripada kata yang berlawanan.', 1, 'Maksudnya merangkumi semua tahap.'], ['"Nian" hadir di belakang kata adjektif.', 1, 'Contohnya "indah nian".'], ['Frasa adjektif boleh menjadi predikat.', 1, 'Contohnya "Bilik itu gelap".'], ['"Sangat rajin benar" ialah frasa yang tepat.', 0, 'Hanya satu kata penguat diperlukan.'], ['"Susah payah" bermaksud senang.', 0, 'Maksudnya kesukaran.']],
k: [['Pilih frasa yang paling menguatkan gambaran dalam karangan deskriptif.', 'langit biru jernih tanpa secalit awan', ['langit yang ada', 'langit itu langit', 'langit di atas'], 'Frasa adjektif yang khusus membina gambaran.'],
 ['"Dia agak lewat" berbeza daripada "Dia terlalu lewat" kerana ___.', '"agak" kurang kuat daripada "terlalu"', ['"agak" lebih kuat', 'kedua-duanya kata nafi', '"terlalu" menunjukkan waktu'], 'Kata penguat menentukan tahap sesuatu sifat.'],
 ['Dalam ulasan yang adil, frasa manakah paling sesuai?', 'Hidangannya sedap, tetapi layanannya agak lambat.', ['Hidangannya paling teruk sekali di dunia!', 'Semuanya terlalu sangat tidak baik.', 'Hidangan itu makanan.'], 'Kata adjektif dan penguat digunakan dengan sederhana dan jelas.']] },

{ id: 'jenisayat', icon: '💬', title: 'Ayat Tunggal dan Jenis Ayat',
n: `
**Ayat tunggal** mengandungi **satu klausa**, iaitu satu subjek dan satu predikat.
# Empat jenis ayat
|Jenis|Fungsi|Tanda baca|
|**Ayat penyata**|Membuat pernyataan|Titik (.)|
|**Ayat tanya**|Menanyakan sesuatu|Tanda soal (?)|
|**Ayat perintah**|Menyuruh, melarang, meminta|Titik atau tanda seru|
|**Ayat seruan**|Melahirkan perasaan|Tanda seru (!)|
# Ayat perintah
- **Suruhan**: Kemaskan meja itu.
- **Larangan**: Jangan ganggu adik.
- **Silaan**: Sila masuk.
- **Permintaan**: Tolong bukakan pintu.
# Ayat tanya
- **Dengan kata tanya**: Siapakah penulis cerpen itu?
- **Tanpa kata tanya**: Kamu sudah makan?
# Subjek dalam ayat perintah
Subjeknya digugurkan. "Bersihkan kelas ini" bermaksud "(Kamu) bersihkan kelas ini".
* Ayat perintah boleh dilembutkan dengan kata "sila", "tolong" dan partikel "-lah".
~ Ayat "Saya tidak tahu siapakah dia?" salah. Itu ayat penyata: "Saya tidak tahu siapa dia."
? Adakah "Hebatnya persembahan mereka!" ayat tunggal?|Ya. Ayat itu mempunyai satu subjek dan satu predikat, dan jenisnya ayat seruan.`,
p: [
 { q: 'Apakah jenis ayat "<b>{c}</b>"?', i: [
  ['Bilakah keputusan akan diumumkan', 'Ayat tanya'], ['Perpustakaan dibuka pada pukul lapan pagi', 'Ayat penyata'], ['Jangan petik bunga itu', 'Ayat perintah'], ['Wah, meriahnya sambutan ini', 'Ayat seruan'], ['Tolong tutup tingkap', 'Ayat perintah'], ['Hasil padi meningkat tahun ini', 'Ayat penyata'], ['Aduh, pedihnya luka ini', 'Ayat seruan'] ] },
 { q: 'Apakah jenis ayat perintah "<b>{c}</b>"?', i: [
  ['Sila duduk.', 'Silaan'], ['Usah bersedih.', 'Larangan'], ['Tolong ambilkan buku itu.', 'Permintaan'], ['Berdiri!', 'Suruhan'], ['Jemput makan.', 'Silaan'] ] } ],
e: [
 ['Pilih ayat tunggal.', 'Kucing putih itu tidur di sofa.', ['Kucing itu tidur dan anjing itu menyalak.', 'Kucing yang putih itu tidur ketika hujan turun.', 'Saya tahu bahawa kucing itu tidur.'], 'Ayat itu mempunyai satu klausa sahaja.'],
 ['Pilih ayat permintaan yang paling sopan.', 'Tolong perlahankan suara, ya.', ['Diam!', 'Jangan bising!', 'Bisingnya kamu!'], '"Tolong" melembutkan perintah.'],
 ['Pilih ayat yang menggunakan tanda baca dengan betul.', 'Ke manakah mereka pergi?', ['Ke manakah mereka pergi.', 'Amboi, cantiknya?', 'Buku itu di atas meja?!'], 'Ayat tanya diakhiri dengan tanda soal.'],
 ['Subjek yang digugurkan dalam "Buanglah sampah itu" ialah ___.', 'kamu', ['sampah', 'buang', 'itu'], 'Ayat perintah ditujukan kepada orang kedua.'] ],
tf: [['Ayat tunggal mengandungi satu klausa.', 1, 'Ayat majmuk mengandungi dua klausa atau lebih.'], ['Setiap ayat tanya mesti mempunyai kata tanya.', 0, '"Kamu sudah siap?" tiada kata tanya.'], ['Ayat seruan melahirkan perasaan.', 1, 'Biasanya diakhiri tanda seru.'], ['Subjek ayat perintah lazimnya digugurkan.', 1, 'Pendengar sudah diketahui.'], ['"Saya tertanya-tanya siapa pemenangnya" ialah ayat tanya.', 0, 'Itu ayat penyata.'], ['"Usah" menunjukkan silaan.', 0, '"Usah" menunjukkan larangan.']],
k: [['Ibu berkata, "Panas betul bilik ini" sambil memandang kipas yang tertutup. Apakah maksud tersiratnya?', 'Ibu mahu kipas dibuka', ['Ibu mahu menjual kipas', 'Ibu menanya suhu', 'Ibu memuji bilik itu'], 'Ayat penyata boleh membawa maksud permintaan mengikut situasi.'],
 ['Ayat perintah ini perlu diubah untuk notis awam: "Jangan pijak rumput!" Versi yang lebih santun ialah ___.', 'Sila gunakan laluan pejalan kaki yang disediakan.', ['Pijak rumput sekarang!', 'Siapa pijak rumput?', 'Rumput itu hijau.'], 'Silaan menyampaikan mesej yang sama secara positif.'],
 ['Mengapakah penulis iklan menggunakan ayat tanya "Mahukan senyuman yang yakin?"', 'Untuk menarik perhatian dan melibatkan pembaca', ['Untuk mengesahkan jawapan', 'Untuk melarang pembaca', 'Untuk menamatkan iklan'], 'Soalan mendorong pembaca berfikir.']] },

{ id: 'kesalahan2', icon: '🛠️', title: 'Kesalahan Kata dan Frasa',
n: `
# Kesalahan imbuhan
|Salah|Betul|Sebab|
|mempastikan|**memastikan**|p luluh|
|menyintai|**mencintai**|c tidak luluh|
|menyolok mata|**mencolok mata**|c tidak luluh|
|mengkagumi|**mengagumi**|k luluh|
|dikehendakkan|**dikehendaki**|akhiran -i|
# Kesalahan frasa
|Salah|Betul|
|di antara Ali dengan Abu|**antara** Ali **dengan** Abu|
|antara Ali dan Abu (perbandingan)|**antara** Ali **dengan** Abu|
|pada ibu|**kepada** ibu / **daripada** ibu|
|demi untuk negara|**demi** negara|
|agar supaya|**agar** atau **supaya**|
|sejak dari tadi|**sejak** tadi|
|naik ke atas|**naik**|
# Kata sendi "pada" dan "kepada"
- **pada**: masa atau perkara. "pada pukul lima", "pada pendapat saya"
- **kepada**: penerima. "kepada Puan Aisyah"
~ Jangan ubah frasa yang sudah betul. Contohnya "antara yang terbaik" tidak memerlukan "dengan".
? Mengapakah "demi untuk" dianggap salah?|Kedua-dua kata itu membawa maksud yang sama, jadi berlaku pengulangan yang tidak perlu.`,
p: [
 { q: 'Betulkan frasa <b>{c}</b>.', i: [
  ['agar supaya', 'agar|supaya'], ['demi untuk negara', 'demi negara|untuk negara'], ['sejak dari kecil', 'sejak kecil|dari kecil'], ['mempastikan', 'memastikan'], ['turun ke bawah', 'turun'], ['di antara dua negara', 'antara dua negara'] ] },
 { q: 'Pilih kata yang tepat: <b>{c}</b>', o: 1, x: ['ke'], i: [
  ['Majlis bermula ___ pukul sembilan.', 'pada'], ['Hadiah itu diberikan ___ Suresh.', 'kepada'], ['Terdapat perbezaan antara desa ___ bandar.', 'dengan'], ['Cadangan ini ___ kebaikan semua.', 'untuk|demi'], ['Buku ini lebih tebal ___ buku itu.', 'daripada'] ] } ],
e: [
 ['Pilih ayat yang gramatis.', 'Beliau berkorban demi keluarganya.', ['Beliau berkorban demi untuk keluarganya.', 'Beliau berkorban demi kerana untuk keluarganya.', 'Beliau berkorban demi bagi keluarganya.'], '"Demi" sudah mencukupi.'],
 ['Kesalahan dalam ayat "Kami menunggu sejak dari pagi supaya mendapat tempat" ialah ___.', 'sejak dari', ['Kami menunggu', 'supaya', 'mendapat tempat'], 'Gunakan "sejak pagi" atau "dari pagi".'],
 ['Pilih ayat yang gramatis.', 'Perlawanan antara Pahang dengan Perak berlangsung sengit.', ['Perlawanan di antara Pahang dengan Perak berlangsung sengit.', 'Perlawanan antara Pahang ke Perak berlangsung sengit.', 'Perlawanan diantara Pahang dan Perak berlangsung sengit.'], 'Pasangan yang tepat ialah "antara ... dengan".'],
 ['Guru besar ___ semua murid berada di dewan.', 'memastikan', ['mempastikan', 'mepastikan', 'mengpastikan'], 'Huruf p luluh selepas mem-.'],
 ['Pilih ayat yang gramatis.', 'Pada pendapat saya, projek ini wajar diteruskan.', ['Kepada pendapat saya, projek ini wajar diteruskan.', 'Bagi pada pendapat saya, projek ini wajar diteruskan.', 'Pada pendapat saya, projek ini adalah wajar sekali sangat.'], '"Pada pendapat" ialah ungkapan yang tepat.'] ],
tf: [['"Agar supaya" ialah pengulangan yang tidak perlu.', 1, 'Pilih salah satu.'], ['"Antara ... dengan" digunakan untuk dua perkara.', 1, 'Contohnya "antara ibu dengan ayah".'], ['"Mempastikan" ialah ejaan yang betul.', 0, 'Yang betul: "memastikan".'], ['"Kepada" digunakan untuk menunjukkan waktu.', 0, 'Waktu menggunakan "pada".'], ['"Naik ke atas" berlebihan.', 1, '"Naik" sudah bermaksud ke atas.'], ['"Dikehendaki" ialah bentuk yang betul.', 1, 'Kata dasarnya "kehendak" dan menerima akhiran -i.']],
k: [['Murid menulis "Kami sangat berterima kasih dari Encik Lim". Pembetulannya ialah ___.', 'Kami sangat berterima kasih kepada Encik Lim', ['Kami sangat berterima kasih daripada Encik Lim', 'Kami sangat berterima kasih pada Encik Lim', 'Kami sangat berterima kasih oleh Encik Lim'], 'Encik Lim ialah penerima ucapan.'],
 ['Antara ayat berikut, yang manakah tiada kesalahan?', 'Penduduk berpindah kerana kawasan itu dilanda banjir.', ['Penduduk berpindah kerana disebabkan banjir.', 'Penduduk-penduduk semua berpindah demi untuk selamat.', 'Penduduk di pindahkan kerana banjir.'], 'Ayat itu tidak mengandungi pengulangan atau ejaan yang salah.'],
 ['Mengapakah frasa yang berulang perlu dibuang dalam penulisan rasmi?', 'Supaya ayat ringkas, jelas dan tepat', ['Supaya karangan lebih panjang', 'Supaya pembaca keliru', 'Supaya ayat menjadi soalan'], 'Bahasa rasmi mengutamakan ketepatan.']] },

{ id: 'peribahasa2', icon: '🌾', title: 'Peribahasa dan Kata-kata Hikmat',
n: `
# Kata-kata hikmat
Ungkapan yang mengandungi nasihat atau kebijaksanaan.
|Kata hikmat|Maksud|
|**Bahasa jiwa bangsa**|Bahasa melambangkan jati diri sesuatu bangsa|
|**Masa itu emas**|Masa sangat berharga|
|**Kebersihan sebahagian daripada iman**|Kebersihan ialah amalan orang beriman|
# Peribahasa
|Peribahasa|Maksud|
|**bagai mencurah air ke daun keladi**|Nasihat yang sia-sia|
|**seperti kera mendapat bunga**|Tidak tahu menghargai barang yang bernilai|
|**berakit-rakit ke hulu, berenang-renang ke tepian**|Bersusah dahulu, bersenang kemudian|
|**bulat air kerana pembetung, bulat manusia kerana muafakat**|Kata sepakat dicapai melalui perbincangan|
|**sediakan payung sebelum hujan**|Bersedia sebelum ditimpa kesusahan|
|**di mana ada kemahuan, di situ ada jalan**|Usaha akan membuka peluang|
# Bahasa berirama
Ungkapan yang mempunyai rima: **"Buku pelita hidup, dibaca ilmu cukup."**
~ "Sediakan payung sebelum hujan" ialah perumpamaan nasihat, bukan arahan membawa payung.
? Apakah persamaan "masa itu emas" dengan "sediakan payung sebelum hujan"?|Kedua-duanya menasihati kita supaya merancang dan tidak melengahkan sesuatu.`,
p: [
 { q: 'Peribahasa manakah yang bermaksud <b>{c}</b>?', i: [
  ['nasihat yang sia-sia', 'bagai mencurah air ke daun keladi|seperti mencurah air ke daun keladi'], ['bersedia sebelum ditimpa kesusahan', 'sediakan payung sebelum hujan'], ['tidak menghargai barang yang bernilai', 'seperti kera mendapat bunga|bagai kera mendapat bunga'], ['bersusah dahulu, bersenang kemudian', 'berakit-rakit ke hulu, berenang-renang ke tepian'], ['kata sepakat melalui perbincangan', 'bulat air kerana pembetung, bulat manusia kerana muafakat'], ['usaha akan membuka peluang', 'di mana ada kemahuan, di situ ada jalan'] ] },
 { q: 'Lengkapkan ungkapan: <b>{c} ___</b>', i: [ ['Bahasa jiwa', 'bangsa'], ['Masa itu', 'emas'], ['Buku pelita', 'hidup'], ['Bersatu teguh, bercerai', 'roboh'] ] } ],
e: [
 ['Pak Samad menyimpan wang untuk kecemasan. Tindakannya seperti kata pepatah, ___.', 'sediakan payung sebelum hujan', ['bagai mencurah air ke daun keladi', 'seperti kera mendapat bunga', 'bersatu teguh, bercerai roboh'], 'Dia bersedia menghadapi kesusahan.'],
 ['Sudah puas dinasihati, tetapi Farid tetap merokok. Menasihatinya ___.', 'bagai mencurah air ke daun keladi', ['berakit-rakit ke hulu', 'seperti kera mendapat bunga', 'masa itu emas'], 'Nasihat itu tidak meninggalkan kesan.'],
 ['Penduduk mencapai kata sepakat selepas bermesyuarat. Hal ini bertepatan dengan ___.', 'bulat air kerana pembetung, bulat manusia kerana muafakat', ['seperti kera mendapat bunga', 'sediakan payung sebelum hujan', 'bagai mencurah air ke daun keladi'], 'Perbincangan membawa persetujuan.'] ],
tf: [['"Masa itu emas" menasihati kita menghargai masa.', 1, 'Masa yang terlepas tidak dapat diganti.'], ['"Bagai mencurah air ke daun keladi" memuji orang yang menerima nasihat.', 0, 'Maksudnya nasihat yang sia-sia.'], ['Kata-kata hikmat mengandungi nasihat.', 1, 'Ia lahir daripada pengalaman dan kebijaksanaan.'], ['Peribahasa mesti ditulis tepat mengikut bentuk asalnya.', 1, 'Perkataan yang ditukar menjadikannya salah.'], ['"Seperti kera mendapat bunga" sesuai untuk orang yang menghargai hadiah.', 0, 'Ia untuk orang yang tidak tahu menghargai.']],
k: [['Daun keladi dipilih dalam peribahasa tentang nasihat kerana ___.', 'air tidak melekat pada permukaannya', ['daunnya berwarna merah', 'daunnya sangat kecil', 'air mengubah warnanya'], 'Nasihat diumpamakan air yang tidak meresap.'],
 ['Tema karangan "Perpaduan Asas Keamanan" paling sesuai dimulakan dengan ___.', 'Bersatu teguh, bercerai roboh', ['Seperti kera mendapat bunga', 'Bagai mencurah air ke daun keladi', 'Masa itu emas'], 'Ungkapan itu menekankan perpaduan.'],
 ['Seorang murid gagal, tetapi mencuba semula hingga berjaya. Peribahasa manakah paling tepat?', 'Di mana ada kemahuan, di situ ada jalan', ['Seperti kera mendapat bunga', 'Bagai mencurah air ke daun keladi', 'Bersatu teguh, bercerai roboh'], 'Kemahuan mendorongnya mencari jalan untuk berjaya.']] },

{ id: 'faham2', icon: '📖', title: 'Pemahaman, Ringkasan dan Rumusan',
n: `
# Soalan aras tinggi
|Kata tugas|Apa yang perlu dilakukan|
|**Nyatakan**|Beri jawapan terus|
|**Berikan maksud**|Terangkan makna mengikut konteks|
|**Mengapakah**|Beri sebab|
|**Pada pendapat anda**|Beri pandangan yang tiada dalam petikan|
|**Ramalkan**|Jangkakan kesan dengan sebab|
# Rumusan
Rumusan mempunyai tiga bahagian.
- **Pendahuluan**: nyatakan tema petikan.
- **Isi**: isi tersurat dan tersirat, disambung dengan penanda wacana.
- **Kesimpulan**: cadangan atau penegasan.
# Isi tersurat dan tersirat
- **Tersurat**: tertulis dalam petikan.
- **Tersirat**: tidak tertulis, tetapi boleh difikirkan daripada tema soalan.
! Tulis dengan **ayat sendiri**, tetapi kekalkan maksud asal.
~ Pendahuluan rumusan bukan "Petikan ini menceritakan..." secara umum sahaja. Nyatakan **temanya** dengan tepat.
? Mengapakah rumusan mempunyai isi tersirat, sedangkan ringkasan tidak?|Rumusan menguji kebolehan berfikir melebihi petikan. Ringkasan hanya memendekkan petikan.`,
r: [{ t: 'Kebun Komuniti Taman Melur bermula di atas tanah terbiar yang pernah menjadi tempat longgokan sampah. Puan Kamala dan Encik Hafiz, dua jiran yang jarang bertegur sapa, sama-sama mengadu tentang bau busuk di situ. Aduan itu membawa kepada mesyuarat penduduk, dan mesyuarat itu membawa kepada kerja gotong-royong. Kini, tujuh puluh petak ditanami sayur, ulam dan herba. Hasilnya dikongsi dengan keluarga yang memerlukan. Yang lebih berharga, penduduk pelbagai kaum mula bertukar-tukar resipi, menjaga petak jiran yang bercuti dan mengenal nama anak-anak di taman itu.', i: [
  ['Apakah keadaan asal tanah itu?', 'Terbiar dan dipenuhi sampah', ['Ditanami sayur', 'Taman permainan', 'Tempat letak kereta'], 'Lihat ayat pertama.'],
  ['Maksud "yang lebih berharga" dalam petikan merujuk ___.', 'hubungan baik antara penduduk', ['harga sayur yang mahal', 'harga tanah yang naik', 'resipi yang dijual'], 'Ayat selepasnya menerangkan keakraban penduduk.'],
  ['Apakah isi tersirat yang sesuai tentang kesan kebun komuniti?', 'Penduduk dapat menjimatkan perbelanjaan dapur', ['Tujuh puluh petak ditanami sayur', 'Hasil dikongsi dengan keluarga yang memerlukan', 'Penduduk bertukar-tukar resipi'], 'Isi tersirat tidak tertulis dalam petikan, tetapi munasabah.'],
  ['Apakah nilai yang paling ditonjolkan dalam petikan?', 'Kerjasama', ['Kedekut', 'Persaingan', 'Kemewahan'], 'Penduduk bergotong-royong dan saling membantu.'] ] },
 { t: 'Penutur bahasa ibunda di sebuah perkampungan pesisir semakin sedikit. Kebanyakan anak muda memilih bahasa yang lebih kerap digunakan di sekolah dan di tempat kerja. Menyedari hal itu, beberapa orang tua merakam cerita rakyat, nama tumbuhan dan lagu tradisional bersama-sama penyelidik. Rakaman itu dijadikan kamus bergambar untuk kanak-kanak. "Apabila satu bahasa hilang," kata seorang penyelidik, "kita kehilangan cara melihat dunia."', i: [
  ['Mengapakah anak muda kurang menggunakan bahasa itu?', 'Bahasa lain lebih kerap digunakan di sekolah dan tempat kerja', ['Bahasa itu dilarang', 'Tiada orang tua yang mahir', 'Kamusnya mahal'], 'Maklumat ini tersurat.'],
  ['Apakah hasil daripada rakaman yang dibuat?', 'Kamus bergambar untuk kanak-kanak', ['Filem pendek', 'Lagu popular', 'Papan tanda jalan'], 'Lihat ayat keempat.'],
  ['Apakah maksud "kita kehilangan cara melihat dunia"?', 'Pengetahuan dan budaya penuturnya turut hilang', ['Penglihatan manusia menjadi kabur', 'Dunia menjadi gelap', 'Penyelidik kehilangan pekerjaan'], 'Bahasa menyimpan ilmu dan pandangan hidup penuturnya.'] ] }],
p: [ { q: 'Bahagian rumusan manakah yang mengandungi <b>{c}</b>?', x: ['Tajuk'], i: [ ['tema petikan', 'Pendahuluan'], ['isi tersurat dan tersirat', 'Isi'], ['cadangan atau penegasan', 'Kesimpulan'] ] } ],
tf: [['Isi tersirat boleh disalin daripada petikan.', 0, 'Isi tersirat tidak dinyatakan dalam petikan.'], ['Rumusan mempunyai pendahuluan, isi dan kesimpulan.', 1, 'Tiga bahagian ini wajib.'], ['"Pada pendapat anda" memerlukan idea sendiri.', 1, 'Jawapan tidak diambil terus daripada petikan.'], ['Contoh dan huraian perlu dimasukkan dalam isi rumusan.', 0, 'Masukkan isi penting sahaja.']],
k: [['Soalan rumusan meminta "kepentingan membaca". Antara berikut, yang manakah bukan isi yang tepat?', 'Bilangan perpustakaan di negara ini ialah ratusan buah', ['Membaca menambahkan ilmu', 'Membaca menajamkan fikiran', 'Membaca memperluas kosa kata'], 'Isi mesti menjawab kehendak soalan.'],
 ['Pilih ayat pendahuluan rumusan yang paling tepat bagi petikan Kebun Komuniti.', 'Petikan membincangkan kesan kebun komuniti terhadap penduduk.', ['Petikan ini sangat menarik untuk dibaca.', 'Puan Kamala ialah jiran Encik Hafiz.', 'Sayur baik untuk kesihatan.'], 'Pendahuluan menyatakan tema petikan.'],
 ['Kesimpulan rumusan yang baik ialah ___.', 'Penduduk perlu meneruskan usaha itu supaya semangat kejiranan terus subur', ['Itu sahaja daripada saya', 'Terima kasih kerana membaca', 'Petikan ini tamat di sini'], 'Kesimpulan memberi penegasan atau cadangan yang berkaitan.']] }
];
