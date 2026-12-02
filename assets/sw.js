/* কোরআন অ্যাপ — অফলাইন সার্ভিস ওয়ার্কার
   প্রথমবার অনলাইনে খুললেই পুরো অ্যাপটি (পেজ, কুরআনের ডেটা ফাইল, ফন্ট, ছবি)
   ফোনে ক্যাশ হয়ে যায় — এরপর ইন্টারনেট ছাড়াই সব পেজ চলবে: হোম, কুরআন পড়া,
   হাফেজি মুসহাফ, মুশাব্বাহ, ক্যালেন্ডার, যাকাত ও ফিতরা, কিবলা, তাসবিহ, দোয়া।
   অডিও ও নামাজের লাইভ API এই ক্যাশে আসে না — সেগুলোর নিজস্ব অফলাইন ব্যবস্থা আছে।

   আপডেটের নিয়ম: মূল ফাইলগুলোর একটিও ক্যাশ করা না গেলে নতুন সংস্করণটি চালুই
   হয় না — আগের ভালো সংস্করণটাই চলতে থাকে, তাই আপডেটের কারণে অফলাইন ভাঙে না।
   পুরনো ক্যাশও মোছা হয় কেবল তখনই, যখন নতুন ক্যাশে মূল পেজটি সত্যিই আছে। */
var SHELL_CACHE = "quran-app-shell-20261202-update33";
var APP_VERSION = "1.3.21";

/* অ্যাপের ভিতরের “আপডেট করুন” বোতাম থেকে বার্তা এলে অপেক্ষমাণ নতুন সংস্করণটি
   সাথে সাথে চালু হয় — এভাবেই ডাউনলোড করা অ্যাপের ভিতর থেকেই আপডেট প্রয়োগ হয় */
self.addEventListener("message", function (event) {
  if (event.data && event.data.type === "SKIP_WAITING") self.skipWaiting();
});
/* মূল ফাইল — এগুলো ছাড়া অ্যাপ অফলাইনে চলবে না, তাই একটি না পেলেও ইনস্টল ব্যর্থ */
var CORE_FILES = [
  "../index.html",
  "./quran-ar.js",
  "./quran-bn.js",
  "./quran-hafizi.js",
  "./SutonnyMJ-Regular.woff2",
  "./SutonnyMJ-Bold.woff2",
  "./DigitalKhattIndoPak.ttf",
  "./manifest.webmanifest"
];
/* বাকি ফাইল — না পেলেও অ্যাপ চলবে, পরে নেটওয়ার্ক থেকে এসে ক্যাশে যোগ হবে */
var EXTRA_FILES = [
  "./quran-cover.jpg",
  "./icon.png",
  "./icon-192.png",
  "./icon-maskable.png"
];

/* একটি ফাইল এনে ক্যাশে রাখা। রিডাইরেক্ট হওয়া উত্তর ক্যাশে রাখলে অফলাইনে পেজ
   খুলতে গিয়ে ব্রাউজার আটকে যায় — তাই রিডাইরেক্ট হলে শেষ ঠিকানা থেকে আবার আনা হয়। */
function fetchAndPut(cache, url) {
  return fetch(url, { cache: "reload" }).then(function (resp) {
    if (!resp || !resp.ok) throw new Error("shell fetch failed: " + url);
    if (resp.redirected) {
      return fetch(resp.url, { cache: "reload" }).then(function (r2) {
        if (!r2 || !r2.ok || r2.redirected) throw new Error("shell fetch failed: " + url);
        return cache.put(url, r2);
      });
    }
    return cache.put(url, resp);
  });
}

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(SHELL_CACHE).then(function (cache) {
      /* মূল ফাইলগুলো — একটি ব্যর্থ হলেই পুরো ইনস্টল ব্যর্থ, আগের সংস্করণ চালু থাকে */
      return Promise.all(CORE_FILES.map(function (url) { return fetchAndPut(cache, url); }))
        .then(function () {
          /* খোলসের মূল পেজটি ডিরেক্টরি ঠিকানাতেও ক্যাশ রাখা */
          return fetchAndPut(cache, "../").catch(function () {});
        })
        .then(function () {
          return Promise.all(EXTRA_FILES.map(function (url) {
            return fetchAndPut(cache, url).catch(function () {});
          }));
        });
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.open(SHELL_CACHE).then(function (cache) {
      /* নতুন ক্যাশে মূল পেজটি সত্যিই আছে কিনা যাচাই — থাকলেই কেবল পুরনো ক্যাশ মোছা হয়,
         না থাকলে পুরনো ক্যাশটাই থেকে যায় যাতে অফলাইন চালু থাকে */
      return cache.match("../index.html").then(function (hit) {
        if (!hit) return null;
        return caches.keys().then(function (keys) {
          return Promise.all(keys.map(function (k) {
            if (k !== SHELL_CACHE && k.indexOf("quran-app-shell-") === 0) return caches.delete(k);
          }));
        });
      });
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function (event) {
  var req = event.request;
  if (req.method !== "GET") return;
  var url;
  try { url = new URL(req.url); } catch (e) { return; }

  /* গুগল ফন্ট — একবার লোড হলেই ক্যাশ থেকে চলবে (অফলাইনে আরবি ফন্ট ঠিক থাকবে) */
  if (url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com") {
    event.respondWith(
      caches.open(SHELL_CACHE).then(function (cache) {
        return cache.match(req).then(function (hit) {
          if (hit) return hit;
          return fetch(req).then(function (resp) {
            if (resp && (resp.status === 200 || resp.type === "opaque")) {
              cache.put(req, resp.clone());
            }
            return resp;
          });
        });
      })
    );
    return;
  }

  /* বাইরের বাকি সব অনুরোধ (অডিও CDN, নামাজের API) — সার্ভিস ওয়ার্কার ছোঁবে না,
     সেগুলোর নিজস্ব অফলাইন ফলব্যাক অ্যাপের ভেতরেই আছে */
  if (url.origin !== self.location.origin) return;

  /* পেজ খোলার অনুরোধ (ন্যাভিগেশন) — ঠিকানা যেভাবেই লেখা হোক (শেষে / থাকুক বা
     index.html থাকুক, সাথে বাড়তি চিহ্ন থাকুক), অফলাইনে ক্যাশের মূল পেজটিই ফেরত
     যায়, যাতে কোনো ঠিকানা থেকেই অ্যাপ খুলতে গিয়ে ব্রাউজারের এরর পেজ না আসে */
  if (req.mode === "navigate") {
    event.respondWith(
      caches.open(SHELL_CACHE).then(function (cache) {
        return cache.match(req, { ignoreSearch: true }).then(function (hit) {
          if (hit) return hit;
          return cache.match("../index.html").then(function (h2) {
            return h2 || cache.match("../");
          });
        }).then(function (hit) {
          var network = fetch(req).then(function (resp) {
            if (resp && resp.status === 200 && !resp.redirected) cache.put(req, resp.clone());
            return resp;
          }).catch(function () { return hit; });
          return hit || network;
        });
      })
    );
    return;
  }

  /* নিজের বাকি ফাইল — আগে ক্যাশ, পেছনে নেটওয়ার্ক থেকে হালনাগাদ */
  event.respondWith(
    caches.open(SHELL_CACHE).then(function (cache) {
      return cache.match(req, { ignoreSearch: true }).then(function (hit) {
        var network = fetch(req).then(function (resp) {
          if (resp && resp.status === 200) cache.put(req, resp.clone());
          return resp;
        }).catch(function () { return hit; });
        return hit || network;
      });
    })
  );
});
