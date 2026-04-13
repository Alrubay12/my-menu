const cacheName = 'dakkat-v1';
const assets = ['./index.html', './manifest.json'];

// عند تثبيت التطبيق، قم بحفظ الملفات في الذاكرة
self.addEventListener('install', e => {
  e.waitUntil(caches.open(cacheName).then(cache => cache.addAll(assets)));
});

// عند فتح التطبيق، ابحث عن الملفات في الذاكرة أولاً
self.addEventListener('fetch', e => {
  e.respondWith(caches.match(e.request).then(res => res || fetch(e.request)));
});
