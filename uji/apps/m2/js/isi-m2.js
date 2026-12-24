/* Skrip video Matematik Tingkatan 1 hingga 5 (KSSM). Format: lihat js/pelbagai.js. Ditulis sendiri, belum disemak oleh guru. */
(function () {
  const I = PELBAGAI.isi;
  I['1-c1'] = { v: [
    ["Integer ialah nombor bulat positif, nombor bulat negatif dan sifar.|Integers are positive whole numbers, negative whole numbers and zero.", "=−3, −2, −1, 0, 1, 2, 3"],
    ["Pada garis nombor, nombor di sebelah kanan sentiasa lebih besar.|On a number line, the number on the right is always greater.", "−3 → 0 → 3"],
    ["Menolak nombor negatif sama seperti menambah nombor positif.|Subtracting a negative number is the same as adding a positive number.", "=5 − (−2) = 5 + 2"],
    ["Apabila dua nombor negatif didarab, jawapannya positif.|When two negative numbers are multiplied, the answer is positive.", "=(−3) × (−4) = 12"],
    ["Nombor nisbah ialah nombor yang boleh ditulis sebagai pecahan dengan pengangka dan penyebut integer. Penyebutnya bukan sifar.|A rational number can be written as a fraction with an integer numerator and denominator. The denominator is not zero.", "1/2 · −0.75 · 4"],
  ], c: [] };
  I['1-c2'] = { v: [
    ["Faktor membahagi suatu nombor dengan tepat. Gandaan pula ialah hasil darab nombor itu dengan nombor bulat.|A factor divides a number exactly. A multiple is the product of the number and a whole number.", "Faktor 12: 1, 2, 3, 4, 6, 12 ⚖ Gandaan 12: 12, 24, 36|Factors of 12: 1, 2, 3, 4, 6, 12 ⚖ Multiples of 12: 12, 24, 36"],
    ["Nombor perdana ada dua faktor sahaja: satu dan nombor itu sendiri.|A prime number has only two factors: one and itself.", "2 · 3 · 5 · 7 · 11"],
    ["Pemfaktoran perdana menulis nombor sebagai hasil darab nombor perdana.|Prime factorisation writes a number as a product of prime numbers.", "=12 = 2 × 2 × 3"],
    ["Guna FSTB untuk membahagi benda kepada kumpulan yang sama besar dan sebanyak mungkin.|Use the HCF to share things into the greatest possible number of equal groups.", "🍎 → 👥 → FSTB|🍎 → 👥 → HCF"],
    ["Guna GSTK untuk mencari bila dua perkara berlaku serentak semula.|Use the LCM to find when two events happen together again.", "🚌 · 🚌 · GSTK|🚌 · 🚌 · LCM"],
  ], c: [] };
  I['1-c3'] = { v: [
    ["Kuasa dua sesuatu nombor ialah nombor itu didarab dengan dirinya sendiri.|The square of a number is the number multiplied by itself.", "=5 × 5 = 25"],
    ["Punca kuasa dua ialah operasi songsang bagi kuasa dua.|Finding a square root is the inverse of squaring.", "5 → 25 → 5"],
    ["Kuasa tiga bermaksud nombor itu didarab dengan dirinya sebanyak tiga faktor, seperti isi padu kubus.|Cubing means using the number as a factor three times, like the volume of a cube.", "=2 × 2 × 2 = 8"],
    ["Nombor negatif apabila dikuasatigakan tetap negatif.|A negative number stays negative when it is cubed.", "=(−2) × (−2) × (−2) = −8"],
    ["Untuk menganggar punca kuasa dua, cari dua kuasa dua sempurna yang terdekat.|To estimate a square root, find the two nearest perfect squares.", "25 → 30 → 36"],
  ], c: [] };
  I['1-c4'] = { v: [
    ["Nisbah membandingkan dua atau tiga kuantiti yang sama jenis dan sama unit.|A ratio compares two or three quantities of the same kind in the same unit.", "🍎🍎 ⚖ 🍏🍏🍏"],
    ["Darab atau bahagi semua bahagian dengan nombor yang sama untuk mendapat nisbah setara.|Multiply or divide every part by the same number to get an equivalent ratio.", "2 : 3 → 4 : 6 → 6 : 9"],
    ["Kadar membandingkan dua kuantiti dengan unit yang berlainan, seperti kilometer sejam.|A rate compares two quantities with different units, such as kilometres per hour.", "🚗 kilometer ⚖ ⏱️ jam|🚗 kilometres ⚖ ⏱️ hours"],
    ["Kadaran menyatakan bahawa dua nisbah atau dua kadar adalah sama.|A proportion states that two ratios or two rates are equal.", "=2 : 3 = 4 : 6"],
    ["Dalam kaedah unitari, cari nilai satu unit dahulu, kemudian darab.|In the unitary method, find the value of one unit first, then multiply.", "3 pen → 1 pen → 5 pen|3 pens → 1 pen → 5 pens"],
  ], c: [] };
  I['1-c5'] = { v: [
    ["Pemboleh ubah ialah huruf yang mewakili nilai yang tidak diketahui atau berubah.|A variable is a letter that stands for an unknown or changing value.", "📦 = x"],
    ["Sebutan serupa mempunyai pemboleh ubah yang sama dengan kuasa yang sama.|Like terms have the same variables with the same powers.", "Serupa: 2x, 5x ⚖ Tidak serupa: 2x, 5y|Like: 2x, 5x ⚖ Unlike: 2x, 5y"],
    ["Hanya sebutan serupa boleh ditambah atau ditolak.|Only like terms can be added or subtracted.", "=2x + 5x = 7x"],
    ["Untuk mendarab, darab nombor dengan nombor dan pemboleh ubah dengan pemboleh ubah.|To multiply, multiply number by number and variable by variable.", "=3a × 2b = 6ab"],
    ["Untuk menilai ungkapan, gantikan setiap huruf dengan nilainya.|To evaluate an expression, replace each letter with its value.", "x = 4 → 2x + 1 → 9"],
  ], c: [] };
  I['1-c6'] = { v: [
    ["Persamaan linear mempunyai pemboleh ubah dengan kuasa satu.|In a linear equation, the power of each variable is one.", "=2x + 3 = 11"],
    ["Persamaan seperti neraca. Apa yang dibuat di sebelah kiri mesti dibuat di sebelah kanan.|An equation is like a balance. Whatever you do on the left, you must do on the right.", "⚖️"],
    ["Tolak nombor dahulu, kemudian bahagi untuk mendapat nilai pemboleh ubah.|Remove the number first, then divide to get the value of the variable.", "2x + 3 = 11 → 2x = 8 → x = 4"],
    ["Dua persamaan serentak boleh diselesaikan dengan penggantian atau penghapusan.|Two simultaneous equations can be solved by substitution or elimination.", "Penggantian · Penghapusan|Substitution · Elimination"],
    ["Semak jawapan dengan menggantikannya ke dalam persamaan asal.|Check your answer by substituting it into the original equation.", "✅"],
  ], c: [] };
  I['1-c7'] = { v: [
    ["Ketaksamaan menunjukkan hubungan antara dua kuantiti yang tidak sama nilainya.|An inequality shows the relationship between two quantities that are not equal.", "=x > 3"],
    ["Pada garis nombor, bulatan kosong bermaksud nilai itu tidak termasuk. Bulatan padat bermaksud nilai itu termasuk.|On a number line, an open circle means the value is not included. A solid circle means it is included.", "⭕ tidak termasuk ⚖ ⚫ termasuk|⭕ not included ⚖ ⚫ included"],
    ["Selesaikan ketaksamaan linear seperti persamaan linear.|Solve a linear inequality in the same way as a linear equation.", "x + 2 > 5 → x > 3"],
    ["Apabila mendarab atau membahagi dengan nombor negatif, terbalikkan simbol ketaksamaan.|When you multiply or divide by a negative number, reverse the inequality symbol.", "−x > 2 → x < −2"],
  ], c: [] };
  I['1-c8'] = { v: [
    ["Sudut pada satu garis lurus berjumlah seratus lapan puluh darjah.|Angles on a straight line add up to one hundred and eighty degrees.", "=180°"],
    ["Sudut di sekeliling satu titik berjumlah tiga ratus enam puluh darjah.|Angles around a point add up to three hundred and sixty degrees.", "=360°"],
    ["Sudut bertentang bucu adalah sama besar.|Vertically opposite angles are equal.", "✖️"],
    ["Jika garis rentas lintang memotong garis selari, sudut sepadan sama dan sudut selang-seli sama.|When a transversal cuts parallel lines, corresponding angles are equal and alternate angles are equal.", "Sepadan: sama ⚖ Selang-seli: sama|Corresponding: equal ⚖ Alternate: equal"],
    ["Sudut pedalaman bagi garis selari berjumlah seratus lapan puluh darjah.|Interior angles between parallel lines add up to one hundred and eighty degrees.", "=a + b = 180°"],
  ], c: [] };
  I['1-c9'] = { v: [
    ["Poligon ialah bentuk tertutup dengan sisi yang lurus.|A polygon is a closed shape with straight sides.", "🔺 · ⬜ · ⬟"],
    ["Sudut pedalaman segi tiga berjumlah seratus lapan puluh darjah.|The interior angles of a triangle add up to one hundred and eighty degrees.", "🔺 → 180°"],
    ["Sudut pedalaman sisi empat berjumlah tiga ratus enam puluh darjah.|The interior angles of a quadrilateral add up to three hundred and sixty degrees.", "⬜ → 360°"],
    ["Sudut peluaran segi tiga sama dengan jumlah dua sudut pedalaman yang bertentangan dengannya.|An exterior angle of a triangle equals the sum of the two opposite interior angles.", "=c = a + b"],
    ["Segi tiga sama kaki ada dua sisi yang sama dan dua sudut tapak yang sama.|An isosceles triangle has two equal sides and two equal base angles.", "🔺"],
  ], c: [] };
  I['1-c10'] = { v: [
    ["Perimeter ialah jumlah panjang keliling sesuatu bentuk. Luas ialah saiz permukaan di dalamnya.|Perimeter is the total length around a shape. Area is the size of the surface inside it.", "🚶 Perimeter ⚖ 🟩 Luas|🚶 Perimeter ⚖ 🟩 Area"],
    ["Luas segi tiga ialah separuh daripada tapak darab tinggi.|The area of a triangle is half of the base times the height.", "=½ × tapak × tinggi|=½ × base × height"],
    ["Luas segi empat selari ialah tapak darab tinggi. Tinggi mesti serenjang dengan tapak.|The area of a parallelogram is the base times the height. The height must be perpendicular to the base.", "=tapak × tinggi|=base × height"],
    ["Luas trapezium ialah separuh daripada jumlah dua sisi selari, didarab dengan tinggi.|The area of a trapezium is half the sum of the two parallel sides, multiplied by the height.", "=½ (a + b) × t|=½ (a + b) × h"],
    ["Untuk bentuk gubahan, bahagikan kepada bentuk mudah, kemudian tambah atau tolak luasnya.|For a combined shape, split it into simple shapes, then add or subtract the areas.", "⬜ → 🔺 → ➕"],
  ], c: [] };
  I['1-c11'] = { v: [
    ["Set ialah kumpulan objek dengan ciri yang sama dan jelas.|A set is a group of objects with common and clear characteristics.", "🍎🍌🍇"],
    ["Setiap objek dalam set dipanggil unsur atau elemen.|Each object in a set is called an element.", "A = { 2, 4, 6 }"],
    ["Set kosong tidak mempunyai sebarang unsur.|An empty set has no elements.", "∅"],
    ["Set semesta mengandungi semua unsur yang dibincangkan.|The universal set contains all the elements being discussed.", "ξ"],
    ["Jika semua unsur A ada dalam B, A ialah subset bagi B.|If every element of A is in B, then A is a subset of B.", "A → B"],
  ], c: [] };
  I['1-c12'] = { v: [
    ["Data kategori menerangkan ciri. Data numerik boleh dikira atau diukur.|Categorical data describes characteristics. Numerical data can be counted or measured.", "Kategori: warna, hobi ⚖ Numerik: tinggi, umur|Categorical: colour, hobby ⚖ Numerical: height, age"],
    ["Data diskret diperoleh dengan mengira. Data selanjar diperoleh dengan mengukur.|Discrete data comes from counting. Continuous data comes from measuring.", "Diskret: bilangan murid ⚖ Selanjar: jisim|Discrete: number of pupils ⚖ Continuous: mass"],
    ["Carta palang membandingkan kategori. Carta pai menunjukkan bahagian daripada keseluruhan.|A bar chart compares categories. A pie chart shows parts of a whole.", "📊 · 🥧"],
    ["Graf garis menunjukkan perubahan mengikut masa.|A line graph shows change over time.", "📈"],
    ["Sebelum mempercayai graf, semak skala, tajuk dan sumber datanya.|Before you trust a graph, check its scale, title and data source.", "🔍"],
  ], c: [] };
  I['1-c13'] = { v: [
    ["Hipotenus ialah sisi terpanjang segi tiga bersudut tegak. Ia bertentangan dengan sudut tegak.|The hypotenuse is the longest side of a right-angled triangle. It is opposite the right angle.", "📐"],
    ["Kuasa dua hipotenus sama dengan jumlah kuasa dua bagi dua sisi yang lain.|The square of the hypotenuse equals the sum of the squares of the other two sides.", "=c² = a² + b²"],
    ["Jika dua sisi pendek ialah tiga dan empat, hipotenus ialah lima.|If the two shorter sides are three and four, the hypotenuse is five.", "3 · 4 · 5"],
    ["Untuk mencari sisi pendek, tolak kuasa duanya daripada kuasa dua hipotenus.|To find a shorter side, subtract the square of the known side from the square of the hypotenuse.", "=a² = c² − b²"],
    ["Akas teorem ini membantu kita memastikan sama ada sesuatu segi tiga mempunyai sudut tegak.|The converse of the theorem helps us check whether a triangle has a right angle.", "📐 ✅"],
  ], c: [] };
  I['2-c1'] = { v: [
    ["Pola ialah susunan yang mengikut peraturan tertentu.|A pattern is an arrangement that follows a rule.", "🔺⬜🔺⬜🔺"],
    ["Jujukan ialah set nombor atau objek yang disusun mengikut pola.|A sequence is a set of numbers or objects arranged in a pattern.", "3 → 5 → 7 → 9"],
    ["Untuk melihat pola, cari beza atau nisbah antara sebutan yang berturutan.|To see the pattern, find the difference or the ratio between consecutive terms.", "2 → 4 → 8 → 16"],
    ["Jika bezanya tetap, sebutan ke-n boleh ditulis sebagai ungkapan linear.|If the difference is constant, the nth term can be written as a linear expression.", "=3, 5, 7: 2n + 1"],
    ["Gantikan nilai n untuk mencari mana-mana sebutan tanpa menyenaraikan semuanya.|Substitute the value of n to find any term without listing them all.", "n = 10 → 21"],
  ], c: [] };
  I['2-c2'] = { v: [
    ["Untuk mengembangkan kurungan, darab setiap sebutan di dalam dengan sebutan di luar.|To expand brackets, multiply every term inside by the term outside.", "=2(x + 3) = 2x + 6"],
    ["Pemfaktoran ialah proses yang bertentangan dengan pengembangan.|Factorisation is the reverse of expansion.", "2x + 6 → 2(x + 3)"],
    ["Mula-mula, cari faktor sepunya terbesar bagi semua sebutan.|First, find the highest common factor of all the terms.", "6x · 9 → 3"],
    ["Beza dua kuasa dua boleh difaktorkan dengan tanda yang bertentangan.|A difference of two squares can be factorised using opposite signs.", "=a² − b² = (a + b)(a − b)"],
    ["Bagi pecahan algebra, samakan penyebut sebelum menambah atau menolak.|For algebraic fractions, use a common denominator before adding or subtracting.", "=x/2 + x/3 = 5x/6"],
  ], c: [] };
  I['2-c3'] = { v: [
    ["Rumus menunjukkan hubungan antara beberapa pemboleh ubah.|A formula shows the relationship between several variables.", "=v = u + at"],
    ["Perkara rumus ialah pemboleh ubah yang berada sendirian di sebelah kiri, dengan pekali satu.|The subject of a formula is the variable that stands alone on the left, with a coefficient of one.", "=A = p × l|=A = l × w"],
    ["Untuk menukar perkara rumus, guna operasi songsang pada kedua-dua belah.|To change the subject, use inverse operations on both sides.", "y = x + 5 → x = y − 5"],
    ["Songsangan bagi kuasa dua ialah punca kuasa dua.|The inverse of squaring is taking the square root.", "x² → √"],
    ["Selepas itu, gantikan nilai yang diberi dan kira jawapannya.|After that, substitute the given values and work out the answer.", "🔢 → ✅"],
  ], c: [] };
  I['2-c4'] = { v: [
    ["Poligon sekata mempunyai semua sisi yang sama panjang dan semua sudut pedalaman yang sama besar.|A regular polygon has all sides equal and all interior angles equal.", "⬟ · ⬢"],
    ["Jumlah sudut pedalaman ialah bilangan sisi tolak dua, kemudian darab seratus lapan puluh darjah.|The sum of the interior angles is the number of sides minus two, times one hundred and eighty degrees.", "=(n − 2) × 180°"],
    ["Jumlah sudut peluaran mana-mana poligon ialah tiga ratus enam puluh darjah.|The sum of the exterior angles of any polygon is three hundred and sixty degrees.", "=360°"],
    ["Bagi poligon sekata, satu sudut peluaran ialah tiga ratus enam puluh darjah dibahagi bilangan sisi.|For a regular polygon, one exterior angle is three hundred and sixty degrees divided by the number of sides.", "=360° ÷ n"],
    ["Sudut pedalaman dan sudut peluaran pada satu bucu berjumlah seratus lapan puluh darjah.|The interior and exterior angles at one vertex add up to one hundred and eighty degrees.", "=180°"],
  ], c: [] };
  I['2-c5'] = { v: [
    ["Jejari ialah jarak dari pusat ke lilitan. Diameter ialah dua kali jejari.|The radius is the distance from the centre to the circumference. The diameter is twice the radius.", "=d = 2j|=d = 2r"],
    ["Pai ialah nisbah lilitan kepada diameter. Nilainya kira-kira tiga perpuluhan satu empat.|Pi is the ratio of the circumference to the diameter. Its value is about three point one four.", "=π ≈ 3.142"],
    ["Lilitan bulatan ialah dua pai darab jejari.|The circumference of a circle is two pi times the radius.", "=2πj|=2πr"],
    ["Luas bulatan ialah pai darab jejari kuasa dua.|The area of a circle is pi times the radius squared.", "=πj²|=πr²"],
    ["Panjang lengkok dan luas sektor berkadaran dengan sudut di pusat.|Arc length and sector area are proportional to the angle at the centre.", "=θ / 360°"],
  ], c: [] };
  I['2-c6'] = { v: [
    ["Prisma mempunyai keratan rentas yang seragam. Piramid pula bertemu pada satu puncak.|A prism has a uniform cross-section. A pyramid meets at one apex.", "🧱 Prisma ⚖ 🔺 Piramid|🧱 Prism ⚖ 🔺 Pyramid"],
    ["Bentangan ialah bentuk rata yang boleh dilipat menjadi bentuk tiga dimensi.|A net is a flat shape that can be folded into a three-dimensional shape.", "📄 → 📦"],
    ["Luas permukaan ialah jumlah luas semua muka.|Surface area is the total area of all the faces.", "🟦 ➕ 🟦 ➕ 🟦"],
    ["Isi padu prisma ialah luas keratan rentas darab tinggi atau panjangnya.|The volume of a prism is the area of the cross-section times its height or length.", "=luas × tinggi|=area × height"],
    ["Isi padu piramid dan kon ialah satu pertiga daripada luas tapak darab tinggi.|The volume of a pyramid or a cone is one third of the base area times the height.", "=⅓ × luas tapak × tinggi|=⅓ × base area × height"],
  ], c: [] };
  I['2-c7'] = { v: [
    ["Koordinat menunjukkan kedudukan titik pada satah Cartes. Nilai x ditulis dahulu, kemudian nilai y.|Coordinates show the position of a point on a Cartesian plane. The x value comes first, then the y value.", "=(x, y)"],
    ["Jika dua titik sebaris secara mengufuk atau mencancang, jaraknya ialah beza koordinat.|If two points lie on a horizontal or vertical line, the distance is the difference of the coordinates.", "2 → 7 → 5"],
    ["Bagi garis condong, guna teorem Pythagoras untuk mencari jarak.|For a sloping line, use Pythagoras' theorem to find the distance.", "📐"],
    ["Titik tengah ialah purata koordinat x dan purata koordinat y.|The midpoint is the average of the x coordinates and the average of the y coordinates.", "↔️ → 📍"],
  ], c: [] };
  I['2-c8'] = { v: [
    ["Fungsi ialah hubungan yang memberi setiap input satu output sahaja.|A function is a relationship that gives each input exactly one output.", "🔢 → ⚙️ → 🔢"],
    ["Untuk melukis graf, bina jadual nilai, plot titik, kemudian sambungkan.|To draw a graph, build a table of values, plot the points, then join them.", "📋 → 📍 → 📈"],
    ["Graf fungsi linear ialah garis lurus.|The graph of a linear function is a straight line.", "📈"],
    ["Graf fungsi kuadratik berbentuk parabola.|The graph of a quadratic function is a parabola.", "=y = x²"],
    ["Tulis skala yang seragam pada kedua-dua paksi sebelum memplot.|Write a uniform scale on both axes before plotting.", "📏"],
  ], c: [] };
  I['2-c9'] = { v: [
    ["Laju ialah jarak yang dilalui bagi setiap unit masa.|Speed is the distance travelled per unit of time.", "jarak ÷ masa → laju|distance ÷ time → speed"],
    ["Laju purata ialah jumlah jarak dibahagi jumlah masa.|Average speed is the total distance divided by the total time.", "🛣️ ÷ ⏱️"],
    ["Untuk menukar kilometer sejam kepada meter sesaat, bahagi dengan tiga perpuluhan enam.|To change kilometres per hour to metres per second, divide by three point six.", "=÷ 3.6"],
    ["Pecutan ialah kadar perubahan laju terhadap masa.|Acceleration is the rate of change of speed with time.", "laju bertambah → pecutan|speed increases → acceleration"],
    ["Jika laju berkurang, pecutannya negatif. Ini dipanggil nyahpecutan.|If the speed decreases, the acceleration is negative. This is called deceleration.", "🚗 → 🛑"],
  ], c: [] };
  I['2-c10'] = { v: [
    ["Kecerunan mengukur darjah kecondongan garis lurus.|Gradient measures how steep a straight line is.", "⛰️"],
    ["Kecerunan ialah jarak mencancang dibahagi jarak mengufuk.|Gradient is the vertical distance divided by the horizontal distance.", "mencancang ÷ mengufuk → m|vertical ÷ horizontal → m"],
    ["Garis yang naik ke kanan mempunyai kecerunan positif. Garis yang turun ke kanan mempunyai kecerunan negatif.|A line that rises to the right has a positive gradient. A line that falls to the right has a negative gradient.", "📈 Positif ⚖ 📉 Negatif|📈 Positive ⚖ 📉 Negative"],
    ["Garis mengufuk mempunyai kecerunan sifar. Kecerunan garis mencancang tidak tertakrif.|A horizontal line has a gradient of zero. The gradient of a vertical line is undefined.", "↔️ 0 ⚖ ↕️ tidak tertakrif|↔️ 0 ⚖ ↕️ undefined"],
  ], c: [] };
  I['2-c11'] = { v: [
    ["Transformasi memindahkan objek kepada imej.|A transformation maps an object onto its image.", "🔺 → 🔺"],
    ["Translasi menggerakkan semua titik pada arah yang sama dan jarak yang sama.|A translation moves every point in the same direction by the same distance.", "➡️"],
    ["Pantulan membalikkan objek pada paksi pantulan, seperti cermin.|A reflection flips the object over an axis of reflection, like a mirror.", "🪞"],
    ["Putaran memusingkan objek pada satu pusat. Nyatakan pusat, sudut dan arahnya.|A rotation turns the object about a centre. State the centre, the angle and the direction.", "🔄"],
    ["Ketiga-tiganya ialah isometri kerana saiz dan bentuk objek tidak berubah.|All three are isometries because the size and shape of the object do not change.", "=sama saiz, sama bentuk|=same size, same shape"],
  ], c: [] };
  I['2-c12'] = { v: [
    ["Min ialah jumlah semua nilai dibahagi bilangan nilai.|The mean is the sum of all the values divided by the number of values.", "jumlah ÷ bilangan → min|sum ÷ number → mean"],
    ["Median ialah nilai di tengah selepas data disusun.|The median is the middle value after the data is arranged in order.", "2 · 5 · 7 → 5"],
    ["Mod ialah nilai yang paling kerap muncul.|The mode is the value that appears most often.", "3 · 3 · 3 · 8 → 3"],
    ["Nilai ekstrem banyak mempengaruhi min, tetapi kurang mempengaruhi median.|Extreme values affect the mean a lot, but affect the median less.", "Min: berubah ⚖ Median: stabil|Mean: changes ⚖ Median: steady"],
    ["Pilih sukatan yang paling sesuai dengan data dan tujuan kita.|Choose the measure that best suits the data and the purpose.", "🎯"],
  ], c: [] };
  I['2-c13'] = { v: [
    ["Ruang sampel ialah senarai semua kesudahan yang mungkin.|The sample space is the list of all possible outcomes.", "🎲 → 1, 2, 3, 4, 5, 6"],
    ["Kebarangkalian ialah bilangan kesudahan yang dikehendaki dibahagi bilangan semua kesudahan yang sama boleh jadi.|Probability is the number of favourable outcomes divided by the number of all equally likely outcomes.", "=n(A) ÷ n(S)"],
    ["Nilainya antara sifar dengan satu. Sifar bermaksud mustahil dan satu bermaksud pasti.|Its value is between zero and one. Zero means impossible and one means certain.", "0 → ½ → 1"],
    ["Kebarangkalian sesuatu peristiwa tidak berlaku ialah satu tolak kebarangkalian ia berlaku.|The probability that an event does not happen is one minus the probability that it happens.", "=1 − P(A)"],
    ["Apabila eksperimen diulang banyak kali, kebarangkalian eksperimen menghampiri kebarangkalian teori.|When an experiment is repeated many times, the experimental probability gets closer to the theoretical probability.", "🪙🪙🪙"],
  ], c: [] };
  I['3-c1'] = { v: [
    ["Indeks menunjukkan berapa kali asas digunakan sebagai faktor.|The index shows how many times the base is used as a factor.", "=2³ = 2 × 2 × 2"],
    ["Apabila mendarab kuasa dengan asas yang sama, tambah indeksnya.|When multiplying powers with the same base, add the indices.", "=a² × a³ = a⁵"],
    ["Apabila membahagi kuasa dengan asas yang sama, tolak indeksnya.|When dividing powers with the same base, subtract the indices.", "=a⁵ ÷ a² = a³"],
    ["Sebarang nombor bukan sifar yang berkuasa sifar bersamaan satu.|Any non-zero number to the power of zero equals one.", "=a⁰ = 1"],
    ["Indeks negatif bermaksud salingan. Indeks pecahan bermaksud punca kuasa.|A negative index means a reciprocal. A fractional index means a root.", "Negatif: salingan ⚖ Pecahan: punca|Negative: reciprocal ⚖ Fractional: root"],
  ], c: [] };
  I['3-c2'] = { v: [
    ["Angka bererti menunjukkan ketepatan sesuatu ukuran.|Significant figures show how accurate a measurement is.", "🎯"],
    ["Sifar di antara dua digit bukan sifar ialah angka bererti.|A zero between two non-zero digits is significant.", "305 → 3 angka bererti|305 → 3 significant figures"],
    ["Sifar di hadapan nombor perpuluhan bukan angka bererti.|Leading zeros in a decimal are not significant.", "0.0042 → 2 angka bererti|0.0042 → 2 significant figures"],
    ["Bentuk piawai menulis nombor sebagai nilai antara satu dengan sepuluh, didarab dengan kuasa sepuluh.|Standard form writes a number as a value from one up to ten, multiplied by a power of ten.", "=3.2 × 10⁵"],
    ["Nombor besar mempunyai indeks positif. Nombor yang sangat kecil mempunyai indeks negatif.|Large numbers have a positive index. Very small numbers have a negative index.", "🌍 10⁶ ⚖ 🦠 10⁻⁶"],
  ], c: [] };
  I['3-c3'] = { v: [
    ["Simpanan ialah wang yang disimpan. Pelaburan bertujuan mendapat pulangan, tetapi ada risiko.|Savings are money you keep. Investments aim to earn a return, but they carry risk.", "🐷 Simpanan ⚖ 📈 Pelaburan|🐷 Savings ⚖ 📈 Investment"],
    ["Faedah mudah dikira daripada wang asal sahaja.|Simple interest is calculated on the principal only.", "=I = Prt"],
    ["Faedah kompaun dikira daripada wang asal dan faedah yang terkumpul.|Compound interest is calculated on the principal and the accumulated interest.", "💰 → 💰💰 → 💰💰💰"],
    ["Biasanya, pelaburan dengan pulangan yang lebih tinggi mempunyai risiko yang lebih tinggi.|Usually, an investment with a higher return has a higher risk.", "📈 → ⚠️"],
    ["Bayar baki kad kredit sepenuhnya dan tepat pada masanya supaya hutang tidak bertambah.|Pay your credit card balance in full and on time so that the debt does not grow.", "💳 → ✅"],
  ], c: [] };
  I['3-c4'] = { v: [
    ["Lukisan berskala mewakili objek sebenar dengan ukuran yang berkadaran.|A scale drawing represents a real object with proportional measurements.", "🏠 → 📐"],
    ["Skala ditulis sebagai satu nisbah n. Satu unit pada lukisan mewakili n unit sebenar.|The scale is written as one to n. One unit on the drawing represents n units in real life.", "=1 : n"],
    ["Jika n lebih besar daripada satu, lukisan lebih kecil daripada objek.|If n is greater than one, the drawing is smaller than the object.", "1 : 100 → 🗺️"],
    ["Jika n lebih kecil daripada satu, lukisan lebih besar daripada objek.|If n is less than one, the drawing is larger than the object.", "1 : ½ → 🔍"],
    ["Pastikan unit sama sebelum mengira skala.|Make sure the units are the same before you calculate the scale.", "📏 cm = cm"],
  ], c: [] };
  I['3-c5'] = { v: [
    ["Dalam segi tiga bersudut tegak, sinus ialah sisi bertentangan dibahagi hipotenus.|In a right-angled triangle, sine is the opposite side divided by the hypotenuse.", "bertentangan ÷ hipotenus → sin|opposite ÷ hypotenuse → sin"],
    ["Kosinus ialah sisi bersebelahan dibahagi hipotenus.|Cosine is the adjacent side divided by the hypotenuse.", "bersebelahan ÷ hipotenus → kos|adjacent ÷ hypotenuse → cos"],
    ["Tangen ialah sisi bertentangan dibahagi sisi bersebelahan.|Tangent is the opposite side divided by the adjacent side.", "bertentangan ÷ bersebelahan → tan|opposite ÷ adjacent → tan"],
    ["Sebelum memilih nisbah, labelkan ketiga-tiga sisi berdasarkan sudut yang diberi.|Before you choose a ratio, label the three sides based on the given angle.", "📐 → 🏷️"],
    ["Untuk mencari sudut, guna fungsi songsang pada kalkulator.|To find an angle, use the inverse function on the calculator.", "🧮"],
  ], c: [] };
  I['3-c6'] = { v: [
    ["Sudut pada pusat bulatan ialah dua kali sudut pada lilitan yang dicangkum oleh lengkok yang sama.|The angle at the centre is twice the angle at the circumference subtended by the same arc.", "pusat → 2 × lilitan|centre → 2 × circumference"],
    ["Sudut pada lilitan yang dicangkum oleh lengkok yang sama adalah sama.|Angles at the circumference subtended by the same arc are equal.", "=a = b"],
    ["Sudut pada lilitan dalam semibulatan ialah sembilan puluh darjah.|The angle at the circumference in a semicircle is ninety degrees.", "=90°"],
    ["Dalam sisi empat kitaran, sudut pedalaman yang bertentangan berjumlah seratus lapan puluh darjah.|In a cyclic quadrilateral, opposite interior angles add up to one hundred and eighty degrees.", "=180°"],
    ["Tangen kepada bulatan berserenjang dengan jejari pada titik sentuhan.|A tangent to a circle is perpendicular to the radius at the point of contact.", "⚪ · 📐"],
  ], c: [] };
  I['3-c7'] = { v: [
    ["Pelan ialah imej yang dilihat dari atas. Dongakan dilihat dari hadapan atau dari sisi.|A plan is the view from above. An elevation is the view from the front or from the side.", "⬇️ Pelan ⚖ ➡️ Dongakan|⬇️ Plan ⚖ ➡️ Elevation"],
    ["Dalam unjuran ortogon, garis unjuran berserenjang dengan satah.|In an orthogonal projection, the projection lines are perpendicular to the plane.", "📐"],
    ["Sisi yang boleh dilihat dilukis dengan garis padu.|Visible edges are drawn with solid lines.", "———"],
    ["Sisi yang terlindung dilukis dengan garis sempang.|Hidden edges are drawn with dashed lines.", "– – –"],
    ["Pastikan panjang, lebar dan tinggi sepadan antara pelan dengan dongakan.|Make sure the length, width and height match between the plan and the elevations.", "↔️ · ↕️"],
  ], c: [] };
  I['3-c8'] = { v: [
    ["Lokus ialah set titik yang memenuhi syarat tertentu.|A locus is a set of points that satisfies certain conditions.", "📍📍📍"],
    ["Lokus titik yang sama jarak dari satu titik tetap ialah bulatan.|The locus of points at a constant distance from a fixed point is a circle.", "📍 → ⭕"],
    ["Lokus titik yang sama jarak dari dua titik tetap ialah pembahagi dua sama serenjang.|The locus of points equidistant from two fixed points is the perpendicular bisector.", "📍 · ┃ · 📍"],
    ["Lokus titik pada jarak tetap dari satu garis lurus ialah dua garis selari dengannya.|The locus of points at a constant distance from a straight line is two lines parallel to it.", "═"],
    ["Lokus titik yang sama jarak dari dua garis bersilang ialah pembahagi dua sama sudut.|The locus of points equidistant from two intersecting lines is the bisector of the angles.", "✖️"],
  ], c: [] };
  I['3-c9'] = { v: [
    ["Persamaan garis lurus ditulis sebagai y sama dengan m x tambah c.|The equation of a straight line is written as y equals m x plus c.", "=y = mx + c"],
    ["Huruf m ialah kecerunan dan c ialah pintasan y.|The letter m is the gradient and c is the y-intercept.", "m: kecerunan ⚖ c: pintasan y|m: gradient ⚖ c: y-intercept"],
    ["Garis selari mempunyai kecerunan yang sama.|Parallel lines have the same gradient.", "=m₁ = m₂"],
    ["Titik yang terletak pada garis memenuhi persamaan garis itu.|A point on a line satisfies the equation of the line.", "📍 → ✅"],
    ["Titik persilangan dua garis ialah penyelesaian bagi kedua-dua persamaan.|The point of intersection of two lines is the solution of both equations.", "✖️ → 📍"],
  ], c: [] };
  I['4-c1'] = { v: [
    ["Dalam ungkapan kuadratik, kuasa tertinggi pemboleh ubah ialah dua.|In a quadratic expression, the highest power of the variable is two.", "=ax² + bx + c"],
    ["Grafnya berbentuk parabola. Jika a positif, ia terbuka ke atas. Jika a negatif, ia terbuka ke bawah.|Its graph is a parabola. If a is positive, it opens upwards. If a is negative, it opens downwards.", "a > 0: 😊 ⚖ a < 0: ☹️"],
    ["Paksi simetri membahagi parabola kepada dua bahagian yang sama.|The axis of symmetry divides the parabola into two equal parts.", "=x = −b / 2a"],
    ["Punca ialah nilai x yang memenuhi persamaan. Pada graf, ia ialah titik di paksi x.|A root is a value of x that satisfies the equation. On the graph, it is where the curve meets the x-axis.", "📈 → 📍"],
    ["Untuk menyelesaikannya, jadikan sebelah kanan sifar, faktorkan, kemudian samakan setiap faktor dengan sifar.|To solve it, make the right side zero, factorise, then set each factor equal to zero.", "=(x − 2)(x − 3) = 0"],
  ], c: [] };
  I['4-c2'] = { v: [
    ["Asas nombor menunjukkan berapa banyak digit yang digunakan. Asas dua hanya menggunakan sifar dan satu.|A number base tells us how many digits are used. Base two uses only zero and one.", "0 · 1"],
    ["Nilai tempat ialah kuasa bagi asas itu.|The place values are powers of the base.", "8 → 4 → 2 → 1"],
    ["Untuk menukar kepada asas sepuluh, darab setiap digit dengan nilai tempatnya, kemudian jumlahkan.|To change to base ten, multiply each digit by its place value, then add.", "=101₂ = 4 + 0 + 1 = 5"],
    ["Untuk menukar daripada asas sepuluh, bahagi berulang kali dan baca baki dari bawah ke atas.|To change from base ten, divide repeatedly and read the remainders from bottom to top.", "➗ → ➗ → ⬆️"],
    ["Tiga digit asas dua sepadan dengan satu digit asas lapan.|Three digits in base two match one digit in base eight.", "=101₂ = 5₈"],
  ], c: [] };
  I['4-c3'] = { v: [
    ["Pernyataan ialah ayat yang nilai kebenarannya boleh ditentukan sama ada benar atau palsu.|A statement is a sentence whose truth value can be determined as either true or false.", "✅ Benar ⚖ ❌ Palsu|✅ True ⚖ ❌ False"],
    ["Pernyataan dengan perkataan dan hanya benar jika kedua-dua bahagiannya benar.|A statement joined by the word and is true only if both parts are true.", "✅ ✅ → ✅"],
    ["Pernyataan dengan perkataan atau benar jika sekurang-kurangnya satu bahagiannya benar.|A statement joined by the word or is true if at least one part is true.", "✅ ❌ → ✅"],
    ["Implikasi ditulis sebagai jika p, maka q. Akasnya ialah jika q, maka p.|An implication is written as if p, then q. Its converse is if q, then p.", "p → q"],
    ["Hujah deduktif bergerak daripada umum kepada khusus. Hujah induktif bergerak daripada khusus kepada umum.|A deductive argument moves from general to specific. An inductive argument moves from specific to general.", "Deduktif: umum ke khusus ⚖ Induktif: khusus ke umum|Deductive: general to specific ⚖ Inductive: specific to general"],
  ], c: [] };
  I['4-c4'] = { v: [
    ["Persilangan dua set mengandungi unsur yang ada dalam kedua-dua set.|The intersection of two sets contains the elements found in both sets.", "=A ∩ B"],
    ["Kesatuan dua set mengandungi semua unsur daripada set A, set B atau kedua-duanya.|The union of two sets contains all the elements from set A, set B or both.", "=A ∪ B"],
    ["Pelengkap set ialah unsur dalam set semesta yang tidak ada dalam set itu.|The complement of a set is the elements of the universal set that are not in it.", "=A′"],
    ["Gambar rajah Venn membantu kita melihat setiap kawasan dengan jelas.|A Venn diagram helps us see each region clearly.", "⭕⭕"],
    ["Jika ada operasi bergabung, selesaikan bahagian dalam kurungan dahulu.|For combined operations, solve the part in brackets first.", "=(A ∪ B) ∩ C"],
  ], c: [] };
  I['4-c5'] = { v: [
    ["Graf dalam bab ini terdiri daripada bucu dan tepi yang menghubungkan bucu.|A graph in this chapter is made of vertices, and edges that connect the vertices.", "🔵 → 🔵"],
    ["Darjah sesuatu bucu ialah bilangan tepi yang bertemu padanya.|The degree of a vertex is the number of edges that meet at it.", "🔵 → 3"],
    ["Jumlah semua darjah sama dengan dua kali bilangan tepi.|The sum of all the degrees is twice the number of edges.", "=Σd = 2E"],
    ["Graf berpemberat mempunyai nilai pada tepinya, seperti jarak, masa atau kos.|A weighted graph has values on its edges, such as distance, time or cost.", "🏙️ → 12 km → 🏙️"],
    ["Pokok menghubungkan semua bucu tanpa gelung. Bilangan tepinya kurang satu daripada bilangan bucu.|A tree connects all its vertices without any loops. It has one edge fewer than the number of vertices.", "🌳 → V − 1"],
  ], c: [] };
  I['4-c6'] = { v: [
    ["Ketaksamaan linear dalam dua pemboleh ubah diwakili oleh satu rantau pada satah.|A linear inequality in two variables is represented by a region on the plane.", "=y > x + 1"],
    ["Lukis garis lurus sempadan dahulu.|Draw the straight boundary line first.", "📏"],
    ["Guna garis sempang jika titik pada garis tidak termasuk. Guna garis padu jika termasuk.|Use a dashed line if the points on the line are not included. Use a solid line if they are.", "< >: garis sempang ⚖ ≤ ≥: garis padu|< >: dashed line ⚖ ≤ ≥: solid line"],
    ["Uji satu titik untuk menentukan bahagian yang perlu dilorek.|Test one point to decide which side to shade.", "📍 → ✅"],
    ["Bagi beberapa ketaksamaan, penyelesaiannya ialah rantau yang memenuhi semuanya.|For several inequalities, the solution is the region that satisfies all of them.", "🟦 ∩ 🟨 → 🟩"],
  ], c: [] };
  I['4-c7'] = { v: [
    ["Dalam graf jarak melawan masa, kecerunan mewakili laju.|In a distance-time graph, the gradient represents the speed.", "kecerunan → laju|gradient → speed"],
    ["Garis mengufuk pada graf jarak bermaksud objek itu berhenti.|A horizontal line on a distance graph means the object has stopped.", "➖ → 🛑"],
    ["Dalam graf laju melawan masa, kecerunan mewakili pecutan.|In a speed-time graph, the gradient represents the acceleration.", "kecerunan → pecutan|gradient → acceleration"],
    ["Luas di bawah graf laju melawan masa mewakili jarak yang dilalui.|The area under a speed-time graph represents the distance travelled.", "luas → jarak|area → distance"],
    ["Baca label paksi dahulu supaya anda tidak tertukar antara dua jenis graf ini.|Read the axis labels first so that you do not mix up the two types of graph.", "🏷️ → 📈"],
  ], c: [] };
  I['4-c8'] = { v: [
    ["Sukatan serakan menunjukkan sejauh mana data berselerak.|A measure of dispersion shows how spread out the data is.", "••• ⚖ •   •   •"],
    ["Julat ialah nilai terbesar tolak nilai terkecil.|The range is the largest value minus the smallest value.", "terbesar − terkecil → julat|largest − smallest → range"],
    ["Julat antara kuartil ialah kuartil ketiga tolak kuartil pertama.|The interquartile range is the third quartile minus the first quartile.", "=Q₃ − Q₁"],
    ["Varians ialah purata kuasa dua beza daripada min. Sisihan piawai ialah punca kuasa dua varians.|Variance is the average of the squared differences from the mean. Standard deviation is the square root of the variance.", "varians → √ → sisihan piawai|variance → √ → standard deviation"],
    ["Sisihan piawai yang lebih kecil bermaksud data lebih konsisten.|A smaller standard deviation means the data is more consistent.", "🎯"],
  ], c: [] };
  I['4-c9'] = { v: [
    ["Peristiwa bergabung melibatkan dua atau lebih peristiwa.|A combined event involves two or more events.", "🎲 + 🪙"],
    ["Jika dua peristiwa tidak bersandar, darabkan kebarangkaliannya untuk mendapat kebarangkalian kedua-duanya berlaku.|If two events are independent, multiply their probabilities to find the probability that both happen.", "=P(A ∩ B) = P(A) × P(B)"],
    ["Jika benda diambil tanpa dikembalikan, kebarangkalian peristiwa kedua berubah.|If an item is taken without replacement, the probability of the second event changes.", "🔴🔵🔵 → 🔵🔵"],
    ["Bagi peristiwa saling eksklusif, tambahkan kebarangkaliannya.|For mutually exclusive events, add their probabilities.", "=P(A ∪ B) = P(A) + P(B)"],
    ["Dalam gambar rajah pokok, darab di sepanjang cabang dan tambah antara laluan.|In a tree diagram, multiply along the branches and add between the paths.", "🌳 → × → +"],
  ], c: [] };
  I['4-c10'] = { v: [
    ["Pengurusan kewangan bermula dengan menetapkan matlamat.|Financial management begins with setting goals.", "🎯"],
    ["Kemudian, nilai kedudukan kewangan, buat pelan, laksanakan dan pantau kemajuannya.|Then, evaluate your financial position, make a plan, carry it out and monitor your progress.", "🔍 → 📝 → ▶️ → 📊"],
    ["Matlamat yang baik adalah khusus, boleh diukur, boleh dicapai, realistik dan mempunyai tempoh masa.|A good goal is specific, measurable, attainable, realistic and time-bound.", "=SMART"],
    ["Aliran tunai ialah pendapatan tolak perbelanjaan.|Cash flow is income minus expenses.", "pendapatan − perbelanjaan → aliran tunai|income − expenses → cash flow"],
    ["Aliran tunai negatif bermaksud kita berbelanja lebih daripada pendapatan.|A negative cash flow means we spend more than we earn.", "💸 → ⚠️"],
  ], c: [] };
  I['5-c1'] = { v: [
    ["Dalam ubahan langsung, apabila satu kuantiti bertambah, kuantiti yang satu lagi bertambah pada kadar yang sama.|In direct variation, when one quantity increases, the other increases at the same rate.", "=y = kx"],
    ["Dalam ubahan songsang, apabila satu kuantiti menjadi dua kali ganda, kuantiti yang satu lagi menjadi separuh.|In inverse variation, when one quantity doubles, the other becomes half.", "=y = k / x"],
    ["Huruf k ialah pemalar. Cari nilainya daripada maklumat yang diberi.|The letter k is a constant. Find its value from the information given.", "🔢 → k"],
    ["Tulis persamaan dengan nilai k, kemudian kira kuantiti yang diminta.|Write the equation with the value of k, then calculate the required quantity.", "k → 📝 → ✅"],
    ["Ubahan bergabung melibatkan lebih daripada dua kuantiti.|Combined variation involves more than two quantities.", "=y = kx / z"],
  ], c: [] };
  I['5-c2'] = { v: [
    ["Matriks ialah nombor yang disusun dalam baris dan lajur. Peringkatnya ditulis sebagai baris darab lajur.|A matrix is a set of numbers arranged in rows and columns. Its order is written as rows by columns.", "baris × lajur|rows × columns"],
    ["Matriks hanya boleh ditambah atau ditolak jika peringkatnya sama.|Matrices can be added or subtracted only if they have the same order.", "2 × 2 + 2 × 2"],
    ["Untuk mendarab dua matriks, bilangan lajur matriks pertama mesti sama dengan bilangan baris matriks kedua.|To multiply two matrices, the number of columns in the first must equal the number of rows in the second.", "2 × 3 · 3 × 1 → 2 × 1"],
    ["Dalam pendaraban matriks, susunan penting. A darab B biasanya tidak sama dengan B darab A.|In matrix multiplication, order matters. A times B is usually not equal to B times A.", "=AB ≠ BA"],
    ["Jika penentu sifar, matriks itu tiada songsangan.|If the determinant is zero, the matrix has no inverse.", "=ad − bc = 0"],
  ], c: [] };
  I['5-c3'] = { v: [
    ["Insurans memindahkan risiko kerugian kewangan kepada syarikat insurans.|Insurance transfers the risk of financial loss to an insurance company.", "🧑 → 🛡️ → 🏢"],
    ["Pemegang polisi membayar premium untuk mendapat perlindungan.|The policyholder pays a premium to receive coverage.", "💰 → 🛡️"],
    ["Insurans hayat melindungi nyawa. Insurans am melindungi harta, perjalanan, kesihatan dan kemalangan.|Life insurance covers life. General insurance covers property, travel, health and accidents.", "Hayat: nyawa ⚖ Am: motor, rumah, kesihatan|Life: life ⚖ General: motor, home, health"],
    ["Deduktibel ialah jumlah yang ditanggung oleh pemegang polisi sebelum syarikat membayar tuntutan.|A deductible is the amount borne by the policyholder before the company pays the claim.", "tuntutan − deduktibel → pampasan|claim − deductible → compensation"],
    ["Insurans membayar pampasan bagi kerugian. Ia bukan cara untuk mendapat keuntungan.|Insurance pays compensation for a loss. It is not a way to make a profit.", "🛡️ ✅ ⚖ 💵 ❌"],
  ], c: [] };
  I['5-c4'] = { v: [
    ["Cukai ialah bayaran wajib kepada kerajaan untuk membiayai kemudahan dan perkhidmatan awam.|Tax is a compulsory payment to the government to fund public facilities and services.", "💰 → 🏥 · 🏫 · 🛣️"],
    ["Contoh cukai ialah cukai pendapatan, cukai jalan, cukai pintu, cukai tanah dan cukai jualan dan perkhidmatan.|Examples of taxes are income tax, road tax, property assessment tax, quit rent, and sales and service tax.", "💼 · 🚗 · 🏠 · 🌳 · 🛒"],
    ["Pendapatan bercukai ialah jumlah pendapatan tolak pengecualian dan pelepasan cukai.|Chargeable income is total income minus tax exemptions and tax reliefs.", "pendapatan − pengecualian − pelepasan|income − exemptions − reliefs"],
    ["Pelepasan mengurangkan pendapatan yang dikenakan cukai. Rebat mengurangkan cukai itu sendiri.|Relief reduces the income that is taxed. A rebate reduces the tax itself.", "Pelepasan: pendapatan ⚖ Rebat: cukai|Relief: income ⚖ Rebate: tax"],
    ["Guna jadual cukai yang terkini, kerana kadarnya boleh berubah.|Use the latest tax table, because the rates can change.", "📅"],
  ], c: [] };
  I['5-c5'] = { v: [
    ["Dua bentuk kongruen mempunyai saiz dan bentuk yang sama.|Two congruent shapes have the same size and the same shape.", "🔺 = 🔺"],
    ["Pembesaran menghasilkan imej yang serupa. Sudutnya sama dan sisinya berkadaran.|An enlargement produces a similar image. The angles are equal and the sides are in proportion.", "🔹 → 🔷"],
    ["Faktor skala ialah panjang sisi imej dibahagi panjang sisi objek yang sepadan.|The scale factor is the length of an image side divided by the length of the matching object side.", "imej ÷ objek → k|image ÷ object → k"],
    ["Luas imej ialah k kuasa dua darab luas objek.|The area of the image is k squared times the area of the object.", "=k² × luas objek|=k² × area of object"],
    ["Dalam gabungan transformasi A B, lakukan B dahulu, kemudian A.|In the combined transformation A B, do B first, then A.", "B → A"],
  ], c: [] };
  I['5-c6'] = { v: [
    ["Sudut boleh melebihi sembilan puluh darjah dan berada dalam empat sukuan.|Angles can be greater than ninety degrees and lie in four quadrants.", "I · II · III · IV"],
    ["Dalam sukuan pertama, semua nisbah positif. Dalam sukuan kedua, hanya sinus positif.|In the first quadrant, all the ratios are positive. In the second, only sine is positive.", "I: semua ⚖ II: sin|I: all ⚖ II: sin"],
    ["Dalam sukuan ketiga, hanya tangen positif. Dalam sukuan keempat, hanya kosinus positif.|In the third quadrant, only tangent is positive. In the fourth, only cosine is positive.", "III: tan ⚖ IV: kos|III: tan ⚖ IV: cos"],
    ["Graf sinus dan graf kosinus berulang setiap tiga ratus enam puluh darjah.|The sine and cosine graphs repeat every three hundred and sixty degrees.", "🌊 → 360°"],
    ["Graf tangen berulang setiap seratus lapan puluh darjah dan mempunyai asimptot.|The tangent graph repeats every one hundred and eighty degrees and has asymptotes.", "tan → 180°"],
  ], c: [] };
  I['5-c7'] = { v: [
    ["Data terkumpul disusun dalam selang kelas yang tidak bertindih.|Grouped data is arranged in class intervals that do not overlap.", "1–5 · 6–10 · 11–15"],
    ["Histogram menggunakan sempadan kelas, jadi palangnya bersentuhan.|A histogram uses class boundaries, so the bars touch each other.", "📊"],
    ["Ogif ialah graf kekerapan longgokan melawan sempadan atas.|An ogive is a graph of cumulative frequency against the upper boundary.", "📈"],
    ["Daripada ogif, kita boleh membaca median, kuartil dan persentil.|From an ogive, we can read the median, the quartiles and the percentiles.", "Q₁ → Q₂ → Q₃"],
    ["Bagi data terkumpul, guna titik tengah kelas untuk menganggar min dan sisihan piawai.|For grouped data, use the class midpoints to estimate the mean and the standard deviation.", "titik tengah → min|midpoint → mean"],
  ], c: [] };
  I['5-c8'] = { v: [
    ["Pemodelan matematik menggunakan matematik untuk menyelesaikan masalah dunia sebenar.|Mathematical modelling uses mathematics to solve real-world problems.", "🌍 → 🔢 → 💡"],
    ["Mula-mula, kenal pasti masalah. Kemudian, buat andaian dan kenal pasti pemboleh ubah.|First, identify the problem. Then, make assumptions and identify the variables.", "❓ → 📝 → x"],
    ["Gunakan matematik untuk mendapat penyelesaian, kemudian tafsirkannya dalam konteks masalah.|Apply mathematics to get a solution, then interpret it in the context of the problem.", "🧮 → 💬"],
    ["Sahkan model itu dengan data sebenar. Jika tidak tepat, murnikan model dan cuba lagi.|Verify the model with real data. If it is not accurate, refine the model and try again.", "✅ ⚖ 🔁"],
    ["Model yang biasa digunakan ialah fungsi linear, kuadratik dan eksponen.|Common models are linear, quadratic and exponential functions.", "📈 · 😊 · 🚀"],
  ], c: [] };
})();
