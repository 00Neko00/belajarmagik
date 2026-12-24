/* Matematik rendah: 15 pelajaran Snowy yang sedia ada (ayat sama tepat dengan rakaman mm-…-VIDEO). Jangan ubah ayat di sini; lukisan sahaja boleh diubah. */
(function () {
  const I = PELBAGAI.isi, V = (id, v) => { I[id] = { v, c: [] }; };
  const hai = 'Hai! Saya Snowy. Jom kenal nombor bersama-sama!|Hi! I am Snowy. Let\'s learn about numbers together!';
  const rumah = 'Setiap digit duduk di rumah sendiri. Rumah paling kanan ialah rumah sa.|Every digit lives in its own house. The house on the right is the ones house.';
  const bundar = 'Membundar bermaksud cari kawan terdekat di garis nombor.|Rounding means find the nearest friend on the number line.';
  V('1-nombor', [
    [hai, 'fig:snowy 1;2;3'],
    ['Ini nombor empat puluh tujuh. Kita boleh tunjuk dengan blok!|This is the number forty-seven. We can show it with blocks!', 'fig:blok 47'],
    [rumah, 'fig:nilai 47;2;7 sa~7 ones'],
    ['Digit empat di depan nilainya paling besar: empat puluh.|The first digit four is worth the most: forty.', 'fig:nilai 47;1;4 puluh = 40~4 tens = 40'],
    [bundar, 'fig:garis 40;50;1;47=47;47>50=;47 → 50'],
    ['Giliran kamu! Berapakah nilai digit empat dalam empat puluh tujuh?|Your turn! What is the value of the digit four in forty-seven?', 'fig:nilai 47;1;?'],
  ]);
  V('1-operasi', [
    ['Tambah bermaksud gabungkan semua. Tiga epal dan dua epal jadi lima epal!|Add means put them all together. Three apples and two apples make five apples!', 'fig:gambar 🍎🍎🍎;+;🍎🍎;=3 + 2 = 5'],
    ['Tolak bermaksud ambil keluar. Lima kek, makan dua, tinggal tiga.|Subtract means take away. Five cakes, eat two, three are left.', 'fig:ambil 5;2;🧁'],
    ['Darab bermaksud kumpulan yang sama banyak. Tiga kumpulan, setiap satu empat bintang: tiga darab empat sama dengan dua belas.|Multiply means groups of the same size. Three groups of four stars: three times four equals twelve.', 'fig:kumpul 3;4;⭐'],
    ['Bahagi bermaksud kongsi sama rata. Dua belas gula-gula untuk tiga kawan: setiap kawan dapat empat.|Divide means share equally. Twelve sweets for three friends: each friend gets four.', 'fig:kumpul 3;4;🍬;12 ÷ 3 = 4'],
    ['Nombor besar? Susun sebaris. Mula dari kanan. Jika lebih sembilan, bawa satu ke kiri, ikut anak panah merah jambu!|Big numbers? Line them up. Start from the right. If it is more than nine, carry one to the left, following the pink arrow!', 'fig:lajur 47;36;+;1.;7 + 6 = 13'],
    ['Giliran kamu! Ada empat pinggan. Setiap pinggan ada dua kuih. Berapa kuih semuanya?|Your turn! There are four plates with two cakes on each. How many cakes altogether?', 'fig:kumpul 4;2;🧁;4 × 2 = ?'],
  ]);
  const pizza = ['Sebiji pizza dipotong kepada empat bahagian sama besar.|A pizza is cut into four equal pieces.', 'fig:pizza 4/4'];
  const keping = ['Ali makan satu keping. Itu satu per empat. Nombor bawah bermaksud semua kepingan. Nombor atas bermaksud yang diambil.|Ali eats one piece. That is one quarter. Bottom number means all the pieces. Top number means the pieces taken.', 'fig:pecahan 1;4'];
  const sama = ['Kepingan mesti sama besar. Jika tidak sama, itu bukan pecahan!|The pieces must be the same size. If not, it is not a fraction!', 'fig:samabesar'];
  const kek = ['Giliran kamu! Kek dipotong lapan sama besar. Adik makan tiga. Pecahan apakah yang dimakan?|Your turn! A cake is cut into eight equal pieces. Little brother eats three. What fraction did he eat?', 'fig:keksoal 3;8'];
  const daripada = ['Perkataan daripada bermaksud bahagi sama rata, kemudian ambil. Tiga per empat daripada dua puluh sama dengan lima belas.|The word of means share equally, then take. Three quarters of twenty equals fifteen.', 'fig:kumpul 4;5;🍓;20 ÷ 4 = 5,  5 × 3 = 15'];
  V('1-pecahan', [pizza, keping, sama, kek]);
  V('3-pecahan', [pizza, keping, sama, daripada, kek]);
  V('5-pecahan', [pizza, keping, sama, daripada, ['Peratus bermaksud daripada seratus. Lima puluh peratus bermaksud separuh. Dua puluh lima peratus bermaksud suku.|Percent means out of one hundred. Fifty percent means half. Twenty-five percent means a quarter.', 'fig:ratus 50;25% = 25/100 = 1/4;= 50/100 = 1/2'], kek]);
  V('1-wang', [
    ['Ini wang Malaysia. Kita guna sen dan ringgit.|This is Malaysian money. We use sen and ringgit.', 'fig:wang 5s,10s,20s,50s,R1,R5,R10'],
    ['Seratus sen sama dengan satu ringgit. Dua syiling lima puluh sen sama dengan satu ringgit!|One hundred sen equals one ringgit. Two fifty sen coins make one ringgit!', 'fig:wang 50s,+,50s,=,R1;100 sen = RM1'],
    ['Di kedai: harga gula-gula tiga ringgit. Kamu beri lima ringgit. Baki bermaksud wang yang dipulangkan.|At the shop: sweets cost three ringgit. You pay five ringgit. The change is the money you get back.', 'fig:harga 💵=RM5,🍬=RM3,👛=RM2;−,=;RM5 − RM3 = RM2'],
    ['Ingat: sentiasa tulis R M pada jawapan.|Remember: always write R M in your answer.', 'fig:tulis 5 − 3 = 2;*RM5 − RM3 = RM2 ✔'],
    ['Giliran kamu! Pensel dua ringgit dan pemadam satu ringgit. Berapa jumlah harga?|Your turn! A pencil costs two ringgit and an eraser one ringgit. What is the total?', 'fig:harga ✏️=RM2,🧽=RM1,🛍️=?;+,='],
  ]);
  V('1-masa', [
    ['Jam ada dua jarum. Jarum pendek tunjuk jam. Jarum panjang tunjuk minit.|A clock has two hands. The short hand shows the hour. The long hand shows the minutes.', 'fig:jarum'],
    ['Jarum panjang di nombor enam bermaksud tiga puluh minit, iaitu setengah jam.|Long hand on six means thirty minutes, or half past.', 'fig:jam 7:00,7:30'],
    ['Satu jam sama dengan enam puluh minit. Bukan seratus!|One hour equals sixty minutes. Not one hundred!', 'fig:tulis *1 jam = 60 minit ✔~*1 hour = 60 minutes ✔;!1 jam = 100 minit ✘~!1 hour = 100 minutes ✘'],
    ['Berapa lama? Lompat ke jam genap dahulu, kemudian ke masa akhir.|How long? Jump to the full hour first, then to the end time.', 'fig:masa 9:45,10:00,10:20;15 minit~15 minutes,20 minit~20 minutes;15 + 20 = 35 minit~15 + 20 = 35 minutes'],
    ['Giliran kamu! Rancangan TV mula pukul empat dan tamat pukul lima. Berapa lama?|Your turn! A TV show starts at four and ends at five. How long is it?', 'fig:jam 4:00,5:00;?'],
  ]);
  V('1-ukuran', [
    ['Kita ukur panjang dengan pembaris, dalam sentimeter, berat dengan penimbang, dalam kilogram dan gram, dan air dengan bikar, dalam liter dan mililiter.|We measure length with a ruler, in centimetres, weight with scales, in kilograms and grams, and liquid with a jug, in litres and millilitres.', 'fig:langkah 📏=Panjang: cm, m~Length: cm, m;⚖️=Berat: g, kg~Weight: g, kg;🥛=Air: mℓ, ℓ~Liquid: mℓ, ℓ'],
    ['Mula ukur dari angka kosong pada pembaris.|Start measuring from zero on the ruler.', 'fig:pembaris 6;✏️'],
    ['Unit besar ke unit kecil: darab. Unit kecil ke unit besar: bahagi. Ikut anak panah!|Big unit to small unit: multiply. Small to big: divide. Follow the arrows!', 'fig:unit m;cm;100;1 m = 100 cm'],
    ['Sebelum tambah atau tolak, pastikan unit sama!|Before you add or subtract, make sure the units are the same!', 'fig:tulis 1 m + 20 cm;100 cm + 20 cm;*120 cm'],
    ['Giliran kamu! Satu meter sama dengan berapa sentimeter?|Your turn! How many centimetres are in one metre?', 'fig:tulis 1 m = ? cm'],
  ]);
  const sisi = ['Bentuk ada sisi, iaitu garis, dan bucu, iaitu penjuru. Segi tiga ada tiga sisi dan tiga bucu.|Shapes have sides, which are lines, and corners. A triangle has three sides and three corners.', 'fig:bentuk 3.=segi tiga~triangle;3 sisi, 3 bucu~3 sides, 3 corners'];
  const tigad = ['Bentuk tiga D boleh dipegang: kubus, silinder, sfera, kon.|Three D shapes can be held: cube, cylinder, sphere, cone.', 'fig:pepejal kubus,silinder,sfera,kon'];
  const bucu4 = ['Giliran kamu! Berapa bucu ada pada segi empat sama?|Your turn! How many corners does a square have?', 'fig:bentuk 4=segi empat sama~square;?'];
  V('1-ruang', [sisi, tigad, bucu4]);
  V('3-ruang', [sisi, tigad,
    ['Perimeter bermaksud jalan mengelilingi bentuk. Tambah semua sisi!|Perimeter means walking all the way round. Add every side!', 'fig:petak 6;4;perimeter'],
    ['Luas bermaksud berapa petak di dalam. Panjang darab lebar.|Area means how many squares fit inside. Length times width.', 'fig:petak 6;4;luas'], bucu4]);
  const data = ['Data bermaksud maklumat yang kita kumpul. Kita susun dalam gambar supaya mudah dibaca.|Data means information we collect. We put it in pictures so it is easy to read.', 'fig:jadual Buah~Fruit,Bilangan~Number/🍎 Epal~🍎 Apple,8/🍌 Pisang~🍌 Banana,4/🍊 Oren~🍊 Orange,6'];
  const pikto = ['Piktograf guna gambar. Lihat kekunci: satu gambar mungkin mewakili dua benda!|A pictograph uses pictures. Check the key: one picture might stand for two things!', 'fig:pikto Epal~Apple=4,Pisang~Banana=2,Oren~Orange=3;🟠;2'];
  const palang = ['Carta palang: palang paling tinggi bermaksud paling banyak.|A bar chart: the tallest bar means the most.', 'fig:palang Epal~Apple=8,Pisang~Banana=4,Oren~Orange=6;2;1'];
  const epal3 = ['Giliran kamu! Jika satu gambar epal mewakili dua biji epal, berapa epal untuk tiga gambar?|Your turn! If one picture of an apple stands for two apples, how many apples are three pictures?', 'fig:pikto Epal~Apple=3;🍎;2;3 × 2 = ?'];
  V('1-data', [data, pikto, palang, epal3]);
  V('5-data', [data, pikto, palang, ['Min atau purata: tambah semua, kemudian bahagi dengan berapa banyak nombor.|Mean or average: add them all, then divide by how many numbers.', 'fig:purata 4,8,6'], epal3]);
  V('1-kbat', [
    ['Soalan KBAT seperti teka-teki. Jadilah detektif!|HOTS questions are like puzzles. Be a detective!', 'fig:snowy 🔍'],
    ['Langkah satu: Baca dua kali. Apa yang diberi? Apa yang ditanya?|Step one: Read twice. What do you know? What is asked?', 'fig:langkah 📖=Baca dua kali~Read twice;📝=Apa diberi?~What do I know?;❓=Apa ditanya?~What is asked?'],
    ['Langkah dua: Lukis gambar atau cari pola.|Step two: Draw a picture or look for a pattern.', 'fig:pola 2,4,6,8;+2'],
    ['Langkah tiga: Kira satu-satu. Langkah empat: Semak, adakah jawapan masuk akal?|Step three: Work it out step by step. Step four: Check, does the answer make sense?', 'fig:langkah 3;🧮=Kira satu-satu~Work it out;✅=Semak jawapan~Check the answer'],
    ['Giliran kamu! Apakah nombor seterusnya? Lima, sepuluh, lima belas, dua puluh|Your turn! What comes next? Five, ten, fifteen, twenty', 'fig:pola 5,10,15,20,?;+5'],
  ]);
  V('3-nombor', [
    [hai, 'fig:snowy 100;200;300'],
    ['Ini nombor tiga ratus lima puluh dua. Kita boleh tunjuk dengan blok!|This is the number three hundred and fifty-two. We can show it with blocks!', 'fig:blok 352'],
    [rumah, 'fig:nilai 352;3;2 sa~2 ones'],
    ['Digit tiga di depan nilainya paling besar: tiga ratus.|The first digit three is worth the most: three hundred.', 'fig:nilai 352;1;3 ratus = 300~3 hundreds = 300'],
    [bundar, 'fig:garis 300;400;10;352=352;352>400=;352 → 400'],
    ['Giliran kamu! Berapakah nilai digit tiga dalam tiga ratus lima puluh dua?|Your turn! What is the value of the digit three in three hundred and fifty-two?', 'fig:nilai 352;1;?'],
  ]);
  V('3-knk', [
    ['Koordinat seperti alamat rumah. Dua, tiga bermaksud jalan ke kanan dua, kemudian naik tiga.|Coordinates are like a home address. Two, three means walk right two, then up three.', 'fig:koord 6;2,3=A'],
    ['Ingat: Masuk rumah dahulu, baru naik tangga. Kanan dahulu, kemudian atas.|Remember: Walk in first, then go upstairs. Across first, then up.', 'fig:langkah ➡️=Kanan dahulu (x)~Across first (x);⬆️=Kemudian atas (y)~Then up (y)'],
    ['Nisbah membandingkan. Dua epal merah kepada tiga epal hijau.|A ratio compares. Two red apples to three green apples.', 'fig:nisbah 2;3;🍎;🍏'],
    ['Cari nilai satu kotak dahulu, kemudian darab!|Find the value of one box first, then multiply!', 'fig:tulis 3 📦 = RM6;1 📦 = RM6 ÷ 3 = RM2;*5 📦 = RM2 × 5 = RM10'],
    ['Giliran kamu! Koordinat tiga, satu: gerak ke mana dahulu?|Your turn! Coordinates three, one: which way do you move first?', 'fig:tulis (3, 1);➡️ ? ⬆️'],
  ]);
})();
