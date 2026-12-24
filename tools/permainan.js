/* Salin Geng Haiwan Piksel dan Kancil Kilat daripada MateMagik ke main/, dengan sedikit perubahan untuk BelajarMagik.
   Guna: node tools/permainan.js <folder matemagik>. Jangan ubah main/piksel.js, main/kancil.js atau main/landscape.js dengan tangan. */
const fs = require('fs'), path = require('path');
const SRC = path.join(process.argv[2] || '', 'rendah/js'), OUT = path.join(__dirname, '../main');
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
], 'landscape.js': [
  // telefon dipegang tegak: permainan diputar, tetapi tinggi skrin masih > 600px. Susunan padat mesti dipakai juga, dan 'vh' dikira daripada sisi pendek.
  ['@media (max-height:600px){', '@media (max-height:600px),(orientation:portrait) and (max-width:600px){'],
  [/([\d.]+)vh(?=[,) ;}])/g, (m, n) => (n === '100' ? m : `${n}vmin`)],
] };
for (const [f, l] of Object.entries(ubah)) {
  let s = fs.readFileSync(path.join(SRC, f), 'utf8');
  for (const [a, b] of l) { const n = typeof a === 'string' ? s.split(a).length - 1 : (s.match(a) || []).length; if (!n || (typeof a === 'string' && n !== 1)) throw new Error(`${f}: jumpa ${n} kali: ${a}`); s = s.replace(a, typeof b === 'string' ? () => b : b); }
  if (/soalan matematik|maths question/i.test(s.replace(/^\/\*[\s\S]*?\*\//, ''))) console.log(f, 'masih menyebut matematik');
  fs.writeFileSync(path.join(OUT, f), s); console.log(f, Math.round(s.length / 1024) + ' KB');
}
