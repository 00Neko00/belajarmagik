/* JepunMagik (BM|English). Perkataan Jepun dan romaji mengikut senarai kata app. Perlu semakan guru bahasa Jepun. App ini memanggil pelajar "awak". */
(function () {
  const I = PELBAGAI.isi;
  I['mula'] = { v: [
    ['Bahasa Jepun ada <b>tiga jenis tulisan</b>.|Japanese has <b>three kinds of writing</b>.', 'あ Hiragana · ア Katakana · 山 Kanji'],
    ['Helo ialah <b>konnichiwa</b>.|Hello is <b>konnichiwa</b>.', '👋 こんにちは'],
    ['Terima kasih ialah <b>arigato</b>.|Thank you is <b>arigato</b>.', '🙏 ありがとう'],
  ], c: [
    ['h', 'Cari tulisan Jepun di rumah: pada bungkusan makanan, permainan atau kartun. Yang mana <b>hiragana</b> dan yang mana <b>kanji</b>?|Look for Japanese writing at home: on food packets, games or cartoons. Which is <b>hiragana</b> and which is <b>kanji</b>?'],
    ['h', 'Jawab soalan mudah hari ini dengan <b>はい</b> (hai) atau <b>いいえ</b> (iie).|Answer easy questions today with <b>はい</b> (hai) or <b>いいえ</b> (iie).'],
    ['p', 'Hiragana nampak <b>bulat dan lembut</b>. Katakana nampak <b>lurus dan tajam</b>.|Hiragana looks <b>round and soft</b>. Katakana looks <b>straight and sharp</b>.'],
    ['b', '<b>はい</b> ya. <b>いいえ</b> tidak, dengan bunyi i yang panjang.|<b>はい</b> is yes. <b>いいえ</b> is no, with a long i sound.'],
    ['k', 'Mengapakah kita belajar hiragana dahulu?|Why do we learn hiragana first?', 'Hiragana digunakan untuk perkataan Jepun, dan semua bunyi boleh ditulis dengannya.|It is used for Japanese words, and every sound can be written with it.'],
    ['j', 'Garis di atas huruf seperti <b>ō</b> bermaksud bunyi panjang, bukan hiasan.|A line on a letter such as <b>ō</b> means a long sound. It is not decoration.'],
  ] };
  I['h1'] = { v: [
    ['Lima vokal: <b>a, i, u, e, o</b>.|Five vowels: <b>a, i, u, e, o</b>.', 'あ · い · う · え · お'],
    ['Tambah k: <b>ka, ki, ku, ke, ko</b>.|Add k: <b>ka, ki, ku, ke, ko</b>.', 'か · き · く · け · こ'],
    ['Sekarang baca <b>aka</b> dan <b>ao</b>.|Now read <b>aka</b> and <b>ao</b>.', '🔴 あか · 🔵 あお'],
  ], c: [
    ['h', 'Nyanyikan <b>a i u e o</b> mengikut lagu kegemaran awak semasa menyikat rambut.|Sing <b>a i u e o</b> to your favourite tune while you comb your hair.'],
    ['h', 'Tulis <b>き</b> (ki) dengan lidi pada tanah di bawah pokok. Perkataan ki bermaksud pokok!|Write <b>き</b> (ki) with a stick in the soil under a tree. The word ki means tree!'],
    ['p', 'Buat kad kecil. Satu sisi huruf, satu sisi lagi <b>gambar</b> untuk mengingatnya.|Make small cards. Put the letter on one side and a <b>picture</b> to remember it on the other.'],
    ['b', '<b>あ</b> ada garis melintang dan gelung besar. <b>お</b> ada titik kecil di kanan.|<b>あ</b> has a cross and a big loop. <b>お</b> has a small dash on the right.'],
    ['k', 'Mengapakah か dibaca ka dan bukan k sahaja?|Why is か read ka and not just k?', 'Setiap hiragana ialah satu suku kata yang lengkap.|Each hiragana is a whole syllable.'],
    ['j', '<b>い</b> (i) dua garis yang terpisah. <b>こ</b> (ko) dua garis atas dan bawah.|<b>い</b> (i) is two strokes side by side. <b>こ</b> (ko) is one above the other.'],
  ] };
  I['h2'] = { v: [
    ['Baris s: <b>sa, shi, su, se, so</b>.|The s row: <b>sa, shi, su, se, so</b>.', 'さ · し · す · せ · そ'],
    ['Baris t: <b>ta, chi, tsu, te, to</b>.|The t row: <b>ta, chi, tsu, te, to</b>.', 'た · ち · つ · て · と'],
    ['Awak sudah boleh membaca <b>sushi</b>!|You can already read <b>sushi</b>!', 'す + し → 🍣 すし'],
  ], c: [
    ['h', 'Lihat bulan malam ini dan sebut <b>つき</b> (tsuki).|Look at the moon tonight and say <b>つき</b> (tsuki).'],
    ['h', 'Semasa memakai kasut, sebut <b>くつ</b> (kutsu).|When you put on your shoes, say <b>くつ</b> (kutsu).'],
    ['p', 'Bunyi <b>tsu</b> sama seperti di awal perkataan <b>tsunami</b>.|The sound <b>tsu</b> is the one at the start of <b>tsunami</b>.'],
    ['b', '<b>さ</b> satu garis melintang. <b>き</b> dua garis melintang.|<b>さ</b> has one cross line. <b>き</b> has two.'],
    ['k', 'Mengapakah tiga huruf dalam kumpulan ini istimewa?|Why are three letters in this group special?', 'Bunyinya shi, chi dan tsu, bukan si, ti dan tu.|They sound like shi, chi and tsu, not si, ti and tu.'],
    ['j', '<b>かさ</b> (kasa) payung. <b>たこ</b> (tako) sotong kurita. Baca kedua-dua suku kata.|<b>かさ</b> (kasa) is an umbrella. <b>たこ</b> (tako) is an octopus. Read both syllables.'],
  ] };
  I['h3'] = { v: [
    ['Kucing ialah <b>neko</b>.|Cat is <b>neko</b>.', 'ね + こ → 🐱 ねこ'],
    ['Anjing ialah <b>inu</b>.|Dog is <b>inu</b>.', 'い + ぬ → 🐶 いぬ'],
    ['Untuk <b>fu</b>, tiup perlahan-lahan.|For <b>fu</b>, blow gently.', 'ふ → 🚢 ふね'],
  ], c: [
    ['h', 'Lihat bintang dan sebut <b>ほし</b> (hoshi). Berapa banyak yang awak nampak?|Look at the stars and say <b>ほし</b> (hoshi). How many can you see?'],
    ['h', 'Beri nama Jepun kepada anak patung kucing awak: <b>ねこ</b> (neko).|Give your toy cat a Japanese name: <b>ねこ</b> (neko).'],
    ['p', 'Letak tangan di hadapan mulut semasa menyebut <b>ふ</b>. Awak akan rasa angin.|Hold your hand in front of your mouth for <b>ふ</b>. You will feel a little wind.'],
    ['b', '<b>ぬ</b> dan <b>め</b> hampir sama. ぬ ada gelung kecil di hujung.|<b>ぬ</b> and <b>め</b> look alike. ぬ has a small loop at the end.'],
    ['k', 'Mengapakah は dan ほ mudah tertukar?|Why are は and ほ easy to mix up?', 'Bentuknya hampir sama, tetapi ほ ada satu lagi garis di atas.|They are almost the same, but ほ has one more line on top.'],
    ['j', '<b>はな</b> (hana) bunga, <b>はこ</b> (hako) kotak. Lihat huruf kedua.|<b>はな</b> (hana) is a flower and <b>はこ</b> (hako) is a box. Look at the second letter.'],
  ] };
  I['h4'] = { v: [
    ['Mata ialah <b>me</b>, telinga ialah <b>mimi</b>.|Eye is <b>me</b>, ear is <b>mimi</b>.', '👁️ め · 👂 みみ'],
    ['Gunung <b>yama</b>, laut <b>umi</b>.|Mountain is <b>yama</b>, sea is <b>umi</b>.', '⛰️ やま ⚖ 🌊 うみ'],
    ['Baris ya hanya ada <b>tiga huruf</b>.|The ya row has only <b>three letters</b>.', 'や · ゆ · よ'],
  ], c: [
    ['h', 'Pagi ini, ceritakan <b>ゆめ</b> (yume), mimpi awak, kepada seseorang.|This morning, tell someone about your <b>ゆめ</b> (yume), your dream.'],
    ['h', 'Pegang telinga dan sebut <b>みみ</b> (mimi). Dua telinga, dua bunyi mi!|Hold your ears and say <b>みみ</b> (mimi). Two ears, two mi sounds!'],
    ['p', 'Perkataan yang <b>berulang</b> mudah diingat: mimi telinga, momo pic.|Words that <b>repeat</b> are easy to remember: mimi ear, momo peach.'],
    ['b', '<b>やま</b> gunung untuk didaki. <b>へや</b> bilik untuk berehat.|<b>やま</b> is a mountain to climb. <b>へや</b> is a room to rest in.'],
    ['k', 'Mengapakah tiada yi dan ye dalam baris や?|Why is there no yi or ye in the や row?', 'Bahasa Jepun hari ini tidak menggunakan dua bunyi itu, jadi hurufnya tiada.|Modern Japanese does not use those two sounds, so it has no letters for them.'],
    ['j', '<b>うま</b> (uma) kuda. <b>うみ</b> (umi) laut. Hanya vokal akhir berbeza.|<b>うま</b> (uma) is a horse. <b>うみ</b> (umi) is the sea. Only the last vowel differs.'],
  ] };
  I['h5'] = { v: [
    ['Bunyi r Jepun sangat <b>ringan</b>.|The Japanese r is very <b>light</b>.', 'ら · り · る · れ · ろ'],
    ['Bunga sakura: <b>sakura</b>.|Cherry blossom: <b>sakura</b>.', 'さ + く + ら → 🌸 さくら'],
    ['Buku ialah <b>hon</b>, dengan bunyi n di hujung.|Book is <b>hon</b>, with n at the end.', 'ほ + ん → 📖 ほん'],
  ], c: [
    ['h', 'Lihat burung di luar dan sebut <b>とり</b> (tori).|Look for a bird outside and say <b>とり</b> (tori).'],
    ['h', 'Main “<b>しりとり</b>”: perkataan baharu bermula dengan suku kata akhir perkataan tadi. Kalau perkataan awak berakhir dengan ん, awak kalah!|Play <b>しりとり</b>: start a new word with the last syllable. End with ん and you lose!'],
    ['p', 'Sentuh lelangit dengan hujung lidah <b>sekejap sahaja</b> untuk bunyi ra.|Tap the roof of your mouth <b>just once</b> for ra.'],
    ['b', '<b>る</b> ada gelung di hujung. <b>ろ</b> tiada gelung.|<b>る</b> has a loop at the end. <b>ろ</b> has none.'],
    ['k', 'Mengapakah ada dua huruf untuk bunyi o, iaitu お dan を?|Why are there two letters for o, お and を?', 'を digunakan dalam ayat sahaja, selepas benda yang kita buat.|を is used only in sentences, after the thing we act on.'],
    ['j', '<b>さる</b> (saru) monyet, <b>そら</b> (sora) langit, <b>よる</b> (yoru) malam.|<b>さる</b> (saru) is a monkey, <b>そら</b> (sora) the sky, <b>よる</b> (yoru) the night.'],
  ] };
  I['h6'] = { v: [
    ['Dua titik menukar <b>ka</b> menjadi <b>ga</b>.|Two dots change <b>ka</b> into <b>ga</b>.', 'か + ゛ → が'],
    ['Bulatan kecil menukar <b>ha</b> menjadi <b>pa</b>.|A small circle changes <b>ha</b> into <b>pa</b>.', 'は + ゜ → ぱ'],
    ['Epal ialah <b>ringo</b>, telur ialah <b>tamago</b>.|Apple is <b>ringo</b>, egg is <b>tamago</b>.', '🍎 りんご · 🥚 たまご'],
  ], c: [
    ['h', 'Minum segelas air dan sebut <b>みず</b> (mizu).|Drink a glass of water and say <b>みず</b> (mizu).'],
    ['h', 'Tulis surat pendek kepada datuk atau nenek. Surat ialah <b>てがみ</b> (tegami).|Write a short letter to a grandparent. A letter is <b>てがみ</b> (tegami).'],
    ['p', 'Letak tangan di leher. Untuk <b>ga, za, da, ba</b> awak akan rasa getaran.|Put a hand on your throat. For <b>ga, za, da, ba</b> you feel it buzz.'],
    ['b', '<b>かき</b> tanpa titik dan <b>かぎ</b> (kagi) dengan titik. かぎ ialah kunci.|Compare <b>かき</b> without dots and <b>かぎ</b> (kagi) with dots. かぎ is a key.'],
    ['k', 'Mengapakah kumpulan は istimewa?|Why is the は group special?', 'Ia boleh menerima dua titik (ba) dan juga bulatan (pa).|It can take two dots (ba) and also a circle (pa).'],
    ['j', '<b>かばん</b> (kaban) beg dan <b>ぶどう</b> (budō) anggur. Jangan tinggalkan titiknya!|<b>かばん</b> (kaban) is a bag and <b>ぶどう</b> (budō) is grapes. Do not leave out the dots!'],
  ] };
  I['h7'] = { v: [
    ['Huruf kecil <b>bergabung</b> menjadi satu bunyi.|A small letter <b>joins</b> into one sound.', 'き + ゃ → きゃ kya'],
    ['Huruf tsu kecil bermaksud <b>berhenti sekejap</b>.|A small tsu means a <b>short stop</b>.', 'がっこう 🏫 → gak·kō'],
    ['Teh ialah <b>ocha</b>, susu ialah <b>gyunyu</b>.|Tea is <b>ocha</b>, milk is <b>gyunyu</b>.', '🍵 おちゃ · 🥛 ぎゅうにゅう'],
  ], c: [
    ['h', 'Tepuk mengikut rentak <b>がっこう</b>: ga, berhenti, ko, o. Empat ketukan!|Clap <b>がっこう</b>: ga, rest, ko, o. Four beats!'],
    ['h', 'Ambil <b>しゃしん</b> (shashin), gambar foto, sesuatu yang bernama Jepun yang awak tahu.|Take a <b>しゃしん</b> (shashin), a photo, of something you can name in Japanese.'],
    ['p', 'Lihat <b>saiz</b> huruf. ゃ kecil duduk rapat dengan huruf sebelumnya.|Check the <b>size</b>. A small ゃ sits close to the letter before it.'],
    ['b', '<b>きや</b> dua ketukan, ki-ya. <b>きゃ</b> satu ketukan, kya.|<b>きや</b> is two beats, ki-ya. <b>きゃ</b> is one beat, kya.'],
    ['k', 'Mengapakah がっこう ada う di hujung?|Why does がっこう end in う?', 'う memanjangkan bunyi o di hadapannya, jadi kita baca kō.|The う makes the o before it longer, so we read kō.'],
    ['j', '<b>きって</b> (kitte) ialah setem. Tanpa berhenti, bunyinya menjadi perkataan lain.|<b>きって</b> (kitte) is a stamp. Without the stop it sounds like another word.'],
  ] };
  I['k1'] = { v: [
    ['Katakana untuk <b>perkataan pinjaman</b>.|Katakana is for <b>borrowed words</b>.', '🍰 ケーキ · 🍨 アイス'],
    ['Garis ini <b>memanjangkan</b> bunyi.|This line makes a sound <b>longer</b>.', 'ケ + ー + キ → ケーキ'],
    ['Setiap katakana ada <b>kembar</b> hiragana.|Every katakana has a hiragana <b>twin</b>.', 'か → カ · き → キ · う → ウ'],
  ], c: [
    ['h', 'Teka tanpa melihat jawapan: <b>テスト</b> (tesuto). Awak buat ini di sekolah!|Guess without looking: <b>テスト</b> (tesuto). You do this at school!'],
    ['h', 'Main padanan kembar: susun kad <b>か dan カ</b>, <b>き dan キ</b>.|Play twin match: pair the cards <b>か and カ</b>, <b>き and キ</b>.'],
    ['p', 'Mulakan dengan kembar yang serupa: <b>か カ</b>, <b>き キ</b>, <b>せ セ</b>.|Start with twins that look alike: <b>か カ</b>, <b>き キ</b>, <b>せ セ</b>.'],
    ['b', '<b>シ</b> (shi) garis kecilnya mendatar. <b>ツ</b> (tsu) garis kecilnya menegak.|<b>シ</b> (shi) has flat little strokes. <b>ツ</b> (tsu) has upright little strokes.'],
    ['k', 'Mengapakah “taxi” menjadi タクシー (takushī)?|Why does “taxi” become タクシー (takushī)?', 'Bahasa Jepun membina perkataan daripada suku kata, jadi vokal ditambah di antara konsonan.|Japanese builds words from syllables, so vowels are added between consonants.'],
    ['j', 'Garis <b>ー</b> bukan huruf satu 一. Ia hanya memanjangkan bunyi.|The line <b>ー</b> is not the number 一. It only makes the sound longer.'],
  ] };
  I['k2'] = { v: [
    ['Perkataan <b>tomato</b> sama sahaja!|The word <b>tomato</b> stays the same!', 'ト + マ + ト → 🍅 トマト'],
    ['Buku nota ialah <b>noto</b>.|A notebook is <b>noto</b>.', '📓 ノート'],
    ['Kopi ialah <b>kohi</b>.|Coffee is <b>kohi</b>.', '☕ コーヒー'],
  ], c: [
    ['h', 'Tulis <b>ノート</b> pada kulit buku nota awak.|Write <b>ノート</b> on the cover of your notebook.'],
    ['h', 'Baca <b>トマト</b> dari kiri dan dari kanan. Sama sahaja!|Read <b>トマト</b> from the left and from the right. It is the same!'],
    ['p', 'Huruf <b>へ</b> dan <b>ヘ</b> hampir serupa. Belajar satu, dapat dua.|<b>へ</b> and <b>ヘ</b> are nearly the same. Learn one and get two.'],
    ['b', '<b>マ</b> (ma) dan <b>ム</b> (mu). Kedua-duanya bersudut tajam, tetapi arahnya berbeza.|<b>マ</b> (ma) and <b>ム</b> (mu) both have a sharp corner, but they point different ways.'],
    ['k', 'Mengapakah “knife” menjadi ナイフ (naifu)?|Why does “knife” become ナイフ (naifu)?', 'Huruf k tidak berbunyi dalam bahasa Inggeris, dan bahasa Jepun mengikut bunyi, bukan ejaan.|The k is silent in English, and Japanese follows the sound, not the spelling.'],
    ['j', '<b>ヌ</b> (nu) dan <b>メ</b> (me). ヌ ada garis tambahan di atas.|<b>ヌ</b> (nu) and <b>メ</b> (me): ヌ has an extra line on top.'],
  ] };
  I['k3'] = { v: [
    ['Roti ialah <b>pan</b>.|Bread is <b>pan</b>.', 'パ + ン → 🍞 パン'],
    ['Televisyen ialah <b>terebi</b>.|Television is <b>terebi</b>.', '📺 テレビ'],
    ['Titik ajaib juga ada dalam <b>katakana</b>.|The magic dots work in <b>katakana</b> too.', 'ハ → バ → パ'],
  ], c: [
    ['h', 'Sediakan sarapan dan sebut <b>パン</b> (pan) serta <b>バナナ</b> (banana).|Get breakfast ready and say <b>パン</b> (pan) and <b>バナナ</b> (banana).'],
    ['h', 'Tekan loceng pintu olok-olok dan sebut <b>ドア</b> (doa), pintu.|Ring a pretend doorbell and say <b>ドア</b> (doa), door.'],
    ['p', 'Perkataan panjang <b>dipendekkan</b>: television menjadi terebi.|Long words get <b>shortened</b>: television becomes terebi.'],
    ['b', '<b>ン</b> (n) ditulis dari bawah ke atas. <b>ソ</b> (so) dari atas ke bawah.|<b>ン</b> (n) is written upwards. <b>ソ</b> (so) is written downwards.'],
    ['k', 'Mengapakah singa ialah ライオン (raion)?|Why is a lion ライオン (raion)?', 'Tiada bunyi l dalam bahasa Jepun, jadi l diganti dengan baris ラ.|Japanese has no l sound, so the ラ row is used instead.'],
    ['j', '<b>バス</b> (basu) ialah bas. <b>パス</b> dengan bulatan berbunyi pasu.|<b>バス</b> (basu) is a bus. <b>パス</b>, with a circle, sounds like pasu.'],
  ] };
  I['k4'] = { v: [
    ['Teka perkataan ini: <b>jusu</b>.|Guess this word: <b>jusu</b>.', 'ジュース → 🧃'],
    ['Bola sepak ialah <b>sakka</b>.|Football is <b>sakka</b>.', '⚽ サッカー'],
    ['Katil ialah <b>beddo</b>.|Bed is <b>beddo</b>.', '🛏️ ベッド'],
  ], c: [
    ['h', 'Main detektif bunyi: baca kuat-kuat <b>チョコレート</b> dan teka. Petunjuk: manis!|Be a sound detective: read <b>チョコレート</b> aloud and guess. Clue: it is sweet!'],
    ['h', 'Lukis <b>ロボット</b> (robotto) yang menaiki <b>ロケット</b> (roketto).|Draw a <b>ロボット</b> (robotto) riding a <b>ロケット</b> (roketto).'],
    ['p', 'Sebut perkataan itu <b>perlahan, kemudian laju</b>. Maksudnya sering muncul sendiri.|Say the word <b>slowly, then fast</b>. The meaning often pops out.'],
    ['b', '<b>コップ</b> (koppu) gelas atau cawan. <b>カップケーキ</b> (kappukēki) kek cawan.|<b>コップ</b> (koppu) is a glass or cup. <b>カップケーキ</b> (kappukēki) is a cupcake.'],
    ['k', 'Mengapakah ada ッ kecil dalam ベッド?|Why is there a small ッ in ベッド?', 'ッ menunjukkan berhenti sekejap sebelum bunyi do.|The small ッ shows a short stop before do.'],
    ['j', 'Tidak semua katakana daripada bahasa Inggeris. <b>パン</b> datang daripada bahasa Portugis.|Not every katakana word is from English. <b>パン</b> came from Portuguese.'],
  ] };
  I['k5'] = { v: [
    ['Malaysia ialah <b>Mareshia</b>.|Malaysia is <b>Mareshia</b>.', '🇲🇾 マレーシア'],
    ['Nama awak boleh ditulis mengikut <b>bunyi</b>.|Your name is written by its <b>sound</b>.', 'Sara → サラ · Kumar → クマール'],
    ['Bunyi l ditulis dengan <b>baris ra</b>.|The l sound uses the <b>ra row</b>.', 'l → ラ · リ · ル · レ · ロ'],
  ], c: [
    ['h', 'Buat tanda nama untuk pintu bilik awak dalam <b>katakana</b>.|Make a <b>katakana</b> name sign for your bedroom door.'],
    ['h', 'Lihat glob dan tunjuk <b>タイ</b>, <b>インド</b> dan <b>シンガポール</b>.|Look at a globe and point to <b>タイ</b>, <b>インド</b> and <b>シンガポール</b>.'],
    ['p', 'Pecahkan nama kepada <b>suku kata</b> dahulu: A-mi-r, kemudian cari hurufnya.|Break your name into <b>syllables</b> first: A-mi-r, then find the letters.'],
    ['b', '<b>インド</b> India. <b>インドネシア</b> Indonesia. Baca sampai habis!|<b>インド</b> is India. <b>インドネシア</b> is Indonesia. Read to the end!'],
    ['k', 'Mengapakah satu nama boleh ada beberapa ejaan katakana?|Why can one name have several katakana spellings?', 'Kita memadankan bunyi yang paling hampir, dan kadang-kadang ada lebih daripada satu pilihan.|We match the closest sounds, and sometimes there is more than one choice.'],
    ['j', '<b>イギリス</b> (Igirisu) ialah United Kingdom. Bunyinya tidak sama dengan nama Inggerisnya.|<b>イギリス</b> (Igirisu) is the United Kingdom. It does not sound like the English name.'],
  ] };
  I['nombor'] = { v: [
    ['Satu, dua, tiga: <b>ichi, ni, san</b>.|One, two, three: <b>ichi, ni, san</b>.', '1 いち · 2 に · 3 さん'],
    ['Sebelas ialah sepuluh dan satu: <b>juichi</b>.|Eleven is ten and one: <b>juichi</b>.', 'じゅう + いち → 11 じゅういち'],
    ['Dua puluh ialah dua sepuluh: <b>niju</b>.|Twenty is two tens: <b>niju</b>.', 'に + じゅう → 20 にじゅう'],
  ], c: [
    ['h', 'Kira lompat tali dalam bahasa Jepun sehingga <b>じゅう</b> (jū).|Count your skips in Japanese up to <b>じゅう</b> (jū).'],
    ['h', 'Sebut umur awak: nombor tambah <b>さい</b> (sai). Lima tahun ialah ごさい.|Say your age: number plus <b>さい</b> (sai). Five years old is ごさい.'],
    ['p', 'Hafal dalam rentak: <b>ichi ni san shi go</b>, kemudian roku shichi hachi kyū jū.|Learn it as a beat: <b>ichi ni san shi go</b>, then roku shichi hachi kyū jū.'],
    ['b', '<b>じゅうに</b> ialah 12. <b>にじゅう</b> ialah 20. Susunan penting!|<b>じゅうに</b> is 12. <b>にじゅう</b> is 20. The order matters!'],
    ['k', 'Mengapakah lapan tahun disebut hassai, bukan hachisai?|Why is eight years old hassai, not hachisai?', 'Bunyinya dipendekkan supaya lebih mudah disebut bersama sai.|The sound shortens so that it is easier to say with sai.'],
    ['j', 'Empat ialah <b>yon</b> atau <b>shi</b>. Kedua-duanya betul, bergantung pada perkataan selepasnya.|Four is <b>yon</b> or <b>shi</b>. Both are right. It depends on the word that follows.'],
  ] };
  I['warna'] = { v: [
    ['Merah <b>aka</b>, biru <b>ao</b>, kuning <b>kiiro</b>.|Red is <b>aka</b>, blue is <b>ao</b>, yellow is <b>kiiro</b>.', '🔴 あか · 🔵 あお · 🟡 きいろ'],
    ['Putih <b>shiro</b>, hitam <b>kuro</b>.|White is <b>shiro</b>, black is <b>kuro</b>.', '⚪ しろ ⚖ ⚫ くろ'],
    ['Lampu hijau di Jepun dipanggil <b>ao</b>!|A green traffic light in Japan is called <b>ao</b>!', '🚦 → あお'],
  ], c: [
    ['h', 'Di lampu isyarat, sebut <b>あか</b> apabila lampu merah dan <b>あお</b> apabila lampu hijau.|At the traffic lights, say <b>あか</b> on red and <b>あお</b> on green.'],
    ['h', 'Pilih baju hari ini dan sebut warnanya: <b>みどり</b> hijau atau <b>むらさき</b> ungu?|Pick today’s shirt and say its colour: <b>みどり</b> green or <b>むらさき</b> purple?'],
    ['p', '<b>きいろ</b> dan <b>ちゃいろ</b> berakhir dengan <b>いろ</b> (iro), iaitu warna.|<b>きいろ</b> and <b>ちゃいろ</b> end in <b>いろ</b> (iro), which means colour.'],
    ['b', '<b>しろ</b> (shiro) putih. <b>くろ</b> (kuro) hitam. Hujungnya sama.|<b>しろ</b> (shiro) is white. <b>くろ</b> (kuro) is black. They end the same way.'],
    ['k', 'Mengapakah ピンク dan オレンジ ditulis dengan katakana?|Why are ピンク and オレンジ written in katakana?', 'Kedua-duanya dipinjam daripada bahasa Inggeris: pink dan orange.|Both were borrowed from English: pink and orange.'],
    ['j', '<b>ちゃいろ</b> (chairo) ialah perang, daripada warna teh. Teh ialah おちゃ.|<b>ちゃいろ</b> (chairo) is brown, from the colour of tea. Tea is おちゃ.'],
  ] };
  I['keluarga'] = { v: [
    ['Ayah <b>otosan</b>, ibu <b>okasan</b>.|Father is <b>otosan</b>, mother is <b>okasan</b>.', '👨 おとうさん · 👩 おかあさん'],
    ['Adik lelaki <b>ototo</b>, adik perempuan <b>imoto</b>.|Younger brother is <b>ototo</b>, younger sister is <b>imoto</b>.', '👦 おとうと ⚖ 👧 いもうと'],
    ['Kawan ialah <b>tomodachi</b>.|Friend is <b>tomodachi</b>.', '🧑‍🤝‍🧑 ともだち'],
  ], c: [
    ['h', 'Panggil ibu dengan <b>おかあさん</b> (okāsan) sepanjang makan malam.|Call your mother <b>おかあさん</b> (okāsan) all through dinner.'],
    ['h', 'Lukis keluarga awak dan tulis <b>かぞく</b> (kazoku) di atasnya.|Draw your family and write <b>かぞく</b> (kazoku) at the top.'],
    ['p', 'Panggilan untuk ahli keluarga yang lebih tua ada <b>さん</b> (san) di hujung, tanda hormat.|Many older family members have <b>さん</b> (san) at the end, a sign of respect.'],
    ['b', '<b>おじいさん</b> datuk. <b>おにいさん</b> abang. Dengar bunyi awalnya.|<b>おじいさん</b> is grandfather. <b>おにいさん</b> is older brother. Listen to the start.'],
    ['k', 'Mengapakah orang Jepun berkata はは dan bukan おかあさん kepada orang luar?|Why do Japanese people say はは and not おかあさん to outsiders?', 'はは ialah cara merendah diri apabila bercerita tentang ibu sendiri.|はは is the modest word for your own mother when you talk to others.'],
    ['j', '<b>obāsan</b> panjang ialah nenek. <b>obasan</b> pendek ialah mak cik.|Long <b>obāsan</b> is grandmother. Short <b>obasan</b> is aunt.'],
  ] };
  I['haiwan'] = { v: [
    ['Arnab <b>usagi</b>, gajah <b>zo</b>.|Rabbit is <b>usagi</b>, elephant is <b>zo</b>.', '🐰 うさぎ · 🐘 ぞう'],
    ['Katak ialah <b>kaeru</b>. Bunyinya kero kero.|Frog is <b>kaeru</b>. It says kero kero.', '🐸 かえる → けろけろ'],
    ['Kucing Jepun berkata <b>nya</b>.|A Japanese cat says <b>nya</b>.', '🐱 ねこ → にゃあ'],
  ], c: [
    ['h', 'Buat bunyi anjing Jepun: <b>wan wan</b>! Kawan meneka haiwannya.|Make a Japanese dog sound: <b>wan wan</b>! Your friend guesses the animal.'],
    ['h', 'Di kolam, cari <b>かめ</b> (kame), kura-kura, dan <b>かえる</b> (kaeru), katak.|At a pond, look for a <b>かめ</b> (kame), a turtle, and a <b>かえる</b> (kaeru), a frog.'],
    ['p', '<b>ぞう</b> (zō) pendek tetapi haiwannya besar. Ingat yang berlawanan!|<b>ぞう</b> (zō) is a small word for a big animal. Remember the opposite!'],
    ['b', '<b>とら</b> (tora) harimau. <b>とり</b> (tori) burung. Hati-hati dengan vokal akhir!|<b>とら</b> (tora) is a tiger. <b>とり</b> (tori) is a bird. Mind the last vowel!'],
    ['k', 'Mengapakah bunyi haiwan berbeza dalam setiap bahasa?|Why do animal sounds differ in each language?', 'Haiwan berbunyi sama, tetapi setiap bahasa menulisnya dengan bunyi yang ada padanya.|The animals sound the same, but each language writes them with the sounds it has.'],
    ['j', '<b>へび</b> (hebi) ular, bukan heavy bahasa Inggeris.|<b>へび</b> (hebi) is a snake. It is not the English word heavy.'],
  ] };
})();
(function () {
  const I = PELBAGAI.isi;
  I['makanan'] = { v: [
    ['Nasi ialah <b>gohan</b>, ikan ialah <b>sakana</b>.|Rice is <b>gohan</b>, fish is <b>sakana</b>.', '🍚 ごはん · 🐟 さかな'],
    ['Sebelum makan: <b>itadakimasu</b>.|Before eating: <b>itadakimasu</b>.', '🍽️ いただきます'],
    ['Selepas makan: <b>gochisosama deshita</b>.|After eating: <b>gochisosama deshita</b>.', '😋 ごちそうさまでした'],
  ], c: [
    ['h', 'Malam ini, sebut <b>いただきます</b> (itadakimasu) sebelum makan.|Tonight, say <b>いただきます</b> (itadakimasu) before you eat.'],
    ['h', 'Bentukkan nasi menjadi <b>おにぎり</b> (onigiri) bersama orang dewasa.|Shape rice into an <b>おにぎり</b> (onigiri) with a grown-up.'],
    ['p', 'Perkataan percuma: <b>カレー</b> (karē) kari dan <b>パン</b> (pan) roti.|Free words: <b>カレー</b> (karē) is curry. <b>パン</b> (pan) is bread.'],
    ['b', '<b>やさい</b> (yasai) sayur. <b>くだもの</b> (kudamono) buah-buahan.|<b>やさい</b> (yasai) is vegetables. <b>くだもの</b> (kudamono) is fruit.'],
    ['k', 'Mengapakah うどん ditulis dengan hiragana tetapi カレー dengan katakana?|Why is うどん in hiragana but カレー in katakana?', 'うどん ialah makanan Jepun. カレー ialah perkataan pinjaman.|うどん is a Japanese food. カレー is a borrowed word.'],
    ['j', '<b>ごはん</b> bermaksud nasi yang sudah dimasak, dan juga boleh bermaksud hidangan.|<b>ごはん</b> means cooked rice, and it can also mean a meal.'],
  ] };
  I['sekolah'] = { v: [
    ['Sekolah ialah <b>gakko</b>.|School is <b>gakko</b>.', '🏫 がっこう'],
    ['Cikgu ialah <b>sensei</b>.|Teacher is <b>sensei</b>.', '🧑‍🏫 せんせい'],
    ['Pensel <b>enpitsu</b>, gunting <b>hasami</b>.|Pencil is <b>enpitsu</b>, scissors are <b>hasami</b>.', '✏️ えんぴつ · ✂️ はさみ'],
  ], c: [
    ['h', 'Siapkan <b>しゅくだい</b> (shukudai), kerja rumah, kemudian tulis はい di tepinya.|Finish your <b>しゅくだい</b> (shukudai), homework, then write はい beside it.'],
    ['h', 'Cuba kebiasaan sekolah Jepun: selama lima minit, <b>bersihkan bilik</b> bersama-sama.|Try a Japanese school habit: spend five minutes <b>cleaning your room</b> together.'],
    ['p', '<b>けしゴム</b> (keshigomu): keshi untuk memadam dan gomu ialah getah.|<b>けしゴム</b> (keshigomu): keshi is for erasing and gomu is rubber.'],
    ['b', '<b>つくえ</b> (tsukue) meja tulis. <b>いす</b> (isu) kerusi.|<b>つくえ</b> (tsukue) is a desk. <b>いす</b> (isu) is a chair.'],
    ['k', 'Mengapakah けしゴム bercampur hiragana dan katakana?|Why does けしゴム mix hiragana and katakana?', 'けし ialah perkataan Jepun, manakala ゴム ialah perkataan pinjaman.|けし is a Japanese word, while ゴム is a borrowed word.'],
    ['j', 'Panggil cikgu <b>せんせい</b>, tetapi jangan panggil diri sendiri せんせい.|Call your teacher <b>せんせい</b>, but do not use it as a title for yourself.'],
  ] };
  I['badan'] = { v: [
    ['Kepala <b>atama</b>, muka <b>kao</b>.|Head is <b>atama</b>, face is <b>kao</b>.', '🙆 あたま · 🙂 かお'],
    ['Mata <b>me</b>, telinga <b>mimi</b>, mulut <b>kuchi</b>.|Eye is <b>me</b>, ear is <b>mimi</b>, mouth is <b>kuchi</b>.', '👁️ め · 👂 みみ · 👄 くち'],
    ['Perkataan hana ada <b>dua makna</b>.|The word hana has <b>two meanings</b>.', '👃 はな ⚖ 🌼 はな'],
  ], c: [
    ['h', 'Main “sentuh cepat”: <b>あたま, みみ, はな, あし</b>. Siapa paling pantas?|Play quick touch: <b>あたま, みみ, はな, あし</b>. Who is fastest?'],
    ['h', 'Semasa menggosok <b>は</b> (ha), gigi, kira ichi ni san sehingga sepuluh.|While you brush your <b>は</b> (ha), teeth, count ichi ni san up to ten.'],
    ['p', 'Tiga perkataan satu suku kata: <b>め</b> mata, <b>て</b> tangan, <b>は</b> gigi.|Three one-syllable words: <b>め</b> eye, <b>て</b> hand, <b>は</b> tooth.'],
    ['b', '<b>て</b> (te) tangan. <b>ゆび</b> (yubi) jari pada tangan itu.|<b>て</b> (te) is the hand. <b>ゆび</b> (yubi) is a finger on that hand.'],
    ['k', 'Bagaimanakah kita tahu はな bermaksud bunga atau hidung?|How do we know if はな means flower or nose?', 'Lihat perkataan lain dalam ayat. Jika ada warna atau taman, mungkin bunga.|Look at the other words. If the sentence is about a garden, it is probably a flower.'],
    ['j', '<b>あし</b> (ashi) kaki. <b>あした</b> (ashita) esok. Jangan berhenti awal!|<b>あし</b> (ashi) is leg or foot. <b>あした</b> (ashita) is tomorrow. Do not stop early!'],
  ] };
  I['masa'] = { v: [
    ['Semalam <b>kino</b>, hari ini <b>kyo</b>, esok <b>ashita</b>.|Yesterday is <b>kino</b>, today is <b>kyo</b>, tomorrow is <b>ashita</b>.', 'きのう → きょう → あした'],
    ['Nama hari berakhir dengan <b>yobi</b>.|Day names end in <b>yobi</b>.', '🌙 げつようび · 🔥 かようび · 💧 すいようび'],
    ['Hujan ialah <b>ame</b>, salji ialah <b>yuki</b>.|Rain is <b>ame</b>, snow is <b>yuki</b>.', '🌧️ あめ ⚖ ❄️ ゆき'],
  ], c: [
    ['h', 'Buat kalendar dengan gambar: bulan untuk Isnin, api untuk Selasa, <b>air untuk Rabu</b>.|Make a picture calendar: moon for Monday, fire for Tuesday, <b>water for Wednesday</b>.'],
    ['h', 'Lihat ke luar tingkap. <b>はれ</b> cerah, <b>くもり</b> mendung atau <b>あめ</b> hujan?|Look out of the window. <b>はれ</b> sunny, <b>くもり</b> cloudy or <b>あめ</b> rainy?'],
    ['p', 'Cerita untuk ingat: <b>bulan, api, air, pokok, emas, tanah, matahari</b>.|A story to remember: <b>moon, fire, water, tree, gold, earth, sun</b>.'],
    ['b', '<b>どようび</b> Sabtu. <b>にちようび</b> Ahad.|<b>どようび</b> is Saturday. <b>にちようび</b> is Sunday.'],
    ['k', 'Mengapakah Ahad hari matahari dalam bahasa Jepun?|Why is Sunday the day of the sun in Japanese?', 'にち ditulis dengan kanji 日, iaitu matahari. Bahasa Inggeris juga berkata Sun-day.|にち is written with 日, the sun. English says Sun-day too.'],
    ['j', '<b>きょう</b> hari ini, <b>きのう</b> semalam. Kedua-duanya bermula dengan き.|<b>きょう</b> is today and <b>きのう</b> is yesterday. Both start with き.'],
  ] };
  I['sifat'] = { v: [
    ['Besar <b>okii</b>, kecil <b>chiisai</b>.|Big is <b>okii</b>, small is <b>chiisai</b>.', '🐘 おおきい ⚖ 🐜 ちいさい'],
    ['Comel ialah <b>kawaii</b>.|Cute is <b>kawaii</b>.', '🐹 かわいい'],
    ['Tambah <b>desu</b> untuk lebih sopan.|Add <b>desu</b> to be polite.', 'かわいい + です → 😊'],
  ], c: [
    ['h', 'Rasa makanan dan sebut <b>おいしい！</b> (oishii) kepada tukang masak.|Taste your food and say <b>おいしい！</b> (oishii) to the cook.'],
    ['h', 'Tunjuk lima benda dan pilih: <b>おおきい</b> atau <b>ちいさい</b>?|Point to five things and choose: <b>おおきい</b> or <b>ちいさい</b>?'],
    ['p', 'Semua kata sifat dalam topik ini berakhir dengan bunyi <b>i</b>.|All the describing words in this topic end in <b>i</b>.'],
    ['b', '<b>あつい</b> (atsui) panas. <b>さむい</b> (samui) sejuk. Kedua-duanya untuk cuaca.|<b>あつい</b> (atsui) is hot. <b>さむい</b> (samui) is cold. Both describe the weather.'],
    ['k', 'Mengapakah たかい boleh bermaksud tinggi dan mahal?|Why can たかい mean both tall and expensive?', 'Harga yang mahal ialah harga yang tinggi. Kita tahu maksudnya daripada ayat.|An expensive price is a high price. The sentence tells us which one it is.'],
    ['j', '<b>かわいい</b> (kawaii) comel. Panjangkan bunyi i, kerana kowai bermaksud takut!|<b>かわいい</b> (kawaii) is cute. Say it carefully, because kowai means scary!'],
  ] };
  I['kanji'] = { v: [
    ['Kanji ini bermula sebagai <b>gambar</b>.|These kanji began as <b>pictures</b>.', '⛰️ → 山 · 🌳 → 木'],
    ['Mulut <b>kuchi</b>, mata <b>me</b>.|Mouth is <b>kuchi</b>, eye is <b>me</b>.', '👄 口 ⚖ 👁️ 目'],
    ['Huruf kecil di atas ialah <b>furigana</b>.|The small letters on top are <b>furigana</b>.', 'みず + 水 → 💧'],
  ], c: [
    ['h', 'Bina kanji dengan lidi aiskrim: <b>一</b>, <b>二</b>, <b>三</b>, kemudian <b>木</b>.|Build kanji with ice cream sticks: <b>一</b>, <b>二</b>, <b>三</b>, then <b>木</b>.'],
    ['h', 'Lukis pemandangan dan sorokkan <b>山</b>, <b>川</b> dan <b>月</b> di dalamnya.|Draw a scene and hide <b>山</b>, <b>川</b> and <b>月</b> in it.'],
    ['p', '<b>本</b> ialah <b>木</b> dengan garis kecil di akar. Kini bermaksud buku.|<b>本</b> is <b>木</b> with a small line at the root. Now it means book.'],
    ['b', '<b>火</b> (hi) api. <b>水</b> (mizu) air. Yang satu memadamkan yang satu lagi!|<b>火</b> (hi) is fire. <b>水</b> (mizu) is water. One puts out the other!'],
    ['k', 'Mengapakah 日本 bermaksud negara Jepun?|Why does 日本 mean Japan?', '日 ialah matahari dan 本 ialah asal, jadi maksudnya asal matahari.|日 is the sun and 本 is origin, so it means the sun’s origin.'],
    ['j', '<b>人</b> (hito) orang, dua garis yang bersandar. Jangan sebut “hi” untuk 人, itu untuk 火.|<b>人</b> (hito) is a person, two lines leaning together. “Hi” on its own is 火, fire.'],
  ] };
  I['salam'] = { v: [
    ['Pagi: <b>ohayo gozaimasu</b>.|Morning: <b>ohayo gozaimasu</b>.', '🌅 おはようございます'],
    ['Keluar rumah: <b>ittekimasu</b>.|Leaving home: <b>ittekimasu</b>.', '🚪 いってきます → 👋 いってらっしゃい'],
    ['Pulang ke rumah: <b>tadaima</b>.|Back home: <b>tadaima</b>.', '🏠 ただいま → おかえりなさい 😊'],
  ], c: [
    ['h', 'Ajar keluarga pasangan ini: awak kata <b>ただいま</b>, mereka jawab <b>おかえりなさい</b>.|Teach your family this pair: you say <b>ただいま</b> and they answer <b>おかえりなさい</b>.'],
    ['h', 'Sebelum tidur, ucap <b>おやすみなさい</b> (oyasumi nasai).|Before bed, say <b>おやすみなさい</b> (oyasumi nasai).'],
    ['p', 'Tunduk sedikit semasa mengucap <b>ありがとうございます</b>. Itu adab Jepun.|Bow a little as you say <b>ありがとうございます</b>. That is Japanese manners.'],
    ['b', '<b>こんにちは</b> siang. <b>こんばんは</b> apabila hari sudah gelap.|<b>こんにちは</b> is for daytime. <b>こんばんは</b> is for when it is dark.'],
    ['k', 'Bilakah kita guna すみません dan bilakah ごめんなさい?|When do we use すみません and when ごめんなさい?', 'すみません untuk menarik perhatian atau tumpang tanya. ごめんなさい untuk meminta maaf atas kesalahan.|すみません is for getting attention or a small excuse me. ごめんなさい is for saying sorry for a mistake.'],
    ['j', 'Hujung <b>こんにちは</b> ditulis は tetapi dibaca <b>wa</b>.|The end of <b>こんにちは</b> is written は but read <b>wa</b>.'],
  ] };
  I['kenal'] = { v: [
    ['Kali pertama bertemu: <b>hajimemashite</b>.|First meeting: <b>hajimemashite</b>.', '🤝 はじめまして'],
    ['Saya Amir: <b>watashi wa Amiru desu</b>.|I am Amir: <b>watashi wa Amiru desu</b>.', 'わたし + は + アミール + です'],
    ['Saya dari Malaysia: <b>Mareshia kara kimashita</b>.|I am from Malaysia: <b>Mareshia kara kimashita</b>.', '🇲🇾 マレーシア + から + きました'],
  ], c: [
    ['h', 'Hafal tiga ayat perkenalan dan lakonkan sambil <b>tunduk sedikit</b>.|Learn three introduction sentences and act them with a <b>small bow</b>.'],
    ['h', 'Tulis nama awak dalam katakana, kemudian tambah <b>です</b>.|Write your name in katakana, then add <b>です</b>.'],
    ['p', 'Tambah <b>か</b> di hujung dan ayat biasa menjadi soalan.|Add <b>か</b> to the end and a sentence becomes a question.'],
    ['b', '<b>なんさいですか</b> bertanya umur. <b>はっさいです</b> menjawab lapan tahun.|<b>なんさいですか</b> asks your age. <b>はっさいです</b> answers eight.'],
    ['k', 'Mengapakah は dalam わたしは dibaca wa?|Why is は in わたしは read wa?', 'Apabila は menjadi tanda topik dalam ayat, bunyinya wa.|When は marks the topic of a sentence, it sounds like wa.'],
    ['j', 'Tambah <b>さん</b> pada nama orang lain, tetapi <b>jangan</b> pada nama sendiri.|Add <b>さん</b> to other people’s names, but <b>never</b> to your own.'],
  ] };
  I['ini'] = { v: [
    ['Dekat saya: <b>kore</b>.|Near me: <b>kore</b>.', '🙋 これ 📖'],
    ['Dekat awak: <b>sore</b>. Jauh: <b>are</b>.|Near you: <b>sore</b>. Far away: <b>are</b>.', '🫵 それ ✏️ ⚖ 👉 あれ 🏫'],
    ['Apa ini? <b>Kore wa nan desu ka?</b>|What is this? <b>Kore wa nan desu ka?</b>', 'これは + なんですか → ❓'],
  ], c: [
    ['h', 'Tutup mata. Kawan meletakkan benda di tangan awak. Tanya <b>これはなんですか</b>.|Close your eyes. A friend puts something in your hand. Ask <b>これはなんですか</b>.'],
    ['h', 'Tunjuk beg awak dan kata <b>これはわたしのかばんです</b>.|Point to your bag and say <b>これはわたしのかばんです</b>.'],
    ['p', 'Urutan <b>ko, so, a</b>: saya, awak, sana.|Remember <b>ko, so, a</b>: me, you, over there.'],
    ['b', '<b>はい、そうです</b> ya, betul. <b>いいえ、ちがいます</b> tidak, bukan.|<b>はい、そうです</b> is yes, that’s right. <b>いいえ、ちがいます</b> is no, it isn’t.'],
    ['k', 'Apakah tugas の dalam せんせいのほん?|What does の do in せんせいのほん?', 'の menunjukkan pemilik: buku kepunyaan cikgu.|の shows the owner: the teacher’s book.'],
    ['j', 'Pemilik disebut <b>dahulu</b>: わたしの かばん. Bahasa Melayu berkata beg saya.|The owner comes <b>first</b>: わたしの かばん, like “my bag” in English.'],
  ] };
  I['suka'] = { v: [
    ['Saya suka kucing: <b>neko ga suki desu</b>.|I like cats: <b>neko ga suki desu</b>.', 'ねこ 🐱 + が + すきです'],
    ['Sangat suka: <b>daisuki</b>.|Love it: <b>daisuki</b>.', 'すし 🍣 + が + だいすきです 😍'],
    ['Saya pun suka: <b>watashi mo suki desu</b>.|I like it too: <b>watashi mo suki desu</b>.', 'わたしも + すきです 🙌'],
  ], c: [
    ['h', 'Tanya tiga orang <b>なにがすきですか</b> dan buat carta jawapan mereka.|Ask three people <b>なにがすきですか</b> and chart their answers.'],
    ['h', 'Beritahu warna kegemaran awak: <b>あおがすきです</b>.|Say your favourite colour: <b>あおがすきです</b>.'],
    ['p', 'Tukar <b>perkataan pertama</b> sahaja: ねこ, サッカー, すし. Ayat selebihnya kekal.|Change only the <b>first word</b>: ねこ, サッカー, すし. The rest stays.'],
    ['b', '<b>すき</b> suka. <b>だいすき</b> sangat suka.|<b>すき</b> is like. <b>だいすき</b> is love, or like a lot.'],
    ['k', 'Bagaimanakah cara berkata tidak suka dengan sopan?|How do we politely say we do not like something?', 'Guna すきじゃありません, contohnya へびはすきじゃありません.|Use すきじゃありません, as in へびはすきじゃありません.'],
    ['j', 'Guna <b>が</b> sebelum すき, bukan を.|Use <b>が</b> before すき, not を.'],
  ] };
  I['kedai'] = { v: [
    ['Pekedai berkata <b>irasshaimase</b>.|Shop staff say <b>irasshaimase</b>.', '🏪 いらっしゃいませ'],
    ['Tunjuk dan sebut <b>kore o kudasai</b>.|Point and say <b>kore o kudasai</b>.', '👇 これ + を + ください'],
    ['Berapa harganya? <b>Ikura desu ka?</b>|How much is it? <b>Ikura desu ka?</b>', '🏷️ いくらですか → 💴'],
  ], c: [
    ['h', 'Buka kedai <b>おにぎり</b> olok-olok. Sambut pelanggan dengan いらっしゃいませ.|Open a pretend <b>おにぎり</b> shop. Welcome customers with いらっしゃいませ.'],
    ['h', 'Minta air dalam bahasa Jepun di rumah: <b>みずをください</b>.|Ask for water in Japanese at home: <b>みずをください</b>.'],
    ['p', '<b>Benda + を + ください</b>. Hafal corak ini dan awak boleh meminta apa sahaja.|<b>Thing + を + ください</b>. Learn this pattern and you can ask for anything.'],
    ['b', '<b>いくら</b> bertanya harga. <b>なに</b> bertanya benda apa.|<b>いくら</b> asks the price. <b>なに</b> asks what thing.'],
    ['k', 'Bagaimanakah memberitahu makanan yang tidak kita makan?|How do we tell staff what we do not eat?', 'Guna nama makanan, kemudian はたべません, contohnya ぶたにくはたべません, saya tidak makan daging babi.|Say the food, then はたべません, as in ぶたにくはたべません, I do not eat pork.'],
    ['j', '<b>を</b> dibaca o, walaupun ditulis dengan huruf yang berbeza daripada お.|<b>を</b> is read o, although it is not the same letter as お.'],
  ] };
  I['mana'] = { v: [
    ['Di mana tandas? <b>Toire wa doko desu ka?</b>|Where is the toilet? <b>Toire wa doko desu ka?</b>', '🚻 トイレは + どこですか'],
    ['Orang dan haiwan: <b>imasu</b>.|People and animals: <b>imasu</b>.', 'ねこ 🐱 + が + います'],
    ['Benda dan tumbuhan: <b>arimasu</b>.|Things and plants: <b>arimasu</b>.', 'ほん 📖 + が + あります'],
  ], c: [
    ['h', 'Main cari barang: sorokkan buku, kemudian beri petunjuk <b>つくえのうえ</b>, di atas meja.|Play hide and find: hide a book, then give the clue <b>つくえのうえ</b>, on the desk.'],
    ['h', 'Lihat sekeliling dan kira: tiga benda dengan <b>あります</b>, satu makhluk dengan <b>います</b>.|Look around: name three things with <b>あります</b> and one living creature with <b>います</b>.'],
    ['p', 'Boleh bergerak sendiri dan hidup? Guna <b>います</b>. Tidak? Guna <b>あります</b>.|Alive and able to move? Use <b>います</b>. If not, use <b>あります</b>.'],
    ['b', '<b>ここ</b> di sini. <b>あそこ</b> di sebelah sana.|<b>ここ</b> is here. <b>あそこ</b> is over there.'],
    ['k', 'Mengapakah pokok menggunakan あります walaupun ia hidup?|Why does a tree take あります although it is alive?', 'Pokok tidak bergerak dari tempatnya, jadi ia dikira bersama benda.|A tree does not move from its place, so it is grouped with things.'],
    ['j', 'Sebut <b>すみません</b> dahulu sebelum bertanya arah kepada orang.|Say <b>すみません</b> first before you ask someone the way.'],
  ] };
  I['buat'] = { v: [
    ['Kata kerja duduk di <b>hujung ayat</b>.|The verb sits at the <b>end</b>.', 'ごはん 🍚 + を + たべます'],
    ['Pergi ke sekolah: <b>gakko e ikimasu</b>.|Go to school: <b>gakko e ikimasu</b>.', 'がっこう 🏫 + へ + いきます'],
    ['Bermain di taman: <b>koen de asobimasu</b>.|Play in the park: <b>koen de asobimasu</b>.', 'こうえん 🌳 + で + あそびます'],
  ], c: [
    ['h', 'Ceritakan pagi awak dalam dua ayat: <b>ろくじにおきます</b>, kemudian がっこうへいきます.|Tell your morning in two sentences: <b>ろくじにおきます</b>, then がっこうへいきます.'],
    ['h', 'Semasa membaca malam ini, kata <b>ほんをよみます</b>.|When you read tonight, say <b>ほんをよみます</b>.'],
    ['p', 'Partikel seperti gam: <b>を</b> untuk benda, <b>へ</b> untuk arah, <b>で</b> untuk tempat.|Particles are like glue: <b>を</b> for the thing, <b>へ</b> for direction, <b>で</b> for place.'],
    ['b', '<b>たべます</b> makan. <b>のみます</b> minum. Kedua-duanya berakhir dengan ます.|<b>たべます</b> is eat. <b>のみます</b> is drink. Both end in ます.'],
    ['k', 'Mengapakah へ dalam がっこうへ dibaca e?|Why is へ in がっこうへ read e?', 'Apabila へ menunjukkan arah dalam ayat, bunyinya e, bukan he.|When へ shows direction in a sentence, it sounds like e, not he.'],
    ['j', '<b>ともだちと</b> bersama kawan, <b>ろくじに</b> pada pukul enam. と dan に berbeza tugas.|<b>ともだちと</b> is with a friend, <b>ろくじに</b> is at six o’clock. と and に do different jobs.'],
  ] };
  I['tolong'] = { v: [
    ['Tidak faham: <b>wakarimasen</b>.|I don’t understand: <b>wakarimasen</b>.', '🤔 わかりません'],
    ['Sekali lagi: <b>mo ichido onegaishimasu</b>.|Once more: <b>mo ichido onegaishimasu</b>.', '🔁 もういちど + おねがいします'],
    ['Faham: <b>wakarimashita</b>.|I understand: <b>wakarimashita</b>.', '💡 わかりました 👍'],
  ], c: [
    ['h', 'Tulis <b>もういちど おねがいします</b> pada kad dan simpan di dalam bekas pensel.|Write <b>もういちど おねがいします</b> on a card and keep it in your pencil case.'],
    ['h', 'Kawan terjatuh? Tanya <b>だいじょうぶですか</b> (daijōbu desu ka).|A friend falls down? Ask <b>だいじょうぶですか</b> (daijōbu desu ka).'],
    ['p', 'Ayat minta tolong banyak berakhir dengan <b>ください</b>.|Many polite requests end in <b>ください</b>.'],
    ['b', '<b>わかりました</b> faham. <b>わかりません</b> tidak faham. Dengar hujungnya.|<b>わかりました</b> is I understand. <b>わかりません</b> is I don’t. Listen to the ending.'],
    ['k', 'Mengapakah meminta orang bercakap perlahan itu bagus?|Why is it good to ask people to speak slowly?', 'Kita dapat mendengar setiap bunyi dan belajar lebih banyak. ゆっくり bermaksud perlahan-lahan.|We can hear each sound and learn more. ゆっくり means slowly.'],
    ['j', '<b>たすけて！</b> untuk kecemasan sahaja. Untuk bantuan biasa, guna <b>てつだってください</b>.|<b>たすけて！</b> is only for emergencies. For everyday help, use <b>てつだってください</b>.'],
  ] };
})();
