/* EnglishMagik dictionary: simple English meanings and example sentences.
   EX   = example sentences for the words in words.js (their meanings live there).   word: example
   MORE = extra everyday words.   word | word class | meaning | example | other forms (optional) */
(function () {
  const EX = `
father: My father drives a bus.
mother: My mother reads to me at night.
brother: My brother plays football.
sister: My sister has long hair.
grandfather: My grandfather tells funny stories.
grandmother: My grandmother makes good curry.
baby: The baby is sleeping.
friend: Mei is my best friend.
red: She has a red bag.
blue: The sky is blue today.
green: The leaves are green.
yellow: I like the yellow duck.
orange: He is wearing an orange shirt.
purple: These grapes are purple.
brown: My shoes are brown.
black: I have a black cat.
white: We wear white shirts to school.
one: I have one nose.
two: I have two eyes.
three: There are three birds in the tree.
four: A cat has four legs.
five: I can count to five.
six: My sister is six years old.
seven: There are seven days in a week.
eight: A spider has eight legs.
nine: I go to bed at nine o’clock.
ten: I have ten fingers.
book: This book is about animals.
pencil: Can I borrow your pencil?
pen: Write your name with a pen.
bag: My books are in my bag.
ruler: Use a ruler to draw a line.
scissors: Cut the paper with scissors.
chair: Please sit on this chair.
eraser: I need an eraser to fix my mistake.
teacher: Our teacher is kind.
desk: Put your book on the desk.
ball: Throw the ball to me!
kite: We fly a kite at the beach.
teddy bear: The baby sleeps with a teddy bear.
robot: My robot can walk and talk.
car: My father washes his car on Sunday.
bike: I ride my bike in the park.
train: The train is very long.
drum: He plays the drum loudly.
balloon: Oh no! My balloon popped.
cat: The cat is under the table.
dog: The dog is running in the garden.
rabbit: The rabbit is eating a carrot.
fish: There are two fish in the bowl.
bird: A bird is singing in the tree.
duck: The duck is swimming in the pond.
frog: The frog can jump very high.
spider: There is a spider on the wall.
elephant: An elephant has a long nose.
turtle: The turtle walks slowly.
rice: We eat rice for lunch.
bread: I have bread and butter for breakfast.
egg: I would like a fried egg.
apple: She eats an apple every day.
banana: The monkey wants a banana.
cake: We had a big birthday cake.
milk: I drink a glass of milk every morning.
ice cream: My ice cream is melting!
carrot: Rabbits like to eat a carrot.
cheese: I want cheese in my sandwich.
hen: The hen has five eggs.
bus: We go to school by bus.
sun: The sun is hot today.
bed: My bed is soft.
hat: Wear a hat when it is sunny.
box: What is inside the box?
map: We used a map to find the zoo.
fox: The fox has a red tail.
bee: A bee is on the flower.
key: I can’t find the key to the door.
leg: He hurt his leg when he fell.
cup: Would you like a cup of tea?
Monday: School starts again on Monday.
Tuesday: We have English on Tuesday.
Wednesday: I play chess on Wednesday.
Thursday: She has a dance class on Thursday.
Friday: On Friday, we clean the classroom.
Saturday: We visit our cousins on Saturday.
Sunday: I wake up late on Sunday.
football: We play football after school.
swimming: She goes swimming with her father.
painting: I like painting pictures of the sea.
singing: Singing makes me happy.
dancing: Dancing is good exercise.
cooking: My brother enjoys cooking.
reading: Reading is my favourite hobby.
fishing: Grandfather goes fishing at the river.
kitchen: Mother is in the kitchen.
bedroom: There are two beds in my bedroom.
bathroom: Wash your hands in the bathroom.
living room: We watch TV in the living room.
garden: There are roses in the garden.
stairs: Don’t run on the stairs!
door: Please close the door.
window: Open the window, please. It’s hot.
sofa: The cat is sleeping on the sofa.
clock: Look at the clock. It’s time to go!
lamp: Turn on the lamp. It’s dark.
shirt: His shirt has blue buttons.
trousers: These trousers are too long.
shorts: I wear shorts when I play.
dress: She is wearing a pretty dress.
cap: He has a red cap.
socks: My socks are wet.
shoes: Take off your shoes before you go in.
jacket: It’s cold. Put on your jacket.
glasses: Grandmother needs her glasses to read.
gloves: The doctor is wearing gloves.
head: He has a hat on his head.
eye: Close one eye.
ear: The dog has a black ear.
nose: My nose is cold.
mouth: Open your mouth and say “Ah!”
hand: Put up your hand if you know the answer.
arm: She broke her arm last week.
foot: Stand on one foot.
tooth: My front tooth is loose.
hair: Her hair is long and black.
sea: We swim in the sea.
sand: The children are playing in the sand.
shell: I found a pretty shell on the beach.
boat: The fishing boat is coming back.
crab: The crab walks sideways.
umbrella: Take an umbrella. It’s raining.
island: Langkawi is a beautiful island.
bucket: Fill the bucket with water.
ship: The ship is bigger than the boat.
sheep: The sheep are eating grass.
shoe: I can only find one shoe.
cherry: There is a cherry on my cake.
spoon: Eat the soup with a spoon.
moon: The moon is round tonight.
tree: There is a tall tree near my house.
snail: The snail is very slow.
rain: The rain is heavy today.
goat: The goat is eating leaves.
wake up: I wake up at six o’clock.
get dressed: I get dressed before breakfast.
have breakfast: We have breakfast at seven.
go to school: I go to school with my sister.
do homework: I do homework after lunch.
have dinner: We have dinner at eight o’clock.
brush my teeth: I brush my teeth twice a day.
take a shower: I take a shower in the evening.
go to bed: Children should go to bed early.
hospital: The nurse works in a hospital.
bank: Father puts his money in the bank.
school: My school has a big field.
mosque: The mosque has a gold roof.
library: You can borrow books from the library.
market: We buy fish at the market.
restaurant: We ate at a restaurant last night.
playground: The children are at the playground.
bus station: Wait for me at the bus station.
cinema: We watched a film at the cinema.
post office: I sent a letter at the post office.
doctor: The doctor gave me some medicine.
farmer: The farmer grows vegetables.
police officer: A police officer helped us cross the road.
firefighter: The firefighter saved the cat.
chef: The chef is making noodles.
pilot: The pilot flew us to Sabah.
mechanic: The mechanic is fixing our car.
dentist: The dentist looked at my teeth.
fisherman: The fisherman caught many fish.
sunny: It’s sunny. Let’s go to the beach!
rainy: On rainy days, I read at home.
cloudy: It’s cloudy. I can’t see the sun.
windy: It’s windy. Hold your hat!
stormy: Don’t go out. It’s stormy.
snowy: Winter in Japan is snowy.
hot: The soup is too hot.
cold: The water is very cold.
January: The new year starts in January.
February: February is the shortest month.
March: March comes after February.
April: Her birthday is in April.
May: Teachers’ Day is in May.
June: We have a holiday in June.
July: The team won a cup in July.
August: Malaysia’s National Day is in August.
September: Malaysia Day is in September.
October: It rained a lot in October.
November: November has thirty days.
December: The last month is December.
noodles: I eat noodles with a fork.
chicken: We had chicken and rice.
juice: Would you like some orange juice?
water: Drink a lot of water.
grapes: These grapes are sweet.
tomato: Put a tomato in the salad.
onion: The onion made me cry.
watermelon: A watermelon is big and juicy.
tiger: The tiger has black stripes.
monkey: The monkey is swinging in the tree.
snake: A snake has no legs.
giraffe: The giraffe has a long neck.
crocodile: The crocodile has sharp teeth.
bat: A bat sleeps in the day.
butterfly: A butterfly landed on the flower.
shark: The shark swims very fast.
Malaysian: Nasi lemak is a Malaysian dish.
Japanese: Sushi is Japanese food.
British: My uncle’s friend is British.
Indonesian: Batik is a famous Indonesian art.
Turkish: Emre is Turkish. He lives in Ankara.
Australian: The kangaroo is an Australian animal.
Chinese: Mei is reading a Chinese story.
Brazilian: The Brazilian team wears yellow.
Egyptian: The Egyptian pyramids are very old.
Spanish: We are learning a Spanish song.
fireworks: We watched the fireworks at night.
lantern: She is carrying a paper lantern.
present: Thank you for the birthday present!
candle: Blow out the candle and make a wish.
costume: He wore a tiger costume.
parade: We saw a parade on National Day.
invitation: I got an invitation to Raj’s party.
guest: Give the guest a drink.
decorate: We decorate the house for Hari Raya.
celebrate: They celebrate Deepavali every year.
vegetables: Eat your vegetables. They’re good for you.
fruit: Papaya is my favourite fruit.
sugar: Too much sugar is bad for your teeth.
salt: The soup needs a little salt.
butter: I like bread with butter.
sandwich: I made an egg sandwich.
honey: Bees make honey.
soup: This chicken soup is hot.
snack: Nuts are a good snack.
healthy: Fruit is a healthy snack.
delicious: This satay is delicious!
aeroplane: The aeroplane is landing.
helicopter: The helicopter is above the hospital.
motorcycle: Wear a helmet on a motorcycle.
lorry: The lorry is carrying bricks.
ambulance: Call an ambulance! He is hurt.
bicycle: My bicycle has a loud bell.
taxi: We took a taxi to the hotel.
traffic lights: Stop at the traffic lights.
sweep the floor: I sweep the floor every evening.
wash the dishes: We wash the dishes after dinner.
feed the cat: Don’t forget to feed the cat.
water the plants: I water the plants in the morning.
take out the rubbish: Father asked me to take out the rubbish.
make the bed: I make the bed before school.
do the laundry: We do the laundry on Saturday.
set the table: Please set the table for dinner.
tidy the room: I have to tidy the room today.
whale: A whale is bigger than a bus.
cheetah: The cheetah is the fastest land animal.
orangutan: The orangutan lives in Borneo.
dolphin: The dolphin jumped out of the water.
penguin: A penguin can swim but it cannot fly.
hornbill: The hornbill is the state bird of Sarawak.
bear: The bear is looking for honey.
kangaroo: A kangaroo carries its baby in a pouch.
owl: The owl hunts at night.
camel: A camel can live in the desert.
badminton: We play badminton in the hall.
basketball: She is tall and good at basketball.
cycling: Cycling to school is fun.
running: He goes running every morning.
volleyball: They play volleyball on the beach.
table tennis: You need a small bat for table tennis.
hiking: We went hiking on a hill.
skateboarding: Wear a helmet when you go skateboarding.
archery: You need strong arms for archery.
headache: The noise gave me a headache.
toothache: He has a toothache, so he saw a dentist.
fever: She has a fever and must rest.
cough: You have a bad cough. Drink warm water.
stomachache: I ate too much and got a stomachache.
sore throat: It’s hard to talk with a sore throat.
medicine: Take this medicine after food.
bandage: The nurse put a bandage on my knee.
rest: You are tired. You should rest.
museum: We saw old coins at the museum.
bridge: The bridge goes over the river.
stadium: The stadium was full of fans.
skyscraper: The skyscraper has eighty floors.
crowded: The train was crowded this morning.
quiet: The library is very quiet.
modern: They live in a modern flat.
village: My grandparents live in a small village.
airport: We waited at the airport for two hours.
pavement: Walk on the pavement, not on the road.
traffic jam: We were late because of a traffic jam.
fur: The cat has soft white fur.
wings: The bird opened its wings.
tail: The dog is moving its tail.
beak: The duck has a yellow beak.
claws: A tiger has sharp claws.
hunt: Lions hunt for food at night.
habitat: The forest is the tiger’s habitat.
endangered: The Malayan tiger is an endangered animal.
rainforest: Many animals live in the rainforest.
protect: We must protect the turtles.
feather: I found a blue feather on the grass.
Science: We grew beans in our Science class.
Mathematics: We learn about numbers in Mathematics.
History: In History, we learn about the past.
Geography: We drew a map in Geography.
Art: We painted flowers in Art.
dictionary: Use a dictionary to find the meaning.
homework: I finished my homework before dinner.
timetable: Look at the timetable. Next is English.
revise: I revise every night before the test.
examination: She studied hard for the examination.
exercise: Swimming is good exercise.
vitamins: Fruit has many vitamins.
breakfast: I had an egg for breakfast.
energy: Food gives us energy.
bottle: Bring a bottle of water.
diet: A good diet has a lot of vegetables.
fresh: This fish is fresh.
greasy: Chips are too greasy for me.
vegetarian: Priya is vegetarian. She doesn’t eat meat.
thirsty: I’m thirsty. Can I have some water?
champion: She is the school badminton champion.
referee: The referee blew his whistle.
goalkeeper: The goalkeeper stopped the ball.
medal: He won a gold medal.
coach: Our coach teaches us to play well.
team: There are eleven players in a football team.
race: She came first in the race.
trophy: The captain lifted the trophy.
spectator: A spectator ran onto the field.
score: The score was three to one.
curly: My sister has curly hair.
tall: My brother is as tall as my father.
slim: The model is tall and slim.
moustache: Grandfather has a white moustache.
beard: His beard is long and grey.
elderly: Give your seat to elderly people.
teenager: My cousin is a teenager. She’s fifteen.
be born: A baby will be born next month.
grow up: I want to be a pilot when I grow up.
generous: She is generous. She shares her food.
suitcase: Put your clothes in the suitcase.
passport: You need a passport to visit Japan.
ticket: How much is a ticket to Ipoh?
tent: We slept in a tent by the lake.
camera: Smile! I have a new camera.
hotel: Our hotel is near the beach.
souvenir: I bought a key ring as a souvenir.
sunscreen: Put on sunscreen before you swim.
pack: We need to pack our bags tonight.
abroad: My aunt works abroad.
emergency: Call 999 in an emergency.
flood: The flood covered the road.
fire: The fire started in the kitchen.
earthquake: The earthquake shook the houses.
landslide: The landslide closed the road.
rescue: The firefighters rescue people.
paramedic: The paramedic helped the injured man.
accident: There was an accident on the road.
injured: Two people were injured.
smoke: Black smoke came from the window.
shelter: They stayed in a shelter during the flood.
alarm: The alarm rang, and we went outside.
servant: The servant carried the king’s food.
soldier: The soldier guarded the gate.
castle: The castle had thick stone walls.
palace: The king lives in a palace.
ancient: We saw ancient pots in the museum.
portrait: There is a portrait of the queen on the wall.
century: This house is over a century old.
weapon: A sword is a weapon.
typewriter: Grandfather used a typewriter at work.
well: They got their water from a well.
engineer: The engineer planned a new bridge.
architect: The architect drew our new school.
journalist: The journalist wrote about the flood.
scientist: The scientist is studying bats.
astronaut: The astronaut walked on the moon.
vet: We took our sick cat to the vet.
photographer: The photographer took our class photo.
librarian: Ask the librarian to help you find the book.
plumber: The plumber fixed our tap.
electrician: The electrician fixed the lights.
translator: The translator speaks four languages.
helmet: Always wear a helmet on your bike.
seat belt: Put on your seat belt, please.
zebra crossing: Cross the road at the zebra crossing.
passenger: The passenger sat behind the driver.
pedestrian: The car stopped for a pedestrian.
speed limit: The speed limit here is 60.
ferry: We took a ferry to Penang.
hangar: The plane is in the hangar.
harbour: Many boats are in the harbour.
overtake: It is dangerous to overtake here.
junction: Turn left at the junction.
recycle: We recycle paper and glass.
pollution: Pollution makes the river dirty.
litter: Don’t leave litter on the beach.
reduce: Let’s reduce our rubbish.
planet: Earth is our planet.
electricity: Turn off the fan to save electricity.
reuse: You can reuse this bottle.
climate: Malaysia has a hot, wet climate.
plastic: This bag is made of plastic.
save: Save water. Turn off the tap!
proud: Mother was proud of my marks.
nervous: I feel nervous before a test.
bored: I’m bored. Let’s play a game.
surprised: She was surprised to see us.
angry: He was angry because I broke his toy.
frightened: The boy was frightened of the dog.
lonely: I felt lonely when my friend moved away.
excited: We are excited about the trip.
embarrassed: I was embarrassed when I fell down.
grateful: I am grateful for your help.`;
  const MORE = `
go | verb | to move to another place | We go to the park on Sunday. | goes, going, went, gone
come | verb | to move to where the speaker is | Come here, please. | comes, coming, came
eat | verb | to put food in your mouth and swallow it | I eat fruit every day. | eats, eating, ate, eaten
drink | verb | to put water or milk in your mouth and swallow it | Drink your milk. | drinks, drinking, drank, drunk
play | verb | to have fun with a game or a toy | We play outside after school. | plays, playing, played
watch | verb | to look at something for some time | We watch a film together. | watches, watching, watched
see | verb | to use your eyes | I can see a rainbow. | sees, seeing, saw, seen
look | verb | to turn your eyes to something | Look at that big bird! | looks, looking, looked
listen | verb | to try to hear something | Listen to the teacher. | listens, listening, listened
hear | verb | to use your ears | Can you hear the rain? | hears, hearing, heard
read | verb | to look at words and understand them | I read a story every night. | reads, reading
write | verb | to make words with a pen or pencil | Write your name here. | writes, writing, wrote, written
speak | verb | to say words; to know a language | She can speak three languages. | speaks, speaking, spoke, spoken
say | verb | to use your voice to make words | Say your name, please. | says, saying, said
tell | verb | to give someone information | Tell me about your day. | tells, telling, told
ask | verb | to say a question | Ask your teacher for help. | asks, asking, asked
answer | verb | to say or write something after a question | Please answer the question. | answers, answering, answered
make | verb | to create something | Let’s make a paper boat. | makes, making, made
do | verb | to carry out an action or a job | What do you do after school? | does, doing, did, done
have | verb | to own or hold something | I have a new bag. | has, having, had
get | verb | to receive something | I get a present on my birthday. | gets, getting, got
give | verb | to let someone have something | Give the book to Siti. | gives, giving, gave, given
take | verb | to carry something with you | Take your umbrella. | takes, taking, took, taken
bring | verb | to carry something to a place | Bring your lunch tomorrow. | brings, bringing, brought
buy | verb | to get something with money | I want to buy a pencil. | buys, buying, bought
sell | verb | to give something for money | They sell fish at the market. | sells, selling, sold
pay | verb | to give money for something | Pay the driver, please. | pays, paying, paid
borrow | verb | to use something that is not yours and give it back | Can I borrow your pen? | borrows, borrowing, borrowed
lend | verb | to let someone use your thing for a short time | Can you lend me a ruler? | lends, lending, lent
share | verb | to let others have or use some of your things | Please share your food. | shares, sharing, shared
run | verb | to move fast on your feet | Don’t run in the classroom. | runs, ran
walk | verb | to move on your feet, not fast | We walk to school. | walks, walking, walked
jump | verb | to push yourself up in the air | Frogs jump very far. | jumps, jumping, jumped
climb | verb | to go up something | Monkeys climb trees. | climbs, climbing, climbed
swim | verb | to move in water with your arms and legs | I can swim well. | swims, swam, swum
fly | verb | to move through the air | Birds can fly. | flies, flying, flew, flown
ride | verb | to sit on a bike or a horse and make it go | I ride my bike to school. | rides, riding, rode, ridden
drive | verb | to make a car or bus go | My aunt can drive a lorry. | drives, driving, drove, driven
sit | verb | to rest on a chair or on the floor | Please sit down. | sits, sitting, sat
stand | verb | to be on your feet | Stand up, please. | stands, standing, stood
sleep | verb | to close your eyes and rest at night | I sleep for nine hours. | sleeps, sleeping, slept
cook | verb | to make food with heat | My father can cook rice. | cooks, cooked
clean | verb | to take away dirt | We clean our classroom. | cleans, cleaning, cleaned
wash | verb | to clean with water | Wash your hands before you eat. | washes, washing, washed
sweep | verb | to clean the floor with a broom | I sweep the kitchen. | sweeps, sweeping, swept
brush | verb | to make your hair or teeth clean and tidy | Brush your hair. | brushes, brushing, brushed
carry | verb | to hold something and move it | Can you carry this box? | carries, carrying, carried
help | verb | to do something good for someone | I help my mother at home. | helps, helping, helped
feed | verb | to give food to a person or an animal | We feed the ducks. | feeds, feeding, fed
visit | verb | to go and see a person or a place | We visit our grandparents. | visits, visiting, visited
study | verb | to learn about something | I study every evening. | studies, studying, studied
learn | verb | to get to know something new | We learn new words every day. | learns, learning, learned, learnt
teach | verb | to help someone learn | My aunt can teach you to swim. | teaches, teaching, taught
draw | verb | to make a picture with a pencil | I draw pictures of animals. | draws, drawing, drew, drawn
sing | verb | to make music with your voice | We sing a song in class. | sings, sang, sung
dance | verb | to move your body to music | They dance very well. | dances, danced
laugh | verb | to make a happy sound at something funny | His jokes make me laugh. | laughs, laughing, laughed
smile | verb | to make a happy face | Smile for the photo! | smiles, smiling, smiled
cry | verb | to have tears in your eyes | Don’t cry. You’re all right. | cries, crying, cried
think | verb | to use your mind | Think before you answer. | thinks, thinking, thought
know | verb | to have something in your mind | I know the answer! | knows, knowing, knew, known
understand | verb | to know what something means | I don’t understand this word. | understands, understanding, understood
remember | verb | to keep something in your mind | Remember to bring your book. | remembers, remembering, remembered
forget | verb | to not remember | Don’t forget your bag. | forgets, forgetting, forgot, forgotten
find | verb | to see something you were looking for | I can’t find my shoes. | finds, finding, found
lose | verb | to not know where something is; to not win | Don’t lose your ticket. | loses, losing, lost
win | verb | to be the best in a game | We want to win the match. | wins, winning, won
start | verb | to begin | Classes start at half past seven. | starts, starting, started
finish | verb | to come to the end | Finish your homework first. | finishes, finishing, finished
stop | verb | to not move or not do something any more | Stop! The light is red. | stops, stopping, stopped
open | verb | to make something not closed | Open your books. | opens, opening, opened
close | verb | to shut something | Close the window, please. | closes, closing, closed
cut | verb | to use a knife or scissors on something | Cut the cake into six pieces. | cuts, cutting
break | verb | to make something go into pieces | Be careful. Don’t break the cup. | breaks, breaking, broke, broken
fall | verb | to drop down to the ground | Leaves fall from the tree. | falls, falling, fell, fallen
catch | verb | to take hold of something that is moving | Catch the ball! | catches, catching, caught
throw | verb | to send something through the air | Throw the ball to me. | throws, throwing, threw, thrown
kick | verb | to hit something with your foot | Kick the ball! | kicks, kicking, kicked
wear | verb | to have clothes on your body | We wear a uniform to school. | wears, wearing, wore, worn
want | verb | to wish to have something | I want some water. | wants, wanting, wanted
need | verb | to must have something | Plants need water. | needs, needing, needed
like | verb | to think something is nice | I like mangoes. | likes, liking, liked
love | verb | to like very much | I love my family. | loves, loving, loved
wait | verb | to stay until something happens | Wait for me! | waits, waiting, waited
grow | verb | to get bigger | Plants grow in the sun. | grows, growing, grew, grown
build | verb | to make something by putting parts together | They build houses. | builds, building, built
send | verb | to make something go to another place | I will send you a message. | sends, sending, sent
arrive | verb | to get to a place | We arrive at school at seven. | arrives, arriving, arrived
leave | verb | to go away from a place | The bus will leave at eight. | leaves, leaving, left
turn | verb | to move to the left or right | Turn right at the bank. | turns, turning, turned
cross | verb | to go from one side to the other | Look left and right before you cross. | crosses, crossing, crossed
choose | verb | to pick the one you want | Choose the best answer. | chooses, choosing, chose, chosen
try | verb | to do your best to do something | Try again! | tries, trying, tried
use | verb | to do something with a thing | Use a pencil to draw. | uses, using, used
live | verb | to have your home in a place | I live in Melaka. | lives, living, lived
work | verb | to do a job | Nurses work at night too. | works, working, worked
enjoy | verb | to like doing something | I enjoy reading. | enjoys, enjoying, enjoyed
invite | verb | to ask someone to come | I will invite you to my party. | invites, inviting, invited
big | adjective | large; not small | An elephant is big. | bigger, biggest
small | adjective | little; not big | An ant is small. | smaller, smallest
short | adjective | not long or not tall | My pencil is short. | shorter, shortest
long | adjective | not short | A snake is long. | longer, longest
fast | adjective | moving quickly | The train is fast. | faster, fastest
slow | adjective | not fast | A turtle is slow. | slower, slowest
high | adjective | far up from the ground | That is a high mountain. | higher, highest
low | adjective | near the ground | The wall is low. | lower, lowest
strong | adjective | able to lift heavy things; not weak | An elephant is strong. | stronger, strongest
weak | adjective | not strong | I felt weak when I was ill. | weaker, weakest
heavy | adjective | hard to lift | This bag is heavy. | heavier, heaviest
light | adjective | easy to lift; not heavy | A feather is light. | lighter, lightest
new | adjective | just made or just bought | I have a new pencil case. | newer, newest
old | adjective | not new or not young | This is an old tree. | older, oldest
young | adjective | not old | The baby is too young to walk. | younger, youngest
good | adjective | nice; not bad | This is a good book. | better, best
bad | adjective | not good | We had bad weather. | worse, worst
happy | adjective | feeling good; smiling | I am happy today. | happier, happiest
sad | adjective | not happy | She is sad because her cat is ill. | sadder, saddest
hungry | adjective | wanting food | I’m hungry. Let’s eat! | hungrier, hungriest
tired | adjective | needing rest or sleep | I am tired after the game. | 
ill | adjective | not well; sick | Ali is ill, so he is at home. |
clever | adjective | quick to learn and understand | She is a clever girl. | cleverer, cleverest
kind | adjective | good and helpful to others | Be kind to animals. | kinder, kindest
brave | adjective | not afraid | The firefighters are brave. | braver, bravest
polite | adjective | using good manners | Be polite and say “please”. | politer, politest
rude | adjective | not polite | It is rude to shout at people. | ruder, rudest
lazy | adjective | not wanting to work | The lazy cat sleeps all day. | lazier, laziest
careful | adjective | thinking about what you do so nothing bad happens | Be careful! The floor is wet. |
beautiful | adjective | very nice to look at | What a beautiful flower! |
ugly | adjective | not nice to look at | The ugly duckling became a swan. | uglier, ugliest
dirty | adjective | not clean | My shoes are dirty. | dirtier, dirtiest
wet | adjective | with water on it | My hair is wet. | wetter, wettest
dry | adjective | not wet | The clothes are dry now. | drier, driest
noisy | adjective | making a lot of sound | The class is noisy. | noisier, noisiest
loud | adjective | easy to hear; not quiet | The music is too loud. | louder, loudest
easy | adjective | not difficult | This question is easy. | easier, easiest
difficult | adjective | hard to do; not easy | The last question was difficult. |
dangerous | adjective | able to hurt you; not safe | Crocodiles are dangerous. |
safe | adjective | not in danger | You are safe here. | safer, safest
cheap | adjective | costing only a little money | This pen is cheap. | cheaper, cheapest
expensive | adjective | costing a lot of money | That phone is expensive. |
full | adjective | with no space left inside | The glass is full. | fuller, fullest
empty | adjective | with nothing inside | The box is empty. | emptier, emptiest
sweet | adjective | tasting like sugar | This mango is sweet. | sweeter, sweetest
sour | adjective | tasting like a lemon | This lime is sour. |
spicy | adjective | with a hot taste, like chilli | This curry is spicy. | spicier, spiciest
early | adverb | before the usual time | I wake up early on school days. | earlier, earliest
late | adverb | after the right time | The bus came late today. | later, latest
interesting | adjective | making you want to know more | This book is interesting. |
famous | adjective | known by many people | He is a famous singer. |
ready | adjective | able to start now | Are you ready? Let’s go! |
always | adverb | every time | I always brush my teeth. |
usually | adverb | most of the time | I usually walk to school. |
often | adverb | many times | We often eat fish. |
sometimes | adverb | not every time | Sometimes I read in bed. |
never | adverb | not at any time | I never play on the road. |
now | adverb | at this time | She is sleeping now. |
today | adverb | on this day | Today is Monday. |
yesterday | adverb | on the day before today | It rained yesterday. |
tomorrow | adverb | on the day after today | We have a test tomorrow. |
here | adverb | in this place | Sit here, please. |
there | adverb | in that place | My house is over there. |
quickly | adverb | in a fast way | He ran quickly. |
slowly | adverb | in a slow way | The snail moves slowly. |
again | adverb | one more time | Please say it again. |
very | adverb | used to make a word stronger | It is very hot. |
too | adverb | also; more than is good | I like it too. |
in | preposition | inside | The cat is in the box. |
on | preposition | touching the top of | The book is on the table. |
under | preposition | below | The ball is under the bed. |
behind | preposition | at the back of | The boy is behind the tree. |
in front of | preposition | just before; not behind | The bus is in front of the school. |
next to | preposition | at the side of | Sit next to me. |
between | preposition | with one thing on each side | The bank is between the shop and the school. |
near | preposition | not far from | I live near the river. |
opposite | preposition | on the other side of the road or room | The park is opposite the library. |
with | preposition | together; using | I play with my brother. |
and | connector | used to join words or ideas | I have a cat and a dog. |
but | connector | used to join two different ideas | I like tea, but I don’t like coffee. |
or | connector | used to give a choice | Do you want milk or juice? |
because | connector | used to give a reason | I am wet because it is raining. |
so | connector | used to tell a result | It was raining, so we stayed at home. |
before | connector | at an earlier time than | Wash your hands before you eat. |
after | connector | at a later time than | I play after I finish my homework. |
when | question word | asks about time | When is your birthday? |
what | question word | asks about a thing | What is your name? |
who | question word | asks about a person | Who is that man? |
where | question word | asks about a place | Where do you live? |
why | question word | asks about a reason | Why are you sad? |
how | question word | asks about the way | How do you go to school? |
which | question word | asks you to choose | Which bag is yours? |
whose | question word | asks about the owner | Whose pencil is this? |
boy | noun | a young man; a male child | The boy is riding a bike. | boys
girl | noun | a young woman; a female child | The girl is drawing a cat. | girls
man | noun | a grown-up boy | The man is reading a newspaper. | men
woman | noun | a grown-up girl | The woman is a doctor. | women
child | noun | a young person | The child is playing in the sand. | children
family | noun | your parents, brothers, sisters and other relatives | There are five people in my family. | families
uncle | noun | the brother of your father or mother | My uncle lives in Kedah. | uncles
aunt | noun | the sister of your father or mother | My aunt is a nurse. | aunts
cousin | noun | the child of your uncle or aunt | My cousin is the same age as me. | cousins
nurse | noun | a person who takes care of sick people | The nurse is very kind. | nurses
neighbour | noun | a person who lives near you | Our neighbour has a big dog. | neighbours
house | noun | a building where people live | Our house has three bedrooms. | houses
table | noun | a flat thing with legs that you eat or work at | The food is on the table. | tables
flower | noun | the pretty part of a plant | This flower smells nice. | flowers
grass | noun | the short green plant on a field | Cows eat grass. |
river | noun | a long line of water that goes to the sea | There are fish in the river. | rivers
mountain | noun | a very high hill | Mount Kinabalu is a high mountain. | mountains
beach | noun | the sand next to the sea | We play on the beach. | beaches
road | noun | a hard way for cars | Look before you cross the road. | roads
shop | noun | a place where you buy things | The shop sells toys. | shops
park | noun | an open place with trees and grass | We run in the park. | parks
city | noun | a very big town | Kuala Lumpur is a big city. | cities
country | noun | a land with its own government | Malaysia is my country. | countries
world | noun | the Earth and everyone on it | There are many languages in the world. |
morning | noun | the first part of the day | Good morning, teacher! | mornings
afternoon | noun | the time between noon and evening | We play in the afternoon. | afternoons
evening | noun | the end of the day, before night | We walk in the evening. | evenings
night | noun | the dark part of the day | Stars come out at night. | nights
day | noun | twenty-four hours | What day is it today? | days
week | noun | seven days | We have PE twice a week. | weeks
month | noun | about thirty days | My birthday is next month. | months
year | noun | twelve months | I am in Year Four this year. | years
birthday | noun | the day you were born, every year | Happy birthday, Amy! | birthdays
holiday | noun | a day with no school or work | We went to Perlis for our holiday. | holidays
money | noun | coins and notes you use to buy things | I save my money in a tin. |
story | noun | words that tell what happened | Tell me a story! | stories
word | noun | letters together that mean something | What does this word mean? | words
sentence | noun | a group of words that starts with a capital letter and ends with a full stop | Write one sentence about your cat. | sentences
question | noun | what you ask | May I ask a question? | questions
picture | noun | a drawing or a photo | Look at the picture. | pictures
music | noun | sounds that people sing or play | I like this music. |
game | noun | something you play | Chess is a quiet game. | games
animal | noun | a living thing that can move, like a cat or a bird | The whale is a very big animal. | animals
food | noun | the things we eat | The food smells good. |
weather | noun | if it is sunny, rainy, hot or cold outside | The weather is nice today. |
rainbow | noun | the bands of colours in the sky after rain | Look! A rainbow! | rainbows
star | noun | a small light in the sky at night | I can see a bright star. | stars
hobby | noun | something you like to do in your free time | My hobby is drawing. | hobbies
job | noun | the work a person does for money | She has a new job at the bank. | jobs
problem | noun | something that is hard to fix | We can solve this problem together. | problems
idea | noun | a plan or a thought | That’s a good idea! | ideas`;

  // word class of the vocabulary sets (nouns unless listed here)
  const CLASS = { colours: 'adjective', numbers: 'number', weather: 'adjective', countries: 'adjective', routine: 'phrase', chores: 'phrase', feelings: 'adjective' };
  const ONE = { decorate: 'verb', celebrate: 'verb', healthy: 'adjective', delicious: 'adjective', rest: 'verb', crowded: 'adjective', quiet: 'adjective', modern: 'adjective', hunt: 'verb', endangered: 'adjective', protect: 'verb', revise: 'verb', fresh: 'adjective', greasy: 'adjective', vegetarian: 'adjective', thirsty: 'adjective', curly: 'adjective', tall: 'adjective', slim: 'adjective', elderly: 'adjective', generous: 'adjective', 'be born': 'phrase', 'grow up': 'phrase', pack: 'verb', abroad: 'adverb', rescue: 'verb', injured: 'adjective', ancient: 'adjective', overtake: 'verb', recycle: 'verb', reduce: 'verb', reuse: 'verb', save: 'verb' };
  const FORMS = { foot: 'feet', tooth: 'teeth', sheep: 'sheep', fish: 'fish', fisherman: 'fishermen', tomato: 'tomatoes', baby: 'babies', library: 'libraries', butterfly: 'butterflies', century: 'centuries', ferry: 'ferries', trophy: 'trophies', cherry: 'cherries', lorry: 'lorries', tall: 'taller, tallest', hot: 'hotter, hottest', cold: 'colder, coldest', decorate: 'decorates, decorating, decorated', celebrate: 'celebrates, celebrating, celebrated', protect: 'protects, protecting, protected', recycle: 'recycles, recycling, recycled', reduce: 'reduces, reducing, reduced', reuse: 'reuses, reusing, reused', save: 'saves, saving, saved', overtake: 'overtakes, overtaking, overtook, overtaken', rescue: 'rescues, rescuing, rescued', revise: 'revises, revising, revised', hunt: 'hunts, hunting, hunted', pack: 'packs, packing, packed', rest: 'rests, resting, rested' };

  // full dictionary meanings for words whose meaning in words.js is written as a quiz clue
  const DEF = {
    "friend": "a person you know well and like",
    "book": "pages with words or pictures that you read",
    "pencil": "a thin wooden stick that you write or draw with",
    "pen": "a thing you write with, using ink",
    "bag": "a thing you use to carry other things",
    "ruler": "a flat stick for measuring and drawing straight lines",
    "scissors": "a tool with two blades for cutting paper",
    "chair": "a seat for one person",
    "eraser": "a small thing that rubs out pencil marks",
    "desk": "a table where you read and write",
    "car": "a machine with four wheels that takes people along the road",
    "bike": "a thing with two wheels that you ride; a bicycle",
    "train": "a long line of carriages that runs on a railway track",
    "drum": "a round thing that you hit to make music",
    "balloon": "a small rubber bag that gets big when you fill it with air",
    "bread": "food made from flour and baked in an oven",
    "egg": "the oval thing a hen lays, which we can eat",
    "bed": "a piece of furniture you sleep on",
    "hat": "a thing you wear on your head",
    "box": "a container with flat sides that you keep things in",
    "bus": "a long vehicle that carries many people",
    "key": "a small metal thing that opens a lock",
    "leg": "the part of your body between your hip and your foot",
    "cup": "a small container with a handle, for drinks",
    "stairs": "steps that go up or down inside a building",
    "door": "the thing you open to go into a room",
    "window": "the glass part of a wall that lets in light",
    "clock": "a thing that shows the time",
    "lamp": "a thing that gives light",
    "shirt": "clothing for the top of your body, with a collar and buttons",
    "trousers": "clothing that covers both legs",
    "cap": "a soft hat with a flat part at the front",
    "socks": "soft clothing for your feet that you wear inside shoes",
    "shoes": "things you wear on your feet when you go out",
    "shoe": "a thing you wear on your foot when you go out",
    "jacket": "a short coat",
    "glasses": "two pieces of glass in a frame that help you see",
    "gloves": "clothing for your hands, with a part for each finger",
    "eye": "the part of your face that you see with",
    "ear": "the part of your head that you hear with",
    "nose": "the part of your face that you smell with",
    "mouth": "the part of your face that you eat and speak with",
    "hand": "the part of your body at the end of your arm",
    "arm": "the part of your body between your shoulder and your hand",
    "foot": "the part of your body at the end of your leg",
    "tooth": "one of the hard white things in your mouth",
    "hair": "the thin threads that grow on your head",
    "sand": "very tiny pieces of rock, found on a beach",
    "boat": "a small vehicle that travels on water",
    "umbrella": "a thing you hold over your head to keep off rain or sun",
    "bucket": "a round container with a handle, for carrying water or sand",
    "spoon": "a thing with a round end that you eat soup with",
    "hospital": "a place where doctors and nurses help sick people",
    "bank": "a place where people keep their money",
    "school": "a place where children learn",
    "mosque": "a place where Muslims pray",
    "library": "a place where you can read and borrow books",
    "market": "a place where people buy and sell food and other things",
    "restaurant": "a place where you buy and eat a meal",
    "playground": "a place with slides and swings where children play",
    "bus station": "a place where buses start and stop",
    "cinema": "a place where you watch films on a big screen",
    "post office": "a place where you send letters and parcels",
    "doctor": "a person who helps people who are ill",
    "farmer": "a person who grows food and keeps animals",
    "police officer": "a person who keeps us safe and catches thieves",
    "firefighter": "a person who puts out fires",
    "chef": "a person who cooks in a restaurant",
    "pilot": "a person who flies a plane",
    "teacher": "a person who helps you learn at school",
    "mechanic": "a person who repairs cars",
    "dentist": "a person who looks after your teeth",
    "fisherman": "a person who catches fish for a living",
    "sunny": "with a lot of light from the sun",
    "rainy": "with a lot of rain",
    "cloudy": "with many clouds in the sky",
    "windy": "with a lot of wind",
    "stormy": "with strong wind, heavy rain and thunder",
    "snowy": "with a lot of snow",
    "hot": "having a lot of heat; not cold",
    "cold": "having very little heat; not hot",
    "onion": "a round vegetable with a strong smell and many layers",
    "monkey": "an animal with a long tail that climbs trees",
    "bat": "a small animal with wings that flies at night",
    "parade": "a line of people marching down the street to celebrate",
    "vegetables": "plants that we eat, such as carrots and cabbage",
    "fruit": "the sweet part of a plant that we eat, such as a mango",
    "sugar": "sweet white or brown grains that we put in food and drinks",
    "aeroplane": "a machine with wings that carries people through the sky",
    "helicopter": "a machine that flies with blades that spin on top",
    "motorcycle": "a vehicle with two wheels and an engine",
    "lorry": "a big vehicle that carries heavy goods",
    "ambulance": "a vehicle that takes sick people to hospital",
    "bicycle": "a thing with two wheels and pedals that you ride",
    "taxi": "a car with a driver that you pay to take you somewhere",
    "traffic lights": "red, yellow and green lights that tell cars to stop or go",
    "badminton": "a game where you hit a shuttlecock over a net",
    "basketball": "a game where you throw a big ball through a high hoop",
    "volleyball": "a game where two teams hit a ball over a net with their hands",
    "table tennis": "a game where you hit a very small ball over a net on a table",
    "toothache": "a pain in a tooth",
    "fever": "an illness that makes your body too hot",
    "cough": "a loud sound when air comes out of your throat",
    "sore throat": "a pain in your throat",
    "medicine": "something you take to get better when you are ill",
    "bandage": "a piece of cloth that you put around a cut",
    "bridge": "a thing built over a river or road so people can cross",
    "stadium": "a very big place where people watch sport",
    "airport": "a place where planes take off and land",
    "pavement": "the path beside a road where people walk",
    "wings": "the parts of a bird or plane that help it fly",
    "tail": "the long part at the back of an animal’s body",
    "Science": "the subject about nature and how things work",
    "Mathematics": "the subject about numbers and shapes",
    "History": "the subject about the past",
    "Geography": "the subject about countries, land and maps",
    "Art": "the subject where you draw, paint and make things",
    "timetable": "a list that shows when lessons or buses are",
    "energy": "the power your body needs to move and work",
    "bottle": "a tall container for water or other drinks",
    "medal": "a round piece of metal given to a winner",
    "vegetarian": "not eating any meat",
    "curly": "with many curves; not straight",
    "suitcase": "a case for carrying your clothes on a trip",
    "passport": "a small book that you need to enter another country",
    "ticket": "a piece of paper that shows you have paid",
    "tent": "a small house made of cloth that you use for camping",
    "camera": "a thing for taking photos",
    "hotel": "a building where you pay to sleep when you travel",
    "souvenir": "a thing you buy to remember a holiday",
    "sunscreen": "a cream that protects your skin from the sun",
    "flood": "a lot of water covering land that is usually dry",
    "earthquake": "a sudden strong shaking of the ground",
    "landslide": "a fall of earth and rocks down a hill",
    "candle": "a stick of wax that burns to give light",
    "typewriter": "an old machine with keys that prints letters on paper",
    "well": "a deep hole in the ground where people get water",
    "engineer": "a person who designs bridges, roads or machines",
    "architect": "a person who designs buildings",
    "journalist": "a person who writes news stories",
    "scientist": "a person who studies science",
    "astronaut": "a person who travels into space",
    "vet": "a doctor for animals",
    "photographer": "a person who takes photos as a job",
    "librarian": "a person who works in a library",
    "plumber": "a person who repairs water pipes",
    "electrician": "a person who repairs lights and wires",
    "translator": "a person who changes words from one language to another",
    "helmet": "a hard hat that protects your head",
    "seat belt": "a strong belt that keeps you safe in a car",
    "planet": "a very big round thing that goes around a star, such as Earth",
    "surprised": "feeling that something is sudden or not expected",
    "angry": "feeling very unhappy with someone; mad",
    "frightened": "afraid; feeling fear",
    "embarrassed": "feeling shy or silly in front of other people",
    "wake up": "to stop sleeping",
    "map": "a drawing that shows where places are",
    "present": "a thing you give to someone; a gift",
  };
  // words with a second meaning
  const ALSO = { orange: ['noun', 'a round fruit with thick skin and sweet juice', 'I ate an orange after lunch.'], cold: ['noun', 'an illness that makes you sneeze', 'I have a cold, so I can’t swim.'], bat: ['noun', 'the thing you hit the ball with in some games', 'Hold the bat with two hands.'], hot: ['adjective', 'with the taste of chilli; spicy', 'This sambal is very hot!'], light: ['noun', 'the thing that helps us see in the dark', 'Turn on the light, please.'], well: ['adverb', 'in a good way', 'She sings very well.'], coach: ['noun', 'a big bus for long trips', 'We went to Johor by coach.'], save: ['verb', 'to keep money and not spend it', 'I save one ringgit every day.'], watch: ['noun', 'a small clock on your arm', 'My watch says it is ten o’clock.'], present: ['noun', 'this time; now', 'Think about the present, not the past.'], turn: ['noun', 'the time when you can do something', 'It’s your turn to play.'], fly: ['noun', 'a small insect with wings', 'There is a fly on the cake!'], clean: ['adjective', 'not dirty', 'My hands are clean.'], open: ['adjective', 'not closed', 'The door is open.'], rest: ['noun', 'the part that is left', 'You can eat the rest of the cake.'] };
  const map = new Map(), ex = Object.fromEntries(EX.trim().split('\n').map((l) => { const i = l.indexOf(': '); return [l.slice(0, i), l.slice(i + 2)]; }));
  const yearOf = {}; [1, 2, 3, 4, 5, 6].forEach((t) => window.CURRICULUM[t].units.forEach((u) => u.gens.forEach(([, c]) => { if (c.v && !yearOf[c.v]) yearOf[c.v] = t; })));
  Object.entries(window.WORDS).forEach(([set, ws]) => ws.forEach((w) => {
    if (map.has(w.en)) { const e = map.get(w.en); return; }
    map.set(w.en, { w: w.en, cls: ONE[w.en] || CLASS[set] || 'noun', def: set === 'countries' ? w.def.replace('a person from', 'from') : DEF[w.en] || w.def, ex: ex[w.en], pic: w.pic, year: yearOf[set], forms: (FORMS[w.en] || '').split(', ').filter(Boolean) });
  }));
  MORE.trim().split('\n').forEach((l) => { const [w, cls, def, e, f] = l.split('|').map((x) => x.trim()); if (!map.has(w)) map.set(w, { w, cls, def, ex: e, forms: (f || '').split(', ').filter(Boolean) }); });
  Object.entries(ALSO).forEach(([w, a]) => { if (a && map.has(w)) map.get(w).also = a; });
  const list = [...map.values()].sort((a, b) => a.w.localeCompare(b.w, 'en', { sensitivity: 'base' }));
  const low = (x) => x.toLowerCase().replace(/[’‘`]/g, "'").trim();

  // small spelling mistakes still find the word
  const dist = (a, b) => { const d = [...Array(a.length + 1)].map((_, i) => [i]); for (let j = 1; j <= b.length; j++) d[0][j] = j; for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) { d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1); } return d[a.length][b.length]; };
  function search(text) {
    const q = low(text); if (!q) return { hits: [], near: false };
    const rank = (e) => { const w = low(e.w), f = e.forms.map(low); return w === q ? 0 : f.includes(q) ? 1 : w + 's' === q || w + 'es' === q ? 1 : w.startsWith(q) ? 2 : w.split(' ').some((x) => x.startsWith(q)) ? 3 : f.some((x) => x.startsWith(q)) && q.length > 2 ? 4 : q.length > 2 && w.includes(q) ? 5 : q.length > 2 && new RegExp('\\b' + q.replace(/[^a-z']/g, '.'), 'i').test(e.def) ? 6 : 9; };
    const hits = list.map((e) => [rank(e), e]).filter((x) => x[0] < 9).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
    if (hits.length || q.length < 3) return { hits, near: false };
    return { hits: list.map((e) => [Math.min(...[e.w, ...e.forms].map((x) => dist(q, low(x)))), e]).filter((x) => x[0] <= (q.length > 5 ? 3 : 2)).sort((a, b) => a[0] - b[0]).slice(0, 6).map((x) => x[1]), near: true };
  }
  window.DICT = { list, search };
})();
