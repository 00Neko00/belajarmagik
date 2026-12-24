/* Tukar tulisan Tamil kepada rumi yang mudah dibaca, supaya ejaan rumi sentiasa seragam.
   aa ii uu ee oo = bunyi panjang; th/dh = lidah kena gigi; zh = huruf ழ. */
(function () {
  const V = { 'அ': 'a', 'ஆ': 'aa', 'இ': 'i', 'ஈ': 'ii', 'உ': 'u', 'ஊ': 'uu', 'எ': 'e', 'ஏ': 'ee', 'ஐ': 'ai', 'ஒ': 'o', 'ஓ': 'oo', 'ஔ': 'au' };
  const SIGN = { 'ா': 'aa', 'ி': 'i', 'ீ': 'ii', 'ு': 'u', 'ூ': 'uu', 'ெ': 'e', 'ே': 'ee', 'ை': 'ai', 'ொ': 'o', 'ோ': 'oo', 'ௌ': 'au', '்': '' };
  const PLAIN = { 'ங': 'ng', 'ஞ': 'ny', 'ண': 'n', 'ந': 'n', 'ன': 'n', 'ம': 'm', 'ய': 'y', 'ர': 'r', 'ல': 'l', 'வ': 'v', 'ழ': 'zh', 'ள': 'l', 'ஜ': 'j', 'ஷ': 'sh', 'ஸ': 's', 'ஹ': 'h' };
  const NASAL = 'ஙஞணநனம';
  const START = { 'க': 'k', 'ச': 's', 'ட': 't', 'த': 'th', 'ப': 'p', 'ற': 'r' }; // awal kata
  const SOFT = { 'க': 'g', 'ச': 's', 'ட': 'd', 'த': 'dh', 'ப': 'b', 'ற': 'r' }; // antara vokal
  const letters = (w) => w.match(/[\u0B80-\u0BFF][\u0BBE-\u0BCD\u0BD7]*/g) || [];

  function parts(w) {
    const u = letters(w.normalize('NFC')).map((g) => ({ c: g[0], sign: g[1] }));
    return u.map(({ c, sign }, i) => {
      if (V[c]) return V[c];
      if (c === 'ஃ') return 'h';
      const prev = u[i - 1], next = u[i + 1];
      const after = prev && prev.sign === '்' ? prev.c : ''; // konsonan mati sebelum huruf ini
      const mute = sign === '்';
      const tail = sign === undefined ? 'a' : SIGN[sign];
      let k;
      if (c in PLAIN) {
        k = PLAIN[c];
        if (mute && c === 'ங' && next && next.c === 'க') k = 'n';
        if (mute && c === 'ஞ' && next && next.c === 'ச') k = 'n';
      } else if (mute && next && next.c === c) k = { 'க': 'k', 'ச': 'c', 'ட': 't', 'த': 't', 'ப': 'p', 'ற': 't' }[c]; // huruf berganda
      else if (after === c) k = { 'க': 'k', 'ச': 'ch', 'ட': 't', 'த': 'th', 'ப': 'p', 'ற': 'r' }[c];
      else if (mute) k = c === 'ச' ? 'ch' : START[c];
      else if (!prev) k = START[c];
      else if (after === 'ட' || after === 'ற') k = c === 'ச' ? 'ch' : START[c];
      else if (after && NASAL.includes(after)) k = { ...SOFT, 'ச': 'j', 'ற': 'dr' }[c];
      else k = SOFT[c];
      return k + tail;
    });
  }
  const word = (w) => parts(w).join('');
  const SPECIAL = { 'பென்சில்': [['பென்', 'pen'], ['சில்', 'sil']], 'சைக்கிள்': [['சைக்', 'saik'], ['கிள்', 'kil']] }; // kata pinjaman
  /* Pecahkan satu perkataan kepada suku kata: [[tulisan Tamil, rumi], …]. Konsonan mati ikut suku kata sebelumnya. */
  function syllables(w) {
    const g = letters(w.normalize('NFC')), r = parts(w), out = []; let lead = null;
    if (SPECIAL[w]) return SPECIAL[w];
    g.forEach((x, i) => { if (x === 'ங்' && g[i + 1] && g[i + 1][0] === 'க') r[i] = 'ng'; }); // ங்க disebut ng-g
    g.forEach((x, i) => {
      const mute = x[1] === '்';
      if (mute && out.length) { const l = out[out.length - 1]; l[0] += x; l[1] += r[i]; }
      else if (mute) lead = [(lead ? lead[0] : '') + x, (lead ? lead[1] : '') + r[i]];
      else { out.push([(lead ? lead[0] : '') + x, (lead ? lead[1] : '') + r[i]]); lead = null; }
    });
    return out;
  }
  window.TAMIL = { letters, parts, syllables, roman: (s) => s.replace(/[\u0B80-\u0BFF]+/g, word) };
})();
