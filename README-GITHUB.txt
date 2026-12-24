نظام كشف مديونية العملاء — ملفات GitHub Pages
=============================================

محتويات المستودع (في الجذر):
  index.html            الواجهة كاملة
  manifest.webmanifest  ملف التثبيت «إضافة إلى الشاشة الرئيسية»
  sw.js                 Service Worker (يخزّن أيقونات التثبيت فقط،
                        والصفحة نفسها تُجلب من الشبكة دائمًا)
  icon-192.png          أيقونة التطبيق
  icon-512.png          أيقونة التطبيق كبيرة
  klnz-logo.png         لوجو كلنز

النشر:
  Settings ← Pages ← Build and deployment ← Deploy from a branch
  ← Branch: main — Folder: / (root) ← Save.

مصدر البيانات:
  الواجهة تتصل بخادم Google Apps Script مرتبط بملف Google Sheets
  خاص بالشركة. رابط الخادم مضبوط داخل index.html في ثابت
  APPS_SCRIPT_URL. لا توجد أي بيانات عملاء أو كلمات مرور في هذا
  المستودع، وكل إجراءات الواجهة تتم عبر POST بعد تسجيل الدخول،
  والبيانات تُرشَّح في الخادم حسب مناطق كل مستخدم.

تحديث الواجهة:
  ارفع index.html وsw.js الجديدين مكان القديمين (Upload files ثم
  Commit). عند تغيير index.html ارفع رقم نسخة الكاش في sw.js
  حتى تصل النسخة الجديدة لكل الأجهزة.
