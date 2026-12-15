const key='mochi-flight-stars26';
const files=['./','./index.html','./sound.js?v=26','./music/window.mp3','./music/tray.mp3','./play.js?v=26','./play.css?v=26','./manifest.webmanifest?v=26','./apple-touch-icon.png','./icon-192.png','./favicon.png','./art/icon.png','./art/logo.svg?v=26','./art/trolley.svg','./art/seat.svg','./art/chef.webp',...Array.from({length:8},(_,i)=>'./art/cat'+(10+i)+'.webp'),'./art/cover.webp','./art/galley.webp','./art/cabin.webp',...Array.from({length:12},(_,i)=>(i<10?['cat','f','m']:['f','m']).map(n=>'./art/'+n+i+'.webp')).flat()];
const urls=new Set(files.map(f=>new URL(f,self.registration.scope).href));
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(key);
 await Promise.all([...urls].map(async url=>{
  const res=await fetch(url,{redirect:'error'});
  if(!res.ok)throw Error(res.status);
  await cache.put(url,res);
 }));
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith('mochi-flight-')&&k!==key)await caches.delete(k);
 await self.clients.claim()
})()));
self.addEventListener('fetch',event=>{
 const r=event.request;if(r.method!=='GET'||!urls.has(r.url))return;
 event.respondWith((async()=>{
  try{return await fetch(r)}catch(e){return (await caches.match(r))||Response.error()}
 })());
});
