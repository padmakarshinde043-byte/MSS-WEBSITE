const CACHE_NAME = 'mss-pwa-cache-v6';
const STATIC_ASSETS = [
  './',
  './index.html',
  './mss-logo.svg',
  './mss-letterhead.svg',
  './images/rajmata-jijau.jpg',
  './images/chhatrapati-shivaji.jpg',
  './assets/aistudio/images__5__c6222ddd.jpeg',
  './mss-sign.svg',
  './favicon.ico'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return Promise.allSettled(STATIC_ASSETS.map((asset) => cache.add(asset)));
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);

  // Never intercept non-GET requests or non-media backend API routes
  const isImmutableMediaRoute =
    url.pathname.startsWith('/api/media/file/') && !event.request.headers.get('range');
  if (event.request.method !== 'GET' || (url.pathname.startsWith('/api/') && !isImmutableMediaRoute)) {
    return;
  }

  // Never cache manifest requests
  if (url.pathname.includes('manifest')) {
    return;
  }

  // For images, immutable MySQL media files, and fonts: Cache First
  if (
    isImmutableMediaRoute ||
    url.pathname.match(/\.(png|jpg|jpeg|webp|svg|ico|woff|woff2|ttf)$/i) ||
    url.origin.includes('fonts.gstatic.com')
  ) {
    event.respondWith(
      caches.match(event.request).then((cachedResponse) => {
        if (cachedResponse) {
          return cachedResponse;
        }
        return fetch(event.request).then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            const responseClone = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(event.request, responseClone);
            });
          }
          return networkResponse;
        }).catch(() => {
          return new Response('', { status: 404, statusText: 'Offline Image' });
        });
      })
    );
    return;
  }

  // For navigation and App shell: Stale-while-revalidate with offline fallback
  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      const fetchPromise = fetch(event.request).then((networkResponse) => {
        if (networkResponse && networkResponse.status === 200) {
          const responseClone = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, responseClone);
          });
        }
        return networkResponse;
      }).catch(() => {
        return cachedResponse || caches.match('/');
      });

      return cachedResponse || fetchPromise;
    })
  );
});

// =========================================================================
// Web Push Notifications (Works on Web Browsers & Play Store TWA App)
// =========================================================================
self.addEventListener('push', (event) => {
  let data = {
    title: 'मराठा सेवा संघ महाराष्ट्र राज्य',
    body: 'मराठा सेवा संघाची नवीन महत्त्वाची सूचना प्रसिद्ध झाली आहे.',
    url: '/',
    icon: '/mss-logo.svg',
    badge: '/mss-logo.svg',
  };

  if (event.data) {
    try {
      const parsed = event.data.json();
      if (parsed && typeof parsed === 'object') {
        data = {
          title: String(parsed.title || data.title),
          body: String(parsed.body || data.body),
          url: typeof parsed.url === 'string' && parsed.url.startsWith('/') ? parsed.url : '/',
          icon: '/mss-logo.svg',
          badge: '/mss-logo.svg',
        };
      }
    } catch {
      const txt = event.data.text();
      if (txt) data.body = txt;
    }
  }

  const options = {
    body: data.body,
    icon: data.icon,
    badge: data.badge,
    vibrate: [200, 100, 200],
    tag: 'mahasangh-push-alert',
    renotify: true,
    data: {
      url: data.url,
    },
  };

  event.waitUntil(self.registration.showNotification(data.title, options));
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const rawUrl = event.notification?.data?.url;
  const safePath =
    typeof rawUrl === 'string' && rawUrl.startsWith('/') && !rawUrl.startsWith('//')
      ? rawUrl
      : '/';
  const targetUrl = new URL(safePath, self.location.origin).href;

  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if ('focus' in client) {
          client.navigate(targetUrl).catch(() => {});
          return client.focus();
        }
      }
      if (self.clients.openWindow) {
        return self.clients.openWindow(targetUrl);
      }
      return undefined;
    })
  );
});
