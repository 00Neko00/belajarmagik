/* Pelekat Haiwan / Animal stickers: each one teaches the animal's name in Japanese. */
(function () {
  const L = (a, b) => window.L(a, b);
  // id, picture, extra, rarity 1–4, sound, Japanese name, name MS, name EN, line MS, line EN
  const RAW = `
kucing|🐱|🎀|1|meow|ねこ|Kucing|Cat|Kucing Jepun berbunyi “nyaa”!|Japanese cats say “nyaa”!
anjing|🐶|🧢|1|woof|いぬ|Anjing|Dog|“Wan wan!” kata si inu.|“Wan wan!” says the inu.
arnab|🐰|🌕|2|squeak|うさぎ|Arnab|Rabbit|Orang Jepun nampak arnab di bulan.|People in Japan see a rabbit in the moon.
katak|🐸|☔|1|ribbit|かえる|Katak|Frog|“Kero kero!” Hari ini hujan.|“Kero kero!” It is raining today.
gajah|🐘|🧠|2|trumpet|ぞう|Gajah|Elephant|Pendek sahaja nama saya: zō.|Big animal, tiny name: zō.
monyet|🐒|♨️|3|squeak|さる|Monyet|Monkey|Monyet salji suka mandi air panas.|Snow monkeys love a hot bath.
harimau|🐯|🇲🇾|4|roar|とら|Harimau Malaya|Malayan Tiger|Di Jepun pun saya tetap garang!|Still fierce, even in Japan!
panda|🐼|🎋|2|grunt|パンダ|Panda|Panda|Nama saya ditulis dalam katakana.|My name is written in katakana.
singa|🦁|👑|3|roar|ライオン|Singa|Lion|Ra-i-o-n. Bunyinya macam “lion”!|Ra-i-o-n. It sounds like “lion”!
gorila|🦍|🏋️|2|growl|ゴリラ|Gorila|Gorilla|Go-ri-ra! Kuat, kan?|Go-ri-ra! Strong, right?
burung|🐦|🎵|1|chirp|とり|Burung|Bird|“Chun chun!” Selamat pagi.|“Chun chun!” Good morning.
ayam|🐔|⏰|1|cluck|にわとり|Ayam|Chicken|“Kokekokkō!” Bangun!|“Kokekokkō!” Wake up!
anakayam|🐥|🥚|1|chirp|ひよこ|Anak ayam|Chick|“Piyo piyo!” Saya baru menetas.|“Piyo piyo!” I just hatched.
kurakura|🐢|🐌|2|bubble|かめ|Kura-kura|Turtle|Perlahan-lahan, tetapi sampai.|Slow, but I get there.
ular|🐍|〰️|2|squeak|へび|Ular|Snake|Bentuk saya macam huruf へ, kan?|I can bend like the letter へ!
kuda|🐴|💨|1|grunt|うま|Kuda|Horse|“Hihīn!” Jom berlari.|“Hihīn!” Let’s run.
lembu|🐄|🥛|1|moo|うし|Lembu|Cow|“Mō!” Itu saja saya tahu.|“Mō!” That is all I know.
biri|🐑|💤|1|baa|ひつじ|Biri-biri|Sheep|Kira saya: ichi, ni, san… zzz.|Count me: ichi, ni, san… zzz.
ikan|🐟|💧|1|bubble|さかな|Ikan|Fish|Saya boleh tidur dengan mata terbuka.|I sleep with my eyes open.
sotong|🦑|🖋️|2|bubble|いか|Sotong|Squid|I dan ka: dua huruf sahaja!|I and ka: just two letters!
kurita|🐙|✍️|2|bubble|たこ|Sotong kurita|Octopus|Lapan tangan, lapan berus tulisan.|Eight arms, eight brushes.
buaya|🐊|🦷|3|chomp|わに|Buaya|Crocodile|Wa-ni. Jangan takut, saya baca saja.|Wa-ni. Relax, I am only reading.
rama|🦋|🌸|2|chirp|ちょうちょ|Rama-rama|Butterfly|Nama saya pun terbang: chō-cho!|Even my name flutters: chō-cho!
cheetah|🐆|⚡|3|growl|チーター|Cheetah|Cheetah|Saya baca satu baris, sepantas kilat.|I read a whole row in a flash.
serangga|🐛|🍃|1|buzz|むし|Serangga|Insect|Saya makan daun, bukan buku.|I eat leaves, not books.
gunung|⛰️|❄️|3|fanfare|やま|Gunung|Mountain|Naik satu langkah setiap hari.|Climb one step every day.
sakura|🌸|🍡|3|fanfare|さくら|Bunga sakura|Cherry blossom|Mekar pada musim bunga.|I bloom in spring.
robot|🤖|🔋|2|honk|ロボット|Robot|Robot|Bip bup. Konnichiwa.|Beep boop. Konnichiwa.
kapal|🚢|🌊|1|honk|ふね|Kapal|Ship|Belayar dari Malaysia ke Nihon!|Sailing from Malaysia to Nihon!
bintang|⭐|🏅|4|fanfare|ほし|Bintang emas|Gold star|Untuk murid yang rajin.|For a hard-working learner.
kitsune|🦊|⛩️|4|squeak|きつね|Musang|Fox|“Kon kon!” Saya muncul dalam cerita rakyat Jepun.|“Kon kon!” I appear in Japanese folk tales.
naga|🐉|🔥|4|roar|りゅう|Naga|Dragon|Ryū: satu suku kata, satu nafas api!|Ryū: one long breath of fire!`.trim().split('\n').map((l) => l.split('|'));
  const RARITY = { 1: ['Biasa', 'Common', '#8bc34a'], 2: ['Jarang', 'Rare', '#4c9aff'], 3: ['Epik', 'Epic', '#a259ff'], 4: ['Legenda', 'Legendary', '#ffb300'] };
  const list = RAW.map(([id, a, x, r, snd, jp, nm, ne, jm, je]) => ({ id, a, x, r: +r, snd, jp, get name() { return L(nm, ne); }, get joke() { return L(jm, je); } }));
  const byId = Object.fromEntries(list.map((s) => [s.id, s]));
  const tilt = (id) => { let h = 0; for (const c of id) h = (h * 31 + c.charCodeAt(0)) | 0; return ((h % 9) - 4) * 0.9; };
  function pick(luck = 0) { // luck 0–2 makes rarer stickers more likely
    const w = { 1: 60 - luck * 12, 2: 28 + luck * 4, 3: 10 + luck * 5, 4: 2 + luck * 3 };
    let r = Math.random() * (w[1] + w[2] + w[3] + w[4]), rar = 1;
    for (const k of [1, 2, 3, 4]) { r -= w[k]; if (r <= 0) { rar = k; break; } }
    const pool = list.filter((s) => s.r === rar); return pool[Math.floor(Math.random() * pool.length)];
  }
  function html(s, { locked = false, count = 0, big = false } = {}) {
    const [rm, re, col] = RARITY[s.r];
    if (locked) return `<div class="stk locked" style="--rc:${col};--tilt:${tilt(s.id)}deg"><div class="stk-art"><span class="stk-a">${s.a}</span></div><div class="stk-n">???</div><div class="stk-r">${L(rm, re)}</div></div>`;
    return `<button type="button" class="stk ${big ? 'big' : ''} r${s.r}" data-act="stk" data-id="${s.id}" style="--rc:${col};--tilt:${tilt(s.id)}deg">
      ${count > 1 ? `<span class="stk-c">×${count}</span>` : ''}
      <span class="stk-art"><span class="stk-a">${s.a}</span><span class="stk-x">${s.x}</span></span>
      <span class="stk-jp ja" lang="ja">${s.jp}</span><span class="stk-n">${KANA.romaji(s.jp)} · ${s.name}</span><span class="stk-j">${s.joke}</span><span class="stk-r">${'★'.repeat(s.r)} ${L(rm, re)}</span></button>`;
  }
  window.STICKERS = { list, byId, pick, html, RARITY, sound: (id) => { const s = byId[id]; if (s && window.SFX) SFX.animal(s.snd); } };
})();
