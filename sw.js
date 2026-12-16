// يخلي التطبيق يفتح بدون نت. لو غيرت ملفات الموقع ارفع رقم النسخة V.
const V='acrow-v4';
const SHELL=['./','index.html','firebase-config.js','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  if(u.hostname.endsWith('googleapis.com')&&u.hostname!=='fonts.googleapis.com')return; // Firestore له تخزين أوفلاين خاص
  const same=u.origin===location.origin;
  const put=x=>{if(x.ok||x.type==='opaque'){const c=x.clone();caches.open(V).then(h=>h.put(r,c))}return x};
  e.respondWith(same
    ?fetch(r).then(put).catch(()=>caches.match(r).then(m=>m||caches.match('index.html')))
    :caches.match(r).then(m=>m||fetch(r).then(put)));
});
