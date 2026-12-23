/* Semak bank soalan permainan (tanpa pelayar). Guna: node tests/soalan.js */
const fs = require('fs'), path = require('path'), D = path.join(__dirname, '../soalan'), W = {}; new Function('window', fs.readFileSync(path.join(__dirname, '../js/topik.js'), 'utf8'))(W); new Function('window', 'document', fs.readFileSync(path.join(__dirname, '../js/apps.js'), 'utf8'))(W, {});
const S = JSON.parse(fs.readFileSync(path.join(D, 'senarai.json'), 'utf8')), A = W.BM_APPS.SUBJEK, bad = []; let n = 0, files = 0;
const seimbang = (h) => { const st = []; for (const m of h.matchAll(/<(\/?)([a-z]+)[^>]*>/g)) { if (m[2] === 'br') continue; if (!m[1]) st.push(m[2]); else if (st.pop() !== m[2]) return false; } return !st.length; };
for (const [id, s] of Object.entries(A)) { if (!['ada', 'luar'].includes(s[8])) continue; const mn = s[5] === 'b' ? [0] : Array.from({ length: s[7] - s[6] + 1 }, (_, i) => { const y = s[6] + i; return y > 6 ? y - 6 : y; });
  for (const lv of mn) { const l = (S[id] || {})[lv]; if (!l) { bad.push(`${id} tahap ${lv}: tiada soalan`); continue; }
    for (const lang of ['ms', 'en'].slice(0, l)) { const f = `${id}-${lv}-${lang}`, d = JSON.parse(fs.readFileSync(path.join(D, f + '.json'), 'utf8')); files++; let c = 0;
      for (const t in d) { const key = s[5] === 'b' ? t : `${lv}-${t}`; if (!W.BM_TOPIK[id][key] && !W.BM_TOPIK[id][t]) bad.push(`${f}: topik ${t} tiada nama`);
        for (const [q, o, w] of d[t]) { c++; n++; const j = q + o.join('') + w; if (!q || o.length < 3 || new Set(o).size !== o.length || o.some((x) => !x)) bad.push(`${f} ${t}: pilihan rosak: ${q}`); if (/undefined|\bNaN\b|\bnull\b(?!<\/span>)|\[object|\$\{|<(script|img|svg|a|button|iframe)\b| on\w+=|javascript:/.test(j)) bad.push(`${f} ${t}: teks rosak: ${j.slice(0, 160)}`); if (![q, w, ...o].every(seimbang)) bad.push(`${f} ${t}: tag tidak seimbang: ${q.slice(0, 120)}`); } }
      if (c < 20) bad.push(`${f}: hanya ${c} soalan`); } } }
console.log(bad.length ? 'FAIL ' + bad.length : 'ok', `${n} soalan dalam ${files} fail`); console.log(bad.slice(0, 25).join('\n')); process.exitCode = bad.length ? 1 : 0;
