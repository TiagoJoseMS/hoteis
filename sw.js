const C='ht-v17';const A=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A.map(u=>new Request(u,{cache:'reload'})))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!=='ht-fotos').map(x=>caches.delete(x)))));self.clients.claim()});
const put=(n,q,r)=>{if(r&&r.ok){const c=r.clone();caches.open(n).then(x=>x.put(q,c))}return r};
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET'||u.origin!==location.origin)return;
if(u.pathname.includes('/fotos/')){e.respondWith(caches.match(q,{ignoreSearch:true}).then(h=>h||fetch(q).then(r=>put('ht-fotos',new Request(u.origin+u.pathname),r))));return}
if(q.mode==='navigate'){e.respondWith(new Promise(ok=>{let done=false;const back=()=>caches.match('index.html').then(h=>h||caches.match('./'));
const t=setTimeout(()=>back().then(h=>{if(h&&!done){done=true;ok(h)}}),4000);
fetch(q,{cache:'no-cache'}).then(r=>{put(C,'index.html',r);clearTimeout(t);if(!done){done=true;ok(r)}}).catch(()=>back().then(h=>{if(!done){done=true;ok(h||Response.error())}}))}));return}
e.respondWith(fetch(q,{cache:'no-cache'}).then(r=>put(C,q,r)).catch(()=>caches.match(q,{ignoreSearch:true})))});
