/* Matematik Tambahan, Tingkatan 4. v = video, c = nota rawak (lihat js/pelbagai.js), s = soalan dalam video [soalan, jawapan, [pilihan salah], sebab]. Ditulis sendiri, belum disemak oleh guru. */
(function () {
  const I = PELBAGAI.isi, r = String.raw;
  I.t4b1 = { v: [
    ['Fungsi seperti <b>mesin</b>. Satu nilai masuk, satu nilai sahaja keluar.|A function is like a <b>machine</b>. One value goes in, exactly one value comes out.', '3 → ⚙️ 2x + 1 → 7'],
    ['Dalam fungsi gubahan fg(x), buat <b>g dahulu</b>, kemudian f.|In the composite function fg(x), do <b>g first</b>, then f.', 'x → g → f → fg(x)'],
    ['Fungsi songsang <b>membawa balik</b> imej kepada objek.|An inverse function <b>takes the image back</b> to the object.', '7 → f⁻¹ → 3'],
    ['Untuk mencari songsang, tulis y = f(x), kemudian jadikan x <b>perkara rumus</b>.|To find an inverse, write y = f(x), then make x the <b>subject</b>.', r`=$y=2x+1\ \Rightarrow\ x=\frac{y-1}{2}$`],
  ], c: [
    ['h', 'Mesin layan diri ialah fungsi yang baik: satu kod memberi satu jenis minuman. Jika satu kod kadang-kadang memberi dua jenis, mesin itu bukan fungsi.|A good vending machine is a function: one code gives one kind of drink. If one code sometimes gave two kinds, it would not be a function.'],
    ['h', 'Harga selepas diskaun 20% dan kemudian cukai 8% ialah fungsi gubahan. Hasil yang pertama masuk ke fungsi yang kedua.|The price after a 20% discount and then 8% tax is a composite function. The first result goes into the second function.'],
    ['p', 'Baca fg(x) dari <b>kanan ke kiri</b>. Fungsi yang paling dekat dengan x bekerja dahulu.|Read fg(x) from <b>right to left</b>. The function closest to x works first.'],
    ['b', '<b>Kodomain</b> ialah semua imej yang mungkin. <b>Julat</b> ialah imej yang benar-benar digunakan.|The <b>codomain</b> is every possible image. The <b>range</b> is the images actually used.'],
    ['k', 'Mengapakah f(x) = x² tidak mempunyai fungsi songsang bagi semua nilai x?|Why does f(x) = x² have no inverse over all values of x?', 'Kerana 3 dan −3 mempunyai imej yang sama, iaitu 9. Kita tidak tahu objek mana yang perlu dipulangkan. Hadkan domain kepada x ≥ 0 supaya fungsi itu satu dengan satu.|Because 3 and −3 share the image 9, so we cannot tell which object to return. Limit the domain to x ≥ 0 to make it one-to-one.'],
    ['j', 'f²(x) bermaksud f dibuat <b>dua kali</b>, bukan jawapan f dikuasaduakan. Jika f(x) = x + 1, f²(x) = x + 2.|f²(x) means doing f <b>twice</b>, not squaring the answer. If f(x) = x + 1, then f²(x) = x + 2.'],
  ], s: [
    ['Diberi f(x) = x + 3 dan g(x) = 2x. Apakah fg(4)?|Given f(x) = x + 3 and g(x) = 2x. What is fg(4)?', '11', ['14', '24', '9'], 'g(4) = 8, kemudian f(8) = 11.|g(4) = 8, then f(8) = 11.'],
    ['Diberi f(x) = x − 5. Apakah f⁻¹(2)?|Given f(x) = x − 5. What is f⁻¹(2)?', '7', ['−3', '3', '−7'], 'Selesaikan x − 5 = 2.|Solve x − 5 = 2.'],
  ] };
  I.t4b2 = { v: [
    ['Graf fungsi kuadratik berbentuk <b>parabola</b>. Tanda a menentukan arahnya.|A quadratic graph is a <b>parabola</b>. The sign of a decides which way it opens.', 'a > 0: ∪ , ada minimum ⚖ a < 0: ∩ , ada maksimum|a > 0: ∪ , has a minimum ⚖ a < 0: ∩ , has a maximum'],
    ['<b>Pembezalayan</b> memberitahu bilangan punca.|The <b>discriminant</b> tells you how many roots there are.', r`=$b^2-4ac$`],
    ['Positif bermaksud dua punca. Sifar bermaksud punca sama. Negatif bermaksud <b>tiada punca nyata</b>.|Positive means two roots. Zero means equal roots. Negative means <b>no real roots</b>.', 'L:> 0 : dua punca berbeza ; = 0 : dua punca sama ; < 0 : tiada punca nyata|L:> 0 : two different roots ; = 0 : two equal roots ; < 0 : no real roots'],
    ['Bentuk <b>verteks</b> menunjukkan titik pusingan dengan terus.|The <b>vertex</b> form shows the turning point directly.', r`=$y=(x-3)^2+2\ \Rightarrow\ (3,2)$`],
  ], c: [
    ['h', 'Laluan bola yang ditendang tinggi hampir berbentuk parabola. Verteks ialah titik tertinggi bola itu.|The path of a ball kicked high is close to a parabola. The vertex is its highest point.'],
    ['h', 'Piring satelit berbentuk parabola supaya isyarat dari angkasa berkumpul di satu titik.|A satellite dish is parabolic so that signals from space gather at one point.'],
    ['p', 'Persamaan daripada punca: x² − (<b>hasil tambah</b>)x + (<b>hasil darab</b>) = 0. Bagi punca 2 dan 5, x² − 7x + 10 = 0.|Equation from roots: x² − (<b>sum</b>)x + (<b>product</b>) = 0. For roots 2 and 5, x² − 7x + 10 = 0.'],
    ['b', '(x − 2)(x − 5) &lt; 0 memberi <b>satu selang</b>: 2 &lt; x &lt; 5. (x − 2)(x − 5) &gt; 0 memberi <b>dua selang</b>: x &lt; 2 atau x &gt; 5.|(x − 2)(x − 5) &lt; 0 gives <b>one interval</b>: 2 &lt; x &lt; 5. (x − 2)(x − 5) &gt; 0 gives <b>two intervals</b>: x &lt; 2 or x &gt; 5.'],
    ['k', 'Mengapakah tiada punca nyata apabila b² − 4ac negatif?|Why are there no real roots when b² − 4ac is negative?', 'Rumus kuadratik memerlukan punca kuasa dua bagi b² − 4ac. Nombor negatif tiada punca kuasa dua nyata, jadi graf tidak menyentuh paksi-x.|The formula needs the square root of b² − 4ac. A negative number has no real square root, so the graph never touches the x-axis.'],
    ['j', 'Dalam (x − 3)² + 2, koordinat-x bagi verteks ialah <b>+3</b>, bukan −3. Cari nilai x yang menjadikan kurungan sifar.|In (x − 3)² + 2, the x-coordinate of the vertex is <b>+3</b>, not −3. Find the x that makes the bracket zero.'],
  ], s: [
    ['Berapakah nilai pembezalayan bagi x² + 4x + 4 = 0?|What is the discriminant of x² + 4x + 4 = 0?', '0', ['32', '8', '−16'], '4² − 4(1)(4) = 0, jadi puncanya sama.|4² − 4(1)(4) = 0, so the roots are equal.'],
    ['Di manakah verteks bagi y = (x + 1)² − 4?|Where is the vertex of y = (x + 1)² − 4?', '(−1, −4)', ['(1, −4)', '(−1, 4)', '(1, 4)'], 'Kurungan menjadi sifar apabila x = −1.|The bracket is zero when x = −1.'],
  ] };
  I.t4b3 = { v: [
    ['Tiga pemboleh ubah memerlukan <b>tiga persamaan</b>.|Three variables need <b>three equations</b>.', 'x · y · z'],
    ['<b>Hapuskan</b> satu pemboleh ubah pada satu masa.|<b>Eliminate</b> one variable at a time.', '3 persamaan → 2 persamaan → 1 persamaan|3 equations → 2 equations → 1 equation'],
    ['Jika satu persamaan tak linear, mula dengan persamaan <b>linear</b>.|If one equation is non-linear, start with the <b>linear</b> one.', 'Linear → Ganti → Kuadratik → Pasangan (x, y)|Linear → Substitute → Quadratic → Pairs (x, y)'],
    ['Garis lurus boleh memotong lengkung pada <b>dua titik</b>, satu titik, atau tidak langsung.|A line can meet a curve at <b>two points</b>, one point, or not at all.', '2 titik · 1 titik · 0 titik|2 points · 1 point · 0 points'],
  ], c: [
    ['h', 'Jika anda tahu jumlah harga bagi tiga pesanan berbeza di kantin, anda boleh mencari harga nasi, mi dan air dengan tiga persamaan.|If you know the total for three different canteen orders, three equations give the price of rice, noodles and a drink.'],
    ['h', 'Pagar 20 m mengelilingi taman seluas 24 m². Perimeter memberi persamaan linear, luas memberi persamaan tak linear. Sisinya ialah 4 m dan 6 m.|A 20 m fence surrounds a 24 m² garden. The perimeter gives a linear equation, the area a non-linear one. The sides are 4 m and 6 m.'],
    ['p', 'Labelkan persamaan <b>(1), (2), (3)</b> dan tulis tindakan seperti (1) + (2). Kerja anda mudah disemak.|Label the equations <b>(1), (2), (3)</b> and write steps such as (1) + (2). Your work is then easy to check.'],
    ['b', '<b>Penghapusan</b> menambah atau menolak persamaan. <b>Penggantian</b> memasukkan satu ungkapan ke dalam persamaan lain.|<b>Elimination</b> adds or subtracts equations. <b>Substitution</b> puts one expression into another equation.'],
    ['k', 'Mengapakah kita menggantikan nilai x ke dalam persamaan linear, bukan persamaan kuadratik, untuk mencari y?|Why do we put x back into the linear equation, not the quadratic one, to find y?', 'Persamaan linear memberi satu nilai y sahaja bagi setiap x. Persamaan kuadratik boleh memberi nilai tambahan yang bukan penyelesaian.|The linear equation gives only one y for each x. The quadratic one may give an extra value that is not a solution.'],
    ['j', 'Jawapan x = 1, 3 dan y = 2, 4 tidak lengkap. Tulis <b>pasangannya</b>: (1, 2) dan (3, 4).|The answer x = 1, 3 and y = 2, 4 is incomplete. Write the <b>pairs</b>: (1, 2) and (3, 4).'],
  ], s: [
    ['x + y = 5 dan xy = 6. Yang manakah penyelesaiannya?|x + y = 5 and xy = 6. Which is a solution?', '(2, 3)', ['(1, 4)', '(1, 6)', '(−2, −3)'], '2 + 3 = 5 dan 2 × 3 = 6.|2 + 3 = 5 and 2 × 3 = 6.'],
    ['Berapakah persamaan diperlukan untuk mencari tiga pemboleh ubah?|How many equations are needed to find three variables?', '3', ['1', '2', '6'], 'Satu persamaan yang bebas bagi setiap pemboleh ubah.|One independent equation for each variable.'],
  ] };
  I.t4b4 = { v: [
    ['Darab kuasa dengan asas sama: <b>tambah</b> indeks. Bahagi: <b>tolak</b> indeks.|Multiplying powers of one base: <b>add</b> the indices. Dividing: <b>subtract</b> them.', r`=$2^3\times2^4=2^7$`],
    ['<b>Surd</b> ialah punca yang tidak menjadi nombor nisbah.|A <b>surd</b> is a root that is not a rational number.', r`=$\sqrt{12}=\sqrt{4\times3}=2\sqrt3$`],
    ['<b>Logaritma</b> bertanya: berapakah kuasanya?|A <b>logarithm</b> asks: what is the power?', r`=$2^3=8\ \Leftrightarrow\ \log_2 8=3$`],
    ['Log menukar darab kepada <b>tambah</b>.|Logs turn multiplying into <b>adding</b>.', r`=$\log xy=\log x+\log y$`],
  ], c: [
    ['h', 'Skala pH menggunakan logaritma asas 10. Larutan pH 3 mempunyai kepekatan ion hidrogen 10 kali larutan pH 4.|The pH scale uses base 10 logarithms. A pH 3 solution has 10 times the hydrogen ion concentration of a pH 4 solution.'],
    ['h', 'Lipat kertas 10 kali jika anda mampu. Lapisannya menjadi 2<sup>10</sup> = 1 024.|Fold a sheet 10 times if you can. It would have 2<sup>10</sup> = 1,024 layers.'],
    ['p', 'Untuk menisbahkan penyebut 3 + √2, darab dengan <b>konjugat</b> 3 − √2. Hasilnya 9 − 2 = 7, tanpa surd.|To rationalise 3 + √2, multiply by the <b>conjugate</b> 3 − √2. You get 9 − 2 = 7, with no surd.'],
    ['b', '2<sup>−3</sup> ialah <b>satu per lapan</b>, nombor positif. −2<sup>3</sup> ialah <b>−8</b>, nombor negatif.|2<sup>−3</sup> is <b>one eighth</b>, a positive number. −2<sup>3</sup> is <b>−8</b>, a negative number.'],
    ['k', 'Mengapakah a<sup>0</sup> = 1 apabila a bukan sifar?|Why is a<sup>0</sup> = 1 when a is not zero?', 'a<sup>3</sup> ÷ a<sup>3</sup> ialah 1 kerana nombor dibahagi dengan dirinya. Hukum indeks pula memberi a<sup>3−3</sup> = a<sup>0</sup>. Kedua-duanya mesti sama.|a<sup>3</sup> ÷ a<sup>3</sup> is 1 because a number is divided by itself. The index law gives a<sup>3−3</sup> = a<sup>0</sup>. Both must agree.'],
    ['j', '√(9 + 16) = √25 = <b>5</b>, bukan 3 + 4 = 7. Punca tidak boleh dipecahkan pada tanda tambah.|√(9 + 16) = √25 = <b>5</b>, not 3 + 4 = 7. A root cannot be split across a plus sign.'],
  ], s: [
    ['Berapakah log₂ 32?|What is log₂ 32?', '5', ['16', '4', '6'], '2 kuasa 5 ialah 32.|2 to the power 5 is 32.'],
    ['Permudahkan √50.|Simplify √50.', '5√2', ['2√5', '25√2', '10√5'], '√50 = √(25 × 2) = 5√2.|√50 = √(25 × 2) = 5√2.'],
  ] };
  I.t4b5 = { v: [
    ['Janjang <b>aritmetik</b> bertambah dengan beza sama. Janjang <b>geometri</b> didarab dengan nisbah sama.|An <b>arithmetic</b> progression adds the same difference. A <b>geometric</b> one multiplies by the same ratio.', 'Aritmetik: 2, 5, 8, 11 ⚖ Geometri: 2, 6, 18, 54|Arithmetic: 2, 5, 8, 11 ⚖ Geometric: 2, 6, 18, 54'],
    ['Sebutan ke-n janjang aritmetik menggunakan <b>n − 1</b> langkah.|The nth term of an arithmetic progression uses <b>n − 1</b> steps.', r`=$T_n=a+(n-1)d$`],
    ['Dalam janjang geometri, r <b>dikuasakan</b> dengan n − 1.|In a geometric progression, r is <b>raised to the power</b> n − 1.', r`=$T_n=ar^{n-1}$`],
    ['Jika r antara −1 dengan 1, jumlahnya <b>menuju satu nilai</b>.|If r is between −1 and 1, the sum <b>approaches one value</b>.', r`=$S_\infty=\frac{a}{1-r}$`],
  ], c: [
    ['h', 'Simpan RM10 pada bulan pertama dan tambah RM5 setiap bulan. Simpanan bulanan anda membentuk janjang aritmetik.|Save RM10 in the first month and add RM5 more each month. Your monthly savings form an arithmetic progression.'],
    ['h', 'Bola yang melantun 80% daripada ketinggian sebelumnya membentuk janjang geometri dengan r = 0.8.|A ball that bounces to 80% of its previous height forms a geometric progression with r = 0.8.'],
    ['p', 'Uji janjang: <b>tolak</b> dua sebutan berturutan untuk aritmetik, <b>bahagi</b> untuk geometri.|Test a progression: <b>subtract</b> neighbouring terms for arithmetic, <b>divide</b> for geometric.'],
    ['b', '<b>T<sub>n</sub></b> ialah satu sebutan. <b>S<sub>n</sub></b> ialah jumlah n sebutan pertama. Hubungannya: T<sub>n</sub> = S<sub>n</sub> − S<sub>n−1</sub>.|<b>T<sub>n</sub></b> is one term. <b>S<sub>n</sub></b> is the sum of the first n terms. They are linked by T<sub>n</sub> = S<sub>n</sub> − S<sub>n−1</sub>.'],
    ['k', 'Mengapakah 0.999… sama dengan 1?|Why is 0.999… equal to 1?', '0.9 + 0.09 + 0.009 + … ialah janjang geometri dengan a = 0.9 dan r = 0.1. Jumlah hingga ketakterhinggaan ialah 0.9 ÷ 0.9 = 1.|0.9 + 0.09 + 0.009 + … is geometric with a = 0.9 and r = 0.1. Its sum to infinity is 0.9 ÷ 0.9 = 1.'],
    ['j', 'Jumlah sebutan ke-5 hingga ke-10 ialah S<sub>10</sub> − <b>S<sub>4</sub></b>, bukan S<sub>10</sub> − S<sub>5</sub>. Sebutan ke-5 mesti kekal.|The sum of terms 5 to 10 is S<sub>10</sub> − <b>S<sub>4</sub></b>, not S<sub>10</sub> − S<sub>5</sub>. Term 5 must stay in.'],
  ], s: [
    ['Apakah sebutan ke-10 bagi 3, 7, 11, …?|What is the 10th term of 3, 7, 11, …?', '39', ['43', '40', '30'], '3 + 9 × 4 = 39.|3 + 9 × 4 = 39.'],
    ['Janjang geometri: a = 6 dan r = ½. Berapakah hasil tambah hingga ketakterhinggaan?|A geometric progression has a = 6 and r = ½. What is its sum to infinity?', '12', ['9', '3', '18'], '6 ÷ (1 − ½) = 12.|6 ÷ (1 − ½) = 12.'],
  ] };
  I.t4b6 = { v: [
    ['Hukum linear menukar lengkung menjadi <b>garis lurus</b>.|Linear law turns a curve into a <b>straight line</b>.', '〰️ → 🔄 → 📈'],
    ['Setiap persamaan ditulis dalam bentuk <b>Y = mX + c</b>.|Every equation is written as <b>Y = mX + c</b>.', r`=$Y=mX+c$`],
    ['Contohnya, bahagi semua sebutan dengan x.|For example, divide every term by x.', r`=$y=ax^2+bx\ \Rightarrow\ \frac yx=ax+b$`],
    ['Jika pemboleh ubah berada pada kuasa, ambil <b>logaritma</b>.|If the variable is in the power, take <b>logarithms</b>.', r`=$y=ab^x\ \Rightarrow\ \log y=x\log b+\log a$`],
  ], c: [
    ['h', 'Saintis lebih suka garis lurus kerana mata kita mudah mengesan titik yang tersasar. Lengkung sukar dibandingkan dengan mata.|Scientists like straight lines because our eyes spot a stray point easily. Curves are harder to judge by eye.'],
    ['h', 'Pertumbuhan bakteria yang menjadi dua kali ganda membentuk lengkung curam. Plot log bilangan melawan masa dan anda mendapat garis lurus.|Bacteria that keep doubling make a steep curve. Plot the log of the number against time and you get a straight line.'],
    ['p', 'Tanya dua soalan: apakah <b>Y</b>, dan apakah <b>X</b>? Kedua-duanya tidak boleh mengandungi pemalar yang belum diketahui.|Ask two questions: what is <b>Y</b>, and what is <b>X</b>? Neither may contain an unknown constant.'],
    ['b', '<b>Kecerunan</b> memberi m. <b>Pintasan-Y</b> memberi c. Padankan setiap satu dengan pemalar dalam persamaan.|The <b>gradient</b> gives m. The <b>Y-intercept</b> gives c. Match each to a constant in the equation.'],
    ['k', 'Mengapakah dua titik yang berjauhan dipilih untuk mengira kecerunan?|Why choose two points that are far apart to find the gradient?', 'Ralat membaca graf hampir sama besar bagi setiap titik. Jika jaraknya jauh, ralat itu menjadi kecil berbanding dengan beza yang diukur.|The reading error is about the same for every point. With a large distance, that error is small compared with the difference measured.'],
    ['j', 'Jika pintasan graf log₁₀ y ialah 2, a bukan 2. log₁₀ a = 2, jadi <b>a = 100</b>.|If the intercept of a log₁₀ y graph is 2, a is not 2. log₁₀ a = 2, so <b>a = 100</b>.'],
  ], s: [
    ['Graf y/x melawan x bagi y = 3x² + 5x. Apakah kecerunannya?|For y = 3x² + 5x, y/x is plotted against x. What is the gradient?', '3', ['5', '8', '15'], 'y/x = 3x + 5, jadi kecerunan ialah 3.|y/x = 3x + 5, so the gradient is 3.'],
    ['Pintasan log₁₀ y ialah 1. Berapakah nilai a dalam y = abˣ?|The log₁₀ y intercept is 1. What is a in y = abˣ?', '10', ['1', '0', '100'], 'log₁₀ a = 1, jadi a = 10.|log₁₀ a = 1, so a = 10.'],
  ] };
  I.t4b7 = { v: [
    ['Koordinat menukar <b>gambar</b> kepada <b>nombor</b>.|Coordinates turn <b>pictures</b> into <b>numbers</b>.', '📍 (2, 3) → 📍 (6, 7)'],
    ['Garis <b>selari</b> mempunyai kecerunan sama. Garis <b>serenjang</b> berhasil darab −1.|<b>Parallel</b> lines have equal gradients. <b>Perpendicular</b> gradients multiply to −1.', 'Selari: 2 dan 2 ⚖ Serenjang: 2 dan −½|Parallel: 2 and 2 ⚖ Perpendicular: 2 and −½'],
    ['Titik tengah ialah <b>purata</b> koordinat.|The midpoint is the <b>average</b> of the coordinates.', r`=$\left(\frac{2+6}{2},\ \frac{3+7}{2}\right)=(4,5)$`],
    ['<b>Lokus</b> ialah laluan titik yang mematuhi satu syarat.|A <b>locus</b> is the path of a point that obeys a rule.', 'L:Jarak tetap dari satu titik: bulatan ; Sama jarak dari dua titik: pembahagi dua sama serenjang|L:Fixed distance from one point: circle ; Same distance from two points: perpendicular bisector'],
  ], c: [
    ['h', 'Lembu yang diikat dengan tali 5 m boleh meragut di dalam bulatan. Sempadannya ialah lokus titik 5 m dari pancang.|A cow tied with a 5 m rope can graze inside a circle. The edge is the locus of points 5 m from the peg.'],
    ['h', 'Pereka permainan video menggunakan koordinat untuk mengira jarak antara watak dengan halangan.|Video game designers use coordinates to work out the distance from a character to an obstacle.'],
    ['p', 'Kecerunan serenjang: <b>terbalikkan</b> pecahan dan <b>tukar tanda</b>. ⅔ menjadi −3/2.|Perpendicular gradient: <b>flip</b> the fraction and <b>change the sign</b>. ⅔ becomes −3/2.'],
    ['b', 'Nisbah <b>AP : PB = 1 : 2</b> meletakkan P lebih dekat dengan A. Nisbah <b>2 : 1</b> meletakkan P lebih dekat dengan B.|A ratio <b>AP : PB = 1 : 2</b> puts P nearer to A. A ratio of <b>2 : 1</b> puts P nearer to B.'],
    ['k', 'Mengapakah luas tiga titik segaris ialah sifar?|Why is the area formed by three collinear points zero?', 'Tiga titik pada satu garis lurus tidak membentuk segi tiga, jadi tiada kawasan di dalamnya. Ini boleh digunakan untuk membuktikan titik segaris.|Three points on one line make no triangle, so there is no space inside. You can use this to prove points are collinear.'],
    ['j', 'Garis mengufuk dan mencancang berserenjang, tetapi m₁m₂ = −1 <b>tidak boleh digunakan</b> kerana kecerunan garis mencancang tidak tertakrif.|Horizontal and vertical lines are perpendicular, but m₁m₂ = −1 <b>cannot be used</b> because a vertical gradient is not defined.'],
  ], s: [
    ['Kecerunan satu garis ialah 4. Apakah kecerunan garis yang serenjang dengannya?|A line has gradient 4. What is the gradient of a perpendicular line?', '−¼', ['¼', '−4', '4'], '4 × (−¼) = −1.|4 × (−¼) = −1.'],
    ['Apakah titik tengah bagi (0, 2) dan (8, 6)?|What is the midpoint of (0, 2) and (8, 6)?', '(4, 4)', ['(8, 8)', '(4, 2)', '(8, 4)'], 'Purata 0 dan 8 ialah 4. Purata 2 dan 6 ialah 4.|The average of 0 and 8 is 4. The average of 2 and 6 is 4.'],
  ] };
  I.t4b8 = { v: [
    ['Vektor mempunyai <b>magnitud</b> dan <b>arah</b>.|A vector has <b>magnitude</b> and <b>direction</b>.', 'Skalar: 5 km ⚖ Vektor: 5 km ke utara|Scalar: 5 km ⚖ Vector: 5 km north'],
    ['Hukum segi tiga: pergi dari A ke B, kemudian B ke C, sama dengan <b>A ke C</b>.|Triangle law: going A to B, then B to C, is the same as <b>A to C</b>.', r`=$\overrightarrow{AB}+\overrightarrow{BC}=\overrightarrow{AC}$`],
    ['Magnitud dikira dengan <b>teorem Pythagoras</b>.|The magnitude comes from <b>Pythagoras’ theorem</b>.', r`=$\sqrt{3^2+4^2}=5$`],
    ['Vektor <b>selari</b> ialah gandaan antara satu sama lain.|<b>Parallel</b> vectors are multiples of each other.', '(2, 1) → × 3 → (6, 3)'],
  ], c: [
    ['h', 'Bot yang menghala terus ke seberang sungai akan hanyut ke hilir. Laluan sebenarnya ialah jumlah halaju bot dan halaju arus.|A boat pointed straight across a river drifts downstream. Its real path is the sum of the boat and current velocities.'],
    ['h', 'Juruterbang mengira kesan angin lintang dengan menambah vektor halaju kapal terbang dan angin.|Pilots allow for a crosswind by adding the velocity vectors of the aircraft and the wind.'],
    ['p', 'Vektor AB = <b>hujung tolak pangkal</b>, iaitu vektor kedudukan B tolak vektor kedudukan A.|Vector AB = <b>end minus start</b>, which is the position vector of B minus that of A.'],
    ['b', '<b>Vektor unit</b> mempunyai magnitud 1. <b>Vektor kedudukan</b> bermula dari asalan O.|A <b>unit vector</b> has magnitude 1. A <b>position vector</b> starts from the origin O.'],
    ['k', 'Mengapakah vektor selari sahaja belum membuktikan tiga titik segaris?|Why are parallel vectors alone not enough to prove three points are collinear?', 'Dua garis selari boleh terpisah. AB selari dengan BC <b>dan</b> berkongsi titik B barulah membuktikan A, B dan C segaris.|Two parallel lines can be separate. AB is parallel to BC <b>and</b> they share point B: together these prove A, B and C are collinear.'],
    ['j', 'Berjalan 3 km ke timur dan 4 km ke utara meletakkan anda <b>5 km</b> dari tempat asal, bukan 7 km.|Walking 3 km east and 4 km north leaves you <b>5 km</b> from the start, not 7 km.'],
  ], s: [
    ['Apakah magnitud vektor (6, 8)?|What is the magnitude of the vector (6, 8)?', '10', ['14', '48', '2'], '√(36 + 64) = √100 = 10.|√(36 + 64) = √100 = 10.'],
    ['Yang manakah selari dengan (1, 3)?|Which vector is parallel to (1, 3)?', '(2, 6)', ['(3, 1)', '(2, 4)', '(1, −3)'], '(2, 6) ialah 2 kali (1, 3).|(2, 6) is 2 times (1, 3).'],
  ] };
  I.t4b9 = { v: [
    ['Segi tiga tanpa sudut tegak memerlukan <b>petua sinus</b> atau <b>petua kosinus</b>.|A triangle without a right angle needs the <b>sine rule</b> or the <b>cosine rule</b>.', '📐 → sin · cos'],
    ['Ada pasangan sisi dan sudut bertentangan? Guna <b>petua sinus</b>.|Have a side and its opposite angle? Use the <b>sine rule</b>.', r`=$\frac{a}{\sin A}=\frac{b}{\sin B}$`],
    ['Ada dua sisi dan sudut kandung, atau tiga sisi? Guna <b>petua kosinus</b>.|Have two sides and the included angle, or three sides? Use the <b>cosine rule</b>.', r`=$a^2=b^2+c^2-2bc\cos A$`],
    ['Luas segi tiga menggunakan <b>sudut kandung</b>.|The area of a triangle uses the <b>included angle</b>.', r`=$\tfrac12ab\sin C$`],
  ], c: [
    ['h', 'Juruukur mengukur lebar sungai tanpa menyeberanginya. Mereka mengukur satu tapak dan dua sudut di tebing, kemudian menggunakan petua sinus.|Surveyors find the width of a river without crossing it. They measure one base line and two angles on the bank, then use the sine rule.'],
    ['h', 'Telefon anda menganggar lokasi dengan mengukur jarak ke beberapa satelit. Geometri segi tiga berada di sebalik kiraan itu.|Your phone estimates its position from distances to several satellites. Triangle geometry is behind that calculation.'],
    ['p', 'Lukis segi tiga dan bulatkan <b>pasangan bertentangan</b>. Satu pasangan lengkap bermaksud petua sinus.|Draw the triangle and circle the <b>opposite pairs</b>. One complete pair means the sine rule.'],
    ['b', '<b>½ab sin C</b> memerlukan dua sisi dan sudut kandung. <b>Rumus Heron</b> memerlukan tiga sisi sahaja.|<b>½ab sin C</b> needs two sides and the included angle. <b>Heron’s formula</b> needs only the three sides.'],
    ['k', 'Mengapakah petua sinus kadang-kadang memberi dua segi tiga?|Why does the sine rule sometimes give two triangles?', 'sin θ = sin (180° − θ). Satu sudut tirus dan satu sudut cakah boleh mempunyai nilai sinus yang sama, jadi kedua-duanya perlu disemak.|sin θ = sin (180° − θ). An acute and an obtuse angle can share the same sine, so both must be checked.'],
    ['j', 'Apabila A = 90°, cos A = 0 dan petua kosinus menjadi <b>teorem Pythagoras</b>. Kedua-duanya bukan rumus yang berasingan.|When A = 90°, cos A = 0 and the cosine rule becomes <b>Pythagoras’ theorem</b>. They are not separate formulae.'],
  ], s: [
    ['Tiga sisi segi tiga diberi. Petua manakah mencari sudutnya?|Three sides of a triangle are given. Which rule finds an angle?', 'Petua kosinus|Cosine rule', ['Petua sinus|Sine rule', '½ab sin C|½ab sin C', 'Hasil tambah sudut|Angle sum'], 'Tiada pasangan sisi dan sudut yang lengkap.|There is no complete side and angle pair.'],
    ['Dua sisi 6 cm dan 8 cm dengan sudut kandung 30°. Berapakah luasnya?|Two sides are 6 cm and 8 cm with an included angle of 30°. What is the area?', '12 cm²', ['24 cm²', '48 cm²', '14 cm²'], '½ × 6 × 8 × sin 30° = 12.|½ × 6 × 8 × sin 30° = 12.'],
  ] };
  I.t4b10 = { v: [
    ['Nombor indeks membandingkan harga dengan <b>tahun asas</b>.|An index number compares a price with the <b>base year</b>.', 'Tahun asas: 100 ⚖ Tahun ini: 125|Base year: 100 ⚖ This year: 125'],
    ['Harga baharu di atas, harga <b>asas di bawah</b>.|New price on top, <b>base price below</b>.', r`=$I=\frac{Q_1}{Q_0}\times100$`],
    ['Indeks gubahan memberi lebih <b>pemberat</b> kepada barang yang lebih penting.|A composite index gives more <b>weight</b> to more important items.', '🍚 Beras: 5 · 🧂 Garam: 1|🍚 Rice: 5 · 🧂 Salt: 1'],
    ['Bagi dua tempoh, <b>darab</b> indeks dan bahagi dengan 100.|For two periods, <b>multiply</b> the indices and divide by 100.', '=110 × 120 ÷ 100 = 132'],
  ], c: [
    ['h', 'Indeks Harga Pengguna mengukur perubahan harga barang harian. Jika indeks naik, wang yang sama membeli lebih sedikit barang.|The Consumer Price Index tracks everyday prices. When it rises, the same money buys less.'],
    ['h', 'Nasi lemak berharga RM2 dahulu dan RM3 sekarang mempunyai indeks 150. Harganya naik 50%.|Nasi lemak that cost RM2 before and RM3 now has an index of 150. The price rose by 50%.'],
    ['p', 'Tolak <b>100</b> daripada indeks untuk mendapat peratus perubahan. 85 bermaksud turun 15%.|Subtract <b>100</b> from the index to get the percentage change. 85 means a fall of 15%.'],
    ['b', '<b>Purata biasa</b> menganggap semua barang sama penting. <b>Indeks gubahan</b> menggunakan pemberat.|A <b>simple mean</b> treats every item as equally important. A <b>composite index</b> uses weightages.'],
    ['k', 'Harga naik 10%, kemudian naik 20%. Mengapakah jumlah kenaikan bukan 30%?|A price rises by 10%, then by 20%. Why is the total rise not 30%?', 'Kenaikan 20% dikira daripada harga yang sudah naik. 1.1 × 1.2 = 1.32, jadi kenaikannya ialah 32%.|The 20% is taken from the already higher price. 1.1 × 1.2 = 1.32, so the rise is 32%.'],
    ['j', 'Indeks 120 bermaksud naik <b>20%</b>, bukan 120%.|An index of 120 means a rise of <b>20%</b>, not 120%.'],
  ], s: [
    ['Harga naik daripada RM8 kepada RM10. Apakah indeks harganya?|A price rises from RM8 to RM10. What is its price index?', '125', ['80', '120', '102'], '10 ÷ 8 × 100 = 125.|10 ÷ 8 × 100 = 125.'],
    ['Indeks 110 dengan pemberat 1 dan indeks 130 dengan pemberat 3. Apakah indeks gubahan?|Index 110 has weightage 1 and index 130 has weightage 3. What is the composite index?', '125', ['120', '240', '500'], '(110 + 390) ÷ 4 = 125.|(110 + 390) ÷ 4 = 125.'],
  ] };
})();
/* Matematik Tambahan, Tingkatan 5 */
(function () {
  const I = PELBAGAI.isi, r = String.raw;
  I.t5b1 = { v: [
    ['<b>Satu radian</b> ialah sudut apabila panjang lengkok sama dengan jejari.|<b>One radian</b> is the angle where the arc is as long as the radius.', 'Lengkok = Jejari → 1 rad ≈ 57.3°|Arc = Radius → 1 rad ≈ 57.3°'],
    ['Setengah pusingan ialah <b>π radian</b> atau 180°.|Half a turn is <b>π radians</b> or 180°.', r`=$\pi\text{ rad}=180^\circ$`],
    ['Dengan radian, rumus panjang lengkok menjadi sangat <b>ringkas</b>.|In radians, the arc length formula is very <b>short</b>.', r`=$s=r\theta$`],
    ['Tembereng ialah <b>sektor tolak segi tiga</b>.|A segment is a <b>sector minus a triangle</b>.', '🍕 Sektor → − 🔺 Segi tiga → 🌙 Tembereng|🍕 Sector → − 🔺 Triangle → 🌙 Segment'],
  ], c: [
    ['h', 'Sepotong piza ialah sektor. Tepinya yang rangup ialah panjang lengkok, s = rθ.|A slice of pizza is a sector. Its crust is the arc length, s = rθ.'],
    ['h', 'Pengelap cermin kereta menyapu kawasan antara dua lengkok. Luasnya ialah sektor besar tolak sektor kecil.|A car wiper sweeps the region between two arcs. Its area is the large sector minus the small sector.'],
    ['p', 'Dari darjah ke radian, letak <b>π di atas</b>: darab dengan π/180. Dari radian ke darjah, letak <b>180 di atas</b>.|Degrees to radians: <b>π on top</b>, multiply by π/180. Radians to degrees: <b>180 on top</b>.'],
    ['b', '<b>Sektor</b> dibatasi dua jejari dan satu lengkok. <b>Tembereng</b> dibatasi satu perentas dan satu lengkok.|A <b>sector</b> is bounded by two radii and an arc. A <b>segment</b> is bounded by a chord and an arc.'],
    ['k', 'Mengapakah luas sektor ialah ½r²θ?|Why is the area of a sector ½r²θ?', 'Bulatan penuh mempunyai luas πr² dan sudut 2π. Sektor mengambil θ/2π daripada bulatan, jadi luasnya θ/2π × πr² = ½r²θ.|A full circle has area πr² and angle 2π. A sector takes θ/2π of it, so its area is θ/2π × πr² = ½r²θ.'],
    ['j', 'Jika θ = 30°, jangan tulis s = 30r. Tukar dahulu: 30° = <b>π/6 radian</b>.|If θ = 30°, do not write s = 30r. Convert first: 30° = <b>π/6 radians</b>.'],
  ], s: [
    ['Jejari 5 cm dan sudut 2 radian. Berapakah panjang lengkok?|The radius is 5 cm and the angle is 2 radians. What is the arc length?', '10 cm', ['25 cm', '7 cm', '2.5 cm'], 's = 5 × 2 = 10.|s = 5 × 2 = 10.'],
    ['Berapakah 90° dalam radian?|What is 90° in radians?', 'π/2', ['π', 'π/4', '2π'], '90 ÷ 180 = ½.|90 ÷ 180 = ½.'],
  ] };
  I.t5b2 = { v: [
    ['Terbitan ialah <b>kecerunan</b> lengkung pada satu titik.|A derivative is the <b>gradient</b> of a curve at one point.', '📈 Lengkung → 📍 Titik → 📐 Kecerunan|📈 Curve → 📍 Point → 📐 Gradient'],
    ['Petua asas: darab dengan kuasa, kemudian <b>tolak satu</b> daripada kuasa.|Basic rule: multiply by the power, then <b>take one</b> off the power.', r`=$\frac{d}{dx}(5x^3)=15x^2$`],
    ['Di titik pusingan, kecerunan ialah <b>sifar</b>.|At a turning point, the gradient is <b>zero</b>.', r`=$\frac{dy}{dx}=0$`],
    ['Terbitan kedua memberitahu <b>jenis</b> titik pusingan.|The second derivative tells you the <b>type</b> of turning point.', 'Positif: minimum ∪ ⚖ Negatif: maksimum ∩|Positive: minimum ∪ ⚖ Negative: maximum ∩'],
  ], c: [
    ['h', 'Meter laju kereta menunjukkan terbitan. Jarum itu memberitahu kadar perubahan jarak pada saat itu, bukan purata perjalanan.|A speedometer shows a derivative. It gives the rate of change of distance right now, not the average for the trip.'],
    ['h', 'Pengilang tin mencari ukuran yang menggunakan logam paling sedikit bagi isi padu tetap. Itu masalah minimum dalam pembezaan.|Can makers look for the size that uses the least metal for a fixed volume. That is a minimum problem in differentiation.'],
    ['p', 'Petua rantai: bezakan <b>luar</b>, kekalkan dalam, kemudian darab dengan terbitan <b>dalam</b>.|Chain rule: differentiate the <b>outside</b>, keep the inside, then multiply by the derivative of the <b>inside</b>.'],
    ['b', '<b>Tangen</b> menyentuh lengkung dengan kecerunan dy/dx. <b>Normal</b> berserenjang dengan tangen di titik yang sama.|A <b>tangent</b> touches the curve with gradient dy/dx. A <b>normal</b> is perpendicular to it at the same point.'],
    ['k', 'Mengapakah terbitan bagi pemalar seperti 7 ialah sifar?|Why is the derivative of a constant such as 7 zero?', 'Graf y = 7 ialah garis mengufuk. Nilainya tidak berubah, jadi kecerunannya sifar di semua tempat.|The graph y = 7 is a horizontal line. It never changes, so its gradient is zero everywhere.'],
    ['j', 'Terbitan (2x + 1)<sup>3</sup> bukan 3(2x + 1)<sup>2</sup>. Darab lagi dengan 2 untuk mendapat <b>6(2x + 1)<sup>2</sup></b>.|The derivative of (2x + 1)<sup>3</sup> is not 3(2x + 1)<sup>2</sup>. Multiply by 2 as well to get <b>6(2x + 1)<sup>2</sup></b>.'],
  ], s: [
    ['Apakah terbitan bagi x⁴?|What is the derivative of x⁴?', '4x³', ['x³', '4x⁴', '3x⁴'], 'Darab dengan 4, kemudian kuasa menjadi 3.|Multiply by 4, then the power becomes 3.'],
    ['Pada titik pusingan, d²y/dx² = 6. Apakah jenis titik itu?|At a turning point, d²y/dx² = 6. What type is it?', 'Minimum|Minimum', ['Maksimum|Maximum', 'Titik asalan|The origin', 'Bukan titik pusingan|Not a turning point'], 'Terbitan kedua positif.|The second derivative is positive.'],
  ] };
  I.t5b3 = { v: [
    ['Pengamiran ialah proses <b>songsang</b> bagi pembezaan.|Integration is the <b>reverse</b> of differentiation.', 'Bezakan: x³ → 3x² ⚖ Kamirkan: 3x² → x³ + c|Differentiate: x³ → 3x² ⚖ Integrate: 3x² → x³ + c'],
    ['<b>Tambah satu</b> kepada kuasa, kemudian bahagi dengan kuasa baharu.|<b>Add one</b> to the power, then divide by the new power.', r`=$\int 6x^2\,dx=2x^3+c$`],
    ['Kamiran tentu memberi <b>luas</b> di bawah lengkung.|A definite integral gives the <b>area</b> under a curve.', r`=$\int_a^b y\,dx$`],
    ['Putarkan rantau pada paksi untuk mendapat <b>isi padu</b>.|Spin a region about an axis to get a <b>volume</b>.', r`=$V=\pi\int_a^b y^2\,dx$`],
  ], c: [
    ['h', 'Tukang tembikar memutarkan tanah liat. Bentuk pasu ialah isi padu kisaran bagi lengkung di tepinya.|A potter spins clay. The shape of the pot is a volume of revolution of its side curve.'],
    ['h', 'Luas di bawah graf halaju melawan masa memberi sesaran. Pengatur cara permainan dan jurutera kereta menggunakan idea ini.|The area under a velocity against time graph gives displacement. Game programmers and car engineers both use this idea.'],
    ['p', 'Semak kamiran anda dengan <b>membezakannya</b>. Anda mesti mendapat ungkapan asal.|Check an integral by <b>differentiating</b> it. You must get the original expression back.'],
    ['b', '<b>Kamiran tak tentu</b> memberi fungsi dengan + c. <b>Kamiran tentu</b> memberi satu nombor.|An <b>indefinite integral</b> gives a function with + c. A <b>definite integral</b> gives one number.'],
    ['k', 'Mengapakah kita menulis + c?|Why do we write + c?', 'x² + 1, x² + 5 dan x² − 9 semuanya mempunyai terbitan 2x. Apabila kita berpatah balik, pemalar asal tidak diketahui.|x² + 1, x² + 5 and x² − 9 all have the derivative 2x. Going backwards, we cannot tell which constant was there.'],
    ['j', 'Luas di bawah paksi-x memberi kamiran <b>negatif</b>. Kira bahagian atas dan bawah berasingan, kemudian tambah nilai mutlaknya.|A region below the x-axis gives a <b>negative</b> integral. Work out the parts above and below separately, then add their absolute values.'],
  ], s: [
    ['Apakah kamiran bagi 2x?|What is the integral of 2x?', 'x² + c', ['2 + c', '2x² + c', 'x + c'], 'Terbitan bagi x² ialah 2x.|The derivative of x² is 2x.'],
    ['Berapakah kamiran 3x² dari 0 hingga 2?|What is the integral of 3x² from 0 to 2?', '8', ['12', '6', '24'], 'x³ dari 0 hingga 2 ialah 8 − 0.|x³ from 0 to 2 is 8 − 0.'],
  ] };
  I.t5b4 = { v: [
    ['Jika ada m cara dan <b>kemudian</b> n cara, jumlahnya m × n.|If there are m ways and <b>then</b> n ways, the total is m × n.', '👕 3 baju + 👖 2 seluar → 6 gaya|👕 3 shirts + 👖 2 trousers → 6 outfits'],
    ['<b>Pilih atur</b>: susunan penting. <b>Gabungan</b>: susunan tidak penting.|<b>Permutation</b>: order matters. <b>Combination</b>: order does not matter.', 'Pilih atur: 🥇🥈🥉 ⚖ Gabungan: pasukan 👥|Permutation: 🥇🥈🥉 ⚖ Combination: a team 👥'],
    ['Lima orang boleh beratur dengan <b>120 cara</b>.|Five people can line up in <b>120 ways</b>.', '=5! = 5 × 4 × 3 × 2 × 1 = 120'],
    ['Untuk memilih 2 daripada 5, bahagi dengan <b>susunan berulang</b>.|To choose 2 from 5, divide by the <b>repeated orders</b>.', '=5 × 4 ÷ 2 = 10'],
  ], c: [
    ['h', 'Kunci mangga dengan tiga angka 0 hingga 9 mempunyai 10 × 10 × 10 = 1 000 kod. Tambah satu angka dan jumlahnya menjadi 10 000.|A padlock with three digits from 0 to 9 has 10 × 10 × 10 = 1,000 codes. Add one digit and there are 10,000.'],
    ['h', 'Dalam liga 10 pasukan yang bertemu sekali, bilangan perlawanan ialah ¹⁰C₂ = 45.|In a 10-team league where each pair meets once, the number of matches is ¹⁰C₂ = 45.'],
    ['p', 'Tanya: jika dua orang <b>bertukar tempat</b>, adakah hasilnya berbeza? Jika ya, guna pilih atur.|Ask: if two people <b>swap places</b>, is the result different? If yes, use permutation.'],
    ['b', '<b>Dan</b> bermaksud darab. <b>Atau</b> bermaksud tambah.|<b>And</b> means multiply. <b>Or</b> means add.'],
    ['k', 'Mengapakah n orang di meja bulat mempunyai (n − 1)! susunan, bukan n!?|Why do n people at a round table have (n − 1)! arrangements, not n!?', 'Jika semua orang bergerak satu kerusi, susunannya masih sama. Tetapkan seorang, kemudian susun n − 1 orang yang lain.|If everyone moves one seat, the arrangement is still the same. Fix one person, then arrange the other n − 1.'],
    ['j', '0! ialah <b>1</b>, bukan 0. Hanya ada satu cara untuk menyusun tiada apa-apa.|0! is <b>1</b>, not 0. There is exactly one way to arrange nothing.'],
  ], s: [
    ['Berapakah cara memilih 2 wakil daripada 6 murid?|How many ways can 2 representatives be chosen from 6 pupils?', '15', ['30', '12', '36'], '6 × 5 ÷ 2 = 15.|6 × 5 ÷ 2 = 15.'],
    ['Berapakah susunan huruf bagi perkataan BUKU?|How many arrangements are there of the letters in BUKU?', '12', ['24', '6', '4'], '4! ÷ 2! = 12 kerana U berulang.|4! ÷ 2! = 12 because U is repeated.'],
  ] };
  I.t5b5 = { v: [
    ['Pemboleh ubah rawak boleh <b>dibilang</b> atau <b>diukur</b>.|A random variable can be <b>counted</b> or <b>measured</b>.', 'Diskret: bilangan gol ⚖ Selanjar: tinggi murid|Discrete: number of goals ⚖ Continuous: height of pupils'],
    ['Jumlah semua kebarangkalian sentiasa <b>1</b>.|All the probabilities always add up to <b>1</b>.', '0.2 + 0.5 + 0.3 → 1'],
    ['Taburan <b>binomial</b>: percubaan berulang dengan dua hasil sahaja.|A <b>binomial</b> distribution: repeated trials with only two outcomes.', '✅ Berjaya: p ⚖ ❌ Gagal: 1 − p|✅ Success: p ⚖ ❌ Failure: 1 − p'],
    ['Taburan <b>normal</b> berbentuk loceng. Skor-z mengira jarak dari min.|A <b>normal</b> distribution is bell shaped. The z-score measures distance from the mean.', r`=$Z=\frac{X-\mu}{\sigma}$`],
  ], c: [
    ['h', 'Tinggi ramai orang membentuk taburan hampir normal. Kebanyakannya dekat dengan min, dan sedikit sahaja yang sangat tinggi atau sangat rendah.|The heights of many people are roughly normal. Most are near the mean, and only a few are very tall or very short.'],
    ['h', 'Meneka semua 10 soalan objektif dengan 4 pilihan ialah percubaan binomial dengan p = ¼. Min jawapan betul hanya 2.5.|Guessing 10 four-choice questions is a binomial experiment with p = ¼. The mean number correct is only 2.5.'],
    ['p', '“Sekurang-kurangnya satu” ialah <b>1 tolak tiada</b>: 1 − P(X = 0).|“At least one” is <b>1 minus none</b>: 1 − P(X = 0).'],
    ['b', '<b>Varians</b> ialah σ². <b>Sisihan piawai</b> ialah σ. Dalam N(50, 16), sisihan piawainya 4.|<b>Variance</b> is σ². <b>Standard deviation</b> is σ. In N(50, 16), the standard deviation is 4.'],
    ['k', 'Mengapakah P(X = 160) ialah sifar bagi pemboleh ubah selanjar?|Why is P(X = 160) zero for a continuous variable?', 'Kebarangkalian ialah luas di bawah lengkung. Satu nilai yang tepat tiada lebar, jadi luasnya sifar. Kira julat, contohnya 159.5 hingga 160.5.|Probability is area under the curve. One exact value has no width, so the area is zero. Use a range such as 159.5 to 160.5.'],
    ['j', 'P(Z &lt; −1) sama dengan <b>P(Z &gt; 1)</b> kerana lengkungnya simetri. Kebarangkalian tidak pernah negatif walaupun z negatif.|P(Z &lt; −1) equals <b>P(Z &gt; 1)</b> because the curve is symmetrical. A probability is never negative, even when z is.'],
  ], s: [
    ['X ~ N(60, 25). Apakah skor-z bagi X = 70?|X ~ N(60, 25). What is the z-score of X = 70?', '2', ['0.4', '10', '−2'], 'σ = 5, jadi (70 − 60) ÷ 5 = 2.|σ = 5, so (70 − 60) ÷ 5 = 2.'],
    ['Binomial dengan n = 20 dan p = 0.3. Berapakah min?|A binomial has n = 20 and p = 0.3. What is the mean?', '6', ['4.2', '14', '0.6'], 'np = 20 × 0.3 = 6.|np = 20 × 0.3 = 6.'],
  ] };
  I.t5b6 = { v: [
    ['Tanda sinus, kosinus dan tangen berubah mengikut <b>sukuan</b>.|The signs of sine, cosine and tangent change by <b>quadrant</b>.', 'L:Sukuan I: semua positif ; Sukuan II: sin positif ; Sukuan III: tan positif ; Sukuan IV: cos positif|L:Quadrant I: all positive ; Quadrant II: sin positive ; Quadrant III: tan positive ; Quadrant IV: cos positive'],
    ['Graf sinus <b>berulang</b> setiap 360°.|The sine graph <b>repeats</b> every 360°.', '0 → 1 → 0 → −1 → 0'],
    ['<b>Identiti</b> ini benar bagi semua sudut.|This <b>identity</b> is true for every angle.', r`=$\sin^2A+\cos^2A=1$`],
    ['Sudut berganda bukan <b>dua kali</b> nilai sinus.|The sine of a double angle is not <b>twice</b> the sine.', r`=$\sin2A=2\sin A\cos A$`],
  ], c: [
    ['h', 'Air pasang surut, bunyi muzik dan arus elektrik di rumah semuanya berulang seperti gelombang sinus.|Tides, musical notes and the mains electricity at home all repeat like sine waves.'],
    ['h', 'Tinggi anda di atas roda Ferris yang berputar dengan laju tetap mengikut graf sinus.|Your height on a Ferris wheel turning at a steady speed follows a sine graph.'],
    ['p', 'Dalam y = a sin bx, <b>a</b> ialah amplitud dan <b>b</b> ialah bilangan kitaran dalam 360°.|In y = a sin bx, <b>a</b> is the amplitude and <b>b</b> is the number of cycles in 360°.'],
    ['b', 'Julat <b>sin x</b> dan <b>cos x</b> ialah −1 hingga 1. <b>tan x</b> boleh mengambil semua nilai nyata.|<b>sin x</b> and <b>cos x</b> stay between −1 and 1. <b>tan x</b> can take any real value.'],
    ['k', 'Mengapakah tan 90° tidak tertakrif?|Why does tan 90° have no value?', 'tan 90° = sin 90° ÷ cos 90° = 1 ÷ 0. Kita tidak boleh membahagi dengan sifar, jadi grafnya mempunyai asimptot di situ.|tan 90° = sin 90° ÷ cos 90° = 1 ÷ 0. We cannot divide by zero, so the graph has an asymptote there.'],
    ['j', 'cosec A ialah songsangan <b>sin A</b>, dan sec A ialah songsangan <b>cos A</b>. Huruf pertama tidak sepadan.|cosec A is the reciprocal of <b>sin A</b>, and sec A is the reciprocal of <b>cos A</b>. The first letters do not match.'],
  ], s: [
    ['Dalam sukuan manakah kosinus positif tetapi sinus negatif?|In which quadrant is cosine positive but sine negative?', 'Sukuan IV|Quadrant IV', ['Sukuan I|Quadrant I', 'Sukuan II|Quadrant II', 'Sukuan III|Quadrant III'], 'Di sukuan IV, x positif dan y negatif.|In quadrant IV, x is positive and y is negative.'],
    ['Apakah amplitud bagi y = 3 sin 2x?|What is the amplitude of y = 3 sin 2x?', '3', ['2', '6', '1.5'], 'Nombor di hadapan sinus ialah amplitud.|The number in front of the sine is the amplitude.'],
  ] };
  I.t5b7 = { v: [
    ['Pengaturcaraan linear mencari pilihan <b>terbaik</b> dalam had yang ada.|Linear programming finds the <b>best</b> choice within limits.', '💰 Bajet + ⏱️ Masa → 🏆 Untung|💰 Budget + ⏱️ Time → 🏆 Profit'],
    ['Tukar setiap syarat kepada <b>ketaksamaan</b>.|Turn each condition into an <b>inequality</b>.', 'L:Selebih-lebihnya 10: ≤ 10 ; Sekurang-kurangnya 4: ≥ 4 ; Melebihi 6: > 6|L:At most 10: ≤ 10 ; At least 4: ≥ 4 ; More than 6: > 6'],
    ['Kawasan yang memenuhi semua syarat dipanggil <b>rantau</b>.|The area that meets every condition is the <b>feasible region</b>.', '📏 Garis → 🖍️ Lorek → 🔷 Rantau|📏 Lines → 🖍️ Shade → 🔷 Region'],
    ['Nilai optimum biasanya berada di <b>bucu</b> rantau.|The optimum is usually at a <b>vertex</b> of the region.', '=k = 3x + 2y'],
  ], c: [
    ['h', 'Peniaga kuih mempunyai tepung dan masa yang terhad. Pengaturcaraan linear membantu memilih bilangan setiap jenis kuih supaya untungnya maksimum.|A kuih seller has limited flour and time. Linear programming helps choose how many of each kind to make for the most profit.'],
    ['h', 'Syarikat bas memilih campuran bas besar dan van supaya semua murid dapat diangkut dengan perbelanjaan paling rendah.|A bus company picks a mix of big buses and vans to carry every pupil at the lowest cost.'],
    ['p', 'Uji titik <b>(0, 0)</b>. Jika ketaksamaan benar, lorek sebelah yang mengandungi asalan. Jangan guna jika garis melalui asalan.|Test the point <b>(0, 0)</b>. If the inequality is true, shade the side with the origin. Do not use it if the line passes through the origin.'],
    ['b', '<b>≤ dan ≥</b> menggunakan garis penuh. <b>&lt; dan &gt;</b> menggunakan garis putus-putus.|<b>≤ and ≥</b> use a solid line. <b>&lt; and &gt;</b> use a dashed line.'],
    ['k', 'Mengapakah nilai maksimum berada di bucu, bukan di tengah rantau?|Why is the maximum at a vertex, not in the middle of the region?', 'Gerakkan garis untung selari ke arah nilai yang lebih besar. Titik terakhir rantau yang disentuhnya ialah bucu, atau seluruh sisi jika garis itu selari dengannya.|Slide the profit line towards larger values. The last part of the region it touches is a vertex, or a whole side if the line is parallel to it.'],
    ['j', 'Jika bucu ialah (3.5, 4) dan x ialah bilangan kerusi, jangan bundarkan terus. Uji <b>titik integer</b> di dalam rantau.|If the vertex is (3.5, 4) and x counts chairs, do not just round. Test <b>whole-number points</b> inside the region.'],
  ], s: [
    ['“x sekurang-kurangnya dua kali y.” Yang manakah betul?|“x is at least twice y.” Which is correct?', 'x ≥ 2y', ['y ≥ 2x', 'x ≤ 2y', '2x ≥ y'], 'Jika y = 3, x mesti 6 atau lebih.|If y = 3, x must be 6 or more.'],
    ['Untung k = 5x + 4y. Berapakah untung di (2, 3)?|Profit is k = 5x + 4y. What is the profit at (2, 3)?', '22', ['23', '45', '9'], '5 × 2 + 4 × 3 = 22.|5 × 2 + 4 × 3 = 22.'],
  ] };
  I.t5b8 = { v: [
    ['Kinematik mengkaji <b>sesaran, halaju dan pecutan</b>.|Kinematics studies <b>displacement, velocity and acceleration</b>.', '📍 s · 🏃 v · 🚀 a'],
    ['<b>Bezakan</b> untuk bergerak dari s ke v ke a.|<b>Differentiate</b> to go from s to v to a.', 's → v → a'],
    ['<b>Kamirkan</b> untuk berpatah balik.|<b>Integrate</b> to go back.', 'a → v → s'],
    ['Zarah berehat seketika apabila <b>v = 0</b>.|The particle is at rest for a moment when <b>v = 0</b>.', '➡️ v > 0 → ⏸️ v = 0 → ⬅️ v < 0'],
  ], c: [
    ['h', 'Baling bola tegak ke atas. Di titik tertinggi, halajunya sifar seketika tetapi pecutan graviti masih menariknya ke bawah.|Throw a ball straight up. At the top its velocity is zero for a moment, but gravity still accelerates it downwards.'],
    ['h', 'Berlari satu pusingan padang 400 m dan kembali ke garisan mula. Jaraknya 400 m, tetapi sesarannya 0.|Run one 400 m lap and return to the start line. The distance is 400 m, but the displacement is 0.'],
    ['p', 'Susun <b>s, v, a</b>. Ke kanan bezakan, ke kiri kamirkan.|Line up <b>s, v, a</b>. Move right to differentiate, move left to integrate.'],
    ['b', '<b>Permulaan</b> bermaksud t = 0. <b>Kembali ke O</b> bermaksud s = 0. <b>Halaju maksimum</b> biasanya apabila a = 0.|<b>Initially</b> means t = 0. <b>Returns to O</b> means s = 0. <b>Maximum velocity</b> is usually when a = 0.'],
    ['k', 'Mengapakah halaju negatif tidak bermaksud zarah menjadi perlahan?|Why does a negative velocity not mean the particle is slowing down?', 'Tanda negatif hanya menunjukkan arah. Zarah dengan halaju −10 m s<sup>−1</sup> bergerak lebih laju daripada zarah dengan halaju 5 m s<sup>−1</sup>.|The minus sign only shows direction. A particle at −10 m s<sup>−1</sup> is faster than one at 5 m s<sup>−1</sup>.'],
    ['j', 'Untuk <b>jumlah jarak</b>, cari masa v = 0 dahulu. Kira setiap bahagian perjalanan berasingan, kemudian tambah nilai mutlaknya.|For <b>total distance</b>, first find when v = 0. Work out each part of the journey separately, then add the absolute values.'],
  ], s: [
    ['s = t² + 3t. Apakah halaju apabila t = 2?|s = t² + 3t. What is the velocity when t = 2?', '7', ['10', '4', '5'], 'v = 2t + 3 = 7.|v = 2t + 3 = 7.'],
    ['v = 6 − 2t. Bilakah zarah berehat seketika?|v = 6 − 2t. When is the particle at rest?', 't = 3', ['t = 6', 't = 2', 't = 0'], '6 − 2t = 0 apabila t = 3.|6 − 2t = 0 when t = 3.'],
  ] };
})();
