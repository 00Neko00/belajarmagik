/* Perbualan untuk dilakonkan. Baris: [penutur, Tamil, Melayu, English].
   Ditulis dengan perkataan kursus ini dan belum disemak oleh penutur Tamil: lihat TALKS_CHECKED. */
(function () {
  const NEW = [
    { id: 'pensel', icon: '✏️', ms: 'Mana pensel saya?', en: 'Where is my pencil?', who: { A: ['Murid', 'Pupil'], B: ['Cikgu', 'Teacher'] }, lines: [
      ['A', 'காலை வணக்கம்!', 'Selamat pagi!', 'Good morning!'], ['B', 'காலை வணக்கம்! எப்படி இருக்கிறீர்கள்?', 'Selamat pagi! Apa khabar?', 'Good morning! How are you?'],
      ['A', 'நான் நலம், நன்றி.', 'Saya sihat, terima kasih.', 'I am fine, thank you.'], ['A', 'என் பென்சில் எங்கே?', 'Di manakah pensel saya?', 'Where is my pencil?'],
      ['B', 'உங்கள் பென்சில் இங்கே இருக்கிறது.', 'Pensel anda ada di sini.', 'Your pencil is here.'], ['A', 'மிக்க நன்றி!', 'Terima kasih banyak!', 'Thank you very much!']] },
    { id: 'lapar', icon: '🍚', ms: 'Saya lapar', en: 'I am hungry', who: { A: ['Ibu', 'Mother'], B: ['Anak', 'Child'] }, lines: [
      ['A', 'உனக்குப் பசிக்கிறதா?', 'Kamu lapar?', 'Are you hungry?'], ['B', 'ஆம், எனக்குப் பசிக்கிறது.', 'Ya, saya lapar.', 'Yes, I am hungry.'],
      ['A', 'உனக்குச் சோறு வேண்டுமா?', 'Kamu mahu nasi?', 'Do you want rice?'], ['B', 'ஆம், எனக்குச் சோறு வேண்டும்.', 'Ya, saya mahu nasi.', 'Yes, I want rice.'],
      ['A', 'பால் வேண்டுமா?', 'Mahu susu?', 'Do you want milk?'], ['B', 'வேண்டாம், நன்றி.', 'Tak mahu, terima kasih.', 'No, thank you.']] },
    { id: 'main', icon: '⚽', ms: 'Jom main!', en: 'Let’s play!', who: { A: ['Kawan 1', 'Friend 1'], B: ['Kawan 2', 'Friend 2'] }, lines: [
      ['A', 'வா, விளையாடலாம்!', 'Mari, jom main!', 'Come, let’s play!'], ['B', 'சரி! பந்து எங்கே?', 'Baiklah! Mana bola?', 'Okay! Where is the ball?'],
      ['A', 'பந்து அங்கே இருக்கிறது.', 'Bola ada di sana.', 'The ball is over there.'], ['B', 'மழை பெய்கிறது!', 'Hujan sedang turun!', 'It is raining!'],
      ['A', 'சரி, வீட்டுக்குப் போகலாம்.', 'Baiklah, jom balik ke rumah.', 'Okay, let’s go home.'], ['B', 'நாளை சந்திப்போம்!', 'Jumpa esok!', 'See you tomorrow!']] },
    { id: 'kucing', icon: '🐱', ms: 'Suka kucing?', en: 'Do you like cats?', who: { A: ['Kawan 1', 'Friend 1'], B: ['Kawan 2', 'Friend 2'] }, lines: [
      ['A', 'இது என்ன?', 'Ini apa?', 'What is this?'], ['B', 'இது ஒரு பூனை.', 'Ini seekor kucing.', 'This is a cat.'],
      ['A', 'உங்களுக்குப் பூனை பிடிக்குமா?', 'Anda suka kucing?', 'Do you like cats?'], ['B', 'ஆம், எனக்குப் பூனை பிடிக்கும்.', 'Ya, saya suka kucing.', 'Yes, I like cats.'],
      ['A', 'உங்களுக்குப் பாம்பு பிடிக்குமா?', 'Anda suka ular?', 'Do you like snakes?'], ['B', 'இல்லை, எனக்குப் பாம்பு பிடிக்காது.', 'Tidak, saya tidak suka ular.', 'No, I do not like snakes.']] },
    { id: 'harijadi', icon: '🎂', ms: 'Selamat hari jadi', en: 'Happy birthday', who: { A: ['Kawan', 'Friend'], B: ['Yang diraikan', 'Birthday child'] }, lines: [
      ['A', 'பிறந்தநாள் வாழ்த்துகள்!', 'Selamat hari jadi!', 'Happy birthday!'], ['B', 'மிக்க நன்றி!', 'Terima kasih banyak!', 'Thank you very much!'],
      ['A', 'உங்கள் வயது என்ன?', 'Berapakah umur anda?', 'How old are you?'], ['B', 'எனக்கு எட்டு வயது.', 'Umur saya lapan tahun.', 'I am eight years old.'],
      ['A', 'இது உங்களுக்கு.', 'Ini untuk anda.', 'This is for you.'], ['B', 'அழகான புத்தகம்! நன்றி!', 'Buku yang cantik! Terima kasih!', 'A beautiful book! Thank you!']] },
    { id: 'tolong', icon: '🚻', ms: 'Minta tolong', en: 'Asking for help', who: { A: ['Kamu', 'You'], B: ['Pak cik', 'Uncle'] }, lines: [
      ['A', 'மன்னிக்கவும், கழிப்பறை எங்கே?', 'Maaf, di manakah tandas?', 'Excuse me, where is the toilet?'], ['B', 'அங்கே இருக்கிறது.', 'Ada di sana.', 'It is over there.'],
      ['A', 'எனக்குப் புரியவில்லை.', 'Saya tidak faham.', 'I do not understand.'], ['B', 'வா, நான் காட்டுகிறேன்.', 'Mari, saya tunjukkan.', 'Come, I will show you.'],
      ['A', 'மிக்க நன்றி!', 'Terima kasih banyak!', 'Thank you very much!'], ['B', 'பரவாயில்லை.', 'Tidak mengapa.', 'No problem.']] },
  ];
  const old = COURSE.unit('bual').dialogs;
  const from = (d, id, icon, who) => ({ id, icon, ms: d.ms, en: d.en, who, lines: d.lines });
  window.TALKS = [
    from(old[0], 'kawan', '👋', { A: ['Meena', 'Meena'], B: ['Ali', 'Ali'] }),
    from(old[1], 'kedai', '🍌', { A: ['Penjual', 'Seller'], B: ['Pembeli', 'Buyer'] }),
    ...NEW.map((d) => ({ ...d, lines: d.lines.map(([who, ta, ms, en]) => ({ who, ta, ro: COURSE.ro(ta), ms, en })) })),
  ];
  window.TALKS_CHECKED = false; // tukar kepada true selepas penutur Tamil menyemaknya
})();
