/* Kalkulačka E-liquidů – Mobile Web 1.5 offline cache */
const CACHE='eliquid-original-26-mobile-v9';
const CORE=[
  './','./index.html','./style.css','./app.js','./mobile-bridge.js','./manifest.webmanifest',
  './img/apple-touch-icon.png','./img/aroma-blood-sukka.png','./img/aroma-cherry-dragon-fruit-ice.png',
  './img/aroma-purple-craze-ice.png','./img/bottle-photo.png','./img/cloud-plus-cyan.png',
  './img/dashboard-fruit.png','./img/detail-aroma.jpg','./img/detail-aroma.png','./img/detail-booster.jpg',
  './img/detail-booster.png','./img/detail-bottle.jpg','./img/detail-ostatni.jpg','./img/detail-ostatni.png',
  './img/detail-pg.jpg','./img/detail-pg.png','./img/detail-vg.jpg','./img/detail-vg.png','./img/detail-vgpg.png',
  './img/favicon.ico','./img/icon-aroma.png','./img/icon-booster.png','./img/icon-ostatni.png',
  './img/icon-pg.png','./img/icon-vg.png','./img/icon-vgpg.png','./img/login-reference-clean.png',
  './img/logo-drop.png','./img/pwa-icon-192.png','./img/pwa-icon-512.png','./img/recipe-fruit-dragon.jpg',
  './img/sidebar-full-bg.png','./img/smoke-bg.jpg','./img/smoke-bg.png'
];
async function cacheOfflineAssets(){
  const cache=await caches.open(CACHE);
  await Promise.all(CORE.map(async url=>{
    try{
      const request=new Request(url,{cache:'reload'});
      const existing=await cache.match(request);
      if(existing)return;
      const response=await fetch(request);
      if(response.ok)await cache.put(request,response);
    }catch(_){/* Offline preparation is deliberately silent. */}
  }));
}
self.addEventListener('install',event=>event.waitUntil((async()=>{
  const cache=await caches.open(CACHE);
  await cache.addAll(['./','./index.html','./style.css','./app.js','./mobile-bridge.js','./manifest.webmanifest']);
  await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil(
  caches.keys().then(keys=>Promise.all(keys.filter(key=>key!==CACHE).map(key=>caches.delete(key))))
    .then(()=>self.clients.claim())
));
self.addEventListener('message',event=>{
  if(event.data?.type==='CACHE_OFFLINE_ASSETS')event.waitUntil(cacheOfflineAssets());
});
self.addEventListener('fetch',event=>{
  const url=new URL(event.request.url);
  if(url.origin!==location.origin||event.request.method!=='GET')return;
  event.respondWith((async()=>{
    try{
      const response=await fetch(event.request);
      if(response.ok){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(event.request,copy)).catch(()=>{});}
      return response;
    }catch(_){
      const cached=await caches.match(event.request);
      if(cached)return cached;
      if(event.request.mode==='navigate')return (await caches.match('./index.html'))||Response.error();
      return Response.error();
    }
  })());
});
