/* Kandungan Tingkatan 4 (KSSM Geografi, elektif). Nota dan soalan ditulis sendiri. Format: lihat js/t1.js. */
window.GG[4] = [
{ id: 'arahtopo', icon: '🧭', title: 'Arah dan Kedudukan dalam Peta Topografi',
n: `
Pada peta topografi, arah dan kedudukan dinyatakan dengan **tepat** supaya semua orang menemui tempat yang sama.
# Menyatakan arah
- **Arah mata angin**: lapan arah, seperti Tenggara.
- **Bearing sudutan**: sudut dari utara grid mengikut arah jam, dari 0° hingga 360°.
# Tiga jenis utara
|Utara|Maksud|
|**Utara benar**|Arah ke Kutub Utara geografi|
|**Utara grid**|Arah garisan timuran pada peta|
|**Utara magnet**|Arah yang ditunjuk oleh jarum kompas|
# Menyatakan kedudukan
- **Rujukan grid empat angka**: satu petak, contohnya 2345.
- **Rujukan grid enam angka**: satu titik, contohnya 235457.
- **Latitud dan longitud**: dicetak di tepi peta.
@grid6
# Contoh enam angka
Titik terletak di antara timuran 23 dan 24, lima persepuluh ke kanan: **235**. Titik di antara utaraan 45 dan 46, tujuh persepuluh ke atas: **457**. Rujukan gridnya **235457**.
! Bearing balik = bearing + 180° (jika kurang 180°) atau − 180° (jika 180° atau lebih).
~ Jangan tulis utaraan dahulu. 235457 dan 457235 ialah dua tempat yang berbeza.
? Mengapakah bearing kompas dan bearing peta berbeza sedikit?|Kompas menunjuk utara magnet, sedangkan bearing peta diukur dari utara grid.`,
p: [
 { q: 'Apakah istilah bagi <b>{c}</b>?', x: ['Utara relatif'], i: [['arah yang ditunjuk oleh jarum kompas', 'Utara magnet'], ['arah garisan timuran pada peta', 'Utara grid'], ['arah ke Kutub Utara geografi', 'Utara benar']] },
 { q: 'Apakah bearing balik bagi <b>{c}</b>?', o: 1, i: [['75°', '255°', '75 + 180 = 255.'], ['140°', '320°', '140 + 180 = 320.'], ['225°', '45°', '225 − 180 = 45.'], ['310°', '130°', '310 − 180 = 130.']] },
 { q: 'Apakah rujukan grid enam angka bagi titik dengan <b>{c}</b>?', o: 1, i: [['timuran 12.4 dan utaraan 36.8', '124368'], ['timuran 36.8 dan utaraan 12.4', '368124'], ['timuran 23.5 dan utaraan 45.7', '235457'], ['timuran 45.7 dan utaraan 23.5', '457235']] } ],
tf: [['Rujukan grid enam angka menunjukkan titik yang lebih tepat.', 1, 'Setiap sisi petak dibahagi kepada sepuluh bahagian.'], ['Utaraan ditulis sebelum timuran.', 0, 'Timuran ditulis dahulu.'], ['Bearing 200° terletak di antara Selatan dengan Barat Daya.', 1, 'Selatan 180° dan Barat Daya 225°.'], ['Utara magnet sentiasa sama dengan utara benar.', 0, 'Kutub magnet tidak berada tepat di kutub geografi.'], ['Rujukan grid empat angka mewakili satu petak.', 1, 'Petak itu di sebelah kanan timuran dan di atas utaraan.'], ['Bearing balik bagi 90° ialah 0°.', 0, 'Bearing baliknya ialah 270°.']],
k: [['Bot nelayan bergerak pada bearing 60° ke Pulau X. Untuk pulang mengikut laluan lurus yang sama, apakah bearingnya?', '240°', ['120°', '300°', '30°'], '60° + 180° = 240°.'],
 ['Dari menara P, asap dilihat pada bearing 90°. Dari menara Q, tepat di selatan P, asap yang sama dilihat pada bearing 45°. Bagaimanakah lokasi asap ditentukan?', 'Titik persilangan dua garisan bearing', ['Titik tengah antara P dan Q', 'Titik di barat P', 'Titik di selatan Q'], 'Dua bearing dari dua tempat bersilang pada satu titik.'],
 ['Pusat kecemasan menerima rujukan grid 1236 bagi satu kemalangan di hutan. Apakah yang perlu ditanya?', 'Rujukan enam angka atau koordinat GPS', ['Warna peta', 'Nama pelukis peta', 'Tarikh peta dicetak'], 'Satu petak grid 1 km × 1 km terlalu luas untuk dicari.']],
m: [['Hai, saya <b>Snowy</b>! Jom jadi pakar peta SPM!', '🐱 ; 🎓'], ['Enam angka: <b>timuran 235</b>, <b>utaraan 457</b> ➜ 235457.', '=235 + 457'], ['Bearing balik: tambah atau tolak <b>180°</b>.', '↗️ ; 🔁 ; ↙️']] },

{ id: 'skalatopo', icon: '📐', title: 'Skala, Jarak dan Luas dalam Peta Topografi',
n: `
Pada peta 1 : 50 000, satu petak grid berukuran **2 cm × 2 cm**, iaitu **1 km × 1 km**.
# Jarak
! Jarak sebenar (km) = jarak di peta (cm) × 0.5 bagi skala 1 : 50 000
- **Jarak lurus**: guna pembaris.
- **Jarak melengkung**: guna benang, jalur kertas atau jangka tolok.
# Mengira luas
|Bentuk|Rumus|
|Segi empat|Panjang × lebar|
|Segi tiga|½ × tapak × tinggi|
|Bentuk tidak sekata|Kaedah kira petak|
# Kaedah kira petak
- Kira petak penuh sebagai **1**.
- Kira petak separuh atau lebih sebagai **1**.
- Abaikan petak yang kurang separuh.
- Darabkan jumlah petak dengan luas satu petak.
# Contoh
Sebuah ladang meliputi 9 petak penuh dan 4 petak separuh atau lebih. Luasnya kira-kira 13 × 1 km² = **13 km²**.
~ Luas diukur dalam **km²**, bukan km. Tukar kedua-dua sisi kepada km sebelum mendarab.
? Pada skala 1 : 25 000, berapakah luas petak 4 cm × 4 cm?|Setiap 4 cm ialah 1 km, jadi luasnya 1 km².`,
sq: [['mengira luas bentuk tidak sekata', ['Kenal pasti sempadan kawasan', 'Kira petak penuh', 'Kira petak separuh atau lebih', 'Jumlahkan petak', 'Darabkan dengan luas satu petak']]],
p: [
 { q: 'Pada peta 1 : 50 000, berapakah luas sebenar bagi <b>{c}</b>?', o: 1, i: [['segi empat 4 cm × 6 cm', '6 km²', '2 km × 3 km = 6 km².'], ['segi empat 2 cm × 2 cm', '1 km²', '1 km × 1 km = 1 km².'], ['segi tiga bertapak 8 cm dan tinggi 4 cm', '4 km²', '½ × 4 km × 2 km = 4 km².'], ['segi empat 10 cm × 4 cm', '10 km²', '5 km × 2 km = 10 km².']] },
 { q: 'Pada peta 1 : 25 000, berapakah jarak sebenar bagi <b>{c}</b>?', o: 1, i: [['4 cm', '1 km', '4 × 0.25 = 1.'], ['8 cm', '2 km', '8 × 0.25 = 2.'], ['10 cm', '2.5 km', '10 × 0.25 = 2.5.'], ['6 cm', '1.5 km', '6 × 0.25 = 1.5.']] } ],
tf: [['Satu petak grid pada peta 1 : 50 000 mewakili 1 km².', 1, 'Sisinya 2 cm, iaitu 1 km.'], ['Petak yang kurang separuh dikira sebagai 1.', 0, 'Petak itu diabaikan.'], ['Unit luas ialah km².', 1, 'Luas ialah hasil darab dua ukuran panjang.'], ['Benang digunakan untuk mengukur luas.', 0, 'Benang digunakan untuk jarak melengkung.'], ['Skala 1 : 25 000 lebih besar daripada 1 : 50 000.', 1, '1/25 000 lebih besar daripada 1/50 000.'], ['Segi tiga dikira dengan tapak × tinggi sahaja.', 0, 'Hasilnya perlu didarab dengan ½.']],
k: [['Kawasan sawah meliputi 6 petak penuh, 5 petak separuh atau lebih dan 3 petak kurang separuh pada peta 1 : 50 000. Berapakah luasnya?', '11 km²', ['14 km²', '6 km²', '8.5 km²'], '6 + 5 = 11 petak. Petak kurang separuh diabaikan.'],
 ['Jalan sepanjang 14 cm pada peta 1 : 50 000. Kos menurap RM200 000 bagi setiap km. Berapakah jumlah kos?', 'RM1.4 juta', ['RM2.8 juta', 'RM700 000', 'RM14 juta'], '14 × 0.5 = 7 km. 7 × RM200 000 = RM1.4 juta.'],
 ['Dua orang murid mendapat jawapan luas yang sedikit berbeza dengan kaedah kira petak. Mengapa?', 'Kaedah ini ialah anggaran', ['Salah seorang menggunakan peta palsu', 'Luas tanah sentiasa berubah', 'Skala peta berubah setiap hari'], 'Setiap orang mungkin menilai petak separuh secara berbeza.']],
m: [['Hai, saya Snowy! Satu petak grid = <b>1 km × 1 km</b>. Senang!', '🟩 ; 1️⃣'], ['Bentuk pelik? <b>Kira petak!</b> Separuh atau lebih dikira 1.', '🧩 ; 🔢'], ['Tukar kepada km <b>dahulu</b>, baru darab.', '=cm ➜ km ➜ km²']] },

{ id: 'ketinggian', icon: '📈', title: 'Ketinggian dan Keratan Rentas',
n: `
# Menyatakan ketinggian
|Kaedah|Penerangan|
|**Garisan kontur**|Garisan yang menyambungkan tempat sama tinggi|
|**Titik ketinggian**|Titik hitam dengan nombor|
|**Stesen trigonometri**|Simbol segi tiga, tempat ukuran yang tepat|
|**Batu aras (aras tanda)**|Tanda ketinggian di tepi jalan|
Pada peta 1 : 50 000 di Malaysia, sela kontur lazimnya **20 meter**.
# Bentuk muka bumi daripada kontur
|Pola kontur|Bentuk|
|Bulatan semakin kecil|Bukit atau gunung|
|Bentuk V menghala ke tanah tinggi|**Lembah**|
|Bentuk V menghala ke tanah rendah|**Permatang (spur)**|
|Dua bulatan bersebelahan|**Genting (saddle)**|
|Rapat di tepi, kosong di atas|**Penara (plateau)**|
# Keratan rentas
@keratan
**Keratan rentas** menunjukkan bentuk muka bumi apabila dilihat dari sisi, di sepanjang satu garisan.
# Kecerunan
! Kecerunan = tinggi tegak ÷ jarak mendatar, dengan unit yang sama
Contoh: tinggi 100 m, jarak 2 km (2 000 m). Kecerunan = 100 ÷ 2 000 = **1 : 20**.
~ Kontur lembah berbentuk V menunjuk ke arah **hulu** sungai.
? Apakah kegunaan keratan rentas kepada jurutera?|Jurutera dapat menentukan tempat yang perlu dipotong, ditambak atau dibina jambatan.`,
sq: [['melukis keratan rentas', ['Lukis garisan A ke B di peta', 'Tandakan kontur pada jalur kertas', 'Lukis paksi ketinggian', 'Pindahkan titik ketinggian', 'Sambungkan titik dengan garisan licin']]],
p: [
 { q: 'Apakah bentuk muka bumi yang mempunyai <b>{c}</b>?', i: [['kontur V yang menghala ke tanah tinggi', 'Lembah'], ['kontur V yang menghala ke tanah rendah', 'Permatang|spur'], ['dua puncak dengan kawasan rendah di antaranya', 'Genting|saddle'], ['kontur rapat di tepi dan rata di atas', 'Penara|plateau|dataran tinggi']] },
 { q: 'Berapakah kecerunan jika <b>{c}</b>?', o: 1, i: [['tinggi 100 m dan jarak 2 km', '1 : 20', '2 000 ÷ 100 = 20.'], ['tinggi 200 m dan jarak 1 km', '1 : 5', '1 000 ÷ 200 = 5.'], ['tinggi 50 m dan jarak 2 km', '1 : 40', '2 000 ÷ 50 = 40.'], ['tinggi 300 m dan jarak 3 km', '1 : 10', '3 000 ÷ 300 = 10.']] },
 { q: 'Apakah kaedah menyatakan ketinggian dengan <b>{c}</b>?', x: ['Skala lurus'], i: [['garisan yang menyambungkan tempat sama tinggi', 'Garisan kontur|kontur'], ['simbol segi tiga', 'Stesen trigonometri|stesen trigo'], ['titik dan nombor', 'Titik ketinggian']] } ],
tf: [['Kecerunan 1 : 5 lebih curam daripada 1 : 40.', 1, 'Naik 1 meter bagi setiap 5 meter mendatar.'], ['Kontur lembah menunjuk ke arah hilir sungai.', 0, 'Kontur lembah menunjuk ke arah hulu.'], ['Penara mempunyai kawasan rata di atas.', 1, 'Contohnya Dataran Tinggi Kundasang.'], ['Keratan rentas menunjukkan bentuk muka bumi dari atas.', 0, 'Keratan rentas menunjukkan bentuk dari sisi.'], ['Tinggi dan jarak mesti menggunakan unit yang sama semasa mengira kecerunan.', 1, 'Tukar km kepada m dahulu.'], ['Sela kontur ialah beza tinggi antara dua kontur berturutan.', 1, 'Lazimnya 20 meter pada peta 1 : 50 000.']],
k: [['Kontur 40 m dan 140 m dilintasi oleh jalan sepanjang 5 cm pada peta 1 : 50 000. Berapakah kecerunannya?', '1 : 25', ['1 : 50', '1 : 5', '1 : 250'], 'Tinggi 100 m. Jarak 2.5 km = 2 500 m. 2 500 ÷ 100 = 25.'],
 ['Laluan kerusi roda yang selamat memerlukan kecerunan tidak melebihi 1 : 12. Laluan manakah sesuai?', 'Laluan 1 : 20', ['Laluan 1 : 8', 'Laluan 1 : 5', 'Laluan 1 : 10'], 'Nombor yang lebih besar bermaksud cerun yang lebih landai.'],
 ['Menara telekomunikasi mahu dibina supaya isyaratnya paling luas. Tapak manakah yang terbaik?', 'Puncak bukit yang kelilingnya lebih rendah', ['Dasar lembah', 'Kaki cerun curam', 'Tepi sungai di tanah pamah'], 'Kedudukan tinggi tanpa halangan meluaskan liputan.']],
m: [['Hai, saya Snowy! Potong bukit macam potong kek. Itulah <b>keratan rentas</b>!', '⛰️ ; 🔪 ; 🍰'], ['V ke tanah tinggi = <b>lembah</b>. V ke tanah rendah = <b>permatang</b>.', '⬆️🏞️ ; ⬇️⛰️'], ['<b>1 : 5</b> curam. <b>1 : 40</b> landai.', '🧗 ; 🚶']] },

{ id: 'pandangdarat', icon: '🏞️', title: 'Pandang Darat Fizikal dan Budaya dalam Peta Topografi',
n: `
# Pandang darat fizikal
- **Bentuk muka bumi**: bukit, lembah, tanah pamah, daripada kontur.
- **Saliran**: sungai, tasik, paya dan pantai.
- **Tumbuh-tumbuhan semula jadi**: hutan, belukar dan bakau.
# Pola saliran
@pola
|Pola|Ciri|
|**Ranting (dendritik)**|Seperti ranting pokok, di batuan seragam|
|**Selari**|Sungai mengalir sebelah-menyebelah di cerun yang sama|
|**Jejari (radial)**|Mengalir keluar dari satu puncak|
|**Kekisi**|Anak sungai bertemu pada sudut tegak|
|**Memusat**|Mengalir masuk ke satu tasik|
# Pandang darat budaya
Petempatan, jalan raya, landasan kereta api, tanaman, lombong dan bangunan.
# Mentafsir kegiatan manusia
|Tanda pada peta|Tafsiran|
|Simbol padi dan tali air|Penanaman padi|
|Simbol getah dan estet|Perladangan|
|Bekas lombong|Perlombongan|
|Jeti dan kampung di pantai|Perikanan|
|Hospital, sekolah, balai polis|Perkhidmatan di bandar|
! Beri tafsiran **bersama bukti**: "Kegiatan perlombongan, kerana terdapat bekas lombong di petak 2345."
~ Tasik bekas lombong ialah pandang darat budaya.
? Mengapakah jalan raya kerap mengikut lembah sungai?|Lembah lebih rendah dan landai, jadi kos pembinaan lebih murah.`,
p: [
 { q: 'Apakah pola saliran yang <b>{c}</b>?', i: [['seperti ranting pokok', 'Ranting|dendritik'], ['mengalir keluar dari satu puncak', 'Jejari|radial'], ['mengalir sebelah-menyebelah', 'Selari'], ['bertemu pada sudut tegak', 'Kekisi'], ['mengalir masuk ke satu tasik', 'Memusat']] },
 { q: 'Apakah kegiatan ekonomi yang ditunjukkan oleh <b>{c}</b>?', o: 1, i: [['simbol padi dan tali air', 'Penanaman padi'], ['bekas lombong', 'Perlombongan'], ['jeti dan kampung di pantai', 'Perikanan'], ['simbol getah dan estet', 'Perladangan']] } ],
tf: [['Paya ialah pandang darat fizikal.', 1, 'Paya terjadi secara semula jadi.'], ['Tasik bekas lombong ialah pandang darat fizikal.', 0, 'Tasik itu terbentuk akibat kegiatan manusia.'], ['Pola jejari lazim terdapat di gunung berbentuk kon.', 1, 'Sungai mengalir ke semua arah dari puncak.'], ['Tafsiran peta tidak memerlukan bukti.', 0, 'Bukti simbol atau rujukan grid mesti diberi.'], ['Jambatan ialah pandang darat budaya.', 1, 'Jambatan dibina oleh manusia.'], ['Pola memusat bermaksud sungai mengalir keluar dari puncak.', 0, 'Pola memusat mengalir masuk ke satu kawasan.']],
k: [['Peta menunjukkan jalan utama, landasan kereta api, sekolah, hospital dan rumah yang rapat. Apakah tafsiran yang terbaik?', 'Kawasan itu ialah sebuah bandar', ['Kawasan itu hutan simpan', 'Kawasan itu ladang getah', 'Kawasan itu tanah tinggi terpencil'], 'Kemudahan yang banyak dan petempatan berpusat ialah ciri bandar.'],
 ['Kawasan P mempunyai cerun landai, sungai dan jalan raya. Kawasan Q bercerun curam tanpa jalan. Manakah sesuai untuk padi?', 'P, kerana rata dan mudah diairi', ['Q, kerana lebih tinggi', 'Q, kerana tiada jalan', 'P, kerana tiada air'], 'Padi memerlukan tanah rata, air dan pengangkutan.'],
 ['Peta tahun 1990 dan 2020 bagi kawasan yang sama menunjukkan bakau berkurang dan kolam udang bertambah. Apakah isu yang timbul?', 'Pantai lebih terdedah kepada hakisan', ['Hasil udang menjadi sifar', 'Laut menjadi tawar', 'Kontur menjadi lebih rapat'], 'Bakau melindungi pantai daripada ombak.']],
m: [['Hai, saya Snowy! Peta pun boleh bercerita kalau kita pandai baca!', '🗺️ ; 📖'], ['Pola sungai: <b>ranting, selari, jejari, kekisi, memusat</b>.', '🌿 ; 🟰 ; ☀️'], ['Tafsir mesti ada <b>bukti</b>!', '🔎 ; ✅']] },

{ id: 'plat', icon: '🌋', title: 'Pergerakan Plat Tektonik',
n: `
Kerak Bumi terbahagi kepada **tujuh plat utama** dan beberapa plat kecil. Plat bergerak kerana **arus perolakan** di dalam mantel.
@plat
# Tujuh plat utama
Eurasia, Pasifik, Amerika Utara, Amerika Selatan, Afrika, Indo-Australia dan Antartika.
# Tiga jenis pergerakan
|Pergerakan|Kejadian|Contoh|
|**Pertembungan**|Gunung lipat, jurang lautan, gunung berapi, lengkungan pulau|Banjaran Himalaya, Kepulauan Jepun|
|**Pencapahan**|Magma naik membentuk **permatang tengah lautan**|Permatang Tengah Atlantik|
|**Perselisihan (ricihan)**|Plat bergesel, terjadi gelinciran dan gempa bumi|Sesar San Andreas|
# Tiga jenis pertembungan
- **Benua dengan benua**: gunung lipat muda, contohnya Himalaya.
- **Lautan dengan benua**: plat lautan terjunam, terbentuk jurang dan gunung berapi, contohnya Andes.
- **Lautan dengan lautan**: jurang dan **lengkungan pulau gunung berapi**.
# Kesan
|Positif|Negatif|
|Tanah lava subur|Kemusnahan harta dan nyawa|
|Tenaga geoterma|Tsunami|
|Pelancongan dan mineral|Tanah runtuh|
! **Lingkaran Api Pasifik** mengalami kebanyakan gempa bumi dan letusan gunung berapi di dunia.
~ Himalaya terbentuk oleh pertembungan dua plat **benua**, jadi tiada gunung berapi aktif di sepanjangnya.
? Mengapakah Indonesia lebih kerap mengalami gempa berbanding dengan Malaysia?|Indonesia terletak di sempadan plat Indo-Australia dan Eurasia yang bertembung.`,
sq: [['pertembungan plat lautan dengan benua', ['Arus perolakan menggerakkan plat', 'Dua plat bertembung', 'Plat lautan terjunam ke mantel', 'Batuan lebur menjadi magma', 'Gunung berapi terbentuk']]],
p: [
 { q: 'Apakah jenis pergerakan plat yang menghasilkan <b>{c}</b>?', o: 1, x: ['Putaran'], i: [['Banjaran Himalaya', 'Pertembungan'], ['Permatang Tengah Atlantik', 'Pencapahan'], ['Sesar San Andreas', 'Perselisihan']] },
 { q: 'Apakah istilah bagi <b>{c}</b>?', i: [['gerakan bahan panas dalam mantel yang menggerakkan plat', 'Arus perolakan|arus perolakan magma'], ['kawasan gunung berapi di sekeliling Lautan Pasifik', 'Lingkaran Api Pasifik|lingkaran api'], ['ombak besar akibat gempa di dasar laut', 'Tsunami'], ['tenaga daripada haba dalam Bumi', 'Tenaga geoterma|geoterma']] },
 { q: 'Apakah kejadian daripada pertembungan <b>{c}</b>?', o: 1, x: ['Permatang tengah lautan'], i: [['plat benua dengan plat benua', 'Gunung lipat muda'], ['plat lautan dengan plat lautan', 'Lengkungan pulau gunung berapi'], ['plat lautan dengan plat benua', 'Jurang dan gunung berapi di benua']] } ],
tf: [['Plat bergerak akibat arus perolakan dalam mantel.', 1, 'Bahan panas naik dan bahan sejuk turun.'], ['Pencapahan bermaksud dua plat bertembung.', 0, 'Pencapahan bermaksud plat bergerak menjauhi.'], ['Himalaya ialah gunung lipat muda.', 1, 'Terbentuk oleh plat Indo-Australia dan Eurasia.'], ['Malaysia terletak di tengah Lingkaran Api Pasifik.', 0, 'Malaysia berada di luar lingkaran itu.'], ['Tanah di sekitar gunung berapi biasanya subur.', 1, 'Lava dan abu yang terluluhawa kaya dengan mineral.'], ['Perselisihan plat boleh menyebabkan gempa bumi.', 1, 'Tenaga yang terkumpul dibebaskan apabila plat tergelincir.']],
k: [['Sebuah negara terletak di sempadan plat dan mahu mengurangkan kematian akibat gempa. Apakah langkah paling berkesan?', 'Mewajibkan bangunan kalis gempa dan latihan', ['Menghentikan pergerakan plat', 'Membina rumah batu yang tinggi', 'Memindahkan semua penduduk ke negara lain'], 'Gempa tidak dapat dihalang, tetapi risikonya boleh dikurangkan.'],
 ['Lautan Atlantik semakin lebar beberapa sentimeter setahun. Apakah penjelasannya?', 'Plat di kedua-dua belah bergerak menjauhi', ['Air laut semakin banyak', 'Plat bertembung di tengah lautan', 'Pantai dihakis oleh ombak'], 'Magma naik di permatang tengah lautan dan membentuk kerak baharu.'],
 ['Iceland menjana elektrik daripada geoterma. Mengapakah Malaysia sukar melakukannya secara besar-besaran?', 'Malaysia jauh dari sempadan plat yang aktif', ['Malaysia tidak mempunyai air', 'Malaysia terlalu panas', 'Malaysia tidak menggunakan elektrik'], 'Sumber haba bawah tanah yang tinggi terdapat berhampiran sempadan plat.']],
m: [['Hai, saya Snowy! Kerak Bumi macam <b>jigsaw</b> yang bergerak!', '🧩 ; 🌍'], ['<b>Bertembung</b>: gunung. <b>Mencapah</b>: permatang lautan. <b>Berselisih</b>: gempa.', '➡️⬅️ ; ⬅️➡️ ; ⬆️⬇️'], ['<b>Lingkaran Api Pasifik</b>: tempat banyak gunung berapi.', '🔥 ; 🌊 ; 🌋']] },

{ id: 'batuan', icon: '🪨', title: 'Pembentukan dan Kepentingan Batuan',
n: `
# Tiga jenis batuan
|Jenis|Pembentukan|Contoh|
|**Igneus**|Magma atau lava yang **menyejuk dan membeku**|Granit, basalt|
|**Enapan (sedimen)**|Bahan yang **termendap, termampat dan tersimen**|Batu pasir, syal, batu kapur|
|**Metamorfosis**|Batuan lama **berubah akibat haba dan tekanan**|Marmar, kuarzit, sabak (slat)|
# Igneus jalar dalam dan jalar luar
- **Jalar dalam (rejahan)**: magma membeku perlahan di bawah permukaan, hablurnya **besar**. Contoh: granit.
- **Jalar luar (terobosan)**: lava membeku cepat di permukaan, hablurnya **halus**. Contoh: basalt.
# Perubahan batuan
|Batuan asal|Menjadi|
|Batu kapur|**Marmar**|
|Batu pasir|**Kuarzit**|
|Syal|**Sabak (slat)**|
|Granit|**Gneis**|
# Kitaran batuan
@batuan
# Kepentingan
- **Ekonomi**: bahan binaan, simen, marmar dan bijih timah.
- **Pelancongan**: Gua Mulu, Pulau Langkawi (Geopark).
- **Pertanian**: tanih daripada basalt sangat subur.
- **Sumber tenaga**: petroleum dan arang batu dalam batuan enapan.
! Marmar dari Ipoh dan Langkawi berasal daripada **batu kapur**.
? Mengapakah fosil terdapat dalam batuan enapan, bukan granit?|Fosil termendap bersama lapisan bahan. Dalam granit, haba magma memusnahkannya.`,
sq: [['pembentukan batuan enapan', ['Batuan terluluhawa', 'Bahan diangkut oleh sungai', 'Bahan termendap di dasar laut', 'Lapisan termampat', 'Bahan tersimen menjadi batuan']]],
p: [
 { q: 'Apakah jenis batuan bagi <b>{c}</b>?', o: 1, x: ['Batuan organik'], i: [['granit dan basalt', 'Igneus'], ['batu pasir dan syal', 'Enapan'], ['marmar dan kuarzit', 'Metamorfosis']] },
 { q: 'Apakah batuan yang terhasil apabila <b>{c}</b> menerima haba dan tekanan?', i: [['batu kapur', 'Marmar'], ['batu pasir', 'Kuarzit'], ['syal', 'Sabak|slat|batu loh'], ['granit', 'Gneis']] },
 { q: 'Apakah kepentingan batuan yang ditunjukkan oleh <b>{c}</b>?', o: 1, i: [['Gua Mulu', 'Pelancongan'], ['simen daripada batu kapur', 'Bahan binaan'], ['petroleum dalam batuan enapan', 'Sumber tenaga'], ['tanih subur daripada basalt', 'Pertanian']] } ],
tf: [['Granit ialah batuan igneus jalar dalam.', 1, 'Magma membeku perlahan di bawah permukaan.'], ['Hablur basalt lebih besar daripada granit.', 0, 'Basalt membeku cepat, jadi hablurnya halus.'], ['Marmar terbentuk daripada batu kapur.', 1, 'Akibat haba dan tekanan.'], ['Fosil biasa ditemui dalam batuan igneus.', 0, 'Fosil biasa ditemui dalam batuan enapan.'], ['Batuan boleh berubah dari satu jenis ke jenis yang lain.', 1, 'Proses ini dipanggil kitaran batuan.'], ['Batu pasir terbentuk daripada lava.', 0, 'Batu pasir terbentuk daripada pasir yang termampat dan tersimen.']],
k: [['Kamu menemui batuan berlapis-lapis yang mengandungi kesan cangkerang. Apakah kesimpulan yang paling munasabah?', 'Kawasan itu pernah menjadi dasar laut', ['Kawasan itu pernah menjadi gunung berapi', 'Batuan itu ialah granit', 'Batuan itu dibuat oleh manusia'], 'Lapisan dan fosil laut ialah ciri batuan enapan.'],
 ['Kuari dibuka di bukit batu kapur yang juga menjadi tarikan pelancong. Apakah keputusan yang seimbang?', 'Menetapkan zon larangan kuari di sekitar gua', ['Meletupkan semua bukit', 'Membenarkan kuari tanpa syarat', 'Menutup semua kuari di negara ini'], 'Zon membolehkan ekonomi dan warisan dijaga serentak.'],
 ['Pengukir mahu batu yang licin dan mudah digilap untuk lantai masjid. Batu manakah sesuai?', 'Marmar', ['Syal', 'Batu pasir', 'Arang batu'], 'Marmar padat dan boleh digilap sehingga berkilat.']],
m: [['Hai, saya Snowy! Batu pun ada keluarga: <b>igneus, enapan, metamorfosis</b>!', '🪨 ; 👨‍👩‍👧'], ['Magma sejuk ➜ <b>igneus</b>. Lapisan mampat ➜ <b>enapan</b>. Haba dan tekanan ➜ <b>metamorfosis</b>.', '🌋 ; 🥪 ; 🔥'], ['Batu kapur + haba + tekanan = <b>marmar</b>.', '=⚪ + 🔥 = ✨']] },

{ id: 'luluhawa', icon: '🍂', title: 'Proses dan Kesan Luluhawa',
n: `
**Luluhawa** ialah pemecahan dan pereputan batuan **di tempat asalnya** (in situ).
# Tiga jenis luluhawa
|Jenis|Proses|Contoh|
|**Fizikal (mekanikal)**|Batuan pecah tanpa perubahan kimia|Pengelupasan, tindakan ibun, pemecahan bongkah|
|**Kimia**|Mineral berubah akibat tindak balas|Pengoksidaan, pengkarbonan, hidrolisis, hidrasi, larutan|
|**Biologi**|Tindakan tumbuhan, haiwan dan manusia|Akar pokok, haiwan mengorek lubang|
# Proses penting
- **Pengelupasan**: panas siang dan sejuk malam menyebabkan lapisan luar mengelupas, di gurun.
- **Tindakan ibun**: air dalam rekahan membeku, mengembang dan memecahkan batuan, di kawasan sejuk.
- **Pengoksidaan**: besi bertindak balas dengan oksigen lalu menjadi perang kemerahan.
- **Pengkarbonan**: hujan berasid lemah melarutkan **batu kapur**, lalu membentuk gua, stalaktit dan stalagmit.
# Faktor
Iklim, jenis batuan, rekahan, tumbuhan dan masa. Luluhawa kimia paling giat di kawasan **panas dan lembap** seperti Malaysia.
# Kesan
**Positif**: membentuk tanih, bauksit dan gua. **Negatif**: tanah runtuh, bangunan dan monumen rosak.
! Luluhawa **tidak** mengangkut bahan. Jika bahan bergerak turun, itu gerakan jisim. Jika air membawanya, itu hakisan.
? Mengapakah tanih di Malaysia tebal dan kemerahan?|Luluhawa kimia sangat giat, dan besi dalam batuan teroksida.`,
sq: [['tindakan ibun', ['Air masuk ke dalam rekahan', 'Suhu turun di bawah 0 °C', 'Air membeku dan mengembang', 'Rekahan menjadi besar', 'Batuan pecah']]],
p: [
 { q: 'Apakah proses luluhawa yang <b>{c}</b>?', i: [['berlaku apabila air membeku dalam rekahan', 'Tindakan ibun|ibun'], ['melarutkan batu kapur dengan asid lemah', 'Pengkarbonan'], ['menjadikan batuan yang mengandungi besi berwarna perang', 'Pengoksidaan'], ['menyebabkan lapisan luar batuan terkupas di gurun', 'Pengelupasan']] },
 { q: 'Apakah jenis luluhawa bagi <b>{c}</b>?', o: 1, x: ['Luluhawa tektonik'], i: [['akar pokok yang memecahkan batu', 'Luluhawa biologi'], ['gua batu kapur yang terbentuk oleh hujan berasid', 'Luluhawa kimia'], ['batuan yang pecah akibat perubahan suhu', 'Luluhawa fizikal']] } ],
tf: [['Luluhawa berlaku di tempat asal batuan.', 1, 'Bahan tidak diangkut.'], ['Luluhawa kimia paling giat di kawasan kutub.', 0, 'Kawasan panas dan lembap lebih giat.'], ['Stalaktit terbentuk akibat luluhawa batu kapur.', 1, 'Kalsium karbonat termendap semula di bumbung gua.'], ['Tindakan ibun lazim berlaku di Malaysia.', 0, 'Suhu di Malaysia tidak mencapai takat beku kecuali jarang sekali di puncak Kinabalu.'], ['Luluhawa membantu pembentukan tanih.', 1, 'Batuan terurai menjadi zarah halus.'], ['Hujan asid melambatkan luluhawa bangunan batu.', 0, 'Hujan asid mempercepat luluhawa.']],
k: [['Monumen marmar di bandar perindustrian rosak lebih cepat daripada di kampung. Mengapa?', 'Gas dari kilang menghasilkan hujan asid', ['Marmar di kampung lebih baharu', 'Kampung tidak menerima hujan', 'Marmar di bandar diperbuat daripada kayu'], 'Asid melarutkan kalsium karbonat dalam marmar.'],
 ['Mengapakah tanah runtuh lebih kerap di lereng yang batuannya sudah terluluhawa dalam?', 'Lapisan tanah longgar dan tebal', ['Batuannya masih keras', 'Tiada air di situ', 'Lerengnya menjadi rata'], 'Bahan yang longgar mudah bergerak apabila menyerap air.'],
 ['Dua batu bersaiz sama ditinggalkan, satu di gurun dan satu di Malaysia. Yang manakah mengalami perubahan kimia lebih cepat?', 'Batu di Malaysia', ['Batu di gurun', 'Kedua-duanya tidak berubah', 'Kedua-duanya sama cepat'], 'Air dan suhu tinggi mempercepat tindak balas kimia.']],
m: [['Hai, saya Snowy! Batu besar pun boleh jadi tanah. Perlahan-lahan!', '🪨 ; ⏳ ; 🟤'], ['<b>Fizikal</b> pecah. <b>Kimia</b> berubah. <b>Biologi</b> oleh hidupan.', '🔨 ; 🧪 ; 🌱'], ['Hujan + batu kapur + masa = <b>gua</b>!', '=🌧️ + ⚪ + ⏳']] },

{ id: 'gerakanjisim', icon: '⚠️', title: 'Proses dan Kesan Gerakan Jisim',
n: `
**Gerakan jisim** ialah pergerakan bahan terluluhawa menuruni cerun akibat **tarikan graviti**.
# Jenis gerakan jisim
|Jenis|Kelajuan|Contoh|
|**Kesotan tanih**|Sangat perlahan|Pagar dan tiang condong|
|**Aliran lumpur**|Cepat|Lumpur mengalir selepas hujan lebat|
|**Gelinciran tanah (tanah runtuh)**|Sangat cepat|Lereng bukit runtuh|
|**Runtuhan batu**|Sangat cepat|Batu jatuh dari cerun curam|
# Faktor
- **Cerun** yang curam
- **Hujan lebat**: air menambah berat dan melicinkan tanah
- **Struktur batuan** yang retak
- **Gegaran** gempa atau letupan
- **Kegiatan manusia**: memotong bukit, menebang hutan dan menambah beban di atas cerun
# Kesan
Kehilangan nyawa, harta dan jalan musnah, sungai cetek dan pandang darat berubah.
# Langkah mengurangkan
|Langkah|Fungsi|
|**Tembok penahan**|Menyokong cerun|
|**Teres**|Mengurangkan kecuraman|
|**Tanaman tutup bumi**|Akar mencengkam tanah|
|**Saliran cerun**|Mengalirkan air keluar|
|**Undang-undang**|Mengehadkan pembangunan di cerun curam|
! Tanda awal: retakan tanah, pokok condong dan air keruh keluar dari cerun. Segera berpindah.
~ Gerakan jisim digerakkan oleh **graviti**, bukan oleh sungai atau angin.
? Mengapakah tanah runtuh kerap berlaku pada musim tengkujuh?|Hujan berpanjangan menepukan tanah, jadi tanah menjadi berat dan licin.`,
sq: [['kejadian tanah runtuh selepas hujan', ['Hujan turun berhari-hari', 'Air meresap ke dalam tanah', 'Tanah menjadi berat dan licin', 'Cengkaman tanah menjadi lemah', 'Tanah menggelongsor']]],
p: [
 { q: 'Apakah jenis gerakan jisim yang <b>{c}</b>?', i: [['berlaku sangat perlahan dan menyebabkan pagar condong', 'Kesotan tanih|kesotan tanah|kesotan'], ['membawa lumpur selepas hujan lebat', 'Aliran lumpur'], ['menyebabkan lereng bukit menggelongsor dengan cepat', 'Gelinciran tanah|tanah runtuh'], ['menyebabkan bongkah jatuh dari tebing', 'Runtuhan batu']] },
 { q: 'Apakah langkah yang <b>{c}</b>?', o: 1, i: [['menyokong cerun dengan konkrit', 'Tembok penahan'], ['mengurangkan kecuraman dengan membina tangga', 'Teres'], ['mencengkam tanah dengan akar', 'Tanaman tutup bumi'], ['mengalirkan air hujan keluar dari cerun', 'Saliran cerun']] } ],
tf: [['Graviti menggerakkan bahan menuruni cerun.', 1, 'Itulah daya utama gerakan jisim.'], ['Kesotan tanih berlaku dalam masa beberapa saat.', 0, 'Kesotan sangat perlahan.'], ['Menebang hutan di lereng meningkatkan risiko tanah runtuh.', 1, 'Akar tidak lagi mencengkam tanah.'], ['Hujan lebat mengurangkan risiko tanah runtuh.', 0, 'Air menambah berat dan melicinkan tanah.'], ['Pokok condong boleh menjadi tanda cerun bergerak.', 1, 'Tanah di bawahnya sedang bergerak perlahan.'], ['Membina rumah besar di puncak cerun tidak menambah risiko.', 0, 'Beban tambahan melemahkan cerun.']],
k: [['Penduduk melihat retakan baharu dan air keruh di lereng belakang rumah semasa hujan lebat. Apakah tindakan segera?', 'Berpindah dan melaporkan kepada pihak berkuasa', ['Menampal retakan dengan simen', 'Menunggu hujan berhenti di dalam rumah', 'Menebang pokok di lereng'], 'Itu tanda cerun hampir runtuh.'],
 ['Pemaju mahu membina kondominium di cerun curam. Apakah syarat yang paling penting?', 'Laporan geoteknik dan kawalan cerun diluluskan', ['Reka bentuk yang mewah', 'Kolam renang di puncak', 'Bilangan unit yang lebih banyak'], 'Kestabilan cerun mesti dipastikan sebelum pembinaan.'],
 ['Mengapakah menanam rumput dan pokok lebih mampan daripada konkrit sahaja?', 'Akar mencengkam tanah dan menyerap air', ['Pokok menambah kecuraman', 'Konkrit tidak boleh dibuat di Malaysia', 'Pokok menghentikan graviti'], 'Tumbuhan memulihkan diri dan mengekalkan alam sekitar.']],
m: [['Hai, saya Snowy! Cerun curam + hujan lebat = <b>bahaya</b>!', '⛰️ ; 🌧️ ; ⚠️'], ['<b>Kesotan</b> perlahan macam siput. <b>Tanah runtuh</b> laju macam kereta!', '🐌 ; 🏎️'], ['Nampak <b>retakan</b>? Cepat berpindah dan lapor!', '👀 ; 🏃 ; 📞']] },

{ id: 'sungai4', icon: '🌊', title: 'Pembentukan dan Kelestarian Sungai',
n: `
Sungai mengubah bentuk muka bumi melalui **hakisan, pengangkutan** dan **pemendapan**.
# Proses hakisan sungai
|Proses|Maksud|
|**Lelasan (abrasi)**|Batu dan pasir menggesel dasar dan tebing|
|**Lagaan (atrisi)**|Batu berlaga sesama sendiri lalu menjadi kecil|
|**Tindakan hidraul**|Kekuatan air memecahkan tebing|
|**Larutan**|Air melarutkan mineral|
# Proses pengangkutan
**Seretan** (batu besar), **lompatan** (kerikil), **apungan** (lumpur halus) dan **larutan** (mineral).
# Bentuk muka bumi
|Peringkat|Bentuk muka bumi|
|Hulu|Lembah V, air terjun, jeram, **lubuk periuk**, genting|
|Tengah|Likuan, **tebing sungai (river cliff)**, beting pasir|
|Hilir|Dataran banjir, **tetambak**, tasik ladam, **delta**|
# Pembentukan tasik ladam
@ladam
# Kepentingan dan ancaman
Bekalan air, hidroelektrik, pertanian dan pelancongan. Ancamannya: pencemaran, perlombongan pasir, penebangan dan pembangunan di tebing.
# Mengekalkan sungai
Rawat sisa kilang, pasang perangkap sampah, tanam pokok di tebing, kuatkuasakan undang-undang dan jalankan program seperti **River of Life**.
~ Di selekoh, aliran **deras di luar** menghakis, dan aliran **perlahan di dalam** memendapkan.
? Mengapakah delta tidak terbentuk di semua muara?|Delta memerlukan muatan yang banyak dan laut yang tenang. Arus kuat akan membawa mendapan pergi.`,
sq: [['pembentukan tasik ladam', ['Sungai membentuk likuan', 'Tebing luar dihakis', 'Genting likuan menjadi sempit', 'Banjir memintas genting', 'Likuan terputus menjadi tasik']]],
p: [
 { q: 'Apakah proses hakisan sungai yang <b>{c}</b>?', i: [['menggesel dasar sungai dengan batu dan pasir', 'Lelasan|abrasi|geselan'], ['menyebabkan batu berlaga sesama sendiri', 'Lagaan|atrisi'], ['menggunakan kekuatan air semata-mata', 'Tindakan hidraul|hidraul'], ['melarutkan mineral dalam batuan', 'Larutan']] },
 { q: 'Apakah cara sungai mengangkut <b>{c}</b>?', o: 1, i: [['batu besar di dasar', 'Seretan'], ['kerikil yang melantun', 'Lompatan'], ['lumpur halus dalam air', 'Apungan'], ['mineral yang tidak kelihatan', 'Larutan']] },
 { q: 'Apakah bentuk muka bumi yang <b>{c}</b>?', i: [['terbentuk apabila likuan terputus', 'Tasik ladam'], ['terbentuk di muara oleh pemendapan', 'Delta'], ['berupa lubang bulat di dasar hulu sungai', 'Lubuk periuk'], ['berupa benteng semula jadi di tepi sungai', 'Tetambak']] } ],
tf: [['Hakisan lebih kuat di tebing luar selekoh.', 1, 'Aliran di bahagian luar lebih deras.'], ['Delta terbentuk oleh hakisan.', 0, 'Delta terbentuk oleh pemendapan.'], ['Lumpur halus diangkut secara apungan.', 1, 'Lumpur ringan terampai dalam air.'], ['Lubuk periuk terbentuk di dataran banjir.', 0, 'Lubuk periuk terbentuk di peringkat hulu.'], ['Perlombongan pasir boleh merosakkan tebing sungai.', 1, 'Dasar menjadi dalam dan tebing runtuh.'], ['Lagaan menjadikan batu lebih besar.', 0, 'Lagaan menjadikan batu lebih kecil dan bulat.']],
k: [['Rumah dibina di tebing luar selekoh sungai. Apakah risikonya?', 'Tebing akan runtuh akibat hakisan', ['Sungai akan menjadi cetek di situ', 'Pasir akan menutup rumah', 'Tiada risiko'], 'Aliran deras di bahagian luar menghakis tebing.'],
 ['Selepas empangan dibina, pantai di muara semakin terhakis. Mengapa?', 'Muatan sungai terperangkap di empangan', ['Empangan menambah pasir di pantai', 'Ombak menjadi lebih tenang', 'Air laut menjadi tawar'], 'Kurang mendapan sampai ke muara untuk menggantikan pasir yang dihakis.'],
 ['Majlis bandaran mahu memulihkan sungai yang kotor. Apakah langkah pertama yang paling tepat?', 'Mengenal pasti dan mengawal punca pencemaran', ['Mewarnakan air sungai', 'Menutup sungai dengan konkrit', 'Memindahkan ikan ke tempat lain'], 'Pembersihan tidak akan kekal jika puncanya masih ada.']],
m: [['Hai, saya Snowy! Sungai ialah <b>pengukir</b> yang sangat sabar!', '🏞️ ; 🗿'], ['Selekoh: <b>luar dihakis</b>, <b>dalam dimendapkan</b>.', '〰️ ; ⛏️ ; 🏖️'], ['Likuan terputus ➜ <b>tasik ladam</b>, bentuk ladam kuda!', '🐴 ; 🧲']] },

{ id: 'ombak', icon: '🏖️', title: 'Tindakan Ombak di Pinggir Pantai',
n: `
**Ombak** terjadi apabila angin bertiup di permukaan laut. Kekuatannya bergantung pada **kelajuan angin, tempoh tiupan** dan **jarak tiupan (fetch)**.
# Jenis ombak
|Ombak pembina|Ombak pembinasa|
|**Damparan** lebih kuat|**Basuhan (balikan)** lebih kuat|
|Memendapkan bahan|Menghakis pantai|
|Pantai landai|Pantai curam|
# Bentuk muka bumi hakisan
@pantai
**Tebing tinggi, teres hakisan ombak, tanjung, gua laut, gerbang laut** dan **batu tunggul**.
# Bentuk muka bumi pemendapan
|Bentuk|Ciri|
|**Pantai**|Pasir atau lumpur di tepi laut|
|**Anak tanjung (spit)**|Beting panjang yang bersambung dengan darat pada satu hujung|
|**Beting pasir**|Timbunan pasir di hadapan pantai|
|**Tombolo**|Beting yang menyambungkan pulau dengan daratan|
|**Lagun**|Air laut yang terkepung oleh beting|
**Hanyutan pesisir** membawa pasir di sepanjang pantai secara zig-zag.
# Langkah mencegah hakisan pantai
Tembok penahan ombak, **groin**, pemecah ombak, tetrapod, menambak pasir dan menanam bakau.
! Gua laut ➜ gerbang laut ➜ batu tunggul.
? Mengapakah groin di satu pantai boleh merosakkan pantai jirannya?|Groin memerangkap pasir, jadi pantai di sebelahnya kurang menerima pasir.`,
sq: [['pembentukan batu tunggul', ['Ombak menghakis rekahan di tanjung', 'Gua laut terbentuk', 'Gua bercantum menjadi gerbang laut', 'Bumbung gerbang runtuh', 'Batu tunggul tertinggal']]],
p: [
 { q: 'Apakah bentuk muka bumi yang <b>{c}</b>?', i: [['tertinggal apabila bumbung gerbang runtuh', 'Batu tunggul'], ['terbentuk apabila dua gua bercantum', 'Gerbang laut'], ['menyambungkan pulau dengan daratan', 'Tombolo'], ['terkepung oleh beting pasir dan berisi air', 'Lagun'], ['panjang dan bersambung dengan darat pada satu hujung', 'Anak tanjung|spit']] },
 { q: 'Apakah istilah bagi <b>{c}</b>?', i: [['gerakan air naik ke pantai', 'Damparan'], ['gerakan air kembali ke laut', 'Basuhan|balikan|basuhan balik'], ['pergerakan pasir di sepanjang pantai', 'Hanyutan pesisir|hanyutan pantai'], ['tembok berserenjang dengan pantai untuk memerangkap pasir', 'Groin']] } ],
tf: [['Ombak pembinasa menghakis pantai.', 1, 'Basuhannya lebih kuat daripada damparan.'], ['Tombolo menyambungkan pulau dengan daratan.', 1, 'Beting pasir menjadi penyambung.'], ['Batu tunggul terbentuk sebelum gua laut.', 0, 'Gua laut terbentuk dahulu.'], ['Angin menghasilkan ombak.', 1, 'Semakin kuat angin, semakin besar ombak.'], ['Anak tanjung ialah bentuk hakisan.', 0, 'Anak tanjung terbentuk oleh pemendapan.'], ['Hutan bakau membantu mencegah hakisan pantai.', 1, 'Akarnya mengurangkan tenaga ombak.']],
k: [['Pantai di Terengganu lebih kuat dihakis pada bulan Disember. Mengapa?', 'Monsun Timur Laut membawa ombak besar', ['Tiada angin pada bulan Disember', 'Laut menjadi kering', 'Pasir mencair akibat panas'], 'Angin kencang dan fetch yang panjang di Laut China Selatan menghasilkan ombak pembinasa.'],
 ['Kampung nelayan mengalami hakisan. Peruntukan sedikit, dan pantainya berlumpur. Apakah pilihan paling sesuai?', 'Menanam semula bakau', ['Membina tembok konkrit sepanjang pantai', 'Mengimport pasir setiap bulan', 'Memindahkan laut'], 'Bakau murah, sesuai di lumpur dan menambah hidupan laut.'],
 ['Hotel mengambil pasir dari pantai berhampiran untuk pembinaan. Apakah kesan jangka panjangnya?', 'Pantai semakin sempit dan pelancong berkurang', ['Pantai semakin lebar', 'Ombak berhenti', 'Terumbu karang bertambah'], 'Pasir yang diambil tidak sempat diganti oleh proses semula jadi.']],
m: [['Hai, saya Snowy! Saya takut air, tetapi saya suka <b>pantai</b>!', '🐱 ; 🏖️'], ['<b>Gua</b> ➜ <b>gerbang</b> ➜ <b>batu tunggul</b>.', '🕳️ ; 🌉 ; 🗿'], ['Ombak <b>pembina</b> menambah pasir. Ombak <b>pembinasa</b> mengambil pasir.', '➕🏖️ ; ➖🏖️']] },

{ id: 'pendudukdunia', icon: '🌐', title: 'Taburan Penduduk Dunia',
n: `
Penduduk dunia melebihi **8 bilion** orang sejak November 2022, tetapi taburannya **tidak sekata**.
# Kawasan mengikut kepadatan
|Kepadatan|Kawasan|
|**Tinggi**|Asia Timur, Asia Selatan, Eropah Barat, timur laut Amerika Syarikat|
|**Sederhana**|Eropah Timur, Afrika Barat, sebahagian Asia Tenggara|
|**Rendah**|Gurun Sahara, Siberia, Lembangan Amazon, Greenland|
# Faktor fizikal
- **Iklim**: kawasan terlalu sejuk atau kering jarang didiami.
- **Bentuk muka bumi**: tanah pamah lebih padat daripada gunung tinggi.
- **Tanih**: Lembah Nil dan Delta Ganges subur.
- **Sumber air dan mineral**.
# Faktor manusia
- **Ekonomi**: perindustrian dan perdagangan
- **Pengangkutan**
- **Politik**: keamanan dan dasar kerajaan
- **Sejarah**: tapak tamadun awal
# Negara paling ramai penduduk
**India** dan **China** masing-masing mempunyai lebih 1.4 bilion orang. India menjadi yang paling ramai sejak tahun 2023.
! Kepadatan kasar = jumlah penduduk ÷ luas kawasan. **Asia** ialah benua paling ramai penduduk.
? Mengapakah Lembah Nil sangat padat, sedangkan kelilingnya gurun?|Sungai Nil membekalkan air dan lanar yang subur di tengah-tengah kawasan yang kering.`,
p: [
 { q: 'Apakah kepadatan penduduk di <b>{c}</b>?', o: 1, x: ['Sifar'], i: [['Asia Selatan dan Asia Timur', 'Tinggi'], ['Gurun Sahara dan Siberia', 'Rendah'], ['Eropah Timur', 'Sederhana']] },
 { q: 'Apakah faktor yang menerangkan <b>{c}</b>?', o: 1, i: [['penduduk yang jarang di Siberia', 'Iklim yang sangat sejuk'], ['penduduk yang padat di Lembah Nil', 'Tanih subur dan air'], ['penduduk yang jarang di Himalaya', 'Bentuk muka bumi bergunung'], ['penduduk yang padat di Lembah Ruhr, Jerman', 'Perindustrian']] },
 { q: 'Namakan <b>{c}</b>.', o: 1, x: ['Afrika', 'Rusia'], i: [['benua yang paling ramai penduduk', 'Asia'], ['negara yang paling ramai penduduk sejak 2023', 'India']] } ],
tf: [['Taburan penduduk dunia tidak sekata.', 1, 'Ada kawasan yang padat dan ada yang hampir kosong.'], ['Afrika ialah benua paling ramai penduduk.', 0, 'Asia yang paling ramai.'], ['Peperangan boleh mengurangkan penduduk sesuatu kawasan.', 1, 'Penduduk berpindah untuk mencari keselamatan.'], ['Lembangan Amazon sangat padat.', 0, 'Hutan tebal menyebabkannya berpenduduk jarang.'], ['Kawasan delta sungai biasanya padat.', 1, 'Tanihnya subur dan air mudah diperoleh.'], ['Penduduk dunia masih kurang daripada 5 bilion.', 0, 'Penduduk dunia melebihi 8 bilion.']],
k: [['Dubai terletak di gurun tetapi padat penduduknya. Apakah kesimpulan yang boleh dibuat?', 'Faktor ekonomi dan teknologi mengatasi faktor fizikal', ['Gurun Dubai sebenarnya hutan', 'Iklim tidak pernah mempengaruhi penduduk', 'Penduduk Dubai ialah petani padi'], 'Penyaman udara, air nyahgaram dan pekerjaan menarik penduduk.'],
 ['Tasik yang membekalkan air kepada sebuah wilayah semakin kering. Apakah yang akan berlaku kepada taburan penduduk?', 'Penduduk berpindah dan kepadatan menurun', ['Kepadatan meningkat dengan cepat', 'Penduduk menjadi nelayan', 'Tiada perubahan'], 'Air ialah keperluan asas petempatan.'],
 ['Mengapakah kepadatan sahaja tidak menunjukkan taraf hidup?', 'Negara padat boleh jadi kaya atau miskin', ['Semua negara padat miskin', 'Semua negara jarang penduduk kaya', 'Kepadatan mengukur pendapatan'], 'Bandingkan Singapura dengan Bangladesh.']],
m: [['Hai, saya Snowy! Lebih <b>8 bilion</b> manusia. Siapa akan garu dagu saya?', '🌍 ; 👥 ; 🐱'], ['Padat: <b>Asia Selatan, Asia Timur</b>. Jarang: <b>gurun, kutub</b>.', '🏙️ ; 🏜️'], ['<b>India</b> paling ramai penduduk sejak 2023.', '🇮🇳 ; 1️⃣']] },

{ id: 'pertambahan', icon: '👶', title: 'Pertambahan Penduduk Dunia',
n: `
# Rumus penting
! Kadar pertambahan semula jadi = **kadar kelahiran − kadar kematian**
|Istilah|Maksud|
|**Kadar kelahiran kasar**|Bilangan kelahiran bagi setiap 1 000 orang setahun|
|**Kadar kematian kasar**|Bilangan kematian bagi setiap 1 000 orang setahun|
|**Jangka hayat**|Purata umur seseorang dijangka hidup|
Contoh: kelahiran 18 dan kematian 5 bagi setiap 1 000 orang. Pertambahan = 13 bagi setiap 1 000, iaitu **1.3%**.
# Piramid penduduk
@piramid
|Bentuk|Maksud|Contoh|
|**Tapak lebar**|Kelahiran tinggi, ramai kanak-kanak|Niger|
|**Tapak sempit**|Kelahiran rendah, ramai warga emas|Jepun|
# Faktor pertambahan
Kemajuan perubatan, makanan yang mencukupi, kahwin muda, agama dan budaya, serta dasar kerajaan.
# Kesan
|Penduduk berlebihan|Penduduk kurang atau menua|
|Pengangguran, kemiskinan, rumah tidak mencukupi|Kekurangan pekerja, kos penjagaan warga emas tinggi|
# Langkah
Perancangan keluarga, galakan kelahiran, pendidikan, menaikkan umur persaraan dan mengambil pekerja asing.
~ Kelahiran yang menurun tidak bermaksud jumlah penduduk terus menurun. Jumlahnya masih bertambah selagi kelahiran melebihi kematian.
? Mengapakah Jepun menggalakkan warga emas terus bekerja?|Bilangan pekerja muda berkurang akibat kadar kelahiran yang rendah.`,
p: [
 { q: 'Berapakah kadar pertambahan semula jadi jika <b>{c}</b> bagi setiap 1 000 orang?', o: 1, i: [['kelahiran 18 dan kematian 5', '1.3%', '(18 − 5) ÷ 10 = 1.3%.'], ['kelahiran 40 dan kematian 10', '3.0%', '(40 − 10) ÷ 10 = 3%.'], ['kelahiran 8 dan kematian 10', '−0.2%', '(8 − 10) ÷ 10 = −0.2%. Penduduk berkurang.'], ['kelahiran 15 dan kematian 8', '0.7%', '(15 − 8) ÷ 10 = 0.7%.']] },
 { q: 'Apakah istilah bagi <b>{c}</b>?', i: [['bilangan kelahiran bagi setiap 1 000 orang setahun', 'Kadar kelahiran|kadar kelahiran kasar'], ['purata umur seseorang dijangka hidup', 'Jangka hayat'], ['graf yang menunjukkan umur dan jantina penduduk', 'Piramid penduduk'], ['bilangan kematian bagi setiap 1 000 orang setahun', 'Kadar kematian|kadar kematian kasar']] },
 { q: 'Apakah dasar yang sesuai untuk negara yang mengalami <b>{c}</b>?', o: 1, x: ['Mengurangkan sekolah dan hospital'], i: [['kelahiran yang terlalu tinggi', 'Perancangan keluarga'], ['kelahiran yang terlalu rendah', 'Bantuan kewangan untuk bayi baharu'], ['kekurangan pekerja', 'Mengambil pekerja asing']] } ],
tf: [['Pertambahan semula jadi ialah kelahiran tolak kematian.', 1, 'Migrasi tidak termasuk dalam rumus ini.'], ['Piramid dengan tapak lebar menunjukkan kelahiran rendah.', 0, 'Tapak lebar menunjukkan kelahiran tinggi.'], ['Kemajuan perubatan mengurangkan kadar kematian.', 1, 'Vaksin dan rawatan menyelamatkan nyawa.'], ['Jepun mempunyai penduduk yang semakin menua.', 1, 'Peratus warga emasnya sangat tinggi.'], ['Jangka hayat ialah jumlah penduduk sesebuah negara.', 0, 'Jangka hayat ialah purata umur yang dijangka.'], ['Jika kematian melebihi kelahiran, pertambahan semula jadi negatif.', 1, 'Penduduk berkurang secara semula jadi.']],
k: [['Piramid penduduk negara X mempunyai tapak yang sangat lebar. Apakah yang perlu ditambah dalam masa terdekat?', 'Sekolah dan klinik kanak-kanak', ['Rumah penjagaan warga emas', 'Umur persaraan', 'Pekerja asing'], 'Bilangan kanak-kanaknya sangat ramai.'],
 ['Malaysia menuju negara menua. Apakah persediaan individu yang terbaik?', 'Menyimpan untuk persaraan dan menjaga kesihatan', ['Berhenti bekerja lebih awal', 'Bergantung sepenuhnya kepada anak', 'Mengelakkan simpanan'], 'Jangka hayat yang panjang memerlukan simpanan yang lebih banyak.'],
 ['Pendidikan kepada wanita sering menurunkan kadar kelahiran. Mengapa?', 'Mereka berkahwin lewat dan merancang keluarga', ['Pendidikan menyebabkan penyakit', 'Wanita berpendidikan tidak boleh berkahwin', 'Sekolah melarang kelahiran'], 'Kerjaya dan pengetahuan mempengaruhi pilihan bilangan anak.']],
m: [['Hai, saya Snowy! Kelahiran tolak kematian = <b>pertambahan semula jadi</b>.', '👶 ; ➖ ; ⚰️'], ['Piramid <b>tapak lebar</b>: ramai kanak-kanak. <b>Tapak sempit</b>: ramai warga emas.', '🔺👶 ; 🔻👴'], ['Bahagi 10 untuk tukar "setiap 1 000" kepada <b>peratus</b>.', '=13 ➜ 1.3%']] },

{ id: 'migrasi', icon: '🧳', title: 'Migrasi Penduduk',
n: `
**Migrasi** ialah perpindahan penduduk dari satu tempat ke tempat lain untuk menetap, sama ada sementara atau kekal.
# Jenis migrasi
|Migrasi dalaman|Migrasi antarabangsa|
|Luar bandar ➜ bandar|**Emigrasi**: keluar dari negara|
|Bandar ➜ luar bandar|**Imigrasi**: masuk ke negara|
|Bandar ➜ bandar||
|Luar bandar ➜ luar bandar||
# Faktor tolakan dan tarikan
|Faktor tolakan (tempat asal)|Faktor tarikan (destinasi)|
|Kurang pekerjaan|Peluang pekerjaan|
|Bencana alam|Selamat|
|Peperangan|Keamanan|
|Kurang kemudahan|Sekolah dan hospital yang baik|
# Kesan
|Tempat asal|Destinasi|
|Kurang tenaga muda, tanah terbiar|Tenaga kerja bertambah|
|Menerima **kiriman wang**|Kesesakan, setinggan dan pengangguran|
# Migrasi paksa
**Pelarian** berpindah kerana perang, penindasan atau bencana.
! **E**migrasi = **e**xit (keluar). **I**migrasi = **i**n (masuk).
~ Pelancong bukan migran kerana mereka tidak menetap.
? Apakah maksud "penghijrahan cerdik pandai"?|Golongan mahir berpindah ke negara lain untuk gaji lebih tinggi, jadi negara asal kehilangan kepakaran.`,
p: [
 { q: 'Apakah istilah bagi <b>{c}</b>?', i: [['berpindah keluar dari sesebuah negara', 'Emigrasi'], ['berpindah masuk ke sesebuah negara', 'Imigrasi'], ['orang yang berpindah kerana perang atau penindasan', 'Pelarian'], ['perpindahan di dalam negara yang sama', 'Migrasi dalaman']] },
 { q: 'Apakah jenis faktor bagi <b>{c}</b>?', o: 1, x: ['Faktor kebetulan', 'Faktor neutral'], i: [['banjir besar di kampung asal', 'Faktor tolakan'], ['gaji tinggi di bandar', 'Faktor tarikan']] },
 { q: 'Apakah jenis migrasi bagi <b>{c}</b>?', o: 1, i: [['pemuda kampung yang bekerja di Kuala Lumpur', 'Luar bandar ke bandar'], ['pesara Kuala Lumpur yang pulang ke kampung', 'Bandar ke luar bandar'], ['peneroka yang berpindah dari kampung ke FELDA', 'Luar bandar ke luar bandar'], ['jurutera yang berpindah dari Ipoh ke Johor Bahru', 'Bandar ke bandar']] } ],
tf: [['Peluang pekerjaan ialah faktor tarikan.', 1, 'Faktor ini menarik orang ke destinasi.'], ['Emigrasi bermaksud masuk ke sesebuah negara.', 0, 'Emigrasi bermaksud keluar.'], ['Kiriman wang membantu keluarga di tempat asal.', 1, 'Wang digunakan untuk makanan dan pendidikan.'], ['Peperangan ialah faktor tarikan.', 0, 'Peperangan ialah faktor tolakan.'], ['Migrasi luar bandar ke bandar boleh menyebabkan kesesakan.', 1, 'Rumah dan pengangkutan tidak mencukupi.'], ['Pelancong yang bercuti tiga hari ialah migran.', 0, 'Pelancong tidak menetap.']],
k: [['Kampung kamu kehilangan ramai belia. Apakah cara terbaik untuk menarik mereka kembali?', 'Mewujudkan pekerjaan dan Internet laju di kampung', ['Menutup jalan ke bandar', 'Mengurangkan sekolah', 'Menaikkan harga rumah di kampung'], 'Pekerjaan dan kemudahan ialah sebab utama mereka berpindah.'],
 ['Doktor Malaysia ramai yang bekerja di luar negara. Apakah kesan kepada Malaysia?', 'Beban doktor yang tinggal bertambah', ['Hospital menjadi lebih kosong', 'Pesakit menjadi lebih sihat', 'Kos latihan doktor menjadi sifar'], 'Ini contoh penghijrahan cerdik pandai.'],
 ['Kenaikan aras laut menyebabkan penduduk sebuah pulau berpindah. Apakah jenis migrasi ini?', 'Migrasi paksa akibat alam sekitar', ['Migrasi sukarela untuk bekerja', 'Pelancongan', 'Migrasi musiman pelajar'], 'Mereka berpindah kerana tempat asal tidak lagi selamat.']],
m: [['Hai, saya Snowy! Saya pernah berhijrah: dari sofa ke katil!', '🛋️ ; ➡️ ; 🛏️'], ['<b>Tolakan</b> menolak kita pergi. <b>Tarikan</b> menarik kita datang.', '👋 ; 🧲'], ['<b>E</b>migrasi: keluar (exit). <b>I</b>migrasi: masuk (in).', '🛫 ; 🛬']] },

{ id: 'petempatan4', icon: '🏡', title: 'Petempatan',
n: `
# Faktor kewujudan petempatan
|Fizikal|Manusia|
|Tanah pamah, sungai, tanih subur, sumber mineral|Pusat pentadbiran, pengangkutan, perdagangan, agama|
# Hierarki petempatan
Dari yang paling banyak dan kecil kepada yang paling sedikit dan besar:
**kampung ➜ pekan ➜ bandar ➜ bandar raya ➜ metropolis ➜ megalopolis**
@hierarki
- Semakin tinggi hierarki, semakin **sedikit bilangannya**, semakin **ramai penduduk** dan semakin **banyak perkhidmatan**.
# Pola petempatan
Berpusat, berjajar, berselerak dan berkelompok.
# Fungsi petempatan
Pentadbiran, perdagangan, pendidikan, pelabuhan, perindustrian, pelancongan, keagamaan dan kediaman.
# Istilah
|Istilah|Maksud|
|**Metropolis**|Bandar raya sangat besar yang menguasai kawasan sekitarnya|
|**Konurbasi**|Beberapa bandar yang membesar lalu bercantum, contohnya Lembah Klang|
|**Megalopolis**|Rangkaian konurbasi yang sangat luas, contohnya Boston hingga Washington|
|**Megabandar**|Bandar dengan 10 juta penduduk atau lebih|
! Kampung menjual barang keperluan harian. Bandar raya menyediakan perkhidmatan khusus seperti hospital pakar.
? Mengapakah hospital pakar tidak dibina di setiap kampung?|Kosnya tinggi dan memerlukan jumlah pengguna yang ramai.`,
sq: [['hierarki petempatan daripada kecil kepada besar', ['Kampung', 'Pekan', 'Bandar', 'Bandar raya', 'Metropolis', 'Megalopolis']]],
p: [
 { q: 'Apakah istilah bagi <b>{c}</b>?', i: [['beberapa bandar yang membesar lalu bercantum', 'Konurbasi'], ['bandar dengan 10 juta penduduk atau lebih', 'Megabandar|bandar mega'], ['rangkaian konurbasi yang sangat luas', 'Megalopolis'], ['bandar raya sangat besar yang menguasai kawasan sekitar', 'Metropolis']] },
 { q: 'Apakah fungsi utama <b>{c}</b>?', o: 1, i: [['Putrajaya', 'Pentadbiran'], ['Makkah', 'Keagamaan'], ['Rotterdam', 'Pelabuhan'], ['Oxford', 'Pendidikan']] },
 { q: 'Di petempatan manakah <b>{c}</b> lazimnya terdapat?', o: 1, x: ['Rumah panjang'], i: [['kedai runcit kecil dan surau sahaja', 'Kampung'], ['hospital pakar dan lapangan terbang antarabangsa', 'Bandar raya'], ['pasar minggu, klinik dan bank kecil', 'Pekan']] } ],
tf: [['Semakin tinggi hierarki petempatan, semakin banyak perkhidmatannya.', 1, 'Penduduk yang ramai menampung perkhidmatan khusus.'], ['Bilangan metropolis lebih banyak daripada kampung.', 0, 'Kampung paling banyak.'], ['Lembah Klang ialah contoh konurbasi.', 1, 'Kuala Lumpur, Petaling Jaya, Shah Alam dan Klang hampir bercantum.'], ['Megabandar mempunyai sekurang-kurangnya 10 juta penduduk.', 1, 'Contohnya Tokyo dan Jakarta.'], ['Petempatan awal lazimnya jauh dari sungai.', 0, 'Sungai membekalkan air dan pengangkutan.'], ['Satu bandar hanya boleh mempunyai satu fungsi.', 0, 'Kebanyakan bandar mempunyai pelbagai fungsi.']],
k: [['Lombong emas ditemui di kawasan terpencil. Apakah urutan perubahan yang paling mungkin?', 'Perkhemahan pekerja, kemudian pekan, kemudian bandar', ['Megalopolis, kemudian kampung', 'Bandar raya, kemudian hutan', 'Tiada petempatan akan muncul'], 'Pekerjaan menarik penduduk, dan perkhidmatan mengikut.'],
 ['Dua pekan bersebelahan membesar sehingga tiada sempadan jelas. Apakah cabaran utama?', 'Menyelaras pengangkutan dan sampah antara dua majlis', ['Kekurangan penduduk', 'Terlalu banyak tanah kosong', 'Kedua-dua pekan mesti ditutup'], 'Konurbasi memerlukan perancangan bersama.'],
 ['Mengapakah pasar raya besar jarang dibuka di kampung kecil?', 'Pelanggannya tidak mencukupi untuk menampung kos', ['Penduduk kampung tidak makan', 'Undang-undang melarang kedai', 'Tanahnya terlalu mahal'], 'Setiap perkhidmatan memerlukan jumlah pelanggan minimum.']],
m: [['Hai, saya Snowy! Dari kampung kecil ke <b>megalopolis</b>!', '🏡 ; 🏘️ ; 🏙️'], ['Semakin besar, semakin <b>sedikit bilangannya</b>. Macam piramid.', '🔺'], ['Bandar bercantum = <b>konurbasi</b>. Contohnya Lembah Klang.', '🏙️🤝🏙️']] },

{ id: 'urbanisasi', icon: '🌆', title: 'Urbanisasi',
n: `
**Urbanisasi** ialah proses **pertambahan peratus penduduk** yang tinggal di bandar.
! Kadar urbanisasi = penduduk bandar ÷ jumlah penduduk × 100
Menurut Banci 2020, kira-kira **75%** penduduk Malaysia tinggal di bandar. Pada tahun 1970, kadarnya kurang daripada 30%.
# Punca urbanisasi
- Migrasi dari luar bandar
- Pertambahan semula jadi di bandar
- Perindustrian dan peluang pekerjaan
- Pembukaan bandar baharu dan perluasan sempadan bandar
# Kesan
|Positif|Negatif|
|Pekerjaan dan perniagaan|Kesesakan lalu lintas|
|Kemudahan lebih baik|**Setinggan** dan rumah mahal|
|Infrastruktur maju|Pencemaran udara, air dan bunyi|
|Inovasi|**Pulau haba bandar** dan banjir kilat|
||Jenayah dan masalah sosial|
# Langkah mengatasi
|Masalah|Langkah|
|Kesesakan|Pengangkutan awam, tempat letak kereta di pinggir bandar|
|Rumah mahal|**Rumah mampu milik**|
|Banjir kilat|Kolam takungan, **Terowong SMART**|
|Haba|Taman bandar dan bumbung hijau|
|Penduduk tertumpu|Membangunkan luar bandar dan bandar baharu|
# Bandar mampan
Menjaga ekonomi, masyarakat dan alam sekitar serentak. Bandar pintar menggunakan data untuk mengurus lalu lintas dan sampah.
? Mengapakah banjir kilat kerap berlaku di pusat bandar?|Permukaan simen tidak menyerap air, dan longkang tersumbat atau terlalu kecil.`,
p: [
 { q: 'Berapakah kadar urbanisasi jika <b>{c}</b>?', o: 1, i: [['600 000 daripada 800 000 penduduk tinggal di bandar', '75%', '600 000 ÷ 800 000 × 100 = 75.'], ['2 juta daripada 5 juta penduduk tinggal di bandar', '40%', '2 ÷ 5 × 100 = 40.'], ['450 000 daripada 500 000 penduduk tinggal di bandar', '90%', '450 ÷ 500 × 100 = 90.'], ['300 000 daripada 1.2 juta penduduk tinggal di bandar', '25%', '0.3 ÷ 1.2 × 100 = 25.']] },
 { q: 'Apakah istilah bagi <b>{c}</b>?', i: [['pertambahan peratus penduduk yang tinggal di bandar', 'Urbanisasi'], ['suhu bandar yang lebih tinggi daripada pinggirnya', 'Pulau haba bandar|pulau haba'], ['rumah yang dibina di atas tanah orang lain tanpa kebenaran', 'Setinggan'], ['terowong di Kuala Lumpur untuk banjir dan lalu lintas', 'Terowong SMART|smart']] },
 { q: 'Apakah langkah yang sesuai untuk masalah <b>{c}</b>?', o: 1, i: [['kesesakan lalu lintas', 'Pengangkutan awam'], ['rumah yang terlalu mahal', 'Rumah mampu milik'], ['suhu bandar yang tinggi', 'Taman bandar dan bumbung hijau'], ['banjir kilat', 'Kolam takungan air']] } ],
tf: [['Kira-kira tiga perempat penduduk Malaysia tinggal di bandar.', 1, 'Kadarnya kira-kira 75% pada tahun 2020.'], ['Urbanisasi hanya berpunca daripada kelahiran.', 0, 'Migrasi dan perindustrian juga menjadi punca.'], ['Permukaan simen meningkatkan risiko banjir kilat.', 1, 'Air tidak dapat meresap ke dalam tanah.'], ['Terowong SMART mempunyai dua fungsi.', 1, 'Untuk mengalirkan air banjir dan laluan kenderaan.'], ['Pulau haba bandar menjadikan bandar lebih sejuk.', 0, 'Bandar menjadi lebih panas.'], ['Bandar mampan hanya mementingkan ekonomi.', 0, 'Masyarakat dan alam sekitar juga dijaga.']],
k: [['Bandar kamu menerima peruntukan untuk satu projek sahaja. Projek manakah memberi manfaat paling banyak?', 'Laluan bas elektrik dan pejalan kaki berteduh', ['Papan iklan digital', 'Tempat letak kereta VIP', 'Tugu yang mahal'], 'Projek ini mengurangkan sesak, pencemaran, haba dan kos hidup.'],
 ['Setinggan dirobohkan tanpa rumah gantian. Apakah yang mungkin berlaku?', 'Setinggan baharu muncul di tempat lain', ['Semua penghuni membeli banglo', 'Kemiskinan hilang serta-merta', 'Bandar menjadi kampung'], 'Punca masalah, iaitu kekurangan rumah mampu milik, belum selesai.'],
 ['Negara P mempunyai kadar urbanisasi 35% dan sedang membangun pesat. Apakah nasihat terbaik?', 'Merancang bandar baharu dan kemudahan lebih awal', ['Menunggu sehingga bandar sesak', 'Menghentikan semua pembangunan', 'Memusatkan semua kilang di ibu negara'], 'Perancangan awal lebih murah daripada membaiki masalah.']],
m: [['Hai, saya Snowy! Ramai orang ke bandar, ramai kucing pun ikut!', '🏡 ; ➡️ ; 🏙️🐱'], ['Kira-kira <b>75%</b> penduduk Malaysia tinggal di bandar.', '=🏙️ 75%'], ['Bandar panas? Tambah <b>pokok</b>! Banjir kilat? <b>Terowong SMART</b>!', '🌳 ; 🚇💧']] },

{ id: 'kerjalapangan4', icon: '📝', title: 'Panduan Kerja Lapangan',
n: `
Kerja lapangan melatih kita menyiasat isu geografi secara **sistematik**.
# Langkah kajian
- **Tajuk**: khusus, kecil dan boleh dikaji.
- **Objektif**: dua atau tiga perkara yang boleh diukur.
- **Kawasan kajian**: lokasi, latitud, longitud dan peta lakar.
- **Kaedah**: pemerhatian, soal selidik, temu bual, ukuran dan rujukan.
- **Dapatan**: jadual, graf, carta pai dan huraian.
- **Rumusan dan cadangan**.
# Objektif yang baik
|Kurang baik|Lebih baik|
|Mengkaji sungai|Mengenal pasti tiga punca pencemaran Sungai Maju|
|Mengetahui penduduk|Mengenal pasti faktor migrasi penduduk Taman Damai|
# Soal selidik yang baik
Ayat ringkas, tidak memaksa jawapan, pilihan jawapan yang lengkap dan tidak meminta maklumat peribadi yang tidak perlu.
# Memilih persembahan data
Perbandingan ➜ **graf bar**. Perubahan masa ➜ **graf garisan**. Komposisi ➜ **carta pai**.
! Rumusan mesti menjawab **setiap** objektif.
~ Dapatan ialah apa yang ditemui. Rumusan ialah maksud daripada dapatan itu. Jangan campurkan.
? Soalan "Adakah anda bersetuju bahawa sungai ini sangat kotor?" kurang sesuai. Mengapa?|Soalan itu mengarahkan responden kepada satu jawapan. Lebih baik tanya "Bagaimanakah keadaan sungai ini?"`,
sq: [['menulis laporan kajian', ['Pendahuluan dan objektif', 'Kawasan kajian', 'Kaedah kajian', 'Dapatan kajian', 'Rumusan dan cadangan']]],
p: [
 { q: 'Apakah persembahan data yang sesuai untuk <b>{c}</b>?', o: 1, x: ['Peta lakar'], i: [['peratus jenis sampah yang ditemui', 'Carta pai'], ['suhu setiap jam dari pagi hingga petang', 'Graf garisan'], ['bilangan kenderaan bagi lima jenis', 'Graf bar']] },
 { q: 'Di bahagian manakah dalam laporan <b>{c}</b> ditulis?', o: 1, i: [['latitud dan longitud tempat kajian', 'Kawasan kajian'], ['cara soal selidik diedarkan', 'Kaedah kajian'], ['jadual dan graf hasil soal selidik', 'Dapatan kajian'], ['cadangan untuk mengatasi masalah', 'Rumusan dan cadangan']] } ],
tf: [['Objektif yang baik boleh diukur.', 1, 'Hasilnya boleh ditunjukkan dengan data.'], ['Soal selidik patut mengarahkan responden kepada satu jawapan.', 0, 'Soalan mesti neutral.'], ['Peta lakar boleh menunjukkan kawasan kajian.', 1, 'Pembaca dapat memahami lokasinya.'], ['Rumusan ditulis sebelum data dikumpul.', 0, 'Rumusan dibuat selepas data dianalisis.'], ['Sumber rujukan perlu dinyatakan dalam laporan.', 1, 'Ini mengelakkan plagiarisme.'], ['Tajuk yang terlalu luas lebih mudah dikaji.', 0, 'Tajuk yang khusus lebih mudah dikaji.']],
k: [['Objektif kajian ialah "mengenal pasti waktu paling sesak di simpang sekolah". Data manakah paling diperlukan?', 'Bilangan kenderaan setiap 15 minit', ['Warna setiap kenderaan', 'Nama semua pemandu', 'Harga kenderaan'], 'Data itu menunjukkan waktu bilangan kenderaan tertinggi.'],
 ['Semua responden kamu ialah rakan sekelas, tetapi tajuknya tentang pendapat penduduk taman. Apakah kelemahannya?', 'Responden tidak mewakili penduduk', ['Bilangan soalan terlalu sedikit', 'Rakan sekelas tidak boleh membaca', 'Tajuk terlalu pendek'], 'Sampel mesti datang daripada kumpulan yang dikaji.'],
 ['Dapatan kamu bercanggah dengan jangkaan awal. Apakah tindakan yang betul?', 'Melaporkan dengan jujur dan mencari sebabnya', ['Menukar data', 'Membuang soal selidik', 'Meniru kajian lain'], 'Kejujuran data ialah asas penyelidikan.']],
m: [['Hai, saya Snowy! Misi hari ini: <b>siasat!</b>', '🕵️ ; 📋'], ['Objektif mesti <b>khusus</b> dan boleh <b>diukur</b>.', '🎯 ; 📏'], ['Rumusan mesti menjawab <b>setiap objektif</b>.', '❓ ; ➡️ ; ✅']] },
];
