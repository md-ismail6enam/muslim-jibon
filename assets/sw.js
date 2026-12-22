/* কোরআন অ্যাপ — অফলাইন সার্ভিস ওয়ার্কার
   প্রথমবার অনলাইনে খুললেই পুরো অ্যাপটি (পেজ, কুরআনের ডেটা ফাইল, ফন্ট, ছবি)
   ফোনে ক্যাশ হয়ে যায় — এরপর ইন্টারনেট ছাড়াই সব পেজ চলবে: হোম, কুরআন পড়া,
   হাফেজি মুসহাফ, মুশাব্বাহ (পারা+পৃষ্ঠা ও ডিরেক্ট আয়াত টিক-মার্কসহ), ক্যালেন্ডার,
   যাকাত ও ফিতরা, কিবলা, তাসবিহ, দোয়া। ভয়েস সার্চও অফলাইনে চলবে — আরবি
   ভয়েস প্যাক একবার ফোনে নামলেই শোনা ফোনের ভিতরেই হয় (পেজের কোডে ব্যবস্থা)।
   অডিও ও নামাজের লাইভ API এই ক্যাশে আসে না — সেগুলোর নিজস্ব অফলাইন ব্যবস্থা আছে।

   আপডেটের নিয়ম: মূল ফাইলগুলোর একটিও ক্যাশ করা না গেলে নতুন সংস্করণটি চালুই
   হয় না — আগের ভালো সংস্করণটাই চলতে থাকে, তাই আপডেটের কারণে অফলাইন ভাঙে না।
   পুরনো ক্যাশও মোছা হয় কেবল তখনই, যখন নতুন ক্যাশে মূল পেজটি সত্যিই আছে। */
var SHELL_CACHE = "quran-app-shell-20261222-update64";
var APP_VERSION = "1.3.52";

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
  "./dua-data.js",
  "./qa-data.js",
  "./name-data.js",
  "./SutonnyMJ-Regular.woff2",
  "./SutonnyMJ-Bold.woff2",
  "./DigitalKhattIndoPak.ttf",
  "./manifest.webmanifest"
];
/* বাকি ফাইল — না পেলেও অ্যাপ চলবে, পরে নেটওয়ার্ক থেকে এসে ক্যাশে যোগ হবে */
var EXTRA_FILES = [
  "./quran-cover.jpg",
  "./favicon-32.png",
  "./icon.png",
  "./icon-192.png",
  "./icon-maskable.png",
  "./icon.webp"
];

/* গুগল ফন্ট — ইনস্টলের সময়ই CSS ও তার ভিতরের সব ফন্ট ফাইল ক্যাশে রাখা হয়,
   যাতে প্রথমবার অনলাইনে খোলার পর থেকেই অফলাইনে আরবি/বাংলা ফন্ট ঠিক থাকে
   (আগে ফন্ট ক্যাশ হতো কেবল দ্বিতীয়বার খোলার পর থেকে)। ফন্ট না এলে অ্যাপের
   নিজের ফন্টেই সব চলবে — তাই ব্যর্থ হলে ইনস্টল আটকায় না। */
