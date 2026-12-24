/* JermanMagik (BM|English). Perkataan Jerman diambil daripada senarai kata app. Perlu semakan guru bahasa Jerman. */
(function () {
  const I = PELBAGAI.isi;
  I['abc'] = { v: [
    ['Abjad Jerman ada <b>empat huruf istimewa</b>.|German has <b>four special letters</b>.', 'ä · ö · ü · ß'],
    ['Setiap kata nama bermula dengan <b>huruf besar</b>.|Every noun starts with a <b>capital letter</b>.', '🍎 Apfel · 🐟 Fisch · 🐱 Katze'],
    ['Belajar perkataan bersama <b>artikelnya</b>.|Learn each word with its <b>article</b>.', 'der Ball ⚽ · die Sonne ☀️ · das Haus 🏠'],
  ], c: [
    ['h', 'Eja nama kamu dalam abjad Jerman. Kemudian cari satu perkataan Jerman yang bermula dengan <b>huruf pertama</b> nama kamu.|Spell your name in the German alphabet. Then find a German word that starts with your <b>first letter</b>.'],
    ['h', 'Label tiga benda di rumah: <b>der Tisch</b>, <b>die Lampe</b>, <b>die Uhr</b>.|Label three things at home: <b>der Tisch</b>, <b>die Lampe</b>, <b>die Uhr</b>.'],
    ['p', 'Banyak perkataan sudah kamu kenal: <b>Computer</b>, <b>Pizza</b>, <b>Elefant</b>, <b>Orange</b>.|You already know many words: <b>Computer</b>, <b>Pizza</b>, <b>Elefant</b>, <b>Orange</b>.'],
    ['b', '<b>W</b> Jerman berbunyi seperti v, contohnya <b>Wasser</b>. <b>V</b> dalam <b>Vogel</b> berbunyi f.|German <b>W</b> sounds like v, as in <b>Wasser</b>. <b>V</b> in <b>Vogel</b> sounds like f.'],
    ['k', 'Mengapakah huruf besar membantu kita membaca bahasa Jerman?|Why do capital letters help us read German?', 'Kita boleh nampak kata nama dengan cepat, walaupun di tengah ayat.|We can spot the nouns quickly, even in the middle of a sentence.'],
    ['j', '<b>Z</b> berbunyi “ts”, seperti <b>Zug</b> (tsuk), bukan z yang lembut.|<b>Z</b> sounds like “ts”, as in <b>Zug</b> (tsook), not a soft z.'],
  ] };
  I['umlaut'] = { v: [
    ['Untuk <b>ü</b>, sebut i dan muncungkan bibir.|For <b>ü</b>, say ee and push out your lips.', 'ü → 🚪 Tür · 🟢 grün'],
    ['Untuk <b>ö</b>, sebut e dan bulatkan bibir.|For <b>ö</b>, say ay and round your lips.', 'ö → 🦁 Löwe · 🤴 König'],
    ['Huruf ini ialah <b>s yang tajam</b>, bukan B.|This letter is a <b>sharp s</b>, not a B.', 'ß → 🦶 Fuß'],
  ], c: [
    ['h', 'Lihat bibir kamu di cermin semasa menyebut <b>fünf</b>. Bentuknya seperti mahu bersiul.|Watch your lips in a mirror as you say <b>fünf</b>. They look ready to whistle.'],
    ['h', 'Tulis e-mel tanpa papan kekunci Jerman? <b>Löwe</b> boleh ditulis Loewe.|No German keyboard? You can write <b>Löwe</b> as Loewe.'],
    ['p', 'Dua titik dipanggil <b>Umlaut</b>. Bayangkan dua mata kecil yang mengawal bunyi huruf.|The two dots are called an <b>umlaut</b>. Imagine two little eyes watching the sound.'],
    ['b', '<b>schon</b> bermaksud sudah. <b>schön</b> bermaksud cantik.|<b>schon</b> means already. <b>schön</b> means beautiful.'],
    ['k', 'Mengapakah kita tidak boleh membuang titik pada ä, ö dan ü?|Why can’t we drop the dots on ä, ö and ü?', 'Huruf dan bunyinya menjadi lain, dan maksud perkataan boleh berubah.|The letter and the sound become different, and the meaning can change.'],
    ['j', 'Jangan tulis <b>B</b> untuk ß. Jika tiada kekuncinya, tulis <b>ss</b>.|Do not write <b>B</b> for ß. If you have no key for it, write <b>ss</b>.'],
  ] };
  I['bunyi'] = { v: [
    ['Huruf <b>ei</b> berbunyi ai.|The letters <b>ei</b> sound like eye.', 'ei → 🍦 Eis · 3 drei'],
    ['Huruf <b>ie</b> berbunyi i panjang.|The letters <b>ie</b> sound like ee.', 'ie → 🐝 Biene · 4 vier'],
    ['Huruf <b>eu</b> berbunyi oi.|The letters <b>eu</b> sound like oy.', 'eu → 🦉 Eule · 9 neun'],
  ], c: [
    ['h', 'Cari <b>sch</b> dalam tiga perkataan: Schule, Schiff dan schön. Bunyinya sy.|Find <b>sch</b> in three words: Schule, Schiff and schön. It sounds like sh.'],
    ['h', 'Kira aiskrim kegemaran kamu dalam bahasa Jerman: eins, zwei, <b>drei Eis</b>!|Count your favourite treat in German: eins, zwei, <b>drei Eis</b>!'],
    ['p', 'Lihat <b>huruf kedua</b>: ei dibaca seperti huruf I dalam bahasa Inggeris, ie dibaca seperti huruf E dalam bahasa Inggeris.|Look at the <b>second letter</b> and say its English name: ei is “I”, ie is “E”.'],
    ['b', '<b>Buch</b>: ch berbunyi kasar di tekak. <b>Milch</b>: ch berbunyi lembut di hadapan mulut.|<b>Buch</b>: ch is rough in the throat. <b>Milch</b>: ch is soft at the front of the mouth.'],
    ['k', 'Mengapakah Stern disebut “syt-” di awal?|Why does Stern start with a “sht” sound?', 'Dalam bahasa Jerman, st dan sp di awal perkataan berbunyi syt dan syp.|In German, st and sp at the start of a word sound like sht and shp.'],
    ['j', '<b>zwei</b> dan <b>drei</b> guna ei. <b>vier</b> dan <b>sieben</b> guna ie.|<b>zwei</b> and <b>drei</b> have ei. <b>vier</b> and <b>sieben</b> have ie.'],
  ] };
  I['salam'] = { v: [
    ['Pagi: <b>Guten Morgen</b>.|Morning: <b>Guten Morgen</b>.', '🌅 Guten Morgen'],
    ['Terima kasih <b>danke</b>, sama-sama <b>bitte</b>.|Thank you is <b>danke</b>, you’re welcome is <b>bitte</b>.', '🎁 danke → bitte 😊'],
    ['Kepada kawan, kata <b>Tschüss</b>.|To a friend, say <b>Tschüss</b>.', '👋 Tschüss'],
  ], c: [
    ['h', 'Sebelum tidur malam ini, ucap <b>Gute Nacht</b> kepada keluarga.|Before bed tonight, say <b>Gute Nacht</b> to your family.'],
    ['h', 'Terlanggar seseorang? Kata <b>Entschuldigung</b> (ent-syul-di-gung).|Bumped into someone? Say <b>Entschuldigung</b> (ent-shool-di-goong).'],
    ['p', 'Pecahkan perkataan panjang kepada <b>suku kata</b> dan tepuk setiap satu.|Break long words into <b>syllables</b> and clap each one.'],
    ['b', '<b>Guten Abend</b> apabila berjumpa pada waktu malam. <b>Gute Nacht</b> apabila mahu tidur.|<b>Guten Abend</b> is when you meet in the evening. <b>Gute Nacht</b> is when you go to bed.'],
    ['k', 'Mengapakah ada dir dan Ihnen dalam soalan “apa khabar”?|Why are there dir and Ihnen in “how are you”?', 'dir untuk kawan. Ihnen untuk orang dewasa yang belum kita kenali.|dir is for friends. Ihnen is for adults we do not know well.'],
    ['j', '<b>bitte</b> boleh bermaksud tolong atau sama-sama. Dengar situasinya.|<b>bitte</b> can mean please or you’re welcome. Listen to the situation.'],
  ] };
  I['nombor'] = { v: [
    ['Satu, dua, tiga: <b>eins, zwei, drei</b>.|One, two, three: <b>eins, zwei, drei</b>.', '1 eins · 2 zwei · 3 drei'],
    ['Tiga belas ialah <b>dreizehn</b>.|Thirteen is <b>dreizehn</b>.', 'drei + zehn → dreizehn'],
    ['Hafal <b>elf</b> dan <b>zwölf</b>.|Learn <b>elf</b> and <b>zwölf</b> by heart.', '11 elf · 12 zwölf'],
  ], c: [
    ['h', 'Kira undur seperti roket: <b>drei, zwei, eins, null</b>!|Count down like a rocket: <b>drei, zwei, eins, null</b>!'],
    ['h', 'Beritahu umur kamu: <b>Ich bin acht Jahre alt</b>. Tukar nombornya.|Say your age: <b>Ich bin acht Jahre alt</b>. Change the number.'],
    ['p', 'Belasan disebut dari <b>belakang</b>: empat dahulu, kemudian sepuluh, vierzehn.|Teens work like English: <b>vier</b> plus <b>zehn</b> is fourteen.'],
    ['b', '<b>zehn</b> sepuluh. <b>zwanzig</b> dua puluh.|<b>zehn</b> is ten. <b>zwanzig</b> is twenty.'],
    ['k', 'Mengapakah sechzehn dan siebzehn perlu berhati-hati?|Why must we be careful with sechzehn and siebzehn?', 'sechs kehilangan s dan sieben kehilangan en sebelum zehn.|sechs loses its s and sieben loses its en before zehn.'],
    ['j', '<b>zwei</b> bermula dengan bunyi “ts”, jadi sebut “tsvai”.|<b>zwei</b> starts with a “ts” sound, so say “tsvai”.'],
  ] };
  I['artikel'] = { v: [
    ['Tiga perkataan untuk <b>the</b>: der, die, das.|Three words for <b>the</b>: der, die, das.', '🔵 der · 🔴 die · 🟢 das'],
    ['Lebih daripada satu? Sentiasa <b>die</b>.|More than one? Always <b>die</b>.', 'der Hund 🐶 → die Hunde 🐶🐶'],
    ['Sebuah: <b>ein</b> atau <b>eine</b>.|For a or an: <b>ein</b> or <b>eine</b>.', 'ein Ball ⚽ ⚖ eine Blume 🌼'],
  ], c: [
    ['h', 'Guna pen <b>biru, merah dan hijau</b> untuk der, die, das dalam buku nota kamu.|Use <b>blue, red and green</b> pens for der, die, das in your notebook.'],
    ['h', 'Main tiga penjuru bilik: der, die, das. Dengar perkataan dan <b>lari ke penjuru</b> yang betul.|Name three corners der, die, das. Hear a word and <b>run to the right corner</b>.'],
    ['p', 'Hafal <b>die Katze</b> sebagai satu perkataan, bukan Katze sahaja.|Learn <b>die Katze</b> as one word, not just Katze.'],
    ['b', '<b>der Mann</b> lelaki dewasa, <b>die Frau</b> perempuan dewasa, <b>das Kind</b> kanak-kanak.|<b>der Mann</b> is the man, <b>die Frau</b> the woman, <b>das Kind</b> the child.'],
    ['k', 'Mengapakah budak perempuan ialah das Mädchen, bukan die?|Why is the girl das Mädchen and not die?', 'Setiap perkataan yang berakhir dengan -chen menggunakan das.|Every word that ends in -chen takes das.'],
    ['j', 'Artikel mengikut <b>perkataan</b>, bukan rupa benda. Basikal ialah das, bola ialah der.|The article follows the <b>word</b>, not the look of the thing. A bicycle is das, a ball is der.'],
  ] };
  I['keluarga'] = { v: [
    ['Ibu <b>Mutter</b>, bapa <b>Vater</b>.|Mother is <b>Mutter</b>, father is <b>Vater</b>.', '👩 die Mutter · 👨 der Vater'],
    ['Nenek <b>Oma</b>, datuk <b>Opa</b>.|Grandma is <b>Oma</b>, grandpa is <b>Opa</b>.', '👵 die Oma ⚖ 👴 der Opa'],
    ['Saya punya: <b>mein</b> atau <b>meine</b>.|My is <b>mein</b> or <b>meine</b>.', 'mein Bruder 👦 ⚖ meine Schwester 👧'],
  ], c: [
    ['h', 'Perkenalkan keluarga dengan gambar: <b>Das ist meine Mutter</b>. <b>Das ist mein Vater</b>.|Introduce your family with a photo: <b>Das ist meine Mutter</b>. <b>Das ist mein Vater</b>.'],
    ['h', 'Lukis pokok keluarga. Tulis <b>mein</b> dengan biru dan <b>meine</b> dengan merah.|Draw a family tree. Write <b>mein</b> in blue and <b>meine</b> in red.'],
    ['p', '<b>Mutter</b>, <b>Vater</b> dan <b>Bruder</b> mirip mother, father dan brother. Bahasa Jerman dan Inggeris bersaudara!|<b>Mutter</b>, <b>Vater</b> and <b>Bruder</b> look like mother, father and brother. German and English are related!'],
    ['b', '<b>Freund</b> kawan lelaki. <b>Freundin</b> kawan perempuan.|<b>Freund</b> is a male friend. <b>Freundin</b> is a female friend.'],
    ['k', 'Mengapakah kita tidak tahu sama ada Bruder itu abang atau adik?|Why can’t we tell if Bruder is older or younger?', 'Bahasa Jerman menggunakan satu perkataan sahaja, sama seperti brother dalam bahasa Inggeris.|German uses one word for both, just like brother in English.'],
    ['j', '<b>Eltern</b> bermaksud ibu bapa, bukan orang yang lebih tua (elders).|<b>Eltern</b> means parents, not elders.'],
  ] };
  I['warna'] = { v: [
    ['Merah <b>rot</b>, biru <b>blau</b>, hijau <b>grün</b>.|Red is <b>rot</b>, blue is <b>blau</b>, green is <b>grün</b>.', '🔴 rot · 🔵 blau · 🟢 grün'],
    ['Epal itu merah: <b>Der Apfel ist rot</b>.|The apple is red: <b>Der Apfel ist rot</b>.', '🍎 Der Apfel + ist + rot'],
    ['Tambah <b>hell</b> untuk cerah, <b>dunkel</b> untuk gelap.|Add <b>hell</b> for light, <b>dunkel</b> for dark.', 'hellblau ⚖ dunkelblau'],
  ], c: [
    ['h', 'Lihat pelangi atau kotak krayon dan sebut warna yang kamu tahu. Semuanya sekali ialah <b>bunt</b>, berwarna-warni!|Look at a rainbow or a crayon box and say the colours you know. All together they are <b>bunt</b>, colourful!'],
    ['h', 'Main teka-teki: “Saya nampak sesuatu yang <b>gelb</b>.” Kawan meneka bendanya.|Play I spy: “I see something <b>gelb</b>.” Your friend guesses.'],
    ['p', '<b>blau</b>, <b>braun</b> dan <b>orange</b> hampir sama dengan blue, brown dan orange.|<b>blau</b>, <b>braun</b> and <b>orange</b> are close to blue, brown and orange.'],
    ['b', '<b>weiß</b> putih. <b>schwarz</b> hitam.|<b>weiß</b> is white. <b>schwarz</b> is black.'],
    ['k', 'Mengapakah rot ditulis dengan huruf kecil tetapi Apfel dengan huruf besar?|Why is rot written small but Apfel with a capital?', 'Apfel ialah kata nama. rot dalam ayat itu menerangkan epal, jadi ia bukan kata nama.|Apfel is a noun. In that sentence rot describes the apple, so it is not a noun.'],
    ['j', '<b>rosa</b> ialah merah jambu dan <b>rot</b> ialah merah.|<b>rosa</b> is pink and <b>rot</b> is red.'],
  ] };
  I['sekolah'] = { v: [
    ['Sekolah ialah <b>die Schule</b>.|School is <b>die Schule</b>.', '🏫 die Schule'],
    ['Buku <b>das Buch</b>, pen <b>der Stift</b>.|Book is <b>das Buch</b>, pen is <b>der Stift</b>.', '📖 das Buch · 🖊️ der Stift'],
    ['Guru: <b>Lehrer</b> atau <b>Lehrerin</b>.|Teacher: <b>Lehrer</b> or <b>Lehrerin</b>.', '👨‍🏫 der Lehrer ⚖ 👩‍🏫 die Lehrerin'],
  ], c: [
    ['h', 'Tidak jumpa pen? Tanya <b>Wo ist mein Stift?</b>|Can’t find your pen? Ask <b>Wo ist mein Stift?</b>'],
    ['h', 'Semasa mengemas <b>Rucksack</b>, sebut setiap benda yang masuk: Buch, Heft, Lineal.|As you pack your <b>Rucksack</b>, name each thing that goes in: Buch, Heft, Lineal.'],
    ['p', 'Tambah <b>-in</b> untuk perempuan: Lehrerin, Freundin.|Add <b>-in</b> for a woman or girl: Lehrerin, Freundin.'],
    ['b', '<b>der Stuhl</b> kerusi untuk duduk. <b>der Tisch</b> meja untuk menulis.|<b>der Stuhl</b> is the chair you sit on. <b>der Tisch</b> is the table you write on.'],
    ['k', 'Mengapakah perkataan Rucksack terasa biasa?|Why does the word Rucksack feel familiar?', 'Bahasa Inggeris meminjam perkataan itu daripada bahasa Jerman.|English borrowed that word from German.'],
    ['j', '<b>Heft</b> buku latihan untuk menulis. <b>Buch</b> buku untuk membaca.|<b>Heft</b> is an exercise book for writing. <b>Buch</b> is a book for reading.'],
  ] };
  I['badan'] = { v: [
    ['Kepala <b>Kopf</b>, tangan <b>Hand</b>.|Head is <b>Kopf</b>, hand is <b>Hand</b>.', '🙆 der Kopf · ✋ die Hand'],
    ['Mata <b>Auge</b>, telinga <b>Ohr</b>.|Eye is <b>Auge</b>, ear is <b>Ohr</b>.', '👁️ das Auge · 👂 das Ohr'],
    ['Perut saya sakit: <b>Mein Bauch tut weh</b>.|My tummy hurts: <b>Mein Bauch tut weh</b>.', 'Mein Bauch + tut weh 🤕'],
  ], c: [
    ['h', 'Selepas bermain, ingat pesanan ini: <b>Wasch dir die Hände!</b> Basuh tanganmu!|After playing, remember: <b>Wasch dir die Hände!</b> Wash your hands!'],
    ['h', 'Gerakkan setiap anggota sambil menyebut namanya: <b>Arm, Finger, Bein, Fuß</b>.|Move each part as you name it: <b>Arm, Finger, Bein, Fuß</b>.'],
    ['p', 'Mulakan dengan perkataan percuma: <b>Hand, Arm, Finger</b> sama seperti bahasa Inggeris.|Start with free words: <b>Hand, Arm, Finger</b> are the same in English.'],
    ['b', '<b>das Bein</b> seluruh kaki. <b>der Fuß</b> tapak kaki sahaja.|<b>das Bein</b> is the whole leg. <b>der Fuß</b> is only the foot.'],
    ['k', 'Bagaimanakah Fuß berubah apabila ada dua?|How does Fuß change when there are two?', 'Ia menjadi die Füße. Artikelnya die, u menjadi ü dan ada tambahan e.|It becomes die Füße. The article is die, u becomes ü and an e is added.'],
    ['j', '<b>Mund</b> ialah mulut. <b>Mond</b> pula ialah bulan. Lihat vokalnya!|<b>Mund</b> is mouth. <b>Mond</b> is moon. Look at the vowel!'],
  ] };
  I['makanan'] = { v: [
    ['Roti <b>Brot</b>, air <b>Wasser</b>.|Bread is <b>Brot</b>, water is <b>Wasser</b>.', '🍞 das Brot · 💧 das Wasser'],
    ['Saya suka makan nasi: <b>Ich esse gern Reis</b>.|I like eating rice: <b>Ich esse gern Reis</b>.', 'Ich esse gern + Reis 🍚'],
    ['Minta dengan sopan: <b>Ich möchte</b>.|Ask politely: <b>Ich möchte</b>.', 'Ich möchte + einen Apfel 🍎 + bitte'],
  ], c: [
    ['h', 'Sebelum makan malam, ucap <b>Guten Appetit!</b> kepada semua di meja.|Before dinner, say <b>Guten Appetit!</b> to everyone at the table.'],
    ['h', 'Buat senarai beli-belah dalam bahasa Jerman: <b>Milch, Eier, Tomaten</b>.|Write a shopping list in German: <b>Milch, Eier, Tomaten</b>.'],
    ['p', 'Dua kata kerja penting: <b>esse</b> untuk makanan dan <b>trinke</b> untuk minuman.|Two key verbs: <b>esse</b> for food and <b>trinke</b> for drinks.'],
    ['b', '<b>Ei</b> sebiji telur. <b>Eis</b> aiskrim. Satu huruf sahaja bezanya!|<b>Ei</b> is an egg. <b>Eis</b> is ice cream. Only one letter differs!'],
    ['k', 'Mengapakah der Apfel menjadi einen Apfel selepas Ich möchte?|Why does der Apfel become einen Apfel after Ich möchte?', 'Epal itu ialah objek. Untuk kata nama der, ein bertukar menjadi einen.|The apple is the object. For der nouns, ein changes to einen.'],
    ['j', '<b>Reis</b> bermaksud nasi atau beras. Sebut “rais”.|<b>Reis</b> means rice. It sounds like the English word “rice” with a German r.'],
  ] };
})();
(function () {
  const I = PELBAGAI.isi;
  I['haiwan'] = { v: [
    ['Kucing <b>Katze</b>, anjing <b>Hund</b>.|Cat is <b>Katze</b>, dog is <b>Hund</b>.', '🐱 die Katze · 🐶 der Hund'],
    ['Burung boleh terbang: <b>Der Vogel kann fliegen</b>.|The bird can fly: <b>Der Vogel kann fliegen</b>.', '🐦 Der Vogel + kann fliegen'],
    ['Kura-kura ialah <b>Schildkröte</b>.|A turtle is a <b>Schildkröte</b>.', 'Schild 🛡️ + Kröte 🐸 → Schildkröte 🐢'],
  ], c: [
    ['h', 'Tiru bunyi haiwan Jerman: kucing <b>miau</b>, lembu <b>muh</b>. Sama atau berbeza dengan bunyi kita?|Copy German animals: a cat says <b>miau</b>, a cow says <b>muh</b>. Same as yours or different?'],
    ['h', 'Di taman, cari <b>Schmetterling</b> (rama-rama) dan kira sayapnya.|In a garden, look for a <b>Schmetterling</b> (butterfly) and count its wings.'],
    ['p', 'Mulakan dengan haiwan yang mudah: <b>Elefant, Tiger, Fisch</b>.|Start with the easy ones: <b>Elefant, Tiger, Fisch</b>.'],
    ['b', '<b>die Ente</b> itik. <b>das Huhn</b> ayam.|<b>die Ente</b> is a duck. <b>das Huhn</b> is a chicken.'],
    ['k', 'Mengapakah bahasa Jerman ada perkataan yang sangat panjang?|Why does German have such long words?', 'Dua atau tiga perkataan boleh dicantum menjadi satu, seperti Schildkröte.|Two or three words can join into one, like Schildkröte.'],
    ['j', '<b>Kuh</b> ialah lembu dan <b>Schuh</b> ialah kasut. Bunyinya berima.|<b>Kuh</b> is a cow and <b>Schuh</b> is a shoe. They rhyme.'],
  ] };
  I['pakaian'] = { v: [
    ['Kemeja <b>Hemd</b>, kasut <b>Schuh</b>.|Shirt is <b>Hemd</b>, shoe is <b>Schuh</b>.', '👔 das Hemd · 👟 der Schuh'],
    ['Saya memakai: <b>Ich trage</b>.|I am wearing: <b>Ich trage</b>.', 'Ich trage + eine Brille 👓'],
    ['Kasut saya baharu: <b>Meine Schuhe sind neu</b>.|My shoes are new: <b>Meine Schuhe sind neu</b>.', '👟👟 Meine Schuhe + sind neu ✨'],
  ], c: [
    ['h', 'Buat pertunjukan fesyen di rumah. Pengacara menyebut <b>Kleid, Rock, Jacke</b>.|Hold a fashion show at home. The host calls out <b>Kleid, Rock, Jacke</b>.'],
    ['h', 'Hujan di luar? Jangan lupa <b>der Regenschirm</b>, payung.|Raining outside? Do not forget <b>der Regenschirm</b>, your umbrella.'],
    ['p', '<b>Regenschirm</b> = Regen (hujan) + Schirm (pelindung). Pecahkan perkataan panjang!|<b>Regenschirm</b> = Regen (rain) + Schirm (screen). Break long words apart!'],
    ['b', '<b>die Hose</b> seluar. <b>der Rock</b> skirt.|<b>die Hose</b> is trousers. <b>der Rock</b> is a skirt.'],
    ['k', 'Mengapakah Brille satu sahaja sedangkan ada dua kanta?|Why is Brille one thing although it has two lenses?', 'Bahasa Jerman melihat cermin mata sebagai satu benda, sama seperti bahasa Melayu.|German sees glasses as one object, unlike English, which uses a plural.'],
    ['j', '<b>Rock</b> dalam bahasa Jerman ialah skirt, bukan batu.|<b>Rock</b> in German is a skirt, not a stone.'],
  ] };
  I['rumah'] = { v: [
    ['Rumah ialah <b>das Haus</b>.|House is <b>das Haus</b>.', '🏠 das Haus'],
    ['Emak di dapur: <b>in der Küche</b>.|Mum is in the kitchen: <b>in der Küche</b>.', '👩 Mama ist + in der Küche 🍳'],
    ['Bilik tidur ialah <b>Schlafzimmer</b>.|Bedroom is <b>Schlafzimmer</b>.', 'schlafen 😴 + Zimmer 🚪 → Schlafzimmer 🛏️'],
  ], c: [
    ['h', 'Berjalan dari bilik ke bilik dan sebut namanya: <b>Küche, Bad, Schlafzimmer</b>.|Walk from room to room and name each one: <b>Küche, Bad, Schlafzimmer</b>.'],
    ['h', 'Bina rumah daripada blok atau kotak. Tunjuk <b>die Tür</b> dan <b>das Fenster</b>.|Build a house from blocks or a box. Point to <b>die Tür</b> and <b>das Fenster</b>.'],
    ['p', '<b>Haus</b>, <b>Bett</b>, <b>Garten</b> dan <b>Sofa</b> mirip house, bed, garden dan sofa.|<b>Haus</b>, <b>Bett</b>, <b>Garten</b> and <b>Sofa</b> are close to house, bed, garden and sofa.'],
    ['b', '<b>das Zimmer</b> bilik. <b>der Schrank</b> almari di dalam bilik.|<b>das Zimmer</b> is a room. <b>der Schrank</b> is a cupboard inside it.'],
    ['k', 'Mengapakah Schlafzimmer menggunakan das?|Why does Schlafzimmer take das?', 'Perkataan cantuman mengikut artikel bahagian terakhir, iaitu das Zimmer.|A joined word takes the article of its last part, das Zimmer.'],
    ['j', '<b>das Bad</b> ialah bilik mandi. Ia bukan “bad” bahasa Inggeris!|<b>das Bad</b> is the bathroom. It is not the English word bad!'],
  ] };
  I['jalan'] = { v: [
    ['Kereta <b>Auto</b>, kereta api <b>Zug</b>.|Car is <b>Auto</b>, train is <b>Zug</b>.', '🚗 das Auto · 🚆 der Zug'],
    ['Saya naik bas: <b>Ich fahre mit dem Bus</b>.|I go by bus: <b>Ich fahre mit dem Bus</b>.', 'Ich fahre + mit dem Bus 🚌'],
    ['Kiri <b>links</b>, kanan <b>rechts</b>.|Left is <b>links</b>, right is <b>rechts</b>.', '⬅️ links ⚖ rechts ➡️'],
  ], c: [
    ['h', 'Jadi pemandu arah di rumah: kata <b>links</b> atau <b>rechts</b> dan kawan mengikut.|Be the guide at home: say <b>links</b> or <b>rechts</b> and a friend follows.'],
    ['h', 'Lihat peta stesen dan cari <b>der Bahnhof</b>, stesen kereta api.|Look at a station map and find <b>der Bahnhof</b>, the railway station.'],
    ['p', '<b>rechts</b> dan <b>right</b> kedua-duanya bermula dengan r. Itu kanan!|<b>rechts</b> and <b>right</b> both start with r. Easy!'],
    ['b', '<b>die Straße</b> jalan raya. <b>die Stadt</b> bandar. Kedua-duanya bermula dengan bunyi syt.|<b>die Straße</b> is the street. <b>die Stadt</b> is the town. Both start with a sht sound.'],
    ['k', 'Mengapakah kapal terbang ialah Flugzeug?|Why is an aeroplane called Flugzeug?', 'Flug bermaksud penerbangan dan Zeug bermaksud peralatan.|Flug means flight and Zeug means gear or stuff.'],
    ['j', 'Di Jerman kereta bergerak di sebelah <b>kanan</b> jalan. Di Malaysia di sebelah <b>kiri</b>. Lihat dua-dua arah!|In Germany cars drive on the <b>right</b>. In Malaysia they drive on the <b>left</b>. Always look both ways!'],
  ] };
  I['hari'] = { v: [
    ['Hari ini <b>heute</b>, esok <b>morgen</b>.|Today is <b>heute</b>, tomorrow is <b>morgen</b>.', 'gestern → heute → morgen'],
    ['Kebanyakan hari berakhir dengan <b>tag</b>.|Most days end in <b>tag</b>.', 'Montag · Freitag · Sonntag'],
    ['Rabu ialah <b>Mittwoch</b>, tengah minggu.|Wednesday is <b>Mittwoch</b>, mid-week.', 'Mitte + Woche → Mittwoch'],
  ], c: [
    ['h', 'Tulis hari jadi kamu dengan <b>im</b> dan nama bulan, contohnya <b>im Mai</b>.|Write your birthday month with <b>im</b>, such as <b>im Mai</b>.'],
    ['h', 'Rancang hujung minggu: apa yang kamu buat <b>am Samstag</b> dan <b>am Sonntag</b>?|Plan your weekend: what will you do <b>am Samstag</b> and <b>am Sonntag</b>?'],
    ['p', 'Nama bulan hampir sama dengan bahasa Inggeris: <b>April, August, September</b>.|Month names are nearly the same as English: <b>April, August, September</b>.'],
    ['b', '<b>am</b> untuk hari: am Montag. <b>im</b> untuk bulan: im Januar.|<b>am</b> is for days: am Montag. <b>im</b> is for months: im Januar.'],
    ['k', 'Mengapakah Mittwoch satu-satunya hari tanpa tag?|Why is Mittwoch the only day without tag?', 'Namanya bermaksud tengah minggu, daripada Mitte (tengah) dan Woche (minggu).|Its name means the middle of the week, from Mitte (middle) and Woche (week).'],
    ['j', '<b>morgen</b> bermaksud esok. <b>der Morgen</b> bermaksud pagi.|<b>morgen</b> means tomorrow. <b>der Morgen</b> means morning.'],
  ] };
  I['cuaca'] = { v: [
    ['Hari ini panas: <b>Heute ist es heiß</b>.|Today it is hot: <b>Heute ist es heiß</b>.', '☀️ Heute ist es + heiß 🥵'],
    ['Hujan <b>es regnet</b>, salji <b>es schneit</b>.|It rains: <b>es regnet</b>. It snows: <b>es schneit</b>.', '🌧️ Es regnet ⚖ ❄️ Es schneit'],
    ['Jerman ada <b>empat musim</b>.|Germany has <b>four seasons</b>.', '🌷 Frühling · ☀️ Sommer · 🍂 Herbst · ⛄ Winter'],
  ], c: [
    ['h', 'Jadi pembaca cuaca selama satu minit. Gunakan <b>Es ist heiß</b> atau <b>Es regnet</b>.|Be a weather reporter for one minute. Use <b>Es ist heiß</b> or <b>Es regnet</b>.'],
    ['h', 'Nampak pelangi selepas hujan? Itulah <b>der Regenbogen</b>.|See a rainbow after the rain? That is <b>der Regenbogen</b>.'],
    ['p', '<b>warm</b>, <b>Wind</b>, <b>Winter</b> dan <b>Sommer</b> mudah diteka daripada bahasa Inggeris.|<b>warm</b>, <b>Wind</b>, <b>Winter</b> and <b>Sommer</b> are easy to guess from English.'],
    ['b', '<b>heiß</b> panas. <b>kalt</b> sejuk.|<b>heiß</b> is hot. <b>kalt</b> is cold.'],
    ['k', 'Mengapakah Malaysia tidak ada empat musim seperti Jerman?|Why doesn’t Malaysia have four seasons like Germany?', 'Malaysia berhampiran dengan Khatulistiwa, jadi cuacanya panas sepanjang tahun.|Malaysia is near the Equator, so it is warm all year.'],
    ['j', '<b>der Regen</b> ialah hujan sebagai benda. <b>Es regnet</b> bermaksud hujan sedang turun.|<b>der Regen</b> is the rain. <b>Es regnet</b> means it is raining.'],
  ] };
  I['sifat'] = { v: [
    ['Saya gembira: <b>Ich bin glücklich</b>.|I am happy: <b>Ich bin glücklich</b>.', 'Ich bin + glücklich 😄'],
    ['Besar <b>groß</b>, kecil <b>klein</b>.|Big is <b>groß</b>, small is <b>klein</b>.', '🐘 groß ⚖ 🐁 klein'],
    ['Tidak: tambah <b>nicht</b>.|To say not, add <b>nicht</b>.', 'Ich bin + nicht + müde 😴'],
  ], c: [
    ['h', 'Tunjuk muka gembira, sedih dan letih di cermin. Sebut <b>glücklich, traurig, müde</b>.|Make happy, sad and tired faces in a mirror. Say <b>glücklich, traurig, müde</b>.'],
    ['h', 'Kawan tidak datang ke sekolah? Mungkin <b>Er ist krank</b>. Hantar pesanan yang baik.|A friend is away? Maybe <b>Er ist krank</b>. Send a kind message.'],
    ['p', 'Hafal empat kunci: ich <b>bin</b>, du <b>bist</b>, er/sie <b>ist</b>, wir <b>sind</b>.|Learn four keys: ich <b>bin</b>, du <b>bist</b>, er/sie <b>ist</b>, wir <b>sind</b>.'],
    ['b', '<b>schnell</b> laju seperti kapal terbang. <b>langsam</b> lambat seperti kura-kura.|<b>schnell</b> is fast like a plane. <b>langsam</b> is slow like a turtle.'],
    ['k', 'Mengapakah alt mempunyai dua lawan kata?|Why can alt have two opposites?', 'alt boleh bermaksud lama, lawannya neu. Untuk umur orang, lawannya jung, iaitu muda.|alt can mean old for things, the opposite of neu. For people, its opposite is jung, young.'],
    ['j', '<b>nett</b> bermaksud baik hati, bukan “net”.|<b>nett</b> means nice, not a net.'],
  ] };
  I['buat'] = { v: [
    ['Bermain <b>spielen</b>, membaca <b>lesen</b>.|To play is <b>spielen</b>, to read is <b>lesen</b>.', '⚽ spielen · 📖 lesen'],
    ['Untuk <b>saya</b>, hujungnya e.|For <b>I</b>, the ending is e.', 'spielen → ich spiele'],
    ['Suka menyanyi: <b>Ich singe gern</b>.|I like singing: <b>Ich singe gern</b>.', 'Ich singe + gern 🎤'],
  ], c: [
    ['h', 'Main lakonan bisu: buat aksi <b>tanzen</b>, <b>malen</b> atau <b>schwimmen</b>. Kawan meneka.|Play charades: act <b>tanzen</b>, <b>malen</b> or <b>schwimmen</b>. Your friend guesses.'],
    ['h', 'Tulis tiga hobi kamu dengan <b>gern</b>, contohnya <b>Ich spiele gern</b>.|Write three hobbies with <b>gern</b>, such as <b>Ich spiele gern</b>.'],
    ['p', 'Pangkal kata kekal, <b>hujungnya</b> berubah: ich spiel<b>e</b>, du spiel<b>st</b>, er spiel<b>t</b>.|The stem stays, the <b>ending</b> changes: ich spiel<b>e</b>, du spiel<b>st</b>, er spiel<b>t</b>.'],
    ['b', '<b>hören</b> mendengar dengan telinga. <b>sehen</b> melihat dengan mata.|<b>hören</b> is to hear with your ears. <b>sehen</b> is to see with your eyes.'],
    ['k', 'Mengapakah Wir lernen berakhir dengan -en?|Why does Wir lernen end in -en?', 'Untuk wir (kami, kita), kata kerja sama seperti bentuk asalnya.|For wir (we), the verb looks the same as its basic form.'],
    ['j', '<b>essen</b> makan dan <b>lesen</b> membaca bunyinya hampir sama. Jangan makan buku!|<b>essen</b> is to eat and <b>lesen</b> is to read. Do not eat your book!'],
  ] };
  I['kenal'] = { v: [
    ['Nama saya: <b>Ich heiße</b>.|My name is: <b>Ich heiße</b>.', 'Ich heiße + Amir 📛'],
    ['Umur saya: <b>Ich bin neun Jahre alt</b>.|My age: <b>Ich bin neun Jahre alt</b>.', '9 🎂 Ich bin neun Jahre alt'],
    ['Dari mana? <b>Woher kommst du?</b>|Where from? <b>Woher kommst du?</b>', '❓ Woher? → aus Malaysia 🌏'],
  ], c: [
    ['h', 'Rakam video perkenalan 15 saat: nama, umur dan negara. Tunjukkan kepada <b>keluarga</b>.|Record a 15-second introduction: name, age and country. Show it to your <b>family</b>.'],
    ['h', 'Tulis bahasa yang kamu tahu: <b>Malaiisch, Englisch, Deutsch</b>. Mungkin ada lagi!|List the languages you know: <b>Malaiisch, Englisch, Deutsch</b>. Maybe there are more!'],
    ['p', 'Hafal satu ayat penuh, kemudian <b>tukar satu perkataan</b> sahaja.|Learn one whole sentence, then <b>change just one word</b>.'],
    ['b', '<b>Deutschland</b> negara Jerman. <b>Deutsch</b> bahasa Jerman.|<b>Deutschland</b> is the country. <b>Deutsch</b> is the language.'],
    ['k', 'Mengapakah Sie ditulis dengan huruf besar?|Why is Sie written with a capital letter?', 'Sie ialah cara sopan untuk “anda”, digunakan kepada orang dewasa yang belum dikenali.|Sie is the polite word for you, used with adults we do not know well.'],
    ['j', 'Umur menggunakan <b>bin</b>, bukan habe: Ich <b>bin</b> neun Jahre alt.|Age uses <b>bin</b>, not habe: Ich <b>bin</b> neun Jahre alt.'],
  ] };
  I['tanya'] = { v: [
    ['Siapa <b>wer</b>, apa <b>was</b>, di mana <b>wo</b>.|Who is <b>wer</b>, what is <b>was</b>, where is <b>wo</b>.', '👤 wer · 📦 was · 📍 wo'],
    ['Ayat biasa: kata kerja di tempat <b>kedua</b>.|In a sentence the verb comes <b>second</b>.', 'Ich + habe + eine Katze 🐱'],
    ['Soalan ya atau tidak: kata kerja di <b>depan</b>.|In a yes or no question the verb comes <b>first</b>.', 'Hast + du + eine Katze? ❓'],
  ], c: [
    ['h', 'Main dua puluh soalan. Mulakan setiap soalan dengan <b>Ist es …?</b>|Play twenty questions. Start each one with <b>Ist es …?</b>'],
    ['h', 'Tidak faham? Jangan malu, kata <b>Ich verstehe nicht</b>.|Don’t understand? Don’t be shy, say <b>Ich verstehe nicht</b>.'],
    ['p', 'Kebanyakan kata tanya bermula dengan <b>w</b>, dan bunyinya v.|Most question words start with <b>w</b>, and it sounds like v.'],
    ['b', '<b>und</b> menyambung: dan. <b>oder</b> memilih: atau. <b>aber</b> membezakan: tetapi.|<b>und</b> joins: and. <b>oder</b> chooses: or. <b>aber</b> contrasts: but.'],
    ['k', 'Bilakah kita guna keine dan bukan nicht?|When do we use keine and not nicht?', 'keine digunakan dengan kata nama: Ich habe keine Katze. Maksudnya tiada kucing.|keine goes with a noun: Ich habe keine Katze. It means no cat.'],
    ['j', '<b>wer</b> bermaksud siapa, bukan where. <b>wo</b> bermaksud di mana, bukan who!|<b>wer</b> means who, not where. <b>wo</b> means where, not who!'],
  ] };
})();
