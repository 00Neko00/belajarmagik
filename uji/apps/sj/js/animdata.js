/* Skrip animasi. at: { r: topik Tahun 4–6, m: topik Tingkatan 1–5 }.
   Peta: cam [bujur, lintang, lebar darjah], d titik, r laluan, h warna negara, t teks, shelf daratan Pentas Sunda, x kosongkan lakaran lama.
   Cerita: b latar, a [emoji, x0, y0, x1, y1, saiz, lengah], n papan nama, f bendera, big tulisan besar. */
window.ANIM_TEMPAT = {
  palembang: [104.75, -2.99, 'Palembang'], temasik: [103.85, 1.29, 'Temasik'], singapura: [103.85, 1.29, 'Singapura'], muar: [102.57, 2.04, 'Muar', 'r'], sungaiujong: [101.94, 2.73, 'Sungai Ujong', 't'], melaka: [102.25, 2.2, 'Melaka', 'l'],
  kedahtua: [100.41, 5.7, 'Kedah Tua', 'r'], beruas: [100.78, 4.5, 'Gangga Negara', 'l'], funan: [104.97, 10.99, 'Funan', 'l'], champa: [108.1, 15.8, 'Champa'], angkor: [103.87, 13.41, 'Angkor', 't'], srivijaya: [104.75, -2.99, 'Srivijaya'], majapahit: [112.38, -7.55, 'Majapahit', 'r'], mataram: [110.4, -7.6, 'Mataram', 'l'], santubong: [110.3, 1.72, 'Santubong', 'r'],
  siam: [100.57, 14.35, 'Siam (Ayutthaya)', 't'], china: [118.1, 24.5, 'China', 't'], india: [79.8, 10.8, 'India', 't'], arab: [55, 18, 'Tanah Arab', 't'], bangkok: [100.5, 13.75, 'Bangkok', 't'],
  penang: [100.33, 5.42, 'Pulau Pinang', 'l'], pangkor: [100.56, 4.22, 'Pulau Pangkor', 'l'], perak: [100.95, 4.75, 'Perak', 'r'], selangor: [101.45, 3.2, 'Selangor', 'l'], pahang: [102.9, 3.6, 'Pahang', 'r'], negerisembilan: [102.1, 2.75, 'Negeri Sembilan', 'l'], kl: [101.69, 3.14, 'Kuala Lumpur', 'l'],
  kotabharu: [102.24, 6.13, 'Kota Bharu', 'r'], kedah: [100.5, 5.95, 'Kedah', 'l'], perlis: [100.22, 6.5, 'Perlis', 'l'], kelantan: [102.1, 5.5, 'Kelantan', 'l'], terengganu: [103, 5, 'Terengganu', 'r'], johor: [103.5, 1.9, 'Johor', 'r'],
  jitra: [100.42, 6.27, 'Jitra', 'l'], kampar: [101.15, 4.31, 'Kampar', 'l'], slim: [101.4, 3.83, 'Slim River', 'r'], gemas: [102.6, 2.58, 'Gemas', 'r'], jb: [103.74, 1.49, 'Johor Bahru', 'l'], kuantan: [103.7, 3.6, 'Laut Kuantan', 'b'],
  naning: [102.2, 2.42, 'Naning', 'l'], pasirsalak: [100.95, 4.17, 'Pasir Salak', 'l'], srimenanti: [102.15, 2.7, 'Negeri Sembilan', 'r'], semantan: [102.3, 3.5, 'Pahang', 'r'], pasirputeh: [102.4, 5.83, 'Pasir Puteh', 'r'], kualaberang: [103.01, 5.07, 'Kuala Berang', 'r'], bukitsadok: [111.55, 1.6, 'Bukit Sadok', 'b'], mukah: [112.09, 2.9, 'Mukah', 't'], tambunan: [116.36, 5.67, 'Tambunan', 'r'], rundum: [116.1, 4.9, 'Rundum', 'r'],
  kuching: [110.34, 1.55, 'Kuching', 'l'], rajang: [111.83, 2.29, 'Lembah Rajang', 'r'], bintulu: [113.04, 3.17, 'Bintulu', 'l'], baram: [114, 4.4, 'Baram', 'l'], limbang: [115, 4.75, 'Limbang', 'b'], lawas: [115.4, 4.85, 'Lawas', 't'], sabah: [116.6, 5.4, 'Sabah', 'r'], sarawak: [112.6, 2.4, 'Sarawak', 'b'], brunei: [114.94, 4.9, 'Brunei', 'l'],
  pagoh: [102.75, 2.15, 'Pagoh', 't'], pekan: [103.39, 3.49, 'Pahang', 'r'], bentan: [104.5, 1.05, 'Bentan', 'r'], kamparsum: [102, 0.35, 'Kampar', 'l'], johorlama: [104, 1.6, 'Sungai Johor', 'r'], aceh: [95.32, 5.55, 'Aceh', 'b'],
  sungaisiput: [101.07, 4.82, 'Sungai Siput', 'r'], bukitkepong: [102.85, 2.35, 'Bukit Kepong', 'r'], bukitfraser: [101.74, 3.72, 'Bukit Fraser', 'r'], baling: [100.92, 5.68, 'Baling', 'r'],
  kangar: [100.19, 6.44, 'Kangar', 'l'], alorsetar: [100.37, 6.12, 'Alor Setar', 'l'], georgetown: [100.33, 5.42, 'George Town', 'l'], ipoh: [101.09, 4.6, 'Ipoh', 'l'], shahalam: [101.52, 3.07, 'Shah Alam', 'l'], seremban: [101.94, 2.73, 'Seremban', 'r'], bandarmelaka: [102.25, 2.2, 'Melaka', 'l'], kuantanb: [103.33, 3.81, 'Kuantan', 'r'], kterengganu: [103.14, 5.33, 'Kuala Terengganu', 'r'], kk: [116.07, 5.98, 'Kota Kinabalu', 't'], labuan: [115.24, 5.28, 'Labuan', 'l'], putrajaya: [101.69, 2.93, 'Putrajaya', 'b'],
  sriaman: [111.46, 1.24, 'Sri Aman', 'b'],
  jakarta: [106.83, -6.17, 'Jakarta', 'b'], manila: [120.98, 14.6, 'Manila', 'r'],
  lisbon: [-9.14, 38.7, 'Lisbon', 'r'], goa: [73.8, 15.5, 'Goa', 't'], melakad: [102.25, 2.2, 'Melaka', 'b'], london: [-0.1, 51.5, 'London', 't'], tanjung: [18.4, -34.4, 'Tanjung Harapan', 't'],
  makkah: [39.83, 21.42, 'Makkah', 'b'], madinah: [39.61, 24.47, 'Madinah', 't'], damsyik: [36.3, 33.5, 'Damsyik', 'l'], baghdad: [44.4, 33.3, 'Baghdad', 'r'], istanbul: [28.97, 41, 'Istanbul', 't'], granada: [-3.6, 37.2, 'Granada', 't'],
  meso: [44.4, 32.5, 'Mesopotamia', 'l'], mesir: [31.1, 29.98, 'Mesir Purba', 'l'], indus: [68.14, 27.33, 'Indus', 'l'], huanghe: [114.35, 36.1, 'Huang He', 'b'],
  xian: [108.94, 34.34, "Chang'an", 'b'], dunhuang: [94.66, 40.14, 'Dunhuang', 't'], kashgar: [75.99, 39.47, 'Kashgar', 't'], samarkand: [66.97, 39.65, 'Samarkand', 't'], antioch: [36.2, 36.2, 'Antioch', 'l'], rom: [12.5, 41.9, 'Rom', 't'], athens: [23.7, 37.98, 'Athens', 'r'], sparta: [22.4, 37.07, 'Sparta', 'l'],
};
(function () {
  const SEM = [102.2, 4, 9.5], MSIA = [109.6, 3.6, 24], NUS = [108, 3, 40], DUNIA = [62, 10, 160];
  const DARI_LISBON = ['lisbon', [-18, 27], [-19, 13], [-6, -4], [2, -25], 'tanjung', [27, -37], [38, -26], [44, -9], [58, 6], 'goa'], KE_MELAKA = ['goa', [76, 7.5], [81, 4.8], [94, 6.4], [98.5, 5], 'melakad'];
  const A = window.ANIMASI = [];
  const add = (id, e, title, at, s, o = {}) => A.push({ id, e, title, at, s, ...o });

  add('sunda', '🧊', 'Air laut naik: Pentas Sunda', { r: ['4/airbatu'], m: ['1/airbatu'] }, [
    { cam: [108, 2, 44], shelf: 1, c: 'Kira-kira <b>20 000 tahun dahulu</b>, Bumi sangat sejuk. Banyak air membeku menjadi glasier, jadi aras laut rendah.', t: [[108.5, 3.5, 'Pentas Sunda', 17, '#5d6b1f']] },
    { shelf: 1, c: 'Semenanjung, Sumatera, Jawa dan Borneo <b>bercantum</b> menjadi satu daratan luas yang dipanggil <b>Pentas Sunda</b>.', t: [[101.8, 5, 'Semenanjung', 12], [101, -1, 'Sumatera', 12], [110, -7.2, 'Jawa', 12], [114, 0.3, 'Borneo', 12]] },
    { shelf: 1, r: [{ p: [[101, 17], [102, 11], [104, 6], [109, 3.5], [113, 2]], e: '🐘', c: '#8a5a36' }], c: 'Haiwan dan manusia boleh bergerak melalui <b>jalan darat</b> dari tanah besar Asia.' },
    { shelf: 0.45, a: [[107, 10, '☀️', 34]], c: 'Suhu Bumi meningkat. Glasier mencair dan aras laut mula <b>naik</b>.' },
    { shelf: 0, x: 1, t: [[110, 6.8, 'Laut China Selatan', 13, '#2b6ea3'], [109.5, -4.8, 'Laut Jawa', 12, '#2b6ea3'], [98.6, 2.2, 'Selat Melaka', 11, '#2b6ea3']], c: 'Pentas Sunda tenggelam. Terbentuklah <b>Laut China Selatan</b>, <b>Laut Jawa</b> dan <b>Selat Melaka</b> seperti hari ini.' },
  ], { map: 'a', nota: 'Bentuk Pentas Sunda ialah lakaran anggaran.', shelf: [[99, 13.3], [101, 13], [103, 10.3], [105, 8.4], [107.5, 8.6], [109.5, 6.5], [111, 4.8], [113, 4.8], [115, 6.5], [117, 7.3], [119, 5.3], [118.3, 3], [118.6, 0.5], [116.8, -2], [116.5, -4.5], [115.6, -8.2], [114, -8.8], [106, -7.6], [102, -4.8], [98, 0], [95, 5.6], [97.5, 5.6], [98.2, 8.5], [98.4, 12]] });

  add('prasejarah', '🪨', 'Hidup pada Zaman Prasejarah', { r: ['4/prasejarah'], m: ['1/prasejarah'] }, [
    { b: 'hutan', y: 'Paleolitik', a: [['🚶', 40, 215, 250, 215, 48], ['🏃', 10, 235, 190, 235, 46, 0.1], ['🦌', 230, 200, 350, 200, 46]], c: '<b>Paleolitik</b>: manusia berpindah-randah dan memburu. Alat batu masih kasar.' },
    { b: 'gua', y: 'Mesolitik', a: [['🔥', 200, 235, 200, 235, 44], ['🪨', 120, 250, 120, 250, 34, 0.2], ['🧍', 270, 220, 270, 220, 50, 0.1], ['🐟', 330, 250, 230, 250, 26, 0.3]], c: '<b>Mesolitik</b>: manusia tinggal di gua. Alat batu lebih kecil dan kemas.' },
    { b: 'kampung', y: 'Neolitik', a: [['🌱', 200, 215, 200, 215, 26], ['🌾', 240, 218, 240, 212, 38, 0.25], ['🌾', 285, 218, 285, 212, 38, 0.35], ['🌾', 330, 218, 330, 212, 38, 0.45], ['🏺', 60, 235, 60, 235, 40, 0.4], ['🐓', 150, 250, 110, 250, 30, 0.3]], c: '<b>Neolitik</b>: manusia mula <b>menetap</b>, bercucuk tanam dan membuat tembikar.' },
    { b: 'kampung', y: 'Logam', a: [['🔥', 220, 200, 220, 200, 46], ['🔨', 250, 170, 250, 200, 38, 0.2], ['🪓', 300, 220, 300, 220, 38, 0.4], ['🛶', 420, 270, 330, 270, 44, 0.2]], c: '<b>Zaman Logam</b>: manusia menggunakan gangsa dan besi. Perdagangan secara tukar barang berkembang.' },
    { b: 'hutan', a: [['💀', 200, 210, 200, 210, 54], ['🔍', 260, 160, 230, 200, 50, 0.3]], n: [['Perak Man, Lenggong', 200, 268, 15]], c: 'Kita mengetahui zaman ini melalui tinggalan. Rangka <b>Perak Man</b> di Lenggong berusia kira-kira <b>11 000 tahun</b>.' },
  ]);

  add('kerajaanawal', '⛵', 'Kerajaan awal di Alam Melayu', { r: ['4/kerajaan'], m: ['2/alammelayu'] }, [
    { cam: [106, 4, 38], d: ['funan'], c: '<b>Funan</b> muncul di Lembah Sungai Mekong pada abad ke-1.' },
    { d: ['champa'], c: '<b>Champa</b> berkembang di pantai Vietnam melalui perdagangan laut.' },
    { d: ['kedahtua'], c: '<b>Kedah Tua</b> menjadi pelabuhan penting. Besi dilebur di <b>Sungai Batu</b>.' },
    { d: ['beruas'], c: '<b>Gangga Negara</b> dikaitkan dengan kawasan Beruas di Perak.' },
    { d: ['srivijaya'], r: [{ p: [[105.6, -2], [104.6, 0.6], [102, 2], [99, 4.6]], e: '⛵' }], c: '<b>Srivijaya</b> di Palembang menguasai perdagangan di <b>Selat Melaka</b> sejak abad ke-7.' },
    { d: ['majapahit'], c: '<b>Majapahit</b> di Jawa Timur menjadi kuasa besar mulai abad ke-13.' },
    { r: [{ p: [[80, 9], [92, 6], [98, 5.5], [101.5, 2.6]], e: '⛵', c: '#2b6ea3' }, { p: [[118, 23], [112, 13], [107, 6], [104.8, 1.2]], e: '⛵', c: '#8a5cff' }], c: 'Semua kerajaan ini terletak di laluan laut antara <b>India</b> dengan <b>China</b>. Itulah sebabnya perdagangan maju.' },
  ], { map: 'a' });

  add('parameswara', '🌳', 'Perjalanan Parameswara ke Melaka', { r: ['4/pengasas'], m: ['2/melaka'] }, [
    { cam: [103.4, 0, 12], d: ['palembang'], c: '<b>Parameswara</b> ialah putera raja dari <b>Palembang</b>. Baginda meninggalkan negeri selepas menentang Majapahit.' },
    { r: [{ p: ['palembang', [105.6, -2], [104.6, -0.4], 'temasik'], e: '⛵' }], d: ['temasik'], c: 'Baginda belayar ke <b>Temasik</b> (kini Singapura) dan memerintah di sana.' },
    { cam: [102.8, 1.9, 6.4], r: [{ p: ['temasik', [103.3, 1.25], [102.7, 1.7], 'muar'], e: '⛵' }], d: ['muar'], c: 'Baginda terpaksa berundur. Baginda singgah di <b>Muar</b> dan cuba membuka penempatan.' },
    { r: [{ p: ['muar', [102.5, 2.5], 'sungaiujong'], e: '🚶' }], d: ['sungaiujong'], c: 'Perjalanan diteruskan ke <b>Sungai Ujong</b>.' },
    { r: [{ p: ['sungaiujong', 'melaka'], e: '🚶' }], d: ['melaka'], c: 'Akhirnya baginda tiba di sebuah kawasan di tepi sungai.' },
    { b: 'hutan', a: [['🌳', 200, 140, 200, 140, 120], ['🦌', 320, 225, 245, 225, 46], ['🐕', 150, 225, 110, 250, 44, 0.45]], c: 'Menurut <b>Sulalatus Salatin</b>, seekor pelanduk putih menewaskan anjing perburuan baginda. Baginda kagum dengan tempat itu.' },
    { y: 'sekitar 1400', d: ['melaka'], c: 'Baginda membuka kerajaan baharu dan menamakannya <b>Melaka</b>, sempena pokok melaka.' },
  ], { map: 'a' });

  add('monsun', '💨', 'Angin monsun membawa pedagang ke Melaka', { r: ['4/terbilang'], m: ['2/melaka', '2/pemerintahan'] }, [
    { cam: [100, 11, 62], d: ['melakad'], c: '<b>Melaka</b> terletak di tengah laluan laut antara timur dengan barat.' },
    { y: 'Nov–Mac', r: [{ p: ['china', [114, 15], [109, 7], [105, 2.2], [104.2, 1.2], 'melakad'], e: '⛵', c: '#8a5cff' }], d: ['china'], a: [[113, 20, '💨', 30]], c: '<b>Monsun Timur Laut</b> membawa kapal dari <b>China</b>. Mereka membawa sutera, teh dan seramik.' },
    { y: 'Mei–Sep', r: [{ p: ['arab', [66, 13], [77, 7], [81, 5], [94, 6.3], [98.5, 5], 'melakad'], e: '⛵', c: '#2b6ea3' }, { p: ['india', [84, 9], [94, 6.6], [98.2, 5.2], 'melakad'], e: '⛵', c: '#d9372c' }], d: ['india', 'arab'], c: '<b>Monsun Barat Daya</b> membawa kapal dari <b>India</b> dan <b>Arab</b>. Mereka membawa kain dan minyak wangi.' },
    { b: 'laut', a: [['⛵', 40, 175, 110, 175, 50], ['⛵', 360, 185, 290, 185, 50], ['📦', 170, 250, 170, 250, 40, 0.3], ['🏺', 215, 250, 215, 250, 38, 0.4], ['🌶️', 255, 250, 255, 250, 36, 0.5]], c: 'Pedagang bertemu dan bertukar barang di Melaka sambil menunggu <b>angin bertukar arah</b>.' },
    { b: 'kampung', n: [['Bahasa Melayu: lingua franca', 200, 225, 16]], a: [['🗣️', 110, 262, 110, 262, 36], ['👂', 290, 262, 290, 262, 34, 0.3]], c: 'Mereka menggunakan <b>bahasa Melayu</b> sebagai bahasa perantaraan. Empat <b>syahbandar</b> menjaga urusan pelabuhan.' },
  ], { map: 'd' });

  add('obor', '🔥', 'Strategi obor Tun Perak', { r: ['4/tunperak'] }, [
    { y: '1445', cam: [102, 8.6, 17], d: ['siam', 'melaka'], r: [{ p: ['siam', [101.6, 10.8], [101.9, 6.4], [102.6, 3.6], 'melaka'], c: '#8a5cff' }], c: 'Siam menyerang Melaka melalui jalan <b>darat</b>.' },
    { b: 'kampung', a: [['👨‍👩‍👧', 20, 230, 230, 230, 52], ['🛡️', 0, 230, 290, 230, 40, 0.1]], c: 'Tun Perak membawa orang Klang <b>bersama keluarga</b> mereka. Mereka berjuang bersungguh-sungguh dan Siam berundur.' },
    { y: '1456', x: 1, cam: [102.4, 7.4, 20], d: ['siam', 'melaka'], r: [{ p: ['siam', [100.8, 12.6], [102.8, 9], [104.6, 4], [104.4, 1.3], [103.3, 1.3], [102.7, 1.8]], e: '⛵', c: '#8a5cff' }], c: 'Siam menyerang sekali lagi, kali ini melalui <b>laut</b>.' },
    { b: 'malam', a: [['🌴', 40, 200, 40, 200, 60], ['🌴', 110, 200, 110, 200, 60], ['🌴', 180, 200, 180, 200, 60], ['🔥', 40, 160, 40, 160, 34, 0.2], ['🔥', 110, 160, 110, 160, 34, 0.35], ['🔥', 180, 160, 180, 160, 34, 0.5], ['⛵', 330, 255, 330, 255, 44]], c: 'Pada waktu malam, Tun Perak mengarahkan banyak <b>obor</b> dinyalakan pada pokok bakau di tepi pantai.' },
    { b: 'malam', a: [['🔥', 30, 190, 30, 190, 34], ['🔥', 75, 190, 75, 190, 34], ['🔥', 120, 190, 120, 190, 34], ['🔥', 165, 190, 165, 190, 34], ['⛵', 260, 255, 370, 255, 44, 0.2], ['❗', 280, 215, 380, 215, 28, 0.2]], c: 'Siam menyangka angkatan Melaka sangat besar, lalu <b>berundur</b>. Kebijaksanaan menewaskan musuh tanpa banyak korban.' },
  ], { map: 'a' });

  add('hangtuah', '⚔️', 'Kesetiaan Hang Tuah', { r: ['4/hangtuah'] }, [
    { b: 'kampung', n: [['Hang Tuah', 260, 90, 16, 0.1, '#c22a1c'], ['Hang Jebat', 200, 130, 12, 0.2], ['Hang Kasturi', 310, 130, 12, 0.3], ['Hang Lekir', 200, 165, 12, 0.4], ['Hang Lekiu', 310, 165, 12, 0.5]], c: '<b>Hang Tuah</b> bersahabat dengan Hang Jebat, Hang Kasturi, Hang Lekir dan Hang Lekiu. Mereka belajar ilmu persilatan.' },
    { b: 'istana', a: [['🛡️', 60, 230, 200, 220, 60]], n: [['Laksamana', 200, 272, 17, 0.6]], c: 'Mereka menyelamatkan Bendahara. Hang Tuah kemudian dilantik menjadi <b>Laksamana</b>.' },
    { b: 'laut', a: [['⛵', 40, 190, 330, 190, 74], ['📜', 200, 90, 200, 90, 40, 0.4]], c: 'Laksamana mengetuai <b>angkatan laut</b> dan utusan ke negara luar.' },
    { b: 'istana', a: [['💬', 90, 220, 90, 215, 54], ['💬', 310, 230, 310, 222, 44, 0.3], ['❌', 200, 235, 200, 235, 40, 0.5]], c: 'Hang Tuah <b>difitnah</b>. Bendahara menyembunyikannya kerana percaya beliau tidak bersalah.' },
    { b: 'istana', a: [['🤝', 200, 235, 200, 235, 60]], big: 'Taat setia', bigY: 44, c: 'Apabila dipanggil semula, beliau tetap <b>setia</b> kepada Sultan. Pengajarannya: siasat dahulu sebelum mempercayai fitnah.' },
  ]);

  add('islamsampai', '🕌', 'Islam sampai ke Alam Melayu', { r: ['5/islam'], m: ['1/islam'] }, [
    { y: '610', cam: [42, 25, 46], d: ['makkah'], c: 'Islam bermula di <b>Makkah</b>. Wahyu pertama diturunkan pada tahun 610.' },
    { y: '622', r: [{ p: ['makkah', [38.7, 22.8], 'madinah'], c: '#1f8a4c' }], d: ['madinah'], c: '<b>Hijrah</b> ke <b>Madinah</b>. Peristiwa ini menjadi permulaan takwim Hijrah.' },
    { d: ['damsyik', 'baghdad'], c: 'Pusat pemerintahan Islam kemudian berkembang di <b>Damsyik</b> dan <b>Baghdad</b>. Baghdad menjadi pusat ilmu.' },
    { cam: [76, 14, 78], r: [{ p: ['makkah', [38, 18], [43.2, 12.4], [54, 13], [72, 10], [80.5, 5], [94, 6.2], [98.5, 5], 'melakad'], e: '⛵', c: '#1f8a4c' }, { p: [[72.8, 19], [74, 10], [80.5, 5], [94, 6.2]], c: '#1f8a4c' }], c: '<b>Pedagang</b> dan <b>ulama</b> membawa Islam ke Alam Melayu melalui laluan laut.' },
    { y: '1303', map: 'a', cam: [103, 5, 16], x: 1, d: ['kualaberang'], a: [[104.6, 6.3, '🪨', 34]], c: '<b>Batu Bersurat Terengganu</b> bertarikh 1303 membuktikan Islam telah diamalkan. Tulisannya Jawi.' },
    { y: 'abad ke-15', map: 'a', d: ['melakad'], r: [{ p: ['melakad', [104.4, 1.2], [108, -2.5], [111, -6]], c: '#1f8a4c' }, { p: ['melakad', [104.8, 1.4], [110.5, 3.4]], c: '#1f8a4c' }], c: '<b>Melaka</b> menjadi pusat penyebaran Islam yang penting. Islam tersebar dengan cara yang <b>aman</b>.' },
  ], { map: 'd' });

  add('kuasaasing', '🚢', 'Kuasa asing datang ke negara kita', { r: ['5/dicabar'], m: ['3/kuasabarat'] }, [
    { cam: DUNIA, d: ['lisbon', 'melakad'], c: 'Kuasa Eropah mencari <b>rempah</b>. Portugis memulakan pelayaran jauh dari <b>Lisbon</b>.' },
    { r: [{ p: DARI_LISBON, e: '🚢' }], d: ['tanjung', 'goa'], c: 'Kapal mereka mengelilingi Afrika melalui <b>Tanjung Harapan</b> dan sampai ke India. <b>Goa</b> menjadi pangkalan mereka.' },
    { y: '1511', cam: [90, 6, 50], r: [{ p: KE_MELAKA, e: '🚢' }], c: '<b>Portugis</b> yang diketuai Afonso de Albuquerque menawan <b>Melaka</b>.' },
    { y: '1641', map: 'a', x: 1, cam: [104, 0, 22], d: ['melakad', ['jakarta', 'Betawi']], r: [{ p: ['jakarta', [106.6, -4], [105, -0.6], [104.2, 1.1], 'melakad'], e: '🚢', c: '#e07a00' }], c: '<b>Belanda</b> dengan bantuan Johor menewaskan Portugis dan menguasai Melaka.' },
    { y: '1786–1824', map: 'a', x: 1, cam: [102.2, 3.4, 11], d: ['penang', 'melaka', 'singapura'], c: '<b>British</b> bertapak di <b>Pulau Pinang</b> (1786) dan <b>Singapura</b> (1819), lalu mendapat <b>Melaka</b> (1824).' },
    { y: '1841 & 1881', map: 'a', cam: [109, 3.6, 24], d: ['kuching', 'sabah'], c: 'Keluarga <b>Brooke</b> memerintah <b>Sarawak</b> mulai 1841. <b>SBUB</b> mentadbir <b>Sabah</b> mulai 1881.' },
    { y: '1874', map: 'a', cam: SEM, d: ['pangkor'], c: '<b>Perjanjian Pangkor</b> memulakan campur tangan British di negeri-negeri Melayu.' },
    { y: '1941–1945', map: 'a', x: 1, cam: MSIA, h: { MYP: '#f2a9a0', MYB: '#f2a9a0', SG: '#f2a9a0' }, c: '<b>Jepun</b> menduduki negara kita. Selepas Jepun menyerah kalah, British kembali.' },
  ], { map: 'd' });

  add('johorriau', '🏝️', 'Dari Melaka ke Johor', { m: ['2/johorriau'] }, [
    { y: '1511', cam: [103, 2, 7.5], d: ['melaka'], c: 'Melaka jatuh ke tangan Portugis. <b>Sultan Mahmud Syah</b> berundur untuk meneruskan perjuangan.' },
    { r: [{ p: ['melaka', 'pagoh'] }], d: ['pagoh'], c: 'Baginda berundur ke <b>Pagoh</b>.' },
    { r: [{ p: ['pagoh', [102.9, 2.9], 'pekan'] }], d: ['pekan'], c: 'Kemudian baginda ke <b>Pahang</b>.' },
    { r: [{ p: ['pekan', [104.1, 2.6], 'bentan'], e: '⛵' }], d: ['bentan'], c: 'Baginda membina pusat di <b>Bentan</b> dan menyerang Portugis dari sana.' },
    { y: '1528', r: [{ p: ['bentan', [103.8, 0.9], [103, 0.7], 'kamparsum'], e: '⛵' }], d: ['kamparsum'], c: 'Portugis memusnahkan Bentan. Baginda berundur ke <b>Kampar</b> dan mangkat pada 1528.' },
    { r: [{ p: ['kamparsum', [103.2, 1], 'johorlama'], e: '⛵', c: '#1f8a4c' }], d: ['johorlama'], c: 'Puteranya, <b>Sultan Alauddin Riayat Syah II</b>, mengasaskan kesultanan di <b>Johor</b>.' },
    { y: '1641', r: [{ p: ['johorlama', [104, 1.2], [103, 1.3], 'melaka'], e: '⛵', c: '#e07a00' }], c: 'Johor bekerjasama dengan <b>Belanda</b> lalu menewaskan Portugis di Melaka.' },
  ], { map: 'a' });

  add('tamadun', '🌍', 'Empat tamadun di lembah sungai', { m: ['1/awaldunia', '1/tamadun'] }, [
    { cam: [74, 30, 110], d: ['meso', 'mesir', 'indus', 'huanghe'], c: 'Empat tamadun awal dunia muncul di <b>lembah sungai</b>.' },
    { cam: [43, 33, 22], r: [{ p: [[41, 37.3], [43.1, 36.3], [44.4, 33.3], [47.4, 31]], riv: 1, c: '#2f8fd6' }, { p: [[38.5, 37], [40.1, 35.3], [42.8, 34], [44.2, 32.3], [47.4, 31]], riv: 1, c: '#2f8fd6' }], t: [[45.6, 35.5, 'Tigris', 12, '#1f6fb0'], [39.4, 33.8, 'Euphrates', 12, '#1f6fb0']], c: '<b>Mesopotamia</b> terletak antara Sungai <b>Tigris</b> dengan <b>Euphrates</b>. Tulisannya <b>cuneiform</b>.' },
    { cam: [32, 28, 20], r: [{ p: [[32.9, 22.5], [32.9, 24.1], [32.6, 25.7], [31.2, 27.2], [31.1, 30], [31.5, 31.4]], riv: 1, c: '#2f8fd6' }], t: [[33.6, 26.4, 'Nil', 13, '#1f6fb0']], a: [[28.4, 28, '🔺', 30]], c: '<b>Mesir Purba</b> bergantung pada Sungai <b>Nil</b>. Piramid ialah makam Firaun dan tulisannya <b>hieroglif</b>.' },
    { cam: [71, 28, 24], r: [{ p: [[74.5, 35.3], [72.2, 34], [71, 31], [68.9, 27.8], [67.6, 24.2]], riv: 1, c: '#2f8fd6' }], a: [[74.5, 26, '🏘️', 34]], c: 'Tamadun <b>Indus</b> mempunyai bandar terancang seperti <b>Mohenjo-Daro</b> dan <b>Harappa</b>.' },
    { cam: [110, 36, 28], r: [{ p: [[103.8, 36], [106.5, 38.5], [108, 40.7], [111, 40], [110.5, 35], [114.3, 34.9], [119, 37.7]], riv: 1, c: '#e0b21f' }], a: [[118, 33, '🐢', 28]], c: 'Tamadun <b>Huang He</b> muncul di tepi Sungai Kuning. Dinasti Shang menulis pada <b>tulang oracle</b>.' },
    { cam: [74, 30, 110], d: ['meso', 'mesir', 'indus', 'huanghe'], c: 'Sungai memberikan <b>air, tanah subur, makanan</b> dan <b>jalan perhubungan</b>. Itulah sebabnya tamadun bermula di situ.' },
  ], { map: 'd' });

  add('yunanirom', '🏛️', 'Dari polis Athens ke Empayar Rom', { m: ['1/yunanirom'] }, [
    { cam: [21, 39, 24], d: ['athens', 'sparta'], c: 'Muka bumi Yunani bergunung-ganang. Lahirlah negara kota yang disebut <b>polis</b>, seperti <b>Athens</b> dan <b>Sparta</b>.' },
    { b: 'dewan', a: [['🗣️', 200, 225, 200, 225, 54], ['✋', 90, 260, 90, 235, 40, 0.3], ['✋', 140, 260, 140, 235, 40, 0.4], ['✋', 265, 260, 265, 235, 40, 0.5], ['✋', 315, 260, 315, 235, 40, 0.6]], n: [['demos + kratos', 200, 110, 20]], c: 'Di Athens, warganegara lelaki berbahas dan mengundi di <b>Ekklesia</b>. Inilah demokrasi secara langsung.' },
    { cam: [16, 41, 26], d: ['rom'], c: '<b>Rom</b> bermula di lembah Sungai Tiber, Itali.' },
    { b: 'dewan', n: [['1  Monarki', 200, 80, 18, 0.05], ['2  Republik', 200, 140, 18, 0.3], ['3  Empayar', 200, 200, 18, 0.55, '#c22a1c']], c: 'Pemerintahannya berubah tiga kali: <b>monarki</b>, <b>republik</b>, kemudian <b>empayar</b> di bawah Augustus Caesar.' },
    { cam: [17, 39, 62], r: [{ p: ['rom', [4, 44], [-3.6, 40]] }, { p: ['rom', [13, 37.5], [10.3, 36.6]] }, { p: ['rom', [18, 40], 'athens', [30, 39]] }, { p: ['rom', [20, 35], [31, 31]] }, { p: ['rom', [6, 47], [-0.1, 51.5]] }], c: 'Empayar Rom meluas di sekeliling <b>Laut Mediterranean</b>. Jalan raya memudahkan tentera dan pedagang bergerak.' },
  ], { map: 'd' });

  add('sutera', '🐫', 'Laluan Sutera', { m: ['1/indiachina'] }, [
    { cam: [100, 33, 50], d: ['xian'], c: 'Pada zaman <b>Dinasti Han</b>, laluan perdagangan ke barat dibuka dari <b>Chang’an</b>.' },
    { r: [{ p: ['xian', [103.8, 36], 'dunhuang'], e: '🐫' }], d: ['dunhuang'], c: 'Pedagang membawa <b>sutera</b> dengan kafilah unta melalui kawasan gurun.' },
    { cam: [78, 35, 60], r: [{ p: ['dunhuang', [86, 41.5], 'kashgar', 'samarkand'], e: '🐫' }], d: ['kashgar', 'samarkand'], c: 'Mereka singgah di bandar seperti <b>Kashgar</b> dan <b>Samarkand</b> untuk berehat serta berdagang.' },
    { cam: [50, 36, 90], r: [{ p: ['samarkand', [51, 35.6], 'baghdad', 'antioch'], e: '🐫' }, { p: ['antioch', [30, 34.5], [18, 37], 'rom'], e: '⛵' }], d: ['antioch', 'rom'], c: 'Barang itu akhirnya sampai ke <b>Laut Mediterranean</b> dan Rom.' },
    { cam: [66, 30, 120], c: 'Bukan barang sahaja yang bergerak. <b>Agama Buddha</b>, ilmu dan teknologi seperti kertas turut tersebar.' },
  ], { map: 'd' });

  add('nns', '⚓', 'British dan Negeri-negeri Selat', { m: ['3/negeriselat'] }, [
    { y: '1786', cam: SEM, d: ['penang'], c: '<b>Francis Light</b> menduduki <b>Pulau Pinang</b>. Sultan Kedah mengharapkan bantuan menentang Siam, tetapi janji itu tidak ditunaikan.' },
    { y: '1819', d: ['singapura'], c: '<b>Stamford Raffles</b> bertapak di <b>Singapura</b>.' },
    { y: '1824', d: ['melaka'], r: [{ p: [[97.6, 5.4], [99.6, 3.8], [101.2, 2.5], [103, 1.1], [104.6, 1.15]], c: '#8a5cff' }], t: [[103.4, 4.6, 'Pengaruh British', 13, '#c22a1c'], [101, 0.9, 'Pengaruh Belanda', 13, '#a05a00']], c: '<b>Perjanjian Inggeris-Belanda</b> membahagikan Alam Melayu. Melaka diserahkan kepada British. Johor-Riau berpecah.' },
    { y: '1826', c: 'Pulau Pinang, Melaka dan Singapura digabungkan menjadi <b>Negeri-negeri Selat</b>.' },
    { y: '1867', c: 'Negeri-negeri Selat menjadi <b>Tanah Jajahan Mahkota</b> yang ditadbir dari London.' },
  ], { map: 'a' });

  add('residen', '🏢', 'Sistem Residen dan NNMB', { m: ['3/nnmb'] }, [
    { y: '1874', cam: SEM, d: ['pangkor'], c: '<b>Perjanjian Pangkor</b> ditandatangani pada 20 Januari 1874. Raja Abdullah diiktiraf sebagai Sultan Perak.' },
    { y: '1874', d: ['perak'], c: 'Sultan mesti menerima <b>Residen</b>. J.W.W. Birch menjadi Residen pertama di <b>Perak</b>.' },
    { y: '1874', d: ['selangor', ['sungaiujong', 'Sungai Ujong']], c: '<b>Selangor</b> dan <b>Sungai Ujong</b> turut menerima pegawai British.' },
    { y: '1888', d: ['pahang'], c: '<b>Pahang</b> menerima Residen selepas didesak British.' },
    { y: '1896', x: 1, d: ['perak', 'selangor', ['negerisembilan', 'N. Sembilan'], 'pahang', ['kl', '']], c: 'Empat negeri disatukan menjadi <b>Negeri-negeri Melayu Bersekutu</b>. Pusatnya <b>Kuala Lumpur</b> dan ketuanya Residen Jeneral.' },
    { b: 'istana', y: '1897', n: [['Durbar pertama, Kuala Kangsar', 200, 225, 15]], c: 'Raja-raja Melayu bersidang dalam <b>Durbar</b> pertama. Kuasa raja semakin berkurang.' },
  ], { map: 'a' });

  add('nnmtb', '🌾', 'Perjanjian Bangkok dan NNMTB', { m: ['3/nnmtb'] }, [
    { y: 'sebelum 1909', cam: [102, 7.4, 20], d: ['bangkok', 'kedah', 'perlis', 'kelantan', 'terengganu'], c: 'Siam mempunyai pengaruh terhadap <b>Kedah, Perlis, Kelantan</b> dan <b>Terengganu</b>.' },
    { y: '1909', cam: [102, 4.9, 10.5], r: [{ p: [[100.6, 9.4], [101, 7.2], [101.3, 6]], c: '#8a5cff' }], c: 'Melalui <b>Perjanjian Bangkok</b>, Siam menyerahkan haknya kepada British. Raja-raja Melayu tidak dirujuk.' },
    { y: '1910–1930', c: 'Penasihat British diterima oleh Kelantan (1910), Terengganu (1919), Kedah (1923) dan Perlis (1930).' },
    { y: '1914', d: ['johor'], c: '<b>Johor</b> yang maju akhirnya terpaksa menerima <b>Penasihat Am</b>.' },
    { c: 'Lima negeri ini disebut <b>Negeri-negeri Melayu Tidak Bersekutu</b>. Setiap negeri ditadbir berasingan dan raja masih berpengaruh.' },
  ], { map: 'a' });

  add('brooke', '🏴', 'Peluasan wilayah Brooke dan SBUB', { m: ['3/brookesbub'] }, [
    { y: '1841', cam: [113.6, 3.6, 11.5], d: ['kuching'], c: '<b>James Brooke</b> dilantik sebagai Rajah Sarawak. Wilayah awalnya di sekitar <b>Kuching</b>.' },
    { y: '1853', d: ['rajang'], c: 'Wilayah diperluas hingga ke hilir <b>Lembah Rajang</b>.' },
    { y: '1861', d: ['bintulu'], c: 'Pesisir hingga ke <b>Bintulu</b> diperoleh.' },
    { y: '1882', d: ['baram'], c: '<b>Baram</b> diperoleh pada zaman Charles Brooke.' },
    { y: '1890', d: ['limbang'], c: '<b>Limbang</b> diambil daripada Brunei.' },
    { y: '1905', d: ['lawas'], c: '<b>Lawas</b> ialah kawasan terakhir. Sempadan Sarawak menjadi seperti hari ini.' },
    { y: '1881', d: ['sabah'], c: 'Di <b>Sabah</b>, Syarikat Borneo Utara British mendapat Piagam Diraja untuk mentadbir.' },
  ], { map: 'a' });

  add('ekonomi', '🚂', 'Timah, getah dan kedatangan buruh', { r: ['6/ekonomi'], m: ['3/kesanbarat'] }, [
    { b: 'hutan', a: [['⛏️', 170, 170, 200, 215, 50], ['🪨', 250, 235, 250, 235, 44, 0.3]], n: [['Bijih timah', 200, 275, 15]], c: '<b>Bijih timah</b> dilombong secara besar-besaran di Larut dan Lembah Kinta.' },
    { y: '1877', cam: [50, 20, 130], r: [{ p: ['london', [-8, 45], [-6, 36], [12, 37], [32, 32], [34.5, 27], [43, 12.4], [60, 11], [80.5, 5], [95, 6], [98.5, 5], [103.2, 1.2], 'singapura'], e: '🌱', c: '#1f8a4c' }], d: ['london', 'singapura'], c: 'Anak benih <b>getah</b> dibawa dari London ke Singapura, kemudian ditanam di Tanah Melayu.' },
    { x: 1, map: 'd', cam: [98, 12, 52], d: ['china', 'india'], r: [{ p: ['china', [113, 14], [107, 6], [104.6, 1.6], [102, 2.6]], e: '🚢', c: '#8a5cff' }, { p: ['india', [86, 8.5], [95, 6.3], [100, 5.2]], e: '🚢', c: '#e07a00' }], c: 'Ramai buruh datang dari <b>China</b> untuk melombong dan dari <b>India</b> untuk bekerja di ladang.' },
    { b: 'bandar', y: '1885', a: [['🚂', -20, 225, 300, 225, 66], ['💨', -40, 190, 260, 185, 34]], c: '<b>Kereta api</b> pertama bergerak dari <b>Taiping</b> ke <b>Port Weld</b> untuk mengangkut bijih timah.' },
    { b: 'bandar', a: [['🏪', 90, 215, 90, 215, 50], ['🏥', 170, 215, 170, 215, 50, 0.2], ['🏫', 250, 215, 250, 215, 50, 0.4], ['👨‍👩‍👧‍👦', 325, 225, 325, 225, 44, 0.5]], c: 'Bandar baharu muncul dan penduduk menjadi <b>berbilang kaum</b>.' },
  ], { map: 'd' });

  add('pejuang', '🛡️', 'Tokoh yang bangkit menentang penjajah', { r: ['5/bangkit'], m: ['3/penentangan'] }, [
    { y: '1831', cam: SEM, d: ['naning'], c: '<b>Dol Said</b> menentang cukai British di <b>Naning</b>, Melaka.' },
    { y: '1853', cam: [113, 3.2, 12], d: ['bukitsadok', 'mukah'], c: '<b>Rentap</b> bertahan di <b>Bukit Sadok</b>. <b>Sharif Masahor</b> pula menentang Brooke di kawasan Mukah.' },
    { y: '1875', cam: SEM, d: ['pasirsalak'], c: '<b>Dato’ Maharaja Lela</b> mengetuai penentangan di <b>Pasir Salak</b>, Perak.' },
    { y: '1875', d: ['srimenanti'], c: '<b>Yamtuan Antah</b> berjuang di Negeri Sembilan.' },
    { y: '1891', d: ['semantan'], c: '<b>Dato’ Bahaman</b> menentang British di Pahang.' },
    { y: '1897', cam: [115.4, 4.8, 10], d: ['tambunan'], c: '<b>Mat Salleh</b> membina kubu yang kukuh di Sabah.' },
    { y: '1915', d: ['rundum'], c: '<b>Antanom</b> mengetuai penentangan orang Murut di <b>Rundum</b>, Sabah.' },
    { y: '1915', cam: SEM, d: ['pasirputeh'], c: 'Pada tahun yang sama, <b>Tok Janggut</b> menentang cukai baharu di <b>Pasir Puteh</b>, Kelantan.' },
    { y: '1922', d: ['kualaberang'], c: '<b>Haji Abdul Rahman Limbong</b> membela petani Terengganu, termasuk di mahkamah.' },
    { b: 'padang', big: 'Cinta akan tanah air', bigY: 110, a: [['🛡️', 200, 215, 200, 205, 70]], c: 'Mereka berjuang di tempat berlainan, tetapi semangatnya sama: mempertahankan <b>maruah dan tanah air</b>.' },
  ], { map: 'a' });

  add('jepun', '✈️', 'Kemaraan tentera Jepun', { m: ['4/jepun'] }, [
    { y: '8 Dis 1941', cam: SEM, r: [{ p: [[105.4, 7.6], [103.6, 6.8], 'kotabharu'], e: '🚢' }], d: ['kotabharu'], c: 'Tentera Jepun mendarat di <b>Kota Bharu</b>. Mereka juga mendarat di selatan Thailand.' },
    { y: '10 Dis', d: ['kuantan'], a: [[104.3, 4.3, '✈️', 28]], c: 'Dua kapal perang British, <b>Prince of Wales</b> dan <b>Repulse</b>, ditenggelamkan.' },
    { y: '11–12 Dis', r: [{ p: [[100.6, 7.2], 'jitra'] }], d: ['jitra'], c: 'Pertahanan British di <b>Jitra</b>, Kedah tumbang.' },
    { y: 'Jan 1942', r: [{ p: ['jitra', [100.6, 5.2], 'kampar', 'slim'], e: '🚲' }], d: ['kampar', 'slim'], c: 'Jepun mara dengan pantas, antaranya menggunakan <b>basikal</b>. Pertempuran berlaku di Kampar dan Slim River.' },
    { y: '11 Jan', r: [{ p: ['slim', 'kl'], e: '🚲' }], d: ['kl'], c: '<b>Kuala Lumpur</b> diduduki.' },
    { y: '31 Jan', r: [{ p: ['kl', 'gemas', [103.2, 2], 'jb'], e: '🚲' }], d: ['jb'], c: 'Tentera British berundur ke Singapura dan memutuskan <b>Tambak Johor</b>.' },
    { y: '15 Feb 1942', d: ['singapura'], c: 'Singapura <b>menyerah</b>. Sehari sebelumnya, <b>Leftenan Adnan Saidi</b> dan pasukannya bertempur hingga ke akhir di Bukit Chandu.' },
  ], { map: 'a' });

  add('mumansuh', '✊', 'Malayan Union ditentang', { m: ['4/malayanunion', '4/ptm1948'] }, [
    { b: 'dewan', y: 'Jan 1946', a: [['📄', 200, 60, 200, 130, 70]], n: [['Kertas Putih', 200, 205, 16]], c: 'British mengumumkan <b>Malayan Union</b> melalui Kertas Putih.' },
    { b: 'istana', y: '1 Apr 1946', a: [['👑', 200, 200, 200, 240, 54]], n: [['Kuasa raja: agama dan adat sahaja', 200, 280, 13]], c: 'Malayan Union berkuat kuasa. Kuasa <b>raja-raja Melayu</b> dihadkan dan kerakyatan dilonggarkan.' },
    { b: 'padang', a: [['✊', 60, 280, 60, 215, 44], ['✊', 120, 280, 120, 225, 44, 0.1], ['✊', 180, 280, 180, 210, 44, 0.2], ['✊', 240, 280, 240, 225, 44, 0.3], ['✊', 300, 280, 300, 212, 44, 0.4], ['✊', 350, 280, 350, 225, 44, 0.5]], n: [['HIDUP MELAYU', 200, 100, 20]], c: 'Orang Melayu, termasuk wanita, berarak dan berhimpun untuk <b>membantah</b>.' },
    { b: 'dewan', y: '11 Mei 1946', n: [['UMNO', 200, 120, 30, 0.1, '#c22a1c'], ["Dato' Onn Jaafar", 200, 185, 16, 0.4]], c: '<b>UMNO</b> ditubuhkan di Johor Bahru. Dato’ Onn Jaafar menjadi presiden pertama.' },
    { b: 'padang', y: '1 Feb 1948', a: [['🤝', 200, 210, 200, 210, 76]], n: [['Persekutuan Tanah Melayu', 200, 110, 18]], c: 'Malayan Union digantikan dengan <b>Persekutuan Tanah Melayu</b>. Kedudukan raja dipulihkan.' },
  ]);

  add('darurat', '🚨', 'Darurat 1948–1960', { m: ['4/darurat'] }, [
    { y: '1948', cam: SEM, d: ['sungaisiput'], c: 'Tiga pengurus ladang dibunuh di <b>Sungai Siput</b>. Kerajaan mengisytiharkan <b>Darurat</b>.' },
    { y: '1950', d: ['bukitkepong'], c: 'Komunis menyerang <b>Balai Polis Bukit Kepong</b>. Anggota polis berjuang mempertahankannya hingga ke akhir.' },
    { b: 'kampung', y: '1950', a: [['🏠', 200, 180, 200, 215, 44], ['🏠', 260, 180, 260, 215, 44, 0.2], ['🏠', 320, 180, 320, 215, 44, 0.4], ['🚚', 420, 260, 130, 260, 46, 0.1]], c: '<b>Rancangan Briggs</b> memindahkan penduduk pinggir hutan ke <b>Kampung Baru</b> supaya komunis kehilangan bekalan.' },
    { y: '1951', d: ['bukitfraser'], c: 'Pesuruhjaya Tinggi <b>Henry Gurney</b> dibunuh berhampiran Bukit Fraser.' },
    { b: 'padang', y: '1952', a: [['✈️', 40, 70, 330, 60, 44], ['📄', 120, 90, 110, 210, 28, 0.2], ['📄', 200, 90, 200, 225, 28, 0.3], ['📄', 280, 90, 290, 210, 28, 0.4], ['❤️', 200, 160, 200, 150, 40, 0.5]], c: '<b>Gerald Templer</b> mempergiat <b>perang saraf</b> untuk memenangi hati rakyat.' },
    { y: '1955', d: ['baling'], c: '<b>Rundingan Baling</b> diadakan dengan Chin Peng, tetapi gagal kerana komunis enggan menyerah diri.' },
    { y: '1960', a: [[102.4, 4.4, '🕊️', 46]], c: 'Darurat <b>ditamatkan</b> pada 31 Julai 1960 apabila keamanan dipulihkan.' },
  ], { map: 'a' });

  add('undi', '🗳️', 'Pilihan raya 1955, langkah demi langkah', { m: ['4/pilihanraya'] }, [
    { b: 'dewan', a: [['📝', 200, 80, 200, 140, 70]], n: [['Penamaan calon', 200, 250, 17]], c: 'Parti menamakan <b>calon</b> untuk bertanding.' },
    { b: 'kampung', a: [['📢', 160, 215, 200, 205, 56], ['📜', 270, 170, 270, 205, 44, 0.3], ['👥', 340, 235, 340, 235, 48, 0.1]], c: 'Parti berkempen dan menerangkan <b>manifesto</b> kepada rakyat.' },
    { b: 'dewan', a: [['🗳️', 200, 200, 200, 200, 80], ['✉️', 200, 60, 200, 160, 36, 0.3]], c: 'Pengundi memilih secara <b>sulit</b>. Setiap undi penting.' },
    { b: 'dewan', y: '27 Jul 1955', n: [['Perikatan: 51 kerusi', 200, 110, 20, 0.1, '#c22a1c'], ['PAS: 1 kerusi', 200, 170, 16, 0.5]], c: '<b>Parti Perikatan</b> memenangi 51 daripada 52 kerusi yang dipertandingkan.' },
    { b: 'padang', n: [['Tunku Abdul Rahman', 200, 120, 18], ['Ketua Menteri', 200, 165, 14, 0.5]], a: [['🎉', 90, 220, 90, 205, 50], ['🎉', 310, 220, 310, 205, 50, 0.2]], c: '<b>Tunku Abdul Rahman</b> menjadi Ketua Menteri. Jalan ke arah kemerdekaan semakin jelas.' },
  ]);

  add('merdeka', '🎆', 'Detik kemerdekaan', { r: ['5/merdeka'], m: ['4/pemasyhuran', '4/usahamerdeka'] }, [
    { b: 'padang', y: '1946', a: [['✊', 100, 270, 100, 215, 50], ['✊', 200, 270, 200, 205, 50, 0.2], ['✊', 300, 270, 300, 215, 50, 0.4]], c: 'Penentangan terhadap <b>Malayan Union</b> menyatukan orang Melayu dan menyuburkan semangat kemerdekaan.' },
    { b: 'dewan', y: '1955', a: [['🗳️', 200, 190, 200, 190, 76]], n: [['UMNO + MCA + MIC', 200, 100, 18]], c: '<b>Parti Perikatan</b> menang pilihan raya umum yang pertama.' },
    { y: '1956', cam: [50, 26, 130], d: ['melakad', 'london'], r: [{ p: ['melakad', [90, 12], [70, 24], [45, 36], [20, 45], 'london'], e: '📜', c: '#2b6ea3' }], c: 'Rombongan merdeka pergi ke <b>London</b>. Rundingan itu berjaya dan ditandatangani pada <b>8 Februari 1956</b>.' },
    { b: 'padang', y: '20 Feb 1956', a: [['📣', 200, 215, 200, 205, 60], ['👥', 90, 235, 90, 235, 50, 0.2], ['👥', 310, 235, 310, 235, 50, 0.3]], n: [['Padang Banda Hilir, Melaka', 200, 105, 15]], c: 'Tunku Abdul Rahman mengumumkan <b>tarikh kemerdekaan</b> di Melaka.' },
    { b: 'malam', y: '30 Ogos 1957', f: [['uk', 110, 60, 190, 90, 0], ['ptm', 270, 190, 60, 90, 0.45]], c: 'Pada tengah malam, bendera <b>Union Jack</b> diturunkan dan bendera <b>Persekutuan Tanah Melayu</b> dinaikkan.' },
    { b: 'padang', y: '31 Ogos 1957', big: 'MERDEKA! × 7', bigY: 100, f: [['ptm', 60, 150, 130, 80, 0]], a: [['🎆', 345, 170, 345, 155, 54, 0.4], ['👥', 200, 245, 200, 245, 54], ['👥', 270, 245, 270, 245, 54, 0.1], ['👥', 340, 245, 340, 245, 54, 0.2]], c: 'Di <b>Stadium Merdeka</b>, Tunku membaca Pemasyhuran Kemerdekaan dan melaungkan <b>“Merdeka!”</b> tujuh kali.' },
  ], { map: 'd' });

  add('malaysia', '🤝', 'Pembentukan Malaysia', { r: ['6/pembentukan'], m: ['5/pembentukan'] }, [
    { y: '1957', cam: MSIA, h: { MYP: '#ffcf5c' }, t: [[104.7, 6.9, 'Persekutuan Tanah Melayu', 13]], c: '<b>Persekutuan Tanah Melayu</b> sudah merdeka. Singapura, Sarawak dan Sabah masih ditadbir British.' },
    { y: '27 Mei 1961', d: ['singapura'], c: '<b>Tunku Abdul Rahman</b> mengumumkan gagasan Malaysia di Hotel Adelphi, Singapura.' },
    { y: '1962', d: ['sarawak', 'sabah'], a: [[113.8, 5.9, '📋', 30]], c: '<b>Suruhanjaya Cobbold</b> meninjau pandangan penduduk <b>Sarawak</b> dan <b>Sabah</b>. Kebanyakannya bersetuju.' },
    { y: '1962–1963', d: ['brunei'], c: '<b>Brunei</b> memilih untuk tidak menyertai Malaysia.' },
    { y: '9 Jul 1963', a: [[107.5, 1, '📜', 40]], c: '<b>Perjanjian Malaysia</b> ditandatangani di London.' },
    { y: '16 Sep 1963', x: 1, d: ['singapura', 'sarawak', 'sabah'], h: { MYP: '#ffcf5c', MYB: '#ffcf5c', SG: '#ffcf5c' }, a: [[107.4, 5, '🎉', 40]], c: '<b>Malaysia</b> diisytiharkan. Tarikh ini kita sambut sebagai <b>Hari Malaysia</b>.' },
    { y: '1963–1966', cam: NUS, h: { ID: '#f2b3aa' }, d: ['jakarta', 'manila'], c: '<b>Indonesia</b> melancarkan Konfrontasi dan <b>Filipina</b> menuntut Sabah. Konfrontasi tamat pada 1966.' },
    { y: '9 Ogos 1965', cam: MSIA, h: { SG: '#c9d3e6', ID: '#f3e6c4' }, c: '<b>Singapura</b> berpisah dan menjadi negara sendiri. Malaysia kekal dengan 13 negeri.' },
  ], { map: 'a' });

  add('negeri', '🗺️', 'Jelajah 13 negeri dan ibu negeri', { r: ['6/negeri'], m: ['5/persekutuan'] }, [
    { cam: [101.4, 5.6, 6], h: { MYP: '#ffe3a0', MYB: '#ffe3a0' }, d: ['kangar', 'alorsetar', 'georgetown', 'ipoh'], c: 'Di utara: <b>Perlis</b> (Kangar), <b>Kedah</b> (Alor Setar), <b>Pulau Pinang</b> (George Town) dan <b>Perak</b> (Ipoh).' },
    { cam: [102.4, 5.4, 6], d: ['kotabharu', 'kterengganu', 'kuantanb'], c: 'Di pantai timur: <b>Kelantan</b> (Kota Bharu), <b>Terengganu</b> (Kuala Terengganu) dan <b>Pahang</b> (Kuantan).' },
    { cam: [102.4, 2.6, 5.4], d: ['shahalam', 'seremban', 'bandarmelaka', 'jb'], c: 'Di tengah dan selatan: <b>Selangor</b> (Shah Alam), <b>Negeri Sembilan</b> (Seremban), <b>Melaka</b> (Bandar Melaka) dan <b>Johor</b> (Johor Bahru).' },
    { cam: [113.6, 3.8, 11.5], d: ['kuching', 'kk'], c: 'Di Borneo: <b>Sarawak</b> (Kuching) dan <b>Sabah</b> (Kota Kinabalu).' },
    { cam: [101.6, 3.1, 2.6], x: 1, h: { MYP: '#ffe3a0', MYB: '#ffe3a0' }, d: ['kl', 'putrajaya'], c: 'Tiga Wilayah Persekutuan ialah <b>Kuala Lumpur</b>, <b>Putrajaya</b> dan <b>Labuan</b>.' },
    { cam: MSIA, x: 1, h: { MYP: '#ffcf5c', MYB: '#ffcf5c' }, t: [[109.3, 5.4, '13 negeri + 3 Wilayah Persekutuan', 14, '#c22a1c']], c: 'Semuanya bersatu sebagai sebuah negara, <b>Malaysia</b>.' },
  ], { map: 'a' });

  add('bendera', '🇲🇾', 'Membina Jalur Gemilang', { r: ['5/bendera'] }, [
    { c: 'Mula dengan <b>14 jalur</b> merah dan putih yang sama lebar. Jalur ini melambangkan 13 negeri dan Kerajaan Persekutuan.' },
    { c: 'Tambah petak <b>biru tua</b> di penjuru kiri atas. Biru melambangkan <b>perpaduan rakyat</b>.' },
    { c: 'Lukis <b>bulan sabit</b> kuning. Bulan sabit melambangkan Islam sebagai agama Persekutuan.' },
    { c: 'Tambah <b>bintang 14 bucu</b>, lambang perpaduan 13 negeri dengan Kerajaan Persekutuan.' },
    { c: 'Siap! Bendera kita diberi nama <b>Jalur Gemilang</b> pada 31 Ogos 1997.' },
  ], { fn: 'bendera' });

  add('agong', '👑', 'Giliran Yang di-Pertuan Agong', { r: ['5/agong'], m: ['5/rajademokrasi'] }, [
    { mula: 1, c: 'Malaysia mempunyai <b>sembilan</b> negeri yang diketuai oleh Raja Melayu.' },
    { mid: '🗳️', txt: 'Majlis Raja-Raja', c: '<b>Majlis Raja-Raja</b> memilih Yang di-Pertuan Agong melalui <b>undi sulit</b>.' },
    { on: 0, c: 'Pada 1957, <b>Tuanku Abdul Rahman</b> dari <b>Negeri Sembilan</b> menjadi Yang di-Pertuan Agong pertama.' },
    { on: 'semua', c: 'Tempoh biasa ialah <b>lima tahun</b>. Giliran bergerak dari sebuah negeri ke negeri lain.' },
    { on: 7, mid: '🏰', txt: 'Agong ke-17', c: 'Sejak 31 Januari 2024, <b>Sultan Ibrahim</b> dari <b>Johor</b> menjadi Yang di-Pertuan Agong ke-17.' },
  ], { fn: 'roda' });

  add('undangundang', '⚖️', 'Bagaimana undang-undang digubal', { m: ['5/rajademokrasi', '5/perlembagaan'] }, [
    { b: 'dewan', a: [['📝', 200, 70, 200, 130, 66]], n: [['Rang Undang-undang (RUU)', 200, 225, 16]], c: 'Kerajaan menyediakan cadangan yang disebut <b>Rang Undang-undang</b>.' },
    { b: 'dewan', a: [['📝', 60, 130, 200, 130, 50], ['✋', 110, 270, 110, 235, 40, 0.4], ['✋', 200, 270, 200, 235, 40, 0.5], ['✋', 290, 270, 290, 235, 40, 0.6]], n: [['Dewan Rakyat', 200, 70, 20]], c: 'Ahli <b>Dewan Rakyat</b> membaca, membahaskan dan mengundi RUU itu.' },
    { b: 'dewan', a: [['📝', 60, 130, 200, 130, 50], ['✅', 260, 130, 260, 130, 40, 0.6]], n: [['Dewan Negara', 200, 70, 20]], c: 'RUU yang lulus dihantar ke <b>Dewan Negara</b> untuk dibahaskan sekali lagi.' },
    { b: 'istana', a: [['📜', 60, 235, 200, 225, 56], ['👑', 200, 25, 200, 25, 34, 0.4]], c: '<b>Yang di-Pertuan Agong</b> memberikan perkenan.' },
    { b: 'dewan', a: [['📰', 200, 60, 200, 130, 70]], n: [['Akta', 200, 220, 22, 0.4, '#c22a1c']], c: 'Undang-undang itu <b>diwartakan</b> dan berkuat kuasa sebagai <b>Akta</b>.' },
  ]);

  add('cabaran', '⚠️', 'Cabaran selepas Malaysia dibentuk', { m: ['5/cabaran'] }, [
    { y: '1965', cam: MSIA, d: ['singapura'], c: '<b>Singapura</b> berpisah pada 9 Ogos 1965 selepas ketegangan politik dan kaum.' },
    { y: '1966', b: 'kampung', a: [['🏫', 200, 170, 200, 210, 50], ['🏥', 265, 170, 265, 210, 50, 0.2], ['🛣️', 330, 170, 330, 210, 50, 0.4]], c: '<b>Rancangan Malaysia Pertama</b> bermula untuk membangunkan negara dan meningkatkan taraf hidup.' },
    { y: '13 Mei 1969', d: [['kl', 'Kuala Lumpur']], c: '<b>Rusuhan kaum</b> berlaku di Kuala Lumpur. Darurat diisytiharkan dan <b>MAGERAN</b> mentadbir negara.' },
    { y: '1970', b: 'padang', a: [['🤝', 200, 205, 200, 205, 80]], n: [['Rukun Negara', 200, 110, 22]], c: '<b>Rukun Negara</b> diisytiharkan supaya rakyat bersatu semula.' },
    { y: '1973', d: ['sriaman'], c: 'Ramai anggota komunis di Sarawak meletakkan senjata selepas <b>Perjanjian Sri Aman</b>.' },
    { y: '1989', a: [[107.5, 7, '🕊️', 46]], c: '<b>Perjanjian Damai Haadyai</b> menamatkan perjuangan bersenjata Parti Komunis Malaya.' },
  ], { map: 'a' });

  add('rukun', '📋', 'Lima tiang Rukun Negara', { r: ['6/rukun'], m: ['5/kesejahteraan'] }, [
    { y: '1970', c: '<b>Rukun Negara</b> diisytiharkan pada 31 Ogos 1970, selepas peristiwa 13 Mei 1969.' },
    { c: 'Tiang pertama: <b>Kepercayaan kepada Tuhan</b>.' }, { c: 'Tiang kedua: <b>Kesetiaan kepada Raja dan Negara</b>.' }, { c: 'Tiang ketiga: <b>Keluhuran Perlembagaan</b>.' },
    { c: 'Tiang keempat: <b>Kedaulatan Undang-undang</b>.' }, { c: 'Tiang kelima: <b>Kesopanan dan Kesusilaan</b>.' },
    { c: 'Apabila kelima-lima tiang kukuh, bumbung <b>perpaduan</b> dapat berdiri teguh.' },
  ], { fn: 'tiang' });

  add('asean', '🌏', 'ASEAN berkembang', { r: ['6/dunia'], m: ['5/dasarluar'] }, [
    { y: '1967', cam: [115, 7, 52], h: { MYP: '#ffcf5c', MYB: '#ffcf5c', ID: '#ffcf5c', TH: '#ffcf5c', PH: '#ffcf5c', SG: '#ffcf5c' }, d: ['bangkok'], c: 'ASEAN ditubuhkan di <b>Bangkok</b> oleh <b>Malaysia, Indonesia, Thailand, Filipina</b> dan <b>Singapura</b>.' },
    { y: '1984', h: { BN: '#ff9b7f' }, d: ['brunei'], c: '<b>Brunei</b> menjadi ahli keenam.' },
    { y: '1995', h: { VN: '#9bd77a' }, c: '<b>Vietnam</b> menyertai ASEAN.' },
    { y: '1997', h: { LA: '#8cc3ff', MM: '#8cc3ff' }, c: '<b>Laos</b> dan <b>Myanmar</b> menyertai ASEAN.' },
    { y: '1999', h: { KH: '#d3a8f5' }, c: '<b>Kemboja</b> menjadi ahli kesepuluh.' },
    { y: '2025', h: { TL: '#d9372c' }, t: [[126, -6.6, 'Timor-Leste', 13]], c: '<b>Timor-Leste</b> menjadi ahli ke-11.' },
    { a: [[113, 14, '🤝', 50]], c: 'Negara ASEAN bekerjasama dalam <b>keamanan, ekonomi</b> dan <b>kebudayaan</b>.' },
  ], { map: 'a' });
})();
