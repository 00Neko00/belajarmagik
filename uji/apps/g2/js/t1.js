/* Kandungan Tingkatan 1 (KSSM Geografi). Nota dan soalan ditulis sendiri.
   n nota, sq urutan proses [nama, [langkah]], p kumpulan petunjuk → jawapan (x = jawapan salah tambahan), tf [ayat, 1 betul / 0 salah, sebab], k KBAT [soalan, jawapan, [salah], sebab], m kad Snowy [ayat, gambar]. Lihat js/engine.js. */
window.GG = window.GG || {};
window.GG[1] = [
{ id: 'arah', icon: '🧭', title: 'Arah Mata Angin dan Bearing Sudutan',
n: `
**Arah** memberitahu kita ke mana sesuatu tempat terletak dari tempat kita berdiri. Peta menggunakan **lapan arah mata angin**.
@kompas
# Lapan arah dan bearing sudutan
|Arah|Bearing|Arah|Bearing|
|Utara|**0° / 360°**|Selatan|**180°**|
|Timur Laut|**45°**|Barat Daya|**225°**|
|Timur|**90°**|Barat|**270°**|
|Tenggara|**135°**|Barat Laut|**315°**|
# Mencari arah dengan matahari
- Matahari **terbit di sebelah timur** dan **terbenam di sebelah barat**.
- Pada waktu pagi, hadapkan badan ke arah matahari. Di hadapan ialah timur, di belakang barat, di kiri utara dan di kanan selatan.
# Mencari arah dengan kompas
Letakkan kompas di tempat rata dan jauh daripada besi atau magnet. Jarum kompas sentiasa menunjuk ke arah **utara magnet**.
# Mengukur bearing sudutan
Bearing sudutan diukur **ikut arah jam** dari garisan utara, dengan jangka sudut.
! Kata kunci **"dari"** menunjukkan titik mula. "Bearing B **dari** A" bermaksud garisan utara dilukis di A.
~ Jangan ukur lawan arah jam. Bearing sentiasa bermula dari utara dan mengikut arah jam.
? Jika bearing B dari A ialah 60°, berapakah bearing A dari B?|60° + 180° = 240°. Arah balik sentiasa berbeza 180°.`,
sq: [['mengukur bearing B dari A', ['Tandakan titik A dan B', 'Sambungkan A dengan B', 'Lukis garisan utara di A', 'Letakkan jangka sudut di A', 'Baca sudut ikut arah jam']]],
p: [
 { q: 'Apakah arah mata angin yang mempunyai bearing sudutan <b>{c}</b>?', i: [['0° atau 360°', 'Utara'], ['45°', 'Timur Laut'], ['90°', 'Timur'], ['135°', 'Tenggara'], ['180°', 'Selatan'], ['225°', 'Barat Daya'], ['270°', 'Barat'], ['315°', 'Barat Laut']] },
 { q: 'Berapakah bearing sudutan bagi arah <b>{c}</b>?', o: 1, i: [['Tenggara', '135°'], ['Barat Daya', '225°'], ['Barat Laut', '315°'], ['Timur Laut', '45°'], ['Barat', '270°'], ['Timur', '90°']] },
 { q: 'Bearing B dari A ialah <b>{c}</b>. Berapakah bearing A dari B?', o: 1, i: [['30°', '210°', '30° + 180° = 210°.'], ['120°', '300°', '120° + 180° = 300°.'], ['200°', '20°', '200° − 180° = 20°.'], ['290°', '110°', '290° − 180° = 110°.']] } ],
tf: [['Bearing sudutan diukur mengikut arah jam dari utara.', 1, 'Itulah peraturan bagi semua bearing.'], ['Matahari terbenam di sebelah timur.', 0, 'Matahari terbit di timur dan terbenam di barat.'], ['Jarum kompas menunjuk ke arah utara magnet.', 1, 'Jarum kompas tertarik kepada medan magnet Bumi.'], ['Tenggara terletak di antara timur dengan utara.', 0, 'Tenggara di antara timur dengan selatan.'], ['Barat Daya terletak di antara selatan dengan barat.', 1, 'Bearingnya 225°.'], ['Kompas paling tepat apabila diletakkan di sebelah magnet.', 0, 'Magnet dan besi mengganggu jarum kompas.']],
k: [['Kamu sesat pada waktu pagi tanpa kompas dan telefon. Kampung terletak di sebelah utara. Apakah yang patut dibuat?', 'Hadap ke matahari, kemudian berjalan ke arah kiri', ['Berjalan terus ke arah matahari', 'Berjalan membelakangi matahari', 'Hadap ke matahari, kemudian berjalan ke arah kanan'], 'Pada waktu pagi matahari di timur. Jika kita menghadap timur, utara di sebelah kiri.'],
 ['Sebuah kapal menghantar isyarat kecemasan dengan arah "timur" sahaja. Mengapakah bearing sudutan lebih berguna kepada penyelamat?', 'Bearing memberi arah yang lebih tepat', ['Bearing menunjukkan nama kapal', 'Bearing lebih pendek untuk disebut', 'Bearing menunjukkan kedalaman laut'], 'Lapan arah terlalu umum, sedangkan bearing menunjukkan arah tepat hingga satu darjah.'],
 ['Masjid terletak pada bearing 90° dari sekolah. Klinik terletak pada bearing 270° dari sekolah. Apakah kesimpulan yang betul?', 'Sekolah terletak di antara klinik dengan masjid', ['Klinik terletak di antara sekolah dengan masjid', 'Masjid dan klinik di tempat yang sama', 'Klinik terletak di utara sekolah'], 'Masjid di timur dan klinik di barat, jadi sekolah di tengah.']],
m: [['Hai, saya <b>Snowy</b>! Saya sesat! Mana satu utara?', '🐱 ; 🧭 ; ❓'], ['Matahari <b>terbit di timur</b> dan <b>terbenam di barat</b>. Itu kompas percuma!', '🌅 ; ➡️ ; 🌇'], ['<b>Bearing</b> diukur <b>ikut arah jam</b> dari utara. Timur 90°, selatan 180°, barat 270°.', '⬆️ ; 🕒 ; 📐']] },

{ id: 'kedudukan', icon: '📍', title: 'Kedudukan',
n: `
**Kedudukan** ialah tempat sesuatu berada di permukaan Bumi. Ada dua cara untuk menyatakannya.
# Kedudukan relatif
Kedudukan sesuatu tempat **berbanding dengan tempat lain**. Contohnya, Pejabat Pos terletak di **sebelah timur** sekolah, kira-kira 200 meter.
# Latitud dan longitud
@latlong
|Garisan|Ciri|Garisan penting|
|**Latitud**|Garisan melintang, dari barat ke timur. Mengukur jarak sudut ke **utara atau selatan** Khatulistiwa|**Khatulistiwa 0°**|
|**Longitud**|Garisan menegak, dari Kutub Utara ke Kutub Selatan. Mengukur jarak sudut ke **timur atau barat** Meridian Pangkal|**Meridian Pangkal 0°**, melalui Greenwich|
# Garisan latitud khas
- **Garisan Sartan**: 23½° U
- **Garisan Jadi**: 23½° S
- **Bulatan Artik**: 66½° U
- **Bulatan Antartik**: 66½° S
# Kedudukan Malaysia
Malaysia terletak kira-kira di antara latitud **1° U hingga 7° U** dan longitud **100° T hingga 119° T**.
! Tulis **latitud dahulu**, kemudian longitud. Contoh: Kuala Lumpur 3° U 102° T.
* **La**titud **la**yang baring, **long**itud berdiri panjang.
? Mengapakah Malaysia panas sepanjang tahun?|Malaysia dekat dengan Khatulistiwa, jadi matahari hampir tegak pada waktu tengah hari sepanjang tahun.`,
p: [
 { q: 'Apakah garisan yang <b>{c}</b>?', i: [['berada pada latitud 0°', 'Khatulistiwa'], ['berada pada longitud 0° dan melalui Greenwich', 'Meridian Pangkal|garis meridian pangkal'], ['berada pada latitud 23½° U', 'Garisan Sartan|sartan'], ['berada pada latitud 23½° S', 'Garisan Jadi|jadi'], ['berada pada latitud 66½° U', 'Bulatan Artik|artik'], ['berada pada latitud 66½° S', 'Bulatan Antartik|antartik']] },
 { q: 'Apakah istilah bagi <b>{c}</b>?', x: ['Bearing sudutan'], i: [['garisan melintang yang mengukur jarak ke utara atau selatan Khatulistiwa', 'Latitud'], ['garisan menegak yang mengukur jarak ke timur atau barat Meridian Pangkal', 'Longitud'], ['kedudukan sesuatu tempat berbanding dengan tempat lain', 'Kedudukan relatif|relatif']] } ],
tf: [['Latitud ditulis sebelum longitud.', 1, 'Contohnya 3° U 102° T.'], ['Semua garisan longitud bertemu di kutub.', 1, 'Garisan longitud bermula dan berakhir di Kutub Utara dan Kutub Selatan.'], ['Khatulistiwa ialah garisan longitud.', 0, 'Khatulistiwa ialah garisan latitud 0°.'], ['Malaysia terletak di hemisfera selatan.', 0, 'Malaysia di utara Khatulistiwa.'], ['Meridian Pangkal melalui Greenwich di London.', 1, 'Longitudnya 0°.'], ['Latitud paling besar ialah 180°.', 0, 'Latitud paling besar ialah 90°, iaitu di kutub.']],
k: [['Dua buah kapal menyatakan kedudukan "di barat Pulau Tioman". Apakah masalah dengan maklumat itu?', 'Kedudukan relatif tidak menunjukkan titik yang tepat', ['Pulau Tioman tiada latitud', 'Barat bukan satu arah', 'Kapal tidak boleh guna peta'], 'Kawasan di barat pulau itu luas. Latitud dan longitud memberi titik yang tepat.'],
 ['Tempat P berada pada 60° U dan tempat Q pada 5° U. Apakah perbezaan yang paling mungkin?', 'Q lebih panas daripada P', ['P lebih panas daripada Q', 'P dan Q sama panas', 'Q mengalami musim sejuk bersalji'], 'Q dekat dengan Khatulistiwa, jadi menerima cahaya matahari yang lebih tegak.'],
 ['Mengapakah aplikasi e-hailing menggunakan latitud dan longitud?', 'Setiap tempat mempunyai koordinat yang tersendiri', ['Koordinat menunjukkan harga tambang', 'Koordinat menunjukkan nama pemandu', 'Koordinat sentiasa berubah setiap jam'], 'Tiada dua tempat yang mempunyai latitud dan longitud yang sama.']],
m: [['Hai, saya Snowy! Di manakah rumah kamu? Di sebelah kedai? Itu <b>kedudukan relatif</b>!', '🏠 ; 🏪'], ['<b>Latitud</b> garisan melintang. <b>Longitud</b> garisan menegak. Bersilang, dan jumpa tempatnya!', '➖ ; ➕ ; 📍'], ['Latitud 0° ialah <b>Khatulistiwa</b>. Malaysia dekat sahaja, sebab itu panas!', '🌍 ; ☀️ ; 🥵']] },

{ id: 'petalakar', icon: '✏️', title: 'Peta Lakar',
n: `
**Peta lakar** ialah peta ringkas yang dilukis dengan tangan. Peta ini tidak mengikut skala yang tepat tetapi menunjukkan ciri penting sesuatu kawasan.
# Ciri peta lakar yang lengkap
|Ciri|Kegunaan|
|**Tajuk**|Memberitahu isi peta|
|**Arah mata angin**|Menunjukkan utara|
|**Petunjuk**|Menerangkan maksud simbol|
|**Simbol**|Mewakili ciri sebenar di atas peta|
|**Bingkai**|Garisan di sekeliling peta|
# Jenis simbol
- **Simbol titik**: sekolah, masjid, balai polis
- **Simbol garisan**: jalan raya, sungai, landasan kereta api
- **Simbol kawasan**: paya, hutan, sawah
# Pandang darat
|Pandang darat fizikal|Pandang darat budaya|
|Terjadi secara **semula jadi**|**Dibina atau diubah** oleh manusia|
|Sungai, bukit, tasik, hutan, pantai|Jalan raya, sekolah, jambatan, ladang, kampung|
# Warna biasa pada peta
Biru untuk air, hijau untuk tumbuh-tumbuhan, perang untuk tanah tinggi dan merah untuk jalan raya utama.
~ Ladang kelapa sawit ialah pandang darat **budaya**, walaupun terdiri daripada pokok, kerana ditanam oleh manusia.
? Adakah tasik empangan pandang darat fizikal atau budaya?|Budaya, kerana tasik itu terbentuk apabila manusia membina empangan.`,
sq: [['melukis peta lakar', ['Perhatikan kawasan sekitar', 'Lukis bingkai dan jalan utama', 'Tandakan bangunan dengan simbol', 'Tambah petunjuk dan arah utara', 'Tulis tajuk peta']]],
p: [
 { q: 'Apakah ciri peta yang <b>{c}</b>?', i: [['menerangkan maksud simbol', 'Petunjuk'], ['memberitahu isi peta', 'Tajuk'], ['menjadi garisan di sekeliling peta', 'Bingkai'], ['mewakili sekolah atau sungai di atas peta', 'Simbol'], ['menunjukkan utara', 'Arah mata angin|arah']] },
 { q: 'Apakah jenis simbol yang sesuai untuk <b>{c}</b>?', o: 1, x: ['Simbol angka'], i: [['landasan kereta api', 'Simbol garisan'], ['balai polis', 'Simbol titik'], ['kawasan paya', 'Simbol kawasan']] },
 { q: 'Antara berikut, yang manakah <b>{c}</b>?', o: 1, x: ['Jambatan', 'Lebuh raya', 'Ladang getah'], i: [['pandang darat fizikal', 'Sungai|Bukit', 'Sungai terjadi secara semula jadi.']] },
 { q: 'Antara berikut, yang manakah <b>{c}</b>?', o: 1, x: ['Bukit', 'Pantai', 'Gua'], i: [['pandang darat budaya', 'Jambatan', 'Jambatan dibina oleh manusia.']] } ],
tf: [['Peta lakar mesti dilukis mengikut skala yang tepat.', 0, 'Peta lakar ialah lakaran ringkas tanpa skala tepat.'], ['Petunjuk menerangkan maksud simbol pada peta.', 1, 'Tanpa petunjuk, simbol sukar difahami.'], ['Hutan ialah pandang darat fizikal.', 1, 'Hutan tumbuh secara semula jadi.'], ['Ladang kelapa sawit ialah pandang darat fizikal.', 0, 'Ladang ditanam oleh manusia, jadi ia pandang darat budaya.'], ['Warna biru biasanya mewakili air.', 1, 'Contohnya sungai, tasik dan laut.'], ['Jalan raya diwakili oleh simbol titik.', 0, 'Jalan raya menggunakan simbol garisan.']],
k: [['Rakan baharu mahu ke rumah kamu dengan peta lakar yang kamu lukis. Apakah maklumat yang paling membantu?', 'Mercu tanda yang mudah dilihat dan nama jalan', ['Bilangan pokok di setiap rumah', 'Warna langsir setiap rumah', 'Nama semua jiran'], 'Mercu tanda membantu orang mengesahkan laluan.'],
 ['Peta lakar seorang murid tidak mempunyai petunjuk. Apakah akibatnya?', 'Pembaca mungkin salah faham maksud simbol', ['Peta tidak boleh dilipat', 'Arah utara akan berubah', 'Sungai tidak boleh dilukis'], 'Petunjuk ialah kunci untuk membaca simbol.'],
 ['Peta sebuah kampung pada tahun 1980 menunjukkan paya. Peta tahun 2020 menunjukkan taman perumahan. Apakah yang telah berlaku?', 'Pandang darat fizikal berubah menjadi budaya', ['Pandang darat budaya berubah menjadi fizikal', 'Kampung itu berpindah tempat', 'Peta tahun 1980 salah'], 'Manusia menebus guna paya untuk membina rumah.']],
m: [['Hai, saya Snowy! Jom lukis peta ke rumah nenek!', '🐱 ; ✏️ ; 👵'], ['Peta lengkap ada <b>tajuk, arah, petunjuk, simbol</b> dan <b>bingkai</b>.', '🗺️ ; 🧭 ; 🔑'], ['<b>Fizikal</b> terjadi sendiri, seperti sungai. <b>Budaya</b> dibuat oleh manusia, seperti jambatan.', '🏞️ ; 🌉']] },

{ id: 'petamalaysia', icon: '🇲🇾', title: 'Lakaran Peta Malaysia',
n: `
Malaysia terdiri daripada **13 buah negeri** dan **3 Wilayah Persekutuan**. Laut China Selatan memisahkan Semenanjung Malaysia dengan Sabah dan Sarawak.
@negeri
# Negeri dan ibu negeri
|Negeri|Ibu negeri|Negeri|Ibu negeri|
|Perlis|**Kangar**|Johor|**Johor Bahru**|
|Kedah|**Alor Setar**|Pahang|**Kuantan**|
|Pulau Pinang|**George Town**|Terengganu|**Kuala Terengganu**|
|Perak|**Ipoh**|Kelantan|**Kota Bharu**|
|Selangor|**Shah Alam**|Sabah|**Kota Kinabalu**|
|Negeri Sembilan|**Seremban**|Sarawak|**Kuching**|
|Melaka|**Bandaraya Melaka**|||
# Wilayah Persekutuan
- **Kuala Lumpur**: ibu negara
- **Putrajaya**: pusat pentadbiran Kerajaan Persekutuan
- **Labuan**: pulau di luar pantai Sabah, pusat kewangan luar pesisir
# Perairan di sekitar Malaysia
Selat Melaka di barat Semenanjung, Selat Johor di selatan, Laut China Selatan di tengah, Laut Sulu dan Laut Sulawesi berhampiran Sabah.
# Negara jiran
Thailand di utara Semenanjung, Singapura di selatan, Brunei di antara daerah Sarawak dan Indonesia di selatan Sabah dan Sarawak.
* Buka halaman **🗺️ Peta** untuk berlatih mencari negeri pada peta sebenar.
~ Kuala Lumpur ialah ibu negara. **Putrajaya** ialah pusat pentadbiran.
? Negeri manakah yang tidak mempunyai pantai?|Tiada. Semua 13 buah negeri mempunyai pantai. Perak dan Pahang juga ada pantai.`,
p: [
 { q: 'Apakah ibu negeri <b>{c}</b>?', i: [['Perlis', 'Kangar'], ['Kedah', 'Alor Setar'], ['Pulau Pinang', 'George Town|georgetown'], ['Perak', 'Ipoh'], ['Selangor', 'Shah Alam'], ['Negeri Sembilan', 'Seremban'], ['Johor', 'Johor Bahru'], ['Pahang', 'Kuantan'], ['Terengganu', 'Kuala Terengganu'], ['Kelantan', 'Kota Bharu'], ['Sabah', 'Kota Kinabalu'], ['Sarawak', 'Kuching']] },
 { q: 'Namakan perairan yang <b>{c}</b>.', i: [['terletak di barat Semenanjung Malaysia', 'Selat Melaka'], ['memisahkan Semenanjung Malaysia dengan Sabah dan Sarawak', 'Laut China Selatan'], ['memisahkan Johor dengan Singapura', 'Selat Johor|selat tebrau'], ['terletak di timur laut Sabah', 'Laut Sulu']] },
 { q: 'Namakan Wilayah Persekutuan yang menjadi <b>{c}</b>.', x: ['Langkawi'], i: [['ibu negara Malaysia', 'Kuala Lumpur|kl'], ['pusat pentadbiran Kerajaan Persekutuan', 'Putrajaya'], ['pusat kewangan luar pesisir', 'Labuan']] } ],
tf: [['Malaysia mempunyai 13 buah negeri.', 1, 'Terdapat juga 3 Wilayah Persekutuan.'], ['Putrajaya ialah ibu negara Malaysia.', 0, 'Ibu negara ialah Kuala Lumpur. Putrajaya pusat pentadbiran.'], ['Labuan ialah sebuah pulau.', 1, 'Labuan terletak di luar pantai Sabah.'], ['Sarawak ialah negeri terbesar di Malaysia.', 1, 'Keluasannya kira-kira 124 450 km².'], ['Perak bersempadan dengan Singapura.', 0, 'Johor paling hampir dengan Singapura.'], ['Thailand terletak di selatan Semenanjung Malaysia.', 0, 'Thailand terletak di utara.']],
k: [['Mengapakah pusat pentadbiran kerajaan dipindahkan dari Kuala Lumpur ke Putrajaya?', 'Untuk mengurangkan kesesakan di Kuala Lumpur', ['Kerana Kuala Lumpur bukan ibu negara lagi', 'Kerana Putrajaya terletak di tepi laut', 'Kerana Kuala Lumpur tiada bangunan'], 'Bandar terancang memberi ruang yang lebih teratur kepada pejabat kerajaan.'],
 ['Apakah cabaran utama apabila Laut China Selatan memisahkan dua bahagian Malaysia?', 'Kos dan masa pengangkutan lebih tinggi', ['Rakyat menggunakan mata wang berbeza', 'Iklim kedua-dua bahagian sangat berbeza', 'Tiada perhubungan antara dua bahagian'], 'Barang dan penumpang perlu dibawa dengan kapal atau kapal terbang.'],
 ['Mengapakah Selat Melaka penting kepada Malaysia?', 'Selat itu laluan kapal dagang yang sibuk', ['Selat itu paling dalam di dunia', 'Selat itu membekalkan air minum', 'Selat itu tidak dilalui kapal asing'], 'Selat Melaka menghubungkan Lautan Hindi dengan Laut China Selatan.']],
m: [['Hai, saya Snowy! Malaysia ada <b>13 negeri</b> dan <b>3 Wilayah Persekutuan</b>.', '🇲🇾 ; 1️⃣3️⃣ ; ➕ ; 3️⃣'], ['<b>Kuala Lumpur</b> ibu negara. <b>Putrajaya</b> pusat pentadbiran. <b>Labuan</b> sebuah pulau.', '🏙️ ; 🏛️ ; 🏝️'], ['Paling kecil <b>Perlis</b>, paling besar <b>Sarawak</b>. Cuba cari di halaman Peta!', '🤏 ; 🐘 ; 🗺️']] },

{ id: 'bumi', icon: '🌍', title: 'Bumi',
n: `
# Empat sistem fizikal Bumi
|Sistem|Maksud|
|**Atmosfera**|Lapisan udara dan gas di sekeliling Bumi|
|**Litosfera**|Lapisan batuan dan tanah yang keras|
|**Hidrosfera**|Semua air: lautan, sungai, tasik dan ais|
|**Biosfera**|Ruang tempat hidupan tinggal|
# Struktur Bumi
@struktur
- **Kerak**: lapisan paling luar dan paling nipis.
- **Mantel**: lapisan paling tebal, kira-kira 2 900 km. Batuannya panas dan sebahagiannya boleh mengalir sangat perlahan.
- **Teras luar**: cecair besi dan nikel yang sangat panas.
- **Teras dalam**: pepejal kerana tekanan terlalu tinggi.
# Benua dan lautan
- **Tujuh benua**: Asia, Afrika, Amerika Utara, Amerika Selatan, Antartika, Eropah dan Australia (Oceania).
- **Lima lautan**: Pasifik, Atlantik, Hindi, Selatan dan Artik.
- Asia ialah benua terbesar. Lautan Pasifik ialah lautan terbesar.
# Pergerakan plat kerak Bumi
Kerak Bumi terbahagi kepada beberapa **plat** yang bergerak perlahan. Pergerakan ini boleh menyebabkan **gempa bumi, letusan gunung berapi, tsunami** dan pembentukan **gunung lipat**.
! Kira-kira **71%** permukaan Bumi diliputi air.
? Mengapakah Malaysia jarang mengalami gempa bumi kuat?|Malaysia terletak di atas plat Eurasia dan tidak betul-betul di sempadan plat. Gegaran boleh dirasai apabila gempa berlaku di Sumatera, dan Sabah pernah mengalami gempa pada tahun 2015.`,
sq: [['lapisan Bumi dari luar ke dalam', ['Kerak', 'Mantel', 'Teras luar', 'Teras dalam']]],
p: [
 { q: 'Apakah sistem fizikal Bumi yang terdiri daripada <b>{c}</b>?', i: [['lapisan udara dan gas', 'Atmosfera'], ['batuan dan tanah yang keras', 'Litosfera'], ['semua air seperti lautan dan sungai', 'Hidrosfera'], ['ruang tempat hidupan tinggal', 'Biosfera']] },
 { q: 'Apakah lapisan Bumi yang <b>{c}</b>?', i: [['paling nipis dan berada di luar', 'Kerak|kerak bumi'], ['paling tebal', 'Mantel'], ['terdiri daripada cecair besi dan nikel', 'Teras luar'], ['berbentuk pepejal di pusat Bumi', 'Teras dalam']] },
 { q: 'Namakan <b>{c}</b>.', o: 1, x: ['Australia', 'Lautan Hindi'], i: [['benua terbesar di dunia', 'Asia'], ['lautan terbesar di dunia', 'Lautan Pasifik|pasifik'], ['benua yang diliputi ais di Kutub Selatan', 'Antartika']] } ],
tf: [['Mantel ialah lapisan Bumi yang paling tebal.', 1, 'Tebalnya kira-kira 2 900 km.'], ['Teras dalam Bumi berbentuk cecair.', 0, 'Teras dalam pepejal kerana tekanan sangat tinggi. Teras luar yang cecair.'], ['Terdapat tujuh benua di dunia.', 1, 'Asia, Afrika, Amerika Utara, Amerika Selatan, Antartika, Eropah dan Australia.'], ['Hidrosfera ialah lapisan udara.', 0, 'Lapisan udara ialah atmosfera. Hidrosfera ialah air.'], ['Gempa bumi di dasar laut boleh mencetuskan tsunami.', 1, 'Dasar laut yang bergerak menolak air laut.'], ['Plat kerak Bumi tidak bergerak.', 0, 'Plat bergerak beberapa sentimeter setahun.']],
k: [['Selepas gempa bumi kuat, air laut tiba-tiba surut jauh dari pantai. Apakah tindakan terbaik?', 'Segera naik ke tempat tinggi', ['Kutip ikan di pantai', 'Naik bot ke tengah laut dari pantai', 'Tunggu di tepi pantai untuk melihat'], 'Air yang surut mendadak ialah tanda awal tsunami.'],
 ['Jika hidrosfera tercemar dengan teruk, sistem manakah yang paling cepat menerima kesan?', 'Biosfera', ['Teras Bumi', 'Mantel', 'Litosfera di dasar kerak'], 'Tumbuhan, haiwan dan manusia memerlukan air bersih untuk hidup.'],
 ['Mengapakah manusia masih tinggal berhampiran gunung berapi?', 'Tanah lava yang terluluhawa sangat subur', ['Gunung berapi tidak pernah meletus', 'Udara di situ paling bersih', 'Rumah di situ tidak boleh rosak'], 'Tanah volkanik subur untuk pertanian, contohnya di Pulau Jawa.']],
m: [['Hai, saya Snowy! Bumi macam telur: ada kulit, ada putih, ada kuning!', '🥚 ; 🌍'], ['Dari luar: <b>kerak, mantel, teras luar, teras dalam</b>.', '=Kerak ➜ Mantel ➜ Teras'], ['Empat sistem: <b>atmosfera</b> udara, <b>litosfera</b> batuan, <b>hidrosfera</b> air, <b>biosfera</b> hidupan.', '💨 ; 🪨 ; 💧 ; 🌱']] },

{ id: 'bentukmuka', icon: '⛰️', title: 'Bentuk Muka Bumi di Malaysia',
n: `
# Empat bentuk muka bumi utama
|Bentuk|Ketinggian dari aras laut|Contoh|
|**Tanah tinggi**|Lebih 180 meter|Banjaran Titiwangsa, Cameron Highlands|
|**Tanah pamah**|Kurang 180 meter|Dataran Kedah-Perlis, Dataran Kelantan|
|**Pinggir laut**|Tempat darat bertemu laut|Pantai Batu Feringghi, Tanjung Piai|
|**Pulau**|Daratan yang dikelilingi air|Pulau Langkawi, Pulau Tioman|
# Banjaran dan puncak penting
- **Banjaran Titiwangsa**: tulang belakang Semenanjung Malaysia.
- **Banjaran Crocker** di Sabah. **Gunung Kinabalu (4 095 m)** ialah puncak tertinggi di Malaysia.
- **Gunung Tahan (2 187 m)** di Pahang ialah puncak tertinggi di Semenanjung.
- **Gunung Mulu** di Sarawak terkenal dengan gua batu kapur.
# Dua jenis pantai
- **Pantai barat Semenanjung**: ombak lebih tenang, banyak **pantai berlumpur** dan paya bakau.
- **Pantai timur Semenanjung**: terdedah kepada Laut China Selatan, banyak **pantai berpasir**.
# Kepentingan
|Bentuk|Kepentingan|
|Tanah tinggi|Kawasan tadahan hujan, pelancongan, tanaman hawa sederhana seperti teh dan sayur|
|Tanah pamah|Petempatan, padi, kelapa sawit, perindustrian|
|Pinggir laut dan pulau|Perikanan, pelabuhan, pelancongan|
! Suhu menurun kira-kira **6.5 °C** bagi setiap kenaikan **1 000 meter**.
~ Gunung Tahan ialah yang tertinggi **di Semenanjung**, bukan di Malaysia.
? Mengapakah kebanyakan bandar besar terletak di tanah pamah?|Tanah rata lebih mudah dan murah untuk membina rumah, jalan raya dan kilang.`,
p: [
 { q: 'Apakah bentuk muka bumi yang <b>{c}</b>?', i: [['berketinggian lebih 180 meter dari aras laut', 'Tanah tinggi'], ['berketinggian kurang 180 meter dari aras laut', 'Tanah pamah'], ['menjadi tempat darat bertemu laut', 'Pinggir laut|pinggir pantai'], ['dikelilingi air', 'Pulau']] },
 { q: 'Namakan <b>{c}</b>.', i: [['puncak tertinggi di Malaysia', 'Gunung Kinabalu|kinabalu'], ['puncak tertinggi di Semenanjung Malaysia', 'Gunung Tahan|tahan'], ['gunung di Sarawak yang terkenal dengan gua batu kapur', 'Gunung Mulu|mulu'], ['banjaran yang menjadi tulang belakang Semenanjung', 'Banjaran Titiwangsa|titiwangsa'], ['banjaran di Sabah tempat letaknya Gunung Kinabalu', 'Banjaran Crocker|crocker']] },
 { q: 'Apakah bentuk muka bumi yang paling sesuai untuk <b>{c}</b>?', o: 1, x: ['Gua batu kapur'], i: [['penanaman padi secara besar-besaran', 'Tanah pamah'], ['penanaman teh', 'Tanah tinggi'], ['pembinaan pelabuhan', 'Pinggir laut']] } ],
tf: [['Gunung Kinabalu terletak di Sabah.', 1, 'Tingginya 4 095 meter.'], ['Tanah pamah ialah kawasan yang melebihi 1 000 meter.', 0, 'Tanah pamah kurang 180 meter.'], ['Pantai timur Semenanjung banyak berpasir.', 1, 'Ombak Laut China Selatan membawa dan memendapkan pasir.'], ['Suhu semakin tinggi apabila altitud bertambah.', 0, 'Suhu menurun kira-kira 6.5 °C bagi setiap 1 000 meter.'], ['Tanah tinggi ialah kawasan tadahan hujan.', 1, 'Banyak sungai bermula di tanah tinggi berhutan.'], ['Gunung Tahan lebih tinggi daripada Gunung Kinabalu.', 0, 'Gunung Tahan 2 187 m, Gunung Kinabalu 4 095 m.']],
k: [['Suhu di Ipoh ialah 32 °C. Anggarkan suhu di puncak bukit setinggi 1 000 meter berhampirannya.', 'Kira-kira 25.5 °C', ['Kira-kira 32 °C', 'Kira-kira 38.5 °C', 'Kira-kira 15 °C'], '32 − 6.5 = 25.5 °C.'],
 ['Hutan di lereng tanah tinggi ditebang untuk ladang sayur. Apakah kesan yang paling mungkin di hilir?', 'Sungai menjadi keruh dan banjir kilat bertambah', ['Sungai menjadi lebih dalam dan jernih', 'Suhu di hilir turun mendadak', 'Pantai berubah menjadi tanah tinggi'], 'Tanpa akar pokok, tanah terhakis masuk ke sungai dan air mengalir lebih cepat.'],
 ['Sebuah syarikat mahu membina kilang besar. Mengapakah tanah pamah berhampiran pelabuhan dipilih?', 'Kos pembinaan dan pengangkutan lebih rendah', ['Udara lebih sejuk', 'Hujan tidak turun di situ', 'Tanahnya tidak boleh dilanda banjir'], 'Tanah rata mudah dibina dan pelabuhan memudahkan eksport.']],
m: [['Hai, saya Snowy! Siapa mahu mendaki <b>Gunung Kinabalu</b>? 4 095 meter!', '🐱 ; 🥾 ; 🏔️'], ['<b>Tanah tinggi</b> lebih 180 meter. <b>Tanah pamah</b> kurang 180 meter.', '⛰️ ; 1️⃣8️⃣0️⃣ ; 🌾'], ['Naik 1 000 meter, suhu turun kira-kira <b>6.5 °C</b>. Bawa baju sejuk!', '⬆️ ; 🌡️ ; 🧥']] },

{ id: 'saliran', icon: '🏞️', title: 'Saliran di Malaysia',
n: `
**Saliran** ialah sistem sungai dan tasik. Sungai mengalir dari **punca** di tanah tinggi ke **muara** di laut.
@sungai
# Tiga peringkat sungai
|Peringkat|Ciri fizikal|
|**Hulu**|Cerun curam, aliran deras, **lembah berbentuk V**, air terjun, jeram|
|**Tengah**|Cerun landai, sungai lebih lebar, **likuan (meander)**|
|**Hilir**|Dasar rata, aliran perlahan, **dataran banjir**, tetambak, **tasik ladam**, delta|
# Sungai dan tasik utama
- **Sungai Rajang** (Sarawak): sungai terpanjang di Malaysia, kira-kira 563 km.
- **Sungai Pahang**: sungai terpanjang di Semenanjung.
- **Sungai Kinabatangan**: sungai terpanjang di Sabah.
- **Tasik Bera** dan **Tasik Chini** di Pahang ialah tasik semula jadi.
- **Tasik Kenyir** (Terengganu), **Tasik Temenggor** (Perak) dan **Tasik Pedu** (Kedah) ialah tasik buatan.
# Kepentingan sungai dan tasik
- Bekalan air domestik, pertanian dan industri
- **Kuasa hidroelektrik**, contohnya Bakun di Sarawak
- Pengangkutan di pedalaman Sarawak
- Sumber protein, rekreasi dan pelancongan
! Hulu ➜ hakisan. Tengah ➜ pengangkutan. Hilir ➜ pemendapan.
? Mengapakah Sungai Rajang masih penting untuk pengangkutan?|Kawasan pedalaman Sarawak berbukit dan jalan rayanya terhad, jadi bot ekspres menjadi pengangkutan utama bagi sebahagian penduduk.`,
sq: [['aliran sungai dari punca ke laut', ['Punca di tanah tinggi', 'Peringkat hulu', 'Peringkat tengah', 'Peringkat hilir', 'Muara di laut']]],
p: [
 { q: 'Apakah peringkat sungai yang mempunyai <b>{c}</b>?', o: 1, x: ['Punca laut'], i: [['lembah berbentuk V dan air terjun', 'Hulu'], ['cerun landai dan likuan yang mula terbentuk', 'Tengah'], ['dataran banjir, tasik ladam dan delta', 'Hilir']] },
 { q: 'Namakan <b>{c}</b>.', i: [['sungai terpanjang di Malaysia', 'Sungai Rajang|rajang'], ['sungai terpanjang di Semenanjung Malaysia', 'Sungai Pahang|pahang'], ['sungai terpanjang di Sabah', 'Sungai Kinabatangan|kinabatangan']], x: ['Sungai Klang', 'Sungai Muda'] },
 { q: 'Namakan tasik yang <b>{c}</b>.', i: [['dibina di Terengganu', 'Tasik Kenyir|kenyir'], ['dibina di Perak', 'Tasik Temenggor|temenggor'], ['terjadi secara semula jadi dan terletak di Pahang', 'Tasik Bera|bera|tasik chini'], ['dibina di Kedah', 'Tasik Pedu|pedu']] },
 { q: 'Apakah istilah bagi <b>{c}</b>?', i: [['tempat sungai bermula', 'Punca|punca sungai'], ['tempat sungai bertemu laut', 'Muara|muara sungai|kuala'], ['sungai yang berliku-liku', 'Likuan|meander'], ['tasik berbentuk ladam kuda', 'Tasik ladam']] } ],
tf: [['Aliran sungai di peringkat hulu deras.', 1, 'Cerun di hulu curam.'], ['Delta terbentuk di peringkat hulu.', 0, 'Delta terbentuk di muara, di peringkat hilir.'], ['Tasik Kenyir ialah tasik buatan.', 1, 'Tasik ini terbentuk selepas empangan dibina.'], ['Sungai Pahang ialah sungai terpanjang di Malaysia.', 0, 'Sungai Rajang di Sarawak yang terpanjang.'], ['Pemendapan banyak berlaku di peringkat hilir.', 1, 'Aliran yang perlahan tidak mampu membawa muatan.'], ['Lembah berbentuk V terdapat di peringkat hilir.', 0, 'Lembah V terdapat di hulu.']],
k: [['Sebuah empangan hidroelektrik mahu dibina. Mengapakah kawasan hulu lebih sesuai?', 'Lembahnya sempit dan alirannya deras', ['Lembahnya luas dan rata', 'Airnya masin', 'Penduduknya paling ramai'], 'Lembah sempit mengurangkan saiz tembok dan aliran deras memutarkan turbin.'],
 ['Dataran banjir berisiko ditenggelami air, tetapi ramai petani memilihnya. Mengapa?', 'Tanah lanar yang dimendapkan sangat subur', ['Banjir tidak pernah berlaku', 'Tanahnya berbatu', 'Kawasannya paling sejuk'], 'Banjir memendapkan lanar yang kaya dengan nutrien.'],
 ['Sampah dibuang ke dalam sungai di bandar yang terletak di tengah sungai. Siapakah yang paling terjejas?', 'Penduduk di hilir', ['Penduduk di punca', 'Penduduk di puncak gunung', 'Penduduk di lembangan sungai lain'], 'Air membawa pencemaran ke arah hilir.']],
m: [['Hai, saya Snowy! Sungai bermula di <b>punca</b> dan berakhir di <b>muara</b>.', '⛰️ ; 🏞️ ; 🌊'], ['<b>Hulu</b> deras dan curam. <b>Tengah</b> berliku. <b>Hilir</b> lebar dan perlahan.', '💨 ; 〰️ ; 🐢'], ['Sungai terpanjang di Malaysia ialah <b>Sungai Rajang</b> di Sarawak.', '🚤 ; 5️⃣6️⃣3️⃣']] },

{ id: 'penduduk', icon: '👨‍👩‍👧‍👦', title: 'Penduduk di Malaysia',
n: `
**Taburan penduduk** ialah cara penduduk tersebar di sesuatu kawasan. **Kepadatan penduduk** ialah purata bilangan orang bagi setiap kilometer persegi.
! Kepadatan penduduk = jumlah penduduk ÷ luas kawasan
# Taburan penduduk
|Taburan|Contoh kawasan|
|**Padat**|Lembah Klang, Pulau Pinang, Johor Bahru|
|**Sederhana**|Dataran Kelantan, pantai barat Johor|
|**Jarang**|Pedalaman Sarawak, Sabah dan Pahang|
Menurut Banci 2020, penduduk Malaysia berjumlah kira-kira **32.4 juta**. **Selangor** mempunyai penduduk paling ramai. **Kuala Lumpur** paling padat, dan **Sarawak** paling rendah kepadatannya.
# Faktor yang mempengaruhi taburan
|Faktor|Penerangan|
|**Bentuk muka bumi**|Tanah pamah lebih ramai penduduk daripada gunung|
|**Tanih**|Tanih lanar yang subur menarik petani|
|**Iklim**|Kawasan yang terlalu sejuk atau terlalu kering kurang didiami|
|**Sumber mineral**|Lembah Kinta maju kerana bijih timah|
|**Kegiatan ekonomi**|Kilang dan pejabat menyediakan pekerjaan|
|**Pengangkutan**|Jalan dan pelabuhan memudahkan pergerakan|
|**Dasar kerajaan**|Tanah rancangan FELDA membuka kawasan baharu|
~ Negeri yang paling **ramai** penduduk tidak semestinya paling **padat**. Kepadatan bergantung pada luas kawasan.
? Mengapakah Sarawak mempunyai kepadatan yang rendah?|Negerinya sangat luas, dan pedalamannya bergunung-ganang serta berhutan.`,
p: [
 { q: 'Apakah faktor taburan penduduk yang ditunjukkan oleh <b>{c}</b>?', o: 1, i: [['petani yang memilih kawasan lanar', 'Tanih'], ['Lembah Kinta yang maju kerana bijih timah', 'Sumber mineral'], ['pembukaan tanah rancangan FELDA', 'Dasar kerajaan'], ['kawasan gunung yang kurang didiami', 'Bentuk muka bumi'], ['bandar yang membesar di sekitar kilang', 'Kegiatan ekonomi']] },
 { q: 'Namakan <b>{c}</b> menurut Banci 2020.', x: ['Perlis', 'Melaka'], i: [['negeri yang mempunyai penduduk paling ramai', 'Selangor'], ['wilayah yang paling padat penduduknya', 'Kuala Lumpur'], ['negeri yang paling rendah kepadatannya', 'Sarawak']] },
 { q: 'Berapakah kepadatan penduduk jika <b>{c}</b>?', o: 1, i: [['50 000 orang tinggal di kawasan 100 km²', '500 orang per km²', '50 000 ÷ 100 = 500.'], ['12 000 orang tinggal di kawasan 60 km²', '200 orang per km²', '12 000 ÷ 60 = 200.'], ['9 000 orang tinggal di kawasan 300 km²', '30 orang per km²', '9 000 ÷ 300 = 30.'], ['80 000 orang tinggal di kawasan 40 km²', '2 000 orang per km²', '80 000 ÷ 40 = 2 000.']] } ],
tf: [['Kepadatan penduduk dikira dengan membahagikan jumlah penduduk dengan luas kawasan.', 1, 'Unitnya orang per km².'], ['Lembah Klang ialah kawasan berpenduduk jarang.', 0, 'Lembah Klang antara kawasan paling padat.'], ['Kawasan bergunung biasanya berpenduduk jarang.', 1, 'Cerun curam menyukarkan pembinaan dan pertanian.'], ['Negeri paling luas semestinya paling padat.', 0, 'Sarawak paling luas tetapi kepadatannya paling rendah.'], ['Tanah rancangan FELDA ialah contoh faktor dasar kerajaan.', 1, 'Kerajaan membuka tanah dan memindahkan peneroka.'], ['Pengangkutan tidak mempengaruhi taburan penduduk.', 0, 'Kawasan yang mudah dihubungi menarik lebih ramai penduduk.']],
k: [['Kerajaan mahu mengurangkan kesesakan di Lembah Klang. Apakah cadangan yang paling berkesan?', 'Membangunkan industri di negeri lain', ['Menambah kilang di Lembah Klang', 'Menutup jalan raya di luar bandar', 'Mengurangkan sekolah di luar bandar'], 'Peluang pekerjaan di tempat lain mengurangkan penghijrahan ke Lembah Klang.'],
 ['Sebuah lombong ditutup. Apakah yang mungkin berlaku kepada bandar lombong itu?', 'Penduduk berkurang kerana mencari kerja di tempat lain', ['Penduduk bertambah dengan cepat', 'Bentuk muka bumi menjadi rata', 'Kepadatan penduduk tidak akan berubah'], 'Penduduk bergantung pada pekerjaan di lombong.'],
 ['Kawasan P seluas 10 km² mempunyai 5 000 penduduk. Kawasan Q seluas 100 km² mempunyai 20 000 penduduk. Yang manakah lebih padat?', 'P, dengan 500 orang per km²', ['Q, kerana penduduknya lebih ramai', 'Q, kerana kawasannya lebih luas', 'Kedua-duanya sama padat'], 'P: 5 000 ÷ 10 = 500. Q: 20 000 ÷ 100 = 200.']],
m: [['Hai, saya Snowy! Sepuluh kucing dalam satu kotak: padat! Sepuluh kucing di padang: jarang!', '🐱🐱🐱 ; 📦'], ['<b>Kepadatan</b> = penduduk ÷ luas kawasan.', '=👥 ÷ 🗺️'], ['<b>Selangor</b> paling ramai penduduk. <b>Kuala Lumpur</b> paling padat.', '🏙️ ; 👨‍👩‍👧‍👦']] },

{ id: 'petempatan', icon: '🏘️', title: 'Petempatan di Malaysia',
n: `
**Petempatan** ialah tempat manusia tinggal dan menjalankan kegiatan harian.
# Jenis petempatan
- **Bandar**: berpenduduk 10 000 orang atau lebih, dengan kebanyakan penduduk bekerja di luar bidang pertanian. Contoh: Ipoh, Kuantan.
- **Luar bandar**: kampung, estet, tanah rancangan dan rumah panjang.
# Empat pola petempatan
|Pola|Ciri|Contoh|
|**Berpusat**|Rumah berkumpul di sekitar satu tempat|Bandar, kampung di sekitar masjid|
|**Berjajar**|Rumah sebaris di tepi jalan, sungai atau pantai|Kampung nelayan, tepi jalan raya|
|**Berselerak**|Rumah berjauhan tanpa susunan|Kampung di kawasan berbukit|
|**Berkelompok**|Rumah dalam beberapa kumpulan kecil|Kampung di tengah sawah|
# Fungsi petempatan
|Bandar|Luar bandar|
|Pentadbiran|Pertanian|
|Perniagaan dan perindustrian|Penternakan dan perikanan|
|Pendidikan dan perubatan|Pelancongan inap desa|
|Pusat perhubungan|Perlombongan dan pembalakan|
! Satu bandar boleh mempunyai banyak fungsi. Kuala Lumpur ialah pusat perniagaan, pendidikan dan perhubungan.
? Mengapakah pola berjajar banyak terdapat di tepi sungai pada masa dahulu?|Sungai ialah jalan perhubungan utama dan sumber air, jadi semua orang mahu tinggal berhampirannya.`,
p: [
 { q: 'Apakah pola petempatan yang mempunyai <b>{c}</b>?', i: [['rumah sebaris di tepi jalan atau sungai', 'Berjajar'], ['rumah berkumpul di sekitar satu tempat', 'Berpusat'], ['rumah berjauhan tanpa susunan', 'Berselerak'], ['rumah dalam beberapa kumpulan kecil', 'Berkelompok']] },
 { q: 'Apakah fungsi petempatan yang ditunjukkan oleh <b>{c}</b>?', o: 1, i: [['pejabat kerajaan di Putrajaya', 'Pentadbiran'], ['universiti dan kolej di Bangi', 'Pendidikan'], ['sawah padi di Yan', 'Pertanian'], ['kilang elektronik di Bayan Lepas', 'Perindustrian']] },
 { q: 'Apakah pola petempatan yang paling mungkin di <b>{c}</b>?', o: 1, x: ['Berkelompok'], i: [['kampung nelayan di sepanjang pantai', 'Berjajar'], ['kampung di kawasan berbukit', 'Berselerak'], ['pusat bandar', 'Berpusat']] } ],
tf: [['Rumah panjang ialah contoh petempatan luar bandar.', 1, 'Rumah panjang banyak terdapat di Sarawak.'], ['Pola berselerak bermaksud rumah tersusun sebaris.', 0, 'Rumah sebaris ialah pola berjajar.'], ['Bandar lazimnya mempunyai pelbagai fungsi.', 1, 'Contohnya pentadbiran, perniagaan dan pendidikan.'], ['Kampung nelayan biasanya berpola berjajar.', 1, 'Rumah dibina mengikut garis pantai.'], ['Fungsi utama luar bandar ialah kewangan antarabangsa.', 0, 'Fungsi utama luar bandar ialah pertanian.'], ['Kawasan bandar di Malaysia berpenduduk sekurang-kurangnya 10 000 orang.', 1, 'Ini takrif yang digunakan dalam banci.']],
k: [['Lebuh raya baharu dibina melalui sebuah kampung berpola berselerak. Apakah perubahan yang mungkin berlaku?', 'Kedai dan rumah baharu berjajar di tepi jalan', ['Semua rumah berpindah ke atas bukit', 'Kampung menjadi pusat perlombongan', 'Penduduk berhenti menggunakan kenderaan'], 'Jalan utama menarik perniagaan dan rumah di sepanjangnya.'],
 ['Mengapakah rumah di pola berselerak lebih mahal untuk dibekalkan elektrik dan air?', 'Paip dan kabel yang lebih panjang diperlukan', ['Penduduknya lebih ramai', 'Rumahnya lebih besar', 'Airnya lebih masin'], 'Rumah yang berjauhan memerlukan sambungan yang lebih panjang bagi setiap rumah.'],
 ['Sebuah kampung mahu menambah pendapatan tanpa merosakkan alam. Apakah pilihan terbaik?', 'Menjalankan program inap desa', ['Membina kilang besi', 'Menebang hutan berhampiran', 'Membuka tapak pelupusan sampah'], 'Inap desa menggunakan budaya dan alam sedia ada.']],
m: [['Hai, saya Snowy! Rumah kamu di bandar atau di luar bandar?', '🏙️ ; 🏡'], ['Empat pola: <b>berpusat, berjajar, berselerak, berkelompok</b>.', '🏠🏠🏠 ; 🏠 . 🏠'], ['Kampung nelayan mengikut garis pantai, jadi polanya <b>berjajar</b>.', '🏖️ ; 🏠🏠🏠🏠']] },

{ id: 'asiatenggara', icon: '🌏', title: 'Asia Tenggara',
n: `
Asia Tenggara terdiri daripada **11 buah negara**.
@asean
# Negara dan ibu negara
|Negara|Ibu negara|Negara|Ibu negara|
|Malaysia|Kuala Lumpur|Vietnam|**Hanoi**|
|Indonesia|**Jakarta**|Laos|**Vientiane**|
|Thailand|**Bangkok**|Kemboja|**Phnom Penh**|
|Filipina|**Manila**|Myanmar|**Naypyidaw**|
|Singapura|**Singapura**|Timor-Leste|**Dili**|
|Brunei|**Bandar Seri Begawan**|||
# Bentuk muka bumi
- **Tanah tinggi**: Banjaran Arakan Yoma (Myanmar), Banjaran Annam (Vietnam dan Laos), Banjaran Barisan (Sumatera).
- **Tanah pamah**: Dataran Chao Phraya, Delta Mekong.
- **Gunung berapi**: banyak di Indonesia dan Filipina kerana terletak di **Lingkaran Api Pasifik**.
# Sungai dan tasik
- **Sungai Mekong**: terpanjang di Asia Tenggara, melalui Myanmar, Laos, Thailand, Kemboja dan Vietnam.
- **Sungai Irrawaddy** (Myanmar) dan **Sungai Chao Phraya** (Thailand).
- **Tasik Toba** di Sumatera ialah tasik kawah gunung berapi. **Tonle Sap** di Kemboja ialah tasik air tawar terbesar di Asia Tenggara.
# Penduduk dan bandar utama
**Indonesia** mempunyai penduduk paling ramai di rantau ini, dan **Pulau Jawa** sangat padat. **Singapura** ialah pusat kewangan dan pelabuhan dunia. **Bangkok** ialah pusat perniagaan dan pelancongan.
! **Laos** ialah satu-satunya negara Asia Tenggara yang tidak mempunyai pantai.
? Mengapakah Pulau Jawa padat penduduknya walaupun ada banyak gunung berapi?|Tanah volkaniknya subur untuk pertanian, dan pusat ekonomi seperti Jakarta terletak di situ.`,
p: [
 { q: 'Apakah ibu negara <b>{c}</b>?', i: [['Indonesia', 'Jakarta'], ['Thailand', 'Bangkok'], ['Filipina', 'Manila'], ['Vietnam', 'Hanoi'], ['Laos', 'Vientiane'], ['Kemboja', 'Phnom Penh'], ['Myanmar', 'Naypyidaw|nay pyi taw'], ['Timor-Leste', 'Dili'], ['Brunei', 'Bandar Seri Begawan']] },
 { q: 'Namakan negara Asia Tenggara yang <b>{c}</b>.', i: [['tidak mempunyai pantai', 'Laos'], ['mempunyai penduduk paling ramai', 'Indonesia'], ['menjadi pusat kewangan dan pelabuhan dunia', 'Singapura'], ['mempunyai Tonle Sap', 'Kemboja'], ['mempunyai Sungai Irrawaddy', 'Myanmar']] },
 { q: 'Namakan <b>{c}</b>.', x: ['Sungai Rajang', 'Tasik Bera'], i: [['sungai terpanjang di Asia Tenggara', 'Sungai Mekong|mekong'], ['tasik kawah gunung berapi di Sumatera', 'Tasik Toba|toba'], ['tasik air tawar terbesar di Asia Tenggara', 'Tonle Sap|tasik tonle sap']] } ],
tf: [['Laos tidak mempunyai pantai.', 1, 'Laos dikelilingi daratan.'], ['Sungai Mekong mengalir melalui Kemboja.', 1, 'Muaranya di Vietnam.'], ['Tasik Toba terletak di Filipina.', 0, 'Tasik Toba di Sumatera, Indonesia.'], ['Ibu negara Vietnam ialah Kota Ho Chi Minh.', 0, 'Ibu negara Vietnam ialah Hanoi.'], ['Filipina mempunyai banyak gunung berapi.', 1, 'Filipina berada di Lingkaran Api Pasifik.'], ['Asia Tenggara terdiri daripada 11 buah negara.', 1, 'Timor-Leste ialah negara termuda.']],
k: [['Empangan dibina di hulu Sungai Mekong. Negara manakah yang paling mungkin menerima kesan di hilir?', 'Vietnam', ['Filipina', 'Singapura', 'Brunei'], 'Muara Mekong terletak di Vietnam. Aliran air dan lanar ke delta akan berkurang.'],
 ['Singapura kecil dan kekurangan sumber asli, tetapi sangat maju. Mengapa?', 'Lokasinya strategik dan tenaga kerjanya mahir', ['Negaranya mempunyai banyak lombong emas', 'Negaranya mempunyai sawah yang luas', 'Penduduknya paling ramai di Asia Tenggara'], 'Singapura terletak di laluan kapal utama dan memberi perkhidmatan bernilai tinggi.'],
 ['Laos tidak mempunyai pantai. Apakah cabaran utamanya?', 'Eksport melalui laut perlu melalui negara jiran', ['Tiada sungai untuk pertanian', 'Tiada jiran untuk berdagang', 'Tiada hutan untuk dilindungi'], 'Barangnya perlu dibawa ke pelabuhan di Vietnam atau Thailand dahulu.']],
m: [['Hai, saya Snowy! Asia Tenggara ada <b>11 negara</b>. Semuanya jiran kita!', '🌏 ; 1️⃣1️⃣ ; 🤝'], ['<b>Laos</b> tiada pantai. Kalau mahu mandi laut, kena pergi negara jiran!', '🏔️ ; 🚫🏖️'], ['Sungai terpanjang ialah <b>Mekong</b>. Tasik kawah gunung berapi ialah <b>Tasik Toba</b>.', '🏞️ ; 🌋']] },

{ id: 'sumberair', icon: '💧', title: 'Sumber Air',
n: `
Kira-kira **97%** air di Bumi ialah air masin. Hanya kira-kira **3%** air tawar, dan kebanyakannya beku sebagai ais.
# Jenis sumber air
- **Air hujan**
- **Air permukaan**: sungai, tasik dan empangan
- **Air bawah tanah**: telaga dan perigi, penting di Kelantan
- **Air laut**: boleh ditawarkan melalui **penyahgaraman**
# Punca kekurangan air
|Punca semula jadi|Punca manusia|
|Kemarau panjang, fenomena **El Niño**|Pencemaran sungai|
|Hujan tidak sekata|Penebangan hutan di kawasan tadahan|
||Pembaziran dan paip bocor|
||Penduduk dan industri bertambah|
# Kesan kekurangan air
- **Catuan air** di rumah
- Hasil padi dan tanaman merosot
- Kilang terpaksa mengurangkan pengeluaran
- Kesihatan terjejas akibat air kotor
# Langkah mengurangkan kesan
- Menjaga kawasan tadahan dan menguatkuasakan undang-undang
- Menuai **air hujan** untuk menyiram dan membasuh
- **Pemindahan air antara negeri**, contohnya dari Pahang ke Selangor
- Pembenihan awan dan kempen jimat air
! Sebilangan besar bekalan air Malaysia datang daripada **sungai**. Jika sungai tercemar, loji rawatan terpaksa ditutup.
? Malaysia menerima hujan lebat. Mengapakah masih ada catuan air?|Hujan tidak sekata mengikut masa dan tempat, sungai tercemar dan permintaan di bandar sangat tinggi.`,
p: [
 { q: 'Apakah jenis sumber air bagi <b>{c}</b>?', o: 1, i: [['telaga dan perigi', 'Air bawah tanah'], ['sungai, tasik dan empangan', 'Air permukaan'], ['air yang ditakung dari bumbung', 'Air hujan'], ['air yang perlu dinyahgaramkan', 'Air laut']] },
 { q: 'Apakah istilah bagi <b>{c}</b>?', i: [['proses menyingkirkan garam daripada air laut', 'Penyahgaraman'], ['had bekalan air kepada pengguna pada masa tertentu', 'Catuan air'], ['fenomena yang menyebabkan cuaca lebih kering di Malaysia', 'El Niño|el nino'], ['kawasan yang mengumpul air hujan ke sungai', 'Kawasan tadahan|tadahan hujan|tadahan air']] },
 { q: 'Apakah langkah yang sesuai untuk <b>{c}</b>?', o: 1, i: [['mendapatkan air menyiram pokok secara percuma', 'Menuai air hujan'], ['negeri yang kekurangan air tetapi berjiran dengan negeri yang banyak air', 'Pemindahan air antara negeri'], ['mengatasi kemarau dengan bantuan kapal terbang', 'Pembenihan awan'], ['mengurangkan air yang hilang sebelum sampai ke rumah', 'Membaiki paip bocor']] } ],
tf: [['Kebanyakan air di Bumi ialah air tawar.', 0, 'Kira-kira 97% ialah air masin.'], ['Sungai ialah sumber utama bekalan air di Malaysia.', 1, 'Air sungai dirawat sebelum disalurkan.'], ['Menebang hutan di kawasan tadahan menambah bekalan air bersih.', 0, 'Air larian bertambah dan sungai menjadi cetek serta keruh.'], ['El Niño boleh menyebabkan kemarau di Malaysia.', 1, 'Hujan berkurang semasa El Niño.'], ['Paip bocor menyebabkan pembaziran air terawat.', 1, 'Air yang hilang sebelum dibilkan dipanggil air tidak berhasil.'], ['Penyahgaraman ialah proses menambah garam ke dalam air.', 0, 'Penyahgaraman menyingkirkan garam.']],
k: [['Sebuah kilang membuang sisa kimia ke dalam sungai di hulu loji rawatan air. Apakah kesan yang paling segera?', 'Loji ditutup dan bekalan air terputus', ['Harga petrol naik', 'Hujan lebat turun', 'Paras laut turun'], 'Air mentah yang tercemar tidak selamat untuk dirawat.'],
 ['Antara tindakan berikut, yang manakah paling menjimatkan air di rumah setiap hari?', 'Mandi dengan pancuran yang singkat', ['Membasuh kereta dengan hos setiap hari', 'Membiarkan paip terbuka semasa memberus gigi', 'Mencuci sehelai baju dengan mesin penuh air'], 'Pancuran singkat menggunakan air yang jauh lebih sedikit.'],
 ['Mengapakah negara di Asia Barat banyak menggunakan penyahgaraman walaupun mahal?', 'Hujan dan sungainya sangat sedikit', ['Air lautnya tidak masin', 'Penduduknya tidak memerlukan air', 'Sungainya terlalu besar'], 'Iklim gurun memaksa mereka bergantung pada air laut.']],
m: [['Hai, saya Snowy! Bumi biru, tetapi hampir semua airnya <b>masin</b>!', '🌍 ; 🌊 ; 🧂'], ['Sumber air: <b>hujan, sungai, tasik, air bawah tanah</b>. Air laut perlu dinyahgaramkan.', '🌧️ ; 🏞️ ; ⛲'], ['Tutup paip, tuai air hujan. <b>Setiap titik penting!</b>', '🚰 ; ✋ ; 💧']] },

{ id: 'sisa', icon: '🗑️', title: 'Sisa Domestik',
n: `
**Sisa domestik** ialah bahan buangan dari rumah, pejabat, sekolah dan kedai.
# Jenis sisa domestik
|Jenis|Contoh|
|**Sisa pepejal**|Sisa makanan, kertas, plastik, kaca, tin|
|**Sisa cecair (kumbahan)**|Air sabun, minyak masak, air tandas|
|**Sisa berbahaya di rumah**|Bateri, lampu, cat, ubat lama|
Di Malaysia, **sisa makanan** ialah bahagian terbesar sisa pepejal domestik.
# Kesan pembuangan sisa
- **Pencemaran air**: cecair **larut resap** dari timbunan sampah mengalir ke sungai.
- **Pencemaran udara**: bau busuk, pembakaran terbuka dan gas **metana**.
- **Penyakit**: denggi, taun dan kencing tikus.
- **Banjir kilat**: sampah menyumbat longkang.
- Pemandangan terjejas dan pelancong berkurang.
# Langkah mengurangkan kesan
- Amalkan **3R**: kurangkan, guna semula, kitar semula.
- Asingkan sisa di rumah mengikut Akta 672 di negeri yang terlibat.
- Jadikan sisa dapur sebagai **kompos**.
- Guna **tapak pelupusan sanitari** dan insinerator yang terkawal.
- Kempen dan denda bagi pembuang sampah.
! Tong kitar semula: **biru** kertas, **perang** kaca, **oren** aluminium, keluli dan plastik.
~ Minyak masak terpakai tidak patut dituang ke dalam singki. Minyak akan membeku dan menyumbat paip.
? Mengapakah tapak pelupusan sanitari lebih baik daripada tapak terbuka?|Tapak sanitari mempunyai lapisan kalis air, sistem rawatan larut resap dan tanah penutup.`,
p: [
 { q: 'Apakah warna tong kitar semula untuk <b>{c}</b>?', o: 1, x: ['Hitam'], i: [['kertas', 'Biru'], ['kaca', 'Perang'], ['plastik dan aluminium', 'Oren|jingga']] },
 { q: 'Apakah istilah bagi <b>{c}</b>?', i: [['cecair kotor yang keluar dari timbunan sampah', 'Larut resap|air larut resap'], ['baja yang dibuat daripada sisa dapur', 'Kompos'], ['gas mudah terbakar dari tapak pelupusan', 'Metana|gas metana'], ['air kotor dari tandas dan dapur', 'Kumbahan|sisa kumbahan']] },
 { q: 'Apakah jenis sisa domestik bagi <b>{c}</b>?', o: 1, x: ['Sisa radioaktif'], i: [['tin dan botol plastik', 'Sisa pepejal'], ['air sabun dan air tandas', 'Sisa cecair'], ['bateri dan lampu lama', 'Sisa berbahaya']] } ],
tf: [['Sisa makanan ialah bahagian terbesar sisa pepejal domestik di Malaysia.', 1, 'Sebab itu kompos sangat membantu.'], ['Tong biru adalah untuk kaca.', 0, 'Tong biru untuk kertas. Kaca dalam tong perang.'], ['Sampah yang menyumbat longkang boleh menyebabkan banjir kilat.', 1, 'Air hujan tidak dapat mengalir.'], ['Bateri lama selamat dibuang bersama sisa dapur.', 0, 'Bateri mengandungi bahan kimia berbahaya.'], ['Larut resap boleh mencemarkan air bawah tanah.', 1, 'Cecair itu meresap ke dalam tanah.'], ['Pembakaran sampah secara terbuka mengurangkan pencemaran udara.', 0, 'Asapnya menambah pencemaran udara.']],
k: [['Kantin sekolah membuang banyak sisa makanan. Apakah tindakan yang mengurangkan sisa dari puncanya?', 'Menyediakan makanan mengikut jumlah tempahan', ['Menambah bilangan tong sampah', 'Membakar sisa di belakang sekolah', 'Membuang sisa ke dalam longkang'], 'Mengurangkan sisa sebelum terhasil ialah langkah terbaik.'],
 ['Mengapakah kes denggi meningkat di kawasan yang banyak sampah?', 'Bekas terbiar menakung air tempat nyamuk membiak', ['Nyamuk memakan plastik', 'Sampah menghasilkan virus denggi', 'Sampah menyejukkan udara'], 'Nyamuk Aedes bertelur di dalam air bertakung yang jernih.'],
 ['Sebuah bandar kekurangan tanah untuk tapak pelupusan. Apakah penyelesaian jangka panjang terbaik?', 'Mengasingkan dan mengitar semula lebih banyak sisa', ['Membuang sisa ke laut', 'Menghantar sampah ke kampung', 'Membiarkan sampah di tepi jalan'], 'Kitar semula mengurangkan sisa yang perlu dilupuskan.']],
m: [['Hai, saya Snowy! Sampah terbanyak di rumah kita ialah <b>sisa makanan</b>. Habiskan nasi!', '🍚 ; 🗑️'], ['Ingat warna tong: <b>biru</b> kertas, <b>perang</b> kaca, <b>oren</b> plastik dan tin.', '🟦📰 ; 🟫🍾 ; 🟧🥤'], ['Sampah sumbat longkang ➜ <b>banjir kilat</b>. Bekas terbiar ➜ <b>nyamuk Aedes</b>.', '🚯 ; 🌊 ; 🦟']] },
];
