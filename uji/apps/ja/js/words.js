/* JepunMagik: all Japanese content. Every line has a Malay and an English translation.

   Words:      kana | Malay | English | picture
   Sentences:  kana | Malay | English | normal Japanese spelling (used for read-aloud)

   How the kana is written here:
     space      a gap the child sees, as in Japanese children's books
     -          a gap in the romaji only:  わたし-は  is shown わたしは, romaji "watashi wa"
     [は/を/で]  a particle; the first is right, the others are the wrong choices in "fill the gap"
     {山|やま}   kanji with its furigana
     +          at the start of a sentence: it can be used in "put the words in order"
   Romaji is made from the kana by js/kana.js, so the two always agree. */
window.DATA = (() => {
  const rows = (t) => t.trim().split('\n').map((l) => l.split('|||').join('|').trim());
  // split on "|" but keep {kanji|kana} together
  const cut = (l) => l.replace(/\{([^|}]+)\|([^}]+)\}/g, '{$1¦$2}').split('|').map((x) => x.trim().replace(/¦/g, '|'));
  const words = (t) => rows(t).map((l) => { const [jp, ms, en, pic] = cut(l); return { jp, ms, en, pic }; });
  const sents = (t) => rows(t).map((l) => { const [jp, ms, en, tts, who] = cut(l); return { jp: jp.replace(/^\+\s*/, ''), order: jp[0] === '+', ms, en, tts, who, sent: true }; });

  const W = {
    // ---------- hiragana: each list uses only letters met so far ----------
    mula: words(`
こんにちは|helo / selamat tengah hari|hello / good afternoon|👋
ありがとう|terima kasih|thank you|🙏
はい|ya|yes|✅
いいえ|tidak|no|❌
さようなら|selamat tinggal|goodbye|🚪`),
    h1: words(`
あか|merah|red|🔴
あお|biru|blue|🔵
いえ|rumah|house|🏠
えき|stesen|station|🚉
かお|muka|face|🙂
き|pokok|tree|🌳
いか|sotong|squid|🦑
いけ|kolam|pond|
こえ|suara|voice|🗣️
うえ|atas|above, on top|⬆️`),
    h2: words(`
すし|sushi|sushi|🍣
かさ|payung|umbrella|☂️
いす|kerusi|chair|🪑
うし|lembu|cow|🐄
て|tangan|hand|✋
くち|mulut|mouth|👄
つき|bulan (di langit)|moon|🌙
とけい|jam|clock, watch|⏰
たこ|sotong kurita|octopus|🐙
くつ|kasut|shoes|👟
しお|garam|salt|🧂
せかい|dunia|world|🌏
そと|luar|outside|`),
    h3: words(`
ねこ|kucing|cat|🐱
いぬ|anjing|dog|🐶
はな|bunga|flower|🌼
ほし|bintang|star|⭐
ふね|kapal|ship, boat|🚢
にく|daging|meat|🍖
ひと|orang|person|🧍
はこ|kotak|box|📦
さかな|ikan|fish|🐟
きのこ|cendawan|mushroom|🍄
なつ|musim panas|summer|🏖️
へそ|pusat (perut)|belly button|`),
    h4: words(`
うま|kuda|horse|🐴
みみ|telinga|ear|👂
むし|serangga|insect|🐛
め|mata|eye|👁️
もも|pic (buah)|peach|🍑
やま|gunung|mountain|⛰️
ゆき|salji|snow|❄️
うみ|laut|sea|🌊
ひよこ|anak ayam|chick|🐥
へや|bilik|room|
ゆめ|mimpi|dream|💭
まめ|kacang|beans|🫘`),
    h5: words(`
さくら|bunga sakura|cherry blossom|🌸
とり|burung|bird|🐦
くるま|kereta|car|🚗
さる|monyet|monkey|🐒
そら|langit|sky|☁️
よる|malam|night|🌃
わに|buaya|crocodile|🐊
ほん|buku|book|📕
にほん|negara Jepun|Japan|🇯🇵
わたし|saya|I, me|🙋
せんせい|cikgu, guru|teacher|🧑‍🏫
ろうそく|lilin|candle|🕯️
いろ|warna|colour|🎨
はれ|cuaca cerah|sunny weather|☀️`),
    h6: words(`
みず|air|water|💧
かぎ|kunci|key|🔑
たまご|telur|egg|🥚
ぞう|gajah|elephant|🐘
りんご|epal|apple|🍎
うさぎ|arnab|rabbit|🐰
えんぴつ|pensel|pencil|✏️
でんわ|telefon|telephone|☎️
ぼうし|topi|hat, cap|🧢
かばん|beg|bag|👜
ぶどう|anggur|grapes|🍇
てがみ|surat|letter|✉️
さんぽ|berjalan-jalan|a walk, a stroll|🚶
かぜ|angin|wind|🌬️`),
    h7: words(`
おちゃ|teh|tea|🍵
でんしゃ|kereta api elektrik|train|🚆
がっこう|sekolah|school|🏫
きって|setem|postage stamp|
ざっし|majalah|magazine|
ぎゅうにゅう|susu|milk|🥛
しゃしん|gambar foto|photo|📷
きょう|hari ini|today|
りょこう|melancong|a trip, travel|🧳
とうきょう|Tokyo|Tokyo|🗼
いしゃ|doktor|doctor|🧑‍⚕️
きんぎょ|ikan emas|goldfish|`),
    // ---------- katakana ----------
    k1: words(`
ケーキ|kek|cake|🍰
アイス|ais krim|ice cream|🍨
テスト|ujian|test|📝
タクシー|teksi|taxi|🚕
スカート|skirt|skirt|
セーター|baju sejuk|sweater|🧶
ソース|sos|sauce|
スキー|ski|skiing|⛷️
チーター|cheetah|cheetah|🐆
ココア|koko panas|hot cocoa|
サーカス|sarkas|circus|🎪
ウエスト|pinggang|waist|`),
    k2: words(`
トマト|tomato|tomato|🍅
ノート|buku nota|notebook|📓
ナイフ|pisau|knife|🔪
テニス|tenis|tennis|🎾
ネクタイ|tali leher|necktie|👔
マイク|mikrofon|microphone|🎤
ハート|bentuk hati|heart shape|❤️
タイヤ|tayar|tyre|🛞
メモ|nota ringkas|memo, short note|🗒️
コーヒー|kopi|coffee|☕
カヌー|kanu|canoe|🛶
ホース|hos air|hose|
ヨーヨー|yo-yo|yo-yo|🪀`),
    k3: words(`
パン|roti|bread|🍞
バナナ|pisang|banana|🍌
バス|bas|bus|🚌
テレビ|televisyen|television|📺
カメラ|kamera|camera|📷
レモン|lemon|lemon|🍋
メロン|tembikai wangi|melon|🍈
ピアノ|piano|piano|🎹
ドア|pintu|door|🚪
ペン|pen|pen|🖊️
ゴリラ|gorila|gorilla|🦍
ライオン|singa|lion|🦁
ギター|gitar|guitar|🎸
ズボン|seluar panjang|trousers|👖
ゲーム|permainan (video)|game|🎮
ホテル|hotel|hotel|🏨`),
    k4: words(`
ジュース|jus|juice|🧃
チョコレート|coklat|chocolate|🍫
シャツ|kemeja|shirt|👕
サッカー|bola sepak|football (soccer)|⚽
ロボット|robot|robot|🤖
ロケット|roket|rocket|🚀
コップ|cawan, gelas|cup, glass|🥤
ニュース|berita|news|📰
キャベツ|kubis|cabbage|🥬
フォーク|garpu|fork|🍴
ベッド|katil|bed|🛏️
パーティー|jamuan, parti|party|🎉
カップケーキ|kek cawan|cupcake|🧁
チケット|tiket|ticket|🎫`),
    k5: words(`
マレーシア|Malaysia|Malaysia|🇲🇾
シンガポール|Singapura|Singapore|🇸🇬
インドネシア|Indonesia|Indonesia|🇮🇩
タイ|Thailand|Thailand|🇹🇭
インド|India|India|🇮🇳
アメリカ|Amerika Syarikat|United States|🇺🇸
イギリス|United Kingdom|United Kingdom|🇬🇧
クアラルンプール|Kuala Lumpur|Kuala Lumpur|🏙️`),
    nama: words(`
アイシャ|Aisyah|Aisyah
アミール|Amir|Amir
メイリン|Mei Ling|Mei Ling
クマール|Kumar|Kumar
プリヤ|Priya|Priya
サラ|Sara|Sara
ダニエル|Daniel|Daniel
ファティマ|Fatimah|Fatimah`),
    // ---------- everyday words ----------
    nombor: words(`
いち|satu|one|1️⃣
に|dua|two|2️⃣
さん|tiga|three|3️⃣
よん|empat|four|4️⃣
ご|lima|five|5️⃣
ろく|enam|six|6️⃣
なな|tujuh|seven|7️⃣
はち|lapan|eight|8️⃣
きゅう|sembilan|nine|9️⃣
じゅう|sepuluh|ten|🔟
ひゃく|seratus|one hundred|💯
ゼロ|sifar|zero|0️⃣`),
    warna: words(`
あか|merah|red|🔴
あお|biru|blue|🔵
きいろ|kuning|yellow|🟡
みどり|hijau|green|🟢
しろ|putih|white|⚪
くろ|hitam|black|⚫
ちゃいろ|perang|brown|🟤
むらさき|ungu|purple|🟣
オレンジ|jingga, oren|orange|🟠
ピンク|merah jambu|pink|🩷`),
    keluarga: words(`
かぞく|keluarga|family|👨‍👩‍👧‍👦
おとうさん|ayah|father, dad|👨
おかあさん|ibu|mother, mum|👩
おにいさん|abang|older brother|
おねえさん|kakak|older sister|
おとうと|adik lelaki|younger brother|👦
いもうと|adik perempuan|younger sister|👧
おじいさん|datuk|grandfather|👴
おばあさん|nenek|grandmother|👵
あかちゃん|bayi|baby|👶
ともだち|kawan|friend|🧑‍🤝‍🧑`),
    haiwan: words(`
ねこ|kucing|cat|🐱
うさぎ|arnab|rabbit|🐰
とら|harimau|tiger|🐯
ぞう|gajah|elephant|🐘
さる|monyet|monkey|🐒
へび|ular|snake|🐍
かめ|kura-kura, penyu|turtle, tortoise|🐢
かえる|katak|frog|🐸
にわとり|ayam|chicken|🐔
ひつじ|biri-biri|sheep|🐑
ちょうちょ|rama-rama|butterfly|🦋
パンダ|panda|panda|🐼`),
    makanan: words(`
ごはん|nasi|cooked rice|🍚
パン|roti|bread|🍞
みず|air|water|💧
おちゃ|teh|tea|🍵
ぎゅうにゅう|susu|milk|🥛
たまご|telur|egg|🥚
さかな|ikan|fish|🐟
とりにく|daging ayam|chicken meat|🍗
やさい|sayur|vegetables|🥦
くだもの|buah-buahan|fruit|🧺
りんご|epal|apple|🍎
すいか|tembikai|watermelon|🍉
おにぎり|bebola nasi|rice ball|🍙
うどん|mi udon|udon noodles|🍜
カレー|kari|curry|🍛`),
    sekolah: words(`
がっこう|sekolah|school|🏫
せんせい|cikgu, guru|teacher|🧑‍🏫
きょうしつ|bilik darjah|classroom|
ほん|buku|book|📕
えんぴつ|pensel|pencil|✏️
けしゴム|pemadam|eraser|
はさみ|gunting|scissors|✂️
かみ|kertas|paper|📄
つくえ|meja tulis|desk|
いす|kerusi|chair|🪑
かばん|beg|bag|👜
しゅくだい|kerja rumah|homework|📝`),
    badan: words(`
あたま|kepala|head|
かお|muka|face|🙂
め|mata|eye|👁️
みみ|telinga|ear|👂
はな|hidung|nose|👃
くち|mulut|mouth|👄
は|gigi|tooth|🦷
て|tangan|hand|✋
ゆび|jari|finger|☝️
あし|kaki|foot, leg|🦶
おなか|perut|tummy|`),
    masa: words(`
きょう|hari ini|today|
あした|esok|tomorrow|
きのう|semalam|yesterday|
いま|sekarang|now|
げつようび|hari Isnin|Monday|🌙
かようび|hari Selasa|Tuesday|🔥
すいようび|hari Rabu|Wednesday|💧
もくようび|hari Khamis|Thursday|🌳
きんようび|hari Jumaat|Friday|🪙
どようび|hari Sabtu|Saturday|🟫
にちようび|hari Ahad|Sunday|☀️`),
    cuaca: words(`
はれ|cuaca cerah|sunny weather|☀️
あめ|hujan|rain|🌧️
くもり|mendung|cloudy weather|☁️
ゆき|salji|snow|❄️`),
    sifat: words(`
おおきい|besar|big|🐘
ちいさい|kecil|small|🐜
あつい|panas (cuaca)|hot (weather)|🥵
さむい|sejuk (cuaca)|cold (weather)|🥶
おいしい|sedap|delicious|😋
たのしい|seronok|fun, enjoyable|🎡
かわいい|comel|cute|🐹
はやい|laju, cepat|fast|🐆
たかい|tinggi; mahal|high; expensive|🗼
あたらしい|baharu|new|✨
いい|baik, bagus|good|👍
むずかしい|susah, sukar|difficult|🤯`),
    kanji: words(`
{一|いち}|satu|one|1️⃣
{二|に}|dua|two|2️⃣
{三|さん}|tiga|three|3️⃣
{山|やま}|gunung|mountain|⛰️
{川|かわ}|sungai|river|🏞️
{木|き}|pokok|tree|🌳
{人|ひと}|orang|person|🧍
{口|くち}|mulut|mouth|👄
{目|め}|mata|eye|👁️
{火|ひ}|api|fire|🔥
{水|みず}|air|water|💧
{月|つき}|bulan (di langit)|moon|🌙
{本|ほん}|buku|book|📕
{日本|にほん}|negara Jepun|Japan|🇯🇵`),
  };

  // ---------- sentences ----------
  const T = {
    salam: sents(`
おはよう ございます。|Selamat pagi. (sopan)|Good morning. (polite)|おはようございます。
こんにちは。|Helo. / Selamat tengah hari.|Hello. / Good afternoon.|こんにちは。
こんばんは。|Selamat petang. (waktu gelap)|Good evening.|こんばんは。
おやすみ-なさい。|Selamat malam. (sebelum tidur)|Good night. (before bed)|おやすみなさい。
ありがとう ございます。|Terima kasih. (sopan)|Thank you. (polite)|ありがとうございます。
どう-いたしまして。|Sama-sama.|You’re welcome.|どういたしまして。
すみません。|Maafkan saya. / Tumpang tanya.|Excuse me. / Sorry.|すみません。
ごめんなさい。|Minta maaf.|I’m sorry.|ごめんなさい。
いただきます。|(disebut sebelum makan)|(said before eating)|いただきます。
ごちそうさま-でした。|(disebut selepas makan)|(said after eating)|ごちそうさまでした。
いってきます。|Saya pergi dulu. (keluar dari rumah)|I’m off! (leaving home)|行ってきます。
いってらっしゃい。|Pergi baik-baik. (kepada orang yang keluar)|Take care! (to someone leaving)|行ってらっしゃい。
ただいま。|Saya sudah balik.|I’m home.|ただいま。
おかえりなさい。|Selamat pulang.|Welcome home.|おかえりなさい。
また あした。|Jumpa esok.|See you tomorrow.|またあした。`),
    kenal: sents(`
+わたし-[は/を/で] アミール-です。|Saya Amir.|I am Amir.|わたしはアミールです。
はじめまして。|Salam perkenalan. (kali pertama bertemu)|Nice to meet you. (first meeting)|はじめまして。
どうぞ よろしく おねがいします。|Harap dapat berkawan baik. (selepas perkenalkan diri)|Pleased to meet you. (after introducing yourself)|どうぞよろしくお願いします。
+おなまえ-[は/を/へ] なん-です-か。|Siapa nama awak?|What is your name?|お名前は何ですか。
+マレーシア-[から/を/が] きました。|Saya datang dari Malaysia.|I come from Malaysia.|マレーシアから来ました。
わたし-[は/を/で] はっさい-です。|Umur saya lapan tahun.|I am eight years old.|わたしは八歳です。
なんさい-です-か。|Berapa umur awak?|How old are you?|何歳ですか。
マレーシアじん-です。|Saya orang Malaysia.|I am Malaysian.|マレーシア人です。
+アイシャ-さん-[は/を/へ] ともだち-です。|Aisyah ialah kawan saya.|Aisyah is my friend.|アイシャさんは友達です。`),
    ini: sents(`
+これ-[は/を/で] なん-です-か。|Apa ini?|What is this?|これは何ですか。
+これ-[は/を/へ] {本|ほん}-です。|Ini buku.|This is a book.|これは本です。
+それ-[は/を/で] えんぴつ-です。|Itu pensel. (dekat dengan awak)|That is a pencil. (near you)|それは鉛筆です。
+あれ-[は/を/に] がっこう-です。|Itu sekolah. (jauh di sana)|That over there is a school.|あれは学校です。
+これ-は わたし-[の/を/は] かばん-です。|Ini beg saya.|This is my bag.|これはわたしのかばんです。
はい、 そう-です。|Ya, betul.|Yes, that’s right.|はい、そうです。
いいえ、 ちがいます。|Tidak, bukan.|No, it isn’t.|いいえ、違います。
+これ-は せんせい-[の/を/へ] {本|ほん}-です-か。|Adakah ini buku cikgu?|Is this the teacher’s book?|これは先生の本ですか。
これ-は ねこ-じゃ ありません。|Ini bukan kucing.|This is not a cat.|これは猫じゃありません。`),
    suka: sents(`
+ねこ-[が/を/へ] すき-です。|Saya suka kucing.|I like cats.|猫が好きです。
+なに-[が/を/で] すき-です-か。|Awak suka apa?|What do you like?|何が好きですか。
+わたし-は サッカー-[が/を/へ] すき-です。|Saya suka bola sepak.|I like football.|わたしはサッカーが好きです。
すし-[が/を/で] だいすき-です。|Saya sangat suka sushi.|I love sushi.|寿司が大好きです。
へび-は すき-じゃ ありません。|Saya tidak suka ular.|I don’t like snakes.|蛇は好きじゃありません。
わたし-[も/を/へ] すき-です。|Saya pun suka.|I like it too.|わたしも好きです。
かわいい-です-ね。|Comel, kan?|It’s cute, isn’t it?|かわいいですね。
どんな いろ-[が/を/で] すき-です-か。|Awak suka warna apa?|What colour do you like?|どんな色が好きですか。`),
    kedai: sents(`
いらっしゃいませ。|Selamat datang. (disebut oleh pekedai)|Welcome. (said by shop staff)|いらっしゃいませ。
+これ-[を/が/で] ください。|Tolong beri saya yang ini.|This one, please.|これをください。
いくら-です-か。|Berapa harganya?|How much is it?|いくらですか。
ひゃくえん-です。|Harganya seratus yen.|It is one hundred yen.|百円です。
+{水|みず}-[を/は/へ] ください。|Tolong beri saya air.|Water, please.|水をください。
とても おいしい-です。|Sangat sedap.|It is very delicious.|とてもおいしいです。
ぶたにく-は たべません。|Saya tidak makan daging babi.|I don’t eat pork.|豚肉は食べません。
はい、 どうぞ。|Nah, silakan.|Here you are.|はい、どうぞ。
すこし たかい-です。|Mahal sedikit.|It is a little expensive.|少し高いです。`),
    mana: sents(`
+トイレ-[は/を/で] どこ-です-か。|Di mana tandas?|Where is the toilet?|トイレはどこですか。
ここ-です。|Di sini.|It is here.|ここです。
+ねこ-[が/を/へ] います。|Ada seekor kucing.|There is a cat.|猫がいます。
+{本|ほん}-[が/を/へ] あります。|Ada sebuah buku.|There is a book.|本があります。
+つくえ-の うえ-[に/を/へ] {本|ほん}-が あります。|Ada buku di atas meja.|There is a book on the desk.|机の上に本があります。
いえ-の なか-[に/を/へ] います。|Saya ada di dalam rumah.|I am inside the house.|家の中にいます。
いもうと-[が/を/で] います。|Saya ada adik perempuan.|I have a younger sister.|妹がいます。
えき-[は/を/に] あそこ-です。|Stesen di sebelah sana.|The station is over there.|駅はあそこです。`),
    buat: sents(`
+わたし-は ごはん-[を/へ/の] たべます。|Saya makan nasi.|I eat rice.|わたしはご飯を食べます。
おちゃ-[を/へ/の] のみます。|Saya minum teh.|I drink tea.|お茶を飲みます。
+まいにち がっこう-[へ/を/が] いきます。|Saya pergi ke sekolah setiap hari.|I go to school every day.|毎日学校へ行きます。
こうえん-[で/を/が] あそびます。|Saya bermain di taman.|I play in the park.|公園で遊びます。
+わたし-は {本|ほん}-[を/へ/の] よみます。|Saya membaca buku.|I read a book.|わたしは本を読みます。
ろくじ-[に/を/が] おきます。|Saya bangun pukul enam.|I get up at six o’clock.|六時に起きます。
にほんご-[を/へ/に] べんきょう-します。|Saya belajar bahasa Jepun.|I study Japanese.|日本語を勉強します。
ともだち-[と/を/へ] あそびます。|Saya bermain dengan kawan.|I play with a friend.|友達と遊びます。
テレビ-[を/へ/に] みます。|Saya menonton televisyen.|I watch television.|テレビを見ます。
きのう すし-[を/へ/に] たべました。|Semalam saya makan sushi.|I ate sushi yesterday.|昨日寿司を食べました。
なに-[を/へ/の] します-か。|Awak buat apa?|What do you do?|何をしますか。`),
    tolong: sents(`
わかりました。|Saya faham.|I understand.|わかりました。
わかりません。|Saya tidak faham.|I don’t understand.|わかりません。
もう-いちど おねがいします。|Tolong ulang sekali lagi.|Once more, please.|もう一度お願いします。
ゆっくり はなして ください。|Tolong cakap perlahan-lahan.|Please speak slowly.|ゆっくり話してください。
てつだって ください。|Tolong bantu saya.|Please help me. (with a task)|手伝ってください。
たすけて！|Tolong! (kecemasan)|Help! (emergency)|助けて！
ちょっと まって ください。|Tolong tunggu sebentar.|Please wait a moment.|ちょっと待ってください。
だいじょうぶ-です-か。|Awak tidak apa-apa?|Are you all right?|大丈夫ですか。
だいじょうぶ-です。|Saya tidak apa-apa.|I am all right.|大丈夫です。
にほんご-[で/を/が] なん-です-か。|Apa sebutannya dalam bahasa Jepun?|What is it in Japanese?|日本語で何ですか。`),
  };

  // ---------- short conversations ----------
  const D = {
    kenal: sents(`
はじめまして。 アイシャ-です。|Salam perkenalan. Saya Aisyah.|Nice to meet you. I am Aisyah.|はじめまして。アイシャです。|アイシャ
はじめまして。 けんた-です。|Salam perkenalan. Saya Kenta.|Nice to meet you. I am Kenta.|はじめまして。けんたです。|けんた
マレーシア-から きました。|Saya datang dari Malaysia.|I come from Malaysia.|マレーシアから来ました。|アイシャ
どうぞ よろしく おねがいします。|Harap dapat berkawan baik.|Pleased to meet you.|どうぞよろしくお願いします。|けんた`),
    ini: sents(`
これ-は なん-です-か。|Apa ini?|What is this?|これは何ですか。|サラ
それ-は おにぎり-です。|Itu bebola nasi.|That is a rice ball.|それはおにぎりです。|けんた
おいしい-です-か。|Sedapkah?|Is it delicious?|おいしいですか。|サラ
はい、 とても おいしい-です。|Ya, sangat sedap.|Yes, it is very delicious.|はい、とてもおいしいです。|けんた`),
    suka: sents(`
なに-が すき-です-か。|Awak suka apa?|What do you like?|何が好きですか。|けんた
サッカー-が すき-です。|Saya suka bola sepak.|I like football.|サッカーが好きです。|クマール
わたし-も すき-です！|Saya pun suka!|I like it too!|わたしも好きです！|けんた`),
    kedai: sents(`
いらっしゃいませ。|Selamat datang.|Welcome.|いらっしゃいませ。|てんいん
すみません。 これ-は いくら-です-か。|Tumpang tanya. Berapa harga ini?|Excuse me. How much is this?|すみません。これはいくらですか。|メイリン
ひゃくえん-です。|Seratus yen.|It is one hundred yen.|百円です。|てんいん
じゃあ、 これ-を ください。|Kalau begitu, saya mahu yang ini.|Then I’ll have this one, please.|じゃあ、これをください。|メイリン
はい、 どうぞ。|Nah, silakan.|Here you are.|はい、どうぞ。|てんいん`),
    mana: sents(`
すみません。 トイレ-は どこ-です-か。|Tumpang tanya. Di mana tandas?|Excuse me. Where is the toilet?|すみません。トイレはどこですか。|ダニエル
あそこ-です。|Di sebelah sana.|It is over there.|あそこです。|せんせい
ありがとう ございます。|Terima kasih.|Thank you.|ありがとうございます。|ダニエル`),
    pagi: sents(`
おはよう、 アイシャ-さん！|Selamat pagi, Aisyah!|Good morning, Aisyah!|おはよう、アイシャさん！|けんた
おはよう、 けんた-さん！|Selamat pagi, Kenta!|Good morning, Kenta!|おはよう、けんたさん！|アイシャ
きょう-は あつい-です-ね。|Hari ini panas, kan?|It’s hot today, isn’t it?|今日は暑いですね。|けんた
そう-です-ね。|Ya, betul.|Yes, it is.|そうですね。|アイシャ
いっしょに いきましょう。|Mari kita pergi bersama-sama.|Let’s go together.|一緒に行きましょう。|けんた
はい、 いきましょう！|Ya, mari!|Yes, let’s go!|はい、行きましょう！|アイシャ`),
    umur: sents(`
おなまえ-は なん-です-か。|Siapa nama awak?|What is your name?|お名前は何ですか。|メイリン
サラ-です。|Saya Sara.|I am Sara.|サラです。|サラ
なんさい-です-か。|Berapa umur awak?|How old are you?|何歳ですか。|メイリン
きゅうさい-です。|Sembilan tahun.|I am nine years old.|九歳です。|サラ
わたし-も きゅうさい-です！|Saya pun sembilan tahun!|I am nine too!|わたしも九歳です！|メイリン`),
    rumah: sents(`
ただいま。|Saya sudah balik.|I’m home.|ただいま。|アミール
おかえりなさい。|Selamat pulang.|Welcome home.|おかえりなさい。|おかあさん
はい、 おやつ-です-よ。|Nah, ini kudapan.|Here, it’s snack time.|はい、おやつですよ。|おかあさん
わあ、 おいしそう！ いただきます。|Wah, nampak sedap! (disebut sebelum makan)|Wow, it looks delicious! (said before eating)|わあ、おいしそう！いただきます。|アミール
ごちそうさま-でした。|(disebut selepas makan)|(said after eating)|ごちそうさまでした。|アミール`),
    main: sents(`
いっしょに あそびましょう！|Mari kita bermain bersama-sama!|Let’s play together!|一緒に遊びましょう！|プリヤ
いい-です-ね！ なに-を します-か。|Bagus! Kita buat apa?|Good idea! What shall we do?|いいですね！何をしますか。|けんた
サッカー-を しましょう。|Mari kita main bola sepak.|Let’s play football.|サッカーをしましょう。|プリヤ
はい、 しましょう！|Ya, mari!|Yes, let’s!|はい、しましょう！|けんた`),
    tolong: sents(`
せんせい、 わかりません。|Cikgu, saya tidak faham.|Teacher, I don’t understand.|先生、わかりません。|ダニエル
どこ-が わかりません-か。|Bahagian mana yang awak tidak faham?|Which part don’t you understand?|どこがわかりませんか。|せんせい
ここ-です。 もう-いちど おねがいします。|Di sini. Tolong ulang sekali lagi.|Here. Once more, please.|ここです。もう一度お願いします。|ダニエル
はい。 ゆっくり はなします-ね。|Baik. Saya akan cakap perlahan-lahan.|All right. I will speak slowly.|はい。ゆっくり話しますね。|せんせい
わかりました。 ありがとう ございます。|Saya faham. Terima kasih.|I understand. Thank you.|わかりました。ありがとうございます。|ダニエル`),
  };

  // the conversations in order: [key, topic it belongs to, picture, Malay title, English title]
  const TALKS = [
    ['pagi', 'salam', '☀️', 'Selamat pagi, kawan!', 'Good morning, friend!'], ['rumah', 'salam', '🏠', 'Balik ke rumah', 'Coming home'],
    ['kenal', 'kenal', '🤝', 'Kali pertama bertemu', 'Meeting for the first time'], ['umur', 'kenal', '🎂', 'Nama dan umur', 'Name and age'],
    ['ini', 'ini', '🍙', 'Apa ini?', 'What is this?'], ['suka', 'suka', '⚽', 'Awak suka apa?', 'What do you like?'],
    ['kedai', 'kedai', '🛍️', 'Di kedai', 'At the shop'], ['mana', 'mana', '🚻', 'Di mana tandas?', 'Where is the toilet?'],
    ['main', 'buat', '🛝', 'Jom main!', 'Let’s play!'], ['tolong', 'tolong', '🙋', 'Cikgu, saya tidak faham', 'Teacher, I don’t understand'],
  ].map(([id, unit, pic, ms, en]) => ({ id, unit, pic, ms, en, lines: D[id] }));

  // "What do you say?" questions: situation → right phrase, wrong phrases (all are sentences above)
  const SIT = [
    ['salam', 'Pukul 7 pagi, awak bertemu cikgu.', 'It is 7 a.m. and you meet your teacher.', 'おはよう ございます。', ['おやすみ-なさい。', 'ただいま。', 'ごちそうさま-でした。']],
    ['salam', 'Awak sudah masuk ke katil dan mahu tidur.', 'You are in bed and about to sleep.', 'おやすみ-なさい。', ['いってきます。', 'こんにちは。', 'いただきます。']],
    ['salam', 'Makanan sudah terhidang. Awak mahu mula makan.', 'The food is ready and you are about to eat.', 'いただきます。', ['ごちそうさま-でした。', 'おかえりなさい。', 'また あした。']],
    ['salam', 'Awak sudah habis makan.', 'You have finished your meal.', 'ごちそうさま-でした。', ['いただきます。', 'いってきます。', 'こんばんは。']],
    ['salam', 'Awak baru balik ke rumah.', 'You have just come home.', 'ただいま。', ['いってきます。', 'おやすみ-なさい。', 'どう-いたしまして。']],
    ['salam', 'Awak keluar dari rumah untuk ke sekolah.', 'You are leaving home for school.', 'いってきます。', ['ただいま。', 'おかえりなさい。', 'ごちそうさま-でした。']],
    ['salam', 'Kakak keluar dari rumah dan berkata “Ittekimasu!”', 'Your sister leaves home and says “Ittekimasu!”', 'いってらっしゃい。', ['ただいま。', 'いただきます。', 'おはよう ございます。']],
    ['salam', 'Ayah baru balik kerja dan berkata “Tadaima!”', 'Dad is back from work and says “Tadaima!”', 'おかえりなさい。', ['いってらっしゃい。', 'いただきます。', 'また あした。']],
    ['salam', 'Kawan berkata “Arigatō gozaimasu.”', 'A friend says “Arigatō gozaimasu.”', 'どう-いたしまして。', ['ごめんなさい。', 'ただいま。', 'こんばんは。']],
    ['salam', 'Awak terpecahkan cawan kawan.', 'You broke your friend’s cup by accident.', 'ごめんなさい。', ['どう-いたしまして。', 'いただきます。', 'おかえりなさい。']],
    ['kenal', 'Awak bertemu seseorang buat kali pertama.', 'You meet someone for the very first time.', 'はじめまして。', ['なんさい-です-か。', 'マレーシアじん-です。']],
    ['kedai', 'Awak mahu tahu harga sesuatu.', 'You want to know the price of something.', 'いくら-です-か。', ['いらっしゃいませ。', 'とても おいしい-です。', 'はい、 どうぞ。']],
    ['kedai', 'Awak tunjuk kek dan mahu membelinya.', 'You point at a cake and want to buy it.', 'これ-[を/が/で] ください。', ['いらっしゃいませ。', 'はい、 どうぞ。', 'ひゃくえん-です。']],
    ['mana', 'Awak perlu mencari tandas.', 'You need to find the toilet.', 'トイレ-[は/を/で] どこ-です-か。', ['ここ-です。', 'ねこ-[が/を/へ] います。', 'いもうと-[が/を/で] います。']],
    ['tolong', 'Cikgu bercakap terlalu laju.', 'The teacher is speaking too fast.', 'ゆっくり はなして ください。', ['たすけて！', 'わかりました。', 'だいじょうぶ-です。']],
    ['tolong', 'Kawan terjatuh di padang.', 'A friend falls over on the field.', 'だいじょうぶ-です-か。', ['わかりました。', 'もう-いちど おねがいします。', 'ゆっくり はなして ください。']],
    ['tolong', 'Awak mahu dengar ayat itu sekali lagi.', 'You want to hear the sentence again.', 'もう-いちど おねがいします。', ['たすけて！', 'だいじょうぶ-です。', 'わかりました。']],
    ['tolong', 'Awak dalam bahaya dan perlukan bantuan segera.', 'You are in danger and need help right now.', 'たすけて！', ['ちょっと まって ください。', 'わかりました。', 'だいじょうぶ-です。']],
  ].map(([unit, ms, en, a, wrong]) => ({ unit, ms, en, a, wrong }));

  return { W, T, D, TALKS, SIT };
})();
