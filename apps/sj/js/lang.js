/* Bahasa paparan: BM (lalai) atau English.
   L('Melayu', 'English') memberikan teks mengikut bahasa yang dipilih. Teks butang dan skrin diterjemah melalui kamus UI (js/ui-en.js).
   Kandungan Inggeris berada dalam js/e4.js hingga e6.js, dengan susunan yang sama seperti js/t4.js hingga t6.js. */
(function () {
  const KEY = 'sj_lang';
  let en = false; try { en = localStorage.getItem(KEY) === 'en'; } catch { /* storan disekat */ }
  const U = window.UI_EN, MS = {};

  // ---------- kandungan ----------
  function swap() { // tukar SJ[t] di tempat yang sama supaya enjin dan permainan membaca bahasa yang dipilih
    const SJ = window.SJ, SE = window.SJE;
    Object.keys(SE).forEach((t) => {
      if (!MS[t]) { MS[t] = SJ[t]; SE[t].forEach((u, i) => { Object.defineProperty(u, '_ms', { value: MS[t][i] }); }); }
      SJ[t] = en ? SE[t] : MS[t];
    });
  }

  // ---------- teks skrin ----------
  const nums = /\d+(?:[.,]\d+)?/g;
  function look(s) {
    if (U.d[s] !== undefined) return U.d[s];
    const n = s.match(nums);
    if (n) { const k = U.d[s.replace(nums, '#')]; if (k !== undefined) { let i = 0; return k.replace(/#/g, () => n[i++]); } }
    return null;
  }
  function phrase(s) {
    let r = look(s); if (r !== null) return r;
    const m = s.match(/^([^\p{L}\d#(]*)([\s\S]*?)([^\p{L}\d)?!.%:]*)$/u); // buang emoji di hujung
    if (m && m[2] && m[2] !== s) { r = look(m[2]); if (r !== null) return m[1] + r + m[3]; }
    for (const [re, to] of U.rx) if (re.test(s)) return s.replace(re, (...a) => to.replace(/\$(\d)/g, (_, i) => { const v = a[+i] || ''; const w = v && phrase(v); return w || v; }));
    return null;
  }
  function tr(s) {
    if (!/\p{L}/u.test(s)) return s;
    const a = s.match(/^\s*/)[0], b = s.match(/\s*$/)[0], c = s.trim().replace(/\s+/g, ' ');
    let r = phrase(c);
    if (r === null && c.includes(' · ')) { const p = c.split(' · '), q = p.map(phrase); if (q.some((x) => x !== null)) r = p.map((x, i) => (q[i] === null ? x : q[i])).join(' · '); }
    return r === null ? s : a + r + b;
  }
  const SKIP = '[data-raw],.animstage,.choice,.gopt,.mcard,.cell,.kcard h3,script,style';
  const ATTR = ['placeholder', 'title', 'aria-label'];
  function node(n) {
    if (n.nodeType === 3) { const p = n.parentElement; if (p && p.closest(SKIP)) return; const v = tr(n.nodeValue); if (v !== n.nodeValue) n.nodeValue = v; return; }
    if (n.nodeType !== 1 && n.nodeType !== 11) return;
    if (n.closest && n.closest('[data-raw],.animstage')) return;
    const w = document.createTreeWalker(n, NodeFilter.SHOW_TEXT); const all = []; while (w.nextNode()) all.push(w.currentNode); all.forEach(node);
    [n, ...n.querySelectorAll('[placeholder],[title],[aria-label]')].forEach((e) => ATTR.forEach((k) => { if (e.getAttribute && e.hasAttribute(k)) { const v = tr(e.getAttribute(k)); if (v !== e.getAttribute(k)) e.setAttribute(k, v); } }));
  }
  function html(s) { if (!en) return s; const t = document.createElement('div'); t.innerHTML = s; node(t); return t.innerHTML; }
  new MutationObserver((ms) => { if (!en) return; ms.forEach((m) => { if (m.type === 'characterData') node(m.target); else m.addedNodes.forEach(node); }); }).observe(document.body, { childList: true, subtree: true, characterData: true });

  // LANG() memberikan 'ms' atau 'en' (untuk suara, video dan Snowy); LANG.en, LANG.L dan lain-lain untuk app
  const API = window.LANG = Object.assign(() => (en ? 'en' : 'ms'), {
    L: (ms, e) => (en ? e : ms),
    tr: (s) => (en ? tr(s) : s), html,
    onSet: [],
    set(v) { en = v === 'en'; try { localStorage.setItem(KEY, en ? 'en' : 'ms'); } catch { /* storan disekat */ } apply(); API.onSet.forEach((f) => f()); },
  });
  Object.defineProperty(API, 'en', { get: () => en });
  window.L = API.L;
  function apply() { swap(); document.documentElement.lang = en ? 'en' : 'ms'; }
  apply();
})();
