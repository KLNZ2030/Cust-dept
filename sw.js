// Service Worker — نظام كشف مديونية العملاء (GitHub Pages)
// يخزّن واجهة التطبيق فقط (نفس النطاق) ليعمل دون اتصال؛
// طلبات البيانات إلى Google Apps Script تبقى مباشرة ولا تُخزَّن.
// عند تحديث index.html ارفع رقم CACHE إلى v4 ثم v5 وهكذا.
const CACHE = 'ar-cache-v3';
const ASSETS = ['./', './index.html', './manifest.webmanifest'];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return; // لا يخزّن طلبات Apps Script
  if (e.request.mode === 'navigate') {
    // الصفحة نفسها: الشبكة أولًا دائمًا حتى تصل التحديثات فورًا،
    // والنسخة المخزنة احتياطي فقط عند انقطاع الاتصال
    e.respondWith(
      fetch(e.request).then((net) => {
        const copy = net.clone();
        caches.open(CACHE).then((c) => c.put('./index.html', copy));
        return net;
      }).catch(() => caches.match('./index.html'))
    );
    return;
  }
  e.respondWith(
    caches.match(e.request).then((cached) => {
      if (cached) return cached;
      return fetch(e.request).then((net) => {
        const copy = net.clone();
        caches.open(CACHE).then((c) => c.put(e.request, copy));
        return net;
      });
    })
  );
});
