/* Matematik rendah: 41 skrip video baharu (ditulis sendiri, belum disemak oleh guru).
   Format: [ayat 'BM|EN', gambar]. Ayat tidak mengandungi titik di tengah supaya rakaman tidak terputus. */
(function () {
  const I = PELBAGAI.isi, V = (id, ...v) => { I[id] = { v, c: [] }; };

  /* ===== Tahun 2 ===== */
  V('2-nombor',
    ['Sepuluh batang puluh sama dengan satu ratus. Sepuluh keping ratus sama dengan satu ribu.|Ten tens make one hundred. Ten hundreds make one thousand.', 'fig:tulis 10 puluh = 100~10 tens = 100;*10 ratus = 1000~*10 hundreds = 1000'],
    ['Nombor dua ratus tiga puluh lima ada dua ratus, tiga puluh dan lima sa.|The number two hundred and thirty-five has two hundreds, three tens and five ones.', 'fig:blok 235'],
    ['Untuk membanding dua nombor, lihat digit ratus dahulu. Digit ratus yang lebih besar menang.|To compare two numbers, look at the hundreds digit first. The bigger hundreds digit wins.', 'fig:nilaibanding 482;457;2'],
    ['Untuk mencari pola, tengok berapa nombor itu bertambah setiap kali.|To find a pattern, see how much the numbers go up each time.', 'fig:pola 250,300,350,400,?;+50'],
    ['Bundarkan ke puluh terdekat: jika digit sa lima atau lebih, naik. Jika kurang, turun.|Round to the nearest ten: if the ones digit is five or more, go up. If it is less, go down.', 'fig:garis 230;240;1;236=236;236>240=;236 → 240']);
  V('2-operasi',
    ['Semasa menambah, mula dari rumah sa. Jika jumlahnya sepuluh atau lebih, bawa satu ke rumah puluh.|When adding, start from the ones house. If the total is ten or more, carry one to the tens house.', 'fig:lajur 258;137;+;.1.;8 + 7 = 15'],
    ['Semasa menolak, jika digit atas tidak cukup, pinjam sepuluh dari rumah di sebelah kiri.|When subtracting, if the top digit is too small, borrow ten from the house on the left.', 'fig:pinjam'],
    ['Darab ialah tambah berulang. Empat kumpulan lima sama dengan dua puluh.|Multiplication is repeated addition. Four groups of five equals twenty.', 'fig:kumpul 4;5;🍓;5 + 5 + 5 + 5 = 4 × 5 = 20'],
    ['Bahagi ialah kongsi sama rata. Lima belas biskut untuk tiga orang, setiap orang dapat lima.|Division is sharing equally. Fifteen biscuits for three people, each person gets five.', 'fig:kumpul 3;5;🍪;15 ÷ 3 = 5'],
    ['Darab dan bahagi ialah adik-beradik. Kalau tahu sifir lima, kamu boleh bahagi dengan lima.|Multiplication and division are a family. If you know the five times table, you can divide by five.', 'fig:tulis 4 × 5 = 20;20 ÷ 5 = 4;20 ÷ 4 = 5']);
  V('2-pecahan',
    ['Dalam pecahan, nombor bawah ialah penyebut, iaitu jumlah bahagian. Nombor atas ialah pengangka, iaitu bahagian yang diambil.|In a fraction, the bottom number is the denominator, the total number of parts. The top number is the numerator, the parts taken.', 'fig:pecahan 3;5'],
    ['Pecahan setara nampak berbeza, tetapi saiznya sama. Satu per dua sama dengan dua per empat.|Equivalent fractions look different, but they are the same size. One half equals two quarters.', 'fig:jalur 1/2,2/4,4/8'],
    ['Untuk mencari pecahan setara, darab nombor atas dan nombor bawah dengan nombor yang sama.|To find an equivalent fraction, multiply the top and the bottom by the same number.', 'fig:setara 2;3;2'],
    ['Jika penyebut sama, bandingkan pengangka. Tiga per lima lebih besar daripada dua per lima.|If the denominators are the same, compare the numerators. Three fifths is more than two fifths.', 'fig:jalur 3/5,2/5;3/5 > 2/5'],
    ['Jika pengangkanya satu, penyebut yang lebih kecil bermaksud kepingan yang lebih besar.|If the numerator is one, a smaller denominator means a bigger piece.', 'fig:pizza 1/3,1/4;>']);
  V('2-wang',
    ['Wang kertas dan syiling boleh digabung untuk membuat satu jumlah.|Notes and coins can be put together to make one amount.', 'fig:wang R10,R5,R1,50s,20s;RM16.70'],
    ['Titik memisahkan ringgit dan sen. Di kiri ringgit, di kanan sen.|The dot separates ringgit and sen. Ringgit is on the left, sen is on the right.', 'fig:titikwang 16;70'],
    ['Semasa menambah wang, susun titik sebaris. Seratus sen ditukar menjadi satu ringgit.|When adding money, line up the dots. Change one hundred sen into one ringgit.', 'fig:lajur 4.50;2.75;+;1...;50 sen + 75 sen = RM1.25'],
    ['Untuk mencari baki, tolak harga daripada wang yang dibayar.|To find the change, subtract the price from the money paid.', 'fig:harga 💵=RM20,🎒=RM16,👛=RM4;−,='],
    ['Sebelum membeli, tanya diri: adakah ini keperluan atau kehendak? Simpan sedikit wang setiap minggu.|Before buying, ask yourself: is this a need or a want? Save a little money every week.', 'fig:banding 🍚=keperluan~need;🧸=kehendak~want;⚖️']);
  V('2-masa',
    ['Dari satu nombor ke nombor seterusnya, jarum panjang mengambil lima minit.|From one number to the next, the long hand takes five minutes.', 'fig:jam 3:00,3:05,3:10'],
    ['Jarum panjang di nombor tiga bermaksud lima belas minit. Kira lima, sepuluh, lima belas.|The long hand on three means fifteen minutes. Count five, ten, fifteen.', 'fig:jam 10:15;5, 10, 15'],
    ['Semasa jarum panjang bergerak, jarum pendek turut bergerak perlahan ke nombor seterusnya.|As the long hand moves, the short hand slowly moves to the next number too.', 'fig:jam 4:00,4:30,4:45'],
    ['Satu minggu ada tujuh hari. Isnin, Selasa, Rabu, Khamis, Jumaat, Sabtu dan Ahad.|One week has seven days. Monday, Tuesday, Wednesday, Thursday, Friday, Saturday and Sunday.', 'fig:hari'],
    ['Satu hari ada dua puluh empat jam. Satu tahun ada dua belas bulan.|One day has twenty-four hours. One year has twelve months.', 'fig:tulis 1 hari = 24 jam~1 day = 24 hours;1 minggu = 7 hari~1 week = 7 days;1 tahun = 12 bulan~1 year = 12 months']);
  V('2-ukuran',
    ['Benda pendek diukur dalam sentimeter. Benda panjang diukur dalam meter.|Short things are measured in centimetres. Long things are measured in metres.', 'fig:banding ✏️=15 cm;🚪=2 m;↔'],
    ['Letak hujung benda pada angka kosong, kemudian baca nombor di hujung satu lagi.|Put one end of the object at zero, then read the number at the other end.', 'fig:pembaris 7;🖍️'],
    ['Satu meter sama dengan seratus sentimeter. Dua meter sama dengan dua ratus sentimeter.|One metre equals one hundred centimetres. Two metres equals two hundred centimetres.', 'fig:unit m;cm;100;2 m = 200 cm'],
    ['Jisim memberitahu berapa berat sesuatu benda. Satu kilogram sama dengan seribu gram.|Mass tells us how heavy something is. One kilogram equals one thousand grams.', 'fig:timbang 🍍;1 kg;1 kg = 1000 g'],
    ['Air dan susu diukur dalam liter dan mililiter. Satu liter sama dengan seribu mililiter.|Water and milk are measured in litres and millilitres. One litre equals one thousand millilitres.', 'fig:bikar 1000;1000;mℓ;1 ℓ = 1000 mℓ']);
  V('2-ruang',
    ['Segi empat sama ada empat sisi yang sama panjang. Segi empat tepat ada dua pasang sisi yang sama panjang.|A square has four equal sides. A rectangle has two pairs of equal sides.', 'fig:bentuk 4=segi empat sama~square,t=segi empat tepat~rectangle'],
    ['Pentagon ada lima sisi. Heksagon ada enam sisi. Oktagon ada lapan sisi.|A pentagon has five sides. A hexagon has six sides. An octagon has eight sides.', 'fig:bentuk 5=pentagon,6=heksagon~hexagon,8=oktagon~octagon;5,   6,   8 sisi~5,   6,   8 sides'],
    ['Bulatan hanya ada satu garis lengkung. Bulatan tiada bucu.|A circle has just one curved line. A circle has no corners.', 'fig:bentuk b=bulatan~circle;0 bucu~0 corners'],
    ['Kubus ada enam permukaan, dua belas tepi dan lapan bucu.|A cube has six faces, twelve edges and eight corners.', 'fig:kubusciri'],
    ['Lihat di sekeliling kamu. Tin susu ialah silinder, bola ialah sfera dan kotak ialah kuboid.|Look around you. A milk tin is a cylinder, a ball is a sphere and a box is a cuboid.', 'fig:pepejal silinder=🥫,sfera=⚽,kuboid=📦']);
  V('2-data',
    ['Mula-mula, kumpul data. Tanya kawan apa buah kegemaran mereka dan buat gundalan.|First, collect data. Ask your friends about their favourite fruit and make tally marks.', 'fig:gundal 🍎=7,🍌=4,🍉=5'],
    ['Setiap lima gundalan diikat menjadi satu berkas, supaya mudah dikira.|Every five tally marks are tied into one bundle, so they are easy to count.', 'fig:gundal ✋=5,🖐️=10'],
    ['Dalam piktograf ini, satu gambar mewakili dua orang. Tiga gambar bermaksud enam orang.|In this pictograph, one picture stands for two people. Three pictures mean six people.', 'fig:pikto Bola~Ball=3,Renang~Swim=2,Larian~Run=4;🙂;2;3 × 2 = 6'],
    ['Dalam carta palang, baca nombor di sebelah kiri palang yang sama tinggi.|In a bar chart, read the number on the left at the same height as the bar.', 'fig:palang Bola~Ball=6,Renang~Swim=4,Larian~Run=8;2;1;Bola = 6~Ball = 6'],
    ['Untuk mencari beza, tolak palang yang rendah daripada palang yang tinggi.|To find the difference, subtract the shorter bar from the taller bar.', 'fig:palang Bola~Ball=6,Renang~Swim=4,Larian~Run=8;2;3;8 − 4 = 4']);
  V('2-kbat',
    ['Soalan cerita ada beberapa maklumat. Garis nombor yang penting dan apa yang ditanya.|A story problem has several facts. Underline the important numbers and what is asked.', 'fig:langkah 🔢=Nombor penting~Important numbers;❓=Apa yang ditanya?~What is asked?'],
    ['Contohnya, Mei ada tiga kotak. Setiap kotak ada lima pensel. Dia beri empat batang kepada adik.|For example, Mei has three boxes. Each box has five pencils. Mei gives four pencils to a younger sibling.', 'fig:kumpul 3;5;✏️;?'],
    ['Langkah pertama, darab untuk mencari semua pensel. Tiga darab lima ialah lima belas.|The first step is to multiply to find all the pencils. Three times five is fifteen.', 'fig:kumpul 3;5;✏️;3 × 5 = 15'],
    ['Langkah kedua, tolak yang diberi. Lima belas tolak empat ialah sebelas.|The second step is to subtract what was given away. Fifteen minus four is eleven.', 'fig:tulis 3 × 5 = 15;*15 − 4 = 11 ✏️'],
    ['Akhir sekali, semak. Sebelas tambah empat ialah lima belas. Betul!|Last of all, check. Eleven plus four is fifteen. Correct!', 'fig:tulis 11 + 4 = 15 ✅']);

  /* ===== Tahun 3 ===== */
  V('3-operasi',
    ['Untuk menambah nombor empat digit, susun ribu, ratus, puluh dan sa sebaris, kemudian mula dari sa.|To add four-digit numbers, line up the thousands, hundreds, tens and ones, then start from the ones.', 'fig:lajur 1456;2378;+;.11.'],
    ['Semak jawapan tolak dengan menambah semula. Jika kembali ke nombor asal, jawapan kamu betul.|Check a subtraction by adding back. If you return to the first number, your answer is right.', 'fig:tulis 5302 − 1748 = 3554;*3554 + 1748 = 5302 ✔'],
    ['Untuk mendarab nombor besar, pecahkan dahulu. Dua puluh tiga darab empat ialah dua puluh darab empat, tambah tiga darab empat.|To multiply a big number, split it first. Twenty-three times four is twenty times four, plus three times four.', 'fig:tulis 23 × 4;20 × 4 = 80;3 × 4 = 12;*80 + 12 = 92'],
    ['Kadangkala bahagi ada baki. Tiga belas biskut untuk empat orang, setiap orang dapat tiga dan tinggal satu.|Sometimes a division has a remainder. Thirteen biscuits for four people, each person gets three and one is left.', 'fig:bakibahagi 4;3;1;🍪'],
    ['Baki mesti lebih kecil daripada pembahagi. Jika baki lebih besar, kamu masih boleh kongsi lagi.|The remainder must be smaller than the divisor. If it is bigger, you can still share more.', 'fig:tulis *13 ÷ 4 = 3 baki 1 ✔~*13 ÷ 4 = 3 remainder 1 ✔;!13 ÷ 4 = 2 baki 5 ✘~!13 ÷ 4 = 2 remainder 5 ✘']);
  V('3-wang',
    ['Susun ringgit di bawah ringgit dan sen di bawah sen sebelum menambah.|Line up ringgit under ringgit and sen under sen before adding.', 'fig:lajur 245.60;130.75;+;..1...'],
    ['Untuk mencari harga beberapa barang yang sama, darab harga satu barang.|To find the price of several of the same item, multiply the price of one.', 'fig:harga 📘=RM4.50,✖️=3,🛍️=RM13.50;×,='],
    ['Untuk mencari harga satu barang, bahagi jumlah harga dengan bilangan barang.|To find the price of one item, divide the total price by the number of items.', 'fig:tulis 4 🍦 = RM8;1 🍦 = RM8 ÷ 4;*1 🍦 = RM2'],
    ['Jika beli dua barang, tambah harganya dahulu, kemudian baru cari baki.|If you buy two things, add the prices first, then find the change.', 'fig:tulis RM35 + RM28 = RM63;*RM100 − RM63 = RM37'],
    ['Simpan sedikit setiap bulan. Lima ringgit sebulan menjadi enam puluh ringgit setahun.|Save a little every month. Five ringgit a month becomes sixty ringgit a year.', 'fig:harga 🐷=RM5,📅=12,💰=RM60;×,=']);
  V('3-masa',
    ['Waktu boleh dibaca dalam jam dan minit. Jarum panjang di nombor empat bermaksud dua puluh minit.|Time can be read in hours and minutes. The long hand on four means twenty minutes.', 'fig:jam 8:20'],
    ['Untuk menukar jam kepada minit, darab dengan enam puluh.|To change hours to minutes, multiply by sixty.', 'fig:unit jam~hour;minit~minute;60;2 jam = 120 minit~2 hours = 120 minutes'],
    ['Dua jam lima belas minit ialah seratus dua puluh minit tambah lima belas minit.|Two hours fifteen minutes is one hundred and twenty minutes plus fifteen minutes.', 'fig:tulis 2 jam 15 minit~2 hours 15 minutes;120 + 15;*135 minit~*135 minutes'],
    ['Untuk mencari tempoh, lompat ke jam genap dahulu, kemudian ke masa tamat.|To find how long something takes, jump to the full hour first, then to the end time.', 'fig:masa 9:45,10:00,11:00,11:20;15 minit~15 min,1 jam~1 hour,20 minit~20 min;1 jam 35 minit~1 hour 35 minutes'],
    ['Jangan lupa: enam puluh minit menjadi satu jam. Tujuh puluh minit ialah satu jam sepuluh minit.|Do not forget: sixty minutes becomes one hour. Seventy minutes is one hour ten minutes.', 'fig:tulis 70 minit~70 minutes;60 minit + 10 minit~60 minutes + 10 minutes;*1 jam 10 minit~*1 hour 10 minutes']);
  V('3-ukuran',
    ['Sentimeter boleh dibahagi lagi. Satu sentimeter ada sepuluh milimeter.|Centimetres can be divided further. One centimetre has ten millimetres.', 'fig:unit cm;mm;10;1 cm = 10 mm'],
    ['Tiga meter empat puluh lima sentimeter ialah tiga ratus sentimeter tambah empat puluh lima sentimeter.|Three metres forty-five centimetres is three hundred centimetres plus forty-five centimetres.', 'fig:tulis 3 m 45 cm;300 cm + 45 cm;*345 cm'],
    ['Setengah kilogram ialah lima ratus gram, kerana satu kilogram ialah seribu gram.|Half a kilogram is five hundred grams, because one kilogram is one thousand grams.', 'fig:timbang 🍇;500 g;½ kg = 500 g'],
    ['Baca paras air pada mata yang sama tinggi, supaya bacaan tepat.|Read the water level with your eye at the same height, so the reading is accurate.', 'fig:bikar 600;1000;mℓ;👁️ 600 mℓ'],
    ['Samakan unit dahulu, baru tambah atau tolak. Dua kilogram ialah dua ribu gram.|Make the units the same first, then add or subtract. Two kilograms is two thousand grams.', 'fig:tulis 2 kg + 300 g;2000 g + 300 g;*2300 g']);
  V('3-data',
    ['Carta palang ada tajuk, label dan skala. Baca ketiga-tiganya dahulu.|A bar chart has a title, labels and a scale. Read all three first.', 'fig:palang Isnin~Mon=10,Selasa~Tue=15,Rabu~Wed=20,Khamis~Thu=5;5;0;Buku dipinjam~Books borrowed'],
    ['Skala mungkin melompat lima atau sepuluh. Semak nombor di tepi sebelum membaca palang.|The scale may jump by fives or tens. Check the numbers at the side before reading a bar.', 'fig:palang Isnin~Mon=10,Selasa~Tue=15,Rabu~Wed=20,Khamis~Thu=5;5;2;0, 5, 10, 15, 20'],
    ['Palang tertinggi menunjukkan nilai terbanyak. Palang terendah menunjukkan nilai paling sedikit.|The tallest bar shows the most. The shortest bar shows the least.', 'fig:palang Isnin~Mon=10,Selasa~Tue=15,Rabu~Wed=20,Khamis~Thu=5;5;3;Rabu paling banyak~Wednesday is the most'],
    ['Untuk mencari jumlah, tambah nilai semua palang.|To find the total, add the values of all the bars.', 'fig:tulis 10 + 15 + 20 + 5;*= 50 buku~*= 50 books'],
    ['Soalan berapa lebih bermaksud tolak. Dua puluh tolak lima ialah lima belas.|How many more means subtract. Twenty minus five is fifteen.', 'fig:tulis 20 − 5 = 15']);
  V('3-kbat',
    ['Model bar membantu kamu melihat soalan. Lukis satu kotak untuk setiap bahagian yang sama.|A bar model helps you see the problem. Draw one box for each equal part.', 'fig:model Ali=1,Bala=3'],
    ['Contohnya, Ali dan Bala ada empat puluh lapan guli. Bala ada tiga kali ganda guli Ali.|For example, Ali and Bala have forty-eight marbles. Bala has three times as many as Ali.', 'fig:model Ali=1,Bala=3;?;48 guli~48 marbles'],
    ['Semuanya ada empat kotak. Empat puluh lapan bahagi empat ialah dua belas.|There are four boxes altogether. Forty-eight divided by four is twelve.', 'fig:model Ali=1,Bala=3;12;48;48 ÷ 4 = 12'],
    ['Jadi Ali ada dua belas guli dan Bala ada tiga puluh enam guli.|So Ali has twelve marbles and Bala has thirty-six marbles.', 'fig:tulis Ali = 12;Bala = 3 × 12 = 36'],
    ['Semak dengan menambah. Dua belas tambah tiga puluh enam ialah empat puluh lapan. Betul!|Check by adding. Twelve plus thirty-six is forty-eight. Correct!', 'fig:tulis 12 + 36 = 48 ✅']);

  /* ===== Tahun 4 ===== */
  V('4-nombor',
    ['Selepas ribu ialah puluh ribu. Sepuluh ribu mempunyai empat sifar.|After thousands come ten thousands. Ten thousand has four zeros.', 'fig:nilai 10000;1;10 × 1000'],
    ['Nilai digit bergantung pada tempatnya. Digit tujuh di tempat ribu bernilai tujuh ribu.|The value of a digit depends on its place. The digit seven in the thousands place is worth seven thousand.', 'fig:nilai 47253;2'],
    ['Cerakin nombor bermaksud tulis nilai setiap digit, kemudian tambah.|Expanding a number means writing the value of each digit, then adding.', 'fig:tulis 47253;40000 + 7000;+ 200 + 50 + 3'],
    ['Untuk membanding, kira bilangan digit dahulu. Jika sama banyak, banding digit dari kiri.|To compare, count the digits first. If they are equal, compare the digits from the left.', 'fig:nilaibanding 47253;47825;3'],
    ['Untuk membundar ke ribu terdekat, lihat digit ratus. Lima atau lebih, tambah satu ribu.|To round to the nearest thousand, look at the hundreds digit. If it is five or more, add one thousand.', 'fig:garis 47000;48000;100;47600=47600;47600>48000=;47600 → 48000']);
  V('4-operasi',
    ['Untuk mendarab dalam bentuk lazim, darab setiap digit dari kanan dan bawa puluh ke kiri.|To multiply in columns, multiply each digit from the right and carry the tens to the left.', 'fig:lajur 245;6;x;23.;5 × 6 = 30'],
    ['Untuk membahagi nombor besar, mula dari digit paling kiri, digit demi digit.|To divide a big number, start from the leftmost digit, one digit at a time.', 'fig:bahagi 852;4'],
    ['Jika ada tambah dan darab dalam satu soalan, buat darab atau bahagi dahulu.|If a question has both addition and multiplication, do the multiplication or division first.', 'fig:tulis 20 + 3 × 5;20 + 15;*35'],
    ['Jika dibuat tambah dahulu, jawapannya salah. Jadi ingat urutannya.|If you add first, the answer is wrong. So remember the order.', 'fig:tulis !20 + 3 × 5 = 115 ✘;*20 + 3 × 5 = 35 ✔'],
    ['Anggar dahulu dengan membundar, supaya kamu tahu jawapan kamu munasabah.|Estimate first by rounding, so you know your answer makes sense.', 'fig:tulis 4985 + 3012;≈ 5000 + 3000;*≈ 8000']);
  V('4-pecahan',
    ['Pecahan hanya boleh ditambah apabila penyebutnya sama.|Fractions can only be added when the denominators are the same.', 'fig:pizza 1/3,1/6;+;1/3 + 1/6 = ?'],
    ['Satu per tiga sama dengan dua per enam. Sekarang kedua-dua penyebut ialah enam.|One third equals two sixths. Now both denominators are six.', 'fig:pizza 2/6,1/6,3/6;+,=;2/6 + 1/6 = 3/6 = 1/2'],
    ['Dalam perpuluhan, tempat pertama selepas titik ialah persepuluh, kemudian perseratus.|In decimals, the first place after the point is tenths, then hundredths.', 'fig:nilai 3.25;0;3 + 2/10 + 5/100'],
    ['Semasa menambah atau menolak perpuluhan, susun titik sebaris dan isi tempat kosong dengan sifar.|When adding or subtracting decimals, line up the points and fill empty places with zero.', 'fig:lajur 3.50;1.25;-;..4t;3.5 = 3.50'],
    ['Peratus, perpuluhan dan pecahan boleh menunjukkan nilai yang sama.|Percentages, decimals and fractions can show the same value.', 'fig:ratus 25;25% = 0.25 = 1/4;= 25/100']);
  V('4-wang',
    ['Harga yang besar ditambah dan ditolak seperti nombor bulat. Cuma tulis R M di depan.|Large prices are added and subtracted like whole numbers. Just write R M in front.', 'fig:harga 🛵=RM5200,⛑️=RM150,🧾=RM5350;+,='],
    ['Baca soalan dua langkah dengan teliti. Cari jumlah belanja dahulu, kemudian cari baki.|Read a two-step question carefully. Find the total spent first, then find the balance.', 'fig:langkah ➕=Tambah semua harga~Add all the prices;➖=Tolak daripada wang yang ada~Subtract from the money you have'],
    ['Contohnya, Encik Lim ada tiga ribu ringgit. Televisyen berharga seribu dua ratus dan meja lapan ratus.|For example, Mr Lim has three thousand ringgit. A television costs one thousand two hundred and a table eight hundred.', 'fig:harga 💵=RM3000,📺=RM1200,🪑=RM800;−,−'],
    ['Jumlah belanja ialah dua ribu ringgit. Jadi bakinya seribu ringgit.|The total spent is two thousand ringgit. So one thousand ringgit is left.', 'fig:tulis RM1200 + RM800 = RM2000;*RM3000 − RM2000 = RM1000'],
    ['Buat belanjawan: tulis wang masuk, wang keluar dan simpanan.|Make a budget: write down money in, money out and savings.', 'fig:jadual Perkara~Item,RM/Wang masuk~Money in,3000/Wang keluar~Money out,2400/Simpanan~Savings,600']);
  V('4-masa',
    ['Sistem dua puluh empat jam ditulis dengan empat digit. Dua digit jam, dua digit minit.|The twenty-four-hour system is written with four digits. Two digits for hours, two digits for minutes.', 'fig:duaempat 0705;7;05'],
    ['Selepas pukul dua belas tengah hari, tambah dua belas pada jam. Pukul tiga petang menjadi jam lima belas.|After twelve noon, add twelve to the hour. Three in the afternoon becomes fifteen hours.', 'fig:tulis 3:45 petang~3:45 p.m.;3 + 12 = 15;*#1545'],
    ['Untuk menukar semula, tolak dua belas jika jamnya lebih daripada dua belas.|To change back, subtract twelve if the hour is more than twelve.', 'fig:tulis #2130;21 − 12 = 9;*9:30 malam~*9:30 p.m.'],
    ['Tengah malam ialah kosong kosong kosong kosong. Tengah hari ialah jam dua belas.|Midnight is zero zero zero zero. Noon is twelve hundred hours.', 'fig:banding 🌙=#0000;☀️=#1200;🕛'],
    ['Untuk mencari tempoh, kira dari masa mula ke jam genap, kemudian ke masa tamat.|To find the duration, count from the start time to the full hour, then to the end time.', 'fig:masa 1340,1400,1600,1615;20 minit~20 min,2 jam~2 hours,15 minit~15 min;2 jam 35 minit~2 hours 35 minutes']);
  V('4-ukuran',
    ['Jarak jauh diukur dalam kilometer. Satu kilometer sama dengan seribu meter.|Long distances are measured in kilometres. One kilometre equals one thousand metres.', 'fig:unit km;m;1000;1 km = 1000 m'],
    ['Perpuluhan membantu menulis ukuran. Dua perpuluhan lima kilogram ialah dua ribu lima ratus gram.|Decimals help us write measurements. Two point five kilograms is two thousand five hundred grams.', 'fig:tulis 2.5 kg;2.5 × 1000;*2500 g'],
    ['Unit kecil ke unit besar, bahagi. Seribu tujuh ratus lima puluh mililiter dibahagi seribu.|From a small unit to a big unit, divide. One thousand seven hundred and fifty millilitres divided by one thousand.', 'fig:tulis 1750 mℓ;1750 ÷ 1000;*1.75 ℓ'],
    ['Pilih unit yang sesuai. Jisim epal dalam gram, jisim kereta dalam kilogram.|Choose a suitable unit. An apple is measured in grams, a car in kilograms.', 'fig:banding 🍎=150 g;🚗=1000 kg;↔'],
    ['Dalam soalan cerita, tukar unit dahulu. Tali dua meter dipotong kepada lima bahagian sama panjang.|In a story problem, change the unit first. A two-metre rope is cut into five equal pieces.', 'fig:tulis 2 m = 200 cm;*200 ÷ 5 = 40 cm']);
  V('4-ruang',
    ['Sudut terbentuk apabila dua garis bertemu. Sudut tegak ialah sembilan puluh darjah.|An angle is made when two lines meet. A right angle is ninety degrees.', 'fig:sudut 90=sudut tegak~right angle'],
    ['Sudut tirus lebih kecil daripada sudut tegak. Sudut cakah lebih besar daripada sudut tegak.|An acute angle is smaller than a right angle. An obtuse angle is bigger than a right angle.', 'fig:sudut 45=tirus~acute,90=tegak~right,130=cakah~obtuse'],
    ['Garis selari tidak akan bertemu, seperti landasan kereta api. Garis serenjang bertemu pada sudut tegak.|Parallel lines never meet, like a railway track. Perpendicular lines meet at a right angle.', 'fig:garislurus'],
    ['Perimeter ialah jumlah semua sisi. Tambah keempat-empat sisi segi empat tepat.|Perimeter is the total of all the sides. Add all four sides of a rectangle.', 'fig:petak 8;5;perimeter'],
    ['Luas ialah panjang darab lebar. Unitnya sentimeter persegi.|Area is length times width. The unit is square centimetres.', 'fig:petak 8;5;luas']);
  V('4-knk',
    ['Koordinat ditulis x dahulu, kemudian y. Gerak ke kanan dahulu, kemudian ke atas.|Coordinates are written x first, then y. Move right first, then up.', 'fig:koord 8;5,3=P'],
    ['Nisbah membandingkan dua kuantiti. Susunannya penting.|A ratio compares two quantities. The order is important.', 'fig:nisbah 4;6;👦;👧;lelaki : perempuan~boys : girls'],
    ['Ringkaskan nisbah dengan membahagi kedua-dua nombor dengan nombor yang sama.|Simplify a ratio by dividing both numbers by the same number.', 'fig:ringkas 12;18;6'],
    ['Dalam kaedah unitari, cari nilai satu dahulu. Tiga pen enam ringgit, jadi sebatang pen dua ringgit.|In the unitary method, find the value of one first. Three pens cost six ringgit, so one pen is two ringgit.', 'fig:tulis 3 🖊️ = RM6;1 🖊️ = RM2'],
    ['Kemudian darab dengan bilangan yang ditanya. Tujuh pen berharga empat belas ringgit.|Then multiply by the number asked. Seven pens cost fourteen ringgit.', 'fig:tulis 1 🖊️ = RM2;*7 🖊️ = 7 × RM2 = RM14']);
  V('4-data',
    ['Carta palang yang besar memakai skala sepuluh, dua puluh atau lebih.|Large bar charts use a scale of ten, twenty or more.', 'fig:palang T1~Y1=30,T2~Y2=45,T3~Y3=25,T4~Y4=50;10;0;Murid mengikut tahun~Pupils by year'],
    ['Jika palang berhenti di tengah dua garis, nilainya di tengah juga. Antara empat puluh dan lima puluh ialah empat puluh lima.|If a bar stops halfway between two lines, its value is halfway too. Between forty and fifty is forty-five.', 'fig:palang T1~Y1=30,T2~Y2=45,T3~Y3=25,T4~Y4=50;10;2;45'],
    ['Cari jumlah dengan menambah semua palang.|Find the total by adding all the bars.', 'fig:tulis 30 + 45 + 25 + 50;*= 150 murid~*= 150 pupils'],
    ['Banding dua palang dengan menolak. Lima puluh tolak dua puluh lima ialah dua puluh lima.|Compare two bars by subtracting. Fifty minus twenty-five is twenty-five.', 'fig:palang T3~Y3=25,T4~Y4=50;10;2;50 − 25 = 25'],
    ['Selepas membaca carta, buat kesimpulan. Contohnya, kelas mana memerlukan lebih banyak kerusi?|After reading a chart, draw a conclusion. For example, which year needs more chairs?', 'fig:langkah 👀=Baca carta~Read the chart;🧮=Kira dan banding~Work out and compare;💡=Buat kesimpulan~Draw a conclusion']);
  V('4-kbat',
    ['Ada soalan yang lebih senang jika dibuat dari belakang.|Some problems are easier if you work backwards.', 'fig:langkah 🏁=Mula dari jawapan akhir~Start from the final answer;↩️=Buat operasi songsang~Do the inverse operations;🎯=Jumpa nombor asal~Find the first number'],
    ['Contohnya, saya fikir satu nombor. Saya darab dengan dua, kemudian tambah enam. Jawapannya dua puluh.|For example, I think of a number. I multiply it by two, then add six. The answer is twenty.', 'fig:aliran ?,_,20;× 2,+ 6'],
    ['Mula dari belakang. Dua puluh tolak enam ialah empat belas.|Start from the end. Twenty minus six is fourteen.', 'fig:aliran ?,14,20;× 2,− 6;20 − 6 = 14;2'],
    ['Empat belas bahagi dua ialah tujuh. Jadi nombor asal ialah tujuh.|Fourteen divided by two is seven. So the first number is seven.', 'fig:aliran 7,14,20;÷ 2,− 6;14 ÷ 2 = 7;1'],
    ['Semak dari depan. Tujuh darab dua, tambah enam, sama dengan dua puluh. Betul!|Check from the front. Seven times two, plus six, equals twenty. Correct!', 'fig:tulis 7 × 2 + 6 = 20 ✅']);

  /* ===== Tahun 5 ===== */
  V('5-nombor',
    ['Satu juta ialah seribu kali seribu. Nombor ini ada enam sifar.|One million is one thousand times one thousand. It has six zeros.', 'fig:tulis 1000 × 1000;*= 1000000'],
    ['Baca nombor besar dalam dua kumpulan: ribu dahulu, kemudian ratus, puluh dan sa.|Read a big number in two groups: the thousands first, then the hundreds, tens and ones.', 'fig:nilai 375248;0;375 ribu, 248~375 thousand, 248'],
    ['Digit tujuh di tempat puluh ribu bernilai tujuh puluh ribu.|The digit seven in the ten thousands place is worth seventy thousand.', 'fig:nilai 375248;2'],
    ['Nombor perdana hanya boleh dibahagi tepat dengan satu dan dirinya sendiri.|A prime number can only be divided exactly by one and itself.', 'fig:perdana 30;2, 3, 5, 7, 11, 13, …'],
    ['Satu bukan nombor perdana. Dua ialah satu-satunya nombor perdana yang genap.|One is not a prime number. Two is the only even prime number.', 'fig:tulis !1 bukan perdana~!1 is not prime;*2 perdana dan genap~*2 is prime and even']);
  V('5-operasi',
    ['Untuk mendarab dengan nombor dua digit, darab dengan sa, kemudian dengan puluh, kemudian tambah.|To multiply by a two-digit number, multiply by the ones, then by the tens, then add.', 'fig:tulis 132 × 24;132 × 4 = 528;132 × 20 = 2640;*528 + 2640 = 3168'],
    ['Untuk membahagi dengan nombor dua digit, senaraikan gandaan nombor itu dahulu.|To divide by a two-digit number, list the multiples of that number first.', 'fig:senarai 12=12,24,36,48*,60;48 ÷ 12 = 4'],
    ['Operasi bergabung ada urutan. Kurungan dahulu, kemudian darab dan bahagi, akhir sekali tambah dan tolak.|Mixed operations have an order. Brackets first, then multiply and divide, and last add and subtract.', 'fig:langkah ( )=Kurungan~Brackets;× ÷=Darab dan bahagi~Multiply and divide;+ −=Tambah dan tolak~Add and subtract'],
    ['Lihat contoh ini. Selesaikan dalam kurungan dahulu, kemudian baru darab.|Look at this example. Work out the brackets first, then multiply.', 'fig:tulis (8 + 4) × 5;12 × 5;*60'],
    ['Tanpa kurungan, jawapannya berubah. Jadi salin soalan dengan teliti.|Without the brackets, the answer changes. So copy the question carefully.', 'fig:tulis (8 + 4) × 5 = 60;8 + 4 × 5 = 28']);
  V('5-wang',
    ['Untung bermaksud jual lebih mahal daripada kos. Untung ialah harga jual tolak harga kos.|Profit means selling for more than the cost. Profit is the selling price minus the cost price.', 'fig:harga 🏷️=RM50,📦=RM35,😀=RM15;−,=;untung = RM15~profit = RM15'],
    ['Rugi bermaksud jual lebih murah daripada kos. Rugi ialah harga kos tolak harga jual.|Loss means selling for less than the cost. Loss is the cost price minus the selling price.', 'fig:harga 📦=RM35,🏷️=RM28,😟=RM7;−,=;rugi = RM7~loss = RM7'],
    ['Diskaun ialah potongan harga. Cari peratus daripada harga asal dahulu.|A discount is money taken off the price. Find the percentage of the original price first.', 'fig:tulis 25/100 × RM80;*= RM20'],
    ['Kemudian tolak diskaun daripada harga asal. Lapan puluh tolak dua puluh ialah enam puluh ringgit.|Then subtract the discount from the original price. Eighty minus twenty is sixty ringgit.', 'fig:harga 👟=RM80,✂️=RM20,🛍️=RM60;−,='],
    ['Faedah ialah wang tambahan daripada simpanan di bank. Darab wang simpanan dengan kadar setahun dan bilangan tahun.|Interest is extra money earned from savings in a bank. Multiply the savings by the yearly rate and the number of years.', 'fig:tulis RM1000 × 3/100 × 2;*= RM60']);
  V('5-masa',
    ['Tempoh yang panjang diukur dalam tahun, dekad dan abad.|Long periods are measured in years, decades and centuries.', 'fig:langkah 📅=1 tahun = 12 bulan~1 year = 12 months;🔟=1 dekad = 10 tahun~1 decade = 10 years;💯=1 abad = 100 tahun~1 century = 100 years'],
    ['Untuk menukar dekad kepada tahun, darab sepuluh. Untuk menukar abad kepada tahun, darab seratus.|To change decades to years, multiply by ten. To change centuries to years, multiply by one hundred.', 'fig:tulis 3 dekad = 30 tahun~3 decades = 30 years;2 abad = 200 tahun~2 centuries = 200 years'],
    ['Perjalanan yang melepasi tengah malam dikira dalam dua bahagian.|A journey that passes midnight is worked out in two parts.', 'fig:masa 2230,0000,0615;1 jam 30 minit~1 hour 30 min,6 jam 15 minit~6 hours 15 min;7 jam 45 minit~7 hours 45 minutes'],
    ['Semasa menambah masa, enam puluh minit ditukar kepada satu jam.|When adding times, change sixty minutes into one hour.', 'fig:tulis 2 jam 40 min + 1 jam 35 min~2 h 40 min + 1 h 35 min;3 jam 75 min~3 h 75 min;*4 jam 15 min~*4 h 15 min'],
    ['Semasa menolak masa, pinjam satu jam sebagai enam puluh minit, bukan seratus.|When subtracting times, borrow one hour as sixty minutes, not one hundred.', 'fig:tulis 4 jam 10 min − 1 jam 30 min~4 h 10 min − 1 h 30 min;3 jam 70 min − 1 jam 30 min~3 h 70 min − 1 h 30 min;*2 jam 40 min~*2 h 40 min']);
  V('5-ukuran',
    ['Semua penukaran menggunakan sepuluh, seratus atau seribu.|Every conversion uses ten, one hundred or one thousand.', 'fig:jadual Besar~Big,Kecil~Small/1 km,1000 m/1 m,100 cm/1 kg,1000 g/1 ℓ,1000 mℓ'],
    ['Mendarab dengan seribu menggerakkan titik perpuluhan tiga tempat ke kanan.|Multiplying by one thousand moves the decimal point three places to the right.', 'fig:tulis 3.25 km × 1000;*3250 m'],
    ['Membahagi dengan seribu menggerakkan titik perpuluhan tiga tempat ke kiri.|Dividing by one thousand moves the decimal point three places to the left.', 'fig:tulis 480 g ÷ 1000;*0.48 kg'],
    ['Untuk soalan harga dan jisim, cari jumlah jisim dahulu, kemudian tukar unit.|For mass problems, find the total mass first, then change the unit.', 'fig:tulis 6 📦 × 750 g;= 4500 g;*= 4.5 kg'],
    ['Semak sama ada jawapan munasabah. Sebotol air tidak mungkin dua ratus liter.|Check that the answer makes sense. A bottle of water cannot hold two hundred litres.', 'fig:tulis *🥤 = 500 mℓ ✔;!🥤 = 200 ℓ ✘']);
  V('5-ruang',
    ['Luas segi tiga ialah separuh daripada luas segi empat tepat di sekelilingnya.|The area of a triangle is half the area of the rectangle around it.', 'fig:segitiga 8;6'],
    ['Untuk bentuk gabungan, pecahkan kepada segi empat dahulu, kemudian tambah luasnya.|For a combined shape, split it into rectangles first, then add the areas.', 'fig:bentukL'],
    ['Isi padu ialah berapa banyak kubus kecil yang muat di dalam sesuatu bentuk.|Volume is how many small cubes fit inside a shape.', 'fig:isipadu 4;2;2'],
    ['Isi padu kuboid ialah panjang darab lebar darab tinggi. Unitnya sentimeter padu.|The volume of a cuboid is length times width times height. The unit is cubic centimetres.', 'fig:isipadu 6;4;3'],
    ['Sudut pada garis lurus berjumlah seratus lapan puluh darjah. Tolak untuk mencari sudut yang tinggal.|Angles on a straight line add up to one hundred and eighty degrees. Subtract to find the missing angle.', 'fig:sudutlurus 110']);
  V('5-knk',
    ['Jarak antara dua titik pada garis mengufuk dicari dengan menolak nilai x.|The distance between two points on a horizontal line is found by subtracting the x values.', 'fig:jarak'],
    ['Nisbah menunjukkan bahagian. Satu nisbah tiga bermaksud semuanya empat bahagian.|A ratio shows parts. One to three means four parts altogether.', 'fig:model Ali=1,Bala=3;;1 + 3 = 4 bahagian~1 + 3 = 4 parts'],
    ['Bahagi jumlah dengan bilangan bahagian untuk mencari nilai satu bahagian.|Divide the total by the number of parts to find the value of one part.', 'fig:model Ali=1,Bala=3;12;48;48 ÷ 4 = 12'],
    ['Kemudian darab. Ali dapat dua belas dan Bala dapat tiga puluh enam.|Then multiply. Ali gets twelve and Bala gets thirty-six.', 'fig:tulis Ali: 1 × 12 = 12;Bala: 3 × 12 = 36'],
    ['Dalam kadaran, jika satu kuantiti menjadi dua kali ganda, kuantiti yang satu lagi juga menjadi dua kali ganda.|In a proportion, if one quantity doubles, the other quantity doubles too.', 'fig:jadual Tepung~Flour,Telur~Eggs/200 g,3/400 g,6/600 g,9']);
  V('5-kbat',
    ['Bila ada banyak kemungkinan, buat jadual yang teratur.|When there are many possibilities, make a neat table.', 'fig:langkah 📋=Susun dalam jadual~Set out a table;🔎=Semak setiap baris~Check each row;🎯=Pilih yang tepat~Pick the one that fits'],
    ['Contohnya, ada ayam dan kambing di ladang. Jumlahnya sepuluh ekor dan kakinya dua puluh lapan.|For example, there are chickens and goats on a farm. There are ten animals and twenty-eight legs.', 'fig:gambar 🐔;+;🐐;=10 ekor, 28 kaki~=10 animals, 28 legs'],
    ['Ayam ada dua kaki dan kambing ada empat kaki. Cuba satu demi satu dalam jadual.|A chicken has two legs and a goat has four legs. Try them one by one in the table.', 'fig:jadual 🐔,🐐,Kaki~Legs/8,2,24/7,3,26/6,4,28'],
    ['Enam ekor ayam dan empat ekor kambing memberi tepat dua puluh lapan kaki.|Six chickens and four goats give exactly twenty-eight legs.', 'fig:tulis 6 🐔 × 2 = 12;4 🐐 × 4 = 16;*12 + 16 = 28 ✔'],
    ['Lihat pola juga. Setiap kali satu ayam ditukar dengan kambing, kaki bertambah dua.|Look for the pattern too. Each time one chicken is swapped for a goat, the legs go up by two.', 'fig:pola 24,26,28;+2']);

  /* ===== Tahun 6 ===== */
  V('6-nombor',
    ['Faktor ialah nombor yang membahagi dengan tepat. Faktor datang berpasangan.|A factor is a number that divides exactly. Factors come in pairs.', 'fig:faktor 12;1 × 12,   2 × 6,   3 × 4'],
    ['Gandaan ialah hasil sifir sesuatu nombor. Gandaan tidak pernah habis.|A multiple is a result from a times table. Multiples never end.', 'fig:senarai 4=4,8,12,16,20'],
    ['Faktor sepunya terbesar ialah nombor terbesar yang membahagi kedua-dua nombor dengan tepat.|The highest common factor is the largest number that divides both numbers exactly.', 'fig:senarai 12=1,2,3,4,6*,12/18=1,2,3,6*,9,18;6'],
    ['Gandaan sepunya terkecil ialah nombor pertama yang ada dalam kedua-dua sifir.|The lowest common multiple is the first number that is in both times tables.', 'fig:senarai 4=4,8,12*,16,20/6=6,12*,18,24;12'],
    ['Dalam operasi bergabung, selesaikan kurungan dahulu, kemudian darab dan bahagi, kemudian tambah dan tolak.|In mixed operations, do the brackets first, then multiply and divide, then add and subtract.', 'fig:tulis 50 − (6 + 4) × 3;50 − 10 × 3;50 − 30;*20']);
  V('6-pecahan',
    ['Nombor bercampur ditukar kepada pecahan tak wajar dahulu. Dua setengah ialah lima per dua.|Change a mixed number to an improper fraction first. Two and a half is five halves.', 'fig:pizza 2/2,2/2,1/2;+,+;2 + 1/2 = 5/2'],
    ['Untuk mendarab perpuluhan, darab seperti nombor bulat, kemudian letak titik semula.|To multiply decimals, multiply like whole numbers, then put the point back.', 'fig:tulis 1.25 × 3;125 × 3 = 375;*3.75'],
    ['Untuk mencari peratus daripada suatu nilai, tulis peratus sebagai pecahan daripada seratus dan darab.|To find a percentage of an amount, write it as a fraction of one hundred and multiply.', 'fig:tulis 20/100 × 150;*= 30'],
    ['Cara cepat: cari sepuluh peratus dahulu dengan membahagi sepuluh, kemudian gandakan.|A quick way: find ten percent first by dividing by ten, then double it.', 'fig:tulis 10% = 150 ÷ 10 = 15;*20% = 15 × 2 = 30'],
    ['Untuk menukar pecahan kepada peratus, darab dengan seratus. Tiga per empat ialah tujuh puluh lima peratus.|To change a fraction to a percentage, multiply by one hundred. Three quarters is seventy-five percent.', 'fig:ratus 75;;= 3/4']);
  V('6-wang',
    ['Untung atau rugi dicari dengan membanding harga jual dan harga kos.|Profit or loss is found by comparing the selling price with the cost price.', 'fig:banding 😀=jual > kos~sell > cost;😟=jual < kos~sell < cost;⚖️'],
    ['Peratus untung ialah untung dibahagi harga kos, kemudian didarab seratus.|Percentage profit is the profit divided by the cost price, then multiplied by one hundred.', 'fig:tulis 10/40 × 100%;*= 25%'],
    ['Cukai ditambah pada harga. Cari peratus cukai dahulu, kemudian tambah.|Tax is added to the price. Work out the tax first, then add it.', 'fig:tulis 6/100 × RM50 = RM3;*RM50 + RM3 = RM53'],
    ['Faedah mudah ialah wang simpanan darab kadar darab tempoh dalam tahun.|Simple interest is the savings times the rate times the time in years.', 'fig:tulis RM2000 × 4/100 × 3;*= RM240'],
    ['Aset ialah benda berharga yang kamu miliki. Liabiliti ialah hutang yang perlu dibayar.|An asset is something valuable that you own. A liability is a debt you must pay.', 'fig:banding 🏠=aset~asset;💳=liabiliti~liability;⚖️']);
  V('6-masa',
    ['Zon masa berlainan di seluruh dunia. Apabila siang di Malaysia, malam di negara lain.|Time zones differ around the world. When it is day in Malaysia, it is night in some other countries.', 'fig:banding ☀️=Malaysia;🌙=New York;🌍'],
    ['Untuk mencari masa di tempat lain, tambah atau tolak beza jamnya.|To find the time in another place, add or subtract the difference in hours.', 'fig:langkah ➡️=Lebih awal: tambah jam~Ahead: add hours;⬅️=Lebih lewat: tolak jam~Behind: subtract hours'],
    ['Contohnya, Tokyo lebih awal satu jam daripada Kuala Lumpur. Jika di sini jam sembilan, di Tokyo jam sepuluh.|For example, Tokyo is one hour ahead of Kuala Lumpur. If it is nine here, it is ten in Tokyo.', 'fig:jam 9:00=Kuala Lumpur,10:00=Tokyo;+1 jam~+1 hour'],
    ['Untuk tempoh perjalanan yang melepasi tengah malam, kira hingga tengah malam dahulu.|For a journey that passes midnight, count up to midnight first.', 'fig:masa 2145,0000,0520;2 jam 15 minit~2 hours 15 min,5 jam 20 minit~5 hours 20 min;7 jam 35 minit~7 hours 35 minutes'],
    ['Pecahan jam boleh ditukar kepada minit. Suku jam ialah lima belas minit.|A fraction of an hour can be changed to minutes. A quarter of an hour is fifteen minutes.', 'fig:tulis 1/4 × 60 minit~1/4 × 60 minutes;*= 15 minit~*= 15 minutes']);
  V('6-ukuran',
    ['Soalan ukuran selalunya ada dua atau tiga langkah. Samakan unit pada langkah pertama.|Measurement problems often have two or three steps. Make the units the same in the first step.', 'fig:langkah 📏=Samakan unit~Make the units the same;🧮=Kira~Work it out;🔁=Tukar ke unit yang diminta~Change to the unit asked'],
    ['Contohnya, satu tangki ada lima liter air. Setiap botol muat dua ratus lima puluh mililiter.|For example, a tank holds five litres of water. Each bottle holds two hundred and fifty millilitres.', 'fig:banding 🪣=5 ℓ;🥤=250 mℓ;→'],
    ['Tukar liter kepada mililiter, kemudian bahagi. Lima ribu bahagi dua ratus lima puluh ialah dua puluh botol.|Change litres to millilitres, then divide. Five thousand divided by two hundred and fifty is twenty bottles.', 'fig:tulis 5 ℓ = 5000 mℓ;*5000 ÷ 250 = 20 🥤'],
    ['Pecahan dan perpuluhan juga boleh ditukar. Tiga per empat kilogram ialah tujuh ratus lima puluh gram.|Fractions and decimals can be changed too. Three quarters of a kilogram is seven hundred and fifty grams.', 'fig:tulis 3/4 × 1000 g;*= 750 g'],
    ['Jangan lupa tulis unit pada jawapan. Nombor tanpa unit belum lengkap.|Do not forget to write the unit in your answer. A number without a unit is not complete.', 'fig:tulis !Jawapan: 750 ✘~!Answer: 750 ✘;*Jawapan: 750 g ✔~*Answer: 750 g ✔']);
  V('6-ruang',
    ['Jejari ialah garis dari pusat ke tepi bulatan. Diameter ialah dua kali jejari.|A radius is a line from the centre to the edge of a circle. The diameter is twice the radius.', 'fig:bulatan 7'],
    ['Semua sudut dalam segi tiga berjumlah seratus lapan puluh darjah.|All the angles in a triangle add up to one hundred and eighty degrees.', 'fig:jumsudut'],
    ['Untuk mencari sudut yang tinggal, tolak sudut yang diketahui daripada jumlahnya.|To find a missing angle, subtract the known angles from the total.', 'fig:sudutsegitiga 60;70'],
    ['Untuk bentuk gabungan, cari luas setiap bahagian, kemudian tambah.|For a combined shape, find the area of each part, then add.', 'fig:bentukL'],
    ['Isi padu bentuk gabungan juga sama caranya. Kira setiap kuboid, kemudian jumlahkan.|The volume of a combined shape works the same way. Work out each cuboid, then add them up.', 'fig:tulis 6 × 4 × 3 = 72;2 × 2 × 2 = 8;*72 + 8 = 80 cm³']);
  V('6-knk',
    ['Nisbah boleh diringkaskan dengan faktor sepunya terbesar.|A ratio can be simplified with the highest common factor.', 'fig:ringkas 24;36;12'],
    ['Jika beza diberi, cari beza bahagian dahulu, bukan jumlah bahagian.|If the difference is given, find the difference in parts first, not the total parts.', 'fig:model Ana=2,Siti=5;;beza = 5 − 2 = 3 bahagian~difference = 5 − 2 = 3 parts'],
    ['Contohnya, Siti ada lima belas setem lebih daripada Ana. Lima belas bahagi tiga ialah lima.|For example, Siti has fifteen more stamps than Ana. Fifteen divided by three is five.', 'fig:model Ana=2,Siti=5;5;;15 ÷ 3 = 5'],
    ['Jadi Ana ada sepuluh setem dan Siti ada dua puluh lima setem.|So Ana has ten stamps and Siti has twenty-five stamps.', 'fig:tulis Ana = 2 × 5 = 10;Siti = 5 × 5 = 25'],
    ['Koordinat memberi kedudukan yang tepat pada peta. Baca x dahulu, kemudian y.|Coordinates give an exact position on a map. Read x first, then y.', 'fig:koord 10;7,4=🏫']);
  V('6-data',
    ['Mod ialah nilai yang paling kerap muncul. Median ialah nilai di tengah selepas disusun.|The mode is the value that appears most often. The median is the middle value after sorting.', 'fig:tulis 4,  6,  7,  9,  9;mod = 9~mode = 9;*median = 7'],
    ['Min ialah jumlah semua nilai dibahagi bilangan nilai. Julat ialah nilai terbesar tolak nilai terkecil.|The mean is the total of all the values divided by how many there are. The range is the largest minus the smallest.', 'fig:tulis min = 35 ÷ 5 = 7~mean = 35 ÷ 5 = 7;julat = 9 − 4 = 5~range = 9 − 4 = 5'],
    ['Carta pai menunjukkan bahagian daripada keseluruhan. Satu bulatan penuh ialah seratus peratus.|A pie chart shows parts of a whole. One full circle is one hundred percent.', 'fig:pai Bola~Ball=50,Renang~Swimming=30,Larian~Running=20;50% + 30% + 20% = 100%'],
    ['Untuk mencari bilangan, darab peratus dengan jumlah. Tiga puluh peratus daripada empat puluh orang ialah dua belas orang.|To find the number, multiply the percentage by the total. Thirty percent of forty people is twelve people.', 'fig:tulis 30/100 × 40;*= 12 orang~*= 12 people'],
    ['Kebolehjadian memberitahu sejauh mana sesuatu akan berlaku, daripada mustahil hingga pasti.|Likelihood tells us how likely something is to happen, from impossible to certain.', 'fig:peluang 3;🪙 kepala atau ekor~🪙 heads or tails']);
  V('6-kbat',
    ['Soalan KBAT Tahun Enam selalunya menggabungkan beberapa topik. Pecahkan kepada soalan kecil.|Year Six HOTS questions often combine several topics. Break them into smaller questions.', 'fig:langkah 🧩=Pecahkan soalan~Break it up;✏️=Lukis model atau jadual~Draw a model or table;🧮=Selesaikan satu-satu~Solve one by one;✅=Semak semula~Check again'],
    ['Contohnya, sebuah beg berharga seratus dua puluh ringgit diberi diskaun dua puluh lima peratus.|For example, a bag costing one hundred and twenty ringgit has a twenty-five percent discount.', 'fig:harga 🎒=RM120,✂️=25%,🛍️=?;−,='],
    ['Dua puluh lima peratus ialah satu per empat. Satu per empat daripada seratus dua puluh ialah tiga puluh.|Twenty-five percent is one quarter. One quarter of one hundred and twenty is thirty.', 'fig:model Harga~Price=4;30;RM120;120 ÷ 4 = 30'],
    ['Harga baharu ialah sembilan puluh ringgit. Jika Aina simpan lima belas ringgit seminggu, dia perlukan enam minggu.|The new price is ninety ringgit. If Aina saves fifteen ringgit a week, it takes six weeks.', 'fig:tulis RM120 − RM30 = RM90;*RM90 ÷ RM15 = 6 minggu~*RM90 ÷ RM15 = 6 weeks'],
    ['Tulis jalan kerja dengan kemas. Markah diberi untuk setiap langkah yang betul.|Write your working neatly. Marks are given for every correct step.', 'fig:langkah 📝=Tulis setiap langkah~Write every step;🔁=Semak dengan cara lain~Check another way;🏷️=Tulis unit~Write the unit']);
})();
