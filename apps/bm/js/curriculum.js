/* Kurikulum Bahasa Melayu Tahun 1–6: nota (ayat asli) + senarai penjana soalan.
   Susunan mengikut aspek Tatabahasa, Bacaan dan Penulisan dalam DSKP Bahasa Melayu SK.
   gens: [namaPenjana, konfigurasi, pemberat] — penjana bermula "kbat" ialah soalan KBAT. */
(function () {
  const B = window.BANK, E = window.ANEKA, X = E.X, amb = E.amb, { cap } = window.ENGINE;
  const box = (cls, title, html) => `<div class="nbox ${cls}"><div class="nbox-t">${title}</div>${html}</div>`;
  const tip = (h) => box('tip', '💡 Tip', h);
  const ingat = (h) => box('ingat', '📌 Ingat!', h);
  const ul = (a) => `<ul>${a.map((i) => `<li>${i}</li>`).join('')}</ul>`;
  const salah = (rows) => box('salah', '⚠️ Kesilapan lazim', `<ul>${E.senarai('salah', rows).map(([x, y]) => `<li>❌ ${x}<br>✅ ${y}</li>`).join('')}</ul>`);
  const contoh = (soal, langkah, tetap) => { const [q, steps] = tetap ? [soal, langkah] : E.satu('contoh', [soal, langkah]); return box('contoh', '✏️ Contoh', `<div class="cq">${q}</div><ol class="steps">${steps.map((s) => `<li>${s}</li>`).join('')}</ol>`); };
  const kbat = (soal, langkah) => { const [q, steps] = E.satu('kbat', [soal, langkah]); return box('kbatbox', '🧠 Contoh KBAT', `<div class="cq">${q}</div><ol class="steps">${steps.map((s) => `<li>${s}</li>`).join('')}</ol>`); };
  const cuba = (items, n) => box('cuba', '🎯 Cuba sendiri', `<ol>${E.senarai('cuba', items, n).map(([q, a]) => `<li><div class="cs">${q}</div><details class="jwp"><summary><span class="tunjuk">👀 Tunjuk jawapan</span><span class="sorok">🙈 Sembunyikan jawapan</span></summary><div class="jw">${a}</div></details></li>`).join('')}</ol>${E.bawah()}`);
  const table = (head, rows) => `<div class="scroll"><table class="ntable kiri"><tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</table></div>`;
  const h4 = (s) => `<h4>${s}</h4>`, p = (s) => `<p>${s}</p>`;
  const N = {};

  // ================= BUNYI, SUKU KATA, EJAAN =================
  N.suku = () => `
    ${p('Perkataan terbentuk daripada <b>huruf</b> dan <b>suku kata</b>. Sebut perlahan-lahan sambil menepuk tangan!')}
    ${h4('Vokal dan konsonan')}
    ${table(['Jenis', 'Huruf'], [['<b>Vokal</b>', 'a, e, i, o, u'], ['<b>Konsonan</b>', 'huruf selain vokal: b, c, d, f, g, h …']])}
    ${h4('Pola suku kata')}
    ${table(['Pola', 'Contoh suku kata', 'Contoh perkataan'], [['<b>KV</b> (konsonan + vokal)', X('kvs', 'ba, ca, du'), X('kv', 'bo + la = <b>bola</b>')], ['<b>KVK</b> (konsonan + vokal + konsonan)', X('kvks', 'kan, mah, tuk'), X('kvk', 'ru + mah = <b>rumah</b>')], ['<b>V</b> (vokal sahaja)', X('vs', 'a, i, u'), X('v', 'a + yam = <b>ayam</b>')]])}
    ${contoh('Berapakah suku kata dalam perkataan "sekolah"?', ['Tepuk tangan: se – ko – lah', 'Ada 3 tepukan, maka ada <b>3 suku kata</b>.'])}
    ${h4('Dua huruf, satu bunyi (digraf)')}
    ${table(['Digraf', 'Contoh'], [['ng', X('ng', 'bu<b>ng</b>a, si<b>ng</b>a')], ['ny', X('ny', '<b>ny</b>amuk, pe<b>ny</b>u')], ['sy', X('sy', '<b>sy</b>arikat, <b>sy</b>ukur')], ['kh', X('kh', 'tari<b>kh</b>, a<b>kh</b>ir')]])}
    ${ingat('Huruf <b>e</b> ada dua bunyi. ' + X('e', 'Sebut <b>e</b>mak dan <b>e</b>nam, kemudian sebut <b>e</b>kor dan m<b>e</b>ja.') + ' Bunyinya berlainan!')}
    ${cuba([['Cantumkan: ku + cing', 'kucing'], ['Pisahkan perkataan "basikal"', 'ba + si + kal (3 suku kata)'], ['Huruf vokal dalam "buku"', 'u dan u']])}`;
  N.ejaan = (t) => `
    ${p(t === 2 ? 'Mengeja menjadi mudah apabila kita kenal bunyi yang ditulis dengan <b>dua huruf</b>.' : 'Penulis yang baik <b>menyemak</b> ejaan, imbuhan dan pemilihan kata sebelum menghantar karangan.')}
    ${h4('Digraf, diftong dan vokal berganding')}
    ${table(['Jenis', 'Maksud', 'Contoh'], [['<b>Digraf</b>', 'dua konsonan, satu bunyi', X('ddig', 'bu<b>ng</b>a, <b>ny</b>amuk, <b>sy</b>arat, a<b>kh</b>ir')], ['<b>Diftong</b>', 'dua vokal dalam satu suku kata', X('ddif', 'pant<b>ai</b>, pul<b>au</b>, amb<b>oi</b>')], ['<b>Vokal berganding</b>', 'dua vokal, dua suku kata', X('dvok', 'b<b>ua</b>h (bu-ah), l<b>au</b>t (la-ut), k<b>ai</b>n (ka-in)')]])}
    ${contoh('Adakah "au" dalam "pulau" dan "laut" sama?', ['pu – <b>lau</b>: "au" dalam satu suku kata → <b>diftong</b>', '<b>la – ut</b>: "a" dan "u" dalam dua suku kata → <b>vokal berganding</b>'])}
    ${t >= 3 ? h4('Kata imbuhan "di-" atau kata sendi "di"?') + table(['', 'Cara tulis', 'Contoh'], [['<b>di-</b> + kata kerja', 'rapat', 'dimakan, dibeli, ditulis'], ['<b>di</b> + tempat atau arah', 'jarak', 'di rumah, di sekolah, di atas'], ['<b>ke</b> + tempat atau arah', 'jarak', 'ke pasar, ke hadapan']]) : ''}
    ${h4('Ejaan yang selalu tersilap')}
    ${table(['❌ Salah', '✅ Betul'], B.EJA.filter((x) => x.y1 <= t && x.y2 >= t).slice(-8).map((x) => [x.w[0], `<b>${x.a}</b>`]))}
    ${tip('Bina "buku ejaan" sendiri. Catat perkataan yang tersilap dan ulang tulis tiga kali. Rujuk kamus atau laman PRPM Dewan Bahasa dan Pustaka jika ragu-ragu.')}
    ${t >= 3 ? kbat('Cari dan betulkan kesalahan: "Ali di beri hadiah oleh gurunya."', ['"beri" ialah kata kerja, bukan tempat.', '"di-" bersama kata kerja ditulis rapat: <b>diberi</b>.', 'Ayat betul: Ali <b>diberi</b> hadiah oleh gurunya.']) + cuba([], 3) : cuba([['Lengkapkan: pul__ (tanah yang dikelilingi air)', 'pulau'], ['Lengkapkan: __amuk', 'nyamuk'], ['Lengkapkan: ked__ (tempat berjual beli)', 'kedai']])}`;

  // ================= KATA NAMA & GANTI NAMA =================
  const jadGanti = (t) => table(['Kata ganti nama', 'Digunakan untuk'], [
    ['<b>saya, aku</b>', 'diri sendiri ("aku" untuk kawan rapat)'], ['<b>kami</b>', 'saya dan orang lain, <u>tidak termasuk</u> orang yang mendengar'], ['<b>kita</b>', 'saya dan orang lain, <u>termasuk</u> orang yang mendengar'],
    ['<b>awak, kamu, engkau</b>', 'orang yang dilawan bercakap'], ...(t >= 2 ? [['<b>anda</b>', 'orang ramai dalam iklan, borang atau pengumuman']] : []), ['<b>dia</b>', 'orang yang dibicarakan'], ['<b>mereka</b>', 'orang yang dibicarakan (ramai)'],
    ...(t >= 2 ? [['<b>beliau</b>', 'orang yang dihormati, contohnya guru besar'], ['<b>baginda</b>', 'nabi, raja atau sultan yang dibicarakan']] : []), ...(t >= 3 ? [['<b>beta, tuanku, patik</b>', 'bahasa istana: "beta" (raja menyebut dirinya), "tuanku" (memanggil raja), "patik" (rakyat menyebut dirinya kepada raja)']] : [])]);
  N.nama = (t) => `
    ${p('<b>Kata nama</b> ialah perkataan yang menamakan orang, haiwan, tumbuhan, benda, tempat dan lain-lain.')}
    ${table(['Kata nama am', 'Kata nama khas'], [['nama umum', 'nama tertentu'], ['bermula dengan huruf <b>kecil</b>', 'setiap perkataan bermula dengan huruf <b>BESAR</b>'], ...amb('khas', B.NAMA.khas, t <= 2 ? 6 : 9).map((x) => [x.am, `<b>${x.k}</b>`])])}
    ${contoh('Betulkan: "saya tinggal di kota kinabalu."', ['Awal ayat → <b>S</b>aya', 'Nama bandar tertentu → <b>K</b>ota <b>K</b>inabalu', '<b>Saya tinggal di Kota Kinabalu.</b>'])}
    ${salah([['Saya belajar bahasa melayu.', 'Saya belajar <b>B</b>ahasa <b>M</b>elayu.'], ['Kami cuti pada hari sabtu.', 'Kami cuti pada hari <b>S</b>abtu.']])}
    ${tip('Tanya diri sendiri: "Adakah ini nama <b>tertentu</b> bagi seseorang atau sesuatu?" Jika ya, gunakan huruf besar.')}
    ${cuba([['sekolah: kata nama am atau khas?', 'kata nama am'], ['Sungai Pahang: kata nama am atau khas?', 'kata nama khas'], ['Beri satu kata nama khas untuk "bulan"', 'contoh: Mac, Ogos, Disember']])}`;
  N.ganti = (t) => `
    ${p('<b>Kata ganti nama</b> digunakan untuk menggantikan nama orang atau benda supaya nama itu tidak perlu diulang.')}
    ${jadGanti(t)}
    ${contoh('Encik Rahman ialah guru besar kami. ___ sangat ramah.', ['Guru besar ialah orang yang dihormati.', t >= 2 ? 'Gunakan <b>Beliau</b>.' : 'Gunakan <b>Dia</b> atau, lebih sopan, <b>Beliau</b>.'])}
    ${h4('Kata ganti nama tunjuk')}
    ${table(['Perkataan', 'Digunakan untuk', 'Contoh'], [['<b>ini</b>', 'benda yang dekat', X('ini', 'Buku <b>ini</b> milik saya.')], ['<b>itu</b>', 'benda yang jauh', X('itu', 'Burung <b>itu</b> terbang tinggi.')]])}
    ${ingat('<b>Kami</b> dan <b>kita</b> tidak sama! "Cikgu, <b>kami</b> sudah siap" (cikgu tidak termasuk). "Kawan-kawan, mari <b>kita</b> bermain" (kawan termasuk).')}
    ${cuba([['Sultan berangkat ke masjid. ___ disambut oleh rakyat.', 'Baginda'], ['Aina dan Mei Ling rajin. ___ selalu belajar bersama-sama.', 'Mereka'], ['Kucing di sana itu jauh. Kucing ___ berwarna putih.', 'itu']])}`;

  // ================= PENJODOH BILANGAN =================
  N.penjodoh = (t) => {
    const cs = {}; B.PB.filter((x) => x.y <= t).forEach((x) => (cs[x.c[0]] = cs[x.c[0]] || []).push(x));
    const im = B.KELOMPOK.filter((k) => k[2] <= t);
    return `
    ${p('<b>Penjodoh bilangan</b> ialah perkataan yang diletakkan antara <b>bilangan</b> dengan <b>kata nama</b>: dua <b>ekor</b> kucing.')}
    ${table(['Penjodoh', 'Digunakan untuk', 'Contoh'], Object.entries(cs).map(([c, l]) => [`<b>${c}</b>`, B.PB_ERTI[c], amb('pb' + c, l, 3).map((x) => `${x.e && t <= 3 ? x.e + ' ' : ''}${x.n}`).join(', ')]))}
    ${ingat('Bagi bilangan satu, tulis rapat dengan "se-": <b>seekor</b> ayam, <b>sebuah</b> rumah, <b>sehelai</b> kain, <b>seorang</b> murid.')}
    ${contoh('empat ___ baju', ['Baju ialah kain yang nipis.', 'Gunakan "helai": <b>empat helai baju</b>.'])}
    ${t >= 3 && im.length ? h4('Penjodoh bilangan untuk kumpulan') + table(['Kumpulan', 'Contoh'], im.map((k) => [`<b>${k[1]}</b>`, `se${k[1]} ${k[0]}`])) : ''}
    ${salah([['dua buah kucing', 'dua <b>ekor</b> kucing'], ['tiga ekor doktor', 'tiga <b>orang</b> doktor']])}
    ${tip('Main permainan 1 minit: lihat sekeliling bilik dan sebut lima benda dengan penjodoh bilangannya!')}
    ${cuba(t <= 1 ? [['tiga ___ pensel', 'batang'], ['lima ___ rambutan', 'biji'], ['dua ___ guru', 'orang']] : t <= 3 ? [['tiga ___ mawar', 'kuntum'], ['dua ___ surat', 'pucuk'], ['empat ___ biskut', 'keping']] : [['dua ___ payung', 'kaki'], ['tiga ___ pantun', 'rangkap'], ['empat ___ cincin', 'bentuk']])}`;
  };

  // ================= KATA KERJA =================
  N.kerja = (t) => `
    ${p('<b>Kata kerja</b> ialah perkataan yang menunjukkan <b>perbuatan</b> atau <b>keadaan melakukan sesuatu</b>.')}
    ${p('Contoh: ' + amb('gk', B.GOL.kerja, 8).map((x) => `<b>${x}</b>`).join(', ') + '.')}
    ${contoh('Cari kata kerja: "Adik minum susu di dapur."', ['Tanya: Apakah yang adik <b>buat</b>?', 'Adik <b>minum</b>. Jadi, "minum" ialah kata kerja.'])}
    ${t >= 3 ? h4('Transitif dan tak transitif') + table(['Jenis', 'Ciri', 'Contoh'], [['<b>Transitif</b>', 'memerlukan <b>objek</b>', 'Ibu <b>memasak</b> <u>nasi</u>.'], ['<b>Tak transitif</b>', 'lengkap <b>tanpa objek</b>', 'Bayi itu <b>tidur</b>.']]) + tip('Selepas kata kerja, tanya "apa?" atau "siapa?". Ibu memasak <b>apa</b>? Nasi → ada objek → transitif.') : ''}
    ${t <= 2 ? h4('Kata kerja dan tempatnya') + table(['Tempat', 'Perbuatan'], [['dapur', 'memasak, membasuh pinggan'], ['padang', 'berlari, menendang bola'], ['perpustakaan', 'membaca, meminjam buku'], ['kolam renang', 'berenang']]) + ingat('Uji dengan perkataan "sedang": <b>sedang</b> makan ✅, <b>sedang</b> meja ❌. Maka "makan" ialah kata kerja.') : ''}
    ${t >= 3 ? cuba([['Transitif atau tak transitif? "Ayah membaca surat khabar."', 'transitif (objek: surat khabar)'], ['Transitif atau tak transitif? "Burung itu terbang."', 'tak transitif']]) : cuba([['Cari kata kerja: "Kakak menyapu lantai."', 'menyapu'], ['Apakah yang kita lakukan dengan pensel?', 'menulis atau melukis']])}`;
  N.aktif = (t) => `
    ${p('Satu peristiwa boleh diceritakan dengan <b>ayat aktif</b> (mengutamakan pelaku) atau <b>ayat pasif</b> (mengutamakan benda yang dikenai perbuatan).')}
    ${table(['', 'Ayat aktif', 'Ayat pasif'], [['Bermula dengan', 'pelaku', 'objek'], ['Kata kerja', 'awalan <b>meN-</b>', 'awalan <b>di-</b> (pelaku orang ketiga)'], ['Contoh', '<b>Ibu</b> memasak nasi.', '<b>Nasi</b> dimasak oleh ibu.']])}
    ${contoh('Tukarkan kepada ayat pasif: "Kakak membasuh baju."', ['Kenal pasti: pelaku = kakak, kata kerja = membasuh, objek = baju', 'Objek ke hadapan: <b>Baju …</b>', 'meN- → di-: membasuh → <b>dibasuh</b>', '<b>Baju dibasuh oleh kakak.</b>'])}
    ${h4('Hati-hati dengan "saya", "kami", "kita", "awak" dan "kamu"!')}
    ${p('Jika pelaku ialah ganti nama diri <b>pertama</b> atau <b>kedua</b>, jangan gunakan "di-" dan "oleh". Susunannya: <b>objek + ganti nama + kata dasar</b>.')}
    ${salah([['Buku itu dibaca oleh saya.', 'Buku itu <b>saya baca</b>.'], ['Surat itu telah dihantar oleh kami.', 'Surat itu telah <b>kami hantar</b>.']])}
    ${h4('Transitif dan tak transitif')}
    ${table(['Jenis', 'Contoh'], [['<b>Transitif</b> (ada objek)', X('tr', 'Nelayan <b>menangkap</b> <u>ikan</u>.')], ['<b>Tak transitif</b> (tiada objek)', X('ttr', 'Kapal itu <b>belayar</b> ke Labuan.')]])}
    ${ingat('Hanya ayat dengan kata kerja <b>transitif</b> boleh ditukar kepada ayat pasif, kerana ia mempunyai objek.')}
    ${kbat('Mengapakah ayat "Adik tidur" tidak boleh menjadi ayat pasif?', ['"Tidur" ialah kata kerja tak transitif.', 'Tiada objek yang boleh dipindahkan ke hadapan ayat.'])}
    ${cuba([['Pasifkan: "Polis menangkap pencuri itu."', 'Pencuri itu ditangkap oleh polis.'], ['Pasifkan: "Saya membeli buku itu."', 'Buku itu saya beli.'], ...(t >= 5 ? [['Aktifkan: "Sampah dikutip oleh murid-murid."', 'Murid-murid mengutip sampah.']] : [])])}`;

  // ================= KATA ADJEKTIF =================
  N.adjektif = (t) => {
    const ks = t <= 3 ? ['warna', 'ukuran', 'bentuk', 'perasaan', 'pancaindera', 'jarak'] : ['perasaan', 'pancaindera', 'waktu', 'cara', 'jarak', 'bentuk'];
    return `
    ${p('<b>Kata adjektif</b> menerangkan <b>sifat atau keadaan</b> orang, haiwan, benda atau tempat.')}
    ${t >= 2 ? table(['Jenis', 'Contoh'], ks.map((k) => [`<b>${k}</b>`, B.JENIS_ADJ[k].join(', ')])) : table(['Ayat', 'Kata adjektif'], [[X('a1', 'Epal itu <b>merah</b>.'), 'warna'], [X('a2', 'Gajah itu <b>besar</b>.'), 'ukuran'], [X('a3', 'Adik berasa <b>gembira</b>.'), 'perasaan'], [X('a4', 'Gula rasanya <b>manis</b>.'), 'rasa']])}
    ${h4('Lawan kata')}
    ${table(['Perkataan', 'Lawannya', 'Perkataan', 'Lawannya'], (() => { const l = (t === 1 ? amb('lawan', B.LAWAN.filter((x) => x[2] <= 1), 12) : amb('lawan', B.LAWAN.filter((x) => x[2] <= t).slice(-32), 16)), r = []; for (let i = 0; i + 1 < l.length; i += 2) r.push([l[i][0], `<b>${l[i][1]}</b>`, l[i + 1][0], `<b>${l[i + 1][1]}</b>`]); return r; })())}
    ${t >= 2 ? h4('Kata seerti (maksud sama atau hampir sama)') + table(['Perkataan', 'Seerti'], amb('serti', B.SERTI.filter((x) => x[2] <= t), 9).map((x) => [x[0], `<b>${x[1]}</b>`])) : ''}
    ${t >= 2 ? h4('Membandingkan') + table(['Darjah', 'Contoh'], [['sama', X('bs', 'Ali <b>setinggi</b> Abu.')], ['lebih', X('bl', 'Ali <b>lebih tinggi daripada</b> Abu.')], ['paling', X('bp', 'Ali <b>paling tinggi</b> dalam kelas. / Ali murid <b>tertinggi</b>.')]]) + salah([['Rumah itu paling besar sekali.', 'Rumah itu <b>paling besar</b>. / Rumah itu <b>besar sekali</b>.'], ['Ali lebih tinggi dari Abu.', 'Ali lebih tinggi <b>daripada</b> Abu.']]) : tip('Uji dengan perkataan "sangat": <b>sangat</b> cantik ✅, <b>sangat</b> kerusi ❌. Maka "cantik" ialah kata adjektif.')}
    ${contoh('Cari kata adjektif: "Baju baharu Siti cantik."', ['Bagaimanakah baju itu? <b>baharu</b> dan <b>cantik</b>', 'Kedua-duanya menerangkan sifat baju.'])}
    ${cuba(t <= 2 ? [['Lawan "panjang"', 'pendek'], ['Lawan "rajin"', 'malas'], ['Cari kata adjektif: "Cili itu pedas."', 'pedas']] : [['Lawan "pemurah"', 'kedekut'], ['Bina ayat dengan kata adjektif "tenang"', 'contoh: Air tasik itu sangat tenang.']])}`;
  };

  // ================= KATA TUGAS =================
  const jHubung = (t) => h4('Kata hubung') + table(['Kata hubung', 'Kegunaan', 'Contoh'], [['<b>dan</b>', 'menambah', X('dan', 'Saya suka epal <b>dan</b> oren.')], ['<b>atau</b>', 'memilih', X('atau', 'Awak mahu teh <b>atau</b> susu?')], ['<b>tetapi</b>', 'berlawanan', X('tetapi', 'Dia kecil <b>tetapi</b> kuat.')], ['<b>kerana</b>', 'sebab', X('kerana', 'Dia tidak hadir <b>kerana</b> demam.')], ...(t >= 2 ? [['<b>supaya / agar</b>', 'tujuan', 'Rajinlah belajar <b>supaya</b> berjaya.'], ['<b>sambil</b>', 'dua perbuatan serentak', 'Ayah minum <b>sambil</b> membaca.']] : []), ...(t >= 3 ? [['<b>walaupun / meskipun</b>', 'berlawanan dengan jangkaan', 'Dia pergi <b>walaupun</b> hujan.'], ['<b>jika / kalau</b>', 'syarat', '<b>Jika</b> hujan, kita tunggu di sini.'], ['<b>manakala</b>', 'membandingkan dua perkara', 'Kakak memasak <b>manakala</b> abang menyapu.']] : [])]);
  const jSendi = (t) => h4('Kata sendi nama') + table(['Kata sendi', 'Digunakan bagi', 'Contoh'], [['<b>di</b>', 'tempat', X('di', '<b>di</b> kantin')], ['<b>ke</b>', 'tempat atau arah yang dituju', X('ke', '<b>ke</b> sekolah')], ['<b>dari</b>', 'tempat, arah atau waktu bermula', X('dari', '<b>dari</b> Ipoh, <b>dari</b> pagi')], ...(t >= 2 ? [['<b>daripada</b>', 'manusia, asal bahan, perbandingan', 'surat <b>daripada</b> nenek, dibuat <b>daripada</b> kayu'], ['<b>kepada</b>', 'manusia yang menerima', 'hadiah <b>kepada</b> guru'], ['<b>pada</b>', 'waktu', '<b>pada</b> hari Isnin'], ['<b>untuk</b>', 'kegunaan', 'buku <b>untuk</b> adik']] : [['<b>dengan</b>', 'bersama atau alat', 'bermain <b>dengan</b> kawan']]), ...(t >= 4 ? [['<b>oleh</b>', 'pelaku dalam ayat pasif', 'ditulis <b>oleh</b> Ali'], ['<b>terhadap / tentang</b>', 'sasaran atau perkara', 'sayang <b>terhadap</b> ibu bapa, cerita <b>tentang</b> haiwan']] : [])]);
  const jTanya = h4('Kata tanya') + table(['Kata tanya', 'Bertanya tentang'], [['<b>apa / apakah</b>', 'benda atau perkara'], ['<b>siapa / siapakah</b>', 'orang'], ['<b>di mana / di manakah</b>', 'tempat'], ['<b>bila / bilakah</b>', 'masa'], ['<b>berapa / berapakah</b>', 'bilangan atau harga'], ['<b>mengapa / mengapakah</b>', 'sebab'], ['<b>bagaimana / bagaimanakah</b>', 'cara atau keadaan']]);
  const jSeru = h4('Kata seru') + table(['Kata seru', 'Perasaan'], [['<b>Wah! Amboi!</b>', 'kagum atau hairan'], ['<b>Aduh!</b>', 'sakit'], ['<b>Eh!</b>', 'terkejut atau hairan'], ['<b>Oh!</b>', 'baru mengetahui sesuatu, atau sedih'], ['<b>Cis!</b>', 'marah'], ['<b>Syabas!</b>', 'memuji kejayaan']]);
  const jNafi = h4('Kata nafi: "bukan" atau "tidak"?') + table(['Kata nafi', 'Diikuti oleh', 'Contoh'], [['<b>bukan</b>', 'kata nama atau kata sendi nama', X('bukan', 'Dia <b>bukan</b> doktor. Surat ini <b>bukan</b> daripada Ali.')], ['<b>tidak</b>', 'kata kerja atau kata adjektif', X('tidak', 'Dia <b>tidak</b> datang. Air itu <b>tidak</b> panas.')]]);
  const jBantu = h4('Kata bantu') + table(['Jenis', 'Kata bantu', 'Contoh'], [['waktu lepas', '<b>telah, sudah, pernah</b>', 'Bas itu <b>telah</b> bertolak.'], ['waktu kini', '<b>sedang, masih</b>', 'Ibu <b>sedang</b> memasak.'], ['waktu akan datang', '<b>akan, belum</b>', 'Kami <b>akan</b> pulang esok.'], ['ragam (kemahuan, kemampuan)', '<b>hendak, mahu, boleh, dapat, harus, mesti</b>', 'Awak <b>mesti</b> berhati-hati.']]);
  const jPenguat = h4('Kata penguat') + table(['Kedudukan', 'Kata penguat', 'Contoh'], [['di hadapan', '<b>terlalu, paling, agak</b>', '<b>terlalu</b> panas'], ['di belakang', '<b>sekali, benar, nian</b>', 'cantik <b>sekali</b>'], ['bebas (depan atau belakang)', '<b>amat, sangat, sungguh</b>', '<b>sangat</b> indah / indah <b>sangat</b>']]);
  const jPemeri = h4('Kata pemeri: "ialah" atau "adalah"?') + table(['Kata pemeri', 'Diikuti oleh', 'Contoh'], [['<b>ialah</b>', 'frasa nama', X('ialah', 'Kuala Lumpur <b>ialah</b> <u>ibu negara Malaysia</u>.')], ['<b>adalah</b>', 'frasa adjektif atau frasa sendi nama', X('adalah', 'Jawapannya <b>adalah</b> <u>benar</u>. Hadiah ini <b>adalah</b> <u>untuk ibu</u>.')]]);
  const jArah = h4('Kata arah') + p('Kata arah diletakkan selepas kata sendi "di", "ke" atau "dari": di <b>atas</b> meja, di <b>bawah</b> katil, ke <b>dalam</b> kotak, di <b>sebelah</b> rumah, di <b>antara</b> dua pokok.');
  const jPerintah = h4('Kata perintah') + table(['Kata', 'Kegunaan', 'Contoh'], [['<b>tolong</b>', 'meminta bantuan', '<b>Tolong</b> tutup pintu.'], ['<b>sila / jemput</b>', 'mempersilakan', '<b>Sila</b> duduk. <b>Jemput</b> makan.'], ['<b>jangan</b>', 'melarang', '<b>Jangan</b> bising.']]);
  N.tugas = (t) => `
    ${p('<b>Kata tugas</b> ialah perkataan kecil yang <b>menghubungkan</b> dan <b>melengkapkan</b> ayat. Walaupun kecil, tugasnya besar!')}
    ${jHubung(t)}${jSendi(t)}${t <= 4 ? jTanya : ''}${t <= 3 ? jSeru + jArah + jPerintah : ''}${t >= 3 ? jNafi : ''}${t === 3 ? jBantu + jPenguat + jPemeri : ''}
    ${t <= 1 ? salah([['Saya pergi di sekolah.', 'Saya pergi <b>ke</b> sekolah.'], ['Buku itu ke atas meja.', 'Buku itu <b>di</b> atas meja.']]) : salah([['Saya menerima surat dari nenek.', 'Saya menerima surat <b>daripada</b> nenek.'], ['Dia memberi bunga ke ibu.', 'Dia memberi bunga <b>kepada</b> ibu.'], ...(t >= 3 ? [['Dia bukan pandai menyanyi.', 'Dia <b>tidak</b> pandai menyanyi.']] : [])])}
    ${contoh('Lengkapkan: "Ibu membeli ikan ___ sayur."', ['Ikan dan sayur ialah dua benda yang dibeli bersama-sama.', 'Gunakan kata hubung yang menambah: <b>dan</b>.'])}
    ${cuba(t <= 2 ? [['___ nama awak?', 'Siapakah'], ['Ayah pulang ___ pejabat ___ rumah.', 'dari, ke'], ['"___! Kaki saya sakit."', 'Aduh']] : [['Kasut itu dibuat ___ kulit.', 'daripada'], ['Dia tetap berlari ___ kakinya sakit.', 'walaupun / meskipun'], ['Ini ___ beg saya. Beg saya berwarna merah.', 'bukan']])}`;
  N.tugas2 = (t) => `
    ${p('Kata-kata ini hadir di hadapan kata kerja, kata adjektif atau predikat untuk membawa makna yang lebih tepat.')}
    ${jPemeri}${jPenguat}${jBantu}${jNafi}
    ${ingat('Cara cepat: selepas <b>ialah</b> mesti ada <b>nama</b>. Selepas <b>adalah</b> ada <b>sifat</b> atau <b>kata sendi</b> (untuk, daripada, bagi …).')}
    ${salah([['Bapa saya adalah seorang guru.', 'Bapa saya <b>ialah</b> seorang guru.'], ['Bunga itu paling cantik sekali.', 'Bunga itu <b>paling cantik</b>. / Bunga itu <b>cantik sekali</b>.'], ['Dia ialah sangat rajin.', 'Dia <b>sangat rajin</b>. (Tidak perlu kata pemeri.)']])}
    ${contoh('Sumbangan itu ___ untuk mangsa banjir.', ['Perkataan selepas tempat kosong ialah "untuk", iaitu kata sendi nama.', 'Maka gunakan <b>adalah</b>.'])}
    ${cuba([['Harimau ___ haiwan pemangsa.', 'ialah'], ['Air laut itu ___ tenang, jadi kami selamat berenang.', 'sangat / amat'], ['Mereka ___ tiba. Kita tunggu sebentar lagi.', 'belum']])}`;
  N.wacana = () => `
    ${p('<b>Penanda wacana</b> menghubungkan satu ayat atau perenggan dengan yang lain supaya karangan mengalir dengan lancar.')}
    ${table(['Kegunaan', 'Penanda wacana'], [['memulakan isi', 'Pertama sekali, … / Pada mulanya, …'], ['menambah isi', 'Selain itu, … / Di samping itu, … / Malah, …'], ['menunjukkan pertentangan', 'Walau bagaimanapun, … / Namun demikian, … / Sebaliknya, …'], ['menunjukkan akibat', 'Oleh sebab itu, … / Oleh itu, … / Akibatnya, …'], ['memberi contoh', 'Contohnya, … / Sebagai contoh, …'], ['menutup karangan', 'Kesimpulannya, … / Akhir sekali, …']])}
    ${ingat('Letakkan tanda <b>koma</b> selepas penanda wacana di awal ayat: "Selain itu<b>,</b> kita perlu bersenam."')}
    ${contoh('Hujan turun dengan lebat. ___, perlawanan itu ditangguhkan.', ['Perlawanan ditangguhkan ialah <b>akibat</b> hujan.', 'Gunakan <b>Oleh sebab itu</b> atau <b>Oleh itu</b>.'])}`;

  // ================= PEMBENTUKAN KATA =================
  const jMen = h4('Awalan meN-') + p('Bentuk "meN-" berubah mengikut <b>huruf pertama</b> kata dasar.') + table(['Bentuk', 'Huruf pertama', 'Contoh'], [['<b>me-</b>', 'l, m, n, ng, ny, r, w, y', 'lukis → <b>melukis</b>'], ['<b>mem-</b>', 'b, f, v; p (p gugur)', 'baca → <b>membaca</b>; pukul → <b>memukul</b>'], ['<b>men-</b>', 'c, d, j, sy, z; t (t gugur)', 'cari → <b>mencari</b>; tulis → <b>menulis</b>'], ['<b>meng-</b>', 'vokal, g, h, kh; k (k gugur)', 'ambil → <b>mengambil</b>; kira → <b>mengira</b>'], ['<b>meny-</b>', 's (s gugur)', 'sapu → <b>menyapu</b>'], ['<b>menge-</b>', 'kata dasar satu suku kata', 'cat → <b>mengecat</b>']]);
  N.imbuhan = (t) => `
    ${p('<b>Imbuhan</b> ditambah pada <b>kata dasar</b> untuk membentuk perkataan baharu.')}
    ${table(['Jenis', 'Kedudukan', 'Contoh'], [['<b>Awalan</b>', 'di hadapan', '<b>ber</b>main, <b>me</b>masak, <b>di</b>baca, <b>ter</b>jatuh, <b>pe</b>nari'], ['<b>Akhiran</b>', 'di belakang', 'makan<b>an</b>, ambil<b>kan</b>, duduk<b>i</b>'], ...(t >= 3 ? [['<b>Apitan</b>', 'di hadapan dan di belakang', '<b>ke</b>bersih<b>an</b>, <b>per</b>main<b>an</b>, <b>men</b>cuci<b>kan</b>']] : []), ...(t >= 5 ? [['<b>Sisipan</b>', 'di tengah', 'g<b>em</b>uruh, t<b>el</b>unjuk, s<b>er</b>uling']] : [])])}
    ${jMen}
    ${h4('Makna imbuhan')}
    ${table(['Imbuhan', 'Makna', 'Contoh'], [['<b>ber-</b>', 'mempunyai, memakai atau melakukan', 'berbaju, bersaudara, berlari'], ['<b>ter-</b>', 'tidak sengaja, atau paling', 'terjatuh, tertinggi'], ['<b>peN-</b>', 'orang atau alat', 'penyanyi, penyapu'], ['<b>-an</b>', 'benda atau hasil', 'minuman, tulisan'], ...(t >= 3 ? [['<b>ke-…-an</b>', 'keadaan atau tempat', 'kebersihan, kerajaan'], ['<b>peN-…-an / per-…-an</b>', 'proses, perbuatan atau hasil', 'pembersihan, persahabatan']] : []), ...(t >= 4 ? [['<b>-i</b>', 'diikuti tempat atau orang yang dikenai', 'menduduki <u>kerusi</u>, menemani <u>adik</u>'], ['<b>-kan</b>', 'menjadikan sesuatu', 'mendudukkan <u>adik</u>, membesarkan <u>rumah</u>']] : [])])}
    ${t >= 5 ? h4('Sisipan yang perlu diingat') + table(['Kata dasar', 'Sisipan', 'Hasil'], B.SISIP.map((x) => [x[0], x[1], `<b>${x[2]}</b>`])) : ''}
    ${salah([['Ibu di panggil guru.', 'Ibu <b>dipanggil</b> guru.'], ['Kakak mensapu lantai.', 'Kakak <b>menyapu</b> lantai.'], ['Ayah mencat dinding.', 'Ayah <b>mengecat</b> dinding.']])}
    ${contoh('Lengkapkan dengan imbuhan yang sesuai: "Adik suka (minum) sejuk."', ['Adik suka sejenis benda, maka kita perlukan <b>kata nama</b>.', 'minum + -an = <b>minuman</b>'])}
    ${cuba([['meN- + tari', 'menari'], ['meN- + potong', 'memotong'], ['peN- + sapu', 'penyapu'], ...(t >= 5 ? [['Kata dasar "gerigi"', 'gigi (sisipan -er-)']] : [])])}`;
  N.ganda = (t) => `
    ${h4('Kata ganda')}
    ${p('<b>Kata ganda</b> terbentuk apabila kata dasar <b>diulang</b> dan ditulis dengan <b>tanda sempang (-)</b> atau diulang sebahagiannya.')}
    ${table(['Jenis', 'Cara', 'Contoh'], [['<b>Penuh</b>', 'seluruh kata diulang', amb('gp', B.GANDA.penuh, 5).join(', ')], ...(t >= 3 ? [['<b>Separa</b>', 'suku kata pertama diulang', amb('gs', B.GANDA.separa, 5).join(', ')], ['<b>Berentak</b>', 'diulang dengan perubahan bunyi', amb('gb', B.GANDA.berentak, 6).join(', ')]] : [])])}
    ${salah([['Banyak buku-buku di atas meja.', '<b>Banyak buku</b> di atas meja. / <b>Buku-buku</b> itu di atas meja.'], ['kawan2 saya', '<b>kawan-kawan</b> saya']])}
    ${h4('Kata majmuk')}
    ${p('<b>Kata majmuk</b> ialah gabungan <b>dua perkataan</b> atau lebih yang membawa <b>satu maksud</b>.')}
    ${table(['Jenis', 'Cara eja', 'Contoh'], [[t >= 3 ? '<b>Bebas</b>' : '<b>Biasa</b>', 'terpisah', amb('mb', B.MAJMUK.bebas, 6).join(', ')], ...(t >= 3 ? [['<b>Mantap</b>', 'rapat', amb('mm', B.MAJMUK.mantap, 7).join(', ')]] : []), ...(t >= 5 ? [['<b>Kiasan</b>', 'terpisah; maksud kiasan', amb('mk', B.MAJMUK.kiasan, 6).join(', ')]] : [])])}
    ${t >= 3 ? tip('Apabila kata majmuk bebas menerima <b>apitan</b>, ejaannya menjadi rapat: ambil alih → <b>pengambilalihan</b>. Untuk menggandakannya, ulang perkataan pertama: <b>guru-guru</b> besar.') : tip('Uji: "guru besar" bukan guru yang badannya besar, tetapi <b>ketua sekolah</b>. Itulah kata majmuk!')}
    ${contoh('Lengkapkan: "gotong-___"', ['Ini ialah pasangan tetap yang bermaksud bekerjasama.', 'Jawapan: <b>gotong-royong</b>'])}
    ${cuba(t <= 2 ? [['Kata majmuk bagi "ketua sekolah rendah"', 'guru besar'], ['Tulis kata ganda bagi "banyak rumah"', 'rumah-rumah']] : [['Jenis kata ganda "kuih-muih"', 'berentak'], ['Jenis kata ganda "lelaki"', 'separa'], ['Betulkan ejaan "tanggung jawab"', 'tanggungjawab']])}`;

  // ================= AYAT =================
  N.ayat = (t) => `
    ${p('<b>Ayat</b> ialah susunan perkataan yang membawa <b>maksud yang lengkap</b>. Ayat bermula dengan <b>huruf besar</b> dan berakhir dengan <b>tanda baca</b>.')}
    ${h4('Empat jenis ayat')}
    ${table(['Jenis', 'Tujuan', 'Tanda baca', 'Contoh'], [['<b>Ayat penyata</b>', 'menyatakan sesuatu', '.', amb('jpenyata', B.JENIS_AYAT.penyata)[0]], ['<b>Ayat tanya</b>', 'bertanya', '?', amb('jtanya', B.JENIS_AYAT.tanya)[0]], ['<b>Ayat perintah</b>', 'menyuruh, meminta, melarang', '. atau !', amb('jperintah', B.JENIS_AYAT.perintah)[0]], ['<b>Ayat seruan</b>', 'melahirkan perasaan', '!', amb('jseruan', B.JENIS_AYAT.seruan)[0]]])}
    ${h4('Subjek dan predikat')}
    ${table(['Subjek (siapa atau apa)', 'Predikat (cerita tentang subjek)'], amb('sp', B.SP, 4))}
    ${t <= 3 ? contoh('Susun: "bola – bermain – Ali – padang – di"', ['Siapa? <b>Ali</b>', 'Buat apa? <b>bermain bola</b>', 'Di mana? <b>di padang</b>', '<b>Ali bermain bola di padang.</b>']) : ''}
    ${t >= 2 ? h4('Ayat tunggal dan ayat majmuk') + table(['Jenis', 'Ciri', 'Contoh'], [['<b>Tunggal</b>', 'satu subjek dan satu predikat', 'Ali membaca buku.'], ['<b>Majmuk</b>', 'dua ayat atau lebih yang digabungkan', 'Ali membaca buku <b>dan</b> Abu melukis.']]) : ''}
    ${t >= 5 ? h4('Jenis ayat majmuk') + table(['Jenis', 'Cara', 'Contoh'], [['<b>Gabungan</b>', 'ayat setara disambung dengan dan, atau, tetapi', 'Dia kaya <b>tetapi</b> dia tidak sombong.'], ['<b>Pancangan</b>', 'satu ayat dimasukkan ke dalam ayat lain (yang, bahawa, kerana, supaya)', 'Budak <b>yang</b> jatuh itu menangis.']]) : ''}
    ${t >= 4 ? h4('Ayat songsang') + p('Ayat biasa bermula dengan subjek. Dalam <b>ayat songsang</b>, predikat didahulukan untuk memberi penekanan.') + table(['Susunan biasa', 'Susunan songsang'], amb('ss', B.SONGSANG, 4)) : ''}
    ${salah([['ali suka makan durian', '<b>A</b>li suka makan durian<b>.</b>'], ['Di manakah awak tinggal.', 'Di manakah awak tinggal<b>?</b>']])}
    ${t <= 1 ? h4('Kata sapaan dan ucapan sopan') + table(['Situasi', 'Ucapan'], [['menerima hadiah atau bantuan', 'Terima kasih.'], ['membuat salah', 'Maaf, saya tidak sengaja.'], ['bertemu guru pada waktu pagi', 'Selamat pagi, cikgu.'], ['lalu di hadapan orang tua', 'Tumpang lalu.']]) : ''}
    ${cuba(t <= 3 ? [['Letakkan tanda baca: "Siapakah nama awak"', 'Siapakah nama awak?'], ['Subjek dalam "Kucing itu tidur."', 'Kucing itu']] : [['Jadikan ayat songsang: "Pemandangan itu sungguh indah."', 'Sungguh indah pemandangan itu.'], ['Cantumkan: "Dia letih. Dia terus bekerja."', 'Dia letih tetapi terus bekerja. / Dia terus bekerja walaupun letih.']])}`;

  // ================= PERIBAHASA =================
  N.peri = (t) => {
    const l = B.PERI.filter((x) => x.y <= t && x.y >= (t === 6 ? 5 : t === 2 ? 2 : t - 1));
    return `
    ${p('<b>Peribahasa</b> ialah ungkapan indah yang membawa <b>maksud tersirat</b>. Orang dahulu menggunakannya untuk memberi nasihat.')}
    ${table(['Jenis', 'Ciri', 'Contoh'], [['<b>Simpulan bahasa</b>', 'dua atau tiga perkataan, maksud kiasan', X('sb', 'ringan tulang')], ...(t >= 3 ? [['<b>Perumpamaan</b>', 'bermula dengan seperti, bagai, bak, umpama', X('pm', 'bagai aur dengan tebing')]] : []), ...(t >= 5 ? [['<b>Pepatah dan bidalan</b>', 'nasihat atau pengajaran hidup', X('pp', 'melentur buluh biarlah dari rebungnya')]] : [])])}
    ${h4('Peribahasa Tahun ' + t)}
    ${table(['Peribahasa', 'Maksud'], l.map((x) => [`<b>${x.p}</b>`, x.m]))}
    ${contoh('"Aiman selalu menolong ibunya tanpa disuruh." Apakah peribahasa yang sesuai?', ['Aiman suka bekerja dan rajin.', 'Peribahasa: <b>ringan tulang</b>'])}
    ${ingat('Jangan ambil maksud setiap perkataan. "Kaki ayam" tidak semestinya kaki seekor ayam; ia juga bermaksud <b>tidak memakai kasut</b>.')}
    ${tip('Satu hari, satu peribahasa! Tulis peribahasa, maksudnya dan satu ayat tentang diri kamu.')}
    ${cuba([], 3)}`;
  };

  // ================= PEMAHAMAN, PENULISAN, KBAT =================
  N.faham = (t) => `
    ${p('Membaca bukan sekadar menyebut perkataan. Kita perlu <b>faham</b> maksudnya.')}
    ${h4('Langkah menjawab soalan pemahaman')}
    <ol class="steps"><li>Baca <b>soalan</b> dahulu supaya tahu apa yang dicari.</li><li>Baca petikan dengan teliti, sekurang-kurangnya <b>dua kali</b>.</li><li>Garis <b>kata kunci</b>: siapa, apa, bila, di mana, mengapa, bagaimana.</li><li>Cari ayat dalam petikan yang menjawab soalan.</li><li>Semak semula jawapan.</li></ol>
    ${table(['Soalan', 'Cari …'], [['Siapakah …?', 'nama orang'], ['Di manakah …?', 'nama tempat'], ['Bilakah …?', 'waktu, hari atau tarikh'], ['Mengapakah …?', 'sebab (perkataan "kerana")'], ...(t >= 3 ? [['Apakah maksud …?', 'petunjuk pada ayat sebelum dan selepasnya'], ['Pada pendapat kamu, …?', 'fikiran sendiri yang disokong oleh petikan']] : [])])}
    ${(() => { const [T, q] = amb('petikan', B.FAHAM[t].flatMap((T) => T.q.filter((q) => !q[4] && !/berikut/.test(q[0])).map((q) => [T, q])))[0]; return contoh(`<div class="petikan"><b>${T.t}</b><p>${T.p}</p></div>${q[0]}`, [q[3], `Jawapan: <b>${q[1]}</b>`], true); })()}
    ${t >= 4 ? box('ingat', '📌 Tersurat dan tersirat', p('Maklumat <b>tersurat</b> ditulis terus dalam petikan. Maklumat <b>tersirat</b> perlu kita fikirkan daripada petunjuk yang diberi.')) : tip('Tutup buku dan ceritakan semula petikan itu kepada ibu, bapa atau kawan. Jika boleh bercerita, kamu sudah faham!')}
    ${cuba([], 3)}`;
  N.tulis = (t) => `
    ${p('Karangan yang baik mempunyai <b>pendahuluan</b>, <b>isi</b> dan <b>penutup</b>, serta ayat yang gramatis.')}
    ${h4('Rangka karangan')}
    ${table(['Bahagian', 'Kandungan', 'Contoh permulaan'], [['<b>Pendahuluan</b>', 'memperkenalkan tajuk', X('t1', 'Pada cuti sekolah yang lalu, …')], ['<b>Isi 1, 2, 3</b>', 'satu perenggan bagi satu isi utama + huraian + contoh', 'Selain itu, …'], ['<b>Penutup</b>', 'rumusan, harapan atau pengajaran', X('t3', 'Kesimpulannya, …')]])}
    ${h4('Format penting')}
    ${table(['Jenis', 'Jangan lupa'], [['<b>Surat tidak rasmi</b>', 'alamat, tarikh, sapaan ("Ke hadapan …"), isi, penutup, nama'], ['<b>Surat rasmi</b>', 'alamat pengirim dan penerima, tarikh, "Tuan/Puan,", tajuk, isi bernombor, "Sekian, terima kasih.", tandatangan'], ['<b>Laporan</b>', 'apa, siapa, bila, di mana, bagaimana'], ['<b>Dialog</b>', 'nama penutur, tanda titik bertindih (:)'], ...(t >= 5 ? [['<b>Ulasan / pendapat</b>', 'pandangan + sebab + contoh']] : [])])}
    ${t >= 5 ? h4('Penanda wacana') + table(['Kegunaan', 'Contoh'], [['menambah', 'Selain itu, Di samping itu'], ['bertentangan', 'Walau bagaimanapun, Sebaliknya'], ['akibat', 'Oleh sebab itu, Akibatnya'], ['merumus', 'Kesimpulannya']]) : ''}
    ${h4('Jadikan ayat lebih menarik')}
    ${table(['Ayat biasa', 'Ayat yang lebih menarik'], [['Kami pergi ke pantai.', 'Pada pagi yang nyaman, kami sekeluarga pergi ke pantai yang indah.'], ['Ali menolong ibu.', 'Ali yang ringan tulang menolong ibu mengemas rumah setiap petang.']])}
    ${tip('Selepas menulis, semak <b>5 perkara</b>: huruf besar, tanda baca, ejaan, imbuhan, dan penjodoh bilangan.')}
    ${cuba([], 3)}`;
  N.kbat = (t) => `
    ${p('<b>KBAT</b> ialah kemahiran berfikir aras tinggi. Soalan KBAT meminta kita <b>berfikir</b>, bukan sekadar mengingat.')}
    ${table(['Kemahiran', 'Apa yang kita buat', 'Contoh soalan'], [['<b>Mengaplikasi</b>', 'menggunakan peraturan dalam ayat baharu', 'Lengkapkan ayat dengan perkataan yang sesuai.'], ['<b>Menganalisis</b>', 'membandingkan dan mencari perbezaan', 'Ayat manakah yang salah? Mengapa?'], ['<b>Menilai</b>', 'membuat keputusan dan memberi sebab', 'Peribahasa manakah yang paling sesuai?'], ['<b>Mencipta</b>', 'menghasilkan sesuatu yang baharu', 'Bina ayat atau cerita sendiri.']])}
    ${kbat(t <= 2 ? 'Baju Ali kotor, tetapi baju Abu ___.' : 'Antara "Dia bukan malas" dengan "Dia tidak malas", yang manakah betul?', t <= 2 ? ['"Tetapi" menunjukkan perkara yang <b>berlawanan</b>.', 'Lawan "kotor" ialah <b>bersih</b>.'] : ['"Malas" ialah kata adjektif.', 'Kata adjektif dinafikan dengan "tidak".', 'Jawapan: <b>Dia tidak malas.</b>'])}
    ${h4('Strategi menjawab')}
    <ol class="steps"><li>Baca <b>semua</b> pilihan jawapan, jangan berhenti pada yang pertama.</li><li>Tolak pilihan yang jelas salah.</li><li>Cari <b>kata petunjuk</b> dalam ayat.</li><li>Tanya diri: "Mengapakah jawapan ini betul?"</li></ol>
    ${tip('Selepas menjawab, baca <b>skema jawapan</b>. Di situ ada sebab bagi setiap jawapan.')}
    ${cuba([], 3)}`;

  // ================= SENARAI UNIT =================
  const W = ['#d6336c', '#4c9aff', '#36b37e', '#ffab00', '#6554c0', '#00b8d9', '#e5484d', '#8bc34a', '#ff7a59', '#0f9d8a', '#a259ff', '#c2811c'];
  const TT = { suku: ['🔤', 'Bunyi & Suku Kata'], ejaan: ['✏️', 'Ejaan'], nama: ['🏷️', 'Kata Nama'], ganti: ['🙋', 'Kata Ganti Nama'], penjodoh: ['🔢', 'Penjodoh Bilangan'], kerja: ['🏃', 'Kata Kerja'], aktif: ['🔄', 'Ayat Aktif & Pasif'], adjektif: ['🎨', 'Kata Adjektif'], tugas: ['🔗', 'Kata Tugas'], tugas2: ['⚙️', 'Pemeri, Penguat, Bantu & Nafi'], imbuhan: ['🧱', 'Imbuhan'], ganda: ['👯', 'Kata Ganda & Majmuk'], ayat: ['💬', 'Ayat & Tanda Baca'], peri: ['🦚', 'Peribahasa'], faham: ['📖', 'Pemahaman'], tulis: ['📝', 'Penulisan & Wacana'], kbat: ['🧠', 'Cabaran KBAT'] };
  const isi = (t, topik, w) => ['isi', { t, topik }, w], ka = (t, topik, w = 1) => ['kbatAyat', { t, topik }, w];
  const nama = (t, w) => [['namaAmKhas', {}, 3 * w], ['namaKumpulan', {}, 1.5 * w], ['namaContoh', {}, 1.5 * w], ['hurufBesar', {}, 1.5 * w]];
  const GEN = {
    suku: () => [['sukuHilang', {}, 3], ['kiraSuku', {}, 2], ['eja', {}, 3], ['bunyi', { jenis: ['digraf'] }, 1.5], ['kbatSuku', {}, 1]],
    ejaan: (t) => [['ejaan', { t }, 3], ['bunyi', t >= 3 ? {} : {}, t <= 2 ? 4 : 1], ...(t <= 2 ? [['eja', {}, 2]] : [['di', {}, 2], ['sunting', { t }, 3]]), ...(t >= 3 ? [['kbatSunting', { t }, 1]] : [['kbatSuku', {}, 1]])],
    nama: (t) => [...nama(t, 1), ['tanda', { gol: 'nama' }, 1], ['kbatNama', {}, 1]],
    ganti: (t) => [isi(t, ['ganti'], 5), ['kbatAyat', { t, topik: ['ganti'] }, 1]],
    penjodoh: (t) => [['penjodoh', { t }, 5], ['penjodohBenda', { t }, 2], ['kbatPenjodoh', { t }, 1.5]],
    kerja: (t) => [isi(t, ['kerja'], 5), ['golongan', { gol: 'kerja' }, 1.5], ['tanda', {}, 1.5], ...(t >= 3 ? [['trans', {}, 3]] : []), ['kbatTeka', {}, 1]],
    aktif: (t) => [['pasif', {}, 4], ['trans', {}, 2], isi(t, ['kerja'], 2), ['kbatPasif', {}, 1.5]],
    adjektif: (t) => [isi(t, ['adjektif'], 4), ['lawan', { t }, 3], ...(t >= 2 ? [['seerti', { t }, 2], ['jenisAdj', { t }, 1.5]] : [['golongan', { gol: 'adjektif' }, 1]]), ['tanda', { gol: 'adjektif' }, 0.8], ['kbatBanding', { t }, 1.5]],
    tugas: (t) => { const k = ['hubung', 'sendi', ...(t <= 5 ? ['tanya', 'seru'] : []), ...(t <= 4 ? ['arah'] : []), ...(t <= 3 ? ['nafi'] : []), ...(t === 2 || t === 3 ? ['bantu', 'penguat'] : []), ...(t === 3 ? ['pemeri'] : [])]; return [isi(t, k, 6), ka(t, t <= 1 ? ['hubung', 'sendi', 'tanya'] : ['hubung', 'sendi', ...(t <= 3 ? ['nafi'] : [])], 1.5)]; },
    tugas2: (t) => [isi(t, ['pemeri', 'penguat', 'bantu', 'nafi'], 6), ka(t, ['pemeri', 'nafi', 'bantu', 'penguat'], 1.5)],
    imbuhan: (t) => [isi(t, ['imbuhan'], 5), ['men', { t }, 3], ...(t >= 3 ? [['di', {}, 1.5]] : []), ...(t >= 5 ? [['sisipan', {}, 2]] : []), ['kbatImbuhan', { t }, 1.5]],
    ganda: (t) => [...(t <= 2 ? [['gandaPenuh', {}, 1.5], ['majmukPasang', {}, 3], ['majmukEja', {}, 1], ['gandaLengkap', {}, 1]] : [['gandaJenis', { t }, 3], ['gandaLengkap', {}, 2], ['majmukEja', {}, 2], ['majmukJenis', { t }, 2], ['majmukPasang', {}, 1.5]]), ['kbatGanda', { t }, 1]],
    ayat: (t) => [['jenisAyat', {}, 3], ...(t <= 3 ? [['baca', {}, 2]] : []), ['tandaBaca', {}, 1.5], ...(t <= 4 ? [['susunAyat', { t }, 2]] : []), ...(t >= 2 ? [['subjek', {}, 2]] : []), ...(t >= 3 ? [['tunggal', {}, 1.5]] : []), ...(t >= 4 ? [['songsang', {}, 2]] : []), ...(t === 1 ? [isi(t, ['sopan'], 2)] : []), t >= 2 ? ['kbatCantum', { t }, 1.2] : ['kbatTeka', {}, 1]],
    peri: (t) => [['periMaksud', { t }, 3], ['periSebut', { t }, 3], ...(t >= 4 ? [['periLengkap', { t }, 2]] : []), ...(t >= 3 ? [['periJenis', { t }, 1]] : []), ['kbatPeri', { t }, 2]],
    faham: (t) => [['faham', { t }, 4], ['kbatFaham', { t }, 1.2]],
    tulis: (t) => [isi(t, t >= 5 ? ['tulis', 'wacana'] : ['tulis'], 5), ['sunting', { t }, 1.5], ['tandaBaca', {}, 1], ['kbatCantum', { t }, 1.5], ['kbatSunting', { t }, 1]],
    kbat: (t) => [...(t <= 1 ? [['kbatSuku', {}, 1], ['kbatTeka', {}, 2], ['kbatNama', {}, 1.5]] : [['kbatPeri', { t }, 2.5], ['kbatGanda', { t }, 1], ['kbatCantum', { t }, 1.5]]), ...(t === 2 ? [['kbatTeka', {}, 1], ['kbatNama', {}, 1]] : []), ['kbatBanding', { t }, 1.5], ['kbatPenjodoh', { t }, 1], ka(t, t === 1 ? ['hubung', 'sendi', 'ganti'] : t < 4 ? ['hubung', 'sendi', 'ganti', 'nafi'] : ['hubung', 'sendi', 'nafi', 'pemeri', 'bantu', 'imbuhan'], 2), ['kbatFaham', { t }, 1.5], ...(t >= 3 ? [['kbatSunting', { t }, 1.5]] : []), ...(t >= 4 ? [['kbatPasif', {}, 1]] : [])],
  };
  const SUSUN = {
    1: ['suku', 'nama', 'ganti', 'penjodoh', 'kerja', 'adjektif', 'tugas', 'ayat', 'faham', 'kbat'],
    2: ['ejaan', 'nama', 'ganti', 'penjodoh', 'kerja', 'adjektif', 'tugas', 'imbuhan', 'ganda', 'ayat', 'peri', 'faham', 'kbat'],
    3: ['ejaan', 'nama', 'ganti', 'penjodoh', 'kerja', 'adjektif', 'tugas', 'imbuhan', 'ganda', 'ayat', 'peri', 'faham', 'kbat'],
    4: ['ganti', 'penjodoh', 'aktif', 'adjektif', 'tugas', 'tugas2', 'imbuhan', 'ganda', 'ayat', 'ejaan', 'peri', 'faham', 'tulis', 'kbat'],
    5: ['ganti', 'penjodoh', 'aktif', 'adjektif', 'tugas', 'tugas2', 'imbuhan', 'ganda', 'ayat', 'ejaan', 'peri', 'faham', 'tulis', 'kbat'],
    6: ['ganti', 'penjodoh', 'aktif', 'adjektif', 'tugas', 'tugas2', 'imbuhan', 'ganda', 'ayat', 'ejaan', 'peri', 'faham', 'tulis', 'kbat'],
  };
  const C = {};
  for (let t = 1; t <= 6; t++) C[t] = { label: `Tahun ${t}`, units: SUSUN[t].map((id, i) => ({ id, icon: TT[id][0], title: id === 'ejaan' && t >= 3 ? 'Ejaan & Suntingan' : id === 'tulis' && t === 4 ? 'Penulisan' : id === 'ayat' && t === 1 ? 'Ayat & Ucapan Sopan' : TT[id][1], color: W[i % W.length], notes: () => { E.guna(`${t}-${id}`); return N[id](t); }, gens: GEN[id](t) })) };
  window.CURRICULUM = C;
})();
