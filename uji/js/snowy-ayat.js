/* Ayat tetap Snowy di laman utama: id: [kumpulan, BM, English].
   JANGAN tukar id: rakaman suara menggunakan id sebagai nama fail. {kurungan} ialah bahagian yang berubah.
   Selepas mengubah ayat, jalankan: node tools/snowy-skrip.js (senarai untuk skrip suara). */
window.SNOWY_AYAT = {
  'salam-1': ['Salam', 'Hai, saya Snowy! Kamu mahu belajar apa hari ini?', 'Hi, I am Snowy! What do you want to learn today?'],
  'salam-2': ['Salam', 'Hai {nama}! Saya Snowy. Kamu mahu belajar apa hari ini?', 'Hi {nama}! I am Snowy. What do you want to learn today?'],
  'salam-3': ['Salam', 'Hai hai! Ekor saya sudah bergoyang. Tanya saya apa-apa tentang pelajaran kamu.', 'Hello hello! My tail is already wagging. Ask me anything about your lessons.'],
  'salam-4': ['Salam', 'Kamu datang lagi! Jom kita sambung.', 'You came back! Let us carry on.'],
  'panggil-1': ['Panggilan', 'Hai! Ketik saya jika kamu ada soalan.', 'Hi! Tap me if you have a question.'], // belon kata Snowy, sama dengan js/snowy-hidup.js
  'panggil-2': ['Panggilan', 'Saya perlukan internet untuk berbual.', 'I need the internet to chat.'],

  'subjek-pilih': ['Cari subjek', 'Pilih satu subjek. Saya tunjukkan jalannya!', 'Pick a subject. I will show you the way!'],
  'subjek-jumpa': ['Cari subjek', 'Jumpa! Ini {subjek}. Pilih satu topik atau buka subjeknya.', 'Found it! This is {subjek}. Pick a topic or open the subject.'],
  'subjek-tahun': ['Cari subjek', 'Kamu di Tahun atau Tingkatan berapa?', 'Which Year or Form are you in?'],
  'subjek-tahun-ok': ['Cari subjek', 'Baik, saya ingat. Apa yang kamu mahu cari?', 'Okay, I will remember. What do you want to find?'],
  'subjek-tiada': ['Cari subjek', 'Subjek ini belum ada untuk Tahun atau Tingkatan kamu.', 'This subject is not here for your Year or Form yet.'],
  'subjek-islam': ['Cari subjek', 'Pendidikan Islam sedang disemak oleh ustaz atau ustazah. Ia akan dibuka selepas itu.', 'Islamic Education is being checked by an ustaz or ustazah. It will open after that.'],

  'nota-jumpa': ['Terangkan', 'Ini yang saya jumpa dalam nota.', 'Here is what I found in the notes.'],
  'nota-hampir': ['Terangkan', 'Saya kurang pasti, tetapi ini yang paling hampir dalam nota.', 'I am not quite sure, but this is the closest thing in the notes.'],
  'nota-topik': ['Terangkan', 'Topik ini boleh membantu. Buka untuk baca notanya.', 'This topic can help. Open it to read the notes.'],
  'nota-tiada': ['Terangkan', 'Hmm, saya tidak jumpa jawapannya dalam nota. Cuba satu atau dua perkataan sahaja, contohnya “fotosintesis”.', 'Hmm, I could not find that in the notes. Try just one or two words, such as “photosynthesis”.'],
  'nota-tanya-cikgu': ['Terangkan', 'Yang ini saya pun tidak tahu. Jom tanya cikgu atau ibu bapa kamu.', 'I do not know this one either. Let us ask your teacher or your parents.'],
  'nota-gagal': ['Terangkan', 'Saya tidak dapat membuka nota sekarang. Semak internet kamu, kemudian cuba lagi.', 'I cannot open the notes right now. Check your internet, then try again.'],

  'soalan-1': ['Latihan', 'Jom cuba yang ini!', 'Let us try this one!'],
  'soalan-2': ['Latihan', 'Satu lagi! Baca perlahan-lahan dahulu.', 'One more! Read it slowly first.'],
  'soalan-betul-1': ['Latihan', 'Betul! Hebatnya kamu!', 'Correct! You are brilliant!'],
  'soalan-betul-2': ['Latihan', 'Ya, tepat sekali! Saya melompat gembira!', 'Yes, exactly right! I am jumping for joy!'],
  'soalan-betul-3': ['Latihan', 'Betul! Cuba lagi tadi memang berbaloi.', 'Correct! Trying again really paid off.'],
  'soalan-cuba': ['Latihan', 'Hampir! Yang itu bukan jawapannya. Baca soalan sekali lagi dan cuba yang lain.', 'Close! That is not the answer. Read the question again and try another one.'],
  'soalan-terang': ['Latihan', 'Tidak mengapa, kita belajar daripada kesilapan. Begini caranya.', 'Never mind, we learn from mistakes. Here is how it works.'],
  'soalan-petunjuk': ['Latihan', 'Saya buang satu jawapan yang salah. Sekarang fikirkan yang tinggal.', 'I took away one wrong answer. Now think about the ones left.'],
  'soalan-tiada': ['Latihan', 'Saya belum ada soalan untuk topik itu. Cuba subjek lain.', 'I have no questions for that topic yet. Try another subject.'],

  'kira-tambah': ['Kira', 'Petunjuk: susun nombor mengikut nilai tempat, kemudian tambah dari sa. Jangan lupa mengumpul semula.', 'Hint: line the numbers up by place value, then add from the ones. Do not forget to carry.'],
  'kira-tolak': ['Kira', 'Petunjuk: tolak dari sa dahulu. Jika nombor atas lebih kecil, pinjam daripada sebelah kiri.', 'Hint: subtract the ones first. If the top digit is smaller, borrow from the left.'],
  'kira-darab': ['Kira', 'Petunjuk: pecahkan nombor yang besar kepada bahagian yang mudah, darab setiap satu, kemudian tambah.', 'Hint: break the bigger number into easy parts, multiply each one, then add.'],
  'kira-bahagi': ['Kira', 'Petunjuk: fikirkan sifir. Nombor apakah yang didarab dengan pembahagi untuk mendapat nombor itu?', 'Hint: think of the times tables. What number times the divisor gives that number?'],
  'kira-pecahan': ['Kira', 'Petunjuk: untuk tambah atau tolak pecahan, samakan penyebut dahulu.', 'Hint: to add or subtract fractions, make the denominators the same first.'],
  'kira-peratus': ['Kira', 'Petunjuk: peratus bermaksud daripada seratus. Cari sepuluh peratus dahulu, kemudian kembangkan.', 'Hint: percent means out of one hundred. Find ten percent first, then build from there.'],
  'kira-campur': ['Kira', 'Petunjuk: buat darab dan bahagi dahulu, kemudian tambah dan tolak dari kiri ke kanan.', 'Hint: multiply and divide first, then add and subtract from left to right.'],
  'kira-cuba': ['Kira', 'Cuba kira dahulu, kemudian taip jawapan kamu.', 'Work it out first, then type your answer.'],
  'kira-betul': ['Kira', 'Betul! Kamu memang pandai mengira.', 'Correct! You are great with numbers.'],
  'kira-salah': ['Kira', 'Belum tepat. Semak sekali lagi, kamu sudah hampir.', 'Not quite. Check it once more, you are nearly there.'],
  'kira-jawapan': ['Kira', 'Ini jawapannya. Bandingkan dengan cara kamu.', 'Here is the answer. Compare it with how you did it.'],
  'kira-sifar': ['Kira', 'Kita tidak boleh membahagi dengan sifar. Cuba nombor lain.', 'We cannot divide by zero. Try another number.'],

  'laman-log-masuk': ['Bantuan laman', 'Tekan Log masuk, kemudian isi e-mel dan kata laluan kamu. Akaun MateMagik juga boleh digunakan di sini. Tiada akaun? Cuba sebagai tetamu.', 'Press Log in, then type your email and password. A MateMagik account works here too. No account? Try it as a guest.'],
  'laman-kata-laluan': ['Bantuan laman', 'Di halaman Log masuk, isi e-mel kamu dan tekan Lupa kata laluan. Minta ibu bapa membantu membuka e-mel itu.', 'On the Log in page, type your email and press Forgot password. Ask a parent to help you open the email.'],
  'laman-kod': ['Bantuan laman', 'Buka halaman Belajar, kemudian taip kod enam huruf daripada cikgu atau ibu bapa kamu.', 'Open the Learn page, then type the six letter code from your teacher or parent.'],
  'laman-tugasan': ['Bantuan laman', 'Tugasan daripada cikgu ada di halaman Belajar. Siapkan satu demi satu, kamu pasti boleh!', 'Homework from your teacher is on the Learn page. Do it one step at a time, you can do it!'],
  'laman-kemajuan': ['Bantuan laman', 'Bar pada setiap kad subjek menunjukkan kemajuan kamu. Ringkasan minggu ini ada di halaman Belajar.', 'The bar on each subject card shows your progress. This week’s summary is on the Learn page.'],
  'laman-mula': ['Bantuan laman', 'Mula dengan satu topik kecil hari ini. Sepuluh minit pun sudah bagus!', 'Start with one small topic today. Even ten minutes is great!'],
  'laman-pelekat': ['Bantuan laman', 'Belajar setiap hari dan capai lapan puluh peratus dalam latihan untuk mendapat pelekat. Kemudian lihat album kamu!', 'Learn every day and reach eighty percent in practice to get stickers. Then look at your album!'],
  'laman-main': ['Bantuan laman', 'Jom main! Semua permainan ada di halaman Permainan.', 'Let us play! All the games are on the Games page.'],
  'laman-bahasa': ['Bantuan laman', 'Tekan BM atau EN di bahagian atas untuk menukar bahasa.', 'Press BM or EN at the top to change the language.'],

  'bual-siapa': ['Berbual', 'Saya Snowy, kucing Bengal salji. Saya suka melompat, bermain dan belajar bersama kamu.', 'I am Snowy, a snow Bengal cat. I love jumping, playing and learning with you.'],
  'bual-ai': ['Berbual', 'Saya bukan manusia dan bukan AI. Saya mencari jawapan dalam nota BelajarMagik. Perbualan kita tidak disimpan.', 'I am not a person and I am not an AI. I look for answers in the BelajarMagik notes. Our chat is not saved.'],
  'bual-boleh': ['Berbual', 'Saya boleh mencari topik, menerangkan daripada nota, memberi soalan latihan dan membantu kamu mengira.', 'I can find topics, explain things from the notes, give you practice questions and help you with sums.'],
  'bual-khabar': ['Berbual', 'Saya sihat dan penuh tenaga! Kamu pula, sudah sedia untuk belajar?', 'I am well and full of energy! How about you, ready to learn?'],
  'bual-terima-kasih': ['Berbual', 'Sama-sama! Saya suka membantu kamu.', 'You are welcome! I love helping you.'],
  'bual-puji': ['Berbual', 'Aww, terima kasih! Pipi saya sudah merah.', 'Aww, thank you! You made me blush.'],
  'bual-jenaka-1': ['Berbual', 'Kenapa kucing suka duduk dekat komputer? Sebab mahu menangkap tetikus!', 'Why does the cat sit by the computer? To catch the mouse!'],
  'bual-jenaka-2': ['Berbual', 'Kenapa buku Matematik nampak sedih? Sebab ia ada banyak masalah!', 'Why did the maths book look sad? Because it had too many problems!'],
  'bual-penat': ['Berbual', 'Rehat sekejap, minum air dan regangkan badan. Kemudian kita cuba satu soalan mudah.', 'Take a short break, drink some water and stretch. Then we will try one easy question.'],
  'bual-susah': ['Berbual', 'Tidak mengapa jika terasa susah. Kita buat perlahan-lahan. Beritahu saya topiknya.', 'It is okay if it feels hard. We will take it slowly. Tell me the topic.'],
  'bual-ujian': ['Berbual', 'Untuk ujian, ulang kaji sedikit setiap hari, buat latihan dan tidur awal. Jom cuba satu soalan!', 'For a test, revise a little every day, practise and sleep early. Let us try one question!'],
  'bual-sopan': ['Berbual', 'Jom kita guna perkataan yang baik. Saya tetap mahu membantu kamu.', 'Let us use kind words. I still want to help you.'],

  'jaga-1': ['Keselamatan', 'Terima kasih kerana memberitahu saya. Ini penting, dan ini bukan salah kamu. Tolong beritahu orang dewasa yang kamu percaya sekarang, seperti ibu bapa, cikgu atau kaunselor.', 'Thank you for telling me. This matters, and it is not your fault. Please tell a grown-up you trust now, such as a parent, a teacher or a counsellor.'],
  'jaga-2': ['Keselamatan', 'Kamu juga boleh telefon Talian Kasih di 15999 pada bila-bila masa. Jika kamu dalam bahaya sekarang, telefon 999.', 'You can also call Talian Kasih on 15999 at any time. If you are in danger right now, call 999.'],

  'selamat-1': ['Selamat tinggal', 'Jumpa lagi! Saya tunggu kamu di sini.', 'See you again! I will be waiting right here.'],
  'selamat-2': ['Selamat tinggal', 'Bagus kerja kamu hari ini. Selamat berehat!', 'Great work today. Have a good rest!'],
};

