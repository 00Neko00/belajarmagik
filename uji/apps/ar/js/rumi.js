/* Ejaan rumi dijana terus daripada teks Arab berbaris, supaya rumi sentiasa sepadan dengan barisnya.
   BM: ش = sy, ai/au. EN: ش = sh, ay/aw. Bunyi hujung yang gugur apabila berhenti ditulis dalam kurungan. */
(function () {
  const F = '\u064E', D = '\u064F', K = '\u0650', FF = '\u064B', DD = '\u064C', KK = '\u064D', SH = '\u0651', SK = '\u0652', DAG = '\u0670';
  const MARK = /[\u064B-\u0652\u0670]/;
  const CON = { 'ب': 'b', 'ت': 't', 'ث': '\uE001', 'ج': 'j', 'ح': 'ḥ', 'خ': '\uE002', 'د': 'd', 'ذ': '\uE003', 'ر': 'r', 'ز': 'z', 'س': 's', 'ش': '\uE004', 'ص': 'ṣ', 'ض': 'ḍ', 'ط': 'ṭ', 'ظ': 'ẓ', 'ع': 'ʿ', 'غ': '\uE005', 'ف': 'f', 'ق': 'q', 'ك': 'k', 'ل': 'l', 'م': 'm', 'ن': 'n', 'ه': 'h', 'و': 'w', 'ي': 'y', 'ة': 't', 'ء': 'ʾ', 'أ': 'ʾ', 'إ': 'ʾ', 'ؤ': 'ʾ', 'ئ': 'ʾ' };
  const V = { [F]: 'a', [D]: 'u', [K]: 'i', [FF]: 'an', [DD]: 'un', [KK]: 'in' };
  function parse(w) {
    const out = [];
    for (const ch of w) { if (MARK.test(ch)) { if (out.length) out[out.length - 1].m += ch; } else if (/[\u0621-\u064A]/.test(ch)) out.push({ c: ch, m: '' }); }
    return out;
  }
  const vow = (m) => [...m].find((x) => V[x]) || '';
  // hujung perkataan yang tetap dibunyikan walaupun kita berhenti (ganti nama, bukan baris i‘rab)
  const KEEP = /(أَنْتِ|هٰذِهِ|كِ|نَحْنُ|هُ|أَمْسِ|بِجَانِبِ)$/;
  function word(w, prevV, stop, en) {
    const u = parse(w), con = (c) => CON[c] || '';
    if (u.length === 2 && u[0].c === 'ا' && u[1].c === 'ل' && !u[1].m) return { r: 'al-', joined: false };
    let r = '', i = 0, joined = false;
    const art = (n) => { // alif lam: huruf matahari menggantikan “l”
      if (!n.m.includes(SH)) return 'l-';
      n.m = n.m.replace(SH, ''); return con(n.c) + '-';
    };
    const prefixed = u.length > 4 && 'وفبك'.includes(u[0].c) && vow(u[0].m) && u[1].c === 'ا' && !u[1].m && u[2].c === 'ل' && !vow(u[2].m);
    if (prefixed) { r = con(u[0].c) + V[vow(u[0].m)] + art(u[3]); i = 3; }
    else if (u[0].c === 'ا' && !vow(u[0].m) && u.length > 3 && u[1].c === 'ل') {
      joined = true; r = prevV ? '' : 'a';
      if (vow(u[1].m)) { r += 'l-i'; i = 3; } else { r += art(u[2]); i = 2; }
    } else if (u[0].c === 'ا') { if (vow(u[0].m)) r = V[vow(u[0].m)]; else joined = true; i = 1; }
    const st = i, isArt = i >= 2;
    for (; i < u.length; i++) {
      const { c, m } = u[i], v = vow(m), p = u[i - 1], pv = p ? vow(p.m) : '';
      if (c === 'آ') { r += (i ? 'ʾ' : '') + 'ā'; continue; }
      if (c === 'ا' || c === 'ى') { if (pv === F) r = r.slice(0, -1) + 'ā'; continue; }
      if (c === 'و' && !m && pv === D) { r = r.slice(0, -1) + 'ū'; continue; }
      if (c === 'ي' && !m && pv === K) { r = r.slice(0, -1) + 'ī'; continue; }
      if ((c === 'و' || c === 'ي') && m === SK && pv === F) { r += en ? (c === 'و' ? 'w' : 'y') : (c === 'و' ? 'u' : 'i'); continue; }
      let x = con(c); if (x === 'ʾ' && i === 0) x = '';
      if (m.includes(SH)) x += x;
      const vv = m.includes(DAG) ? 'ā' : v ? V[v] : '';
      const end = i === u.length - 1 || (i === u.length - 2 && v === FF);
      if (stop && end && vv && u.length > 1 && !KEEP.test(w)) {
        if (c === 'ة') { r += '(' + x + vv + ')'; continue; }
        if (v === D || v === DD || v === K || v === KK || (v === F && isArt)) { r += x + '(' + vv + ')'; continue; }
      }
      r += x + vv;
    }
    return { r, joined };
  }
  // aksara sementara (satu setiap konsonan) kepada ejaan sebenar
  const isEn = (f) => (f !== undefined ? f : window.LANG() === 'en');
  const show = (t, f) => t.replace(/[\uE001-\uE005]/g, (c) => ['th', 'kh', 'dh', isEn(f) ? 'sh' : 'sy', 'gh'][c.charCodeAt(0) - 0xE001]);
  const memo = {};
  const raw = function (text, forceEn) {
    const en = isEn(forceEn), key = (en ? 'e' : 'm') + text;
    if (memo[key]) return memo[key];
    const toks = text.replace(/ـ/g, '').split(/\s+/).filter((t) => /[\u0621-\u064A]/.test(t));
    let out = '', prevV = false;
    toks.forEach((t, i) => {
      const punct = (t.match(/[،.؟!]+$/) || [''])[0], w = t.replace(/[،.؟!]/g, ''), stop = !!punct || i === toks.length - 1;
      const { r, joined } = word(w, prevV, stop, en);
      if (joined && prevV) out = out.replace(/[āīū]$/, (x) => ({ 'ā': 'a', 'ī': 'i', 'ū': 'u' }[x]));
      out += (i ? ' ' : '') + r + punct.replace('،', ',').replace('؟', '?');
      prevV = !stop && /[aiuāīū]$/.test(r);
    });
    return (memo[key] = out);
  };
  window.RUMI = (text, f) => show(raw(text, f), f);
  RUMI.raw = raw; RUMI.show = show;
  window.ARUNITS = parse;
})();
