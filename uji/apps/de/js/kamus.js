/* Kamus / Dictionary — every course word in Mandarin, Tamil, Arabic and Japanese.
   (German, Malay and English come from js/data.js.)
   German | Mandarin = pinyin | Tamil = romanised | Arabic = romanised | Japanese = romaji */
window.KAMUS = (() => {
  const T = `
der Apfel|苹果 = píngguǒ|ஆப்பிள் = āppiḷ|تفاحة = tuffāḥa|りんご = ringo
der Ball|球 = qiú|பந்து = pantu|كرة = kura|ボール = bōru
der Computer|电脑 = diànnǎo|கணினி = kaṇiṉi|حاسوب = ḥāsūb|コンピューター = konpyūtā
der Delfin|海豚 = hǎitún|டால்பின் = ṭālpiṉ|دلفين = dulfīn|イルカ = iruka
der Elefant|大象 = dàxiàng|யானை = yāṉai|فيل = fīl|象 (ぞう) = zō
der Fisch|鱼 = yú|மீன் = mīṉ|سمكة = samaka|魚 (さかな) = sakana
die Gitarre|吉他 = jítā|கிட்டார் = kiṭṭār|غيتار = gītār|ギター = gitā
das Haus|房子 = fángzi|வீடு = vīṭu|بيت = bayt|家 (いえ) = ie
der Igel|刺猬 = cìwei|முள்ளெலி = muḷḷeli|قنفذ = qunfudh|ハリネズミ = harinezumi
die Jacke|夹克 = jiākè|ஜாக்கெட் = jākkeṭ|سترة = sutra|ジャケット = jaketto
die Katze|猫 = māo|பூனை = pūṉai|قطة = qiṭṭa|猫 (ねこ) = neko
die Lampe|灯 = dēng|விளக்கு = viḷakku|مصباح = miṣbāḥ|ランプ = ranpu
die Maus|老鼠 = lǎoshǔ|எலி = eli|فأر = fa’r|ネズミ = nezumi
die Nase|鼻子 = bízi|மூக்கு = mūkku|أنف = anf|鼻 (はな) = hana
die Orange|橙子 = chéngzi|ஆரஞ்சு = ārañcu|برتقالة = burtuqāla|オレンジ = orenji
die Pizza|比萨饼 = bǐsàbǐng|பீட்சா = pīṭcā|بيتزا = bītzā|ピザ = piza
die Qualle|水母 = shuǐmǔ|ஜெல்லி மீன் = jelli mīṉ|قنديل البحر = qindīl al-baḥr|クラゲ = kurage
der Regen|雨 = yǔ|மழை = maḻai|مطر = maṭar|雨 (あめ) = ame
die Sonne|太阳 = tàiyáng|சூரியன் = cūriyaṉ|شمس = shams|太陽 (たいよう) = taiyō
der Tisch|桌子 = zhuōzi|மேசை = mēcai|طاولة = ṭāwila|テーブル = tēburu
die Uhr|钟 = zhōng|கடிகாரம் = kaṭikāram|ساعة = sā‘a|時計 (とけい) = tokei
der Vogel|鸟 = niǎo|பறவை = paṟavai|طائر = ṭā’ir|鳥 (とり) = tori
das Wasser|水 = shuǐ|தண்ணீர் = taṇṇīr|ماء = mā’|水 (みず) = mizu
das Xylofon|木琴 = mùqín|சைலோபோன் = cailōpōṉ|إكسيليفون = iksīlīfūn|木琴 (もっきん) = mokkin
die Yacht|游艇 = yóutǐng|சொகுசுப் படகு = cokucup paṭaku|يخت = yakht|ヨット = yotto
der Zug|火车 = huǒchē|ரயில் = rayil|قطار = qiṭār|電車 (でんしゃ) = densha
der Bär|熊 = xióng|கரடி = karaṭi|دب = dubb|熊 (くま) = kuma
der Käse|奶酪 = nǎilào|பாலாடைக்கட்டி = pālāṭaikkaṭṭi|جبن = jubn|チーズ = chīzu
das Mädchen|女孩 = nǚhái|சிறுமி = ciṟumi|بنت = bint|女の子 (おんなのこ) = onna no ko
der Löwe|狮子 = shīzi|சிங்கம் = ciṅkam|أسد = asad|ライオン = raion
der König|国王 = guówáng|அரசன் = aracaṉ|ملك = malik|王様 (おうさま) = ōsama
schön|美丽 = měilì|அழகான = aḻakāṉa|جميل = jamīl|美しい (うつくしい) = utsukushii
die Tür|门 = mén|கதவு = katavu|باب = bāb|ドア = doa
der Schlüssel|钥匙 = yàoshi|சாவி = cāvi|مفتاح = miftāḥ|鍵 (かぎ) = kagi
grün|绿色 = lǜsè|பச்சை = paccai|أخضر = akhḍar|緑 (みどり) = midori
fünf|五 = wǔ|ஐந்து = aintu|خمسة = khamsa|五 (ご) = go
die Straße|街道 = jiēdào|தெரு = teru|شارع = shāri‘|道 (みち) = michi
der Fuß|脚 = jiǎo|பாதம் = pātam|قدم = qadam|足 (あし) = ashi
heiß|热 = rè|சூடான = cūṭāṉa|حار = ḥārr|暑い (あつい) = atsui
süß|甜 = tián|இனிப்பான = iṉippāṉa|حلو = ḥulw|甘い (あまい) = amai
das Eis|冰淇淋 = bīngqílín|ஐஸ்கிரீம் = aiskirīm|آيس كريم = āys krīm|アイスクリーム = aisukurīmu
drei|三 = sān|மூன்று = mūṉṟu|ثلاثة = thalātha|三 (さん) = san
die Biene|蜜蜂 = mìfēng|தேனீ = tēṉī|نحلة = naḥla|蜂 (はち) = hachi
vier|四 = sì|நான்கு = nāṉku|أربعة = arba‘a|四 (よん) = yon
die Eule|猫头鹰 = māotóuyīng|ஆந்தை = āntai|بومة = būma|フクロウ = fukurō
neun|九 = jiǔ|ஒன்பது = oṉpatu|تسعة = tis‘a|九 (きゅう) = kyū
das Auto|汽车 = qìchē|கார் = kār|سيارة = sayyāra|車 (くるま) = kuruma
der Baum|树 = shù|மரம் = maram|شجرة = shajara|木 (き) = ki
das Schiff|船 = chuán|கப்பல் = kappal|سفينة = safīna|船 (ふね) = fune
die Schule|学校 = xuéxiào|பள்ளி = paḷḷi|مدرسة = madrasa|学校 (がっこう) = gakkō
der Stern|星星 = xīngxing|நட்சத்திரம் = naṭcattiram|نجمة = najma|星 (ほし) = hoshi
der Spiegel|镜子 = jìngzi|கண்ணாடி = kaṇṇāṭi|مرآة = mir’āh|鏡 (かがみ) = kagami
das Buch|书 = shū|புத்தகம் = puttakam|كتاب = kitāb|本 (ほん) = hon
die Milch|牛奶 = niúnǎi|பால் = pāl|حليب = ḥalīb|牛乳 (ぎゅうにゅう) = gyūnyū
ich|我 = wǒ|நான் = nāṉ|أنا = anā|私 (わたし) = watashi
ja|是 = shì|ஆம் = ām|نعم = na‘am|はい = hai
Hallo|你好 = nǐ hǎo|வணக்கம் = vaṇakkam|مرحبا = marḥaban|こんにちは = konnichiwa
Guten Morgen|早上好 = zǎoshang hǎo|காலை வணக்கம் = kālai vaṇakkam|صباح الخير = ṣabāḥ al-khayr|おはようございます = ohayō gozaimasu
Guten Tag|您好 = nín hǎo|வணக்கம் = vaṇakkam|طاب يومك = ṭāba yawmuk|こんにちは = konnichiwa
Guten Abend|晚上好 = wǎnshang hǎo|மாலை வணக்கம் = mālai vaṇakkam|مساء الخير = masā’ al-khayr|こんばんは = konbanwa
Gute Nacht|晚安 = wǎn’ān|இனிய இரவு = iṉiya iravu|تصبح على خير = tuṣbiḥ ‘alā khayr|おやすみなさい = oyasuminasai
Tschüss|拜拜 = báibái|போய் வருகிறேன் = pōy varukiṟēṉ|إلى اللقاء = ilā al-liqā’|バイバイ = baibai
Auf Wiedersehen|再见 = zàijiàn|போய் வருகிறேன் = pōy varukiṟēṉ|مع السلامة = ma‘a as-salāma|さようなら = sayōnara
Bis morgen|明天见 = míngtiān jiàn|நாளை சந்திப்போம் = nāḷai cantippōm|أراك غدا = arāka ghadan|また明日 (またあした) = mata ashita
bitte|请 = qǐng|தயவுசெய்து = tayavuceytu|من فضلك = min faḍlik|お願いします (おねがいします) = onegai shimasu
danke|谢谢 = xièxie|நன்றி = naṉṟi|شكرا = shukran|ありがとう = arigatō
Entschuldigung|对不起 = duìbuqǐ|மன்னிக்கவும் = maṉṉikkavum|عفوا = ‘afwan|すみません = sumimasen
nein|不 = bù|இல்லை = illai|لا = lā|いいえ = iie
null|零 = líng|பூஜ்ஜியம் = pūjjiyam|صفر = ṣifr|ゼロ = zero
eins|一 = yī|ஒன்று = oṉṟu|واحد = wāḥid|一 (いち) = ichi
zwei|二 = èr|இரண்டு = iraṇṭu|اثنان = ithnān|二 (に) = ni
sechs|六 = liù|ஆறு = āṟu|ستة = sitta|六 (ろく) = roku
sieben|七 = qī|ஏழு = ēḻu|سبعة = sab‘a|七 (なな) = nana
acht|八 = bā|எட்டு = eṭṭu|ثمانية = thamāniya|八 (はち) = hachi
zehn|十 = shí|பத்து = pattu|عشرة = ‘ashara|十 (じゅう) = jū
elf|十一 = shíyī|பதினொன்று = patiṉoṉṟu|أحد عشر = aḥada ‘ashar|十一 (じゅういち) = jūichi
zwölf|十二 = shí’èr|பன்னிரண்டு = paṉṉiraṇṭu|اثنا عشر = ithnā ‘ashar|十二 (じゅうに) = jūni
dreizehn|十三 = shísān|பதிமூன்று = patimūṉṟu|ثلاثة عشر = thalāthata ‘ashar|十三 (じゅうさん) = jūsan
vierzehn|十四 = shísì|பதினான்கு = patiṉāṉku|أربعة عشر = arba‘ata ‘ashar|十四 (じゅうよん) = jūyon
fünfzehn|十五 = shíwǔ|பதினைந்து = patiṉaintu|خمسة عشر = khamsata ‘ashar|十五 (じゅうご) = jūgo
sechzehn|十六 = shíliù|பதினாறு = patiṉāṟu|ستة عشر = sittata ‘ashar|十六 (じゅうろく) = jūroku
siebzehn|十七 = shíqī|பதினேழு = patiṉēḻu|سبعة عشر = sab‘ata ‘ashar|十七 (じゅうなな) = jūnana
achtzehn|十八 = shíbā|பதினெட்டு = patiṉeṭṭu|ثمانية عشر = thamāniyata ‘ashar|十八 (じゅうはち) = jūhachi
neunzehn|十九 = shíjiǔ|பத்தொன்பது = pattoṉpatu|تسعة عشر = tis‘ata ‘ashar|十九 (じゅうきゅう) = jūkyū
zwanzig|二十 = èrshí|இருபது = irupatu|عشرون = ‘ishrūn|二十 (にじゅう) = nijū
der Mann|男人 = nánrén|ஆண் = āṇ|رجل = rajul|男の人 (おとこのひと) = otoko no hito
die Frau|女人 = nǚrén|பெண் = peṇ|امرأة = imra’a|女の人 (おんなのひと) = onna no hito
das Kind|孩子 = háizi|குழந்தை = kuḻantai|طفل = ṭifl|子供 (こども) = kodomo
der Junge|男孩 = nánhái|சிறுவன் = ciṟuvaṉ|ولد = walad|男の子 (おとこのこ) = otoko no ko
der Hund|狗 = gǒu|நாய் = nāy|كلب = kalb|犬 (いぬ) = inu
das Pferd|马 = mǎ|குதிரை = kutirai|حصان = ḥiṣān|馬 (うま) = uma
die Blume|花 = huā|பூ = pū|زهرة = zahra|花 (はな) = hana
das Fahrrad|自行车 = zìxíngchē|மிதிவண்டி = mitivaṇṭi|دراجة = darrāja|自転車 (じてんしゃ) = jitensha
die Familie|家庭 = jiātíng|குடும்பம் = kuṭumpam|عائلة = ‘ā’ila|家族 (かぞく) = kazoku
die Mutter|母亲 = mǔqīn|அம்மா = ammā|أم = umm|お母さん (おかあさん) = okāsan
der Vater|父亲 = fùqīn|அப்பா = appā|أب = ab|お父さん (おとうさん) = otōsan
die Eltern|父母 = fùmǔ|பெற்றோர் = peṟṟōr|والدان = wālidān|両親 (りょうしん) = ryōshin
der Bruder|兄弟 = xiōngdì|சகோதரன் = cakōtaraṉ|أخ = akh|兄弟 (きょうだい) = kyōdai
die Schwester|姐妹 = jiěmèi|சகோதரி = cakōtari|أخت = ukht|姉妹 (しまい) = shimai
die Oma|奶奶 = nǎinai|பாட்டி = pāṭṭi|جدة = jadda|おばあさん = obāsan
der Opa|爷爷 = yéye|தாத்தா = tāttā|جد = jadd|おじいさん = ojiisan
die Tante|阿姨 = āyí|அத்தை = attai|عمة = ‘amma|おばさん = obasan
der Onkel|叔叔 = shūshu|மாமா = māmā|عم = ‘amm|おじさん = ojisan
das Baby|婴儿 = yīng’ér|குழந்தை (கைக்குழந்தை) = kaikkuḻantai|رضيع = raḍī‘|赤ちゃん (あかちゃん) = akachan
der Freund|朋友 = péngyou|நண்பன் = naṇpaṉ|صديق = ṣadīq|友達 (ともだち) = tomodachi
die Freundin|女性朋友 = nǚxìng péngyou|தோழி = tōḻi|صديقة = ṣadīqa|女友達 (おんなともだち) = onna tomodachi
rot|红色 = hóngsè|சிவப்பு = civappu|أحمر = aḥmar|赤 (あか) = aka
blau|蓝色 = lánsè|நீலம் = nīlam|أزرق = azraq|青 (あお) = ao
gelb|黄色 = huángsè|மஞ்சள் = mañcaḷ|أصفر = aṣfar|黄色 (きいろ) = kiiro
orange|橙色 = chéngsè|ஆரஞ்சு நிறம் = ārañcu niṟam|برتقالي = burtuqālī|オレンジ色 (オレンジいろ) = orenjiiro
lila|紫色 = zǐsè|ஊதா = ūtā|بنفسجي = banafsajī|紫 (むらさき) = murasaki
braun|棕色 = zōngsè|பழுப்பு = paḻuppu|بني = bunnī|茶色 (ちゃいろ) = chairo
schwarz|黑色 = hēisè|கருப்பு = karuppu|أسود = aswad|黒 (くろ) = kuro
weiß|白色 = báisè|வெள்ளை = veḷḷai|أبيض = abyaḍ|白 (しろ) = shiro
rosa|粉红色 = fěnhóngsè|இளஞ்சிவப்பு = iḷañcivappu|وردي = wardī|ピンク = pinku
grau|灰色 = huīsè|சாம்பல் நிறம் = cāmpal niṟam|رمادي = ramādī|灰色 (はいいろ) = haiiro
bunt|五颜六色 = wǔyán-liùsè|வண்ணமயமான = vaṇṇamayamāṉa|ملون = mulawwan|カラフル = karafuru
der Lehrer|男老师 = nán lǎoshī|ஆசிரியர் = āciriyar|معلم = mu‘allim|先生 (せんせい) = sensei
die Lehrerin|女老师 = nǚ lǎoshī|ஆசிரியை = āciriyai|معلمة = mu‘allima|女の先生 (おんなのせんせい) = onna no sensei
das Heft|练习本 = liànxíběn|பயிற்சிப் புத்தகம் = payiṟcip puttakam|دفتر = daftar|ノート = nōto
der Stift|笔 = bǐ|பேனா = pēṉā|قلم = qalam|ペン = pen
der Rucksack|背包 = bēibāo|முதுகுப்பை = mutukuppai|حقيبة ظهر = ḥaqībat ẓahr|リュックサック = ryukkusakku
die Schere|剪刀 = jiǎndāo|கத்தரிக்கோல் = kattarikkōl|مقص = miqaṣṣ|はさみ = hasami
das Lineal|尺子 = chǐzi|அளவுகோல் = aḷavukōl|مسطرة = misṭara|定規 (じょうぎ) = jōgi
der Stuhl|椅子 = yǐzi|நாற்காலி = nāṟkāli|كرسي = kursī|椅子 (いす) = isu
die Tafel|黑板 = hēibǎn|கரும்பலகை = karumpalakai|سبورة = sabbūra|黒板 (こくばん) = kokuban
der Kopf|头 = tóu|தலை = talai|رأس = ra’s|頭 (あたま) = atama
das Auge|眼睛 = yǎnjing|கண் = kaṇ|عين = ‘ayn|目 (め) = me
das Ohr|耳朵 = ěrduo|காது = kātu|أذن = udhun|耳 (みみ) = mimi
der Mund|嘴 = zuǐ|வாய் = vāy|فم = fam|口 (くち) = kuchi
der Zahn|牙齿 = yáchǐ|பல் = pal|سن = sinn|歯 (は) = ha
das Haar|头发 = tóufa|முடி = muṭi|شعر = sha‘r|髪 (かみ) = kami
die Hand|手 = shǒu|கை = kai|يد = yad|手 (て) = te
der Finger|手指 = shǒuzhǐ|விரல் = viral|إصبع = iṣba‘|指 (ゆび) = yubi
der Arm|手臂 = shǒubì|புஜம் = pujam|ذراع = dhirā‘|腕 (うで) = ude
der Bauch|肚子 = dùzi|வயிறு = vayiṟu|بطن = baṭn|お腹 (おなか) = onaka
das Bein|腿 = tuǐ|கால் = kāl|ساق = sāq|脚 (あし) = ashi
das Brot|面包 = miànbāo|ரொட்டி = roṭṭi|خبز = khubz|パン = pan
der Reis|米饭 = mǐfàn|சாதம் = cātam|أرز = aruzz|ご飯 (ごはん) = gohan
das Ei|鸡蛋 = jīdàn|முட்டை = muṭṭai|بيضة = bayḍa|卵 (たまご) = tamago
die Suppe|汤 = tāng|சூப் = cūp|حساء = ḥasā’|スープ = sūpu
die Banane|香蕉 = xiāngjiāo|வாழைப்பழம் = vāḻaippaḻam|موزة = mawza|バナナ = banana
die Erdbeere|草莓 = cǎoméi|ஸ்ட்ராபெரி = sṭrāperi|فراولة = farāwla|いちご = ichigo
die Tomate|番茄 = fānqié|தக்காளி = takkāḷi|طماطم = ṭamāṭim|トマト = tomato
die Kartoffel|土豆 = tǔdòu|உருளைக்கிழங்கு = uruḷaikkiḻaṅku|بطاطس = baṭāṭis|じゃがいも = jagaimo
der Kuchen|蛋糕 = dàngāo|கேக் = kēk|كعكة = ka‘ka|ケーキ = kēki
der Saft|果汁 = guǒzhī|பழச்சாறு = paḻaccāṟu|عصير = ‘aṣīr|ジュース = jūsu
der Tee|茶 = chá|தேநீர் = tēnīr|شاي = shāy|お茶 (おちゃ) = ocha
die Kuh|牛 = niú|பசு = pacu|بقرة = baqara|牛 (うし) = ushi
das Schaf|绵羊 = miányáng|செம்மறி ஆடு = cemmaṟi āṭu|خروف = kharūf|羊 (ひつじ) = hitsuji
die Ente|鸭子 = yāzi|வாத்து = vāttu|بطة = baṭṭa|アヒル = ahiru
das Huhn|鸡 = jī|கோழி = kōḻi|دجاجة = dajāja|鶏 (にわとり) = niwatori
der Hase|兔子 = tùzi|முயல் = muyal|أرنب = arnab|うさぎ = usagi
der Affe|猴子 = hóuzi|குரங்கு = kuraṅku|قرد = qird|猿 (さる) = saru
der Tiger|老虎 = lǎohǔ|புலி = puli|نمر = namir|虎 (とら) = tora
die Schildkröte|乌龟 = wūguī|ஆமை = āmai|سلحفاة = sulaḥfāh|亀 (かめ) = kame
der Schmetterling|蝴蝶 = húdié|பட்டாம்பூச்சி = paṭṭāmpūcci|فراشة = farāsha|蝶 (ちょう) = chō
das T-Shirt|T恤 = T-xù|டி-ஷர்ட் = ṭi-ṣarṭ|تي شيرت = tī shīrt|Tシャツ (ティーシャツ) = tīshatsu
das Hemd|衬衫 = chènshān|சட்டை = caṭṭai|قميص = qamīṣ|シャツ = shatsu
die Hose|裤子 = kùzi|கால்சட்டை = kālcaṭṭai|بنطلون = banṭalūn|ズボン = zubon
das Kleid|连衣裙 = liányīqún|கவுன் = kavuṉ|فستان = fustān|ワンピース = wanpīsu
der Rock|裙子 = qúnzi|பாவாடை = pāvāṭai|تنورة = tannūra|スカート = sukāto
der Schuh|鞋子 = xiézi|காலணி = kālaṇi|حذاء = ḥidhā’|靴 (くつ) = kutsu
die Socke|袜子 = wàzi|காலுறை = kāluṟai|جورب = jawrab|靴下 (くつした) = kutsushita
die Mütze|帽子 = màozi|தொப்பி = toppi|قبعة = qubba‘a|帽子 (ぼうし) = bōshi
die Brille|眼镜 = yǎnjìng|மூக்குக் கண்ணாடி = mūkkuk kaṇṇāṭi|نظارة = naẓẓāra|眼鏡 (めがね) = megane
der Regenschirm|雨伞 = yǔsǎn|குடை = kuṭai|مظلة = miẓalla|傘 (かさ) = kasa
das Zimmer|房间 = fángjiān|அறை = aṟai|غرفة = ghurfa|部屋 (へや) = heya
das Schlafzimmer|卧室 = wòshì|படுக்கையறை = paṭukkaiyaṟai|غرفة نوم = ghurfat nawm|寝室 (しんしつ) = shinshitsu
die Küche|厨房 = chúfáng|சமையலறை = camaiyalaṟai|مطبخ = maṭbakh|台所 (だいどころ) = daidokoro
das Bad|浴室 = yùshì|குளியலறை = kuḷiyalaṟai|حمام = ḥammām|浴室 (よくしつ) = yokushitsu
der Garten|花园 = huāyuán|தோட்டம் = tōṭṭam|حديقة = ḥadīqa|庭 (にわ) = niwa
das Fenster|窗户 = chuānghu|ஜன்னல் = jaṉṉal|نافذة = nāfidha|窓 (まど) = mado
das Bett|床 = chuáng|கட்டில் = kaṭṭil|سرير = sarīr|ベッド = beddo
der Schrank|柜子 = guìzi|அலமாரி = alamāri|خزانة = khizāna|戸棚 (とだな) = todana
das Sofa|沙发 = shāfā|சோபா = cōpā|أريكة = arīka|ソファ = sofa
der Bus|公共汽车 = gōnggòng qìchē|பேருந்து = pēruntu|حافلة = ḥāfila|バス = basu
das Flugzeug|飞机 = fēijī|விமானம் = vimāṉam|طائرة = ṭā’ira|飛行機 (ひこうき) = hikōki
die Stadt|城市 = chéngshì|நகரம் = nakaram|مدينة = madīna|町 (まち) = machi
der Park|公园 = gōngyuán|பூங்கா = pūṅkā|منتزه = muntazah|公園 (こうえん) = kōen
der Bahnhof|火车站 = huǒchēzhàn|ரயில் நிலையம் = rayil nilaiyam|محطة قطار = maḥaṭṭat qiṭār|駅 (えき) = eki
der Supermarkt|超市 = chāoshì|பேரங்காடி = pēraṅkāṭi|سوبرماركت = sūbarmārkit|スーパー = sūpā
links|左边 = zuǒbian|இடது = iṭatu|يسار = yasār|左 (ひだり) = hidari
rechts|右边 = yòubian|வலது = valatu|يمين = yamīn|右 (みぎ) = migi
der Montag|星期一 = xīngqīyī|திங்கள் = tiṅkaḷ|الاثنين = al-ithnayn|月曜日 (げつようび) = getsuyōbi
der Dienstag|星期二 = xīngqī’èr|செவ்வாய் = cevvāy|الثلاثاء = ath-thulāthā’|火曜日 (かようび) = kayōbi
der Mittwoch|星期三 = xīngqīsān|புதன் = putaṉ|الأربعاء = al-arbi‘ā’|水曜日 (すいようび) = suiyōbi
der Donnerstag|星期四 = xīngqīsì|வியாழன் = viyāḻaṉ|الخميس = al-khamīs|木曜日 (もくようび) = mokuyōbi
der Freitag|星期五 = xīngqīwǔ|வெள்ளி = veḷḷi|الجمعة = al-jumu‘a|金曜日 (きんようび) = kin’yōbi
der Samstag|星期六 = xīngqīliù|சனி = caṉi|السبت = as-sabt|土曜日 (どようび) = doyōbi
der Sonntag|星期日 = xīngqīrì|ஞாயிறு = ñāyiṟu|الأحد = al-aḥad|日曜日 (にちようび) = nichiyōbi
der Januar|一月 = yīyuè|ஜனவரி = jaṉavari|يناير = yanāyir|一月 (いちがつ) = ichigatsu
der Februar|二月 = èryuè|பிப்ரவரி = pipravari|فبراير = fibrāyir|二月 (にがつ) = nigatsu
der März|三月 = sānyuè|மார்ச் = mārc|مارس = māris|三月 (さんがつ) = sangatsu
der April|四月 = sìyuè|ஏப்ரல் = ēpral|أبريل = abrīl|四月 (しがつ) = shigatsu
der Mai|五月 = wǔyuè|மே = mē|مايو = māyū|五月 (ごがつ) = gogatsu
der Juni|六月 = liùyuè|ஜூன் = jūṉ|يونيو = yūniyū|六月 (ろくがつ) = rokugatsu
der Juli|七月 = qīyuè|ஜூலை = jūlai|يوليو = yūliyū|七月 (しちがつ) = shichigatsu
der August|八月 = bāyuè|ஆகஸ்ட் = ākasṭ|أغسطس = aghusṭus|八月 (はちがつ) = hachigatsu
der September|九月 = jiǔyuè|செப்டம்பர் = cepṭampar|سبتمبر = sibtambar|九月 (くがつ) = kugatsu
der Oktober|十月 = shíyuè|அக்டோபர் = akṭōpar|أكتوبر = uktūbar|十月 (じゅうがつ) = jūgatsu
der November|十一月 = shíyīyuè|நவம்பர் = navampar|نوفمبر = nūfambar|十一月 (じゅういちがつ) = jūichigatsu
der Dezember|十二月 = shí’èryuè|டிசம்பர் = ṭicampar|ديسمبر = dīsambar|十二月 (じゅうにがつ) = jūnigatsu
der Wind|风 = fēng|காற்று = kāṟṟu|ريح = rīḥ|風 (かぜ) = kaze
der Schnee|雪 = xuě|பனி = paṉi|ثلج = thalj|雪 (ゆき) = yuki
die Wolke|云 = yún|மேகம் = mēkam|سحابة = saḥāba|雲 (くも) = kumo
der Regenbogen|彩虹 = cǎihóng|வானவில் = vāṉavil|قوس قزح = qaws quzaḥ|虹 (にじ) = niji
warm|温暖 = wēnnuǎn|வெதுவெதுப்பான = vetuvetuppāṉa|دافئ = dāfi’|暖かい (あたたかい) = atatakai
kalt|冷 = lěng|குளிரான = kuḷirāṉa|بارد = bārid|寒い (さむい) = samui
der Frühling|春天 = chūntiān|வசந்த காலம் = vacanta kālam|ربيع = rabī‘|春 (はる) = haru
der Sommer|夏天 = xiàtiān|கோடைக்காலம் = kōṭaikkālam|صيف = ṣayf|夏 (なつ) = natsu
der Herbst|秋天 = qiūtiān|இலையுதிர் காலம் = ilaiyutir kālam|خريف = kharīf|秋 (あき) = aki
der Winter|冬天 = dōngtiān|குளிர்காலம் = kuḷirkālam|شتاء = shitā’|冬 (ふゆ) = fuyu
glücklich|快乐 = kuàilè|மகிழ்ச்சியான = makiḻcciyāṉa|سعيد = sa‘īd|嬉しい (うれしい) = ureshii
traurig|伤心 = shāngxīn|சோகமான = cōkamāṉa|حزين = ḥazīn|悲しい (かなしい) = kanashii
müde|累 = lèi|களைப்பான = kaḷaippāṉa|متعب = mut‘ab|疲れた (つかれた) = tsukareta
krank|生病 = shēngbìng|நோயுற்ற = nōyuṟṟa|مريض = marīḍ|病気 (びょうき) = byōki
gut|好 = hǎo|நல்ல = nalla|جيد = jayyid|良い (よい) = yoi
schlecht|坏 = huài|கெட்ட = keṭṭa|سيئ = sayyi’|悪い (わるい) = warui
groß|大 = dà|பெரிய = periya|كبير = kabīr|大きい (おおきい) = ōkii
klein|小 = xiǎo|சிறிய = ciṟiya|صغير = ṣaghīr|小さい (ちいさい) = chiisai
schnell|快 = kuài|வேகமான = vēkamāṉa|سريع = sarī‘|速い (はやい) = hayai
langsam|慢 = màn|மெதுவான = metuvāṉa|بطيء = baṭī’|遅い (おそい) = osoi
alt|老 = lǎo|பழைய = paḻaiya|قديم = qadīm|古い (ふるい) = furui
neu|新 = xīn|புதிய = putiya|جديد = jadīd|新しい (あたらしい) = atarashii
nett|友好 = yǒuhǎo|அன்பான = aṉpāṉa|لطيف = laṭīf|優しい (やさしい) = yasashii
spielen|玩 = wán|விளையாடு = viḷaiyāṭu|يلعب = yal‘ab|遊ぶ (あそぶ) = asobu
lernen|学习 = xuéxí|கற்றுக்கொள் = kaṟṟukkoḷ|يتعلم = yata‘allam|学ぶ (まなぶ) = manabu
lesen|读 = dú|படி = paṭi|يقرأ = yaqra’|読む (よむ) = yomu
schreiben|写 = xiě|எழுது = eḻutu|يكتب = yaktub|書く (かく) = kaku
essen|吃 = chī|சாப்பிடு = cāppiṭu|يأكل = ya’kul|食べる (たべる) = taberu
trinken|喝 = hē|குடி = kuṭi|يشرب = yashrab|飲む (のむ) = nomu
schlafen|睡觉 = shuìjiào|தூங்கு = tūṅku|ينام = yanām|寝る (ねる) = neru
schwimmen|游泳 = yóuyǒng|நீந்து = nīntu|يسبح = yasbaḥ|泳ぐ (およぐ) = oyogu
singen|唱歌 = chànggē|பாடு = pāṭu|يغني = yughannī|歌う (うたう) = utau
tanzen|跳舞 = tiàowǔ|நடனமாடு = naṭaṉamāṭu|يرقص = yarquṣ|踊る (おどる) = odoru
malen|画画 = huàhuà|வரை = varai|يرسم = yarsum|描く (えがく) = egaku
hören|听 = tīng|கேள் = kēḷ|يسمع = yasma‘|聞く (きく) = kiku
sehen|看 = kàn|பார் = pār|يرى = yarā|見る (みる) = miru
gehen|走 = zǒu|போ = pō|يذهب = yadhhab|行く (いく) = iku
der Name|名字 = míngzi|பெயர் = peyar|اسم = ism|名前 (なまえ) = namae
das Jahr|年 = nián|ஆண்டு = āṇṭu|سنة = sana|年 (とし) = toshi
die Sprache|语言 = yǔyán|மொழி = moḻi|لغة = lugha|言語 (げんご) = gengo
das Land|国家 = guójiā|நாடு = nāṭu|بلد = balad|国 (くに) = kuni
Malaysia|马来西亚 = Mǎláixīyà|மலேசியா = malēciyā|ماليزيا = Mālīzyā|マレーシア = Marēshia
Deutschland|德国 = Déguó|ஜெர்மனி = jermaṉi|ألمانيا = Almāniyā|ドイツ = Doitsu
Deutsch|德语 = Déyǔ|ஜெர்மன் = jermaṉ|الألمانية = al-almāniyya|ドイツ語 (ドイツご) = Doitsugo
Englisch|英语 = Yīngyǔ|ஆங்கிலம் = āṅkilam|الإنجليزية = al-injlīziyya|英語 (えいご) = Eigo
Malaiisch|马来语 = Mǎláiyǔ|மலாய் = malāy|لغة الملايو = lughat al-malāyū|マレー語 (マレーご) = Marēgo
wohnen|居住 = jūzhù|வசி = vaci|يسكن = yaskun|住む (すむ) = sumu
kommen|来 = lái|வா = vā|يأتي = ya’tī|来る (くる) = kuru
sprechen|说 = shuō|பேசு = pēcu|يتكلم = yatakallam|話す (はなす) = hanasu
wer|谁 = shéi|யார் = yār|من = man|誰 (だれ) = dare
was|什么 = shénme|என்ன = eṉṉa|ماذا = mādhā|何 (なに) = nani
wo|哪里 = nǎlǐ|எங்கே = eṅkē|أين = ayna|どこ = doko
wann|什么时候 = shénme shíhou|எப்போது = eppōtu|متى = matā|いつ = itsu
wie|怎么 = zěnme|எப்படி = eppaṭi|كيف = kayfa|どう = dō
warum|为什么 = wèishénme|ஏன் = ēṉ|لماذا = limādhā|なぜ = naze
wie viele|多少 = duōshao|எத்தனை = ettaṉai|كم = kam|いくつ = ikutsu
und|和 = hé|மற்றும் = maṟṟum|و = wa|と = to
oder|或者 = huòzhě|அல்லது = allatu|أو = aw|または = mata wa
aber|但是 = dànshì|ஆனால் = āṉāl|لكن = lākin|でも = demo
hier|这里 = zhèlǐ|இங்கே = iṅkē|هنا = hunā|ここ = koko`;
  // Tamil and Arabic words not yet matched to an outside source: shown with a small mark until a speaker checks them
  const TODO = { ta: `die Lampe|die Qualle|der Tisch|die Uhr|das Xylofon|die Yacht|der Käse|schön|die Straße|das Eis|ich|ja|Hallo|Guten Morgen|Guten Tag|Guten Abend|Gute Nacht|Tschüss|Auf Wiedersehen|Bis morgen|bitte|Entschuldigung|zehn|zwölf|vierzehn|die Familie|die Eltern|der Onkel|der Freund|die Freundin|orange|bunt|das Heft|der Rucksack|die Schere|die Tafel|der Kopf|das Haar|der Bauch|der Reis|der Tee|das Hemd|die Hose|der Rock|der Schuh|das Zimmer|das Schlafzimmer|das Bett|der Schrank|der Supermarkt|warm|der Sommer|der Herbst|glücklich|traurig|krank|gut|schlecht|groß|klein|schnell|langsam|alt|nett|spielen|lernen|essen|trinken|tanzen|malen|gehen|der Name|das Jahr|die Sprache|das Land|wohnen|kommen|wann|wie viele|und|oder|aber|hier`, ar: `die Lampe|die Qualle|der Tisch|das Xylofon|schön|ich|ja|Guten Morgen|Guten Tag|Guten Abend|Gute Nacht|Tschüss|Auf Wiedersehen|Bis morgen|bitte|Entschuldigung|zwei|zehn|elf|zwölf|dreizehn|vierzehn|fünfzehn|sechzehn|siebzehn|achtzehn|neunzehn|zwanzig|die Familie|die Mutter|der Vater|die Eltern|der Bruder|die Schwester|die Tante|der Onkel|der Freund|die Freundin|schwarz|weiß|bunt|der Rucksack|die Tafel|der Kopf|das Haar|der Bauch|die Suppe|der Rock|das Zimmer|das Schlafzimmer|der Schrank|das Sofa|der Park|der Supermarkt|warm|der Sommer|der Winter|gut|groß|klein|schnell|langsam|alt|nett|spielen|lernen|lesen|essen|trinken|schlafen|singen|tanzen|malen|hören|sehen|gehen|der Name|das Jahr|die Sprache|das Land|Malaiisch|wohnen|kommen|sprechen|und|oder|aber|hier` };
  const todo = { ta: new Set(TODO.ta.split('|')), ar: new Set(TODO.ar.split('|')) };
  const M = new Map();
  T.trim().split('\n').forEach((l) => { const [de, ...r] = l.split('|'); M.set(de, r.map((x) => x.split(' = '))); });
  return { get: (de) => M.get(de), size: M.size, unchecked: (de, lang) => !!(todo[lang] && todo[lang].has(de)), LANGS: [['zh', '中文', 'Mandarin', 'Mandarin', 'zh-CN'], ['ta', 'தமிழ்', 'Tamil', 'Tamil', 'ta-IN'], ['ar', 'العربية', 'Arab', 'Arabic', 'ar-SA'], ['ja', '日本語', 'Jepun', 'Japanese', 'ja-JP']] };
})();
