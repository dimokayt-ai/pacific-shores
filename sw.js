const VERSION="d0e3541587f7", FILES=["art/0.webp","art/1.webp","art/10.webp","art/11.webp","art/12.webp","art/13.webp","art/14.webp","art/15.webp","art/16.webp","art/17.webp","art/18.webp","art/19.webp","art/2.webp","art/20.webp","art/21.webp","art/22.webp","art/23.webp","art/24.webp","art/25.webp","art/26.webp","art/27.webp","art/28.webp","art/29.webp","art/3.webp","art/30.webp","art/31.webp","art/32.webp","art/33.webp","art/34.webp","art/35.webp","art/36.webp","art/37.webp","art/38.webp","art/39.webp","art/4.webp","art/40.webp","art/41.webp","art/42.webp","art/43.webp","art/5.webp","art/6.webp","art/7.webp","art/8.webp","art/9.webp","art/map.webp","art/menu.webp","art/p0.webp","art/p1.webp","art/p10.webp","art/p11.webp","art/p12.webp","art/p13.webp","art/p14.webp","art/p15.webp","art/p16.webp","art/p17.webp","art/p18.webp","art/p19.webp","art/p2.webp","art/p20.webp","art/p21.webp","art/p22.webp","art/p23.webp","art/p24.webp","art/p25.webp","art/p26.webp","art/p27.webp","art/p28.webp","art/p29.webp","art/p3.webp","art/p4.webp","art/p5.webp","art/p6.webp","art/p7.webp","art/p8.webp","art/p9.webp","assets/ClubView-CoHe7o1Z.css","assets/ClubView-DKBRMW24.js","assets/Devices-By_YIwyb.js","assets/Devices-lpM43RZa.css","assets/ProjectView-9mPScluO.css","assets/ProjectView-CgZLvYqK.js","assets/Street-B0UyQJ0A.js","assets/Street-oylHdF5Z.css","assets/TogetherView-DcSU7Nfz.js","assets/TogetherView-DvrOVf0h.css","assets/VideoShelf-AFjFEpp3.css","assets/VideoShelf-DiHQfS2j.js","assets/anton-latin-400-normal-CT-xMXpU.woff2","assets/caveat-cyrillic-600-normal-DnIq5Oyd.woff2","assets/caveat-cyrillic-ext-600-normal-2cD4pdek.woff2","assets/caveat-extra-600-normal-BuICIPkn.woff2","assets/caveat-latin-600-normal-CBzWxhLK.woff2","assets/caveat-latin-ext-600-normal-D5sr1LNU.woff2","assets/engine-DeNlCTHs.js","assets/index-DWqmwsVb.js","assets/index-pzvKollZ.css","assets/manrope-cyrillic-wght-normal-CxyjsQmI.woff2","assets/manrope-extra-wght-normal-3zZWPSWo.woff2","assets/manrope-greek-wght-normal-v5EedjdI.woff2","assets/manrope-latin-ext-wght-normal-pZew50i2.woff2","assets/manrope-latin-wght-normal-DJf-PKTH.woff2","assets/manrope-vietnamese-wght-normal-DbIfQeFN.woff2","assets/oswald-cyrillic-500-normal-C9kALnaX.woff2","assets/oswald-cyrillic-ext-500-normal-DM4fVK-H.woff2","assets/oswald-latin-500-normal-BE_mNq0d.woff2","assets/oswald-latin-ext-500-normal-CgVT9dYj.woff2","assets/season-BEMLgBuy.js","assets/stories-B0-wUSEF.js","assets/yellowtail-latin-400-normal--rntaYMB.woff2","audio/city.mp3","audio/coffee.mp3","audio/hall.mp3","audio/kick.mp3","audio/lead.mp3","audio/night.mp3","audio/orbit.mp3","audio/pier.mp3","audio/sand.mp3","audio/sunset.mp3","audio/surf.mp3","audio/wings.mp3","grain.svg","icon.svg","index.html","print.svg","season-1.html"];
const root = new URL(self.registration.scope)
const prefix = root.pathname === '/pacific-shores/' ? 'pacific-shores-pages-' : 'pacific-shores@'+root.pathname+'-'
const cacheName = prefix+VERSION
self.addEventListener('install', event => event.waitUntil((async () => {
  const cache = await caches.open(cacheName)
  await cache.addAll(FILES.map(path => new Request(new URL(path, root),{cache:'reload'})))
  // Старая вкладка ещё может запросить модуль с прежним именем.
  // Обновление активируется после закрытия вкладок с прошлой сборкой.
})()))
self.addEventListener('activate', event => event.waitUntil((async () => {
  for (const key of await caches.keys()) {
    if (key !== cacheName && key.startsWith(prefix)) await caches.delete(key)
  }
  await self.clients.claim()
})()))
self.addEventListener('fetch', event => {
  const request = event.request
  const url = new URL(request.url)
  if (request.method !== 'GET' || url.origin !== root.origin || !url.pathname.startsWith(root.pathname)) return
  event.respondWith((async () => {
    const cache = await caches.open(cacheName)
    const path = url.pathname === root.pathname ? new URL('index.html',root).href : url.pathname
    const response = await cache.match(path)
    if (!response) return fetch(request)
    const range = request.headers.get('range')?.match(/^bytes=(\d+)-(\d*)$/)
    if (!range) return response
    const data = await response.blob()
    const start = Number(range[1])
    const end = range[2] ? Math.min(+range[2],data.size-1) : data.size-1
    if (start>end) return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+data.size}})
    return new Response(data.slice(start,end+1),{status:206,headers:{
      'Content-Length':String(end-start+1),'Content-Type':data.type,'Accept-Ranges':'bytes',
      'Content-Range':'bytes '+start+'-'+end+'/'+data.size
    }})
  })())
})
