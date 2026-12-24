/* EnglishMagik: SAY (used by the games, the dictionary and speaking practice) now runs on js/suara.js, so there is one voice, one Stop and one speed.
   The events "sayready" and window.onVoices are sent by suara.js. */
(function () {
  const S = window.SUARA;
  window.SAY = {
    get ok() { return !!S.sumber('en'); },
    // done(true) when the words were read to the end, done(false) when they were not
    speak(text, rate = 0.88, done = () => {}) { if (!S.sumber('en')) return false; S.baca(String(text), { rate }).then(done); return true; },
    stop() { S.berhenti(); },
  };
})();
