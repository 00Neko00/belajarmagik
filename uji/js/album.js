/* Album pelekat bersama: satu album untuk semua subjek. Dipakai oleh laman utama dan, apabila pelekat dimenangi, oleh bridge.js.
   Pelekat datang daripada tiga tempat, dan tiada satu pun diubah di sini:
     1. album setiap app subjek (profil app itu, medan `stickers`)
     2. album lama MateMagik (bmk.mate.<uid>.<murid>.mm.s, salinan baca sahaja)
     3. hadiah untuk app yang tiada album sendiri, disimpan sebagai app '_laman':
          pelekat  { app: { haiwan: bilangan } }
          hadiah   { app: { c: bilangan 20 betul yang sudah diberi hadiah, t: { topik: 1 } } }
   Bilangan hanya bertambah, jadi gabungan dua peranti (BM.merge) tidak pernah mengurangkannya.
   Haiwan yang sama daripada semua subjek dijumlahkan, dan haiwan itu membesar seperti dalam MateMagik. */
(function () {
  const BM = window.BMK || window.BM, A = window.BM_APPS;
  // id | haiwan | aksesori | kejarangan 1–4 | bunyi | nama BM | nama EN   (id sama dengan MateMagik dan semua app)
  const LIST = `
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
badaksumbu|🦏|🛡️|4|grunt|Badak Sumbu|Rhinoceros`.trim().split('\n').map((x) => { const [id, a, x2, r, snd, ms, en] = x.split('|'); return { id, a, x: x2, r: +r, snd, ms, en }; });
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
    const m = BM.jget(`bmu.mate.${uid}.${kid}`, null); if (m && m.mm) add('mm', m.mm.s);
    return { n, from, apps, have: Object.keys(n).length };
  }
  function pick(luck = 0) {
    const w = { 1: 60 - luck * 12, 2: 28 + luck * 4, 3: 10 + luck * 5, 4: 2 + luck * 3 }; let r = Math.random() * 100, rar = 1;
    for (const k of [1, 2, 3, 4]) { r -= w[k]; if (r <= 0) { rar = k; break; } }
    const pool = LIST.filter((s) => s.r === rar); return pool[Math.floor(Math.random() * pool.length)];
  }
  /** Beri satu pelekat kepada murid ini. Pulangkan { s, n, grew } dengan n = jumlah daripada semua subjek. */
  function award(uid, kid, app, luck) {
    const s = pick(luck), k = BM.base(uid, kid, '_laman') + 'pelekat', o = BM.jget(k, {}), was = collect(uid, kid).n[s.id] || 0;
    o[app] = o[app] || {}; o[app][s.id] = (o[app][s.id] || 0) + 1; if (!BM.jset(k, o)) return null; BM.dirty(uid, kid, '_laman');
    return { s, n: was + 1, grew: was > 0 && stageOf(s, was + 1) > stageOf(s, was) };
  }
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
  window.BM_ALBUM = { LIST, BYID, NEED, STAGE, stageOf, nextNeed, face, collect, award, begin, earned };
})();
