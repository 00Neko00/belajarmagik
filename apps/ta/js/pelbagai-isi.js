/* TamilMagik (BM|English). Perkataan Tamil dan ejaan rumi diambil daripada senarai kata app. Perlu semakan penutur asli atau guru bahasa Tamil. */
(function () {
  const I = PELBAGAI.isi;
  I['vokal'] = { v: [
    ['Vokal Tamil ada bentuk <b>pendek</b> dan <b>panjang</b>.|Tamil vowels come in <b>short</b> and <b>long</b> forms.', 'அ a ⚖ ஆ aa'],
    ['Bentuk panjang ditahan <b>dua kali</b> lebih lama.|Hold the long one about <b>twice</b> as long.', 'இ i → ஈ ii · உ u → ஊ uu'],
    ['Belajar vokal secara <b>berpasangan</b>.|Learn the vowels in <b>pairs</b>.', 'எ e ⚖ ஏ ee'],
  ], c: [
    ['h', 'Cari papan tanda yang ada tulisan Tamil. Bulatkan dengan jari setiap <b>அ</b> yang kamu jumpa.|Look for a sign with Tamil writing. Point to every <b>அ</b> you can find.'],
    ['h', 'Panggil ibu: <b>அம்மா</b> (ammaa). Bunyi hujungnya panjang.|Call your mother: <b>அம்மா</b> (ammaa). The last sound is long.'],
    ['p', 'Buka tangan untuk bunyi panjang dan <b>tutup tangan</b> untuk bunyi pendek.|Open your hands for a long sound and <b>close them</b> for a short one.'],
    ['b', '<b>அ</b> pendek dan <b>ஆ</b> panjang. Perhatikan lengkung tambahan di sebelah kanan.|<b>அ</b> is short and <b>ஆ</b> is long. Look for the extra curve on the right.'],
    ['k', 'Mengapakah panjang bunyi penting dalam bahasa Tamil?|Why does vowel length matter in Tamil?', 'Maksud perkataan boleh berubah. Contohnya kal ialah batu, tetapi kaal ialah kaki.|The meaning can change. For example, kal is stone but kaal is leg.'],
    ['j', '<b>ee</b> dalam ejaan rumi app ini ialah “e” yang panjang, bukan “ii”.|<b>ee</b> in this app’s spelling is a long “e”, not the “ee” in see.'],
  ] };
  I['konsonan'] = { v: [
    ['Setiap konsonan sudah membawa bunyi <b>a</b>.|Every consonant already carries an <b>a</b> sound.', 'க → ka · ம → ma'],
    ['Titik di atas <b>membuang</b> bunyi a itu.|A dot on top <b>takes away</b> that a.', 'ம ma → ம் m'],
    ['Lidah <b>digulung</b> untuk huruf seperti ṭ dan ṇ.|<b>Curl</b> your tongue for letters like ṭ and ṇ.', 'ந na ⚖ ண ṇa'],
  ], c: [
    ['h', 'Tulis satu konsonan di atas pasir atau dulang tepung dan <b>sebut kuat-kuat</b>.|Write a consonant in sand or a tray of flour and <b>say it aloud</b>.'],
    ['h', 'Belajar <b>dua huruf sehari</b>. Dalam sembilan hari, 18 konsonan selesai.|Learn <b>two letters a day</b>. In nine days you will know all 18 consonants.'],
    ['p', 'Titik di atas huruf seperti <b>butang senyap</b> untuk bunyi a.|The dot on top is like a <b>mute button</b> for the a sound.'],
    ['b', '<b>த</b> (tha): lidah menyentuh gigi. <b>ட</b> (ṭa): lidah digulung ke belakang.|<b>த</b> (tha): the tongue touches the teeth. <b>ட</b> (ṭa): the tongue curls back.'],
    ['k', 'Mengapakah க kadang-kadang berbunyi g?|Why does க sometimes sound like g?', 'Di tengah perkataan, bunyinya menjadi lebih lembut. Hurufnya tetap sama.|In the middle of a word its sound becomes softer. The letter stays the same.'],
    ['j', 'Titik di bawah huruf rumi seperti <b>ṇ</b> bukan kesilapan cetak. Titik itu menunjukkan bunyi yang berbeza.|The dot under letters such as <b>ṇ</b> is not a printing mistake. It shows a different sound.'],
  ] };
  I['gabung'] = { v: [
    ['Konsonan dan vokal <b>bergabung</b> menjadi satu huruf.|A consonant and a vowel <b>join</b> into one letter.', 'ம + ஆ → மா maa'],
    ['Tanda yang sama digunakan untuk <b>huruf lain</b>.|The same sign works for <b>other letters</b>.', 'கா kaa · மா maa · பா paa'],
    ['Sesetengah tanda duduk <b>di hadapan</b>.|Some signs sit <b>in front</b>.', 'க + ஏ → கே kee'],
  ], c: [
    ['h', 'Buat kad huruf dan kad tanda. Padankan menjadi <b>huruf gabungan</b> bersama kawan.|Make letter cards and sign cards. Match them into <b>joined letters</b> with a friend.'],
    ['h', 'Baca <b>பால்</b> (paal), iaitu susu, pada kotak susu yang ada tulisan Tamil.|Read <b>பால்</b> (paal), milk, on a carton with Tamil writing.'],
    ['p', 'Hafal satu baris penuh dahulu, contohnya baris <b>க</b>. Baris lain mengikut corak yang hampir sama.|Learn one full row first, such as <b>க</b>. The other rows follow almost the same pattern.'],
    ['b', '<b>கி</b> (ki) pendek. <b>கீ</b> (kii) panjang, dan tandanya ada gelung kecil.|<b>கி</b> (ki) is short. <b>கீ</b> (kii) is long, and its sign has a small loop.'],
    ['k', 'Mengapakah huruf u paling perlu dihafal?|Why does the u sign need the most practice?', 'Bentuknya bertukar mengikut konsonan, contohnya கு, மு dan பு.|Its shape changes with the consonant, as in கு, மு and பு.'],
    ['j', 'Walaupun tanda <b>e</b> ditulis di hadapan, baca konsonan dahulu.|Although the <b>e</b> sign is written first, read the consonant first.'],
  ] };
  I['baca'] = { v: [
    ['Baca huruf demi huruf dari <b>kiri ke kanan</b>.|Read letter by letter from <b>left to right</b>.', 'ம → ர → ம் → மரம் 🌳'],
    ['Mulakan dengan perkataan <b>satu huruf</b>.|Start with <b>one-letter</b> words.', 'பூ 🌸 · தீ 🔥 · கை ✋'],
    ['Kemudian baca perkataan yang <b>lebih panjang</b>.|Then read <b>longer</b> words.', 'மீன் 🐟 · நாய் 🐶 · படம் 🖼️'],
  ], c: [
    ['h', 'Lekatkan nota kecil pada barang di rumah: <b>பூ</b> pada pasu bunga, <b>படம்</b> pada gambar.|Stick small notes at home: <b>பூ</b> on the flower vase, <b>படம்</b> on a picture.'],
    ['h', 'Main “baca dan tunjuk”: kawan menunjukkan <b>கை</b> dan kamu mengangkat tangan.|Play “read and show”: a friend holds up <b>கை</b> and you raise your hand.'],
    ['p', 'Letak jari di bawah setiap huruf dan <b>berhenti sebentar</b> sebelum bergabung.|Put a finger under each letter and <b>pause</b> before you join them.'],
    ['b', '<b>படம்</b> (padam) ialah gambar. <b>பாடம்</b> (paadam) ialah pelajaran.|<b>படம்</b> (padam) is a picture. <b>பாடம்</b> (paadam) is a lesson.'],
    ['k', 'Mengapakah huruf terakhir மரம் mempunyai titik?|Why does the last letter of மரம் have a dot?', 'Titik itu membuang bunyi a, jadi kita membaca maram, bukan marama.|The dot removes the a sound, so we read maram, not marama.'],
    ['j', '<b>வா</b> bermaksud mari dan <b>போ</b> bermaksud pergi. Jangan tertukar!|<b>வா</b> means come and <b>போ</b> means go. Do not mix them up!'],
  ] };
  I['salam'] = { v: [
    ['Sebut <b>vanakkam</b> untuk memberi salam.|Say <b>vanakkam</b> to greet someone.', '🙏 வணக்கம்'],
    ['Tambah waktu untuk salam <b>pagi</b> dan <b>malam</b>.|Add the time for <b>morning</b> and <b>night</b>.', 'காலை 🌅 + வணக்கம் ⚖ இரவு 🌙 + வணக்கம்'],
    ['Ucap <b>nandri</b> untuk terima kasih.|Say <b>nandri</b> for thank you.', '🎁 → நன்றி 💝'],
  ], c: [
    ['h', 'Esok pagi, ucap <b>காலை வணக்கம்</b> (kaalai vanakkam) kepada jiran atau kawan yang berbahasa Tamil.|Tomorrow morning, say <b>காலை வணக்கம்</b> (kaalai vanakkam) to a Tamil-speaking friend or neighbour.'],
    ['h', 'Pada Hari Deepavali, tulis kad dengan <b>தீபாவளி வாழ்த்துகள்</b>.|At Deepavali, write a card with <b>தீபாவளி வாழ்த்துகள்</b>.'],
    ['p', 'Perkataan <b>வாழ்த்துகள்</b> muncul dalam ucapan hari jadi, Deepavali dan Ponggal. Belajar sekali, guna banyak kali.|<b>வாழ்த்துகள்</b> appears in birthday, Deepavali and Pongal wishes. Learn it once and use it often.'],
    ['b', '<b>ஆம்</b> (aam) ialah ya. <b>இல்லை</b> (illai) ialah tidak.|<b>ஆம்</b> (aam) is yes. <b>இல்லை</b> (illai) is no.'],
    ['k', 'Mengapakah orang Tamil berkata “pergi dan datang lagi” ketika pulang?|Why do Tamil speakers say “go and come back” when they leave?', 'Ucapan itu lebih mesra kerana memberi harapan untuk bertemu semula.|It sounds warmer because it carries the hope of meeting again.'],
    ['j', '<b>மன்னிக்கவும்</b> untuk meminta maaf. <b>தயவுசெய்து</b> untuk meminta tolong.|<b>மன்னிக்கவும்</b> is for sorry. <b>தயவுசெய்து</b> is for please.'],
  ] };
  I['nombor'] = { v: [
    ['Kira satu hingga tiga: <b>ondru, irandu, muundru</b>.|Count one to three: <b>ondru, irandu, muundru</b>.', '1 ஒன்று · 2 இரண்டு · 3 மூன்று'],
    ['<b>Patthu</b> bermaksud sepuluh.|<b>Patthu</b> means ten.', '✋ + ✋ → 10 பத்து'],
    ['Nombor belasan bermula dengan <b>padhi</b>.|The teens start with <b>padhi</b>.', '10 + 6 → 16 பதினாறு'],
  ], c: [
    ['h', 'Kira anak tangga dalam bahasa Tamil sehingga <b>பத்து</b>, kemudian mula semula.|Count the stairs in Tamil up to <b>பத்து</b>, then start again.'],
    ['h', 'Sebut <b>nombor rumah</b> atau tarikh hari ini satu digit demi satu digit.|Say your <b>house number</b> or today’s date one digit at a time.'],
    ['p', '<b>எட்டு</b> (ettu) lapan dan <b>பத்து</b> (patthu) sepuluh kedua-duanya berakhir dengan bunyi “ttu”.|<b>எட்டு</b> (ettu), eight, and <b>பத்து</b> (patthu), ten, end alike.'],
    ['b', '<b>ஏழு</b> (eezhu) tujuh. <b>எட்டு</b> (ettu) lapan.|<b>ஏழு</b> (eezhu) is seven. <b>எட்டு</b> (ettu) is eight.'],
    ['k', 'Mengapakah nombor belasan mudah diteka?|Why are the teens easy to guess?', 'Kebanyakannya ialah “sepuluh dan” diikuti nombor kecil, contohnya 15 ialah 10 dan 5.|Most are “ten and” plus a small number: 15 is 10 and 5.'],
    ['j', 'Nombor <b>12</b> dan <b>19</b> tidak mengikut corak yang sama. Hafal kedua-duanya.|<b>12</b> and <b>19</b> do not follow the same pattern. Learn them by heart.'],
  ] };
  I['warna'] = { v: [
    ['Merah ialah <b>sivappu</b> dan biru ialah <b>niilam</b>.|Red is <b>sivappu</b> and blue is <b>niilam</b>.', '🔴 சிவப்பு · 🔵 நீலம்'],
    ['Hijau ialah <b>pacchai</b> dan kuning ialah <b>manjal</b>.|Green is <b>pacchai</b> and yellow is <b>manjal</b>.', '🟢 பச்சை · 🟡 மஞ்சள்'],
    ['Warna datang <b>sebelum</b> benda.|The colour comes <b>before</b> the thing.', 'பச்சை + இலை → 🍃'],
  ], c: [
    ['h', 'Lihat kolam (rangoli) pada musim perayaan dan namakan <b>warna-warnanya</b> dalam bahasa Tamil.|Look at a kolam (rangoli) at festival time and name its <b>colours</b> in Tamil.'],
    ['h', 'Main “cari warna”: seorang menyebut <b>மஞ்சள்</b> dan semua orang menyentuh benda kuning.|Play “find the colour”: someone calls <b>மஞ்சள்</b> and everyone touches something yellow.'],
    ['p', '<b>இளஞ்சிவப்பு</b> (merah jambu) mengandungi சிவப்பு (merah). Dua warna dalam satu perkataan!|<b>இளஞ்சிவப்பு</b> (pink) has சிவப்பு (red) inside it. Two colours in one word!'],
    ['b', '<b>வெள்ளை</b> (vellai) putih. <b>கருப்பு</b> (karuppu) hitam.|<b>வெள்ளை</b> (vellai) is white. <b>கருப்பு</b> (karuppu) is black.'],
    ['k', 'Bagaimanakah susunan warna Tamil berbeza daripada bahasa Melayu?|How is the Tamil colour order different from Malay?', 'Bahasa Melayu menyebut benda dahulu, iaitu daun hijau. Bahasa Tamil menyebut warna dahulu.|Malay says the thing first (daun hijau). Tamil says the colour first, like English.'],
    ['j', '<b>பச்சை</b> ialah hijau, manakala <b>பழுப்பு</b> ialah coklat. Kedua-duanya bermula dengan ப.|<b>பச்சை</b> is green, while <b>பழுப்பு</b> is brown. Both start with ப.'],
  ] };
  I['keluarga'] = { v: [
    ['Ibu ialah <b>ammaa</b> dan bapa ialah <b>appaa</b>.|Mother is <b>ammaa</b> and father is <b>appaa</b>.', '👩 அம்மா · 👨 அப்பா'],
    ['Abang dan kakak ada <b>nama sendiri</b>.|Older siblings have <b>their own names</b>.', '👦 அண்ணன் ⚖ 👧 அக்கா'],
    ['Adik juga ada nama yang <b>berbeza</b>.|Younger siblings have <b>different</b> names.', '🧒 தம்பி ⚖ 👧 தங்கை'],
  ], c: [
    ['h', 'Lukis pokok keluarga dan tulis <b>அம்மா, அப்பா, தாத்தா, பாட்டி</b> di bawah gambar.|Draw a family tree and write <b>அம்மா, அப்பா, தாத்தா, பாட்டி</b> under the pictures.'],
    ['h', 'Di Malaysia ramai orang memanggil penjual wanita <b>அக்கா</b> (akkaa) dengan mesra.|In Malaysia many people warmly call a female stallholder <b>அக்கா</b> (akkaa).'],
    ['p', '<b>தாத்தா</b> dan <b>பாட்டி</b>: bunyi berganda di tengah, seperti mengetuk dua kali.|<b>தாத்தா</b> and <b>பாட்டி</b>: double the middle sound, like knocking twice.'],
    ['b', '<b>மாமா</b> ialah pak cik sebelah ibu. <b>அத்தை</b> ialah mak cik sebelah bapa.|<b>மாமா</b> is your mother’s brother. <b>அத்தை</b> is your father’s sister.'],
    ['k', 'Mengapakah ada perkataan berbeza untuk abang dan adik lelaki?|Why are there different words for older and younger brothers?', 'Umur penting dalam cara menghormati ahli keluarga, sama seperti dalam bahasa Melayu.|Age matters when showing respect in the family, just as in Malay.'],
    ['j', '<b>தம்பி</b> ialah adik lelaki, bukan abang. Abang ialah <b>அண்ணன்</b>.|<b>தம்பி</b> is a younger brother. An older brother is <b>அண்ணன்</b>.'],
  ] };
  I['badan'] = { v: [
    ['Sentuh kepala dan sebut <b>thalai</b>.|Touch your head and say <b>thalai</b>.', '🙆 தலை'],
    ['Mata, telinga dan hidung: <b>kan, kaadhu, muukku</b>.|Eye, ear and nose: <b>kan, kaadhu, muukku</b>.', '👁️ கண் · 👂 காது · 👃 மூக்கு'],
    ['Tangan dan kaki: <b>kai</b> dan <b>kaal</b>.|Hand and leg: <b>kai</b> and <b>kaal</b>.', '✋ கை ⚖ 🦵 கால்'],
  ], c: [
    ['h', 'Main “Simon berkata” dalam bahasa Tamil: sentuh <b>காது</b>, sentuh <b>மூக்கு</b>, angkat <b>கை</b>.|Play “Simon says” in Tamil: touch your <b>காது</b>, touch your <b>மூக்கு</b>, raise your <b>கை</b>.'],
    ['h', 'Semasa menggosok gigi, sebut <b>பல்</b> (pal) untuk gigi.|While brushing your teeth, say <b>பல்</b> (pal) for tooth.'],
    ['p', '<b>மூக்கு</b> (hidung) dan <b>நாக்கு</b> (lidah) berima. Sebut kedua-duanya bersama.|<b>மூக்கு</b> (nose) and <b>நாக்கு</b> (tongue) rhyme. Say them together.'],
    ['b', '<b>முடி</b> (mudi) rambut. <b>முகம்</b> (mugam) muka. Kedua-duanya bermula dengan மு.|<b>முடி</b> (mudi) is hair. <b>முகம்</b> (mugam) is face. Both start with மு.'],
    ['k', 'Mengapakah lagu gerak badan membantu kita mengingat perkataan?|Why do action songs help us remember words?', 'Otak menghubungkan bunyi perkataan dengan gerakan, jadi ingatan menjadi lebih kuat.|The brain links the sound with the movement, so the memory is stronger.'],
    ['j', '<b>பல்</b> (gigi) pendek. <b>பால்</b> (susu) panjang.|<b>பல்</b> (tooth) is short. <b>பால்</b> (milk) is long.'],
  ] };
  I['haiwan'] = { v: [
    ['Kucing ialah <b>puunai</b> dan anjing ialah <b>naay</b>.|A cat is <b>puunai</b> and a dog is <b>naay</b>.', '🐱 பூனை · 🐶 நாய்'],
    ['Haiwan ladang: <b>maadu, aadu, koozhi</b>.|Farm animals: <b>maadu, aadu, koozhi</b>.', '🐄 மாடு · 🐐 ஆடு · 🐔 கோழி'],
    ['Haiwan liar: <b>puli, singam, yaanai</b>.|Wild animals: <b>puli, singam, yaanai</b>.', '🐯 புலி · 🦁 சிங்கம் · 🐘 யானை'],
  ], c: [
    ['h', 'Di zoo, baca papan tanda pelbagai bahasa dan cari <b>யானை</b> atau <b>புலி</b>.|At the zoo, read the signs in many languages and look for <b>யானை</b> or <b>புலி</b>.'],
    ['h', 'Tiru bunyi haiwan. Kawan kamu meneka dalam bahasa Tamil: <b>மாடு</b>!|Copy an animal sound. Your friend guesses in Tamil: <b>மாடு</b>!'],
    ['p', '<b>சிங்கம்</b> (singam) berbunyi hampir sama dengan <b>singa</b>.|<b>சிங்கம்</b> (singam) sounds like <b>singa</b>, the Malay word for lion.'],
    ['b', '<b>மாடு</b> (maadu) lembu. <b>ஆடு</b> (aadu) kambing. Satu huruf sahaja membezakannya.|<b>மாடு</b> (maadu) is a cow. <b>ஆடு</b> (aadu) is a goat. Only the first letter differs.'],
    ['k', 'Mengapakah bahasa Tamil dan Melayu ada perkataan yang serupa?|Why do Tamil and Malay share some similar words?', 'Pedagang dan masyarakat dari India dan Nusantara sudah lama berhubungan, jadi perkataan turut bertukar.|Traders and communities from India and the Malay world have long been in contact, so words travelled too.'],
    ['j', '<b>புலி</b> (puli) harimau, bukan <b>எலி</b> (eli) tikus!|<b>புலி</b> (puli) is a tiger, not <b>எலி</b> (eli), a rat!'],
  ] };
  I['buah'] = { v: [
    ['Buah ialah <b>pazham</b>.|Fruit is <b>pazham</b>.', '🧺 பழம்'],
    ['Cari <b>pazham</b> di hujung nama buah.|Look for <b>pazham</b> at the end of fruit names.', '🥭 மாம்பழம் · 🍌 வாழைப்பழம்'],
    ['Buah tempatan mudah diteka: <b>duriyaan</b>.|Local fruits are easy to guess: <b>duriyaan</b>.', 'டுரியான் → durian'],
  ], c: [
    ['h', 'Di pasar, tunjuk pisang dan sebut <b>வாழைப்பழம்</b>. Bilang jumlahnya dalam bahasa Tamil.|At the market, point to bananas and say <b>வாழைப்பழம்</b>. Count them in Tamil.'],
    ['h', 'Buat salad buah dan namakan setiap bahan: <b>ஆப்பிள், திராட்சை, அன்னாசி</b>.|Make a fruit salad and name each part: <b>ஆப்பிள், திராட்சை, அன்னாசி</b>.'],
    ['p', '<b>அன்னாசி</b> (annaasi) berbunyi seperti <b>nanas</b> dengan “a” di hadapan.|<b>அன்னாசி</b> (annaasi) sounds close to <b>nanas</b>, the Malay word for pineapple.'],
    ['b', '<b>மாம்பழம்</b> mangga yang masak. <b>தேங்காய்</b> kelapa.|<b>மாம்பழம்</b> is a ripe mango. <b>தேங்காய்</b> is a coconut.'],
    ['k', 'Mengapakah bunyi “zh” dalam pazham terasa baharu?|Why does the “zh” in pazham feel new?', 'Bunyi ழ dibuat dengan lidah melengkung ke belakang. Dengar suara dahulu, kemudian tiru perlahan-lahan.|ழ is made with the tongue curled back. Listen first, then copy it slowly.'],
    ['j', 'Ejaan rumi <b>zh</b> bukan bunyi z. Dengar butang suara untuk bunyi sebenar.|The spelling <b>zh</b> is not a z sound. Use the sound button to hear it.'],
  ] };
  I['makanan'] = { v: [
    ['Nasi ialah <b>sooru</b> dan air ialah <b>thanniir</b>.|Rice is <b>sooru</b> and water is <b>thanniir</b>.', '🍚 சோறு · 💧 தண்ணீர்'],
    ['Sarapan kegemaran: <b>thoosai</b>.|A favourite breakfast: <b>thoosai</b>.', '🥞 தோசை + 🍵 தேநீர்'],
    ['Makanan Malaysia pun boleh ditulis dalam <b>huruf Tamil</b>.|Malaysian food can be written in <b>Tamil letters</b> too.', 'நாசி லெமாக் → nasi lemak 🍛'],
  ], c: [
    ['h', 'Di restoran, cuba kata <b>எனக்குத் தண்ணீர் வேண்டும்</b>, iaitu “saya mahu air”.|At a restaurant, try <b>எனக்குத் தண்ணீர் வேண்டும்</b>, “I want water”.'],
    ['h', 'Baca menu kedai makan dan cari <b>தோசை</b> atau <b>ரொட்டி</b>.|Read a restaurant menu and look for <b>தோசை</b> or <b>ரொட்டி</b>.'],
    ['p', '<b>ரொட்டி</b> (rotti) dan <b>காபி</b> (kaapi) sudah kamu kenal: roti dan kopi!|You already know <b>ரொட்டி</b> (rotti) and <b>காபி</b> (kaapi): roti and coffee!'],
    ['b', '<b>உப்பு</b> (uppu) garam. <b>சீனி</b> (siini) gula. Rasa dahulu sebelum menabur!|<b>உப்பு</b> (uppu) is salt. <b>சீனி</b> (siini) is sugar. Taste before you sprinkle!'],
    ['k', 'Mengapakah gula mempunyai dua nama dalam bahasa Tamil?|Why does sugar have two names in Tamil?', 'Penutur di tempat berbeza memilih perkataan berbeza. Di Malaysia சீனி biasa digunakan.|Speakers in different places choose different words. In Malaysia சீனி is common.'],
    ['j', '<b>தேநீர்</b> ialah teh dan <b>தண்ணீர்</b> ialah air. Kedua-duanya berakhir dengan “niir”.|<b>தேநீர்</b> is tea and <b>தண்ணீர்</b> is water. Both end in “niir”.'],
  ] };
})();
(function () {
  const I = PELBAGAI.isi;
  I['sekolah'] = { v: [
    ['Sekolah ialah <b>palli</b>.|School is <b>palli</b>.', '🏫 பள்ளி'],
    ['Isi beg kamu: <b>putthagam, pensil, peenaa</b>.|Fill your bag: <b>putthagam, pensil, peenaa</b>.', '📖 புத்தகம் · ✏️ பென்சில் · 🖊️ பேனா'],
    ['Guru ialah <b>aasiriyar</b> dan murid ialah <b>maanavar</b>.|A teacher is <b>aasiriyar</b> and a pupil is <b>maanavar</b>.', '👩‍🏫 ஆசிரியர் ⚖ 🧑‍🎓 மாணவர்'],
  ], c: [
    ['h', 'Sebut <b>வணக்கம் ஆசிரியர்</b> apabila bertemu guru bahasa Tamil.|Say <b>வணக்கம் ஆசிரியர்</b> when you meet a Tamil teacher.'],
    ['h', 'Label alat tulis kamu: <b>பென்சில்</b>, <b>பேனா</b>, <b>தாள்</b>.|Label your stationery: <b>பென்சில்</b>, <b>பேனா</b>, <b>தாள்</b>.'],
    ['p', '<b>மேசை</b> (meesai) hampir sama dengan <b>meja</b>.|<b>மேசை</b> (meesai) sounds close to <b>meja</b>, Malay for table.'],
    ['b', '<b>பை</b> (pai) beg. <b>கை</b> (kai) tangan. Pegang பை dengan கை!|<b>பை</b> (pai) is a bag. <b>கை</b> (kai) is a hand. Hold the பை with your கை!'],
    ['k', 'Mengapakah பென்சில் berbunyi seperti pensel?|Why does பென்சில் sound like pencil?', 'Perkataan itu dipinjam daripada bahasa Inggeris, sama seperti perkataan pensel.|The word was borrowed from English, just like the Malay word pensel.'],
    ['j', '<b>நூலகம்</b> perpustakaan, tempat meminjam buku. <b>வகுப்பு</b> kelas.|<b>நூலகம்</b> is a library, where you borrow books. <b>வகுப்பு</b> is a class.'],
  ] };
  I['rumah'] = { v: [
    ['Rumah ialah <b>viidu</b>.|A house is <b>viidu</b>.', '🏠 வீடு'],
    ['Pintu dan tingkap: <b>kadhavu, jannal</b>.|Door and window: <b>kadhavu, jannal</b>.', '🚪 கதவு ⚖ 🪟 ஜன்னல்'],
    ['<b>Arai</b> bermaksud bilik.|<b>Arai</b> means room.', '🍳 சமையலறை · 🛁 குளியலறை'],
  ], c: [
    ['h', 'Berjalan di dalam rumah dan sebut tiga benda: <b>கதவு, விளக்கு, கடிகாரம்</b>.|Walk around your home and name three things: <b>கதவு, விளக்கு, கடிகாரம்</b>.'],
    ['h', 'Hujan? Bawa <b>குடை</b> (kudai) sebelum keluar.|Is it raining? Take a <b>குடை</b> (kudai) before you go out.'],
    ['p', '<b>சாவி</b> (saavi) untuk kunci. Bayangkan bunyi kunci “saa-vi” berlaga.|<b>சாவி</b> (saavi) is a key. Imagine the keys jingling “saa-vi”.'],
    ['b', '<b>தட்டு</b> pinggan. <b>கரண்டி</b> sudu. Kedua-duanya di atas meja makan.|<b>தட்டு</b> is a plate. <b>கரண்டி</b> is a spoon. Both are on the dinner table.'],
    ['k', 'Mengapakah nama dapur dan bilik mandi mempunyai hujung yang sama?|Why do kitchen and bathroom end the same way?', 'Kedua-duanya berakhir dengan அறை, iaitu bilik: bilik memasak dan bilik mandi.|Both end in அறை, room: the cooking room and the bathing room.'],
    ['j', '<b>தொலைபேசி</b> telefon. <b>தொலைக்காட்சி</b> televisyen. Lihat hujungnya.|<b>தொலைபேசி</b> is a telephone. <b>தொலைக்காட்சி</b> is a television. Look at the endings.'],
  ] };
  I['alam'] = { v: [
    ['Matahari dan bulan: <b>suuriyan, nilaa</b>.|Sun and moon: <b>suuriyan, nilaa</b>.', '☀️ சூரியன் ⚖ 🌙 நிலா'],
    ['Hujan ialah <b>mazhai</b>.|Rain is <b>mazhai</b>.', '☁️ மேகம் → 🌧️ மழை'],
    ['Selepas hujan ada pelangi, <b>vaanavil</b>.|After rain comes a rainbow, <b>vaanavil</b>.', '🌧️ + ☀️ → 🌈 வானவில்'],
  ], c: [
    ['h', 'Lihat ke langit malam ini. Cari <b>நிலா</b> dan sebuah <b>நட்சத்திரம்</b>.|Look at the sky tonight. Find the <b>நிலா</b> and a <b>நட்சத்திரம்</b>.'],
    ['h', 'Apabila hujan turun, sebut <b>மழை பெய்கிறது</b> (mazhai peygiradhu).|When it rains, say <b>மழை பெய்கிறது</b> (mazhai peygiradhu).'],
    ['p', '<b>சூரியன்</b> (suuriyan) serupa dengan perkataan <b>suria</b>.|<b>சூரியன்</b> (suuriyan) is like <b>suria</b>, a Malay word for sun.'],
    ['b', '<b>கடல்</b> (kadal) laut. <b>ஆறு</b> (aaru) sungai.|<b>கடல்</b> (kadal) is the sea. <b>ஆறு</b> (aaru) is a river.'],
    ['k', 'Bagaimanakah kita tahu ஆறு bermaksud sungai atau enam?|How do we know if ஆறு means river or six?', 'Lihat perkataan lain dalam ayat. Jika kita mengira, maksudnya enam.|Look at the other words. If we are counting, it means six.'],
    ['j', '<b>மழை</b> hujan dan <b>மலை</b> gunung hanya berbeza pada huruf tengah: ழ dan ல.|<b>மழை</b> (rain) and <b>மலை</b> (mountain) differ only in one letter: ழ and ல.'],
  ] };
  I['kenderaan'] = { v: [
    ['Bas ialah <b>peerundhu</b>.|A bus is <b>peerundhu</b>.', '🚌 பேருந்து'],
    ['Di darat: <b>kaar, rayil, midhivandi</b>.|On land: <b>kaar, rayil, midhivandi</b>.', '🚗 கார் · 🚆 ரயில் · 🚲 மிதிவண்டி'],
    ['Di udara dan di laut: <b>vimaanam, kappal</b>.|In the air and at sea: <b>vimaanam, kappal</b>.', '✈️ விமானம் ⚖ 🚢 கப்பல்'],
  ], c: [
    ['h', 'Semasa dalam perjalanan, kira berapa <b>லாரி</b> dan berapa <b>பேருந்து</b> yang kamu nampak.|On a journey, count how many <b>லாரி</b> and <b>பேருந்து</b> you see.'],
    ['h', 'Beritahu kawan cara kamu ke sekolah dengan menunjuk gambar <b>கார்</b> atau <b>மிதிவண்டி</b>.|Show a friend how you get to school by pointing to <b>கார்</b> or <b>மிதிவண்டி</b>.'],
    ['p', '<b>கப்பல்</b> (kappal) hampir sama dengan <b>kapal</b>. Mudah diingat!|<b>கப்பல்</b> (kappal) is almost the same as <b>kapal</b>, Malay for ship.'],
    ['b', '<b>கப்பல்</b> kapal besar. <b>படகு</b> bot kecil.|<b>கப்பல்</b> is a large ship. <b>படகு</b> is a small boat.'],
    ['k', 'Mengapakah kereta mempunyai dua nama, கார் dan மகிழுந்து?|Why does car have two names, கார் and மகிழுந்து?', 'கார் dipinjam daripada bahasa Inggeris dan biasa digunakan. மகிழுந்து ialah perkataan formal.|கார் is borrowed from English and is common. மகிழுந்து is the formal word.'],
    ['j', '<b>ரயில்</b> kereta api, <b>லாரி</b> lori. Kedua-duanya kata pinjaman, jadi dengar bunyinya.|<b>ரயில்</b> is a train and <b>லாரி</b> is a lorry. Both are loan words, so listen for the sound.'],
  ] };
  I['hari'] = { v: [
    ['Semalam, hari ini, esok: <b>neetru, indru, naalai</b>.|Yesterday, today, tomorrow: <b>neetru, indru, naalai</b>.', 'நேற்று → இன்று → நாளை'],
    ['Hari Isnin ialah <b>thingal</b>.|Monday is <b>thingal</b>.', 'ஞாயிறு → திங்கள் 📅'],
    ['Tambah <b>kizhamai</b> untuk nama penuh hari.|Add <b>kizhamai</b> for the full day name.', 'வெள்ளி + கிழமை → 📅'],
  ], c: [
    ['h', 'Tulis hari dalam bahasa Tamil pada <b>jadual waktu</b> kelas kamu.|Write the days in Tamil on your class <b>timetable</b>.'],
    ['h', 'Setiap pagi tanya diri: <b>இன்று</b> hari apa? Kemudian sebut <b>நாளை</b>.|Each morning ask: what day is <b>இன்று</b>? Then say <b>நாளை</b>.'],
    ['p', '<b>சனி</b> (sani) ialah Sabtu. Hari sebelum Ahad, <b>ஞாயிறு</b>.|<b>சனி</b> (sani) is Saturday, the day before Sunday, <b>ஞாயிறு</b>.'],
    ['b', '<b>காலை</b> (kaalai) pagi. <b>மாலை</b> (maalai) petang. Huruf pertama sahaja berbeza.|<b>காலை</b> (kaalai) is morning. <b>மாலை</b> (maalai) is evening. Only the first letter differs.'],
    ['k', 'Mengapakah காலை dan மாலை juga muncul dalam ucapan salam?|Why do காலை and மாலை appear in greetings?', 'Kita menambah waktu di hadapan வணக்கம் untuk selamat pagi atau selamat petang.|We put the time before வணக்கம் to say good morning or good evening.'],
    ['j', '<b>நாளை</b> (naalai) esok, bukan <b>நேற்று</b> (neetru) semalam.|<b>நாளை</b> (naalai) is tomorrow, not <b>நேற்று</b> (neetru), yesterday.'],
  ] };
  I['sifat'] = { v: [
    ['Besar ialah <b>periya</b> dan kecil ialah <b>sinna</b>.|Big is <b>periya</b> and small is <b>sinna</b>.', '🐘 பெரிய ⚖ 🐁 சின்ன'],
    ['Kata sifat datang <b>dahulu</b>.|The describing word comes <b>first</b>.', 'பெரிய + வீடு → 🏠'],
    ['Panas dan sejuk: <b>suudaana, kulirndha</b>.|Hot and cold: <b>suudaana, kulirndha</b>.', '♨️ சூடான ⚖ 🧊 குளிர்ந்த'],
  ], c: [
    ['h', 'Tunjuk dua benda di dalam kelas dan sebut mana yang <b>பெரிய</b> dan mana yang <b>சின்ன</b>.|Point to two things in class and say which is <b>பெரிய</b> and which is <b>சின்ன</b>.'],
    ['h', 'Puji lukisan kawan dengan <b>அழகான</b> (azhagaana), iaitu cantik.|Praise a friend’s drawing with <b>அழகான</b> (azhagaana), beautiful.'],
    ['p', 'Belajar kata sifat secara berlawanan: <b>புதிய</b> baharu, <b>பழைய</b> lama.|Learn describing words as opposites: <b>புதிய</b> new, <b>பழைய</b> old.'],
    ['b', '<b>பெரிய வீடு</b> rumah besar. <b>சின்ன மீன்</b> ikan kecil. Coraknya sama.|<b>பெரிய வீடு</b> is a big house. <b>சின்ன மீன்</b> is a small fish. The pattern is the same.'],
    ['k', 'Mengapakah kita boleh membina banyak frasa daripada beberapa kata sifat?|Why can we build many phrases from a few describing words?', 'Tukar benda di belakangnya sahaja: buku baharu, rumah baharu, beg baharu.|Just change the thing after it: a new book, a new house, a new bag.'],
    ['j', '<b>பழைய</b> digunakan untuk benda lama, bukan untuk umur orang.|<b>பழைய</b> is for old things, not for a person’s age.'],
  ] };
  I['ini'] = { v: [
    ['<b>Idhu</b> untuk benda dekat.|<b>Idhu</b> is for something near.', '👇 இது 📖'],
    ['<b>Adhu</b> untuk benda jauh.|<b>Adhu</b> is for something far.', '👉 அது 🐱'],
    ['Tanya dengan <b>enna</b>.|Ask with <b>enna</b>.', 'இது + என்ன? → ❓'],
  ], c: [
    ['h', 'Tunjuk benda di meja dan tanya kawan: <b>இது என்ன?</b> Kawan menjawab dengan nama benda.|Point to things on your desk and ask a friend, <b>இது என்ன?</b> They answer with the name.'],
    ['h', 'Perkenalkan guru kepada ibu: <b>இவர் என் ஆசிரியர்</b>.|Introduce your teacher to your mother: <b>இவர் என் ஆசிரியர்</b>.'],
    ['p', '<b>i</b> untuk ini, <b>a</b> untuk yang jauh. Bunyi pertama memberi petunjuk.|<b>i</b> is for this, <b>a</b> is for that. The first sound is the clue.'],
    ['b', '<b>இது</b> untuk benda dan haiwan. <b>இவர்</b> untuk orang yang dihormati.|<b>இது</b> is for things and animals. <b>இவர்</b> is for people, with respect.'],
    ['k', 'Mengapakah tiada perkataan “ialah” dalam ayat இது என் வீடு?|Why is there no word for “is” in இது என் வீடு?', 'Bahasa Tamil tidak memerlukannya, sama seperti “ini rumah saya” dalam bahasa Melayu.|Tamil does not need it, just like Malay “ini rumah saya”.'],
    ['j', '<b>ஒரு</b> (oru) bermaksud satu atau sebuah. Jangan keliru dengan <b>ஒன்று</b> ketika mengira.|<b>ஒரு</b> (oru) means a or one before a noun. When counting, say <b>ஒன்று</b>.'],
  ] };
  I['kenal'] = { v: [
    ['Tanya nama: <b>ungal peyar enna?</b>|Ask a name: <b>ungal peyar enna?</b>', '❓ உங்கள் பெயர் என்ன?'],
    ['Jawab: <b>en peyar</b>, kemudian nama kamu.|Answer: <b>en peyar</b>, then your name.', 'என் பெயர் + அலி'],
    ['Beritahu <b>umur</b> kamu.|Tell your <b>age</b>.', 'எனக்கு + எட்டு + வயது → 8 🎂'],
  ], c: [
    ['h', 'Rakam diri memperkenalkan nama dengan <b>என் பெயர் …</b> dan dengar semula.|Record yourself saying <b>என் பெயர் …</b> with your name, and listen back.'],
    ['h', 'Beritahu kawan baharu bahawa kamu tahu sedikit bahasa Tamil: <b>எனக்குக் கொஞ்சம் தமிழ் தெரியும்</b>.|Tell a new friend you know a little Tamil: <b>எனக்குக் கொஞ்சம் தமிழ் தெரியும்</b>.'],
    ['p', 'Tukar <b>nombor</b> di tengah sahaja untuk menyebut umur yang lain.|Change only the <b>number</b> in the middle to say a different age.'],
    ['b', '<b>உங்கள்</b> anda punya. <b>என்</b> saya punya.|<b>உங்கள்</b> is your. <b>என்</b> is my.'],
    ['k', 'Mengapakah ada மாணவன் dan மாணவி?|Why are there both மாணவன் and மாணவி?', 'மாணவன் untuk murid lelaki dan மாணவி untuk murid perempuan. மாணவர் ialah bentuk yang sopan.|மாணவன் is for a boy and மாணவி is for a girl. மாணவர் is the polite form.'],
    ['j', 'Jangan guna <b>என்</b> apabila bertanya nama orang lain. Guna உங்கள்.|Do not use <b>என்</b> when asking someone else’s name. Use உங்கள்.'],
  ] };
  I['mahu'] = { v: [
    ['Saya mahu: <b>enakku … veendum</b>.|I want: <b>enakku … veendum</b>.', 'எனக்குத் + தண்ணீர் 💧 + வேண்டும்'],
    ['Saya suka: <b>enakku … pidikkum</b>.|I like: <b>enakku … pidikkum</b>.', 'எனக்கு + மாம்பழம் 🥭 + பிடிக்கும்'],
    ['Tidak suka: <b>pidikkaadhu</b>.|Do not like: <b>pidikkaadhu</b>.', 'suka: பிடிக்கும் 👍 ⚖ tidak: பிடிக்காது 👎|like: பிடிக்கும் 👍 ⚖ not: பிடிக்காது 👎'],
  ], c: [
    ['h', 'Main kedai di rumah. Pelanggan berkata <b>வேண்டும்</b> dan penjual memberi barang.|Play shop at home. The customer says <b>வேண்டும்</b> and the seller hands it over.'],
    ['h', 'Buat carta kelas: siapa yang suka <b>பூனை</b> dan siapa yang tidak.|Make a class chart: who likes <b>பூனை</b> and who does not.'],
    ['p', 'Bayangkan <b>sandwic</b>: எனக்கு roti atas, benda di tengah, வேண்டும் roti bawah.|Think of a <b>sandwich</b>: எனக்கு on top, the thing in the middle, வேண்டும் at the bottom.'],
    ['b', '<b>வேண்டும்</b> mahu sekarang. <b>பிடிக்கும்</b> suka selalu.|<b>வேண்டும்</b> is want now. <b>பிடிக்கும்</b> is like in general.'],
    ['k', 'Mengapakah kadang-kadang ada huruf tambahan pada எனக்கு?|Why does எனக்கு sometimes have an extra letter?', 'Huruf itu menyambung bunyi ke perkataan seterusnya. Maksudnya tidak berubah.|It links the sound to the next word. The meaning does not change.'],
    ['j', 'Benda berada di <b>tengah</b>, bukan di hujung ayat seperti dalam bahasa Melayu.|The thing goes in the <b>middle</b>, not at the end as in Malay and English.'],
  ] };
  I['mana'] = { v: [
    ['Tiga tempat: <b>ingee, angee, engee</b>.|Three places: <b>ingee, angee, engee</b>.', 'இங்கே 👇 · அங்கே 👉 · எங்கே ❓'],
    ['Letak <b>engee</b> di hujung soalan.|Put <b>engee</b> at the end of the question.', 'பள்ளி 🏫 + எங்கே?'],
    ['Kanan dan kiri: <b>valadhu, idadhu</b>.|Right and left: <b>valadhu, idadhu</b>.', '⬅️ இடது ⚖ வலது ➡️'],
  ], c: [
    ['h', 'Sorokkan mainan. Kawan bertanya <b>எங்கே?</b> dan kamu menunjuk arah.|Hide a toy. Your friend asks <b>எங்கே?</b> and you point the way.'],
    ['h', 'Soalan yang berguna ketika berjalan: <b>கழிப்பறை எங்கே?</b> Di manakah tandas?|A useful question on a trip: <b>கழிப்பறை எங்கே?</b> Where is the toilet?'],
    ['p', '<b>இ</b> dekat, <b>அ</b> jauh, <b>எ</b> bertanya. Tiga huruf, tiga maksud.|<b>இ</b> is near, <b>அ</b> is far, <b>எ</b> asks. Three letters, three meanings.'],
    ['b', '<b>மேலே</b> (meelee) di atas. <b>கீழே</b> (kiizhee) di bawah.|<b>மேலே</b> (meelee) is above. <b>கீழே</b> (kiizhee) is below.'],
    ['k', 'Mengapakah app menggunakan இருக்கிறது dan இருக்கிறார்?|Why does the app use both இருக்கிறது and இருக்கிறார்?', 'இருக்கிறது untuk benda dan haiwan. இருக்கிறார் untuk orang yang dihormati seperti ibu.|இருக்கிறது is for things and animals. இருக்கிறார் is for a respected person such as mother.'],
    ['j', '<b>இடது</b> kiri dan <b>வலது</b> kanan. Angkat tangan sambil menyebutnya.|<b>இடது</b> is left and <b>வலது</b> is right. Raise that hand as you say it.'],
  ] };
  I['buat'] = { v: [
    ['Kata kerja pendek: <b>vaa, poo, paar</b>.|Short action words: <b>vaa, poo, paar</b>.', 'வா 🙋 · போ 🚶 · பார் 👀'],
    ['Kata kerja duduk di <b>hujung</b> ayat.|The verb sits at the <b>end</b>.', 'நான் + தண்ணீர் 💧 + குடிக்கிறேன்'],
    ['Tambah <b>ungal</b> untuk lebih sopan.|Add <b>ungal</b> to be polite.', 'சாப்பிடு → சாப்பிடுங்கள் 🍽️'],
  ], c: [
    ['h', 'Main arahan: kawan berkata <b>ஓடு</b> dan kamu berlari, <b>தூங்கு</b> dan kamu berpura-pura tidur.|Play commands: a friend says <b>ஓடு</b> and you run, <b>தூங்கு</b> and you pretend to sleep.'],
    ['h', 'Jemput nenek makan dengan sopan: <b>சாப்பிடுங்கள்</b>.|Politely invite Grandma to eat: <b>சாப்பிடுங்கள்</b>.'],
    ['p', '<b>பாடு</b> nyanyi dan <b>ஓடு</b> lari mempunyai hujung yang sama. Nyanyi sambil berlari!|<b>பாடு</b> (sing) and <b>ஓடு</b> (run) end the same way. Sing as you run!'],
    ['b', '<b>படி</b> baca. <b>குடி</b> minum. Lihat huruf pertama.|<b>படி</b> is read. <b>குடி</b> is drink. Look at the first letter.'],
    ['k', 'Mengapakah ayat “saya minum air” berakhir dengan minum dalam bahasa Tamil?|Why does “I drink water” end with drink in Tamil?', 'Susunan ayat Tamil ialah pelaku, benda, kemudian perbuatan.|Tamil word order is the doer, the thing, then the action.'],
    ['j', 'Jangan guna <b>வா</b> yang pendek kepada guru. Kata <b>வாருங்கள்</b>.|Do not use the short <b>வா</b> to a teacher. Say <b>வாருங்கள்</b>.'],
  ] };
  I['bual'] = { v: [
    ['Mulakan perbualan dengan <b>vanakkam</b>.|Start a chat with <b>vanakkam</b>.', '👋 வணக்கம் → 😊'],
    ['Tanya khabar, kemudian jawab <b>naan nalam</b>.|Ask how they are, then answer <b>naan nalam</b>.', '🤔 → நான் நலம் 👍'],
    ['Di kedai, tanya harga: <b>idhu evvalavu?</b>|At a shop, ask the price: <b>idhu evvalavu?</b>', '🍌 இது எவ்வளவு? → ஐந்து ரிங்கிட் 💵'],
  ], c: [
    ['h', 'Berlatih satu perbualan pendek setiap hari dengan kawan, kemudian <b>tukar watak</b>.|Practise one short chat a day with a friend, then <b>swap roles</b>.'],
    ['h', 'Di pasar, cuba tanya <b>இது எவ்வளவு?</b> Senyum dan dengar nombornya.|At the market, try <b>இது எவ்வளவு?</b> Smile and listen for the number.'],
    ['p', 'Hafal perbualan sebagai <b>blok ayat</b>, bukan perkataan satu demi satu.|Learn a chat in <b>whole sentences</b>, not word by word.'],
    ['b', '<b>என்ன</b> (enna) apa. <b>எவ்வளவு</b> (evvalavu) berapa.|<b>என்ன</b> (enna) is what. <b>எவ்வளவு</b> (evvalavu) is how much.'],
    ['k', 'Mengapakah kita tidak perlu takut tersilap?|Why should we not be afraid of mistakes?', 'Penutur asli gembira apabila kita mencuba, dan kesilapan membantu kita belajar.|Native speakers are happy when we try, and mistakes help us learn.'],
    ['j', 'Selepas menjawab <b>நான் நலம்</b>, jangan lupa <b>நன்றி</b>.|After <b>நான் நலம்</b>, do not forget <b>நன்றி</b>.'],
  ] };
})();
