/* القرآن حياة — Service Worker: يخزّن ملفات الموقع للعمل أسرع وعند ضعف الاتصال. لا يخزّن ردود الـAPI الخارجية. */
const V="qh-v3",SHELL=["./","index.html","css/app.css","js/core.js","js/quran.js","js/recitations.js","js/prayer.js","js/adhkar.js","js/videos.js","js/pages.js","js/contact.js","js/main.js","manifest.webmanifest","icon.svg"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
 e.respondWith(caches.match(r).then(m=>{const f=fetch(r).then(res=>{if(res&&res.ok)caches.open(V).then(c=>c.put(r,res.clone()));return res}).catch(()=>m);return m||f}))});
 
