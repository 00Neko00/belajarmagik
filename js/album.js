/* Album pelekat bersama: satu album untuk semua subjek. Dipakai oleh laman utama dan, apabila pelekat dimenangi, oleh bridge.js.
   Pelekat datang daripada tiga tempat, dan tiada satu pun diubah di sini:
     1. album setiap app subjek (profil app itu, medan `stickers`)
     2. album lama MateMagik (bmk.mate.<uid>.<murid>.mm.s, salinan baca sahaja)
     3. hadiah untuk app yang tiada album sendiri, disimpan sebagai app '_laman':
          pelekat  { app: { haiwan: bilangan } }
          hadiah   { app: { c: bilangan 20 betul yang sudah diberi hadiah, t: { topik: 1 } } }
   Bilangan hanya bertambah, jadi gabungan dua peranti (BM.merge) tidak pernah mengurangkannya.
   Haiwan yang sama daripada semua subjek dijumlahkan, dan haiwan itu membesar seperti dalam MateMagik.
   Album ada beberapa halaman (HALAMAN). Halaman 0 ialah 64 haiwan asal; satu halaman baharu dibuka pada hari pertama setiap penggal dan tidak pernah ditutup.
   Haiwan halaman penggal hanya dimenangi di sini (medan `pelekat`), jadi app subjek dan MateMagik tidak perlu mengenalinya. */
