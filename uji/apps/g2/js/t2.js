/* Kandungan Tingkatan 2 (KSSM Geografi). Nota dan soalan ditulis sendiri. Format: lihat js/t1.js. */
window.GG[2] = [
{ id: 'skala', icon: '📏', title: 'Skala dan Jarak',
n: `
**Skala** ialah nisbah antara jarak di atas peta dengan jarak sebenar di permukaan Bumi.
@skala
# Tiga jenis skala
|Jenis|Contoh|
|**Skala penyata**|1 sentimeter mewakili 1 kilometer|
|**Skala lurus**|Garisan yang dibahagi kepada beberapa bahagian yang sama|
|**Pecahan wakilan**|1 : 50 000|
# Menukar pecahan wakilan
1 km = 100 000 cm. Skala 1 : 50 000 bermaksud 1 cm di peta mewakili 50 000 cm, iaitu **0.5 km**.
# Mengukur jarak
- **Jarak mutlak**: jarak sebenar dalam ukuran seperti kilometer. Boleh jadi **jarak lurus** atau **jarak melengkung**.
- **Jarak relatif**: jarak yang dinyatakan melalui **masa, kos atau usaha**, contohnya "10 minit berjalan".
Untuk jarak lurus, guna pembaris. Untuk jarak melengkung, guna **benang** atau **jalur kertas** mengikut selekoh, kemudian ukur pada pembaris.
! Jarak sebenar = jarak di peta × nilai skala
~ Jangan lupa tukar cm kepada km. Bahagikan dengan 100 000.
? Dua laluan sama panjang. Mengapakah satu laluan mengambil masa lebih lama?|Jarak mutlak sama tetapi jarak relatif berbeza, mungkin kerana kesesakan atau jalan berbukit.`,
sq: [['mengukur jarak melengkung', ['Tandakan titik mula dan akhir', 'Letakkan benang mengikut selekoh', 'Tandakan hujung benang', 'Luruskan benang pada pembaris', 'Darabkan dengan skala']]],
p: [
 { q: 'Pada peta berskala 1 : 50 000, berapakah jarak sebenar bagi <b>{c}</b>?', o: 1, i: [['4 cm', '2 km', '4 × 0.5 km = 2 km.'], ['7 cm', '3.5 km', '7 × 0.5 km = 3.5 km.'], ['10 cm', '5 km', '10 × 0.5 km = 5 km.'], ['3 cm', '1.5 km', '3 × 0.5 km = 1.5 km.'], ['16 cm', '8 km', '16 × 0.5 km = 8 km.']] },
 { q: 'Apakah jenis skala yang ditunjukkan oleh <b>{c}</b>?', o: 1, x: ['Skala relatif'], i: [['1 : 25 000', 'Pecahan wakilan'], ['1 sentimeter mewakili 2 kilometer', 'Skala penyata'], ['garisan yang dibahagi kepada bahagian yang sama', 'Skala lurus']] },
 { q: 'Apakah jenis jarak bagi <b>{c}</b>?', o: 1, x: ['Jarak tegak'], i: [['"15 minit memandu"', 'Jarak relatif'], ['laluan sungai yang berliku', 'Jarak melengkung'], ['garisan terus antara dua masjid', 'Jarak lurus']] } ],
tf: [['Skala 1 : 50 000 bermaksud 1 cm mewakili 0.5 km.', 1, '50 000 cm ÷ 100 000 = 0.5 km.'], ['Jarak relatif diukur dengan pembaris.', 0, 'Jarak relatif dinyatakan melalui masa, kos atau usaha.'], ['Benang sesuai untuk mengukur jalan yang berliku.', 1, 'Benang boleh mengikut selekoh.'], ['1 km bersamaan 10 000 cm.', 0, '1 km = 100 000 cm.'], ['Skala 1 : 25 000 menunjukkan lebih banyak butiran daripada 1 : 100 000.', 1, 'Setiap sentimeter mewakili kawasan yang lebih kecil.'], ['Jarak mutlak berubah apabila jalan sesak.', 0, 'Yang berubah ialah jarak relatif.']],
k: [['Jarak dua bandar ialah 6 cm pada peta 1 : 100 000. Kereta bergerak 60 km sejam. Berapakah masa perjalanan?', '6 minit', ['1 minit', '60 minit', '10 minit'], 'Jarak sebenar 6 km. 6 ÷ 60 jam = 0.1 jam = 6 minit.'],
 ['Kamu mahu merancang laluan berjalan kaki di dalam bandar. Peta manakah yang paling sesuai?', 'Peta 1 : 10 000', ['Peta 1 : 500 000', 'Peta 1 : 1 000 000', 'Peta 1 : 5 000 000'], 'Skala yang lebih besar menunjukkan jalan kecil dengan jelas.'],
 ['Sebuah lebuh raya baharu memendekkan perjalanan daripada dua jam kepada satu jam. Apakah yang telah berkurang?', 'Jarak relatif', ['Skala peta', 'Keluasan bandar', 'Latitud bandar'], 'Jarak relatif diukur dengan masa.']],
m: [['Hai, saya Snowy! Peta mengecilkan dunia supaya muat dalam beg sekolah!', '🌍 ; 🤏 ; 🎒'], ['Skala <b>1 : 50 000</b>: 1 cm di peta ialah <b>0.5 km</b> di tempat sebenar.', '=1 cm ➜ 0.5 km'], ['Jalan berliku? Guna <b>benang</b>!', '〰️ ; 🧵 ; 📏']] },

{ id: 'topografi', icon: '🗺️', title: 'Peta Topografi',
n: `
**Peta topografi** menunjukkan pandang darat **fizikal** dan **budaya** sesuatu kawasan dengan terperinci menggunakan simbol dan warna.
# Rujukan grid
@grid6
- Garisan **timuran** ialah garisan menegak. Nilainya bertambah ke timur.
- Garisan **utaraan** ialah garisan melintang. Nilainya bertambah ke utara.
- **Rujukan grid empat angka** menunjukkan satu petak grid.
- **Rujukan grid enam angka** menunjukkan satu titik yang lebih tepat.
! Baca **timuran dahulu**, kemudian utaraan.
# Kontur
@kontur
**Garisan kontur** menyambungkan tempat yang **sama tinggi** dari aras laut.
|Jarak kontur|Maksud|
|Rapat|**Cerun curam**|
|Jauh|**Cerun landai**|
|Bulatan kecil di tengah|Puncak bukit|
|Tiada kontur|Tanah pamah|
# Simbol dan warna
Biru untuk saliran, hijau untuk tumbuh-tumbuhan, perang untuk kontur, merah untuk jalan utama dan hitam untuk bangunan atau landasan kereta api.
# Mentafsir peta
Daripada peta, kita boleh meramal **kegiatan ekonomi**, **pola petempatan** dan **jenis pengangkutan**. Contohnya, simbol sawah menunjukkan penanaman padi.
~ Garisan kontur tidak bersilang kerana satu tempat tidak mungkin mempunyai dua ketinggian.
? Pada peta terdapat kilang, jalan utama dan landasan kereta api. Apakah tafsiran kamu?|Kawasan itu kawasan perindustrian yang mempunyai jaringan pengangkutan yang baik.`,
sq: [['membaca rujukan grid enam angka', ['Cari petak yang mengandungi titik', 'Baca garisan timuran di kiri', 'Bahagikan petak kepada sepuluh', 'Baca garisan utaraan di bawah', 'Tulis timuran diikuti utaraan']]],
p: [
 { q: 'Apakah warna pada peta topografi untuk <b>{c}</b>?', o: 1, i: [['sungai dan tasik', 'Biru'], ['hutan dan ladang', 'Hijau'], ['garisan kontur', 'Perang'], ['jalan utama', 'Merah']] },
 { q: 'Apakah maksud <b>{c}</b> pada peta topografi?', o: 1, i: [['kontur yang rapat', 'Cerun curam'], ['kontur yang jauh antara satu sama lain', 'Cerun landai'], ['kawasan tanpa kontur', 'Tanah pamah'], ['bulatan kontur paling kecil di tengah', 'Puncak bukit']] },
 { q: 'Apakah istilah bagi <b>{c}</b>?', x: ['Bearing sudutan'], i: [['garisan menegak pada grid peta', 'Timuran|garisan timuran'], ['garisan melintang pada grid peta', 'Utaraan|garisan utaraan'], ['garisan yang menyambungkan tempat sama tinggi', 'Kontur|garisan kontur']] } ],
tf: [['Rujukan grid enam angka lebih tepat daripada empat angka.', 1, 'Enam angka menunjukkan satu titik dalam petak.'], ['Utaraan dibaca sebelum timuran.', 0, 'Timuran dibaca dahulu.'], ['Kontur yang rapat menunjukkan cerun curam.', 1, 'Ketinggian berubah dengan cepat dalam jarak yang pendek.'], ['Simbol biru mewakili jalan raya.', 0, 'Biru mewakili saliran.'], ['Peta topografi menunjukkan pandang darat fizikal sahaja.', 0, 'Peta ini juga menunjukkan pandang darat budaya.'], ['Kegiatan ekonomi boleh diramal daripada simbol peta.', 1, 'Contohnya simbol getah menunjukkan penanaman getah.']],
k: [['Dua laluan mendaki tersedia. Laluan A melintasi kontur yang rapat. Laluan B melintasi kontur yang jauh. Yang manakah sesuai untuk warga emas?', 'Laluan B kerana cerunnya landai', ['Laluan A kerana cerunnya landai', 'Laluan A kerana lebih pendek', 'Laluan B kerana lebih curam'], 'Kontur yang jauh menunjukkan cerun yang landai.'],
 ['Pasukan penyelamat menerima rujukan grid empat angka bagi mangsa di hutan. Apakah masalahnya?', 'Kawasan carian ialah seluruh satu petak', ['Rujukan itu tidak menunjukkan negeri', 'Rujukan itu hanya untuk laut', 'Rujukan itu berubah mengikut masa'], 'Empat angka hanya menunjukkan petak. Enam angka memberi titik yang lebih tepat.'],
 ['Peta menunjukkan paya bakau, jeti dan rumah berjajar di pantai. Apakah kegiatan ekonomi utama yang paling mungkin?', 'Perikanan', ['Penanaman teh', 'Perlombongan timah', 'Penternakan lembu tenusu'], 'Jeti dan rumah di tepi pantai menunjukkan kampung nelayan.']],
m: [['Hai, saya Snowy! Peta topografi macam komik: penuh dengan simbol!', '🗺️ ; 🔣'], ['Kontur <b>rapat</b> = curam. Kontur <b>jauh</b> = landai.', '🧗 ; 🚶'], ['Rujukan grid: baca <b>timuran dahulu</b>, kemudian utaraan. Ke kanan, barulah ke atas!', '➡️ ; ⬆️']] },

{ id: 'gerakanbumi', icon: '🌗', title: 'Pergerakan Bumi, Cuaca dan Iklim',
n: `
Bumi melakukan dua pergerakan pada masa yang sama.
|Pergerakan|Maksud|Tempoh|
|**Putaran**|Bumi berputar pada paksinya dari barat ke timur|Kira-kira **24 jam**|
|**Peredaran**|Bumi beredar mengelilingi Matahari|**365¼ hari**|
# Kesan putaran Bumi
- Kejadian **siang dan malam**
- Matahari kelihatan terbit di timur
- Tiupan angin terpesong (**kesan Coriolis**)
- Kejadian bayu laut dan bayu darat
# Kesan peredaran Bumi
@orbit
Paksi Bumi condong **23½°**. Semasa Bumi beredar, bahagian yang condong ke arah Matahari berubah. Maka terjadi **empat musim** di kawasan hawa sederhana dan **panjang siang** yang berbeza.
|Tarikh|Matahari tegak di|Nama|
|21 Mac|Khatulistiwa|Ekuinoks musim bunga|
|21 Jun|Garisan Sartan|Solstis musim panas|
|23 September|Khatulistiwa|Ekuinoks musim luruh|
|22 Disember|Garisan Jadi|Solstis musim sejuk|
Nama musim di atas adalah untuk hemisfera utara. Tarikh boleh berubah sehari.
# Peredaran Bumi dan angin monsun
Kawasan yang panas mempunyai **tekanan udara rendah**. Kawasan yang sejuk mempunyai **tekanan udara tinggi**. Angin bertiup dari tekanan tinggi ke tekanan rendah, lalu terjadi **angin monsun**.
~ Musim terjadi kerana **paksi Bumi condong**, bukan kerana Bumi lebih dekat dengan Matahari.
? Mengapakah Malaysia tidak mengalami empat musim?|Malaysia dekat dengan Khatulistiwa, jadi cahaya matahari diterima hampir sama banyak sepanjang tahun.`,
sq: [['kedudukan Matahari tegak dalam setahun, bermula 21 Mac', ['Khatulistiwa pada 21 Mac', 'Garisan Sartan pada 21 Jun', 'Khatulistiwa pada 23 September', 'Garisan Jadi pada 22 Disember']]],
p: [
 { q: 'Apakah kesan atau pergerakan Bumi yang berkaitan dengan <b>{c}</b>?', o: 1, x: ['Gerhana', 'Gempa bumi'], i: [['kejadian siang dan malam', 'Putaran'], ['kejadian empat musim', 'Peredaran']] },
 { q: 'Bilakah Matahari tegak di <b>{c}</b>?', o: 1, x: ['1 Januari', '31 Ogos'], i: [['Garisan Sartan', '21 Jun'], ['Garisan Jadi', '22 Disember']] },
 { q: 'Berapakah <b>{c}</b>?', o: 1, i: [['tempoh satu putaran lengkap Bumi', '24 jam'], ['tempoh satu peredaran lengkap Bumi', '365¼ hari'], ['kecondongan paksi Bumi', '23½°'], ['latitud Garisan Jadi', '23½° S']] },
 { q: 'Apakah istilah bagi <b>{c}</b>?', i: [['tarikh siang dan malam sama panjang', 'Ekuinoks'], ['tarikh Matahari tegak di Garisan Sartan atau Garisan Jadi', 'Solstis'], ['pesongan angin akibat putaran Bumi', 'Kesan Coriolis|coriolis|daya coriolis'], ['angin yang bertukar arah mengikut musim', 'Angin monsun|monsun']] } ],
tf: [['Bumi berputar dari barat ke timur.', 1, 'Sebab itu Matahari kelihatan terbit di timur.'], ['Musim terjadi kerana jarak Bumi dengan Matahari.', 0, 'Punca utamanya ialah kecondongan paksi Bumi semasa beredar.'], ['Pada ekuinoks, siang dan malam hampir sama panjang.', 1, 'Matahari tegak di Khatulistiwa.'], ['Bumi mengambil masa 24 jam untuk mengelilingi Matahari.', 0, 'Peredaran mengambil masa 365¼ hari.'], ['Angin bertiup dari tekanan tinggi ke tekanan rendah.', 1, 'Perbezaan tekanan menggerakkan udara.'], ['Australia mengalami musim panas pada bulan Disember.', 1, 'Hemisfera selatan condong ke arah Matahari pada masa itu.']],
k: [['Jika paksi Bumi tidak condong, apakah yang akan berlaku?', 'Empat musim tidak akan terjadi', ['Siang dan malam tidak akan terjadi', 'Bumi berhenti berputar', 'Matahari tidak terbit'], 'Setiap tempat akan menerima jumlah cahaya yang hampir sama sepanjang tahun.'],
 ['Keluarga kamu mahu bermain salji di New Zealand. Bulan manakah yang sesuai?', 'Julai', ['Disember', 'Januari', 'Februari'], 'Hemisfera selatan mengalami musim sejuk dari Jun hingga Ogos.'],
 ['Mengapakah waktu puasa di Norway pada bulan Jun lebih panjang daripada di Malaysia?', 'Hemisfera utara condong ke arah Matahari', ['Norway lebih dekat dengan Khatulistiwa', 'Bumi berputar lebih perlahan di Norway', 'Norway berada di hemisfera selatan'], 'Siang di latitud tinggi sangat panjang pada bulan Jun.']],
m: [['Hai, saya Snowy! Bumi berpusing macam gasing sambil berlari keliling Matahari!', '🌍 ; 🌀 ; ☀️'], ['<b>Putaran</b> 24 jam ➜ siang dan malam. <b>Peredaran</b> 365¼ hari ➜ musim.', '🌗 ; 🌸☀️🍂❄️'], ['Paksi Bumi <b>condong 23½°</b>. Itulah rahsia empat musim!', '📐 ; 🌍']] },

{ id: 'cuacamalaysia', icon: '⛈️', title: 'Cuaca dan Iklim di Malaysia',
n: `
**Cuaca** ialah keadaan atmosfera pada satu masa yang singkat. **Iklim** ialah purata keadaan cuaca bagi tempoh yang lama, lazimnya 30 tahun.
# Ciri iklim Malaysia
Malaysia beriklim **Khatulistiwa**: panas dan lembap sepanjang tahun.
- Suhu purata kira-kira **27 °C**. Julat suhu tahunan kecil.
- Hujan tahunan melebihi **2 000 mm**.
- Kelembapan udara tinggi.
# Tiga jenis hujan
@hujan
|Jenis|Kejadian|
|**Hujan perolakan**|Udara panas dan lembap naik, menyejuk lalu hujan pada waktu petang|
|**Hujan bukit (relief)**|Angin lembap terpaksa naik di lereng gunung|
|**Hujan perenggan**|Udara panas bertemu udara sejuk, di kawasan hawa sederhana|
# Angin monsun
|Monsun|Tempoh|Kesan|
|**Monsun Timur Laut**|November hingga Mac|Hujan lebat di pantai timur Semenanjung dan Sabah Sarawak|
|**Monsun Barat Daya**|Mei hingga September|Cuaca lebih kering|
# Alat kaji cuaca
Termometer (suhu), tolok hujan (hujan), anemometer (kelajuan angin), bebaling angin (arah angin), barometer (tekanan) dan higrometer (kelembapan).
# Pengaruh terhadap manusia
- **Positif**: pertanian sepanjang tahun, tenaga solar, pelancongan pulau.
- **Negatif**: banjir, tanah runtuh, kemarau dan **jerebu**.
~ "Hari ini hujan" ialah cuaca. "Malaysia panas dan lembap" ialah iklim.
? Mengapakah nelayan pantai timur jarang ke laut pada bulan Disember?|Monsun Timur Laut membawa hujan lebat, angin kencang dan laut bergelora.`,
sq: [['kejadian hujan perolakan', ['Matahari memanaskan permukaan Bumi', 'Udara lembap naik', 'Udara menyejuk di tempat tinggi', 'Wap air terpeluwap menjadi awan', 'Hujan turun']]],
p: [
 { q: 'Apakah alat yang digunakan untuk mengukur <b>{c}</b>?', i: [['suhu', 'Termometer'], ['jumlah hujan', 'Tolok hujan'], ['kelajuan angin', 'Anemometer'], ['tekanan udara', 'Barometer'], ['kelembapan udara', 'Higrometer'], ['arah angin', 'Bebaling angin']] },
 { q: 'Apakah jenis hujan yang <b>{c}</b>?', x: ['Hujan batu'], i: [['turun pada waktu petang selepas udara panas naik', 'Hujan perolakan|perolakan'], ['terjadi apabila angin lembap naik di lereng gunung', 'Hujan bukit|hujan relief|bukit|relief'], ['terjadi apabila udara panas bertemu udara sejuk', 'Hujan perenggan|perenggan']] },
 { q: 'Apakah istilah bagi <b>{c}</b>?', i: [['keadaan atmosfera pada satu masa yang singkat', 'Cuaca'], ['purata keadaan cuaca bagi tempoh yang lama', 'Iklim'], ['angin yang membawa hujan lebat ke pantai timur', 'Monsun Timur Laut|angin monsun timur laut'], ['angin yang bertiup dari Mei hingga September', 'Monsun Barat Daya|angin monsun barat daya'], ['udara kotor akibat zarah asap', 'Jerebu']] } ],
tf: [['Iklim Malaysia ialah iklim Khatulistiwa.', 1, 'Panas dan lembap sepanjang tahun.'], ['Monsun Timur Laut bertiup dari Mei hingga September.', 0, 'Monsun Timur Laut dari November hingga Mac.'], ['Hujan perolakan biasanya turun pada waktu petang.', 1, 'Pemanasan paling kuat berlaku sekitar tengah hari.'], ['Barometer mengukur suhu.', 0, 'Barometer mengukur tekanan udara.'], ['Jerebu boleh menjejaskan kesihatan.', 1, 'Contohnya asma dan sakit mata.'], ['Julat suhu tahunan Malaysia sangat besar.', 0, 'Julatnya kecil kerana kedudukan dekat Khatulistiwa.']],
k: [['Majlis sukan sekolah di Kelantan mahu diadakan pada bulan Disember. Apakah nasihat terbaik?', 'Tukar ke bulan April atau Jun', ['Teruskan kerana Disember kering', 'Tukar ke bulan Januari', 'Adakan pada waktu malam'], 'Monsun Timur Laut membawa hujan lebat ke Kelantan dari November hingga Mac.'],
 ['Satu lereng gunung sangat lembap, tetapi lereng sebelahnya kering. Mengapa?', 'Udara kehilangan wap air sebelum melintasi gunung', ['Lereng kering lebih dekat dengan laut', 'Matahari tidak menyinari lereng lembap', 'Lereng kering lebih tinggi'], 'Lereng kering ialah lindungan hujan.'],
 ['Kerajaan mahu mengurangkan kesan jerebu dengan cepat. Apakah langkah terbaik di sekolah?', 'Menangguhkan aktiviti luar apabila IPU tinggi', ['Membakar sampah sekolah', 'Membuka semua tingkap', 'Menambah latihan sukan di padang'], 'IPU ialah Indeks Pencemaran Udara. Nilai tinggi bermaksud udara tidak sihat.']],
m: [['Hai, saya Snowy! Panas pagi, hujan petang. Mana payung saya?', '☀️ ; ⛈️ ; ☂️'], ['<b>Cuaca</b> untuk hari ini. <b>Iklim</b> untuk bertahun-tahun.', '📅 ; 📚'], ['<b>Monsun Timur Laut</b>: November hingga Mac. Pantai timur hujan lebat!', '🌬️ ; 🌧️ ; 🌊']] },

{ id: 'pengangkutan', icon: '🚆', title: 'Pengangkutan di Malaysia',
n: `
**Pengangkutan** ialah pergerakan manusia dan barang dari satu tempat ke tempat lain.
# Jenis pengangkutan
|Jenis|Contoh di Malaysia|
|**Darat**|Lebuhraya Utara-Selatan, Lebuh Raya Pan Borneo, KTM, ETS, LRT, MRT|
|**Air**|Pelabuhan Klang, Pelabuhan Tanjung Pelepas, feri, bot ekspres Sarawak|
|**Udara**|KLIA, Lapangan Terbang Antarabangsa Pulau Pinang, Kuching dan Kota Kinabalu|
|**Talian paip**|Gas asli dari Kerteh melalui Projek Penggunaan Gas Semenanjung|
# Kelebihan dan kelemahan
|Jenis|Kelebihan|Kelemahan|
|Jalan raya|Fleksibel, sampai ke pintu rumah|Sesak dan kemalangan|
|Kereta api|Banyak muatan, menepati masa|Terhad pada landasan|
|Laut|Murah untuk barang berat|Perlahan|
|Udara|Paling pantas|Mahal|
# Faktor perkembangan pengangkutan
Bentuk muka bumi, pertambahan penduduk, kegiatan ekonomi, kemajuan teknologi dan dasar kerajaan.
# Kesan
- **Positif**: petempatan baharu, perdagangan dan pelancongan berkembang.
- **Negatif**: pencemaran udara dan bunyi, kesesakan, kemalangan dan hutan ditebang.
! Pelabuhan Klang ialah pelabuhan paling sibuk di Malaysia.
? Mengapakah buah segar dan bunga dihantar dengan kapal terbang?|Barang mudah rosak perlu sampai cepat, dan nilainya cukup tinggi untuk menampung kos.`,
p: [
 { q: 'Apakah pengangkutan yang paling sesuai untuk <b>{c}</b>?', o: 1, i: [['mengeksport kereta ke Eropah', 'Kapal kargo'], ['menghantar bunga segar ke Jepun', 'Kapal terbang'], ['menyalurkan gas asli', 'Talian paip'], ['pekerja di Kuala Lumpur pada waktu sesak', 'MRT'], ['penduduk pedalaman Sungai Rajang', 'Bot ekspres']] },
 { q: 'Apakah kelebihan utama pengangkutan <b>{c}</b>?', o: 1, i: [['udara', 'Paling pantas'], ['laut', 'Murah untuk barang berat'], ['jalan raya', 'Sampai ke pintu rumah'], ['kereta api', 'Menepati masa dan banyak muatan']] },
 { q: 'Namakan <b>{c}</b>.', o: 1, x: ['Pelabuhan Kuantan'], i: [['pelabuhan paling sibuk di Malaysia', 'Pelabuhan Klang'], ['pelabuhan utama di Johor yang menghadap Singapura', 'Pelabuhan Tanjung Pelepas'], ['lapangan terbang antarabangsa utama di Sepang', 'KLIA']] } ],
tf: [['Pengangkutan laut sesuai untuk barang berat dan besar.', 1, 'Kos bagi setiap tan adalah rendah.'], ['Pengangkutan udara paling murah untuk arang batu.', 0, 'Arang batu berat dan murah, jadi kapal laut lebih sesuai.'], ['Banjaran Titiwangsa menyukarkan pembinaan jalan dan landasan.', 1, 'Terowong dan jejambat diperlukan.'], ['Kereta api boleh bergerak di semua jalan raya.', 0, 'Kereta api terhad pada landasan.'], ['Kongsi kereta mengurangkan kesesakan.', 1, 'Bilangan kenderaan di jalan berkurang.'], ['Perkembangan pengangkutan hanya membawa kesan positif.', 0, 'Pencemaran dan kemalangan ialah kesan negatif.']],
k: [['Bandar kamu sesak setiap pagi. Apakah penyelesaian jangka panjang yang terbaik?', 'Menambah baik pengangkutan awam', ['Menambah tempat letak kereta di pusat bandar', 'Mengurangkan bilangan bas', 'Menurunkan harga kereta'], 'Pengangkutan awam membawa lebih ramai orang dengan ruang jalan yang sedikit.'],
 ['Landasan kereta api baharu disiapkan di pantai timur. Apakah kesan ekonomi yang paling mungkin?', 'Barang dan pelancong bergerak lebih mudah', ['Semua pelabuhan ditutup', 'Petani berhenti bekerja', 'Harga barang naik sepuluh kali ganda'], 'Perhubungan yang baik menarik pelaburan dan pelancong.'],
 ['Mengapakah kawasan pedalaman Sarawak lambat membangun?', 'Perhubungan jalan raya sukar dan mahal dibina', ['Tiada sungai', 'Tiada penduduk', 'Iklimnya terlalu sejuk'], 'Kawasan bergunung-ganang dan berhutan meningkatkan kos pembinaan.']],
m: [['Hai, saya Snowy! Naik apa ke sekolah? Saya naik bahu kawan!', '🐱 ; 🚌'], ['<b>Laut</b> murah tetapi perlahan. <b>Udara</b> pantas tetapi mahal.', '🚢💰 ; ✈️💸'], ['Kurangkan sesak: naik <b>bas, LRT</b> dan <b>MRT</b>!', '🚌 ; 🚈 ; 😊']] },

{ id: 'telekomunikasi', icon: '📡', title: 'Telekomunikasi di Malaysia',
n: `
**Telekomunikasi** ialah penghantaran maklumat jarak jauh menggunakan peralatan elektronik.
# Jenis telekomunikasi
|Jenis|Contoh|
|**Internet**|E-mel, media sosial, panggilan video|
|**Telefon**|Telefon tetap, telefon pintar|
|**Penyiaran**|Televisyen, radio|
|**Satelit**|MEASAT, sistem penentu kedudukan (GPS)|
# Kepentingan
- **Perniagaan**: jualan dalam talian dan e-dompet
- **Pendidikan**: kelas maya dan bahan digital
- **Keselamatan**: amaran banjir dan tsunami
- **Perhubungan**: keluarga yang berjauhan
- **Perubatan**: teleperubatan untuk kawasan pedalaman
# Faktor perkembangan
Kemajuan teknologi, permintaan penduduk, dasar kerajaan dan kemahiran tenaga kerja. Contohnya, pelan **JENDELA** meluaskan liputan Internet.
# Kesan
|Positif|Negatif|
|Maklumat pantas|**Berita palsu**|
|Peluang pekerjaan baharu|**Jenayah siber** dan penipuan|
|Dunia tanpa sempadan|Ketagihan gajet dan kurang bersemuka|
# Bijak menggunakan telekomunikasi
Semak fakta sebelum berkongsi, lindungi kata laluan dan hadkan masa skrin.
! **Jurang digital** ialah perbezaan antara orang yang mempunyai akses Internet dengan orang yang tidak mempunyainya.
? Bagaimanakah telekomunikasi membantu petani?|Petani boleh menyemak cuaca dan harga pasaran, serta menjual hasil terus kepada pelanggan.`,
p: [
 { q: 'Apakah istilah bagi <b>{c}</b>?', i: [['penghantaran maklumat jarak jauh dengan alat elektronik', 'Telekomunikasi'], ['perbezaan akses Internet antara kumpulan penduduk', 'Jurang digital'], ['jenayah yang dilakukan melalui Internet', 'Jenayah siber'], ['sistem satelit yang menentukan kedudukan', 'GPS|sistem kedudukan sejagat'], ['rawatan doktor melalui panggilan video', 'Teleperubatan']] },
 { q: 'Apakah jenis telekomunikasi bagi <b>{c}</b>?', o: 1, i: [['radio dan televisyen', 'Penyiaran'], ['e-mel dan media sosial', 'Internet'], ['MEASAT', 'Satelit'], ['panggilan suara biasa', 'Telefon']] },
 { q: 'Apakah kepentingan telekomunikasi yang ditunjukkan oleh <b>{c}</b>?', o: 1, i: [['kelas dalam talian', 'Pendidikan'], ['amaran tsunami melalui telefon', 'Keselamatan'], ['penjual kuih yang menerima tempahan melalui aplikasi', 'Perniagaan'], ['doktor yang memberi nasihat melalui video', 'Perubatan']] } ],
tf: [['GPS menggunakan satelit.', 1, 'Isyarat daripada beberapa satelit menentukan kedudukan.'], ['Semua kawasan di Malaysia mempunyai capaian Internet yang sama.', 0, 'Kawasan pedalaman masih menghadapi jurang digital.'], ['Berita perlu disahkan sebelum dikongsi.', 1, 'Berita palsu boleh menimbulkan keresahan.'], ['Telekomunikasi hanya digunakan untuk hiburan.', 0, 'Telekomunikasi penting untuk pendidikan, ekonomi dan keselamatan.'], ['Kata laluan boleh dikongsi dengan rakan dalam talian.', 0, 'Kata laluan mesti dirahsiakan.'], ['Telekomunikasi membolehkan orang bekerja dari rumah.', 1, 'Mesyuarat dan dokumen boleh diuruskan dalam talian.']],
k: [['Kamu menerima mesej "Empangan pecah, sebarkan segera!" tanpa sumber. Apakah tindakan terbaik?', 'Semak dengan saluran rasmi dahulu', ['Sebarkan kepada semua kumpulan', 'Tambah gambar supaya lebih menarik', 'Padam telefon'], 'Berita palsu menimbulkan panik dan boleh menjadi kesalahan undang-undang.'],
 ['Apakah cara paling berkesan untuk mengurangkan jurang digital di pedalaman?', 'Menambah menara dan pusat Internet komuniti', ['Menaikkan harga data', 'Mengurangkan waktu sekolah', 'Menutup pejabat pos'], 'Prasarana dan akses murah membolehkan lebih ramai orang berhubung.'],
 ['Telekomunikasi semakin maju. Mengapakah pengangkutan masih penting?', 'Barang fizikal masih perlu dihantar', ['Internet boleh menghantar makanan', 'Semua orang bekerja dari rumah', 'Telefon tidak menggunakan elektrik'], 'Beli-belah dalam talian malah menambah penghantaran barang.']],
m: [['Hai, saya Snowy! Meow saya boleh sampai ke Sabah dalam satu saat!', '🐱 ; 📱 ; ⚡'], ['Telekomunikasi: <b>Internet, telefon, penyiaran, satelit</b>.', '🌐 ; 📞 ; 📺 ; 🛰️'], ['Berita pelik? <b>Semak dahulu</b>, jangan terus sebar!', '🤨 ; 🔎 ; ✅']] },

{ id: 'iklimasia', icon: '🐪', title: 'Kepelbagaian Iklim di Asia',
n: `
Asia sangat luas, dari Khatulistiwa hingga ke Artik. Sebab itu Asia mempunyai banyak jenis iklim.
@iklim
# Jenis iklim utama di Asia
|Iklim|Contoh kawasan|Ciri|
|**Khatulistiwa**|Malaysia, Indonesia|Panas dan lembap sepanjang tahun|
|**Monsun tropika**|Thailand, India|Musim hujan dan musim kering yang jelas|
|**Gurun panas**|Arab Saudi|Sangat panas, hujan kurang 250 mm setahun|
|**Monsun sederhana**|Jepun, Korea, timur China|Empat musim|
|**Tundra**|Utara Siberia|Sangat sejuk, tanah beku|
# Pengaruh iklim terhadap kegiatan manusia
|Kegiatan|Contoh|
|Pertanian|Padi di kawasan monsun, kurma di gurun, getah di kawasan Khatulistiwa|
|Penternakan|Unta di gurun, rusa kutub di tundra|
|Pelancongan|Bermain ski di Hokkaido, melihat bunga sakura|
|Pakaian|Jubah longgar di gurun, baju tebal di Siberia|
|Rumah|Rumah bertiang di kawasan lembap, dinding tebal di gurun|
# Faktor yang mempengaruhi iklim
**Latitud, altitud, jarak dari laut, angin** dan **arus lautan**.
! Kawasan pedalaman benua mempunyai **julat suhu yang besar** kerana jauh daripada laut.
? Mengapakah orang di gurun memakai pakaian longgar yang menutup badan?|Pakaian itu melindungi kulit daripada matahari dan pasir, serta membolehkan udara bergerak.`,
p: [
 { q: 'Apakah jenis iklim di <b>{c}</b>?', o: 1, i: [['Malaysia', 'Khatulistiwa'], ['Arab Saudi', 'Gurun panas'], ['utara Siberia', 'Tundra'], ['Jepun dan Korea', 'Monsun sederhana'], ['Thailand dan India', 'Monsun tropika']] },
 { q: 'Apakah iklim yang mempunyai <b>{c}</b>?', o: 1, i: [['hujan kurang daripada 250 mm setahun dan sangat panas', 'Gurun panas'], ['hujan dan panas sepanjang tahun', 'Khatulistiwa'], ['tanah beku hampir sepanjang tahun', 'Tundra'], ['musim hujan dan musim kering yang jelas', 'Monsun tropika']] },
 { q: 'Apakah haiwan atau tanaman yang sesuai dengan <b>{c}</b>?', o: 1, i: [['kawasan gurun, sebagai pokok buah', 'Kurma'], ['kawasan monsun, sebagai makanan ruji', 'Padi'], ['kawasan tundra, untuk ditunggang dan dimakan', 'Rusa kutub'], ['kawasan Khatulistiwa, untuk lateksnya', 'Getah']] } ],
tf: [['Jepun mengalami empat musim.', 1, 'Jepun terletak di kawasan hawa sederhana.'], ['Gurun menerima hujan yang lebat setiap bulan.', 0, 'Hujan di gurun kurang daripada 250 mm setahun.'], ['Kawasan yang jauh dari laut mempunyai julat suhu yang besar.', 1, 'Daratan cepat panas dan cepat sejuk.'], ['Semua negara di Asia beriklim Khatulistiwa.', 0, 'Asia mempunyai pelbagai iklim.'], ['Latitud mempengaruhi suhu sesuatu tempat.', 1, 'Semakin jauh dari Khatulistiwa, semakin sejuk.'], ['Rusa kutub diternak di gurun Arab.', 0, 'Rusa kutub hidup di kawasan tundra.']],
k: [['Bandar A dan B terletak pada latitud yang sama, tetapi A jauh lebih sejuk. Apakah sebab yang paling mungkin?', 'A terletak di tempat yang lebih tinggi', ['A lebih dekat dengan Khatulistiwa', 'A mempunyai penduduk lebih ramai', 'A terletak di tepi laut'], 'Suhu menurun apabila altitud bertambah.'],
 ['Negara gurun mahu menanam sayur sendiri. Apakah kaedah yang paling sesuai?', 'Rumah hijau dengan titisan air terkawal', ['Sawah yang ditenggelami air', 'Ladang tanpa pengairan', 'Menunggu musim salji'], 'Titisan air menjimatkan air dan rumah hijau mengawal suhu.'],
 ['Hujan monsun di India lewat sebulan. Apakah kesan yang paling mungkin?', 'Penanaman padi terjejas dan harga makanan naik', ['Pelancong ski bertambah', 'Gurun berubah menjadi hutan', 'Suhu turun di bawah takat beku'], 'Petani bergantung pada hujan monsun untuk mengairi sawah.']],
m: [['Hai, saya Snowy! Unta tak perlu payung, beruang kutub tak perlu kipas!', '🐪 ; 🐻‍❄️'], ['Asia ada iklim <b>Khatulistiwa, monsun, gurun</b> dan <b>tundra</b>.', '🌴 ; 🌧️ ; 🏜️ ; ❄️'], ['Iklim menentukan <b>tanaman, pakaian</b> dan <b>rumah</b>.', '🌾 ; 👕 ; 🏠']] },

{ id: 'angkutasia', icon: '🚄', title: 'Pengangkutan di Asia',
n: `
# Kemajuan pengangkutan di Asia
|Negara|Pengangkutan terkenal|
|**Jepun**|**Shinkansen**, kereta api laju pertama di dunia (1964)|
|**China**|Rangkaian kereta api laju terpanjang di dunia, **Maglev Shanghai**|
|**Singapura**|Pelabuhan Singapura, Lapangan Terbang Changi|
|**Emiriah Arab Bersatu**|Lapangan Terbang Antarabangsa Dubai|
|**Thailand**|BTS Skytrain di Bangkok|
|**India**|Rangkaian kereta api yang sangat luas|
# Pengangkutan tradisional
Beca, tuk-tuk, sampan, unta dan bot. Pengangkutan ini masih digunakan untuk jarak dekat dan pelancongan.
# Terusan dan selat penting
- **Terusan Suez** menghubungkan Laut Mediterranean dengan Laut Merah.
- **Selat Melaka** menghubungkan Lautan Hindi dengan Laut China Selatan.
- **Selat Hormuz** ialah laluan utama kapal minyak dari Teluk Parsi.
# Kesan kemajuan pengangkutan
- Perdagangan antara negara meningkat.
- Pelancongan berkembang.
- Penyakit berjangkit boleh merebak dengan cepat.
- Pelepasan gas rumah hijau bertambah.
! **Maglev** bergerak menggunakan daya magnet, jadi kereta api terapung sedikit di atas landasan.
? Mengapakah Terusan Suez penting kepada perdagangan Asia dan Eropah?|Kapal tidak perlu mengelilingi Afrika, jadi masa dan bahan api dijimatkan.`,
p: [
 { q: 'Namakan negara yang mempunyai <b>{c}</b>.', i: [['kereta api laju Shinkansen', 'Jepun'], ['Maglev Shanghai', 'China'], ['Lapangan Terbang Changi', 'Singapura'], ['BTS Skytrain', 'Thailand'], ['Lapangan Terbang Antarabangsa Dubai', 'Emiriah Arab Bersatu|uae']] },
 { q: 'Namakan laluan air yang <b>{c}</b>.', x: ['Terusan Panama'], i: [['menghubungkan Laut Mediterranean dengan Laut Merah', 'Terusan Suez|suez'], ['menghubungkan Lautan Hindi dengan Laut China Selatan', 'Selat Melaka'], ['menjadi laluan kapal minyak dari Teluk Parsi', 'Selat Hormuz|hormuz']] },
 { q: 'Apakah pengangkutan yang <b>{c}</b>?', o: 1, i: [['terapung sedikit dengan daya magnet', 'Maglev'], ['beroda tiga dan popular di Bangkok', 'Tuk-tuk'], ['digunakan secara tradisional merentas gurun', 'Unta'], ['menjadi kereta api laju Jepun', 'Shinkansen']] } ],
tf: [['Shinkansen ialah kereta api laju Jepun.', 1, 'Perkhidmatannya bermula pada tahun 1964.'], ['Terusan Suez terletak di Malaysia.', 0, 'Terusan Suez terletak di Mesir.'], ['Maglev menggunakan daya magnet.', 1, 'Tiada geseran dengan landasan, jadi sangat laju.'], ['Pengangkutan moden boleh mempercepat penyebaran penyakit.', 1, 'Penumpang bergerak antara benua dalam beberapa jam.'], ['Pengangkutan tradisional sudah tidak digunakan langsung.', 0, 'Beca dan tuk-tuk masih digunakan.'], ['Selat Hormuz penting untuk pengangkutan minyak.', 1, 'Banyak negara pengeluar minyak terletak di sekitar Teluk Parsi.']],
k: [['Sebuah kapal besar tersangkut dan menutup Terusan Suez selama seminggu. Apakah kesannya kepada Malaysia?', 'Barang dari Eropah lewat sampai', ['Selat Melaka menjadi kering', 'Harga getah menjadi sifar', 'Kapal terbang tidak boleh mendarat'], 'Kapal perlu menunggu atau mengelilingi Afrika.'],
 ['Mengapakah Jepun memilih kereta api laju bagi menghubungkan bandar besarnya?', 'Bandarnya padat dan sebaris di tanah pamah pantai', ['Jepun tidak mempunyai jalan raya', 'Jepun tidak mempunyai laut', 'Penduduknya sangat sedikit'], 'Ramai penumpang tinggal di sepanjang satu koridor.'],
 ['Sebuah negara kepulauan mahu menghubungkan penduduknya. Apakah pilihan yang paling sesuai?', 'Feri dan lapangan terbang kecil', ['Rangkaian kereta api panjang', 'Unta', 'Terowong antara semua pulau'], 'Pulau dipisahkan oleh laut, dan terowong sangat mahal.']],
m: [['Hai, saya Snowy! Kereta api terapung? Ya, namanya <b>Maglev</b>!', '🚄 ; 🧲'], ['<b>Shinkansen</b> di Jepun. <b>Tuk-tuk</b> di Thailand. <b>Changi</b> di Singapura.', '🇯🇵 ; 🇹🇭 ; 🇸🇬'], ['<b>Terusan Suez</b> ialah jalan pintas kapal dari Asia ke Eropah.', '🚢 ; ✂️ ; 🌍']] },

{ id: 'pemanasan', icon: '🌡️', title: 'Pemanasan Global',
n: `
**Pemanasan global** ialah peningkatan suhu purata permukaan Bumi dalam jangka masa yang panjang.
# Kesan rumah hijau
@rumahhijau
Cahaya matahari memanaskan Bumi. **Gas rumah hijau** memerangkap sebahagian haba supaya Bumi tidak terlalu sejuk. Apabila gas ini terlalu banyak, Bumi menjadi terlalu panas.
|Gas|Punca|
|**Karbon dioksida (CO₂)**|Pembakaran petrol, arang batu dan hutan|
|**Metana (CH₄)**|Ternakan, sawah dan tapak sampah|
|**Nitrus oksida (N₂O)**|Baja kimia|
|**CFC**|Penyembur dan alat penyejuk lama|
# Kesan pemanasan global
- Glasier dan ais kutub mencair, **aras laut meningkat**
- Cuaca ekstrem: banjir, kemarau dan ribut
- Hasil pertanian merosot
- Terumbu karang memutih
- Penyakit bawaan nyamuk merebak ke kawasan baharu
# Langkah mengurangkannya
- Guna tenaga boleh baharu dan pengangkutan awam
- Tanam pokok dan lindungi hutan
- Jimat elektrik dan amalkan 3R
- Kerjasama antarabangsa: **Protokol Kyoto (1997)** dan **Perjanjian Paris (2015)**
~ Kesan rumah hijau itu sendiri **semula jadi dan perlu**. Masalahnya ialah gas yang berlebihan.
? Mengapakah negara kepulauan seperti Maldives sangat bimbang?|Daratannya sangat rendah, jadi kenaikan aras laut boleh menenggelamkan pulau.`,
sq: [['kejadian pemanasan global', ['Bahan api dibakar', 'Gas rumah hijau bertambah', 'Haba terperangkap di atmosfera', 'Suhu Bumi meningkat', 'Ais mencair dan aras laut naik']]],
p: [
 { q: 'Apakah gas rumah hijau yang berpunca daripada <b>{c}</b>?', o: 1, i: [['pembakaran petrol dan arang batu', 'Karbon dioksida'], ['ternakan dan sawah padi', 'Metana'], ['baja kimia', 'Nitrus oksida'], ['alat penyejuk lama', 'CFC']] },
 { q: 'Apakah istilah bagi <b>{c}</b>?', i: [['peningkatan suhu purata Bumi dalam jangka panjang', 'Pemanasan global'], ['haba yang diperangkap oleh gas di atmosfera', 'Kesan rumah hijau'], ['jisim ais besar yang sedang mencair', 'Glasier'], ['perjanjian iklim yang dicapai pada tahun 2015', 'Perjanjian Paris']] },
 { q: 'Apakah kesan pemanasan global terhadap <b>{c}</b>?', o: 1, i: [['pulau yang rendah', 'Ditenggelami air laut'], ['terumbu karang', 'Memutih dan mati'], ['ladang pertanian', 'Hasil merosot'], ['glasier', 'Mencair']] } ],
tf: [['Karbon dioksida ialah gas rumah hijau.', 1, 'Gas ini banyak dihasilkan oleh pembakaran.'], ['Kesan rumah hijau semula jadi tidak berguna kepada hidupan.', 0, 'Tanpa kesan ini, Bumi terlalu sejuk.'], ['Menanam pokok membantu mengurangkan pemanasan global.', 1, 'Pokok menyerap karbon dioksida.'], ['Aras laut menurun apabila glasier di darat mencair.', 0, 'Aras laut meningkat.'], ['Penjimatan elektrik mengurangkan pelepasan karbon.', 1, 'Kebanyakan elektrik dijana daripada bahan api fosil.'], ['Pemanasan global hanya menjejaskan negara sejuk.', 0, 'Semua negara menerima kesannya.']],
k: [['Kelas kamu mahu mengurangkan jejak karbon. Tindakan manakah yang paling berkesan setiap hari?', 'Berjalan kaki atau berkongsi kereta ke sekolah', ['Membakar daun kering di padang', 'Memasang lampu pada waktu siang', 'Membeli botol plastik baharu setiap hari'], 'Pengangkutan ialah punca besar karbon dioksida.'],
 ['Mengapakah satu negara sahaja tidak dapat menyelesaikan masalah pemanasan global?', 'Gas rumah hijau bergerak di seluruh atmosfera', ['Setiap negara mempunyai atmosfera sendiri', 'Hanya negara kaya yang ada matahari', 'Suhu berhenti di sempadan negara'], 'Sebab itu perjanjian antarabangsa diperlukan.'],
 ['Suhu di pusat bandar lebih tinggi daripada di pinggir bandar. Apakah penyelesaian yang sesuai?', 'Menambah taman dan bumbung hijau', ['Menambah jalan berturap', 'Menambah penyaman udara', 'Menebang pokok di tepi jalan'], 'Tumbuhan memberi teduhan dan menyejukkan udara. Keadaan ini dipanggil pulau haba bandar.']],
m: [['Hai, saya Snowy! Bumi demam! Panasnya!', '🌍 ; 🤒 ; 🌡️'], ['<b>Gas rumah hijau</b> macam selimut. Selimut terlalu tebal, Bumi terlalu panas!', '🛌 ; 🌍 ; 🥵'], ['Bantu Bumi: <b>jimat elektrik, tanam pokok, naik bas</b>.', '💡 ; 🌳 ; 🚌']] },

{ id: 'teknologihijau', icon: '♻️', title: 'Teknologi Hijau',
n: `
**Teknologi hijau** ialah penggunaan peralatan dan sistem yang **memelihara alam sekitar** serta mengurangkan kesan negatif kegiatan manusia.
# Ciri teknologi hijau
- Mengurangkan kemerosotan alam sekitar
- Pelepasan gas rumah hijau yang rendah atau sifar
- Menjimatkan tenaga dan sumber
- Menggalakkan sumber **boleh baharu**
# Bidang penggunaan
|Bidang|Contoh|
|**Tenaga**|Panel solar, hidroelektrik, biojisim|
|**Bangunan**|Bangunan hijau, contohnya Bangunan Berlian di Putrajaya|
|**Pengangkutan**|Kereta elektrik dan hibrid|
|**Air dan sisa**|Penuaian air hujan, kompos, biogas|
|**Pertanian**|Baja organik, kawalan biologi dengan burung hantu|
# Kepentingan
Udara lebih bersih, bil lebih rendah, peluang **pekerjaan hijau** dan sumber kekal untuk generasi akan datang.
# Cabaran
Kos permulaan tinggi, kurang kesedaran dan teknologi yang masih baharu.
! Label **tenaga lima bintang** bermaksud alat elektrik itu lebih cekap tenaga.
? Mengapakah tenaga solar sesuai di Malaysia?|Malaysia dekat dengan Khatulistiwa dan menerima cahaya matahari sepanjang tahun.`,
p: [
 { q: 'Apakah bidang teknologi hijau bagi <b>{c}</b>?', o: 1, i: [['panel solar', 'Tenaga'], ['kereta elektrik', 'Pengangkutan'], ['burung hantu untuk mengawal tikus', 'Pertanian'], ['reka bentuk pejabat yang menggunakan cahaya semula jadi', 'Bangunan'], ['penuaian air hujan', 'Air dan sisa']] },
 { q: 'Apakah istilah bagi <b>{c}</b>?', i: [['penggunaan peralatan yang memelihara alam sekitar', 'Teknologi hijau'], ['gas bahan api daripada sisa organik', 'Biogas'], ['tenaga daripada cahaya matahari', 'Tenaga solar|solar'], ['tenaga daripada bahan tumbuhan seperti sabut sawit', 'Biojisim']] } ],
tf: [['Panel solar ialah contoh teknologi hijau.', 1, 'Panel solar tidak membakar bahan api.'], ['Teknologi hijau menambah pelepasan gas rumah hijau.', 0, 'Tujuannya mengurangkan pelepasan.'], ['Burung hantu boleh mengawal tikus di ladang.', 1, 'Racun tikus dapat dikurangkan.'], ['Kos permulaan ialah satu cabaran teknologi hijau.', 1, 'Contohnya pemasangan panel solar masih mahal.'], ['Kereta elektrik menggunakan petrol sepenuhnya.', 0, 'Kereta elektrik menggunakan bateri.'], ['Alat satu bintang paling jimat tenaga.', 0, 'Lima bintang yang paling cekap.']],
k: [['Sekolah mahu mengurangkan bil elektrik dan karbon. Apakah pelaburan jangka panjang yang terbaik?', 'Memasang panel solar di atas bumbung', ['Menambah penyaman udara', 'Menggunakan penjana diesel', 'Memasang lampu berwarna'], 'Panel solar menjana elektrik daripada cahaya matahari selama bertahun-tahun.'],
 ['Kereta elektrik dicas dengan elektrik daripada arang batu. Apakah penilaian yang paling wajar?', 'Lebih baik jika elektriknya daripada sumber boleh baharu', ['Tiada kaitan dengan alam sekitar', 'Pasti lebih kotor daripada kereta petrol', 'Tidak menggunakan tenaga langsung'], 'Manfaat kereta elektrik bergantung juga pada punca elektriknya.'],
 ['Kilang sawit menghasilkan banyak sabut dan tandan kosong. Apakah penggunaan hijau yang sesuai?', 'Dibakar terkawal sebagai biojisim untuk elektrik', ['Dibuang ke dalam sungai', 'Dibakar secara terbuka', 'Ditanam di tapak sanitari sahaja'], 'Sisa bertukar menjadi sumber tenaga.']],
m: [['Hai, saya Snowy! Saya suka berjemur. Panel solar pun sama!', '🐱 ; ☀️ ; 🔋'], ['<b>Teknologi hijau</b> memelihara alam dan menjimatkan sumber.', '🌱 ; ⚙️'], ['Burung hantu menjaga ladang daripada tikus. <b>Tiada racun!</b>', '🦉 ; 🐀 ; ✅']] },
];
