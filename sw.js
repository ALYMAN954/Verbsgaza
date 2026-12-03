var C="verbs-v4",F=["./","index.html","manifest.json","icon-180.png","icon-192.png","icon-512.png","icon-maskable-512.png","favicon-32.png"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(F)}));self.skipWaiting()});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!=C}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
/* الشبكة أولًا حتى تصل التحديثات فورًا، والنسخة المحفوظة عند انقطاع الإنترنت */
self.addEventListener("fetch",function(e){if(e.request.method!="GET")return;e.respondWith(fetch(e.request).then(function(r){var c=r.clone();caches.open(C).then(function(x){x.put(e.request,c)});return r}).catch(function(){return caches.match(e.request).then(function(r){return r||caches.match("index.html")})}))});