(function () {
  const BM = window.BMK || window.BM, A = window.BM_APPS;
  // id | haiwan | aksesori | kejarangan 1–4 | bunyi | nama BM | nama EN   (id sama dengan MateMagik dan semua app)
  const ASAL = `
kucing|🐱|🕶️|1|meow|Kucing|Cat
ayam|🐔|⏰|1|cluck|Ayam|Chicken
katak|🐸|👑|2|ribbit|Katak|Frog
kambing|🐐|🏆|3|baa|Kambing|Goat
monyet|🐒|🍌|1|squeak|Monyet|Monkey
siput|🐌|✅|1|boing|Siput|Snail
itik|🦆|💦|1|quack|Itik|Duck
lembu|🐄|🥛|1|moo|Lembu|Cow
anjing|🐶|🧢|1|woof|Anjing|Dog
ketam|🦀|🗺️|2|chomp|Ketam|Crab
gajah|🐘|🧠|2|trumpet|Gajah|Elephant
panda|🐼|🎋|1|grunt|Panda|Panda
penguin|🐧|🧊|1|honk|Penguin|Penguin
burunghantu|🦉|🎓|3|hoot|Burung Hantu|Owl
musang|🦊|🔎|1|squeak|Musang|Fox
beruang|🐻|🍯|1|growl|Beruang|Bear
koala|🐨|💤|1|snore|Koala|Koala
singa|🦁|👑|3|roar|Singa|Lion
zirafah|🦒|🌳|2|boing|Zirafah|Giraffe
kudabelang|🦓|🌾|1|honk|Kuda Belang|Zebra
badakair|🦛|💦|2|grunt|Badak Air|Hippo
unta|🐫|🧳|1|grunt|Unta|Camel
kanggaru|🦘|🥊|1|boing|Kanggaru|Kangaroo
arnab|🐰|🥕|2|squeak|Arnab|Rabbit
tupai|🐿️|🌰|2|kaching|Tupai|Squirrel
landak|🦔|🍂|1|squeak|Landak|Hedgehog
kelawar|🦇|🌙|2|chirp|Kelawar|Bat
sotong|🐙|🎨|2|bubble|Sotong Kurita|Octopus
jerung|🦈|🍽️|3|chomp|Jerung|Shark
paus|🐳|💯|2|splash|Paus|Whale
lumbalumba|🐬|🎯|1|chirp|Lumba-lumba|Dolphin
flamingo|🦩|🩰|2|honk|Flamingo|Flamingo
merak|🦚|✨|3|fanfare|Merak|Peacock
kakaktua|🦜|💬|1|chirp|Burung Kakak Tua|Parrot
lebah|🐝|🌼|2|buzz|Lebah|Bee
kumbang|🐞|🍀|2|buzz|Kumbang|Ladybird
ramarama|🦋|🌸|1|chirp|Rama-rama|Butterfly
buaya|🐊|🦷|3|chomp|Buaya|Crocodile
ikan|🐟|🫧|1|bubble|Ikan|Fish
kancil|🦌|💡|3|squeak|Sang Kancil|Mousedeer
harimau|🐯|🇲🇾|4|roar|Harimau Malaya|Malayan Tiger
orangutan|🦧|📚|4|trumpet|Orang Utan|Orangutan
penyu|🐢|🚀|4|bubble|Penyu|Turtle
kenyalang|🦤|🏅|4|fanfare|Burung Kenyalang|Hornbill
kerbau|🐃|🌾|1|moo|Kerbau|Buffalo
cicak|🦎|⏱️|1|chirp|Cicak|Gecko
merpati|🕊️|✉️|1|coo|Merpati|Pigeon
ikanbadut|🐠|🎈|1|bubble|Ikan Badut|Clownfish
semut|🐜|🍬|1|squeak|Semut|Ant
cengkerik|🦗|🎵|1|chirp|Cengkerik|Cricket
kuda|🐎|🏁|1|neigh|Kuda|Horse
biribiri|🐑|☁️|1|baa|Biri-biri|Sheep
ularsawa|🐍|📏|2|hiss|Ular Sawa|Python
udanggalah|🦞|🍋|2|chomp|Udang Galah|River Prawn
sotongdakwat|🦑|✒️|2|bubble|Sotong|Squid
buntal|🐡|🎐|2|boing|Ikan Buntal|Pufferfish
angsa|🦢|🪞|2|honk|Angsa|Swan
anjinglaut|🦭|⚽|2|woof|Anjing Laut|Seal
helang|🦅|🔭|3|screech|Helang|Eagle
kongkang|🦥|🌙|3|snore|Kongkang|Slow Loris
memerang|🦦|🪨|3|squeak|Memerang|Otter
oborobor|🪼|💡|3|bubble|Obor-obor|Jellyfish
harimaubintang|🐆|🌟|4|growl|Harimau Dahan|Clouded Leopard
badaksumbu|🦏|🛡️|4|grunt|Badak Sumbu|Rhinoceros`;
  /* Halaman penggal: `buka` ialah hari pertama penggal (Kalendar Akademik KPM 2027, tarikh Kumpulan A yang lebih awal sehari daripada Kumpulan B).
     Untuk tahun baharu, tambah halaman di hujung. Jangan ubah atau buang haiwan halaman yang sudah dibuka, kerana trofi dikira daripadanya.
     Awalan id (p271_ = penggal 1, 2027) memastikan ia tidak bertembung dengan nama pelekat dalam app subjek. */
  const PENGGAL = [
    { id: 'p271', buka: '2027-01-04', ms: 'Ladang', en: 'Farm', p: 1, y: 2027, l: `
ayamjantan|🐓|🌅|1|cluck|Ayam Jantan|Rooster
hamster|🐹|🌻|1|squeak|Hamster|Hamster
tikus|🐀|🧀|1|squeak|Tikus|Rat
kucinghitam|🐈‍⬛|🧶|2|meow|Kucing Hitam|Black Cat
ayambelanda|🦃|🍁|2|cluck|Ayam Belanda|Turkey
biribirijantan|🐏|🧣|3|baa|Biri-biri Jantan|Ram
lembujantan|🐂|🔔|3|moo|Lembu Jantan|Ox
anakayam|🐥|🌟|4|chirp|Anak Ayam Emas|Golden Chick` },
    { id: 'p272', buka: '2027-03-14', ms: 'Hutan dan Gurun', en: 'Forest and Desert', p: 2, y: 2027, l: `
llama|🦙|🎀|1|grunt|Llama|Llama
memerangtanah|🦫|🪵|1|squeak|Beaver|Beaver
untaarab|🐪|🏜️|1|grunt|Unta Arab|Arabian Camel
skunk|🦨|🌷|2|hiss|Skunk|Skunk
luak|🦡|🔦|2|growl|Luak|Badger
serigala|🐺|🌕|3|growl|Serigala|Wolf
bison|🦬|⛰️|3|grunt|Bison|Bison
gorila|🦍|🥁|4|roar|Gorila|Gorilla` },
    { id: 'p273', buka: '2027-06-06', ms: 'Laut dan Taman', en: 'Sea and Garden', p: 3, y: 2027, l: `
udang|🦐|🏊|1|bubble|Udang|Shrimp
siputlaut|🐚|🏖️|1|bubble|Siput Laut|Sea Snail
cacing|🪱|🌱|1|boing|Cacing Tanah|Earthworm
kumbangtanduk|🪲|💪|2|buzz|Kumbang Tanduk|Horned Beetle
tiram|🦪|💎|2|bubble|Tiram|Oyster
labahlabah|🕷️|🕸️|3|squeak|Labah-labah|Spider
kalajengking|🦂|🥋|3|hiss|Kala Jengking|Scorpion
pausbiru|🐋|🌊|4|splash|Paus Biru|Blue Whale` },
    { id: 'p274', buka: '2027-09-05', ms: 'Purba dan Khayalan', en: 'Ancient and Imaginary', p: 4, y: 2027, l: `
brakiosaurus|🦕|🌿|1|honk|Brakiosaurus|Brachiosaurus
haiwanrobot|🤖|🔋|1|kaching|Haiwan Robot|Robot Pet
makhlukangkasa|👾|🛸|1|boing|Makhluk Angkasa|Space Creature
mamot|🦣|❄️|2|trumpet|Mamot|Mammoth
nagakecil|🐲|🎇|2|growl|Naga Kecil|Little Dragon
trex|🦖|🍖|3|roar|T-Rex|T-Rex
unikorn|🦄|🌈|3|neigh|Unikorn|Unicorn
naga|🐉|🔥|4|roar|Naga|Dragon` },
  ];
  const baca = (t, hal, pre = '') => t.trim().split('\n').map((x) => { const [id, a, x2, r, snd, ms, en] = x.split('|'); return { id: pre + id, a, x: x2, r: +r, snd, ms, en, hal }; });
  const HALAMAN = [{ id: 'asal', buka: '', ms: 'Haiwan Asal', en: 'First Animals', list: baca(ASAL, 0) }, ...PENGGAL.map(({ l, ...h }, i) => ({ ...h, list: baca(l, i + 1, h.id + '_') }))];
  const LIST = HALAMAN.flatMap((h) => h.list);
  const terbuka = () => HALAMAN.filter((h) => h.buka <= BM.day()), akanBuka = () => HALAMAN.find((h) => h.buka > BM.day());
  const siap = (h, n) => h.list.every((s) => n[s.id]); // trofi: semua haiwan halaman itu ada, tidak perlu Legenda
  const BYID = Object.fromEntries(LIST.map((s) => [s.id, s]));
  // Kursus bahasa menamakan haiwannya sendiri. Yang tiada padanan (cth. robot, sakura) kekal dalam album app itu sahaja.
  const ALIAS = {
    de: { katze: 'kucing', huhn: 'ayam', frosch: 'katak', ziege: 'kambing', affe: 'monyet', schnecke: 'siput', ente: 'itik', kuh: 'lembu', krabbe: 'ketam', elefant: 'gajah', pinguin: 'penguin', eule: 'burunghantu', fuchs: 'musang', baer: 'beruang', loewe: 'singa', giraffe: 'zirafah', zebra: 'kudabelang', kamel: 'unta', hase: 'arnab', igel: 'landak', krake: 'sotong', hai: 'jerung', wal: 'paus', delfin: 'lumbalumba', papagei: 'kakaktua', pferd: 'kuda', tiger: 'harimau', schildkroete: 'penyu', schmetterling: 'ramarama' },
    ja: { kurakura: 'penyu', ular: 'ularsawa', biri: 'biribiri', kurita: 'sotong', rama: 'ramarama', cheetah: 'harimaubintang', kitsune: 'musang', anakayam: 'ayam' },
    zh: { rama: 'ramarama' },
    ta: { nuri: 'kakaktua', kura: 'penyu', ular: 'ularsawa' },
  };
  // Pelekat yang sama membesarkan haiwan itu. Haiwan jarang perlukan lebih sedikit salinan. (sama seperti MateMagik)
  const NEED = { 1: [1, 3, 6, 10], 2: [1, 3, 5, 8], 3: [1, 2, 4, 6], 4: [1, 2, 3, 5] };
  const STAGE = [['Bayi', 'Baby', '🍼', '#5d8c2a'], ['Remaja', 'Young', '🌱', '#2b72d6'], ['Dewasa', 'Adult', '💪', '#8a3ff0'], ['Legenda', 'Legendary', '👑', '#b36b00']];
  const BABY = { ayam: '🐣', ramarama: '🐛', kumbang: '🐛' };
  const stageOf = (s, n) => NEED[s.r].filter((k) => n >= k).length - 1; // -1 = belum ada
  const nextNeed = (s, n) => NEED[s.r][stageOf(s, n) + 1] || 0;
  const face = (s, n) => (stageOf(s, n) === 0 && BABY[s.id]) || s.a;

  /** { n: { haiwan: jumlah }, from: { haiwan: { app: bilangan } }, apps: { app: bilangan jenis pelekat }, have } */
  function collect(uid, kid) {
    const n = {}, from = {}, apps = {}, add = (app, own) => { Object.entries(own || {}).forEach(([k, v]) => { v = Math.floor(+v) || 0; if (v < 1) return; apps[app] = (apps[app] || 0) + 1; const id = (ALIAS[app] || {})[k] || k; if (!Object.hasOwn(BYID, id)) return; n[id] = (n[id] || 0) + v; (from[id] = from[id] || {})[app] = (from[id][app] || 0) + v; }); };
    BM.appsOf(uid, kid).forEach((a) => { const p = A.SIMPAN[a] && BM.jget(BM.base(uid, kid, a) + A.SIMPAN[a].key, null); if (p) add(a, p.stickers); });
    const own = BM.jget(BM.base(uid, kid, '_laman') + 'pelekat', {}); Object.keys(own).forEach((a) => { if (A.SUBJEK[a]) add(a, own[a]); });
    const m = BM.jget(`bmk.mate.${uid}.${kid}`, null); if (m && m.mm) add('mm', m.mm.s);
    return { n, from, apps, have: Object.keys(n).length };
  }
  /** Halaman yang menerima pelekat seterusnya: yang terbaharu dan belum siap, kemudian yang lebih lama. Murid yang lewat bermula masih boleh menyiapkan semuanya. */
  const sasaran = (n) => terbuka().reverse().find((h) => !siap(h, n));
  function pick(luck, list, n) {
    // halaman penggal kecil: satu daripada empat pelekat ialah haiwan yang belum ada, supaya halaman boleh disiapkan dalam satu penggal
    const no = list[0].hal && list[0].hal === list[list.length - 1].hal ? list.filter((s) => !n[s.id]) : []; if (no.length && Math.random() < 0.25) return no[Math.floor(Math.random() * no.length)];
    const w = { 1: 60 - luck * 12, 2: 28 + luck * 4, 3: 10 + luck * 5, 4: 2 + luck * 3 }; let r = Math.random() * 100, rar = 1;
    for (const k of [1, 2, 3, 4]) { r -= w[k]; if (r <= 0) { rar = k; break; } }
    const pool = list.filter((s) => s.r === rar); return pool[Math.floor(Math.random() * pool.length)];
  }
  /** Beri satu pelekat kepada murid ini. Pulangkan { s, n, grew, siap } dengan n = jumlah daripada semua subjek dan siap = halaman yang baru lengkap. */
  function award(uid, kid, app, luck = 0, list = null) {
    const n = collect(uid, kid).n, s = pick(luck, list || (sasaran(n) || { list: terbuka().flatMap((h) => h.list) }).list, n), k = BM.base(uid, kid, '_laman') + 'pelekat', o = BM.jget(k, {}), was = n[s.id] || 0;
    o[app] = o[app] || {}; o[app][s.id] = (o[app][s.id] || 0) + 1; if (!BM.jset(k, o)) return null; BM.dirty(uid, kid, '_laman');
    const h = HALAMAN[s.hal]; return { s, n: was + 1, grew: was > 0 && stageOf(s, was + 1) > stageOf(s, was), siap: !was && siap(h, { ...n, [s.id]: 1 }) ? h : null };
  }
  /** App yang ada album sendiri hanya mengenali haiwan asal. Setiap pelekat yang dimenangi di sana turut memberi satu pelekat halaman penggal, jika ada yang sudah dibuka. */
  function bonus(uid, kid, app) { const h = terbuka().slice(1); if (!h.length) return null; const n = collect(uid, kid).n; return award(uid, kid, app, 0, (h.slice().reverse().find((x) => !siap(x, n)) || { list: h.flatMap((x) => x.list) }).list); }
  /** Hadiah yang layak bagi app tanpa album: soalan pertama hari ini, topik yang baru mencapai 80%, dan setiap 20 jawapan betul.
      Panggilan pertama (r = ringkasan sebelum belajar) hanya mencatat titik mula, supaya kemajuan lama tidak dikira sebagai kemenangan baharu. */
  const tally = (r) => ({ c: Math.floor(Object.values(r.t).reduce((a, x) => a + (+x[1] || 0), 0) / 20), t: Object.keys(r.t).filter((k) => r.t[k][0] >= 5 && r.t[k][2] >= 80) });
  function begin(uid, kid, app, r) { const k = BM.base(uid, kid, '_laman') + 'hadiah', h = BM.jget(k, {}); if (h[app]) return; const x = tally(r); h[app] = { c: x.c, t: Object.fromEntries(x.t.map((i) => [i, 1])) }; BM.jset(k, h); }
  function earned(uid, kid, app, r, first) {
    const k = BM.base(uid, kid, '_laman') + 'hadiah', h = BM.jget(k, {}), me = h[app] || { c: 0, t: {} }, x = tally(r), out = [], neu = x.t.filter((i) => !me.t[i]);
    if (first) out.push(['hari', 0]); neu.forEach(() => out.push(['topik', 1])); if (x.c > me.c) out.push(['betul', 0]);
    if (!out.length) return out;
    h[app] = { c: Math.max(me.c, x.c), t: { ...me.t, ...Object.fromEntries(neu.map((i) => [i, 1])) } }; BM.jset(k, h); BM.dirty(uid, kid, '_laman');
    return out.slice(0, 2);
  }
  window.BM_ALBUM = { LIST, BYID, HALAMAN, terbuka, akanBuka, siap, bonus, NEED, STAGE, stageOf, nextNeed, face, collect, award, begin, earned };
})();
