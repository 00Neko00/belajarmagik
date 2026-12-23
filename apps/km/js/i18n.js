/* Bahasa: 'ms' atau 'en'. Teks dwibahasa ditulis "Melayu|English"; T() memilih bahagian yang betul. */
(function () {
  let lang = 'ms';
  try { lang = localStorage.getItem('km_lang') === 'en' ? 'en' : 'ms'; } catch (e) { /* storage blocked */ }
  window.LANG = () => lang;
  window.setLang = (l) => {
    lang = l === 'en' ? 'en' : 'ms';
    try { localStorage.setItem('km_lang', lang); } catch (e) { /* storage blocked */ }
    if (window.document) document.documentElement.lang = lang;
  };
  window.T = (s) => {
    if (s == null) return '';
    s = String(s);
    const i = s.indexOf('|');
    return i < 0 ? s : lang === 'en' ? s.slice(i + 1) : s.slice(0, i);
  };
  if (window.document) document.documentElement.lang = lang;
})();
