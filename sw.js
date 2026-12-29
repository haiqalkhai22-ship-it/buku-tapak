const CACHE = "constructionos-v7-dashboard-routing";
const ASSETS = ["./","./index.html","./manifest.webmanifest","./config.js","./icon-192.png","./icon-512.png","./stock-site-bg.jpg"];
self.addEventListener("install",event=>{self.skipWaiting();event.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).catch(()=>{}));});
self.addEventListener("activate",event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",event=>{
 if(event.request.method!=="GET")return;
 if(event.request.mode==="navigate"){event.respondWith(fetch(event.request).catch(()=>caches.match("./index.html")));return;}
 event.respondWith(fetch(event.request).then(r=>{if(r&&r.status===200&&r.type==="basic"){const copy=r.clone();caches.open(CACHE).then(c=>c.put(event.request,copy));}return r;}).catch(()=>caches.match(event.request)));
});
