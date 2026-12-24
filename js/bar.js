/* Bar atas yang sama di laman utama, dalam setiap app subjek dan dalam MateMagik. Fail ini berdiri sendiri: ia tidak bergantung pada fail lain.
   BM_BAR(el, o): o = { root, lang, name (nama produk), kid, here (tab semasa), tabs: [[laluan, label]], sub: { icon, name, go }, t: { xp, n }, extra (html dipercayai) }
   BM_BAR.quick(el, o): Album, Geng Haiwan Piksel dan Kancil Kilat sebagai butang besar. */
(function () {
  const LOGO = '<svg viewBox="0 0 48 48" width="32" height="32" aria-hidden="true"><rect width="48" height="48" rx="13" fill="#ffd84d"/><path d="M24 17c-5-4-10-4-15-3v21c5-1 10-1 15 3 5-4 10-4 15-3V14c-5-1-10-1-15 3z" fill="#fff" stroke="#1e1b4b" stroke-width="3" stroke-linejoin="round"/><path d="M24 17v21" stroke="#1e1b4b" stroke-width="3"/><path d="M24 2l2 5 5 1-4 3 1 5-4-3-4 3 1-5-4-3 5-1z" fill="#6246ea"/></svg>';
  const CSS = `:root{--bmh:52px}
#bmbar{position:sticky;top:0;z-index:900;background:#1e1b4b;color:#fff;font:600 15px/1.2 Lexend,Nunito,Outfit,system-ui,sans-serif;min-height:var(--bmh);text-align:left;letter-spacing:0;direction:ltr;box-sizing:border-box}
#bmbar *{box-sizing:border-box}
#bmbar .bmr{display:flex;align-items:center;gap:8px;min-height:var(--bmh);max-width:1240px;margin:auto;padding:0 max(12px,env(safe-area-inset-left))}
#bmbar a,#bmbar button,#bmbar summary{color:#fff;text-decoration:none;font:inherit;letter-spacing:0;display:flex;align-items:center;gap:8px;min-height:44px;margin:0;border:0;background:none;box-shadow:none;cursor:pointer;white-space:nowrap;width:auto}
#bmbar :focus-visible{outline:3px solid #ffd84d;outline-offset:-3px}
#bmbar .bmhome{font-weight:800;font-size:17px;flex:none}#bmbar .bmhome svg{display:block;flex:none}
#bmbar .bmsub{min-width:0;font-weight:800;font-size:16px;padding:0}#bmbar .bmsub img{width:30px;height:30px;border-radius:8px;display:block;flex:none}#bmbar .bmsub b{overflow:hidden;text-overflow:ellipsis;font-weight:800}
#bmbar .bmsep{opacity:.6;flex:none;font-size:20px}
#bmbar .bmgap{flex:1}#bmbar .bmkid{color:#d9d5f7;max-width:18ch;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#bmbar .bmt{display:flex;gap:10px;flex:none;font-variant-numeric:tabular-nums;font-weight:700}#bmbar .bmt span{white-space:nowrap}
#bmbar nav{display:flex;align-self:stretch;gap:2px}
#bmbar nav a{padding:0 12px;min-height:var(--bmh);border-bottom:4px solid transparent;border-top:4px solid transparent;font-weight:600;color:#d9d5f7;border-radius:0}
#bmbar nav a[aria-current]{color:#fff;border-bottom-color:#ffd84d;font-weight:800}
#bmbar nav a:hover{color:#fff}
#bmbar details{position:relative;flex:none;margin:0;padding:0;border:0;background:none}#bmbar summary{list-style:none;padding:0 12px;border-radius:99px;min-height:40px;background:#ffffff29;font-size:14px}#bmbar summary::-webkit-details-marker{display:none}#bmbar summary::before,#bmbar summary::after{content:none}
#bmbar .bmmenu{position:absolute;right:0;top:48px;width:230px;padding:8px;border-radius:18px;background:#1e1b4b;border:2px solid #ffffff40;box-shadow:0 14px 34px #0008}#bmbar .bmmenu small{display:block;padding:6px 12px;color:#d9d5f7;font-size:14px;overflow:hidden;text-overflow:ellipsis}#bmbar .bmmenu a{padding:0 12px;border-radius:12px;min-height:46px;font-size:16px}#bmbar .bmmenu a:hover{background:#ffffff1f}
#bmbar .bmx{border:2px solid #ffffff66;border-radius:12px;min-height:36px;padding:0 9px;font-size:14px}
#bmquick{background:#1e1b4b;font:700 15px/1.2 Lexend,Nunito,Outfit,system-ui,sans-serif;letter-spacing:0;padding:2px max(12px,env(safe-area-inset-left)) 12px}#bmquick[hidden]{display:none}
#bmquick div{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;max-width:1216px;margin:auto}
#bmquick a{display:flex;align-items:center;gap:12px;min-height:60px;padding:6px 10px;border-radius:16px;background:#fff;color:#1e1b4b;text-decoration:none;box-sizing:border-box}
#bmquick a:hover{background:#ffd84d}#bmquick a:focus-visible{outline:3px solid #ffd84d;outline-offset:2px}
#bmquick img,#bmquick i{width:76px;height:46px;object-fit:cover;object-position:50% 85%;border-radius:10px;flex:none;display:grid;place-items:center;font:normal 28px/1 system-ui,sans-serif;background:#dcd6ff}
@media(max-width:860px){#bmbar .bmin nav{display:none}}
@media(min-width:861px){#bmbar .bmin details{display:none}}
@media(max-width:700px){#bmbar .bmtabs{flex-wrap:wrap}#bmbar .bmtabs nav{order:9;width:100%;border-top:1px solid #ffffff26}#bmbar .bmtabs nav a{padding:0 4px;min-height:44px;font-size:14px;flex:1;justify-content:center}#bmbar .bmtabs .bmhome{font-size:16px}#bmquick a{flex-direction:column;justify-content:center;gap:4px;padding:6px 4px 8px;font-size:13px;text-align:center}#bmquick img,#bmquick i{width:100%;height:42px}}
@media(max-width:560px){#bmbar .bmin .bmsub b{white-space:normal;font-size:14px;line-height:1.15;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow-wrap:anywhere}#bmbar .bmin .bmt{gap:7px;font-size:14px}#bmbar .bmin summary{padding:0 9px}#bmbar .bmin .bmr{gap:6px}#bmbar .bmin .bmhome b,#bmbar .bmin .bmkid{display:none}}
@media(max-height:480px){#bmbar{position:relative}:root{--bmh:44px}}
@media print{#bmbar,#bmquick{display:none!important}}`;
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt() + ';');
  const style = () => { if (document.getElementById('bmbarcss')) return; const s = document.createElement('style'); s.id = 'bmbarcss'; s.textContent = CSS; document.head.append(s); };
  const num = (n) => Math.round(n || 0).toLocaleString('en-US').replace(/,/g, ' ');
  function bar(el, o) {
    style(); const L = (m, e) => (o.lang === 'en' ? e : m), url = (h) => esc(o.root + (o.root ? 'index.html' : '') + '#' + h), tabs = o.tabs || [], was = el.querySelector('details[open]');
    const links = tabs.map(([h, l]) => `<a class="lk" href="${url(h)}" ${o.here === h ? 'aria-current="page"' : ''}>${esc(l)}</a>`).join('');
    const nav = links ? `<nav aria-label="${L('Menu utama', 'Main menu')}">${links}</nav>` : '';
    const tot = o.t ? `<span class="bmt"><span title="${L('Mata daripada semua subjek', 'Points from every subject')}" aria-label="${L(`${o.t.xp} mata daripada semua subjek`, `${o.t.xp} points from every subject`)}">⭐ ${num(o.t.xp)}</span><span title="${L('Hari belajar berturut-turut', 'Learning days in a row')}" aria-label="${L(`${o.t.n} hari berturut-turut`, `${o.t.n} days in a row`)}">🔥 ${o.t.n}</span></span>` : '';
    const home = `<a class="bmhome" href="${url('belajar')}" aria-label="${esc(o.name)}: ${L('kembali ke Belajar', 'back to Learn')}">${LOGO}<b>${esc(o.name)}</b></a>`;
    el.innerHTML = o.sub ? `<div class="bmr bmin">${home}<span class="bmsep" aria-hidden="true">›</span><a class="bmsub" href="#" aria-label="${esc(o.sub.name)}: ${L('halaman depan subjek', 'subject home')}"><img src="${esc(o.sub.icon)}" alt=""><b>${esc(o.sub.name)}</b></a><span class="bmgap"></span><span class="bmkid">${esc(o.kid)}</span>${tot}${nav}<details><summary aria-label="Menu"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg></summary><div class="bmmenu"><small>${esc(o.kid)}</small>${links.replace(/class="lk"/g, '')}</div></details></div>`
      : `<div class="bmr bmtabs">${home}<span class="bmgap"></span>${nav}${tot}${o.extra || ''}</div>`;
    const s = el.querySelector('.bmsub'); if (s) s.onclick = (e) => { e.preventDefault(); o.sub.go(); };
    if (was) { const d = el.querySelector('details'); if (d) d.open = true; }
  }
  bar.quick = (el, o) => { style(); const L = (m, e) => (o.lang === 'en' ? e : m);
    el.innerHTML = `<div>${[['main/index.html#/piksel', `<img src="${esc(o.root)}icons/main-piksel.webp" alt="">`, 'Geng Haiwan Piksel'], ['main/index.html#/kancil', `<img src="${esc(o.root)}icons/main-kancil.webp" alt="">`, 'Kancil Kilat'], ['index.html#album', '<i aria-hidden="true">🐾</i>', L('Album pelekat', 'Sticker album')]].map(([u, i, t]) => `<a href="${esc(o.root + u)}">${i}<span>${t}</span></a>`).join('')}</div>`; };
  addEventListener('click', (e) => { document.querySelectorAll('#bmbar details[open]').forEach((d) => { if (!d.contains(e.target)) d.open = false; }); });
  window.BM_BAR = bar;
})();
