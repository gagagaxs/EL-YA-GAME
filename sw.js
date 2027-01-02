// versão 20270102-002555
// com internet usa sempre o arquivo mais novo; sem internet usa a cópia guardada
const CACHE='neon-sports',THREE='https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
const BASE=['./','capa.jpg','personagens.js','mapas.js','audio.js','camera.js','acoes.js','velocidade.js','hub.js','hub.css','carrega.webp','manifest.webmanifest',THREE];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>Promise.all(BASE.map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{})))));});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.pathname.endsWith('versao.json'))return;
 const guardar=res=>{if(res.ok){const copia=res.clone();caches.open(CACHE).then(c=>c.put(r,copia));}return res;};
 if(u.origin===location.origin)e.respondWith(fetch(r.url,{cache:'no-cache'}).then(guardar).catch(()=>caches.match(r,{ignoreSearch:true})));
 else e.respondWith(caches.match(r).then(x=>x||fetch(r).then(guardar)));});
