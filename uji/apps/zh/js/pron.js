/* How to say each Mandarin sound. Rough comparisons with Malay and English for beginners, not a phonetic description.
   INITIAL: start of the syllable. FINAL: the rest. Values: [Bahasa Melayu, English] */
(function () {
  const INITIAL = {
    b: ['seperti p dalam “pagi”, tanpa hembusan angin', 'like p in “spin”, no puff of air'],
    p: ['p dengan hembusan angin kuat; tisu di depan mulut akan bergerak', 'like p in “pen”, with a strong puff; a tissue in front of your mouth should move'],
    m: ['seperti m dalam “makan”', 'like m in “me”'],
    f: ['seperti f dalam “fikir”', 'like f in “fun”'],
    d: ['seperti t dalam “tali”, tanpa hembusan', 'like t in “stop”, no puff of air'],
    t: ['t dengan hembusan angin kuat', 'like t in “ten”, with a strong puff'],
    n: ['seperti n dalam “nasi”', 'like n in “no”'],
    l: ['seperti l dalam “lima”', 'like l in “leg”'],
    g: ['seperti k dalam “kaki”, tanpa hembusan', 'like k in “sky”, no puff of air'],
    k: ['k dengan hembusan angin kuat', 'like k in “key”, with a strong puff'],
    h: ['h yang sedikit serak, hampir seperti kh dalam “khas”', 'a slightly rough h from the back of the mouth'],
    j: ['hampir seperti j dalam “jari”; senyum dan rapatkan lidah ke depan', 'close to j in “jeep”; smile and keep the tongue forward'],
    q: ['hampir seperti c dalam “cium”; senyum dan hembus angin', 'close to ch in “cheese”; smile and puff'],
    x: ['antara s dan sy; senyum dan hembus perlahan', 'between s and sh; smile and blow softly'],
    zh: ['seperti j, tetapi hujung lidah digulung ke belakang', 'like j in “jam”, with the tongue tip curled back'],
    ch: ['seperti c dengan hembusan, hujung lidah digulung ke belakang', 'like ch in “chat”, tongue tip curled back, with a puff'],
    sh: ['seperti sy dalam “syarikat”, hujung lidah digulung ke belakang', 'like sh in “ship”, tongue tip curled back'],
    r: ['lidah digulung tanpa bergetar, antara r dan j lembut', 'between r in “red” and s in “measure”, tongue curled back'],
    z: ['seperti ds, tanpa hembusan', 'like ds in “kids”, no puff'],
    c: ['seperti ts, dengan hembusan kuat', 'like ts in “cats”, with a puff'],
    s: ['seperti s dalam “satu”', 'like s in “sun”'],
  };
  const FINAL = {
    a: ['a dalam “apa”, buka mulut luas', 'ah, as in “father”, mouth wide open'],
    o: ['o dalam “bola”', 'aw, as in “saw”'],
    e: ['hampir e dalam “emas”, lebih panjang, bibir tidak bulat', 'uh, as in “duh”, lips relaxed'],
    i: ['i dalam “ikan”', 'ee, as in “see”'],
    zi: ['bukan i: teruskan bunyi depan sambil berdengung, gigi rapat', 'not ee: keep buzzing the first sound with your teeth close together'],
    zhi: ['bukan i: teruskan bunyi depan sambil berdengung, lidah kekal digulung', 'not ee: keep buzzing the first sound with your tongue curled back'],
    u: ['u dalam “ubat”, bibir bulat', 'oo, as in “too”, lips round'],
    'ü': ['sebut i, kemudian bulatkan bibir tanpa menggerakkan lidah', 'say ee, then round your lips without moving your tongue'],
    ai: ['ai dalam “pandai”', 'like “eye”'],
    ei: ['ei dalam “survei”', 'ay, as in “say”'],
    ao: ['au dalam “pulau”', 'ow, as in “now”'],
    ou: ['o kemudian u', 'oh, as in “go”'],
    an: ['an dalam “ikan”', 'ah + n'],
    en: ['e dalam “emas” + n', 'un, as in “under”'],
    ang: ['ang dalam “orang”', 'ah + ng'],
    eng: ['e dalam “emas” + ng', 'ung, as in “sung”'],
    ong: ['antara ong dan ung', 'oo (as in “book”) + ng'],
    er: ['e dalam “emas”, kemudian gulung lidah', 'like “are” with the tongue curled back'],
    ia: ['ya', 'yah'],
    ie: ['ye, dengan e seperti dalam “tempe”', 'yeh, as in “yes”'],
    iao: ['yau', 'yow, rhymes with “now”'],
    iu: ['i-o-u bersambung, hampir “yo”', 'like “yo”'],
    ian: ['disebut “yen”, bukan “yan”', 'like “yen”, not “yan”'],
    in: ['in dalam “angin”', 'een, as in “seen”, but short'],
    iang: ['yang', 'yahng'],
    ing: ['ing dalam “kucing”', 'ing, as in “sing”'],
    iong: ['i kemudian ong', 'ee + ong'],
    ua: ['wa', 'wah'],
    uo: ['u kemudian o, hampir “wo”', 'like “war” without the r'],
    uai: ['wai', 'like “why”'],
    ui: ['wei', 'like “way”'],
    uan: ['wan', 'wahn'],
    un: ['wen, dengan e dalam “emas”', 'like “won”, but short'],
    uang: ['wang', 'wahng'],
    'üe': ['ü kemudian e seperti dalam “tempe”', 'ü (rounded ee) + eh'],
    'üan': ['ü kemudian en', 'ü (rounded ee) + en'],
    'ün': ['ü kemudian n', 'ü (rounded ee) + n'],
  };
  // syllables written with y or w have no separate first sound
  const YW = { yi: 'i', ya: 'ia', ye: 'ie', yao: 'iao', you: 'iu', yan: 'ian', yin: 'in', yang: 'iang', ying: 'ing', yong: 'iong', yu: 'ü', yue: 'üe', yuan: 'üan', yun: 'ün', wu: 'u', wa: 'ua', wo: 'uo', wai: 'uai', wei: 'ui', wen: 'un', wan: 'uan', wang: 'uang' };
  /* "zhuō" without its mark -> { ini: 'zh', fin: 'uo', show: 'uo' } */
  function split(s) {
    s = s.toLowerCase(); if (YW[s]) return { ini: '', fin: YW[s], show: s };
    const m = s.match(/^(zh|ch|sh|[bpmfdtnlgkhjqxrzcs])?(.+)$/), ini = m[1] || '', show = m[2]; let fin = show;
    if (/^[jqx]$/.test(ini) && fin[0] === 'u') fin = 'ü' + fin.slice(1);
    if (fin === 'i' && /^[zcs]$/.test(ini)) fin = 'zi'; else if (fin === 'i' && /^(zh|ch|sh|r)$/.test(ini)) fin = 'zhi';
    return { ini, fin, show };
  }
  // pairs that beginners mix up
  const PAIRS = [['八', '怕', 'b / p'], ['大', '他', 'd / t'], ['鸡', '七', 'j / q'], ['四', '十', 's / sh'], ['吃', '车', 'chi / che'], ['买', '卖', '3 / 4'], ['妈', '马', '1 / 3'], ['一', '雨', 'i / ü']];
  // UNSAFE: characters with several readings, so a device voice may read them wrongly when they stand alone
  const UNSAFE = new Set('吗ma 把bǎ 好hǎo 见jiàn 谢xie 气qi 不bu 没méi 系xi 友you 六liù 爸ba 妈ma 哥ge 姐jie 弟di 妹mei 爷ye 奶nai 宝bao 红hóng 色sè 绿lǜ 字zi 生sheng 猫māo 子zi 大dà 沙shā 蕉jiāo 萄tao 头tóu 发fa 睛jing 朵duo 巴ba 脚jiǎo 肚dù 校xiào 同tóng 铅qiān 尺chǐ 间jiān 厕cè 户hu 扇shàn 上shang 雨yǔ 打dǎ 车chē 刹shā 难nán 过guò 累lèi 欢huan 少shao 令lìng 便pián 宜yi 要yào 这zhè 个ge 乐lè 节jié 圣shèng 笼lóng 几jǐ 个gè 只zhī 的de 那nà 什shén 么me 呢ne 里li 吧ba 了le 喂wéi 空kōng 会huì 说shuō 语yǔ 长cháng 喝hē 看kàn 听tīng 洗xǐ 哪nǎ 可kě 干gān 觉jiào 为wèi 给gěi 衣yī 服fu'.split(' '));
  const SAYAS = { 只: '支' };
  window.PRON = { INITIAL, FINAL, split, PAIRS, UNSAFE, SAYAS };
})();
