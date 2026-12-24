/* Animal sticker album: each sticker teaches one animal's Mandarin name. */
(function () {
  const L = (a, b) => window.L(a, b);
  // id | animal | accessory | rarity 1-4 | characters | pinyin | BM name | EN name | BM joke | EN joke | sound
  const list = `
kucing|🐱|🕶️|1|猫|māo|Kucing|Cat|Namaku māo, bunyiku pun miau!|My name is māo and I say miaow!|meow
anjing|🐶|🧢|1|狗|gǒu|Anjing|Dog|Nada ketiga: turun, naik, woof!|Third tone: dip, rise, woof!|woof
ayam|🐔|⏰|1|鸡|jī|Ayam|Chicken|Zǎo'ān! Bangun semua!|Zǎo'ān! Wake up, everyone!|cluck
itik|🦆|💦|1|鸭子|yāzi|Itik|Duck|Berenang dulu, belajar kemudian.|Swim first, study later.|quack
lembu|🐄|🥛|1|牛|niú|Lembu|Cow|Niúnǎi segar daripada saya!|Fresh niúnǎi from me!|moo
kambing|🐐|🏆|1|羊|yáng|Kambing|Goat|Lihat dua tandukku pada 羊.|Spot my two horns in 羊.|baa
arnab|🐰|👂|1|兔子|tùzi|Arnab|Rabbit|Telinga besar untuk dengar nada.|Big ears for hearing tones.|squeak
monyet|🐒|🍌|1|猴子|hóuzi|Monyet|Monkey|Xiāngjiāo? Ya, sila!|Xiāngjiāo? Yes, please!|squeak
burung|🐦|🎵|1|鸟|niǎo|Burung|Bird|Saya menyanyi empat nada.|I sing all four tones.|chirp
ikan|🐟|💧|1|鱼|yú|Ikan|Fish|Blub blub, itu nada kedua.|Blub blub, second tone.|bubble
kuda|🐴|🌾|2|马|mǎ|Kuda|Horse|Saya mǎ, bukan mā!|I am mǎ, not mā!|honk
gajah|🐘|🧠|2|大象|dàxiàng|Gajah|Elephant|Saya tak pernah lupa aksara.|I never forget a character.|trumpet
panda|🐼|🎋|2|熊猫|xióngmāo|Panda|Panda|Beruang + kucing = saya!|Bear + cat = me!|grunt
beruang|🐻|🍯|2|熊|xióng|Beruang|Bear|Ada empat titik di bawah 熊.|There are four dots under 熊.|growl
katak|🐸|👑|2|青蛙|qīngwā|Katak|Frog|Qīng, wā, lompat!|Qīng, wā, jump!|ribbit
penyu|🐢|🚀|2|乌龟|wūguī|Kura-kura|Tortoise|Perlahan, tetapi nadanya tepat.|Slow, but my tones are right.|boing
lebah|🐝|🌼|2|蜜蜂|mìfēng|Lebah|Bee|Rajin seperti lebah, bzz.|Busy as a bee, bzz.|buzz
rama|🦋|🌈|2|蝴蝶|húdié|Rama-rama|Butterfly|Dua kali naik: hú, dié.|Up and up: hú, dié.|chirp
singa|🦁|📣|3|狮子|shīzi|Singa|Lion|Jom tarian singa!|Time for a lion dance!|roar
musang|🦊|❓|3|狐狸|húli|Musang|Fox|Saya suka tanya: ma?|I love to ask: ma?|squeak
zirafah|🦒|📏|3|长颈鹿|chángjǐnglù|Zirafah|Giraffe|Rusa berleher panjang, itulah nama saya.|A long-necked deer, says my name.|boing
penguin|🐧|🧊|3|企鹅|qǐ'é|Penguin|Penguin|Hěn lěng, tetapi saya suka.|Hěn lěng, and I like it.|honk
harimau|🐯|🇲🇾|4|老虎|lǎohǔ|Harimau Malaya|Malayan Tiger|Tulis lǎohǔ, sebut láohǔ. Aum!|Write lǎohǔ, say láohǔ. Roar!|roar
naga|🐲|🏮|4|龙|lóng|Naga|Dragon|Saya terbang tanpa sayap.|I fly without wings.|fanfare`.trim().split('\n').map((l) => {
    const [id, a, x, r, z, p, nm, ne, jm, je, snd] = l.split('|');
    return { id, a, x, r: +r, z, p, snd, get name() { return L(nm, ne); }, get joke() { return L(jm, je); } };
  });
  const byId = Object.fromEntries(list.map((s) => [s.id, s]));
  const RARITY = { 1: ['Biasa', 'Common', '#5c9424'], 2: ['Jarang', 'Rare', '#1f7ae0'], 3: ['Epik', 'Epic', '#a259ff'], 4: ['Legenda', 'Legendary', '#c77f00'] };
  function pick(luck = 0) {
    const w = { 1: 60 - luck * 12, 2: 28 + luck * 4, 3: 10 + luck * 5, 4: 2 + luck * 3 };
    let r = Math.random() * 100, rar = 1;
    for (const k of [1, 2, 3, 4]) { r -= w[k]; if (r <= 0) { rar = k; break; } }
    const pool = list.filter((s) => s.r === rar); return pool[Math.floor(Math.random() * pool.length)];
  }
  function html(s, { locked = false, count = 0, big = false } = {}) {
    const [rm, re, col] = RARITY[s.r], tilt = ((s.id.charCodeAt(0) + s.id.length * 3) % 9 - 4) * 0.8;
    if (locked) return `<div class="stk locked" style="--rc:${col};--tilt:${tilt}deg"><div class="stk-art"><span class="stk-a">${s.a}</span></div><div class="stk-n">???</div><div class="stk-r">${L(rm, re)}</div></div>`;
    return `<button class="stk ${big ? 'big' : ''} r${s.r}" data-act="stk" data-id="${s.id}" style="--rc:${col};--tilt:${tilt}deg">${count > 1 ? `<span class="stk-c">×${count}</span>` : ''}
      <span class="stk-art"><span class="stk-a">${s.a}</span><span class="stk-x">${s.x}</span></span>
      <span class="stk-n"><b lang="zh-Hans">${s.z}</b> ${s.p}<br>${s.name}</span><span class="stk-j">${s.joke}</span><span class="stk-r">${'★'.repeat(s.r)} ${L(rm, re)}</span></button>`;
  }
  window.STICKERS = { list, byId, RARITY, pick, html };
})();
