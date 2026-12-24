/* Rakaman narrator Blackgate (ElevenLabs), dimainkan oleh say() dalam main/live.js. Sambungannya ditambah oleh tools/talian.js.
   window.BM_NARATOR dalam config.js: { ms: 'Zain', en: 'Callum' }, satu nama bagi setiap bahasa yang ada rakaman. Tanpa tetapan ini, suara peranti digunakan.
   Fail: suara/blackgate/<ms|en>/bg-<rendah|menengah|kad>-<peristiwa>-<ms|en>.mp3. Mod Matang menggunakan set menengah.
   Nama pemain tidak disebut dalam rakaman kerana ia ada pada skrin. Jika satu klip gagal, suara peranti membaca ayat asal.

   BGS.main(klip, o)  true jika rakaman mengambil alih; false jika suara peranti perlu membaca
     o: matang, senyap, dengung(on), ganti() apabila klip gagal, lepas() selepas klip terakhir, sambung = tunggu klip semasa habis dahulu
   BGS.malam/undi/pagi/putusan/babak  nama klip bagi setiap keadaan permainan
   BGS.henti() */
(function () {
  const ROOT = document.currentScript.src.replace(/main\/blackgate-suara\.js.*$/, ''), ADA = window.BM_NARATOR || {};
  const HAD_MULA = 5000, HAD_KLIP = 30000, JEDA = 350;
  const DIAM = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA='; // iPhone hanya membenarkan bunyi selepas satu ketikan
  let radio = null, giliran = [], kini = null, o = {}, jam = 0;
  if (ADA.ms || ADA.en) { radio = new Audio(); addEventListener('click', () => { if (!kini) { radio.src = DIAM; Promise.resolve(radio.play()).catch(() => {}); } }, { capture: true, once: true }); }

  const url = (k, matang, l) => `${ROOT}suara/blackgate/${l}/bg-${k.startsWith('kad-') ? k : `${matang ? 'menengah' : 'rendah'}-${k}`}-${l}.mp3`;
  const padam = () => { clearTimeout(jam); if (radio) { radio.onplaying = radio.onended = radio.onerror = null; radio.pause(); } kini = null; giliran = []; if (o.dengung) o.dengung(false); };
  const henti = () => { if (kini || giliran.length) padam(); };
  function seterusnya() {
    clearTimeout(jam); const k = kini = giliran.shift() || null;
    if (!k) { const l = o.lepas; padam(); if (l) l(); return; }
    const gagal = () => { if (kini !== k) return; const g = o.ganti; padam(); if (g) g(); };
    const habis = () => { if (kini !== k) return; clearTimeout(jam); jam = setTimeout(seterusnya, giliran.length ? JEDA : 0); };
    radio.onplaying = () => { if (kini === k) { clearTimeout(jam); jam = setTimeout(habis, HAD_KLIP); } };
    radio.onended = habis; radio.onerror = gagal; jam = setTimeout(gagal, HAD_MULA);
    radio.src = k.url; Promise.resolve(radio.play()).catch(gagal);
  }
  function main(klip, p) {
    const l = window.LANG() === 'en' ? 'en' : 'ms', ids = (klip || []).filter(Boolean);
    if (!radio || !ADA[l] || !ids.length || p.senyap) { henti(); return false; }
    try { window.speechSynthesis && window.speechSynthesis.cancel(); } catch (e) { /* */ }
    const baru = ids.map((k) => ({ k, url: url(k, p.matang, l) }));
    if (p.sambung && kini) { giliran = giliran.filter((x) => !['bincang', 'seri'].includes(x.k)).concat(baru); o = { ...p, dengung: o.dengung || p.dengung }; return true; } // permainan tamat: habiskan berita pagi, langkau ajakan berbincang
    padam(); o = p; giliran = baru; if (o.dengung) o.dengung(true); seterusnya(); return true;
  }
  addEventListener('hashchange', henti); addEventListener('pagehide', henti);

  const malam = (r) => [r <= 4 ? `malam-${r}` : 'malam-lain'];
  const undi = (r, baki, semula) => [semula ? 'undi-semula' : baki >= 20 && r <= 3 ? 'undi-dua' : 'undi'];
  const pagi = (n) => { const x = ((n && n.outs) || []).length; return [x > 1 ? 'pagi-ramai' : x ? 'pagi-seorang' : n && n.saved ? 'pagi-selamat' : 'pagi-sunyi', 'bincang']; };
  const putusan = (v) => { const n = ((v && v.locked) || []).length; if (!v) return []; if (v.cancel) return ['terowong'];
    return [n > 1 ? 'kurung-dua' : n ? 'kurung-seorang' : v.tie ? '' : 'tiada', v.smoke && 'asap', (v.extra || []).length && 'ikatan', v.tie && 'seri'].filter(Boolean); };
  const MENANG = { c: 'menang-banduan', s: 'menang-pemburu', preacher: 'menang-rune', ferry: 'menang-perahu', tether: 'menang-jiwa', leech: 'menang-lintah' };
  /** Klip untuk telefon pemain, daripada keadaan permainan yang dilihat semua orang. */
  const babak = (g, baki) => ({ role: () => ['mula'], night: () => malam(g.round), day: () => pagi(g.news), vote: () => undi(g.round, baki, g.only), verdict: () => putusan(g.verdict), end: () => [MENANG[g.win]] }[g.state] || (() => []))();
  window.BGS = { main, henti, malam, undi, pagi, putusan, babak, MENANG, kini: () => (kini ? kini.k : '') };
})();
