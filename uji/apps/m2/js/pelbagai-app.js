/* Video pendek untuk Matematik Tingkatan 1 hingga 5. Tiada perubahan pada js/app.js: kad video disisipkan apabila halaman bab dilukis.
   Muat selepas js/app.js: rajah.js, pelbagai.js, lukis-mate.js, lukis-menengah.js, isi-m2.js, sambung-m2.js, soalan-m2.js, fail ini. */
(function () {
  const bab = (id) => { const [f, c] = id.split('-'); return MM.chapter(+f, c); };
  const KUASA = { '⁰': 0, '¹': 1, '²': 2, '³': 3, '⁴': 4, '⁵': 5, '⁶': 6, '⁷': 7, '⁸': 8, '⁹': 9, '⁻': '-' };
  const UNIT = [['km/(?:jam|j|h)', 'kilometer sejam', 'kilometres per hour'], ['m/s²', 'meter sesaat kuasa dua', 'metres per second squared'], ['m/s', 'meter sesaat', 'metres per second'], ['cm³', 'sentimeter padu', 'cubic centimetres'], ['cm²', 'sentimeter persegi', 'square centimetres'], ['m³', 'meter padu', 'cubic metres'], ['m²', 'meter persegi', 'square metres'], ['km', 'kilometer', 'kilometres'], ['cm', 'sentimeter', 'centimetres'], ['mm', 'milimeter', 'millimetres'], ['kg', 'kilogram', 'kilograms'], ['g', 'gram', 'grams'], ['m', 'meter', 'metres']];
  // simbol matematik dibaca sebagai perkataan
  const sebut = (h) => {
    let s = String(h).replace(/<span class="fr"><span>([^<]+)<\/span><span>([^<]+)<\/span><\/span>/g, (_, a, b) => / /.test(a.trim()) ? ` ${a}, ${L('semuanya per', 'all over')} ${b} ` : ` ${a}/${b} `).replace(/<sup>([^<]+)<\/sup>/g, L(' kuasa $1', ' to the power of $1')).replace(/(\d+)<sub>(\d+)<\/sub>/g, (_, a, b) => `${a.split('').join(' ')} ${L('asas', 'base')} ${b}`).replace(/<sub>([^<]+)<\/sub>/g, ' $1').replace(/&gt;/g, '>').replace(/&lt;/g, '<').replace(/(\d)[ \u00a0](?=\d{3}(?!\d))/g, '$1').replace(/\u2212/g, '-');
    for (const [u, a, b] of UNIT) s = s.replace(new RegExp(`(\\d)\\s?${u}(?![\\w²³/])`, 'g'), `$1 ${L(a, b)}`);
    if (window.LANG() === 'en') s = s.replace(/(^|[^\d.,])1 ((?:square |cubic )?(?:kilo|centi|milli)?(?:metre|gram))s/g, (_, a, b) => `${a}1 ${b}`); // 1 metre, bukan 1 metres
    s = s.replace(/\bkm\/(?:jam|j|h)\b/g, L('kilometer sejam', 'kilometres per hour')).replace(/\bm\/s\b/g, L('meter sesaat', 'metres per second')).replace(/∠/g, L('sudut ', 'angle '));
    return s.replace(/\bRM\s?(\d+(?:\.\d+)?)/g, '$1 ringgit').replace(/([01]+)₂/g, (_, d) => `${d.split('').join(' ')} ${L('asas dua', 'base two')}`)
      .replace(/[⁻⁰¹²³⁴-⁹]+/g, (x) => x === '²' ? L(' kuasa dua ', ' squared ') : x === '³' ? L(' kuasa tiga ', ' cubed ') : L(' kuasa ', ' to the power of ') + [...x].map((c) => KUASA[c]).join('') + ' ')
      .replace(/(\w+)\/(\w+)/g, L('$1 per $2', '$1 over $2')).replace(/√/g, L(' punca kuasa dua ', ' the square root of ')).replace(/∛/g, L(' punca kuasa tiga ', ' the cube root of ')).replace(/∝/g, L(' berubah dengan ', ' varies as ')).replace(/[₀-₉]/g, (c) => ' ' + (c.charCodeAt(0) - 8320)).replace(/π/g, L('pai', 'pi')).replace(/θ/g, L('teta', 'theta')).replace(/∩/g, L(' persilangan ', ' intersection ')).replace(/∪/g, L(' kesatuan ', ' union '))
      .replace(/≥|>=/g, L(' lebih besar daripada atau sama dengan ', ' is greater than or equal to ')).replace(/≤|<=/g, L(' lebih kecil daripada atau sama dengan ', ' is less than or equal to '))
      .replace(/ > /g, L(' lebih besar daripada ', ' is greater than ')).replace(/ < /g, L(' lebih kecil daripada ', ' is less than '))
      .replace(/(\d)\s?:\s?(\d)/g, L('$1 nisbah $2', '$1 to $2')).replace(/(^|[^\d.\/])1 (metre|centimetre|kilometre|gram|kilogram|litre|millilitre)s\b/g, '$11 $2').replace(/°/g, L(' darjah', ' degrees')).replace(/%/g, L(' peratus', ' percent'))
      .replace(/ \+ /g, L(' tambah ', ' plus ')).replace(/ - /g, L(' tolak ', ' minus ')).replace(/ × /g, L(' darab ', ' times ')).replace(/ ÷ /g, L(' bahagi ', ' divided by ')).replace(/ = /g, L(' sama dengan ', ' equals ')).replace(/(^|[^\w)])-(?=[\w(])/g, L('$1negatif ', '$1negative ')).replace(/ {2,}/g, ' ').replace(/ ([.,?)])/g, '$1').trim();
  };
  PELBAGAI.pasang({
    lg: () => window.LANG(), tajuk: (id) => bab(id).title, warna: (id) => bab(id).color, latihan: (id) => `#/latihan/${id.replace('-', '/')}`, fig: (n) => LUKIS(n), sebut,
    soal: (id) => {
      const c = bab(id), M = MMAPP.math;
      for (let n = 0; n < 40; n++) {
        let x; try { x = MMAPP.genOne(c, 'nokbat', false); } catch (e) { continue; }
        const q = M(x.q), k = (x.choices || []).map((y) => M(String(y))), semua = q + k.join('');
        if (k.length < 2 || k.length > 4 || x.fig || x.svg || /<(svg|img|table|button|audio|ul|ol|pre)|class="(?!fr")/.test(semua) || q.replace(/<[^>]+>/g, '').length > 120 || k.some((y) => y.replace(/<[^>]+>/g, '').length > 34)) continue;
        return { q, choices: k, answer: M(String(x.answer)), why: M(String((x.steps || []).slice(-1)[0] || '')) };
      }
      return (window.SOALAN_VIDEO && SOALAN_VIDEO[window.LANG()][id]) || null; // semua soalan bab ini memerlukan rajah atau jadual
    },
  });
  const pasang = () => {
    const m = /^#\/bab\/(\d)\/(\w+)/.exec(location.hash), n = document.getElementById('vis'); if (!m || !n || document.querySelector('.nv')) return;
    const id = `${m[1]}-${m[2]}`, h = PELBAGAI.isi[id] && bab(id) ? PELBAGAI.video(id) : ''; if (!h) return;
    n.insertAdjacentHTML('beforebegin', h); const b = document.querySelector('.nv [data-nx="lompat"]'); if (b) b.remove(); // bab ini tiada kad nota rawak
  };
  const app = document.getElementById('app') || document.body; new MutationObserver(pasang).observe(app, { childList: true, subtree: true }); pasang();
})();
