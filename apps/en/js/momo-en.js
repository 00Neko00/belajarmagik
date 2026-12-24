/* Snowy lessons for EnglishMagik. Short sentences, one idea on each card. The content follows the notes of each topic (js/curriculum.js). */
(function () {
  const { besar: big, kata: w, padan: pair, beza: fix, hai } = window.MOMO, P = {};
  const s = (say, pic) => ({ say, pic }), go = (q, c, a, say = 'Your turn! 💪') => ({ say, try: { q, c, a } });
  const hi = (t) => s(t, hai()), tap = (t, l) => s(t, w(l));

  // ---------- Year 1 ----------
  P['1-bunyi'] = [hi('Hi! I am <b>Snowy</b>. Let’s learn letters and sounds!'),
    tap('These are the <b>vowels</b>. Tap each one and say it with me.', ['|a', '|e', '|i', '|o', '|u']),
    tap('Listen for the vowel in the middle of each word.', ['🐱|cat', '🐔|hen', '📌|pin', '🐶|dog', '☀️|sun']),
    s('Join the sounds to read a word.', big('c + a + t ➜ <b>cat</b> 🐱')),
    tap('<b>Rhyming words</b> end with the same sound.', ['🐱|cat', '👒|hat', '🐶|dog', '🐸|frog']),
    go('Which word rhymes with <b>box</b>? 📦', ['fox 🦊', 'bag 🎒', 'sun ☀️'], 0)];
  P['1-kawan'] = [hi('Hi! My name is <b>Snowy</b>. What is your name?'),
    s('This is how we meet a new friend.', pair([['Adam', 'Hello! What is your name?'], ['Hana', 'My name is Hana.'], ['Adam', 'Nice to meet you!']])),
    s('Say <b>I am</b>, <b>she is</b> and <b>they are</b>.', pair([['I', 'I <b>am</b> seven.'], ['she', 'She <b>is</b> my friend.'], ['they', 'They <b>are</b> in the classroom.']])),
    tap('This is a family. Tap and listen!', ['👨|father', '👩|mother', '👴|grandfather', '👵|grandmother', '👶|baby']),
    s('Be careful!', fix('I <b>is</b> happy.', 'I <b>am</b> happy. 😊')),
    go('They ___ my friends.', ['am', 'is', 'are'], 2)];
  P['1-warna'] = [tap('Hi! Let’s say the <b>colours</b>!', ['🔴|red', '🔵|blue', '🟢|green', '🟡|yellow', '🟣|purple']),
    tap('More colours! What colour is your bag?', ['🟠|orange', '🟤|brown', '⚫|black', '⚪|white']),
    tap('Now count with Snowy.', ['1️⃣|one', '2️⃣|two', '3️⃣|three', '4️⃣|four', '5️⃣|five']),
    tap('Keep counting!', ['6️⃣|six', '7️⃣|seven', '8️⃣|eight', '9️⃣|nine', '🔟|ten']),
    s('The colour comes <b>before</b> the thing.', fix('a ball <b>red</b>', 'a <b>red</b> ball 🔴')),
    go('Which one is right?', ['a bag blue', 'a blue bag', 'bag a blue'], 1)];
  P['1-sekolah'] = [tap('Hi! What is in your school bag?', ['📕|book', '✏️|pencil', '📏|ruler', '✂️|scissors']),
    tap('Look around the classroom.', ['👩‍🏫|teacher', '🪑|chair', '🎒|bag']),
    s('Use <b>an</b> before the sounds a, e, i, o, u. Use <b>a</b> for the others.', pair([['an', '<b>an</b> eraser'], ['a', '<b>a</b> pencil ✏️']])),
    tap('Your teacher says these words. Do them with me!', ['📖|Open your book.', '🪑|Sit down, please.', '🙋|Raise your hand.']),
    go('It is ___ apple. 🍎', ['a', 'an', 'two'], 1)];
  P['1-mainan'] = [tap('Hi! Let’s play! Tap a toy.', ['⚽|ball', '🪁|kite', '🧸|teddy bear', '🤖|robot', '🥁|drum']),
    s('Say <b>I have</b>. But say she <b>has</b> and he <b>has</b>.', pair([['I', 'I <b>have</b> a kite.'], ['she', 'She <b>has</b> a drum.']])),
    s('Whose toy is it? Use <b>my</b>, <b>your</b>, <b>his</b> or <b>her</b>.', pair([['I', 'It is <b>my</b> kite.'], ['he', 'It is <b>his</b> car.'], ['she', 'It is <b>her</b> drum.']])),
    s('Listen to the difference.', fix('She <b>have</b> a ball.', 'She <b>has</b> a ball. ⚽')),
    go('Ali has a robot. It is ___ robot. 🤖', ['his', 'my', 'have'], 0)];
  P['1-haiwan'] = [tap('Hi! Snowy loves <b>animals</b>! Tap and listen.', ['🐱|cat', '🐶|dog', '🐰|rabbit', '🐟|fish', '🐦|bird']),
    tap('Big and small, fast and slow!', ['🐘|elephant', '🐢|turtle', '🐸|frog', '🦆|duck']),
    tap('Where is the cat?', ['📦|in the box', '⬆️|on the table', '⬇️|under the chair']),
    s('For more than one, add <b>s</b>.', pair([['one', '🐶 one dog'], ['two', '🐶🐶 two dog<b>s</b>']])),
    go('I can see three ___. 🐦🐦🐦', ['bird', 'birds', 'a bird'], 1)];
  P['1-makan'] = [tap('Hi! Snowy is hungry. What is for <b>lunch</b>?', ['🍚|rice', '🥚|egg', '🍎|apple', '🥛|milk', '🥕|carrot']),
    s('Say I <b>like</b>. But say he <b>likes</b> and she <b>likes</b>.', pair([['I', 'I <b>like</b> cake. 🎂'], ['he', 'He <b>likes</b> cake.']])),
    s('No, thank you! Say <b>don’t like</b> or <b>doesn’t like</b>.', pair([['I', 'I <b>don’t like</b> carrots.'], ['she', 'She <b>doesn’t like</b> carrots.']])),
    s('We can count eggs. We cannot count rice. Say <b>some</b> rice.', fix('<b>a</b> rice', '<b>some</b> rice 🍚')),
    go('Siti ___ ice cream. 🍦', ['like', 'likes', 'liking'], 1)];
  P['1-tanya'] = [hi('Hi! Snowy asks a lot of <b>questions</b>. Meow?'),
    s('<b>What</b> asks about a thing. <b>Who</b> asks about a person.', pair([['What', 'What is this? 🎒'], ['Who', 'Who is he? 👦']])),
    s('<b>Where</b> asks about a place. <b>When</b> asks about a time.', pair([['Where', 'Where is my bag?'], ['When', 'When is the party? 🎂']])),
    s('<b>Why</b> asks for a reason. <b>How many</b> asks for a number.', pair([['Why', 'Why are you sad?'], ['How many', 'How many cats? 🐱🐱']])),
    s('A question starts with a capital letter and ends with a <b>question mark</b>.', fix('where is my book', '<b>W</b>here is my book<b>?</b>')),
    go('___ is she? She is my sister. 👧', ['Where', 'When', 'Who'], 2)];
  P['1-baca'] = [hi('Hi! Let’s read a story together. It is about my friend <b>Lily</b>.'),
    s('Listen, then read it again with me.', big('🐱 This is my cat. Her name is Lily. She is white. She likes fish and milk.')),
    s('Look for the answer in the story.', big('❓ ➜ 📖 ➜ 🔎')),
    s('Don’t know a word? Look at the picture and the words next to it.', big('👀 🖼️')),
    go('What colour is Lily?', ['black', 'white', 'brown'], 1)];
  P['1-kbat'] = [hi('Hi! Put on your <b>thinking cap</b>! 🎩'),
    s('Read the question <b>two times</b>. Then look for clues.', big('📖📖 ➜ 🔎')),
    tap('Which one is different? Three are animals. One is not!', ['🐱|cat', '🐶|dog', '🐰|rabbit', '🚌|bus']),
    s('Always ask: <b>why</b>? Say <b>because</b>.', big('A bus is different <b>because</b> it is not an animal.')),
    go('Which word is different?', ['red', 'blue', 'chair', 'green'], 2)];

  // ---------- Year 2 ----------
  P['2-masa'] = [tap('Hi! Let’s say the <b>days of the week</b>.', ['|Monday', '|Tuesday', '|Wednesday', '|Thursday']),
    tap('Hooray, the weekend is coming!', ['|Friday', '🎉|Saturday', '☀️|Sunday']),
    tap('What do you do in your free time?', ['⚽|football', '🏊|swimming', '🎨|painting', '🎤|singing']),
    s('Ask with <b>do</b> or <b>does</b>.', pair([['you', '<b>Do</b> you play football? Yes, I do.'], ['she', '<b>Does</b> she sing? Yes, she does.']])),
    s('Say <b>on</b> with a day. Say <b>at</b> with a clock time.', pair([['on', '<b>on</b> Monday'], ['at', '<b>at</b> 7 o’clock ⏰']])),
    go('We go swimming ___ Sunday. 🏊', ['at', 'on', 'in'], 1)];
  P['2-rumah'] = [hi('Hi! Welcome to Snowy’s <b>house</b>!'),
    tap('These are the rooms.', ['🍳|kitchen', '🛏️|bedroom', '🚿|bathroom', '🛋️|living room']),
    tap('What can you see in the house?', ['🚪|door', '🪟|window', '🛋️|sofa', '🕐|clock']),
    s('One thing: <b>there is</b>. More than one: <b>there are</b>.', pair([['one', '<b>There is</b> a sofa.'], ['two', '<b>There are</b> two beds.']])),
    s('Be careful!', fix('There <b>is</b> two beds.', 'There <b>are</b> two beds. 🛏️🛏️')),
    go('There ___ three windows in the kitchen.', ['is', 'am', 'are'], 2)];
  P['2-pakaian'] = [tap('Hi! Let’s get dressed!', ['👔|shirt', '👖|trousers', '👗|dress', '🧦|socks', '👟|shoes']),
    s('Near me: <b>this</b> and <b>these</b>. Far away: <b>that</b> and <b>those</b>.', pair([['one', '<b>this</b> cap 👇, <b>that</b> cap 👉'], ['many', '<b>these</b> shoes 👇, <b>those</b> shoes 👉']])),
    s('What are you wearing now?', pair([['I', 'I <b>am wearing</b> a red cap. 🧢'], ['she', 'She <b>is wearing</b> blue shoes.']])),
    s('Do not forget <b>is</b>!', fix('He wearing a shirt.', 'He <b>is</b> wearing a shirt. 👔')),
    go('___ shoes are new. They are near me. 👟👇', ['This', 'These', 'That'], 1)];
  P['2-robot'] = [tap('Hi! Touch your head. Touch your nose!', ['👁️|eye', '👂|ear', '👃|nose', '👄|mouth', '✋|hand']),
    tap('Now move your body!', ['🦵|leg', '🦶|foot', '🦷|tooth']),
    s('<b>Can</b> never changes. I can. She can. The robot can!', pair([['I', 'I <b>can</b> swim. 🏊'], ['robot', 'The robot <b>can</b> walk, but it <b>can’t</b> swim. 🤖']])),
    s('I <b>have got</b> two eyes. She <b>has got</b> long hair.', fix('He can swim<b>s</b>.', 'He can <b>swim</b>.')),
    go('The robot ___ four long arms. 🤖', ['have got', 'has got', 'got have'], 1)];
  P['2-pantai'] = [tap('Hi! Let’s go to the <b>beach</b>!', ['🌊|sea', '🐚|shell', '⛵|boat', '🦀|crab', '🏝️|island']),
    s('Where is it? Listen to these words.', pair([['behind', 'at the back of'], ['in front of', 'at the front of'], ['next to', 'beside'], ['between', 'in the middle of two']])),
    s('Do you have a good idea? Say <b>let’s</b>!', pair([['Kumar', '<b>Let’s</b> make a sandcastle! 🏖️'], ['Mei', 'Good idea!']])),
    s('After <b>let’s</b>, use the simple verb.', fix('Let’s go<b>ing</b>!', 'Let’s <b>go</b>! 🏃')),
    go('The crab is ___ two shells. 🐚🦀🐚', ['behind', 'between', 'in front'], 1)];
  P['2-ejaan'] = [hi('Hi! Sometimes <b>two letters</b> make <b>one sound</b>.'),
    tap('Listen to <b>sh</b> and <b>ch</b>.', ['🚢|ship', '🐑|sheep', '🪑|chair', '🍒|cherry']),
    tap('Listen to <b>ee</b> and <b>oo</b>.', ['🌳|tree', '🐝|bee', '🌙|moon', '🥄|spoon']),
    tap('Listen to <b>ai</b> and <b>oa</b>.', ['🌧️|rain', '🐌|snail', '⛵|boat', '🐐|goat']),
    s('More than one? Look at the spelling.', pair([['cat', 'cat<b>s</b>'], ['box', 'box<b>es</b>'], ['baby', 'bab<b>ies</b>'], ['child', '<b>children</b>']])),
    go('One tooth, two ___. 🦷🦷', ['tooths', 'teeth', 'toothes'], 1)];
  P['2-ayat'] = [hi('Hi! Let’s build <b>sentences</b>. It is like building with blocks! 🧱'),
    s('Who, does, what, where or when.', pair([['Who', 'My sister'], ['Does', 'reads'], ['What', 'books 📖'], ['Where', 'in her bedroom']])),
    s('With he, she and it, add <b>s</b> to the verb.', pair([['I', 'I <b>play</b> football.'], ['she', 'She <b>plays</b> football. ⚽']])),
    s('After <b>doesn’t</b>, there is no s.', fix('He doesn’t like<b>s</b> tea.', 'He doesn’t <b>like</b> tea. ☕')),
    go('She ___ to school by bus. 🚌', ['go', 'goes', 'going'], 1)];
  P['2-baca'] = [hi('Hi! Let’s read about a <b>house</b>.'),
    s('Listen to the story.', big('🏠 Hello! I am Farah. I live in a small blue house. There is a big sofa in the living room.')),
    s('Find the <b>key word</b> in the question. <b>Who</b> is a person. <b>Where</b> is a place.', pair([['Who', 'person 👧'], ['Where', 'place 🏠'], ['When', 'time ⏰']])),
    s('Then find the sentence that gives the answer.', big('❓ ➜ 📖 ➜ ✅')),
    go('Where is the big sofa? 🛋️', ['in the kitchen', 'in the living room', 'in the garden'], 1)];
  P['2-kbat'] = [hi('Hi! Let’s be <b>detectives</b>. Find the clues! 🔎'),
    s('Read twice. Find clues. Cross out the wrong answers.', big('📖📖 ➜ 🔎 ➜ ❌')),
    s('Listen to my riddle.', big('It is round. We see it at night. It is not a lamp. 🌙')),
    s('The answer is <b>the moon</b>, <b>because</b> we see it at night.', big('Give your reason: <b>because</b> …')),
    go('It has four legs. You sit on it. What is it?', ['a cat 🐱', 'a chair 🪑', 'a table'], 1)];

  // ---------- Year 3 ----------
  P['3-harian'] = [tap('Hi! What do you do <b>every day</b>?', ['⏰|wake up', '🪥|brush my teeth', '🍳|have breakfast', '🏫|go to school', '🛌|go to bed']),
    s('We use the <b>present simple</b> for things we do again and again.', pair([['I', 'I <b>go</b> to school.'], ['my sister', 'My sister <b>goes</b> to school.']])),
    s('Ask about time like this.', pair([['Farid', 'What time <b>do</b> you get up?'], ['Lina', 'I get up at six o’clock. ⏰']])),
    s('Look at the spelling.', pair([['go', 'go<b>es</b>'], ['brush', 'brush<b>es</b>'], ['study', 'stud<b>ies</b>']])),
    go('My brother ___ his teeth every morning. 🪥', ['brush', 'brushes', 'brushing'], 1)];
  P['3-sekarang'] = [hi('Hi! What is Snowy doing <b>right now</b>? I am teaching you!'),
    s('For <b>now</b>, use am, is or are and a verb with <b>ing</b>.', big('Look! The baby <b>is</b> sleep<b>ing</b>. 👶💤')),
    s('You need <b>two parts</b>. Do not lose one!', fix('She playing now.', 'She <b>is</b> play<b>ing</b> now.')),
    s('Sometimes the spelling changes.', pair([['make', 'mak<b>ing</b>'], ['run', 'run<b>ning</b>'], ['swim', 'swim<b>ming</b>']])),
    s('These words tell you it is now.', big('now, at the moment, Look!, Listen!')),
    go('Look! The dog ___. 🐕', ['is running', 'runs', 'running'], 0)];
  P['3-pekan'] = [tap('Hi! Let’s walk around the <b>town</b>.', ['🏥|hospital', '🏦|bank', '🕌|mosque', '🛝|playground', '🏤|post office']),
    tap('Where can you go?', ['📚|library', '🛒|market', '🍽️|restaurant', '🎬|cinema']),
    s('Say where the places are.', pair([['opposite', 'on the other side, facing'], ['between', 'in the middle of two'], ['next to', 'beside']])),
    s('Use <b>some</b> for yes. Use <b>any</b> for no.', pair([['yes', 'There are <b>some</b> shops.'], ['no', 'There aren’t <b>any</b> taxis. 🚕']])),
    go('You want to borrow a book. Where do you go? 📖', ['the bank', 'the cinema', 'the library'], 2)];
  P['3-makanan'] = [tap('Hi! Let’s go <b>shopping</b> for food!', ['🍜|noodles', '🍗|chicken', '🧃|juice', '🍇|grapes', '🧅|onion']),
    s('One thing: <b>a</b> or <b>an</b>. More, or things we can’t count: <b>some</b>.', pair([['an', '<b>an</b> onion 🧅'], ['some', '<b>some</b> juice 🧃']])),
    s('Use <b>any</b> with not and in questions.', fix('I don’t have <b>some</b> milk.', 'I don’t have <b>any</b> milk. 🥛')),
    s('Be polite in the shop.', pair([['Boy', 'I’d like some grapes, please.'], ['Shopkeeper', 'Here you are. That’s five ringgit.'], ['Boy', 'Thank you.']])),
    go('Are there ___ eggs? 🥚', ['a', 'any', 'an'], 1)];
  P['3-cuaca'] = [tap('Hi! What’s the <b>weather</b> like today?', ['☀️|sunny', '🌧️|rainy', '☁️|cloudy', '🌬️|windy', '⛈️|stormy']),
    s('Use <b>in</b> for months, <b>on</b> for days and <b>at</b> for clock times.', pair([['in', '<b>in</b> June'], ['on', '<b>on</b> Monday'], ['at', '<b>at</b> 8 o’clock']])),
    tap('Say the order numbers with me.', ['🥇|first', '🥈|second', '🥉|third', '|fourth', '|fifth']),
    s('Malaysia’s National Day is on the thirty-first of August. 🇲🇾', big('31st August 🎆')),
    go('My birthday is ___ June. 🎂', ['on', 'in', 'at'], 1)];
  P['3-dahulu'] = [hi('Hi! Today we go back to <b>yesterday</b>! ⏪'),
    s('<b>Am</b> and <b>is</b> change to <b>was</b>. <b>Are</b> changes to <b>were</b>.', pair([['I am', 'I <b>was</b>'], ['she is', 'she <b>was</b>'], ['they are', 'they <b>were</b>']])),
    s('These words tell you it is the past.', big('yesterday, last night, last week, long ago')),
    s('Be careful!', fix('We <b>was</b> happy.', 'We <b>were</b> happy. 😄')),
    go('They ___ at the zoo last Sunday. 🦁', ['are', 'was', 'were'], 2)];
  P['3-kerja'] = [tap('Hi! What <b>job</b> do you want?', ['👨‍⚕️|doctor', '👨‍🌾|farmer', '👮|police officer', '👨‍🚒|firefighter', '👨‍🍳|chef']),
    s('Say <b>a</b> before a job.', fix('He is doctor.', 'He is <b>a</b> doctor. 👨‍⚕️')),
    s('To show who owns it, add <b>’s</b> to the name.', pair([['Ali', 'Ali<b>’s</b> bag 🎒'], ['Farah', 'Farah<b>’s</b> bag 👜']])),
    s('<b>Its</b> means belonging to it. <b>It’s</b> means it is.', pair([['its', 'The cat eats <b>its</b> food. 🐱'], ['it’s', '<b>It’s</b> hot today. ☀️']])),
    go('This person puts out fires. 🔥', ['a pilot', 'a firefighter', 'a chef'], 1)];
  P['3-haiwan'] = [tap('Hi! Let’s visit the <b>zoo</b>!', ['🐯|tiger', '🐒|monkey', '🦒|giraffe', '🐊|crocodile', '🦋|butterfly']),
    s('To compare two things, add <b>er</b> and say <b>than</b>.', big('🐯 A tiger is bigg<b>er than</b> a cat. 🐱')),
    s('For long words, use <b>more</b>.', pair([['tall', 'taller than'], ['heavy', 'heavier than'], ['dangerous', '<b>more</b> dangerous than']])),
    s('Never use more and er together.', fix('<b>more</b> bigg<b>er</b>', 'bigger')),
    go('A giraffe is ___ a goat. 🦒🐐', ['taller than', 'more taller than', 'taller then'], 0)];
  P['3-tanya'] = [hi('Hi! Good <b>questions</b> help us learn new things.'),
    s('<b>Whose</b> asks who it belongs to. <b>Which</b> asks about a choice.', pair([['Whose', 'Whose book is this? 📕'], ['Which', 'Which one do you want? 🍎🍌']])),
    s('<b>How</b> asks about the way. <b>How much</b> asks about the price.', pair([['How', 'How do you go to school? 🚌'], ['How much', 'How much is it? 💰']])),
    s('The order is: question word, <b>do</b> or <b>does</b>, who, then the verb.', fix('Where you live?', 'Where <b>do</b> you live? 🏠')),
    go('What time ___ she get up? ⏰', ['do', 'does', 'is'], 1)];
  P['3-baca'] = [hi('Hi! Let’s read about someone’s <b>day</b>.'),
    s('Listen to this text.', big('👩‍⚕️ Puan Salmah is a nurse. She works in a big hospital in Kuantan. She gets up at five o’clock every morning.')),
    s('A new word? Read the sentence <b>before</b> it and <b>after</b> it.', big('⬅️ word ➡️')),
    s('Check: is the answer really in the text?', big('📖 ✅')),
    go('What time does Puan Salmah get up? ⏰', ['at four o’clock', 'at five o’clock', 'at nine o’clock'], 1)];
  P['3-kbat'] = [hi('Hi! HOTS questions make your brain <b>strong</b>! 🧠💪'),
    s('Read twice, find clues, cross out, then say why.', pair([['1', 'Read 📖📖'], ['2', 'Clues 🔎'], ['3', 'Cross out ❌'], ['4', 'Why? Because …']])),
    s('Think about this one.', big('The sky is grey. Aina takes her umbrella. ☁️☂️')),
    s('She takes it <b>because</b> she thinks it will rain.', big('clue: grey sky ➜ rain 🌧️')),
    go('Ben is shivering and he puts on a jacket. How is the weather?', ['It is hot.', 'It is cold.', 'It is sunny.'], 1)];

  // ---------- Year 4 ----------
  P['4-negara'] = [tap('Hi! Where are you <b>from</b>?', ['🇲🇾|Malaysian', '🇯🇵|Japanese', '🇬🇧|British', '🇮🇩|Indonesian', '🇪🇬|Egyptian']),
    s('Ask and answer like this.', pair([['Emre', 'Where are you <b>from</b>?'], ['Aina', 'I’m <b>from</b> Malaysia. I’m Malaysian.']])),
    s('Countries, nationalities and languages start with a <b>capital letter</b>.', fix('She is <b>j</b>apanese.', 'She is <b>J</b>apanese. 🇯🇵')),
    s('Do not forget <b>am</b>, <b>is</b> or <b>are</b>.', fix('I from Malaysia.', 'I <b>am</b> from Malaysia.')),
    go('Kenji is from Japan. He is ___. 🇯🇵', ['Japan', 'Japanese', 'japanese'], 1)];
  P['4-minggu'] = [hi('Hi! <b>How often</b> do you help at home?'),
    s('These words tell us how often.', pair([['always', '✅✅✅✅'], ['usually', '✅✅✅'], ['sometimes', '✅'], ['never', '❌']])),
    s('Put them <b>before</b> the verb, but <b>after</b> am, is and are.', pair([['verb', 'I <b>always walk</b> to school. 🚶'], ['is', 'She <b>is always</b> happy. 😄']])),
    s('In the morning, on Monday, at half past seven.', pair([['in', '<b>in</b> the morning'], ['on', '<b>on</b> Friday evening'], ['at', '<b>at</b> night 🌙']])),
    go('Which sentence is right?', ['I walk always to school.', 'I always walk to school.', 'Always I to school walk.'], 1)];
  P['4-dahulu'] = [hi('Hi! What did you do <b>yesterday</b>? Snowy slept all day! 😴'),
    s('Regular verbs: add <b>ed</b>.', pair([['play', 'play<b>ed</b>'], ['wash', 'wash<b>ed</b>'], ['carry', 'carr<b>ied</b>']])),
    tap('Special verbs change. Learn them by heart!', ['|went', '|ate', '|saw', '|bought', '|made']),
    s('After <b>did</b> and <b>didn’t</b>, use the base verb.', fix('He didn’t <b>went</b>.', 'He didn’t <b>go</b>.')),
    go('We ___ to the zoo last week. 🦁', ['go', 'goed', 'went'], 2)];
  P['4-raya'] = [tap('Hi! Let’s <b>celebrate</b>!', ['🎆|fireworks', '🏮|lantern', '🎁|present', '🕯️|candle', '💌|invitation']),
    s('For plans, say am, is or are, then <b>going to</b>.', big('I <b>am going to</b> visit my aunt tomorrow. 🚗')),
    s('Do not forget <b>is</b>!', fix('She going to bake a cake.', 'She <b>is</b> going to bake a cake. 🎂')),
    s('Invite a friend politely.', pair([['Suria', '<b>Would you like to</b> come to my open house?'], ['Jason', 'I’d love to!']])),
    go('They ___ watch the fireworks tonight. 🎆', ['are going to', 'going to', 'is going to'], 0)];
  P['4-sihat'] = [tap('Hi! Eat well and stay <b>healthy</b>!', ['🥦|vegetables', '🥭|fruit', '🍯|honey', '🍲|soup', '🥪|sandwich']),
    s('<b>How many</b> for things we can count. <b>How much</b> for things we can’t.', pair([['How many', 'How many eggs? 🥚🥚'], ['How much', 'How much water? 💧']])),
    s('A small amount: <b>a few</b> or <b>a little</b>.', pair([['a few', 'a few eggs'], ['a little', 'a little water']])),
    tap('Use these words for containers and parts.', ['🥛|a glass of milk', '🍼|a bottle of water', '🍞|a loaf of bread', '🍰|a slice of cake']),
    go('How ___ sugar do you need?', ['many', 'much', 'few'], 1)];
  P['4-jalan'] = [tap('Hi! How do you <b>travel</b>?', ['✈️|aeroplane', '🚁|helicopter', '🚢|ship', '🚚|lorry', '🚕|taxi']),
    tap('Help the tourist. Tap the directions.', ['⬆️|Go straight.', '⬅️|Turn left.', '➡️|Turn right.', '🚸|Cross the road.']),
    s('Say <b>by</b> bus and <b>by</b> car. But say <b>on foot</b>.', fix('<b>by</b> foot', '<b>on</b> foot 🚶')),
    s('Ask politely.', pair([['Tourist', 'Excuse me. How do I get to the museum?'], ['Girl', 'Go straight and turn left at the bank.']])),
    go('The traffic light is red. What does it mean? 🚦', ['Go!', 'Stop!', 'Turn left!'], 1)];
  P['4-bantu'] = [tap('Hi! Let’s help at <b>home</b>.', ['🧹|sweep the floor', '🍽️|wash the dishes', '🪴|water the plants', '🗑️|take out the rubbish']),
    s('I <b>have to</b>. He <b>has to</b>. It means we must do it.', pair([['I', 'I <b>have to</b> feed the cat. 🐱'], ['he', 'He <b>has to</b> tidy his room.']])),
    s('After a verb, use <b>me</b>, <b>him</b>, <b>her</b>, <b>us</b> or <b>them</b>.', fix('Help <b>I</b>, please.', 'Help <b>me</b>, please. 🙏')),
    go('My sister ___ cook dinner tonight. 🍳', ['have to', 'has to', 'having to'], 1)];
  P['4-haiwan'] = [tap('Hi! Meet some <b>amazing</b> animals.', ['🐳|whale', '🦧|orangutan', '🐬|dolphin', '🐧|penguin', '🦘|kangaroo']),
    s('Two things: <b>er than</b>. Three or more: <b>the</b> and <b>est</b>.', pair([['two', 'A lion is strong<b>er than</b> a goat.'], ['all', 'The blue whale is <b>the</b> larg<b>est</b> animal. 🐳']])),
    s('Long words use <b>more</b> and <b>the most</b>.', pair([['dangerous', '<b>the most</b> dangerous'], ['beautiful', '<b>the most</b> beautiful']])),
    s('Good and bad are special.', pair([['good', 'better, the best 🏆'], ['bad', 'worse, the worst']])),
    go('The cheetah is ___ land animal. 🐆', ['faster', 'the fastest', 'the most fast'], 1)];
  P['4-sukan'] = [tap('Hi! Let’s get <b>active</b>!', ['🏸|badminton', '🏀|basketball', '🚴|cycling', '🏐|volleyball', '🏹|archery']),
    s('After <b>like</b>, <b>love</b>, <b>hate</b> and <b>enjoy</b>, use a verb with <b>ing</b>.', big('I enjoy play<b>ing</b> badminton. 🏸')),
    s('After <b>good at</b>, use <b>ing</b> too.', big('She is good at runn<b>ing</b>. 🏃')),
    s('Listen to the difference.', fix('He enjoys <b>swim</b>.', 'He enjoys <b>swimming</b>. 🏊')),
    go('I love ___ in the hills. 🥾', ['hike', 'hiked', 'hiking'], 2)];
  P['4-sakit'] = [tap('Hi! Oh no, what’s the <b>matter</b>?', ['🤕|headache', '🦷|toothache', '🤒|fever', '🤧|cold']),
    s('To give advice, say <b>should</b> or <b>shouldn’t</b>.', pair([['should', 'You <b>should</b> see a dentist. 🦷'], ['shouldn’t', 'You <b>shouldn’t</b> eat sweets. 🍬']])),
    s('After should, use the simple verb. No <b>to</b>!', fix('You should <b>to</b> rest.', 'You should <b>rest</b>. 🛌')),
    s('Say how you feel.', pair([['Nurse', 'What’s the matter?'], ['Amir', '<b>I’ve got</b> a toothache.']])),
    go('You have a fever. You ___ rest. 🤒', ['should', 'should to', 'shoulds'], 0)];
  P['4-baca'] = [hi('Hi! Let’s read for <b>facts</b> today.'),
    s('Listen to this text.', big('🦧 Orangutans live in the rainforests of Borneo and Sumatra. They have long, strong arms and red-brown hair.')),
    s('First read quickly for the <b>main idea</b>. Then read slowly for <b>details</b>.', pair([['1', 'quickly: what is it about?'], ['2', 'slowly: who, where, when, why?']])),
    s('Underline the words that give the answer.', big('📖 🖍️')),
    go('What colour is an orangutan’s hair?', ['black and white', 'red-brown', 'yellow'], 1)];
  P['4-kbat'] = [hi('Hi! Think like a <b>detective</b>. The answer is hiding! 🕵️'),
    s('Use clues from the text and things you already know.', big('🔎 clues + 🧠 what you know = 💡')),
    s('Try this one with me.', big('Mei Ling opened her umbrella and jumped over the water. ☂️')),
    s('We know it was raining, <b>because</b> she used an umbrella.', big('umbrella + water ➜ 🌧️')),
    go('Dan yawned and turned off the light. What will he do next? 🥱', ['go to school', 'go to sleep', 'eat lunch'], 1)];

  // ---------- Year 5 ----------
  P['5-bandar'] = [tap('Hi! City or <b>village</b>? Which do you like?', ['🏛️|museum', '🌉|bridge', '🏟️|stadium', '🏙️|skyscraper', '✈️|airport']),
    s('Use these words to describe a place.', pair([['crowded', 'full of people'], ['quiet', 'with very little noise'], ['modern', 'new, not old-fashioned']])),
    s('Use <b>as</b> … <b>as</b> when two things are the same.', big('This street is <b>as wide as</b> that street. 🛣️')),
    s('Compare the city and the village.', pair([['two', 'The city is <b>noisier than</b> the village.'], ['all', 'It is <b>the tallest</b> building in town.']])),
    go('This bridge is as long ___ that bridge. 🌉', ['than', 'as', 'like'], 1)];
  P['5-belajar'] = [tap('Hi! What is your favourite <b>subject</b>?', ['🔬|Science', '🧮|Mathematics', '📜|History', '🌍|Geography', '🎨|Art']),
    s('Every day: present simple. Now: present <b>continuous</b>.', pair([['every day', 'She <b>studies</b> Science on Mondays.'], ['now', 'She <b>is studying</b> now. 📖']])),
    s('Look for the signal words.', pair([['simple', 'every day, always, on Mondays'], ['continuous', 'now, at the moment, Look!']])),
    s('Do not mix them.', fix('I <b>am go</b> to school every day.', 'I <b>go</b> to school every day. 🏫')),
    go('Listen! She ___ now. 🎤', ['sings', 'sing', 'is singing'], 2)];
  P['5-liar'] = [tap('Hi! Let’s explore the <b>rainforest</b>.', ['🪽|wings', '🪶|feather', '🐾|claws', '🌳|habitat']),
    s('Learn these important words.', pair([['endangered', 'in danger of disappearing'], ['protect', 'to keep something safe'], ['hunt', 'to chase and catch animals for food']])),
    s('Now we use <b>can</b>. For the past we use <b>could</b>.', pair([['now', 'It <b>can</b> fly. 🦅'], ['past', 'It <b>could</b> fly when it was young.']])),
    s('We should protect animals and their homes.', big('🌳 + 🐯 = 💚')),
    go('When I was four, I ___ swim. Now I can. 🏊', ['can’t', 'couldn’t', 'could to'], 1)];
  P['5-sihat'] = [hi('Hi! Good <b>food</b> and <b>exercise</b> make us strong! 💪'),
    s('Learn these words.', pair([['fresh', 'just picked or just made 🥬'], ['greasy', 'having too much oil 🍟'], ['energy', 'you need this to run and play ⚡']])),
    s('<b>Too much</b> and <b>too many</b> mean more than is good.', pair([['too much', 'too much sugar'], ['too many', 'too many sweets 🍬']])),
    s('A few or a little?', pair([['a few', 'a few bottles'], ['a little', 'a little milk 🥛']])),
    go('There is too ___ oil in this food. 🍟', ['many', 'much', 'few'], 1)];
  P['5-sukan'] = [tap('Hi! Ready, steady, <b>go</b>!', ['🏆|champion', '🧤|goalkeeper', '🏅|medal', '🏁|race']),
    s('Learn these people.', pair([['referee', 'makes sure players follow the rules'], ['coach', 'trains a team'], ['spectator', 'watches a match']])),
    s('Talk about a match in the <b>past</b>.', pair([['win', 'We <b>won</b> the race. 🏆'], ['run', 'She <b>ran</b> very fast.'], ['catch', 'He <b>caught</b> the ball.']])),
    s('In past questions, use <b>did</b> and the base verb.', fix('Did you <b>won</b>?', 'Did you <b>win</b>?')),
    go('Our team ___ the match last Friday. ⚽', ['win', 'won', 'winned'], 1)];
  P['5-membesar'] = [hi('Hi! Everyone <b>grows up</b>. Even Snowy was a kitten! 🐱'),
    s('Two questions, two meanings.', pair([['What does he look like?', 'He is tall. He has got curly hair.'], ['What is he like?', 'He is kind and generous.']])),
    s('Ask about the past.', pair([['Mia', 'When <b>were</b> you <b>born</b>, Grandma?'], ['Grandma', 'I <b>was born</b> in 1955. 👵']])),
    s('After <b>did</b>, use the base verb.', fix('Where did you <b>grew</b> up?', 'Where did you <b>grow</b> up?')),
    go('I ___ in 2015. 👶', ['am born', 'was born', 'were born'], 1)];
  P['5-melancong'] = [tap('Hi! Pack your bag! We are going <b>away</b>!', ['🧳|suitcase', '🛂|passport', '🎫|ticket', '⛺|tent', '📷|camera']),
    s('Use <b>will</b> for promises and quick decisions.', pair([['promise', 'I <b>will</b> send you a postcard. 💌'], ['quick decision', 'It’s hot. I’<b>ll</b> open the window.']])),
    s('The negative is <b>won’t</b>.', big('Don’t worry. We <b>won’t</b> be late. ⏰')),
    s('For a plan you already have, use <b>going to</b>.', pair([['plan', 'We’re <b>going to</b> camp next week. ⛺'], ['prediction', 'I think it <b>will</b> rain.']])),
    go('Don’t worry. I ___ help you. 🤝', ['will', 'am', 'did'], 0)];
  P['5-hubung'] = [hi('Hi! <b>Connectors</b> join ideas, like glue! 🧴'),
    s('Choose the right one.', pair([['and', 'adding'], ['but', 'contrast'], ['because', 'reason'], ['so', 'result'], ['or', 'choice']])),
    s('Listen to these sentences.', pair([['but', 'It is small <b>but</b> heavy.'], ['because', 'I ran <b>because</b> I was late.'], ['so', 'It rained, <b>so</b> we went home. 🌧️']])),
    s('Use capital letters for names, places, days, months and the word <b>I</b>.', fix('my friend <b>s</b>iti and <b>i</b>', '<b>M</b>y friend <b>S</b>iti and <b>I</b>')),
    go('It was raining, ___ we stayed at home. 🌧️', ['but', 'so', 'or'], 1)];
  P['5-tulis'] = [hi('Hi! Let’s write an <b>email</b> to a friend. ✉️'),
    s('An email has a greeting, a message and an ending.', pair([['greeting', 'Hi Aiman,'], ['message', 'your news and questions'], ['ending', 'See you soon, Kumar']])),
    s('Read the task. Write one or two sentences for <b>each point</b>.', big('📝 point 1 ✅ point 2 ✅ point 3 ✅')),
    s('Join your ideas with <b>and</b>, <b>but</b>, <b>because</b> and <b>so</b>.', big('I liked the hornbills <b>because</b> they are colourful. 🐦')),
    s('Check three things before you finish.', w(['🔠|capital letters', '✏️|spelling', '⏰|tense'])),
    go('Which is a good way to <b>start</b> an email to a friend?', ['See you soon,', 'Hi Aiman,', 'The end.'], 1)];
  P['5-baca'] = [hi('Hi! Let’s read <b>between the lines</b>.'),
    s('Listen to this text.', big('🏙️ Irfan lives in Kuala Lumpur, but he spends every school holiday in his grandparents’ village in Kelantan.')),
    s('Some answers are written. Some answers need <b>thinking</b>.', pair([['written', '👀 find the sentence'], ['thinking', '🧠 use the clues']])),
    s('Watch for words like <b>but</b> and <b>because</b>. They show important ideas.', pair([['but', 'something different is coming'], ['because', 'the reason is coming']])),
    go('Where does Irfan go in the school holidays?', ['to Kuala Lumpur', 'to a village in Kelantan', 'to Taman Negara'], 1)];
  P['5-kbat'] = [hi('Hi! Good thinkers give good <b>reasons</b>.'),
    s('Give your answer, then say <b>because</b>.', big('answer + <b>because</b> + reason')),
    s('Cross out answers that must be wrong. Be careful with <b>always</b> and <b>never</b>.', big('<s>always</s> &nbsp; <s>never</s> 🤔')),
    s('Think with me.', big('The shop closes at six. It is half past six now. 🕡')),
    go('Can we buy bread at the shop now? 🍞', ['Yes, because it is open.', 'No, because it is closed.', 'Yes, because it is six.'], 1)];

  // ---------- Year 6 ----------
  P['6-cemas'] = [tap('Hi! Let’s learn what to do in an <b>emergency</b>.', ['🌊|flood', '🔥|fire', '🚨|alarm', '🚑|paramedic']),
    s('In Malaysia, call <b>999</b>. Say who you are, where you are and what happened.', pair([['who', 'My name is …'], ['where', 'I am at …'], ['what', 'There is a fire. 🔥']])),
    s('Long action: <b>was</b> or <b>were</b> and <b>ing</b>. Short action: past simple.', big('I <b>was sleeping</b> when the alarm <b>rang</b>. 🚨')),
    s('Two parts again!', fix('I was <b>sleep</b> when he came.', 'I was <b>sleeping</b> when he came.')),
    go('While we ___ dinner, the lights went out. 💡', ['were eating', 'was eating', 'are eat'], 0)];
  P['6-dahulu'] = [tap('Hi! Let’s travel to <b>long ago</b>!', ['🏰|castle', '🕯️|candle', '🖼️|portrait', '⚔️|weapon']),
    s('<b>Used to</b> means it was true in the past, but not now.', big('He <b>used to</b> walk to school. Now he takes the bus. 🚌')),
    s('After <b>did</b> and <b>didn’t</b>, there is no d.', fix('He didn’t <b>used</b> to have a car.', 'He didn’t <b>use</b> to have a car.')),
    s('Learn these words.', pair([['ancient', 'from a very long time ago'], ['century', 'one hundred years 💯'], ['well', 'a deep hole where people get water']])),
    go('People ___ write letters by hand. ✉️', ['use to', 'used to', 'using to'], 1)];
  P['6-kerja'] = [tap('Hi! Which <b>cool job</b> do you like?', ['👨‍🔬|scientist', '👨‍🚀|astronaut', '📷|photographer', '👷|engineer', '🐾|vet']),
    s('We can build job words.', pair([['teach', 'teach<b>er</b>'], ['act', 'act<b>or</b>'], ['art', 'art<b>ist</b> 🎨']])),
    s('<b>Un</b> makes the opposite.', pair([['happy', '<b>un</b>happy'], ['kind', '<b>un</b>kind']])),
    s('Add <b>ly</b> to say <b>how</b> someone does it.', pair([['quick', 'He runs quick<b>ly</b>. 🏃'], ['beautiful', 'She sings beautiful<b>ly</b>. 🎤']])),
    go('An architect designs buildings. A person who treats sick animals is a ... 🐶', ['vet', 'plumber', 'journalist'], 0)];
  P['6-jalan'] = [tap('Hi! Let’s be <b>safe</b> on the road.', ['🪖|helmet', '🚸|zebra crossing', '⛴️|ferry', '🚶|pedestrian']),
    s('<b>Must</b> is a rule. <b>Mustn’t</b> means it is not allowed.', pair([['must', 'You <b>must</b> wear a helmet. 🪖'], ['mustn’t', 'You <b>mustn’t</b> run across the road. 🚫']])),
    s('<b>Don’t have to</b> means it is not necessary.', big('It’s free! You <b>don’t have to</b> buy a ticket. 🎫')),
    s('<b>Should</b> is a good idea.', big('You <b>should</b> look left and right. 👀')),
    go('In a car, you ___ fasten your seat belt. 🚗', ['mustn’t', 'must', 'don’t have to'], 1)];
  P['6-bumi'] = [tap('Hi! Let’s save our <b>planet</b>!', ['♻️|recycle', '🔁|reuse', '⬇️|reduce', '🌱|plant trees']),
    s('Learn these words.', pair([['pollution', 'dirty air, water or land'], ['litter', 'rubbish that people drop on the ground'], ['climate', 'the usual weather of a place']])),
    s('<b>If</b> and the present simple, then <b>will</b>.', big('<b>If</b> we <b>plant</b> trees, the air <b>will be</b> cleaner. 🌳')),
    s('Do not put will after <b>if</b>.', fix('If it <b>will rain</b>, I will stay home.', 'If it <b>rains</b>, I will stay home. 🌧️')),
    go('If you don’t hurry, you ___ the bus. 🚌', ['miss', 'will miss', 'missed'], 1)];
  P['6-pengalaman'] = [tap('Hi! How do you <b>feel</b> today?', ['😲|surprised', '🥱|bored', '🤩|excited', '😳|embarrassed', '😱|frightened']),
    s('For experiences, use <b>have</b> or <b>has</b> and the third form of the verb.', pair([['see', 'I have <b>seen</b> a whale. 🐳'], ['eat', 'She has <b>eaten</b> durian.'], ['ride', 'He has <b>ridden</b> a horse. 🐎']])),
    s('Ask with <b>ever</b>. Answer with <b>never</b>.', pair([['Ravi', 'Have you <b>ever</b> been to Langkawi?'], ['Hana', 'No, I have <b>never</b> been there.']])),
    s('With <b>yesterday</b>, use the past simple.', fix('I <b>have been</b> there yesterday.', 'I <b>went</b> there yesterday.')),
    go('Have you ever ___ a whale? 🐳', ['saw', 'see', 'seen'], 2)];
  P['6-sambung'] = [hi('Hi! Let’s join short sentences to make <b>better</b> sentences.'),
    s('<b>Who</b> for people. <b>Which</b> for things. <b>Where</b> for places.', pair([['who', 'A vet is a person <b>who</b> treats animals.'], ['which', 'A kettle is a thing <b>which</b> boils water.'], ['where', 'A library is a place <b>where</b> you borrow books.']])),
    s('<b>Although</b> shows a surprise. Do not add but!', fix('Although he was ill, <b>but</b> he came.', 'Although he was ill, he came.')),
    s('<b>Until</b> and <b>before</b> show time.', pair([['until', 'Wait here <b>until</b> I come back.'], ['before', 'Wash your hands <b>before</b> you eat. 🧼']])),
    go('A pilot is a person ___ flies a plane. ✈️', ['which', 'who', 'where'], 1)];
  P['6-kosa'] = [hi('Hi! Let’s grow our <b>word power</b>! 🌱'),
    s('Same meaning and opposite meaning.', pair([['big', 'same: large. Opposite: small.'], ['quick', 'same: fast. Opposite: slow.'], ['brave', 'same: fearless. Opposite: cowardly.']])),
    s('<b>Idioms</b> have a secret meaning.', pair([['a piece of cake 🍰', 'very easy'], ['over the moon 🌙', 'very happy'], ['raining cats and dogs 🐱🐶', 'raining heavily']])),
    s('A saying to remember.', big('<b>Practice makes perfect.</b> 💪')),
    go('The test was easy. It was ...', ['under the weather', 'a piece of cake', 'raining cats and dogs'], 1)];
  P['6-tulis'] = [hi('Hi! Every good <b>story</b> has a plan. 🗺️'),
    s('Use these four parts.', pair([['Beginning', 'who, when, where'], ['Problem', 'what went wrong'], ['Action', 'what they did'], ['Ending', 'how it ended']])),
    tap('These words help you start each part.', ['🌧️|One rainy evening,', '😲|Suddenly,', '👉|First,', '🏁|In the end,']),
    s('For an <b>opinion</b>, say what you think, why, and give an example.', pair([['think', 'In my opinion, reading is fun.'], ['why', 'I think so because …'], ['example', 'For example, …']])),
    go('Which word starts the <b>problem</b> in a story?', ['Suddenly,', 'In the end,', 'Hi Aiman,'], 0)];
  P['6-baca'] = [hi('Hi! Let’s read like an <b>expert</b>.'),
    s('Listen to this text.', big('📜 My grandfather went to school in the 1960s. He used to walk four kilometres every morning because there wasn’t a school bus.')),
    s('Look for <b>facts</b>, <b>reasons</b> and <b>feelings</b>.', pair([['fact', 'four kilometres'], ['reason', 'because there wasn’t a school bus']])),
    s('In your answer, use words from the text and check your spelling.', big('📖 ➜ ✍️ ➜ ✅')),
    go('Why did Grandfather walk to school? 🚶', ['He liked running.', 'There wasn’t a school bus.', 'The school was next door.'], 1)];
  P['6-kbat'] = [hi('Hi! Year 6 thinkers <b>compare</b>, <b>judge</b> and <b>create</b>.'),
    s('A strong answer has three parts.', pair([['answer', 'I agree.'], ['reason', 'because …'], ['proof', 'The text says …']])),
    s('Two answers look right? Choose the <b>best</b> one for the situation.', big('👍 right ➜ 🏆 best')),
    s('Think with me.', big('A school threw away 200 plastic straws every day. ♻️')),
    go('What is the best way to solve this problem?', ['Buy more bins.', 'Stop using plastic straws.', 'Close the canteen.'], 1)];

  window.KIDS = (t, id) => P[`${t}-${id}`] || [];
  window.KIDS.semua = P;
})();
