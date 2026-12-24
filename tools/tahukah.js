/* Bina js/tahukah/<kumpulan>.json daripada tools/tahukah/<kumpulan>.txt: node tools/tahukah.js   (jalankan sebelum tools/senarai.js)
   Sumber:  @Nama sumber|https://…   (berkuat kuasa untuk fakta di bawahnya; "@Kira sendiri; Work it out|" = tiada pautan)
   Fakta:   tahap|Bahasa Melayu|English      tahap: r = rendah, m = menengah, s = semua
   Setiap fakta mesti ditulis dengan ayat sendiri dan disemak dengan sumbernya sebelum dimasukkan. Fakta agama Islam menunggu semakan ustaz atau ustazah. */
const fs = require('fs'), path = require('path'), R = path.join(__dirname, '..'), IN = path.join(__dirname, 'tahukah'), OUT = path.join(R, 'js/tahukah');
const KUMPULAN = ['angkasa', 'haiwan', 'alam', 'badan', 'fizik', 'kimia', 'mate', 'bm', 'en', 'sejarah', 'geo', 'reka', 'muzik', 'akaun', 'dunia', 'sukan'];
fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT, { recursive: true });
const salah = [], nampak = new Map(), kira = {}; let jumlah = 0;
for (const k of KUMPULAN) {
  const s = [], f = []; let i = -1;
  fs.readFileSync(path.join(IN, k + '.txt'), 'utf8').split('\n').forEach((l, n) => {
    if (!l.trim() || l[0] === '#') return; const di = `${k}.txt:${n + 1}`;
    if (l[0] === '@') { const [nama, url] = l.slice(1).split('|'); if (url === undefined || (url && !/^https:\/\//.test(url))) salah.push(di + ' sumber'); i = s.findIndex((x) => x[0] === nama && x[1] === url); if (i < 0) i = s.push([nama, url]) - 1; return; }
    const b = l.split('|').map((x) => x.trim()); if (b.length !== 3 || !/^[rms]$/.test(b[0]) || i < 0) return salah.push(di + ' bentuk');
    if (b[1].length > 210 || b[2].length > 210 || b[1].length < 20) salah.push(`${di} panjang ${b[1].length}/${b[2].length}`);
    for (const t of [b[1], b[2]]) { const q = t.toLowerCase().replace(/[^\p{L}\p{N}]/gu, ''); if (nampak.has(q) && nampak.get(q) !== di) salah.push(`${di} sama dengan ${nampak.get(q)}`); nampak.set(q, di); }
    f.push([b[0], b[1], b[2], i]);
  });
  fs.writeFileSync(path.join(OUT, k + '.json'), JSON.stringify({ s, f })); kira[k] = f.map((x) => x[0]).join(''); jumlah += f.length;
}
if (salah.length) { console.error(salah.join('\n')); process.exit(1); }
fs.writeFileSync(path.join(OUT, 'kira.json'), JSON.stringify(kira)); console.log('fakta', jumlah, Object.entries(kira).map(([k, v]) => `${k} ${v.length}`).join(', '));
