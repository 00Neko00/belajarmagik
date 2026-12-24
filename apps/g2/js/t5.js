/* Kandungan Tingkatan 5 (KSSM Geografi, elektif). Nota dan soalan ditulis sendiri. Format: lihat js/t1.js. */
window.GG[5] = [
{ id: 'grafberganda', icon: '📊', title: 'Graf Berganda dan Carta Pai',
n: `
Graf **berganda** membandingkan dua atau lebih set data pada paksi yang sama.
@graf2
# Memilih graf
|Tujuan|Graf|
|Membandingkan dua negara mengikut kategori|**Graf bar berganda**|
|Menunjukkan perubahan dua set data mengikut masa|**Graf garisan berganda**|
|Menunjukkan pecahan daripada jumlah|**Carta pai**|
# Ciri yang mesti ada
Tajuk, label paksi dan unit, skala seragam, **petunjuk** bagi setiap set data, serta sumber data.
# Rumus carta pai
! Sudut sektor = nilai ÷ jumlah × 360°
! Peratus = nilai ÷ jumlah × 100
# Mentafsir graf
- Nyatakan nilai **tertinggi** dan **terendah**.
- Nyatakan **pola**: meningkat, menurun atau berubah-ubah.
- Bandingkan dengan **angka**, contohnya "dua kali ganda".
- Beri **sebab** yang munasabah.
~ Dua carta pai menunjukkan peratus, bukan jumlah. Sektor 40% negara besar mungkin mewakili nilai lebih tinggi daripada 60% negara kecil.
? Mengapakah petunjuk penting pada graf berganda?|Tanpa petunjuk, pembaca tidak tahu bar atau garisan yang mana mewakili set data yang mana.`,
sq: [['membina graf bar berganda', ['Teliti jadual data', 'Pilih skala yang sesuai', 'Lukis dan labelkan paksi', 'Lukis pasangan bar', 'Tulis tajuk, petunjuk dan sumber']]],
p: [
 { q: 'Berapakah sudut sektor bagi <b>{c}</b>?', o: 1, i: [['nilai 30 daripada jumlah 120', '90°', '30 ÷ 120 × 360 = 90.'], ['nilai 45 daripada jumlah 180', '90°', '45 ÷ 180 × 360 = 90.'], ['nilai 20 daripada jumlah 60', '120°', '20 ÷ 60 × 360 = 120.'], ['nilai 15 daripada jumlah 100', '54°', '15 ÷ 100 × 360 = 54.'], ['nilai 50 daripada jumlah 250', '72°', '50 ÷ 250 × 360 = 72.']] },
 { q: 'Apakah graf yang sesuai untuk <b>{c}</b>?', o: 1, x: ['Peta kontur'], i: [['membandingkan eksport tiga barang bagi dua negara', 'Graf bar berganda'], ['suhu bulanan Kuala Lumpur dan London', 'Graf garisan berganda'], ['peratus sumber tenaga sebuah negara', 'Carta pai']] } ],
tf: [['Graf berganda memerlukan petunjuk.', 1, 'Petunjuk membezakan set data.'], ['Kedua-dua set data boleh menggunakan skala berbeza tanpa dinyatakan.', 0, 'Pembaca akan tersalah tafsir.'], ['Sektor 25% bersamaan dengan 90°.', 1, '25% × 360° = 90°.'], ['Carta pai menunjukkan perubahan suhu mengikut bulan.', 0, 'Graf garisan lebih sesuai.'], ['Tafsiran yang baik menggunakan angka sebagai bukti.', 1, 'Angka menyokong pernyataan.'], ['Graf garisan berganda hanya boleh mempunyai satu garisan.', 0, 'Berganda bermaksud dua atau lebih.']],
k: [['Negara P: jumlah eksport RM100 bilion, 60% elektronik. Negara Q: jumlah RM400 bilion, 20% elektronik. Negara manakah mengeksport elektronik lebih banyak?', 'Q, RM80 bilion', ['P, RM60 bilion', 'Sama banyak', 'P, kerana 60% lebih besar'], 'P = RM60 bilion. Q = RM80 bilion.'],
 ['Garisan suhu Kuala Lumpur hampir rata, garisan London naik pada bulan Julai. Apakah sebabnya?', 'London mengalami empat musim', ['Kuala Lumpur berada di kutub', 'London terletak di Khatulistiwa', 'Termometer Kuala Lumpur rosak'], 'Latitud tinggi mengalami perubahan musim yang ketara.'],
 ['Paksi menegak sebuah graf bermula pada 95, bukan 0. Apakah kesannya?', 'Perbezaan kecil kelihatan sangat besar', ['Data menjadi lebih tepat', 'Graf menjadi carta pai', 'Tiada kesan langsung'], 'Semak skala sebelum membuat kesimpulan.']],
m: [['Hai, saya <b>Snowy</b>! Dua set data, satu graf. Dua ikan, satu pinggan!', '📊 ; 🐟🐟'], ['Sudut = nilai ÷ jumlah × <b>360°</b>.', '🥧 ; 📐'], ['Jangan lupa <b>petunjuk</b>, nanti pembaca keliru!', '🟦🟧 ; 🔑']] },

{ id: 'foto', icon: '📷', title: 'Foto',
n: `
Foto membantu kita mengenal pasti pandang darat fizikal dan budaya sesuatu tempat.
# Jenis foto
|Jenis|Cara diambil|Kelebihan|
|**Foto aras mata**|Dari permukaan tanah|Objek hadapan jelas dan besar|
|**Foto oblik (condong)**|Dari tempat tinggi pada sudut condong|Kawasan luas dan bentuk objek jelas|
|**Foto udara tegak**|Tepat dari atas|Seperti peta, sesuai untuk susun atur|
@foto
# Pembahagian foto
Foto aras mata dan oblik dibahagikan kepada **latar hadapan, latar tengah** dan **latar belakang**, serta kiri, tengah dan kanan. Oleh itu terdapat **sembilan bahagian**.
# Mentafsir foto
- Kenal pasti **apa** yang kelihatan dan **di mana** letaknya.
- Tentukan jenis pandang darat, kegiatan ekonomi dan petempatan.
- Beri **bukti** daripada foto.
- Cadangkan potensi atau masalah.
# Contoh ayat
"Kegiatan pelancongan dijalankan kerana terdapat hotel di **latar tengah kanan** dan bot di **latar hadapan**."
! Objek di latar hadapan kelihatan **lebih besar**, bukan semestinya lebih besar sebenarnya.
? Mengapakah foto udara tegak sukar menunjukkan ketinggian bangunan?|Kita hanya melihat bumbung dari atas. Bayang-bayang boleh membantu.`,
p: [
 { q: 'Apakah jenis foto yang <b>{c}</b>?', x: ['Foto satelit cuaca'], i: [['diambil dari permukaan tanah', 'Foto aras mata|aras mata'], ['diambil dari tempat tinggi pada sudut condong', 'Foto oblik|oblik|foto condong'], ['diambil tepat dari atas', 'Foto udara tegak|foto tegak']] },
 { q: 'Di bahagian manakah <b>{c}</b> dalam foto?', o: 1, x: ['Luar foto'], i: [['objek yang paling dekat dengan jurugambar', 'Latar hadapan'], ['objek yang paling jauh', 'Latar belakang'], ['objek di antara yang dekat dengan yang jauh', 'Latar tengah']] },
 { q: 'Apakah tafsiran bagi foto yang menunjukkan <b>{c}</b>?', o: 1, i: [['pokok sawit dalam barisan', 'Kegiatan perladangan'], ['kren dan kontena', 'Kegiatan pelabuhan'], ['pukat dan bot kecil', 'Kegiatan perikanan'], ['payung pantai dan hotel', 'Kegiatan pelancongan']] } ],
tf: [['Foto udara tegak menyerupai peta.', 1, 'Kedua-duanya melihat dari atas.'], ['Objek di latar belakang kelihatan lebih kecil.', 1, 'Objek itu lebih jauh.'], ['Foto aras mata paling sesuai untuk melihat susun atur bandar.', 0, 'Foto udara tegak lebih sesuai.'], ['Tafsiran foto memerlukan bukti.', 1, 'Bukti ialah objek yang kelihatan.'], ['Foto oblik diambil dari dasar laut.', 0, 'Foto oblik diambil dari tempat tinggi.'], ['Hutan dalam foto ialah pandang darat budaya.', 0, 'Hutan semula jadi ialah pandang darat fizikal.']],
k: [['Dua foto udara kawasan yang sama, tahun 2000 dan 2025, menunjukkan hutan bertukar menjadi rumah. Apakah kegunaannya?', 'Mengukur perubahan guna tanah', ['Mengukur suhu badan penduduk', 'Mengetahui nama penduduk', 'Mengira gaji penduduk'], 'Perbandingan foto menunjukkan kadar pembangunan.'],
 ['Pasukan penyelamat mahu melihat kawasan banjir dengan cepat. Alat manakah paling sesuai?', 'Dron yang mengambil foto udara', ['Foto aras mata dari jalan', 'Lukisan tangan', 'Foto lama keluarga'], 'Dron meliputi kawasan luas dan terkini.'],
 ['Sebuah iklan menunjukkan pantai bersih dari satu sudut sahaja. Mengapakah kita perlu berhati-hati?', 'Bahagian lain mungkin tidak ditunjukkan', ['Foto sentiasa lengkap', 'Pantai tidak boleh difoto', 'Iklan ialah peta rasmi'], 'Foto hanya menunjukkan apa yang dipilih oleh jurugambar.']],
m: [['Hai, saya Snowy! Senyum! Klik! Mari baca <b>foto</b>.', '😺 ; 📸'], ['<b>Hadapan, tengah, belakang</b> × kiri, tengah, kanan = 9 bahagian.', '=3 × 3 = 9'], ['Nampak kren dan kontena? Itu <b>pelabuhan</b>!', '🏗️ ; 📦 ; 🚢']] },

{ id: 'fenomena', icon: '🌪️', title: 'Fenomena Cuaca dan Iklim',
n: `
# El Niño dan La Niña
|El Niño|La Niña|
|Angin pasat **lemah**|Angin pasat **lebih kuat**|
|Air panas bergerak ke **timur** Pasifik|Air panas bertumpu di **barat** Pasifik|
|Malaysia lebih **panas dan kering**|Malaysia lebih **lembap dan banyak hujan**|
@elnino
# Siklon tropika
Pusaran angin kencang yang terbentuk di laut panas dengan suhu kira-kira **27 °C** atau lebih, di luar 5° dari Khatulistiwa. Bahagian tengahnya, **mata siklon**, tenang.
|Kawasan|Nama|
|Pasifik Barat, Laut China Selatan|**Taufan**|
|Atlantik, Pasifik Timur|**Hurikan**|
|Lautan Hindi|**Siklon**|
# Tornado
Pusaran angin sempit dan sangat laju di darat. Banyak berlaku di **Tornado Alley**, Amerika Syarikat.
# Monsun Asia
Perubahan arah angin mengikut musim akibat perbezaan tekanan udara antara benua Asia dengan Australia.
# Kesan dan persediaan
Banjir, kemarau, jerebu dan kemusnahan harta. Persediaan: sistem amaran awal, pusat pemindahan, tanaman tahan kemarau dan pembenihan awan.
! Angin bergerak dari **tekanan tinggi** ke **tekanan rendah**.
~ Siklon jarang terjadi tepat di Khatulistiwa kerana kesan **Coriolis** di situ sangat lemah.
? Mengapakah siklon menjadi lemah selepas tiba di daratan?|Siklon kehilangan bekalan wap air dan haba dari laut.`,
sq: [['pembentukan siklon tropika', ['Air laut menjadi panas', 'Udara lembap naik', 'Tekanan rendah terbentuk', 'Udara sekitar masuk dan berpusar', 'Mata siklon terbentuk']]],
p: [
 { q: 'Apakah nama siklon tropika di <b>{c}</b>?', x: ['Tornado'], i: [['Pasifik Barat', 'Taufan'], ['Lautan Atlantik', 'Hurikan'], ['Lautan Hindi', 'Siklon']] },
 { q: 'Apakah istilah bagi <b>{c}</b>?', i: [['fenomena air panas bergerak ke timur Pasifik', 'El Niño|el nino'], ['fenomena angin pasat menjadi lebih kuat', 'La Niña|la nina'], ['bahagian tengah siklon yang tenang', 'Mata siklon|mata taufan|mata ribut'], ['pusaran angin sempit dan laju di darat', 'Tornado|puting beliung']] } ],
tf: [['El Niño kerap membawa cuaca lebih kering ke Malaysia.', 1, 'Hujan beralih ke bahagian tengah dan timur Pasifik.'], ['La Niña menyebabkan Malaysia lebih kering.', 0, 'La Niña cenderung membawa lebih banyak hujan.'], ['Angin bertiup dari tekanan tinggi ke tekanan rendah.', 1, 'Itulah sebab angin bergerak.'], ['Mata siklon ialah bahagian yang paling kencang.', 0, 'Mata siklon tenang. Dindingnya paling kencang.'], ['Taufan dan hurikan ialah jenis fenomena yang sama.', 1, 'Namanya berbeza mengikut kawasan.'], ['Siklon menjadi lebih kuat di tengah benua.', 0, 'Siklon kehilangan sumber tenaganya di daratan.']],
k: [['Agensi meramalkan El Niño kuat tahun depan. Apakah langkah terbaik untuk Malaysia?', 'Menjimatkan air dan mengawal pembakaran', ['Mengosongkan empangan', 'Menambah pembakaran terbuka', 'Membina bot banjir sahaja'], 'El Niño meningkatkan risiko kemarau dan jerebu.'],
 ['Apabila mata taufan melintasi sebuah bandar, angin tiba-tiba reda. Apakah nasihat yang betul?', 'Kekal berlindung kerana angin kencang akan kembali', ['Keluar membeli-belah', 'Berenang di pantai', 'Membuka semua tingkap'], 'Sebelah lagi dinding siklon belum tiba.'],
 ['Pemanasan global menjadikan laut lebih panas. Apakah kesan yang paling mungkin kepada siklon?', 'Siklon menjadi lebih kuat', ['Siklon hilang', 'Siklon hanya berlaku di gurun', 'Siklon menjadi salji'], 'Laut panas membekalkan lebih banyak tenaga.']],
m: [['Hai, saya Snowy! Angin kuat boleh terbangkan misai saya!', '🌪️ ; 🙀'], ['<b>El Niño</b>: Malaysia kering. <b>La Niña</b>: Malaysia basah.', '☀️ ; 🌧️'], ['<b>Taufan, hurikan, siklon</b>: fenomena sama, nama lain.', '🌀 ; 🌀 ; 🌀']] },

{ id: 'iklimdunia', icon: '☁️', title: 'Cuaca dan Iklim serta Pengaruhnya',
n: `
# Lapisan atmosfera terbawah
Kebanyakan cuaca berlaku di **troposfera**. Suhunya menurun kira-kira **6.5 °C** bagi setiap 1 000 meter.
# Unsur cuaca
Suhu, hujan, angin, kelembapan, tekanan udara dan litupan awan.
# Faktor yang mempengaruhi iklim
|Faktor|Pengaruh|
|**Latitud**|Semakin jauh dari Khatulistiwa, semakin sejuk|
|**Ketinggian**|Semakin tinggi, semakin sejuk|
|**Jarak dari laut**|Pedalaman mempunyai julat suhu besar|
|**Arus lautan**|Arus panas memanaskan pantai, arus sejuk menyejukkannya|
|**Angin**|Membawa udara lembap atau kering|
|**Aspek**|Lereng yang menghadap matahari lebih panas|
# Jenis iklim dunia
@iklim
|Iklim|Ciri|
|**Khatulistiwa**|Panas dan lembap sepanjang tahun|
|**Monsun tropika**|Musim hujan dan musim kering yang jelas|
|**Gurun panas**|Hujan kurang 250 mm setahun|
|**Mediterranean**|Musim panas kering, musim sejuk lembap|
|**Sederhana pantai barat**|Sejuk nyaman, hujan sepanjang tahun|
|**Tundra**|Musim sejuk panjang, musim panas pendek|
# Pengaruh kepada manusia
Pertanian, pelancongan, pakaian, rumah, pengangkutan dan kesihatan.
! Suhu di puncak = suhu di kaki − (ketinggian dalam km × 6.5)
? Mengapakah pantai barat Eropah lebih panas daripada timur Kanada pada latitud yang sama?|Arus panas Hanyutan Atlantik Utara memanaskan pantai Eropah.`,
p: [
 { q: 'Apakah jenis iklim yang mempunyai <b>{c}</b>?', o: 1, i: [['musim panas kering dan musim sejuk lembap', 'Mediterranean'], ['hujan kurang daripada 250 mm setahun', 'Gurun panas'], ['cuaca panas dan lembap sepanjang tahun', 'Khatulistiwa'], ['musim sejuk panjang dan musim panas pendek', 'Tundra'], ['musim hujan dan musim kering yang jelas', 'Monsun tropika']] },
 { q: 'Suhu di aras laut ialah 30 °C. Berapakah suhu di <b>{c}</b>?', o: 1, i: [['ketinggian 1 000 m', '23.5 °C', '30 − 6.5 = 23.5.'], ['ketinggian 2 000 m', '17 °C', '30 − 13 = 17.'], ['ketinggian 4 000 m', '4 °C', '30 − 26 = 4.'], ['ketinggian 3 000 m', '10.5 °C', '30 − 19.5 = 10.5.']] },
 { q: 'Apakah faktor iklim yang menerangkan <b>{c}</b>?', o: 1, i: [['Cameron Highlands lebih sejuk daripada Ipoh', 'Ketinggian'], ['kutub lebih sejuk daripada Khatulistiwa', 'Latitud'], ['pedalaman Asia sangat sejuk pada musim sejuk', 'Jarak dari laut'], ['pantai barat Eropah lebih panas daripada jangkaan', 'Arus lautan']] } ],
tf: [['Suhu menurun apabila ketinggian bertambah dalam troposfera.', 1, 'Kira-kira 6.5 °C bagi setiap 1 000 meter.'], ['Kawasan pedalaman mempunyai julat suhu yang kecil.', 0, 'Pedalaman mempunyai julat suhu yang besar.'], ['Iklim Mediterranean menerima hujan pada musim sejuk.', 1, 'Musim panasnya kering.'], ['Iklim gurun menerima hujan lebih 2 000 mm.', 0, 'Kurang daripada 250 mm.'], ['Arus panas menaikkan suhu kawasan pantai.', 1, 'Udara di atasnya dipanaskan.'], ['Laut menjadi panas lebih cepat daripada daratan.', 0, 'Daratan lebih cepat panas dan lebih cepat sejuk.']],
k: [['Petani mahu menanam zaitun dan anggur. Iklim manakah yang paling sesuai?', 'Mediterranean', ['Tundra', 'Khatulistiwa', 'Gurun panas tanpa pengairan'], 'Tanaman ini tahan musim panas yang kering.'],
 ['Rumah di gurun berdinding tebal dan bertingkap kecil. Mengapa?', 'Mengurangkan haba siang dan sejuk malam', ['Menahan salji', 'Mengumpul air hujan', 'Menarik angin ribut'], 'Dinding tebal melambatkan pemindahan haba.'],
 ['Suhu di kaki gunung 27 °C dan di puncak 7.5 °C. Berapakah tinggi gunung itu?', '3 000 m', ['1 500 m', '4 500 m', '2 000 m'], 'Beza 19.5 °C ÷ 6.5 = 3 km.']],
m: [['Hai, saya Snowy! Naik gunung, bawa baju sejuk!', '⛰️ ; 🧥'], ['Naik 1 000 m, suhu turun <b>6.5 °C</b>.', '=⬆️ 1 km = ⬇️ 6.5 °C'], ['Ingat faktor: <b>latitud, ketinggian, laut, arus, angin</b>.', '🌐 ; ⛰️ ; 🌊 ; 💨']] },

{ id: 'biosfera', icon: '🦁', title: 'Tumbuh-tumbuhan Semula Jadi dan Hidupan Liar',
n: `
Iklim dan tanih menentukan tumbuhan. Tumbuhan pula menentukan hidupan liar.
|Kawasan|Tumbuhan|Hidupan liar|
|**Hutan Hujan Tropika**|Berlapis, malar hijau|Orang utan, tapir, jaguar|
|**Hutan Monsun Tropika**|Luruh pada musim kering, jati|Gajah, harimau|
|**Savana**|Rumput tinggi, pokok akasia dan baobab|Singa, zirafah, zebra|
|**Gurun**|Kaktus, akar panjang|Unta, kala jengking|
|**Mediterranean**|Daun kecil dan berlilin, zaitun|Arnab, kambing gurun|
|**Rumput sederhana**|Prairi, Step, Pampas|Bison, kanguru di Australia|
|**Taiga (konifer)**|Pain, daun jarum, bentuk kon|Beruang, rusa mus|
|**Tundra**|Lumut, liken|Rusa kutub, musang Artik|
# Penyesuaian
- **Unta**: bonggol menyimpan lemak, bulu mata panjang.
- **Kaktus**: batang menyimpan air, daun menjadi duri.
- **Konifer**: bentuk kon menggelongsorkan salji.
- **Beruang kutub**: lemak tebal dan bulu yang rapat.
# Kepentingan
Imbangan alam, sumber perubatan, bahan mentah, pelancongan, rantai makanan dan pengawalan iklim.
! **Savana** terletak di antara hutan hujan dengan gurun.
~ Bonggol unta menyimpan **lemak**, bukan air.
? Mengapakah pokok konifer kekal hijau walaupun musim sejuk?|Daun jarumnya berlilin dan kehilangan sedikit air, jadi pokok tidak perlu menumbuhkan daun baharu setiap tahun.`,
p: [
 { q: 'Apakah jenis tumbuhan semula jadi bagi <b>{c}</b>?', i: [['pokok berlapis dan malar hijau di Khatulistiwa', 'Hutan Hujan Tropika'], ['rumput tinggi dan pokok baobab', 'Savana'], ['pain berbentuk kon', 'Taiga|hutan konifer|konifer'], ['lumut dan liken di kawasan sejuk', 'Tundra']] },
 { q: 'Di kawasan manakah <b>{c}</b> hidup secara semula jadi?', o: 1, i: [['zirafah', 'Savana'], ['orang utan', 'Hutan Hujan Tropika'], ['unta', 'Gurun'], ['musang Artik', 'Tundra']] },
 { q: 'Apakah nama rumput sederhana di <b>{c}</b>?', x: ['Tundra'], i: [['Amerika Utara', 'Prairi'], ['Argentina', 'Pampas'], ['Ukraine dan Rusia', 'Step|steppe']] } ],
tf: [['Bonggol unta menyimpan lemak.', 1, 'Lemak menjadi sumber tenaga.'], ['Daun kaktus menjadi duri untuk mengurangkan kehilangan air.', 1, 'Permukaan duri sangat kecil.'], ['Orang utan hidup di savana Afrika.', 0, 'Orang utan hidup di Borneo dan Sumatera.'], ['Prairi terdapat di Amerika Utara.', 1, 'Kawasan ini ialah lumbung gandum.'], ['Pokok konifer berdaun lebar.', 0, 'Daunnya berbentuk jarum.'], ['Tumbuhan tundra tinggi seperti hutan hujan.', 0, 'Tumbuhannya rendah kerana sejuk dan musim tumbuh singkat.']],
k: [['Jika semua singa di savana hilang, apakah kesan pertama yang munasabah?', 'Bilangan zebra bertambah dan rumput berkurang', ['Rumput bertambah serta-merta', 'Savana menjadi laut', 'Zebra memakan daging'], 'Pemangsa mengawal bilangan haiwan pemakan rumput.'],
 ['Tumbuhan yang ditemui mempunyai daun berlilin, akar panjang dan batang tebal. Apakah iklim kawasannya?', 'Kering', ['Sangat lembap', 'Bersalji sepanjang tahun', 'Berpaya'], 'Semua ciri itu menjimatkan atau mencari air.'],
 ['Ais Artik semakin berkurang. Mengapakah beruang kutub terancam?', 'Beruang memerlukan ais untuk memburu anjing laut', ['Beruang memakan ais', 'Beruang tidak boleh berenang', 'Beruang hidup di gurun'], 'Ais menjadi tempat berburu dan berehat.']],
m: [['Hai, saya Snowy! Sepupu saya, <b>singa</b>, tinggal di savana!', '🐱 ; 🦁'], ['Kering: <b>kaktus</b>. Sejuk: <b>pain</b>. Lembap: <b>hutan hujan</b>.', '🌵 ; 🌲 ; 🌴'], ['Bonggol unta = <b>lemak</b>, bukan air!', '🐪 ; ✅']] },

{ id: 'pemuliharaan', icon: '♻️', title: 'Pemeliharaan dan Pemuliharaan',
n: `
# Maksud
|Istilah|Maksud|Contoh|
|**Pemeliharaan**|Mengekalkan yang masih baik dalam keadaan asal|Mewartakan taman negara|
|**Pemuliharaan**|Memulihkan yang rosak dan mengurus secara mampan|Menanam semula bakau|
# Ancaman kepada biodiversiti
Penebangan hutan, pemburuan haram, pencemaran, spesies asing, pembangunan dan perubahan iklim.
# Langkah
- **Undang-undang**: Akta Pemuliharaan Hidupan Liar 2010, Akta Perhutanan Negara 1984.
- **Kawasan perlindungan**: taman negara, taman laut dan santuari.
- **Tebang pilih** dan penanaman semula.
- **Pembiakan dalam kurungan** dan bank benih.
- **Koridor hidupan liar**: jejantas ekologi untuk gajah dan harimau.
- **Pendidikan** dan kempen.
# Peringkat antarabangsa
|Perkara|Peranan|
|**CITES**|Mengawal perdagangan spesies terancam|
|**Konvensyen Ramsar**|Melindungi tanah lembap|
|**Senarai Merah IUCN**|Menyatakan tahap ancaman spesies|
|**Heart of Borneo**|Malaysia, Brunei dan Indonesia menjaga hutan Borneo|
# Tapak Ramsar di Malaysia
Tasik Bera, Tanjung Piai, Pulau Kukup dan Sungai Pulai.
! Harimau Malaya dalam kategori **terancam kritikal**.
? Mengapakah satu hutan besar lebih baik daripada sepuluh hutan kecil yang terpisah?|Haiwan besar memerlukan kawasan luas. Hutan yang terpisah menyukarkan haiwan mencari pasangan dan makanan.`,
p: [
 { q: 'Apakah nama <b>{c}</b>?', i: [['perjanjian yang mengawal perdagangan spesies terancam', 'CITES'], ['konvensyen yang melindungi tanah lembap', 'Konvensyen Ramsar|ramsar'], ['senarai tahap ancaman spesies dunia', 'Senarai Merah IUCN|iucn'], ['kerjasama tiga negara menjaga hutan Borneo', 'Heart of Borneo']] },
 { q: 'Apakah jenis tindakan bagi <b>{c}</b>?', o: 1, x: ['Penerokaan', 'Eksploitasi'], i: [['menanam semula bakau yang musnah', 'Pemuliharaan'], ['mengekalkan hutan dara sebagai taman negara', 'Pemeliharaan']] },
 { q: 'Apakah langkah yang sesuai untuk <b>{c}</b>?', o: 1, i: [['gajah yang dilanggar di lebuh raya', 'Koridor hidupan liar'], ['spesies yang tinggal beberapa ekor sahaja', 'Pembiakan dalam kurungan'], ['pembalakan yang terlalu banyak', 'Tebang pilih'], ['pemburuan haram', 'Penguatkuasaan undang-undang']] } ],
tf: [['Pemuliharaan termasuk memulihkan kawasan yang rosak.', 1, 'Contohnya menanam semula hutan.'], ['Pemeliharaan bermaksud mengubah kawasan kepada bandar.', 0, 'Pemeliharaan mengekalkan keadaan asal.'], ['Tasik Bera ialah tapak Ramsar.', 1, 'Tasik Bera di Pahang.'], ['CITES menggalakkan perdagangan gading.', 0, 'CITES mengawal perdagangan spesies terancam.'], ['Spesies asing boleh mengancam spesies tempatan.', 1, 'Spesies asing bersaing untuk makanan dan ruang.'], ['Koridor hidupan liar memisahkan hutan.', 0, 'Koridor menyambungkan hutan.']],
k: [['Lebuh raya baharu akan melintasi hutan gajah. Apakah cadangan yang seimbang?', 'Membina jejantas dan laluan bawah untuk hidupan liar', ['Memindahkan semua gajah ke zoo', 'Memagar hutan dengan elektrik sepenuhnya', 'Menebang hutan supaya gajah pergi'], 'Pembangunan diteruskan, dan haiwan masih boleh bergerak.'],
 ['Penduduk memburu kerana miskin. Apakah penyelesaian yang paling kekal?', 'Melatih mereka sebagai pemandu ekopelancongan', ['Membiarkan pemburuan', 'Membina lebih banyak perangkap', 'Menaikkan harga daging liar'], 'Hidupan liar menjadi sumber pendapatan apabila dilindungi.'],
 ['Hutan tanam semula dengan satu jenis pokok sahaja kurang baik untuk biodiversiti. Mengapa?', 'Makanan dan habitatnya terhad', ['Pokoknya tidak menghasilkan oksigen', 'Pokoknya tidak mempunyai akar', 'Hutan itu terlalu berwarna-warni'], 'Pelbagai jenis tumbuhan menampung pelbagai haiwan.']],
m: [['Hai, saya Snowy! Sepupu besar saya, <b>Harimau Malaya</b>, terancam!', '🐅 ; 😿'], ['<b>Pelihara</b>: kekalkan. <b>Pulihara</b>: pulihkan dan urus.', '🛡️ ; 🩹'], ['<b>Koridor</b> hidupan liar: jambatan untuk gajah!', '🐘 ; 🌉 ; 🌳']] },

{ id: 'tenaga', icon: '⚡', title: 'Sumber Tenaga',
n: `
# Dua kumpulan
|Boleh baharu|Tidak boleh baharu|
|Suria, angin, hidro, biojisim, geoterma, ombak dan pasang surut|Petroleum, gas asli, arang batu, uranium|
# Sumber tenaga dan pengeluar
|Sumber|Pengeluar penting|
|Petroleum|Amerika Syarikat, Arab Saudi, Rusia|
|Gas asli|Amerika Syarikat, Rusia, Iran|
|Arang batu|China, India, Indonesia|
|Hidroelektrik|China, Brazil, Kanada|
|Geoterma|Amerika Syarikat, Indonesia, Filipina|
|Nuklear|Amerika Syarikat, Perancis, China|
# Cara tenaga dihasilkan
@jana
- **Hidro**: air jatuh memutarkan turbin.
- **Suria**: panel menukar cahaya kepada elektrik.
- **Angin**: bilah memutarkan penjana.
- **Haba**: bahan api memanaskan air, dan wap memutarkan turbin.
# Kepentingan
Pengangkutan, industri, kegunaan rumah, pertanian dan hasil eksport.
# Di Malaysia
- **Petroleum dan gas**: Terengganu, Sabah dan Sarawak
- **Hidro**: Empangan **Bakun**, Sarawak
- **Suria**: ladang suria di Kedah, Perlis dan negeri lain
~ Tenaga **nuklear** rendah karbon, tetapi uranium **tidak boleh baharu**.
? Mengapakah angin kurang sesuai untuk Malaysia?|Purata kelajuan angin di Malaysia rendah dan tidak tetap berbanding dengan negara seperti Denmark.`,
sq: [['penjanaan hidroelektrik', ['Empangan menakung air', 'Air mengalir ke bawah melalui paip', 'Air memutarkan turbin', 'Turbin memutarkan penjana', 'Elektrik dihantar melalui kabel']]],
p: [
 { q: 'Apakah kumpulan sumber tenaga bagi <b>{c}</b>?', o: 1, x: ['Tidak menghasilkan tenaga', 'Buatan manusia'], i: [['uranium dan arang batu', 'Tidak boleh baharu'], ['suria dan biojisim', 'Boleh baharu']] },
 { q: 'Apakah sumber tenaga yang <b>{c}</b>?', i: [['menggunakan air yang jatuh dari empangan', 'Hidroelektrik|hidro|tenaga hidro'], ['menggunakan haba dari dalam Bumi', 'Geoterma'], ['menggunakan sisa tumbuhan dan haiwan', 'Biojisim'], ['menggunakan uranium', 'Nuklear|tenaga nuklear'], ['menggunakan cahaya matahari', 'Suria|solar|tenaga suria']] },
 { q: 'Di manakah <b>{c}</b>?', o: 1, i: [['Empangan Bakun', 'Sarawak'], ['loji petroleum Kerteh', 'Terengganu'], ['Empangan Tiga Ngarai', 'China'], ['Empangan Itaipu', 'Sempadan Brazil dan Paraguay']] } ],
tf: [['Biojisim ialah tenaga boleh baharu.', 1, 'Tumbuhan boleh ditanam semula.'], ['Gas asli ialah sumber boleh baharu.', 0, 'Gas asli mengambil masa jutaan tahun untuk terbentuk.'], ['Turbin berputar untuk menggerakkan penjana.', 1, 'Penjana menghasilkan elektrik.'], ['Empangan Bakun terletak di Johor.', 0, 'Empangan Bakun di Sarawak.'], ['Panel suria tidak menjana elektrik pada waktu malam.', 1, 'Bateri diperlukan untuk menyimpan tenaga.'], ['Uranium ialah sumber boleh baharu.', 0, 'Uranium akan habis apabila digunakan.']],
k: [['Pulau kecil yang cerah menggunakan penjana diesel yang mahal. Apakah gabungan terbaik?', 'Panel suria dengan bateri dan diesel sandaran', ['Loji nuklear besar', 'Empangan di tengah laut', 'Arang batu yang diimport'], 'Suria mengurangkan kos, dan sandaran memastikan bekalan.'],
 ['Harga minyak dunia jatuh. Negara manakah paling terjejas?', 'Negara yang bergantung pada eksport minyak', ['Negara pengimport minyak', 'Negara tanpa kenderaan', 'Negara yang mengeksport kopi'], 'Hasil negaranya berkurang. Kepelbagaian ekonomi penting.'],
 ['Mengapakah negara tidak boleh bergantung kepada satu sumber tenaga?', 'Bekalan terganggu jika sumber itu bermasalah', ['Satu sumber terlalu murah', 'Satu sumber tidak boleh diukur', 'Undang-undang alam melarangnya'], 'Campuran tenaga meningkatkan keselamatan bekalan.']],
m: [['Hai, saya Snowy! Sumber tenaga saya: <b>tidur dan ikan</b>!', '😴 ; 🐟 ; ⚡'], ['Boleh baharu: <b>suria, angin, air, biojisim, geoterma</b>.', '☀️ ; 💨 ; 💧 ; 🌿'], ['Air jatuh ➜ <b>turbin</b> ➜ <b>penjana</b> ➜ elektrik!', '💧 ; ⚙️ ; 💡']] },

{ id: 'urustenaga', icon: '🛢️', title: 'Kesan Penerokaan dan Pengurusan Sumber Tenaga',
n: `
# Kesan penerokaan
|Sumber|Kesan kepada alam sekitar|
|Petroleum|**Tumpahan minyak** merosakkan hidupan laut|
|Arang batu|Tanah rosak, debu, gas rumah hijau, hujan asid|
|Hidroelektrik|Hutan dan kampung ditenggelami, laluan ikan terhalang|
|Nuklear|**Sisa radioaktif** dan risiko kemalangan, contohnya Chernobyl (1986) dan Fukushima (2011)|
|Suria dan angin|Memerlukan tanah luas, sisa panel dan bilah|
# Kesan kepada manusia
**Positif**: pekerjaan, hasil negara, infrastruktur. **Negatif**: masalah kesihatan, pemindahan penduduk dan konflik.
# Pengurusan tenaga
- **Dasar kepelbagaian bahan api**: tidak bergantung kepada satu sumber.
- **Kecekapan tenaga**: label bintang pada alat elektrik.
- **Tenaga boleh baharu**: suria, biogas sawit dan hidro.
- **Biodiesel**: campuran minyak sawit dengan diesel.
- **Pengangkutan awam** dan kereta elektrik.
- **Pendidikan** dan kempen jimat tenaga.
# Mengira penggunaan elektrik
! Tenaga (kWj) = kuasa (kW) × masa (jam)
Contoh: penyaman udara 1 kW digunakan selama 8 jam. Tenaga = **8 kWj**.
~ Tenaga boleh baharu **mengurangkan** kesan, bukan bebas sepenuhnya daripada kesan.
? Mengapakah label bintang membantu pengguna?|Pengguna boleh membandingkan alat dan memilih yang menggunakan kurang elektrik.`,
p: [
 { q: 'Apakah kesan utama penerokaan <b>{c}</b>?', o: 1, i: [['petroleum di laut', 'Tumpahan minyak'], ['tenaga nuklear', 'Sisa radioaktif'], ['empangan hidroelektrik', 'Hutan dan kampung ditenggelami'], ['arang batu', 'Hujan asid dan debu']] },
 { q: 'Berapakah tenaga yang digunakan oleh <b>{c}</b>?', o: 1, i: [['penyaman udara 1 kW selama 8 jam', '8 kWj', '1 × 8 = 8.'], ['cerek 2 kW selama setengah jam', '1 kWj', '2 × 0.5 = 1.'], ['lampu 0.01 kW selama 10 jam', '0.1 kWj', '0.01 × 10 = 0.1.'], ['pemanas air 3 kW selama 2 jam', '6 kWj', '3 × 2 = 6.']] } ],
tf: [['Tumpahan minyak membahayakan burung laut.', 1, 'Minyak melekat pada bulu dan menghalang burung terbang.'], ['Empangan tidak memberi kesan kepada ikan.', 0, 'Empangan menghalang laluan ikan.'], ['Alat dengan lebih banyak bintang lebih cekap tenaga.', 1, 'Alat itu menggunakan kurang elektrik.'], ['Tenaga suria langsung tiada kesan alam sekitar.', 0, 'Pembuatan dan sisa panel masih memberi kesan.'], ['Biodiesel di Malaysia menggunakan minyak sawit.', 1, 'Minyak sawit dicampur dengan diesel.'], ['Kepelbagaian sumber mengurangkan risiko kekurangan bekalan.', 1, 'Sumber lain boleh menggantikan yang terganggu.']],
k: [['Rumah kamu memasang 10 lampu 0.05 kW yang digantikan dengan LED 0.01 kW, 5 jam sehari. Berapakah tenaga dijimatkan sehari?', '2 kWj', ['0.2 kWj', '20 kWj', '0.5 kWj'], '10 × (0.05 − 0.01) × 5 = 2 kWj.'],
 ['Empangan baharu akan memindahkan sebuah kampung. Apakah langkah yang adil?', 'Berunding, memberi pampasan dan rumah gantian', ['Memindahkan tanpa notis', 'Membina dahulu dan berbincang kemudian', 'Menyembunyikan kajian kesan'], 'Penduduk terjejas berhak didengar dan dibantu.'],
 ['Kereta elektrik dicas dengan elektrik daripada arang batu. Apakah kesimpulan yang tepat?', 'Manfaatnya bertambah jika elektrik lebih bersih', ['Kereta elektrik tidak menggunakan tenaga', 'Arang batu menjadi boleh baharu', 'Kereta elektrik langsung tiada kesan'], 'Punca elektrik mempengaruhi jumlah pelepasan karbon.']],
m: [['Hai, saya Snowy! Tutup lampu, jimat tenaga. Saya nampak dalam gelap!', '💡 ; 🐱'], ['kWj = <b>kW × jam</b>.', '=1 kW × 8 j = 8 kWj'], ['Campur sumber, jangan bergantung kepada <b>satu</b> sahaja.', '☀️ ; 💧 ; 🌿 ; ⛽']] },

{ id: 'ekonomiutama', icon: '🏭', title: 'Kegiatan Ekonomi Utama',
n: `
# Pertanian
|Jenis|Ciri|Contoh|
|**Sara diri**|Untuk keluarga sendiri|Padi huma|
|**Komersial (ladang)**|Luas, untuk eksport|Sawit di Malaysia|
|**Bijirin luas**|Banyak mesin, sedikit pekerja|Gandum di Prairi|
|**Campuran**|Tanaman dan ternakan bersama|Eropah Barat|
# Perindustrian
Faktor lokasi: **bahan mentah, tenaga, buruh, modal, pasaran, pengangkutan, dasar kerajaan** dan **teknologi**.
|Kawasan|Tumpuan|
|Lembah Silikon, Amerika Syarikat|Teknologi tinggi|
|Tokyo–Yokohama, Jepun|Elektronik dan kereta|
|Lembah Ruhr, Jerman|Besi dan keluli|
|Bayan Lepas, Pulau Pinang|Elektronik|
# Perkhidmatan dan pelancongan
Perbankan, pendidikan, kesihatan, logistik dan pelancongan. Di negara maju, sektor ini paling besar.
# Perdagangan antarabangsa
- **Eksport**: menjual ke luar negara. **Import**: membeli dari luar negara.
- **Imbangan dagangan** = eksport − import.
- **WTO** mengatur peraturan perdagangan dunia.
! Imbangan positif dipanggil **lebihan**. Imbangan negatif dipanggil **defisit**.
~ Negara tanpa bahan mentah masih boleh maju. Jepun dan Singapura mengimport bahan dan mengeksport barang bernilai tinggi.
? Mengapakah kilang simen dibina dekat kuari batu kapur?|Batu kapur berat, jadi kos pengangkutannya tinggi.`,
p: [
 { q: 'Apakah faktor lokasi utama bagi <b>{c}</b>?', o: 1, i: [['kilang simen dekat kuari', 'Bahan mentah'], ['kilang berhampiran pelabuhan', 'Pengangkutan'], ['Lembah Silikon dekat universiti', 'Teknologi dan pekerja mahir'], ['kilang roti dekat bandar besar', 'Pasaran']] },
 { q: 'Apakah imbangan dagangan jika <b>{c}</b>?', o: 1, i: [['eksport RM80 bilion dan import RM60 bilion', 'Lebihan RM20 bilion'], ['eksport RM50 bilion dan import RM70 bilion', 'Defisit RM20 bilion'], ['eksport RM90 bilion dan import RM40 bilion', 'Lebihan RM50 bilion'], ['eksport RM30 bilion dan import RM80 bilion', 'Defisit RM50 bilion']] },
 { q: 'Apakah jenis pertanian bagi <b>{c}</b>?', o: 1, i: [['padi huma untuk keluarga sendiri', 'Sara diri'], ['ladang sawit untuk eksport', 'Komersial'], ['gandum di Prairi dengan jentera besar', 'Bijirin luas'], ['tanaman dan lembu di satu ladang', 'Campuran']] } ],
tf: [['Eksport ditolak import memberikan imbangan dagangan.', 1, 'Positif bermaksud lebihan.'], ['Bayan Lepas terkenal dengan industri elektronik.', 1, 'Terletak di Pulau Pinang.'], ['Pertanian bijirin luas memerlukan ramai pekerja.', 0, 'Mesin digunakan secara meluas.'], ['Lembah Silikon terletak di Jerman.', 0, 'Lembah Silikon di California, Amerika Syarikat.'], ['Sektor perkhidmatan besar di kebanyakan negara maju.', 1, 'Perbankan, pendidikan dan kesihatan antara contohnya.'], ['Pelancong asing di Malaysia dikira sebagai import perkhidmatan.', 0, 'Perbelanjaan mereka ialah eksport perkhidmatan Malaysia.']],
k: [['Negara X hanya mengeksport koko. Harga koko jatuh separuh. Apakah pengajarannya?', 'Pelbagaikan ekonomi dan hasilkan coklat', ['Menanam koko lebih banyak', 'Menghentikan semua perdagangan', 'Menurunkan harga lagi'], 'Barang siap bernilai lebih tinggi dan lebih stabil.'],
 ['Syarikat cip memilih antara kawasan murah tanpa elektrik stabil dengan kawasan mahal berinfrastruktur baik. Yang manakah wajar?', 'Kawasan berinfrastruktur baik', ['Kawasan tanpa elektrik stabil', 'Mana-mana sahaja', 'Tengah hutan'], 'Gangguan elektrik merosakkan pengeluaran cip yang mahal.'],
 ['Automasi mengurangkan pekerja kilang. Apakah tindakan yang membantu pekerja?', 'Latihan kemahiran baharu', ['Melarang semua mesin', 'Menutup sekolah teknikal', 'Mengurangkan gaji semua orang'], 'Kemahiran baharu membolehkan mereka mengendalikan teknologi.']],
m: [['Hai, saya Snowy! Kedai ikan saya: jual <b>eksport</b>, beli <b>import</b>!', '🐟 ; 🚢'], ['Eksport lebih besar = <b>lebihan</b>. Import lebih besar = <b>defisit</b>.', '📈 ; 📉'], ['Kilang memilih tempat: <b>bahan, buruh, pasaran, jalan</b>.', '🏭 ; 📍']] },

{ id: 'kesanekonomi', icon: '🌫️', title: 'Kesan Kegiatan Ekonomi Terhadap Alam Sekitar',
n: `
# Kesan mengikut kegiatan
|Kegiatan|Kesan|
|Pertanian|Racun dan baja mencemarkan sungai, hutan ditebang|
|Perindustrian|Asap, sisa toksik, hujan asid|
|Perlombongan|Lombong terbiar, hakisan, air keruh|
|Pembalakan|Hakisan tanih, banjir, habitat musnah|
|Perikanan|Pukat tunda merosakkan terumbu karang|
|Pelancongan|Sampah, kerosakan karang, kesesakan|
|Pengangkutan|Gas rumah hijau dan bunyi|
# Istilah penting
- **Eutrofikasi**: baja masuk ke air, alga membiak, oksigen berkurang dan ikan mati.
- **Hujan asid**: hujan yang bercampur dengan sulfur dioksida dan nitrogen oksida.
- **Jerebu**: zarah halus akibat pembakaran.
- **Jejak karbon**: jumlah gas rumah hijau yang dihasilkan oleh seseorang atau kegiatan.
@eutro
# Langkah
- **Undang-undang**: Akta Kualiti Alam Sekeliling 1974.
- **EIA**: penilaian kesan alam sekitar **sebelum** projek dijalankan.
- **Teknologi hijau** dan penapis cerobong.
- **Pertanian mampan**: baja organik dan kawalan biologi.
- **Perjanjian antarabangsa**: Protokol Kyoto, Perjanjian Paris.
! **Pembangunan mampan** memenuhi keperluan hari ini tanpa menjejaskan generasi akan datang.
? Mengapakah hujan asid boleh jatuh di negara yang tidak mempunyai banyak kilang?|Angin membawa gas pencemar merentas sempadan.`,
sq: [['eutrofikasi', ['Baja masuk ke dalam tasik', 'Alga membiak dengan cepat', 'Cahaya terhalang', 'Tumbuhan air mati dan mereput', 'Oksigen berkurang dan ikan mati']]],
p: [
 { q: 'Apakah istilah bagi <b>{c}</b>?', i: [['pembiakan alga akibat baja dalam air', 'Eutrofikasi'], ['jumlah gas rumah hijau yang dihasilkan oleh seseorang', 'Jejak karbon'], ['hujan yang bercampur dengan sulfur dioksida', 'Hujan asid'], ['pembangunan yang menjaga keperluan generasi akan datang', 'Pembangunan mampan|pembangunan lestari']] },
 { q: 'Apakah kesan utama kegiatan <b>{c}</b>?', o: 1, i: [['perikanan dengan pukat tunda', 'Terumbu karang rosak'], ['pembakaran arang batu di kilang', 'Hujan asid'], ['pembalakan di lereng bukit', 'Hakisan tanih'], ['penggunaan baja kimia berlebihan', 'Eutrofikasi']] },
 { q: 'Apakah <b>{c}</b>?', o: 1, i: [['kajian yang dibuat sebelum projek besar dijalankan', 'EIA'], ['perjanjian iklim yang diterima pada tahun 2015', 'Perjanjian Paris'], ['akta alam sekitar Malaysia tahun 1974', 'Akta Kualiti Alam Sekeliling'], ['perjanjian iklim yang diterima pada tahun 1997', 'Protokol Kyoto']] } ],
tf: [['EIA dijalankan sebelum projek bermula.', 1, 'Kesan boleh dikenal pasti dan dikurangkan.'], ['Eutrofikasi menambah oksigen untuk ikan.', 0, 'Pereputan alga mengurangkan oksigen.'], ['Pencemaran udara boleh merentas sempadan.', 1, 'Angin membawa zarah dan gas.'], ['Pukat tunda menjaga terumbu karang.', 0, 'Pukat tunda merosakkan dasar laut.'], ['Pelancongan boleh merosakkan alam jika tidak dikawal.', 1, 'Pelancong yang terlalu ramai menambah sampah dan kerosakan.'], ['Pembangunan mampan menolak semua kegiatan ekonomi.', 0, 'Pembangunan mampan mengimbangi ekonomi, masyarakat dan alam.']],
k: [['Ikan mati di tasik berhampiran ladang selepas hujan lebat. Apakah siasatan pertama?', 'Menguji kandungan baja dan oksigen dalam air', ['Mengira kereta di jalan', 'Mengukur suhu di puncak gunung', 'Menukar jenis ikan'], 'Hujan mungkin membawa baja ke tasik.'],
 ['Pulau pelancongan menerima 5 000 pelawat sehari, tetapi terumbu karangnya semakin rosak. Apakah langkah yang wajar?', 'Mengehadkan pelawat dan mengenakan yuran pemuliharaan', ['Menambah pelawat', 'Memberi makan ikan setiap hari', 'Menjual karang sebagai cenderamata'], 'Bilangan pelawat perlu dalam had keupayaan alam.'],
 ['Kilang mendakwa memasang penapis terlalu mahal. Apakah hujah terbaik untuk membalasnya?', 'Kos rawatan kesihatan dan pembersihan lebih tinggi', ['Penapis menambah asap', 'Asap baik untuk pokok', 'Kilang tidak perlu untung'], 'Mencegah lebih murah daripada memulihkan.']],
m: [['Hai, saya Snowy! Ekonomi maju, alam pun mesti <b>sihat</b>!', '🏭 ; 💚 ; 🌳'], ['Baja + tasik = alga banyak, <b>ikan mati</b>.', '🧪 ; 🟢 ; 🐟❌'], ['<b>EIA</b> dahulu, bina kemudian!', '📋 ; ➡️ ; 🏗️']] },

{ id: 'kerjalapangan5', icon: '🔬', title: 'Kerja Lapangan',
n: `
Kajian Tingkatan 5 memerlukan **analisis** dan **rumusan** yang lebih mendalam.
# Aliran kajian
Masalah ➜ objektif ➜ kaedah ➜ data ➜ analisis ➜ rumusan ➜ cadangan
# Kaedah persampelan
|Kaedah|Penerangan|
|**Rawak**|Setiap orang mempunyai peluang yang sama|
|**Sistematik**|Setiap orang ke-10, contohnya|
|**Berstrata**|Mengikut kumpulan umur atau jantina|
# Menganalisis data
- **Min** = jumlah ÷ bilangan data.
- **Mod**: nilai yang paling kerap.
- **Median**: nilai tengah selepas disusun.
- **Peratus perubahan** = (nilai baharu − nilai lama) ÷ nilai lama × 100.
# Menulis rumusan
- Jawab setiap objektif.
- Sokong dengan data.
- Nyatakan **batasan kajian**, contohnya masa dan bilangan responden.
- Beri cadangan yang boleh dilaksanakan.
# Rujukan
Tulis pengarang, tahun, tajuk dan penerbit atau alamat laman web.
! Korelasi tidak bermaksud sebab. Dua perkara yang berubah serentak mungkin berpunca daripada perkara ketiga.
? Mengapakah batasan kajian perlu ditulis?|Pembaca dapat menilai sejauh mana keputusan boleh dipercayai.`,
sq: [['menjalankan kajian', ['Kenal pasti masalah', 'Tetapkan objektif', 'Pilih kaedah dan sampel', 'Kumpul data', 'Analisis data', 'Tulis rumusan dan cadangan']]],
p: [
 { q: 'Bagi data 4, 6, 6, 8, 11, apakah <b>{c}</b>?', o: 1, i: [['min', '7', '35 ÷ 5 = 7.'], ['mod', '6', '6 muncul dua kali.'], ['julat', '7', '11 − 4 = 7.'], ['jumlah', '35', '4 + 6 + 6 + 8 + 11 = 35.']], x: ['8', '5'] },
 { q: 'Berapakah peratus perubahan jika <b>{c}</b>?', o: 1, i: [['pelawat naik dari 200 ke 250', 'Naik 25%', '50 ÷ 200 × 100 = 25.'], ['pelawat turun dari 400 ke 300', 'Turun 25%', '100 ÷ 400 × 100 = 25.'], ['kereta naik dari 50 ke 100', 'Naik 100%', '50 ÷ 50 × 100 = 100.'], ['sampah turun dari 80 kg ke 40 kg', 'Turun 50%', '40 ÷ 80 × 100 = 50.']] },
 { q: 'Apakah kaedah persampelan bagi <b>{c}</b>?', i: [['memilih setiap pelanggan yang kesepuluh', 'Sistematik|persampelan sistematik'], ['mencabut nama daripada kotak', 'Rawak|persampelan rawak'], ['memilih 20 orang daripada setiap kumpulan umur', 'Berstrata|persampelan berstrata']], x: ['Bola salji'] } ],
tf: [['Median ialah nilai tengah selepas data disusun.', 1, 'Data mesti disusun dahulu.'], ['Mod ialah nilai yang paling besar.', 0, 'Mod ialah nilai yang paling kerap.'], ['Rumusan perlu disokong oleh data.', 1, 'Tanpa data, rumusan hanya pendapat.'], ['Dua perkara yang berubah serentak pasti saling menyebabkan.', 0, 'Mungkin ada faktor ketiga.'], ['Batasan kajian patut disembunyikan.', 0, 'Batasan perlu dinyatakan dengan jujur.'], ['Persampelan rawak memberi peluang yang sama kepada semua.', 1, 'Ini mengurangkan berat sebelah.']],
k: [['Kajian mendapati jualan ais krim dan kes lemas naik pada bulan yang sama. Apakah tafsiran terbaik?', 'Cuaca panas mungkin mempengaruhi kedua-duanya', ['Ais krim menyebabkan lemas', 'Lemas menyebabkan jualan ais krim', 'Data itu pasti palsu'], 'Lebih ramai orang makan ais krim dan berenang apabila panas.'],
 ['Kamu menjalankan soal selidik pada pukul 10 pagi hari bekerja di sebuah taman. Siapakah yang mungkin kurang diwakili?', 'Orang yang bekerja dan murid sekolah', ['Pesara', 'Suri rumah', 'Penjaga bayi'], 'Mereka berada di tempat kerja atau sekolah pada waktu itu.'],
 ['Cadangan manakah paling baik untuk masalah sampah di sungai kajian?', 'Memasang perangkap sampah di tiga tempat yang dikenal pasti', ['Semua orang mesti jadi baik', 'Sungai dipindahkan', 'Berharap sampah hilang'], 'Cadangan yang baik khusus, boleh dilaksanakan dan berasaskan data.']],
m: [['Hai, saya Snowy! Kamu sudah hampir jadi <b>ahli geografi</b>!', '🎓 ; 🌍'], ['<b>Min</b> purata. <b>Mod</b> paling kerap. <b>Median</b> tengah.', '➗ ; 🔁 ; 🎯'], ['Terima kasih belajar dengan saya! <b>Semoga berjaya SPM!</b>', '😻 ; 🏆']] },
];
