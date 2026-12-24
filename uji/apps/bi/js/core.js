/* Asas: bahasa, daftar bab, rawak berbenih. */
window.LANG = 'ms';
try { const l = localStorage.getItem('bio_lang'); if (l === 'en' || l === 'ms') window.LANG = l; } catch (e) { /* tiada storan */ }
window.tx = s => { s = String(s == null ? '' : s); const i = s.indexOf('|'); return i < 0 ? s : LANG === 'en' ? s.slice(i + 1) : s.slice(0, i); };
window.BABS = [];
window.BAB = (f, n, o) => { o.f = f; o.n = n; o.key = f + '-' + n; BABS.push(o); };
window.RNG = seed => { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
window.shuf = (a, r) => { a = a.slice(); r = r || Math.random; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
