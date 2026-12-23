/* Bahasa penerangan / explanation language: 'ms' or 'en'. L(ms, en) returns the text for the current language. */
(function () {
  let lang = 'ms';
  try { lang = localStorage.getItem('dm_lang') === 'en' ? 'en' : 'ms'; } catch (e) { /* storage blocked */ }
  window.LANG = () => lang;
  window.setLang = (l) => { lang = l === 'en' ? 'en' : 'ms'; try { localStorage.setItem('dm_lang', lang); } catch (e) { /* */ } document.documentElement.lang = lang; };
  window.L = (ms, en) => (lang === 'en' ? en : ms);
  document.documentElement.lang = lang;
})();
