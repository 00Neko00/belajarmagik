/* EnglishMagik word lists. One word per line:  english | Bahasa Melayu | picture | simple meaning
   Leave the picture empty when no emoji shows the word clearly. */
window.WORDS = (() => {
  const W = {};
  const add = (id, text) => { W[id] = text.trim().split('\n').map((l) => { const [en, ms, pic, def] = l.split('|').map((x) => x.trim()); return { en, ms, pic, def }; }); };

  // ---------- Year 1 ----------
  add('family', `
father|bapa|👨|a man who has a child
mother|ibu|👩|a woman who has a child
brother|adik atau abang (lelaki)||a boy who has the same parents as you
sister|adik atau kakak (perempuan)||a girl who has the same parents as you
grandfather|datuk|👴|the father of your father or mother
grandmother|nenek|👵|the mother of your father or mother
baby|bayi|👶|a very young child
friend|kawan||a person you like and play with`);
  add('colours', `
red|merah|🔴|the colour of a ripe tomato
blue|biru|🔵|the colour of the sky on a sunny day
green|hijau|🟢|the colour of grass
yellow|kuning|🟡|the colour of a ripe banana
orange|jingga|🟠|the colour you get from red and yellow
purple|ungu|🟣|the colour you get from red and blue
brown|perang|🟤|the colour of chocolate
black|hitam|⚫|the colour of the sky at night
white|putih|⚪|the colour of milk`);
  add('numbers', `
one|satu|1️⃣|the number before two
two|dua|2️⃣|the number after one
three|tiga|3️⃣|the number after two
four|empat|4️⃣|the number after three
five|lima|5️⃣|the number of fingers on one hand
six|enam|6️⃣|the number after five
seven|tujuh|7️⃣|the number of days in a week
eight|lapan|8️⃣|the number after seven
nine|sembilan|9️⃣|the number before ten
ten|sepuluh|🔟|the number of fingers on two hands`);
  add('school', `
book|buku|📕|you read this
pencil|pensel|✏️|you write with this and you can rub it out
pen|pen|🖊️|you write with this in ink
bag|beg|🎒|you carry your books in this
ruler|pembaris|📏|you draw straight lines with this
scissors|gunting|✂️|you cut paper with these
chair|kerusi|🪑|you sit on this
eraser|pemadam||you use this to rub out pencil marks
teacher|guru|👩‍🏫|a person who helps you learn at school
desk|meja tulis||you sit at this table to write`);
  add('toys', `
ball|bola|⚽|a round toy that you kick or throw
kite|layang-layang|🪁|a toy that flies in the wind
teddy bear|anak patung beruang|🧸|a soft toy animal
robot|robot|🤖|a machine that can move and do jobs
car|kereta|🚗|it has four wheels and you ride in it on the road
bike|basikal|🚲|it has two wheels and you ride it
train|kereta api|🚂|it runs on a railway track
drum|gendang|🥁|you hit this to make music
balloon|belon|🎈|you blow air into this`);
  add('pets', `
cat|kucing|🐱|a small pet that says meow
dog|anjing|🐶|an animal that says woof
rabbit|arnab|🐰|a soft animal with long ears
fish|ikan|🐟|an animal that lives in water and has fins
bird|burung|🐦|an animal with feathers and wings
duck|itik|🦆|a bird that says quack
frog|katak|🐸|a small green animal that jumps
spider|labah-labah|🕷️|a small animal with eight legs
elephant|gajah|🐘|a very big animal with a long trunk
turtle|kura-kura|🐢|a slow animal with a hard shell`);
  add('food1', `
rice|nasi|🍚|small white grains that we cook and eat
bread|roti|🍞|you cut this into slices to make toast
egg|telur|🥚|a chicken lays this
apple|epal|🍎|a round red or green fruit
banana|pisang|🍌|a long yellow fruit
cake|kek|🎂|a sweet food for a birthday
milk|susu|🥛|a white drink from a cow
ice cream|aiskrim|🍦|a very cold, sweet food
carrot|lobak merah|🥕|a long orange vegetable
cheese|keju|🧀|a yellow food made from milk`);
  add('phonics1', `
cat|kucing|🐱|a small pet that says meow
dog|anjing|🐶|a pet that says woof
hen|ayam betina|🐔|a mother chicken that gives us eggs
bus|bas|🚌|a long car that carries many people
sun|matahari|☀️|the big hot light in the sky in the day
bed|katil|🛏️|the thing you sleep on at night
hat|topi|👒|you wear this on your head
box|kotak|📦|a square thing you keep things in
bag|beg|🎒|you carry your books in this
map|peta|🗺️|a drawing that shows places and roads
fox|musang|🦊|a wild animal with red fur, like a small dog
bee|lebah|🐝|a small insect that makes honey
key|kunci|🔑|you use this to open a lock
leg|kaki|🦵|you use this part of your body to walk
cup|cawan|☕|you drink tea from this`);

  // ---------- Year 2 ----------
  add('days', `
Monday|Isnin||the day after Sunday
Tuesday|Selasa||the day after Monday
Wednesday|Rabu||the day after Tuesday
Thursday|Khamis||the day after Wednesday
Friday|Jumaat||the day after Thursday
Saturday|Sabtu||the day after Friday
Sunday|Ahad||the day after Saturday`);
  add('hobbies', `
football|bola sepak|⚽|a game where two teams kick a ball
swimming|berenang|🏊|moving through water with your arms and legs
painting|melukis dengan cat|🎨|making a picture with brushes and colours
singing|menyanyi|🎤|making music with your voice
dancing|menari|💃|moving your body to music
cooking|memasak|🍳|making hot food
reading|membaca|📖|looking at a book and understanding the words
fishing|memancing|🎣|catching animals from a river or the sea`);
  add('house', `
kitchen|dapur||the room where you cook
bedroom|bilik tidur||the room where you sleep
bathroom|bilik mandi||the room where you wash your body
living room|ruang tamu||the room where the family sits and watches TV
garden|taman||the place outside a house with grass and flowers
stairs|tangga||you walk up these to go to the next floor
door|pintu|🚪|you open this to go into a room
window|tingkap|🪟|you look outside through this glass
sofa|sofa|🛋️|a long soft seat for two or three people
bed|katil|🛏️|you sleep on this
clock|jam|🕐|it hangs on a wall and tells the time
lamp|lampu||it gives light in a room`);
  add('clothes', `
shirt|kemeja|👔|you wear this on the top part of your body and it has buttons
trousers|seluar panjang|👖|they cover both your legs
shorts|seluar pendek|🩳|short trousers for hot days
dress|gaun|👗|one piece of clothing with a top and a skirt
cap|topi|🧢|you wear this on your head
socks|stoking|🧦|you wear these on your feet inside your shoes
shoes|kasut|👟|you wear these on your feet outside your socks
jacket|jaket|🧥|you wear this over your shirt when it is cold
glasses|cermin mata|👓|you wear these to help you see
gloves|sarung tangan|🧤|you wear these on your hands`);
  add('body', `
head|kepala||the top part of your body
eye|mata|👁️|you see with this
ear|telinga|👂|you hear with this
nose|hidung|👃|you smell with this
mouth|mulut|👄|you eat and speak with this
hand|tangan|✋|it has five fingers
arm|lengan||it joins your hand to your shoulder
leg|kaki|🦵|you use two of these to walk
foot|tapak kaki|🦶|it has five toes
tooth|gigi|🦷|you bite and chew with this
hair|rambut||it grows on the top of your head`);
  add('beach', `
sea|laut|🌊|the big area of salt water
sand|pasir||you make castles with this at the beach
shell|cangkerang|🐚|the hard house of a small sea animal
boat|bot|⛵|it carries people on water
crab|ketam|🦀|an animal that walks sideways
sun|matahari|☀️|it is hot and bright in the sky
umbrella|payung|⛱️|it keeps the sun or rain off you
island|pulau|🏝️|land with water all around it
bucket|baldi|🪣|you carry water or sand in this`);
  add('digraphs', `
ship|kapal|🚢|a very big boat
fish|ikan|🐟|an animal that lives and swims in water
sheep|biri-biri|🐑|a farm animal that gives us wool
shoe|kasut|👟|you wear this on your foot
cheese|keju|🧀|a yellow food made from milk
chair|kerusi|🪑|you sit on this
cherry|ceri|🍒|a small round red fruit
spoon|sudu|🥄|you eat soup with this
moon|bulan|🌙|the round light in the sky at night
tree|pokok|🌳|a tall plant with leaves and branches
bee|lebah|🐝|a small insect that makes honey
snail|siput|🐌|a small slow animal with a shell on its back
rain|hujan|🌧️|water that falls from the clouds
boat|bot|⛵|it carries people on water
goat|kambing|🐐|a farm animal with horns that gives milk`);

  // ---------- Year 3 ----------
  add('routine', `
wake up|bangun tidur||to stop sleeping
get dressed|memakai baju||to put on your clothes
have breakfast|bersarapan||to eat in the morning
go to school|pergi ke sekolah||to travel to the place where you learn
do homework|membuat kerja rumah||to finish the work your teacher gives you
have dinner|makan malam||to eat in the evening
brush my teeth|memberus gigi|🪥|to clean the white things in your mouth
take a shower|mandi|🚿|to wash your whole body under water
go to bed|masuk tidur|🛌|to lie down at night to sleep`);
  add('town', `
hospital|hospital|🏥|doctors help sick people here
bank|bank|🏦|people keep money here
school|sekolah|🏫|pupils learn here
mosque|masjid|🕌|Muslims pray here
library|perpustakaan||you borrow books here
market|pasar||people buy fresh fish and vegetables here
restaurant|restoran||you sit and order a meal here
playground|taman permainan|🛝|children play on slides and swings here
bus station|stesen bas||you wait here to take a bus
cinema|pawagam||you watch films on a big screen here
post office|pejabat pos|🏤|you send letters and parcels here`);
  add('jobs3', `
doctor|doktor|👨‍⚕️|this person helps you when you are ill
farmer|petani|👨‍🌾|this person grows food and keeps animals
police officer|pegawai polis|👮|this person catches thieves
firefighter|ahli bomba|👨‍🚒|this person puts out fires
chef|tukang masak|👨‍🍳|this person cooks in a restaurant
pilot|juruterbang|👨‍✈️|this person flies a plane
teacher|guru|👩‍🏫|this person works in a classroom
mechanic|mekanik|👨‍🔧|this person repairs cars
dentist|doktor gigi||this person looks after your teeth
fisherman|nelayan||this person catches fish at sea`);
  add('weather', `
sunny|cerah|☀️|the sky is bright and blue
rainy|hujan|🌧️|water is falling from the sky and you need an umbrella
cloudy|mendung|☁️|the sky is grey and you cannot see the sun
windy|berangin|🌬️|the air is moving fast and your hat may fly away
stormy|ribut|⛈️|there is heavy rain and thunder
snowy|bersalji|❄️|everything outside is white and very cold
hot|panas|🥵|you want a cold drink
cold|sejuk|🥶|you want to wear a jacket`);
  add('months', `
January|Januari||the first month of the year
February|Februari||the shortest month of the year
March|Mac||the third month of the year
April|April||the month after March
May|Mei||the fifth month of the year
June|Jun||the month after May
July|Julai||the month before August
August|Ogos||the month of Malaysia's National Day
September|September||the month of Malaysia Day
October|Oktober||the month after September
November|November||the month before December
December|Disember||the last month of the year`);
  add('food3', `
noodles|mi|🍜|long thin food that you often eat in soup
chicken|ayam|🍗|meat from a farm bird
bread|roti|🍞|you cut this into slices to make toast
juice|jus|🧃|a drink made from fruit
water|air|💧|a clear drink with no taste
egg|telur|🥚|it has a shell, and you can fry it or boil it
grapes|anggur|🍇|small round fruit that grow together in a bunch
tomato|tomato|🍅|a soft red food used in salad and sauce
onion|bawang|🧅|it can make you cry when you cut it
watermelon|tembikai|🍉|a very big fruit that is green outside and red inside`);
  add('animals3', `
tiger|harimau|🐯|a big wild cat with stripes
monkey|monyet|🐒|it climbs trees and loves bananas
snake|ular|🐍|a long animal with no legs
giraffe|zirafah|🦒|the animal with the longest neck
crocodile|buaya|🐊|a river animal with many sharp teeth
bat|kelawar|🦇|it flies at night and hangs upside down
butterfly|rama-rama|🦋|an insect with beautiful wings
goat|kambing|🐐|a farm animal with small horns and a beard
shark|jerung|🦈|a big sea fish with sharp teeth
snail|siput|🐌|a small slow animal that carries its shell`);

  // ---------- Year 4 ----------
  add('countries', `
Malaysian|orang Malaysia|🇲🇾|a person from Malaysia
Japanese|orang Jepun|🇯🇵|a person from Japan
British|orang Britain|🇬🇧|a person from the United Kingdom
Indonesian|orang Indonesia|🇮🇩|a person from Indonesia
Turkish|orang Turki|🇹🇷|a person from Turkey
Australian|orang Australia|🇦🇺|a person from Australia
Chinese|orang China|🇨🇳|a person from China
Brazilian|orang Brazil|🇧🇷|a person from Brazil
Egyptian|orang Mesir|🇪🇬|a person from Egypt
Spanish|orang Sepanyol|🇪🇸|a person from Spain`);
  add('celebrate', `
fireworks|bunga api|🎆|bright lights that explode in the night sky
lantern|tanglung|🏮|a paper light that you carry or hang up
present|hadiah|🎁|something nice that you give to a person
candle|lilin|🕯️|a stick of wax that burns to give light
costume|kostum||special clothes you wear for a show or party
parade|perarakan||people march down the street to celebrate
invitation|jemputan||a card that asks you to come to a party
guest|tetamu||a person who visits your house
decorate|menghias||to make a place look pretty
celebrate|meraikan||to do something fun on a special day`);
  add('food4', `
vegetables|sayur-sayuran||carrots, spinach and cabbage are examples
fruit|buah-buahan||mangoes, papayas and bananas are examples
sugar|gula||it makes food and drinks sweet
salt|garam|🧂|white grains that make food taste salty
butter|mentega|🧈|a soft yellow food that you spread on bread
sandwich|sandwic|🥪|two pieces of bread with food between them
honey|madu|🍯|sweet food made by bees
soup|sup|🍲|hot liquid food that you eat with a spoon
snack|snek||a small amount of food between meals
healthy|sihat||good for your body
delicious|sedap||tasting very good`);
  add('transport', `
aeroplane|kapal terbang|✈️|it carries people through the sky
helicopter|helikopter|🚁|it flies with blades that spin on top
ship|kapal|🚢|a very big boat for the sea
motorcycle|motosikal|🏍️|it has two wheels and an engine
lorry|lori|🚚|it carries heavy goods on the road
ambulance|ambulans|🚑|it takes sick people to hospital
bicycle|basikal|🚲|it has pedals and no engine
bus|bas|🚌|a long vehicle that many people ride together
taxi|teksi|🚕|you pay the driver of this car to take you somewhere
traffic lights|lampu isyarat|🚦|red means stop and green means go`);
  add('chores', `
sweep the floor|menyapu lantai|🧹|to clean the ground with a broom
wash the dishes|mencuci pinggan|🍽️|to clean plates after a meal
feed the cat|memberi kucing makan|🐱|to give food to a pet that says meow
water the plants|menyiram pokok|🪴|to help flowers grow on a dry day
take out the rubbish|membuang sampah|🗑️|to carry the waste outside
make the bed|mengemas katil|🛏️|to tidy your sheets and pillow
do the laundry|mencuci baju|🧺|to clean the clothes
set the table|menyediakan meja makan||to put plates and spoons out before a meal
tidy the room|mengemas bilik||to put everything in its place`);
  add('animals4', `
whale|ikan paus|🐳|the largest animal in the sea
cheetah|cheetah||the fastest land animal
orangutan|orang utan|🦧|a large orange ape from Borneo and Sumatra
dolphin|ikan lumba-lumba|🐬|a clever sea animal that jumps and whistles
penguin|penguin|🐧|a black and white bird that swims but cannot fly
hornbill|burung kenyalang||the state bird of Sarawak
bear|beruang|🐻|a big furry animal that likes honey
kangaroo|kanggaru|🦘|an Australian animal that carries its baby in a pouch
owl|burung hantu|🦉|a bird that hunts at night and can turn its head far round
camel|unta|🐪|a desert animal with a hump`);
  add('sports4', `
badminton|badminton|🏸|you hit a shuttlecock over a net
basketball|bola keranjang|🏀|you throw a big ball through a high hoop
cycling|berbasikal|🚴|riding a bike
running|berlari|🏃|moving fast on your feet
volleyball|bola tampar|🏐|two teams hit a ball over a net with their hands
table tennis|ping pong|🏓|you hit a tiny ball on a table
hiking|mendaki|🥾|walking a long way in the hills
skateboarding|papan selaju|🛹|riding on a board with four small wheels
archery|memanah|🏹|shooting arrows at a target`);
  add('illness', `
headache|sakit kepala|🤕|a pain in your head
toothache|sakit gigi|🦷|a pain in your mouth that a dentist can help
fever|demam|🤒|your body is much too hot
cough|batuk||air comes out of your throat with a loud sound
cold|selesema|🤧|you sneeze and your nose is runny
stomachache|sakit perut||a pain in your tummy
sore throat|sakit tekak||it hurts when you swallow
medicine|ubat|💊|you take this to get better
bandage|pembalut|🩹|you put this over a cut
rest|rehat||to stop working and relax`);

  // ---------- Year 5 ----------
  add('city', `
museum|muzium|🏛️|a building where you see old and interesting things
bridge|jambatan|🌉|it lets people cross a river
stadium|stadium|🏟️|thousands of people watch sport here
skyscraper|bangunan pencakar langit||a very tall building
crowded|sesak||full of people
quiet|senyap||with very little noise
modern|moden||new and not old-fashioned
village|kampung||a small place in the country where people live
airport|lapangan terbang||planes take off and land here
pavement|laluan pejalan kaki||people walk on this beside the road
traffic jam|kesesakan lalu lintas||a long line of cars that cannot move`);
  add('wild', `
fur|bulu haiwan||soft hair that covers an animal
wings|sayap|🪽|birds use these to fly
tail|ekor||it is at the back of an animal's body
beak|paruh||the hard mouth of a bird
claws|cakar||the sharp nails on an animal's foot
hunt|memburu||to chase and catch animals for food
habitat|habitat||the natural home of an animal
endangered|terancam||in danger of disappearing from the world
rainforest|hutan hujan||a thick, wet forest with many tall trees
protect|melindungi||to keep something safe
feather|bulu burung|🪶|one of the light things that cover a bird`);
  add('learning', `
Science|Sains|🔬|you do experiments in this subject
Mathematics|Matematik|🧮|you learn about numbers in this subject
History|Sejarah||you learn about the past in this subject
Geography|Geografi|🌍|you learn about countries and maps in this subject
Art|Seni|🎨|you draw and paint in this subject
dictionary|kamus||a book that gives the meanings of words
homework|kerja rumah||school work that you do after school
timetable|jadual waktu||it shows when your lessons are
revise|mengulang kaji||to study again before a test
examination|peperiksaan||an important test at school`);
  add('health', `
exercise|senaman||movement that makes your body strong
vitamins|vitamin||healthy things found in fruit and vegetables
breakfast|sarapan||the first meal of the day
energy|tenaga||you need this to run, play and work
bottle|botol||you keep water or milk in this
diet|pemakanan||the food that a person usually eats
fresh|segar||just picked or just made
greasy|berminyak||having too much oil
vegetarian|vegetarian||a person who does not eat meat
thirsty|dahaga||needing a drink`);
  add('sport5', `
champion|juara|🏆|the winner of a competition
referee|pengadil||the person who makes sure players follow the rules
goalkeeper|penjaga gol|🧤|the player who stops the ball from going into the net
medal|pingat|🏅|you wear this around your neck after you win
coach|jurulatih||the person who trains a team
team|pasukan||a group of people who play together
race|perlumbaan||a competition to see who is the fastest
trophy|piala||a silver or gold cup for the winner
spectator|penonton||a person who watches a match
score|markah||the number of goals or points in a game`);
  add('people5', `
curly|kerinting||hair that is not straight but has many rings
tall|tinggi||not short
slim|langsing||thin in a nice way
moustache|misai|🥸|hair that grows above a man's top lip
beard|janggut|🧔|hair that grows on a man's chin
elderly|warga tua||a polite word for old
teenager|remaja||a person between thirteen and nineteen years old
be born|dilahirkan||to start your life
grow up|membesar||to change from a child into an adult
generous|pemurah||happy to share with others`);
  add('travel', `
suitcase|bagasi|🧳|you pack your clothes in this for a trip
passport|pasport|🛂|you need this to enter another country
ticket|tiket|🎫|you buy this before you get on a train
tent|khemah|⛺|you sleep in this when you go camping
camera|kamera|📷|you take photos with this
hotel|hotel|🏨|you pay to sleep in this building on holiday
souvenir|cenderamata||you buy this to remember a holiday
sunscreen|losen pelindung matahari|🧴|you put this on your skin at the beach
map|peta|🗺️|it shows you where places are
pack|mengemas beg||to put clothes and other things into a bag before a trip
abroad|luar negara||in or to another country`);

  // ---------- Year 6 ----------
  add('emergency', `
flood|banjir||too much water covers the land
fire|kebakaran|🔥|flames and smoke that can burn a building
earthquake|gempa bumi||the ground shakes strongly
landslide|tanah runtuh||earth and rocks fall down a hill
rescue|menyelamat||to save someone from danger
paramedic|paramedik||a person who treats people in an ambulance
accident|kemalangan||something bad that happens by chance, such as a car crash
injured|cedera||hurt in the body
smoke|asap||the grey cloud that comes from something burning
shelter|tempat perlindungan||a safe place to stay in bad weather
alarm|penggera|🚨|a loud sound that warns people of danger`);
  add('past6', `
servant|orang gaji||a person who works in someone else's house
soldier|askar||a person who fights in an army
castle|istana kota|🏰|a strong stone building with thick walls, built long ago
candle|lilin|🕯️|people used this for light before electricity
palace|istana||the grand home of a sultan or a king
ancient|purba||from a very, very long time ago
portrait|potret|🖼️|a painting of a person
century|abad||one hundred years
weapon|senjata||a thing used to fight, such as a sword
typewriter|mesin taip||people wrote letters with this machine before computers
well|telaga||people took water from this deep hole in the ground`);
  add('jobs6', `
engineer|jurutera||this person designs bridges, roads or machines
architect|arkitek||this person designs buildings
journalist|wartawan||this person writes news stories
scientist|saintis|👨‍🔬|this person works in a laboratory
astronaut|angkasawan|👨‍🚀|this person travels into space
vet|doktor haiwan||this person treats sick animals
photographer|jurugambar||this person takes pictures as a job
librarian|pustakawan||this person looks after books that people borrow
plumber|tukang paip||this person repairs water pipes
electrician|juruelektrik||this person repairs lights and wires
translator|penterjemah||this person changes words from one language to another`);
  add('road', `
helmet|topi keledar|🪖|it protects your head when you ride
seat belt|tali pinggang keledar||you fasten this in a car to stay safe
zebra crossing|lintasan belang||black and white lines where people cross the road
passenger|penumpang||a person who rides in a car or bus but does not drive
pedestrian|pejalan kaki||a person who is walking in the street
speed limit|had laju||the fastest that a driver is allowed to go
ferry|feri|⛴️|a boat that carries people and cars across the water
hangar|hangar||a big building where planes are kept
harbour|pelabuhan||a safe place where ships stop
overtake|memotong||to pass another car on the road
junction|simpang||a place where two roads meet`);
  add('earth', `
recycle|kitar semula|♻️|to use old things to make new things
pollution|pencemaran||dirty air, water or land
litter|sampah sarap||rubbish that people drop on the ground
reduce|mengurangkan||to make something smaller in size or amount
planet|planet|🪐|Earth, Mars and Jupiter are examples
electricity|elektrik||the power that makes lamps and fans work
reuse|guna semula||to use a thing again instead of throwing it away
climate|iklim||the usual weather of a place
plastic|plastik||a man-made material used for bags and bottles
save|menjimatkan||to keep money, water or power and not waste it`);
  add('feelings', `
proud|bangga||feeling pleased because you did something well
nervous|gementar||feeling worried before something important
bored|bosan|🥱|feeling tired because nothing is interesting
surprised|terkejut|😲|how you feel when something happens that you did not expect
angry|marah|😡|how you feel when someone breaks your things on purpose
frightened|takut|😱|how you feel when you see a snake near you
lonely|sunyi||sad because you have no one to talk to
excited|teruja|🤩|very happy because something fun will happen soon
embarrassed|malu|😳|how you feel when you fall down in front of everyone
grateful|bersyukur||feeling thankful`);
  return W;
})();
