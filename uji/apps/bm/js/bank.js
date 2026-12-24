/* Bank soalan BahasaMagik — ayat dan jawapan ditulis asli.
   ISI[topik]: satu baris = tahunMula-tahunAkhir|ayat dengan ___|jawapan|salah;salah;salah|sebab */
(function () {
  const parse = (txt) => txt.trim().split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('#')).map((l) => {
    const [yr, q, a, w, why] = l.split('|').map((x) => x.trim());
    const [y1, y2] = yr.split('-').map(Number);
    return { y1, y2: y2 || y1, q, a, w: w.split(';').map((x) => x.trim()), why };
  });

  const ISI = {
  // ---------------------------------------------------------------- KATA GANTI NAMA
  ganti: parse(`
    1-3|Nama kakak saya Farah. ___ pandai memasak.|Dia|Mereka;Kami;Kita|"Dia" menggantikan nama seorang, iaitu Farah.
    1-3|Ayah dan ibu pergi ke pasar. ___ membeli ikan.|Mereka|Saya;Dia;Awak|"Mereka" menggantikan dua orang atau lebih yang diceritakan.
    1-3|"Siapakah nama ___?" tanya Mei kepada murid baharu itu.|awak|saya;mereka;kami|"Awak" digunakan untuk orang yang dilawan bercakap.
    1-3|Saya dan adik suka berkebun. ___ menanam bunga raya.|Kami|Dia;Awak;Beliau|"Saya dan adik" digantikan dengan "kami".
    1-3|"Kawan-kawan, mari ___ bermain bersama-sama!" ajak Ravi.|kita|dia;mereka;beliau|"Kita" merangkumi orang yang bercakap dan orang yang diajak.
    1-4|Pensel yang saya pegang ___ berwarna merah.|ini|sana;mana;situ|"Ini" menunjukkan benda yang dekat.
    1-3|Adik lapar. ___ mahu makan nasi.|Dia|Mereka;Kita;Kami|"Dia" menggantikan nama seorang, iaitu adik.
    5-6|"___ dipersilakan masuk ke balairung," sembah bendahara kepada Sultan.|Tuanku|Beliau;Patik;Beta|"Tuanku" digunakan apabila bercakap dengan raja.
    5-6|Datuk Lee Chong Wei terkenal di seluruh dunia. Kejayaan ___ menjadi inspirasi.|beliau|baginda;beta;patik|"Beliau" digunakan bagi tokoh yang dihormati.
    5-6|"Sila isi nama penuh ___ dalam ruang yang disediakan." (arahan pada borang)|anda|beliau;baginda;beta|"Anda" digunakan untuk pembaca umum dalam borang dan pengumuman.
    5-6|Pasukan kami menang kerana ___ berlatih bersama-sama setiap hari.|kami|beta;baginda;beliau|"Pasukan kami" ialah kumpulan orang yang bercakap, maka gunakan "kami".
    5-6|Permaisuri melawat rumah anak yatim. ___ turut menyampaikan sumbangan.|Baginda|Beta;Patik;Mereka|"Baginda" digunakan bagi raja dan permaisuri yang diceritakan.
    5-6|Penulis itu telah menghasilkan banyak buku. ___ menerima anugerah negara.|Beliau|Baginda;Beta;Patik|"Beliau" digunakan bagi orang yang dihormati.
    1-3|Nama saya Aina. ___ murid Tahun 1.|Saya|Mereka;Dia;Kami|"Saya" digunakan apabila bercakap tentang diri sendiri (seorang).
    1-3|Itu Ali. ___ kawan saya.|Dia|Mereka;Kita;Kami|"Dia" menggantikan nama seorang yang diceritakan, iaitu Ali.
    1-4|Ravi, Mei dan Siti rajin belajar. ___ mendapat hadiah.|Mereka|Dia;Saya;Beliau|"Mereka" menggantikan nama lebih daripada seorang.
    1-3|"Mak, bolehkah ___ minum susu ini?" tanya Adam.|saya|beliau;baginda;beta|Adam bercakap tentang dirinya sendiri, maka gunakan "saya".
    2-5|"Ali, mari ___ pergi ke perpustakaan bersama-sama," ajak Abu.|kita|kami;mereka;beliau|"Kita" merangkumi orang yang bercakap dan orang yang diajak bercakap.
    2-5|"Cikgu, ___ sudah menyiapkan kerja rumah," kata Abu bagi pihak rakan-rakannya.|kami|kita;beliau;mereka|"Kami" tidak merangkumi orang yang dilawan bercakap (cikgu).
    2-6|Guru besar sedang berucap. ___ memakai baju kurung biru.|Beliau|Baginda;Mereka;Kami|"Beliau" digunakan untuk orang yang dihormati.
    3-6|Sultan berkenan merasmikan majlis itu. ___ tiba pada pukul 9.00 pagi.|Baginda|Beliau;Mereka;Beta|"Baginda" ialah ganti nama orang ketiga bagi raja.
    4-6|"___ berkenan menerima cadangan itu," titah Sultan.|Beta|Patik;Baginda;Hamba|Raja membahasakan dirinya "beta".
    4-6|"Ampun Tuanku, ___ memohon maaf," sembah menteri itu kepada raja.|patik|beta;baginda;beliau|Rakyat membahasakan diri "patik" apabila bercakap dengan raja.
    1-4|Buku yang dekat dengan saya ___ sangat menarik.|ini|itu;sana;mana|"Ini" menunjukkan benda yang dekat.
    1-4|Burung yang jauh di atas pokok ___ sedang berkicau.|itu|ini;sini;mana|"Itu" menunjukkan benda yang jauh.
    2-4|"Mari duduk di ___, di sebelah saya," kata nenek.|sini|sana;mana;itu|"Sini" menunjukkan tempat yang dekat dengan orang yang bercakap.
    2-4|"Lihat rumah di hujung jalan ___," tunjuk Pak Samad ke arah yang jauh.|sana|sini;ini;mana|"Sana" menunjukkan tempat yang jauh.
    3-6|"Awak semua duduk dahulu. Saya akan ambil buku ___," kata guru kepada murid-muridnya.|kamu|beta;patik;baginda|Guru boleh menggunakan "kamu" untuk murid-muridnya.
    3-6|Pengembara itu tidak mengenali ___ pun di bandar itu.|sesiapa|siapakah;mengapa;bagaimana|"Sesiapa" ialah ganti nama tak tentu bagi orang.
    4-6|Tunku Abdul Rahman ialah Perdana Menteri Malaysia yang pertama. Jasa ___ dikenang rakyat.|beliau|beta;baginda;patik|"Beliau" digunakan bagi tokoh yang dihormati; "baginda" khusus untuk raja dan nabi.
    4-6|Nabi Muhammad SAW diutus kepada seluruh manusia. ___ berakhlak mulia.|Baginda|Beta;Patik;Mereka|"Baginda" digunakan untuk raja dan nabi.
  `),

  // ---------------------------------------------------------------- KATA KERJA
  kerja: parse(`
    1-2|Adik ___ susu.|minum|baca;tidur;lari|Susu ialah minuman, maka perbuatannya "minum".
    1-2|Kakak ___ buku cerita.|membaca|memasak;minum;menyapu|Buku ialah bahan bacaan.
    1-2|Ibu ___ nasi di dapur.|memasak|membaca;menulis;menyanyi|Nasi dimasak di dapur.
    1-2|Ayah ___ kereta yang kotor.|membasuh|memakan;membaca;meminum|Kereta yang kotor perlu dibasuh.
    1-2|Bayi itu ___ kerana lapar.|menangis|memasak;menulis;memandu|Bayi menangis apabila lapar.
    1-3|Abang ___ bola ke arah gol.|menendang|menjahit;memasak;menyiram|Bola ditendang ke arah gol.
    1-3|Datuk ___ pokok bunga pada waktu pagi.|menyiram|membaca;menjahit;memandu|Pokok bunga perlu disiram dengan air.
    1-3|Murid-murid ___ lagu "Negaraku".|menyanyikan|memotong;membasuh;melukis|Lagu dinyanyikan.
    1-3|Ikan ___ di dalam kolam.|berenang|terbang;memanjat;menulis|Ikan bergerak di dalam air dengan berenang.
    1-3|Burung ___ di udara.|terbang|berenang;menulis;merangkak|Burung bergerak di udara dengan terbang.
    1-3|Nenek ___ baju yang koyak.|menjahit|menyiram;menendang;meminum|Baju yang koyak dibaiki dengan menjahit.
    1-3|Arnab itu ___ dengan pantas.|melompat|membaca;memasak;mengecat|Arnab bergerak dengan melompat.
    2-4|Pekebun itu ___ rumput dengan cangkul.|mencangkul|memancing;menganyam;membilang|Cangkul digunakan untuk mencangkul.
    2-4|Nelayan ___ jala ke laut.|menebarkan|menjahitkan;membacakan;menyapukan|Jala ditebarkan untuk menangkap ikan.
    2-5|Pak Abu ___ getah pada awal pagi.|menoreh|mengail;menuai;menganyam|Perbuatan mengambil susu getah ialah "menoreh".
    2-5|Petani ___ padi yang sudah masak.|menuai|menoreh;mengail;memerah|Padi yang masak dituai.
    2-5|Opah ___ tikar mengkuang.|menganyam|menuai;menoreh;memahat|Tikar mengkuang dibuat dengan cara menganyam.
    3-6|Polis ___ kejadian rompakan itu.|menyiasat|menyiram;menuai;menganyam|Tugas polis ialah menyiasat jenayah.
    3-6|Bomba berjaya ___ kebakaran itu.|memadamkan|menyalakan;memasakkan;menanamkan|Pasukan bomba memadamkan api.
    3-6|Hakim ___ hukuman kepada pesalah itu.|menjatuhkan|menuangkan;menyapukan;menanamkan|Pasangan kata yang betul ialah "menjatuhkan hukuman".
    3-6|Doktor ___ pesakit itu dengan teliti.|memeriksa|memahat;menuai;memancing|Doktor memeriksa pesakit.
    3-6|Jurutera itu ___ pelan bangunan baharu.|melakar|mengecap;menoreh;menuai|Pelan dilakar atau dilukis.
    4-6|Perdana Menteri ___ bangunan itu semalam.|merasmikan|meramaskan;meratapi;merantaikan|Bangunan baharu dirasmikan oleh orang kenamaan.
    4-6|Peserta itu ___ sajak dengan penuh perasaan.|mendeklamasikan|menanamkan;menoreh;menganyam|Sajak dideklamasikan.
    4-6|Tukang kayu itu ___ corak bunga pada pintu.|mengukir|mengail;menyemai;menuai|Corak pada kayu dibuat dengan mengukir.
  `),

  // ---------------------------------------------------------------- KATA ADJEKTIF (dalam ayat)
  adjektif: parse(`
    1-2|Gula itu ___.|manis|masin;pahit;tinggi|Rasa gula ialah manis.
    1-2|Garam rasanya ___.|masin|manis;pahit;merah|Rasa garam ialah masin.
    1-2|Ais krim itu ___.|sejuk|panas;tinggi;lurus|Ais krim terasa sejuk.
    1-2|Gajah ialah haiwan yang ___.|besar|kecil;nipis;halus|Gajah bertubuh besar.
    1-2|Semut ialah serangga yang ___.|kecil|besar;tinggi;luas|Semut bertubuh kecil.
    1-2|Leher zirafah sangat ___.|panjang|pendek;nipis;bulat|Zirafah berleher panjang.
    1-3|Bola itu berbentuk ___.|bulat|lurus;panjang;leper|Bola berbentuk bulat.
    1-3|Mei berasa ___ kerana mendapat hadiah.|gembira|sedih;marah;takut|Orang berasa gembira apabila mendapat hadiah.
    1-3|Adik ___ kerana kucingnya mati.|sedih|gembira;lapar;bangga|Kehilangan haiwan kesayangan membuat kita sedih.
    1-3|Lantai yang basah itu ___.|licin|harum;tajam;nyaring|Lantai basah menjadi licin.
    1-3|Bunga mawar itu berbau ___.|harum|busuk;hanyir;masin|Bunga mawar berbau harum.
    1-3|Pisau itu ___. Jangan main dengannya.|tajam|manis;harum;lembut|Mata pisau tajam dan berbahaya.
    2-4|Suara penyanyi itu sungguh ___.|merdu|kelat;harum;licin|"Merdu" menerangkan suara yang sedap didengar.
    2-4|Ubat batuk itu rasanya ___.|pahit|nyaring;rata;bengkok|"Pahit" ialah rasa.
    2-4|Ikan mentah itu berbau ___.|hanyir|merdu;wangi;masin|Bau ikan mentah ialah hanyir.
    2-5|Sampah yang dibiarkan lama akan berbau ___.|busuk|harum;wangi;merdu|Sampah lama berbau busuk.
    3-6|Wajah pahlawan itu kelihatan ___ dan gagah.|garang|nyaring;hanyir;kelat|"Garang" menerangkan sifat yang berani dan menggerunkan.
    3-6|Rumah datuk terletak ___ dari bandar, kira-kira 200 kilometer.|jauh|dekat;hampir;rapat|Jarak 200 kilometer ialah jarak yang jauh.
    3-6|Puan Rani ___ kerana anaknya dinobatkan sebagai pelajar terbaik.|bangga|gerun;kecewa;dendam|Kejayaan anak membuat ibu bangga.
    3-6|Pisang muda rasanya ___.|kelat|merdu;bingit;hanyir|Pisang muda mempunyai rasa kelat.
    4-6|Kemalangan itu berlaku kerana pemandu memandu dengan ___.|laju|perlahan;cermat;lembut|Memandu laju boleh menyebabkan kemalangan. "Laju" ialah kata adjektif cara.
    4-6|Perkampungan ___ itu ditemui oleh ahli arkeologi.|purba|baharu;moden;terkini|Ahli arkeologi mengkaji tinggalan zaman lampau. "Purba" ialah kata adjektif waktu.
    4-6|Ali ___ akan kampung halamannya setelah lama merantau.|rindu|benci;cemburu;jijik|"Rindu" ialah kata adjektif perasaan yang sesuai.
  `),

  // ---------------------------------------------------------------- KATA TUGAS
  sendi: parse(`
    1-3|Ikan hidup ___ dalam air.|di|ke;dari;kepada|"Di" menunjukkan tempat sesuatu berada.
    1-3|Adik berlari ___ taman permainan.|ke|kepada;daripada;pada|"Ke" menunjukkan tempat yang dituju.
    1-3|Saya bermain ___ kawan-kawan.|dengan|dari;ke;di|"Dengan" bermaksud bersama.
    1-3|Bas itu datang ___ Melaka.|dari|kepada;pada;daripada|"Dari" menunjukkan tempat bermula.
    1-3|Buku itu ada ___ atas meja.|di|ke;dari;daripada|"Di" menunjukkan tempat sesuatu berada.
    1-3|Ayah pergi ___ pejabat.|ke|di;pada;daripada|"Ke" menunjukkan arah tempat yang dituju.
    1-3|Kami tinggal ___ Pulau Pinang.|di|ke;kepada;pada|"Di" digunakan di hadapan nama tempat.
    1-4|Kakak baru pulang ___ sekolah.|dari|daripada;pada;kepada|"Dari" digunakan untuk tempat, arah dan waktu.
    2-6|Hadiah itu ___ nenek.|daripada|dari;di;ke|"Daripada" digunakan untuk manusia, sumber, bahan dan perbandingan.
    2-6|Meja ini diperbuat ___ kayu jati.|daripada|dari;kepada;ke|"Daripada" menunjukkan asal bahan.
    2-6|Encik Tan memberikan hadiah itu ___ Ali.|kepada|ke;di;dari|"Kepada" digunakan untuk manusia atau penerima.
    2-6|Mesyuarat itu bermula ___ pukul 9.00 pagi.|pada|di;ke;kepada|"Pada" digunakan untuk waktu.
    2-6|Kelas bermula ___ pukul 7.30 pagi hingga 1.00 petang.|dari|daripada;kepada;ke|"Dari" digunakan untuk permulaan waktu.
    2-6|Gajah lebih besar ___ kuda.|daripada|dari;kepada;pada|"Daripada" digunakan untuk perbandingan.
    1-4|Ibu memotong sayur ___ pisau.|dengan|untuk;di;ke|"Dengan" menunjukkan alat yang digunakan.
    2-5|Kek ini dibuat ___ hari jadi adik.|untuk|dari;ke;di|"Untuk" menunjukkan tujuan atau kegunaan.
    3-6|Ahli jawatankuasa itu dipilih ___ kalangan murid Tahun 6.|dalam|ke;pada;kepada|Frasa yang betul ialah "dalam kalangan".
    3-6|Ceramah itu adalah ___ bahaya dadah.|tentang|daripada;ke;di|"Tentang" bermaksud berkenaan dengan sesuatu perkara.
    3-6|Wajahnya ___ bulan purnama.|seperti|kepada;daripada;demi|"Seperti" digunakan untuk membandingkan persamaan.
    3-6|Mereka berjuang ___ negara tercinta.|demi|dari;ke;di|"Demi" bermaksud untuk kepentingan sesuatu.
    4-6|Dia bekerja di kilang itu ___ tahun 2010.|sejak|ke;kepada;demi|"Sejak" menunjukkan masa sesuatu bermula.
    4-6|Setiap murid menerima buku ___ seorang murid yang tidak hadir.|kecuali|demi;kepada;sejak|"Kecuali" mengasingkan sesuatu daripada kumpulan.
    3-6|Surat ini dikirimkan ___ Pengerusi Persatuan Bahasa.|kepada|ke;di;dari|Penerima ialah manusia, maka gunakan "kepada".
    3-6|Burung-burung itu terbang ___ arah utara.|ke|kepada;daripada;pada|"Ke" menunjukkan arah.
  `),
  hubung: parse(`
    1-3|Kakak menyapu lantai ___ abang mencuci kereta.|dan|atau;kerana;untuk|"Dan" menggabungkan dua perkara.
    1-3|Saya menangis ___ jari saya luka.|kerana|atau;tetapi;dan|"Kerana" menunjukkan sebab.
    1-3|Awak mahu pensel merah ___ pensel biru? Pilih satu sahaja.|atau|kerana;tetapi;dan|"Atau" menunjukkan pilihan.
    1-3|Ali ___ Abu pergi ke sekolah bersama-sama.|dan|tetapi;atau;kerana|"Dan" menggabungkan dua perkara.
    1-3|Adik suka makan epal ___ tidak suka makan durian.|tetapi|supaya;atau;kerana|"Tetapi" menunjukkan pertentangan.
    1-3|Awak mahu minum susu ___ jus?|atau|tetapi;kerana;lalu|"Atau" digunakan untuk membuat pilihan.
    1-4|Siti tidak hadir ke sekolah ___ demam.|kerana|supaya;atau;tetapi|"Kerana" menunjukkan sebab.
    2-5|Belajarlah bersungguh-sungguh ___ berjaya.|supaya|kerana;tetapi;atau|"Supaya" menunjukkan harapan atau tujuan.
    2-5|Ibu memasak ___ ayah membasuh kereta.|sementara|supaya;agar;atau|"Sementara" menunjukkan dua perbuatan serentak.
    2-5|Dia bangun, mandi ___ bersarapan.|lalu|tetapi;atau;kerana|"Lalu" menunjukkan urutan perbuatan.
    3-6|___ hujan turun dengan lebat, perlawanan itu tetap diteruskan.|Walaupun|Supaya;Sebab;Agar|"Walaupun" menunjukkan pertentangan dengan keadaan yang dijangka.
    3-6|___ hujan turun, perlawanan itu akan ditangguhkan.|Jika|Agar;Supaya;Hingga|"Jika" menunjukkan syarat.
    3-6|Dia berlari ___ termengah-mengah.|hingga|supaya;kalau;tetapi|"Hingga" menunjukkan akibat atau tahap sesuatu perbuatan.
    3-6|Kami menunggu di sini ___ bas tiba.|sehingga|walaupun;tetapi;atau|"Sehingga" menunjukkan batas waktu.
    3-6|Telefon itu berdering ___ saya sedang mandi.|semasa|supaya;agar;jika|"Semasa" menunjukkan masa sesuatu berlaku.
    3-6|Pemuda ___ menyelamatkan kanak-kanak itu menerima anugerah.|yang|agar;supaya;untuk|"Yang" menghubungkan kata nama dengan penerangannya.
    3-6|Kita perlu bersenam ___ badan sentiasa sihat.|agar|tetapi;entah;atau|"Agar" sama maksudnya dengan "supaya".
    4-6|Aina ___ pandai menyanyi, malah pandai menari.|bukan sahaja|sama ada;baik;entah|Pasangan yang betul ialah "bukan sahaja ... malah ...".
    4-6|Saya belum pasti ___ dia akan datang atau tidak.|sama ada|bukan sahaja;agar;malah|Pasangan yang betul ialah "sama ada ... atau ...".
    4-6|Murid itu rajin ___ sopan pula tingkah lakunya.|serta|supaya;kalau;hingga|"Serta" menambahkan maklumat yang selari.
    4-6|___ sakit, Encik Lim tetap datang bekerja.|Meskipun|Supaya;Agar;Sekiranya|"Meskipun" sama maksudnya dengan "walaupun".
    5-6|Banjir berlaku ___ longkang tersumbat dengan sampah.|kerana|meskipun;supaya;agar|"Kerana" menunjukkan sebab banjir berlaku.
  `),
  tanya: parse(`
    1-3|___ nama awak?|Siapa|Bila;Mengapa;Di mana|"Siapa" digunakan untuk bertanyakan orang atau nama orang.
    1-3|___ hari jadi awak? Pada 3 Mei.|Bila|Siapa;Berapa;Mengapa|"Bila" bertanyakan waktu.
    1-3|___ awak tinggal? Di Ipoh.|Di mana|Bila;Siapa;Berapa|"Di mana" bertanyakan tempat.
    1-3|___ harga pensel ini? Lima puluh sen.|Berapa|Siapa;Bila;Mengapa|"Berapa" bertanyakan bilangan atau jumlah.
    1-4|___ awak menangis? Saya jatuh.|Mengapa|Berapa;Siapa;Di mana|"Mengapa" bertanyakan sebab.
    1-3|___ yang ada di dalam kotak itu? Sebuah bola.|Apa|Bila;Siapa;Mengapa|"Apa" bertanyakan benda.
    2-4|___ awak pergi ke sekolah? Saya menaiki bas.|Bagaimanakah|Bilakah;Siapakah;Berapakah|"Bagaimanakah" bertanyakan cara.
    2-4|___ orang murid dalam kelas awak? Tiga puluh orang.|Berapakah|Siapakah;Bilakah;Bagaimanakah|"Berapakah" bertanyakan bilangan.
    2-5|___ awak lewat? Tayar basikal saya pancit.|Mengapakah|Bilakah;Berapakah;Siapakah|Jawapannya ialah sebab, maka gunakan "mengapakah".
    2-5|___ yang mengajar Bahasa Melayu? Cikgu Hamid.|Siapakah|Bilakah;Apakah;Berapakah|Jawapannya ialah orang, maka gunakan "siapakah".
    2-5|___ antara dua baju ini yang awak suka? Yang biru.|Yang manakah|Siapakah;Bilakah;Mengapakah|"Yang manakah" digunakan untuk membuat pilihan.
    1-4|___ awak hendak pergi? Ke pasar.|Ke mana|Dari mana;Siapa;Berapa|Jawapannya "ke pasar", maka gunakan "ke mana".
    2-4|___ awak datang? Dari Kedah.|Dari mana|Ke mana;Berapa;Mengapa|Jawapannya "dari Kedah", maka gunakan "dari mana".
  `),
  seru: parse(`
    1-3|___, cantiknya bunga itu!|Wah|Aduh;Cis;Hai|"Wah" menyatakan rasa kagum.
    1-4|___, sakitnya kaki saya!|Aduh|Wah;Syabas;Hai|"Aduh" menyatakan rasa sakit.
    1-4|___, awak berjaya mendapat tempat pertama!|Syabas|Aduh;Cis;Eh|"Syabas" digunakan untuk memberikan pujian.
    2-5|___, berani kamu menipu aku!|Cis|Wah;Syabas;Amboi|"Cis" menyatakan rasa marah atau benci.
    2-5|___, kasihannya anak kucing itu!|Oh|Cis;Syabas;Hai|"Oh" boleh menyatakan rasa simpati atau hiba.
    2-5|___, segaknya awak memakai baju Melayu!|Amboi|Cis;Aduh;Nah|"Amboi" menyatakan rasa kagum atau hairan.
    3-5|___, bagaimana buku saya boleh ada di sini?|Eh|Syabas;Cis;Nah|"Eh" menyatakan rasa hairan.
    1-3|___ masuk ke dalam kelas.|Sila|Cis;Wah;Bila|"Sila" ialah kata perintah persilaan.
    1-3|___ buang sampah di sini.|Jangan|Wah;Syabas;Amboi|"Jangan" ialah kata perintah larangan.
    2-4|___ ambilkan saya segelas air.|Tolong|Cis;Aduh;Wah|"Tolong" ialah kata perintah permintaan.
    2-4|___ kita gotong-royong membersihkan kelas.|Marilah|Usahlah;Cis;Jangan|"Marilah" digunakan untuk mengajak.
    3-5|___ bersedih lagi, semuanya akan baik.|Usahlah|Marilah;Silalah;Syabas|"Usahlah" ialah larangan yang lembut, sama maksud dengan "janganlah".
  `),
  nafi: parse(`
    1-4|Itu ___ kucing saya. Kucing saya berwarna putih.|bukan|tidak;belum;jangan|"Bukan" menafikan kata nama (kucing saya).
    1-4|Adik ___ makan kerana sakit gigi.|tidak|bukan;ialah;siapa|"Tidak" menafikan kata kerja (makan).
    2-6|Beg itu ___ mahal.|tidak|bukan;jangan;usah|"Tidak" menafikan kata adjektif (mahal).
    2-6|Encik Kumar ___ doktor. Dia seorang guru.|bukan|tidak;belum pernah;jangan|"Bukan" menafikan kata nama (doktor).
    3-6|Surat ini ___ untuk saya, tetapi untuk ayah.|bukan|tidak;usah;jangan|"Bukan" menafikan frasa sendi nama (untuk saya).
    3-6|Mereka ___ pernah melawat Sarawak.|tidak|bukan;ialah;jangan|"Tidak" digunakan sebelum "pernah".
    3-6|Kereta itu ___ milik jiran saya.|bukan|tidak;jangan;usah|"Bukan" menafikan kata nama (milik jiran).
    3-6|Rumah lama itu ___ besar.|tidak|bukan;usah;jangan|"Tidak" menafikan kata adjektif (besar).
  `),
  bantu: parse(`
    2-6|Adik ___ tidur sekarang. Jangan kejutkan dia.|sedang|telah;pernah;belum|"Sedang" menunjukkan perbuatan masih berlangsung.
    2-6|Kami ___ pergi ke Langkawi esok.|akan|telah;sudah;pernah|"Akan" menunjukkan perbuatan yang belum berlaku.
    2-6|Ayah ___ pulang semalam.|telah|akan;sedang;masih|"Telah" menunjukkan perbuatan yang sudah berlaku.
    2-6|Saya ___ makan lagi, jadi saya lapar.|belum|sudah;telah;pernah|"Belum" menunjukkan perbuatan yang tidak terjadi lagi.
    3-6|Nenek ___ menaiki kapal terbang dua tahun yang lalu.|pernah|akan;sedang;belum|"Pernah" menunjukkan pengalaman yang lepas.
    3-6|Hujan turun sejak pagi tadi dan ___ belum berhenti.|masih|telah;pernah;harus|"Masih" menunjukkan keadaan berterusan.
    4-6|Setiap murid ___ mematuhi peraturan sekolah. Jika tidak, mereka akan didenda.|mesti|pernah;sedang;telah|"Mesti" menunjukkan kemestian.
    4-6|Awak ___ meminjam buku itu jika mahu.|boleh|belum;pernah;telah|"Boleh" menunjukkan kebenaran atau kemampuan.
  `),
  penguat: parse(`
    2-6|Gunung itu ___ tinggi.|sangat|sekali;nian;sekalian|"Sangat" ialah kata penguat hadapan; letaknya sebelum kata adjektif.
    2-6|Pemandangan di sini indah ___.|sekali|agak;terlalu;paling|"Sekali" ialah kata penguat belakang; letaknya selepas kata adjektif.
    3-6|Ali murid yang ___ tinggi dalam kelas itu.|paling|sekali;nian;sekalian|"Paling" menunjukkan tahap tertinggi dan letaknya sebelum kata adjektif.
    3-6|Kopi itu ___ panas sehingga lidah saya melecur.|terlalu|sekali;nian;sekalian|"Terlalu" ialah kata penguat hadapan.
    4-6|___ cantiknya gaun itu!|Alangkah|Nian;Sekalian;Sekali|"Alangkah" digunakan pada awal ayat seruan.
    4-6|Merdu ___ suara penyanyi itu.|sungguh|paling;terlalu;alangkah|"Sungguh" ialah kata penguat bebas; boleh hadir sebelum atau selepas kata adjektif.
    4-6|Budi bahasanya halus ___.|nian|paling;terlalu;alangkah|"Nian" ialah kata penguat belakang.
    4-6|Bilik ini ___ sempit untuk sepuluh orang.|agak|nian;sekali;sekalian|"Agak" ialah kata penguat hadapan yang melemahkan darjah sesuatu sifat.
  `),
  pemeri: parse(`
    3-6|Kuala Lumpur ___ ibu negara Malaysia.|ialah|adalah;merupakan ialah;iaitu|"Ialah" digunakan sebelum kata nama atau frasa nama (ibu negara).
    3-6|Encik Rahman ___ guru besar sekolah kami.|ialah|adalah;daripada;yang ialah|"Ialah" digunakan sebelum frasa nama (guru besar).
    3-6|Hadiah ini ___ untuk pemenang pertama.|adalah|ialah;iaitu;yakni|"Adalah" digunakan sebelum frasa sendi nama (untuk pemenang).
    3-6|Kenyataan saksi itu ___ benar.|adalah|ialah;iaitu;yakni|"Adalah" digunakan sebelum kata adjektif (benar).
    4-6|Sumbangan ini ___ daripada pihak syarikat.|adalah|ialah;yakni;iaitu|"Adalah" digunakan sebelum kata sendi nama (daripada).
    4-6|Harimau malaya ___ haiwan yang dilindungi.|ialah|adalah;adalah merupakan;iaitu|"Ialah" digunakan sebelum frasa nama (haiwan yang dilindungi).
    4-6|Bunga raya ___ bunga kebangsaan Malaysia.|ialah|adalah;ialah merupakan;yakni|"Ialah" digunakan sebelum frasa nama (bunga kebangsaan).
    4-6|Cadangan awak ___ sesuai dengan keadaan sekarang.|adalah|ialah;iaitu;yakni|"Adalah" digunakan sebelum kata adjektif (sesuai).
    5-6|Punca kebakaran itu ___ litar pintas.|ialah|adalah;iaitu;yakni|"Ialah" digunakan sebelum frasa nama (litar pintas).
    5-6|Tindakan mereka ___ amat bertanggungjawab.|adalah|ialah;iaitu;yakni|"Adalah" digunakan sebelum frasa adjektif (amat bertanggungjawab).
  `),
  arah: parse(`
    1-3|Kucing itu tidur di ___ meja, di antara kaki meja.|bawah|atas;luar;tengah-tengah|Ruang di antara kaki meja ialah di bawah meja.
    1-3|Burung hinggap di ___ bumbung.|atas|bawah;dalam;antara|Bumbung ialah bahagian paling tinggi, maka burung hinggap di atasnya.
    1-3|Baju disimpan di ___ almari.|dalam|bawah;antara;belakang|Almari ialah tempat menyimpan baju di dalamnya.
    1-3|Kasut diletakkan di ___ rumah supaya rumah tidak kotor.|luar|dalam;tengah;atas|Kasut kotor diletakkan di luar rumah.
    2-4|Matahari terbit di sebelah ___.|timur|barat;utara;selatan|Matahari terbit di timur dan terbenam di barat.
    2-4|Matahari terbenam di sebelah ___.|barat|timur;utara;selatan|Matahari terbenam di barat.
    2-4|Sekolah itu terletak di ___ pasar dan hospital.|antara|dalam;atas;bawah|"Antara" menunjukkan kedudukan di tengah-tengah dua tempat.
  `),
  wacana: parse(`
    5-6|Kita perlu menjaga kesihatan. ___, kita hendaklah makan makanan yang seimbang.|Oleh itu|Walau bagaimanapun;Sebaliknya;Namun begitu|"Oleh itu" menunjukkan kesimpulan atau akibat.
    5-6|Ali sudah berusaha keras. ___, dia masih gagal dalam ujian itu.|Walau bagaimanapun|Oleh sebab itu;Hasilnya;Selain itu|"Walau bagaimanapun" menunjukkan pertentangan.
    5-6|Membaca menambahkan ilmu. ___, membaca dapat mengisi masa lapang.|Selain itu|Sebaliknya;Akibatnya;Namun begitu|"Selain itu" menambahkan isi baharu.
    5-6|Longkang itu tersumbat. ___, kawasan itu dilanda banjir kilat.|Akibatnya|Sebaliknya;Selain itu;Walau bagaimanapun|"Akibatnya" menunjukkan kesan.
    5-6|___, gotong-royong dapat memupuk semangat perpaduan. (ayat pada perenggan penutup)|Kesimpulannya|Sebaliknya;Pada suatu hari;Sebagai contoh|"Kesimpulannya" digunakan untuk menutup karangan.
    5-6|Banyak sukan boleh menyihatkan badan. ___, berenang dan berbasikal.|Contohnya|Akibatnya;Sebaliknya;Kesimpulannya|"Contohnya" memperkenalkan contoh.
    5-6|Kakak tidak malas. ___, dia sangat rajin membantu ibu.|Sebaliknya|Akibatnya;Contohnya;Selain itu|"Sebaliknya" menunjukkan keadaan yang bertentangan.
    5-6|___, kami membasuh beras. Selepas itu, kami memasaknya.|Mula-mula|Akhirnya;Kesimpulannya;Sebaliknya|"Mula-mula" menunjukkan langkah yang pertama.
    6-6|Siapa___ yang memecahkan pasu ini?|kah|pun;nya;an|Partikel "-kah" digunakan dalam ayat tanya.
    6-6|Pergi___ ke kedai sekarang.|lah|kah;nya;an|Partikel "-lah" menegaskan kata kerja dalam ayat perintah.
  `),

  // ---------------------------------------------------------------- IMBUHAN DALAM AYAT
  imbuhan: parse(`
    2-4|Aiman ___ di Sekolah Kebangsaan Seri Indah.|belajar|ajaran;mengajari;pelajaran|"Belajar" (bel- + ajar) ialah kata kerja.
    2-4|Adik suka ___ aiskrim.|makan|makanan;pemakan;dimakan|Selepas "suka" kita perlukan kata kerja "makan".
    2-4|___ kegemaran saya ialah nasi ayam.|Makanan|Pemakan;Dimakan;Termakan|Akhiran "-an" membentuk kata nama "makanan".
    2-4|Budak itu ___ di padang.|berlari|melarikan;larian;kelarian|Awalan "ber-" membentuk kata kerja "berlari".
    2-4|Kakak ___ surat kepada datuk.|menulis|penulis;tulisan;ditulis|Awalan "meN-" membentuk kata kerja aktif.
    2-4|Encik Salleh ialah seorang ___ novel.|penulis|menulis;tulisan;bertulis|Awalan "peN-" menunjukkan orang yang melakukan sesuatu.
    2-4|___ adik saya kemas dan cantik.|Tulisan|Penulis;Menulis;Ditulis|"Tulisan" ialah hasil perbuatan menulis.
    3-5|Bapa Siti seorang ___ di laut.|penyelam|menyelam;selaman;diselam|"Penyelam" ialah orang yang menyelam.
    3-5|Buku itu ___ ke lantai kerana dilanggar kucing.|terjatuh|jatuhan;penjatuh;menjatuhkan|Awalan "ter-" menunjukkan perbuatan yang tidak disengajakan.
    3-5|Gunung Kinabalu ialah gunung yang ___ di Malaysia.|tertinggi|meninggi;ketinggian;peninggi|Awalan "ter-" bersama kata adjektif bermaksud "paling".
    3-5|Surat itu ___ oleh Aminah.|ditulis|menulis;penulis;tertulislah|Awalan "di-" membentuk kata kerja pasif; ada perkataan "oleh".
    3-6|Ibu ___ adik baju baharu.|membelikan|membeli;pembelian;dibeli|Akhiran "-kan" menunjukkan perbuatan untuk orang lain.
    3-6|Murid-murid ___ kawasan sekolah.|membersihkan|membersih;kebersihan;pembersih|"Membersihkan" bermaksud menjadikan bersih.
    3-6|Ayah ___ kerusi itu untuk membaca surat khabar.|menduduki|menduduk;penduduk;kedudukan|Akhiran "-i" menunjukkan tempat, iaitu duduk di atas kerusi.
    4-6|___ di negara kita terjamin.|Keselamatan|Menyelamatkan;Diselamatkan;Terselamat|Apitan "ke-...-an" membentuk kata nama abstrak.
    4-6|Kita mesti menjaga ___ kelas.|kebersihan|membersihkan;membersih;bersihkan|"Kebersihan" ialah kata nama abstrak.
    4-6|Majlis ___ hadiah itu berlangsung di dewan.|penyampaian|menyampaikan;tersampai;sampaikan|Apitan "peN-...-an" membentuk kata nama proses.
    4-6|Sekolah itu mengadakan ___ melukis.|pertandingan|bertanding;menandingi;tertanding|Apitan "per-...-an" membentuk kata nama.
    4-6|Adik ___ kerana bermain hujan.|kesejukan|penyejuk;menyejukkan;disejukkan|Apitan "ke-...-an" pada "kesejukan" bermaksud mengalami rasa sejuk.
    4-6|Mereka ___ sejak kecil lagi.|bersahabat|sahabatan;persahabatan;menyahabat|Awalan "ber-" di sini bermaksud mempunyai.
    5-6|Cikgu ___ cara menjawab soalan itu.|memperjelas|penjelasan;kejelasan;terjelas|Awalan "memper-" bermaksud menjadikan lebih.
    5-6|Kita perlu ___ kemahiran membaca dari semasa ke semasa.|mempertingkatkan|peningkatan;ketingkatan;bertingkat|Apitan "memper-...-kan" bermaksud menjadikan lebih tinggi.
    5-6|Penduduk kampung itu ___ di dewan orang ramai.|berkumpul|perkumpulan;kumpulan;mengumpuli|Awalan "ber-" membentuk kata kerja tak transitif.
    5-6|Kejadian itu ___ perhatian orang ramai.|menarik|tarikan;penarik;ketarikan|"Menarik perhatian" memerlukan kata kerja aktif.
  `),

  // ---------------------------------------------------------------- ADAB & UNGKAPAN
  sopan: parse(`
    1-2|Apabila berjumpa cikgu pada waktu pagi, kita berkata "___".|Selamat pagi, cikgu|Selamat malam, cikgu;Selamat jalan;Sama-sama|"Selamat pagi" diucapkan pada waktu pagi.
    1-2|Apabila menerima hadiah, kita berkata "___".|Terima kasih|Sama-sama;Maafkan saya;Selamat tidur|Ucapkan "terima kasih" apabila menerima sesuatu.
    1-2|Apabila orang berkata "Terima kasih", kita menjawab "___".|Sama-sama|Selamat jalan;Tolong;Tahniah|"Sama-sama" ialah balasan bagi "terima kasih".
    1-2|Apabila bersalah, kita berkata "___".|Maafkan saya|Tahniah;Syabas;Sama-sama|Kita meminta maaf apabila bersalah.
    1-2|Apabila kawan menang pertandingan, kita berkata "___".|Tahniah|Takziah;Maafkan saya;Selamat tidur|"Tahniah" diucapkan atas kejayaan seseorang.
    1-2|Sebelum tidur, kita berkata "___".|Selamat malam|Selamat pagi;Selamat jalan;Tahniah|"Selamat malam" diucapkan pada waktu malam.
  `),

  // ---------------------------------------------------------------- PENULISAN
  tulis: parse(`
    4-6|Surat yang ditulis kepada sahabat atau keluarga dinamakan surat ___.|tidak rasmi|rasmi;aduan;permohonan|Surat tidak rasmi ditulis kepada orang yang kita kenali rapat.
    4-6|Surat yang ditulis kepada guru besar untuk memohon cuti ialah surat ___.|rasmi|tidak rasmi;kiriman tidak rasmi;layang|Surat rasmi ditulis untuk urusan rasmi.
    4-6|Alamat pengirim, tarikh, kata sapaan, isi dan penutup terdapat dalam ___.|surat|sajak;pantun;pengumuman|Inilah bahagian utama sepucuk surat.
    4-6|Perenggan pertama dalam karangan dinamakan ___.|pendahuluan|penutup;isi;rujukan|Karangan bermula dengan pendahuluan.
    4-6|Perenggan terakhir dalam karangan dinamakan ___.|penutup|pendahuluan;tajuk;isi pertama|Karangan berakhir dengan penutup.
    4-6|Catatan peristiwa harian yang ditulis oleh diri sendiri dinamakan ___.|diari|laporan;ceramah;syarahan|Diari ialah catatan peribadi.
    4-6|Karangan yang bermula dengan "Tuan Yang di-Pertua Majlis, barisan hakim yang arif ..." ialah ___.|syarahan|diari;surat tidak rasmi;cerita|Kata aluan ini digunakan dalam syarahan atau pidato.
    4-6|Karangan yang menggunakan format nama watak diikuti tanda titik bertindih ialah ___.|dialog|diari;laporan;surat|Dialog ditulis dengan nama watak dan tanda titik bertindih.
    5-6|"Disediakan oleh" dan tarikh biasanya terdapat pada bahagian akhir sebuah ___.|laporan|cerita;sajak;diari|Laporan mencatatkan nama dan jawatan penyedia.
    4-6|Dalam cerita, masalah atau kejadian paling mencemaskan dinamakan ___.|klimaks|permulaan;peleraian;tajuk|Klimaks ialah kemuncak cerita.
    4-6|Isi yang baik perlu disokong dengan huraian dan ___.|contoh|gurauan;tandatangan;alamat|Huraian dan contoh menguatkan isi.
    4-6|Sebelum menulis karangan, kita digalakkan membuat ___ isi.|rangka|akhir;salinan;hiasan|Rangka membantu kita menyusun idea.
  `),
  };

  // ---------------------------------------------------------------- PERKATAAN & SUKU KATA
  const SUKU = [
    ['bu-ku', '📘'], ['bo-la', '⚽'], ['ku-cing', '🐱'], ['a-yam', '🐔'], ['i-kan', '🐟'], ['e-pal', '🍎'], ['ba-ju', '👕'], ['ka-sut', '👟'], ['ro-ti', '🍞'], ['to-pi', '🎩'], ['ku-da', '🐴'], ['i-tik', '🦆'], ['ga-jah', '🐘'], ['ka-tak', '🐸'], ['ru-mah', '🏠'], ['bu-nga', '🌸'], ['te-lur', '🥚'], ['su-su', '🥛'], ['pa-yung', '☂️'], ['pi-sang', '🍌'], ['mo-nyet', '🐒'], ['si-nga', '🦁'], ['le-bah', '🐝'], ['se-mut', '🐜'], ['pen-sel', '✏️'], ['bu-lan', '🌙'], ['bin-tang', '⭐'], ['ka-pal', '🚢'], ['lem-bu', '🐄'], ['kam-bing', '🐐'], ['ar-nab', '🐰'], ['u-lar', '🐍'], ['pe-nyu', '🐢'], ['gi-tar', '🎸'], ['kun-ci', '🔑'], ['ja-gung', '🌽'], ['lo-ri', '🚚'], ['ke-tam', '🦀'], ['na-nas', '🍍'], ['u-dang', '🦐'], ['a-pi', '🔥'], ['jam', '⌚'], ['bas', '🚌'], ['be-lon', '🎈'],
    ['ke-re-ta', '🚗'], ['ke-la-pa', '🥥'], ['tem-bi-kai', '🍉'], ['be-ru-ang', '🐻'], ['ha-ri-mau', '🐯'], ['ba-si-kal', '🚲'], ['bu-a-ya', '🐊'], ['ha-di-ah', '🎁'], ['to-ma-to', '🍅'], ['ke-ru-si', '🪑'], ['kom-pu-ter', '💻'], ['ma-ta-ha-ri', '☀️'], ['te-le-vi-syen', '📺'], ['ra-ma-ra-ma', '🦋'],
  ].map(([s, e]) => ({ s: s.split('-'), w: s === 'ra-ma-ra-ma' ? 'rama-rama' : s.replace(/-/g, ''), e }));

  // [perkataan dengan _, jawapan, petunjuk, jenis]
  const BUNYI = [
    ['bu_a', 'ng', '🌸', 'digraf'], ['_amuk', 'ny', '🦟', 'digraf'], ['si_a', 'ng', '🦁', 'digraf'], ['pe_u', 'ny', '🐢', 'digraf'], ['mo_et', 'ny', '🐒', 'digraf'], ['ta_an', 'ng', '✋', 'digraf'], ['bu_i', 'ny', '🔊', 'digraf'], ['_arat', 'sy', 'sesuatu yang mesti dipenuhi', 'digraf'], ['ma_arakat', 'sy', 'kumpulan orang ramai', 'digraf'], ['tari_', 'kh', '📅', 'digraf'], ['a_ir', 'kh', 'penghabisan', 'digraf'], ['_ukur', 'sy', 'ucapan terima kasih kepada Tuhan', 'digraf'], ['na_i', 'ny', '🎤 me___kan lagu', 'digraf'], ['tele_on', 'f', '☎️', 'konsonan'],
    ['pul_', 'au', '🏝️', 'diftong'], ['harim_', 'au', '🐯', 'diftong'], ['kerb_', 'au', '🐃', 'diftong'], ['pis_', 'au', '🔪', 'diftong'], ['lim_', 'au', '🍋', 'diftong'], ['hij_', 'au', '🟢', 'diftong'], ['sung_', 'ai', '🏞️', 'diftong'], ['pant_', 'ai', '🏖️', 'diftong'], ['ked_', 'ai', '🏪', 'diftong'], ['tup_', 'ai', '🐿️', 'diftong'], ['tembik_', 'ai', '🍉', 'diftong'], ['amb_', 'oi', 'kata seru rasa kagum', 'diftong'], ['sep_', 'oi', 'angin yang bertiup perlahan (diulang dua kali)', 'diftong'],
    ['d_n', 'au', '🍃', 'vokal berganding'], ['l_t', 'au', '🌊', 'vokal berganding'], ['b_h', 'ua', '🍎🍌🍇', 'vokal berganding'], ['k_n', 'ai', 'bahan untuk membuat baju', 'vokal berganding'], ['k_h', 'ui', '🍰', 'vokal berganding'], ['d_t', 'ui', '💵', 'vokal berganding'], ['t_', 'ua', '👴', 'vokal berganding'], ['s_pa', 'ia', 'kata tanya bagi orang', 'vokal berganding'],
  ].filter((x) => x[3] !== 'konsonan' && x[0] !== 'na_i');

  // ---------------------------------------------------------------- KATA NAMA
  const NAMA = {
    am: { manusia: ['guru', 'doktor', 'polis', 'murid', 'nelayan', 'jururawat', 'petani', 'askar'], haiwan: ['kucing', 'gajah', 'ikan', 'burung', 'arnab', 'kambing', 'harimau', 'semut'], tempat: ['sekolah', 'pasar', 'hospital', 'taman', 'perpustakaan', 'bandar', 'kampung', 'pejabat'], benda: ['pensel', 'meja', 'pinggan', 'kasut', 'basikal', 'payung', 'jam', 'baldi'], tumbuhan: ['orkid', 'pokok kelapa', 'rumput', 'lalang', 'pokok getah', 'cendawan'] },
    khas: [
      ['kuala lumpur', 'bandar'], ['kota kinabalu', 'bandar'], ['johor bahru', 'bandar'], ['sungai pahang', 'sungai'], ['sungai rajang', 'sungai'], ['gunung kinabalu', 'gunung'], ['gunung ledang', 'gunung'], ['pulau langkawi', 'pulau'], ['pulau tioman', 'pulau'], ['cikgu aminah', 'guru'], ['encik lim', 'jiran lelaki'], ['puan devi', 'jiran perempuan'], ['doktor hassan', 'doktor'], ['si comel', 'kucing'], ['si tompok', 'kucing'], ['berita harian', 'surat khabar'], ['dewan pelajar', 'majalah'], ['hari raya aidilfitri', 'perayaan'], ['tahun baharu cina', 'perayaan'], ['jalan mawar', 'jalan'], ['selat melaka', 'selat'], ['zoo negara', 'zoo'], ['menara kembar petronas', 'menara'], ['tasik kenyir', 'tasik'],
    ].map(([k, am]) => ({ k: k.replace(/(^| )([a-z])/g, (m) => m.toUpperCase()), am })),
    satu: [['Isnin', 'hari'], ['Ogos', 'bulan'], ['Malaysia', 'negara'], ['Perak', 'negeri'], ['Sabah', 'negeri'], ['Jumaat', 'hari'], ['Disember', 'bulan'], ['Thailand', 'negara']],
  };

  // ---------------------------------------------------------------- PENJODOH BILANGAN
  // [kata nama, [penjodoh diterima, yang pertama = jawapan], tahun mula, emoji]
  const PB = [
    ['murid', ['orang'], 1, '🧒'], ['guru', ['orang'], 1, '👩‍🏫'], ['askar', ['orang'], 1, '💂'], ['nelayan', ['orang'], 1, ''], ['doktor', ['orang'], 1, '👨‍⚕️'],
    ['kucing', ['ekor'], 1, '🐱'], ['ayam', ['ekor'], 1, '🐔'], ['ikan', ['ekor'], 1, '🐟'], ['burung', ['ekor'], 1, '🐦'], ['lembu', ['ekor'], 1, '🐄'], ['semut', ['ekor'], 1, '🐜'], ['harimau', ['ekor'], 1, '🐯'],
    ['rumah', ['buah'], 1, '🏠'], ['kereta', ['buah'], 1, '🚗'], ['meja', ['buah'], 1, ''], ['kapal', ['buah'], 1, '🚢'], ['basikal', ['buah'], 1, '🚲'], ['almari', ['buah'], 1, ''], ['komputer', ['buah'], 1, '💻'], ['buku', ['buah', 'naskhah'], 1, '📘'],
    ['telur', ['biji'], 1, '🥚'], ['epal', ['biji', 'buah'], 1, '🍎'], ['guli', ['biji'], 1, ''], ['bola', ['biji', 'buah'], 1, '⚽'], ['cawan', ['biji', 'buah'], 1, '☕'], ['rambutan', ['biji', 'buah'], 1, ''], ['kelapa', ['biji', 'buah'], 1, '🥥'],
    ['pensel', ['batang'], 1, '✏️'], ['pokok', ['batang', 'pohon'], 1, '🌳'], ['lilin', ['batang'], 1, '🕯️'], ['sungai', ['batang', 'buah'], 1, ''], ['pen', ['batang'], 1, '🖊️'], ['penyapu', ['batang'], 1, '🧹'], ['berus gigi', ['batang'], 1, '🪥'],
    ['baju', ['helai', 'pasang'], 1, '👕'], ['daun', ['helai'], 1, '🍃'], ['tuala', ['helai'], 1, ''], ['rambut', ['helai', 'urat'], 1, ''], ['kertas', ['helai', 'keping'], 1, '📄'], ['sapu tangan', ['helai'], 1, ''],
    ['gambar', ['keping'], 2, '🖼️'], ['papan', ['keping'], 2, ''], ['biskut', ['keping', 'biji'], 2, '🍪'], ['setem', ['keping'], 2, ''], ['duit syiling', ['keping'], 2, '🪙'],
    ['surat', ['pucuk'], 2, '✉️'], ['meriam', ['pucuk'], 3, ''],
    ['bunga', ['kuntum', 'tangkai', 'jambak'], 2, '🌸'], ['mawar', ['kuntum', 'tangkai', 'jambak'], 2, '🌹'],
    ['kasut', ['pasang'], 2, '👟'], ['stoking', ['pasang', 'helai'], 2, '🧦'], ['subang', ['pasang', 'bentuk'], 3, ''],
    ['pisau', ['bilah'], 3, '🔪'], ['keris', ['bilah'], 3, ''], ['pedang', ['bilah'], 3, ''], ['gunting', ['bilah'], 3, '✂️'], ['gergaji', ['bilah'], 3, ''],
    ['cincin', ['bentuk'], 3, '💍'], ['mata kail', ['bentuk'], 4, ''],
    ['tali', ['utas'], 3, ''], ['rantai emas', ['utas'], 3, ''], ['kalung', ['utas'], 3, ''], ['tasbih', ['utas'], 4, ''],
    ['payung', ['kaki'], 3, '☂️'],
    ['senapang', ['laras', 'pucuk'], 4, ''],
    ['bayam', ['ikat', 'batang'], 4, '🥬'], ['tikar', ['gulung', 'helai', 'bidang'], 4, ''], ['limau', ['ulas', 'biji', 'buah'], 4, ''],
    ['petai', ['papan', 'biji'], 5, ''], ['buluh', ['rumpun', 'batang'], 5, '🎋'], ['serai', ['rumpun', 'batang'], 5, ''],
    ['pantun', ['rangkap'], 4, ''], ['perkataan', ['patah'], 4, ''], ['tembakan', ['das'], 5, ''],
  ].map(([n, c, y, e]) => ({ n, c, y, e }));
  const PB_ERTI = { orang: 'manusia', ekor: 'haiwan', buah: 'benda besar atau yang tidak tentu bentuk', biji: 'benda bulat, buah-buahan atau benda kecil', batang: 'benda panjang seperti tongkat', helai: 'benda nipis seperti kain dan kertas', keping: 'benda yang leper atau pipih', pucuk: 'surat dan senjata api', kuntum: 'bunga', pasang: 'benda yang berpasangan', bilah: 'benda tajam', bentuk: 'cincin dan benda melengkung', utas: 'tali, rantai dan benda berjurai', kaki: 'payung', laras: 'senapang', ikat: 'benda yang diikat, seperti sayur', gulung: 'benda yang digulung', ulas: 'isi buah seperti durian dan limau', papan: 'petai', rumpun: 'tumbuhan yang tumbuh berkelompok', rangkap: 'pantun dan sajak', patah: 'perkataan', das: 'tembakan' };
  const KELOMPOK = [['askar', 'pasukan', 5], ['gajah', 'kawan', 4], ['kerbau', 'kawan', 4], ['pisang', 'sikat', 4], ['kelapa', 'tandan', 4], ['sampah', 'longgok', 4], ['kunci', 'gugus', 5], ['pemuzik', 'kumpulan', 5]];

  // ---------------------------------------------------------------- KATA ADJEKTIF
  const LAWAN = [
    ['besar', 'kecil', 1], ['tinggi', 'rendah', 1], ['panjang', 'pendek', 1], ['panas', 'sejuk', 1], ['bersih', 'kotor', 1], ['rajin', 'malas', 1], ['cepat', 'lambat', 1], ['gemuk', 'kurus', 1], ['tua', 'muda', 1], ['gembira', 'sedih', 1], ['siang', 'malam', 1], ['naik', 'turun', 1], ['atas', 'bawah', 1], ['buka', 'tutup', 1], ['terang', 'gelap', 1], ['jauh', 'dekat', 1],
    ['berat', 'ringan', 2], ['tebal', 'nipis', 2], ['kaya', 'miskin', 2], ['kasar', 'halus', 2], ['luas', 'sempit', 2], ['keras', 'lembut', 2], ['tajam', 'tumpul', 2], ['harum', 'busuk', 2], ['basah', 'kering', 2], ['masuk', 'keluar', 2], ['berani', 'takut', 2], ['kuat', 'lemah', 2], ['mahal', 'murah', 2], ['lurus', 'bengkok', 2],
    ['menang', 'kalah', 3], ['untung', 'rugi', 3], ['sombong', 'rendah hati', 3], ['pemurah', 'kedekut', 3], ['tenang', 'gelisah', 3], ['subur', 'gersang', 3], ['awal', 'lewat', 3], ['setia', 'khianat', 4], ['maju', 'mundur', 4], ['sementara', 'kekal', 4], ['purba', 'moden', 4], ['kawan', 'lawan', 4], ['pasang', 'surut', 4], ['optimis', 'pesimis', 6], ['maksimum', 'minimum', 6], ['eksport', 'import', 6],
  ];
  const SERTI = [
    ['cantik', 'indah', 2], ['pandai', 'bijak', 2], ['gembira', 'riang', 2], ['besar', 'agam', 5], ['cepat', 'pantas', 2], ['takut', 'gerun', 3], ['marah', 'berang', 3], ['sedih', 'pilu', 3], ['wangi', 'harum', 2], ['kaya', 'hartawan', 4], ['letih', 'penat', 2], ['susah', 'sukar', 2], ['lihat', 'pandang', 2], ['murah hati', 'dermawan', 4], ['terkenal', 'masyhur', 4], ['segak', 'kacak', 3], ['kemas', 'rapi', 3], ['senyap', 'sunyi', 2], ['bantu', 'tolong', 2], ['musuh', 'seteru', 5], ['teliti', 'cermat', 4], ['mati', 'mangkat', 5], ['taat', 'patuh', 4], ['hebat', 'ulung', 5],
  ].filter((x) => !['mati', 'besar'].includes(x[0]));
  const JENIS_ADJ = {
    warna: ['merah', 'biru', 'hijau', 'kuning', 'ungu'], ukuran: ['besar', 'kecil', 'tinggi', 'panjang', 'luas'], bentuk: ['bulat', 'bujur', 'lonjong', 'leper', 'bengkok'], perasaan: ['gembira', 'sedih', 'rindu', 'bangga', 'takut', 'marah'],
    pancaindera: ['manis', 'masam', 'harum', 'busuk', 'merdu', 'licin'], jarak: ['jauh', 'dekat', 'hampir'], waktu: ['lama', 'lampau', 'purba', 'lewat'], cara: ['cepat', 'lambat', 'laju', 'deras'],
  };

  // ---------------------------------------------------------------- GOLONGAN KATA
  const GOL = {
    nama: ['meja', 'sekolah', 'kucing', 'guru', 'payung', 'hutan', 'sungai', 'doktor', 'pensel', 'bandar', 'kasut', 'askar'],
    kerja: ['membaca', 'berlari', 'menulis', 'melompat', 'tidur', 'memasak', 'berenang', 'menyanyi', 'mendaki', 'menyapu', 'duduk', 'menangis', 'memanjat', 'membasuh'],
    adjektif: ['cantik', 'besar', 'rajin', 'manis', 'tinggi', 'panas', 'merah', 'sedih', 'harum', 'kotor', 'gelap', 'berani'],
    hubung: ['dan', 'tetapi', 'atau', 'kerana', 'supaya', 'walaupun'],
    sendi: ['di', 'ke', 'dari', 'daripada', 'kepada'],
  };
  // [ayat dengan <kata>, golongan]
  const TANDA = [
    ['<Kucing> itu tidur di atas kerusi.', 'nama'], ['Kucing itu <tidur> di atas kerusi.', 'kerja'], ['Kakak <menyapu> lantai.', 'kerja'], ['Kakak menyapu <lantai>.', 'nama'], ['Bunga itu sangat <harum>.', 'adjektif'], ['Ali <menendang> bola.', 'kerja'], ['Rumah datuk saya <besar>.', 'adjektif'], ['<Guru> kami baik hati.', 'nama'], ['Air sungai itu <jernih>.', 'adjektif'], ['Budak-budak <berlari> di padang.', 'kerja'], ['Ibu membeli <sayur> di pasar.', 'nama'], ['Adik berasa <gembira> hari ini.', 'adjektif'], ['Burung itu <terbang> tinggi.', 'kerja'], ['Kasut baharu itu <mahal>.', 'adjektif'], ['Datuk menanam <pokok> pisang.', 'nama'], ['Ayah <membaiki> basikal saya.', 'kerja'],
  ];

  // ---------------------------------------------------------------- KATA KERJA TRANSITIF / TAK TRANSITIF
  const TRANS = [
    ['Ibu memasak gulai.', 1, 'gulai'], ['Ali menendang bola.', 1, 'bola'], ['Kakak membaca buku cerita.', 1, 'buku cerita'], ['Ayah membaiki basikal.', 1, 'basikal'], ['Nelayan menangkap ikan.', 1, 'ikan'], ['Murid itu menulis karangan.', 1, 'karangan'], ['Petani menanam padi.', 1, 'padi'], ['Pelukis itu melukis potret.', 1, 'potret'], ['Encik Raju menjual roti.', 1, 'roti'], ['Doktor merawat pesakit.', 1, 'pesakit'],
    ['Bayi itu menangis.', 0], ['Matahari terbit di timur.', 0], ['Burung terbang tinggi.', 0], ['Adik tidur nyenyak.', 0], ['Datuk duduk di beranda.', 0], ['Hujan turun dengan lebat.', 0], ['Mereka berlari di padang.', 0], ['Nenek tersenyum.', 0], ['Penonton bersorak dengan kuat.', 0], ['Kapal itu belayar ke Pulau Labuan.', 0],
  ];
  // [pelaku, meN-, di-, dasar, objek]
  const AKTIF = [
    ['Ibu', 'memasak', 'dimasak', 'masak', 'nasi'], ['Ali', 'menendang', 'ditendang', 'tendang', 'bola'], ['Kakak', 'membaca', 'dibaca', 'baca', 'surat'], ['Ayah', 'membaiki', 'dibaiki', 'baiki', 'kereta'], ['Nelayan', 'menangkap', 'ditangkap', 'tangkap', 'ikan'], ['Datuk', 'menanam', 'ditanam', 'tanam', 'pokok'], ['Guru', 'memeriksa', 'diperiksa', 'periksa', 'buku latihan'], ['Kucing', 'mengejar', 'dikejar', 'kejar', 'tikus'], ['Nenek', 'menjahit', 'dijahit', 'jahit', 'baju'], ['Abang', 'mengecat', 'dicat', 'cat', 'pagar'], ['Polis', 'menahan', 'ditahan', 'tahan', 'pencuri'], ['Adik', 'memecahkan', 'dipecahkan', 'pecahkan', 'pinggan'], ['Siti', 'menyiram', 'disiram', 'siram', 'pokok bunga'], ['Kumar', 'menulis', 'ditulis', 'tulis', 'sajak'],
  ];

  // ---------------------------------------------------------------- IMBUHAN meN-
  const MEN = [
    ['baca', 'membaca', 'mem-', 2], ['tulis', 'menulis', 'men-', 2], ['sapu', 'menyapu', 'meny-', 2], ['ambil', 'mengambil', 'meng-', 2], ['lukis', 'melukis', 'me-', 2], ['cuci', 'mencuci', 'men-', 2], ['jahit', 'menjahit', 'men-', 2], ['masak', 'memasak', 'me-', 2], ['potong', 'memotong', 'mem-', 2], ['pukul', 'memukul', 'mem-', 3], ['kejar', 'mengejar', 'meng-', 3], ['kutip', 'mengutip', 'meng-', 3], ['gosok', 'menggosok', 'meng-', 3], ['tendang', 'menendang', 'men-', 2], ['salin', 'menyalin', 'meny-', 3], ['hantar', 'menghantar', 'meng-', 3], ['nyanyi', 'menyanyi', 'me-', 3], ['rawat', 'merawat', 'me-', 3], ['dapat', 'mendapat', 'men-', 3], ['ukir', 'mengukir', 'meng-', 4], ['cat', 'mengecat', 'menge-', 4], ['bom', 'mengebom', 'menge-', 4], ['lap', 'mengelap', 'menge-', 4], ['pam', 'mengepam', 'menge-', 4], ['proses', 'memproses', 'mem-', 5], ['kritik', 'mengkritik', 'meng-', 5], ['buru', 'memburu', 'mem-', 3], ['siram', 'menyiram', 'meny-', 2], ['kira', 'mengira', 'meng-', 2], ['pilih', 'memilih', 'mem-', 3], ['tolong', 'menolong', 'men-', 2], ['ganti', 'mengganti', 'meng-', 4], ['fitnah', 'memfitnah', 'mem-', 5], ['kasih', 'mengasihi', 'meng-', 6],
  ].filter((x) => x[0] !== 'kasih');
  const MEN_SEBAB = {
    'me-': 'Kata dasar bermula dengan huruf l, m, n, ny, ng, r, w atau y menerima "me-" tanpa perubahan.',
    'mem-': 'Kata dasar bermula dengan b, f, p atau v menerima "mem-". Huruf p digugurkan bagi kata asli.',
    'men-': 'Kata dasar bermula dengan c, d, j, t atau z menerima "men-". Huruf t digugurkan bagi kata asli.',
    'meng-': 'Kata dasar bermula dengan vokal, g, h atau k menerima "meng-". Huruf k digugurkan bagi kata asli.',
    'meny-': 'Kata dasar bermula dengan s menerima "meny-" dan huruf s digugurkan bagi kata asli.',
    'menge-': 'Kata dasar yang hanya satu suku kata menerima "menge-".',
  };
  const DI = {
    imbuhan: ['dimakan', 'dibaca', 'ditulis', 'dimasak', 'dibuka', 'ditutup', 'dijual', 'dibeli', 'dibasuh', 'dicuri', 'disapu', 'dilukis'],
    sendi: ['di rumah', 'di sekolah', 'di atas', 'di bawah', 'di dalam', 'di luar', 'di sini', 'di mana', 'di pasar', 'di sebelah', 'ke sekolah', 'ke rumah', 'ke atas', 'ke pasar', 'ke sana'],
  };
  const SISIP = [['gigi', '-er-', 'gerigi'], ['tunjuk', '-el-', 'telunjuk'], ['guruh', '-em-', 'gemuruh'], ['jajah', '-el-', 'jelajah'], ['suling', '-er-', 'seruling'], ['tapak', '-el-', 'telapak'], ['kuning', '-em-', 'kemuning'], ['gilang', '-em-', 'gemilang'], ['sabut', '-er-', 'serabut']];

  // ---------------------------------------------------------------- KATA GANDA & MAJMUK
  const GANDA = {
    penuh: ['buku-buku', 'rumah-rumah', 'murid-murid', 'guru-guru', 'bunga-bunga', 'kawan-kawan', 'baik-baik', 'cepat-cepat', 'kapal-kapal'],
    separa: ['lelaki', 'pepohon', 'dedaun', 'jejari', 'bebola', 'tetikus', 'kekunci', 'cecair', 'sesiku', 'bebayang'],
    berentak: ['sayur-mayur', 'lauk-pauk', 'kuih-muih', 'gunung-ganang', 'bukit-bukau', 'cerai-berai', 'gotong-royong', 'saudara-mara', 'anak-pinak', 'asal-usul', 'gerak-geri', 'warna-warni', 'beli-belah', 'hiruk-pikuk', 'simpang-siur', 'lalu-lalang'],
  };
  const MAJMUK = {
    bebas: ['kapal terbang', 'air mata', 'meja tulis', 'papan hitam', 'jalan raya', 'guru besar', 'nasi lemak', 'alat tulis', 'balai raya', 'pusat sumber', 'kereta api', 'buku teks'],
    mantap: ['antarabangsa', 'bumiputera', 'jawatankuasa', 'kakitangan', 'matahari', 'olahraga', 'setiausaha', 'sukarela', 'tandatangan', 'tanggungjawab', 'warganegara', 'suruhanjaya'],
    kiasan: ['kaki ayam', 'makan angin', 'buah tangan', 'anak emas', 'ringan tulang', 'berat mulut', 'panjang tangan', 'cahaya mata', 'tangkai jering', 'kaki bangku'],
  };
  // [bebas, erti ayat/gambaran]
  const PASANG_MAJMUK = [['kapal', 'terbang', 'kenderaan di udara'], ['kereta', 'api', 'kenderaan di atas landasan'], ['jalan', 'raya', 'laluan kenderaan'], ['guru', 'besar', 'ketua sekolah rendah'], ['papan', 'hitam', 'tempat guru menulis di dalam kelas'], ['nasi', 'lemak', 'makanan yang dimasak dengan santan'], ['air', 'mata', 'keluar apabila menangis'], ['alat', 'tulis', 'pen, pensel dan pemadam'], ['kapal', 'selam', 'kenderaan yang bergerak di dalam laut'], ['bom', 'tangan', 'senjata yang dibaling'], ['lampu', 'isyarat', 'mengawal lalu lintas']];

  // ---------------------------------------------------------------- AYAT
  const JENIS_AYAT = {
    penyata: ['Adik saya berumur lima tahun.', 'Kami tinggal di kampung.', 'Kereta itu berwarna merah.', 'Murid-murid sedang belajar.', 'Datuk menanam pokok durian.', 'Hari ini hari Selasa.'],
    tanya: ['Siapakah nama awak?', 'Bilakah cuti sekolah bermula?', 'Adakah awak sudah makan?', 'Di manakah pejabat pos?', 'Mengapakah dia menangis?', 'Bolehkah saya masuk?'],
    perintah: ['Tutup pintu itu.', 'Jangan bising di perpustakaan.', 'Sila beratur dengan kemas.', 'Tolong ambilkan buku saya.', 'Buang sampah ke dalam tong.', 'Usah bermain di tepi jalan.'],
    seruan: ['Wah, indahnya pemandangan ini!', 'Aduh, sakitnya gigi saya!', 'Amboi, cantiknya baju awak!', 'Syabas, awak telah berjaya!', 'Cis, berani kamu mencuri!', 'Oh, malangnya nasib budak itu!'],
  };
  const NAMA_JENIS = { penyata: 'ayat penyata', tanya: 'ayat tanya', perintah: 'ayat perintah', seruan: 'ayat seruan' };
  const SEBAB_JENIS = { penyata: 'Ayat penyata memberitahu sesuatu dan berakhir dengan noktah (.).', tanya: 'Ayat tanya bertanyakan sesuatu dan berakhir dengan tanda soal (?).', perintah: 'Ayat perintah menyuruh, melarang, meminta atau mempersilakan.', seruan: 'Ayat seruan bermula dengan kata seru dan berakhir dengan tanda seru (!).' };
  // [subjek, predikat]
  const SP = [['Murid rajin itu', 'membaca buku di perpustakaan'], ['Kucing kesayangan saya', 'tidur di atas sofa'], ['Rumah batu itu', 'sangat besar'], ['Bapa Aina', 'guru sekolah rendah'], ['Budak-budak itu', 'bermain layang-layang'], ['Kedai runcit Pak Mat', 'di hujung jalan'], ['Cikgu Suria', 'mengajar kami menyanyi'], ['Pokok kelapa itu', 'tinggi']];
  // [biasa, songsang, salah]
  const SONGSANG = [
    ['Adik saya rajin membaca.', 'Rajin membaca adik saya.'], ['Pemandangan di pantai itu indah sungguh.', 'Indah sungguh pemandangan di pantai itu.'], ['Suara penyanyi itu merdu sekali.', 'Merdu sekali suara penyanyi itu.'], ['Hadiah ini untuk ibu.', 'Untuk ibu hadiah ini.'], ['Orang itu guru saya.', 'Guru saya orang itu.'], ['Rumah nenek di tepi sungai.', 'Di tepi sungai rumah nenek.'], ['Budak itu berani sungguh.', 'Berani sungguh budak itu.'], ['Rombongan itu sudah tiba.', 'Sudah tiba rombongan itu.'],
  ];
  // [ayat 1, ayat 2, jawapan, salah x3, jenis, tahun]
  const CANTUM = [
    ['Ali makan nasi.', 'Ali minum air.', 'Ali makan nasi dan minum air.', ['Ali makan nasi atau minum air.', 'Ali makan nasi kerana minum air.', 'Ali dan makan nasi minum air.'], 'gabungan', 1],
    ['Siti suka bernyanyi.', 'Siti tidak suka menari.', 'Siti suka bernyanyi tetapi tidak suka menari.', ['Siti suka bernyanyi kerana tidak suka menari.', 'Siti suka bernyanyi atau tidak suka menari.', 'Tetapi Siti suka bernyanyi tidak suka menari.'], 'gabungan', 1],
    ['Abu demam.', 'Abu tidak hadir ke sekolah.', 'Abu tidak hadir ke sekolah kerana demam.', ['Abu demam kerana tidak hadir ke sekolah.', 'Abu demam tetapi tidak hadir ke sekolah.', 'Kerana Abu tidak hadir ke sekolah demam.'], 'pancangan', 2],
    ['Budak itu menangis.', 'Budak itu kehilangan mainan.', 'Budak yang menangis itu kehilangan mainan.', ['Budak itu yang menangis kehilangan mainan.', 'Budak itu menangis supaya kehilangan mainan.', 'Yang budak itu menangis kehilangan mainan.'], 'pancangan', 3],
    ['Lelaki itu memakai cermin mata.', 'Lelaki itu jiran saya.', 'Lelaki yang memakai cermin mata itu jiran saya.', ['Lelaki itu yang jiran saya memakai cermin mata.', 'Lelaki memakai cermin mata supaya jiran saya.', 'Yang lelaki itu memakai cermin mata jiran saya.'], 'pancangan', 4],
    ['Hujan turun dengan lebat.', 'Mereka meneruskan perlawanan.', 'Mereka meneruskan perlawanan walaupun hujan turun dengan lebat.', ['Mereka meneruskan perlawanan supaya hujan turun dengan lebat.', 'Mereka meneruskan perlawanan agar hujan turun dengan lebat.', 'Walaupun mereka meneruskan perlawanan hujan turun dengan lebat.'], 'pancangan', 4],
    ['Kakak belajar bersungguh-sungguh.', 'Kakak mahu berjaya.', 'Kakak belajar bersungguh-sungguh supaya berjaya.', ['Kakak belajar bersungguh-sungguh walaupun berjaya.', 'Kakak berjaya supaya belajar bersungguh-sungguh.', 'Supaya kakak belajar bersungguh-sungguh berjaya.'], 'pancangan', 3],
    ['Ibu memasak di dapur.', 'Ayah membasuh kereta di halaman.', 'Ibu memasak di dapur sementara ayah membasuh kereta di halaman.', ['Ibu memasak di dapur supaya ayah membasuh kereta di halaman.', 'Ibu memasak di dapur atau ayah membasuh kereta di halaman.', 'Sementara ibu memasak ayah di dapur membasuh kereta.'], 'gabungan', 4],
  ];
  const TUNGGAL = [['Adik membaca buku.', 1], ['Kereta itu mahal.', 1], ['Mereka bermain bola di padang.', 1], ['Encik Wong seorang peguam.', 1], ['Nenek menyiram pokok bunga.', 1], ['Kapal itu belayar ke Labuan.', 1], ['Ali membaca buku dan Abu menulis surat.', 0], ['Dia rajin tetapi adiknya malas.', 0], ['Kami tidak pergi kerana hujan turun.', 0], ['Budak yang jatuh itu menangis.', 0], ['Ibu memasak sementara kakak mengemas rumah.', 0], ['Jika hujan turun, kami akan pulang.', 0]];
  // [ayat, kepingan]
  const SUSUN = [
    ['Adik minum susu', ['Susu minum adik', 'Adik susu minum', 'Minum adik susu'], 1], ['Kucing itu makan ikan', ['Ikan makan kucing itu', 'Kucing ikan itu makan', 'Makan itu kucing ikan'], 1], ['Ayah membaca surat khabar', ['Surat khabar membaca ayah', 'Ayah surat membaca khabar', 'Membaca ayah surat khabar'], 1], ['Kakak menyiram pokok bunga', ['Pokok bunga menyiram kakak', 'Kakak pokok menyiram bunga', 'Menyiram kakak bunga pokok'], 1], ['Saya pergi ke sekolah', ['Sekolah pergi ke saya', 'Saya ke pergi sekolah', 'Pergi sekolah saya ke'], 1], ['Burung itu terbang tinggi', ['Terbang itu burung tinggi', 'Burung terbang itu tinggi', 'Itu tinggi burung terbang'], 1], ['Ibu membeli ikan di pasar', ['Pasar membeli ikan di ibu', 'Ibu ikan membeli pasar di', 'Di ibu pasar membeli ikan'], 1], ['Kami bermain bola di padang', ['Padang bermain bola di kami', 'Kami bola bermain padang di', 'Bermain di kami bola padang'], 1],
    ['Murid-murid membersihkan kelas mereka', ['Kelas mereka membersihkan murid-murid', 'Murid-murid kelas membersihkan mereka', 'Membersihkan mereka murid-murid kelas'], 2], ['Nelayan itu menangkap ikan di laut', ['Laut itu menangkap nelayan di ikan', 'Nelayan ikan itu menangkap laut di', 'Ikan itu menangkap nelayan di laut'], 2], ['Datuk menanam pokok durian di kebun', ['Pokok durian menanam datuk di kebun', 'Datuk pokok menanam kebun durian di', 'Kebun menanam datuk durian di pokok'], 2], ['Guru besar menyampaikan hadiah kepada pemenang', ['Hadiah menyampaikan guru besar kepada pemenang', 'Guru besar hadiah menyampaikan pemenang kepada', 'Kepada guru besar pemenang menyampaikan hadiah'], 3], ['Pasukan bomba memadamkan kebakaran itu dengan pantas', ['Kebakaran itu memadamkan pasukan bomba dengan pantas', 'Pasukan bomba kebakaran memadamkan pantas dengan itu', 'Dengan pasukan bomba pantas memadamkan itu kebakaran'], 3],
  ];
  // [ayat tanpa tanda akhir, tanda, sebab]
  const BACA = [
    ['Siapakah nama guru awak', '?', 'Ayat tanya berakhir dengan tanda soal.'], ['Saya suka makan nasi goreng', '.', 'Ayat penyata berakhir dengan noktah.'], ['Wah, cantiknya pelangi itu', '!', 'Ayat seruan berakhir dengan tanda seru.'], ['Di manakah awak tinggal', '?', 'Ayat tanya berakhir dengan tanda soal.'], ['Kakak saya seorang jururawat', '.', 'Ayat penyata berakhir dengan noktah.'], ['Aduh, panasnya air ini', '!', 'Ayat seruan berakhir dengan tanda seru.'], ['Bilakah ayah akan pulang', '?', 'Ayat tanya berakhir dengan tanda soal.'], ['Kami bermain di taman', '.', 'Ayat penyata berakhir dengan noktah.'], ['Amboi, segaknya awak hari ini', '!', 'Ayat seruan berakhir dengan tanda seru.'], ['Adakah kucing itu lapar', '?', 'Ayat tanya berakhir dengan tanda soal.'],
  ];
  // [betul, salah x3]
  const TANDA_BACA = [
    ['Ibu membeli ikan, sayur dan telur.', ['Ibu membeli, ikan sayur dan telur.', 'Ibu membeli ikan sayur, dan, telur.', 'Ibu, membeli ikan sayur dan telur.'], 'Tanda koma memisahkan perkara dalam senarai.'],
    ['"Jangan bising!" kata cikgu.', ['Jangan bising! kata cikgu."', '"Jangan bising! kata cikgu.', 'Jangan "bising!" kata cikgu.'], 'Tanda petik mengapit kata-kata yang diucapkan.'],
    ['Pada hari Isnin, kami berhimpun di dewan.', ['pada hari isnin, kami berhimpun di dewan.', 'Pada hari isnin, Kami berhimpun di Dewan.', 'Pada, hari Isnin kami berhimpun di dewan'], 'Huruf besar digunakan pada awal ayat dan nama hari.'],
    ['Ali tinggal di Kuala Terengganu.', ['ali tinggal di Kuala Terengganu.', 'Ali tinggal di kuala terengganu.', 'Ali Tinggal Di Kuala terengganu.'], 'Nama orang dan nama tempat bermula dengan huruf besar.'],
    ['"Apakah khabar?" tanya Mei.', ['"Apakah khabar" tanya Mei?', 'Apakah khabar?" tanya Mei.', '"Apakah khabar. tanya Mei"'], 'Tanda soal dan tanda petik mengapit soalan yang diucapkan.'],
    ['Cikgu Rohana mengajar Bahasa Melayu.', ['cikgu rohana mengajar Bahasa Melayu.', 'Cikgu Rohana mengajar bahasa melayu', 'Cikgu rohana Mengajar bahasa Melayu.'], 'Nama khas dan nama bahasa bermula dengan huruf besar.'],
  ];

  // ---------------------------------------------------------------- EJAAN (betul|salah;salah;salah)
  const EJA = `1-2|sekolah|sekola;skolah;sekolar
    1-2|cikgu|cigu;cikku;ciggu
    1-2|kawan|kawen;kawwan;kauan
    1-2|rumah|rumeh;romah;ruma
    2-3|hospital|hospitel;hosepital;hospitol
    2-3|perpustakaan|perpustakan;prepustakaan;perpustekaan
    2-3|terima kasih|terimakasih;trima kasih;terima kaseh
    2-4|basikal|besikal;basikel;basekal
    2-4|motosikal|motorsikal;motosikel;motorsikel
    2-4|nasihat|nasehat;nasihad;naseihat
    3-5|jadual|jadwal;jaduel;jaduwal
    3-5|mesyuarat|mesuarat;mesyuwarat;meshuarat
    3-5|syarikat|sharikat;sarikat;syerikat
    3-6|khemah|kemah;khimah;khemar
    3-6|peperiksaan|pepereksaan;periperiksaan;peperiksan
    3-6|aktiviti|activiti;aktibiti;aktivitie
    3-6|restoran|restauran;restoren;resetoran
    4-6|kualiti|kwaliti;kualitie;quality
    4-6|jenayah|jinayah;jenaya;jenaiyah
    4-6|khidmat|kidmat;khitmad;khidmad
    4-6|universiti|univercity;universeti;uneversiti
    4-6|teknologi|technologi;tekonologi;teknoloji
    4-6|persekitaran|persekitran;pesekitaran;persekiteran
    5-6|bersungguh-sungguh|bersunguh-sunguh;bersungguh sungguh;ber sungguh-sungguh
    5-6|kreatif|creatif;kriatif;kreatip
    5-6|anugerah|anugerh;anugrah;anugherah
    5-6|sistem|system;sestem;sistim
    5-6|tahniah|tahnia;taniah;tahniyah
    2-6|televisyen|televisen;televisyan;talivisyen
    3-6|ijazah|izajah;ijazar;ijaza`.split('\n').map((l) => { const [y, a, w] = l.trim().split('|'); const [y1, y2] = y.split('-').map(Number); return { y1, y2, a, w: w.split(';') }; });
  // ayat dengan satu kesalahan: [ayat, kata salah, pembetulan, sebab, tahun]
  const SUNTING = [
    ['Meja itu dibuat dari kayu.', 'dari', 'daripada', '"Daripada" digunakan bagi asal bahan.', 3], ['Ayah pergi di pejabat.', 'di', 'ke', '"Ke" menunjukkan arah atau tempat yang dituju.', 2], ['Ramai murid-murid hadir ke dewan.', 'murid-murid', 'murid', '"Ramai" sudah bermaksud banyak, maka kata ganda tidak diperlukan.', 3], ['Dia tidak guru sekolah ini.', 'tidak', 'bukan', '"Bukan" menafikan kata nama.', 3], ['Hadiah itu diberikan ke Ali.', 'ke', 'kepada', '"Kepada" digunakan bagi manusia.', 3], ['Kuala Lumpur adalah ibu negara Malaysia.', 'adalah', 'ialah', '"Ialah" digunakan sebelum frasa nama.', 4], ['Dua orang kucing tidur di situ.', 'orang', 'ekor', 'Penjodoh bilangan bagi haiwan ialah "ekor".', 1], ['Sultan berangkat tiba. Beliau disambut rakyat.', 'Beliau', 'Baginda', '"Baginda" digunakan bagi raja.', 4], ['Kita akan pergi ke zoo semalam.', 'akan', 'telah', '"Semalam" menunjukkan perbuatan yang sudah berlaku.', 3], ['Ali lebih tinggi dari Abu.', 'dari', 'daripada', '"Daripada" digunakan bagi perbandingan.', 3], ['Gunung itu paling tinggi sekali di Malaysia.', 'paling tinggi sekali', 'paling tinggi', '"Paling" dan "sekali" tidak digunakan serentak.', 4], ['Para-para guru sedang bermesyuarat.', 'Para-para', 'Para', '"Para" sudah menunjukkan ramai orang; "para-para" bermaksud rak di dapur.', 5], ['Laporan ini adalah merupakan hasil kajian kami.', 'adalah merupakan', 'merupakan', '"Adalah" dan "merupakan" tidak boleh digunakan bersama.', 5], ['Banyak penduduk kampung menghadiri kenduri itu.', 'Banyak', 'Ramai', '"Ramai" digunakan bagi manusia; "banyak" bagi benda dan haiwan.', 3], ['Ibu membeli sebuah baju.', 'sebuah', 'sehelai', 'Penjodoh bilangan bagi baju ialah "helai".', 1], ['Kakak menyapu lantai dengan sebiji penyapu.', 'sebiji', 'sebatang', 'Penjodoh bilangan bagi penyapu ialah "batang".', 2],
  ];

  // ---------------------------------------------------------------- PERIBAHASA [teks, jenis, maksud, tahun, kumpulan, situasi]
  const PERI = [
    ['ringan tulang', 'simpulan bahasa', 'rajin bekerja', 2, 'rajin', 'Aina selalu membantu ibunya mengemas rumah tanpa disuruh.'],
    ['berat tulang', 'simpulan bahasa', 'malas bekerja', 2, 'malas', 'Samad lebih suka berbaring daripada membantu keluarganya.'],
    ['kaki ayam', 'simpulan bahasa', 'tidak memakai kasut', 2, 'ayam', 'Abu berjalan di halaman tanpa memakai selipar.'],
    ['buah tangan', 'simpulan bahasa', 'hadiah yang dibawa ketika berkunjung atau pulang dari sesuatu tempat', 2, 'hadiah', 'Mak long membawa sekotak kuih apabila datang ke rumah kami.'],
    ['makan angin', 'simpulan bahasa', 'bersiar-siar', 2, 'siar', 'Keluarga Mei bersiar-siar di Cameron Highlands pada cuti sekolah.'],
    ['anak emas', 'simpulan bahasa', 'orang yang paling disayangi', 2, 'sayang', 'Datuk sangat menyayangi Lina berbanding dengan cucu yang lain.'],
    ['cahaya mata', 'simpulan bahasa', 'anak', 2, 'anak', 'Pasangan itu baru dikurniakan seorang bayi perempuan.'],
    ['murah hati', 'simpulan bahasa', 'suka memberi atau menderma', 2, 'derma', 'Encik Tan selalu menderma kepada rumah anak yatim.'],
    ['tangkai jering', 'simpulan bahasa', 'sangat kedekut', 3, 'kedekut', 'Encik Karim enggan menderma walaupun satu sen.'],
    ['panjang tangan', 'simpulan bahasa', 'suka mencuri', 3, 'curi', 'Barang di kedai itu sering hilang selepas lelaki itu datang.'],
    ['berat mulut', 'simpulan bahasa', 'pendiam atau tidak suka bercakap', 3, 'diam', 'Murid baharu itu jarang sekali bercakap di dalam kelas.'],
    ['besar kepala', 'simpulan bahasa', 'degil dan tidak mahu mendengar nasihat', 3, 'degil', 'Sudah banyak kali dinasihati, tetapi Borhan tetap tidak mahu mendengar kata.'],
    ['kaki bangku', 'simpulan bahasa', 'tidak pandai bermain bola', 3, 'bola', 'Setiap kali Hafiz menendang, bola itu tersasar.'],
    ['otak cair', 'simpulan bahasa', 'sangat pandai', 3, 'pandai', 'Sekali diajar, Kavita terus memahami semua soalan Matematik.'],
    ['buah fikiran', 'simpulan bahasa', 'pendapat atau idea', 3, 'idea', 'Ketua kelas meminta setiap rakannya memberikan cadangan.'],
    ['tangan kosong', 'simpulan bahasa', 'tidak membawa atau mendapat apa-apa', 3, 'kosong', 'Pak Usop memancing sehari suntuk tetapi tidak mendapat seekor ikan pun.'],
    ['lidah bercabang', 'simpulan bahasa', 'kata-katanya tidak boleh dipercayai', 4, 'dusta', 'Semalam dia berkata lain, hari ini dia berkata lain pula.'],
    ['ambil hati', 'simpulan bahasa', 'melakukan sesuatu untuk menyenangkan hati orang', 4, 'ambil', 'Rahim mengurut bahu datuknya supaya datuknya gembira.'],
    ['seperti lipas kudung', 'perumpamaan', 'sangat cekap dan pantas bekerja', 4, 'cekap', 'Mak Jah menyiapkan sepuluh hidangan dalam masa sejam.'],
    ['lintah darat', 'simpulan bahasa', 'orang yang meminjamkan wang dengan bunga yang tinggi', 5, 'lintah', 'Lelaki itu memaksa peminjamnya membayar berkali-kali ganda.'],
    ['tulang belakang', 'simpulan bahasa', 'orang yang menjadi harapan atau sumber kekuatan', 5, 'harapan', 'Sejak ayahnya sakit, Hashim menanggung seluruh keluarganya.'],
    ['seperti anjing dengan kucing', 'perumpamaan', 'selalu bergaduh', 3, 'gaduh', 'Dua beradik itu asyik bertengkar apabila bersama-sama.'],
    ['bagai aur dengan tebing', 'perumpamaan', 'saling membantu', 3, 'tolong', 'Penduduk kampung itu sentiasa membantu antara satu sama lain.'],
    ['seperti isi dengan kuku', 'perumpamaan', 'hubungan yang sangat rapat', 4, 'rapat', 'Ani dan Mei bersahabat sejak kecil dan tidak dapat dipisahkan.'],
    ['seperti cacing kepanasan', 'perumpamaan', 'gelisah dan tidak senang duduk', 4, 'gelisah', 'Hamid mundar-mandir menunggu keputusan peperiksaannya.'],
    ['seperti cendawan tumbuh selepas hujan', 'perumpamaan', 'terlalu banyak pada sesuatu masa', 4, 'banyak', 'Gerai makanan muncul di merata-rata tempat pada bulan Ramadan.'],
    ['seperti kacang lupakan kulit', 'perumpamaan', 'orang yang melupakan asal usul atau jasa orang lain', 4, 'jasa', 'Setelah kaya, Halim tidak lagi mengendahkan orang yang pernah membantunya.'],
    ['bagai pinang dibelah dua', 'perumpamaan', 'pasangan yang sama cantik dan sepadan', 4, 'sepadan', 'Pengantin lelaki dan pengantin perempuan itu kelihatan sungguh secocok.'],
    ['bagai menatang minyak yang penuh', 'perumpamaan', 'menjaga atau mendidik anak dengan penuh kasih sayang', 5, 'jaga', 'Puan Salmi menjaga anak tunggalnya dengan sangat teliti dan penuh kasih.'],
    ['seperti katak di bawah tempurung', 'perumpamaan', 'orang yang cetek pengetahuan atau pengalaman', 5, 'cetek', 'Dia tidak mengetahui perkembangan dunia luar kerana tidak pernah membaca atau mengembara.'],
    ['bagai mencurah air ke daun keladi', 'perumpamaan', 'nasihat yang sia-sia', 5, 'sia', 'Puas ibu menasihati Rizal, namun dia tetap mengulangi kesalahannya.'],
    ['sediakan payung sebelum hujan', 'peribahasa', 'bersiap sedia sebelum sesuatu yang buruk berlaku', 4, 'sedia', 'Encik Lim menyimpan wang kecemasan sejak muda.'],
    ['bersatu teguh, bercerai roboh', 'peribahasa', 'bersatu menjadikan kita kuat, berpecah belah membawa kemusnahan', 4, 'satu', 'Pasukan itu kalah kerana setiap pemain mementingkan diri sendiri.'],
    ['sikit-sikit, lama-lama jadi bukit', 'peribahasa', 'usaha sedikit demi sedikit akhirnya membawa hasil yang banyak', 3, 'jimat', 'Sofia menabung lima puluh sen setiap hari dan kini tabungnya sudah penuh.'],
    ['di mana ada kemahuan, di situ ada jalan', 'peribahasa', 'orang yang bersungguh-sungguh akan mendapat cara untuk berjaya', 4, 'usaha', 'Walaupun hidup susah, Ramesh mencari jalan untuk terus belajar sehingga ke universiti.'],
    ['berat sama dipikul, ringan sama dijinjing', 'peribahasa', 'bersama-sama dalam susah dan senang', 5, 'tolong', 'Jiran-jiran itu bersama-sama menghadapi susah dan senang.'],
    ['melentur buluh biarlah dari rebungnya', 'peribahasa', 'mendidik anak hendaklah sejak kecil', 5, 'didik', 'Encik Azman mengajar anaknya menunaikan tanggungjawab sejak berumur lima tahun.'],
    ['sudah terhantuk baru tengadah', 'peribahasa', 'beringat hanya setelah mendapat susah', 5, 'sesal', 'Selepas basikalnya dicuri, barulah Zaki membeli kunci.'],
    ['ada udang di sebalik batu', 'peribahasa', 'ada maksud yang tersembunyi', 5, 'maksud', 'Tiba-tiba sahaja dia baik dengan saya kerana mahu meminjam wang.'],
    ['kalau tidak dipecahkan ruyung, manakan dapat sagunya', 'peribahasa', 'tidak akan berjaya tanpa usaha', 6, 'usaha', 'Kalau mahu mendapat keputusan cemerlang, kamu mesti berusaha.'],
    ['genggam bara api biar sampai jadi arang', 'peribahasa', 'melakukan pekerjaan yang sukar dengan sabar sehingga berjaya', 6, 'usaha', 'Walaupun kerja itu sangat susah, Pak Daud meneruskannya sehingga selesai.'],
    ['yang dikejar tidak dapat, yang dikendong berciciran', 'peribahasa', 'inginkan sesuatu yang lebih, tetapi yang sudah ada pula hilang', 6, 'rugi', 'Dia berhenti kerja kerana mahukan kerja lain, tetapi akhirnya kedua-duanya terlepas.'],
    ['masuk kandang kambing mengembek, masuk kandang kerbau menguak', 'peribahasa', 'pandai menyesuaikan diri dengan tempat dan keadaan', 6, 'sesuai', 'Apabila tinggal di Kelantan, Siva cepat mempelajari loghat dan budaya di sana.'],
    ['hujan emas di negeri orang, hujan batu di negeri sendiri', 'peribahasa', 'walau semewah mana pun tempat orang, negeri sendiri lebih baik', 6, 'negeri', 'Walaupun bergaji besar di luar negara, Doktor Lee tetap mahu pulang berkhidmat di Malaysia.'],
  ].map(([p, j, m, y, g, s]) => ({ p, j, m, y, g, s }));

  // ---------------------------------------------------------------- PEMAHAMAN
  // soalan: [soalan, jawapan, salah x3, sebab, kbat?]
  const FAHAM = {
    1: [
      { t: 'Kucing Saya', p: 'Saya ada seekor kucing. Namanya Si Putih. Si Putih suka makan ikan. Pada waktu malam, Si Putih tidur di dalam bakul.', q: [
        ['Apakah nama kucing itu?', 'Si Putih', ['Si Comel', 'Si Hitam', 'Si Tompok'], 'Ayat kedua: "Namanya Si Putih."'], ['Apakah makanan kesukaan Si Putih?', 'ikan', ['roti', 'nasi', 'epal'], 'Ayat ketiga: "Si Putih suka makan ikan."'], ['Di manakah Si Putih tidur?', 'di dalam bakul', ['di atas katil', 'di bawah meja', 'di atas pokok'], 'Ayat keempat: "tidur di dalam bakul."'], ['Pada pendapat awak, apakah warna Si Putih?', 'putih', ['hitam', 'merah', 'hijau'], 'Namanya "Si Putih", maka kucing itu mungkin berwarna putih.', 1]] },
      { t: 'Di Taman', p: 'Pada hari Ahad, Aina pergi ke taman bersama ayah dan ibu. Aina bermain buaian. Ayah membaca buku. Ibu menyediakan roti untuk mereka makan.', q: [
        ['Bilakah Aina pergi ke taman?', 'pada hari Ahad', ['pada hari Isnin', 'pada waktu malam', 'pada hari Jumaat'], 'Ayat pertama: "Pada hari Ahad".'], ['Apakah yang Aina main?', 'buaian', ['bola', 'layang-layang', 'basikal'], 'Ayat kedua: "Aina bermain buaian."'], ['Siapakah yang membaca buku?', 'ayah', ['ibu', 'Aina', 'datuk'], 'Ayat ketiga: "Ayah membaca buku."'], ['Berapakah orang yang pergi ke taman?', 'tiga orang', ['dua orang', 'empat orang', 'lima orang'], 'Aina + ayah + ibu = tiga orang.', 1]] },
      { t: 'Hari Hujan', p: 'Hari ini hujan turun. Rizal membawa payung biru. Kawannya, Kumar, tidak membawa payung. Rizal berkongsi payung dengan Kumar.', q: [
        ['Apakah warna payung Rizal?', 'biru', ['merah', 'kuning', 'hitam'], 'Ayat kedua: "payung biru".'], ['Siapakah kawan Rizal?', 'Kumar', ['Aina', 'Ali', 'Mei'], 'Ayat ketiga: "Kawannya, Kumar".'], ['Bagaimanakah cuaca hari ini?', 'hujan', ['panas terik', 'berjerebu', 'bersalji'], 'Ayat pertama: "Hari ini hujan turun."'], ['Rizal ialah budak yang ___.', 'baik hati', ['kedekut', 'malas', 'sombong'], 'Dia berkongsi payung, maka dia baik hati.', 1]] },
    ],
    2: [
      { t: 'Kebun Datuk', p: 'Datuk mempunyai sebuah kebun di belakang rumah. Di kebun itu, datuk menanam cili, bayam dan tomato. Setiap pagi, datuk menyiram tanamannya. Pada hujung minggu, saya membantu datuk mencabut rumput. Hasil kebun itu datuk berikan kepada jiran-jiran.', q: [
        ['Di manakah kebun datuk?', 'di belakang rumah', ['di tepi sungai', 'di hadapan sekolah', 'di atas bukit'], 'Ayat pertama: "di belakang rumah".'], ['Antara berikut, yang manakah tidak ditanam oleh datuk?', 'jagung', ['cili', 'bayam', 'tomato'], 'Datuk menanam cili, bayam dan tomato sahaja.'], ['Bilakah datuk menyiram tanaman?', 'setiap pagi', ['setiap petang', 'pada hujung minggu', 'pada waktu malam'], 'Ayat ketiga: "Setiap pagi".'], ['Apakah nilai yang ditunjukkan oleh datuk apabila memberikan hasil kebunnya kepada jiran?', 'murah hati', ['tamak', 'penakut', 'cuai'], 'Memberi kepada orang lain menunjukkan sikap murah hati.', 1]] },
      { t: 'Gigi Adik', p: 'Adik suka makan gula-gula, tetapi dia malas memberus gigi. Pada suatu malam, adik menangis kerana giginya sakit. Keesokan harinya, ibu membawa adik ke klinik gigi. Doktor gigi menasihati adik supaya memberus gigi dua kali sehari.', q: [
        ['Mengapakah adik menangis?', 'kerana giginya sakit', ['kerana dimarahi ibu', 'kerana jatuh', 'kerana lapar'], 'Ayat kedua: "adik menangis kerana giginya sakit".'], ['Ke manakah ibu membawa adik?', 'ke klinik gigi', ['ke sekolah', 'ke kedai', 'ke taman'], 'Ayat ketiga menyatakan "ke klinik gigi".'], ['Berapa kalikah adik perlu memberus gigi dalam sehari?', 'dua kali', ['sekali', 'lima kali', 'sepuluh kali'], 'Ayat terakhir: "dua kali sehari".'], ['Mengapakah gigi adik sakit?', 'Adik makan gula-gula dan malas memberus gigi.', ['Adik pergi ke klinik gigi.', 'Adik memberus gigi setiap hari.', 'Adik menangis pada waktu malam.'], 'Gula-gula dan gigi yang tidak diberus boleh merosakkan gigi.', 1]] },
      { t: 'Semut dan Merpati', p: 'Seekor semut terjatuh ke dalam sungai. Seekor merpati ternampak semut itu lalu menjatuhkan sehelai daun. Semut naik ke atas daun dan selamat. Pada hari yang lain, seorang pemburu cuba menembak merpati. Semut menggigit kaki pemburu itu. Merpati pun sempat terbang.', q: [
        ['Apakah yang dijatuhkan oleh merpati?', 'sehelai daun', ['sebatang ranting', 'sebiji batu', 'seutas tali'], 'Ayat kedua: "menjatuhkan sehelai daun".'], ['Siapakah yang cuba menembak merpati?', 'pemburu', ['nelayan', 'petani', 'semut'], 'Ayat keempat menyebut "seorang pemburu".'], ['Apakah yang dilakukan oleh semut untuk membantu merpati?', 'menggigit kaki pemburu', ['menjerit kuat', 'menjatuhkan daun', 'terbang tinggi'], 'Ayat kelima menyatakan perbuatan semut.'], ['Apakah pengajaran cerita ini?', 'Kita hendaklah membalas budi orang.', ['Kita hendaklah bermain di sungai.', 'Kita boleh menggigit orang.', 'Kita tidak perlu berkawan.'], 'Semut membalas budi merpati yang pernah menolongnya.', 1]] },
    ],
    3: [
      { t: 'Gotong-royong Perdana', p: 'Pada hari Sabtu yang lalu, penduduk Taman Harmoni mengadakan gotong-royong. Seramai lapan puluh orang penduduk menyertai aktiviti itu. Kaum lelaki membersihkan longkang yang tersumbat, manakala kaum wanita menyediakan jamuan. Kanak-kanak pula mengutip sampah di taman permainan. Pada pukul 11.00 pagi, kerja mereka selesai dan mereka menikmati jamuan bersama-sama.', q: [
        ['Berapakah penduduk yang menyertai gotong-royong itu?', 'lapan puluh orang', ['lapan belas orang', 'lapan ratus orang', 'sebelas orang'], 'Ayat kedua: "Seramai lapan puluh orang".'], ['Apakah tugas kaum lelaki?', 'membersihkan longkang', ['menyediakan jamuan', 'mengutip sampah', 'mengecat dewan'], 'Ayat ketiga menyatakan tugas kaum lelaki.'], ['Siapakah yang mengutip sampah?', 'kanak-kanak', ['kaum lelaki', 'kaum wanita', 'pekerja majlis'], 'Ayat keempat: "Kanak-kanak pula mengutip sampah".'], ['Apakah kesannya jika longkang dibiarkan tersumbat?', 'Air bertakung dan nyamuk membiak.', ['Udara menjadi segar.', 'Taman menjadi cantik.', 'Penduduk menjadi sihat.'], 'Air bertakung ialah tempat nyamuk membiak dan boleh menyebabkan banjir kilat.', 1], ['Maksud perkataan "tersumbat" ialah ___.', 'tertutup sehingga tidak dapat mengalir', ['terbuka luas', 'bersih dan kemas', 'mengalir dengan deras'], 'Longkang yang tersumbat tidak dapat mengalirkan air.']] },
      { t: 'Penyu Belimbing', p: 'Penyu belimbing ialah penyu yang terbesar di dunia. Haiwan ini mendapat namanya kerana bentuk badannya yang berbucu seperti buah belimbing. Penyu belimbing naik ke pantai untuk bertelur pada waktu malam. Makanan utamanya ialah obor-obor. Kini, bilangan penyu ini semakin berkurang kerana telurnya diambil manusia dan lautnya tercemar.', q: [
        ['Mengapakah penyu ini dinamakan penyu belimbing?', 'Bentuk badannya berbucu seperti belimbing.', ['Penyu ini makan belimbing.', 'Warnanya kuning.', 'Penyu ini tinggal di pokok belimbing.'], 'Ayat kedua menerangkan asal namanya.'], ['Apakah makanan utama penyu belimbing?', 'obor-obor', ['buah belimbing', 'rumput', 'telur'], 'Ayat keempat menyatakan makanannya.'], ['Bilakah penyu belimbing naik ke pantai untuk bertelur?', 'pada waktu malam', ['pada waktu tengah hari', 'pada waktu pagi', 'setiap petang'], 'Ayat ketiga: "pada waktu malam".'], ['Mengapakah kita tidak boleh membuang beg plastik ke laut?', 'Penyu mungkin tersalah makan plastik yang kelihatan seperti obor-obor.', ['Penyu suka bermain dengan plastik.', 'Plastik menjadikan laut bersih.', 'Plastik ialah makanan ikan.'], 'Beg plastik lut sinar menyerupai obor-obor, iaitu makanan penyu.', 1]] },
      { t: 'Tabung Farid', p: 'Farid mahu membeli sebuah basikal yang berharga RM200. Ayahnya menasihatinya supaya menabung. Setiap hari, Farid menyimpan RM1 daripada wang sakunya. Dia juga membantu Pak Leman di kedai pada hujung minggu dan menerima upah. Selepas enam bulan, Farid berjaya membeli basikal itu dengan wangnya sendiri. Ayahnya berasa sangat bangga.', q: [
        ['Berapakah harga basikal yang diidamkan oleh Farid?', 'RM200', ['RM100', 'RM20', 'RM600'], 'Ayat pertama: "berharga RM200".'], ['Bagaimanakah Farid mendapat wang tambahan?', 'membantu Pak Leman di kedai', ['meminjam daripada kawan', 'menjual basikal lama', 'menjual kuih di sekolah'], 'Ayat keempat menyatakan Farid membantu di kedai.'], ['Berapa lamakah Farid menabung?', 'enam bulan', ['enam hari', 'enam minggu', 'enam tahun'], 'Ayat kelima: "Selepas enam bulan".'], ['Peribahasa yang sesuai dengan sikap Farid ialah ___.', 'sikit-sikit, lama-lama jadi bukit', ['seperti anjing dengan kucing', 'berat tulang', 'panjang tangan'], 'Farid menabung sedikit demi sedikit sehingga mencukupi.', 1]] },
    ],
    4: [
      { t: 'Kempen Kitar Semula', p: 'Kelab Alam Sekitar SK Seri Bayu telah melancarkan kempen kitar semula selama sebulan. Tiga tong diletakkan di kantin: tong biru untuk kertas, tong coklat untuk kaca, dan tong jingga untuk tin aluminium dan plastik. Pada akhir kempen, murid berjaya mengumpulkan 350 kilogram bahan kitar semula. Hasil jualannya sebanyak RM140 digunakan untuk membeli buku cerita bagi pusat sumber sekolah.', q: [
        ['Apakah bahan yang dimasukkan ke dalam tong biru?', 'kertas', ['kaca', 'plastik', 'tin aluminium'], 'Teks menyatakan "tong biru untuk kertas".'], ['Berapa lamakah kempen itu dijalankan?', 'sebulan', ['seminggu', 'setahun', 'sehari'], 'Ayat pertama: "selama sebulan".'], ['Untuk apakah hasil jualan bahan itu digunakan?', 'membeli buku cerita', ['membeli tong sampah', 'mengadakan jamuan', 'membayar guru'], 'Ayat terakhir menyatakan kegunaan hasil jualan.'], ['Botol jem kaca yang kosong perlu dimasukkan ke dalam ___.', 'tong coklat', ['tong biru', 'tong jingga', 'longkang'], 'Botol itu diperbuat daripada kaca, dan tong coklat untuk kaca.', 1], ['Apakah manfaat utama amalan kitar semula?', 'mengurangkan sampah dan menjimatkan sumber alam', ['menambahkan sampah', 'mengotorkan sekolah', 'membazirkan wang'], 'Bahan yang dikitar semula tidak dibuang sebagai sampah.', 1]] },
      { t: 'Wau Bulan', p: 'Wau bulan ialah sejenis layang-layang tradisional yang terkenal di Kelantan. Wau ini dinamakan wau bulan kerana ekornya berbentuk seperti bulan sabit. Rangkanya dibuat daripada buluh, manakala badannya dihiasi dengan corak bunga yang ditebuk daripada kertas berwarna. Pada zaman dahulu, wau dimainkan oleh petani selepas musim menuai padi. Kini, gambar wau menjadi lambang syarikat penerbangan negara.', q: [
        ['Mengapakah wau itu dinamakan wau bulan?', 'Ekornya berbentuk bulan sabit.', ['Wau itu diterbangkan ke bulan.', 'Wau itu dibuat pada waktu malam.', 'Wau itu berwarna putih.'], 'Ayat kedua menerangkan asal nama wau bulan.'], ['Rangka wau bulan dibuat daripada ___.', 'buluh', ['besi', 'plastik', 'rotan dan besi'], 'Ayat ketiga: "Rangkanya dibuat daripada buluh".'], ['Bilakah petani bermain wau pada zaman dahulu?', 'selepas musim menuai padi', ['semasa musim banjir', 'sebelum menanam padi', 'setiap malam'], 'Ayat keempat menyatakan masanya.'], ['Mengapakah petani bermain wau selepas musim menuai?', 'Mereka mempunyai masa lapang.', ['Mereka mahu menghalau burung.', 'Mereka mahu menjual padi.', 'Mereka tidak mempunyai sawah.'], 'Kerja di sawah sudah selesai, maka mereka mempunyai masa lapang.', 1]] },
      { t: 'Notis Pertandingan', p: '<b>PERTANDINGAN BERCERITA TAHAP DUA</b><br>Tarikh: 12 Mei (Rabu)<br>Masa: 9.00 pagi hingga 12.00 tengah hari<br>Tempat: Dewan Seri Cempaka<br>Syarat: Terbuka kepada murid Tahun 4, 5 dan 6. Masa bercerita tidak melebihi 5 minit.<br>Hadiah tempat pertama: RM50 dan sijil<br>Sila daftarkan nama kepada Cikgu Farhana sebelum 5 Mei.', q: [
        ['Di manakah pertandingan itu diadakan?', 'di Dewan Seri Cempaka', ['di kantin', 'di padang sekolah', 'di pusat sumber'], 'Lihat maklumat "Tempat".'], ['Siapakah yang boleh menyertai pertandingan ini?', 'murid Tahun 5', ['murid Tahun 1', 'murid Tahun 2', 'guru'], 'Pertandingan terbuka kepada murid Tahun 4, 5 dan 6.'], ['Kepada siapakah peserta perlu mendaftar?', 'Cikgu Farhana', ['guru besar', 'ketua darjah', 'hakim'], 'Lihat ayat terakhir notis.'], ['Aiman bercerita selama 7 minit. Apakah kesalahannya?', 'Dia melebihi had masa.', ['Dia tidak mendaftar.', 'Dia datang lewat.', 'Dia murid Tahun 4.'], 'Had masa bercerita ialah 5 minit; 7 minit melebihi had.', 1], ['Mei mendaftar pada 6 Mei. Adakah pendaftarannya diterima?', 'Tidak, kerana tarikh tutup sudah berlalu.', ['Ya, kerana pertandingan pada 12 Mei.', 'Ya, kerana dia murid Tahun 4.', 'Tidak, kerana dewan penuh.'], 'Pendaftaran mesti dibuat sebelum 5 Mei.', 1]] },
    ],
    5: [
      { t: 'Bahaya Media Sosial', p: 'Media sosial memudahkan kita berhubung dengan rakan dan mendapatkan maklumat. Walau bagaimanapun, penggunaannya perlu dikawal. Murid yang terlalu lama melayari media sosial sering mengabaikan pelajaran dan kurang tidur. Selain itu, terdapat juga orang yang tidak bertanggungjawab menggunakan media sosial untuk menipu. Oleh itu, murid tidak sepatutnya berkongsi maklumat peribadi seperti alamat rumah dan nombor telefon dengan orang yang tidak dikenali. Ibu bapa juga perlu memantau penggunaan gajet anak-anak mereka.', q: [
        ['Apakah kebaikan media sosial yang dinyatakan dalam petikan?', 'memudahkan kita berhubung', ['menyebabkan kurang tidur', 'menjadikan kita kaya', 'menggantikan sekolah'], 'Ayat pertama menyatakan kebaikannya.'], ['Apakah maklumat yang tidak patut dikongsi dengan orang yang tidak dikenali?', 'alamat rumah', ['tajuk buku', 'resipi makanan', 'cuaca hari ini'], 'Alamat rumah ialah maklumat peribadi.'], ['Perkataan "memantau" paling hampir maksudnya dengan ___.', 'mengawasi', ['membiarkan', 'membeli', 'melarang'], '"Memantau" bermaksud mengawasi atau memperhatikan.'], ['Apakah tindakan terbaik jika orang yang tidak dikenali meminta alamat rumah awak di Internet?', 'Tidak memberikannya dan memberitahu ibu bapa.', ['Memberikan alamat dengan segera.', 'Memberikan alamat rakan.', 'Berjumpa dengannya seorang diri.'], 'Maklumat peribadi mesti dilindungi dan orang dewasa perlu diberitahu.', 1]] },
      { t: 'Hutan Bakau', p: 'Hutan bakau tumbuh di kawasan pantai yang berlumpur. Akar pokok bakau yang berceracak dapat memerangkap lumpur dan mengurangkan hakisan pantai. Hutan ini juga menjadi tempat pembiakan ikan, udang dan ketam. Semasa tsunami melanda pada tahun 2004, hutan bakau membantu mengurangkan kekuatan ombak di beberapa kawasan. Malangnya, banyak hutan bakau ditebang untuk membuka kolam ternakan dan kawasan pembangunan.', q: [
        ['Di manakah hutan bakau tumbuh?', 'di kawasan pantai berlumpur', ['di puncak gunung', 'di padang pasir', 'di tengah bandar'], 'Ayat pertama menyatakan habitatnya.'], ['Apakah fungsi akar pokok bakau?', 'mengurangkan hakisan pantai', ['menghasilkan garam', 'menarik ombak', 'mencemarkan laut'], 'Ayat kedua menyatakan fungsi akar bakau.'], ['Antara berikut, yang manakah punca kemusnahan hutan bakau dalam petikan?', 'membuka kolam ternakan', ['pembiakan ketam', 'akar yang berceracak', 'air pasang'], 'Ayat terakhir menyatakan puncanya.'], ['Apakah kesan kepada nelayan jika hutan bakau dimusnahkan?', 'Hasil tangkapan ikan berkurang.', ['Hasil tangkapan bertambah.', 'Ombak menjadi tenang.', 'Harga bot menjadi murah.'], 'Hutan bakau ialah tempat pembiakan ikan; jika musnah, ikan berkurang.', 1]] },
      { t: 'Penyelamat Cilik', p: 'Loceng rehat baru sahaja berbunyi apabila Hakim terdengar jeritan dari arah kolam ikan sekolah. Dia bergegas ke sana dan ternampak seorang murid Tahun 1 tergelincir lalu terjatuh ke dalam kolam. Tanpa berlengah-lengah, Hakim menghulurkan sebatang galah kepada budak itu sambil menjerit meminta pertolongan. Cikgu Osman tiba dan membantu menarik budak itu ke tebing. Pada perhimpunan hari Isnin, Hakim menerima sijil penghargaan daripada guru besar.', q: [
        ['Bilakah kejadian itu berlaku?', 'pada waktu rehat', ['selepas sekolah', 'semasa perhimpunan', 'pada hujung minggu'], 'Ayat pertama: "Loceng rehat baru sahaja berbunyi".'], ['Apakah yang digunakan oleh Hakim untuk membantu mangsa?', 'sebatang galah', ['seutas tali', 'sebiji pelampung', 'sehelai tuala'], 'Ayat ketiga: "menghulurkan sebatang galah".'], ['Frasa "tanpa berlengah-lengah" bermaksud ___.', 'dengan segera', ['dengan perlahan', 'dengan marah', 'dengan gembira'], 'Tidak berlengah bermaksud bertindak dengan segera.'], ['Mengapakah tindakan Hakim menghulurkan galah lebih selamat daripada terjun ke dalam kolam?', 'Hakim sendiri tidak berisiko lemas.', ['Galah itu mahal.', 'Hakim takut basah.', 'Kolam itu tiada ikan.'], 'Penyelamat yang terjun mungkin turut menjadi mangsa.', 1]] },
    ],
    6: [
      { t: 'Tenaga Suria', p: 'Tenaga suria ialah tenaga yang diperoleh daripada cahaya matahari. Panel suria menukarkan cahaya matahari kepada tenaga elektrik. Malaysia sesuai menggunakan tenaga ini kerana menerima cahaya matahari sepanjang tahun. Berbeza dengan arang batu dan petroleum, tenaga suria boleh diperbaharui dan tidak membebaskan asap semasa menjana elektrik. Namun begitu, kos pemasangan panel suria masih tinggi dan penghasilannya berkurang apabila cuaca mendung.', q: [
        ['Mengapakah Malaysia sesuai menggunakan tenaga suria?', 'Malaysia menerima cahaya matahari sepanjang tahun.', ['Malaysia mempunyai banyak arang batu.', 'Malaysia mengalami musim sejuk.', 'Malaysia sentiasa mendung.'], 'Ayat ketiga menyatakan sebabnya.'], ['Apakah kelemahan tenaga suria yang dinyatakan?', 'kos pemasangan yang tinggi', ['membebaskan asap', 'tidak boleh diperbaharui', 'membisingkan'], 'Ayat terakhir menyatakan kelemahannya.'], ['Fungsi "Namun begitu" dalam petikan adalah untuk menunjukkan ___.', 'pertentangan', ['kesimpulan', 'contoh', 'urutan masa'], '"Namun begitu" memperkenalkan isi yang bertentangan dengan kebaikan tadi.'], ['Pada bulan manakah penghasilan tenaga suria di Kelantan mungkin paling rendah?', 'Disember', ['Mac', 'Mei', 'Julai'], 'Disember ialah musim tengkujuh di Pantai Timur, maka cuaca sering mendung dan hujan.', 1]] },
      { t: 'Batik Kita', p: 'Batik ialah warisan seni yang menjadi kebanggaan rakyat Malaysia. Terdapat dua teknik utama menghasilkan batik, iaitu batik blok dan batik lukis. Batik blok menggunakan acuan logam yang dicelup ke dalam lilin panas lalu dicap pada kain. Batik lukis pula dihasilkan dengan canting yang berisi lilin cair. Lilin itu menghalang warna daripada meresap ke bahagian yang dilukis. Untuk menghidupkan industri ini, kakitangan awam digalakkan memakai batik pada hari Khamis.', q: [
        ['Apakah alat yang digunakan untuk menghasilkan batik lukis?', 'canting', ['acuan logam', 'gunting', 'mesin jahit'], 'Ayat keempat menyatakan penggunaan canting.'], ['Apakah fungsi lilin dalam pembuatan batik?', 'menghalang warna daripada meresap', ['mewarnakan kain', 'mengeringkan kain', 'mewangikan kain'], 'Ayat kelima menyatakan fungsi lilin.'], ['Perkataan "warisan" bermaksud sesuatu yang ___.', 'diturunkan daripada generasi terdahulu', ['baru dicipta', 'dibeli di pasar', 'sudah hilang'], 'Warisan ialah peninggalan yang diturunkan.'], ['Bagaimanakah murid sekolah boleh membantu mengekalkan seni batik?', 'menyertai bengkel melukis batik', ['membuang baju batik lama', 'menganggap batik ketinggalan zaman', 'memakai pakaian luar negara sahaja'], 'Dengan mempelajari dan menghargai batik, seni ini akan kekal.', 1]] },
      { t: 'Sang Kancil dan Buaya', p: 'Sang Kancil teringin memakan buah jambu di seberang sungai, tetapi sungai itu dipenuhi buaya. Dia mendapat akal lalu berseru, "Wahai Sang Buaya! Raja Sulaiman menitahkan aku menghitung bilangan kamu semua. Beratur dari tebing ini hingga ke tebing sana!" Buaya-buaya itu pun beratur. Sang Kancil melompat dari satu belakang ke satu belakang sambil berkata, "Satu, dua, tiga, lekuk, jantan betina aku ketuk!" Setibanya di seberang, Sang Kancil ketawa kerana helahnya berjaya. Buaya-buaya itu berasa marah kerana ditipu.', q: [
        ['Mengapakah Sang Kancil mahu menyeberangi sungai?', 'Dia mahu memakan buah jambu.', ['Dia mahu menghadap raja.', 'Dia mahu menghitung buaya.', 'Dia dikejar harimau.'], 'Ayat pertama menyatakan keinginannya.'], ['Apakah alasan Sang Kancil supaya buaya beratur?', 'Raja menitahkannya menghitung buaya.', ['Raja mahu memberikan makanan.', 'Sungai itu akan kering.', 'Dia mahu berkawan.'], 'Lihat kata-kata Sang Kancil kepada buaya.'], ['Perkataan "helah" bermaksud ___.', 'tipu daya', ['nasihat', 'hadiah', 'nyanyian'], '"Helah" ialah tipu daya atau muslihat.'], ['Apakah pengajaran yang sesuai untuk buaya dalam cerita ini?', 'Jangan mudah mempercayai kata-kata orang.', ['Jangan makan buah jambu.', 'Selalu beratur di sungai.', 'Patuhi semua kancil.'], 'Buaya tertipu kerana mempercayai Sang Kancil tanpa menyelidik.', 1], ['Peribahasa manakah menggambarkan buaya yang baru sedar setelah tertipu?', 'sudah terhantuk baru tengadah', ['ringan tulang', 'bagai pinang dibelah dua', 'kaki bangku'], 'Buaya hanya beringat selepas mendapat kesusahan.', 1]] },
    ],
  };

  // ---------------------------------------------------------------- KBAT: teka-teki & perbandingan
  const TEKA = [
    ['Saya menangkap ikan di laut dengan menggunakan jala.', 'nelayan', ['petani', 'doktor', 'guru'], 'menangkap ikan'], ['Saya merawat orang yang sakit di hospital.', 'doktor', ['polis', 'nelayan', 'tukang masak'], 'merawat orang sakit'], ['Saya mengajar murid membaca dan menulis.', 'guru', ['askar', 'pemandu', 'penjahit'], 'mengajar murid'], ['Saya memadamkan kebakaran dan menyelamatkan mangsa.', 'ahli bomba', ['posmen', 'petani', 'penyanyi'], 'memadamkan kebakaran'], ['Saya menghantar surat ke rumah orang.', 'posmen', ['jurutera', 'pelukis', 'nelayan'], 'menghantar surat'], ['Saya menanam padi di sawah.', 'petani', ['pilot', 'polis', 'jururawat'], 'menanam padi'], ['Saya menerbangkan kapal terbang.', 'juruterbang', ['pemandu bas', 'nakhoda', 'penunggang'], 'menerbangkan kapal terbang'], ['Saya menjahit baju dan seluar.', 'tukang jahit', ['tukang kayu', 'tukang gunting', 'tukang masak'], 'menjahit baju'],
    ['Saya boleh menyimpan makanan dan minuman supaya sentiasa sejuk.', 'peti sejuk', ['almari', 'ketuhar', 'mesin basuh'], 'menyimpan supaya sejuk'], ['Orang membuka saya apabila hujan turun. Saya dipegang di atas kepala.', 'payung', ['topi', 'selipar', 'bantal'], 'dibuka apabila hujan turun'], ['Saya mempunyai belalai yang panjang untuk menyedut air.', 'gajah', ['zirafah', 'kerbau', 'badak air'], 'belalai'], ['Saya mempunyai jarum tetapi tidak boleh menjahit. Saya menunjukkan masa.', 'jam', ['kompas', 'gunting', 'kalendar'], 'menunjukkan masa'],
    ['Saya mempunyai banyak muka surat. Orang membaca saya untuk mendapatkan ilmu.', 'buku', ['meja', 'papan', 'sampul'], 'muka surat dan membaca'], ['Saya memotong rambut pelanggan.', 'tukang gunting', ['tukang jahit', 'tukang kebun', 'tukang cat'], 'memotong rambut'],
  ];
  // [ayat, jawapan, salah, sebab, tahun]
  const BANDING = [
    ['Baju Ali kotor, tetapi baju Abu ___.', 'bersih', ['koyak', 'kotor', 'comot'], '"Tetapi" menunjukkan perkara yang bertentangan. Lawan "kotor" ialah "bersih".', 1], ['Arnab bergerak cepat, tetapi kura-kura bergerak ___.', 'lambat', ['cepat', 'pantas', 'laju'], 'Lawan "cepat" ialah "lambat".', 1], ['Pada waktu siang keadaan terang, tetapi pada waktu malam keadaan ___.', 'gelap', ['terang', 'cerah', 'panas'], 'Lawan "terang" ialah "gelap".', 1], ['Batu itu berat, tetapi kapas itu ___.', 'ringan', ['berat', 'keras', 'hitam'], 'Lawan "berat" ialah "ringan".', 1], ['Teh itu masih panas, tetapi jus ini ___.', 'sejuk', ['panas', 'masin', 'merah'], 'Lawan "panas" ialah "sejuk".', 1], ['Pensel Mei panjang, tetapi pensel Siti ___.', 'pendek', ['panjang', 'merah', 'baharu'], 'Lawan "panjang" ialah "pendek".', 1], ['Aina rajin belajar, tetapi abangnya ___.', 'malas', ['rajin', 'tekun', 'tinggi'], 'Lawan "rajin" ialah "malas".', 1], ['Datuk saya sudah tua, tetapi pak cik saya masih ___.', 'muda', ['tua', 'uzur', 'lama'], 'Lawan "tua" ialah "muda".', 1],
    ['Pisau itu tajam, tetapi pisau ini sudah ___.', 'tumpul', ['tajam', 'runcing', 'berkilat'], 'Lawan "tajam" ialah "tumpul".', 2], ['Jalan di bandar luas, tetapi lorong itu ___.', 'sempit', ['luas', 'lebar', 'rata'], 'Lawan "luas" ialah "sempit".', 2], ['Harga beg itu mahal, tetapi harga beg ini ___.', 'murah', ['mahal', 'cantik', 'berat'], 'Lawan "mahal" ialah "murah".', 2], ['Tanah di lembah itu subur, tetapi tanah di gurun ___.', 'gersang', ['subur', 'hijau', 'lembap'], 'Lawan "subur" ialah "gersang".', 3], ['Pasukan merah menang, tetapi pasukan biru ___.', 'kalah', ['menang', 'berjaya', 'johan'], 'Lawan "menang" ialah "kalah".', 3], ['Encik Lim pemurah, tetapi jirannya ___.', 'kedekut', ['dermawan', 'murah hati', 'pemurah'], 'Lawan "pemurah" ialah "kedekut".', 3], ['Pada mulanya dia gelisah, tetapi selepas berdoa dia berasa ___.', 'tenang', ['resah', 'gelisah', 'bimbang'], 'Lawan "gelisah" ialah "tenang".', 4], ['Air laut pasang pada waktu pagi dan ___ pada waktu petang.', 'surut', ['pasang', 'naik', 'melimpah'], 'Lawan "pasang" ialah "surut".', 4], ['Bangunan purba itu dikelilingi bangunan yang ___.', 'moden', ['purba', 'kuno', 'lama'], 'Lawan "purba" ialah "moden".', 4], ['Kebahagiaan itu hanya sementara, bukannya ___.', 'kekal', ['seketika', 'sekejap', 'sementara'], 'Lawan "sementara" ialah "kekal".', 5],
  ];

  window.BANK = { TEKA, BANDING, ISI, SUKU, BUNYI, NAMA, PB, PB_ERTI, KELOMPOK, LAWAN, SERTI, JENIS_ADJ, GOL, TANDA, TRANS, AKTIF, MEN, MEN_SEBAB, DI, SISIP, GANDA, MAJMUK, PASANG_MAJMUK, JENIS_AYAT, NAMA_JENIS, SEBAB_JENIS, SP, SONGSANG, CANTUM, TUNGGAL, SUSUN, BACA, TANDA_BACA, EJA, SUNTING, PERI, FAHAM };
})();
