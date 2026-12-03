/* 縺翫￠縺・％ 窶・繧ｪ繝輔Λ繧､繝ｳ縺ｧ髢九￠繧九ｈ縺・↓縺吶ｋ縺溘ａ縺ｮ莉慕ｵ・∩
   荳ｭ霄ｫ繧呈峩譁ｰ縺励◆縺ｨ縺阪・ VERSION 縺ｮ謨ｰ蟄励ｒ1縺､蠅励ｄ縺吶％縺ｨ */
const VERSION = "okeiko-v4";
const SHELL = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icon-180.png",
  "./icon-192.png",
  "./icon-512.png"
];

self.addEventListener("install", e => {
  e.waitUntil(
    caches.open(VERSION)
      .then(c => c.addAll(SHELL))
      .then(() => self.skipWaiting())
      .catch(() => self.skipWaiting())
  );
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", e => {
  const req = e.request;
  if(req.method !== "GET") return;

  // 繝壹・繧ｸ譛ｬ菴薙・縲後∪縺壹ロ繝・ヨ縲√□繧√↑繧峨く繝｣繝・す繝･縲阪よ峩譁ｰ縺後☆縺仙ｱ翫￥繧医≧縺ｫ
  if(req.mode === "navigate"){
    e.respondWith(
      fetch(req)
        .then(res => {
          const copy = res.clone();
          caches.open(VERSION).then(c => c.put("./index.html", copy));
          return res;
        })
        .catch(() => caches.match("./index.html").then(r => r || caches.match("./")))
    );
    return;
  }

  // 縺昴ｌ莉･螟厄ｼ医い繧､繧ｳ繝ｳ繝ｻ繝輔か繝ｳ繝医↑縺ｩ・峨・縲後∪縺壹く繝｣繝・す繝･縲・  e.respondWith(
    caches.match(req).then(hit => {
      if(hit) return hit;
      return fetch(req).then(res => {
        if(res && (res.ok || res.type === "opaque")){
          const copy = res.clone();
          caches.open(VERSION).then(c => c.put(req, copy));
        }
        return res;
      }).catch(() => hit);
    })
  );
});
