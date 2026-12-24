/* MandarinMagik (BM|English). Aksara dan pinyin mengikut senarai kata app. Perlu semakan guru bahasa Cina. */
(function () {
  const I = PELBAGAI.isi;
  I['nada'] = { v: [
    ['Bahasa Mandarin ada <b>empat nada</b> dan satu nada ringan.|Mandarin has <b>four tones</b> and one light tone.', 'mā ➡️ · má ↗️ · mǎ ↘️↗️ · mà ↘️'],
    ['Bunyi sama, nada lain, <b>maksud lain</b>.|Same sound, new tone, <b>new meaning</b>.', '妈 👩 ⚖ 马 🐴'],
    ['Ikut nada dengan <b>tangan</b> kamu.|Follow the tone with your <b>hand</b>.', '✋ ➡️ · ✋ ↗️ · ✋ ↘️'],
  ], c: [
    ['h', 'Panggil ibu dengan nada rata dan tinggi: <b>妈</b> (mā). Bunyinya seperti menyanyi satu not panjang.|Call your mother with a high, flat tone: <b>妈</b> (mā). It is like singing one long note.'],
    ['h', 'Sebut “Hah?” ketika hairan. Suara kamu <b>naik</b>, sama seperti nada ke-2.|Say “Huh?” when you are surprised. Your voice <b>rises</b>, like the 2nd tone.'],
    ['p', 'Lihat <b>tanda di atas huruf</b>. Bentuk tanda itu menunjukkan arah suara.|Look at the <b>mark above the letter</b>. Its shape shows where your voice goes.'],
    ['b', '<b>八</b> (bā) lapan, rata. <b>爸</b> (bà) bapa, turun.|<b>八</b> (bā) is eight, flat. <b>爸</b> (bà) is dad, falling.'],
    ['k', 'Mengapakah nada penting?|Why do tones matter?', 'Jika nada salah, orang mungkin mendengar “kuda” sedangkan kita mahu berkata “ibu”.|With the wrong tone, people may hear “horse” when you mean “mum”.'],
    ['j', 'Nada ke-4 yang turun tajam <b>bukan</b> tanda marah. Itu hanya bentuk bunyinya.|The sharp 4th tone does <b>not</b> mean anger. It is just the shape of the sound.'],
  ] };
  I['salam'] = { v: [
    ['Helo ialah <b>ni hao</b>.|Hello is <b>ni hao</b>.', '👋 你好'],
    ['Terima kasih ialah <b>xiexie</b>.|Thank you is <b>xiexie</b>.', '🎁 → 谢谢 🙏'],
    ['Jumpa lagi ialah <b>zaijian</b>.|Goodbye is <b>zaijian</b>.', '🚪 再见 👋'],
  ], c: [
    ['h', 'Apabila guru masuk ke kelas, kata <b>老师，早安！</b> (lǎoshī, zǎo’ān).|When your teacher comes in, say <b>老师，早安！</b> (lǎoshī, zǎo’ān).'],
    ['h', 'Tahan pintu untuk seseorang dan kata <b>请进</b> (qǐng jìn), sila masuk.|Hold the door for someone and say <b>请进</b> (qǐng jìn), please come in.'],
    ['p', '<b>请</b> (qǐng) ialah kata ajaib. Letakkan di hadapan untuk meminta dengan sopan.|<b>请</b> (qǐng) is the magic word. Put it first to ask politely.'],
    ['b', '<b>早安</b> (zǎo’ān) selamat pagi. <b>晚安</b> (wǎn’ān) selamat malam. Lihat aksara pertama.|<b>早安</b> (zǎo’ān) is good morning. <b>晚安</b> (wǎn’ān) is good night. Look at the first character.'],
    ['k', 'Mengapakah nǐ hǎo dibaca ní hǎo?|Why is nǐ hǎo said as ní hǎo?', 'Apabila dua nada ke-3 bertemu, yang pertama bertukar menjadi nada ke-2 supaya mudah disebut.|When two 3rd tones meet, the first changes to a 2nd tone so that it is easier to say.'],
    ['j', '<b>对不起</b> untuk meminta maaf. <b>没关系</b> ialah jawapannya, tidak mengapa.|<b>对不起</b> is sorry. <b>没关系</b> is the reply, it is all right.'],
  ] };
  I['nombor'] = { v: [
    ['Satu, dua, tiga: <b>yi, er, san</b>.|One, two, three: <b>yi, er, san</b>.', '一 · 二 · 三'],
    ['Sebelas ialah sepuluh dan <b>satu</b>.|Eleven is ten and <b>one</b>.', '十 + 一 → 十一'],
    ['Dua puluh ialah <b>dua sepuluh</b>.|Twenty is <b>two tens</b>.', '二 + 十 → 二十'],
  ], c: [
    ['h', 'Kira garis: <b>一</b> satu garis, <b>二</b> dua garis, <b>三</b> tiga garis. Kamu sudah boleh membaca!|Count the lines: <b>一</b> has one, <b>二</b> has two, <b>三</b> has three. You can already read!'],
    ['h', 'Sebut umur setiap ahli keluarga dalam bahasa Mandarin. Umur 35 ialah <b>三十五</b>.|Say everyone’s age in Mandarin. Age 35 is <b>三十五</b>.'],
    ['p', 'Hafal sifar hingga sepuluh sahaja. Dengan <b>十</b>, kamu boleh membina sehingga 99.|Learn only zero to ten. With <b>十</b> you can build every number up to 99.'],
    ['b', '<b>十二</b> ialah 12. <b>二十</b> ialah 20. Tempat 十 menukar nilainya.|<b>十二</b> is 12. <b>二十</b> is 20. The place of 十 changes the value.'],
    ['k', 'Mengapakah “dua buah buku” ditulis 两本书 dan bukan 二本书?|Why is “two books” 两本书 and not 二本书?', 'Untuk mengira benda, dua menjadi 两 (liǎng). 二 digunakan untuk nombor biasa.|When you count things, two becomes 两 (liǎng). 二 is for plain numbers.'],
    ['j', '<b>四</b> (sì) empat turun. <b>十</b> (shí) sepuluh naik. Dengar nadanya.|<b>四</b> (sì), four, falls. <b>十</b> (shí), ten, rises. Listen for the tone.'],
  ] };
  I['keluarga'] = { v: [
    ['Bapa <b>baba</b>, ibu <b>mama</b>.|Father is <b>baba</b>, mother is <b>mama</b>.', '👨 爸爸 · 👩 妈妈'],
    ['Abang <b>gege</b>, adik lelaki <b>didi</b>.|Older brother is <b>gege</b>, younger brother is <b>didi</b>.', '👦 哥哥 ⚖ 🧒 弟弟'],
    ['Tambah <b>ma</b> untuk bertanya.|Add <b>ma</b> to ask.', '你有哥哥 + 吗？ ❓'],
  ], c: [
    ['h', 'Tunjuk gambar keluarga dan kata <b>这是我妈妈</b>, ini ibu saya.|Show a family photo and say <b>这是我妈妈</b>, this is my mother.'],
    ['h', 'Tanya kawan bagaimana mereka memanggil nenek: <b>奶奶</b> atau <b>婆婆</b>?|Ask a friend what they call their grandmother: <b>奶奶</b> or <b>婆婆</b>?'],
    ['p', 'Banyak panggilan keluarga <b>diulang dua kali</b>: 爸爸, 妈妈, 哥哥, 姐姐.|Many family words <b>say the sound twice</b>: 爸爸, 妈妈, 哥哥, 姐姐.'],
    ['b', '<b>姐姐</b> (jiějie) kakak. <b>妹妹</b> (mèimei) adik perempuan.|<b>姐姐</b> (jiějie) is an older sister. <b>妹妹</b> (mèimei) is a younger sister.'],
    ['k', 'Mengapakah 妈, 姐 dan 妹 nampak serupa di sebelah kiri?|Why do 妈, 姐 and 妹 look alike on the left?', 'Ketiga-tiganya ada 女, iaitu perempuan.|All three have 女, which means woman.'],
    ['j', 'Suku kata kedua dalam <b>爸爸</b> disebut <b>ringan</b>, bukan nada penuh lagi.|The second syllable in <b>爸爸</b> is <b>light</b>, not a full tone again.'],
  ] };
  I['warna'] = { v: [
    ['Merah <b>hongse</b>, kuning <b>huangse</b>.|Red is <b>hongse</b>, yellow is <b>huangse</b>.', '🔴 红色 · 🟡 黄色'],
    ['<b>Se</b> bermaksud warna.|<b>Se</b> means colour.', '蓝 + 色 → 🔵 蓝色'],
    ['Saya suka hijau: <b>wo xihuan lüse</b>.|I like green: <b>wo xihuan lüse</b>.', '我喜欢 + 绿色 🟢'],
  ], c: [
    ['h', 'Cari sampul merah semasa Tahun Baharu Cina dan sebut warnanya: <b>红色</b> (hóngsè).|At Chinese New Year, find a red packet and say its colour: <b>红色</b> (hóngsè).'],
    ['h', 'Lihat keluar tingkap: <b>天空是蓝色的</b>, langit berwarna biru. Apa warna langit kamu hari ini?|Look outside: <b>天空是蓝色的</b>, the sky is blue. What colour is your sky today?'],
    ['p', 'Nampak aksara <b>色</b> di hujung? Hampir pasti itu nama warna.|See <b>色</b> at the end? It is almost surely a colour.'],
    ['b', '<b>白色</b> (báisè) putih. <b>黑色</b> (hēisè) hitam.|<b>白色</b> (báisè) is white. <b>黑色</b> (hēisè) is black.'],
    ['k', 'Mengapakah ada 是 dan 的 dalam 苹果是红色的?|Why are there 是 and 的 in 苹果是红色的?', 'Corak 是 … 的 digunakan untuk menyatakan warna sesuatu benda.|We use the pattern 是 … 的 to say what colour a thing is.'],
    ['j', '<b>黄色</b> (huángsè) kuning, bukan <b>红色</b> (hóngsè) merah. Bunyinya hampir sama.|<b>黄色</b> (huángsè) is yellow, not <b>红色</b> (hóngsè), red. They sound close.'],
  ] };
  I['diri'] = { v: [
    ['Nama saya: <b>wo jiao</b>.|My name is: <b>wo jiao</b>.', '我叫 + 小明 📛'],
    ['Umur saya: <b>wo ba sui</b>.|My age: <b>wo ba sui</b>.', '我 + 八 + 岁 → 8 🎂'],
    ['Saya orang Malaysia: <b>malaixiya ren</b>.|I am Malaysian: <b>malaixiya ren</b>.', '马来西亚 + 人 🧒'],
  ], c: [
    ['h', 'Buat kad diri: tulis <b>我叫 …</b> dan <b>我 … 岁</b>, kemudian lukis wajah kamu.|Make a card about you: write <b>我叫 …</b> and <b>我 … 岁</b>, then draw your face.'],
    ['h', 'Tanya kawan baharu <b>你叫什么名字？</b> (nǐ jiào shénme míngzi).|Ask a new friend <b>你叫什么名字？</b> (nǐ jiào shénme míngzi).'],
    ['p', '<b>我</b> tambah <b>们</b> menjadi <b>我们</b>: seorang menjadi ramai.|<b>我</b> plus <b>们</b> makes <b>我们</b>: one person becomes many.'],
    ['b', '<b>他</b> dia lelaki. <b>她</b> dia perempuan. Bunyinya sama, tulisannya berbeza.|<b>他</b> is he. <b>她</b> is she. They sound the same but look different.'],
    ['k', 'Bagaimanakah kita membezakan 他 dan 她 ketika mendengar?|How do we tell 他 and 她 apart when listening?', 'Tidak boleh dengan bunyi. Kita tahu daripada cerita atau daripada tulisan.|Not by sound. We know from the story or from the writing.'],
    ['j', 'Umur tidak menggunakan “是”. Kata <b>我九岁</b> sahaja.|Do not use “是” for age. Just say <b>我九岁</b>.'],
  ] };
  I['haiwan'] = { v: [
    ['Kucing <b>mao</b>, anjing <b>gou</b>.|Cat is <b>mao</b>, dog is <b>gou</b>.', '🐱 猫 · 🐶 狗'],
    ['Kira haiwan dengan <b>zhi</b>.|Count animals with <b>zhi</b>.', '一 + 只 + 猫 → 🐱'],
    ['Harimau <b>laohu</b>, gajah <b>daxiang</b>.|Tiger is <b>laohu</b>, elephant is <b>daxiang</b>.', '🐯 老虎 · 🐘 大象'],
  ], c: [
    ['h', 'Dengar kucing mengeow: “māo”. Namanya <b>猫</b> (māo) hampir sama dengan bunyinya!|Listen to a cat: “māo”. Its name <b>猫</b> (māo) is almost its own sound!'],
    ['h', 'Di zoo, tunjuk gajah dan kata <b>大象的鼻子很长</b>, belalai gajah panjang.|At the zoo, point to an elephant and say <b>大象的鼻子很长</b>, its nose is long.'],
    ['p', '<b>只</b> bertugas seperti <b>ekor</b> dalam bahasa Melayu: 两只鸟, dua ekor burung.|<b>只</b> goes between the number and the animal: 两只鸟, two birds.'],
    ['b', '<b>牛</b> (niú) lembu. <b>羊</b> (yáng) kambing. Tanduk 羊 ada dua di atas.|<b>牛</b> (niú) is a cow. <b>羊</b> (yáng) is a sheep or goat, with two little horns on top.'],
    ['k', 'Mengapakah 大象 bermula dengan 大?|Why does 大象 start with 大?', 'Kerana 大 bermaksud besar, dan gajah memang haiwan yang besar.|Because 大 means big, and an elephant is a big animal.'],
    ['j', '<b>鸟</b> burung dan <b>马</b> kuda nampak hampir sama. Burung ada titik kecil di dalam.|<b>鸟</b>, bird, and <b>马</b>, horse, look alike. The bird has a small dot inside.'],
  ] };
  I['makanan'] = { v: [
    ['Makan ialah <b>chi</b>, minum ialah <b>he</b>.|Eat is <b>chi</b>, drink is <b>he</b>.', '🍚 吃 ⚖ 🥤 喝'],
    ['Saya mahu minum air: <b>wo yao he shui</b>.|I want to drink water: <b>wo yao he shui</b>.', '我要 + 喝 + 水 💧'],
    ['Sedap: <b>hen haochi</b>.|Tasty: <b>hen haochi</b>.', '面包 🍞 + 很好吃 😋'],
  ], c: [
    ['h', 'Sebelum makan malam, ajak keluarga: <b>我们一起吃饭</b>.|Before dinner, call your family: <b>我们一起吃饭</b>.'],
    ['h', 'Cari <b>椰浆饭</b> (nasi lemak) atau <b>沙爹</b> (satay) pada menu kedai makan.|Look for <b>椰浆饭</b> (nasi lemak) or <b>沙爹</b> (satay) on a menu.'],
    ['p', 'Nampak <b>口</b> di sebelah kiri 吃 dan 喝? Mulut digunakan untuk makan dan minum.|See <b>口</b> on the left of 吃 and 喝? You use your mouth to eat and drink.'],
    ['b', '<b>鸡蛋</b> telur ayam. <b>鸡肉</b> daging ayam. Kedua-duanya bermula dengan 鸡.|<b>鸡蛋</b> is a chicken egg. <b>鸡肉</b> is chicken meat. Both start with 鸡.'],
    ['k', 'Mengapakah susu ditulis 牛奶?|Why is milk written 牛奶?', '牛 ialah lembu dan 奶 ialah susu, jadi maksudnya susu lembu.|牛 is cow and 奶 is milk, so it means cow’s milk.'],
    ['j', '<b>面</b> mi dan <b>面包</b> roti. Tambahan 包 menukar maksudnya.|<b>面</b> is noodles and <b>面包</b> is bread. Adding 包 changes the meaning.'],
  ] };
  I['buah'] = { v: [
    ['Buah-buahan ialah <b>shuiguo</b>.|Fruit is <b>shuiguo</b>.', '水 💧 + 果 → 水果 🍎'],
    ['Pisang <b>xiangjiao</b>, tembikai <b>xigua</b>.|Banana is <b>xiangjiao</b>, watermelon is <b>xigua</b>.', '🍌 香蕉 · 🍉 西瓜'],
    ['Tembikai manis: <b>xigua hen tian</b>.|Watermelon is sweet: <b>xigua hen tian</b>.', '西瓜 🍉 + 很甜 😋'],
  ], c: [
    ['h', 'Di gerai buah, tanya kawan <b>你喜欢榴梿吗？</b> Adakah kamu suka durian?|At a fruit stall, ask a friend <b>你喜欢榴梿吗？</b> Do you like durian?'],
    ['h', 'Buat tinjauan: berapa orang suka <b>芒果</b> dan berapa orang suka <b>木瓜</b>?|Do a survey: how many people like <b>芒果</b> and how many like <b>木瓜</b>?'],
    ['p', '<b>西瓜</b> tembikai dan <b>木瓜</b> betik berkongsi aksara <b>瓜</b>.|<b>西瓜</b>, watermelon, and <b>木瓜</b>, papaya, share the character <b>瓜</b>.'],
    ['b', 'Nanas: <b>黄梨</b> di Malaysia, <b>菠萝</b> di negara China.|Pineapple: <b>黄梨</b> in Malaysia, <b>菠萝</b> in China.'],
    ['k', 'Bagaimanakah cara menjawab “ya” dalam bahasa Mandarin?|How do you answer “yes” in Mandarin?', 'Ulang kata kerjanya. Jika ditanya 喜欢吗？, jawab 喜欢！|Repeat the verb. If asked 喜欢吗？, answer 喜欢！'],
    ['j', '<b>香</b> dalam 香蕉 bermaksud harum. Dalam <b>榴梿很香</b>, durian juga dikatakan harum.|<b>香</b> in 香蕉 means fragrant. In <b>榴梿很香</b> the durian smells good too.'],
  ] };
})();
(function () {
  const I = PELBAGAI.isi;
  I['badan'] = { v: [
    ['Tangan ialah <b>shou</b>, kaki ialah <b>jiao</b>.|Hand is <b>shou</b>, foot is <b>jiao</b>.', '✋ 手 ⚖ 🦶 脚'],
    ['Saya melihat dengan <b>yanjing</b>.|I see with my <b>yanjing</b>.', '👀 眼睛 + 看'],
    ['Saya mendengar dengan <b>erduo</b>.|I listen with my <b>erduo</b>.', '👂 耳朵 + 听 🎵'],
  ], c: [
    ['h', 'Sebelum makan, ingatkan adik: <b>请洗手</b> (qǐng xǐ shǒu), sila basuh tangan.|Before eating, remind everyone: <b>请洗手</b> (qǐng xǐ shǒu), please wash your hands.'],
    ['h', 'Main sentuh dan sebut: <b>头</b>, <b>脸</b>, <b>鼻子</b>, <b>嘴巴</b>. Cepatkan setiap pusingan!|Play touch and say: <b>头</b>, <b>脸</b>, <b>鼻子</b>, <b>嘴巴</b>. Go faster each round!'],
    ['p', 'Bayangkan <b>目</b> sebagai mata yang berdiri tegak.|Think of <b>目</b> as an eye turned on its side.'],
    ['b', '<b>头</b> (tóu) kepala. <b>头发</b> (tóufa) rambut, iaitu yang tumbuh di kepala.|<b>头</b> (tóu) is the head. <b>头发</b> (tóufa) is the hair that grows on it.'],
    ['k', 'Mengapakah aksara 口 mudah diingat?|Why is 口 easy to remember?', 'Bentuknya bermula sebagai gambar mulut yang terbuka.|It began as a picture of an open mouth.'],
    ['j', '<b>肚子痛</b> sakit perut. <b>肚子饿</b> pula bermaksud lapar.|<b>肚子痛</b> is a tummy ache. <b>肚子饿</b> means hungry.'],
  ] };
  I['sekolah'] = { v: [
    ['Sekolah ialah <b>xuexiao</b>.|School is <b>xuexiao</b>.', '🏫 学校'],
    ['Beg sekolah ialah <b>shubao</b>.|A school bag is <b>shubao</b>.', '书 📖 + 包 👜 → 书包 🎒'],
    ['Beg sekolah saya: <b>wo de shubao</b>.|My school bag: <b>wo de shubao</b>.', '我 + 的 + 书包 🎒'],
  ], c: [
    ['h', 'Perlu ke tandas? Angkat tangan dan kata <b>我可以去厕所吗？</b>|Need the toilet? Raise your hand and say <b>我可以去厕所吗？</b>'],
    ['h', 'Selepas sekolah, ajak kawan: <b>我们一起做功课</b>, mari buat kerja sekolah bersama.|After school, say to a friend: <b>我们一起做功课</b>, we do homework together.'],
    ['p', '<b>铅笔</b> pensel mengandungi <b>笔</b> pen. Belajar satu, kenal dua.|<b>铅笔</b>, pencil, has <b>笔</b>, pen, inside it. Learn one and know two.'],
    ['b', '<b>桌子</b> (zhuōzi) meja. <b>椅子</b> (yǐzi) kerusi. Kedua-duanya berakhir dengan 子.|<b>桌子</b> (zhuōzi) is a table. <b>椅子</b> (yǐzi) is a chair. Both end in 子.'],
    ['k', 'Mengapakah 学生, 学校 dan 同学 semuanya ada 学?|Why do 学生, 学校 and 同学 all have 学?', '学 bermaksud belajar. Murid, sekolah dan rakan sekelas semuanya tentang belajar.|学 means to learn. Pupils, schools and classmates are all about learning.'],
    ['j', 'Pemilik disebut <b>dahulu</b>: 我的书. Bahasa Melayu sebaliknya, buku saya.|The owner comes <b>first</b>: 我的书. This is like “my book” in English.'],
  ] };
  I['rumah'] = { v: [
    ['Buka ialah <b>kai</b>, tutup ialah <b>guan</b>.|Open is <b>kai</b>, close is <b>guan</b>.', '开 🔓 ⚖ 关 🔒'],
    ['Buka pintu <b>kaimen</b>, padam lampu <b>guandeng</b>.|Open the door is <b>kaimen</b>, lights off is <b>guandeng</b>.', '🚪 开门 · 💡 关灯'],
    ['Saya di rumah: <b>wo zai jia</b>.|I am at home: <b>wo zai jia</b>.', '我 + 在 + 家 🏠'],
  ], c: [
    ['h', 'Sebelum tidur, kata <b>请关灯</b> dan padamkan lampu. Jimat elektrik juga!|At bedtime, say <b>请关灯</b> and switch off the light. You save power too!'],
    ['h', 'Main sorok-sorok dan teka tempat: <b>在厨房里</b>? <b>在客厅里</b>?|Play hide-and-seek and guess the place: <b>在厨房里</b>? <b>在客厅里</b>?'],
    ['p', 'Nama bilik banyak berakhir dengan <b>房</b> atau <b>厅</b>: 厨房 dapur, 客厅 ruang tamu.|Look for <b>房</b> or <b>厅</b> in room names: 厨房 kitchen, 客厅 living room.'],
    ['b', '<b>门</b> (mén) pintu. <b>窗户</b> (chuānghu) tingkap.|<b>门</b> (mén) is a door. <b>窗户</b> (chuānghu) is a window.'],
    ['k', 'Mengapakah televisyen ditulis 电视?|Why is television written 电视?', '电 bermaksud elektrik dan 视 berkaitan dengan melihat.|电 means electric and 视 is about seeing.'],
    ['j', '<b>房子</b> bangunan rumah. <b>家</b> pula rumah tempat keluarga kita tinggal.|<b>房子</b> is the house building. <b>家</b> is home, where your family is.'],
  ] };
  I['masa'] = { v: [
    ['Semalam, hari ini, esok: <b>zuotian, jintian, mingtian</b>.|Yesterday, today, tomorrow: <b>zuotian, jintian, mingtian</b>.', '昨天 → 今天 → 明天'],
    ['Hari Isnin ialah minggu <b>satu</b>.|Monday is week day <b>one</b>.', '星期 + 一 → 星期一'],
    ['Sekarang pukul tiga: <b>xianzai san dian</b>.|It is three o’clock now: <b>xianzai san dian</b>.', '🕒 现在三点'],
  ], c: [
    ['h', 'Tampal nama hari pada kalendar bilik kamu, bermula dengan <b>星期一</b>.|Stick the day names on your calendar, starting with <b>星期一</b>.'],
    ['h', 'Setiap kali melihat jam, tanya <b>现在几点？</b> dan jawab sendiri.|Each time you see a clock, ask <b>现在几点？</b> and answer it yourself.'],
    ['p', 'Tahu nombor satu hingga enam? Kamu sudah tahu <b>Isnin hingga Sabtu</b>.|Know one to six? Then you know <b>Monday to Saturday</b>.'],
    ['b', '<b>早上</b> pagi. <b>晚上</b> malam. Kedua-duanya berakhir dengan 上.|<b>早上</b> is morning. <b>晚上</b> is evening. Both end in 上.'],
    ['k', 'Mengapakah masa diletakkan sebelum kata kerja dalam 我早上六点起床?|Why does the time come before the verb in 我早上六点起床?', 'Dalam bahasa Mandarin, kita sebut siapa, bila, kemudian buat apa.|In Mandarin we say who, when, and then what they do.'],
    ['j', 'Ahad ialah <b>星期日</b> atau 星期天, <b>bukan</b> 星期七.|Sunday is <b>星期日</b> or 星期天, <b>not</b> 星期七.'],
  ] };
  I['cuaca'] = { v: [
    ['Hujan ialah <b>yu</b>.|Rain is <b>yu</b>.', '🌧️ 雨'],
    ['Payung ialah <b>yusan</b>.|An umbrella is <b>yusan</b>.', '雨 🌧️ + 伞 → 雨伞 ☂️'],
    ['Panas <b>re</b>, sejuk <b>leng</b>.|Hot is <b>re</b>, cold is <b>leng</b>.', '🥵 热 ⚖ 🥶 冷'],
  ], c: [
    ['h', 'Lihat ke luar pada waktu pagi dan laporkan: <b>今天很热</b> atau <b>下雨了</b>.|Look outside in the morning and report: <b>今天很热</b> or <b>下雨了</b>.'],
    ['h', 'Dengar guruh? Masuk ke dalam rumah dahulu, kemudian sebut <b>打雷</b> (dǎ léi).|Hear thunder? Go indoors first, then say <b>打雷</b> (dǎ léi).'],
    ['p', 'Titik kecil di dalam <b>雨</b> seperti titisan hujan di tingkap.|The small dots in <b>雨</b> are like raindrops on a window.'],
    ['b', '<b>雨</b> ialah hujan. <b>下雨</b> bermaksud hujan sedang turun.|<b>雨</b> is rain. <b>下雨</b> means it is raining.'],
    ['k', 'Mengapakah 天气 dan 今天 ada aksara yang sama?|Why do 天气 and 今天 share a character?', '天 boleh bermaksud langit dan juga hari.|天 can mean sky and also day.'],
    ['j', '<b>太阳</b> matahari bermula dengan <b>太</b>, bukan 大. Cari titik kecilnya.|<b>太阳</b>, sun, starts with <b>太</b>, not 大. Look for the small dot.'],
  ] };
  I['tempat'] = { v: [
    ['Saya naik bas ke sekolah: <b>zuo bashi</b>.|I go to school by bus: <b>zuo bashi</b>.', '坐巴士 🚌 → 去学校 🏫'],
    ['Pergi ke mana? <b>Ni qu nali?</b>|Where are you going? <b>Ni qu nali?</b>', '你去哪里？ → 公园 🌳'],
    ['Kereta api <b>huoche</b>, kapal terbang <b>feiji</b>.|Train is <b>huoche</b>, aeroplane is <b>feiji</b>.', '🚆 火车 · ✈️ 飞机'],
  ], c: [
    ['h', 'Pada hujung minggu, beritahu tempat yang kamu mahu pergi: <b>我们去公园玩</b>.|At the weekend, say where you want to go: <b>我们去公园玩</b>.'],
    ['h', 'Ikut ibu bapa ke pasar? Kata <b>巴刹</b> (bāshā). Bunyinya seperti pasar!|Going to the market? Say <b>巴刹</b> (bāshā). It sounds like pasar, the Malay word!'],
    ['p', '<b>火车</b> kereta api ialah 火 (api) dan 车 (kereta). Sama seperti bahasa Melayu!|<b>火车</b>, train, is 火 (fire) and 车 (vehicle): a “fire car”.'],
    ['b', 'Basikal: <b>脚车</b> di Malaysia, <b>自行车</b> di negara China.|Bicycle: <b>脚车</b> in Malaysia, <b>自行车</b> in China.'],
    ['k', 'Mengapakah bahasa Mandarin di Malaysia ada perkataan sendiri?|Why does Mandarin in Malaysia have its own words?', 'Orang di setiap tempat meminjam dan mencipta perkataan daripada kehidupan mereka.|People in each place borrow and create words from their own lives.'],
    ['j', '<b>去</b> pergi ke sesuatu tempat. <b>在</b> sudah berada di situ.|<b>去</b> is go to a place. <b>在</b> is already be there.'],
  ] };
  I['perasaan'] = { v: [
    ['Saya gembira: <b>wo hen kaixin</b>.|I am happy: <b>wo hen kaixin</b>.', '我 + 很 + 开心 😄'],
    ['Sedih <b>nanguo</b>, marah <b>shengqi</b>.|Sad is <b>nanguo</b>, angry is <b>shengqi</b>.', '😢 难过 ⚖ 😠 生气'],
    ['Jangan takut: <b>buyao pa</b>.|Do not be afraid: <b>buyao pa</b>.', '不要 + 怕 🤗'],
  ], c: [
    ['h', 'Sebelum tidur, beritahu ibu atau bapa perasaan kamu hari ini: <b>我很开心</b> atau <b>我很累</b>.|At bedtime, tell a parent how you felt today: <b>我很开心</b> or <b>我很累</b>.'],
    ['h', 'Kawan nampak sedih? Tanya dengan lembut <b>你为什么难过？</b>|A friend looks sad? Ask gently <b>你为什么难过？</b>'],
    ['p', '<b>开心</b> ialah 开 (buka) dan 心 (hati). Gembira seperti hati yang terbuka!|<b>开心</b> is 开 (open) and 心 (heart). Happy is an open heart!'],
    ['b', '<b>饿</b> (è) lapar, mahu makan. <b>口渴</b> (kǒukě) dahaga, mahu minum.|<b>饿</b> (è) is hungry, wanting food. <b>口渴</b> (kǒukě) is thirsty, wanting a drink.'],
    ['k', 'Mengapakah kita menambah 很 dalam 我很开心?|Why do we add 很 in 我很开心?', 'Ayat itu berbunyi lebih lengkap dengan 很, walaupun kita tidak bermaksud “sangat”.|The sentence sounds complete with 很, even when we do not mean “very”.'],
    ['j', '<b>生气</b> marah dan <b>生病</b> sakit bermula dengan 生. Lihat aksara kedua.|<b>生气</b>, angry, and <b>生病</b>, ill, both start with 生. Look at the second character.'],
  ] };
  I['kedai'] = { v: [
    ['Tanya harga: <b>duoshao qian?</b>|Ask the price: <b>duoshao qian?</b>', '这个 + 多少钱？ 🏷️'],
    ['Lima ringgit: <b>wu lingji</b>.|Five ringgit: <b>wu lingji</b>.', '五 + 令吉 → 💵'],
    ['Mahal <b>gui</b>, murah <b>pianyi</b>.|Expensive is <b>gui</b>, cheap is <b>pianyi</b>.', '💸 贵 ⚖ 🪙 便宜'],
  ], c: [
    ['h', 'Main kedai: penjual kata <b>五令吉</b>, pembeli kata <b>太贵了！</b>|Play shop: the seller says <b>五令吉</b> and the buyer says <b>太贵了！</b>'],
    ['h', 'Di pasar, cuba minta harga dengan sopan: <b>可以便宜一点吗？</b>|At the market, politely ask <b>可以便宜一点吗？</b> Can it be a little cheaper?'],
    ['p', 'Tunjuk barang dan kata <b>这个</b> (zhège) jika kamu lupa namanya.|Point and say <b>这个</b> (zhège) if you forget a thing’s name.'],
    ['b', '<b>大</b> besar seperti orang membuka tangan. <b>小</b> kecil seperti tangan dirapatkan.|<b>大</b>, big, is like a person with arms wide. <b>小</b>, small, is like arms held in.'],
    ['k', 'Bagaimanakah kita mengingat perbezaan 买 dan 卖?|How can we remember 买 and 卖?', 'Penjual ada tambahan 十 di atas, dan nada menjual turun: mài.|The seller has an extra 十 on top, and selling has a falling tone: mài.'],
    ['j', '<b>不要</b> bermaksud tidak mahu. Tambah nama barang di belakangnya.|<b>不要</b> means do not want. Put the thing after it.'],
  ] };
  I['perayaan'] = { v: [
    ['Gembira ialah <b>kuaile</b>.|Happy is <b>kuaile</b>.', '🎉 快乐'],
    ['Selamat hari jadi: <b>shengri kuaile</b>.|Happy birthday: <b>shengri kuaile</b>.', '生日 🎂 + 快乐'],
    ['Tukar <b>nama perayaan</b> di hadapannya.|Change the <b>celebration</b> in front.', '新年 🧧 + 快乐 · 开斋节 🌙 + 快乐'],
  ], c: [
    ['h', 'Tulis kad untuk kawan yang menyambut Deepavali: <b>屠妖节快乐！</b>|Write a card for a friend who celebrates Deepavali: <b>屠妖节快乐！</b>'],
    ['h', 'Terima <b>红包</b>? Guna dua tangan dan ucap <b>谢谢</b>.|Getting a <b>红包</b>? Take it with both hands and say <b>谢谢</b>.'],
    ['p', 'Satu corak untuk semua: <b>nama perayaan + 快乐</b>.|One pattern for all: <b>celebration + 快乐</b>.'],
    ['b', '<b>礼物</b> (lǐwù) hadiah. <b>蛋糕</b> (dàngāo) kek.|<b>礼物</b> (lǐwù) is a present. <b>蛋糕</b> (dàngāo) is a cake.'],
    ['k', 'Mengapakah 红包 dinamakan begitu?|Why is it called 红包?', '红 bermaksud merah dan 包 bermaksud bungkusan, jadi sampul merah.|红 is red and 包 is a packet, so it is a red packet.'],
    ['j', '<b>国庆日</b> ialah Hari Kebangsaan, bukan hari jadi seseorang.|<b>国庆日</b> is National Day, not a person’s birthday.'],
  ] };
})();
