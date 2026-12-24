/* Cara sebut & perbualan / how to say it, and conversations.
   SOUNDS  id | letters | how it is written in the sound guide MS = EN | mouth tip MS | mouth tip EN | compare MS | compare EN | course words
   TALKS   one block per conversation: header line, then  speaker: German | Bahasa Melayu | English */
(function () {
  const rows = (t) => t.trim().split('\n').map((l) => l.split('|').map((x) => x.trim()));
  const SOUNDS = rows(`
ae|ä|é = e|Buka mulut dan sebut “e” dengan bibir ditarik sedikit ke tepi.|Open your mouth and say “e” with your lips pulled slightly to the sides.|Seperti e dalam epal.|Like e in bed.|der Bär, das Mädchen, der Käse
oe|ö|ö = ö|Sebut “é”. Lidah jangan bergerak. Sekarang bulatkan bibir.|Say “ay”. Keep your tongue still. Now make your lips round.|Tiada bunyi ini dalam bahasa Melayu. Lidah “é”, bibir “o”.|English doesn’t have it. Tongue for “ay”, lips for “oh”.|schön, der König, der Löwe
ue|ü|ü = ü|Sebut “ii”. Lidah jangan bergerak. Sekarang muncungkan bibir seperti mahu bersiul.|Say “ee”. Keep your tongue still. Now push your lips out as if to whistle.|Tiada bunyi ini dalam bahasa Melayu. Lidah “i”, bibir “u”.|English doesn’t have it. Tongue for “ee”, lips for “oo”.|die Tür, grün, fünf
ei|ei · ai|ai = ai|Mula dengan mulut terbuka “a”, kemudian senyum “i”.|Start with an open “ah”, then smile into “ee”.|Seperti ai dalam pandai.|Like the word eye.|drei, das Eis, das Bein
ie|ie|ii = ee|Senyum dan tahan bunyi “i” lama sedikit.|Smile and hold the “ee” a little longer.|Seperti i dalam ini, tetapi lebih panjang.|Like ee in see.|die Biene, vier, spielen
eu|eu · äu|oi = oy|Mula dengan bibir bulat “o”, kemudian senyum “i”.|Start with round lips “o”, then smile into “ee”.|Seperti oi dalam amboi.|Like oy in boy.|die Eule, neun, das Flugzeug
au|au|au = au|Mula dengan mulut terbuka “a”, kemudian bulatkan bibir “u”.|Start with an open “ah”, then round your lips into “oo”.|Seperti au dalam pulau.|Like ow in cow.|das Auto, der Baum, das Haus
sch|sch|sy = sh|Bulatkan bibir dan hembus angin, seperti menyuruh orang diam: “syyy!”|Round your lips and blow, as if telling someone to be quiet: “shhh!”|Seperti sy dalam syarikat.|Like sh in ship.|die Schule, das Schiff, der Tisch
stsp|st- · sp-|syt · syp = sht · shp|Pada awal kata, s bertukar menjadi “sy”. Sebut “syyy”, terus ke t atau p.|At the start of a word, s turns into “sh”. Say “shhh”, then go straight to t or p.|syt dan syp, bukan st dan sp.|sht and shp, not st and sp.|der Stern, der Stuhl, der Spiegel
ch1|ch (ich)|hy = hy|Senyum, angkat lidah seperti mahu sebut “y”, kemudian hembus angin sahaja. Jangan guna suara.|Smile, lift your tongue as if to say “y”, then just blow air. Don’t use your voice.|Seperti h dan y disebut serentak. Bukan “k”, bukan “sy”.|Like the start of huge. Not “k”, not “sh”.|ich, die Milch, das Mädchen
ch2|ch (Buch)|kh = kh|Hembus angin dari belakang tekak, selepas a, o, u atau au.|Blow air from the back of your throat, after a, o, u or au.|Seperti kh dalam akhir.|Like ch in the Scottish word loch.|das Buch, acht, der Bauch
z|z · tz|ts = ts|Letak lidah di belakang gigi untuk “t”, kemudian lepaskan “s” dengan cepat.|Put your tongue behind your teeth for “t”, then let “s” out quickly.|t dan s bersama. Bukan z dalam zoo!|Like ts in cats. Not z in zoo!|der Zug, zwei, die Katze
w|w|v = v|Letak gigi atas pada bibir bawah dan gunakan suara.|Put your top teeth on your bottom lip and use your voice.|Seperti v dalam van. Jangan bulatkan bibir.|Like v in van. Don’t round your lips.|das Wasser, wo, der Löwe
v|v|f = f|Letak gigi atas pada bibir bawah dan hembus, tanpa suara.|Put your top teeth on your bottom lip and blow, without your voice.|Seperti f dalam foto.|Like f in fish.|der Vogel, der Vater, vier
j|j|y = y|Angkat lidah dan senyum.|Lift your tongue and smile.|Seperti y dalam saya. Bukan j dalam jam.|Like y in yes. Not j in jam.|ja, die Jacke, der Junge
s|s + a e i o u|z = z|Sebut “s”, kemudian hidupkan suara sehingga terasa bergetar.|Say “s”, then switch your voice on until it buzzes.|Seperti z dalam zoo.|Like z in zoo.|die Sonne, sieben, der Saft
ss|ß · ss|s = s|Hembus “s” yang tajam, tanpa suara.|Blow a sharp “s”, without your voice.|Seperti s dalam satu. ß bukan b!|Like ss in miss. ß is not a b!|der Fuß, heiß, das Wasser
r|r|r = r|Bunyikan r di belakang tekak, seperti berkumur perlahan. Lidah tidak bergetar.|Make the r at the back of your throat, like a soft gargle. Your tongue doesn’t roll.|Lebih dekat dengan gh daripada r Melayu. r biasa pun masih difahami.|Further back than an English r. People will still understand your usual r.|rot, der Regen, drei
er|-er|a = uh|Pada hujung kata, jangan bunyikan r. Buka mulut sedikit dan sebut “a” pendek.|At the end of a word, don’t say the r. Open your mouth a little and say a short “uh”.|Seperti a pendek pada hujung kata.|Like er in the British way of saying teacher.|der Lehrer, das Wasser, der Finger
e|-e|e = uh|Pada hujung kata, sebut “e” lemah dan pendek. Jangan tinggalkannya.|At the end of a word, say a weak, short “uh”. Don’t leave it out.|Seperti e dalam emak.|Like a in sofa.|die Katze, die Schule, danke
end|-b · -d · -g|p · t · k = p · t · k|Pada hujung kata, b, d dan g jadi keras: matikan suara.|At the end of a word, b, d and g turn hard: switch your voice off.|b jadi p, d jadi t, g jadi k.|b becomes p, d becomes t, g becomes k.|gelb, der Hund, der Zug
ig|-ig|ihy = ihy|Pada hujung kata, -ig biasanya disebut seperti ich.|At the end of a word, -ig is usually said like ich.|ihy, bukan ig. Di selatan Jerman, ramai menyebut “ik”.|ihy, not ig. In southern Germany many people say “ik”.|der König, zwanzig, traurig
ng|ng|ng = ng|Bunyi keluar dari hidung. Jangan tambah “g” selepasnya.|The sound comes out of your nose. Don’t add a “g” after it.|Seperti ng dalam bunga.|Like ng in singer, not finger.|singen, der Finger, langsam
pf|pf|pf = pf|Rapatkan bibir untuk “p”, kemudian terus hembus “f”.|Close your lips for “p”, then blow straight into “f”.|p dan f sebagai satu bunyi.|p and f as one sound.|der Apfel, der Kopf, das Pferd
qu|qu|kv = kv|Sebut “k”, kemudian gigi atas pada bibir bawah untuk “v”.|Say “k”, then top teeth on your bottom lip for “v”.|kv, bukan kw.|kv, not kw.|die Qualle
h|ah · eh · uh …|aa · éé · uu = ah · ay · oo|Selepas vokal, h senyap. Ia memberitahu kita supaya menahan bunyi vokal itu.|After a vowel, h is silent. It tells you to hold the vowel longer.|h tidak disebut: Uhr = uua.|The h isn’t said: Uhr = oouh.|die Uhr, der Zahn, der Stuhl
`).map(([id, let_, g, ms, en, cms, cen, w]) => { const p = g.split(' = '); return { id, l: let_, g: [p[0], p[1]], tip: [ms, en], cmp: [cms, cen], ex: w.split(',').map((x) => x.trim()) }; });

  // which sound tips fit a text (spelling rules, with the exceptions that occur in this course)
  const NOT = { sch: [], ch1: ['sechs'], ie: ['familie', 'vierzehn', 'vierzig'], ng: ['orange', 'orangen'], w: ['wow'], h: ['woher'], er: ['wer', 'der', 'her'], s: ['t-shirt'], z: [], stsp: [], e: ['orange'] };
  const V = 'aeiouäöü';
  const RULE = {
    oe: (w) => /ö/.test(w), ue: (w) => /ü/.test(w), ae: (w) => /ä(?!u)/.test(w),
    ch1: (w) => /([eiäöülnrd]|eu|äu)ch(?!s)/.test(w.replace(/sch/g, '§')) || /chts$/.test(w), ch2: (w) => /[aou]ch(?!s)/.test(w.replace(/sch/g, '§').replace(/(eu|äu)ch/g, '')),
    sch: (w) => /sch/.test(w), stsp: (w) => /^(st|sp)/.test(w), z: (w) => /z/.test(w), ei: (w) => /ei|ai/.test(w), ie: (w) => /ie/.test(w), eu: (w) => /eu|äu/.test(w), au: (w) => /au/.test(w),
    pf: (w) => /pf/.test(w), qu: (w) => /qu/.test(w), v: (w) => /^v/.test(w), w: (w) => /w/.test(w), j: (w) => /^j/.test(w), ig: (w) => /ig$/.test(w), ng: (w) => /ng/.test(w), ss: (w) => /ß|ss/.test(w),
    h: (w) => new RegExp(`[${V}]h`).test(w), s: (w) => new RegExp(`(^|[${V}nlr])s[${V}]`).test(w), er: (w) => /[^i]er$/.test(w) && w.length > 3, end: (w) => /([bd]|[^ni]g)$/.test(w), r: (w) => new RegExp(`r[${V}]`).test(w), e: (w) => new RegExp(`[^${V}]e$`).test(w),
  };
  const words = (t) => t.toLowerCase().replace(/[.,!?…]/g, '').split(' ').filter((w, i) => !(i === 0 && /^(der|die|das)$/.test(w)));
  const tips = (t, max = 4) => { const ws = words(t); return Object.keys(RULE).filter((k) => ws.some((w) => !(NOT[k] || []).includes(w) && RULE[k](w))).slice(0, max).map((k) => SOUNDS.find((s) => s.id === k)); };

  const TALKS = [];
  const talk = (id, lv, icon, ms, en, a, b, sms, sen, lines) => TALKS.push({ id, lv, icon, title: [ms, en], who: { A: a, B: b }, scene: [sms, sen], lines: lines.trim().split('\n').map((l) => { const [x, m, e] = l.split('|').map((y) => y.trim()); return { by: x[0], de: x.slice(2).trim(), ms: m, en: e }; }) });
  const LENA = ['👧', 'Lena', 'Lena'], TIM = ['👦', 'Tim', 'Tim'];
  talk('kawan', 1, '👋', 'Kawan baharu', 'A new friend', LENA, TIM, 'Lena dan Tim bertemu buat kali pertama.', 'Lena and Tim meet for the first time.', `
A: Hallo! Ich heiße Lena. Wie heißt du?|Helo! Nama saya Lena. Siapa nama kamu?|Hello! My name is Lena. What’s your name?
B: Hallo, Lena! Ich heiße Tim.|Helo, Lena! Nama saya Tim.|Hello, Lena! My name is Tim.
A: Freut mich, Tim! Wie geht es dir?|Gembira bertemu kamu, Tim! Apa khabar?|Nice to meet you, Tim! How are you?
B: Mir geht es gut, danke. Und dir?|Khabar baik, terima kasih. Kamu pula?|I’m fine, thanks. And you?
A: Auch gut, danke.|Baik juga, terima kasih.|I’m fine too, thanks.
B: Tschüss, Lena! Bis morgen!|Selamat tinggal, Lena! Jumpa esok!|Bye, Lena! See you tomorrow!
A: Tschüss, Tim!|Selamat tinggal, Tim!|Bye, Tim!`);
  talk('cikgu', 1, '🌅', 'Selamat pagi, Cikgu', 'Good morning, teacher', ['👩‍🏫', 'Frau Weber (guru)', 'Frau Weber (teacher)'], TIM, 'Tim masuk ke kelas. Dengan guru, kita guna “Ihnen”, bukan “dir”.', 'Tim comes into class. With a teacher we say “Ihnen”, not “dir”.', `
A: Guten Morgen, Tim!|Selamat pagi, Tim!|Good morning, Tim!
B: Guten Morgen, Frau Weber!|Selamat pagi, Puan Weber!|Good morning, Mrs Weber!
A: Wie geht es dir heute?|Apa khabar kamu hari ini?|How are you today?
B: Gut, danke. Und Ihnen?|Baik, terima kasih. Puan pula?|Fine, thank you. And you?
A: Sehr gut, danke. Setz dich, bitte!|Sangat baik, terima kasih. Sila duduk!|Very well, thank you. Please sit down!
B: Danke, Frau Weber.|Terima kasih, Puan Weber.|Thank you, Mrs Weber.`);
  talk('umur', 1, '🎈', 'Berapa umur kamu?', 'How old are you?', LENA, TIM, 'Lena dan Tim bercakap tentang umur dan adik-beradik.', 'Lena and Tim talk about their age and their brothers and sisters.', `
A: Wie alt bist du?|Berapa umur kamu?|How old are you?
B: Ich bin neun Jahre alt. Und du?|Umur saya sembilan tahun. Kamu pula?|I am nine years old. And you?
A: Ich bin acht Jahre alt.|Umur saya lapan tahun.|I am eight years old.
B: Hast du Geschwister?|Kamu ada adik-beradik?|Do you have brothers or sisters?
A: Ja, ich habe einen Bruder.|Ya, saya ada seorang adik-beradik lelaki.|Yes, I have a brother.
B: Wie alt ist dein Bruder?|Berapa umur dia?|How old is your brother?
A: Er ist zwölf.|Umurnya dua belas tahun.|He is twelve.`);
  talk('gambar', 2, '🖼️', 'Gambar keluarga', 'A family photo', LENA, TIM, 'Tim menunjukkan gambar keluarganya kepada Lena.', 'Tim shows Lena a photo of his family.', `
A: Wer ist das?|Siapakah itu?|Who is that?
B: Das ist meine Mutter.|Itu ibu saya.|That is my mother.
A: Und wer ist das?|Dan siapakah itu?|And who is that?
B: Das ist mein Opa. Er ist sehr nett.|Itu datuk saya. Dia sangat baik.|That is my grandpa. He is very nice.
A: Ist das dein Hund?|Itu anjing kamu?|Is that your dog?
B: Ja, er heißt Bello.|Ya, namanya Bello.|Yes, his name is Bello.
A: Er ist süß!|Comelnya!|He is cute!`);
  talk('pinjam', 2, '✏️', 'Pinjam pensel', 'Borrowing a pencil', LENA, TIM, 'Lena terlupa membawa pensel ke kelas.', 'Lena forgot to bring her pencil to class.', `
A: Entschuldigung, hast du einen Stift für mich?|Maaf, kamu ada pensel untuk saya?|Excuse me, do you have a pencil for me?
B: Ja, hier bitte.|Ya, ini dia.|Yes, here you are.
A: Danke! Und wo ist mein Heft?|Terima kasih! Dan di manakah buku latihan saya?|Thanks! And where is my exercise book?
B: Ist es im Rucksack?|Adakah ia di dalam beg sekolah?|Is it in your school bag?
A: Ja, hier ist es!|Ya, ini dia!|Yes, here it is!
B: Super! Jetzt lernen wir Deutsch.|Bagus! Sekarang kita belajar bahasa Jerman.|Great! Now we learn German.`);
  talk('sakit', 2, '🤒', 'Sakit perut', 'A tummy ache', ['👩', 'Mama', 'Mama'], LENA, 'Lena tidak sihat hari ini.', 'Lena is not feeling well today.', `
A: Was ist los, Lena?|Kenapa, Lena?|What’s wrong, Lena?
B: Mein Bauch tut weh.|Perut saya sakit.|My tummy hurts.
A: Tut dein Kopf auch weh?|Kepala kamu sakit juga?|Does your head hurt too?
B: Nein, nur mein Bauch.|Tidak, perut saya sahaja.|No, only my tummy.
A: Hier ist ein Tee für dich.|Ini teh untuk kamu.|Here is some tea for you.
B: Danke, Mama. Ich bin müde.|Terima kasih, Mama. Saya letih.|Thank you, Mama. I’m tired.
A: Schlaf gut! Gute Besserung!|Tidur lena! Semoga cepat sembuh!|Sleep well! Get well soon!`);
  talk('kafe', 3, '🍰', 'Di kafe', 'At the café', ['👩‍🍳', 'Pelayan', 'Waitress'], TIM, 'Tim memesan kek dan jus.', 'Tim orders cake and juice.', `
A: Guten Tag! Was möchtest du?|Selamat sejahtera! Kamu mahu apa?|Hello! What would you like?
B: Ich möchte ein Stück Kuchen, bitte.|Saya mahu sepotong kek, tolong.|I would like a piece of cake, please.
A: Und was möchtest du trinken?|Dan kamu mahu minum apa?|And what would you like to drink?
B: Einen Apfelsaft, bitte.|Jus epal, tolong.|An apple juice, please.
A: Hier, bitte. Guten Appetit!|Ini dia. Selamat menjamu selera!|Here you are. Enjoy your meal!
B: Danke! Was kostet das?|Terima kasih! Berapa harganya?|Thank you! How much is it?
A: Das kostet fünf Euro.|Harganya lima euro.|It costs five euros.
B: Hier, bitte. Auf Wiedersehen!|Ini dia. Selamat tinggal!|Here you are. Goodbye!`);
  talk('zoo', 3, '🦁', 'Di zoo', 'At the zoo', LENA, TIM, 'Lena dan Tim melihat haiwan.', 'Lena and Tim look at the animals.', `
A: Schau mal, ein Elefant!|Tengok, seekor gajah!|Look, an elephant!
B: Er ist sehr groß!|Besarnya gajah itu!|He is very big!
A: Was ist dein Lieblingstier?|Apakah haiwan kegemaran kamu?|What is your favourite animal?
B: Mein Lieblingstier ist der Affe. Und deins?|Haiwan kegemaran saya ialah monyet. Kamu pula?|My favourite animal is the monkey. And yours?
A: Ich mag Löwen.|Saya suka singa.|I like lions.
B: Komm, wir gehen zu den Löwen!|Mari, kita pergi ke tempat singa!|Come on, let’s go to the lions!`);
  talk('arah', 3, '🧭', 'Bertanya arah', 'Asking the way', LENA, ['👮', 'Pegawai polis', 'Police officer'], 'Lena mencari stesen kereta api.', 'Lena is looking for the train station.', `
A: Entschuldigung, wo ist der Bahnhof?|Maaf, di manakah stesen kereta api?|Excuse me, where is the train station?
B: Geh geradeaus und dann links.|Jalan terus, kemudian ke kiri.|Go straight on and then left.
A: Ist es weit?|Jauhkah?|Is it far?
B: Nein, nur fünf Minuten.|Tidak, lima minit sahaja.|No, only five minutes.
A: Vielen Dank!|Terima kasih banyak-banyak!|Thank you very much!
B: Bitte! Gute Reise!|Sama-sama! Selamat jalan!|You’re welcome! Have a good trip!`);
  talk('ajak', 4, '⚽', 'Jom main bola', 'Let’s play football', LENA, TIM, 'Lena mengajak Tim bermain pada hujung minggu.', 'Lena asks Tim to play at the weekend.', `
A: Was machst du am Samstag?|Kamu buat apa pada hari Sabtu?|What are you doing on Saturday?
B: Nichts. Warum?|Tiada apa-apa. Kenapa?|Nothing. Why?
A: Spielen wir Fußball?|Kita main bola sepak, nak?|Shall we play football?
B: Ja, gern! Wann?|Ya, mahu! Bila?|Yes, I’d love to! When?
A: Um zehn Uhr im Park.|Pukul sepuluh di taman.|At ten o’clock in the park.
B: Super! Bis Samstag!|Bagus! Jumpa hari Sabtu!|Great! See you on Saturday!`);
  talk('telefon', 4, '📞', 'Bercakap di telefon', 'On the phone', TIM, LENA, 'Tim menelefon Lena yang sedang bercuti.', 'Tim calls Lena, who is on holiday.', `
A: Hallo Lena, hier ist Tim.|Helo Lena, ini Tim.|Hello Lena, this is Tim.
B: Hallo Tim! Wie ist das Wetter bei dir?|Helo Tim! Bagaimana cuaca di tempat kamu?|Hello Tim! What’s the weather like where you are?
A: Es regnet. Und bei dir?|Hujan. Di tempat kamu pula?|It’s raining. And where you are?
B: Hier scheint die Sonne. Es ist heiß.|Di sini matahari bersinar. Cuaca panas.|The sun is shining here. It’s hot.
A: Was machst du heute?|Kamu buat apa hari ini?|What are you doing today?
B: Ich gehe schwimmen.|Saya pergi berenang.|I’m going swimming.
A: Viel Spaß!|Selamat berseronok!|Have fun!`);
  talk('hari-jadi', 4, '🎂', 'Hari jadi Tim', 'Tim’s birthday', LENA, TIM, 'Lena datang ke rumah Tim dengan hadiah.', 'Lena comes to Tim’s home with a present.', `
A: Alles Gute zum Geburtstag, Tim!|Selamat hari jadi, Tim!|Happy birthday, Tim!
B: Danke, Lena! Komm rein!|Terima kasih, Lena! Masuklah!|Thanks, Lena! Come in!
A: Das ist für dich.|Ini untuk kamu.|This is for you.
B: Oh, ein Buch! Vielen Dank!|Oh, sebuah buku! Terima kasih banyak-banyak!|Oh, a book! Thank you very much!
A: Wie alt bist du jetzt?|Berapa umur kamu sekarang?|How old are you now?
B: Ich bin jetzt zehn. Möchtest du Kuchen?|Umur saya sepuluh sekarang. Kamu mahu kek?|I’m ten now. Would you like some cake?
A: Ja, gern! Ich habe Hunger.|Ya, mahu! Saya lapar.|Yes, please! I’m hungry.`);
  TALKS.forEach((t) => { t.id = t.id.replace('-', ''); });
  window.SEBUT = { SOUNDS, TALKS, tips };
})();
