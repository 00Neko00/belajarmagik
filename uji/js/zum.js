/* Butang "Besarkan" bagi rajah yang labelnya terlalu kecil pada skrin ini. Dimuatkan oleh bridge.js untuk semua app.
   Rajah asal tidak diubah: salinannya dibuka penuh skrin, cukup besar untuk dibaca, dan boleh digerakkan dengan jari. */
(function () {
  const KECIL = 9.5, SASAR = 14, L = (m, e) => ((document.documentElement.lang || 'ms').startsWith('en') ? e : m);
  const GAYA = ['fill', 'fill-opacity', 'stroke', 'stroke-width', 'stroke-opacity', 'stroke-dasharray', 'stroke-linecap', 'stroke-linejoin', 'font-family', 'font-size', 'font-weight', 'font-style', 'text-anchor', 'dominant-baseline', 'letter-spacing', 'opacity', 'display', 'visibility', 'paint-order'];
  const css = document.createElement('style');
  css.textContent = `.bmzum{display:flex;align-items:center;justify-content:center;gap:6px;width:max-content;min-height:44px;margin:4px auto 8px;padding:0 16px;border:2px solid currentColor;border-radius:14px;background:none;color:inherit;font:600 15px/1 Lexend,Nunito,Outfit,system-ui,sans-serif;cursor:pointer}
#bmzum{width:100vw;height:100dvh;max-width:none;max-height:none;margin:0;padding:0;border:0;background:#fff;color:#1e1b4b}#bmzum[open]{display:flex;flex-direction:column}#bmzum header{all:unset;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:8px 14px;background:#1e1b4b;color:#fff;font:500 14px/1.3 Lexend,Nunito,Outfit,system-ui,sans-serif}#bmzum button{min-height:44px;padding:0 18px;border:0;border-radius:12px;background:#ffd84d;color:#1e1b4b;font:700 15px/1 Lexend,Nunito,Outfit,system-ui,sans-serif;cursor:pointer}
#bmzum>div{flex:1;overflow:auto;padding:16px;display:flex;overscroll-behavior:contain}#bmzum svg{margin:auto;flex:none;max-width:none!important;max-height:none!important}@media print{.bmzum{display:none!important}}`;
  document.head.appendChild(css);
  const labelMin = (s) => { const k = s.getScreenCTM(); let m = 99; if (k) s.querySelectorAll('text').forEach((t) => { if (t.textContent.trim()) m = Math.min(m, parseFloat(getComputedStyle(t).fontSize) * Math.hypot(k.a, k.b)); }); return m; };
  function latar(e) { for (; e; e = e.parentElement) { const c = getComputedStyle(e).backgroundColor; if (c && !/, 0\)$|transparent/.test(c)) return c; } return '#fff'; }
  function buka(s) {
    const c = s.cloneNode(true), r = s.getBoundingClientRect(), a = [s, ...s.querySelectorAll('*')], b = [c, ...c.querySelectorAll('*')];
    a.forEach((e, i) => { if (e.closest('defs')) return; const g = getComputedStyle(e); GAYA.forEach((p) => b[i].style.setProperty(p, g.getPropertyValue(p))); b[i].style.animation = 'none'; }); // gaya app yang bergantung pada tempat asal dibawa sekali
    if (!c.getAttribute('viewBox')) c.setAttribute('viewBox', `0 0 ${s.clientWidth || r.width} ${s.clientHeight || r.height}`);
    const z = Math.min(3.2, Math.max(1.3, SASAR / labelMin(s))); c.removeAttribute('width'); c.removeAttribute('height'); c.style.width = r.width * z + 'px'; c.style.height = r.height * z + 'px'; c.style.display = 'block';
    const d = document.createElement('dialog'); d.id = 'bmzum'; d.setAttribute('aria-label', L('Rajah dibesarkan', 'Enlarged diagram')); d.innerHTML = `<header><span>${L('Gerakkan dengan jari untuk melihat semua bahagian', 'Drag to see every part')}</span><button type="button">${L('Tutup', 'Close')}</button></header><div tabindex="0"></div>`;
    const k = d.lastChild; k.style.background = latar(s.parentElement); k.append(c); d.querySelector('button').onclick = () => d.close(); d.addEventListener('close', () => d.remove()); document.body.append(d); d.showModal(); k.scrollLeft = (k.scrollWidth - k.clientWidth) / 2;
  }
  const kali = new WeakMap(); // rajah animasi yang dilukis semula berkali-kali: jangan letak butang berulang kali
  function cari() {
    document.querySelectorAll('.bmzum').forEach((b) => { if (!b.rajah || !b.rajah.isConnected || b.previousElementSibling !== b.rajah) b.remove(); });
    document.querySelectorAll('main svg,#app svg').forEach((s) => { if (s.closest('button,a,label,header,nav,dialog,#bmbar,#bmquick,[role=button],[contenteditable]') || (s.nextElementSibling && s.nextElementSibling.classList.contains('bmzum'))) return;
      const r = s.getBoundingClientRect(), p = s.parentElement; if (r.width < 120 || r.height < 50 || labelMin(s) >= KECIL) return; const n = kali.get(p) || 0; if (n > 12) return; kali.set(p, n + 1);
      const b = document.createElement('button'); b.type = 'button'; b.className = 'bmzum'; b.innerHTML = `<span aria-hidden="true">🔍</span>${L('Besarkan', 'Enlarge')}`; b.rajah = s; b.onclick = (e) => { e.stopPropagation(); e.preventDefault(); buka(s); }; s.after(b); });
  }
  let t; const nanti = () => { clearTimeout(t); t = setTimeout(cari, 250); };
  const mula = () => { cari(); new MutationObserver((l) => { if (l.some((m) => [...m.addedNodes, ...m.removedNodes].some((n) => n.nodeType === 1 && !n.classList.contains('bmzum') && n.id !== 'bmzum'))) nanti(); }).observe(document.body, { childList: true, subtree: true }); addEventListener('resize', nanti); };
  document.body ? mula() : document.addEventListener('DOMContentLoaded', mula);
})();
