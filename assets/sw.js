/* কোরআন অ্যাপ — অনলাইন সংস্করণ (অফলাইন ক্যাশ তুলে দেওয়া হলো)
   খোলসের নাম: quran-app-shell-20261225-online84 · সংস্করণ 1.3.72

   আগে এই ফাইলটি পুরো অ্যাপ ফোনে ক্যাশ করে অফলাইন চালাত — তাতেই ধীর নেটে
   অ্যাপ আটকে যাওয়া / বের হয়ে যাওয়া / "Something went wrong" দেখানোর
   ঝামেলা হচ্ছিল। এখন অ্যাপ আগের ভালো চলা অবস্থায় ফিরিয়ে দেওয়া হয়েছে:
   সব ফিচার (মুশাব্বাহ, পারা+পৃষ্ঠা, ডিরেক্ট আয়াত, মাইক্রোফোন) অনলাইনে
   চলে, কোনো অফলাইন ক্যাশ বসে না।

   এই ফাইলটি এখন শুধু পুরনো অফলাইন ব্যবস্থা পরিষ্কার করে: আগের সার্ভিস
   ওয়ার্কারের খোলস-ক্যাশ মুছে নিজেকে সরিয়ে দেয়, যাতে ফোনে পুরনো পেজ
   আটকে না থাকে। এখানে কোনো fetch হ্যান্ডলার নেই — সব অনুরোধ সরাসরি
   নেটওয়ার্ক থেকেই আসে। ডাউনলোড করা অডিওর ক্যাশ (quran-surah-audio-v1)
   ছোঁয়া হয় না। */
self.addEventListener("install", function () {
  self.skipWaiting();
});
self.addEventListener("message", function (event) {
  if (event.data && event.data.type === "SKIP_WAITING") self.skipWaiting();
});
self.addEventListener("activate", function (event) {
  event.waitUntil(
    self.clients.claim().catch(function () {}).then(function () {
      return caches.keys();
    }).then(function (keys) {
      return Promise.all(keys.map(function (k) {
        if (k.indexOf("quran-app-shell-") === 0) return caches.delete(k);
      }));
    }).catch(function () {}).then(function () {
      return self.registration.unregister();
    }).catch(function () {})
  );
});
