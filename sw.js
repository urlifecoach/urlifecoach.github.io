const C='urlc-1798376054599';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.webmanifest','app.js?v=3.2.6','native.js','f/flags.woff2'].map(x=>new Request(x,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
const net=(r,key)=>fetch(r).then(x=>{if(x.ok){const y=x.clone();caches.open(C).then(c=>c.put(key||r,y))}return x});
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin)return;
  // Files that never change under the same name open from the phone. A page waits 1.5 s for the internet, then opens from the phone.
  if(/[?&]v=/.test(u.search)&&r.mode!=='navigate'||u.pathname.includes('/f/'))return e.respondWith(caches.match(r).then(x=>x||net(r)));
  // no-store: GitHub lets a phone keep a page for 10 minutes, which would show the version from before a release. With ?v= the app itself asked for the newest page, so wait for it.
  if(r.mode==='navigate'){const n=net(new Request(u.origin+u.pathname+u.search,{cache:'no-store'}),'./');return e.respondWith(Promise.race([n.catch(()=>null),new Promise(s=>setTimeout(s,u.searchParams.has('v')?15000:1500))]).then(x=>x||caches.match('./').then(y=>y||n)))}
  e.respondWith(net(r).catch(()=>caches.match(r)))});
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch{}e.waitUntil(self.registration.showNotification(d.title||'UR Life Coach',{body:d.body||'',data:{tab:d.tab||'',id:d.tag||''},tag:d.tag||'urlc',renotify:!!d.tag,icon:'f/icon-192.png',badge:'f/icon-192.png',lang:d.lang||'en',dir:d.lang==='ar'?'rtl':'ltr'}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const{tab='',id=''}=e.notification.data||{};e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{const c=l.find(x=>!new URL(x.url).pathname.includes('/desk'));if(!c)return clients.openWindow('./'+(tab?'#t='+tab+(id?'.'+id:''):''));c.postMessage({tab,id});return c.focus()}))});