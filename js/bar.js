/* Bar atas yang sama di laman utama, dalam setiap app subjek dan dalam MateMagik. Fail ini berdiri sendiri: ia tidak bergantung pada fail lain.
   BM_BAR(el, o): o = { root, lang, tema (r rendah, m menengah, l laman), name (nama produk), kid, here (tab semasa), tabs: [[laluan, label]], sub: { id, icon, name, go }, profil (gambar murid), t: { xp, n }, extra (html dipercayai) }
     Dengan o.sub (dalam app): butang kembali dan nama subjek sahaja, kerana app itu ada menunya sendiri. Tanpa o.sub: menu laman utama.
   BM_BAR.quick(el, o): Geng Haiwan Piksel, Kancil Kilat dan Album sebagai tiga butang. */
(function () {
  const LOGO = '<svg viewBox="0 0 48 48" width="32" height="32" aria-hidden="true"><rect width="48" height="48" rx="13" fill="#ffd84d"/><path d="M24 17c-5-4-10-4-15-3v21c5-1 10-1 15 3 5-4 10-4 15-3V14c-5-1-10-1-15 3z" fill="#fff" stroke="#1e1b4b" stroke-width="3" stroke-linejoin="round"/><path d="M24 17v21" stroke="#1e1b4b" stroke-width="3"/><path d="M24 2l2 5 5 1-4 3 1 5-4-3-4 3 1-5-4-3 5-1z" fill="#6246ea"/></svg>';
  /* Susun atur: baris 1 = di mana saya (tajuk, mata, hari). Baris 2 = satu-satunya menu. Pada telefon, menu berada di bawah skrin.
     Lebar kandungan dikawal oleh --bmw supaya bar, menu dan halaman sejajar. */
  const CSS = `:root{--bmh:56px;--bmw:1120px}
#bmbar{position:sticky;top:0;z-index:900;color:#1e1b4b;font:600 15px/1.2 Lexend,Nunito,Outfit,system-ui,sans-serif;text-align:left;letter-spacing:0;direction:ltr;box-sizing:border-box}
#bmbar *,#bmquick *{box-sizing:border-box}
#bmbar .bmr{display:flex;align-items:center;gap:10px;height:var(--bmh);background:#1e1b4b;color:#fff;padding:0 max(16px,env(safe-area-inset-right),calc(50% - var(--bmw)/2)) 0 max(16px,env(safe-area-inset-left),calc(50% - var(--bmw)/2))}
#bmbar a,#bmbar button{color:inherit;text-decoration:none;font:inherit;letter-spacing:0;display:flex;align-items:center;gap:8px;min-height:44px;margin:0;border:0;background:none;box-shadow:none;cursor:pointer;white-space:nowrap;width:auto}
#bmbar :focus-visible,#bmquick :focus-visible{outline:3px solid #ffd84d;outline-offset:2px}
#bmbar .bmhome{font-weight:800;font-size:18px;flex:none}#bmbar .bmhome svg{display:block;flex:none}
#bmbar .bmback{flex:none;padding:0 16px 0 10px;min-height:44px;border-radius:14px;background:#ffd84d;color:#1e1b4b;font-weight:700}#bmbar .bmback svg{display:block}#bmbar .bmback:hover{background:#ffe58a}
#bmbar .bmsub{min-width:0;font-weight:800;font-size:18px;padding:0;margin-left:6px}#bmbar .bmsub img{width:34px;height:34px;border-radius:9px;display:block;flex:none}#bmbar .bmsub b{overflow:hidden;text-overflow:ellipsis;font-weight:800}
#bmbar .bmsub{cursor:pointer}#bmbar .bmv{flex:none}#bmbar [aria-expanded=true] .bmv{transform:rotate(180deg)}
#bmbar .bmr{position:relative}#bmbar .bmpilih{position:absolute;top:calc(100% + 6px);left:max(8px,calc(50% - var(--bmw)/2));width:min(560px,calc(100% - 16px));max-height:calc(100dvh - var(--bmh) - 96px);overflow:auto;background:#fff;color:#1e1b4b;border-radius:20px;padding:10px;box-shadow:0 18px 44px #0c0a2a59;z-index:3}
#bmbar .bmpilih>div{display:grid;grid-template-columns:1fr 1fr;gap:4px;margin-top:6px}#bmbar .bmpilih a,#bmbar .bmpilih button{width:100%;min-height:52px;padding:6px 10px;border-radius:14px;gap:10px;white-space:normal;text-align:left;font-size:15px;line-height:1.2}#bmbar .bmpilih button{background:#f0edfd}#bmbar .bmpilih i{font:normal 20px/1 system-ui,sans-serif;width:34px;text-align:center}#bmbar .bmpilih a:hover,#bmbar .bmpilih button:hover{background:#e4defc}#bmbar .bmpilih img{width:34px;height:34px;border-radius:9px;flex:none}#bmbar .bmpilih span{min-width:0;overflow-wrap:anywhere}
#bmbar .bmgap{flex:1}#bmbar .bmkid{color:#d9d5f7;max-width:18ch;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#bmbar .bmt{display:flex;gap:12px;flex:none;font-variant-numeric:tabular-nums;font-weight:700}#bmbar .bmt span{white-space:nowrap}
#bmbar .bmp{flex-direction:column;justify-content:center;gap:1px;min-width:48px;height:var(--bmh);font-size:11px;font-weight:700;flex:none}#bmbar .bmp .av,#bmbar .bmp i{width:34px;height:34px;border-radius:50%;display:grid;place-items:center;overflow:hidden;font:normal 21px/1 system-ui,sans-serif;background:#fff3}#bmbar .bmp .av svg{width:100%;height:100%;display:block}#bmbar .bmp .av b{font-weight:400}#bmbar .bmp:hover span{text-decoration:underline}
#bmbar .bmx{border:2px solid #ffffff66;border-radius:12px;min-height:40px;min-width:44px;justify-content:center;padding:0 9px;font-size:14px}
#bmbar nav{display:flex;gap:4px;background:#fff;border-bottom:1px solid #dcd6f7;padding:6px max(16px,calc(50% - var(--bmw)/2));position:static;inset:auto;margin:0;overflow:visible}
#bmbar nav a{padding:0 14px;min-height:44px;border-radius:14px;color:#4b4770;font-weight:700}#bmbar nav a i{font:normal 18px/1 system-ui,sans-serif}
#bmbar nav a:hover{background:#f0edfd}#bmbar nav a[aria-current]{background:#1e1b4b;color:#fff}
#bmquick{font:700 16px/1.25 Lexend,Nunito,Outfit,system-ui,sans-serif;letter-spacing:0;text-align:left;padding:22px max(16px,calc(50% - var(--bmw)/2)) 0}#bmquick[hidden]{display:none}#bmquick.bawah{padding-bottom:110px}
#bmquick h2{font:800 22px/1.25 Lexend,Nunito,Outfit,system-ui,sans-serif;margin:0 0 12px;color:inherit}
#bmquick div{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}
#bmquick a{display:flex;align-items:center;gap:14px;min-height:76px;padding:8px;border-radius:20px;border:2px solid #dcd6f7;background:#fff;color:#1e1b4b;text-decoration:none}
#bmquick a:hover{border-color:#6246ea}
#bmquick img,#bmquick i{width:104px;height:60px;object-fit:cover;object-position:50% 85%;border-radius:13px;flex:none;display:grid;place-items:center;font:normal 32px/1 system-ui,sans-serif;background:#dcd6ff}
#bmbar[data-tema=r] .bmr{background:radial-gradient(2px 2px at 8% 30%,#fff,#fff0),radial-gradient(2px 2px at 37% 70%,#ffe58a,#fff0),radial-gradient(2px 2px at 58% 25%,#fff,#fff0),radial-gradient(2px 2px at 83% 75%,#9be8ff,#fff0),#1e1b4b}
#bmbar[data-tema=m] .bmr{background:#0c1524}#bmbar[data-tema=m] .bmback{background:#5ef0d0;color:#0c1524;border-radius:10px}#bmbar[data-tema=m] nav a{border-radius:10px;font-weight:600}#bmbar[data-tema=m] nav a[aria-current]{background:#0c1524}
@media(max-width:820px){#bmbar .bmkid{display:none}#bmbar nav{position:fixed;inset:auto 0 0;z-index:901;padding:6px max(6px,env(safe-area-inset-left)) calc(6px + env(safe-area-inset-bottom));border-bottom:0;border-top:1px solid #dcd6f7}#bmbar nav a{flex:1 1 0;min-width:0;flex-direction:column;justify-content:center;gap:4px;padding:0 2px;min-height:52px;font-size:13px}#bmbar nav a i{font-size:22px}body.bmnav{padding-bottom:calc(66px + env(safe-area-inset-bottom))}
#bmquick a{flex-direction:column;justify-content:flex-start;gap:6px;padding:6px 6px 10px;font-size:14px;text-align:center}#bmquick div{gap:8px}#bmquick img,#bmquick i{width:100%;height:54px}}
@media(max-width:560px){#bmbar .bmr{gap:8px;padding-inline:12px}#bmbar .bmback{padding:0 10px}#bmbar .bmback b{display:none}#bmbar .bmsub{font-size:16px;margin:0}#bmbar .bmin .bmsub b{white-space:normal;line-height:1.15;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow-wrap:anywhere}#bmbar .bmt{gap:8px;font-size:14px}#bmbar .bmhome{font-size:17px}}
@media(max-height:480px){#bmbar{position:relative}:root{--bmh:48px}}
@media print{#bmbar,#bmquick{display:none!important}}`;
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt() + ';');
  const style = () => { if (document.getElementById('bmbarcss')) return; const s = document.createElement('style'); s.id = 'bmbarcss'; s.textContent = CSS; document.head.append(s); };
  const num = (n) => Math.round(n || 0).toLocaleString('en-US').replace(/,/g, ' ');
  const ICO = { utama: '🏠', belajar: '📚', album: '🐾', main: '🎮', kelas: '👥', akaun: '🔑', profil: '👤' };
  /* Menu tukar subjek: halaman depan subjek ini, subjek lain murid ini, dan semua subjek. */
  function tukar(el, o, L, url) { const b = el.querySelector('.bmsub'), row = el.querySelector('.bmr'); let m = null;
    const tutup = (fokus) => { if (!m) return; m.remove(); m = null; b.setAttribute('aria-expanded', 'false'); document.removeEventListener('pointerdown', luar, true); document.removeEventListener('keydown', esc1, true); if (fokus) b.focus(); };
    const luar = (e) => { if (m && !m.contains(e.target) && !b.contains(e.target)) tutup(); }, esc1 = (e) => { if (e.key === 'Escape') { e.stopPropagation(); tutup(true); } };
    b.onclick = () => { if (m) return tutup(); m = document.createElement('div'); m.className = 'bmpilih'; const l = o.sub.senarai ? o.sub.senarai() : [];
      m.innerHTML = `<button type="button" class="bmdepan"><i aria-hidden="true">🏠</i>${L('Halaman depan', 'Front page of')} ${esc(o.sub.name)}</button><div>${l.filter((x) => x.id !== o.sub.id).map((x) => `<a href="${esc(x.href)}" data-s="${esc(x.id)}"><img src="${esc(x.icon)}" alt=""><span>${esc(x.name)}</span></a>`).join('')}</div>`;
      m.querySelector('.bmdepan').onclick = () => { tutup(); o.sub.go(); }; const w = navigator.serviceWorker, niat = (e) => { const a = e.target.closest('[data-s]'); if (a && w && w.controller) w.controller.postMessage({ hangat: [a.dataset.s] }); }; m.addEventListener('pointerover', niat); m.addEventListener('touchstart', niat, { passive: true });
      row.append(m); b.setAttribute('aria-expanded', 'true'); document.addEventListener('pointerdown', luar, true); document.addEventListener('keydown', esc1, true); }; }
  function bar(el, o) {
    style(); const L = (m, e) => (o.lang === 'en' ? e : m), url = (h) => esc(o.root + (o.root ? 'index.html' : '') + '#' + h);
    const tot = o.t ? `<span class="bmt"><span title="${L('Mata daripada semua subjek', 'Points from every subject')}" aria-label="${L(`${o.t.xp} mata daripada semua subjek`, `${o.t.xp} points from every subject`)}">⭐ ${num(o.t.xp)}</span><span title="${L('Hari belajar berturut-turut', 'Learning days in a row')}" aria-label="${L(`${o.t.n} hari berturut-turut`, `${o.t.n} days in a row`)}">🔥 ${o.t.n}</span></span>` : '', kid = o.kid ? `<span class="bmkid">${esc(o.kid)}</span>` : '';
    document.body.classList.toggle('bmnav', !o.sub); el.dataset.tema = o.tema || 'r';
    if (o.sub) {
      el.innerHTML = `<div class="bmr bmin"><a class="bmback lk" href="${url('belajar')}" aria-label="${L('Kembali ke semua subjek', 'Back to all subjects')}"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg><b>${L('Semua subjek', 'All subjects')}</b></a><button type="button" class="bmsub" aria-expanded="false" aria-label="${esc(o.sub.name)}: ${L('tukar subjek', 'change subject')}"><img src="${esc(o.sub.icon)}" alt=""><b>${esc(o.sub.name)}</b><svg class="bmv" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button><span class="bmgap"></span>${kid}${tot}<a class="bmp lk" href="${url('profil')}" aria-label="${L('Profil dan Tetapan', 'Profile and Settings')}">${o.profil || '<i aria-hidden="true">👤</i>'}<span>${L('Profil', 'Profile')}</span></a></div>`;
      el.querySelector('.bmp').onclick = () => { try { sessionStorage.setItem('bmk.balik', o.sub.id || ''); } catch (e) { /* */ } }; tukar(el, o, L, url);
    } else el.innerHTML = `<div class="bmr"><a class="bmhome" href="${url('belajar')}">${LOGO}<b>${esc(o.name)}</b></a><span class="bmgap"></span>${kid}${tot}${o.extra || ''}</div><nav aria-label="${L('Menu utama', 'Main menu')}">${(o.tabs || []).map(([h, l]) => `<a class="lk" href="${url(h)}" ${o.here === h ? 'aria-current="page"' : ''}><i aria-hidden="true">${ICO[h] || ''}</i>${esc(l)}</a>`).join('')}</nav>`;
  }
  bar.quick = (el, o) => { style(); const L = (m, e) => (o.lang === 'en' ? e : m);
    el.innerHTML = `<h2>${o.title || L('Permainan dan album untuk semua subjek', 'Games and album for every subject')}</h2><div>${[['main/index.html#/piksel', `<img src="${esc(o.root)}icons/main-piksel.webp" alt="">`, 'Geng Haiwan Piksel'], ['main/index.html#/kancil', `<img src="${esc(o.root)}icons/main-kancil.webp" alt="">`, 'Kancil Kilat'], [(o.root ? 'index.html' : '') + '#album', '<i aria-hidden="true">🐾</i>', L('Album pelekat', 'Sticker album')]].map(([u, i, t]) => `<a href="${esc(o.root + u)}">${i}<span>${t}</span></a>`).join('')}</div>`; };
  window.BM_BAR = bar;
})();