var GOOGLE_FONTS_CSS = "https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;500;600;700&family=Amiri+Quran&family=Scheherazade+New:wght@400;700&family=Noto+Nastaliq+Urdu:wght@400;600;700&display=swap";
function cacheGoogleFonts(cache) {
  return fetch(GOOGLE_FONTS_CSS).then(function (resp) {
    if (!resp || !resp.ok) throw new Error("fonts css failed");
    var copy = resp.clone();
    return cache.put(GOOGLE_FONTS_CSS, resp).then(function () { return copy.text(); });
  }).then(function (css) {
    var urls = [], m, re = /url\((https:[^)]+)\)/g;
    while ((m = re.exec(css)) !== null) {
      if (urls.indexOf(m[1]) === -1) urls.push(m[1]);
    }
    return Promise.all(urls.map(function (u) {
      return fetch(u).then(function (r) {
        if (r && (r.status === 200 || r.type === "opaque")) return cache.put(u, r);
      }).catch(function () {});
    }));
  }).catch(function () {});
}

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
        })
        .then(function () { return cacheGoogleFonts(cache); });
    })
    /* এখানে নিজে থেকে skipWaiting করা হয় না — আগে নতুন ওয়ার্কার ইনস্টল
       হলেই সাথে সাথে চালু হয়ে পেজ রিলোড করিয়ে দিত, আর আপডেটের অন্য
       পথের সাথে মিলে বারবার রিলোড হতে হতে অ্যাপ থেকে বেরিয়ে যেত।
       এখন নতুন সংস্করণ অপেক্ষায় থাকে; অ্যাপের আপডেট ব্যবস্থা (অটো বা
       “এখনই আপডেট করুন” বোতাম) SKIP_WAITING বার্তা পাঠালেই কেবল চালু
       হয় — প্রথম ইনস্টলে অপেক্ষা ছাড়াই চালু হয়, আগের মতোই। */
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

  /* সংস্করণ-যাচাইয়ের ফাইল (version.js) আর নিজে (sw.js) কখনোই ক্যাশ থেকে দেওয়া
     হয় না — ক্যাশে পড়ে থাকা পুরনো version.js পড়লেই আপডেট যাচাই চিরকাল পুরনো
     সংস্করণ দেখে “সর্বশেষ সংস্করণে আছে” বলে দিত, ফলে নতুন আপডেট কখনোই ধরা
     পড়ত না। এই দুটি ফাইল সবসময় সরাসরি নেটওয়ার্ক থেকেই আসে। */
  if (/\/(version|sw)\.js$/.test(url.pathname)) return;

  /* পেজ খোলার অনুরোধ (ন্যাভিগেশন) — ঠিকানা যেভাবেই লেখা হোক (শেষে / থাকুক বা
     index.html থাকুক, সাথে বাড়তি চিহ্ন থাকুক), অফলাইনে ক্যাশের মূল পেজটিই ফেরত
     যায়, যাতে কোনো ঠিকানা থেকেই অ্যাপ খুলতে গিয়ে ব্রাউজারের এরর পেজ না আসে */
  if (req.mode === "navigate") {
    event.respondWith(
      caches.open(SHELL_CACHE).then(function (cache) {
        var cached = cache.match(req, { ignoreSearch: true }).then(function (hit) {
          if (hit) return hit;
          return cache.match("../index.html").then(function (h2) {
            return h2 || cache.match("../");
          });
        });
        /* আগে নেটওয়ার্ক, পরে ক্যাশ: অনলাইনে অ্যাপ খুললেই সার্ভারের সবচেয়ে নতুন
           পেজটাই আসে — নতুন সংস্করণ প্রকাশ হলেই তা নিজে থেকে পৌঁছে যায় (আগে
           ক্যাশের পুরনো পেজটাই আগে দেওয়া হতো, তাই ইনস্টল করা কপিতে আপডেট
           পৌঁছাত না)। পাওয়া নতুন পেজটি ক্যাশেও রেখে দেওয়া হয়, আর নেটওয়ার্ক
           ব্যর্থ হলে বা অফলাইনে থাকলে ক্যাশের পেজটাই চলে — অফলাইন আগের মতোই।
           তবে ধীর নেটে নেটওয়ার্কের জন্য অনন্ত অপেক্ষা নয়: সাড়ে তিন সেকেন্ডে
           পেজ না এলে ক্যাশের পেজটাই সাথে সাথে খুলে যায় (নেটওয়ার্কের উত্তর
           পেছনে এসে ক্যাশ হালনাগাদ করে দেয়) — নইলে ধীর নেটে অ্যাপ খুলতেই
           আটকে গিয়ে "Something went wrong" দেখাত। */
        var network = fetch(req).then(function (resp) {
          if (resp && resp.ok && !resp.redirected) {
            cache.put(req, resp.clone());
            cache.put("../index.html", resp.clone());
            return resp;
          }
          if (resp && resp.ok && resp.redirected) {
            /* রিডাইরেক্ট হওয়া উত্তর সরাসরি পেজ-খোলার অনুরোধে ফেরত দিলে
               ব্রাউজার পেজটাই খুলতে পারে না (এরর এসে অ্যাপ থেকে বেরিয়ে
               যেতে হয়) — তাই শেষ ঠিকানা থেকে আবার এনে সেটাই দেওয়া হয় */
            return fetch(resp.url).then(function (r2) {
              if (r2 && r2.ok && !r2.redirected) {
                cache.put("../index.html", r2.clone());
                return r2;
              }
              return cached.then(function (hit) { return hit || r2; });
            }).catch(function () { return cached; });
          }
          return cached.then(function (hit) { return hit || resp; });
        }).catch(function () { return cached; });
        var slow = new Promise(function (resolve) {
          setTimeout(function () { resolve(null); }, 3500);
        });
        return Promise.race([network, slow]).then(function (resp) {
          if (resp) return resp;
          return cached.then(function (hit) { return hit || network; });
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
