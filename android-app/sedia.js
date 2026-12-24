/* Sediakan fail web untuk app. Dipanggil oleh `npm run sedia`:
   node sedia.js       salin halaman luar talian ke www/ (kemudian `cap sync` menyalinnya ke app awam)
   node sedia.js uji   tulis tetapan dan halaman luar talian app ujian, yang membuka laman ujian */
const fs = require('fs'), path = require('path');
const AWAM = 'https://00neko00.github.io/belajarmagik/', UJI = 'https://00neko00.github.io/belajarmagik/uji/'; // alamat laman ujian: tukar di sini sahaja
const read = (f) => fs.readFileSync(path.join(__dirname, f), 'utf8'), write = (f, s) => { f = path.join(__dirname, f); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, s); };
if (process.argv[2] === 'uji') {
  const swap = (s) => { if (!s.includes(AWAM)) throw new Error('alamat laman awam tidak dijumpai'); return s.replaceAll(AWAM, UJI); }, to = 'android/app/src/uji/assets/', offline = swap(read('offline.html'));
  write(to + 'capacitor.config.json', swap(read('capacitor.config.json')).replace('"BelajarMagik"', '"BelajarMagik Uji"'));
  for (const f of ['offline.html', 'index.html']) write(to + 'public/' + f, offline);
} else for (const f of ['offline.html', 'index.html']) write('www/' + f, read('offline.html'));
