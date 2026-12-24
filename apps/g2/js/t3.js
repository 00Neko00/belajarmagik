/* Kandungan Tingkatan 3 (KSSM Geografi). Nota dan soalan ditulis sendiri. Format: lihat js/t1.js. */
window.GG[3] = [
{ id: 'jadualgraf', icon: '📊', title: 'Jadual dan Graf',
n: `
Data geografi lebih mudah difahami apabila disusun dalam **jadual** dan **graf**.
# Pilih graf yang sesuai
@graf
|Jenis|Sesuai untuk|
|**Jadual**|Menunjukkan nilai yang tepat dalam baris dan lajur|
|**Graf bar mudah**|Membandingkan satu jenis data, contohnya hujan setiap bulan|
|**Graf garisan mudah**|Menunjukkan perubahan mengikut masa, contohnya suhu|
|**Graf gabungan**|Dua jenis data serentak, contohnya suhu dan hujan|
# Ciri graf yang lengkap
Tajuk, paksi X dan paksi Y yang berlabel, skala yang seragam, petunjuk dan sumber data.
# Mentafsir graf
- Cari nilai **tertinggi** dan **terendah**.
- Lihat **pola**: meningkat, menurun atau tidak sekata.
- Kira **julat** = nilai tertinggi − nilai terendah.
- Kira **purata** = jumlah semua nilai ÷ bilangan data.
! Pada graf suhu dan hujan, **bar** untuk hujan dan **garisan** untuk suhu.
~ Skala paksi yang tidak seragam menjadikan graf mengelirukan.
? Hujan di sebuah stesen paling tinggi pada November dan Disember. Apakah tafsiran kamu?|Stesen itu mungkin di pantai timur Semenanjung, yang menerima hujan Monsun Timur Laut.`,
sq: [['membina graf bar', ['Kumpul dan susun data', 'Lukis paksi X dan paksi Y', 'Pilih skala yang seragam', 'Lukis bar bagi setiap data', 'Tulis tajuk dan label']]],
p: [
 { q: 'Apakah jenis persembahan data yang paling sesuai untuk <b>{c}</b>?', o: 1, i: [['membandingkan jumlah hujan setiap bulan', 'Graf bar mudah'], ['menunjukkan perubahan penduduk dari 1970 hingga 2020', 'Graf garisan mudah'], ['menunjukkan suhu dan hujan serentak', 'Graf gabungan'], ['menyenaraikan nilai tepat dalam baris dan lajur', 'Jadual']] },
 { q: 'Suhu bulanan sebuah bandar ialah 24, 26, 28 dan 30 °C. Berapakah <b>{c}</b>?', o: 1, x: ['26 °C'], i: [['puratanya', '27 °C', '(24 + 26 + 28 + 30) ÷ 4 = 27.'], ['julatnya', '6 °C', '30 − 24 = 6.'], ['nilai tertingginya', '30 °C']] },
 { q: 'Apakah istilah bagi <b>{c}</b>?', i: [['nilai tertinggi tolak nilai terendah', 'Julat'], ['jumlah nilai dibahagi bilangan data', 'Purata'], ['garisan melintang di bawah graf', 'Paksi X|paksi-x'], ['garisan menegak di tepi graf', 'Paksi Y|paksi-y']] } ],
tf: [['Graf garisan sesuai untuk menunjukkan perubahan mengikut masa.', 1, 'Garisan menunjukkan arah perubahan dengan jelas.'], ['Graf gabungan hanya menunjukkan satu jenis data.', 0, 'Graf gabungan menunjukkan dua jenis data.'], ['Setiap graf memerlukan tajuk.', 1, 'Tajuk memberitahu pembaca isi graf.'], ['Skala pada satu paksi boleh berubah-ubah.', 0, 'Skala mesti seragam.'], ['Julat ialah jumlah semua nilai.', 0, 'Julat ialah beza nilai tertinggi dengan terendah.'], ['Pada graf iklim, bar lazimnya mewakili hujan.', 1, 'Garisan mewakili suhu.']],
k: [['Suhu sebuah stesen hampir sama sepanjang tahun dan hujannya melebihi 150 mm setiap bulan. Di manakah stesen itu?', 'Kawasan Khatulistiwa', ['Kawasan gurun', 'Kawasan tundra', 'Kawasan hawa sederhana'], 'Panas dan lembap sepanjang tahun ialah ciri iklim Khatulistiwa.'],
 ['Sebuah syarikat melukis graf dengan paksi Y bermula dari 90, bukan 0. Apakah kesannya?', 'Perbezaan kecil kelihatan sangat besar', ['Data menjadi lebih tepat', 'Semua bar menjadi sama tinggi', 'Purata data berubah'], 'Pembaca perlu menyemak skala sebelum membuat kesimpulan.'],
 ['Kamu mempunyai data pelancong bagi lima negeri untuk satu tahun. Mengapakah graf bar lebih sesuai daripada graf garisan?', 'Negeri ialah kategori, bukan urutan masa', ['Graf bar lebih berwarna', 'Graf garisan tidak boleh ada nombor', 'Graf bar tidak memerlukan skala'], 'Garisan memberi gambaran perubahan yang bersambung.']],
m: [['Hai, saya Snowy! Nombor banyak buat saya pening. Jom jadikan graf!', '🔢 ; 😵 ; 📊'], ['<b>Bar</b> untuk membanding. <b>Garisan</b> untuk perubahan masa.', '📊 ; 📈'], ['<b>Julat</b> = tertinggi tolak terendah. <b>Purata</b> = jumlah bahagi bilangan.', '=⬆️ − ⬇️']] },

{ id: 'cartapai', icon: '🥧', title: 'Carta Pai',
n: `
**Carta pai** ialah bulatan yang dibahagi kepada beberapa sektor untuk menunjukkan **peratusan** setiap bahagian.
@pai
# Kegunaan
Sesuai untuk menunjukkan **komposisi**, contohnya jenis guna tanah, sumber tenaga atau komposisi penduduk.
# Mengira sudut sektor
! Peratus = nilai ÷ jumlah × 100. Sudut sektor = nilai ÷ jumlah × 360°
|Tanaman|Luas (hektar)|Peratus|Sudut|
|Kelapa sawit|50|50%|**180°**|
|Getah|25|25%|**90°**|
|Padi|15|15%|**54°**|
|Buah-buahan|10|10%|**36°**|
# Ciri carta pai yang lengkap
Tajuk, petunjuk warna, peratus pada setiap sektor dan sumber data.
# Mentafsir
Sektor paling besar menunjukkan bahagian terbesar. Jumlah semua peratus ialah **100%** dan jumlah semua sudut ialah **360°**.
* 1% bersamaan 3.6°.
? Bilakah carta pai tidak sesuai digunakan?|Apabila terdapat terlalu banyak bahagian yang kecil, atau apabila kita mahu menunjukkan perubahan mengikut masa.`,
sq: [['membina carta pai', ['Kira jumlah semua data', 'Kira peratus setiap data', 'Tukar kepada sudut sektor', 'Lukis bulatan dan sektor', 'Warnakan dan tulis petunjuk']]],
p: [
 { q: 'Berapakah sudut sektor bagi <b>{c}</b>?', o: 1, i: [['50%', '180°', '50 × 3.6 = 180.'], ['25%', '90°', '25 × 3.6 = 90.'], ['10%', '36°', '10 × 3.6 = 36.'], ['20%', '72°', '20 × 3.6 = 72.'], ['40%', '144°', '40 × 3.6 = 144.'], ['5%', '18°', '5 × 3.6 = 18.']] },
 { q: 'Berapakah peratus bagi sektor bersudut <b>{c}</b>?', o: 1, i: [['90°', '25%', '90 ÷ 360 × 100 = 25.'], ['180°', '50%', '180 ÷ 360 × 100 = 50.'], ['36°', '10%', '36 ÷ 360 × 100 = 10.'], ['54°', '15%', '54 ÷ 360 × 100 = 15.']] } ],
tf: [['Jumlah sudut semua sektor ialah 360°.', 1, 'Satu bulatan penuh ialah 360°.'], ['Satu peratus bersamaan 36°.', 0, 'Satu peratus bersamaan 3.6°.'], ['Carta pai sesuai untuk menunjukkan komposisi.', 1, 'Contohnya komposisi guna tanah.'], ['Sektor terbesar mewakili nilai paling kecil.', 0, 'Sektor terbesar mewakili nilai paling besar.'], ['Carta pai memerlukan petunjuk.', 1, 'Petunjuk menerangkan warna setiap sektor.'], ['Jumlah peratus dalam carta pai boleh melebihi 100%.', 0, 'Jumlahnya mesti 100%.']],
k: [['Dalam carta pai guna tanah, hutan 60%, pertanian 25% dan bandar 15%. Selepas 10 tahun, hutan 45% dan bandar 30%. Apakah kesimpulan terbaik?', 'Sebahagian hutan ditukar menjadi kawasan bandar', ['Pertanian bertambah dua kali ganda', 'Kawasan bandar berkurang', 'Jumlah tanah bertambah 15%'], 'Hutan turun 15% dan bandar naik 15%. Pertanian kekal 25%.'],
 ['Kedai A menjual 200 barang dan kedai B 2 000 barang. Kedua-duanya mencatat 50% makanan. Mengapakah carta pai sahaja boleh mengelirukan?', 'Peratus sama tetapi jumlah sebenar berbeza', ['Carta pai tidak boleh menunjukkan 50%', 'Kedai A menjual lebih banyak makanan', 'Kedua-dua kedai menjual jumlah yang sama'], 'Makanan kedai A 100 unit, kedai B 1 000 unit.'],
 ['Murid mendapat jumlah sudut 380° selepas mengira semua sektor. Apakah yang perlu dibuat?', 'Menyemak semula pengiraan', ['Melukis bulatan yang lebih besar', 'Membuang satu sektor', 'Menukar warna sektor'], 'Jumlah sudut mesti tepat 360°.']],
m: [['Hai, saya Snowy! Pai! Boleh makan? Oh, ini <b>carta pai</b>.', '🥧 ; 😋'], ['Satu bulatan <b>360°</b> untuk <b>100%</b>. Jadi 1% ialah 3.6°.', '=100% ➜ 360°'], ['Separuh pai 180°. Suku pai 90°.', '🌓 ; ◔']] },

{ id: 'faktorhidupan', icon: '🌱', title: 'Pengaruh Persekitaran Fizikal terhadap Hidupan',
n: `
Tumbuh-tumbuhan semula jadi dan hidupan liar berbeza dari satu tempat ke tempat lain kerana **persekitaran fizikal** berbeza.
# Empat faktor utama
|Faktor|Pengaruh|Contoh|
|**Bentuk muka bumi**|Ketinggian mengubah suhu dan jenis tumbuhan|Hutan gunung lebih rendah dan berlumut|
|**Saliran**|Jumlah air dan kemasinan tanah|Pokok bakau di pantai berlumpur|
|**Tanih**|Kesuburan dan kedalaman tanah|Pokok besar di tanih tebal, pokok ru di tanah berpasir|
|**Iklim**|Suhu, hujan dan cahaya|Hutan tebal di Khatulistiwa, kaktus di gurun|
# Perubahan mengikut ketinggian
Dari kaki gunung ke puncak: **hutan pamah** ➜ **hutan bukit** ➜ **hutan gunung** ➜ **tumbuhan renek alpin**.
# Aspek
**Cerun yang menghadap Matahari** menerima lebih banyak cahaya, jadi tumbuhannya lebih subur di kawasan hawa sederhana.
# Kesan terhadap hidupan liar
Haiwan tinggal di tempat yang membekalkan makanan dan perlindungan. **Monyet belanda** hanya hidup di hutan bakau dan tepi sungai Borneo.
! Iklim ialah faktor paling besar yang menentukan jenis tumbuhan di dunia.
? Apakah yang berlaku kepada pokok di puncak Gunung Kinabalu?|Pokok menjadi renek dan jarang kerana suhu rendah, angin kuat dan tanih nipis.`,
sq: [['tumbuhan dari kaki gunung ke puncak', ['Hutan pamah', 'Hutan bukit', 'Hutan gunung', 'Tumbuhan renek']]],
p: [
 { q: 'Apakah faktor persekitaran fizikal yang ditunjukkan oleh <b>{c}</b>?', o: 1, i: [['pokok bakau yang tumbuh di pantai berlumpur dan bergenang air', 'Saliran'], ['kaktus yang tumbuh di gurun kerana kurang hujan', 'Iklim'], ['pokok yang semakin rendah apabila gunung semakin tinggi', 'Bentuk muka bumi'], ['pokok besar yang tumbuh di tanah tebal dan subur', 'Tanih']] },
 { q: 'Apakah tumbuhan yang sesuai dengan <b>{c}</b>?', o: 1, i: [['pantai berlumpur', 'Pokok bakau'], ['pantai berpasir', 'Pokok ru'], ['gurun', 'Kaktus'], ['puncak gunung tinggi', 'Tumbuhan renek']] } ],
tf: [['Suhu mempengaruhi jenis tumbuhan.', 1, 'Tumbuhan tropika tidak tahan beku.'], ['Pokok semakin tinggi apabila altitud bertambah.', 0, 'Pokok semakin rendah di tempat tinggi.'], ['Pokok bakau mempunyai akar yang tahan air masin.', 1, 'Akarnya juga boleh bernafas di atas lumpur.'], ['Tanih nipis sesuai untuk pokok balak yang besar.', 0, 'Pokok besar memerlukan tanih yang tebal.'], ['Iklim Khatulistiwa menghasilkan hutan yang tebal.', 1, 'Suhu dan hujan tinggi sepanjang tahun.'], ['Kaktus banyak terdapat di hutan paya.', 0, 'Kaktus tumbuh di kawasan kering.']],
k: [['Jika hutan bakau ditimbus, apakah yang berlaku kepada monyet belanda di situ?', 'Bilangannya merosot kerana kehilangan habitat', ['Haiwan itu berpindah ke gurun', 'Haiwan itu menjadi lebih besar', 'Bilangannya bertambah'], 'Haiwan ini bergantung pada daun dan pokok di kawasan bakau dan tepi sungai.'],
 ['Suhu dunia meningkat. Apakah yang mungkin berlaku kepada tumbuhan gunung?', 'Ruang hidupnya semakin mengecil di puncak', ['Tumbuhan itu turun ke pantai', 'Tumbuhan itu menjadi kaktus', 'Tiada perubahan langsung'], 'Tumbuhan sejuk perlu naik lebih tinggi, tetapi puncak ada hadnya.'],
 ['Seorang petani mahu menanam teh. Mengapakah Cameron Highlands lebih sesuai daripada Alor Setar?', 'Suhunya lebih rendah dan cerunnya bersaliran baik', ['Tanahnya lebih rata', 'Hujannya tidak turun', 'Tempatnya lebih dekat dengan laut'], 'Teh tumbuh baik di tanah tinggi yang sejuk dan tidak bertakung air.']],
m: [['Hai, saya Snowy! Kenapa tiada kaktus dalam hutan hujan?', '🌵 ; ❓ ; 🌴'], ['Empat faktor: <b>bentuk muka bumi, saliran, tanih, iklim</b>.', '⛰️ ; 💧 ; 🟤 ; ☀️'], ['Semakin tinggi gunung, semakin <b>rendah</b> pokoknya.', '🌳 ; 🌲 ; 🌿']] },

{ id: 'tumbuhan', icon: '🌳', title: 'Tumbuh-tumbuhan Semula Jadi di Malaysia',
n: `
# Jenis hutan utama
|Hutan|Kawasan|Ciri|
|**Hutan hujan tropika (pamah dan bukit)**|Pedalaman|Pokok tinggi, tebal, sentiasa hijau, berlapis-lapis|
|**Hutan paya bakau**|Pantai berlumpur, contohnya Matang, Perak|Akar jangkang dan akar pneumatofor|
|**Hutan paya air tawar dan gambut**|Tanah rendah berair|Akar banir dan akar jangkang|
|**Hutan pantai**|Pantai berpasir|Pokok ru, daun halus|
|**Hutan gunung**|Lebih 1 200 meter|Pokok rendah, berlumut|
# Lapisan hutan hujan tropika
@strata
- **Lapisan renjong**: pokok paling tinggi, melebihi 40 meter
- **Lapisan kanopi (silara)**: seperti payung, menghalang cahaya
- **Lapisan bawah**: pokok muda, palma, herba dan lantai hutan
# Kepentingan
Membekalkan kayu dan ubat, menjadi habitat, mencegah hakisan, menjadi kawasan tadahan, serta menyerap karbon dioksida.
# Kesan kegiatan manusia
**Positif**: penghutanan semula, hutan simpan. **Negatif**: pembalakan haram, pembukaan ladang, perlombongan dan pembinaan jalan.
! Hutan bakau melindungi pantai daripada **ombak besar dan tsunami**.
? Mengapakah lantai hutan hujan tropika gelap?|Lapisan silara yang rapat menghalang kebanyakan cahaya matahari.`,
p: [
 { q: 'Apakah jenis hutan yang <b>{c}</b>?', i: [['tumbuh di pantai berlumpur', 'Hutan paya bakau|hutan bakau|paya bakau'], ['tumbuh di pantai berpasir', 'Hutan pantai'], ['pokoknya rendah dan berlumut', 'Hutan gunung'], ['mempunyai tiga lapisan dan sentiasa hijau', 'Hutan hujan tropika']] },
 { q: 'Apakah lapisan hutan yang <b>{c}</b>?', o: 1, x: ['Lapisan alpin'], i: [['mengandungi pokok melebihi 40 meter', 'Lapisan renjong'], ['menjadi payung yang menghalang cahaya', 'Lapisan kanopi'], ['terdiri daripada herba dan pokok muda', 'Lapisan bawah']] },
 { q: 'Apakah kepentingan hutan yang ditunjukkan oleh <b>{c}</b>?', o: 1, i: [['akar yang mencengkam tanah', 'Mencegah hakisan'], ['tongkat ali dan kacip fatimah', 'Sumber ubat'], ['daun yang menyerap karbon dioksida', 'Mengurangkan pemanasan global'], ['meranti dan cengal', 'Sumber kayu']] } ],
tf: [['Hutan hujan tropika sentiasa hijau.', 1, 'Daunnya tidak gugur serentak.'], ['Pokok bakau tumbuh di puncak gunung.', 0, 'Bakau tumbuh di pantai berlumpur.'], ['Hutan bakau melindungi pantai daripada ombak.', 1, 'Akar dan batangnya memecahkan tenaga ombak.'], ['Lapisan kanopi ialah lapisan paling bawah.', 0, 'Kanopi berada di tengah, di bawah lapisan renjong.'], ['Pembalakan haram menyebabkan hakisan tanih.', 1, 'Tanah terdedah kepada hujan.'], ['Penghutanan semula mengurangkan keluasan hutan.', 0, 'Penghutanan semula menambah pokok.']],
k: [['Selepas tsunami 2004, kampung yang mempunyai hutan bakau kurang rosak. Apakah pengajarannya?', 'Hutan bakau patut dipelihara dan ditanam semula', ['Bakau patut ditebang untuk pemandangan', 'Rumah patut dibina lebih dekat dengan laut', 'Tembok batu tidak berguna'], 'Bakau ialah benteng semula jadi.'],
 ['Hutan ditukar menjadi ladang kelapa sawit. Mengapakah kepelbagaian haiwan merosot walaupun masih ada pokok?', 'Satu jenis pokok tidak menyediakan pelbagai makanan', ['Kelapa sawit tidak mempunyai daun', 'Haiwan takut kepada warna hijau', 'Ladang tidak menerima hujan'], 'Hutan mempunyai banyak spesies, ladang hanya satu.'],
 ['Syarikat balak mahu kekal beroperasi untuk 50 tahun. Apakah amalan yang terbaik?', 'Tebangan terpilih dan menanam semula', ['Menebang semua pokok sekaligus', 'Menebang pokok muda sahaja', 'Membakar hutan selepas menebang'], 'Pokok matang diambil dan hutan diberi masa untuk pulih.']],
m: [['Hai, saya Snowy! Hutan kita sudah berusia kira-kira 130 juta tahun!', '🌳 ; 🦖'], ['Tiga lapisan: <b>renjong, kanopi, bawah</b>. Macam rumah tiga tingkat!', '🏢 ; 🌳 ; 🌿'], ['<b>Bakau</b> ialah wira pantai: akarnya menahan ombak!', '🌊 ; ✋ ; 🌱']] },

{ id: 'hidupanliar', icon: '🐅', title: 'Hidupan Liar di Malaysia',
n: `
Malaysia ialah salah satu daripada **17 negara megadiversiti** di dunia.
# Contoh hidupan liar
|Kumpulan|Contoh|
|Mamalia|**Harimau Malaya**, orang utan, gajah, tapir|
|Burung|**Burung kenyalang**, merbah|
|Reptilia|Penyu, buaya, ular sawa|
|Serangga|Rama-rama Rajah Brooke|
# Kepentingan
- Mengimbangkan **ekosistem** dan rantai makanan
- Menarik pelancong dan penyelidik
- Lambang negara: harimau pada **Jata Negara**
- Warisan untuk generasi akan datang
# Kegiatan yang mengancam
|Kegiatan|Kesan|
|**Pembalakan dan pembukaan ladang**|Habitat musnah|
|**Pemburuan haram**|Spesies terancam|
|**Pembinaan jalan raya**|Haiwan dilanggar, habitat terpisah|
|**Pencemaran**|Penyu tertelan plastik|
# Pemeliharaan dan pemuliharaan
- **Pemeliharaan**: melindungi kawasan supaya kekal asal, contohnya **Taman Negara**.
- **Pemuliharaan**: memulihkan spesies atau kawasan, contohnya **Pusat Pemuliharaan Orang Utan Sepilok** dan pusat penyu.
- **Akta Pemuliharaan Hidupan Liar 2010** dan peranan **PERHILITAN**.
- **Lintasan hidupan liar** di bawah lebuh raya.
! Badak sumbu Sumatera telah **pupus di Malaysia** pada tahun 2019.
? Apakah akan berlaku jika semua harimau pupus?|Bilangan haiwan seperti babi hutan dan rusa bertambah, lalu tumbuhan dan tanaman lebih banyak dimakan.`,
p: [
 { q: 'Namakan haiwan yang <b>{c}</b>.', i: [['menjadi penyokong perisai pada Jata Negara', 'Harimau Malaya|harimau'], ['dipulihkan di Sepilok, Sabah', 'Orang utan'], ['menjadi lambang negeri Sarawak', 'Burung kenyalang|kenyalang'], ['sering tertelan plastik di laut', 'Penyu'], ['pupus di Malaysia pada tahun 2019', 'Badak sumbu Sumatera|badak sumbu']] },
 { q: 'Apakah istilah bagi <b>{c}</b>?', i: [['melindungi kawasan supaya kekal dalam keadaan asal', 'Pemeliharaan'], ['memulihkan spesies atau kawasan yang terjejas', 'Pemuliharaan'], ['tempat tinggal semula jadi haiwan', 'Habitat'], ['keadaan spesies yang tidak wujud lagi', 'Pupus|kepupusan']] },
 { q: 'Apakah ancaman yang ditunjukkan oleh <b>{c}</b>?', o: 1, i: [['tapir yang mati dilanggar kenderaan', 'Pembinaan jalan raya'], ['gading gajah yang dijual', 'Pemburuan haram'], ['penyu yang termakan beg plastik', 'Pencemaran'], ['hutan yang ditukar menjadi ladang', 'Pembukaan ladang']] } ],
tf: [['Malaysia ialah negara megadiversiti.', 1, 'Malaysia mempunyai banyak spesies tumbuhan dan haiwan.'], ['Pemeliharaan dan pemuliharaan membawa maksud yang sama.', 0, 'Pemeliharaan mengekalkan keadaan asal, pemuliharaan memulihkan.'], ['PERHILITAN bertanggungjawab melindungi hidupan liar di Semenanjung.', 1, 'Nama penuhnya Jabatan Perlindungan Hidupan Liar dan Taman Negara.'], ['Lintasan hidupan liar membantu haiwan menyeberang dengan selamat.', 1, 'Lintasan ini menghubungkan habitat yang terpisah.'], ['Harimau Malaya semakin banyak dan tidak terancam.', 0, 'Bilangannya sangat sedikit dan dikategorikan sangat terancam.'], ['Pemburuan haram dibenarkan di Taman Negara.', 0, 'Hidupan liar di situ dilindungi undang-undang.']],
k: [['Gajah kerap masuk ke kebun penduduk kampung. Apakah punca yang paling mungkin?', 'Habitat gajah telah mengecil', ['Gajah suka bermain dengan manusia', 'Gajah tidak makan di hutan', 'Hujan terlalu lebat'], 'Apabila hutan ditebang, gajah mencari makanan di kebun.'],
 ['Kamu melihat orang menjual anak tupai liar dalam talian. Apakah tindakan yang bertanggungjawab?', 'Melaporkan kepada PERHILITAN', ['Membeli untuk menyelamatkannya', 'Berkongsi iklan itu', 'Mengabaikannya'], 'Membeli menggalakkan lagi pemburuan haram.'],
 ['Mengapakah lintasan di bawah lebuh raya dibina di kawasan hutan?', 'Untuk menghubungkan semula habitat haiwan', ['Untuk mengurangkan harga tol', 'Untuk laluan kereta api', 'Untuk menakung air hujan'], 'Haiwan perlu bergerak untuk mencari makanan dan pasangan.']],
m: [['Hai, saya Snowy! Sepupu besar saya ialah <b>Harimau Malaya</b>. Aum!', '🐱 ; 🐯'], ['<b>Pemeliharaan</b>: kekalkan asal. <b>Pemuliharaan</b>: pulihkan semula.', '🛡️ ; 🩹'], ['Jangan beli haiwan liar. <b>Laporkan!</b>', '🚫 ; 📞']] },

{ id: 'sumber', icon: '⛏️', title: 'Sumber Semula Jadi di Malaysia',
n: `
**Sumber semula jadi** ialah bahan daripada alam yang berguna kepada manusia.
|Sumber boleh baharu|Sumber tidak boleh baharu|
|Boleh pulih dalam masa yang singkat jika dijaga|Mengambil masa jutaan tahun untuk terbentuk|
|Hutan, air, tanih, sumber perikanan, tenaga solar|Petroleum, gas asli, bijih timah, bauksit, arang batu|
# Taburan sumber
|Sumber|Kawasan utama|
|**Petroleum dan gas asli**|Luar pantai Terengganu, Sarawak dan Sabah|
|**Bijih timah**|Lembah Kinta di Perak, Lembah Klang|
|**Bauksit**|Kuantan di Pahang, Johor|
|**Bijih besi**|Pahang, Terengganu|
|**Emas**|Raub dan Kuala Lipis di Pahang, Kelantan|
|**Arang batu**|Sarawak|
|**Hutan**|Pahang, Sabah, Sarawak|
# Kepentingan dalam pembangunan ekonomi
- Hasil eksport dan cukai negara
- Bahan mentah untuk kilang
- Peluang pekerjaan
- Pembangunan bandar seperti Kerteh dan Miri
- Sumber tenaga
! Telaga minyak pertama Malaysia digali di **Miri, Sarawak** pada tahun **1910**.
~ Air ialah sumber boleh baharu, tetapi air bersih boleh berkurang jika sungai tercemar.
? Mengapakah negara tidak patut bergantung pada petroleum sahaja?|Petroleum akan habis dan harganya tidak stabil, jadi ekonomi perlu dipelbagaikan.`,
p: [
 { q: 'Apakah jenis sumber bagi <b>{c}</b>?', o: 1, x: ['Sumber manusia', 'Sumber buatan'], i: [['air dan hutan', 'Sumber boleh baharu'], ['petroleum dan bijih timah', 'Sumber tidak boleh baharu']] },
 { q: 'Apakah sumber yang terkenal di <b>{c}</b>?', o: 1, i: [['Lembah Kinta, Perak', 'Bijih timah'], ['luar pantai Terengganu', 'Petroleum'], ['Raub, Pahang', 'Emas'], ['Kuantan, Pahang', 'Bauksit']] },
 { q: 'Apakah kegunaan utama <b>{c}</b>?', o: 1, i: [['bauksit', 'Membuat aluminium'], ['bijih timah', 'Menyadur tin makanan'], ['petroleum', 'Bahan api kenderaan'], ['bijih besi', 'Membuat keluli']] } ],
tf: [['Petroleum ialah sumber tidak boleh baharu.', 1, 'Petroleum terbentuk selama jutaan tahun.'], ['Bauksit diproses menjadi aluminium.', 1, 'Bauksit ialah bijih aluminium.'], ['Telaga minyak pertama Malaysia terletak di Miri.', 1, 'Telaga itu digali pada tahun 1910.'], ['Hutan ialah sumber tidak boleh baharu.', 0, 'Hutan boleh ditanam semula.'], ['Bijih timah banyak terdapat di Lembah Kinta.', 1, 'Ipoh maju kerana perlombongan timah.'], ['Tenaga solar akan habis dalam masa 50 tahun.', 0, 'Tenaga solar ialah sumber boleh baharu.']],
k: [['Perlombongan bauksit yang tidak terkawal berlaku di sebuah daerah. Apakah kesan yang paling jelas kepada penduduk?', 'Debu merah dan sungai yang tercemar', ['Suhu turun mendadak', 'Harga aluminium di rumah menjadi percuma', 'Hujan salji'], 'Tanah merah mencemarkan udara, jalan raya dan air.'],
 ['Harga minyak dunia jatuh separuh. Mengapakah kerajaan Malaysia perlu berhati-hati?', 'Hasil negara daripada petroleum berkurang', ['Malaysia tidak menjual petroleum', 'Rakyat tidak lagi memerlukan petrol', 'Gas asli bertukar menjadi emas'], 'Sebab itu ekonomi perlu dipelbagaikan.'],
 ['Bekas lombong ditinggalkan di sebuah bandar. Apakah penggunaan semula yang paling kreatif dan selamat?', 'Taman rekreasi air dengan pagar dan pengawal', ['Tapak pembuangan bahan kimia', 'Kawasan mandi tanpa pengawal', 'Dibiarkan tanpa papan tanda'], 'Contohnya bekas lombong yang menjadi tempat rekreasi dan pelancongan.']],
m: [['Hai, saya Snowy! Pokok boleh tumbuh lagi. Minyak? <b>Habis, habislah!</b>', '🌳♻️ ; 🛢️❌'], ['<b>Lembah Kinta</b>: bijih timah. <b>Terengganu</b>: petroleum. <b>Raub</b>: emas.', '⛏️ ; 🛢️ ; 🥇'], ['Telaga minyak pertama di <b>Miri</b>, tahun 1910.', '🛢️ ; 1️⃣9️⃣1️⃣0️⃣']] },

{ id: 'ekonomi', icon: '🏭', title: 'Kegiatan Ekonomi di Malaysia',
n: `
# Tiga jenis kegiatan ekonomi
|Jenis|Maksud|Contoh|
|**Primer**|Mengeluarkan bahan mentah daripada alam|Pertanian, perikanan, perlombongan, pembalakan|
|**Sekunder**|Memproses bahan mentah menjadi barang|Perkilangan, pembinaan|
|**Tertier**|Memberi perkhidmatan|Perbankan, pelancongan, pendidikan|
# Taburan kegiatan utama
|Kegiatan|Kawasan|
|Padi|**Dataran Kedah-Perlis (MADA)**, Dataran Kelantan (KADA)|
|Kelapa sawit|Sabah, Sarawak, Johor, Pahang|
|Teh dan sayur|Cameron Highlands|
|Elektronik|Bayan Lepas, Kulim, Lembah Klang|
|Automotif|Tanjung Malim, Shah Alam|
|Perikanan laut|Pantai timur, Perak, Sabah|
|Pelancongan|Langkawi, Melaka, Kota Kinabalu|
# Faktor yang mempengaruhi
Bentuk muka bumi, iklim, bahan mentah, tenaga buruh, modal, pengangkutan, pasaran dan dasar kerajaan.
# Kepentingan
Peluang pekerjaan, pendapatan negara, pembangunan bandar baharu dan pertambahan infrastruktur.
! Buah sawit ➜ kilang ➜ minyak masak ➜ pasar raya. Satu barang melalui ketiga-tiga jenis kegiatan.
? Mengapakah kilang elektronik dibina berhampiran Lapangan Terbang Pulau Pinang?|Barang elektronik ringan, mahal dan perlu dieksport dengan cepat melalui udara.`,
sq: [['perjalanan minyak masak ke rumah', ['Menanam kelapa sawit', 'Menuai buah sawit', 'Memproses di kilang', 'Mengangkut ke kedai', 'Menjual kepada pelanggan']]],
p: [
 { q: 'Apakah jenis kegiatan ekonomi bagi <b>{c}</b>?', o: 1, x: ['Haram'], i: [['nelayan menangkap ikan', 'Primer'], ['kilang membuat sardin dalam tin', 'Sekunder'], ['bank memberi pinjaman', 'Tertier']] },
 { q: 'Apakah kegiatan ekonomi yang terkenal di <b>{c}</b>?', o: 1, i: [['Dataran Kedah-Perlis', 'Penanaman padi'], ['Cameron Highlands', 'Penanaman teh'], ['Bayan Lepas', 'Industri elektronik'], ['Langkawi', 'Pelancongan'], ['Tanjung Malim', 'Industri automotif']] },
 { q: 'Apakah faktor yang ditunjukkan oleh <b>{c}</b>?', o: 1, i: [['padi yang ditanam di tanah pamah berair', 'Bentuk muka bumi'], ['kilang yang dibina dekat pelabuhan', 'Pengangkutan'], ['pengecualian cukai kepada pelabur', 'Dasar kerajaan'], ['getah yang memerlukan hujan dan suhu tinggi', 'Iklim']] } ],
tf: [['Pelancongan ialah kegiatan ekonomi tertier.', 1, 'Pelancongan memberi perkhidmatan.'], ['Perlombongan ialah kegiatan sekunder.', 0, 'Perlombongan ialah kegiatan primer.'], ['Dataran Kedah-Perlis ialah kawasan jelapang padi.', 1, 'Kawasan ini diairi oleh MADA.'], ['Perkilangan memproses bahan mentah.', 1, 'Contohnya getah dijadikan sarung tangan.'], ['Semua kegiatan ekonomi memerlukan tanah tinggi.', 0, 'Keperluan setiap kegiatan berbeza.'], ['Kegiatan ekonomi menyediakan peluang pekerjaan.', 1, 'Taraf hidup penduduk meningkat.']],
k: [['Petani durian mahu mendapat keuntungan lebih tinggi daripada buah yang sama. Apakah cadangan terbaik?', 'Memproses durian menjadi aiskrim dan pes', ['Menjual semua buah kepada orang tengah', 'Mengurangkan bilangan pokok', 'Menyimpan buah sehingga rosak'], 'Pemprosesan menambah nilai dan memanjangkan tempoh simpanan.'],
 ['Wabak menyebabkan pelancong berhenti datang ke sebuah pulau. Apakah pengajarannya?', 'Penduduk perlu mempelbagaikan sumber pendapatan', ['Pulau tidak sesuai untuk manusia', 'Pelancongan perlu diharamkan', 'Harga hotel perlu dinaikkan'], 'Bergantung pada satu kegiatan sangat berisiko.'],
 ['Kilang mahu berpindah dari Lembah Klang ke Kulim. Apakah sebab yang paling munasabah?', 'Harga tanah dan kos buruh lebih rendah', ['Kulim ialah ibu negara', 'Kulim tidak mempunyai jalan raya', 'Kulim menerima salji'], 'Kos yang rendah dan kawasan industri tersusun menarik pelabur.']],
m: [['Hai, saya Snowy! Ikan ➜ sardin ➜ kedai. Yum!', '🐟 ; 🥫 ; 🏪'], ['<b>Primer</b> ambil. <b>Sekunder</b> proses. <b>Tertier</b> khidmat.', '⛏️ ; 🏭 ; 🏦'], ['Beras kita datang dari <b>Dataran Kedah-Perlis</b>.', '🌾 ; 🍚']] },

{ id: 'tumbuhandunia', icon: '🌲', title: 'Tumbuh-tumbuhan dan Hidupan Liar di Dunia',
n: `
# Empat jenis tumbuh-tumbuhan
|Jenis|Kawasan|Ciri tumbuhan|Hidupan liar|
|**Gurun panas**|Sahara, Gurun Arab|Daun berduri, akar panjang, batang menyimpan air|Unta, ular derik|
|**Hutan monsun tropika**|Thailand, Myanmar, India|Meluruhkan daun pada **musim kering**|Gajah, harimau|
|**Hutan daun luruh hawa sederhana**|Eropah Barat, timur Amerika Syarikat|Meluruhkan daun pada **musim luruh**|Rusa, tupai|
|**Hutan konifer (taiga)**|Kanada, Siberia|Berbentuk kon, daun seperti jarum, malar hijau|Beruang, serigala|
# Penyesuaian tumbuhan
- **Kaktus**: duri mengurangkan kehilangan air.
- **Konifer**: bentuk kon menggelongsorkan salji, dan daun jarum menjimatkan air.
- **Pokok jati**: meluruhkan daun untuk menjimatkan air semasa kemarau.
# Kepentingan
|Hutan|Kegunaan|
|Konifer|Kayu lembut untuk kertas dan pulpa|
|Monsun|Kayu jati untuk perabot|
|Daun luruh|Kayu oak dan pelancongan musim luruh|
|Gurun|Kurma, ubat dan pelancongan|
~ Hutan monsun meluruhkan daun kerana **kering**. Hutan daun luruh hawa sederhana meluruhkan daun kerana **sejuk**.
? Mengapakah kertas banyak dihasilkan di Kanada dan Finland?|Hutan konifernya luas dan kayu lembutnya sesuai untuk pulpa.`,
p: [
 { q: 'Apakah jenis tumbuhan yang <b>{c}</b>?', i: [['berbentuk kon dan berdaun jarum', 'Hutan konifer|konifer|taiga'], ['meluruhkan daun pada musim kering', 'Hutan monsun tropika|hutan monsun|monsun'], ['berduri dan menyimpan air dalam batang', 'Tumbuhan gurun|gurun|kaktus'], ['meluruhkan daun pada musim luruh', 'Hutan daun luruh hawa sederhana|hutan daun luruh|daun luruh']] },
 { q: 'Apakah kegunaan utama <b>{c}</b>?', o: 1, i: [['kayu lembut konifer', 'Membuat kertas'], ['kayu jati', 'Membuat perabot'], ['pokok kurma', 'Sumber makanan'], ['warna daun musim luruh', 'Tarikan pelancong']] },
 { q: 'Di manakah <b>{c}</b> terdapat dengan luas?', o: 1, i: [['hutan konifer', 'Kanada dan Siberia'], ['tumbuhan gurun panas', 'Sahara'], ['hutan monsun tropika', 'Thailand dan Myanmar'], ['hutan daun luruh hawa sederhana', 'Eropah Barat']] } ],
tf: [['Daun jarum konifer menjimatkan air.', 1, 'Permukaan daunnya kecil.'], ['Pokok jati berasal dari hutan konifer.', 0, 'Pokok jati tumbuh di hutan monsun tropika.'], ['Kaktus menyimpan air dalam batangnya.', 1, 'Air itu digunakan semasa tiada hujan.'], ['Hutan daun luruh terletak di Khatulistiwa.', 0, 'Hutan ini terletak di kawasan hawa sederhana.'], ['Bentuk kon membantu salji menggelongsor.', 1, 'Dahan tidak patah akibat beban salji.'], ['Unta sesuai hidup di taiga.', 0, 'Unta menyesuaikan diri dengan gurun.']],
k: [['Seorang pelancong mahu melihat daun bertukar menjadi merah dan jingga. Ke manakah dan bilakah pelancong itu patut pergi?', 'Eropah Barat pada bulan Oktober', ['Malaysia pada bulan Oktober', 'Gurun Sahara pada bulan Oktober', 'Eropah Barat pada bulan Mei'], 'Musim luruh di hemisfera utara berlaku sekitar September hingga November.'],
 ['Jika hutan taiga ditebang secara besar-besaran, apakah kesan globalnya?', 'Lebih banyak karbon berada di atmosfera', ['Gurun akan bertukar menjadi laut', 'Bumi berputar lebih laju', 'Kertas menjadi lebih banyak selama-lamanya'], 'Taiga ialah penyimpan karbon yang sangat besar.'],
 ['Pokok ciptaan baharu perlu hidup di kawasan yang sangat kering. Ciri manakah yang perlu ada?', 'Akar panjang dan daun kecil', ['Daun lebar dan nipis', 'Akar pendek dan daun banyak', 'Batang nipis tanpa kulit'], 'Akar panjang mencari air dan daun kecil mengurangkan kehilangan air.']],
m: [['Hai, saya Snowy! Ada pokok bentuk aiskrim kon. Namanya <b>konifer</b>!', '🍦 ; 🌲'], ['<b>Kaktus</b> menyimpan air. Duri itu sebenarnya daunnya!', '🌵 ; 💧'], ['Kertas buku kamu datang daripada kayu lembut <b>konifer</b>.', '🌲 ; 📄']] },

{ id: 'sumberdunia', icon: '🌐', title: 'Sumber Dunia dan Kerjasama Ekonomi',
n: `
# Taburan sumber utama dunia
|Sumber|Negara pengeluar utama|
|**Petroleum**|Amerika Syarikat, Arab Saudi, Rusia|
|**Gas asli**|Amerika Syarikat, Rusia, Qatar|
|**Arang batu**|China, India, Indonesia|
|**Bijih besi**|Australia, Brazil|
|**Emas**|China, Australia, Rusia|
|**Balak**|Kanada, Brazil, Rusia|
# Krisis sumber
- **Kehabisan sumber** kerana permintaan melebihi bekalan
- **Kenaikan harga** apabila berlaku perang atau bencana
- **Perebutan** kawasan yang kaya dengan sumber
- **Pencemaran** semasa penerokaan
# Kerjasama ekonomi antarabangsa
|Pertubuhan|Peranan|
|**ASEAN**|Kerjasama negara Asia Tenggara|
|**OPEC**|Menyelaras pengeluaran petroleum|
|**APEC**|Perdagangan di Asia Pasifik|
|**WTO**|Peraturan perdagangan dunia|
|**EU**|Kesatuan negara Eropah|
|**D-8**|Kerjasama negara Islam membangun|
# Kepentingan kerjasama
Meluaskan pasaran, menggalakkan pelaburan, bertukar teknologi dan menstabilkan harga.
! ASEAN ditubuhkan pada **8 Ogos 1967** di Bangkok. **Timor-Leste** menjadi anggota pada tahun **2025**.
? Bagaimanakah ASEAN membantu petani Malaysia?|Tarif yang rendah memudahkan hasil Malaysia dijual ke negara jiran.`,
p: [
 { q: 'Apakah pertubuhan yang <b>{c}</b>?', i: [['menggabungkan negara Asia Tenggara', 'ASEAN'], ['menyelaras pengeluaran petroleum', 'OPEC'], ['menggalakkan perdagangan di Asia Pasifik', 'APEC'], ['menetapkan peraturan perdagangan dunia', 'WTO'], ['menggabungkan negara Eropah', 'EU|kesatuan eropah']] },
 { q: 'Apakah sumber utama yang dikeluarkan oleh <b>{c}</b>?', o: 1, i: [['Arab Saudi', 'Petroleum'], ['Australia dan Brazil', 'Bijih besi'], ['Qatar', 'Gas asli'], ['China dan India, untuk stesen jana kuasa', 'Arang batu']] },
 { q: 'Apakah kepentingan kerjasama ekonomi yang ditunjukkan oleh <b>{c}</b>?', o: 1, i: [['syarikat asing membina kilang di Malaysia', 'Menggalakkan pelaburan'], ['barang Malaysia dijual di lebih banyak negara', 'Meluaskan pasaran'], ['jurutera Jepun melatih pekerja tempatan', 'Bertukar teknologi'], ['negara pengeluar mengawal jumlah minyak', 'Menstabilkan harga']] } ],
tf: [['ASEAN ditubuhkan pada tahun 1967.', 1, 'Deklarasi Bangkok ditandatangani pada 8 Ogos 1967.'], ['OPEC ialah pertubuhan negara pengeluar getah.', 0, 'OPEC untuk negara pengeksport petroleum.'], ['Perang boleh menyebabkan harga minyak meningkat.', 1, 'Bekalan terganggu sedangkan permintaan tinggi.'], ['Australia ialah pengeluar utama bijih besi.', 1, 'Banyak dieksport ke China.'], ['Kerjasama ekonomi mengecilkan pasaran.', 0, 'Kerjasama meluaskan pasaran.'], ['Sumber dunia tertabur sama rata.', 0, 'Sesetengah negara mempunyai lebih banyak sumber daripada yang lain.']],
k: [['Negara X kaya dengan minyak tetapi kekurangan makanan. Negara Y sebaliknya. Apakah tindakan terbaik?', 'Berdagang antara satu sama lain', ['Berperang untuk mendapatkan sumber', 'Menutup sempadan', 'Menghentikan pengeluaran'], 'Perdagangan membolehkan kedua-dua negara mendapat keperluan masing-masing.'],
 ['Mengapakah negara pengguna minyak mula melabur dalam tenaga boleh baharu?', 'Untuk mengurangkan kebergantungan pada import', ['Kerana minyak sudah percuma', 'Kerana minyak tidak boleh dibakar', 'Untuk menambah pencemaran'], 'Harga minyak tidak stabil dan bekalannya terhad.'],
 ['Sebuah negara ASEAN mengenakan cukai tinggi terhadap beras negara jiran. Apakah kesan yang mungkin berlaku?', 'Harga beras naik dan hubungan dagang terjejas', ['Beras menjadi lebih murah', 'Perdagangan meningkat', 'Petani jiran mendapat lebih untung'], 'Tarif menaikkan harga dan mengurangkan perdagangan.']],
m: [['Hai, saya Snowy! Kalau kawan ada nasi dan saya ada ikan, kita <b>kongsi</b>!', '🍚 ; 🤝 ; 🐟'], ['<b>ASEAN</b>: Asia Tenggara. <b>OPEC</b>: petroleum. <b>WTO</b>: perdagangan dunia.', '🌏 ; 🛢️ ; 🌐'], ['Sumber dunia tidak sama rata. Sebab itu negara <b>berdagang</b>.', '⚖️ ; 🚢']] },

{ id: 'hutan', icon: '🪵', title: 'Pengurusan Sumber Hutan',
n: `
**Sumber hutan** termasuk kayu balak dan hasil bukan kayu seperti **rotan, buluh, damar, gaharu, madu** dan **herba**.
# Kepentingan pengurusan hutan
- Mengekalkan bekalan kayu untuk masa hadapan
- Melindungi kepelbagaian biologi
- Mengelakkan hakisan, banjir dan pemanasan global
- Mengekalkan kawasan tadahan air
# Pemeliharaan dan pemuliharaan
|Usaha|Penerangan|
|**Hutan simpan kekal**|Kawasan hutan yang dikekalkan dan diurus|
|**Taman negara**|Tiada pembalakan dibenarkan|
|**Tebangan memilih**|Hanya pokok yang cukup besar ditebang|
|**Penghutanan semula**|Menanam pokok di kawasan yang telah ditebang|
|**Perladangan hutan**|Menanam pokok cepat matang seperti akasia|
|**Pensijilan kayu**|Mengesahkan kayu dari hutan yang diurus dengan baik|
# Peranan agensi
|Agensi|Peranan|
|**Jabatan Perhutanan**|Mengurus hutan simpan dan lesen|
|**FRIM**|Menyelidik hutan di Kepong|
|**MTIB**|Memajukan industri kayu|
|**PERHILITAN**|Melindungi hidupan liar dan taman negara|
|**NGO seperti WWF-Malaysia dan MNS**|Kempen dan pendidikan|
! **Taman Negara** di Pahang, Kelantan dan Terengganu ialah taman negara terbesar di Semenanjung.
? Mengapakah pokok muda tidak ditebang dalam tebangan memilih?|Pokok muda akan membesar dan menghasilkan benih, jadi hutan dapat pulih.`,
p: [
 { q: 'Apakah usaha pemuliharaan yang <b>{c}</b>?', i: [['menebang pokok yang cukup besar sahaja', 'Tebangan memilih|tebangan terpilih'], ['menanam pokok di kawasan yang telah ditebang', 'Penghutanan semula'], ['menanam pokok cepat matang untuk kayu', 'Perladangan hutan'], ['mengesahkan kayu dari hutan yang diurus dengan baik', 'Pensijilan kayu']] },
 { q: 'Apakah agensi yang <b>{c}</b>?', i: [['menyelidik hutan di Kepong', 'FRIM'], ['mengurus hutan simpan dan lesen pembalakan', 'Jabatan Perhutanan|jabatan perhutanan semenanjung malaysia'], ['memajukan industri kayu', 'MTIB'], ['melindungi hidupan liar', 'PERHILITAN']] },
 { q: 'Apakah hasil hutan yang <b>{c}</b>?', o: 1, i: [['digunakan untuk membuat kerusi anyaman', 'Rotan'], ['wangi dan mahal harganya', 'Gaharu'], ['dihasilkan oleh lebah', 'Madu'], ['keluar daripada batang pokok sebagai getah keras', 'Damar']] } ],
tf: [['Rotan ialah hasil hutan bukan kayu.', 1, 'Rotan dijadikan perabot dan bakul.'], ['Pembalakan dibenarkan di dalam Taman Negara.', 0, 'Taman Negara dilindungi sepenuhnya.'], ['FRIM menjalankan penyelidikan hutan.', 1, 'Ibu pejabatnya di Kepong, Selangor.'], ['Tebangan memilih bermaksud menebang semua pokok.', 0, 'Hanya pokok yang memenuhi ukuran ditebang.'], ['Hutan membantu mengekalkan bekalan air.', 1, 'Hutan ialah kawasan tadahan.'], ['NGO tidak mempunyai peranan dalam pemuliharaan.', 0, 'NGO menjalankan kempen dan pendidikan.']],
k: [['Penduduk kampung bergantung pada hutan simpan untuk pendapatan. Apakah cara yang tidak merosakkan hutan?', 'Menjadi pemandu ekopelancongan', ['Menebang pokok pada waktu malam', 'Membakar hutan untuk berkebun', 'Menjual haiwan liar'], 'Ekopelancongan memberi pendapatan apabila hutan kekal terpelihara.'],
 ['Kedai menjual dua meja. Satu murah tanpa label, satu lagi mempunyai sijil kayu lestari. Mengapakah pilihan pembeli penting?', 'Permintaan pembeli menggalakkan pengurusan hutan yang baik', ['Meja bersijil tidak menggunakan kayu', 'Label menjadikan meja kalis api', 'Meja murah sentiasa lebih kuat'], 'Pengilang akan mengikut kehendak pembeli.'],
 ['Kerajaan negeri memperoleh hasil besar daripada pembalakan. Apakah insentif yang boleh mengurangkan penebangan?', 'Bayaran kepada negeri yang mengekalkan hutan', ['Lesen balak percuma', 'Cukai yang lebih rendah untuk balak', 'Denda kepada negeri yang menanam pokok'], 'Bantuan ekologi menggantikan hasil yang hilang.']],
m: [['Hai, saya Snowy! Hutan beri kita <b>kayu, rotan, madu</b> dan udara segar!', '🪵 ; 🍯 ; 💨'], ['Tebang satu, <b>tanam semula</b>!', '🪓 ; ➡️ ; 🌱🌱'], ['<b>FRIM</b> menyelidik. <b>Jabatan Perhutanan</b> mengurus.', '🔬 ; 🌳']] },

{ id: 'kitarsemula', icon: '🔄', title: 'Kitar Semula',
n: `
# Elemen 3R
|Elemen|Maksud|Contoh|
|**Kurangkan** (reduce)|Mengurangkan penggunaan|Bawa beg sendiri|
|**Guna semula** (reuse)|Menggunakan barang sekali lagi|Botol kaca dijadikan pasu|
|**Kitar semula** (recycle)|Memproses barang lama menjadi barang baharu|Kertas lama dijadikan kertas baharu|
@tigar
# Kepentingan
- Menjimatkan sumber dan tenaga
- Mengurangkan sampah di tapak pelupusan
- Mengurangkan pencemaran
- Menambah pendapatan
# Amalan di Malaysia
Tong tiga warna, **pengasingan sisa di punca**, pusat kitar semula, program sekolah, mesin tukar botol dan Hari Kitar Semula Kebangsaan pada **11 November**.
# Amalan di negara lain
|Negara|Amalan|
|**Jepun**|Sisa diasingkan kepada banyak kategori, dengan jadual kutipan|
|**Jerman**|Sistem deposit botol: pulangkan botol, dapat wang|
|**Sweden**|Sisa dibakar untuk menjana haba dan elektrik|
|**Korea Selatan**|Bayaran mengikut berat sisa makanan|
! Urutan terbaik: **kurangkan** dahulu, kemudian guna semula, akhirnya kitar semula.
~ Kertas berminyak dan bekas makanan kotor sukar dikitar semula. Bilas dahulu.
? Mengapakah "kurangkan" lebih baik daripada "kitar semula"?|Kitar semula masih menggunakan tenaga dan air, sedangkan barang yang tidak dibuat tidak menggunakan apa-apa.`,
sq: [['kitar semula kertas', ['Asingkan kertas lama', 'Hantar ke pusat kitar semula', 'Hancurkan menjadi pulpa', 'Tekan dan keringkan', 'Jadi kertas baharu']]],
p: [
 { q: 'Apakah elemen 3R bagi <b>{c}</b>?', o: 1, x: ['Buang'], i: [['membawa beg sendiri ke kedai', 'Kurangkan'], ['menjadikan botol sebagai pasu', 'Guna semula'], ['memproses tin lama menjadi tin baharu', 'Kitar semula']] },
 { q: 'Namakan negara yang <b>{c}</b>.', i: [['mengamalkan sistem deposit botol', 'Jerman'], ['mengasingkan sisa kepada banyak kategori dengan jadual kutipan', 'Jepun'], ['menukar sisa kepada haba dan elektrik', 'Sweden'], ['mengenakan bayaran mengikut berat sisa makanan', 'Korea Selatan|korea']] } ],
tf: [['Mengurangkan penggunaan ialah langkah terbaik dalam 3R.', 1, 'Tiada sisa terhasil dari awal.'], ['Kitar semula tidak menggunakan tenaga.', 0, 'Kilang masih memerlukan tenaga, tetapi lebih sedikit.'], ['Kertas berminyak mudah dikitar semula.', 0, 'Minyak merosakkan pulpa kertas.'], ['Kitar semula memanjangkan hayat tapak pelupusan.', 1, 'Kurang sampah dihantar ke situ.'], ['Hari Kitar Semula Kebangsaan disambut pada 11 November.', 1, 'Tarikhnya 11/11.'], ['Botol kaca hanya boleh digunakan sekali.', 0, 'Kaca boleh dikitar semula berulang kali.']],
k: [['Kadar kitar semula di taman kamu rendah walaupun ada tong tiga warna. Apakah cadangan yang paling berkesan?', 'Memberi ganjaran bagi sisa yang diasingkan', ['Mengalihkan semua tong', 'Mengecat tong dengan satu warna', 'Mengurangkan kutipan sisa'], 'Ganjaran seperti deposit botol di Jerman menggalakkan penyertaan.'],
 ['Kelas kamu mahu membuat jualan tanpa sisa. Apakah pilihan terbaik?', 'Meminta pembeli membawa bekas sendiri', ['Menggunakan polistirena', 'Memberi beg plastik percuma', 'Menggunakan straw plastik'], 'Tiada bekas pakai buang dihasilkan.'],
 ['Apakah kelebihan utama mengitar semula aluminium?', 'Tenaga yang digunakan jauh lebih sedikit', ['Aluminium menjadi emas', 'Bauksit bertambah di dalam tanah', 'Tin menjadi lebih berat'], 'Kira-kira 95% tenaga dapat dijimatkan berbanding dengan membuatnya daripada bauksit.']],
m: [['Hai, saya Snowy! Kotak kosong? Jangan buang, itu <b>istana saya</b>!', '📦 ; 🐱 ; 👑'], ['<b>3R</b>: kurangkan, guna semula, kitar semula.', '⬇️ ; 🔁 ; ♻️'], ['Di <b>Jerman</b>, pulangkan botol dan dapat duit!', '🍾 ; ➡️ ; 💶']] },

{ id: 'kerjalapangan3', icon: '📋', title: 'Panduan Kerja Lapangan',
n: `
**Kerja lapangan** ialah kajian di tempat sebenar untuk mengumpul maklumat geografi.
# Lima langkah
- **Pilih tajuk atau isu**, contohnya "Pencemaran sungai di Taman Maju".
- **Tentukan objektif**: apa yang mahu diketahui.
- **Pilih kaedah**: cara mengumpul data.
- **Rekod, kumpul dan analisis data**.
- **Rumus dan tulis laporan**.
# Kaedah mengumpul data
|Kaedah|Contoh|
|**Pemerhatian**|Melihat dan mengambil gambar keadaan sungai|
|**Temu bual**|Bertanya kepada penduduk|
|**Soal selidik**|Borang kepada 30 orang responden|
|**Rujukan**|Buku, laman web dan pejabat kerajaan|
# Data primer dan sekunder
**Data primer** dikumpul sendiri di lapangan. **Data sekunder** diambil daripada sumber yang sedia ada.
# Isi laporan
Muka hadapan, penghargaan, kandungan, objektif, kawasan kajian, kaedah, dapatan kajian, rumusan, rujukan dan lampiran.
! Keselamatan: dapatkan kebenaran, pergi berkumpulan dan bersama orang dewasa.
~ Jangan reka data. Jika responden tidak menjawab, tulis dengan jujur.
? Mengapakah lebih daripada satu kaedah digunakan?|Maklumat dapat dibandingkan dan disahkan, jadi rumusan lebih dipercayai.`,
sq: [['menjalankan kerja lapangan', ['Pilih tajuk', 'Tentukan objektif', 'Tentukan kaedah', 'Kumpul dan analisis data', 'Rumus dan tulis laporan']]],
p: [
 { q: 'Apakah kaedah kerja lapangan yang melibatkan <b>{c}</b>?', i: [['bertanya secara langsung kepada penduduk', 'Temu bual|temu ramah'], ['melihat dan mengambil gambar di tempat kajian', 'Pemerhatian'], ['mengedarkan borang kepada ramai responden', 'Soal selidik'], ['membaca buku dan laman web', 'Rujukan']] },
 { q: 'Apakah istilah bagi <b>{c}</b>?', i: [['data yang dikumpul sendiri di lapangan', 'Data primer'], ['data yang diambil daripada sumber sedia ada', 'Data sekunder'], ['orang yang menjawab soal selidik', 'Responden'], ['pernyataan tentang apa yang mahu diketahui', 'Objektif']] } ],
tf: [['Objektif ditentukan sebelum data dikumpul.', 1, 'Objektif menentukan data yang diperlukan.'], ['Data daripada buku ialah data primer.', 0, 'Data itu data sekunder.'], ['Data boleh direka jika responden tidak mencukupi.', 0, 'Data mesti benar dan jujur.'], ['Gambar boleh dimasukkan dalam laporan.', 1, 'Gambar menyokong dapatan kajian.'], ['Kerja lapangan patut dijalankan secara berseorangan di tempat bahaya.', 0, 'Pergi berkumpulan bersama orang dewasa.'], ['Rumusan dibuat berdasarkan dapatan kajian.', 1, 'Rumusan menjawab objektif.']],
k: [['Objektif kajian ialah "mengenal pasti punca kesesakan di hadapan sekolah". Kaedah manakah yang paling sesuai?', 'Mengira kenderaan pada waktu pagi dan menemu bual ibu bapa', ['Membaca sejarah sekolah', 'Mengukur suhu padang', 'Mengira bilangan buku di perpustakaan'], 'Kaedah mesti menjawab objektif.'],
 ['Kumpulan kamu menemu bual tiga orang sahaja daripada 2 000 penduduk. Apakah kelemahannya?', 'Pendapat mereka mungkin tidak mewakili semua', ['Data menjadi terlalu banyak', 'Data itu data sekunder', 'Objektif berubah'], 'Sampel yang kecil kurang dipercayai.'],
 ['Dapatan kajian menunjukkan sungai tercemar oleh sampah pasar. Apakah cadangan terbaik dalam laporan?', 'Menyediakan tong dan perangkap sampah di pasar', ['Menutup sungai', 'Memindahkan penduduk', 'Mengecat jambatan'], 'Cadangan mesti menyelesaikan punca yang ditemui.']],
m: [['Hai, saya Snowy! Hari ini kita jadi <b>penyiasat geografi</b>!', '🕵️ ; 🗺️'], ['Pilih tajuk ➜ objektif ➜ kaedah ➜ data ➜ laporan.', '=1 ➜ 2 ➜ 3 ➜ 4 ➜ 5'], ['Data sendiri = <b>primer</b>. Data orang lain = <b>sekunder</b>.', '✍️ ; 📚']] },
];
