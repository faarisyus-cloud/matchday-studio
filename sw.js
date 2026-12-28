/* Hält die App auf dem Gerät, damit sie auch ohne Internet startet.
   Die Seite selbst kommt zuerst aus dem Netz (so ist immer die neue Version da), bei schlechtem Empfang aus dem Speicher.
   Ändert sich etwas in cutout/ oder ocr/, den Namen GROSS hochzählen. */
const APP='app-1',GROSS='gross-1';
const FEST=['manifest.webmanifest','icon-180.png?v=2','icon-192.png?v=2','icon-512.png?v=2',
 ...['flutlicht','dorfplatz','kabine','rauch','ball','tunnel','eckfahne','tornetz','schuhe','regen','winter','konfetti','bank','kurve','pokal','streifen'].map(n=>'bg/'+n+'.jpg'),...['jubel','stuermer','torwart','spielerin'].map(n=>'intro/'+n+'.png')];
const abs=u=>new URL(u,self.registration.scope).href;
const hole=u=>fetch(u,{cache:'no-cache'}).then(r=>{if(!r.ok)throw Error(u+' '+r.status);return r});
// Alles laden, was die Seite braucht, und die Seite erst danach ablegen: sonst passt sie offline nicht zu ihren Dateien
async function merke(html){
 const c=await caches.open(APP),text=await html.clone().text(),teile=[...text.matchAll(/(?:src|href)="([^"]+\.(?:js|css)\?v=\d+)"/g)].map(m=>abs(m[1]));
 const css=teile.find(u=>u.includes('fonts.css'));let schrift=[];
 if(css){const r=await c.match(css)||await hole(css);schrift=[...(await r.clone().text()).matchAll(/url\(['"]?([^'")]+)/g)].map(m=>new URL(m[1],css).href)}
 for(const u of[...teile,...schrift,...FEST.map(abs)])if(!await c.match(u))await c.put(u,await hole(u));
 await c.put(abs('./'),html);
 for(const q of await c.keys())if(/\.(js|css)\?v=/.test(q.url)&&!teile.includes(q.url))await c.delete(q);
}
self.addEventListener('install',e=>e.waitUntil(hole(abs('./')).then(merke).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(l=>Promise.all(l.filter(k=>k!==APP&&k!==GROSS).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url),root=self.registration.scope;
 if(q.method!=='GET'||!q.url.startsWith(root)||q.url.startsWith(root+'info/'))return; // die Werbeseite kommt immer frisch aus dem Netz
 const pfad=u.pathname.slice(new URL(root).pathname.length);
 if(q.mode==='navigate'&&(pfad===''||pfad==='index.html')){
  const netz=fetch(q.url,{cache:'no-cache'}).then(r=>{if(!r.ok)throw Error(r.status);return r});
  e.waitUntil(netz.then(r=>merke(r.clone())).catch(()=>{}));
  const alt=()=>caches.match(abs('./'));
  e.respondWith(new Promise((ja,nein)=>{let fertig=false;const nimm=r=>{if(!fertig&&r){fertig=true;ja(r)}};
   const t=setTimeout(()=>alt().then(nimm),3500);
   netz.then(r=>{clearTimeout(t);nimm(r.clone())},x=>{clearTimeout(t);alt().then(r=>r?nimm(r):nein(x))})}));
  return}
 const gross=/^(cutout|ocr)\//.test(pfad),name=gross?GROSS:APP;
 e.respondWith(caches.open(name).then(async c=>{const da=await c.match(q);
  const neu=()=>fetch(q).then(r=>{if(r.status===200)c.put(q,r.clone()).catch(()=>{});return r});
  if(!da)return neu();
  if(!gross&&!u.searchParams.has('v'))e.waitUntil(neu().catch(()=>{}));
  return da}));
});
