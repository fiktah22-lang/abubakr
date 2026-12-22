// يكفي وجوده ليُثبَّت الموقع تطبيقاً. لا يخزّن شيئاً: الموقع يعمل من Google دائماً
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
