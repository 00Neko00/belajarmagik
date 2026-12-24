/* Bahasa menu dan terjemahan: 'ms' atau 'en'. L(ms, en) memulangkan teks bahasa semasa. */
(function () {
  let lang = 'ms';
  try { lang = localStorage.getItem('arm_lang') || 'ms'; } catch (e) { /* storan disekat */ }
  window.LANG = () => lang;
  window.setLang = (l) => { lang = l === 'en' ? 'en' : 'ms'; try { localStorage.setItem('arm_lang', lang); } catch (e) { /* */ } document.documentElement.lang = lang; };
  window.L = (ms, en) => (lang === 'en' ? en : ms);
  document.documentElement.lang = lang;
})();
