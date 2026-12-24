/* TAHUKAH ANDA? Satu fakta pada satu masa di paling bawah laman utama (js/app.js) dan halaman depan setiap subjek (js/bridge.js).
   BM_TAHU(el, { root, app, menengah }): app = id subjek, atau kosong untuk semua topik.
   Setiap hari bermula dengan fakta yang lain (dikira daripada tarikh, sama untuk semua murid), dan murid boleh terus melihat fakta lain atau membuka senarai penuh.
   Isi: js/tahukah/<kumpulan>.json, dijana oleh tools/tahukah.js, dan dimuatkan mengikut kumpulan hanya apabila bahagian ini hampir kelihatan. */
(function () {
  const TOPIK = { angkasa: ['Angkasa', 'Space', '🪐'], haiwan: ['Haiwan', 'Animals', '🐾'], alam: ['Alam sekitar', 'Nature', '🌿'], badan: ['Badan manusia', 'Human body', '🫀'], fizik: ['Cahaya, bunyi dan tenaga', 'Light, sound and energy', '⚡'], kimia: ['Bahan dan unsur', 'Materials and elements', '🧪'], mate: ['Matematik', 'Mathematics', '🔢'], bm: ['Bahasa Melayu', 'Malay language', '📖'], en: ['Bahasa Inggeris', 'English language', '🔤'], sejarah: ['Sejarah', 'History', '🏛️'], geo: ['Geografi', 'Geography', '🌏'], reka: ['Reka cipta', 'Inventions', '🛠️'], muzik: ['Muzik', 'Music', '🎵'], akaun: ['Wang dan perniagaan', 'Money and business', '💰'], dunia: ['Bahasa dunia', 'World languages', '💬'], sukan: ['Sukan dan permainan', 'Sports and games', '🏸'] };
  const SAINS = ['angkasa', 'haiwan', 'alam', 'badan', 'fizik', 'kimia'], BAHASA = ['dunia'];
  const IKUT = { mm: ['mate'], m2: ['mate'], am: ['mate'], bm: ['bm'], b2: ['bm'], en: ['en'], e2: ['en'], sn: SAINS, n2: SAINS, sj: ['sejarah'], s2: ['sejarah'], g2: ['geo', 'alam'], rb: ['reka'], r2: ['reka'], mz: ['muzik'], z2: ['muzik'], fz: ['fizik', 'angkasa'], km: ['kimia'], bi: ['haiwan', 'badan', 'alam'], ak: ['akaun'], ta: BAHASA, zh: BAHASA, ar: BAHASA, de: BAHASA, ja: BAHASA };
  const SEHARI = 10, SEKALI = 12;
  const CSS = `#tahukah{box-sizing:border-box;padding:28px max(16px,calc(50% - var(--thw,1120px)/2));font:500 16px/1.5 Lexend,Nunito,Outfit,system-ui,sans-serif;letter-spacing:0;text-align:left;direction:ltr}#tahukah[hidden]{display:none}#tahukah *{box-sizing:border-box}
#tahukah.app{--thw:var(--bmw,1024px);padding-bottom:110px}#bmquick.bawah:has(+#tahukah:not([hidden])){padding-bottom:0}
#tahukah .thk{background:light-dark(#fff6d1,#2c2654);color:light-dark(#1e1b4b,#f3f1ff);border:2px solid light-dark(#ffd84d,#5b4fa3);border-radius:24px;padding:20px 24px 18px}
#tahukah .tht{display:flex;align-items:center;gap:12px}#tahukah .tht>i{font:normal 34px/1 system-ui,sans-serif;flex:none}#tahukah .tht .snowy{width:62px;flex:none;margin:-6px 0}
#tahukah h2{font:800 22px/1.2 Lexend,Nunito,Outfit,system-ui,sans-serif;margin:0;color:inherit;border:0;padding:0;background:none;text-align:left}#tahukah .thj{font-size:14px;margin:2px 0 0;color:light-dark(#57547d,#c9c4ea)}
#tahukah .thf{font-size:20px;line-height:1.45;font-weight:600;margin:14px 0 6px;min-height:2.9em;max-width:62ch;color:inherit;text-wrap:pretty}
#tahukah .ths{font-size:14px;min-height:24px;margin:0;color:light-dark(#57547d,#c9c4ea)}#tahukah .ths a{color:light-dark(#4128b5,#c3b7ff);text-decoration:underline;display:inline-block;padding:4px 0;overflow-wrap:anywhere}
#tahukah .thb{display:flex;flex-wrap:wrap;gap:10px;margin-top:12px}#tahukah button,#tahukah select{font:700 16px/1.2 Lexend,Nunito,Outfit,system-ui,sans-serif;min-height:48px;padding:8px 20px;margin:0;width:auto;border-radius:16px;border:2px solid light-dark(#1e1b4b,#c9c4ea);background:none;color:inherit;cursor:pointer;box-shadow:none;letter-spacing:0;text-transform:none}
#tahukah .thb .th1{background:#6246ea;border-color:#6246ea;color:#fff}#tahukah button:disabled{opacity:.6;cursor:default}#tahukah :focus-visible{outline:3px solid #ffb300;outline-offset:2px}
#tahukah .thl{margin-top:18px;border-top:2px solid light-dark(#ffe58a,#453c80);padding-top:16px}#tahukah .thl[hidden]{display:none}#tahukah .thl label{display:flex;flex-wrap:wrap;gap:8px 12px;align-items:center;font-weight:700;font-size:16px;color:inherit;margin:0}#tahukah select option{color:#1e1b4b;background:#fff}
#tahukah ul{list-style:none;margin:12px 0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,320px),1fr));gap:0 28px}#tahukah li{margin:0;padding:12px 0;border-top:1px solid light-dark(#f2dc8c,#453c80);background:none;list-style:none;color:inherit}#tahukah li p{margin:0;color:inherit;font-size:16px}
@media(max-width:560px){#tahukah{padding-inline:12px}#tahukah .thk{padding:18px 16px 16px}#tahukah .thf{font-size:18px;min-height:7.25em}#tahukah .thb{padding-right:112px}#tahukah.app .thb{padding-right:0}}
@media print{#tahukah{display:none!important}}`;
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt() + ';'), L = (m, e) => ((document.documentElement.lang || 'ms').startsWith('en') ? e : m);
  const fail = {}; let akar = ''; const muat = (k) => (fail[k] = fail[k] || fetch(`${akar}js/tahukah/${k}.json`).then((r) => { if (!r.ok) throw new Error(k); return r.json(); }).catch((e) => { delete fail[k]; throw e; }));
  /* Susunan tetap yang bercampur topik: rawak dengan benih yang sama untuk semua, supaya fakta hari ini sama bagi setiap murid. */
  const kocok = (a) => { let s = 20261224; const r = () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const hari = () => { const d = new Date(); return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); };
  const SIMPAN = 'bmk.tahukah';
  function sumber(d, x) { const [nama, url] = d.s[x[3]], [m, e] = nama.split(';').map((t) => t.trim()), n = esc(L(m, e || m)); return url ? `${L('Sumber', 'Source')}: <a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${n}</a>` : n; }

  window.BM_TAHU = function (el, o) {
    akar = o.root || ''; if (!document.getElementById('tahukahcss')) { const s = document.createElement('style'); s.id = 'tahukahcss'; s.textContent = CSS; document.head.append(s); }
    const topik = IKUT[o.app] || Object.keys(TOPIK), sesuai = (t) => t === 's' || t === (o.menengah ? 'm' : 'r'), kunci = `${o.app || ''}${o.menengah ? 'm' : 'r'}`;
    let n = 0, pool = null, kini = null, buka = false, had = SEKALI, pilihan = topik[0], minta = 0;
    try { const [d, k, i] = (sessionStorage.getItem(SIMPAN) || '').split('|'); if (+d === hari() && k === kunci) n = +i || 0; } catch (e) { /* */ }
    el.classList.toggle('app', !!o.app); el.setAttribute('role', 'region'); el.setAttribute('aria-labelledby', 'thh');
    el.innerHTML = `<div class="thk"><div class="tht">${o.app && window.SNOWY ? SNOWY.kepala('hai') : '<i aria-hidden="true">💡</i>'}<div><h2 id="thh"></h2><p class="thj"></p></div></div><p class="thf" aria-live="polite"></p><p class="ths"></p><div class="thb"><button type="button" class="th1"></button><button type="button" class="th2" aria-expanded="false" aria-controls="thl"></button></div><div class="thl" id="thl" hidden></div></div>`;
    const $ = (q) => el.querySelector(q), jenis = (k) => `${TOPIK[k][2]} ${L(TOPIK[k][0], TOPIK[k][1])}`;
    function tulis() {
      $('h2').textContent = L('Tahukah Anda?', 'Did You Know?'); $('.th1').textContent = L('Fakta lain', 'Another fact'); $('.th2').textContent = buka ? L('Tutup senarai', 'Close list') : L('Semua fakta', 'All facts');
      if (!kini) { $('.thj').textContent = L('Fakta baharu setiap hari', 'New facts every day'); return; }
      const { k, d, x } = kini; $('.thj').textContent = `${jenis(k)}${n < Math.min(SEHARI, pool.length) ? ' · ' + L('Fakta hari ini', 'Today’s fact') : ''}`; $('.thf').textContent = L(x[1], x[2]); $('.ths').innerHTML = sumber(d, x);
      if (buka) senarai();
    }
    const gagal = () => { kini = null; tulis(); $('.ths').textContent = ''; $('.thf').textContent = L('Fakta belum dapat dimuatkan. Sambung ke internet dan cuba lagi.', 'The facts could not be loaded yet. Connect to the internet and try again.'); };
    async function tunjuk() {
      const m = ++minta; try {
        const kira = await muat('kira'); pool = pool || kocok(topik.flatMap((k) => [...(kira[k] || '')].map((t, i) => [k, i, t]).filter((x) => sesuai(x[2])))); if (!pool.length) { el.hidden = true; return; }
        const [k, i] = pool[(hari() * SEHARI + n) % pool.length], d = await muat(k); if (m !== minta) return; kini = { k, d, x: d.f[i] }; tulis();
        const [k2] = pool[(hari() * SEHARI + n + 1) % pool.length]; if (k2 !== k) muat(k2).catch(() => {});
      } catch (e) { if (m === minta) gagal(); }
    }
    async function senarai() {
      const b = $('.thl'), k = pilihan; try { const kira = await muat('kira'), d = await muat(k); if (!buka || k !== pilihan) return; const l = d.f.filter((x) => sesuai(x[0])), fokus = document.activeElement && b.contains(document.activeElement) ? document.activeElement.tagName : '';
        b.innerHTML = `<label>${L('Topik', 'Topic')} <select>${topik.map((t) => [t, [...(kira[t] || '')].filter(sesuai).length]).filter((t) => t[1]).map(([t, c]) => `<option value="${t}" ${t === k ? 'selected' : ''}>${esc(jenis(t))} (${c})</option>`).join('')}</select></label><ul>${l.slice(0, had).map((x) => `<li><p>${esc(L(x[1], x[2]))}</p><p class="ths">${sumber(d, x)}</p></li>`).join('')}</ul>${l.length > had ? `<button type="button">${L('Tunjuk lagi', 'Show more')}</button>` : ''}`;
        const s = b.querySelector('select'), t = b.querySelector('button'); s.onchange = () => { pilihan = s.value; had = SEKALI; senarai(); }; if (t) t.onclick = () => { const mula = had; had += SEKALI; senarai().then(() => { const a = b.querySelectorAll('li')[mula]; if (a) { a.tabIndex = -1; a.focus({ preventScroll: true }); } }); }; if (fokus === 'SELECT') s.focus({ preventScroll: true });
      } catch (e) { b.textContent = L('Senarai belum dapat dimuatkan. Sambung ke internet dan cuba lagi.', 'The list could not be loaded yet. Connect to the internet and try again.'); }
    }
    $('.th1').onclick = () => { if (kini) n++; try { sessionStorage.setItem(SIMPAN, `${hari()}|${kunci}|${n}`); } catch (e) { /* */ } tunjuk(); };
    $('.th2').onclick = () => { buka = !buka; if (buka && kini) pilihan = kini.k; $('.th2').setAttribute('aria-expanded', buka); $('.thl').hidden = !buka; had = SEKALI; tulis(); if (buka) senarai(); };
    tulis(); const io = new IntersectionObserver((e) => { if (e.some((x) => x.isIntersecting)) { io.disconnect(); tunjuk(); } }, { rootMargin: '500px' }); io.observe(el);
    return { tulis };
  };

  /* Laman utama: js/app.js melukis <div id="tahukah">, dan bahagian ini mengisinya setiap kali halaman dilukis. */
  const app = document.getElementById('app'); if (!app || !document.getElementById('bmbar') || !window.BM) return;
  const isi = () => { const el = document.getElementById('tahukah'); if (!el || el.firstChild) return; const k = BM.sesi() && BM.kid(); BM_TAHU(el, { root: '', menengah: k ? BM.year(k) > 6 : el.dataset.m === '1' }); };
  new MutationObserver(isi).observe(app, { childList: true }); isi();
})();
