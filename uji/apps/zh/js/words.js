/* MandarinMagik word list. One word per line:
     characters | pinyin | Bahasa Melayu | English | picture
   - pinyin: one syllable per character, separated by a space. Use _ where the written pinyin has a space (nǐ_hǎo).
   - pinyin shows the dictionary tone. Tone changes in speech (ní hǎo) are explained in the lessons, not written here.
   - every word used in a sentence must be in this list, so that a pupil can tap it and see what it means. */
window.WORDS = (() => {
  const W = {};
  const add = (text) => text.trim().split('\n').forEach((l) => {
    const [z, p, ms, en, pic] = l.split('|').map((x) => x.trim());
    if (W[z]) throw new Error('Duplicate word ' + z);
    W[z] = { z, syl: p.split(/[ _]/), p: join(p), ms, en, pic: pic || '' };
  });
  // "nǎi nai" -> "nǎinai"; a, o or e after another syllable takes an apostrophe: "zǎo ān" -> "zǎo'ān"
  const join = (p) => p.replace(/ ([aāáǎàeēéěèoōóǒò])/g, "'$1").replace(/ /g, '').replace(/_/g, ' ');

  // ---------- 1 tones ----------
  add(`
妈|mā|emak|mum|👩
麻|má|kebas|numb|
马|mǎ|kuda|horse|🐴
骂|mà|memarahi|to scold|
吗|ma|…kah? (kata tanya)|(makes a question)|❓
八|bā|lapan|eight|8️⃣
拔|bá|mencabut|to pull out|
把|bǎ|memegang|to hold|
爸|bà|ayah|dad|👨`);
  // ---------- 2 greetings ----------
  add(`
你好|nǐ_hǎo|helo|hello|👋
早安|zǎo ān|selamat pagi|good morning|🌅
晚安|wǎn ān|selamat malam (sebelum tidur)|good night|🌙
再见|zài jiàn|selamat tinggal, jumpa lagi|goodbye|🚪
谢谢|xiè xie|terima kasih|thank you|💐
不客气|bù_kè qi|sama-sama|you're welcome|😊
对不起|duì bu qǐ|maaf|sorry|🙇
没关系|méi_guān xi|tidak mengapa|it's all right|👌
请|qǐng|sila, tolong|please|🤲
老师|lǎo shī|guru|teacher|👩‍🏫
朋友|péng you|kawan|friend|🧑‍🤝‍🧑`);
  // ---------- 3 numbers ----------
  add(`
零|líng|sifar|zero|0️⃣
一|yī|satu|one|1️⃣
二|èr|dua|two|2️⃣
三|sān|tiga|three|3️⃣
四|sì|empat|four|4️⃣
五|wǔ|lima|five|5️⃣
六|liù|enam|six|6️⃣
七|qī|tujuh|seven|7️⃣
九|jiǔ|sembilan|nine|9️⃣
十|shí|sepuluh|ten|🔟`);
  // ---------- 4 family ----------
  add(`
爸爸|bà ba|bapa|father|👨
妈妈|mā ma|ibu|mother|👩
哥哥|gē ge|abang|older brother|👦
姐姐|jiě jie|kakak|older sister|👧
弟弟|dì di|adik lelaki|younger brother|🧒
妹妹|mèi mei|adik perempuan|younger sister|🎀
爷爷|yé ye|datuk (sebelah bapa)|grandfather (father's side)|👴
奶奶|nǎi nai|nenek (sebelah bapa)|grandmother (father's side)|👵
宝宝|bǎo bao|bayi|baby|👶
家|jiā|rumah, keluarga|home, family|🏡`);
  // ---------- 5 colours ----------
  add(`
红色|hóng sè|merah|red|🔴
黄色|huáng sè|kuning|yellow|🟡
蓝色|lán sè|biru|blue|🔵
绿色|lǜ sè|hijau|green|🟢
橙色|chéng sè|jingga|orange (colour)|🟠
紫色|zǐ sè|ungu|purple|🟣
褐色|hè sè|perang, coklat|brown|🟤
白色|bái sè|putih|white|⚪
黑色|hēi sè|hitam|black|⚫
颜色|yán sè|warna|colour|🎨`);
  // ---------- 6 about me ----------
  add(`
我|wǒ|saya|I, me|🙋
你|nǐ|awak|you|🫵
他|tā|dia (lelaki)|he, him|👦
她|tā|dia (perempuan)|she, her|👧
我们|wǒ men|kami, kita|we, us|👨‍👩‍👧‍👦
名字|míng zi|nama|name|🏷️
岁|suì|tahun (umur)|years old|🎂
男孩|nán hái|budak lelaki|boy|👦
女孩|nǚ hái|budak perempuan|girl|👧
学生|xué sheng|murid|pupil, student|🧑‍🎓
马来西亚|Mǎ lái xī yà|Malaysia|Malaysia|🇲🇾`);
  // ---------- 7 animals ----------
  add(`
猫|māo|kucing|cat|🐱
狗|gǒu|anjing|dog|🐶
鸟|niǎo|burung|bird|🐦
鱼|yú|ikan|fish|🐟
鸡|jī|ayam|chicken|🐔
牛|niú|lembu|cow|🐄
羊|yáng|kambing|goat, sheep|🐐
鸭子|yā zi|itik|duck|🦆
兔子|tù zi|arnab|rabbit|🐰
猴子|hóu zi|monyet|monkey|🐒
大象|dà xiàng|gajah|elephant|🐘
老虎|lǎo hǔ|harimau|tiger|🐯`);
  // ---------- 8 food and drink ----------
  add(`
饭|fàn|nasi|rice (cooked)|🍚
面|miàn|mi|noodles|🍜
面包|miàn bāo|roti|bread|🍞
鸡蛋|jī dàn|telur ayam|egg|🥚
鸡肉|jī ròu|daging ayam|chicken meat|🍗
菜|cài|sayur|vegetables|🥬
水|shuǐ|air|water|💧
茶|chá|teh|tea|🍵
牛奶|niú nǎi|susu|milk|🥛
果汁|guǒ zhī|jus buah|fruit juice|🧃
椰浆饭|yē jiāng fàn|nasi lemak|nasi lemak|
沙爹|shā diē|satay|satay|🍢`);
  // ---------- 9 fruit ----------
  add(`
水果|shuǐ guǒ|buah-buahan|fruit|🧺
苹果|píng guǒ|epal|apple|🍎
香蕉|xiāng jiāo|pisang|banana|🍌
橙|chéng|oren|orange (fruit)|🍊
西瓜|xī guā|tembikai|watermelon|🍉
葡萄|pú tao|anggur|grapes|🍇
芒果|máng guǒ|mangga|mango|🥭
黄梨|huáng lí|nanas|pineapple|🍍
草莓|cǎo méi|strawberi|strawberry|🍓
椰子|yē zi|kelapa|coconut|🥥
木瓜|mù guā|betik|papaya|
榴梿|liú lián|durian|durian|`);
  // ---------- 10 body ----------
  add(`
头|tóu|kepala|head|🗣️
头发|tóu fa|rambut|hair|💇
脸|liǎn|muka|face|🙂
眼睛|yǎn jing|mata|eye|👀
耳朵|ěr duo|telinga|ear|👂
鼻子|bí zi|hidung|nose|👃
嘴巴|zuǐ ba|mulut|mouth|👄
牙齿|yá chǐ|gigi|tooth|🦷
手|shǒu|tangan|hand|✋
脚|jiǎo|kaki|foot|🦶
肚子|dù zi|perut|tummy|`);
  // ---------- 11 school ----------
  add(`
学校|xué xiào|sekolah|school|🏫
课室|kè shì|bilik darjah|classroom|
同学|tóng xué|rakan sekelas|classmate|👫
书|shū|buku|book|📖
书包|shū bāo|beg sekolah|school bag|🎒
笔|bǐ|pen|pen|🖊️
铅笔|qiān bǐ|pensel|pencil|✏️
尺|chǐ|pembaris|ruler|📏
剪刀|jiǎn dāo|gunting|scissors|✂️
桌子|zhuō zi|meja|table, desk|
椅子|yǐ zi|kerusi|chair|🪑
功课|gōng kè|kerja sekolah|homework|📝`);
  // ---------- 12 home ----------
  add(`
房子|fáng zi|rumah (bangunan)|house|🏠
房间|fáng jiān|bilik|room|
客厅|kè tīng|ruang tamu|living room|🛋️
厨房|chú fáng|dapur|kitchen|🍳
厕所|cè suǒ|tandas|toilet|🚽
门|mén|pintu|door|🚪
窗户|chuāng hu|tingkap|window|🪟
床|chuáng|katil|bed|🛏️
灯|dēng|lampu|light, lamp|💡
电视|diàn shì|televisyen|television|📺
冰箱|bīng xiāng|peti sejuk|fridge|🧊
风扇|fēng shàn|kipas|fan|🌀`);
  // ---------- 13 days and time ----------
  add(`
今天|jīn tiān|hari ini|today|📅
明天|míng tiān|esok|tomorrow|⏭️
昨天|zuó tiān|semalam|yesterday|⏮️
早上|zǎo shang|pagi|morning|🌅
下午|xià wǔ|petang|afternoon|🌇
晚上|wǎn shang|malam|evening, night|🌃
星期一|xīng qī yī|Isnin|Monday|
星期二|xīng qī èr|Selasa|Tuesday|
星期三|xīng qī sān|Rabu|Wednesday|
星期四|xīng qī sì|Khamis|Thursday|
星期五|xīng qī wǔ|Jumaat|Friday|
星期六|xīng qī liù|Sabtu|Saturday|
星期日|xīng qī rì|Ahad|Sunday|`);
  // ---------- 14 weather ----------
  add(`
天气|tiān qì|cuaca|weather|🌦️
太阳|tài yáng|matahari|sun|☀️
云|yún|awan|cloud|☁️
雨|yǔ|hujan|rain|🌧️
风|fēng|angin|wind|💨
彩虹|cǎi hóng|pelangi|rainbow|🌈
雨伞|yǔ sǎn|payung|umbrella|☂️
热|rè|panas|hot|🥵
冷|lěng|sejuk|cold|🥶
下雨|xià yǔ|hujan turun|to rain|☔
打雷|dǎ léi|guruh berdentum|to thunder|⛈️`);
  // ---------- 15 places and transport ----------
  add(`
车|chē|kereta, kenderaan|car, vehicle|🚗
巴士|bā shì|bas|bus|🚌
德士|dé shì|teksi|taxi|🚕
脚车|jiǎo chē|basikal|bicycle|🚲
火车|huǒ chē|kereta api|train|🚆
飞机|fēi jī|kapal terbang|aeroplane|✈️
船|chuán|kapal, bot|ship, boat|🚢
巴刹|bā shā|pasar|market|
商店|shāng diàn|kedai|shop|🏪
医院|yī yuàn|hospital|hospital|🏥
公园|gōng yuán|taman|park|🏞️
图书馆|tú shū guǎn|perpustakaan|library|📚`);
  // ---------- 16 feelings ----------
  add(`
开心|kāi xīn|gembira|happy|😄
难过|nán guò|sedih|sad|😢
生气|shēng qì|marah|angry|😠
累|lèi|penat|tired|😫
饿|è|lapar|hungry|🤤
口渴|kǒu kě|dahaga|thirsty|🥤
怕|pà|takut|afraid|😨
生病|shēng bìng|sakit|ill|🤒
喜欢|xǐ huan|suka|to like|👍
爱|ài|sayang|to love|❤️`);
  // ---------- 17 shop ----------
  add(`
买|mǎi|membeli|to buy|🛒
卖|mài|menjual|to sell|
钱|qián|wang, duit|money|💵
多少|duō shao|berapa|how much, how many|
令吉|lìng jí|ringgit|ringgit|
仙|xiān|sen|sen|🪙
贵|guì|mahal|expensive|💎
便宜|pián yi|murah|cheap|🏷️
大|dà|besar|big|🐘
小|xiǎo|kecil|small|🐜
要|yào|mahu|to want|
这个|zhè ge|yang ini|this one|👇`);
  // ---------- 18 celebrations ----------
  add(`
生日|shēng rì|hari jadi|birthday|🎂
快乐|kuài lè|gembira, selamat|happy|🥳
新年|xīn nián|tahun baharu|new year|🎆
开斋节|kāi zhāi jié|Hari Raya Aidilfitri|Hari Raya Aidilfitri|🕌
屠妖节|tú yāo jié|Deepavali|Deepavali|🪔
圣诞节|shèng dàn jié|Krismas|Christmas|🎄
国庆日|guó qìng rì|Hari Kebangsaan|National Day|🇲🇾
礼物|lǐ wù|hadiah|present|🎁
蛋糕|dàn gāo|kek|cake|🍰
红包|hóng bāo|ang pau|red packet|🧧
灯笼|dēng lóng|tanglung|lantern|🏮`);

  // ---------- helper words used in sentences ----------
  add(`
很|hěn|sangat (penyambung sebelum kata sifat)|very (links to a describing word)|
好|hǎo|baik|good, well|
也|yě|juga|also|
见|jiàn|jumpa|to see, to meet|
进|jìn|masuk|to enter|
坐|zuò|duduk; naik (kenderaan)|to sit; to go by|
有|yǒu|ada, mempunyai|to have|
没有|méi yǒu|tidak ada|do not have|
几|jǐ|berapa|how many|
两|liǎng|dua (sebelum penjodoh bilangan)|two (when counting things)|
个|gè|orang, buah, biji (penjodoh bilangan umum)|(general counting word)|
本|běn|buah (penjodoh bilangan buku)|(counting word for books)|
支|zhī|batang (penjodoh bilangan pen)|(counting word for pens)|
只|zhī|ekor, belah (penjodoh bilangan haiwan, tangan)|(counting word for animals, hands)|
加|jiā|tambah|plus|
是|shì|ialah, adalah|is, am, are|
不是|bù_shì|bukan|is not|
不|bù|tidak|not|
的|de|(kata milik atau penerangan)|('s, or links a description)|
这|zhè|ini|this|
那|nà|itu|that|
谁|shéi|siapa|who|
什么|shén me|apa|what|
呢|ne|pula? (soal balik)|and…? (asks back)|
那里|nà li|di sana|over there|
它|tā|ia, dia (haiwan, benda)|it|
吧|ba|(ajakan: mari, jom)|(let's; softens a suggestion)|
帮|bāng|menolong|to help|🤝
怎么|zěn me|bagaimana (cara)|how|
怎么了|zěn me_le|kenapa, apa masalahnya|what's wrong|
多|duō|banyak|many, much|
医生|yī shēng|doktor|doctor|🧑‍⚕️
喂|wéi|helo (di telefon)|hello (on the phone)|📞
球|qiú|bola|ball|⚽
人|rén|orang|person|
天空|tiān kōng|langit|sky|
草|cǎo|rumput|grass|
叫|jiào|bernama|to be called|
小明|Xiǎo míng|Xiaoming (nama)|Xiaoming (a name)|
美玲|Měi líng|Meiling (nama)|Meiling (a name)|
会|huì|boleh, pandai|can, know how to|
说|shuō|bercakap|to speak|
马来语|Mǎ lái yǔ|bahasa Melayu|Malay language|
华语|huá yǔ|bahasa Mandarin|Mandarin|
飞|fēi|terbang|to fly|
游泳|yóu yǒng|berenang|to swim|
长|cháng|panjang|long|
快|kuài|laju|fast|
吃|chī|makan|to eat|
喝|hē|minum|to drink|
好吃|hǎo chī|sedap|tasty|
甜|tián|manis|sweet|
香|xiāng|harum, wangi|smells good|
了|le|(sudah, atau keadaan berubah)|(shows a change or a finished action)|
一起|yī qǐ|bersama-sama|together|
吃饭|chī fàn|makan nasi, makan|to have a meal|
用|yòng|menggunakan|to use|
看|kàn|melihat, menonton|to look, to watch|
听|tīng|mendengar|to listen|
洗|xǐ|membasuh|to wash|
痛|tòng|sakit|to hurt|
去|qù|pergi|to go|
在|zài|berada di|to be at|
里|lǐ|di dalam|inside|
哪里|nǎ lǐ|di mana|where|
打开|dǎ kāi|buka|to open|
做|zuò|membuat|to do|
可以|kě yǐ|boleh|may, can|
开|kāi|buka; pasang|to open; to switch on|
关|guān|tutup; padam|to close; to switch off|
干净|gān jìng|bersih|clean|
现在|xiàn zài|sekarang|now|
点|diǎn|pukul|o'clock|
起床|qǐ chuáng|bangun tidur|to get up|
睡觉|shuì jiào|tidur|to sleep|
怎么样|zěn me yàng|bagaimana|how is it|
看见|kàn jiàn|nampak|to see|
外面|wài miàn|di luar|outside|
开车|kāi chē|memandu kereta|to drive|
玩|wán|bermain|to play|
为什么|wèi_shén me|kenapa|why|
因为|yīn wèi|kerana|because|
不要|bù_yào|jangan; tidak mahu|don't; not want|
太|tài|terlalu|too|
一点|yī diǎn|sedikit|a little|
给|gěi|memberi|to give|
祝|zhù|mendoakan, mengucapkan|to wish|
穿|chuān|memakai|to wear|
新|xīn|baharu|new|
衣服|yī fu|baju, pakaian|clothes|
送|sòng|memberi (hadiah)|to give (a present)|`);
  return W;
})();
