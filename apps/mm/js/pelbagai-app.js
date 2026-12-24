/* Video pendek untuk Matematik sekolah rendah. Tiada perubahan pada js/app.js: kad video disisipkan apabila halaman topik dilukis.
   Muat selepas js/app.js: rajah.js, pelbagai.js, lukis-mate.js, lukis-rendah.js, isi-snowy.js, isi-baharu.js, fail ini. */
(function () {
  const C = window.CURRICULUM, unit = (id) => { const [t, k] = id.split('-'); return C[t] && C[t].units.find((u) => u.id === k); };
  const lat = (id) => `#/latihan/${id.replace('-', '/')}`;
  PELBAGAI.pasang({
    lg: () => window.LANG(), tajuk: (id) => unit(id).title, warna: (id) => unit(id).color, latihan: lat, fig: (n) => LUKIS(n),
    // pecahan 3/4 dibaca "3 per 4", unit dibaca penuh
    sebut: (h) => String(h).replace(/<span class="fr"><span>(\d+)<\/span><span>(\d+)<\/span><\/span>/g, ' $1/$2 ').replace(/(\d+)\/(\d+)/g, L('$1 per $2', '$1 over $2')).replace(/(\d) (?=\d{3}(?!\d))/g, '$1').replace(/\bRM\s?(\d+(?:\.\d+)?)/g, L('$1 ringgit', '$1 ringgit')).replace(/(\d)\s?cm³/g, L('$1 sentimeter padu', '$1 cubic centimetres')).replace(/(\d)\s?cm\b/g, L('$1 sentimeter', '$1 centimetres')).replace(/(\d)\s?mℓ/g, L('$1 mililiter', '$1 millilitres')).replace(/(\d)\s?ℓ/g, L('$1 liter', '$1 litres')).replace(/(\d)\s?km\b/g, L('$1 kilometer', '$1 kilometres')).replace(/(\d)\s?kg\b/g, L('$1 kilogram', '$1 kilograms')).replace(/(\d)\s?g\b/g, L('$1 gram', '$1 grams')).replace(/(\d)\s?m\b/g, L('$1 meter', '$1 metres')).replace(/(^|[^\d.\/])1 (metre|centimetre|kilometre|gram|kilogram|litre|millilitre)s\b/g, '$11 $2').replace(/°/g, L(' darjah', ' degrees')).replace(/%/g, L(' peratus', ' percent')).replace(/(\d) : (\d)/g, L('$1 nisbah $2', '$1 to $2')),
    soal: (id) => {
      for (let n = 0; n < 60; n++) {
        const [t] = id.split('-'); let x; try { x = MM.genOne(+t, unit(id), 'all'); } catch (e) { continue; }
        const q = MM.math(x.q), c = (x.choices || []).map((y) => MM.math(String(y))), semua = q + c.join('');
        if (c.length < 2 || c.length > 4 || x.fig || x.svg || x.visual || /<(svg|img|table|button|audio)/.test(semua) || q.replace(/<[^>]+>/g, '').length > 120) continue;
        return { q, choices: c, answer: MM.math(String(x.answer)), why: MM.math(String((x.steps || []).slice(-1)[0] || '')) };
      }
      const f = window.SOALAN_VIDEO && SOALAN_VIDEO[window.LANG()][id]; return f || null; // semua soalan topik ini memerlukan rajah
    },
  });
  const pasang = () => {
    const m = /^#\/unit\/(\d)\/(\w+)/.exec(location.hash), n = document.getElementById('notesTop'); if (!m || !n || document.querySelector('.nv')) return;
    const id = `${m[1]}-${m[2]}`, h = PELBAGAI.isi[id] && unit(id) ? PELBAGAI.video(id) : ''; if (!h) return;
    n.insertAdjacentHTML('beforebegin', h); const b = document.querySelector('.nv [data-nx="lompat"]'); if (b) b.remove(); // topik ini tiada kad nota rawak
  };
  const app = document.getElementById('app') || document.body; new MutationObserver(pasang).observe(app, { childList: true, subtree: true }); pasang();
})();
