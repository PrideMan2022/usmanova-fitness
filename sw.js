const CACHE_NAME = 'usmanova-v1';
const ASSETS = ['/', '/index.html'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys =>
    Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
  ));
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(r => r || fetch(e.request))
  );
});

self.addEventListener('push', e => {
  const data = e.data ? e.data.json() : {};
  const title = data.title || 'Фитнес с Катей Усмановой';
  const options = {
    body: data.body || 'Новые тренировки и материалы уже доступны!',
    icon: 'https://fs.getcourse.ru/fileservice/file/download/a/934144/sc/b9c77eb09cdae6dee48606d88134a74c.png',
    badge: 'https://fs.getcourse.ru/fileservice/file/download/a/934144/sc/b9c77eb09cdae6dee48606d88134a74c.png',
    vibrate: [200, 100, 200],
    data: { url: data.url || '/' }
  };
  e.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(clients.openWindow(e.notification.data.url || '/'));
});
