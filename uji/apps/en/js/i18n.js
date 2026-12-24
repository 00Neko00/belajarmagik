/* EnglishMagik is in English only. L(ms, en) keeps the shared MateMagik code working and always gives the English text. */
(function () {
  window.LANG = () => 'en';
  window.setLang = () => {};
  window.L = (ms, en) => (en != null ? en : ms);
  document.documentElement.lang = 'en';
})();
