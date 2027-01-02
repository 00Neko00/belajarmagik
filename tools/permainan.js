/* Salin Geng Haiwan Piksel dan Kancil Kilat daripada MateMagik ke main/, dengan sedikit perubahan untuk BelajarMagik.
   Guna: node tools/permainan.js <folder matemagik>. Jangan ubah main/piksel.js, main/kancil.js atau main/landscape.js dengan tangan. */
const fs = require('fs'), path = require('path');
const SRC = path.join(process.argv[2] || '', 'rendah/js'), OUT = path.join(__dirname, '../main');
const TEGAK = `html.mm-tegak .pk-scr.pk-game{padding:0;gap:0}
html.mm-tegak .pk-game .pk-stage canvas{border-radius:0;box-shadow:none}
html.mm-tegak .pk-game .pk-hud{position:absolute;top:max(8px,env(safe-area-inset-top));left:10px;right:10px;z-index:6;pointer-events:none}
html.mm-tegak .pk-game .pk-hud button{pointer-events:auto}
html.mm-tegak .pk-game .pk-lv{text-shadow:0 1px 3px rgba(0,0,0,.8)}
html.mm-tegak .pk-game .pk-touch{position:absolute;left:0;right:0;bottom:0;z-index:6;padding:0 14px max(14px,env(safe-area-inset-bottom));pointer-events:none}
html.mm-tegak .pk-game .pk-touch button{pointer-events:auto}
html.mm-tegak .pk-game .pk-stage .pk-coach{top:64px}
html.mm-tegak .pk-scr.pk-map{min-height:100%;display:flex;flex-direction:column;padding-bottom:max(20px,env(safe-area-inset-bottom))}
html.mm-tegak .pk-map .wp-world{flex:1;display:flex;flex-direction:column;padding:18px 18px 24px}
html.mm-tegak .pk-map .wp-t b{font-size:28px}html.mm-tegak .pk-map .wp-t span{font-size:18px}
html.mm-tegak .pk-map .wp-path{flex:1;grid-template-columns:repeat(2,1fr);grid-template-rows:repeat(5,1fr);align-items:center;gap:12px;margin:16px 8% 20px}
html.mm-tegak .pk-map .wp-path .wp-n{grid-row:auto;grid-column:auto;width:clamp(72px,10.5vh,128px);height:clamp(72px,10.5vh,128px)}
html.mm-tegak .pk-map .wp-path .wp-n:nth-child(4n+3){grid-column:2}html.mm-tegak .pk-map .wp-path .wp-n:nth-child(4n){grid-column:1}
${[1, 2, 3, 4, 5].map((r) => `html.mm-tegak .pk-map .wp-path .wp-n:nth-child(${2 * r - 1}),html.mm-tegak .pk-map .wp-path .wp-n:nth-child(${2 * r}){grid-row:${r}}`).join('\n')}
html.mm-tegak .pk-map .wp-n b{font-size:32px}html.mm-tegak .pk-map .wp-n small{font-size:15px}
html.mm-tegak .pk-map .wp-foot{font-size:18px}`;
const ubah = { 'piksel.js': [
  // kemajuan disimpan melalui CFG.cloud / CFG.sync sahaja (storan murid BelajarMagik), tanpa salinan kedua yang tertinggal selepas log keluar
  ["try { s = JSON.parse(localStorage.getItem(SKEY()) || 'null'); } catch (e) { /* */ }", ''],
  ["try { if (s) localStorage.setItem(SKEY() + '_bak', JSON.stringify(s)); localStorage.setItem(SKEY(), JSON.stringify(SAVE)); } catch (e) { /* */ }", ''],
  ["SAVE.t = Date.now(); try { localStorage.setItem(SKEY(), JSON.stringify(SAVE)); } catch (e) { /* */ } cloudSoon();", 'SAVE.t = Date.now(); cloudSoon();'],
  ['clearTimeout(syncT); syncT = setTimeout(() => { try { CFG.sync(JSON.parse(JSON.stringify(SAVE))); } catch (e) { /* */ } }, 1500);', 'try { CFG.sync(JSON.parse(JSON.stringify(SAVE))); } catch (e) { /* */ }'],
  ['  let syncT = 0;\n', ''],
  ['if (i === q.ans) { onUnlock && onUnlock();', 'if (i === q.ans) { try { CFG.onRight && CFG.onRight(); } catch (x) { /* */ } onUnlock && onUnlock();'],
  // butang sentuh: jari yang terkeluar dari halaman (contohnya ke bar pelayar) tetap dikira apabila diangkat, supaya watak tidak terus berlari
  ["try { e.target.releasePointerCapture && e.target.releasePointerCapture(e.pointerId); } catch (x) { /* */ }", 'try { root.setPointerCapture(e.pointerId); } catch (x) { /* */ }'],
  ["if (e.pointerType === 'mouse' && e.button) return; const b = near(", "if (e.pointerType === 'mouse' && e.button) return; const lain = e.target.closest && e.target.closest('button'); if (lain && !lain.closest('.pk-touch')) return; const b = near("],
  ["    window.addEventListener('blur', () => { ptr.clear(); Object.keys(sticky)", "    // tiada butang boleh kekal ditekan: bilangan jari sebenar (touches) sentiasa menang, dan semuanya dilepaskan apabila permainan dilukis semula, saiz butang ditukar atau halaman dibuka semula\n    const semak = (e) => { let n = ptr.size - e.touches.length; if (n <= 0) return; for (const k of [...ptr.keys()]) if (n-- > 0) ptr.delete(k); sync(); setTimeout(sync, 100); };\n    for (const t of ['touchstart', 'touchend', 'touchcancel']) window.addEventListener(t, semak, { capture: true, passive: true });\n    const lepas = (root._pkLepas = () => { ptr.clear(); Object.keys(sticky).forEach((k) => delete sticky[k]); sync(); });\n    window.addEventListener('pageshow', lepas); window.addEventListener('pagehide', lepas); document.addEventListener('visibilitychange', () => { if (document.hidden) lepas(); });\n    root.addEventListener('click', (e) => { if (e.target.closest && e.target.closest('[data-pkbs],[data-pk],[data-kk]')) lepas(); });\n    window.addEventListener('blur', () => { ptr.clear(); Object.keys(sticky)"],
  ['if (!root || root._pkT === T) return; root._pkT = T;', 'if (!root) return; if (root._pkT === T) { root._pkLepas(); return; } root._pkT = T;'],
  ['.pk-touch{display:flex;justify-content:space-between;', '.pk-game,.pk-game .pk-stage,.pk-game canvas{touch-action:none}.pk-touch{display:flex;justify-content:space-between;'],
  // perlumbaan dalam talian: kedudukan watak dihantar terus antara telefon (main/terus.js), Firestore sebagai laluan kedua
  ["  const ON = { code: '', room: null,", "  let TR = null; const terus = () => { document.documentElement.dataset.bilik = 1; if (!TR && ON.room && window.BM_TERUS) { TR = window.BM_TERUS(); pset({ sid: TR.sid, rtc: FV().delete() }).catch(() => {}); } if (TR && ON.room) TR.kemas(myId(), ON.room.seats || [], ON.ps, (d) => { if (ON.code) rref(ON.code).collection('p').doc(myId()).set(d, { merge: true }).catch(() => {}); }, dekat); };\n  function dekat(id, m) { if (!G || !G.online || !G.ghosts || G.done && G.ghosts[id] && G.ghosts[id].fin) return; const v = ON.ps[id] || {}, g = G.ghosts[id] || (G.ghosts[id] = { x: m[0], y: m[1] }); Object.assign(g, { seat: ((ON.room && ON.room.seats) || []).indexOf(id), name: v.name, a: v.a, k: v.k, f: m[2], d: m[3], b: m[4], fin: v.fin }); g.vx = 0; g.tx = m[0]; g.ty = m[1]; g.terus = performance.now(); if (Math.abs(g.tx - g.x) > 160) { g.x = g.tx; g.y = g.ty; } }\n  const ON = { code: '', room: null,"],
  ["if (v.x != null && v.at !== g.at) {", "if (v.x != null && v.at !== g.at && !(performance.now() - g.terus < 1500)) {"],
  ["if (SCREEN === 'online') show('online');\n    }, (e) =>", "terus(); if (SCREEN === 'online') show('online');\n    }, (e) =>"],
  ["      if (SCREEN === 'online' || SCREEN === 'result') show(SCREEN);\n    }));", "      terus(); const ini = JSON.stringify([SCREEN, ON.room, Object.entries(ON.ps).map(([i, v]) => [i, v.name, v.a, v.k, v.ready, v.fin, v.coins])]); if ((SCREEN === 'online' || SCREEN === 'result') && ini !== ON.lukis) { ON.lukis = ini; show(SCREEN); }\n    }));"],
  ["const r = ON.room, code = ON.code; onOff(); ON.room = null;", "const r = ON.room, code = ON.code; onOff(); if (TR) { TR.henti(); TR = null; } ON.room = null;"],
  ["g.vx = clamp((v.x - g.sx) / n, -4, 4); }", "g.vx = Math.abs(v.x - g.sx) > 130 ? 0 : clamp((v.x - g.sx) / n, -4, 4); if (!g.vx) g.x = v.x; }"], // hidup semula di permulaan: terus ke sana
  ["if (g.vx && G.time - (g.lt || 0) < 40) g.tx += g.vx;", "if (g.vx && G.time - (g.lt || 0) < 40) g.tx += g.vx; else if (g.vx) { g.vx = 0; g.tx = g.sx; }"], // berhenti di tempat sebenar, bukan di tempat yang diteka
  ["if (G.online && G.time % 20 === 0) G.online.send(G.players[0]);", "if (G.online && (G.time % 3 === 0 || G.time % 20 === 0)) G.online.send(G.players[0]);"],
  ["p.big ? 1 : 0].join(); if (s === ON.sent) return;", "p.big ? 1 : 0].join(); if ((TR && TR.hantar([Math.round(p.x), Math.round(p.y), fr, p.face, p.big ? 1 : 0])) || G.time % 20) return; if (s === ON.sent) return;"],
  ['jawab satu soalan matematik untuk membuka', 'jawab satu soalan untuk membuka'], ['answer one maths question to unlock', 'answer one question to unlock'],
  ['Jawab soalan matematik untuk buka', 'Jawab soalan untuk buka'], [/Answer a maths question/g, 'Answer a question'],
  [/Belum boleh — admin perlu Publish peraturan Firestore terkini\./g, 'Main dalam talian belum dibuka. Cuba lagi nanti.'], [/Not yet — the admin must Publish the latest Firestore rules\./g, 'Online play is not open yet. Please try again later.'],
  // tablet tegak (html.mm-tegak, lihat landscape.js): gambar dipanjangkan ke atas (langit, XT) dan ke bawah (tanah, XB) supaya memenuhi skrin. Peraturan permainan tidak berubah.
  ['const TS = 16, VH = 15;', 'let XT = 0, XB = 0; const TS = 16, VH = 15;'],
  ["    G.ctx.imageSmoothingEnabled = false;\n  }\n  function hud() {", "    G.ctx.imageSmoothingEnabled = false;\n  }\n  // ruang tambahan (piksel permainan) untuk kanvas w x h dalam pentas r: tanah sekurang-kurangnya setinggi butang sentuh\n  function tegak(r, w, h, tanah) { if (!document.documentElement.classList.contains('mm-tegak')) return [0, 0]; const ex = Math.max(0, Math.floor(w * r.height / Math.max(1, r.width)) - h), t = document.querySelector('.pk-root .pk-touch'), b = t ? Math.ceil(t.offsetHeight * w / Math.max(1, r.width)) - tanah : 0, xb = Math.min(ex, Math.max(b, Math.round(ex * 0.4))); return [ex - xb, xb]; }\n  function hud() {"],
  ["if (G.cv.height !== H) G.cv.height = H; //", "[XT, XB] = tegak(r, G.vw, H, 32); const HX = H + XT + XB; if (G.cv.height !== HX) G.cv.height = HX; //"],
  ['r.height / H); G.cv.style.width', 'r.height / HX); G.cv.style.width'], ["Math.floor(H * sc) + 'px'", "Math.floor(HX * sc) + 'px'"],
  ['c.fillStyle = gr; c.fillRect(0, 0, VW, H);\n', 'c.save(); c.translate(0, XT); c.fillStyle = gr; c.fillRect(0, -XT, VW, H + XT + XB);\n'],
  ['x += 512) c.drawImage(img, Math.round(x), 0); };\n    const look', 'x += 512) { const rx = Math.round(x); if (XT) c.drawImage(img, 0, 0, 512, 1, rx, -XT, 512, XT); c.drawImage(img, rx, 0); if (XB) c.drawImage(img, 0, H - 1, 512, 1, rx, H, 512, XB); } };\n    const look'],
  ['if (look.shafts) shafts(c, VW, H, t);', 'if (look.shafts) { c.save(); c.translate(0, -XT); shafts(c, VW, H + XT + XB, t); c.restore(); }'],
  ["    c.restore();\n    ambient(c, VW, H, t, look.amb, cam);", "    if (XB) for (let x = c0; x <= c1; x++) { if (G.T[VH - 1][x] === '#') for (let y = 0; y < XB; y += TS) c.drawImage(T.fill, x * TS, H + y); else if (look.liquid) { c.fillStyle = { sky: '#ffffff', lava: '#c01d00', swamp: '#2e6b4a', sea: '#1565c0' }[look.liquid] || '#1e6fd0'; c.fillRect(x * TS, H, TS, XB + 4); } }\n    c.restore();\n    c.save(); c.translate(0, -XT); ambient(c, VW, H + XT + XB, t, look.amb, cam); c.restore();"],
  ["c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(0, 0, VW, H); c.fillStyle = '#fff'; c.font = 'bold 48px", "c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(0, -XT, VW, H + XT + XB); c.fillStyle = '#fff'; c.font = 'bold 48px"],
  ["L('MULA!', 'GO!'), VW / 2, H / 2); }\n  }", "L('MULA!', 'GO!'), VW / 2, H / 2); }\n    c.restore();\n  }"],
  ['.wp-world{padding:12px}', '.wp-world{padding:12px 12px 22px}'],
  [/⤒/g, '⬆'], // ⤒ terlalu kecil dalam fon Android
  // kayu ria (.pk-joy) menggantikan ◀ ▶: tolak sedikit = jalan perlahan (T.ax < 1), tolak jauh = laju penuh. Jari yang bermula pada kayu ria kekal di situ sehingga diangkat.
  ['<button data-t="l">◀</button><button data-t="r">▶</button>', '<div class="pk-joy"><i></i></div>'],
  ["window.PIXCORE = { legOf,", "window.PIXCORE = { tegak, legOf,"],
  ['const ptr = new Map(), sticky = {};', "const ptr = new Map(), sticky = {}, joy = { dataset: { t: '' }, x: 0, ax: 1 }; Object.defineProperty(T, 'ax', { value: 1, writable: true });\n    const joyAt = (x, y, mula) => { const el = root.querySelector('.pk-joy'); if (!el || (mula && root.querySelector('.pk-pause:not([hidden]), .pk-q:not([hidden])'))) return false; const r = el.getBoundingClientRect(), R = r.width / 2; if (!R) return false; const dx = x - r.left - R, dy = y - r.top - R; if (mula && Math.hypot(dx, dy) > R * 1.3) return false;\n      const v = clamp((document.documentElement.classList.contains('mm-rot') ? dy : dx) / (R * 0.6), -1, 1), m = Math.abs(v); joy.x = v; joy.dataset.t = m < 0.2 ? '' : v < 0 ? 'l' : 'r'; joy.ax = m >= 0.7 ? 1 : 0.4 + 0.6 * Math.max(0, m - 0.2) / 0.5; return true; };"],
  ["      btns().forEach((b) => b.classList.toggle('on', held.has(b.dataset.t)));", "      const jg = [...ptr.values()].includes(joy), je = root.querySelector('.pk-joy'); T.ax = jg ? joy.ax : 1; if (je) { je.classList.toggle('on', jg); je.style.setProperty('--jx', jg ? joy.x : 0); }\n      btns().forEach((b) => b.classList.toggle('on', held.has(b.dataset.t)));"],
  ["const press = (b) => { if (!b) return;", "const press = (b) => { if (!b || !b.dataset.t) return;"],
  ['const b = near(e.clientX, e.clientY); if (!b) return;', 'const b = joyAt(e.clientX, e.clientY, true) ? joy : near(e.clientX, e.clientY); if (!b) return;'],
  ['e.preventDefault(); const b = near(e.clientX, e.clientY); if (b !== ptr', 'e.preventDefault(); if (ptr.get(e.pointerId) === joy) { joyAt(e.clientX, e.clientY); sync(); return; } const b = near(e.clientX, e.clientY); if (b !== ptr'],
  ["root.querySelectorAll('.pk-touch [data-t]').forEach((b) => b.classList.toggle('hint', (ids || []).includes(b.dataset.t)))", "root.querySelectorAll('.pk-touch [data-t], .pk-joy').forEach((b) => b.classList.toggle('hint', (ids || []).includes(b.dataset.t || 'r')))"],
  ["ms: 'Tekan untuk bergerak ke kanan', en: 'Press to move right', kb: ['→'], touch: ['▶']", "ms: 'Bergerak ke kanan', en: 'Move right', kb: ['→'], touch: ['🕹️ ▶']"],
  ["for (const k of 'lrjda') s[k] = s[k] || !!TOUCH[k]; }", "if (!s.l && !s.r) s.ax = TOUCH.ax; for (const k of 'lrjda') s[k] = s[k] || !!TOUCH[k]; }"],
  ['maxV = 2.1 * sp,', 'ax = inp.ax || 1, maxV = 2.1 * sp * ax,'],
  ['if (inp.r && !inp.l) { p.vx = Math.min(', 'if (ax < 1 && (inp.r !== inp.l) && p.vx * (inp.r ? 1 : -1) > maxV) { p.vx *= 0.92; p.face = inp.r ? 1 : -1; }\n      else if (inp.r && !inp.l) { p.vx = Math.min('],
  ['.pk-touch button{zoom:var(--pkbs,1.2)}', '.pk-touch button,.pk-joy{zoom:var(--pkbs,1.2)}\n.pk-touch .pk-joy{--jr:128px;display:block;position:relative;flex:none;width:var(--jr);height:var(--jr);border-radius:50%;background:radial-gradient(circle,rgba(20,14,40,.28) 55%,rgba(255,255,255,.22));box-shadow:inset 0 0 0 3px rgba(255,255,255,.55),0 4px 0 rgba(0,0,0,.35);pointer-events:auto;touch-action:none}\n.pk-joy::before,.pk-joy::after{content:"";position:absolute;top:50%;margin-top:-8px;border:8px solid transparent}.pk-joy::before{left:3px;border-right-color:#fff}.pk-joy::after{right:3px;border-left-color:#fff}\n.pk-joy i{position:absolute;z-index:1;left:25%;top:25%;width:50%;height:50%;border-radius:50%;background:radial-gradient(circle at 35% 28%,#fff,#cfc8ea 45%,#8d82bd);box-shadow:0 4px 0 rgba(0,0,0,.4);transform:translateX(calc(var(--jx,0) * var(--jr) * .24))}.pk-joy.on i{background:radial-gradient(circle at 35% 28%,#fff,#ffe58a 45%,#ffc21f)}\n.pk-touch.leg .pk-joy,.pk-touch.epic .pk-joy{box-shadow:inset 0 0 0 3px var(--aura),0 0 14px 2px var(--aura),0 4px 0 rgba(0,0,0,.35)}.pk-touch .pk-joy.hint{box-shadow:0 0 0 4px #ffd23f,0 0 22px 6px rgba(255,210,63,.7);animation:pkHint .8s ease-in-out infinite alternate}\n@media (max-width:600px),(max-height:600px){html .pk-touch .pk-joy{--jr:84px;opacity:.85}}'],
], 'kancil.js': [
  // perlumbaan dalam talian: kedudukan watak dihantar terus antara telefon (main/terus.js), Firestore sebagai laluan kedua
  ["  const ON = { code: '', room: null,", "  let TR = null; const terus = () => { document.documentElement.dataset.bilik = 1; if (!TR && ON.room && window.BM_TERUS) { TR = window.BM_TERUS(); pset({ sid: TR.sid, rtc: FV().delete() }).catch(() => {}); } if (TR && ON.room) TR.kemas(myId(), ON.room.seats || [], ON.ps, (d) => { if (ON.code) rref(ON.code).collection('p').doc(myId()).set(d, { merge: true }).catch(() => {}); }, dekat); };\n  function dekat(id, m) { if (!G || !G.online || !G.ghosts || G.done && G.ghosts[id] && G.ghosts[id].fin) return; const v = ON.ps[id] || {}, g = G.ghosts[id] || (G.ghosts[id] = { x: m[0], y: m[1] }); Object.assign(g, { seat: ((ON.room && ON.room.seats) || []).indexOf(id), name: v.name, a: v.a, k: v.k, sp: m[2], face: m[3] || 1, m: m[4], fin: v.fin }); g.vx = 0; g.tx = m[0]; g.ty = m[1]; g.terus = performance.now(); if (Math.abs(g.tx - g.x) > 160) { g.x = g.tx; g.y = g.ty; } }\n  const ON = { code: '', room: null,"],
  ["if (v.x != null && v.at !== g.at) {", "if (v.x != null && v.at !== g.at && !(performance.now() - g.terus < 1500)) {"],
  ["if (SCREEN === 'online') show('online');\n    }, (e) =>", "terus(); if (SCREEN === 'online') show('online');\n    }, (e) =>"],
  ["      if (SCREEN === 'online' || SCREEN === 'result') show(SCREEN);\n    }));", "      terus(); const ini = JSON.stringify([SCREEN, ON.room, Object.entries(ON.ps).map(([i, v]) => [i, v.name, v.a, v.k, v.ready, v.fin, v.coins])]); if ((SCREEN === 'online' || SCREEN === 'result') && ini !== ON.lukis) { ON.lukis = ini; show(SCREEN); }\n    }));"],
  ["const r = ON.room, code = ON.code; onOff(); ON.room = null;", "const r = ON.room, code = ON.code; onOff(); if (TR) { TR.henti(); TR = null; } ON.room = null;"],
  ["if (!g.sp) g.ty = hAt(g.tx); }", "if (!g.sp) g.ty = hAt(g.tx); } else if (g.vx) { g.vx = 0; g.tx = g.sx; g.ty = hAt(g.tx); }"],
  ["if (G.time % 20 === 0 && !p.fin && !(ON.wip", "const tr = TR && G.time % 3 === 0 && !p.fin ? TR.hantar([Math.round(p.x), Math.round(p.y), p.spin || p.loop ? 1 : 0, p.face, Math.round(Math.abs(p.on ? p.gs : p.vx) * 10) / 10]) : TR && TR.semua(); if (!tr && G.time % 20 === 0 && !p.fin && !(ON.wip"],
  ['Jawab soalan matematik untuk buka', 'Jawab soalan untuk buka'], [/[Aa]nswer a maths question/g, (m) => m.replace(' maths', '')],
  [/Belum boleh — admin perlu Publish peraturan Firestore terkini\./g, 'Main dalam talian belum dibuka. Cuba lagi nanti.'], [/Not yet — the admin must Publish the latest Firestore rules\./g, 'Online play is not open yet. Please try again later.'],
  // tablet tegak: sama seperti Piksel, TG ialah tinggi gambar penuh
  ['const VH = 270, GY', 'let XT = 0, TG = 270; const VH = 270, GY'],
  ["const cam = Math.round(p.cam), camY = Math.round(p.camY);\n    const sx", "const VH = TG, cam = Math.round(p.cam), camY = Math.round(p.camY) - XT;\n    const sx"],
  ['bgY + dy, W, 240 * sc); };', "bgY + dy, W, 240 * sc); if (XT) for (let x = off; x < VW; x += W) c.drawImage(img, 0, 0, 512, 1, Math.round(x), 0, W, bgY + dy); };"],
  ['c.fillStyle = X().shade(w.near, -0.25); c.fillRect(0, bgY', "c.fillStyle = XT && look.liquid === 'sky' ? '#ffffff' : X().shade(w.near, -0.25); c.fillRect(0, bgY"],
  ['const bgY = Math.round(-camY * 0.15) + 30,', 'const bgY = Math.round(-(camY + XT) * 0.15) + 30 + XT,'],
  ["if (G.cv.width !== G.vw * best.cols || G.cv.height !== VH * best.rows) { G.cv.width = G.vw * best.cols; G.cv.height = VH * best.rows;", "const ex = n > 1 ? [0, 0] : X().tegak(r, G.vw, VH, 50); XT = ex[0]; TG = VH + ex[0] + ex[1]; if (G.cv.width !== G.vw * best.cols || G.cv.height !== TG * best.rows) { G.cv.width = G.vw * best.cols; G.cv.height = TG * best.rows; G.skyGr = null;"],
  [/⤒/g, '⬆'],
  ['<button data-t="l">◀</button><button data-t="r">▶</button>', '<div class="pk-joy"><i></i></div>'],
  ["kb: ['→'], touch: ['▶']", "kb: ['→'], touch: ['🕹️ ▶']"],
  ["for (const k of 'lrjd') s[k] = s[k] || !!TOUCH[k];", "{ if (!s.l && !s.r) s.ax = TOUCH.ax; for (const k of 'lrjd') s[k] = s[k] || !!TOUCH[k]; }"],
  ['if (Math.abs(p.gs) < TOP) p.gs =', 'const had = TOP * (inp.ax || 1); if (had < TOP && Math.abs(p.gs) > had) p.gs -= dir * Math.min(FRC, Math.abs(p.gs) - had); else if (Math.abs(p.gs) < had) p.gs ='],
  ['dir * Math.min(Math.abs(p.gs) + ACC, TOP)', 'dir * Math.min(Math.abs(p.gs) + ACC, had)'],
], 'landscape.js': [
  // telefon dipegang tegak: permainan diputar, tetapi tinggi skrin masih > 600px. Susunan padat mesti dipakai juga, dan 'vh' dikira daripada sisi pendek.
  ['@media (max-height:600px){', '@media (max-height:600px),(orientation:portrait) and (max-width:600px){'],
  [/([\d.]+)vh(?=[,) ;}])/g, (m, n) => (n === '100' ? m : `${n}vmin`)],
  ['.wp-world{padding:6px 56px 6px;', '.wp-world{padding:6px 56px 15px;'], // tulisan di bawah peta tidak lagi menindih rumput
  // tablet tegak (html.mm-tegak): permainan dan peta memenuhi skrin, tanpa memutar skrin
  ["const want = gameOpen() && isTouch() && window.innerWidth > window.innerHeight;", "const main = gameOpen() && isTouch(), want = main && window.innerWidth > window.innerHeight, tegak = main && !want;\n    if (de.classList.contains('mm-tegak') !== tegak) { de.classList.toggle('mm-tegak', tegak); refit(); }"],
  ["    document.head.appendChild(s);", "    s.textContent += `\n${TEGAK}`;\n    document.head.appendChild(s);"],
  ["  function css() {", () => "  const TEGAK = `" + TEGAK + "`;\n  function css() {"],
] };
for (const [f, l] of Object.entries(ubah)) {
  let s = fs.readFileSync(path.join(SRC, f), 'utf8');
  for (const [a, b] of l) { const n = typeof a === 'string' ? s.split(a).length - 1 : (s.match(a) || []).length; if (!n || (typeof a === 'string' && n !== 1)) throw new Error(`${f}: jumpa ${n} kali: ${a}`); s = s.replace(a, typeof b === 'string' ? () => b : b); }
  if (/soalan matematik|maths question/i.test(s.replace(/^\/\*[\s\S]*?\*\//, ''))) console.log(f, 'masih menyebut matematik');
  fs.writeFileSync(path.join(OUT, f), s); console.log(f, Math.round(s.length / 1024) + ' KB');
}
