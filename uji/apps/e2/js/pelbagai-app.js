/* Joins js/pelbagai.js to EnglishMagik Menengah (English only). Chapter id is "form/unit". Random questions come from the question bank of the unit. */
(function () {
  const C = window.CURRICULUM, K = window.BANK, unit = (id) => { const [t, k] = id.split('/'); return C[t].units.find((u) => u.id === k); };
  const acak = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  // reading units have long texts in the bank, so the video uses these very short ones
  const BACA = [
    ['“Out of order. Please use the stairs.” Where is this notice?', 'On a lift', ['On a bus', 'In a shop window', 'On a menu'], 'People use the stairs when the lift is broken.'],
    ['“Sales end Sunday.” What does the writer want readers to do?', 'Buy soon', ['Wait until Monday', 'Return an item', 'Work on Sunday'], 'The time limit pushes people to buy before it ends.'],
    ['“Few people came, so the show ended early.” How many came?', 'Almost none', ['A large crowd', 'Everyone invited', 'Exactly ten'], '“Few” without “a” means almost none.'],
    ['“Entry is free unless you arrive after 6 p.m.” Who pays?', 'People who come late', ['Everyone', 'People who come early', 'Nobody'], '“Unless” gives the exception.'],
    ['“Ravi shook the empty tin and put it back.” What can we infer?', 'He hoped to find something in it', ['He was angry with a friend', 'He had just filled it', 'He was cleaning the house'], 'People shake a tin to check if anything is left.'],
    ['“The path was slippery. However, nobody fell.” What does “however” show?', 'A contrast', ['A reason', 'An example', 'A time'], 'We expect a fall, but the opposite is true.'],
  ].map(([q, a, wrong, why]) => ({ q, a, wrong, why }));
  PELBAGAI.pasang({
    lg: () => 'en', tajuk: (id) => unit(id).title, warna: (id) => unit(id).color, latihan: (id) => `#/latihan/${id}`,
    soal: (id) => { const [t, k] = id.split('/'), b = k === 'read' ? BACA : k === 'write' || k === 'lit' ? K.MCQ[`${t}-${k}`] : K.GR[`${t}-${k}`].items, x = acak(b.filter((y) => !y.kbat))[0]; return { q: x.q, choices: acak([x.a, ...x.wrong]), answer: x.a, why: x.why }; },
  });
})();
