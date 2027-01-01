const C='qi-v27',A=['./','./index.html','./config.js','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
const F='https://www.gstatic.com/firebasejs/10.12.2/firebase-',J='https://cdnjs.cloudflare.com/ajax/libs/';
const LIB=[F+'app-compat.js',F+'auth-compat.js',F+'firestore-compat.js',F+'messaging-compat.js',J+'html2canvas/1.4.1/html2canvas.min.js',J+'jspdf/2.5.1/jspdf.umd.min.js',J+'exceljs/4.4.0/exceljs.min.js'];
// المكتبات بتتخزن من أول مرة عشان التطبيق يفتح من غير نت
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(async c=>{await c.addAll(A.map(u=>new Request(u,{cache:'reload'})));await Promise.all(LIB.map(u=>c.add(new Request(u,{mode:'cors'})).catch(()=>{})))}));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url),same=u.origin===location.origin;if(r.method!=='GET'||!(same||/gstatic\.com|cdnjs|fonts\.googleapis\.com/.test(u.host)))return;
const put=x=>{if(x.ok||(!same&&x.type==='opaque')){const k=x.clone();caches.open(C).then(c=>c.put(r,k))}return x};
const hit=()=>caches.match(r,{ignoreSearch:r.mode==='navigate'});
if(LIB.includes(r.url))return e.respondWith(hit().then(m=>m||fetch(r).then(put)));
const net=(same?fetch(r.url,{cache:'no-store'}):fetch(r)).then(put);
// نت ضعيف: بعد 4 ثواني افتح النسخة المحفوظة
const slow=new Promise(ok=>setTimeout(ok,4000)).then(hit).then(m=>m||net);
e.respondWith(Promise.race([net,slow]).catch(()=>hit().then(m=>m||Response.error())))});
self.addEventListener('push',e=>{let m={};try{m=e.data.json()}catch(_){}const d=m.data||m.notification||{};
e.waitUntil(self.registration.showNotification(d.title||'Inspecta',{body:d.body||'',icon:'./icon-192.png',badge:'./icon-192.png',dir:'rtl',lang:'ar'}))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(a=>{const w=a.find(c=>c.url.startsWith(self.registration.scope));return w?w.focus():clients.openWindow(self.registration.scope)}))});
