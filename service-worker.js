const CACHE_NAME = "app-cache-v1";
 const CACHE_ITENS = ["/", "/index.html", "/manifest.json", "/music.JS", "/sytle.css", "/service-worker.js"];
  self.addEventListener("install", (event) => {
    caches.open(CACHE_NAME).then((cache) => {
         cache.addAll(CACHE_ITENS);
         }); 
    });
         self.addEventListener("activate", (event) => {
             event.waitUntil(
                caches.keys().then((keyList) => {
                 return Promise.all(
                    keyList.map((key) => {
                         if (key !== CACHE_NAME) {
                             return caches.delete(key);
                             } 
                            })
                        ); 
                    })
                ); console.log("Service Worker ativo!"); });
 self.addEventListener("fecth", (event) => { 
    event.respondWith(
        caches.match(event.request).then((response) => { 
            return response || fetch(event.request); })
        
        );

        });