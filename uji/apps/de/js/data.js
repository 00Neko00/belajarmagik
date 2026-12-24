/* DeutschMagik — kandungan kursus / course content.
   WORDS      German | plural | Bahasa Melayu | English | picture      (nouns carry their article; plural "-" = normally no plural)
   SENTENCES  German with the *gap* marked | Bahasa Melayu | English | wrong choices for the gap
   QS         question MS | question EN | answer | wrong choices | why MS | why EN      ("a = b" inside a choice means MS = EN)
   Pronunciation lives in js/pron.js. */
window.COURSE = (() => {
  const rows = (t) => t.trim().split('\n').map((l) => l.split('|').map((x) => x.trim()));
  const words = (t) => rows(t).map(([de, pl, ms, en, pic]) => {
    const m = de.match(/^(der|die|das) (.+)$/);
    return { de, art: m ? m[1] : '', noun: m ? m[2] : de, pl: pl && pl !== '-' ? pl : '', ms, en, pic: pic || '' };
  });
  const sents = (t) => rows(t).map(([raw, ms, en, wrong]) => ({ de: raw.replace(/\*/g, ''), raw, gap: (raw.match(/\*(.+?)\*/) || [])[1], ms, en, wrong: (wrong || '').split(',').map((x) => x.trim()).filter(Boolean) }));
  const both = (x) => { const p = x.split(' = '); return [p[0], p[1] || p[0]]; };
  const quiz = (t) => rows(t).map(([ms, en, ans, wrong, wms, wen]) => ({ q: [ms, en], ans: both(ans), wrong: wrong.split(',').map((x) => both(x.trim())), why: [wms, wen] }));
  const U = [];
  const unit = (id, lv, icon, color, ms, en, o) => U.push({ id, lv, icon, color, title: [ms, en], tips: o.tips || [], table: o.table, words: words(o.words), sents: o.sents ? sents(o.sents) : [], qs: o.qs ? quiz(o.qs) : [], noQuizWords: !!o.noQuizWords });

  // ================= TAHAP 1: BUNYI & SALAM =================
  unit('abc', 1, '🔤', '#e4572e', 'Abjad Jerman', 'The German Alphabet', {
    tips: [
      ['Abjad Jerman ada <b>26 huruf</b> yang sama dengan abjad kita, dan 4 huruf istimewa: <b>ä, ö, ü, ß</b>.', 'German uses the same <b>26 letters</b> we know, plus 4 special ones: <b>ä, ö, ü, ß</b>.'],
      ['Semua <b>kata nama</b> bermula dengan <b>huruf besar</b>, walaupun di tengah ayat: der <b>A</b>pfel.', 'Every <b>noun</b> starts with a <b>capital letter</b>, even in the middle of a sentence: der <b>A</b>pfel.'],
      ['<b>der, die, das</b> semuanya bermaksud “the”. Hafal kata nama bersama artikelnya.', '<b>der, die, das</b> all mean “the”. Always learn a noun together with its article.'],
    ],
    table: 'letters',
    words: `
der Apfel|Äpfel|epal|apple|🍎
der Ball|Bälle|bola|ball|⚽
der Computer|Computer|komputer|computer|💻
der Delfin|Delfine|ikan lumba-lumba|dolphin|🐬
der Elefant|Elefanten|gajah|elephant|🐘
der Fisch|Fische|ikan|fish|🐟
die Gitarre|Gitarren|gitar|guitar|🎸
das Haus|Häuser|rumah|house|🏠
der Igel|Igel|landak kecil|hedgehog|🦔
die Jacke|Jacken|jaket|jacket|🧥
die Katze|Katzen|kucing|cat|🐱
die Lampe|Lampen|lampu|lamp|
die Maus|Mäuse|tikus|mouse|🐭
die Nase|Nasen|hidung|nose|👃
die Orange|Orangen|oren|orange|🍊
die Pizza|Pizzas|piza|pizza|🍕
die Qualle|Quallen|obor-obor|jellyfish|
der Regen|-|hujan|rain|🌧️
die Sonne|Sonnen|matahari|sun|☀️
der Tisch|Tische|meja|table|
die Uhr|Uhren|jam|clock|🕐
der Vogel|Vögel|burung|bird|🐦
das Wasser|-|air|water|💧
das Xylofon|Xylofone|xilofon|xylophone|
die Yacht|Yachten|kapal layar mewah|yacht|🛥️
der Zug|Züge|kereta api|train|🚆`,
    qs: `
Berapakah huruf istimewa dalam bahasa Jerman?|How many special letters does German have?|4 (ä ö ü ß)|2 (ä ö),3 (ä ö ü),5 (ä ö ü ß é)|Huruf istimewa Jerman ialah ä, ö, ü dan ß.|The special German letters are ä, ö, ü and ß.
Mana satu ditulis dengan betul?|Which one is written correctly?|der Apfel|der apfel,Der apfel,der aPfel|Kata nama Jerman sentiasa bermula dengan huruf besar.|German nouns always start with a capital letter.
Huruf <b>W</b> dalam Wasser berbunyi seperti…|The letter <b>W</b> in Wasser sounds like…|v|w,f,b|W Jerman berbunyi “v”: Wasser.|German W sounds like “v”: Wasser.
Huruf <b>V</b> dalam Vogel berbunyi seperti…|The letter <b>V</b> in Vogel sounds like…|f|v,b,w|V dalam banyak perkataan Jerman berbunyi “f”: Vogel.|V sounds like “f” in many German words: Vogel.
Huruf <b>J</b> dalam Jacke berbunyi seperti…|The letter <b>J</b> in Jacke sounds like…|y (yo-yo)|j (jam),h (hari = hat),g (gol = go)|J Jerman berbunyi “y”: Jacke.|German J sounds like “y”: Jacke.
Huruf <b>Z</b> dalam Zug berbunyi seperti…|The letter <b>Z</b> in Zug sounds like…|ts|z,s,j|Z Jerman berbunyi “ts”: Zug.|German Z sounds like “ts”: Zug.`,
  });

  unit('umlaut', 1, '✨', '#c2347a', 'Huruf Istimewa: ä ö ü ß', 'Special Letters: ä ö ü ß', {
    tips: [
      ['<b>ä</b> berbunyi seperti “e” dalam <i>epal</i>.', '<b>ä</b> sounds like the “e” in <i>bed</i>.'],
      ['<b>ö</b>: sebut “e” (seperti <i>epal</i>), kemudian <b>bulatkan bibir</b>.', '<b>ö</b>: say “ay”, then <b>round your lips</b>.'],
      ['<b>ü</b>: sebut “i”, kemudian <b>muncungkan bibir</b> seperti mahu bersiul.', '<b>ü</b>: say “ee”, then <b>push your lips out</b> as if to whistle.'],
      ['<b>ß</b> berbunyi “s” yang tajam. Ia bukan huruf B! Kalau tiada papan kekunci Jerman, tulis <b>ss</b>.', '<b>ß</b> is a sharp “s”. It is not a B! Without a German keyboard, write <b>ss</b>.'],
      ['Tanpa papan kekunci Jerman: ä = <b>ae</b>, ö = <b>oe</b>, ü = <b>ue</b>.', 'Without a German keyboard: ä = <b>ae</b>, ö = <b>oe</b>, ü = <b>ue</b>.'],
      ['Titik di atas huruf itu penting! <b>schon</b> = sudah, <b>schön</b> = cantik.', 'The dots matter! <b>schon</b> = already, <b>schön</b> = beautiful.'],
    ],
    words: `
der Bär|Bären|beruang|bear|🐻
der Käse|-|keju|cheese|🧀
das Mädchen|Mädchen|budak perempuan|girl|👧
der Löwe|Löwen|singa|lion|🦁
der König|Könige|raja|king|🤴
schön||cantik|beautiful|
die Tür|Türen|pintu|door|🚪
der Schlüssel|Schlüssel|kunci|key|🔑
grün||hijau|green|🟢
fünf||lima|five|5️⃣
die Straße|Straßen|jalan raya|street|🛣️
der Fuß|Füße|kaki (tapak)|foot|🦶
heiß||panas|hot|🥵
süß||manis; comel|sweet; cute|🍬`,
    sents: `
Der Bär ist *süß*.|Beruang itu comel.|The bear is cute.|grün,heiß,fünf
Die Tür ist *grün*.|Pintu itu hijau.|The door is green.|süß,schön,heiß
Der *Käse* ist gut.|Keju itu sedap.|The cheese is good.|König,Fuß,Bär
Das Mädchen ist *schön*.|Budak perempuan itu cantik.|The girl is beautiful.|schon,heiß,grün`,
    qs: `
Huruf <b>ß</b> berbunyi seperti…|The letter <b>ß</b> sounds like…|s|b,z,p|ß ialah bunyi “s” yang tajam, contohnya Fuß.|ß is a sharp “s”, for example Fuß.
Tiada huruf <b>ü</b> pada papan kekunci. Apakah gantinya?|There is no <b>ü</b> on your keyboard. What can you write?|ue|u,oo,ui|ü = ue, ö = oe, ä = ae.|ü = ue, ö = oe, ä = ae.
Tiada huruf <b>ß</b> pada papan kekunci. Apakah gantinya?|There is no <b>ß</b> on your keyboard. What can you write?|ss|B,sz,z|ß = ss, contohnya Straße = Strasse.|ß = ss, for example Straße = Strasse.
Mana satu bermaksud <b>cantik</b>?|Which one means <b>beautiful</b>?|schön|schon,schun,schän|schön = cantik, schon = sudah. Titik itu penting!|schön = beautiful, schon = already. The dots matter!
Bagaimana cara menyebut <b>ü</b>?|How do you say <b>ü</b>?|sebut “i” dengan bibir muncung = say “ee” with rounded lips|sebut “a” dengan mulut besar = say “ah” with a wide mouth,sebut “u” sambil senyum = say “oo” with a smile,sebut “s” tajam = say a sharp “s”|Sebut “i”, kemudian muncungkan bibir: Tür.|Say “ee”, then round your lips: Tür.`,
  });

  unit('bunyi', 1, '👄', '#6554c0', 'Gabungan Bunyi', 'Letter Teams', {
    tips: [
      ['<b>ei</b> berbunyi “ai”, tetapi <b>ie</b> berbunyi “ii”. Jangan tertukar!', '<b>ei</b> sounds like “eye”, but <b>ie</b> sounds like “ee”. Don’t mix them up!'],
      ['<b>eu</b> dan <b>äu</b> berbunyi “oi”. <b>au</b> berbunyi “au” seperti <i>pulau</i>.', '<b>eu</b> and <b>äu</b> sound like “oy”. <b>au</b> sounds like “ow” in <i>cow</i>.'],
      ['<b>sch</b> berbunyi “sy” seperti <i>syarikat</i>.', '<b>sch</b> sounds like “sh” in <i>ship</i>.'],
      ['<b>st-</b> dan <b>sp-</b> pada awal kata berbunyi “syt” dan “syp”.', '<b>st-</b> and <b>sp-</b> at the start of a word sound like “sht” and “shp”.'],
      ['<b>ch</b> selepas a, o, u, au berbunyi “kh” (Bu<b>ch</b>). Selepas i, e, ä, ö, ü dan l bunyinya lembut seperti “hy” (i<b>ch</b>, Mil<b>ch</b>).', '<b>ch</b> after a, o, u, au is a throaty “kh” (Bu<b>ch</b>). After i, e, ä, ö, ü and l it is soft, like the start of “huge” (i<b>ch</b>, Mil<b>ch</b>).'],
    ],
    words: `
das Eis|-|aiskrim; ais|ice cream; ice|🍦
drei||tiga|three|3️⃣
die Biene|Bienen|lebah|bee|🐝
vier||empat|four|4️⃣
die Eule|Eulen|burung hantu|owl|🦉
neun||sembilan|nine|9️⃣
das Auto|Autos|kereta|car|🚗
der Baum|Bäume|pokok|tree|🌳
das Schiff|Schiffe|kapal|ship|🚢
die Schule|Schulen|sekolah|school|🏫
der Stern|Sterne|bintang|star|⭐
der Spiegel|Spiegel|cermin|mirror|🪞
das Buch|Bücher|buku|book|📕
die Milch|-|susu|milk|🥛
ich||saya|I|
ja||ya|yes|`,
    sents: `
Ich habe *drei* Bücher.|Saya ada tiga buku.|I have three books.|vier,neun,ja
Das *Eis* ist gut.|Aiskrim itu sedap.|The ice cream is good.|Auto,Schiff,Buch
Die *Eule* ist im Baum.|Burung hantu itu di dalam pokok.|The owl is in the tree.|Milch,Schule,Biene
Ja, das ist mein *Auto*.|Ya, itu kereta saya.|Yes, that is my car.|Schiff,Buch,Eis`,
    qs: `
<b>ei</b> dalam drei berbunyi seperti…|<b>ei</b> in drei sounds like…|ai = eye|ii = ee,oi = oy,au = ow|ei = ai: drei, Eis.|ei = eye: drei, Eis.
<b>ie</b> dalam Biene berbunyi seperti…|<b>ie</b> in Biene sounds like…|ii = ee|ai = eye,oi = oy,é = e|ie = ii: Biene, vier.|ie = ee: Biene, vier.
<b>eu</b> dalam Eule berbunyi seperti…|<b>eu</b> in Eule sounds like…|oi = oy|ai = eye,au = ow,ii = ee|eu = oi: Eule, neun.|eu = oy: Eule, neun.
<b>äu</b> dalam Bäume berbunyi seperti…|<b>äu</b> in Bäume sounds like…|oi = oy|au = ow,ai = eye,ii = ee|äu = oi, sama seperti eu.|äu = oy, the same as eu.
<b>sch</b> dalam Schule berbunyi seperti…|<b>sch</b> in Schule sounds like…|sy = sh|sk,s,c = ch|sch = sy: Schule, Schiff.|sch = sh: Schule, Schiff.
<b>St</b> dalam Stern berbunyi seperti…|<b>St</b> in Stern sounds like…|syt = sht|st,sp,t|st- pada awal kata = syt: Stern.|st- at the start of a word = sht: Stern.
Perkataan mana ada bunyi <b>ch</b> yang lembut?|Which word has the soft <b>ch</b>?|ich|Buch,acht,Schule|Selepas i, ch berbunyi lembut: ich. Dalam Buch dan acht bunyinya “kh”.|After i, ch is soft: ich. In Buch and acht it is the throaty “kh”.`,
  });

  unit('salam', 1, '👋', '#1f8a5b', 'Salam & Kata Sopan', 'Greetings & Polite Words', {
    tips: [
      ['<b>Hallo</b> dan <b>Tschüss</b> untuk kawan. <b>Guten Tag</b> dan <b>Auf Wiedersehen</b> lebih sopan, untuk orang dewasa.', 'Use <b>Hallo</b> and <b>Tschüss</b> with friends. <b>Guten Tag</b> and <b>Auf Wiedersehen</b> are more polite, for adults.'],
      ['<b>bitte</b> ada dua maksud: “tolong / sila” dan “sama-sama”.', '<b>bitte</b> has two meanings: “please” and “you’re welcome”.'],
      ['Untuk kawan: <b>Wie geht es dir?</b> Untuk orang dewasa yang belum dikenali: <b>Wie geht es Ihnen?</b>', 'To a friend: <b>Wie geht es dir?</b> To an adult you don’t know well: <b>Wie geht es Ihnen?</b>'],
    ],
    words: `
Hallo||helo|hello|👋
Guten Morgen||selamat pagi|good morning|🌅
Guten Tag||selamat sejahtera (siang)|good day; hello|
Guten Abend||selamat petang; selamat malam (berjumpa)|good evening|🌆
Gute Nacht||selamat malam (mahu tidur)|good night|😴
Tschüss||bai|bye|
Auf Wiedersehen||selamat tinggal|goodbye|
Bis morgen||jumpa esok|see you tomorrow|
bitte||tolong; sama-sama|please; you’re welcome|
danke||terima kasih|thank you|🙏
Entschuldigung||maafkan saya|excuse me; sorry|
nein||tidak|no|🙅`,
    sents: `
Hallo, ich *heiße* Lena.|Helo, nama saya Lena.|Hello, my name is Lena.|danke,bitte,geht
Guten *Morgen*, Mama!|Selamat pagi, emak!|Good morning, Mum!|Nacht,Hallo,Danke
Wie *geht* es dir?|Apa khabar?|How are you?|heiße,bitte,ist
Mir geht es *gut*, danke.|Saya khabar baik, terima kasih.|I am fine, thank you.|Tag,bitte,Nacht
Ein Wasser, *bitte*.|Tolong beri saya air.|A water, please.|Tschüss,Hallo,nein
Vielen *Dank*!|Terima kasih banyak!|Thank you very much!|Tag,Abend,Morgen
Gute *Nacht*, Papa!|Selamat malam, ayah!|Good night, Dad!|Morgen,Tag,Hallo`,
    qs: `
Kamu mahu tidur. Apakah yang kamu ucapkan?|You are going to bed. What do you say?|Gute Nacht|Guten Morgen,Guten Tag,Hallo|Gute Nacht diucapkan sebelum tidur.|You say Gute Nacht before you sleep.
Kawan berkata “Danke!”. Apakah jawapanmu?|A friend says “Danke!”. What do you answer?|Bitte!|Hallo!,Nein!,Tschüss!|bitte juga bermaksud “sama-sama”.|bitte also means “you’re welcome”.
Kamu terlanggar seseorang. Apakah yang kamu ucapkan?|You bump into someone. What do you say?|Entschuldigung!|Gute Nacht!,Danke!,Bis morgen!|Entschuldigung = maafkan saya.|Entschuldigung = excuse me; sorry.
Kamu berjumpa cikgu pada waktu pagi. Apakah yang kamu ucapkan?|You meet your teacher in the morning. What do you say?|Guten Morgen|Gute Nacht,Guten Abend,Tschüss|Guten Morgen = selamat pagi.|Guten Morgen = good morning.`,
  });

  unit('nombor', 1, '🔢', '#2f7de1', 'Nombor 0 – 20', 'Numbers 0 – 20', {
    tips: [
      ['Nombor 13 hingga 19: nombor kecil + <b>zehn</b>. Contoh: drei + zehn = <b>dreizehn</b> (13).', 'Numbers 13 to 19: small number + <b>zehn</b>. Example: drei + zehn = <b>dreizehn</b> (13).'],
      ['Awas ejaan: <b>sechzehn</b> (16, tanpa s) dan <b>siebzehn</b> (17, tanpa en).', 'Watch the spelling: <b>sechzehn</b> (16, no s) and <b>siebzehn</b> (17, no en).'],
      ['<b>elf</b> (11) dan <b>zwölf</b> (12) perlu dihafal.', '<b>elf</b> (11) and <b>zwölf</b> (12) have to be learned by heart.'],
    ],
    words: `
null||sifar|zero|0️⃣
eins||satu|one|1️⃣
zwei||dua|two|2️⃣
drei||tiga|three|3️⃣
vier||empat|four|4️⃣
fünf||lima|five|5️⃣
sechs||enam|six|6️⃣
sieben||tujuh|seven|7️⃣
acht||lapan|eight|8️⃣
neun||sembilan|nine|9️⃣
zehn||sepuluh|ten|🔟
elf||sebelas|eleven|
zwölf||dua belas|twelve|
dreizehn||tiga belas|thirteen|
vierzehn||empat belas|fourteen|
fünfzehn||lima belas|fifteen|
sechzehn||enam belas|sixteen|
siebzehn||tujuh belas|seventeen|
achtzehn||lapan belas|eighteen|
neunzehn||sembilan belas|nineteen|
zwanzig||dua puluh|twenty|`,
    sents: `
Ich bin *acht* Jahre alt.|Saya berumur lapan tahun.|I am eight years old.|neun,zehn,sieben
Ich habe *zwei* Katzen.|Saya ada dua ekor kucing.|I have two cats.|drei,fünf,sechs
Eins plus *eins* ist zwei.|Satu tambah satu ialah dua.|One plus one is two.|zwei,null,drei
Zehn minus drei ist *sieben*.|Sepuluh tolak tiga ialah tujuh.|Ten minus three is seven.|sechs,acht,vier`,
    qs: `
drei + vier = ?|drei + vier = ?|sieben|sechs,acht,neun|3 + 4 = 7. Tujuh ialah sieben.|3 + 4 = 7. Seven is sieben.
zehn + zwei = ?|zehn + zwei = ?|zwölf|elf,zwanzig,zehn|10 + 2 = 12. Dua belas ialah zwölf.|10 + 2 = 12. Twelve is zwölf.
zwanzig − eins = ?|zwanzig − eins = ?|neunzehn|achtzehn,elf,neun|20 − 1 = 19. Sembilan belas ialah neunzehn.|20 − 1 = 19. Nineteen is neunzehn.
Mana satu ejaan betul untuk <b>16</b>?|Which spelling is right for <b>16</b>?|sechzehn|sechszehn,seczehn,sechzen|Huruf s hilang: sechs, tetapi sechzehn.|The s drops out: sechs, but sechzehn.
Mana satu ejaan betul untuk <b>17</b>?|Which spelling is right for <b>17</b>?|siebzehn|siebenzehn,siebzen,sibzehn|Hujung “en” hilang: sieben, tetapi siebzehn.|The “en” drops out: sieben, but siebzehn.`,
  });

  // ================= TAHAP 2: DUNIA SAYA =================
  unit('artikel', 2, '🎨', '#2f7de1', 'der, die, das', 'der, die, das', {
    tips: [
      ['Setiap kata nama Jerman ada satu artikel: <b class="a-der">der</b> (maskulin), <b class="a-die">die</b> (feminin) atau <b class="a-das">das</b> (neuter). Semuanya bermaksud “the”.', 'Every German noun has one article: <b class="a-der">der</b> (masculine), <b class="a-die">die</b> (feminine) or <b class="a-das">das</b> (neuter). They all mean “the”.'],
      ['Dalam app ini: <b class="a-der">der = biru</b>, <b class="a-die">die = merah</b>, <b class="a-das">das = hijau</b>.', 'In this app: <b class="a-der">der = blue</b>, <b class="a-die">die = red</b>, <b class="a-das">das = green</b>.'],
      ['Untuk <b>lebih daripada satu</b>, artikelnya sentiasa <b class="a-die">die</b>: der Hund, <b>die</b> Hunde.', 'For <b>more than one</b>, the article is always <b class="a-die">die</b>: der Hund, <b>die</b> Hunde.'],
      ['“Satu / sebuah / seorang” ialah <b>ein</b> untuk der dan das, dan <b>eine</b> untuk die.', '“a / an” is <b>ein</b> for der and das nouns, and <b>eine</b> for die nouns.'],
      ['Petua: kata yang berakhir dengan <b>-chen</b> sentiasa <b class="a-das">das</b> (das Mädchen). Banyak kata yang berakhir dengan <b>-e</b> ialah <b class="a-die">die</b> (die Lampe).', 'Tip: words ending in <b>-chen</b> are always <b class="a-das">das</b> (das Mädchen). Many words ending in <b>-e</b> are <b class="a-die">die</b> (die Lampe).'],
    ],
    words: `
der Mann|Männer|lelaki (dewasa)|man|👨
die Frau|Frauen|perempuan (dewasa)|woman|👩
das Kind|Kinder|kanak-kanak|child|🧒
der Junge|Jungen|budak lelaki|boy|👦
das Mädchen|Mädchen|budak perempuan|girl|👧
der Hund|Hunde|anjing|dog|🐶
die Katze|Katzen|kucing|cat|🐱
das Pferd|Pferde|kuda|horse|🐴
der Ball|Bälle|bola|ball|⚽
die Blume|Blumen|bunga|flower|🌷
das Fahrrad|Fahrräder|basikal|bicycle|🚲
die Lampe|Lampen|lampu|lamp|`,
    sents: `
*Der* Mann ist groß.|Lelaki itu tinggi.|The man is tall.|Die,Das,Eine
*Die* Blume ist rot.|Bunga itu merah.|The flower is red.|Der,Das,Ein
*Das* Kind ist klein.|Kanak-kanak itu kecil.|The child is small.|Der,Die,Eine
Das ist *eine* Katze.|Itu seekor kucing.|That is a cat.|ein,der,das
Das ist *ein* Ball.|Itu sebiji bola.|That is a ball.|eine,die,das`,
    qs: `
Apakah artikel untuk <b>lebih daripada satu</b> (jamak)?|Which article do you use for <b>more than one</b> (plural)?|die|der,das,ein|Jamak sentiasa die: die Hunde, die Kinder.|Plural is always die: die Hunde, die Kinder.
___ Frau (seorang perempuan)|___ Frau (a woman)|eine|ein,der,das|die Frau, jadi eine Frau.|die Frau, so eine Frau.
___ Hund (seekor anjing)|___ Hund (a dog)|ein|eine,die,das|der Hund, jadi ein Hund.|der Hund, so ein Hund.
___ Pferd (seekor kuda)|___ Pferd (a horse)|ein|eine,der,die|das Pferd, jadi ein Pferd.|das Pferd, so ein Pferd.
Kata yang berakhir dengan <b>-chen</b> mendapat artikel…|Words that end in <b>-chen</b> take the article…|das|der,die,eine|-chen sentiasa das: das Mädchen.|-chen is always das: das Mädchen.`,
  });

  unit('keluarga', 2, '👨‍👩‍👧', '#e4572e', 'Keluarga Saya', 'My Family', {
    tips: [
      ['“Saya punya” ialah <b>mein</b> untuk der dan das (mein Bruder), dan <b>meine</b> untuk die (meine Schwester).', '“my” is <b>mein</b> for der and das nouns (mein Bruder), and <b>meine</b> for die nouns (meine Schwester).'],
      ['Dalam bahasa Jerman tiada kata khas untuk abang atau adik lelaki: kedua-duanya <b>Bruder</b>. Kakak dan adik perempuan ialah <b>Schwester</b>.', 'German, like English, has one word for an older or younger brother: <b>Bruder</b>. An older or younger sister is <b>Schwester</b>.'],
    ],
    words: `
die Familie|Familien|keluarga|family|👨‍👩‍👧‍👦
die Mutter|Mütter|ibu|mother|👩
der Vater|Väter|bapa|father|👨
die Eltern|-|ibu bapa|parents|
der Bruder|Brüder|abang; adik lelaki|brother|
die Schwester|Schwestern|kakak; adik perempuan|sister|
die Oma|Omas|nenek|grandma|👵
der Opa|Opas|datuk|grandpa|👴
die Tante|Tanten|mak cik|aunt|
der Onkel|Onkel|pak cik|uncle|
das Baby|Babys|bayi|baby|👶
der Freund|Freunde|kawan (lelaki)|friend (boy)|
die Freundin|Freundinnen|kawan (perempuan)|friend (girl)|`,
    sents: `
Das ist *meine* Mutter.|Ini ibu saya.|This is my mother.|mein,der,ein
Das ist mein *Vater*.|Ini bapa saya.|This is my father.|Mutter,Schwester,Oma
Ich habe einen *Bruder*.|Saya ada seorang abang.|I have a brother.|Schwester,Tante,Mutter
Ich habe eine *Schwester*.|Saya ada seorang kakak.|I have a sister.|Bruder,Vater,Onkel
Meine *Oma* ist lieb.|Nenek saya baik hati.|My grandma is kind.|Opa,Bruder,Onkel
Ich liebe meine *Familie*.|Saya sayang keluarga saya.|I love my family.|Vater,Baby,Freund`,
  });

  unit('warna', 2, '🌈', '#c2347a', 'Warna', 'Colours', {
    tips: [
      ['Warna ditulis dengan <b>huruf kecil</b>: rot, blau, grün.', 'Colours are written with a <b>small letter</b>: rot, blau, grün.'],
      ['Untuk warna gelap atau cerah, tambah <b>dunkel-</b> atau <b>hell-</b>: dunkelblau, hellblau.', 'For dark or light colours, add <b>dunkel-</b> or <b>hell-</b>: dunkelblau, hellblau.'],
      ['Bendera Jerman: <b>schwarz, rot, gold</b>.', 'The German flag: <b>schwarz, rot, gold</b> (black, red, gold).'],
    ],
    words: `
rot||merah|red|🔴
blau||biru|blue|🔵
gelb||kuning|yellow|🟡
grün||hijau|green|🟢
orange||jingga|orange|🟠
lila||ungu|purple|🟣
braun||perang|brown|🟤
schwarz||hitam|black|⚫
weiß||putih|white|⚪
rosa||merah jambu|pink|🩷
grau||kelabu|grey|🩶
bunt||berwarna-warni|colourful|🌈`,
    sents: `
Der Apfel ist *rot*.|Epal itu merah.|The apple is red.|blau,schwarz,lila
Der Himmel ist *blau*.|Langit itu biru.|The sky is blue.|grün,braun,gelb
Die Banane ist *gelb*.|Pisang itu kuning.|The banana is yellow.|weiß,rosa,blau
Das Gras ist *grün*.|Rumput itu hijau.|The grass is green.|rot,grau,orange
Die Milch ist *weiß*.|Susu itu putih.|The milk is white.|schwarz,braun,lila
Meine Lieblingsfarbe ist *lila*.|Warna kegemaran saya ungu.|My favourite colour is purple.|rot,gelb,grau`,
  });

  unit('sekolah', 2, '🎒', '#ff7a59', 'Di Sekolah', 'At School', {
    tips: [
      ['Guru lelaki ialah <b>der Lehrer</b>, guru perempuan ialah <b>die Lehrerin</b>. Tambah <b>-in</b> untuk perempuan.', 'A male teacher is <b>der Lehrer</b>, a female teacher is <b>die Lehrerin</b>. Add <b>-in</b> for a woman or girl.'],
    ],
    words: `
die Schule|Schulen|sekolah|school|🏫
der Lehrer|Lehrer|guru (lelaki)|teacher (man)|👨‍🏫
die Lehrerin|Lehrerinnen|guru (perempuan)|teacher (woman)|👩‍🏫
das Buch|Bücher|buku|book|📕
das Heft|Hefte|buku latihan|exercise book|📓
der Stift|Stifte|pen; pensel|pen; pencil|🖊️
der Rucksack|Rucksäcke|beg galas|backpack|🎒
die Schere|Scheren|gunting|scissors|✂️
das Lineal|Lineale|pembaris|ruler|📏
der Stuhl|Stühle|kerusi|chair|🪑
der Tisch|Tische|meja|table|
die Tafel|Tafeln|papan tulis|board|`,
    sents: `
Ich gehe in die *Schule*.|Saya pergi ke sekolah.|I go to school.|Schere,Tafel,Lehrerin
Das ist mein *Buch*.|Ini buku saya.|This is my book.|Schule,Schere,Tafel
Wo ist mein *Stift*?|Di manakah pen saya?|Where is my pen?|Schule,Tafel,Lehrerin
Der *Lehrer* ist nett.|Cikgu itu baik.|The teacher is nice.|Schere,Schule,Buch
Mein *Rucksack* ist blau.|Beg galas saya biru.|My backpack is blue.|Stuhl,Lehrer,Tisch`,
  });

  unit('badan', 2, '🖐️', '#00a3bf', 'Badan Saya', 'My Body', {
    tips: [
      ['Banyak nama anggota badan mirip bahasa Inggeris: <b>Hand, Arm, Finger, Nase</b>.', 'Many body words look like English: <b>Hand, Arm, Finger, Nase</b> (nose).'],
      ['Awas: <b>Bein</b> ialah kaki dari pangkal paha ke bawah, <b>Fuß</b> ialah tapak kaki.', 'Careful: <b>Bein</b> is the whole leg, <b>Fuß</b> is the foot.'],
    ],
    words: `
der Kopf|Köpfe|kepala|head|
das Auge|Augen|mata|eye|👁️
das Ohr|Ohren|telinga|ear|👂
die Nase|Nasen|hidung|nose|👃
der Mund|Münder|mulut|mouth|👄
der Zahn|Zähne|gigi|tooth|🦷
das Haar|Haare|rambut|hair|
die Hand|Hände|tangan|hand|🖐️
der Finger|Finger|jari|finger|☝️
der Arm|Arme|lengan|arm|💪
der Bauch|Bäuche|perut|tummy|
das Bein|Beine|kaki (betis dan paha)|leg|🦵
der Fuß|Füße|kaki (tapak)|foot|🦶`,
    sents: `
Ich habe zwei *Augen*.|Saya ada dua mata.|I have two eyes.|Nasen,Bäuche,Köpfe
Meine *Nase* ist klein.|Hidung saya kecil.|My nose is small.|Kopf,Mund,Arm
Wasch dir die *Hände*!|Basuh tanganmu!|Wash your hands!|Ohren,Beine,Haare
Mein *Bauch* tut weh.|Perut saya sakit.|My tummy hurts.|Hand,Nase,Fuß
Ich putze mir die *Zähne*.|Saya menggosok gigi.|I brush my teeth.|Augen,Finger,Ohren`,
  });

  // ================= TAHAP 3: SETIAP HARI =================
  unit('makanan', 3, '🍎', '#36a35b', 'Makanan & Minuman', 'Food & Drink', {
    tips: [
      ['“Saya mahu…” dengan sopan ialah <b>Ich möchte…</b>', 'To ask politely, say <b>Ich möchte…</b> (I would like…).'],
      ['“Saya suka makan…” ialah <b>Ich esse gern…</b> dan “saya suka minum…” ialah <b>Ich trinke gern…</b>', '“I like eating…” is <b>Ich esse gern…</b> and “I like drinking…” is <b>Ich trinke gern…</b>'],
      ['Sebelum makan, orang Jerman berkata <b>Guten Appetit!</b> (Selamat menjamu selera!)', 'Before eating, Germans say <b>Guten Appetit!</b> (Enjoy your meal!)'],
    ],
    words: `
das Brot|Brote|roti|bread|🍞
der Reis|-|nasi; beras|rice|🍚
das Ei|Eier|telur|egg|🥚
der Käse|-|keju|cheese|🧀
die Suppe|Suppen|sup|soup|🍲
der Apfel|Äpfel|epal|apple|🍎
die Banane|Bananen|pisang|banana|🍌
die Erdbeere|Erdbeeren|strawberi|strawberry|🍓
die Tomate|Tomaten|tomato|tomato|🍅
die Kartoffel|Kartoffeln|ubi kentang|potato|🥔
der Kuchen|Kuchen|kek|cake|🍰
das Wasser|-|air|water|💧
die Milch|-|susu|milk|🥛
der Saft|Säfte|jus|juice|🧃
der Tee|Tees|teh|tea|🍵`,
    sents: `
Ich esse gern *Reis*.|Saya suka makan nasi.|I like eating rice.|Milch,Tee,Wasser
Ich trinke gern *Milch*.|Saya suka minum susu.|I like drinking milk.|Brot,Käse,Kuchen
Ich möchte einen *Apfel*, bitte.|Saya mahu sebiji epal.|I would like an apple, please.|Banane,Tomate,Suppe
Ich *trinke* Wasser.|Saya minum air.|I drink water.|esse,bin,heiße
Ich habe *Hunger*.|Saya lapar.|I am hungry.|Durst,Kuchen,Reis
Ich habe *Durst*.|Saya dahaga.|I am thirsty.|Hunger,Tee,Saft
Der *Kuchen* ist lecker!|Kek itu sedap!|The cake is yummy!|Suppe,Tomate,Milch
Guten *Appetit*!|Selamat menjamu selera!|Enjoy your meal!|Hunger,Brot,Suppe`,
  });

  unit('haiwan', 3, '🐾', '#ffab00', 'Haiwan', 'Animals', {
    tips: [
      ['<b>Schildkröte</b> (kura-kura) = Schild (perisai) + Kröte (kodok). Bahasa Jerman suka mencantum perkataan!', '<b>Schildkröte</b> (turtle) = Schild (shield) + Kröte (toad). German loves joining words together!'],
      ['Haiwan pun berbunyi dalam bahasa Jerman: kucing berkata <b>miau</b>, lembu berkata <b>muh</b>.', 'Animals speak German too: a cat says <b>miau</b>, a cow says <b>muh</b>.'],
    ],
    words: `
die Katze|Katzen|kucing|cat|🐱
der Hund|Hunde|anjing|dog|🐶
der Vogel|Vögel|burung|bird|🐦
der Fisch|Fische|ikan|fish|🐟
das Pferd|Pferde|kuda|horse|🐴
die Kuh|Kühe|lembu|cow|🐄
das Schaf|Schafe|biri-biri|sheep|🐑
die Ente|Enten|itik|duck|🦆
das Huhn|Hühner|ayam|chicken|🐔
der Hase|Hasen|arnab|hare; rabbit|🐰
der Elefant|Elefanten|gajah|elephant|🐘
der Affe|Affen|monyet|monkey|🐒
der Tiger|Tiger|harimau|tiger|🐯
der Löwe|Löwen|singa|lion|🦁
die Schildkröte|Schildkröten|kura-kura|turtle|🐢
der Schmetterling|Schmetterlinge|rama-rama|butterfly|🦋`,
    sents: `
Der Elefant ist *groß*.|Gajah itu besar.|The elephant is big.|klein,rot,blau
Die *Katze* trinkt Milch.|Kucing itu minum susu.|The cat is drinking milk.|Hund,Vogel,Pferd
Der *Vogel* kann fliegen.|Burung itu boleh terbang.|The bird can fly.|Fisch,Hase,Tiger
Der *Fisch* schwimmt im Wasser.|Ikan itu berenang di dalam air.|The fish swims in the water.|Katze,Kuh,Vogel
Mein Lieblingstier ist der *Tiger*.|Haiwan kegemaran saya harimau.|My favourite animal is the tiger.|Katze,Ente,Affe
Die Schildkröte ist *langsam*.|Kura-kura itu lambat.|The turtle is slow.|schnell,groß,bunt`,
  });

  unit('pakaian', 3, '👕', '#6554c0', 'Pakaian', 'Clothes', {
    tips: [
      ['“Seluar” dalam bahasa Jerman ialah <b>satu</b>: <b>die Hose</b>. Cermin mata pun satu: <b>die Brille</b>.', 'Trousers are <b>one</b> thing in German: <b>die Hose</b>. Glasses too: <b>die Brille</b>.'],
      ['“Saya memakai…” ialah <b>Ich trage…</b>', '“I am wearing…” is <b>Ich trage…</b>'],
    ],
    words: `
das T-Shirt|T-Shirts|baju-T|T-shirt|👕
das Hemd|Hemden|kemeja|shirt|👔
die Hose|Hosen|seluar|trousers|👖
das Kleid|Kleider|gaun|dress|👗
der Rock|Röcke|skirt|skirt|
die Jacke|Jacken|jaket|jacket|🧥
der Schuh|Schuhe|kasut|shoe|👟
die Socke|Socken|stoking|sock|🧦
die Mütze|Mützen|topi|cap|🧢
die Brille|Brillen|cermin mata|glasses|👓
der Regenschirm|Regenschirme|payung|umbrella|☂️`,
    sents: `
Ich trage eine *Brille*.|Saya memakai cermin mata.|I wear glasses.|Hemd,Schuh,Rock
Das Kleid ist *schön*.|Gaun itu cantik.|The dress is beautiful.|müde,Hose,Schuh
Meine *Schuhe* sind neu.|Kasut saya baharu.|My shoes are new.|Mütze,Hose,Jacke
Die *Jacke* ist warm.|Jaket itu hangat.|The jacket is warm.|Hemd,Kleid,Schuh
Wo ist meine *Mütze*?|Di manakah topi saya?|Where is my cap?|Hemd,Rock,Schuh`,
  });

  unit('rumah', 3, '🏠', '#e4572e', 'Rumah Saya', 'My Home', {
    tips: [
      ['Bahasa Jerman mencantum kata: schlafen (tidur) + Zimmer (bilik) = <b>das Schlafzimmer</b> (bilik tidur).', 'German joins words: schlafen (to sleep) + Zimmer (room) = <b>das Schlafzimmer</b> (bedroom).'],
      ['Artikel kata cantuman mengikut <b>kata terakhir</b>: das Zimmer, jadi <b>das</b> Schlafzimmer.', 'A joined word takes the article of its <b>last part</b>: das Zimmer, so <b>das</b> Schlafzimmer.'],
    ],
    words: `
das Haus|Häuser|rumah|house|🏠
das Zimmer|Zimmer|bilik|room|
das Schlafzimmer|Schlafzimmer|bilik tidur|bedroom|
die Küche|Küchen|dapur|kitchen|🍳
das Bad|Bäder|bilik mandi|bathroom|🛁
der Garten|Gärten|taman|garden|🏡
die Tür|Türen|pintu|door|🚪
das Fenster|Fenster|tingkap|window|🪟
das Bett|Betten|katil|bed|🛏️
der Schrank|Schränke|almari|cupboard|
die Uhr|Uhren|jam|clock|🕐
das Sofa|Sofas|sofa|sofa|🛋️`,
    sents: `
Das ist mein *Haus*.|Ini rumah saya.|This is my house.|Tür,Uhr,Küche
Mama ist in der *Küche*.|Emak ada di dapur.|Mum is in the kitchen.|Garten,Bett,Bad
Papa ist im *Garten*.|Ayah ada di taman.|Dad is in the garden.|Küche,Tür,Uhr
Ich schlafe im *Bett*.|Saya tidur di atas katil.|I sleep in bed.|Tür,Uhr,Küche
Das Fenster ist *offen*.|Tingkap itu terbuka.|The window is open.|müde,Garten,Haus
Mach bitte die *Tür* zu!|Tolong tutup pintu!|Please close the door!|Bett,Haus,Garten`,
  });

  unit('jalan', 3, '🚲', '#00a3bf', 'Kenderaan & Bandar', 'Transport & Town', {
    tips: [
      ['“Saya naik bas” ialah <b>Ich fahre mit dem Bus</b> (saya bergerak dengan bas).', '“I go by bus” is <b>Ich fahre mit dem Bus</b>.'],
      ['Untuk bertanya arah: <b>Wo ist…?</b> Kiri ialah <b>links</b>, kanan ialah <b>rechts</b>.', 'To ask the way: <b>Wo ist…?</b> Left is <b>links</b>, right is <b>rechts</b>.'],
    ],
    words: `
das Auto|Autos|kereta|car|🚗
der Bus|Busse|bas|bus|🚌
der Zug|Züge|kereta api|train|🚆
das Fahrrad|Fahrräder|basikal|bicycle|🚲
das Flugzeug|Flugzeuge|kapal terbang|aeroplane|✈️
das Schiff|Schiffe|kapal|ship|🚢
die Straße|Straßen|jalan raya|street|🛣️
die Stadt|Städte|bandar|town; city|🏙️
der Park|Parks|taman awam|park|🏞️
der Bahnhof|Bahnhöfe|stesen kereta api|railway station|🚉
der Supermarkt|Supermärkte|pasar raya|supermarket|🛒
links||kiri|left|⬅️
rechts||kanan|right|➡️`,
    sents: `
Ich fahre mit dem *Bus*.|Saya naik bas.|I go by bus.|Straße,Stadt,links
Wo ist der *Bahnhof*?|Di manakah stesen kereta api?|Where is the railway station?|Stadt,Straße,rechts
Das *Flugzeug* ist schnell.|Kapal terbang itu laju.|The aeroplane is fast.|Bus,Zug,Straße
Wir gehen in den *Park*.|Kami pergi ke taman awam.|We go to the park.|Stadt,Straße,links
Der Supermarkt ist *links*.|Pasar raya itu di sebelah kiri.|The supermarket is on the left.|rechts,Bus,schnell`,
  });

  // ================= TAHAP 4: JOM BERCAKAP =================
  unit('hari', 4, '📅', '#2f7de1', 'Hari & Bulan', 'Days & Months', {
    tips: [
      ['Semua hari dan bulan ialah <b class="a-der">der</b>: der Montag, der Januar.', 'All days and months are <b class="a-der">der</b>: der Montag, der Januar.'],
      ['Pada hari = <b>am</b> (am Montag). Pada bulan = <b>im</b> (im Januar).', 'On a day = <b>am</b> (am Montag). In a month = <b>im</b> (im Januar).'],
      ['<b>Mittwoch</b> bermaksud “tengah minggu”.', '<b>Mittwoch</b> means “mid-week”.'],
      ['<b>heute</b> = hari ini, <b>morgen</b> = esok, <b>gestern</b> = semalam.', '<b>heute</b> = today, <b>morgen</b> = tomorrow, <b>gestern</b> = yesterday.'],
    ],
    words: `
der Montag|Montage|Isnin|Monday|
der Dienstag|Dienstage|Selasa|Tuesday|
der Mittwoch|Mittwoche|Rabu|Wednesday|
der Donnerstag|Donnerstage|Khamis|Thursday|
der Freitag|Freitage|Jumaat|Friday|
der Samstag|Samstage|Sabtu|Saturday|
der Sonntag|Sonntage|Ahad|Sunday|
der Januar|-|Januari|January|
der Februar|-|Februari|February|
der März|-|Mac|March|
der April|-|April|April|
der Mai|-|Mei|May|
der Juni|-|Jun|June|
der Juli|-|Julai|July|
der August|-|Ogos|August|
der September|-|September|September|
der Oktober|-|Oktober|October|
der November|-|November|November|
der Dezember|-|Disember|December|`,
    sents: `
Heute ist *Montag*.|Hari ini hari Isnin.|Today is Monday.|Freitag,Januar,Sonntag
Morgen ist *Dienstag*.|Esok hari Selasa.|Tomorrow is Tuesday.|Mittwoch,März,Samstag
Am *Samstag* spiele ich Fußball.|Pada hari Sabtu saya bermain bola sepak.|On Saturday I play football.|Mai,Montag,Donnerstag
Im *Dezember* ist es kalt.|Pada bulan Disember cuaca sejuk.|In December it is cold.|Freitag,Juli,Sonntag
Ich habe im *Mai* Geburtstag.|Hari jadi saya pada bulan Mei.|My birthday is in May.|März,Montag,Juni`,
    qs: `
Hari apakah selepas <b>Dienstag</b>?|Which day comes after <b>Dienstag</b>?|Mittwoch|Montag,Donnerstag,Freitag|Selasa, kemudian Rabu: Dienstag, Mittwoch.|Tuesday, then Wednesday: Dienstag, Mittwoch.
Bulan apakah selepas <b>Februar</b>?|Which month comes after <b>Februar</b>?|März|Januar,Mai,April|Februari, kemudian Mac: Februar, März.|February, then March: Februar, März.
___ Montag (pada hari Isnin)|___ Montag (on Monday)|am|im,in,das|Untuk hari guna am: am Montag.|Use am for days: am Montag.
___ Januar (pada bulan Januari)|___ Januar (in January)|im|am,um,die|Untuk bulan guna im: im Januar.|Use im for months: im Januar.`,
  });

  unit('cuaca', 4, '⛅', '#ffab00', 'Cuaca & Musim', 'Weather & Seasons', {
    tips: [
      ['Jerman ada <b>empat musim</b>: Frühling, Sommer, Herbst, Winter. Semuanya <b class="a-der">der</b>.', 'Germany has <b>four seasons</b>: Frühling, Sommer, Herbst, Winter. They are all <b class="a-der">der</b>.'],
      ['Untuk cuaca, mulakan dengan <b>Es ist…</b>: Es ist heiß. Untuk hujan dan salji: <b>Es regnet. Es schneit.</b>', 'To talk about weather, start with <b>Es ist…</b>: Es ist heiß. For rain and snow: <b>Es regnet. Es schneit.</b>'],
    ],
    words: `
die Sonne|Sonnen|matahari|sun|☀️
der Regen|-|hujan|rain|🌧️
der Wind|Winde|angin|wind|💨
der Schnee|-|salji|snow|❄️
die Wolke|Wolken|awan|cloud|☁️
der Regenbogen|Regenbogen|pelangi|rainbow|🌈
heiß||panas|hot|🥵
warm||hangat|warm|
kalt||sejuk|cold|🥶
der Frühling|Frühlinge|musim bunga|spring|🌸
der Sommer|Sommer|musim panas|summer|🏖️
der Herbst|Herbste|musim luruh|autumn|🍂
der Winter|Winter|musim sejuk|winter|⛄`,
    sents: `
Heute ist es *heiß*.|Hari ini panas.|It is hot today.|kalt,Regen,Wind
Es *regnet*.|Hujan sedang turun.|It is raining.|schneit,scheint,heiß
Die Sonne *scheint*.|Matahari bersinar.|The sun is shining.|regnet,schneit,kalt
Im Winter ist es *kalt*.|Pada musim sejuk, cuaca sejuk.|In winter it is cold.|heiß,Sonne,warm
Ich mag den *Sommer*.|Saya suka musim panas.|I like summer.|Winter,Wolke,Sonne
Im Winter *schneit* es.|Salji turun pada musim sejuk.|It snows in winter.|scheint,warm,heiß`,
  });

  unit('sifat', 4, '😊', '#c2347a', 'Perasaan & Sifat', 'Feelings & Describing', {
    tips: [
      ['Gunakan <b>sein</b> (ialah / berada): <b>ich bin, du bist, er / sie / es ist, wir sind</b>.', 'Use <b>sein</b> (to be): <b>ich bin</b> (I am), <b>du bist</b> (you are), <b>er / sie / es ist</b> (he / she / it is), <b>wir sind</b> (we are).'],
      ['Untuk “tidak”, letak <b>nicht</b>: Ich bin <b>nicht</b> müde.', 'To say “not”, add <b>nicht</b>: Ich bin <b>nicht</b> müde.'],
      ['Hafal secara berpasangan: groß dan klein, schnell dan langsam, alt dan neu.', 'Learn them in pairs: groß and klein, schnell and langsam, alt and neu.'],
    ],
    words: `
glücklich||gembira|happy|😀
traurig||sedih|sad|😢
müde||mengantuk; letih|tired|🥱
krank||sakit|ill|🤒
gut||baik; bagus|good|👍
schlecht||teruk; tidak baik|bad|👎
groß||besar; tinggi|big; tall|
klein||kecil|small|
schnell||laju|fast|
langsam||lambat|slow|
alt||tua; lama|old|
neu||baharu|new|🆕
nett||baik hati|nice|`,
    sents: `
Ich bin *glücklich*.|Saya gembira.|I am happy.|traurig,müde,krank
Bist du *müde*?|Adakah kamu mengantuk?|Are you tired?|krank,schnell,neu
Er ist *krank*.|Dia (lelaki) sakit.|He is ill.|glücklich,nett,alt
Wir *sind* Freunde.|Kami berkawan.|We are friends.|bin,bist,ist
Das Auto ist *neu*.|Kereta itu baharu.|The car is new.|alt,müde,traurig
Ich bin *nicht* traurig.|Saya tidak sedih.|I am not sad.|bitte,nein,sind`,
    qs: `
ich ___ (saya ialah)|ich ___ (I am)|bin|bist,ist,sind|ich bin, du bist, er ist, wir sind.|ich bin, du bist, er ist, wir sind.
du ___ (kamu ialah)|du ___ (you are)|bist|bin,ist,sind|ich bin, du bist, er ist, wir sind.|ich bin, du bist, er ist, wir sind.
Lawan kata <b>groß</b> ialah…|The opposite of <b>groß</b> is…|klein|gut,alt,nett|groß (besar) dan klein (kecil).|groß (big) and klein (small).
Lawan kata <b>schnell</b> ialah…|The opposite of <b>schnell</b> is…|langsam|müde,neu,schlecht|schnell (laju) dan langsam (lambat).|schnell (fast) and langsam (slow).
Lawan kata <b>gut</b> ialah…|The opposite of <b>gut</b> is…|schlecht|klein,nett,alt|gut (baik) dan schlecht (teruk).|gut (good) and schlecht (bad).`,
  });

  unit('buat', 4, '🏃', '#1f8a5b', 'Kata Kerja Harian', 'Things We Do', {
    tips: [
      ['Kata kerja asal berakhir dengan <b>-en</b>. Untuk “saya”, tukar kepada <b>-e</b>: spielen, ich spiel<b>e</b>.', 'The basic verb ends in <b>-en</b>. For “I”, change it to <b>-e</b>: spielen, ich spiel<b>e</b>.'],
      ['Untuk “kamu” (du) tambah <b>-st</b>: du spiel<b>st</b>. Untuk “dia” (er / sie) tambah <b>-t</b>: er spiel<b>t</b>.', 'For “you” (du) add <b>-st</b>: du spiel<b>st</b>. For “he / she” (er / sie) add <b>-t</b>: er spiel<b>t</b>.'],
      ['<b>gern</b> bermaksud “suka buat”: Ich singe <b>gern</b> = Saya suka menyanyi.', '<b>gern</b> means “like doing”: Ich singe <b>gern</b> = I like singing.'],
    ],
    table: 'verbs',
    words: `
spielen||bermain|to play|
lernen||belajar|to learn|
lesen||membaca|to read|📖
schreiben||menulis|to write|✍️
essen||makan|to eat|🍽️
trinken||minum|to drink|🥤
schlafen||tidur|to sleep|😴
schwimmen||berenang|to swim|🏊
singen||menyanyi|to sing|🎤
tanzen||menari|to dance|💃
malen||melukis; mewarna|to paint; to draw|🎨
hören||mendengar|to hear; to listen|👂
sehen||melihat|to see|👀
gehen||pergi; berjalan|to go; to walk|🚶`,
    sents: `
Ich *spiele* Fußball.|Saya bermain bola sepak.|I play football.|trinke,lese,schlafe
Ich *lese* ein Buch.|Saya membaca buku.|I am reading a book.|esse,singe,trinke
Wir *lernen* Deutsch.|Kami belajar bahasa Jerman.|We are learning German.|schwimmen,essen,schlafen
Sie *singt* gern.|Dia (perempuan) suka menyanyi.|She likes singing.|malt,schwimmt,tanzt
Ich *höre* Musik.|Saya mendengar muzik.|I listen to music.|sehe,esse,trinke
Er *schwimmt* sehr gut.|Dia (lelaki) berenang dengan sangat baik.|He swims very well.|singt,tanzt,malt`,
    qs: `
ich ___ (spielen)|ich ___ (spielen)|spiele|spielst,spielt,spielen|ich berakhir dengan -e: ich spiele.|ich ends in -e: ich spiele.
du ___ (lernen)|du ___ (lernen)|lernst|lerne,lernt,lernen|du berakhir dengan -st: du lernst.|du ends in -st: du lernst.
er ___ (trinken)|er ___ (trinken)|trinkt|trinke,trinkst,trinken|er berakhir dengan -t: er trinkt.|er ends in -t: er trinkt.
wir ___ (singen)|wir ___ (singen)|singen|singe,singst,singt|wir sama seperti kata asal: wir singen.|wir is the same as the basic verb: wir singen.`,
  });

  unit('kenal', 4, '🙋', '#e4572e', 'Memperkenalkan Diri', 'Introducing Myself', {
    tips: [
      ['Gunakan <b>du</b> untuk kawan, keluarga dan kanak-kanak. Gunakan <b>Sie</b> (huruf besar) untuk orang dewasa yang belum dikenali.', 'Use <b>du</b> with friends, family and children. Use <b>Sie</b> (with a capital) with adults you don’t know well.'],
      ['Cuba sendiri! Ganti nama, umur dan tempat dalam ayat-ayat ini dengan maklumat kamu.', 'Try it! Swap the name, age and place in these sentences for your own.'],
    ],
    words: `
der Name|Namen|nama|name|
das Jahr|Jahre|tahun|year|
die Sprache|Sprachen|bahasa|language|🗣️
das Land|Länder|negara|country|
Malaysia||Malaysia|Malaysia|🇲🇾
Deutschland||Jerman (negara)|Germany|🇩🇪
Deutsch||bahasa Jerman|German (language)|
Englisch||bahasa Inggeris|English (language)|
Malaiisch||bahasa Melayu|Malay (language)|
wohnen||tinggal|to live|
kommen||datang|to come|
sprechen||bercakap|to speak|💬`,
    sents: `
Wie *heißt* du?|Siapakah nama kamu?|What is your name?|kommst,bist,wohnst
Ich *heiße* Amir.|Nama saya Amir.|My name is Amir.|komme,wohne,spreche
Wie *alt* bist du?|Berapakah umur kamu?|How old are you?|groß,gut,Name
Ich bin neun *Jahre* alt.|Saya berumur sembilan tahun.|I am nine years old.|Namen,Länder,Sprachen
Woher *kommst* du?|Kamu berasal dari mana?|Where do you come from?|heißt,sprichst,bist
Ich komme *aus* Malaysia.|Saya berasal dari Malaysia.|I come from Malaysia.|in,mit,gern
Wo *wohnst* du?|Di manakah kamu tinggal?|Where do you live?|heißt,kommst,sprichst
Ich *wohne* in Kuala Lumpur.|Saya tinggal di Kuala Lumpur.|I live in Kuala Lumpur.|heiße,spreche,komme
Ich *spreche* Malaiisch und Englisch.|Saya bercakap bahasa Melayu dan bahasa Inggeris.|I speak Malay and English.|wohne,heiße,komme
Ich lerne *Deutsch*.|Saya belajar bahasa Jerman.|I am learning German.|Malaiisch,Englisch,Deutschland
Freut *mich*!|Gembira bertemu kamu!|Nice to meet you!|du,ich,mein`,
  });

  unit('tanya', 4, '❓', '#6554c0', 'Bertanya & Menjawab', 'Asking & Answering', {
    tips: [
      ['Dalam ayat biasa, kata kerja di tempat <b>kedua</b>: Ich <b>habe</b> eine Katze.', 'In a normal sentence the verb comes <b>second</b>: Ich <b>habe</b> eine Katze.'],
      ['Dalam soalan ya / tidak, kata kerja di <b>depan</b>: <b>Hast</b> du eine Katze?', 'In a yes / no question the verb comes <b>first</b>: <b>Hast</b> du eine Katze?'],
      ['“Tiada” dengan kata nama ialah <b>kein / keine</b>: Ich habe <b>keine</b> Katze.', '“no / not a” with a noun is <b>kein / keine</b>: Ich habe <b>keine</b> Katze.'],
      ['Tidak faham? Sebut <b>Ich verstehe nicht.</b>', 'Don’t understand? Say <b>Ich verstehe nicht.</b>'],
    ],
    words: `
wer||siapa|who|
was||apa|what|
wo||di mana|where|
wann||bila|when|
wie||bagaimana|how|
warum||kenapa|why|
wie viele||berapa banyak|how many|
und||dan|and|➕
oder||atau|or|
aber||tetapi|but|
hier||di sini|here|📍`,
    sents: `
*Was* ist das?|Apakah itu?|What is that?|Wer,Wo,Wann
*Wer* ist das?|Siapakah itu?|Who is that?|Was,Wo,Wie
*Wo* ist die Toilette?|Di manakah tandas?|Where is the toilet?|Wer,Was,Wann
*Wann* kommst du?|Bilakah kamu datang?|When are you coming?|Wo,Wer,Was
Hast *du* eine Katze?|Adakah kamu ada seekor kucing?|Do you have a cat?|ich,er,wir
Nein, ich habe *keine* Katze.|Tidak, saya tiada kucing.|No, I don’t have a cat.|nicht,nein,mein
Ich *mag* Eis und Kuchen.|Saya suka aiskrim dan kek.|I like ice cream and cake.|bin,heiße,ist
Ich *verstehe* nicht.|Saya tidak faham.|I don’t understand.|heiße,wohne,mag
Kannst du mir *helfen*?|Bolehkah kamu tolong saya?|Can you help me?|schlafen,singen,bitte`,
    qs: `
Kamu mahu tahu <b>di mana</b>. Kata tanya yang mana?|You want to know <b>where</b>. Which question word?|wo|wer,was,wann|wo = di mana. Awas: wer = siapa.|wo = where. Careful: wer = who.
Kamu mahu tahu <b>siapa</b>. Kata tanya yang mana?|You want to know <b>who</b>. Which question word?|wer|wo,wie,warum|wer = siapa. Awas: wo = di mana.|wer = who. Careful: wo = where.
Mana satu soalan yang betul?|Which question is correct?|Hast du ein Auto?|Du ein Auto hast?,Ein hast Auto du?,Auto du ein hast?|Dalam soalan ya / tidak, kata kerja di depan.|In a yes / no question the verb comes first.`,
  });

  const LEVELS = [null, ['Bunyi & Salam', 'Sounds & Greetings'], ['Dunia Saya', 'My World'], ['Setiap Hari', 'Every Day'], ['Jom Bercakap', 'Let’s Talk']];

  // nama huruf / letter names (German spelling of the name, read by the pronunciation guide)
  const LETTERS = 'A:Aa B:Beh C:Zeh D:Deh E:Eh F:Eff G:Geh H:Haa I:Ih J:Jott K:Kaa L:Ell M:Emm N:Enn O:Oh P:Peh Q:Kuh R:Err S:Ess T:Teh U:Uh V:Vau W:Weh X:Icks Y:Üpsilon Z:Zett'.split(' ').map((x) => x.split(':'));
  const VERBS = [['spielen', 'spiele', 'spielst', 'spielt', 'spielen'], ['lernen', 'lerne', 'lernst', 'lernt', 'lernen'], ['essen', 'esse', 'isst', 'isst', 'essen'], ['lesen', 'lese', 'liest', 'liest', 'lesen'], ['schlafen', 'schlafe', 'schläfst', 'schläft', 'schlafen'], ['haben', 'habe', 'hast', 'hat', 'haben'], ['sein', 'bin', 'bist', 'ist', 'sind']];

  // meaning of every other word that appears in a sentence, for "tap a word"
  const EXTRA = rows(`
ist|ialah; adalah (sein)|is (sein)
bin|(saya) ialah|am
bist|(kamu) ialah|are (you)
sind|(kami) ialah|are (we)
habe|(saya) ada|have (I)
hast|(kamu) ada|have (you)
Bücher|buku-buku|books
im|di dalam; pada (bulan, musim)|in the
am|pada (hari)|on (a day)
mein|saya punya|my
meine|saya punya|my
heiße|(saya) bernama|am called
heißt|(kamu) bernama|are called
Lena|nama perempuan|a girl’s name
Amir|nama lelaki|a boy’s name
Guten|selamat; baik|good
Gute|selamat; baik|good
Morgen|pagi; (morgen) esok|morning; (morgen) tomorrow
Tag|hari; siang|day
Abend|petang; malam|evening
Nacht|malam|night
Auf|(bahagian daripada Auf Wiedersehen)|(part of Auf Wiedersehen)
Wiedersehen|berjumpa lagi|seeing again
Bis|hingga|until
Mama|emak|mum
Papa|ayah|dad
geht|pergi; (wie geht es) khabar|goes; (wie geht es) how is it going
gehe|(saya) pergi|go (I)
es|ia|it
dir|kepada kamu|to you
mir|kepada saya|to me; myself
ein|satu; sebuah; seekor|a; an
eine|satu; sebuah; seekor|a; an
einen|satu; sebuah; seekor|a; an
Vielen|banyak|many
Dank|terima kasih|thanks
Jahre|tahun (umur)|years
plus|tambah|plus
minus|tolak|minus
lieb|baik hati; penyayang|kind; dear
liebe|(saya) sayang|love (I)
Himmel|langit|sky
Gras|rumput|grass
Lieblingsfarbe|warna kegemaran|favourite colour
Lieblingstier|haiwan kegemaran|favourite animal
in|di; ke|in; to
Wasch|basuh|wash
dich|kamu|you
tut|(tut weh) terasa sakit|(tut weh) hurts
weh|(tut weh) terasa sakit|(tut weh) hurts
putze|(saya) menggosok; membersihkan|clean; brush (I)
Hände|tangan (jamak)|hands
Zähne|gigi (jamak)|teeth
Augen|mata (jamak)|eyes
esse|(saya) makan|eat (I)
trinke|(saya) minum|drink (I)
trinkt|(dia) minum|drinks
gern|suka (buat sesuatu)|gladly; like doing
möchte|(saya) mahu, dengan sopan|would like
Hunger|lapar|hunger
Durst|dahaga|thirst
lecker|sedap|yummy
Appetit|selera|appetite
kann|boleh|can
Kannst|boleh (kamu)|can (you)
fliegen|terbang|to fly
schwimmt|(dia) berenang|swims
trage|(saya) memakai|wear (I)
Schuhe|kasut (jamak)|shoes
Katzen|kucing (jamak)|cats
schlafe|(saya) tidur|sleep (I)
offen|terbuka|open
Mach|(mach zu) tutup|(mach zu) close
zu|(mach zu) tutup|(mach zu) shut
fahre|(saya) bergerak dengan kenderaan|go by vehicle (I)
mit|dengan|with; by
dem|the (selepas mit)|the (after mit)
den|the (untuk der, sebagai objek)|the (for der nouns, as object)
wir|kami; kita|we
Heute|hari ini|today
gestern|semalam|yesterday
spiele|(saya) bermain|play (I)
Fußball|bola sepak|football
Geburtstag|hari jadi|birthday
regnet|(es regnet) hujan turun|(es regnet) it is raining
schneit|(es schneit) salji turun|(es schneit) it is snowing
scheint|bersinar|shines
mag|(saya) suka|like (I)
du|kamu|you
er|dia (lelaki)|he
sie|dia (perempuan)|she
Freunde|kawan-kawan|friends
nicht|tidak|not
lese|(saya) membaca|read (I)
singt|(dia) menyanyi|sings
höre|(saya) mendengar|listen (I)
Musik|muzik|music
sehr|sangat|very
kommst|(kamu) datang; berasal|come (you)
komme|(saya) datang; berasal|come (I)
Woher|dari mana|from where
aus|dari|from
wohnst|(kamu) tinggal|live (you)
wohne|(saya) tinggal|live (I)
Kuala|(Kuala Lumpur) ibu negara Malaysia|(Kuala Lumpur) the capital of Malaysia
Lumpur|(Kuala Lumpur) ibu negara Malaysia|(Kuala Lumpur) the capital of Malaysia
spreche|(saya) bercakap|speak (I)
lerne|(saya) belajar|learn (I)
Freut|(freut mich) menggembirakan|(freut mich) pleases
mich|saya (objek)|me
Toilette|tandas|toilet
keine|tiada|no; not any
verstehe|(saya) faham|understand (I)
helfen|menolong|to help
schon|sudah|already
das|itu; the|that; the
der|the|the
die|the|the`);

  const byId = Object.fromEntries(U.map((u) => [u.id, u]));
  const gloss = new Map();
  const put = (k, ms, en) => { if (!gloss.has(k)) gloss.set(k, [ms, en]); };
  EXTRA.forEach(([k, ms, en]) => put(k.toLowerCase(), ms, en));
  U.forEach((u) => u.words.forEach((w) => { if (!w.noun.includes(' ')) put(w.noun.toLowerCase(), w.ms, w.en); }));
  // one entry per German word, with the first unit it appears in
  const all = []; const seen = new Set();
  U.forEach((u) => u.words.forEach((w) => { w.unit = u.id; if (!seen.has(w.de)) { seen.add(w.de); all.push(w); } }));
  return { units: U, byId, LEVELS, LETTERS, VERBS, all, sents: U.flatMap((u) => u.sents.map((s) => ({ ...s, unit: u.id }))), gloss: (w) => gloss.get(w.toLowerCase()) || null };
})();
