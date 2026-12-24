/* Alat muzik / instruments: [keluarga, ikon, nama, huraian, asal, irama contoh]   keluarga: i idiofon, m membranofon, k kordofon, a aerofon */
(function () {
  const I = window.MZ.I;
  Object.assign(I, { caklempong: { ...I.bonang, d: 0.7 }, kulintangan: { ...I.bonang, d: 1.1, p: [[1, 1, 1], [1.99, 0.35, 0.5], [2.6, 0.2, 0.35], [4.1, 0.1, 0.2]] }, gambang: { ...I.silofon, d: 0.35 } });
  const RAW = {
    kompang: ['m', '🪘', 'kompang', 'gendang satu muka yang dipalu dengan tangan|one-headed drum struck with the hand', 'Melayu|Malay', 'xq xe xe xq xe xe'],
    gendang: ['m', '🥁', 'gendang|gendang drum', 'gendang dua muka yang dipalu|two-headed drum that is struck', 'Melayu|Malay', 'xq xe xe xq xq'],
    tabla: ['m', '🪘', 'tabla', 'sepasang gendang kecil yang dipalu dengan jari dan tapak tangan|pair of small drums struck with the fingers and palms', 'India', 'xe xs xs xe xe xq xe xe'],
    dram: ['m', '🥁', 'dram kecil|snare drum', 'gendang yang dipalu dengan dua batang kayu dan berbunyi berderai|drum struck with two sticks, with a rattling sound', 'Barat|Western', 'xe xs xs xe xe xs xs xs xs xq'],
    tamborin: ['m', '🪇', 'tamborin|tambourine', 'bingkai bulat dengan kepingan logam yang dipukul atau digoncang|round frame with metal discs, struck or shaken', 'Barat|Western', 'xq xe xe xq xq'],
    kerincing: ['i', '🔔', 'kerincing|jingle bells', 'loceng-loceng kecil yang digoncang|little bells that are shaken', 'pelbagai|various', 'xq xe xe xq xq'],
    kastanet: ['i', '👏', 'kastanet|castanets', 'dua keping kayu yang diketuk bersama dalam tangan|two wooden pieces clicked together in the hand', 'Sepanyol|Spain', 'xe xs xs xe xe xq xq'],
    marakas: ['i', '🪇', 'marakas|maracas', 'sepasang alat berisi biji yang digoncang|pair of seed-filled shakers', 'Amerika Latin|Latin America', 'xe xe xe xe xq xq'],
    simbal: ['i', '🥏', 'simbal|cymbals', 'dua piring logam yang dilagakan|two metal plates clashed together', 'pelbagai|various', 'xh xh'],
    segitiga: ['i', '🔺', 'segi tiga|triangle', 'batang logam berbentuk segi tiga yang diketuk|metal rod bent into a triangle and struck', 'Barat|Western', 'xq xq xh'],
    loceng: ['i', '🔔', 'loceng|bell', 'logam berongga yang berbunyi apabila diketuk|hollow metal that rings when struck', 'pelbagai|various', 'xh xh'],
    silofon: ['i', '🎶', 'silofon|xylophone', 'bilah kayu berlainan panjang yang diketuk dengan pemukul|wooden bars of different lengths struck with beaters', 'Barat|Western'],
    angklung: ['i', '🎋', 'angklung', 'tabung buluh yang berbunyi apabila digoncang|bamboo tubes that sound when shaken', 'Indonesia dan Malaysia|Indonesia and Malaysia'],
    gong: ['i', '🟤', 'gong', 'piring logam besar berbusut yang dipukul di tengah|large metal disc with a boss, struck in the middle', 'Asia Tenggara|South-East Asia', 'xw'],
    saron: ['i', '🎼', 'saron', 'bilah logam gamelan yang diketuk dengan pemukul kayu|gamelan metal bars struck with a wooden mallet', 'gamelan Melayu|Malay gamelan'],
    bonang: ['i', '🥘', 'bonang|bonang (keromong)', 'barisan gong kecil berbusut dalam gamelan|rows of small bossed gongs in the gamelan', 'gamelan Melayu|Malay gamelan'],
    gambang: ['i', '🪵', 'gambang', 'bilah kayu dalam gamelan yang diketuk dengan pemukul|wooden bars in the gamelan, struck with beaters', 'gamelan Melayu|Malay gamelan'],
    caklempong: ['i', '🥘', 'caklempong', 'gong kecil berbusut yang disusun sebaris dan diketuk|small bossed gongs set in a row and struck', 'Minangkabau, Negeri Sembilan'],
    kulintangan: ['i', '🥘', 'kulintangan', 'sebaris gong kecil yang diketuk dengan dua pemukul|a row of small gongs struck with two beaters', 'Sabah'],
    piano: ['k', '🎹', 'piano', 'papan kekunci yang menggerakkan tukul untuk mengetuk tali|keyboard whose hammers strike strings', 'Barat|Western'],
    gitar: ['k', '🎸', 'gitar|guitar', 'alat bertali enam yang dipetik|six-stringed instrument that is plucked', 'Barat|Western'],
    ukulele: ['k', '🎸', 'ukulele', 'alat kecil bertali empat yang dipetik|small four-stringed instrument that is plucked', 'Hawaii'],
    sape: ['k', '🛶', 'sape', 'alat bertali berbentuk seperti perahu yang dipetik|boat-shaped stringed instrument that is plucked', 'Orang Ulu, Sarawak'],
    gambus: ['k', '🪕', 'gambus', 'alat bertali berbadan bujur yang dipetik|pear-shaped stringed instrument that is plucked', 'ghazal dan zapin|ghazal and zapin'],
    sitar: ['k', '🪕', 'sitar', 'alat bertali berleher panjang yang dipetik|long-necked stringed instrument that is plucked', 'India'],
    biola: ['k', '🎻', 'biola|violin', 'alat bertali empat yang digesek dengan penggesek|four-stringed instrument played with a bow', 'Barat|Western'],
    selo: ['k', '🎻', 'selo|cello', 'alat bertali besar yang digesek sambil duduk, bunyinya rendah|large bowed instrument played sitting down, with a low sound', 'Barat|Western'],
    erhu: ['k', '🎻', 'erhu', 'alat bertali dua yang digesek|two-stringed bowed instrument', 'China'],
    rekoder: ['a', '🪈', 'rekoder|recorder', 'alat tiup dengan lapan lubang jari|wind instrument with eight finger holes', 'Barat|Western'],
    flut: ['a', '🪈', 'flut|flute', 'alat tiup logam yang dipegang melintang|metal wind instrument held sideways', 'Barat|Western'],
    seruling: ['a', '🎋', 'seruling|bamboo flute', 'alat tiup yang dibuat daripada buluh|wind instrument made of bamboo', 'Asia Tenggara|South-East Asia'],
    klarinet: ['a', '🎷', 'klarinet|clarinet', 'alat tiup kayu dengan satu bilah rid|woodwind instrument with a single reed', 'Barat|Western'],
    serunai: ['a', '📯', 'serunai', 'alat tiup kayu dengan bunyi nyaring, dimainkan dalam wayang kulit dan silat|loud wooden wind instrument, played in shadow puppetry and silat', 'Melayu|Malay'],
    trompet: ['a', '🎺', 'trompet|trumpet', 'alat tiup loyang dengan tiga injap|brass wind instrument with three valves', 'Barat|Western'],
  };
  window.FAM = { i: ['idiofon|idiophone', 'badan alat itu sendiri bergetar|the body of the instrument itself vibrates'], m: ['membranofon|membranophone', 'kulit atau membran bergetar|a skin or membrane vibrates'], k: ['kordofon|chordophone', 'tali bergetar|a string vibrates'], a: ['aerofon|aerophone', 'udara di dalam alat bergetar|the air inside the instrument vibrates'] };
  window.ALAT = {}; Object.entries(RAW).forEach(([id, [f, i, n, d, o, rit]]) => (window.ALAT[id] = { id, f, i, n, d, o, rit, one: !!rit }));
  window.MZ.dram = (id) => (window.ALAT[id] && window.ALAT[id].rit ? { s: window.ALAT[id].rit, i: id, bpm: 104, v: 0.85 } : { s: 'G4q A4q B4q G4q D5h', i: id, bpm: 112, v: 0.85 });
})();
