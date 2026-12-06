const SHELL='math-drill-shell-v2', PAGES='math-drill-pages';
const FILES=['./','./drills.js','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-180.png','./icon-32.png'];
const ROOT=new URL('./',self.location).href;
self.addEventListener('install',e=>{e.waitUntil(caches.open(SHELL).then(c=>c.addAll(FILES)));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==SHELL&&k!==PAGES).map(k=>caches.delete(k)))));self.clients.claim();});
const norm=u=>u.split('?')[0].split('#')[0].replace(/index\.html$/,'');
// ページはネット優先（更新がすぐ届く）。つながらないときは保存済みを使う。開いたドリルは自動で保存される。
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!r.url.startsWith(self.location.origin))return;
 const key=norm(r.url);
 const isPage=r.mode==='navigate'||key.endsWith('/')||key.endsWith('.html')||r.url.split('?')[0].endsWith('drills.js');
 if(isPage){const store=(key===ROOT||key.endsWith('/drills.js'))?SHELL:PAGES;const k=r.url.split('?')[0].endsWith('drills.js')?r.url.split('?')[0]:key;
  e.respondWith(fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(store).then(c=>c.put(k,cp));}return res;})
   .catch(()=>caches.match(k).then(h=>h||caches.match(ROOT))));return;}
 e.respondWith(caches.match(r,{ignoreSearch:true}).then(h=>h||fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(PAGES).then(c=>c.put(r,cp));}return res;})));});
