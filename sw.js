```javascript
/* KINETA Service Worker — Offline app shell + network-only TODOSYNC bypass + Web Push */
const CACHE_NAME = 'kineta-pwa-v54';
// ... existing code ...
  event.respondWith(
    caches.match(req).then((cached) => {
      if (cached) return cached;
      return fetch(req)
        .then((res) => {
          if (res && res.status === 200 && res.type === 'basic') {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          }
          return res;
        })
        .catch(() => cached || new Response('Offline', { status: 503, statusText: 'Offline' }));
    })
  );
});

/* Handle incoming Web Push messages from Cloudflare Worker */
self.addEventListener('push', (event) => {
  let title = 'KINETA Reminder';
  let body = 'You have a task due now.';

  if (event.data) {
    try {
      const payload = event.data.json();
      if (payload.title) title = payload.title;
      if (payload.body) body = payload.body;
    } catch (e) {
      const text = event.data.text();
      if (text) body = text;
    }
  }

  event.waitUntil(
    self.registration.showNotification(title, {
      body,
      icon: './icon-192.png',
      badge: './icon-192.png',
      tag: 'kineta-reminder',
      renotify: true,
      data: { url: './' }
    })
  );
});

/* Focus or open KINETA when the user taps a notification */
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const targetUrl = (event.notification.data && event.notification.data.url) || './';

  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clients) => {
      for (const client of clients) {
        if ('focus' in client) return client.focus();
      }
      if (self.clients.openWindow) return self.clients.openWindow(targetUrl);
    })
  );
});
```
