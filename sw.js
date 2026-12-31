/* 每次更新 App 都要改 V，手機才會換新版 */
var P='llt-tc-',V=P+'4.1.1-up1230-hub1230-td1230-gp1230-tp1230-srch1231',F=['./','index.html','eco321.js','app.js','pack-common.js','pack-en-us.js','pack-en-60.js','pack-ja.js','pack-ko.js','reading.js','orig.js','pack-he.js','pack-el.js','pack-orig.js','pack-abc.js','manual.html','manifest.webmanifest','icon-192.png','apple-touch-icon.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(V).then(function(c){return c.addAll(F.map(function(f){return new Request(f,{cache:'reload'});}));}).then(function(){return self.skipWaiting();}));});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.map(function(n){if(n.indexOf(P)===0&&n!==V)return caches.delete(n);}));}).then(function(){return self.clients.claim();}));});
self.addEventListener('fetch',function(e){if(e.request.method!=='GET'||e.request.url.indexOf(self.registration.scope)!==0)return;
 e.respondWith(caches.open(V).then(function(c){return c.match(e.request,{ignoreSearch:true}).then(function(r){return r||fetch(e.request);});}));});
