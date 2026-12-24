/* Bahasa menu dan terjemahan: 'ms' (Bahasa Melayu) atau 'en' (English). L(ms, en) memulangkan teks mengikut pilihan. */
(function () {
  let lang = 'ms';
  try { lang = localStorage.getItem('tm_lang') || 'ms'; } catch (e) { /* storage blocked */ }
  const apply = () => { document.documentElement.lang = lang; };
  window.LANG = () => lang;
  window.setLang = (l) => { lang = l === 'en' ? 'en' : 'ms'; try { localStorage.setItem('tm_lang', lang); } catch (e) { /* */ } apply(); };
  window.L = (ms, en) => (lang === 'en' && en != null ? en : ms);
  apply();
})();
