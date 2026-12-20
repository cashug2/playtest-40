// Stage a whole revision before activating. A running battle keeps its own assets.
const version='r57b'
const prefix='evermarch-internal-'
const bundle=prefix+version+'-ember1'
const music=prefix+'score49'
const files=['./','ride.webp','banner.png','title.svg','icon-32.png?v=ember1','icon-180.png?v=ember1','icon-192.png?v=ember1','icon-512.png?v=ember1','maskable.png?v=ember1','manifest.webmanifest?v=ember1','game.bin?v='+version]
const local=path=>new URL(path,self.registration.scope).href
const paths=new Set(files.map(local))
const tracks=new Set(Array.from({length:8},(_,i)=>local('../score49/'+(i+1)+'.bin')))
self.oninstall=e=>e.waitUntil((async()=>{
 const cache=await caches.open(bundle)
 await cache.addAll(files.map(path=>new Request(local(path),{cache:'reload'})))
})())
self.onactivate=e=>e.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==bundle&&key!==music)await caches.delete(key)
 await self.clients.claim()
})())
self.onfetch=e=>{
 if(e.request.method!=='GET')return
 const url=new URL(e.request.url)
 url.hash=''
 const song=tracks.has(url.href)
 const key=e.request.mode==='navigate'&&[local('./'),local('index.html')].includes(url.origin+url.pathname)?local('./'):url.href
 if(!song&&!paths.has(key))return
 e.respondWith((async()=>{
   const cache=await caches.open(song?music:bundle).catch(()=>null)
   const hit=await cache?.match(key).catch(()=>null)
   if(hit)return hit
   const res=await fetch(e.request)
   if(res.status===200&&cache)await cache.put(key,res.clone()).catch(()=>{})
   return res
 })())
}
