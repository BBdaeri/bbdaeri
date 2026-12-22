// 앱으로 설치할 수 있게 하는 최소한의 파일입니다. 저장(캐시)은 하지 않습니다.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () {});
