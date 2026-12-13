const CACHE = 'mishrah-v1';
const SHELL = [
  './', 'index.html', 'css/styles.css', 'js/data.js', 'js/icons.js', 'js/store.js',
  'js/views.js', 'js/quiz.js', 'js/app.js', 'manifest.webmanifest',
  'assets/fonts/fonts.css',
  'assets/fonts/Alexandria-700-arabic.woff2', 'assets/fonts/Alexandria-900-arabic.woff2',
  'assets/fonts/IBMPlexSansArabic-400-arabic.woff2', 'assets/fonts/IBMPlexSansArabic-500-arabic.woff2',
  'assets/fonts/IBMPlexSansArabic-600-arabic.woff2', 'assets/fonts/IBMPlexSansArabic-700-arabic.woff2',
  'icons/icon-192.png', 'icons/icon-512.png', 'assets/media/lecture-v1.jpg'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys =>
    Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
  ).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;

  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req).catch(() => caches.match('index.html'))
    );
    return;
  }

  const isMedia = /\.(m4a|mp4|jpg|png|woff2)$/.test(url.pathname);
  if (isMedia) {
    e.respondWith(
      caches.match(req).then(hit => hit || fetch(req).then(res => {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(req, copy));
        return res;
      }))
    );
    return;
  }

  e.respondWith(
    caches.match(req).then(hit => {
      const net = fetch(req).then(res => {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(req, copy));
        return res;
      }).catch(() => hit);
      return hit || net;
    })
  );
});
