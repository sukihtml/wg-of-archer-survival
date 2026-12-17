const CACHE = "wg-archer-v25";

const ASSETS = [
  "./",
  "index.html",
  "manifest.json",
  "wg of archer/style.css",
  "wg of archer/log.js",
  "wg of archer/gl2d.js",
  "wg of archer/core.js",
  "wg of archer/input.js",
  "wg of archer/particles.js",
  "wg of archer/player.js",
  "wg of archer/projectiles.js",
  "wg of archer/character.js",
  "wg of archer/wing-snow.js",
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
  "wg of archer/bg/Loading screen.mp4",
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

function rangeOf(range, size) {
  const m = /^bytes=(\d*)-(\d*)$/.exec(range.trim());
  if (!m || (m[1] === "" && m[2] === "")) return null;
  let start;
  let end;
  if (m[1] === "") {
    start = Math.max(size - parseInt(m[2], 10), 0);
    end = size - 1;
  } else {
    start = parseInt(m[1], 10);
    end = m[2] === "" ? size - 1 : Math.min(parseInt(m[2], 10), size - 1);
  }
  if (start > end || start >= size) return null;
  return { start: start, end: end };
}

function serveVideo(req) {
  return caches.match(req.url).then(function (hit) {
    if (!hit) return fetch(req);
    const range = req.headers.get("range");
    if (!range) return hit;
    return hit.blob().then(function (blob) {
      const size = blob.size;
      const r = rangeOf(range, size);
      if (!r) {
        return new Response("", {
          status: 416,
          headers: { "Content-Range": "bytes */" + size }
        });
      }
      return new Response(blob.slice(r.start, r.end + 1), {
        status: 206,
        statusText: "Partial Content",
        headers: {
          "Content-Type": hit.headers.get("Content-Type") || "video/mp4",
          "Content-Length": String(r.end - r.start + 1),
          "Content-Range": "bytes " + r.start + "-" + r.end + "/" + size
        }
      });
    });
  });
}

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
  if (/\.(mp4|webm)$/i.test(url.pathname)) {
    e.respondWith(serveVideo(req));
    return;
  }
  const isImg = /\.(png|jpg|jpeg|webp|svg|ico)$/i.test(url.pathname);
  if (isImg) {
    e.respondWith(
      caches.match(req).then(function (hit) {
        if (hit) return hit;
        return fetch(req).then(function (res) {
          if (res && res.status === 200) {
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
      if (res && res.status === 200) {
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
