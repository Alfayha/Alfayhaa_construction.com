// عامل خدمة بسيط حتى يُثبَّت البرنامج على الشاشة. لا يحفظ نسخاً قديمة: كل فتح يجلب أحدث نسخة من الإنترنت.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  if (e.request.mode !== "navigate") return;
  e.respondWith(
    fetch(e.request, { cache: "no-cache" }).catch(() => new Response(
      '<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>الفيحاء</title></head>' +
      '<body style="font-family:sans-serif;text-align:center;padding:60px 20px;background:#F6F4F1;color:#222">' +
      '<h2 style="color:#C9480C">لا يوجد اتصال بالإنترنت</h2><p>تأكد من الإنترنت ثم اضغط «إعادة المحاولة».</p>' +
      '<button onclick="location.reload()" style="padding:12px 24px;font-size:16px;border:0;border-radius:8px;background:#C9480C;color:#fff">إعادة المحاولة</button></body></html>',
      { headers: { "Content-Type": "text/html; charset=utf-8" } }
    ))
  );
});
