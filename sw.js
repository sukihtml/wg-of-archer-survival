const CACHE = "wg-archer-v11";

const ASSETS = [
  "./",
  "index.html",
  "manifest.json",
  "wg of archer/style.css",
  "wg of archer/gl2d.js",
  "wg of archer/core.js",
  "wg of archer/input.js",
  "wg of archer/particles.js",
  "wg of archer/player.js",
  "wg of archer/projectiles.js",
  "wg of archer/character.js",
  "wg of archer/spear.js",
  "wg of archer/game-state.js",
  "wg of archer/fitur.js",
  "wg of archer/enemies.js",
  "wg of archer/squad.js",
  "wg of archer/squad-render.js",
  "wg of archer/enemies-render.js",
  "wg of archer/hud.js",
  "wg of archer/duel.js",
  "wg of archer/pvp.js",
  "wg of archer/combo.js",
  "wg of archer/world.js",
  "wg of archer/menu.js",
  "wg of archer/audio.js",
  "wg of archer/main.js",
  "wg of archer/online.js",
  "wg of archer/bg/arF.png",
  "wg of archer/bg/arG.png",
  "wg of archer/bg/arN.png",
  "wg of archer/bg/fx.png",
  "wg of archer/bg/g0.png",
  "wg of archer/bg/g1.png",
  "wg of archer/bg/g2.png",
  "wg of archer/bg/g3.png",
  "wg of archer/bg/gf.png",
  "wg of archer/bg/gg.png",
  "wg of archer/bg/h0.png",
  "wg of archer/bg/h1.png",
  "wg of archer/bg/h2.png",
  "wg of archer/bg/m0.png",
  "wg of archer/bg/m1.png",
  "wg of archer/bg/nf.png",
  "wg of archer/bg/ng.png",
  "wg of archer/bg/r0.png",
  "wg of archer/bg/s0.png",
  "wg of archer/bg/s1.png",
  "wg of archer/bg/s2.png",
  "wg of archer/bg/s3.png",
  "wg of archer/bg/spFx.png",
  "wg of archer/bg/t0.png",
  "wg of archer/bg/t1.png",
  "wg of archer/bg/t2.png",
  "wg of archer/bg/t3.png",
  "wg of archer/bg/t4.png",
  "wg of archer/bg/t5.png",
  "wg of archer/bg/tr.png",
  "wg of archer/bg/ui.png",
  "wg of archer/bg/v0.png",
  "wg of archer/bg/v1.png",
  "wg of archer/bg/vkC.png",
  "wg of archer/bg/vkG.png",
  "Profil/192.png",
  "Profil/512.png"
];

self.addEventListener("install", function (e) {
  e.waitUntil(
    caches.open(CACHE).then(function (c) {
      return Promise.all(ASSETS.map(function (u) {
        return c.add(new Request(u, { cache: "reload" })).catch(function () {});
      }));
    }).then(function () {
      return self.skipWaiting();
    })
  );
});

self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) {
        return k !== CACHE;
      }).map(function (k) {
        return caches.delete(k);
      }));
    }).then(function () {
      return self.clients.claim();
    })
  );
});

self.addEventListener("fetch", function (e) {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  const isImg = /\.(png|jpg|jpeg|webp|svg|ico)$/i.test(url.pathname);
  if (isImg) {
    e.respondWith(
      caches.match(req).then(function (hit) {
        if (hit) return hit;
        return fetch(req).then(function (res) {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then(function (c) { c.put(req, copy); });
          }
          return res;
        });
      })
    );
    return;
  }
  e.respondWith(
    fetch(req).then(function (res) {
      if (res && res.ok) {
        const copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(req, copy); });
      }
      return res;
    }).catch(function () {
      return caches.match(req).then(function (hit) {
        if (hit) return hit;
        if (req.mode === "navigate") return caches.match("index.html");
        return new Response("", { status: 504 });
      });
    })
  );
});
