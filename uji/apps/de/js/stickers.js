/* Album pelekat haiwan / animal sticker album: every sticker teaches one German animal word. */
(function () {
  const L = (a, b) => window.L(a, b);
  // id | emoji | extra | rarity 1-4 | German | Bahasa Melayu | English | joke MS | joke EN | sound
  const RAW = `
katze|🐱|🕶️|1|die Katze|kucing|cat|Miau! Saya tidur 16 jam. Gute Nacht!|Miau! I sleep 16 hours. Gute Nacht!|meow
huhn|🐔|⏰|1|das Huhn|ayam|chicken|Guten Morgen! Bangun, belajar!|Guten Morgen! Wake up and learn!|cluck
frosch|🐸|👑|2|der Frosch|katak|frog|Quak! Saya raja kolam.|Quak! I am king of the pond.|ribbit
ziege|🐐|🏆|3|die Ziege|kambing|goat|Saya juara der, die, das.|I am the der, die, das champion.|baa
affe|🐒|🍌|1|der Affe|monyet|monkey|Eine Banane, bitte!|Eine Banane, bitte!|squeak
schnecke|🐌|✅|1|die Schnecke|siput|snail|Langsam tak apa, asal betul.|Langsam is fine, if it is right.|boing
ente|🦆|☂️|1|die Ente|itik|duck|Es regnet? Hebat!|Es regnet? Wonderful!|quack
kuh|🐄|🥛|1|die Kuh|lembu|cow|Muh! Itu “moo” dalam bahasa Jerman.|Muh! That is German for “moo”.|moo
krabbe|🦀|↔️|2|die Krabbe|ketam|crab|Links, rechts, links, rechts!|Links, rechts, links, rechts!|chomp
elefant|🐘|🧠|2|der Elefant|gajah|elephant|Saya tidak pernah lupa artikel.|I never forget an article.|trumpet
panda|🐼|🎋|1|der Panda|panda|panda|Schwarz und weiß, itu saya.|Schwarz und weiß, that is me.|grunt
pinguin|🐧|🧊|1|der Pinguin|penguin|penguin|Kalt? Saya suka!|Kalt? I love it!|honk
eule|🦉|🎓|3|die Eule|burung hantu|owl|Wer? Wie? Was? Hu-hu!|Wer? Wie? Was? Hoo-hoo!|hoot
fuchs|🦊|❓|1|der Fuchs|musang|fox|Warum? Saya suka bertanya.|Warum? I like asking.|squeak
baer|🐻|🍯|1|der Bär|beruang|bear|Saya perlu dua titik pada ä.|I need two dots on my ä.|growl
koala|🐨|💤|1|der Koala|koala|koala|Ich bin müde…|Ich bin müde…|snore
loewe|🦁|📣|3|der Löwe|singa|lion|Muncungkan bibir: Löööwe!|Round your lips: Löööwe!|roar
giraffe|🦒|📏|2|die Giraffe|zirafah|giraffe|Ich bin groß. Sehr groß.|Ich bin groß. Sehr groß.|boing
zebra|🦓|⚫|1|das Zebra|kuda belang|zebra|Z berbunyi “ts”: Tsebra!|Z sounds like “ts”: Tsebra!|honk
kamel|🐫|🏜️|1|das Kamel|unta|camel|Heiß? Ya, sangat heiß.|Heiß? Yes, very heiß.|grunt
hase|🐰|👂|2|der Hase|arnab|hare; rabbit|Telinga besar untuk mendengar bunyi ch.|Big ears for hearing the ch sound.|squeak
igel|🦔|✏️|1|der Igel|landak kecil|hedgehog|Pensel saya sentiasa tajam.|My pencils are always sharp.|squeak
krake|🐙|✍️|2|der Krake|sotong kurita|octopus|Acht Arme! Lapan tangan!|Acht Arme! Eight arms!|boing
hai|🦈|🦷|3|der Hai|jerung|shark|Hai! Saya bukan menyapa, itu nama saya.|I am not saying “hi”. Hai is my name.|chomp
wal|🐳|💯|2|der Wal|ikan paus|whale|Groß, größer, Wal!|Groß, größer, Wal!|honk
delfin|🐬|💬|1|der Delfin|ikan lumba-lumba|dolphin|Wie geht es dir?|Wie geht es dir?|squeak
papagei|🦜|🔁|1|der Papagei|burung kakak tua|parrot|Danke, bitte! Danke, bitte!|Danke, bitte! Danke, bitte!|squeak
pferd|🐴|🥕|2|das Pferd|kuda|horse|Sebut Pf dengan cepat: Pferd!|Say Pf quickly: Pferd!|honk
tiger|🐯|🇲🇾|4|der Tiger|harimau|tiger|Ich komme aus Malaysia!|Ich komme aus Malaysia!|roar
schildkroete|🐢|🚀|4|die Schildkröte|kura-kura|turtle|Langsam? Bukan hari ini!|Langsam? Not today!|boing
schmetterling|🦋|🌈|4|der Schmetterling|rama-rama|butterfly|Nama paling panjang, sayap paling cantik.|The longest name, the prettiest wings.|kaching`.trim().split('\n').map((l) => l.split('|'));
  const RARITY = { 1: ['Biasa', 'Common', '#6f9f36'], 2: ['Jarang', 'Rare', '#2f7de1'], 3: ['Epik', 'Epic', '#8e44ec'], 4: ['Legenda', 'Legendary', '#c98a00'] };
  const list = RAW.map(([id, a, x, r, de, ms, en, jm, je, snd]) => ({ id, a, x, r: +r, de, snd, get name() { return L(ms, en); }, get joke() { return L(jm, je); } }));
  const byId = Object.fromEntries(list.map((s) => [s.id, s]));
  const tilt = (id) => { let h = 0; for (const c of id) h = (h * 31 + c.charCodeAt(0)) | 0; return ((h % 9) - 4) * 0.9; };
  function pick(luck = 0) {
    const w = { 1: 60 - luck * 12, 2: 28 + luck * 4, 3: 10 + luck * 5, 4: 2 + luck * 3 };
    let r = Math.random() * (w[1] + w[2] + w[3] + w[4]), rar = 1;
    for (const k of [1, 2, 3, 4]) { r -= w[k]; if (r <= 0) { rar = k; break; } }
    const pool = list.filter((s) => s.r === rar);
    return pool[Math.floor(Math.random() * pool.length)];
  }
  function html(s, { locked = false, count = 0, big = false } = {}) {
    const [rm, re, col] = RARITY[s.r];
    if (locked) return `<div class="stk locked" style="--rc:${col};--tilt:${tilt(s.id)}deg"><div class="stk-art"><span class="stk-a">${s.a}</span></div><div class="stk-n">???</div><div class="stk-r">${L(rm, re)}</div></div>`;
    return `<button type="button" class="stk ${big ? 'big' : ''} r${s.r}" data-act="stksnd" data-id="${s.id}" style="--rc:${col};--tilt:${tilt(s.id)}deg">
      ${count > 1 ? `<span class="stk-c">×${count}</span>` : ''}
      <span class="stk-art"><span class="stk-a">${s.a}</span><span class="stk-x">${s.x}</span></span>
      <span class="stk-n" lang="de">${s.de.replace(/^(der|die|das)/, '<b class="a-$1">$1</b>')}</span><span class="stk-m">${s.name}</span><span class="stk-j">${s.joke}</span><span class="stk-r">${'★'.repeat(s.r)} ${L(rm, re)}</span></button>`;
  }
  window.STICKERS = { list, byId, pick, html, RARITY, sound: (id) => { const s = byId[id]; if (s && window.SFX) SFX.animal(s.snd); } };
})();
