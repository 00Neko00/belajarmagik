/* MOMO: "Belajar dengan Snowy 🐱", rupa dan cara sama seperti MateMagik (viewKids dalam rendah/js/app.js).
   window.KIDS(tahun, idTopik) -> [{ say, pic?, try? }]   (say dan pic ialah HTML; try = { q, c: [pilihan], a: indeks betul })
   Dalam app.js: MOMO.pasang({ murid, simpan, betul, raikan }) sekali, dan ${MOMO.view(t, id)} dalam halaman topik. Suara: js/suara.js. */
(function () {
  const UI = document.currentScript.dataset.ui, L = (a, b) => ((UI === 'auto' ? window.LANG && window.LANG() === 'en' : UI === 'en') ? b : a), H = 'ABCD', $ = (s) => document.querySelector(s);
  let K = null, ctx = {};
  const slaid = () => window.KIDS(K.t, K.id), kunci = () => `${K.t}-${K.id}`, polos = (h) => h.replace(/<small[\s\S]*?<\/small>/g, '');
  function view(t, id) {
    const sl = window.KIDS ? window.KIDS(t, id) : []; if (!sl.length) return '';
    if (!K || +K.t !== +t || K.id !== id || !document.getElementById('kidTop')) K = { t, id, i: 0, pick: null };
    const i = Math.min(K.i, sl.length - 1), x = sl[i], tr = x.try, cap = tr ? tr.q + tr.c.join() : ''; if (K.cap !== undefined && K.cap !== cap) K.pick = null; K.cap = cap; // soalan bertukar: jawapan lama tidak dikira
    const akhir = i === sl.length - 1, m = ctx.murid && ctx.murid(), sudah = m && (m.lessons || {})[kunci()];
    return `<section class="kid-lesson" id="kidTop">
      <div class="kl-top"><span class="kl-badge">${SNOWY.kepala('hai')} ${L('Belajar dengan Snowy', 'Learn with Snowy')}${sudah ? ' · ✅' : ''}</span>
        <div class="kl-dots">${sl.map((_, k) => `<button type="button" data-momo="pergi" data-i="${k}" class="${k === i ? 'on' : k < i ? 'past' : ''}" aria-label="${L('Kad', 'Card')} ${k + 1}" ${k === i ? 'aria-current="step"' : ''}></button>`).join('')}</div></div>
      <div class="kl-body" aria-live="polite">
        <div class="kl-say"><span class="kl-momo" aria-hidden="true">${SNOWY.badan(tr ? 'fikir' : ['hai', 'gembira', 'kenyit', 'galak'][i % 4])}</span><div class="kl-bubble"><span class="kl-teks">${x.say}</span> <button type="button" class="kl-sound" data-momo="dengar" aria-label="${L('Dengar Snowy', 'Listen to Snowy')}"><span class="su-i" aria-hidden="true">🔊</span></button></div></div>
        ${x.pic ? `<div class="kl-pic">${x.pic}</div>` : ''}
        ${tr ? `<div class="kl-try"><div class="kl-q">${tr.q}</div><div class="kl-ch">${tr.c.map((c, k) => `<button type="button" class="choice ${K.pick === null ? '' : k === tr.a && K.pick === tr.a ? 'right' : k === K.pick ? 'wrong' : ''}" data-momo="pilih" data-i="${k}" ${K.pick === tr.a ? 'disabled' : ''}><span class="lbl">${H[k]}</span><span>${c}</span></button>`).join('')}</div>
          ${K.pick === null ? '' : K.pick === tr.a ? `<div class="feedback ok">🎉 ${L('Hebat! Betul! Snowy bangga dengan kamu!', "Great! That's right! Snowy is proud of you!")}${tr.w ? `<p>${tr.w}</p>` : ''}</div>${window.ANEKA && ANEKA.uji(kunci()) && !x.lain ? `<button type="button" class="an-lain an-kecil kl-lagi" data-momo="lagi"><span aria-hidden="true">🎲</span> ${L('Soalan lain', 'Another question')}</button>` : ''}` : `<div class="feedback bad">💪 ${L('Hampir! Cuba lagi.', 'Almost! Try again.')}</div>`}</div>` : ''}
        ${x.lain ? `<div class="kl-more"><button type="button" class="an-lain an-kecil" data-momo="${x.lain === 'kad' ? 'kad' : 'lagi'}"><span aria-hidden="true">🎲</span> ${x.lain === 'kad' ? L('Contoh lain', 'Another example') : L('Soalan lain', 'Another question')}</button></div>` : ''}
      </div>
      <div class="kl-nav"><button type="button" class="btn" data-momo="balik" ${i === 0 ? 'disabled' : ''}>← ${L('Kembali', 'Back')}</button><span class="fine">${i + 1} / ${sl.length}</span>
        ${akhir ? `<a class="btn primary" href="#/latihan/${t}/${id}">${L('Jom berlatih!', "Let's practise!")} ✏️</a>` : `<button type="button" class="btn primary" data-momo="terus">${L('Seterusnya', 'Next')} →</button>`}</div>
    </section>`;
  }
  const lukis = (fokus) => { const s = $('#kidTop'); if (!s) return; const b = document.createElement('div'); b.innerHTML = view(K.t, K.id); s.replaceWith(b.firstElementChild); const f = fokus && $(`#kidTop [data-momo="${fokus}"]:not([disabled])`); if (f) f.focus({ preventScroll: true }); };
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-momo]'); if (!b || !K) return; const a = b.dataset.momo, x = slaid()[K.i], S = window.SUARA, fx = window.SFX;
    if (a === 'kata') return S.baca(S.kemas(b.dataset.s || b.textContent), { btn: null });
    if (a === 'dengar') {
      if (b.classList.contains('su-main')) return S.berhenti(); const teks = $('#kidTop .kl-teks'), q = $('#kidTop .kl-q'), g = $('#kidTop .kl-pic'), it = S.petik(teks);
      if (g) g.querySelectorAll('.k-w, .k-pair, .k-big').forEach((x) => { const t = S.kemas(x.dataset.s || (x.matches('.k-pair') ? [...x.children].filter((c) => !c.hasAttribute('aria-hidden')).map((c) => c.textContent).join(', ') : x.matches('.k-w') ? x.querySelector('b').textContent : x.textContent)); if (/[\p{L}\p{N}]/u.test(t)) it.push({ t, el: x }); });
      if (x.try) { it.push(...S.petik(q)); document.querySelectorAll('#kidTop .kl-ch .choice').forEach((c) => S.petik(c.lastElementChild).forEach((p) => it.push({ t: p.t, el: c }))); }
      return S.baca(it, { btn: b });
    }
    S.berhenti();
    if (a === 'lagi') { ANEKA.soalanMomo(kunci()); K.pick = null; return lukis('lagi'); }
    if (a === 'kad') { ANEKA.kadMomo(kunci()); return lukis('kad'); }
    if (a === 'pilih') {
      K.pick = +b.dataset.i; const ok = K.pick === x.try.a, m = ctx.murid && ctx.murid(); if (ctx.betul) ctx.betul(ok);
      if (ok && m) { m.lessons = m.lessons || {}; if (!m.lessons[kunci()]) { m.lessons[kunci()] = Date.now(); m.xp += 15; ctx.simpan(m); if (ctx.raikan) ctx.raikan(); } }
      return lukis(ok ? '' : 'pilih');
    }
    K.i = Math.max(0, Math.min(slaid().length - 1, a === 'pergi' ? +b.dataset.i : K.i + (a === 'terus' ? 1 : -1))); K.pick = null; if (fx && fx.flip) fx.flip(); lukis(a);
    const s = $('#kidTop'); if (s && s.getBoundingClientRect().top < 60) s.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  // pembantu gambar untuk fail pelajaran
  const kotak = (h, c = '') => `<div class="k-pic ${c}">${h}</div>`, besar = (h) => `<div class="k-big">${h}</div>`;
  const kata = (l) => kotak(l.map((x) => { const [p, w, s] = x.split('|'); return `<button type="button" class="k-w" data-momo="kata"${s ? ` data-s="${s}"` : ''}>${p ? `<i aria-hidden="true">${p}</i>` : ''}<b>${w}</b></button>`; }).join(''));
  const padan = (l) => kotak(l.map(([a, b]) => `<div class="k-pair"><b>${a}</b><span aria-hidden="true">➜</span><span>${b}</span></div>`).join(''), 'k-pairs');
  const beza = (salah, betul) => kotak(`<div class="k-pair bad"><span>❌</span><span>${salah}</span></div><div class="k-pair ok"><span>✅</span><span>${betul}</span></div>`, 'k-pairs');
  const hai = () => kotak('<div class="k-momo">' + SNOWY.badan('hai') + '</div>');
  window.MOMO = { view, semula: () => { if (K) { K.pick = null; lukis(); } }, // contoh baharu daripada js/aneka.js
     pasang: (c) => { ctx = c; }, kotak, besar, kata, padan, beza, hai, polos };
})();
