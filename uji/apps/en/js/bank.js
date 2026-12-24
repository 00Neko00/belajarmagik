/* EnglishMagik question bank (original sentences written for this app).
   GRAMMAR[id] = { why: { answer or '*': [BM, EN] }, items: 'sentence with ___ | answer | wrong / wrong / wrong' }
   ORDER[year] = sentences the pupil has to build ('sentence|other correct order').   READ[year] = reading passages.   THINK[year] = HOTS (KBAT) questions. */
window.BANK = (() => {
  const GR = {};
  const g = (id, why, text) => { GR[id] = { why, items: text.trim().split('\n').map((l) => { const [q, a, w, ms, en] = l.split('|').map((x) => x.trim()); return { q, a, wrong: w.split('/').map((x) => x.trim()), why: ms ? [ms, en || ms] : null }; }) }; };

  // ================= YEAR 1 =================
  g('be1', {
    am: ['<b>I</b> sentiasa dengan <b>am</b>: I am.', '<b>I</b> always goes with <b>am</b>: I am.'],
    is: ['Seorang / satu benda (he, she, it, nama) → <b>is</b>.', 'One person or thing (he, she, it, a name) → <b>is</b>.'],
    are: ['<b>You, we, they</b> atau lebih daripada satu → <b>are</b>.', '<b>You, we, they</b> or more than one → <b>are</b>.'],
  }, `
I ___ seven years old.|am|is/are
I ___ a pupil.|am|is/are
I ___ happy today.|am|is/are
She ___ my sister.|is|am/are
He ___ my friend.|is|am/are
My name ___ Aina.|is|am/are
It ___ a red ball.|is|am/are
The cat ___ black.|is|am/are
Mei Ling ___ in the classroom.|is|am/are
You ___ my best friend.|are|am/is
We ___ in Year 1.|are|am/is
They ___ my brothers.|are|am/is
The books ___ on the desk.|are|am/is
Ali and Raju ___ friends.|are|am/is`);
  g('pron1', {
    He: ['Lelaki → <b>He</b>.', 'A boy or a man → <b>He</b>.'], She: ['Perempuan → <b>She</b>.', 'A girl or a woman → <b>She</b>.'],
    It: ['Satu haiwan atau benda → <b>It</b>.', 'One animal or thing → <b>It</b>.'], They: ['Lebih daripada satu → <b>They</b>.', 'More than one → <b>They</b>.'],
    We: ['Saya dan orang lain → <b>We</b>.', 'I and other people → <b>We</b>.'],
  }, `
This is my father. ___ is tall.|He|She/It/They
This is my mother. ___ is a teacher.|She|He/It/They
This is my brother. ___ is ten.|He|She/It/They
This is my grandmother. ___ is kind.|She|He/It/They
Look at the ball. ___ is blue.|It|He/She/They
I have a kite. ___ is big.|It|He/She/They
Look at the birds. ___ are small.|They|He/She/It
Ali and Siti are here. ___ are my friends.|They|He/She/It
My sister and I are at home. ___ are happy.|We|He/She/It
The dogs are in the garden. ___ are brown.|They|He/She/It`);
  g('greet1', { '*': ['Ingat ungkapan ini. Gunakannya setiap hari!', 'Remember this phrase. Use it every day!'] }, `
“What is your name?” – “___”|My name is Hana.|I am seven./It is red./Goodbye.
“How old are you?” – “___”|I am seven.|I am fine./My name is Adam./It is a cat.
“How are you?” – “___”|I am fine, thank you.|I am seven./It is a pen./Goodbye.
“Thank you.” – “___”|You are welcome.|Good morning./I am sorry./My name is Sara.
It is 8 o’clock in the morning. You see your teacher. You say, “___”|Good morning.|Good night./Good afternoon./Goodbye.
You go to bed at night. You say, “___”|Good night.|Good morning./Hello./You are welcome.
You break your friend’s pencil. You say, “___”|I am sorry.|Thank you./Good night./You are welcome.
Your friend gives you a present. You say, “___”|Thank you.|I am sorry./Goodbye./Good night.
School is over. You go home. You say, “___”|Goodbye.|Good morning./I am seven./Hello.
“Hello! Nice to meet you.” – “___”|Nice to meet you too.|Good night./It is yellow./I am sorry.`);
  g('adj1', { '*': ['Kata adjektif (warna, saiz, bentuk) datang <b>sebelum</b> benda: a <b>big red</b> ball. Saiz dahulu, kemudian warna.', 'The describing word (colour, size, shape) comes <b>before</b> the thing: a <b>big red</b> ball. Size first, then colour.'] }, `
An elephant is ___.|big|small/red/square
An ant is ___.|small|big/tall/long
A ball is ___.|round|square/long/tall
A ripe banana is ___.|yellow|blue/black/purple
Leaves are often ___.|green|purple/pink/blue
A snake is long. A worm is ___.|short|tall/round/blue
This box has four equal sides. It is a ___.|square|circle/triangle/star
A pizza is round. It is a ___.|circle|square/triangle/star
This shape has three sides. It is a ___.|triangle|circle/square/star
I have a ___.|big blue bag|bag big blue/blue bag big/bag blue big
She has a ___.|small red ball|ball small red/red ball small/ball red small
A giraffe has a ___ neck.|long|short/square/small`);
  g('art1', {
    a: ['Bunyi konsonan selepasnya → <b>a</b>.', 'A consonant sound comes next → <b>a</b>.'],
    an: ['Bunyi vokal (a, e, i, o, u) selepasnya → <b>an</b>.', 'A vowel sound (a, e, i, o, u) comes next → <b>an</b>.'],
    the: ['Kita tahu yang mana satu, atau hanya ada satu → <b>the</b>.', 'We know which one, or there is only one → <b>the</b>.'],
  }, `
This is ___ pencil.|a|an
This is ___ eraser.|an|a
I have ___ apple.|an|a
She has ___ ruler.|a|an
It is ___ orange.|an|a
He has ___ umbrella.|an|a
This is ___ book.|a|an
I can see ___ elephant.|an|a
That is ___ chair.|a|an
It is ___ egg.|an|a
I have a cat. ___ cat is white.|The|A/An
Look at ___ sun! It is very bright.|the|a/an`);
  g('class1', { '*': ['Arahan bermula terus dengan kata kerja: <b>Open</b> your book.', 'An instruction starts with the action word: <b>Open</b> your book.'] }, `
___ your book and read page 5.|Open|Eat/Drink/Wash
___ down on your chair, please.|Sit|Stand/Fly/Sing
___ up, please. Let’s say good morning.|Stand|Sit/Sleep/Drink
___ to your teacher.|Listen|Eat/Cut/Draw
___ the picture with your crayons.|Colour|Drink/Listen/Kick
___ your hand if you know the answer.|Raise|Eat/Open/Read
___ your name with a pencil.|Write|Listen/Sit/Close
It is cold. ___ the door, please.|Close|Read/Write/Eat
___ the paper with your scissors.|Cut|Drink/Sing/Listen
___ the ball to me!|Throw|Read/Write/Sleep`);
  g('poss1', {
    my: ['Saya punya → <b>my</b>.', 'It belongs to me (I) → <b>my</b>.'], your: ['Awak punya → <b>your</b>.', 'It belongs to you → <b>your</b>.'],
    his: ['Dia (lelaki) punya → <b>his</b>.', 'It belongs to a boy (he) → <b>his</b>.'], her: ['Dia (perempuan) punya → <b>her</b>.', 'It belongs to a girl (she) → <b>her</b>.'],
    our: ['Kami punya → <b>our</b>.', 'It belongs to us (we) → <b>our</b>.'], their: ['Mereka punya → <b>their</b>.', 'It belongs to them (they) → <b>their</b>.'],
  }, `
I have a robot. It is ___ robot.|my|his/her/their
You have a kite. It is ___ kite.|your|my/his/her
Ali has a car. It is ___ car.|his|her/my/your
Siti has a teddy bear. It is ___ teddy bear.|her|his/my/your
We have a big ball. It is ___ ball.|our|his/her/your
The boys have a train. It is ___ train.|their|his/her/my
My father has a bike. It is ___ bike.|his|her/our/your
My sister has a drum. It is ___ drum.|her|his/their/your
I am Kumar. This is ___ bag.|my|his/her/their
She is Mei Ling. That is ___ balloon.|her|his/my/their`);
  g('have1', {
    have: ['<b>I, you, we, they</b> → <b>have</b>.', '<b>I, you, we, they</b> → <b>have</b>.'], has: ['<b>He, she, it</b> atau satu nama → <b>has</b>.', '<b>He, she, it</b> or one name → <b>has</b>.'],
  }, `
I ___ a new bike.|have|has/is
She ___ a teddy bear.|has|have/are
He ___ two balls.|has|have/are
We ___ a big kite.|have|has/is
They ___ a train.|have|has/is
Ali ___ a robot.|has|have/are
My cat ___ a long tail.|has|have/are
You ___ a nice drum.|have|has/is`);
  g('prep1', {
    in: ['Di <b>dalam</b> → <b>in</b>.', 'Inside something → <b>in</b>.'], on: ['Di <b>atas</b> permukaan → <b>on</b>.', 'Touching the top of something → <b>on</b>.'], under: ['Di <b>bawah</b> → <b>under</b>.', 'Below something → <b>under</b>.'],
  }, `
The milk is ___ the glass.|in|on/under
The fish swims ___ its glass tank.|in|on/under
The bird is ___ its cage. The door is closed.|in|on/under
I open the box. The frog is inside. It is ___ the box.|in|on/under
The pencils are inside my bag. They are ___ my bag.|in|on/under
The hat is ___ his head.|on|in/under
The picture is ___ the wall.|on|in/under
The cat is on top of the box. It is ___ the box.|on|in/under
The cup is at the top of the table, not below it. It is ___ the table.|on|in/under
My shoes are ___ my bed, on the floor.|under|in/on
It is raining. We stand ___ an umbrella.|under|in/on
The ball is below the chair. It is ___ the chair.|under|in/on
The boat goes ___ the bridge.|under|in/on`);
  g('plur1', { '*': ['Lebih daripada satu → tambah <b>-s</b>: one cat, two cat<b>s</b>.', 'More than one → add <b>-s</b>: one cat, two cat<b>s</b>.'] }, `
I can see two ___.|cats|cat/a cat
I can see one ___.|bird|birds/two birds
She has three ___.|rabbits|rabbit/a rabbit
He has a ___.|turtle|turtles/two turtles
There are five ___ in the water.|ducks|duck/a duck
Look at that ___! It is green.|frog|frogs/two frogs
We have ten ___.|books|book/a book
Spiders have eight ___.|legs|leg/a leg`);
  g('like1', {
    like: ['<b>I, you, we, they</b> → <b>like</b>.', '<b>I, you, we, they</b> → <b>like</b>.'], likes: ['<b>He, she, it</b> atau satu nama → <b>likes</b>.', '<b>He, she, it</b> or one name → <b>likes</b>.'],
    'don’t': ['<b>I, you, we, they</b> → <b>don’t</b> (tidak).', '<b>I, you, we, they</b> → <b>don’t</b>.'], 'doesn’t': ['<b>He, she, it</b> → <b>doesn’t</b> (tidak).', '<b>He, she, it</b> → <b>doesn’t</b>.'],
  }, `
I ___ apples. They are sweet.|like|likes/am
We ___ ice cream.|like|likes/are
They ___ rice and fish.|like|likes/is
She ___ cake.|likes|like/is
My brother ___ milk.|likes|like/are
The rabbit ___ carrots.|likes|like/are
I ___ like onions. They make me cry.|don’t|doesn’t/am not
We ___ like cold rice.|don’t|doesn’t/aren’t
He ___ like cheese.|doesn’t|don’t/isn’t
Siti ___ like eggs.|doesn’t|don’t/isn’t`);
  g('count1', { '*': ['Benda yang boleh dikira: <b>an egg, two eggs</b>. Benda yang tidak boleh dikira (rice, milk, water): <b>some</b> rice.', 'Things we can count: <b>an egg, two eggs</b>. Things we cannot count (rice, milk, water): <b>some</b> rice.'] }, `
I want ___, please.|some rice|a rice/two rices
Can I have ___, please?|an egg|a egg/two egg
She drinks ___.|some milk|a milk/two milks
He eats ___.|two bananas|two banana/a bananas
We need ___.|some water|a water/two waters
Which one can we count?|apples|rice/milk/water
Which one can we <b>not</b> count?|milk|eggs/carrots/cakes`);
  g('wh1', {
    What: ['Tanya <b>benda</b> (apa) → <b>What</b>.', 'Asking about a thing → <b>What</b>.'], Who: ['Tanya <b>orang</b> (siapa) → <b>Who</b>.', 'Asking about a person → <b>Who</b>.'],
    Where: ['Tanya <b>tempat</b> (di mana) → <b>Where</b>.', 'Asking about a place → <b>Where</b>.'], When: ['Tanya <b>masa</b> (bila) → <b>When</b>.', 'Asking about a time → <b>When</b>.'],
    Why: ['Tanya <b>sebab</b> (mengapa) → <b>Why</b>.', 'Asking for a reason → <b>Why</b>.'], 'How many': ['Tanya <b>bilangan</b> → <b>How many</b>.', 'Asking about a number → <b>How many</b>.'], How: ['<b>How old</b> = berapa umur.', '<b>How old</b> asks about age.'],
  }, `
___ is this? – It is a pencil.|What|Who/Where/When
___ is your name? – My name is Amir.|What|Who/Where/When
___ is he? – He is my grandfather.|Who|What/Where/When
___ is that girl? – She is Priya.|Who|Where/When/Why
___ is the cat? – It is under the bed.|Where|Who/When/Why
___ is my bag? – It is on the chair.|Where|Who/When/Why
___ is your birthday? – It is in May.|When|Who/Where/What
___ are you sad? – I am sad because my toy is broken.|Why|Who/Where/When
___ balls can you see? – I can see six balls.|How many|Who/Where/Why
___ old are you? – I am seven.|How|What/Who/Where`);

  // ================= YEAR 2 =================
  g('on2', { '*': ['Guna <b>on</b> dengan hari: <b>on</b> Monday. Guna <b>at</b> dengan jam: <b>at</b> 7 o’clock.', 'Use <b>on</b> with days: <b>on</b> Monday. Use <b>at</b> with clock times: <b>at</b> 7 o’clock.'] }, `
I play football ___ Saturday.|on|at/in/to
We go swimming ___ Sundays.|on|at/in/to
She has a music lesson ___ Tuesday.|on|at/in/to
I get up ___ 6 o’clock.|at|on/in/to
School starts ___ 7.30.|at|on/in/to
They watch a film ___ Friday.|on|at/in/to
Lunch is ___ 1 o’clock.|at|on/in/to
Today is Monday. Tomorrow is ___.|Tuesday|Sunday/Friday/Thursday
Today is Friday. Yesterday was ___.|Thursday|Saturday/Monday/Sunday
The day between Tuesday and Thursday is ___.|Wednesday|Friday/Monday/Sunday`);
  g('do2', {
    Do: ['<b>Do</b> + I / you / we / they.', '<b>Do</b> + I / you / we / they.'], Does: ['<b>Does</b> + he / she / it. Kata kerja kekal asas.', '<b>Does</b> + he / she / it. The verb stays in its base form.'], '*': ['Jawab pendek ikut soalan: Do you …? → Yes, I <b>do</b>. / No, I <b>don’t</b>.', 'The short answer matches the question: Do you …? → Yes, I <b>do</b>. / No, I <b>don’t</b>.'],
  }, `
___ you play football on Sunday?|Do|Does/Are/Is
___ she like painting?|Does|Do/Is/Are
___ they go swimming?|Do|Does/Are/Is
___ Adam ride his bike to school?|Does|Do/Is/Are
___ we have English today?|Do|Does/Is/Are
“Do you like fishing?” – “Yes, I ___.”|do|does/am/is
“Do you watch TV on Monday?” – “No, I ___.”|don’t|doesn’t/am not/isn’t
“Does she sing?” – “Yes, she ___.”|does|do/is/are`);
  g('there2', {
    'There is': ['Satu benda → <b>There is</b>.', 'One thing → <b>There is</b>.'], 'There are': ['Lebih daripada satu → <b>There are</b>.', 'More than one → <b>There are</b>.'], '*': ['Soalan: <b>Is there</b> a …? (satu) / <b>Are there</b> any …? (banyak).', 'Questions: <b>Is there</b> a …? (one) / <b>Are there</b> any …? (more than one).'],
  }, `
___ a sofa in the living room.|There is|There are/They are
___ two beds in my bedroom.|There are|There is/It is
___ a clock on the wall.|There is|There are/They are
___ three windows in the kitchen.|There are|There is/It is
___ a big tree in the garden.|There is|There are/They are
___ four chairs in the kitchen.|There are|There is/It is
___ a lamp in your bedroom?|Is there|Are there/There is
___ any flowers in the garden?|Are there|Is there/There are
“Is there a TV in the kitchen?” – “No, there ___.”|isn’t|aren’t/don’t
“How ___ doors are there?” – “There are five.”|many|much/old`);
  g('this2', {
    this: ['Satu, dekat → <b>this</b>.', 'One thing, near → <b>this</b>.'], these: ['Banyak, dekat → <b>these</b>.', 'More than one, near → <b>these</b>.'], That: ['Satu, jauh → <b>that</b>.', 'One thing, far away → <b>that</b>.'], Those: ['Banyak, jauh → <b>those</b>.', 'More than one, far away → <b>those</b>.'], This: ['Satu, dekat → <b>this</b>.', 'One thing, near → <b>this</b>.'], These: ['Banyak, dekat → <b>these</b>.', 'More than one, near → <b>these</b>.'], '*': ['trousers, shorts, glasses, socks sentiasa <b>jamak</b> → <b>are</b>.', 'trousers, shorts, glasses and socks are <b>plural</b> → <b>are</b>.'],
  }, `
Do you like ___ shirt? I am wearing it now.|this|these/those
I like ___ shoes. I am wearing them now.|these|this/that
(near) ___ is my cap.|This|These/Those
(near) ___ are my socks.|These|This/That
(far) ___ is my jacket on the other side of the road.|That|Those/These
(far) ___ are my shoes over there.|Those|That/This
My trousers ___ blue.|are|is/am
Her glasses ___ new.|are|is/am
His jacket ___ warm.|is|are/am`);
  g('wear2', {
    am: ['Sekarang: I <b>am</b> wearing.', 'Now: I <b>am</b> wearing.'], is: ['Sekarang: he / she <b>is</b> wearing.', 'Now: he / she <b>is</b> wearing.'], are: ['Sekarang: you / we / they <b>are</b> wearing.', 'Now: you / we / they <b>are</b> wearing.'], '*': ['Sekarang: am / is / are + kata kerja<b>+ing</b>.', 'Now: am / is / are + verb<b>+ing</b>.'],
  }, `
I ___ wearing a red cap.|am|is/are
She ___ wearing a blue dress.|is|am/are
They ___ wearing school shoes.|are|am/is
We ___ wearing jackets.|are|am/is
My brother ___ wearing shorts.|is|am/are
He is ___ a white shirt.|wearing|wear/wears
What are you ___?|wearing|wear/wears
“Are you wearing socks?” – “Yes, I ___.”|am|are/do`);
  g('can2', {
    can: ['Boleh → <b>can</b> + kata kerja asas.', 'Able to → <b>can</b> + base verb.'], 'can’t': ['Tidak boleh → <b>can’t</b> + kata kerja asas.', 'Not able to → <b>can’t</b> + base verb.'], '*': ['Selepas <b>can</b>, kata kerja kekal asas: tiada -s, tiada -ing.', 'After <b>can</b> the verb never changes: no -s, no -ing.'],
  }, `
A bird ___ fly.|can|can’t/is
A fish ___ swim.|can|can’t/are
An elephant ___ fly.|can’t|can/isn’t
A baby ___ drive a car.|can’t|can/isn’t
My sister can ___ a song.|sing|sings/singing
He can ___ very fast.|run|runs/running
I can’t ___ a horse.|ride|rides/riding
“Can you swim?” – “Yes, I ___.”|can|do/am
“Can she dance?” – “No, she ___.”|can’t|isn’t/don’t
___ your robot walk?|Can|Do/Are`);
  g('got2', {
    have: ['I / you / we / they → <b>have got</b>.', 'I / you / we / they → <b>have got</b>.'], has: ['He / she / it → <b>has got</b>.', 'He / she / it → <b>has got</b>.'], '*': ['Tidak ada: <b>haven’t got</b> (I, you, we, they) / <b>hasn’t got</b> (he, she, it).', 'Negative: <b>haven’t got</b> (I, you, we, they) / <b>hasn’t got</b> (he, she, it).'],
  }, `
I ___ got two eyes.|have|has/am
The robot ___ got four arms.|has|have/is
They ___ got brown hair.|have|has/are
She ___ got a small nose.|has|have/is
A snake ___ got legs.|hasn’t|haven’t/isn’t
We ___ got a car. We walk to school.|haven’t|hasn’t/aren’t
___ you got a pencil?|Have|Has/Are
___ he got a robot?|Has|Have/Is`);
  g('prep2', { '*': ['<b>behind</b> = di belakang · <b>in front of</b> = di hadapan · <b>next to</b> = di sebelah · <b>between</b> = di antara dua.', '<b>behind</b> = at the back · <b>in front of</b> = at the front · <b>next to</b> = beside · <b>between</b> = in the middle of two.'] }, `
Adam is at the back of the tree. He is ___ the tree.|behind|in front of/on/in
I can see the crab first, then the big rock. The crab is ___ the rock.|in front of|behind/in/under
The ball is on the left of the bag. It is ___ the bag.|next to|in/on/under
There is a boat, then a girl, then another boat. The girl is ___ the two boats.|between|in/on/under
The shell is inside the bucket. It is ___ the bucket.|in|on/behind/under
The hat is on top of the towel. It is ___ the towel.|on|in/behind/under
The dog is below the umbrella. It is ___ the umbrella.|under|on/in/between`);
  g('lets2', { '*': ['<b>Let’s</b> + kata kerja asas = Jom. Jawab: Good idea! / Sorry, I don’t want to.', '<b>Let’s</b> + base verb makes a suggestion. Answer: Good idea! / Sorry, I don’t want to.'] }, `
Let’s ___ to the beach!|go|goes/going/went
Let’s ___ a sandcastle.|make|makes/making/made
Let’s ___ for shells.|look|looks/looking/looked
“Let’s go swimming!” – “___”|Good idea!|You are welcome./It is a fish./I am eight.
“Let’s play football.” – “___”|Sorry, I am tired.|Good night./It is blue./She is my sister.
The sun is very hot. ___ sit under the umbrella.|Let’s|Do/Are/Is`);
  g('plur2', { '*': ['-s: cats · -es selepas s, sh, ch, x: boxes · y → ies: babies · Khas: child → children, foot → feet, tooth → teeth, mouse → mice.', '-s: cats · -es after s, sh, ch, x: boxes · y → ies: babies · Special: child → children, foot → feet, tooth → teeth, mouse → mice.'] }, `
one box, two ___|boxes|boxs/boxies/box
one bus, three ___|buses|buss/busies/bus
one dish, four ___|dishes|dishs/dishies/dish
one watch, two ___|watches|watchs/watchies/watch
one baby, two ___|babies|babys/babyes/baby
one story, five ___|stories|storys/storyes/story
one child, ten ___|children|childs/childes/childrens
one foot, two ___|feet|foots/feets/footes
one tooth, many ___|teeth|tooths/teeths/toothes
one mouse, three ___|mice|mouses/mices/mouse
one man, two ___|men|mans/mens/manes
one woman, three ___|women|womans/womens/womanes
one toy, six ___|toys|toies/toyes/toy
one dress, two ___|dresses|dresss/dressies/dress`);

  // ================= YEAR 3 =================
  g('q3', {
    What: ['Benda / perkara → <b>What</b>.', 'A thing → <b>What</b>.'], Who: ['Orang → <b>Who</b>.', 'A person → <b>Who</b>.'], Where: ['Tempat → <b>Where</b>.', 'A place → <b>Where</b>.'], When: ['Masa → <b>When</b>.', 'A time → <b>When</b>.'], Why: ['Sebab (because) → <b>Why</b>.', 'A reason (because) → <b>Why</b>.'], Whose: ['Milik siapa → <b>Whose</b>.', 'Who it belongs to → <b>Whose</b>.'], Which: ['Pilihan → <b>Which</b>.', 'A choice → <b>Which</b>.'], How: ['Cara → <b>How</b>.', 'The way something is done → <b>How</b>.'], 'How much': ['Harga → <b>How much</b>.', 'A price → <b>How much</b>.'], 'What time': ['Pukul berapa → <b>What time</b>.', 'The clock time → <b>What time</b>.'],
  }, `
___ do you live? – I live in Ipoh.|Where|When/Who/Why
___ do you get up? – I get up at six o’clock.|What time|Where/Who/Whose
___ is your favourite singer? – It’s Siti.|Who|Where/When/How
___ do you go to school? – I go to school by bus.|How|Who/Whose/What
___ is this mango? – It is two ringgit.|How much|Where/Who/When
___ bag is this? – It’s Farah’s bag.|Whose|Who/Where/When
___ are you wearing a jacket? – Because it is cold.|Why|Where/Who/Whose
___ is the match? – It is on Saturday.|When|Who/Whose/Which
___ do you do after school? – I play badminton.|What|Who/Where/Whose
___ do you want, the red one or the blue one? – The red one.|Which|Who/When/Where`);
  g('there3', { '*': ['Satu → There <b>is a</b>. Banyak → There <b>are some</b>. Tidak ada → There <b>aren’t any</b>.', 'One → There <b>is a</b>. More than one → There <b>are some</b>. None → There <b>aren’t any</b>.'] }, `
There ___ a hospital near my house.|is|are/have/has
There ___ two banks in this street.|are|is/have/has
There isn’t ___ cinema in our village.|a|an/some/many
There aren’t ___ taxis here today.|any|a/an/one
There are ___ children in the playground.|some|a/an/any
___ there a library in your town?|Is|Are/Do/Has
___ there any restaurants here?|Are|Is/Do/Have
“Is there a market near here?” – “Yes, there ___.”|is|are/does/has`);
  g('prep3', { '*': ['<b>opposite</b> = bertentangan · <b>between</b> = di antara dua · <b>next to</b> = di sebelah · <b>behind</b> = di belakang.', '<b>opposite</b> = facing, on the other side · <b>between</b> = in the middle of two · <b>next to</b> = beside · <b>behind</b> = at the back.'] }, `
The bank is on one side of the road and the school is on the other side. The bank is ___ the school.|opposite|in/on/under
From left to right: library, café, bank. The café is ___ the library and the bank.|between|opposite/in/on
From left to right: library, café, bank. The library is ___ the café.|next to|between/in/on
The car park is at the back of the cinema. It is ___ the cinema.|behind|in front of/on/between
We are waiting ___ the bus stop.|at|on/in/between
She is studying ___ the library.|in|on/between/under`);
  g('some3', {
    some: ['Ayat positif → <b>some</b>.', 'Positive sentence → <b>some</b>.'], any: ['Ayat negatif / soalan → <b>any</b>.', 'Negative sentence or question → <b>any</b>.'], a: ['Satu benda, bunyi konsonan → <b>a</b>.', 'One thing, consonant sound → <b>a</b>.'], an: ['Satu benda, bunyi vokal → <b>an</b>.', 'One thing, vowel sound → <b>an</b>.'],
  }, `
There is ___ juice in the fridge.|some|any/a/an
We have ___ grapes.|some|any/a/an
There isn’t ___ milk.|any|some/a/an
We haven’t got ___ tomatoes.|any|some/a/an
Are there ___ onions in the bag?|any|a/an/one
I’d like ___ orange, please.|an|a/some/any
She is eating ___ sandwich.|a|an/some/any
There is ___ egg on the plate.|an|a/some/any
I am thirsty. I want ___ water.|some|a/an/any
There aren’t ___ noodles in my bowl.|any|some/a/an`);
  g('was3', {
    was: ['Dahulu: I / he / she / it → <b>was</b>.', 'Past: I / he / she / it → <b>was</b>.'], were: ['Dahulu: you / we / they → <b>were</b>.', 'Past: you / we / they → <b>were</b>.'], 'wasn’t': ['was + not → <b>wasn’t</b>.', 'was + not → <b>wasn’t</b>.'], 'weren’t': ['were + not → <b>weren’t</b>.', 'were + not → <b>weren’t</b>.'], '*': ['Dahulu ada: There <b>was</b> (satu) / There <b>were</b> (banyak).', 'In the past: There <b>was</b> (one) / There <b>were</b> (more than one).'],
  }, `
I ___ at home yesterday.|was|were/am
She ___ ill last week.|was|were/is
They ___ at the zoo last Sunday.|were|was/are
We ___ very happy yesterday.|were|was/are
It ___ rainy last night.|was|were/is
My parents ___ at work yesterday.|were|was/are
“Were you at school yesterday?” – “No, I ___.”|wasn’t|weren’t/didn’t
“Were they in the park?” – “No, they ___.”|weren’t|wasn’t/didn’t
There ___ a big tree here ten years ago.|was|were/is
There ___ many fish in the river long ago.|were|was/are
___ you tired last night?|Were|Was/Did`);
  g('own3', { '*': ['Milik seseorang → nama + <b>’s</b>: Ali<b>’s</b> bag. He → <b>his</b>, she → <b>her</b>, we → <b>our</b>, they → <b>their</b>, it → <b>its</b>.', 'Something belongs to a person → name + <b>’s</b>: Ali<b>’s</b> bag. He → <b>his</b>, she → <b>her</b>, we → <b>our</b>, they → <b>their</b>, it → <b>its</b>.'] }, `
This hat belongs to Ali. It is ___ hat.|Ali’s|Ali/Alis/Ali is
This car belongs to my uncle. It is my ___ car.|uncle’s|uncle/uncles/uncle is
My aunt is a doctor. ___ hospital is in Penang.|Her|His/Their/Its
My uncle is a farmer. ___ farm is big.|His|Her/Their/Its
We are firefighters. This is ___ fire engine.|our|her/his/its
The pilots are here. ___ plane is ready.|Their|His/Her/Its
The dog is happy. It is wagging ___ tail.|its|it’s/her/their
“Whose bag is this?” – “It’s ___.”|Farah’s|Farah/Farahs/to Farah`);
  g('date3', { '*': ['<b>in</b> + bulan · <b>on</b> + tarikh / hari · <b>at</b> + jam. Nombor ordinal: 1st first, 2nd second, 3rd third, 5th fifth.', '<b>in</b> + month · <b>on</b> + date / day · <b>at</b> + clock time. Ordinal numbers: 1st first, 2nd second, 3rd third, 5th fifth.'] }, `
My birthday is ___ March.|in|on/at/to
Malaysia’s National Day is ___ 31st August.|on|in/at/to
Malaysia Day is on 16th ___.|September|August/June/May
January is the ___ month of the year.|first|one/last/second
March is the ___ month of the year.|third|three/second/fourth
2nd = ___|second|two/third/twond
5th = ___|fifth|five/fiveth/fourth
It is ___ today. Take your umbrella.|rainy|rain/rains/sun
Let’s fly our kites. It is ___.|windy|wind/winds/snow
What’s the ___ like today? – It’s sunny.|weather|month/date/day`);
  g('comp3', { '*': ['Membandingkan dua benda: pendek → <b>-er than</b> (taller than); panjang → <b>more … than</b>.', 'Comparing two things: short word → <b>-er than</b> (taller than); long word → <b>more … than</b>.'] }, `
A tiger is ___ than a cat.|bigger|big/biggest/more big
A snail is ___ than a goat.|slower|slow/slowest/more slow
A giraffe is ___ than a monkey.|taller|tall/tallest/more tall
A shark is more ___ than a snail.|dangerous|danger/dangerouser/dangerously
A butterfly is ___ than a bird.|lighter|light/lightest/more light
My bag is heavier ___ your bag.|than|then/from/of
A river is ___ than a stream.|longer|long/longest/more long
This puzzle is ___ than that one.|easier|easy/easyer/easiest`);

  // ================= YEAR 4 =================
  g('nat4', { '*': ['Negara → warganegara: Malaysia → Malaysian, Japan → Japanese, Turkey → Turkish.', 'Country → nationality: Malaysia → Malaysian, Japan → Japanese, Turkey → Turkish.'] }, `
Yuki is from Japan. She is ___.|Japanese|Japan/Japanian/Japanish
I am from Malaysia. I am ___.|Malaysian|Malaysia/Malaysish/Malaysese
Emre is from Turkey. He is ___.|Turkish|Turkey/Turkeyan/Turkese
Lucas is from Brazil. He is ___.|Brazilian|Brazil/Brazilese/Brazilish
Putri is from Indonesia. She is ___.|Indonesian|Indonesia/Indonesish/Indonese
Where ___ you from?|are|do/is/does
Where ___ she from?|is|does/are/do
What language do you ___ at home?|speak|speaks/speaking/spoke
“Nice to meet you.” – “___”|Nice to meet you, too.|I’m from there./No, thank you./It is mine.
“How do you spell your name?” – “___”|A-I-N-A.|I am ten./I’m fine./In Kuantan.`);
  g('freq4', { '*': ['100% always · usually · often · sometimes · never 0%. Letak <b>sebelum</b> kata kerja, tetapi <b>selepas</b> am / is / are.', '100% always · usually · often · sometimes · never 0%. Put it <b>before</b> the verb, but <b>after</b> am / is / are.'] }, `
I brush my teeth every single day. I ___ brush my teeth.|always|never/sometimes/rarely
He doesn’t eat meat at all. He ___ eats meat.|never|always/often/usually
Sara goes swimming one or two times a month. She ___ goes swimming.|sometimes|never/always/every
Which sentence is correct?|She is always happy.|She always is happy./Always is she happy./She is happy always is.
Which sentence is correct?|I usually walk to school.|I walk usually to school./Usually walk I to school./I am usually walk to school.
Which sentence is correct?|They are never late.|They never are late./They late are never./Never late they are.
How ___ do you play badminton? – Twice a week.|often|many/much/long
I have music lessons ___ a week, on Monday and Friday.|twice|once/two/second`);
  g('time4', {
    in: ['<b>in</b> + bulan, tahun, musim, the morning / afternoon / evening.', '<b>in</b> + month, year, season, the morning / afternoon / evening.'], on: ['<b>on</b> + hari dan tarikh.', '<b>on</b> + days and dates.'], at: ['<b>at</b> + jam, night, the weekend.', '<b>at</b> + clock times, night, the weekend.'],
  }, `
School finishes ___ half past one.|at|in/on
I do my homework ___ the evening.|in|at/on
We visit our grandparents ___ Sundays.|on|at/in
My birthday is ___ July.|in|at/on
Owls hunt ___ night.|at|in/on
The party is ___ 12th May.|on|at/in
I was born ___ 2016.|in|at/on
We have breakfast ___ the morning.|in|at/on
The film starts ___ 8.15.|at|in/on
Farah has a test ___ Wednesday morning.|on|at/in`);
  g('past4', { '*': ['Masa lampau: kata kerja biasa + <b>-ed</b>; kata kerja khas berubah (go → went). Selepas <b>did / didn’t</b>, guna kata kerja asas.', 'Past time: regular verbs add <b>-ed</b>; irregular verbs change (go → went). After <b>did / didn’t</b>, use the base verb.'] }, `
We ___ to Melaka last year.|went|go/goes/goed
She ___ her grandmother last week.|visited|visit/visits/visiting
I ___ see you at the party last night.|didn’t|don’t/wasn’t/doesn’t
___ you watch the match yesterday?|Did|Do/Were/Are
He ___ a letter two days ago.|wrote|write/writed/writes
They didn’t ___ their lunch yesterday.|eat|ate/eats/eaten
Where did you ___ last weekend?|go|went/goes/going
“Did she win?” – “Yes, she ___.”|did|does/was/win
My father ___ this house ten years ago.|built|build/builded/builds
I ___ my homework before dinner yesterday.|finished|finish/finishes/finishing`);
  g('going4', { '*': ['Rancangan masa depan: am / is / are + <b>going to</b> + kata kerja asas.', 'A plan for the future: am / is / are + <b>going to</b> + base verb.'] }, `
We are ___ visit my aunt tomorrow.|going to|go to/going/will to
She ___ going to buy a new baju kurung.|is|are/am/does
They ___ going to watch the fireworks.|are|is/am/do
I ___ going to make a card for my mother.|am|is/are/do
He is going to ___ the house.|decorate|decorates/decorated/decorating
Are you going to ___ to the parade?|come|comes/came/coming
What ___ you going to wear tomorrow?|are|do/is/did
She isn’t going to ___ a cake.|bake|bakes/baked/baking
Hari Merdeka is on the thirty-___ of August.|first|one/oneth/once
My sister’s birthday is on the ___ of June.|third|three/threeth/thrice`);
  g('quant4', {
    much: ['Tidak boleh dikira (sugar, water) → <b>much</b>.', 'Cannot be counted (sugar, water) → <b>much</b>.'], many: ['Boleh dikira (eggs, apples) → <b>many</b>.', 'Can be counted (eggs, apples) → <b>many</b>.'], some: ['Ayat positif / tawaran → <b>some</b>.', 'Positive sentence or offer → <b>some</b>.'], any: ['Negatif / soalan → <b>any</b>.', 'Negative or question → <b>any</b>.'], '*': ['Benda tidak boleh dikira memakai bekas: a <b>bottle</b> of water, a <b>loaf</b> of bread.', 'We use a container or part for uncountable things: a <b>bottle</b> of water, a <b>loaf</b> of bread.'],
  }, `
How ___ sugar do you need?|much|many/any
How ___ eggs are there?|many|much/any
How ___ water do you drink every day?|much|many/some
How ___ sandwiches do you want?|many|much/any
There isn’t ___ butter in the fridge.|any|some/many
There is ___ honey in the jar.|some|any/many
We haven’t got ___ vegetables.|any|some/much
I bought a ___ of bread.|loaf|bottle/glass
Can I have a ___ of water, please?|glass|loaf/slice
Would you like a ___ of cake?|slice|bottle/cup`);
  g('dir4', { '*': ['Arahan jalan: Go straight · Turn left / right · Cross the road. Pengangkutan: <b>by</b> bus, tetapi <b>on</b> foot.', 'Directions: Go straight · Turn left / right · Cross the road. Transport: <b>by</b> bus, but <b>on</b> foot.'] }, `
I go to school ___ bus.|by|on/in/with
We go to the shop ___ foot.|on|by/in/with
___ left at the traffic lights.|Turn|Cross/Take off/Stop at
Go ___ until you see the mosque.|straight|street/strong/stretch
___ the road at the zebra crossing.|Cross|Turn/Fly/Sail
“___ is the bus station?” – “It’s next to the bank.”|Where|When/Who/Why
“Excuse me. How do I get to the library?” – “___”|Go straight and turn right.|It opens at nine./I like reading./Yes, I do.
When the traffic light is red, cars must ___.|stop|go/fly/hurry`);
  g('obj4', { '*': ['Selepas kata kerja: I → <b>me</b>, he → <b>him</b>, she → <b>her</b>, we → <b>us</b>, they → <b>them</b>, it → <b>it</b>.', 'After the verb: I → <b>me</b>, he → <b>him</b>, she → <b>her</b>, we → <b>us</b>, they → <b>them</b>, it → <b>it</b>.'] }, `
Mum is busy. Let’s help ___.|her|she/him/hers
My brother is washing the car. I am helping ___.|him|he/her/his
The plates are dirty. Please wash ___.|them|they/it/their
The floor is wet. Please dry ___.|it|them/its/him
We can’t carry this table. Can you help ___?|us|we/our/them
I can’t reach the shelf. Can you help ___?|me|I/my/mine
You ___ to do your homework before you play. It’s a rule.|have|has/are/can
He ___ to tidy his room every Saturday.|has|have/is/can
“Can you help me, please?” – “___”|Sure. What can I do?|It’s a broom./I’m ten years old./At six o’clock.`);
  g('sup4', { '*': ['Dua benda → <b>-er than / more</b>. Tiga atau lebih → <b>the -est / the most</b>. Khas: good–better–best, bad–worse–worst.', 'Two things → <b>-er than / more</b>. Three or more → <b>the -est / the most</b>. Special: good–better–best, bad–worse–worst.'] }, `
The blue whale is the ___ animal in the world.|largest|larger/large/most large
The cheetah is the ___ land animal.|fastest|faster/fast/most fast
A dolphin is ___ than a penguin.|bigger|big/biggest/more big
A bear is ___ than an owl.|heavier|heavy/heaviest/heavyer
Orangutans are ___ intelligent than fish.|more|most/much/many
This is the ___ beautiful bird in the park.|most|more/much/very
My drawing is good, but yours is ___.|better|gooder/best/more good
Today is the ___ day of my life! I lost my cat.|worst|worse/bad/baddest
Mount Everest is the ___ mountain in the world.|highest|higher/high/most high
Aina is the tallest girl ___ the class.|in|at/than/from`);
  g('active4', { '*': ['Selepas <b>like, love, enjoy, good at</b> → kata kerja + <b>-ing</b>. Sekarang → is / are + -ing. Setiap hari → kata kerja biasa.', 'After <b>like, love, enjoy, good at</b> → verb + <b>-ing</b>. Now → is / are + -ing. Every day → present simple.'] }, `
I enjoy ___ badminton.|playing|play/plays/played
She is good at ___.|running|run/runs/ran
He loves ___ in the hills.|hiking|hikes/hiked/to hiking
Look! Our team ___ winning.|is|are being/do/does
They ___ volleyball every Friday.|play|are playing/plays/playing
Be quiet! The coach ___ now.|is speaking|speaks/speak/speaking
We usually ___ to school, but today we are walking.|cycle|are cycling/cycles/cycling
Do you like ___?|swimming|swims/swam/to swimming`);
  g('should4', {
    should: ['Nasihat baik → <b>should</b> + kata kerja asas.', 'Good advice → <b>should</b> + base verb.'], 'shouldn’t': ['Tidak elok dibuat → <b>shouldn’t</b> + kata kerja asas.', 'A bad idea → <b>shouldn’t</b> + base verb.'], '*': ['Tanya: What’s the matter? Jawab: I’ve got a … Nasihat: You should + kata kerja asas.', 'Ask: What’s the matter? Answer: I’ve got a … Advice: You should + base verb.'],
  }, `
You have a toothache. You ___ see a dentist.|should|shouldn’t/can’t
You have a fever. You ___ play in the rain.|shouldn’t|should/must
You have a cough. You ___ drink warm water.|should|shouldn’t/can’t
You have a stomachache. You ___ eat a lot of ice cream.|shouldn’t|should/must
She is tired. She should ___ to bed early.|go|goes/going/went
He should ___ some medicine.|take|takes/taking/took
“What’s the ___?” – “I’ve got a headache.”|matter|name/time/weather
I’ve ___ a sore throat.|got|get/getting/gets
Amir cut his finger. He should put a ___ on it.|bandage|blanket/bottle/basket
“I’ve got a cold.” – “___”|I hope you feel better soon.|Congratulations!/You’re welcome./Happy birthday!`);

  // ================= YEAR 5 =================
  g('city5', { '*': ['Bandingkan dua tempat: <b>-er than / more … than</b>. Sama → <b>as … as</b>.', 'Comparing two places: <b>-er than / more … than</b>. The same → <b>as … as</b>.'] }, `
Kuala Lumpur is ___ than my village.|busier|busy/busyer/busiest
The village is ___ than the city.|quieter|quiet/quietest/most quiet
The new stadium is more ___ than the old one.|modern|moderner/modernest/modernly
Living in the city is more ___ than living in the village.|expensive|expensiver/expensivest/expense
This street is as wide ___ that street.|as|than/so/like
Buses are ___ than trains on this route. They take longer.|slower|slow/slowest/more slow
There ___ a lot of shops in this town.|are|is/has/have
There isn’t ___ museum in our town.|a|an/some/many
The air in the mountains is ___ than the air in the city.|cleaner|clean/cleanest/more clean
The traffic today is ___ than yesterday. We are late!|worse|bad/badder/worst`);
  g('present5', { '*': ['Tabiat / fakta → present simple (he <b>goes</b>). Sekarang (now, at the moment, look!) → present continuous (he <b>is going</b>).', 'Habit or fact → present simple (he <b>goes</b>). Now (now, at the moment, look!) → present continuous (he <b>is going</b>).'] }, `
My brother ___ History at the moment.|is studying|studies/study/studied
We ___ Science on Mondays.|have|are having/has/having
Listen! Someone ___ the piano.|is playing|plays/play/played
Water ___ at 100°C.|boils|is boiling/boil/boiling
Shh! The pupils ___ a test now.|are taking|take/takes/took
She ___ to school by bus every day.|goes|is going/go/going
He ___ a dictionary now because he doesn’t know the word.|is using|uses/use/used
I ___ understand this word. Can you help me?|don’t|doesn’t/am not/didn’t to
My teacher ___ in Kuching. That is her home.|lives|live/living/to live
Why ___ you laughing? What’s so funny?|are|do/does/did`);
  g('wild5', { '*': ['Yang paling → <b>the -est / the most</b>. Kebolehan sekarang → <b>can</b>; dahulu → <b>could</b>.', 'The top one → <b>the -est / the most</b>. Ability now → <b>can</b>; in the past → <b>could</b>.'] }, `
The giraffe is the ___ animal in the world.|tallest|taller/tall/most tall
The Malayan tiger is one of the most ___ animals in our country.|endangered|endangerest/more endangered/endanger
Penguins ___ fly, but they can swim very well.|can’t|can/couldn’t/aren’t
Dinosaurs ___ walk, but they couldn’t drive!|could|can/couldn’t/are
How ___ can a cheetah run?|fast|fastly/faster/speed
How ___ is an elephant? – About 5,000 kg.|heavy|tall/long/old
Which animal is ___, a mouse or an elephant?|bigger|biggest/big/most big
We must ___ the rainforest.|protect|protects/protecting/protected
Turtles lay ___ eggs on the beach.|their|there/they/them
An owl can turn ___ head very far round.|its|it’s/it/their`);
  g('quant5', { '*': ['<b>much / a little</b> + tidak boleh dikira · <b>many / a few</b> + boleh dikira · <b>a lot of</b> + kedua-duanya. Selepas like / hate / don’t mind → <b>-ing</b>.', '<b>much / a little</b> + uncountable · <b>many / a few</b> + countable · <b>a lot of</b> + both. After like / hate / don’t mind → <b>-ing</b>.'] }, `
You shouldn’t drink too ___ sweet tea.|much|many/few/lots
You shouldn’t eat too ___ sweets.|many|much/little/lot
There are a ___ apples left – only three.|few|little/much/lot
There is a ___ milk left. We need to buy more.|little|few/many/lot
He eats a ___ of vegetables, so he is healthy.|lot|much/many/few
I don’t mind ___ breakfast for my family.|making|make/makes/made
She hates ___ up late.|getting|get/gets/got
My father enjoys ___ in the morning.|jogging|jog/jogs/jogged
Fast food has too ___ salt.|much|many/few/a
How ___ hours do you sleep every night?|many|much/long/often`);
  g('past5', { '*': ['Kata kerja lampau: go → <b>went</b>, win → <b>won</b>. Soalan / negatif: <b>did / didn’t</b> + kata kerja asas.', 'Past verbs: go → <b>went</b>, win → <b>won</b>. Questions and negatives: <b>did / didn’t</b> + base verb.'] }, `
Our team ___ the match last Saturday.|won|win/winned/wins
She ___ a gold medal in 2024.|got|get/getted/gets
He started playing badminton when he ___ six.|was|were/is/did
The referee ___ his whistle and the game began.|blew|blow/blowed/blows
They ___ train yesterday because it rained.|didn’t|don’t/weren’t/wasn’t
The goalkeeper ___ the ball with both hands.|caught|catch/catched/catches
___ the coach happy after the match?|Was|Did/Were/Is
At the ___ of ten, she joined the school team.|age|old/year/time
Azlan ran fast, ___ he didn’t win the race.|but|because/or/so that
The boys were thirsty, ___ they drank a lot of water.|so|but/because/or`);
  g('grow5', { '*': ['Soalan lampau: <b>When / Where did</b> + orang + kata kerja asas. Lahir: <b>was / were born</b>.', 'Past question: <b>When / Where did</b> + person + base verb. Birth: <b>was / were born</b>.'] }, `
When ___ you born?|were|did/are/was
She ___ born in Kota Bharu.|was|did/were/is
Where did your grandmother ___ up?|grow|grew/grows/growing
What did he ___ at school?|study|studied/studies/studying
When ___ your parents meet?|did|were/do/was
“Did you live in Kuching?” – “No, I ___.”|didn’t|wasn’t/don’t/haven’t
What does she ___ like? – She is tall with curly hair.|look|looks/looking/looked
What is he like? – He is kind and ___.|generous|a beard/brown hair/tall man
He has got ___.|short straight hair|hair short straight/short hair straight/hair straight short
My uncle ___ got a beard and a moustache.|has|is/have/does`);
  g('future5', { '*': ['Rancangan → <b>be going to</b>. Ramalan / janji / keputusan segera → <b>will</b> + kata kerja asas.', 'Plan → <b>be going to</b>. Prediction, promise or quick decision → <b>will</b> + base verb.'] }, `
We ___ going to fly to Sabah next month.|are|is/will/do
She is going to ___ a tent.|bring|brings/bringing/brought
“The bag is heavy.” – “I ___ help you.”|will|am going/do/did
I promise I ___ send you a postcard.|will|am/do/did
Look at those black clouds! It ___ rain.|is going to|goes to/going to/rains
They ___ stay in a hotel. They are going to camp.|aren’t going to|don’t going to/isn’t going to/not going to
What ___ you going to pack?|are|will/do/did
I think we ___ sunscreen. It’s very sunny.|need|needs/needing/are need
Will you ___ me at the airport?|meet|meets/met/meeting
Don’t worry. We ___ be late.|won’t|don’t/aren’t/didn’t`);
  g('conn5', {
    and: ['Menambah maklumat → <b>and</b>.', 'Adding information → <b>and</b>.'], but: ['Bertentangan → <b>but</b>.', 'Showing a contrast → <b>but</b>.'], because: ['Memberi sebab → <b>because</b>.', 'Giving a reason → <b>because</b>.'], so: ['Memberi akibat → <b>so</b>.', 'Giving a result → <b>so</b>.'], or: ['Pilihan → <b>or</b>.', 'Giving a choice → <b>or</b>.'], when: ['Masa sesuatu berlaku → <b>when</b>.', 'The time something happens → <b>when</b>.'], '*': ['Urutan cerita: First → Then / Next → After that → Finally.', 'Story order: First → Then / Next → After that → Finally.'],
  }, `
I like tea, ___ I don’t like coffee.|but|because/or/so
He stayed at home ___ he was ill.|because|but/so/or
It was hot, ___ we went swimming.|so|because/but/or
Would you like juice ___ water?|or|but/so/because
She bought bread ___ milk at the shop.|and|but/so/because
I was sleeping ___ you phoned me.|when|or/so/but
The film was long ___ it was boring, too.|and|or/so/because
He was hungry ___ he didn’t eat breakfast.|because|so/but/or
___, wash the rice. Then, cook it.|First|Finally/But/Because
First we cut the paper. Then we glued it. ___, we painted it.|Finally|First/Because/But`);
  g('punct5', { '*': ['Huruf besar: awal ayat, nama khas, I, hari, bulan. Akhir ayat: titik (.) atau tanda soal (?).', 'Capital letters: start of a sentence, names, I, days, months. End of a sentence: full stop (.) or question mark (?).'] }, `
Which sentence is correct?|We visited Penang in June.|we visited penang in june./We visited penang in June./We visited Penang in june
Which sentence is correct?|Where do you live?|Where do you live./where do you live?/Where do You live!
Which sentence is correct?|My friend and I like English.|My friend and i like English./My friend and I like english./my friend and I like English
Which sentence is correct?|I bought eggs, milk and rice.|I bought, eggs milk and rice./I bought eggs milk, and, rice./i bought eggs, milk and rice.
Which sentence is correct?|That is Sarah’s book.|That is Sarahs book./That is sarah’s book./That is Sarahs’ Book.
Which sentence is correct?|She can’t swim.|She cant swim./She ca’nt swim./She cant’ swim.
How do you start an email to your friend?|Hi Aiman,|To whom it may concern,/The end,/Bye for now,
How do you end an email to your friend?|See you soon,|Dear Sir,/Once upon a time,/Chapter one,`);

  // ================= YEAR 6 =================
  g('pcont6', {
    was: ['I / he / she / it → <b>was</b> + -ing.', 'I / he / she / it → <b>was</b> + -ing.'], were: ['You / we / they → <b>were</b> + -ing.', 'You / we / they → <b>were</b> + -ing.'], when: ['<b>when</b> + kejadian pendek (past simple).', '<b>when</b> + the short action (past simple).'], While: ['<b>While</b> + kejadian panjang (was / were + -ing).', '<b>While</b> + the long action (was / were + -ing).'], '*': ['Kejadian panjang: <b>was / were + -ing</b>. Kejadian pendek yang mencelah: <b>past simple</b>.', 'The long action: <b>was / were + -ing</b>. The short action that interrupts: <b>past simple</b>.'],
  }, `
I was sleeping when the fire alarm ___.|rang|ring/was ringing/rings
We ___ dinner when the lights went out.|were having|had been/have/was having
She was crossing the road when she ___ the accident.|saw|sees/was seeing/see
He was cooking ___ he smelled smoke.|when|while/because of/during
___ we were driving home, a tree fell on the road.|While|During/So/But
They ___ watching TV when the ground began to shake.|were|was/are/did
The paramedic ___ helping the injured man when the police came.|was|were/is/did
What ___ you doing at 8 o’clock last night?|were|did/was/are
It ___ raining heavily, so the river flooded.|was|were/did/is
While I was running, I ___ over.|fell|fall/was falling/falling`);
  g('used6', { '*': ['Tabiat dahulu yang sudah berhenti: <b>used to</b> + kata kerja asas. Negatif / soalan: <b>didn’t use to / Did … use to</b>.', 'A past habit that has stopped: <b>used to</b> + base verb. Negative and question: <b>didn’t use to / Did … use to</b>.'] }, `
My grandfather ___ walk ten kilometres to school.|used to|use to/uses to/using to
People used to ___ letters by hand.|write|wrote/writing/writes
They didn’t ___ have mobile phones.|use to|used to/using to/uses to
Did you ___ live in Taiping?|use to|used to/using to/uses to
There used to ___ a well behind our house.|be|is/was/being
Women used to ___ water from the river.|carry|carried/carrying/carries
We ___ to have a black-and-white TV. Now we have a colour TV.|used|use/uses/using
“Did people use to have computers in 1900?” – “No, they ___.”|didn’t|don’t/weren’t/used`);
  g('word6', { '*': ['Akhiran membentuk kata nama orang: act → act<b>or</b>, teach → teach<b>er</b>, science → scient<b>ist</b>. Awalan <b>un-</b> = tidak.', 'Endings make words for people: act → act<b>or</b>, teach → teach<b>er</b>, science → scient<b>ist</b>. The prefix <b>un-</b> means not.'] }, `
A person who acts in films is an ___.|actor|acter/actist/acting
A person who paints pictures is a ___.|painter|paintor/paintist/painting
A person who plays the piano is a ___.|pianist|pianer/pianor/pianoman
A person who studies science is a ___.|scientist|sciencer/scienceist/scienter
A person who drives a bus is a bus ___.|driver|drivor/drivist/driving
A person who writes news stories is a ___.|journalist|journaler/journalor/journaling
A person who directs a film is a ___.|director|directer/directist/directing
A person who invents things is an ___.|inventor|inventer/inventist/inventing
The opposite of happy is ___.|unhappy|dishappy/inhappy/happyless
The opposite of kind is ___.|unkind|diskind/inkind/kindly
Someone who is always careful is not ___.|careless|carefull/uncare/caring
She sings ___.|beautifully|beautiful/beauty/beautifuly`);
  g('must6', {
    must: ['Wajib / peraturan → <b>must</b>.', 'It is a rule → <b>must</b>.'], 'mustn’t': ['Dilarang → <b>mustn’t</b>.', 'It is not allowed → <b>mustn’t</b>.'], 'don’t have to': ['Tidak perlu, tetapi boleh → <b>don’t have to</b>.', 'It is not necessary → <b>don’t have to</b>.'], should: ['Nasihat → <b>should</b>.', 'Advice → <b>should</b>.'], '*': ['Selepas must / should, guna kata kerja asas.', 'After must / should, use the base verb.'],
  }, `
You ___ wear a helmet on a motorcycle. It’s the law.|must|mustn’t/don’t have to
You ___ use your phone while you are driving. It’s dangerous.|mustn’t|must/don’t have to
Passengers ___ fasten their seat belts.|must|mustn’t/don’t have to
It’s Saturday. We ___ go to school today, but we can go to the library.|don’t have to|must/mustn’t
You ___ run across the road without looking.|mustn’t|must/don’t have to
Drivers must ___ at a red light.|stop|stops/to stop/stopping
Pedestrians should ___ the zebra crossing.|use|uses/to use/using
You look tired. You ___ rest before you drive.|should|mustn’t/don’t have to
Children ___ play near a railway track.|mustn’t|must/don’t have to
Entry is free. You ___ buy a ticket.|don’t have to|must/mustn’t`);
  g('cond6', { '*': ['<b>If</b> + present simple, … <b>will</b> + kata kerja asas. Jangan letak will selepas if.', '<b>If</b> + present simple, … <b>will</b> + base verb. Do not put will after if.'] }, `
If it ___ tomorrow, we will stay at home.|rains|will rain/rained/raining
If we plant more trees, the air ___ cleaner.|will be|is being/was/were
If you don’t water the plant, it ___.|will die|died/dies will/dying
We will miss the bus if we ___ hurry.|don’t|won’t/didn’t/aren’t
If people recycle, there ___ less rubbish.|will be|was/were/be
If she ___ hard, she will pass the test.|studies|will study/studied/studying
What will you do if you ___ your key?|lose|will lose/lost/losing
If you throw rubbish into the river, the fish ___.|will die|died/dying/die will
You will feel better if you ___ enough sleep.|get|will get/got/getting`);
  g('perf6', { '*': ['Pengalaman hingga sekarang: <b>have / has</b> + past participle (seen, been, eaten). <b>ever</b> dalam soalan; <b>never</b> = tidak pernah.', 'Experience up to now: <b>have / has</b> + past participle (seen, been, eaten). <b>ever</b> in questions; <b>never</b> = not at any time.'] }, `
I have never ___ a whale.|seen|saw/see/seeing
Have you ever ___ to Langkawi?|been|be/was/being
She ___ visited three countries.|has|have/is/did
They ___ never ridden a camel.|have|has/are/did
He has ___ sushi many times.|eaten|ate/eat/eating
“Have you ever flown in a helicopter?” – “No, I ___.”|haven’t|didn’t/don’t/hasn’t
“Has she finished her homework?” – “Yes, she ___.”|has|have/is/did
We have already ___ our suitcases.|packed|pack/packing/packs`);
  g('rel6', {
    who: ['Untuk <b>orang</b> → <b>who</b>.', 'For <b>people</b> → <b>who</b>.'], which: ['Untuk <b>benda / haiwan</b> → <b>which</b>.', 'For <b>things or animals</b> → <b>which</b>.'], where: ['Untuk <b>tempat</b> → <b>where</b>.', 'For <b>places</b> → <b>where</b>.'],
  }, `
A vet is a person ___ treats sick animals.|who|which/where
A library is a place ___ you can borrow books.|where|who/which
A kettle is a thing ___ boils water.|which|who/where
An architect is a person ___ designs buildings.|who|which/where
A hangar is a building ___ planes are kept.|where|who/which
The boy ___ lives next door is my classmate.|who|which/where
This is the bus ___ goes to the airport.|which|who/where
That is the restaurant ___ we had lunch yesterday.|where|who/which
I like stories ___ have happy endings.|which|who/where`);
  g('idiom6', { '*': ['Simpulan bahasa tidak diterjemah perkataan demi perkataan. Belajar maksud keseluruhannya.', 'An idiom does not mean what its single words say. Learn the meaning of the whole phrase.'] }, `
The test was <b>a piece of cake</b>. The test was ___.|very easy|very long/about food/very sweet
It is <b>raining cats and dogs</b>. It is ___.|raining heavily|raining a little/full of pets/very sunny
Ali is feeling <b>under the weather</b>. He is ___.|not very well|very happy/outside/cold and wet
Please <b>give me a hand</b>. Please ___.|help me|clap for me/wave to me/pay me
She is <b>over the moon</b> about her prize. She is ___.|very happy|very far away/very tired/very angry
<b>Practice makes ___.</b>|perfect|better/people/power
<b>Better late than ___.</b>|never|early/ever/after
<b>Actions speak louder than ___.</b>|words|songs/drums/people
<b>Many hands make light ___.</b>|work|lamps/day/bags
<b>Don’t judge a book by its ___.</b>|cover|pages/title/writer
<b>Where there is a will, there is a ___.</b>|way|won’t/wall/day`);
  g('syn6', { '*': ['<b>Sinonim</b> = maksud sama. <b>Antonim</b> = maksud berlawanan.', '<b>Synonym</b> = same meaning. <b>Antonym</b> = opposite meaning.'] }, `
Which word means the same as <b>big</b>?|large|tiny/thin/empty
Which word means the same as <b>begin</b>?|start|stop/finish/close
Which word means the same as <b>scared</b>?|frightened|excited/proud/bored
Which word means the same as <b>clever</b>?|smart|lazy/silly/rude
Which word means the same as <b>quick</b>?|fast|slow/heavy/calm
Which word means the same as <b>glad</b>?|happy|angry/sad/tired
Which word is the opposite of <b>ancient</b>?|modern|old/huge/dirty
Which word is the opposite of <b>borrow</b>?|lend|take/buy/keep
Which word is the opposite of <b>brave</b>?|cowardly|strong/bold/quick
Which word is the opposite of <b>polite</b>?|rude|kind/gentle/neat
Which word is the opposite of <b>arrive</b>?|leave|come/reach/visit
Which word is the opposite of <b>noisy</b>?|quiet|loud/busy/bright`);
  g('conn6', { '*': ['<b>although</b> = walaupun · <b>because</b> = sebab · <b>so</b> = jadi · <b>before / after / until</b> = masa · <b>unless</b> = kecuali jika.', '<b>although</b> = shows surprise or contrast · <b>because</b> = reason · <b>so</b> = result · <b>before / after / until</b> = time.'] }, `
___ it was raining, we went for a walk.|Although|Because/So/Until
The shirt was cheap, ___ it was very good.|but|because/or/until
Wait here ___ I come back.|until|although/because/so
Wash your hands ___ you eat.|before|although/until/but
He passed the test ___ he studied hard.|because|although/but/until
The road was flooded, ___ we couldn’t drive home.|so|because/although/until
___ breakfast, I went to school. First I ate, then I left.|After|Before/Until/Although
In ___ opinion, reading is fun.|my|me/I/mine
I agree with you ___ reading makes us smarter.|because|although/but/until
Which sentence ends a story best?|In the end, everyone was safe.|One sunny morning, we set off./First, we packed our bags./Suddenly, the sky went dark.`);

  // ================= Sentence building =================
  const ORDER = {
    1: ['I am seven years old.', 'This is my mother.', 'She has a red ball.', 'The cat is very small.', 'I like ice cream.', 'We are good friends.', 'He is my little brother.', 'It is a big elephant.', 'I can see two birds.', 'My bag is very heavy.', 'What is your name?', 'Where is my pencil?'],
    2: ['I play football on Saturday.', 'There is a clock on the wall.', 'She is wearing a blue dress.', 'The robot has got four arms.', 'My sister can swim very fast.', 'There are two beds in my bedroom.', 'We go to school by bus.', 'Do you like painting?', 'Can you ride a bike?', 'I have got brown eyes.', 'They are playing on the beach.', 'My shoes are behind the door.'],
    3: ['He brushes his teeth every morning.', 'There is a big hospital in Ipoh.', 'We were at the zoo yesterday.', 'My uncle is a police officer.', 'She is reading a book now.|She is now reading a book.', 'Tigers are bigger than cats.', 'There are some grapes on the table.', 'My birthday is in October.', 'What time do you get up?', 'It was very windy last night.', 'The bank is open on Monday.', 'He does not like onions.'],
    4: ['She always helps her mother at home.', 'We went to Melaka last weekend.', 'They are going to watch the fireworks.', 'How much sugar do you need?', 'The blue whale is the largest animal.', 'You should drink more water.', 'My brother enjoys playing badminton.', 'Where did you go last Sunday?', 'He has to feed the cat.', 'I was born in Johor Bahru.', 'Turn left at the traffic lights.', 'She did not see the film.'],
    5: ['Our team won the match last week.', 'Our village is very quiet at night.', 'We stayed inside because of the rain.', 'She is studying History at the moment.', 'We are going to visit Sabah next month.', 'When did your grandmother move here?', 'I do not mind making breakfast.', 'You should not eat too many sweets.', 'I will send you a postcard.', 'My aunt has got short curly hair.', 'What are you going to pack?', 'She was born in Kota Bharu.'],
    6: ['I was sleeping when the alarm rang.', 'My grandfather used to ride a bicycle.', 'You must wear a helmet on a motorcycle.', 'We will stay home if it rains.', 'Have you ever been to Langkawi?', 'A vet is a person who treats animals.', 'She has never seen a whale.', 'Many hands make light work.', 'You must not play near the railway.', 'People did not use to have computers.', 'What were you doing last night?', 'We should protect our planet.'],
  };

  // ================= Reading =================
  // [title, picture, text, [[question, answer, [wrong], where the answer is, KBAT?]]]
  const READ = {
    1: [
      ['My Cat', '🐱', 'This is my cat. Her name is Lily. She is white. Lily has blue eyes. She likes fish and milk. She sleeps under my bed. I love my cat.', [
        ['What is the cat’s name?', 'Lily', ['Lina', 'Milky'], '“Her name is Lily.”'], ['What colour is Lily?', 'White', ['Black', 'Brown'], '“She is white.”'],
        ['Where does Lily sleep?', 'Under the bed', ['On the chair', 'In a box'], '“She sleeps under my bed.”'], ['Lily is hungry. What can we give her?', 'Fish', ['A blue ball', 'A pencil'], '“She likes fish and milk.”', 1]]],
      ['My School Bag', '🎒', 'I am Adam. I am in Year 1. I have a new bag. It is red. In my bag, I have three books, two pencils and a ruler. I have an apple too. My bag is heavy!', [
        ['Who has a new bag?', 'Adam', ['Adam’s sister', 'The teacher'], '“I am Adam … I have a new bag.”'], ['How many books are in the bag?', 'Three', ['Two', 'One'], '“I have three books.”'],
        ['What colour is the bag?', 'Red', ['Blue', 'Green'], '“It is red.”'], ['Which thing in the bag can Adam eat?', 'The apple', ['The ruler', 'The pencil'], 'An apple is a fruit. A ruler and a pencil are not food.', 1]]],
      ['At the Park', '🛝', 'It is Sunday. Siti is at the park with her father. She has a yellow kite. Her brother has a ball. A dog runs to the ball. “Come here, Max!” says a boy. Siti is happy.', [
        ['What day is it?', 'Sunday', ['Monday', 'Friday'], '“It is Sunday.”'], ['What does Siti have?', 'A kite', ['A ball', 'A bike'], '“She has a yellow kite.”'],
        ['Who has a ball?', 'Siti’s brother', ['Siti’s father', 'Siti'], '“Her brother has a ball.”'], ['Who is Max?', 'The dog', ['Siti’s father', 'Siti’s brother'], 'A dog runs to the ball, and the boy calls “Come here, Max!”', 1]]],
    ],
    2: [
      ['My House', '🏠', 'Hello! I am Farah. I live in a small blue house. There are two bedrooms, a kitchen and a living room. There is a big sofa in the living room. My favourite room is the kitchen because I like cooking with my grandmother. There is a mango tree in the garden.', [
        ['How many bedrooms are there?', 'Two', ['One', 'Three'], '“There are two bedrooms.”'], ['Where is the sofa?', 'In the living room', ['In the kitchen', 'In the garden'], '“There is a big sofa in the living room.”'],
        ['Why does Farah like the kitchen?', 'She likes cooking there.', ['It is blue.', 'There is a sofa in it.'], '“… because I like cooking with my grandmother.”'], ['Farah wants to pick a fruit. Where does she go?', 'To the garden', ['To the kitchen', 'To her bedroom'], 'The mango tree is in the garden.', 1]]],
      ['Robo the Robot', '🤖', 'Kumar has got a toy robot. Its name is Robo. Robo has got a square head and four long arms. It hasn’t got any hair. Robo can walk and dance, but it can’t swim. On Saturdays, Kumar and his friends play with Robo.', [
        ['How many arms has Robo got?', 'Four', ['Two', 'Three'], '“… four long arms.”'], ['What shape is Robo’s head?', 'Square', ['Round', 'Like a star'], '“… a square head.”'],
        ['When does Kumar play with Robo and his friends?', 'On Saturdays', ['On Sundays', 'Every day'], '“On Saturdays, Kumar and his friends play with Robo.”'], ['Where should Kumar <b>not</b> put Robo?', 'In a swimming pool', ['On the floor', 'On a table'], '“It can’t swim.” Water is not a good place for Robo.', 1]]],
      ['A Day at the Beach', '🏖️', 'Mei Ling is at the beach with her family. The sun is hot. Her father is sitting under an umbrella. Her brothers are making a big sandcastle. Mei Ling is looking for shells. She has got ten shells in her bucket. “Look, a crab!” she says. The crab runs into the sea.', [
        ['Who is under the umbrella?', 'Mei Ling’s father', ['Mei Ling’s brothers', 'Mei Ling'], '“Her father is sitting under an umbrella.”'], ['What are the brothers doing?', 'Making a sandcastle', ['Swimming', 'Looking for shells'], '“Her brothers are making a big sandcastle.”'],
        ['What is in the bucket?', 'Shells', ['A crab', 'Fish'], '“She has got ten shells in her bucket.”'], ['Why is Father under the umbrella?', 'Because the sun is hot', ['Because it is raining', 'Because he is looking for shells'], '“The sun is hot.” The umbrella keeps the sun off him.', 1]]],
    ],
    3: [
      ['Puan Salmah’s Day', '👩‍⚕️', 'Puan Salmah is a nurse. She works in a big hospital in Kuantan. She gets up at five o’clock every morning. She goes to work by bus because she hasn’t got a car. She helps doctors and looks after sick children. She sometimes works at night. She likes her job, but she is often tired.', [
        ['Where does Puan Salmah work?', 'In a hospital', ['In a school', 'On a bus'], '“She works in a big hospital in Kuantan.”'], ['How does she go to work?', 'By bus', ['By car', 'On foot'], '“She goes to work by bus.”'],
        ['What time does she get up?', 'At five o’clock', ['At six o’clock', 'At night'], '“She gets up at five o’clock every morning.”'], ['Why do you think she is often tired?', 'She gets up early and sometimes works at night.', ['She does not like her job.', 'She walks to work.'], 'The text says she gets up at five and sometimes works at night.', 1]]],
      ['The Lost Shoe', '👟', 'Yesterday it was very rainy. Hafiz was at the bus stop with his friends. There was a lot of water on the road. Suddenly, his left shoe was in the drain! His friend Ravi was quick. He was able to get the shoe with a long stick. The shoe was wet and dirty, but Hafiz was happy. “Thank you, Ravi!” he said.', [
        ['What was the weather like?', 'Rainy', ['Sunny', 'Windy'], '“Yesterday it was very rainy.”'], ['Where was the shoe?', 'In the drain', ['On the bus', 'Under the bus stop'], '“… his left shoe was in the drain!”'],
        ['What did Ravi use?', 'A long stick', ['An umbrella', 'His hand'], '“… get the shoe with a long stick.”'], ['What kind of friend is Ravi?', 'Helpful', ['Lazy', 'Unkind'], 'Ravi was quick to help Hafiz.', 1]]],
      ['Saturday Market', '🍉', 'Every Saturday there is a market near Priya’s house. Priya goes there with her mother. They buy some tomatoes, some onions and a big watermelon. The market is noisy, but the fruit is cheaper than the fruit at the supermarket. Priya carries the tomatoes. Her mother carries the watermelon because it is heavy.', [
        ['When is the market?', 'On Saturdays', ['On Sundays', 'Every day'], '“Every Saturday there is a market.”'], ['What don’t they buy?', 'Eggs', ['Onions', 'Tomatoes'], 'They buy tomatoes, onions and a watermelon. Eggs are not in the text.'],
        ['Why does Mother carry the watermelon?', 'It is heavy.', ['It is cheap.', 'It is noisy.'], '“… because it is heavy.”'], ['Why do they go to the market and not the supermarket?', 'The fruit costs less there.', ['It is quieter there.', 'It is open every day.'], '“The fruit is cheaper than the fruit at the supermarket.”', 1]]],
    ],
    4: [
      ['Helping at Home', '🧹', 'My name is Danish and I’m ten. Everyone in my family helps at home. I have to feed our two cats every morning and take out the rubbish on Mondays and Thursdays. My sister Hani waters the plants and sets the table. My parents cook together. Last Sunday, Hani was ill, so I did her chores, too. I was tired, but Hani made me a thank-you card. I’m going to keep it in my room.', [
        ['How often does Danish take out the rubbish?', 'Twice a week', ['Every day', 'Once a week'], 'Mondays and Thursdays = two times a week.'], ['Who sets the table?', 'Hani', ['Danish', 'Their parents'], '“My sister Hani waters the plants and sets the table.”'],
        ['Why did Danish water the plants last Sunday?', 'Hani was ill.', ['Hani was at school.', 'He likes plants.'], '“Hani was ill, so I did her chores, too.”'], ['How did Hani feel about Danish’s help?', 'Thankful', ['Angry', 'Bored'], 'She made him a thank-you card.', 1]]],
      ['The Orangutan', '🦧', 'Orangutans live in the rainforests of Borneo and Sumatra. They have long, strong arms and red-brown hair. They are the largest animals in the world that live in trees. They eat mostly fruit, but they also eat leaves and insects. Every evening an orangutan makes a new nest of leaves to sleep in. There aren’t many orangutans left because people cut down the forests.', [
        ['Where do orangutans live?', 'In rainforests', ['In deserts', 'In the sea'], '“Orangutans live in the rainforests of Borneo and Sumatra.”'], ['What is an orangutan’s main food?', 'Fruit', ['Insects', 'Fish'], '“They eat mostly fruit.”'],
        ['When does an orangutan make a new nest?', 'Every evening', ['Every year', 'Every morning'], '“Every evening an orangutan makes a new nest.”'], ['How can people help orangutans?', 'By protecting the forests', ['By cutting down trees', 'By building nests in towns'], 'They are in danger because people cut down the forests, so we must protect the forests.', 1]]],
      ['A Message from Suria', '💌', 'Hi Amy! Thank you for your present. I love the book! My party was great. Twelve friends came. We played games and ate satay and cake. Then my uncle played the guitar and we all sang. I’m sorry you had a fever. You should rest and drink a lot of water. I’m going to bring you some cake tomorrow after school. See you soon! Suria', [
        ['What present did Amy give Suria?', 'A book', ['A guitar', 'A cake'], '“Thank you for your present. I love the book!”'], ['Who played the guitar?', 'Suria’s uncle', ['Amy', 'Suria'], '“… my uncle played the guitar.”'],
        ['What is Suria going to do tomorrow?', 'Bring Amy some cake', ['Have a party', 'Go to the doctor'], '“I’m going to bring you some cake tomorrow.”'], ['Why didn’t Amy go to the party?', 'She was ill.', ['She was at school.', 'She forgot about it.'], '“I’m sorry you had a fever.”', 1]]],
    ],
    5: [
      ['Two Homes', '🏙️', 'Irfan lives in Kuala Lumpur, but he spends every school holiday in his grandparents’ village in Kelantan. In the city, his flat is on the fifteenth floor. The streets are busy and there is a lot of traffic, but the library is only five minutes away. In the village, life is slower. Irfan swims in the river and helps his grandfather in the garden. The village is quieter than the city, and at night he can see thousands of stars. “I need both places,” he says. “The city is exciting, but the village makes me calm.”', [
        ['When does Irfan go to the village?', 'In the school holidays', ['Every weekend', 'Every evening'], '“… he spends every school holiday in his grandparents’ village.”'], ['Which is true about the city?', 'The library is near Irfan’s flat.', ['The streets are quiet.', 'Irfan swims in the river there.'], '“… the library is only five minutes away.”'],
        ['What does Irfan do in the village?', 'He helps in the garden.', ['He goes to the library.', 'He watches traffic.'], '“… helps his grandfather in the garden.”'], ['Why can Irfan probably see more stars in the village?', 'There are fewer lights at night.', ['The village has tall flats.', 'There is more traffic.'], 'A city has many bright lights. A quiet village is darker, so stars are easier to see.', 1]]],
      ['Never Give Up', '🏸', 'When Lee Mei was seven, she couldn’t run well because she had weak lungs. Her doctor said, “You should do some exercise.” So her father bought her a cheap badminton racket. At first she lost every game. Sometimes she cried, but she practised for an hour every day after school. When she was eleven, she joined the school team. Last month she won a silver medal. “Losing taught me how to win,” she told the school newspaper.', [
        ['Why did Lee Mei start playing badminton?', 'Her doctor told her to exercise.', ['Her school had a team.', 'She wanted a medal.'], 'The doctor said, “You should do some exercise,” so her father bought a racket.'], ['How long did she practise each day?', 'One hour', ['Seven hours', 'Eleven minutes'], '“… she practised for an hour every day.”'],
        ['When did she join the school team?', 'When she was eleven', ['When she was seven', 'Last month'], '“When she was eleven, she joined the school team.”'], ['What does “Losing taught me how to win” mean?', 'She learned from her mistakes.', ['She likes losing.', 'Her teacher always won.'], 'She lost at first, kept practising and became better.', 1]]],
      ['Holiday Email', '⛺', 'Hi Jason, We’re going to go camping at Taman Negara next week! We’re going to stay for three nights. Dad has already bought a new tent because the old one had a hole. I’m going to take my camera. I hope I’ll see a hornbill! Mum says we need sunscreen, long socks and a torch. The long socks are for the leeches – yuck! There’s no phone signal in the forest, so I’ll write to you when I get home. Take care, Nabil', [
        ['How long is the trip?', 'Three nights', ['One week', 'One night'], '“We’re going to stay for three nights.”'], ['Why did Dad buy a new tent?', 'The old tent had a hole.', ['The old tent was lost.', 'The old tent was too big.'], '“… because the old one had a hole.”'],
        ['What does Nabil want to photograph?', 'A hornbill', ['A leech', 'A tent'], '“I’m going to take my camera. I hope I’ll see a hornbill!”'], ['Why can’t Nabil send messages during the trip?', 'There is no phone signal.', ['He will lose his phone.', 'He will be asleep.'], '“There’s no phone signal in the forest.”', 1]]],
    ],
    6: [
      ['The Night of the Flood', '🌧️', 'Last December, Aqilah was doing her homework when her neighbour shouted, “The river is rising!” Her father looked outside. Water was already covering the road. While her mother was packing food and blankets, Aqilah put the family’s important papers in a plastic bag. They walked to the school on the hill, where many families were staying. At midnight, a rescue boat brought an old man who lived alone near the river. Aqilah gave him her blanket. Two days later the water went down. Their house was full of mud, but everyone was safe.', [
        ['What was Aqilah doing when the neighbour shouted?', 'Her homework', ['Packing food', 'Sleeping'], '“Aqilah was doing her homework when her neighbour shouted.”'], ['Why did the families go to the school?', 'It was on higher ground.', ['They had lessons there.', 'It was near the river.'], 'The school was “on the hill”, so the water could not reach it.'],
        ['Why did Aqilah use a plastic bag?', 'To keep the papers dry', ['To carry food', 'To give to the old man'], 'Plastic keeps water out, and the papers were important.', 1], ['Which word best describes Aqilah?', 'Caring', ['Careless', 'Selfish'], 'She gave the old man her blanket.', 1]]],
      ['Grandfather’s School Days', '📜', 'My grandfather went to school in the 1960s. He used to walk four kilometres every morning with his friends because there wasn’t a school bus. He didn’t use to wear shoes on the way. He carried them so that they stayed clean! His classroom had wooden desks and no fans. Pupils used to write with pencils until they were in Year 4. After school he helped his father in the rice field. “We didn’t have much,” he says, “but we were never bored.” Today he uses a tablet to read the news, and he asks me for help!', [
        ['How did Grandfather go to school?', 'On foot', ['By bus', 'By bicycle'], '“He used to walk four kilometres every morning.”'], ['Why did he carry his shoes?', 'To keep them clean', ['They were too small.', 'They were heavy.'], '“He carried them so that they stayed clean!”'],
        ['What did he do after school?', 'He worked in the rice field.', ['He read the news.', 'He cleaned the classroom.'], '“After school he helped his father in the rice field.”'], ['What shows that Grandfather is still learning?', 'He uses a tablet and asks for help.', ['He walked to school.', 'He wrote with pencils.'], 'He uses new technology today and asks his grandchild for help.', 1]]],
      ['The Plastic-Free Canteen', '♻️', 'Pupils at a primary school in Sarawak noticed that their canteen threw away more than 200 plastic straws every day. They wrote a letter to the head teacher with a simple plan. First, the canteen stopped giving out straws. Next, pupils brought their own bottles and lunch boxes. Pupils who remembered got a stamp, and ten stamps earned a free fruit juice. After three months, the school’s rubbish was cut by half. “If one school can do this, every school can,” said Clara, who is twelve and started the project.', [
        ['What problem did the pupils notice?', 'Too many plastic straws were thrown away.', ['The canteen food was expensive.', 'There was no fruit juice.'], '“… threw away more than 200 plastic straws every day.”'], ['How many stamps did a pupil need for a free juice?', 'Ten', ['Three', 'Two hundred'], '“… ten stamps earned a free fruit juice.”'],
        ['Why did the school give stamps?', 'To encourage pupils to bring their own bottles', ['To pay for the straws', 'To teach pupils to write letters'], 'A reward makes pupils want to remember their bottles and lunch boxes.', 1], ['What is Clara’s message?', 'Other schools can do the same.', ['Only her school can do this.', 'Projects are too difficult for children.'], '“If one school can do this, every school can.”', 1]]],
    ],
  };

  // ================= HOTS / KBAT =================
  // [question, answer, [wrong], [steps EN], [steps BM]]
  const THINK = {
    1: [
      ['I am an animal. I have four legs. I say “meow”. What am I?', 'a cat', ['a bird', 'a fish', 'a duck'], ['Four legs: not a bird, a duck or a fish.', '“Meow” is the sound of a cat.'], ['Empat kaki: bukan burung, itik atau ikan.', '“Meow” ialah bunyi kucing.']],
      ['I am yellow and long. A monkey likes to eat me. What am I?', 'a banana', ['an apple', 'an egg', 'a carrot'], ['Yellow and long: not an apple or an egg.', 'A carrot is orange. So it is a banana.'], ['Kuning dan panjang: bukan epal atau telur.', 'Lobak merah berwarna jingga. Jadi, pisang.']],
      ['Which word is different?', 'apple', ['red', 'blue', 'green'], ['Red, blue and green are colours.', 'An apple is a fruit.'], ['Red, blue dan green ialah warna.', 'Apple ialah buah.']],
      ['Which word is different?', 'dog', ['pen', 'ruler', 'book'], ['Pen, ruler and book are school things.', 'A dog is an animal.'], ['Pen, ruler dan book ialah barang sekolah.', 'Dog ialah haiwan.']],
      ['Ali has 2 red balls and 3 blue balls. How many balls does Ali have?', 'five', ['two', 'three', 'six'], ['2 + 3 = 5', '5 is <b>five</b>.'], ['2 + 3 = 5', '5 ialah <b>five</b>.']],
      ['It is raining. What do you need?', 'an umbrella', ['a ruler', 'a cake', 'a kite'], ['Rain makes you wet.', 'An umbrella keeps you dry.'], ['Hujan membuat kita basah.', 'Payung (umbrella) melindungi kita.']],
      ['Siti is my mother’s mother. Who is she?', 'my grandmother', ['my sister', 'my father', 'my aunt'], ['Your mother’s mother is your grandmother.'], ['Ibu kepada ibu ialah nenek (grandmother).']],
      ['A bird can fly. A fish can swim. Which animal can fly <b>and</b> swim?', 'a duck', ['a cat', 'a rabbit', 'an elephant'], ['A duck has wings, so it can fly.', 'A duck also swims in the water.'], ['Itik ada sayap, jadi boleh terbang.', 'Itik juga berenang di air.']],
    ],
    2: [
      ['You cook in this room. There is a fridge here. Which room is it?', 'the kitchen', ['the bedroom', 'the bathroom', 'the garden'], ['We cook food in the kitchen.', 'The fridge keeps food cold.'], ['Kita memasak di dapur (kitchen).', 'Peti sejuk menyimpan makanan.']],
      ['Today is Wednesday. The party is in two days. When is the party?', 'on Friday', ['on Thursday', 'on Saturday', 'on Monday'], ['Wednesday → Thursday (1 day)', 'Thursday → Friday (2 days)'], ['Wednesday → Thursday (1 hari)', 'Thursday → Friday (2 hari)']],
      ['It is cold and rainy. What is best to wear?', 'a jacket', ['shorts', 'a cap', 'sunglasses'], ['Cold weather: you must keep warm.', 'A jacket is warm.'], ['Cuaca sejuk: badan perlu hangat.', 'Jacket menghangatkan badan.']],
      ['Which word is different?', 'sofa', ['shirt', 'dress', 'socks'], ['Shirt, dress and socks are clothes.', 'A sofa is furniture.'], ['Shirt, dress dan socks ialah pakaian.', 'Sofa ialah perabot.']],
      ['Tom can run. Tom can’t swim. Tom has got four legs and a tail. Tom is probably …', 'a cat', ['a boy', 'a fish', 'a bird'], ['A boy and a bird have two legs. A fish has no legs.', 'A cat has four legs and a tail.'], ['Boy dan bird ada dua kaki. Fish tiada kaki.', 'Cat ada empat kaki dan ekor.']],
      ['Adam is taller than Ben. Ben is taller than Raj. Who is the shortest?', 'Raj', ['Adam', 'Ben'], ['Tallest to shortest: Adam, Ben, Raj.', 'Raj is last.'], ['Dari tinggi ke rendah: Adam, Ben, Raj.', 'Raj paling rendah.']],
      ['You hear with these. You have got two. What are they?', 'ears', ['hands', 'eyes', 'feet'], ['We see with our eyes. We hear with our ears.'], ['Kita melihat dengan mata (eyes) dan mendengar dengan telinga (ears).']],
      ['“Can I borrow your pencil?” Your pencil is broken. What is the best answer?', 'Sorry, it is broken.', ['Yes, I like pencils.', 'It is Monday.', 'Goodbye.'], ['Your friend cannot use a broken pencil.', 'Say sorry and give the reason.'], ['Pensel patah tidak boleh digunakan.', 'Minta maaf dan beri sebab.']],
    ],
    3: [
      ['School starts at 7.30. It takes Lina 20 minutes to walk there. When must she leave home?', 'at 7.10 or earlier', ['at 7.20', 'at 7.30', 'at 7.45'], ['7.30 minus 20 minutes = 7.10.', 'If she leaves later, she will be late.'], ['7.30 tolak 20 minit = 7.10.', 'Jika lebih lambat, Lina akan lewat.']],
      ['This person wears a helmet, drives a big red vehicle and carries a long hose. Who is it?', 'a firefighter', ['a pilot', 'a chef', 'a farmer'], ['The big red vehicle is a fire engine.', 'The hose is for water to put out fires.'], ['Kenderaan merah besar ialah kereta bomba.', 'Hos digunakan untuk memadam api.']],
      ['The library is next to the bank. The bank is between the library and the market. What is next to the market?', 'the bank', ['the library', 'the school', 'the hospital'], ['Draw it: library – bank – market.', 'The bank is in the middle, so it is next to the market.'], ['Lukis: library – bank – market.', 'Bank di tengah, jadi bersebelahan market.']],
      ['The ground is wet. People are closing their umbrellas. What happened?', 'The rain stopped.', ['It is going to snow.', 'It was very hot.', 'The sun went down.'], ['Wet ground means it rained.', 'People close umbrellas when the rain stops.'], ['Tanah basah bermaksud hujan tadi.', 'Orang menutup payung apabila hujan berhenti.']],
      ['Which word is different?', 'doctor', ['hospital', 'library', 'cinema'], ['Hospital, library and cinema are places.', 'A doctor is a person.'], ['Hospital, library dan cinema ialah tempat.', 'Doctor ialah orang.']],
      ['A snake is longer than a lizard. A lizard is longer than a worm. Which sentence is true?', 'The worm is the shortest.', ['The lizard is the longest.', 'The worm is longer than the snake.', 'The snake is the shortest.'], ['Longest to shortest: snake, lizard, worm.'], ['Dari panjang ke pendek: snake, lizard, worm.']],
      ['Amir: “I’m thirsty.” What is the most helpful answer?', 'Here is some water.', ['Here is some bread.', 'I’m Amir.', 'It’s in the bank.'], ['Thirsty = needing a drink.', 'Water is a drink. Bread is food.'], ['Thirsty = dahaga.', 'Water ialah minuman; bread ialah makanan.']],
      ['My birthday is in the month after May and before July. When is it?', 'in June', ['in April', 'in August', 'in March'], ['May → June → July.'], ['May → June → July.']],
    ],
    4: [
      ['Aina never eats meat. She likes cheese but doesn’t like eggs. What can she order?', 'a cheese sandwich', ['a chicken burger', 'an egg sandwich', 'a beef satay'], ['No meat: not chicken or beef.', 'She doesn’t like eggs. A cheese sandwich is left.'], ['Tiada daging: bukan ayam atau daging lembu.', 'Dia tidak suka telur. Tinggal cheese sandwich.']],
      ['The bus leaves at 8.00. The next bus leaves at 8.30. Sam gets to the bus stop at 8.05. What happens?', 'He waits 25 minutes.', ['He takes the 8.00 bus.', 'He waits 5 minutes.', 'He waits one hour.'], ['8.05 is after 8.00, so he missed the first bus.', 'From 8.05 to 8.30 is 25 minutes.'], ['8.05 selepas 8.00, jadi dia terlepas bas pertama.', '8.05 hingga 8.30 = 25 minit.']],
      ['Which is the best title for a text about cleaning your teeth, eating less sugar and visiting the dentist?', 'How to Have Healthy Teeth', ['My Favourite Sweets', 'A Trip to the Zoo', 'How to Cook Soup'], ['All three ideas are about teeth.', 'A title covers the main idea.'], ['Ketiga-tiga idea tentang gigi.', 'Tajuk merangkumi idea utama.']],
      ['“Mei opened the window, sat down and fanned herself with a book.” How did Mei feel?', 'hot', ['cold', 'hungry', 'frightened'], ['Opening a window and fanning give cool air.', 'So Mei felt hot.'], ['Membuka tingkap dan mengipas memberi udara sejuk.', 'Jadi Mei berasa panas (hot).']],
      ['Whales live in the sea, but they are <b>not</b> fish. Which fact proves it?', 'They breathe air and feed milk to their babies.', ['They can swim.', 'They are big.', 'They have tails.'], ['Fish can also swim, be big and have tails.', 'Breathing air and giving milk are facts about mammals.'], ['Ikan juga boleh berenang, besar dan berekor.', 'Bernafas udara dan memberi susu ialah ciri mamalia.']],
      ['Haziq has a fever, but he wants to play football in the rain. What is the best advice?', 'You should rest at home.', ['You should play for one hour.', 'You should buy new boots.', 'You shouldn’t drink water.'], ['A fever means the body is ill.', 'Rain and running can make it worse.'], ['Demam bermaksud badan sakit.', 'Hujan dan berlari boleh memburukkannya.']],
      ['Put these in order: (1) We ate the cake. (2) We bought flour and eggs. (3) We baked the cake.', '2 → 3 → 1', ['1 → 2 → 3', '3 → 2 → 1', '2 → 1 → 3'], ['First buy the things, then bake, then eat.'], ['Beli bahan dahulu, bakar, kemudian makan.']],
      ['A shop sign says: “Buy two, get one free.” Lim needs three pens. How many must he pay for?', 'two', ['one', 'three', 'six'], ['When you buy two, the third pen is free.'], ['Beli dua, pen ketiga percuma.']],
    ],
    5: [
      ['“The new road is wonderful,” said the driver. “I can’t sleep now,” said the old lady next to it. Why do they disagree?', 'The road helps one person but is noisy for the other.', ['The old lady wants to drive.', 'The driver is tired.', 'The road is not finished.'], ['The driver uses the road to travel.', 'The old lady lives beside it and hears the cars.'], ['Pemandu menggunakan jalan itu.', 'Wanita tua tinggal di tepi jalan dan mendengar bunyi kereta.']],
      ['Which sentence is an <b>opinion</b>, not a fact?', 'Football is the best sport.', ['A football team has eleven players on the field.', 'Football is played with a ball.', 'A match has two halves.'], ['A fact can be checked.', '“The best” is what someone thinks, so it is an opinion.'], ['Fakta boleh disemak.', '“The best” ialah pendapat.']],
      ['Rina’s suitcase holds 20 kg. It weighs 23 kg. What should she do?', 'Take out some heavy things.', ['Add more clothes.', 'Buy more souvenirs.', 'Close it quickly.'], ['23 kg is 3 kg too heavy.', 'She must make the suitcase lighter.'], ['23 kg melebihi had sebanyak 3 kg.', 'Dia perlu meringankan bagasi.']],
      ['“He looked at the clock, ran out of the house and forgot his lunch.” Which word describes him?', 'in a hurry', ['relaxed', 'bored', 'sleepy'], ['Looking at the clock and running show he was late.'], ['Melihat jam dan berlari menunjukkan dia lewat.']],
      ['More trees were cut down. After that, hornbills left the forest. What is the most likely reason?', 'They lost the trees where they nest.', ['They do not like people’s songs.', 'They cannot fly.', 'They wanted to see the city.'], ['Hornbills make nests in holes in big trees.', 'No trees = no home.'], ['Burung kenyalang bersarang di dalam lubang pokok besar.', 'Tiada pokok = tiada rumah.']],
      ['You want to write to your teacher to say you are ill. Which sentence is the most suitable?', 'I am sorry, but I cannot come to school today.', ['Hey! No school for me!', 'Why is there school today?', 'Send me my homework now.'], ['We write politely to a teacher.', 'It gives a clear message and says sorry.'], ['Tulis dengan sopan kepada guru.', 'Mesej jelas dan meminta maaf.']],
      ['Three children ran a race. Zul was faster than Kim. Dev was not the slowest, but he didn’t win. Who won?', 'Zul', ['Kim', 'Dev'], ['Dev was not first and not last, so he was second.', 'Zul was faster than Kim, so Zul was first.'], ['Dev bukan pertama dan bukan terakhir, jadi dia kedua.', 'Zul lebih laju daripada Kim, jadi Zul pertama.']],
      ['“Eat a rainbow every day.” What does this health advice mean?', 'Eat fruit and vegetables of many colours.', ['Eat only sweets with bright colours.', 'Look for a rainbow when it rains.', 'Eat only red food.'], ['A rainbow has many colours.', 'Different coloured fruit and vegetables give different vitamins.'], ['Pelangi ada banyak warna.', 'Buah dan sayur berbeza warna memberi vitamin berbeza.']],
    ],
    6: [
      ['A town built a dam. The town no longer floods, but fishermen downstream catch fewer fish. What can we conclude?', 'A solution can help some people and hurt others.', ['Dams have no effect.', 'The fishermen are lazy.', 'Fish like dams.'], ['Good result: no floods.', 'Bad result: fewer fish.', 'So the dam has two sides.'], ['Kesan baik: tiada banjir.', 'Kesan buruk: ikan berkurang.', 'Jadi empangan ada dua kesan.']],
      ['“Everyone loves this phone! Buy it today!” What is the writer trying to do?', 'persuade you to buy', ['teach you to repair phones', 'tell you a story', 'give both sides fairly'], ['“Everyone loves” cannot be proved.', '“Buy it today!” is an advertisement.'], ['“Everyone loves” tidak boleh dibuktikan.', '“Buy it today!” ialah iklan.']],
      ['“Her hands were shaking and she read her speech again and again before going on stage.” How did she feel?', 'nervous', ['bored', 'angry', 'sleepy'], ['Shaking hands and repeating the speech show worry.'], ['Tangan menggigil dan mengulang ucapan menunjukkan gementar.']],
      ['All mammals have warm blood. A bat is a mammal. What must be true?', 'A bat has warm blood.', ['A bat is a bird.', 'All warm-blooded animals are bats.', 'A bat lays eggs.'], ['Rule: all mammals have warm blood.', 'A bat is a mammal, so the rule is true for bats.'], ['Peraturan: semua mamalia berdarah panas.', 'Kelawar ialah mamalia, jadi ia berdarah panas.']],
      ['Which plan would reduce the most plastic in a school?', 'Everyone brings a reusable bottle every day.', ['One class makes one poster.', 'Pupils buy bigger plastic bottles.', 'Pupils hide plastic bottles.'], ['Everyone + every day = the biggest change.', 'A poster alone does not stop plastic.'], ['Semua orang + setiap hari = perubahan terbesar.', 'Poster sahaja tidak menghentikan penggunaan plastik.']],
      ['“Although he had little money, Pak Man always paid for the hungry boy’s lunch.” What does this show about Pak Man?', 'He is generous.', ['He is rich.', 'He is forgetful.', 'He is hungry.'], ['“Although he had little money” – he was not rich.', 'He still paid for the boy, so he is generous.'], ['“Although he had little money” – dia tidak kaya.', 'Dia tetap membayar, jadi dia pemurah.']],
      ['Which sentence tells you the story happened long ago?', 'She lit an oil lamp and wrote with a feather.', ['She sent an email to her friend.', 'She charged her tablet.', 'She took a photo with her phone.'], ['Email, tablets and phones are modern.', 'Oil lamps and feather pens were used long ago.'], ['Email, tablet dan telefon ialah benda moden.', 'Lampu minyak dan pen bulu digunakan dahulu.']],
      ['You read on a website that chocolate cures the flu. What should you do first?', 'Check another trusted source.', ['Share it with everyone.', 'Eat ten bars.', 'Stop taking your medicine.'], ['Not everything online is true.', 'Check with a doctor or a trusted health website.'], ['Bukan semua di internet benar.', 'Semak dengan doktor atau laman kesihatan yang dipercayai.']],
    ],
  };

  // verb table: base | he/she form | -ing | past | wrong past | rest of the sentence
  const VERBS = `
go|goes|going|went|goed|to the library
eat|eats|eating|ate|eated|noodles
drink|drinks|drinking|drank|drinked|orange juice
play|plays|playing|played|plaied|badminton
watch|watches|watching|watched|watchd|cartoons
read|reads|reading|||a story book
write|writes|writing|wrote|writed|a letter
make|makes|making|made|maked|a sandwich
ride|rides|riding|rode|rided|a bicycle
wash|washes|washing|washed|washd|the dishes
clean|cleans|cleaning|cleaned|cleant|the house
carry|carries|carrying|carried|carryed|a heavy bag
buy|buys|buying|bought|buyed|some fruit
sing|sings|singing|sang|singed|a song
draw|draws|drawing|drew|drawed|a picture
cook|cooks|cooking|cooked|cookt|dinner
help|helps|helping|helped|helpt|the teacher
sweep|sweeps|sweeping|swept|sweeped|the floor
feed|feeds|feeding|fed|feeded|the cat
visit|visits|visiting|visited|visitted|the museum
run|runs|running|ran|runned|in the park
swim|swims|swimming|swam|swimmed|in the pool
study|studies|studying|studied|studyed|English
brush|brushes|brushing|brushed|brushd|the dog
fly|flies|flying|flew|flied|a kite`.trim().split('\n').map((l) => { const [b, s, ing, past, bad, obj] = l.split('|'); return { b, s, ing, past, bad, obj }; });

  // comparing: base | -er | -est | wrong -er | wrong -est | bigger thing | smaller thing (true facts)
  const ADJ = `
big|bigger|biggest|more big|most big|An elephant|a cat
small|smaller|smallest|more small|most small|An ant|a mouse
tall|taller|tallest|more tall|most tall|A giraffe|a goat
fast|faster|fastest|more fast|most fast|A cheetah|a turtle
slow|slower|slowest|more slow|most slow|A snail|a rabbit
heavy|heavier|heaviest|heavyer|heavyest|A lorry|a bicycle
long|longer|longest|more long|most long|A river|a drain
hot|hotter|hottest|hoter|hotest|The sun|the moon
high|higher|highest|more high|most high|A mountain|a hill
strong|stronger|strongest|more strong|most strong|A bear|a rabbit
dangerous|more dangerous|most dangerous|dangerouser|dangerousest|A crocodile|a rabbit
expensive|more expensive|most expensive|expensiver|expensivest|A car|a pencil
noisy|noisier|noisiest|noisyer|noisyest|A market|a library
cold|colder|coldest|more cold|most cold|Ice|warm water
large|larger|largest|more large|most large|A whale|a dolphin`.trim().split('\n').map((l) => { const [b, er, est, wer, west, A, B] = l.split('|'); return { b, er, est, wer, west, A, B }; });

  return { GR, ORDER, READ, THINK, VERBS, ADJ };
})();
