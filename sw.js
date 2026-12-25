// Service Worker — نظام كشف مديونية العملاء (GitHub Pages)
// نسخة حديثة مع كل تحديث: الصفحة لا تُخزَّن إطلاقًا
// وتُجلب من الشبكة دائمًا، ولا يُقدَّم كاش قديم أبدًا.
// عند تحديث index.html ارفع رقم CACHE ثم v7 وهكذا.
// v6 = إصدار 5.4 (المدير الرئيسي من إعدادات السكريبت + حقل PIN + إصلاح الدخول).
// v7 = إصدار 5.5 (حماية المدير الرئيسي + مناطق بعلامات صح + الإدارة للمدير وحده + ستايل oklch).
// v8 = إصدار 5.6 (مانيفست حقيقي للتثبيت على الشاشة الرئيسية + مسارات نسبية صحيحة).
// v10 = إصدار 5.8 (جدول بأعمدة جديدة + أسرع عرضًا).
// v11 = إصدار 5.9 (فرز بالضغط على رأس العمود + فلتر مبلغ + تحسين عرض القائمة).
// v12 = واجهة 6.2 (زر إعدادات واحد للمدير: مستخدمون/صلاحيات/رفع ملفات + شريط ملخص + بحث متعدد الكلمات).
// v13 = واجهة 6.3 (بطاقة مزامنة قيود: فحص ومقارنة + مزامنة يدوية + جدولة تلقائية).
// v19 = واجهة 6.5 (تصدير Excel بأعمدة منفصلة + زر طباعة ظاهر على الكمبيوتر والجوال).
// v20 = واجهة 6.6 (عرض سطور القيود اليدوية وصافيها في تقرير المزامنة).
// v21 = واجهة 6.7 (المستحق القديم من الرصيد النهائي لا الفواتير التاريخية).
// v17 = دفعة التأمين الأولى: كل الإجراءات POST + حساب مدير قابل للتغيير + سجل تدقيق.
// v25 = واجهة 6.11 (وصف فارغ بلا شرطة + تصميم هاتف متجاوب ديناميكي لكل النوافذ).
// v26 = واجهة 6.12 (إخفاء المرتجع الكامل وعلامة وصافي المرتجع الجزئي).
const CACHE = 'ar-cache-v27';
const ASSETS = ['./manifest.webmanifest', './icon-192.png', './icon-512.png'];

self.addEventListener('install', (e) => {
  // كل ملف على حدة: لو ملف واحد ناقص على GitHub لا يفشل تثبيت
  // الـ Service Worker كله (addAll كان يفشل ويُبقي النسخة القديمة)
  e.waitUntil(
    caches.open(CACHE)
      .then((c) => Promise.all(ASSETS.map((u) => c.add(u).catch(() => null))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return; // لا يخزّن طلبات Apps Script
  if (e.request.mode === 'navigate') {
    // الصفحة نفسها: من الشبكة فقط دائمًا — لا كاش إطلاقًا
    e.respondWith(fetch(e.request, { cache: 'no-store' }));
    return;
  }
  e.respondWith(
    caches.match(e.request).then((cached) => {
      if (cached) return cached;
      return fetch(e.request).then((net) => {
        // لا يُخزَّن إلا الرد السليم 200 — أبدًا لا تُحفظ صفحة 404
        if (net && net.ok) {
          const copy = net.clone();
          caches.open(CACHE).then((c) => c.put(e.request, copy));
        }
        return net;
      });
    })
  );
});
