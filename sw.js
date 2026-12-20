/* AyuVinc service worker: retired (site v2, Dec 2026).
   Earlier visitors have the v1 worker, which served a cached copy of the old home page.
   This version clears every cache, unregisters itself and reloads open tabs from the network.
   The new pages do not register a service worker. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.map((k) => caches.delete(k)));
    await self.registration.unregister();
    const tabs = await self.clients.matchAll({ type: 'window' });
    tabs.forEach((c) => c.navigate(c.url));
  })());
});
