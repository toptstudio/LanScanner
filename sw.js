self.addEventListener("install",function(event){event.waitUntil(self.skipWaiting())});
self.addEventListener("activate",function(event){event.waitUntil((async function(){
try{const names=await caches.keys();await Promise.all(names.map(function(name){return caches.delete(name)}))}catch(error){}
try{if(self.registration.pushManager){const subscription=await self.registration.pushManager.getSubscription();subscription&&await subscription.unsubscribe()}}catch(error){}
try{await self.registration.unregister()}catch(error){}
})())});
