/* AkaunMagik – asas: bahasa, nombor, rawak, storan.
   Semua teks dwibahasa ditulis "Bahasa Melayu|English". tx() memilih bahasa semasa. */
(function () {
  'use strict';
  let lang = 'ms';
  try { lang = localStorage.getItem('am_lang') === 'en' ? 'en' : 'ms'; } catch (e) { /* storan disekat */ }
  const L = (ms, en) => (lang === 'en' && en != null ? en : ms);
  const tx = (s) => { s = String(s == null ? '' : s); const i = s.indexOf('|'); return i < 0 ? s : lang === 'en' ? s.slice(i + 1) : s.slice(0, i); };
  const setLang = (l) => { lang = l === 'en' ? 'en' : 'ms'; document.documentElement.lang = lang; try { localStorage.setItem('am_lang', lang); } catch (e) { /* */ } };
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /** 12500 -> "12 500"; negatif -> "(1 200)"; sen dipaparkan hanya jika perlu */
  function fmt(n) {
    const neg = n < 0, a = Math.abs(Math.round(n * 100) / 100);
    const [w, d] = (Number.isInteger(a) ? String(a) : a.toFixed(2)).split('.');
    const s = w.replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0') + (d ? '.' + d : '');
    return neg ? `(${s})` : s;
  }
  const rm = (n) => 'RM' + fmt(n);
  /** membaca jawapan pelajar: "12 500", "12,500", "RM12500", "(300)", "-300". Pulangkan NaN jika bukan nombor */
  function parse(v) {
    let s = String(v == null ? '' : v).replace(/rm|[\s\u00a0,%]/gi, '');
    if (!s) return NaN;
    const par = /^\(.*\)$/.test(s); if (par) s = s.slice(1, -1);
    s = s.replace(/[\u2212\u2013]/g, '-');
    if (!/^-?(\d+\.?\d*|\.\d+)$/.test(s)) return NaN;
    return par ? -Math.abs(+s) : +s;
  }

  /** penjana rawak berbenih: benih sama memberi soalan sama */
  function rng(seed) {
    let h = 2166136261; for (const c of String(seed)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); }
    let a = h >>> 0;
    const f = () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    const r = {
      f,
      int: (lo, hi, step = 1) => lo + step * Math.floor(f() * (Math.floor((hi - lo) / step) + 1)),
      pick: (arr) => arr[Math.floor(f() * arr.length)],
      shuffle: (arr) => { const x = arr.slice(); for (let i = x.length - 1; i > 0; i--) { const j = Math.floor(f() * (i + 1)); [x[i], x[j]] = [x[j], x[i]]; } return x; },
    };
    r.some = (arr, n) => r.shuffle(arr).slice(0, n);
    return r;
  }
  const newSeed = () => { const a = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; let s = ''; for (let i = 0; i < 5; i++) s += a[Math.floor(Math.random() * a.length)]; return s; };

  const BUL = 'Jan|Jan,Feb|Feb,Mac|Mar,Apr|Apr,Mei|May,Jun|Jun,Jul|Jul,Ogos|Aug,Sept|Sept,Okt|Oct,Nov|Nov,Dis|Dec'.split(',');
  /** tarikh gaya lejar: "Jan 5" */
  const D = (d, m) => { const [a, b] = BUL[m - 1].split('|'); return `${a} ${d}|${b} ${d}`; };

  window.AM = { L, tx, setLang, lang: () => lang, esc, fmt, rm, parse, rng, newSeed, D, bab: {}, drills: [], TAHUN: 2026 };
  document.documentElement.lang = lang;
})();
