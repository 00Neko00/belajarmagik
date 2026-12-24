/* Everyday conversations to act out. roles: [BM, EN] for A and B. d: [speaker, sentence, BM, EN], words from words.js */
window.TALKS = [
  { id: 'kenalan', icon: '🧒', ms: 'Kawan baharu', en: 'A new friend', a: ['Xiaoming', 'Xiaoming'], b: ['Meiling', 'Meiling'], d: [
    ['A', '你好！ 你 叫 什么 名字？', 'Helo! Siapa nama awak?', 'Hello! What is your name?'],
    ['B', '我 叫 美玲。 你 呢？', 'Nama saya Meiling. Awak pula?', 'My name is Meiling. And you?'],
    ['A', '我 叫 小明。 你 几 岁？', 'Nama saya Xiaoming. Berapa umur awak?', 'My name is Xiaoming. How old are you?'],
    ['B', '我 八 岁。', 'Saya lapan tahun.', 'I am eight years old.'],
    ['A', '我 也 八 岁！', 'Saya pun lapan tahun!', 'I am eight too!'],
    ['B', '我们 一起 玩 吧！', 'Jom kita main bersama-sama!', "Let's play together!"]] },
  { id: 'kantin', icon: '🍜', ms: 'Di kantin', en: 'At the canteen', a: ['Penjual', 'Seller'], b: ['Murid', 'Pupil'], d: [
    ['A', '你好！ 你 要 吃 什么？', 'Helo! Awak mahu makan apa?', 'Hello! What do you want to eat?'],
    ['B', '我 要 吃 面。', 'Saya mahu makan mi.', 'I want to eat noodles.'],
    ['A', '你 要 喝 什么？', 'Awak mahu minum apa?', 'What do you want to drink?'],
    ['B', '我 要 喝 水。 多少 钱？', 'Saya mahu minum air. Berapa harganya?', 'I want to drink water. How much is it?'],
    ['A', '五 令吉。', 'Lima ringgit.', 'Five ringgit.'],
    ['B', '给 你 钱。 谢谢！', 'Ini duitnya. Terima kasih!', 'Here is the money. Thank you!'],
    ['A', '不客气！', 'Sama-sama!', "You're welcome!"]] },
  { id: 'main', icon: '⚽', ms: 'Jom main bola', en: "Let's play ball", a: ['Kawan 1', 'Friend 1'], b: ['Kawan 2', 'Friend 2'], d: [
    ['A', '你 要 玩 什么？', 'Awak mahu main apa?', 'What do you want to play?'],
    ['B', '我 要 玩 球。', 'Saya mahu main bola.', 'I want to play ball.'],
    ['A', '好！ 我们 去 公园 吧！', 'Baik! Jom kita pergi ke taman!', "OK! Let's go to the park!"],
    ['B', '下雨 了！', 'Hujan sudah turun!', "It's raining!"],
    ['A', '没关系， 在 我 家 玩 吧！', 'Tidak mengapa, main di rumah sayalah!', "Never mind, let's play at my house!"],
    ['B', '好， 谢谢 你！', 'Baik, terima kasih!', 'OK, thank you!']] },
  { id: 'tolong', icon: '🙋', ms: 'Minta tolong cikgu', en: 'Asking the teacher for help', a: ['Murid', 'Pupil'], b: ['Cikgu', 'Teacher'], d: [
    ['A', '老师， 我 不 会 做。', 'Cikgu, saya tidak pandai buat.', "Teacher, I don't know how to do it."],
    ['B', '没关系， 我 帮 你。', 'Tidak mengapa, saya tolong awak.', "It's all right, I'll help you."],
    ['A', '这个 怎么 说？', 'Yang ini bagaimana menyebutnya?', 'How do you say this?'],
    ['B', '这 是 苹果。', 'Ini epal.', 'This is an apple.'],
    ['A', '谢谢 老师！', 'Terima kasih, cikgu!', 'Thank you, teacher!'],
    ['B', '不客气！', 'Sama-sama!', "You're welcome!"]] },
  { id: 'klinik', icon: '🧑‍⚕️', ms: 'Di klinik', en: 'At the clinic', a: ['Doktor', 'Doctor'], b: ['Pesakit', 'Patient'], d: [
    ['A', '你好！ 你 怎么了？', 'Helo! Kenapa dengan awak?', "Hello! What's wrong?"],
    ['B', '医生， 我 肚子 痛。', 'Doktor, perut saya sakit.', 'Doctor, my tummy hurts.'],
    ['A', '你 吃 了 什么？', 'Awak makan apa tadi?', 'What did you eat?'],
    ['B', '我 吃 了 很 多 芒果。', 'Saya makan banyak mangga.', 'I ate a lot of mangoes.'],
    ['A', '不要 吃 太 多。 喝 水 吧。', 'Jangan makan terlalu banyak. Minumlah air.', "Don't eat too much. Drink some water."],
    ['B', '好， 谢谢 医生！', 'Baik, terima kasih doktor!', 'OK, thank you, doctor!']] },
  { id: 'telefon', icon: '📞', ms: 'Bercakap di telefon', en: 'On the phone', a: ['Ibu Xiaoming', "Xiaoming's mum"], b: ['Meiling', 'Meiling'], d: [
    ['A', '喂？ 你好！', 'Helo?', 'Hello?'],
    ['B', '你好！ 小明 在 吗？', 'Helo! Xiaoming ada?', 'Hello! Is Xiaoming there?'],
    ['A', '他 不 在。 你 是 谁？', 'Dia tidak ada. Awak siapa?', 'He is not here. Who are you?'],
    ['B', '我 是 美玲。 我 是 他 的 同学。', 'Saya Meiling, rakan sekelasnya.', 'I am Meiling, his classmate.'],
    ['A', '他 晚上 在 家。', 'Dia ada di rumah malam nanti.', 'He will be home this evening.'],
    ['B', '好， 谢谢！ 再见！', 'Baik, terima kasih! Jumpa lagi!', 'OK, thank you! Goodbye!']] },
];
