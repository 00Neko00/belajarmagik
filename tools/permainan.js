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
  ["    window.addEventListener('blur', () => { ptr.clear(); Object.keys(sticky)", "    const habis = (e) => { if (!e.touches.length && ptr.size) { ptr.clear(); sync(); setTimeout(sync, 100); } }; window.addEventListener('touchend', habis, true); window.addEventListener('touchcancel', habis, true);\n    document.addEventListener('visibilitychange', () => { if (document.hidden) { ptr.clear(); sync(); } });\n    window.addEventListener('blur', () => { ptr.clear(); Object.keys(sticky)"],
  ['.pk-touch{display:flex;justify-content:space-between;', '.pk-game,.pk-game .pk-stage,.pk-game canvas{touch-action:none}.pk-touch{display:flex;justify-content:space-between;'],
  ['jawab satu soalan matematik untuk membuka', 'jawab satu soalan untuk membuka'], ['answer one maths question to unlock', 'answer one question to unlock'],
  ['Jawab soalan matematik untuk buka', 'Jawab soalan untuk buka'], [/Answer a maths question/g, 'Answer a question'],
  [/Belum boleh — admin perlu Publish peraturan Firestore terkini\./g, 'Main dalam talian belum dibuka. Cuba lagi nanti.'], [/Not yet — the admin must Publish the latest Firestore rules\./g, 'Online play is not open yet. Please try again later.'],
], 'kancil.js': [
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
