const CACHE='eliquid-original-26-mobile-v1';
const CORE=['./','./index.html','./style.css','./app.js','./mobile-bridge.js','./manifest.webmanifest','./img/logo-drop.png','./img/login-reference-clean.png','./img/cloud-plus-cyan.png','./img/smoke-bg.jpg','./img/smoke-bg.png','./img/sidebar-full-bg.png','./img/pwa-icon-192.png','./img/pwa-icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(u.origin!==location.origin||e.request.method!=='GET')return;e.respondWith(fetch(e.request).then(r=>{if(r.ok){const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));}return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('./index.html'))));});
