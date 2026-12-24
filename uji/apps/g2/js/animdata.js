/* Skrip animasi. at: { m: ['tingkatan/topik'] }.
   Peta: map kunci GEO, cam [bujur, lintang, lebar darjah], d titik, r laluan, h warna kawasan, t teks, a emoji, x kosongkan lakaran lama.
   Cerita: b latar, a [emoji, x0, y0, x1, y1, saiz, lengah], n papan nama. Lukisan khas: fn (js/khas.js). */
window.ANIM_TEMPAT = {
  kl: [101.69, 3.14, 'Kuala Lumpur', 'l'], bangkok: [100.5, 13.75, 'Bangkok', 't'], jakarta: [106.83, -6.2, 'Jakarta', 'b'], singapura: [103.82, 1.35, 'Singapura', 'b'], manila: [120.98, 14.6, 'Manila', 'l'], dili: [125.57, -8.56, 'Dili', 'b'],
};
window.ANIMASI = [];
(function () {
  const add = (id, e, title, at, s, o = {}) => window.ANIMASI.push({ id, e, title, at: { m: at }, s, ...o });
  add('negeri', '🇲🇾', 'Kenali negeri di Malaysia', ['1/petamalaysia'], [
    { cam: [109.4, 4.1, 21], c: 'Malaysia mempunyai <b>13 negeri</b> dan <b>3 Wilayah Persekutuan</b>. Laut China Selatan memisahkan dua bahagiannya.', t: [[107.5, 5.2, 'Laut China Selatan', 13]] },
    { cam: [101.4, 5.4, 6.4], h: { Perlis: '#f7a35c', Kedah: '#ffd98a', Penang: '#f0759b', Perak: '#a9dfb4' }, t: [[100.25, 6.75, 'Perlis', 12], [100.75, 5.95, 'Kedah', 12], [100.0, 5.3, 'Pulau Pinang', 11], [101, 4.7, 'Perak', 13]], c: 'Di utara dan barat laut: <b>Perlis, Kedah, Pulau Pinang</b> dan <b>Perak</b>.' },
    { cam: [102.2, 2.9, 5], x: 1, h: { Selangor: '#ffd98a', 'Negeri Sembilan': '#a9dfb4', Malacca: '#f0759b', Johor: '#b5d3f5' }, t: [[101.35, 3.45, 'Selangor', 12], [102.15, 2.8, 'N. Sembilan', 11], [102.1, 2.2, 'Melaka', 11], [103.4, 2, 'Johor', 13]], c: 'Di tengah dan selatan: <b>Selangor, Negeri Sembilan, Melaka</b> dan <b>Johor</b>.' },
    { cam: [102.8, 4.5, 6], x: 1, h: { Kelantan: '#f7b7a3', Terengganu: '#d8c2ef', Pahang: '#c9e58f' }, t: [[102, 5.4, 'Kelantan', 13], [103, 4.9, 'Terengganu', 12], [102.6, 3.6, 'Pahang', 13]], c: 'Di pantai timur: <b>Kelantan, Terengganu</b> dan <b>Pahang</b>.' },
    { cam: [114.5, 4, 12], x: 1, h: { Sabah: '#ffd98a', Sarawak: '#a9dfb4' }, t: [[117, 5.4, 'Sabah', 15], [113.3, 2.6, 'Sarawak', 15]], c: 'Di Pulau Borneo: <b>Sabah</b> dan <b>Sarawak</b>, dua negeri yang paling luas.' },
    { cam: [109.4, 4.1, 21], x: 1, h: { 'Kuala Lumpur': '#d9372c', Putrajaya: '#d9372c', Labuan: '#d9372c' }, d: ['kl'], a: [[115.22, 5.7, '🔴', 14]], t: [[114.2, 6.1, 'Labuan', 13]], c: 'Tiga Wilayah Persekutuan: <b>Kuala Lumpur, Putrajaya</b> dan <b>Labuan</b>.' },
  ], { map: 'm' });
  add('asean', '🌏', 'Negara ASEAN', ['1/asiatenggara'], [
    { y: '1967', cam: [117, 8, 52], h: { MY: '#ffcf5c', ID: '#ffcf5c', TH: '#ffcf5c', PH: '#ffcf5c', SG: '#ffcf5c' }, d: ['bangkok'], c: 'ASEAN ditubuhkan di <b>Bangkok</b> oleh Malaysia, Indonesia, Thailand, Filipina dan Singapura.' },
    { y: '1984', h: { BN: '#ff7a59' }, t: [[112, 7.4, 'Brunei', 13]], c: '<b>Brunei</b> menjadi ahli keenam.' },
    { y: '1995', h: { VN: '#9bd77a' }, t: [[111.5, 13.5, 'Vietnam', 13]], c: '<b>Vietnam</b> menyertai ASEAN.' },
    { y: '1997', h: { LA: '#8cc3ff', MM: '#8cc3ff' }, t: [[94, 22.5, 'Myanmar', 13], [103.5, 19.6, 'Laos', 13]], c: '<b>Laos</b> dan <b>Myanmar</b> menyertai ASEAN.' },
    { y: '1999', h: { KH: '#d3a8f5' }, t: [[104.8, 11, 'Kemboja', 13]], c: '<b>Kemboja</b> menjadi ahli kesepuluh.' },
    { y: '2025', h: { TL: '#d9372c' }, d: ['dili'], t: [[127, -5.2, 'Timor-Leste', 13]], c: '<b>Timor-Leste</b> menjadi ahli ke-11.' },
  ], { map: 's' });
  add('orbit', '🌍', 'Bumi beredar mengelilingi Matahari', ['2/gerakanbumi'], [
    { y: '21 Mac', c: 'Matahari tegak di <b>Khatulistiwa</b>. Siang dan malam hampir sama panjang.' }, { y: '21 Jun', c: 'Hemisfera Utara condong ke arah Matahari. Matahari tegak di <b>Garisan Sartan</b>.' },
    { y: '23 Sep', c: 'Matahari tegak semula di <b>Khatulistiwa</b>.' }, { y: '22 Dis', c: 'Hemisfera Selatan condong ke arah Matahari. Matahari tegak di <b>Garisan Jadi</b>.' }, { c: 'Satu peredaran lengkap mengambil masa <b>365¼ hari</b>. Paksi Bumi sentiasa condong ke arah yang sama.' },
  ], { fn: 'orbit', nota: 'Saiz dan jarak tidak mengikut skala.' });
  add('putaran', '🌓', 'Siang dan malam', ['2/gerakanbumi'], [
    { c: 'Bumi berputar pada paksinya dari <b>barat ke timur</b>.' }, { c: 'Bahagian yang menghadap Matahari mengalami <b>siang</b>.' }, { c: 'Titik merah bergerak ke sempadan cahaya. Di situ, <b>Matahari terbenam</b>.' }, { c: 'Bahagian yang membelakangi Matahari mengalami <b>malam</b>.' }, { c: 'Satu putaran lengkap mengambil masa kira-kira <b>24 jam</b>.' },
  ], { fn: 'putaran', nota: 'Saiz dan jarak tidak mengikut skala.' });
  add('hujan', '🌧️', 'Hujan perolakan', ['2/cuacamalaysia'], [
    { c: '<b>Matahari</b> memanaskan permukaan Bumi.' }, { c: 'Udara di atasnya menjadi panas, lalu <b>udara lembap naik</b>.' }, { c: 'Di tempat tinggi, udara <b>menyejuk</b>.' }, { c: 'Wap air <b>terpeluwap</b> menjadi titisan air dan membentuk awan.' }, { c: 'Titisan menjadi berat dan <b>hujan</b> turun, biasanya pada waktu petang.' },
  ], { fn: 'hujan' });
  add('monsun', '💨', 'Dua angin monsun', ['2/cuacamalaysia', '5/fenomena'], [
    { cam: [112, 7, 46], c: 'Malaysia dipengaruhi oleh dua angin monsun utama.' },
    { y: 'Nov–Mac', r: [{ p: [[126, 21], [116, 13], [104.5, 5.5]], c: '#1f5fae' }, { p: [[130, 15], [121, 9], [113.5, 4]], c: '#1f5fae' }], a: [[104.6, 7.6, '🌧️', 28]], c: '<b>Monsun Timur Laut</b> merentas Laut China Selatan dan membawa hujan lebat ke pantai timur Semenanjung, Sabah dan Sarawak.' },
    { y: 'Mei–Sep', x: 1, cam: [105, 2, 40], r: [{ p: [[92, -9], [97, -3], [101, 2.6]], c: '#c22a1c' }, { p: [[104, -10], [108, -4], [111.5, 1.5]], c: '#c22a1c' }], c: '<b>Monsun Barat Daya</b> bertiup dari barat daya.' },
    { a: [[100.4, 0, '⛰️', 28]], t: [[99.5, -2.4, 'Banjaran Barisan', 12]], c: '<b>Banjaran Barisan</b> di Sumatera melindungi Semenanjung. Oleh itu, musim ini lebih kering.' },
  ], { map: 's' });
  add('rumahhijau', '🌡️', 'Kesan rumah hijau', ['2/pemanasan'], [
    { c: '<b>Cahaya matahari</b> menembusi atmosfera.' }, { c: 'Permukaan Bumi menyerap tenaga itu dan <b>menjadi panas</b>.' }, { c: 'Bumi membebaskan haba. <b>Sebahagiannya keluar</b> ke angkasa.' }, { c: '<b>Gas rumah hijau</b> memerangkap sebahagian haba.' }, { c: 'Apabila gas ini bertambah, lebih banyak haba terperangkap dan <b>suhu Bumi meningkat</b>.' },
  ], { fn: 'rumahhijau' });
  add('kontur', '⛰️', 'Daripada bukit kepada kontur', ['2/topografi', '4/ketinggian'], [
    { c: 'Lihat bukit ini dari sisi. Sebelah kiri <b>curam</b>, sebelah kanan <b>landai</b>.' }, { c: 'Potong bukit pada setiap <b>20 meter</b>, seperti memotong kek.' }, { c: 'Lukis setiap potongan dari atas. Setiap garisan ialah <b>kontur</b>.' }, { c: 'Kontur <b>rapat</b> bermaksud curam. Kontur <b>jarang</b> bermaksud landai.' },
  ], { fn: 'kontur' });
  add('grid', '📍', 'Rujukan grid enam angka', ['2/topografi', '4/arahtopo'], [
    { c: 'Cari <b>petak grid</b> yang mengandungi titik merah.' }, { c: 'Baca timuran di kiri petak: <b>23</b>. Titik berada <b>5</b> persepuluh ke kanan.' }, { c: 'Baca utaraan di bawah petak: <b>45</b>. Titik berada <b>7</b> persepuluh ke atas.' }, { c: 'Gabungkan timuran dan utaraan: <b>235457</b>.' },
  ], { fn: 'grid' });
  add('sawit', '🌴', 'Daripada ladang ke dapur', ['3/ekonomi'], [
    { b: 'padang', a: [['🌴', 80, 190, 80, 190, 70], ['🌴', 180, 200, 180, 200, 70, 0.15], ['🌴', 285, 190, 285, 190, 70, 0.3], ['👩‍🌾', 340, 240, 340, 240, 46, 0.4]], n: [['Sektor utama', 200, 40, 16]], c: 'Pekebun menanam dan menuai <b>kelapa sawit</b>. Ini <b>sektor utama</b>.' },
    { b: 'kosong', a: [['🚚', 40, 230, 160, 230, 54], ['🏭', 300, 190, 300, 190, 110, 0.2]], n: [['Sektor kedua', 200, 40, 16]], c: 'Kilang <b>memproses</b> buah menjadi minyak masak. Ini <b>sektor kedua</b>.' },
    { b: 'bandar', a: [['🚚', 30, 235, 190, 235, 54], ['🏪', 320, 220, 320, 220, 80, 0.2]], n: [['Sektor ketiga', 200, 40, 16]], c: 'Lori mengangkut minyak ke kedai. <b>Pengangkutan</b> dan <b>jualan</b> ialah sektor ketiga.' },
    { b: 'dewan', a: [['👨‍🍳', 150, 190, 150, 190, 90], ['🍳', 250, 200, 250, 200, 66, 0.3]], c: 'Akhirnya minyak sampai ke <b>dapur</b> kita. Tiga sektor saling bergantung.' },
  ]);
  add('kertas', '♻️', 'Kitar semula kertas', ['3/kitarsemula'], [
    { b: 'dewan', a: [['📰', 90, 60, 190, 200, 54], ['📦', 200, 215, 200, 215, 90, 0.1]], n: [['Tong biru: kertas', 200, 60, 15]], c: '<b>Asingkan</b> kertas lama daripada sampah lain.' },
    { b: 'bandar', a: [['🚛', 40, 235, 300, 235, 64]], c: 'Kertas <b>dihantar</b> ke pusat kitar semula.' },
    { b: 'kosong', a: [['📰', 90, 60, 190, 160, 44], ['💧', 280, 60, 215, 160, 40, 0.2], ['🥣', 200, 210, 200, 210, 110]], c: 'Kertas dicampur dengan air dan <b>dihancurkan menjadi pulpa</b>.' },
    { b: 'kosong', a: [['⚙️', 120, 160, 120, 160, 80], ['⚙️', 200, 200, 200, 200, 80, 0.1], ['📄', 220, 180, 320, 180, 60, 0.3]], c: 'Pulpa <b>ditekan dan dikeringkan</b>.' },
    { b: 'dewan', a: [['📒', 200, 200, 200, 200, 90], ['✨', 270, 140, 270, 140, 40, 0.4]], c: 'Siap! <b>Kertas baharu</b> boleh digunakan semula.' },
  ]);
  add('plat', '🌋', 'Pergerakan plat tektonik', ['4/plat'], [
    { c: '<b>Arus perolakan</b> dalam mantel menggerakkan plat.' }, { c: 'Dua plat <b>benua bertembung</b>. Kerak terlipat menjadi gunung, contohnya Himalaya.' }, { c: 'Plat <b>lautan terjunam</b> di bawah plat benua. Magma naik membentuk gunung berapi.' }, { c: 'Plat <b>mencapah</b>. Magma mengisi ruang dan membentuk permatang tengah lautan.' }, { c: 'Plat <b>berselisih</b>. Tekanan yang dilepaskan menyebabkan gempa bumi.' },
  ], { fn: 'plat', nota: 'Pergerakan sebenar hanya beberapa sentimeter setahun.' });
  add('enapan', '🪨', 'Pembentukan batuan enapan', ['4/batuan'], [
    { c: 'Batuan di gunung <b>terluluhawa</b> menjadi serpihan.' }, { c: 'Sungai <b>mengangkut</b> pasir dan lumpur ke laut.' }, { c: 'Bahan <b>termendap</b> lapis demi lapis. Cangkerang turut tertimbus.' }, { c: 'Berat lapisan di atas <b>memampatkan</b> lapisan di bawah.' }, { c: 'Mineral <b>menyimen</b> butiran. Terbentuklah batuan enapan yang mungkin mengandungi fosil.' },
  ], { fn: 'enapan' });
  add('runtuh', '⚠️', 'Mengapa tanah runtuh?', ['4/gerakanjisim'], [
    { c: 'Hujan lebat turun <b>berhari-hari</b> di lereng curam.' }, { c: 'Air <b>meresap</b> ke dalam tanah.' }, { c: 'Tanah menjadi <b>berat dan licin</b>.' }, { c: 'Cengkaman menjadi lemah. <b>Retakan</b> ialah tanda bahaya.' }, { c: 'Graviti menarik tanah ke bawah. <b>Tanah runtuh</b> berlaku dengan pantas.' },
  ], { fn: 'runtuh' });
  add('ladam', '🐴', 'Pembentukan tasik ladam', ['1/saliran', '4/sungai4'], [
    { c: 'Sungai di tanah landai membentuk <b>likuan</b>.' }, { c: 'Aliran deras di bahagian luar <b>menghakis tebing</b>.' }, { c: 'Likuan membesar dan <b>gentingnya semakin sempit</b>.' }, { c: 'Semasa banjir, air <b>memintas</b> genting dan mengalir lurus.' }, { c: 'Mendapan menutup likuan lama. Terbentuklah <b>tasik ladam</b>.' },
  ], { fn: 'ladam' });
  add('tunggul', '🌊', 'Gua, gerbang dan batu tunggul', ['1/bentukmuka', '4/ombak'], [
    { c: 'Ombak memukul <b>rekahan</b> pada tanjung.' }, { c: 'Rekahan membesar menjadi <b>gua laut</b>.' }, { c: 'Ombak menembusi tanjung. Terbentuklah <b>gerbang laut</b>.' }, { c: 'Bumbung gerbang menjadi lemah lalu <b>runtuh</b>.' }, { c: 'Tiang batu yang tinggal di laut dipanggil <b>batu tunggul</b>.' },
  ], { fn: 'tunggul' });
  add('elnino', '🔥', 'El Niño dan La Niña', ['5/fenomena'], [
    { c: 'Pada tahun biasa, <b>angin pasat</b> menolak air panas ke barat Pasifik.' }, { c: 'Air panas menghasilkan awan dan <b>hujan</b> di rantau kita.' }, { c: 'Semasa <b>El Niño</b>, angin pasat lemah. Air panas bergerak ke timur.' }, { c: 'Hujan turut beralih. Malaysia menjadi lebih <b>panas dan kering</b>.' }, { c: 'Semasa <b>La Niña</b>, angin pasat lebih kuat. Malaysia menerima lebih banyak <b>hujan</b>.' },
  ], { fn: 'elnino' });
  add('hidro', '💡', 'Air menjadi elektrik', ['5/tenaga'], [
    { c: '<b>Empangan</b> menakung air di tempat tinggi.' }, { c: 'Air mengalir laju ke bawah melalui <b>paip</b>.' }, { c: 'Air memutarkan bilah <b>turbin</b>.' }, { c: 'Turbin memutarkan <b>penjana</b>.' }, { c: 'Penjana menghasilkan <b>elektrik</b> untuk rumah dan kilang.' },
  ], { fn: 'hidro' });
  add('eutro', '🟢', 'Mengapa ikan mati?', ['5/kesanekonomi'], [
    { c: 'Hujan membawa <b>baja</b> dari ladang ke tasik.' }, { c: 'Baja menyuburkan <b>alga</b>. Alga membiak dengan cepat.' }, { c: 'Lapisan alga <b>menghalang cahaya</b>.' }, { c: 'Tumbuhan air mati. Bakteria yang mereputkannya <b>menggunakan oksigen</b>.' }, { c: 'Oksigen berkurang dan <b>ikan mati</b>. Proses ini dipanggil <b>eutrofikasi</b>.' },
  ], { fn: 'eutro' });
})();
