const CACHE_PREFIX="lanscanner_";
const CACHE_NAME=CACHE_PREFIX+"v16";
const APP_ROOT=new URL("./",self.registration.scope);
const APP_URL=new URL("app.html",APP_ROOT).href;
const APP_ASSETS=[
  new URL("assets/css/app.css?v=20261227-assets-v3",APP_ROOT).href,
  new URL("assets/js/app-theme.js?v=20261227-assets-v2",APP_ROOT).href,
  new URL("assets/js/app.js?v=20261227-assets-v3",APP_ROOT).href,
  new URL("assets/manifest/manifest.webmanifest",APP_ROOT).href,
  new URL("assets/icons/icon.svg",APP_ROOT).href,
  new URL("assets/icons/icon-192.png",APP_ROOT).href,
  new URL("assets/icons/icon-512.png",APP_ROOT).href,
  new URL("assets/icons/icon-maskable-512.png",APP_ROOT).href
];
const APP_ASSET_PATHS=new Set(APP_ASSETS.map(asset=>new URL(asset).pathname));
async function cacheRequiredResponse(cache,url,response){
  if(!response||!response.ok)throw new Error("LanScanner could not cache a required app resource: "+url);
  await cache.put(url,response.clone());
}
self.addEventListener("install",event=>{
  event.waitUntil((async()=>{
    const cache=await caches.open(CACHE_NAME);
    await Promise.all([APP_URL,...APP_ASSETS].map(async url=>{
      const response=await fetch(new Request(url,{cache:"reload"}));
      await cacheRequiredResponse(cache,url,response);
    }));
    await self.skipWaiting();
  })());
});
self.addEventListener("activate",event=>{
  event.waitUntil((async()=>{
    const keys=await caches.keys();
    await Promise.all(keys.filter(key=>key.startsWith(CACHE_PREFIX)&&key!==CACHE_NAME).map(key=>caches.delete(key)));
    await self.clients.claim();
  })());
});
self.addEventListener("fetch",event=>{
  const request=event.request;
  if(request.method!=="GET")return;
  const requestURL=new URL(request.url);
  if(requestURL.origin!==self.location.origin||!requestURL.href.startsWith(APP_ROOT.href))return;
  if(request.mode==="navigate"){
    if(requestURL.pathname!==new URL(APP_URL).pathname)return;
    event.respondWith((async()=>{
      const cache=await caches.open(CACHE_NAME);
      try{
        const response=await fetch(request);
        if(response.ok){
          try{await cache.put(APP_URL,response.clone())}catch{}
        }
        return response;
      }catch{
        return await cache.match(APP_URL,{ignoreVary:true})||new Response("LanScanner is not available offline yet. Open it online once and let the offline cache finish.",{status:503,headers:{"Content-Type":"text/plain; charset=utf-8"}});
      }
    })());
    return;
  }
  if(!APP_ASSET_PATHS.has(requestURL.pathname))return;
  event.respondWith((async()=>{
    const cache=await caches.open(CACHE_NAME);
    const cached=await cache.match(request,{ignoreSearch:true,ignoreVary:true});
    if(cached)return cached;
    try{
      const response=await fetch(request);
      if(response.ok){
        try{await cache.put(request,response.clone())}catch{}
      }
      return response;
    }catch{
      return new Response("This app resource is not available offline.",{status:503,headers:{"Content-Type":"text/plain; charset=utf-8"}});
    }
  })());
});
