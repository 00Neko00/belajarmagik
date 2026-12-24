/* Luar talian: rangkaian dahulu, kemudian salinan. Laman utama disimpan terus; setiap app disimpan apabila pertama kali dibuka. */
const V = 'belajarmagik-2';
const F = ['./', 'index.html', 'config.js', 'css/site.css', 'css/bingkai.css', 'manifest.json', 'icons/icon.svg', 'icons/main-piksel.webp', 'icons/main-kancil.webp', 'icons/main-kedai.webp', ...['battle', 'duel', 'blackgate'].map((x) => `icons/main-${x}.webp`), 'soalan/senarai.json', ...['index.html', 'main.css', 'main.js', 'piksel.js', 'kancil.js', 'landscape.js', 'talian.html', 'talian.css', 'langsung.css', 'langsung.js', 'live.js', 'blackgate.js', 'duel.js', 'rduel.js'].map((x) => `main/${x}`), ...['apps', 'topik', 'art', 'bm', 'bar', 'bridge', 'album', 'bunyi', 'gambar', 'permainan', 'privasi', 'pindah', 'tugasan', 'app'].map((x) => `js/${x}.js`), ...['app', 'auth', 'firestore'].map((x) => `lib/firebase-${x}-compat.js`)];
self.addEventListener('install', (e) => e.waitUntil(caches.open(V).then((c) => c.addAll(F)).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x.startsWith('belajarmagik-') && x !== V).map((x) => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || (u.origin !== location.origin && !/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))) return;
  e.respondWith(fetch(e.request, e.request.mode === 'navigate' ? undefined : { cache: 'no-cache' }).then((r) => { if (r.ok || r.type === 'opaque') { const c = r.clone(); caches.open(V).then((x) => x.put(e.request, c)).catch(() => {}); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: true }).then((r) => r || Response.error())));
});
