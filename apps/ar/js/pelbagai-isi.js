/* ArabMagik (BM|English). Perkataan Arab diambil daripada senarai kata app. Perlu semakan guru bahasa Arab. Tiada kandungan agama selain ucapan salam yang sudah ada dalam app. */
(function () {
  const I = PELBAGAI.isi;
  I['huruf1'] = { v: [
    ['Bahasa Arab dibaca dari <b>kanan ke kiri</b>.|Arabic is read from <b>right to left</b>.', '👈 📖'],
    ['Ada <b>dua puluh lapan</b> huruf dan tiada huruf besar.|There are <b>twenty-eight</b> letters and no capitals.', '=28'],
    ['Kira titiknya: <b>ba, ta, tha</b>.|Count the dots: <b>ba, ta, tha</b>.', 'ب 1 · ت 2 · ث 3'],
  ], c: [
    ['h', 'Cari tulisan <b>Jawi</b> pada papan tanda jalan. Banyak hurufnya sama dengan huruf Arab.|Look for <b>Jawi</b> on street signs. Many of its letters are the same as Arabic letters.'],
    ['h', 'Letak jari di sebelah <b>kanan</b> halaman sebelum mula membaca.|Put your finger on the <b>right</b> side of the page before you start reading.'],
    ['p', 'Titik di bawah untuk <b>ب</b>, dua di atas untuk <b>ت</b>, tiga di atas untuk <b>ث</b>.|One dot below is <b>ب</b>, two above is <b>ت</b>, three above is <b>ث</b>.'],
    ['b', '<b>ج</b> bertitik di bawah, <b>ح</b> tiada titik, <b>خ</b> bertitik di atas.|<b>ج</b> has a dot below, <b>ح</b> has none, <b>خ</b> has a dot above.'],
    ['k', 'Mengapakah bentuk huruf Arab berubah?|Why do Arabic letters change shape?', 'Huruf bersambung antara satu sama lain, jadi bentuknya mengikut tempat di awal, tengah atau akhir.|Letters join together, so the shape depends on the place: start, middle or end.'],
    ['j', 'Bentuk huruf berubah, tetapi <b>bilangan titik</b> tidak berubah.|The shape changes, but the <b>number of dots</b> does not.'],
  ] };
  I['huruf2'] = { v: [
    ['Enam huruf <b>tidak menyambung</b> ke kiri.|Six letters <b>never join</b> to the left.', 'ا · د · ذ · ر · ز · و'],
    ['Huruf selepasnya <b>bermula semula</b>.|The next letter <b>starts afresh</b>.', 'د + ب → دب'],
    ['Satu titik membezakan <b>ra</b> dan <b>zay</b>.|One dot separates <b>ra</b> and <b>zay</b>.', 'ر ⚖ ز'],
  ], c: [
    ['h', 'Pegang tangan kawan dalam barisan. Kawan yang menjadi huruf <b>د</b> melepaskan tangan kirinya!|Hold hands in a line. The friend playing <b>د</b> lets go of the left hand!'],
    ['h', 'Lihat perkataan <b>وَرْدَةٌ</b> (bunga ros). Cuba kira berapa tempat hurufnya terputus.|Look at <b>وَرْدَةٌ</b> (rose). Count how many times the letters break apart.'],
    ['p', 'Hafal dalam tiga kumpulan: <b>ا</b>, kemudian <b>د ذ</b>, <b>ر ز</b> dan <b>و</b>.|Learn them in groups: <b>ا</b>, then <b>د ذ</b>, <b>ر ز</b> and <b>و</b>.'],
    ['b', '<b>د</b> duduk di atas garis. <b>ر</b> turun ke bawah garis.|<b>د</b> sits on the line. <b>ر</b> drops below the line.'],
    ['k', 'Mengapakah ada ruang kecil di tengah sesetengah perkataan Arab?|Why do some Arabic words have a small gap inside?', 'Salah satu daripada enam huruf itu berada di situ dan tidak menyambung ke kiri.|One of the six letters is there, and it does not join to the left.'],
    ['j', 'Enam huruf ini masih menyambung dengan huruf <b>sebelumnya</b>.|These six letters still join the letter <b>before</b> them.'],
  ] };
  I['huruf3'] = { v: [
    ['Empat huruf ini berbunyi <b>tebal</b>.|These four letters sound <b>heavy</b>.', 'ص · ض · ط · ظ'],
    ['Bandingkan <b>sin</b> yang nipis dengan <b>sad</b> yang tebal.|Compare light <b>seen</b> with heavy <b>saad</b>.', 'س ⚖ ص'],
    ['Bandingkan juga <b>ta</b> nipis dan <b>ta</b> tebal.|Compare the light and the heavy <b>t</b> too.', 'ت ⚖ ط'],
  ], c: [
    ['h', 'Dengar perkataan <b>صَابُونٌ</b> (sabun). Bunyi pertamanya tebal.|Listen to <b>صَابُونٌ</b> (soap). Its first sound is heavy.'],
    ['h', 'Rakam suara menyebut س dan ص, kemudian dengar <b>bezanya</b>.|Record yourself saying س and ص, then listen for the <b>difference</b>.'],
    ['p', 'Untuk bunyi tebal, <b>angkat belakang lidah</b> sedikit.|For a heavy sound, <b>lift the back</b> of your tongue a little.'],
    ['b', '<b>ص</b> tiada titik, <b>ض</b> satu titik. <b>ط</b> tiada titik, <b>ظ</b> satu titik.|<b>ص</b> has no dot, <b>ض</b> has one. <b>ط</b> has no dot, <b>ظ</b> has one.'],
    ['k', 'Mengapakah perlu membezakan bunyi nipis dan tebal?|Why must we tell light and heavy sounds apart?', 'Kedua-duanya huruf berbeza, jadi maksud perkataan boleh bertukar.|They are different letters, so the meaning of a word can change.'],
    ['j', '“Tebal” bukan bermaksud <b>kuat</b>. Suara boleh perlahan tetapi tetap tebal.|“Heavy” does not mean <b>loud</b>. You can be quiet and still sound heavy.'],
  ] };
  I['huruf4'] = { v: [
    ['Dua tanda lagi: <b>hamzah</b> dan <b>ta marbutah</b>.|Two more signs: <b>hamza</b> and <b>ta marbuta</b>.', 'ء · ة'],
    ['Ta marbutah hanya di <b>hujung</b> perkataan.|Ta marbuta comes only at the <b>end</b>.', '🌹 وَرْدَةٌ'],
    ['Hamzah ialah <b>hentian pendek</b> di tekak.|Hamza is a <b>short stop</b> in the throat.', '💧 مَاءٌ'],
  ], c: [
    ['h', 'Cari <b>ة</b> pada label di dalam kelas, contohnya <b>حَقِيبَةٌ</b> (beg).|Look for <b>ة</b> on classroom labels, such as <b>حَقِيبَةٌ</b> (bag).'],
    ['h', 'Sebut “uh-oh” perlahan-lahan. Hentian di tengahnya seperti bunyi <b>ء</b>.|Say “uh-oh” slowly. The stop in the middle is like <b>ء</b>.'],
    ['p', '<b>ة</b> rupanya seperti <b>ه</b> yang memakai dua titik.|<b>ة</b> looks like <b>ه</b> wearing two dots.'],
    ['b', '<b>ت</b> boleh di mana-mana. <b>ة</b> di hujung sahaja.|<b>ت</b> can go anywhere. <b>ة</b> is only at the end.'],
    ['k', 'Mengapakah ة kadang-kadang berbunyi t dan kadang-kadang h?|Why does ة sometimes sound like t and sometimes like h?', 'Jika terus membaca bunyinya t. Jika berhenti, bunyinya h yang lembut.|If you read on it is t. If you stop it is a soft h.'],
    ['j', '<b>ق</b> dua titik, <b>ف</b> satu titik. Kira sebelum menyebut.|<b>ق</b> has two dots and <b>ف</b> has one. Count before you speak.'],
  ] };
  I['baris'] = { v: [
    ['Garis di atas berbunyi <b>a</b>.|A line above sounds <b>a</b>.', 'بَ → ba'],
    ['Garis di bawah berbunyi <b>i</b>.|A line below sounds <b>i</b>.', 'بِ → bi'],
    ['Tanda seperti koma kecil di atas berbunyi <b>u</b>.|A small curl above sounds <b>u</b>.', 'بُ → bu'],
  ], c: [
    ['h', 'Baca <b>بَ بِ بُ</b> mengikut rentak tepukan: ba, bi, bu.|Read <b>بَ بِ بُ</b> to a clap: ba, bi, bu.'],
    ['h', 'Tulis satu huruf pada kad. Gerakkan sebatang lidi ke <b>atas</b> dan ke <b>bawah</b> untuk menukar bunyinya.|Write a letter on a card. Move a stick <b>above</b> and <b>below</b> it to change the sound.'],
    ['p', 'Atas a, bawah i. Ingat: <b>bawah bibir senyum</b> untuk bunyi i.|Above is a, below is i. <b>Smile</b> when you say i.'],
    ['b', '<b>Fathah</b> di atas, <b>kasrah</b> di bawah. Kedua-duanya garis pendek.|<b>Fatha</b> is above and <b>kasra</b> is below. Both are short lines.'],
    ['k', 'Mengapakah app ini menulis baris sedangkan kebanyakan buku tidak?|Why does this app write the vowel marks when most books do not?', 'Baris membantu pelajar baharu. Pembaca mahir mengenal perkataan tanpa baris.|They help new learners. Skilled readers know the words without them.'],
    ['j', 'Baris ialah bunyi <b>pendek</b>. Jangan tahan terlalu lama.|These marks are <b>short</b> sounds. Do not hold them too long.'],
  ] };
  I['tanda'] = { v: [
    ['<b>Sukun</b> bermaksud tiada bunyi vokal.|<b>Sukun</b> means no vowel.', '☀️ شَمْسٌ'],
    ['<b>Syaddah</b> menggandakan bunyi huruf.|<b>Shadda</b> doubles the letter.', '🐱 قِطَّةٌ'],
    ['<b>Tanwin</b> menambah bunyi n di hujung.|<b>Tanwin</b> adds an n sound at the end.', 'بٌ un · بًا an · بٍ in'],
  ], c: [
    ['h', 'Sebut <b>بَطَّةٌ</b> (itik) sambil menekan bunyi ط dua kali.|Say <b>بَطَّةٌ</b> (duck) and lean on the ط for two beats.'],
    ['h', 'Main detektif: cari satu syaddah dalam <b>تُفَّاحَةٌ</b> (epal).|Be a detective: find the shadda in <b>تُفَّاحَةٌ</b> (apple).'],
    ['p', 'Sukun berbentuk <b>bulatan kecil</b>: bulat seperti sifar, sifar bunyi vokal.|Sukun is a <b>small circle</b>, like a zero: zero vowel.'],
    ['b', 'Sukun <b>membuang</b> vokal. Syaddah <b>menggandakan</b> huruf.|Sukun <b>removes</b> the vowel. Shadda <b>doubles</b> the letter.'],
    ['k', 'Mengapakah كِتَابٌ selalu disebut “kitab” sahaja?|Why is كِتَابٌ often said simply as “kitab”?', 'Apabila berhenti, bunyi “un” di hujung digugurkan.|When you stop, the final “un” is dropped.'],
    ['j', 'Tanwin <b>berbunyi</b> n, tetapi huruf ن tidak ditulis.|Tanwin <b>sounds</b> like n, but the letter ن is not written.'],
  ] };
  I['panjang'] = { v: [
    ['Tiga huruf memanjangkan bunyi: <b>alif, ya, waw</b>.|Three letters stretch a vowel: <b>alif, ya, waw</b>.', 'بَا · بِي · بُو'],
    ['Tahan bunyinya <b>dua kali</b> lebih lama.|Hold it about <b>twice</b> as long.', '🚪 بَابٌ · 🐘 فِيلٌ · 🐋 حُوتٌ'],
    ['Panjang bunyi boleh <b>mengubah maksud</b>.|Length can <b>change the meaning</b>.', '🐪 جَمَلٌ ⚖ ✨ جَمَالٌ'],
  ], c: [
    ['h', 'Tarik gelang getah semasa menyebut bunyi panjang dalam <b>حَلِيبٌ</b> (susu).|Stretch a rubber band as you say the long sound in <b>حَلِيبٌ</b> (milk).'],
    ['h', 'Tanya jam: <b>سَاعَةٌ</b> bermaksud jam. Dengar bunyi “aa” yang panjang.|<b>سَاعَةٌ</b> means clock. Listen for the long “aa”.'],
    ['p', 'Dalam ejaan rumi, <b>garis di atas huruf</b> bermaksud bunyi panjang: ā, ī, ū.|In our spelling a <b>line on top</b> means a long vowel: ā, ī, ū.'],
    ['b', '<b>بَ</b> pendek, satu tepukan. <b>بَا</b> panjang, dua tepukan.|<b>بَ</b> is short, one clap. <b>بَا</b> is long, two claps.'],
    ['k', 'Mengapakah صَابُونٌ mudah diingat?|Why is صَابُونٌ easy to remember?', 'Bunyinya hampir sama dengan perkataan Melayu, sabun.|It sounds almost the same as sabun, the Malay word for soap.'],
    ['j', '<b>و</b> dan <b>ي</b> boleh menjadi huruf biasa atau pemanjang bunyi. Lihat baris sebelumnya.|<b>و</b> and <b>ي</b> can be ordinary letters or stretchers. Check the mark before them.'],
  ] };
  I['al'] = { v: [
    ['<b>Al</b> di hadapan bermaksud <b>itu</b>.|<b>Al</b> in front means <b>the</b>.', 'كِتَابٌ 📖 → الْكِتَابُ'],
    ['Huruf <b>bulan</b>: bunyi l dibaca, al-qamar.|<b>Moon</b> letters: you hear the l, al-qamar.', '🌙 الْقَمَرُ'],
    ['Huruf <b>matahari</b>: bunyi l hilang, asy-syams.|<b>Sun</b> letters: the l is silent, ash-shams.', '☀️ الشَّمْسُ'],
  ], c: [
    ['h', 'Bahagikan kad perkataan kepada dua kotak: kotak <b>bulan</b> dan kotak <b>matahari</b>.|Sort word cards into two boxes: a <b>moon</b> box and a <b>sun</b> box.'],
    ['h', 'Tunjuk pintu dan sebut <b>الْبَابُ</b>. Bunyi l jelas, jadi masuk kotak bulan.|Point to the door and say <b>الْبَابُ</b>. You hear the l, so it goes in the moon box.'],
    ['p', 'Untuk huruf matahari, lidah berada <b>berhampiran gigi</b>, dekat dengan tempat bunyi l.|For sun letters, the tongue is <b>near the teeth</b>, close to where l is made.'],
    ['b', '<b>كِتَابٌ</b> sebuah buku. <b>الْكِتَابُ</b> buku itu.|<b>كِتَابٌ</b> is a book. <b>الْكِتَابُ</b> is the book.'],
    ['k', 'Mengapakah dinamakan huruf matahari dan huruf bulan?|Why are they called sun letters and moon letters?', 'Nama itu diambil daripada dua contohnya: matahari dan bulan dalam bahasa Arab.|They are named after two examples: the Arabic words for sun and moon.'],
    ['j', 'Huruf ل tetap <b>ditulis</b> walaupun tidak dibaca, seperti <b>السَّمَكَةُ</b>.|The ل is still <b>written</b> even when silent, as in <b>السَّمَكَةُ</b>.'],
  ] };
  I['salam'] = { v: [
    ['Sebut <b>marhaban</b> untuk helo.|Say <b>marhaban</b> for hello.', '👋 مَرْحَبًا'],
    ['Pagi: <b>sabahul khayr</b>. Jawab: <b>sabahun nur</b>.|Morning: <b>sabahul khayr</b>. Reply: <b>sabahun nur</b>.', '🌅 صَبَاحُ الْخَيْرِ → صَبَاحُ النُّورِ'],
    ['Terima kasih: <b>shukran</b>. Sama-sama: <b>afwan</b>.|Thank you: <b>shukran</b>. You are welcome: <b>afwan</b>.', '🙏 شُكْرًا → عَفْوًا 😊'],
  ], c: [
    ['h', 'Sambut tetamu di pintu dengan <b>أَهْلًا وَسَهْلًا</b>.|Greet a guest at the door with <b>أَهْلًا وَسَهْلًا</b>.'],
    ['h', 'Selepas makan, ucap <b>شُكْرًا</b> kepada orang yang memasak.|After a meal, say <b>شُكْرًا</b> to the person who cooked.'],
    ['p', 'Belajar ucapan secara <b>berpasangan</b>: satu untuk memulakan, satu untuk menjawab.|Learn greetings in <b>pairs</b>: one to start and one to reply.'],
    ['b', '<b>كَيْفَ حَالُكَ؟</b> kepada lelaki. <b>كَيْفَ حَالُكِ؟</b> kepada perempuan.|<b>كَيْفَ حَالُكَ؟</b> is to a boy. <b>كَيْفَ حَالُكِ؟</b> is to a girl.'],
    ['k', 'Bagaimanakah kita tahu bercakap dengan lelaki atau perempuan dalam tulisan?|How does writing show if we speak to a boy or a girl?', 'Lihat baris terakhir pada huruf ك: di atas untuk lelaki, di bawah untuk perempuan.|Look at the last mark on ك: above for a boy, below for a girl.'],
    ['j', '<b>صَبَاحُ</b> untuk pagi dan <b>مَسَاءُ</b> untuk petang.|<b>صَبَاحُ</b> is for morning and <b>مَسَاءُ</b> is for evening.'],
  ] };
  I['nombor'] = { v: [
    ['Satu, dua, tiga: <b>wahid, ithnan, thalatha</b>.|One, two, three: <b>wahid, ithnan, thalatha</b>.', '١ · ٢ · ٣'],
    ['Lima ialah <b>khamsa</b> dan sepuluh ialah <b>ashara</b>.|Five is <b>khamsa</b> and ten is <b>ashara</b>.', '✋ ٥ ⚖ 🙌 ١٠'],
    ['Nombor ditulis dari <b>kiri ke kanan</b>.|Numbers run from <b>left to right</b>.', '٢٥ → 25'],
  ], c: [
    ['h', 'Tulis nombor telefon rekaan menggunakan <b>angka Arab</b> dan minta kawan membacanya.|Write a made-up phone number in <b>Arabic digits</b> and ask a friend to read it.'],
    ['h', 'Kira buah kurma di dalam mangkuk: <b>وَاحِدٌ، اِثْنَانِ، ثَلَاثَةٌ</b>.|Count the dates in a bowl: <b>وَاحِدٌ، اِثْنَانِ، ثَلَاثَةٌ</b>.'],
    ['p', '<b>٧</b> terbuka ke atas, <b>٨</b> terbuka ke bawah.|<b>٧</b> opens upwards and <b>٨</b> opens downwards.'],
    ['b', '<b>٢</b> satu lekuk di atas. <b>٣</b> dua lekuk di atas.|<b>٢</b> has one dip at the top. <b>٣</b> has two dips.'],
    ['k', 'Mengapakah nombor berubah dalam ayat “tiga buah buku”?|Why does the number change in “three books”?', 'Bentuk mengira berbeza daripada bentuk yang bertemu kata nama. Mulakan dengan bentuk mengira dahulu.|The counting form differs from the form used with a noun. Start with the counting form.'],
    ['j', '<b>٥</b> ialah lima, bukan sifar. Sifar hanyalah satu titik: <b>٠</b>.|<b>٥</b> is five, not zero. Zero is just a dot: <b>٠</b>.'],
  ] };
  I['warna'] = { v: [
    ['Merah: <b>ahmar</b>. Biru: <b>azraq</b>.|Red: <b>ahmar</b>. Blue: <b>azraq</b>.', '🔴 أَحْمَرُ · 🔵 أَزْرَقُ'],
    ['Warna ada <b>dua bentuk</b>.|Each colour has <b>two forms</b>.', 'أَحْمَرُ 🔴 ⚖ حَمْرَاءُ 🌹'],
    ['Warna diletakkan <b>selepas</b> benda.|The colour comes <b>after</b> the thing.', '🖊️ قَلَمٌ + 🔴 أَحْمَرُ'],
  ], c: [
    ['h', 'Lihat bendera Malaysia dan sebut warnanya: <b>أَحْمَرُ، أَبْيَضُ، أَزْرَقُ، أَصْفَرُ</b>.|Look at the Malaysian flag and say its colours: <b>أَحْمَرُ، أَبْيَضُ، أَزْرَقُ، أَصْفَرُ</b>.'],
    ['h', 'Keluarkan pensel warna dan susun mengikut nama Arab: hijau <b>أَخْضَرُ</b>, hitam <b>أَسْوَدُ</b>.|Take out your colour pencils and sort them by Arabic name: green <b>أَخْضَرُ</b>, black <b>أَسْوَدُ</b>.'],
    ['p', 'Banyak warna bermula dengan <b>أ</b> untuk bentuk lelaki. Bentuk perempuan berakhir dengan “aa”.|Many colours start with <b>أ</b> in the masculine. The feminine ends in “aa”.'],
    ['b', '<b>أَبْيَضُ</b> putih. <b>أَسْوَدُ</b> hitam.|<b>أَبْيَضُ</b> is white. <b>أَسْوَدُ</b> is black.'],
    ['k', 'Mengapakah langit menggunakan زَرْقَاءُ, bukan أَزْرَقُ?|Why does the sky take زَرْقَاءُ and not أَزْرَقُ?', 'Kerana langit ialah kata nama perempuan dalam bahasa Arab.|Because sky is a feminine noun in Arabic.'],
    ['j', '<b>أَصْفَرُ</b> ialah kuning. Jangan keliru dengan <b>صِفْرٌ</b>, iaitu sifar.|<b>أَصْفَرُ</b> is yellow. Do not confuse it with <b>صِفْرٌ</b>, zero.'],
  ] };
  I['keluarga'] = { v: [
    ['Ayah ialah <b>ab</b> dan ibu ialah <b>umm</b>.|Father is <b>ab</b> and mother is <b>umm</b>.', '👨 أَبٌ · 👩 أُمٌّ'],
    ['Tambah bunyi <b>i</b> panjang untuk <b>saya punya</b>.|Add a long <b>ee</b> sound for <b>my</b>.', 'أُمٌّ → أُمِّي 💛'],
    ['Keluarga ialah <b>aila</b>.|Family is <b>aila</b>.', '👨‍👩‍👧‍👦 عَائِلَةٌ'],
  ], c: [
    ['h', 'Tunjuk gambar keluarga dan kata <b>هٰذَا أَبِي</b> serta <b>هٰذِهِ أُمِّي</b>.|Show a family photo and say <b>هٰذَا أَبِي</b> and <b>هٰذِهِ أُمِّي</b>.'],
    ['h', 'Telefon nenek dan beritahu kamu belajar perkataan <b>جَدَّةٌ</b>.|Call your grandmother and tell her you learned <b>جَدَّةٌ</b>.'],
    ['p', '<b>جَدٌّ</b> datuk, tambah ة menjadi <b>جَدَّةٌ</b> nenek.|<b>جَدٌّ</b> is grandfather. Add ة and it becomes <b>جَدَّةٌ</b>, grandmother.'],
    ['b', '<b>عَمٌّ</b> pak cik sebelah ayah. <b>خَالٌ</b> pak cik sebelah ibu.|<b>عَمٌّ</b> is your father’s brother. <b>خَالٌ</b> is your mother’s brother.'],
    ['k', 'Mengapakah bahasa Arab ada dua perkataan untuk pak cik?|Why does Arabic have two words for uncle?', 'Perkataan itu menunjukkan sama ada pak cik itu dari sebelah ayah atau sebelah ibu.|The word shows whether he is on the father’s or the mother’s side.'],
    ['j', '<b>أَخٌ</b> lelaki dan <b>أُخْتٌ</b> perempuan. Perkataan ini tidak memberitahu siapa lebih tua.|<b>أَخٌ</b> is a brother and <b>أُخْتٌ</b> is a sister. The word does not say who is older.'],
  ] };
  I['badan'] = { v: [
    ['Kepala ialah <b>ra’s</b> dan muka ialah <b>wajh</b>.|Head is <b>ra’s</b> and face is <b>wajh</b>.', '🙆 رَأْسٌ · 😀 وَجْهٌ'],
    ['Mata, telinga, hidung: <b>ayn, udhun, anf</b>.|Eye, ear, nose: <b>ayn, udhun, anf</b>.', '👁️ عَيْنٌ · 👂 أُذُنٌ · 👃 أَنْفٌ'],
    ['Tangan ialah <b>yad</b>.|Hand is <b>yad</b>.', '✋ يَدٌ → هٰذِهِ يَدِي'],
  ], c: [
    ['h', 'Semasa mencuci muka, sebut <b>أَغْسِلُ وَجْهِي</b>.|When you wash your face, say <b>أَغْسِلُ وَجْهِي</b>.'],
    ['h', 'Lukis raksasa dengan tiga <b>عَيْنٌ</b> dan dua <b>أَنْفٌ</b>, kemudian labelkan.|Draw a monster with three eyes and two noses, then label <b>عَيْنٌ</b> and <b>أَنْفٌ</b>.'],
    ['p', 'Anggota yang <b>berpasangan</b> biasanya perempuan: mata, telinga, tangan, kaki.|Parts that come in <b>pairs</b> are usually feminine: eyes, ears, hands, legs.'],
    ['b', '<b>رِجْلٌ</b> kaki. <b>قَدَمٌ</b> tapak kaki.|<b>رِجْلٌ</b> is the leg. <b>قَدَمٌ</b> is the foot.'],
    ['k', 'Mengapakah kita berkata هٰذِهِ يَدِي tetapi هٰذَا أَنْفِي?|Why do we say هٰذِهِ يَدِي but هٰذَا أَنْفِي?', 'Tangan ialah kata nama perempuan, manakala hidung ialah kata nama lelaki.|Hand is feminine, while nose is masculine.'],
    ['j', '<b>قَلْبٌ</b> jantung bermula dengan ق. Dengar bunyinya yang dalam di tekak.|<b>قَلْبٌ</b>, heart, starts with ق, a sound made deep at the back of the mouth.'],
  ] };
  I['kelas'] = { v: [
    ['Buku ialah <b>kitab</b> dan pen ialah <b>qalam</b>.|Book is <b>kitab</b> and pen is <b>qalam</b>.', '📖 كِتَابٌ · 🖊️ قَلَمٌ'],
    ['Hujung <b>ta marbutah</b> biasanya kata nama perempuan.|A <b>ta marbuta</b> ending is usually feminine.', '🎒 حَقِيبَةٌ · 📏 مِسْطَرَةٌ'],
    ['Sekolah ialah <b>madrasa</b>.|School is <b>madrasa</b>.', '🏫 مَدْرَسَةٌ'],
  ], c: [
    ['h', 'Isi beg sekolah malam ini sambil menyebut <b>كِتَابٌ، دَفْتَرٌ، مِسْطَرَةٌ</b>.|Pack your school bag tonight and say <b>كِتَابٌ، دَفْتَرٌ، مِسْطَرَةٌ</b>.'],
    ['h', 'Perkataan Melayu <b>kitab</b> dan <b>kerusi</b> serupa dengan كِتَابٌ dan كُرْسِيٌّ.|The Malay words <b>kitab</b> and <b>kerusi</b> are like كِتَابٌ and كُرْسِيٌّ.'],
    ['p', 'Belajar benda bersama <b>هٰذَا</b> atau <b>هٰذِهِ</b>, supaya jantinanya turut diingat.|Learn each thing with <b>هٰذَا</b> or <b>هٰذِهِ</b>, so you remember its gender too.'],
    ['b', '<b>مُعَلِّمٌ</b> guru lelaki. <b>مُعَلِّمَةٌ</b> guru perempuan.|<b>مُعَلِّمٌ</b> is a male teacher. <b>مُعَلِّمَةٌ</b> is a female teacher.'],
    ['k', 'Mengapakah مَكْتَبٌ dan كِتَابٌ nampak serupa?|Why do مَكْتَبٌ and كِتَابٌ look alike?', 'Kedua-duanya mempunyai tiga huruf asas yang sama, ك ت ب, yang berkaitan dengan menulis.|Both share the three root letters ك ت ب, which are about writing.'],
    ['j', '<b>دَفْتَرٌ</b> buku tulis, <b>كِتَابٌ</b> buku bacaan.|<b>دَفْتَرٌ</b> is a notebook for writing. <b>كِتَابٌ</b> is a book for reading.'],
  ] };
  I['haiwan'] = { v: [
    ['Kucing ialah <b>qitta</b> dan ikan ialah <b>samaka</b>.|Cat is <b>qitta</b> and fish is <b>samaka</b>.', '🐱 قِطَّةٌ · 🐟 سَمَكَةٌ'],
    ['Singa ialah <b>asad</b> dan gajah ialah <b>fil</b>.|Lion is <b>asad</b> and elephant is <b>fil</b>.', '🦁 أَسَدٌ · 🐘 فِيلٌ'],
    ['Haiwan juga ada <b>jantina kata</b>.|Animals have <b>word gender</b> too.', 'هٰذَا فِيلٌ 🐘 ⚖ هٰذِهِ بَقَرَةٌ 🐄'],
  ], c: [
    ['h', 'Perhatikan barisan semut di luar rumah dan sebut <b>النَّمْلَةُ صَغِيرَةٌ</b>, semut itu kecil.|Watch a line of ants outside and say <b>النَّمْلَةُ صَغِيرَةٌ</b>, the ant is small.'],
    ['h', 'Lakonkan seekor haiwan. Kawan meneka: <b>قِرْدٌ</b> atau <b>أَرْنَبٌ</b>?|Act like an animal. Your friend guesses: <b>قِرْدٌ</b> or <b>أَرْنَبٌ</b>?'],
    ['p', '<b>جَمَلٌ</b> (jamal) ialah unta. Lukis unta yang memegang huruf ج untuk mengingatnya.|<b>جَمَلٌ</b> (jamal) is a camel. Draw a camel holding the letter ج to remember it.'],
    ['b', '<b>دَجَاجَةٌ</b> ayam hidup. <b>دَجَاجٌ</b> daging ayam di dapur.|<b>دَجَاجَةٌ</b> is a live chicken. <b>دَجَاجٌ</b> is chicken as food.'],
    ['k', 'Adakah سَمَكَةٌ perempuan bermaksud ikan itu betina?|Does the feminine word سَمَكَةٌ mean the fish is female?', 'Tidak semestinya. Jantina itu milik perkataan, bukan selalu milik haiwan.|Not always. The gender belongs to the word, not always to the animal.'],
    ['j', '<b>بَقَرَةٌ</b> ialah lembu. <b>بَطَّةٌ</b> ialah itik.|<b>بَقَرَةٌ</b> is a cow. <b>بَطَّةٌ</b> is a duck.'],
  ] };
  I['makanan'] = { v: [
    ['Roti ialah <b>khubz</b> dan air ialah <b>ma’</b>.|Bread is <b>khubz</b> and water is <b>ma’</b>.', '🍞 خُبْزٌ · 💧 مَاءٌ'],
    ['Saya mahu: <b>uridu</b>.|I want: <b>uridu</b>.', 'أُرِيدُ + مَاءً 💧'],
    ['Sedap ialah <b>ladhidh</b>.|Delicious is <b>ladhidh</b>.', '🍎 التُّفَّاحَةُ لَذِيذَةٌ 😋'],
  ], c: [
    ['h', 'Rancang sarapan dalam bahasa Arab: <b>خُبْزٌ، بَيْضَةٌ، حَلِيبٌ</b>.|Plan breakfast in Arabic: <b>خُبْزٌ، بَيْضَةٌ، حَلِيبٌ</b>.'],
    ['h', 'Kurma ialah <b>تَمْرٌ</b>. Cari perkataan ini pada kotak kurma di pasar raya.|Dates are <b>تَمْرٌ</b>. Look for this word on a box of dates at the supermarket.'],
    ['p', 'Tampal nama minuman pada cawan: <b>شَايٌ</b> (shay) untuk teh dan <b>عَصِيرٌ</b> (asir) untuk jus.|Stick names on your cups: <b>شَايٌ</b> (shay) for tea and <b>عَصِيرٌ</b> (asir) for juice.'],
    ['b', '<b>آكُلُ</b> saya makan. <b>أَشْرَبُ</b> saya minum.|<b>آكُلُ</b> is I eat. <b>أَشْرَبُ</b> is I drink.'],
    ['k', 'Mengapakah مَاءٌ menjadi مَاءً selepas أُرِيدُ?|Why does مَاءٌ become مَاءً after أُرِيدُ?', 'Benda yang kita mahu ialah objek, jadi hujungnya berbunyi “an”.|The thing we want is the object, so it takes the ending “an”.'],
    ['j', 'Lelaki berkata <b>أَنَا جَائِعٌ</b>. Perempuan berkata <b>أَنَا جَائِعَةٌ</b>. Maksudnya sama: saya lapar.|A boy says <b>أَنَا جَائِعٌ</b>. A girl says <b>أَنَا جَائِعَةٌ</b>. Both mean I am hungry.'],
  ] };
  I['rumah'] = { v: [
    ['Rumah ialah <b>bayt</b>.|House is <b>bayt</b>.', '🏠 بَيْتٌ'],
    ['Pintu ialah <b>bab</b> dan bilik ialah <b>ghurfa</b>.|Door is <b>bab</b> and room is <b>ghurfa</b>.', '🚪 بَابٌ · 🛋️ غُرْفَةٌ'],
    ['Di dalam rumah: <b>fil bayt</b>.|In the house: <b>fil bayt</b>.', 'فِي + الْبَيْتِ 🏠'],
  ], c: [
    ['h', 'Semasa menutup tingkap, kata <b>النَّافِذَةُ مُغْلَقَةٌ</b>.|When you close the window, say <b>النَّافِذَةُ مُغْلَقَةٌ</b>.'],
    ['h', 'Lukis pelan rumah dan labelkan <b>مَطْبَخٌ</b>, <b>حَمَّامٌ</b> dan <b>حَدِيقَةٌ</b>.|Draw a plan of a house and label <b>مَطْبَخٌ</b>, <b>حَمَّامٌ</b> and <b>حَدِيقَةٌ</b>.'],
    ['p', '<b>مِفْتَاحٌ</b> kunci dan <b>مَفْتُوحٌ</b> terbuka berkongsi huruf ف ت ح. Kunci untuk membuka!|<b>مِفْتَاحٌ</b>, key, and <b>مَفْتُوحٌ</b>, open, share the letters ف ت ح. A key opens!'],
    ['b', '<b>سَرِيرٌ</b> katil di bilik tidur. <b>طَاوِلَةٌ</b> meja makan.|<b>سَرِيرٌ</b> is a bed. <b>طَاوِلَةٌ</b> is a table.'],
    ['k', 'Mengapakah بَيْتٌ menjadi الْبَيْتِ selepas فِي?|Why does بَيْتٌ become الْبَيْتِ after فِي?', 'Kata nama selepas فِي berakhir dengan bunyi “i”.|A noun after فِي ends in an “i” sound.'],
    ['j', '<b>حَمَّامٌ</b> bilik air mempunyai syaddah pada huruf م. Jangan tinggalkan.|<b>حَمَّامٌ</b>, bathroom, has a shadda on م. Do not leave it out.'],
  ] };
  I['pakaian'] = { v: [
    ['Baju ialah <b>qamis</b> dan kasut ialah <b>hidha’</b>.|Shirt is <b>qamis</b> and shoes are <b>hidha’</b>.', '👕 قَمِيصٌ · 👟 حِذَاءٌ'],
    ['Saya memakai: <b>albasu</b>.|I wear: <b>albasu</b>.', 'أَلْبَسُ + قَمِيصًا أَبْيَضَ 👕'],
    ['Topi itu cantik: <b>jamila</b>.|The hat is beautiful: <b>jamila</b>.', '🧢 الْقُبَّعَةُ جَمِيلَةٌ'],
  ], c: [
    ['h', 'Setiap pagi, sebut satu benda yang kamu pakai dengan <b>أَلْبَسُ</b>.|Each morning, name one thing you put on with <b>أَلْبَسُ</b>.'],
    ['h', 'Stoking hilang? Tanya <b>أَيْنَ جَوْرَبِي؟</b>|Lost a sock? Ask <b>أَيْنَ جَوْرَبِي؟</b>'],
    ['p', 'Tepuk mengikut bunyi <b>قَمِيصٌ</b>: qa pendek, <b>mis</b> panjang.|Clap to <b>قَمِيصٌ</b>: a short qa, then a long <b>mees</b>.'],
    ['b', '<b>تَنُّورَةٌ</b> skirt. <b>فُسْتَانٌ</b> gaun penuh.|<b>تَنُّورَةٌ</b> is a skirt. <b>فُسْتَانٌ</b> is a whole dress.'],
    ['k', 'Mengapakah “kasut ini” ditulis هٰذَا الْحِذَاءُ dengan ال?|Why is “these shoes” written هٰذَا الْحِذَاءُ with ال?', 'Dengan ال maksudnya “kasut ini”. Tanpa ال maksudnya “ini kasut”.|With ال it means “these shoes”. Without ال it means “this is a shoe”.'],
    ['j', '<b>حِذَاءٌ</b> bertitik pada huruf ذ. <b>خَاتَمٌ</b> cincin bertitik pada huruf خ.|<b>حِذَاءٌ</b> has its dot on ذ. <b>خَاتَمٌ</b>, ring, has a dot on خ.'],
  ] };
  I['alam'] = { v: [
    ['Matahari ialah <b>shams</b> dan bulan ialah <b>qamar</b>.|Sun is <b>shams</b> and moon is <b>qamar</b>.', '☀️ شَمْسٌ ⚖ 🌙 قَمَرٌ'],
    ['Hujan ialah <b>matar</b> dan laut ialah <b>bahr</b>.|Rain is <b>matar</b> and sea is <b>bahr</b>.', '🌧️ مَطَرٌ · 🌊 بَحْرٌ'],
    ['Cuaca panas: <b>harr</b>. Cuaca sejuk: <b>barid</b>.|Hot weather: <b>harr</b>. Cold weather: <b>barid</b>.', '🥵 حَارٌّ ⚖ 🥶 بَارِدٌ'],
  ], c: [
    ['h', 'Jadi pembaca berita cuaca: <b>الْجَوُّ الْيَوْمَ حَارٌّ</b>.|Be a weather reporter: <b>الْجَوُّ الْيَوْمَ حَارٌّ</b>.'],
    ['h', 'Di tepi pantai, tunjuk <b>بَحْرٌ</b>, <b>شَمْسٌ</b> dan <b>غَيْمَةٌ</b>.|At the beach, point to the <b>بَحْرٌ</b>, the <b>شَمْسٌ</b> and a <b>غَيْمَةٌ</b>.'],
    ['p', 'Empat kata nama perempuan tanpa ة: <b>شَمْسٌ، سَمَاءٌ، رِيحٌ، نَارٌ</b>. Hafal sebagai satu kumpulan.|Four feminine nouns without ة: <b>شَمْسٌ، سَمَاءٌ، رِيحٌ، نَارٌ</b>. Learn them as a set.'],
    ['b', '<b>نَهْرٌ</b> sungai yang mengalir. <b>بَحْرٌ</b> laut yang luas.|<b>نَهْرٌ</b> is a flowing river. <b>بَحْرٌ</b> is the wide sea.'],
    ['k', 'Mengapakah matahari perempuan tetapi bulan lelaki?|Why is the sun feminine but the moon masculine?', 'Itu kebiasaan bahasa Arab, bukan sifat matahari atau bulan. Kita menghafalnya.|It is a habit of the language, not a fact about the sun or moon. We learn it by heart.'],
    ['j', '<b>مَطَرٌ</b> ialah hujan. <b>مَطَارٌ</b> dengan bunyi panjang ialah lapangan terbang.|<b>مَطَرٌ</b> is rain. <b>مَطَارٌ</b>, with a long sound, is an airport.'],
  ] };
})();
(function () {
  const I = PELBAGAI.isi;
  I['tempat'] = { v: [
    ['Kereta ialah <b>sayyara</b> dan bas ialah <b>hafila</b>.|Car is <b>sayyara</b> and bus is <b>hafila</b>.', '🚗 سَيَّارَةٌ · 🚌 حَافِلَةٌ'],
    ['Saya pergi ke: <b>adhhabu ila</b>.|I go to: <b>adhhabu ila</b>.', 'أَذْهَبُ إِلَى + الْمَدْرَسَةِ 🏫'],
    ['Dengan bas: <b>bil hafila</b>.|By bus: <b>bil hafila</b>.', '🚌 بِالْحَافِلَةِ'],
  ], c: [
    ['h', 'Beritahu keluarga cara kamu ke sekolah: <b>أَذْهَبُ إِلَى الْمَدْرَسَةِ بِالْحَافِلَةِ</b>.|Tell your family how you go to school: <b>أَذْهَبُ إِلَى الْمَدْرَسَةِ بِالْحَافِلَةِ</b>.'],
    ['h', 'Lukis peta bandar kecil dengan <b>دُكَّانٌ</b>, <b>مَطْعَمٌ</b> dan <b>مَكْتَبَةٌ</b>.|Draw a map of a small town with a <b>دُكَّانٌ</b>, a <b>مَطْعَمٌ</b> and a <b>مَكْتَبَةٌ</b>.'],
    ['p', 'Banyak nama tempat bermula dengan <b>م</b>: مَدْرَسَةٌ, مَطْعَمٌ, مَطَارٌ.|Many place names start with <b>م</b>: مَدْرَسَةٌ, مَطْعَمٌ, مَطَارٌ.'],
    ['b', '<b>مَدِينَةٌ</b> bandar. <b>قَرْيَةٌ</b> kampung.|<b>مَدِينَةٌ</b> is a city. <b>قَرْيَةٌ</b> is a village.'],
    ['k', 'Mengapakah طَائِرٌ dan طَائِرَةٌ hampir sama?|Why are طَائِرٌ and طَائِرَةٌ so alike?', 'Burung dan kapal terbang kedua-duanya terbang, dan perkataannya daripada kata yang sama.|A bird and an aeroplane both fly, and the words come from the same root.'],
    ['j', '<b>مَكْتَبَةٌ</b> perpustakaan. <b>مَكْتَبٌ</b> tanpa ة ialah meja tulis.|<b>مَكْتَبَةٌ</b> is a library. <b>مَكْتَبٌ</b>, without ة, is a desk.'],
  ] };
  I['pekerjaan'] = { v: [
    ['Doktor lelaki <b>tabib</b>, doktor perempuan <b>tabiba</b>.|A male doctor is <b>tabib</b>, a female doctor <b>tabiba</b>.', '👨‍⚕️ طَبِيبٌ ⚖ 👩‍⚕️ طَبِيبَةٌ'],
    ['Tidak perlu perkataan <b>ialah</b>.|You need no word for <b>is</b>.', 'أَبِي + مُهَنْدِسٌ 👷'],
    ['Tukang masak ialah <b>tabbakh</b>.|A cook is <b>tabbakh</b>.', '👨‍🍳 طَبَّاخٌ → 🍲'],
  ], c: [
    ['h', 'Fikirkan cita-cita kamu dan sambung ayat <b>أُرِيدُ أَنْ أَكُونَ …</b>|Think of your dream job and finish <b>أُرِيدُ أَنْ أَكُونَ …</b>'],
    ['h', 'Ucap terima kasih kepada <b>سَائِقٌ</b> bas sekolah.|Say thank you to the school bus <b>سَائِقٌ</b>.'],
    ['p', '<b>طَبَّاخٌ</b> tukang masak bekerja di <b>مَطْبَخٌ</b> dapur. Hurufnya ط ب خ.|A <b>طَبَّاخٌ</b> (cook) works in a <b>مَطْبَخٌ</b> (kitchen). Both have ط ب خ.'],
    ['b', '<b>طَبِيبٌ</b> doktor. <b>مُمَرِّضٌ</b> jururawat. Kedua-duanya di hospital.|<b>طَبِيبٌ</b> is a doctor. <b>مُمَرِّضٌ</b> is a nurse. Both work in a hospital.'],
    ['k', 'Mengapakah satu pekerjaan ada dua perkataan?|Why does each job have two words?', 'Bentuk biasa untuk lelaki, dan tambahan ة untuk perempuan.|The plain form is for a man, and ة is added for a woman.'],
    ['j', 'Semua pekerjaan boleh dilakukan oleh <b>lelaki dan perempuan</b>. Hanya bentuk perkataan yang berubah.|<b>Men and women</b> can do every job. Only the word form changes.'],
  ] };
  I['hari'] = { v: [
    ['Hari ini <b>al-yawma</b>, esok <b>ghadan</b>.|Today is <b>al-yawma</b>, tomorrow is <b>ghadan</b>.', 'أَمْسِ → الْيَوْمَ → غَدًا'],
    ['Nama hari Melayu <b>dipinjam</b> daripada bahasa Arab.|The Malay day names were <b>borrowed</b> from Arabic.', 'الْخَمِيسِ → Khamis'],
    ['Khamis berkait dengan <b>lima</b>.|Thursday is linked to <b>five</b>.', '٥ خَمْسَةٌ → يَوْمُ الْخَمِيسِ'],
  ], c: [
    ['h', 'Baca kalendar dan padankan <b>يَوْمُ الْأَحَدِ</b> dengan Ahad.|Read a calendar and match <b>يَوْمُ الْأَحَدِ</b> with Sunday.'],
    ['h', 'Sebelum pulang, kata <b>أَرَاكَ غَدًا</b> kepada kawan lelaki.|Before going home, say <b>أَرَاكَ غَدًا</b> to a male friend.'],
    ['p', 'Tambah <b>يَوْمُ</b> di depan nama hari, sama seperti perkataan “hari”.|Put <b>يَوْمُ</b> before the day name. It means “day”.'],
    ['b', '<b>شَهْرٌ</b> sebulan. <b>سَنَةٌ</b> setahun, iaitu dua belas bulan.|<b>شَهْرٌ</b> is a month. <b>سَنَةٌ</b> is a year, twelve months.'],
    ['k', 'Mengapakah hari Arab mudah bagi penutur bahasa Melayu?|Why are Arabic days easy for Malay speakers?', 'Ahad, Isnin, Selasa, Rabu, Khamis, Jumaat dan Sabtu semuanya dipinjam daripada bahasa Arab.|Ahad, Isnin, Selasa, Rabu, Khamis, Jumaat and Sabtu all came from Arabic.'],
    ['j', '<b>قَمَرٌ</b> bulan di langit. <b>شَهْرٌ</b> bulan dalam kalendar.|<b>قَمَرٌ</b> is the moon in the sky. <b>شَهْرٌ</b> is a month on the calendar.'],
  ] };
  I['diri'] = { v: [
    ['Saya ialah <b>ana</b>.|I is <b>ana</b>.', '🙋 أَنَا'],
    ['Kamu ada <b>dua bentuk</b>: anta dan anti.|You has <b>two forms</b>: anta and anti.', '👦 أَنْتَ ⚖ 👧 أَنْتِ'],
    ['Nama saya: <b>ismi</b>.|My name is: <b>ismi</b>.', 'اِسْمِي + سَارَةُ 📛'],
  ], c: [
    ['h', 'Perkenalkan diri di hadapan cermin: <b>اِسْمِي …</b> dan <b>أَنَا مِنْ مَالِيزِيَا</b>.|Introduce yourself to a mirror: <b>اِسْمِي …</b> and <b>أَنَا مِنْ مَالِيزِيَا</b>.'],
    ['h', 'Tunjuk kawan dan sebut <b>هُوَ</b> untuk lelaki atau <b>هِيَ</b> untuk perempuan.|Point to a friend and say <b>هُوَ</b> for a boy or <b>هِيَ</b> for a girl.'],
    ['p', '<b>أَنَا، أَنْتَ، أَنْتِ</b> semuanya bermula dengan “an”.|<b>أَنَا، أَنْتَ، أَنْتِ</b> all start with “an”.'],
    ['b', '<b>صَدِيقٌ</b> kawan lelaki. <b>صَدِيقَةٌ</b> kawan perempuan.|<b>صَدِيقٌ</b> is a male friend. <b>صَدِيقَةٌ</b> is a female friend.'],
    ['k', 'Mengapakah bahasa Arab membezakan “dia” lelaki dan perempuan?|Why does Arabic have two words where Malay has one, “dia”?', 'Bahasa Arab menanda jantina, sama seperti “he” dan “she” dalam bahasa Inggeris.|Arabic marks gender, just like “he” and “she” in English.'],
    ['j', '<b>نَحْنُ</b> bermaksud kami dan juga kita. Bahasa Arab tidak membezakannya.|<b>نَحْنُ</b> means we. It covers both “kami” and “kita” in Malay.'],
  ] };
  I['initu'] = { v: [
    ['Dekat: <b>hadha</b> dan <b>hadhihi</b>.|Near: <b>hadha</b> and <b>hadhihi</b>.', '👇 هٰذَا ⚖ 👇 هٰذِهِ'],
    ['Jauh: <b>dhalika</b> dan <b>tilka</b>.|Far: <b>dhalika</b> and <b>tilka</b>.', '👉 ذٰلِكَ ⚖ 👉 تِلْكَ'],
    ['Tanya: <b>ma hadha?</b>|Ask: <b>ma hadha?</b>', 'مَا هٰذَا؟ → هٰذَا قَلَمٌ 🖊️'],
  ], c: [
    ['h', 'Main “apa dalam beg?” Tarik satu benda dan tanya <b>مَا هٰذَا؟</b>|Play “what’s in the bag?” Pull out one thing and ask <b>مَا هٰذَا؟</b>'],
    ['h', 'Dari tingkap, tunjuk pokok yang jauh: <b>تِلْكَ شَجَرَةٌ</b>.|From the window, point to a far tree: <b>تِلْكَ شَجَرَةٌ</b>.'],
    ['p', 'Nampak <b>ة</b> di hujung? Cuba <b>هٰذِهِ</b> dahulu.|See a <b>ة</b> at the end? Try <b>هٰذِهِ</b> first.'],
    ['b', '<b>مَا</b> bertanya tentang benda. <b>مَنْ</b> bertanya tentang orang.|<b>مَا</b> asks about things. <b>مَنْ</b> asks about people.'],
    ['k', 'Apakah tugas هَلْ di awal ayat?|What does هَلْ do at the start of a sentence?', 'Ia menukar ayat menjadi soalan yang dijawab dengan ya atau tidak.|It turns the sentence into a yes or no question.'],
    ['j', 'Untuk berkata “bukan”, guna <b>لَيْسَ</b>, contohnya <b>هٰذَا لَيْسَ كِتَابِي</b>.|To say “is not”, use <b>لَيْسَ</b>, as in <b>هٰذَا لَيْسَ كِتَابِي</b>.'],
  ] };
  I['sifat'] = { v: [
    ['Besar <b>kabir</b>, kecil <b>saghir</b>.|Big is <b>kabir</b>, small is <b>saghir</b>.', '🐘 كَبِيرٌ ⚖ 🐜 صَغِيرٌ'],
    ['Kata sifat <b>mengikut jantina</b> kata nama.|The adjective <b>matches the gender</b>.', '🏠 كَبِيرٌ ⚖ 🚗 كَبِيرَةٌ'],
    ['Gembira <b>sa‘id</b>, sedih <b>hazin</b>.|Happy is <b>sa‘id</b>, sad is <b>hazin</b>.', '😄 سَعِيدٌ ⚖ 😢 حَزِينٌ'],
  ], c: [
    ['h', 'Beritahu perasaan kamu hari ini: <b>أَنَا سَعِيدٌ</b> jika lelaki, <b>أَنَا سَعِيدَةٌ</b> jika perempuan.|Say how you feel today: <b>أَنَا سَعِيدٌ</b> for a boy, <b>أَنَا سَعِيدَةٌ</b> for a girl.'],
    ['h', 'Selepas mengemas bilik, kata <b>غُرْفَتِي نَظِيفَةٌ</b>, bilik saya bersih.|After tidying up, say <b>غُرْفَتِي نَظِيفَةٌ</b>, my room is clean.'],
    ['p', 'Belajar secara berlawanan: <b>سَرِيعٌ</b> laju, <b>بَطِيءٌ</b> perlahan.|Learn in opposites: <b>سَرِيعٌ</b> fast, <b>بَطِيءٌ</b> slow.'],
    ['b', '<b>الْبَيْتُ كَبِيرٌ</b> rumah itu besar. <b>بَيْتٌ كَبِيرٌ</b> sebuah rumah besar.|<b>الْبَيْتُ كَبِيرٌ</b> is “the house is big”. <b>بَيْتٌ كَبِيرٌ</b> is “a big house”.'],
    ['k', 'Mengapakah السَّيَّارَةُ جَدِيدَةٌ mempunyai dua ة?|Why does السَّيَّارَةُ جَدِيدَةٌ have ة twice?', 'Kereta ialah kata nama perempuan, jadi kata sifatnya turut mengambil ة.|Car is feminine, so its adjective takes ة too.'],
    ['j', '<b>سَهْلٌ</b> mudah dan <b>صَعْبٌ</b> susah. Belajar bahasa Arab bermula dengan سَهْلٌ!|<b>سَهْلٌ</b> is easy and <b>صَعْبٌ</b> is difficult. Start with what is سَهْلٌ!'],
  ] };
  I['ada'] = { v: [
    ['Saya ada: <b>indi</b>.|I have: <b>indi</b>.', 'عِنْدِي + قَلَمٌ 🖊️'],
    ['Tukar <b>hujungnya</b> untuk orang lain.|Change the <b>ending</b> for other people.', 'عِنْدَهُ 👦 ⚖ عِنْدَهَا 👧'],
    ['Saya tiada: <b>laysa indi</b>.|I do not have: <b>laysa indi</b>.', 'لَيْسَ عِنْدِي 🙅'],
  ], c: [
    ['h', 'Terlupa pen? Tanya kawan lelaki <b>هَلْ عِنْدَكَ قَلَمٌ؟</b>|Forgot your pen? Ask a male friend <b>هَلْ عِنْدَكَ قَلَمٌ؟</b>'],
    ['h', 'Main kad “ada atau tiada”: jawab dengan <b>نَعَمْ، عِنْدِي</b> atau <b>لَا، لَيْسَ عِنْدِي</b>.|Play a have or have not card game: answer <b>نَعَمْ، عِنْدِي</b> or <b>لَا، لَيْسَ عِنْدِي</b>.'],
    ['p', '<b>عِنْدِي</b> berakhir dengan bunyi ī, sama seperti <b>أُمِّي</b> dan <b>كِتَابِي</b>: semuanya tentang saya.|<b>عِنْدِي</b> ends in ī like <b>أُمِّي</b> and <b>كِتَابِي</b>: all are about me.'],
    ['b', '<b>عِنْدَكَ</b> kamu ada, kepada lelaki. <b>عِنْدَكِ</b> kepada perempuan.|<b>عِنْدَكَ</b> is you have, to a boy. <b>عِنْدَكِ</b> is to a girl.'],
    ['k', 'Mengapakah satu corak hujung ini sangat berguna?|Why is this pattern of endings so useful?', 'Hujung yang sama muncul pada nama, ucapan salam dan banyak perkataan lain.|The same endings appear on nouns, in greetings and on many other words.'],
    ['j', 'Guna <b>عِنْدَهُ</b> untuk dia lelaki. <b>عِنْدَهَا</b> untuk dia perempuan.|Use <b>عِنْدَهُ</b> for he has. Use <b>عِنْدَهَا</b> for she has.'],
  ] };
  I['suka'] = { v: [
    ['Saya suka: <b>uhibbu</b>.|I like: <b>uhibbu</b>.', 'أُحِبُّ + الْعَصِيرَ 🧃'],
    ['Tidak suka: <b>la uhibbu</b>.|I do not like: <b>la uhibbu</b>.', 'لَا + أُحِبُّ 🙅'],
    ['Suka bermain: <b>uhibbu an al‘aba</b>.|I like to play: <b>uhibbu an al‘aba</b>.', 'أُحِبُّ + أَنْ + أَلْعَبَ ⚽'],
  ], c: [
    ['h', 'Tanya kawan lelaki <b>مَاذَا تُحِبُّ؟</b> dan catat jawapannya.|Ask a male friend <b>مَاذَا تُحِبُّ؟</b> and write down the answer.'],
    ['h', 'Buat poster “Kesukaan Saya” dengan tiga ayat yang bermula dengan <b>أُحِبُّ</b>.|Make a “Things I like” poster with three sentences that start with <b>أُحِبُّ</b>.'],
    ['p', 'Kecil tetapi berkuasa: <b>لَا</b> di hadapan menukar suka menjadi tidak suka.|Small but strong: <b>لَا</b> in front turns like into do not like.'],
    ['b', '<b>أُحِبُّ</b> saya suka. <b>أُرِيدُ</b> saya mahu sekarang.|<b>أُحِبُّ</b> is I like. <b>أُرِيدُ</b> is I want.'],
    ['k', 'Mengapakah أَلْعَبُ menjadi أَلْعَبَ selepas أَنْ?|Why does أَلْعَبُ become أَلْعَبَ after أَنْ?', 'Perkataan أَنْ menukar bunyi hujung kata kerja kepada “a”.|The word أَنْ changes the verb’s last sound to “a”.'],
    ['j', '<b>لَا</b> juga bermaksud “tidak” sebagai jawapan. Di hadapan kata kerja, ia menafikan perbuatan.|<b>لَا</b> alone means “no”. Before a verb it means “not”.'],
  ] };
  I['mana'] = { v: [
    ['Di mana: <b>ayna?</b>|Where: <b>ayna?</b>', '❓ أَيْنَ الْقِطَّةُ؟ 🐱'],
    ['Di atas <b>ala</b>, di bawah <b>tahta</b>.|On is <b>ala</b>, under is <b>tahta</b>.', '⬆️ عَلَى ⚖ ⬇️ تَحْتَ'],
    ['Di sini <b>huna</b>, di sana <b>hunaka</b>.|Here is <b>huna</b>, there is <b>hunaka</b>.', '📍 هُنَا ⚖ 👉 هُنَاكَ'],
  ], c: [
    ['h', 'Sorok anak patung kucing. Kawan bertanya <b>أَيْنَ الْقِطَّةُ؟</b> dan kamu memberi petunjuk.|Hide a toy cat. A friend asks <b>أَيْنَ الْقِطَّةُ؟</b> and you give clues.'],
    ['h', 'Letak pen di lima tempat dan sebut setiap satu, contohnya <b>الْقَلَمُ فِي الْحَقِيبَةِ</b>.|Put a pen in five places and say each one, such as <b>الْقَلَمُ فِي الْحَقِيبَةِ</b>.'],
    ['p', 'Gerakkan tangan: hadapan <b>أَمَامَ</b>, belakang <b>وَرَاءَ</b>, sebelah <b>بِجَانِبِ</b>.|Move your hands: front <b>أَمَامَ</b>, behind <b>وَرَاءَ</b>, beside <b>بِجَانِبِ</b>.'],
    ['b', '<b>فِي</b> di dalam. <b>عَلَى</b> di atas permukaan.|<b>فِي</b> is in. <b>عَلَى</b> is on top of.'],
    ['k', 'Apakah yang berubah pada kata nama selepas kata tempat?|What changes on the noun after a place word?', 'Bunyi hujungnya menjadi “i”, contohnya تَحْتَ الطَّاوِلَةِ.|Its last sound becomes “i”, as in تَحْتَ الطَّاوِلَةِ.'],
    ['j', '<b>هُنَاكَ</b> lebih panjang kerana tempatnya lebih jauh. Jangan tertukar dengan <b>هُنَا</b>.|<b>هُنَاكَ</b> is longer because it is farther away. Do not mix it up with <b>هُنَا</b>.'],
  ] };
  I['harian'] = { v: [
    ['Saya membaca <b>aqra’u</b>, saya menulis <b>aktubu</b>.|I read is <b>aqra’u</b>, I write is <b>aktubu</b>.', '📖 أَقْرَأُ · ✍️ أَكْتُبُ'],
    ['Lihat <b>huruf pertama</b> untuk tahu siapa.|Look at the <b>first letter</b> to see who.', 'أَكْتُبُ 🙋 · يَكْتُبُ 👦 · تَكْتُبُ 👧'],
    ['Pagi bangun, malam <b>tidur</b>.|Wake in the morning, <b>sleep</b> at night.', '🌅 أَسْتَيْقِظُ → 😴 أَنَامُ'],
  ], c: [
    ['h', 'Tulis jadual hari kamu dengan empat kata kerja: <b>أَسْتَيْقِظُ، آكُلُ، أَدْرُسُ، أَنَامُ</b>.|Write your day with four verbs: <b>أَسْتَيْقِظُ، آكُلُ، أَدْرُسُ، أَنَامُ</b>.'],
    ['h', 'Tolong ibu di dapur, kemudian kata <b>أُسَاعِدُ أُمِّي</b>.|Help your mother in the kitchen, then say <b>أُسَاعِدُ أُمِّي</b>.'],
    ['p', 'Semua kata kerja “saya” bermula dengan <b>hamzah</b>, seperti kamu menunjuk diri sendiri.|All “I” verbs start with <b>hamza</b>, as if you point to yourself.'],
    ['b', '<b>يَكْتُبُ</b> dia lelaki menulis. <b>تَكْتُبُ</b> dia perempuan menulis.|<b>يَكْتُبُ</b> is he writes. <b>تَكْتُبُ</b> is she writes.'],
    ['k', 'Mengapakah perkataan أَنَا boleh ditinggalkan dalam ayat أَقْرَأُ كِتَابًا?|Why can we leave out أَنَا in أَقْرَأُ كِتَابًا?', 'Huruf pertama kata kerja sudah memberitahu bahawa pelakunya ialah saya.|The first letter of the verb already says that the doer is I.'],
    ['j', '<b>أَدْرُسُ</b> saya belajar. <b>أَكْتُبُ</b> saya menulis. Kedua-duanya dibuat di sekolah, tetapi berbeza.|<b>أَدْرُسُ</b> is I study. <b>أَكْتُبُ</b> is I write. You do both at school, but they differ.'],
  ] };
  I['kawan'] = { v: [
    ['Mulakan dengan <b>salam</b> dan senyuman.|Start with a <b>greeting</b> and a smile.', '👋 مَرْحَبًا → 😊'],
    ['Tanya nama kawan perempuan: <b>masmuki?</b>|Ask a girl’s name: <b>masmuki?</b>', 'مَا اسْمُكِ؟ 👧'],
    ['Tanya nama kawan lelaki: <b>masmuka?</b>|Ask a boy’s name: <b>masmuka?</b>', 'مَا اسْمُكَ؟ 👦'],
  ], c: [
    ['h', 'Lakonkan perbualan dua kali: sekali sebagai <b>Adam</b>, sekali sebagai <b>Sarah</b>.|Act the chat twice: once as <b>Adam</b> and once as <b>Sarah</b>.'],
    ['h', 'Hantar rakaman suara <b>اِسْمِي …</b> kepada ahli keluarga.|Send a voice recording of <b>اِسْمِي …</b> to someone in your family.'],
    ['p', 'Sebelum bertanya, fikir: dengan <b>siapa</b> saya bercakap? Kemudian pilih “ka” atau “ki”.|Before you ask, think: <b>who</b> am I talking to? Then choose “ka” or “ki”.'],
    ['b', 'Bertanya: <b>مَا اسْمُكَ؟</b> Menjawab: <b>اِسْمِي آدَمُ</b>.|Asking: <b>مَا اسْمُكَ؟</b> Answering: <b>اِسْمِي آدَمُ</b>.'],
    ['k', 'Mengapakah Adam dan Sarah menggunakan bentuk “kamu” yang berbeza?|Why do Adam and Sarah use different forms of “you”?', 'Adam bercakap dengan perempuan, manakala Sarah bercakap dengan lelaki.|Adam is speaking to a girl, while Sarah is speaking to a boy.'],
    ['j', 'Pilih bentuk mengikut orang yang <b>mendengar</b>, bukan orang yang bercakap.|Choose the form by who is <b>listening</b>, not who is speaking.'],
  ] };
  I['kelasku'] = { v: [
    ['Panggil seseorang dengan <b>ya</b>.|Call someone with <b>ya</b>.', 'يَا + آدَمُ 🙋'],
    ['Minta pen dengan <b>sopan</b>.|Ask for a pen <b>politely</b>.', 'هَلْ عِنْدَكَ قَلَمٌ؟ 🖊️'],
    ['Silakan: <b>tafaddal</b>.|Here you are: <b>tafaddal</b>.', '🤲 تَفَضَّلْ → شُكْرًا 🙏'],
  ], c: [
    ['h', 'Apabila memberi buku kepada kawan lelaki, kata <b>تَفَضَّلْ</b>.|When you hand a boy a book, say <b>تَفَضَّلْ</b>.'],
    ['h', 'Panggil adik atau kawan dengan <b>يَا</b> sebelum namanya sepanjang petang ini.|Call a sibling or friend with <b>يَا</b> before their name all afternoon.'],
    ['p', 'Perkataan Melayu <b>wahai</b> membantu kamu mengingat tugas <b>يَا</b>.|<b>يَا</b> works like calling “Hey, Adam!”, but politely.'],
    ['b', '<b>تَفَضَّلْ</b> kepada lelaki. <b>تَفَضَّلِي</b> kepada perempuan.|<b>تَفَضَّلْ</b> is to a boy. <b>تَفَضَّلِي</b> is to a girl.'],
    ['k', 'Mengapakah perbualan pendek di kelas baik untuk latihan?|Why are short classroom chats good practice?', 'Bendanya ada di depan mata, jadi maksud perkataan terus jelas.|The things are right in front of you, so the meaning is clear at once.'],
    ['j', '<b>يَا</b> hanya untuk <b>memanggil</b>. Jangan guna ketika bercerita tentang seseorang.|<b>يَا</b> is only for <b>calling</b> someone, not for talking about them.'],
  ] };
  I['restoran'] = { v: [
    ['Di restoran, kata <b>uridu</b> dan nama makanan.|At a restaurant, say <b>uridu</b> and the food.', '🍴 أُرِيدُ + عَصِيرًا 🧃'],
    ['Kepada lelaki: <b>turidu</b>. Kepada perempuan: <b>turidina</b>.|To a boy: <b>turidu</b>. To a girl: <b>turidina</b>.', '👦 تُرِيدُ ⚖ 👧 تُرِيدِينَ'],
    ['Akhiri dengan <b>shukran</b>.|Finish with <b>shukran</b>.', '😋 → شُكْرًا 🙏'],
  ], c: [
    ['h', 'Tulis menu kecil dengan empat makanan Arab, kemudian <b>ambil pesanan</b> keluarga kamu.|Write a small menu with four Arabic food words, then <b>take orders</b> from your family.'],
    ['h', 'Pesan minuman sejuk: <b>أُرِيدُ عَصِيرًا بَارِدًا</b>.|Order a cold drink: <b>أُرِيدُ عَصِيرًا بَارِدًا</b>.'],
    ['p', 'Dengar hujung <b>“īna”</b>. Itu tanda bercakap dengan perempuan.|Listen for the ending <b>“īna”</b>. It shows you are speaking to a girl.'],
    ['b', '<b>تَشْرَبُ</b> kamu minum, kepada lelaki. <b>تَشْرَبِينَ</b> kepada perempuan.|<b>تَشْرَبُ</b> is you drink, to a boy. <b>تَشْرَبِينَ</b> is to a girl.'],
    ['k', 'Mengapakah pelayan perlu melihat siapa yang memesan?|Why does the waiter need to see who is ordering?', 'Bentuk kata kerja untuk “kamu” berubah antara lelaki dan perempuan.|The verb form for “you” changes between a boy and a girl.'],
    ['j', 'Pelanggan guna <b>أُرِيدُ</b>. Pelayan guna <b>تُرِيدُ</b>. Jangan tertukar watak!|The customer uses <b>أُرِيدُ</b>. The waiter uses <b>تُرِيدُ</b>. Do not swap roles!'],
  ] };
  I['kedai'] = { v: [
    ['Tanya harga dengan <b>bikam?</b>|Ask the price with <b>bikam?</b>', '🏷️ بِكَمْ؟'],
    ['Dengar <b>nombor</b> dalam jawapan.|Listen for the <b>number</b> in the answer.', '💵 ٣ · ٥ · ١٠'],
    ['Beritahu apa yang kamu <b>mahu</b>.|Say what you <b>want</b>.', 'أُرِيدُ + تُفَّاحَةً 🍎'],
  ], c: [
    ['h', 'Buka kedai olok-olok. Tulis harga dengan <b>angka Arab</b> dan jual tiga barang.|Open a pretend shop. Write prices in <b>Arabic digits</b> and sell three things.'],
    ['h', 'Tunjuk barang di rumah dan tanya <b>بِكَمْ</b>. Adik kamu mereka harganya!|Point to things at home and ask <b>بِكَمْ</b>. Let someone make up the price!'],
    ['p', '<b>بِكَمْ</b> mengandungi <b>كَمْ</b>, iaitu “berapa”.|<b>بِكَمْ</b> has <b>كَمْ</b> inside it, “how many”.'],
    ['b', '<b>بِكَمْ</b> bertanya harga. <b>أَيْنَ</b> bertanya tempat.|<b>بِكَمْ</b> asks the price. <b>أَيْنَ</b> asks the place.'],
    ['k', 'Mengapakah nombor satu hingga sepuluh perlu lancar sebelum ke kedai?|Why should we know one to ten well before shopping?', 'Penjual akan menyebut harga dengan pantas, jadi telinga kita perlu bersedia.|The seller says the price quickly, so our ears must be ready.'],
    ['j', '<b>دُكَّانٌ</b> ialah kedai yang menjual barang. <b>مَطْعَمٌ</b> pula tempat makan.|<b>دُكَّانٌ</b> is a shop that sells things. <b>مَطْعَمٌ</b> is a place to eat.'],
  ] };
  I['jumpadoktor'] = { v: [
    ['Beritahu bahagian yang <b>sakit</b>.|Say which part <b>hurts</b>.', '🤕 بَطْنِي يُؤْلِمُنِي'],
    ['Tukar <b>anggota badan</b> sahaja.|Change only the <b>body part</b>.', '🙆 رَأْسٌ · 🦷 سِنٌّ · 👂 أُذُنٌ'],
    ['Doktor ialah <b>tabib</b> atau <b>tabiba</b>.|The doctor is <b>tabib</b> or <b>tabiba</b>.', '👨‍⚕️ طَبِيبٌ ⚖ 👩‍⚕️ طَبِيبَةٌ'],
  ], c: [
    ['h', 'Rawat anak patung yang sakit. Tanya, dengar, kemudian <b>tampal plaster</b>.|Treat a sick teddy. Ask, listen, then <b>put on a plaster</b>.'],
    ['h', 'Jika kamu benar-benar sakit, beritahu <b>orang dewasa</b> segera dalam apa-apa bahasa.|If you really feel ill, tell an <b>adult</b> at once, in any language.'],
    ['p', 'Ulang kaji topik <b>anggota badan</b> dahulu. Perkataannya digunakan semula di sini.|Review the <b>body</b> topic first. You use the same words here.'],
    ['b', '<b>بَطْنِي</b> perut saya. <b>يَدِي</b> tangan saya. Kedua-duanya berakhir dengan bunyi ī.|<b>بَطْنِي</b> is my stomach. <b>يَدِي</b> is my hand. Both end in ī.'],
    ['k', 'Mengapakah perlu menambah bunyi ī pada anggota badan?|Why add the ī sound to the body part?', 'Bunyi itu bermaksud “saya punya”, jadi doktor tahu perut siapa yang sakit.|It means “my”, so the doctor knows whose stomach hurts.'],
    ['j', '<b>طَبِيبٌ</b> doktor dan <b>طَبَّاخٌ</b> tukang masak bermula dengan bunyi yang hampir sama.|<b>طَبِيبٌ</b>, doctor, and <b>طَبَّاخٌ</b>, cook, start with almost the same sound.'],
  ] };
  I['rumahku'] = { v: [
    ['Sambut tetamu: <b>ahlan wa sahlan</b>.|Welcome a guest: <b>ahlan wa sahlan</b>.', '🏡 أَهْلًا وَسَهْلًا'],
    ['Jemput tetamu perempuan: <b>tafaddali</b>.|Invite a girl in: <b>tafaddali</b>.', '🚪 تَفَضَّلِي 👧'],
    ['Puji rumah kawan kamu dengan <b>jamil</b>.|Praise your friend’s home with <b>jamil</b>.', '🏠 بَيْتُكِ + جَمِيلٌ ✨'],
  ], c: [
    ['h', 'Apabila kawan datang, tunjukkan rumah: <b>هٰذِهِ غُرْفَتِي</b>, ini bilik saya.|When a friend visits, show them around: <b>هٰذِهِ غُرْفَتِي</b>, this is my room.'],
    ['h', 'Hidangkan minuman dan tanya sama ada tetamu mahu <b>شَايٌ</b> atau <b>عَصِيرٌ</b>.|Offer a drink and ask if your guest wants <b>شَايٌ</b> or <b>عَصِيرٌ</b>.'],
    ['p', 'Tiga langkah tetamu: <b>salam</b>, <b>puji</b>, <b>terima kasih</b>.|Three steps for a guest: <b>greet</b>, <b>praise</b>, <b>thank</b>.'],
    ['b', '<b>بَيْتِي</b> rumah saya. <b>بَيْتُكِ</b> rumah kamu, kepada perempuan.|<b>بَيْتِي</b> is my house. <b>بَيْتُكِ</b> is your house, to a girl.'],
    ['k', 'Mengapakah semua “kamu” dalam perbualan ini berbentuk perempuan?|Why is every “you” in this chat feminine?', 'Kerana kedua-dua orang yang berbual ialah perempuan.|Because both speakers are girls.'],
    ['j', 'Minta tolong kepada perempuan: <b>مِنْ فَضْلِكِ</b>. Kepada lelaki: <b>مِنْ فَضْلِكَ</b>.|Please, to a girl, is <b>مِنْ فَضْلِكِ</b>. To a boy it is <b>مِنْ فَضْلِكَ</b>.'],
  ] };
})();
