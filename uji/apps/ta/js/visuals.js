/* Gambar kecil: emoji, petak warna, nombor atau lukisan buah tempatan yang tiada emoji. */
(function () {
  const svg = (inner) => `<svg viewBox="0 0 64 64" aria-hidden="true">${inner}</svg>`;
  const ring = (n, r, fn) => Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2; return fn(32 + Math.cos(a) * r, 34 + Math.sin(a) * r, a); }).join('');
  const spikes = (n, r, len, w, col) => ring(n, r, (x, y, a) => `<path d="M${(x - Math.sin(a) * w).toFixed(1)} ${(y + Math.cos(a) * w).toFixed(1)} L${(x + Math.cos(a) * len).toFixed(1)} ${(y + Math.sin(a) * len).toFixed(1)} L${(x + Math.sin(a) * w).toFixed(1)} ${(y - Math.cos(a) * w).toFixed(1)}z" fill="${col}"/>`);
  const ART = {
    durian: svg(`<path d="M30 14 28 3h8l-2 11z" fill="#7a5230"/>${spikes(20, 21, 7, 3.6, '#7d9b2a')}<circle cx="32" cy="34" r="22" fill="#9dbb3a"/>${spikes(12, 11, 6, 3, '#7d9b2a')}${spikes(6, 3, 5, 2.6, '#7d9b2a')}`),
    rambutan: svg(`${ring(26, 18, (x, y, a) => `<path d="M${x.toFixed(1)} ${y.toFixed(1)}q${(Math.cos(a) * 7).toFixed(1)} ${(Math.sin(a) * 7).toFixed(1)} ${(Math.cos(a + 0.5) * 11).toFixed(1)} ${(Math.sin(a + 0.5) * 11).toFixed(1)}" stroke="#7fae3c" stroke-width="2.4" fill="none" stroke-linecap="round"/>`)}<circle cx="32" cy="34" r="19" fill="#d92f3a"/><path d="M32 16V6" stroke="#6b4a2b" stroke-width="4"/><circle cx="25" cy="27" r="4" fill="#fff" opacity=".35"/>`),
    betik: svg('<path d="M32 4c9 8 18 20 18 34a18 22 0 0 1-36 0C14 24 23 12 32 4z" fill="#e8a020"/><path d="M32 12c6 7 13 16 13 27a13 17 0 0 1-26 0c0-11 7-20 13-27z" fill="#ff7a3c"/><path d="M32 24c4 5 7 10 7 17a7 9 0 0 1-14 0c0-7 3-12 7-17z" fill="#ffd9a8"/><g fill="#2b2b2b"><circle cx="30" cy="34" r="2"/><circle cx="34" cy="38" r="2"/><circle cx="29" cy="41" r="2"/><circle cx="34" cy="45" r="2"/></g>'),
    jambu: svg('<path d="M32 12c14 0 24 10 24 23S46 58 32 58 8 48 8 35s10-23 24-23z" fill="#8fc044"/><circle cx="32" cy="36" r="17" fill="#ffd9dc"/><circle cx="32" cy="36" r="11" fill="#ff9aa8"/><g fill="#c98a4a"><circle cx="28" cy="33" r="1.6"/><circle cx="35" cy="32" r="1.6"/><circle cx="32" cy="38" r="1.6"/><circle cx="37" cy="39" r="1.6"/><circle cx="27" cy="40" r="1.6"/></g><path d="M30 13q0-7 8-9-1 7-5 9z" fill="#4d8a2a"/>'),
  };
  window.PIC = (p) => {
    if (!p) return '';
    if (p[0] === '#') return `<span class="pic"><i class="sw" style="background:${p}"></i></span>`;
    if (p.startsWith('svg:')) return `<span class="pic">${ART[p.slice(4)]}</span>`;
    if (/^\d+$/.test(p)) return `<span class="pic"><span class="num">${p}</span></span>`;
    return `<span class="pic">${p}</span>`;
  };
  // Kolam: corak titik dan gelung, seni lantai Tamil
  const loops = [];
  for (let y = 0; y < 5; y++) for (let x = 0; x < 5; x++) {
    if (Math.abs(x - 2) + Math.abs(y - 2) > 2) continue;
    const cx = 40 + x * 30, cy = 40 + y * 30;
    loops.push(`<circle cx="${cx}" cy="${cy}" r="3.4" fill="#fff"/><rect x="${cx - 14}" y="${cy - 14}" width="28" height="28" rx="11" transform="rotate(45 ${cx} ${cy})" fill="none" stroke="#fff" stroke-width="2.6"/>`);
  }
  window.KOLAM = `<svg class="kolam" viewBox="0 0 200 200" aria-hidden="true">${loops.join('')}</svg>`;
})();
