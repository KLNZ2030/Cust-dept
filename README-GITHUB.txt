نظام كشف مديونية العملاء — ملفات GitHub Pages
=============================================
محتويات المجلد (ارفعها كلها في جذر المستودع):
  index.html            الواجهة كاملة (دخول باليوزرات + كشف + تصدير)
  manifest.webmanifest  ملف التثبيت "إضافة إلى الشاشة الرئيسية"
  sw.js                 يعمل دون اتصال (يخزّن الواجهة فقط)
  icon-192.png          أيقونة التطبيق (من لوجو كلنز)
  icon-512.png          أيقونة التطبيق كبيرة (من لوجو كلنز)
  klnz-logo.png         لوجو كلنز الكامل

خطوات الرفع على GitHub:
  1) GitHub ← New repository ← اسم مثل klnzAR ← Create.
  2) Add file ← Upload files ← اسحب كل ملفات هذا المجلد ← Commit.
  3) Settings ← Pages ← Build and deployment ← Deploy from a branch
     ← Branch: main — Folder: / (root) ← Save.
  4) بعد دقيقة افتح: https://klnz2030.github.io/klnzAR/

فين تعمل رابط exec (رابط البيانات):
  1) افتح ملف جوجل شيت "نظام مديونية العملاء".
  2) من القائمة: Extensions ← Apps Script.
  3) الصق ملف Code.gs (الإصدار 3) — وملف HTML باسم UploadDialog
     بمحتوى UploadDialog.txt (لزر الرفع من الكمبيوتر).
  4) شغّل الدالة setupSheets مرة واحدة (ستطلب الأذونات).
  5) من الأعلى: Deploy ← New deployment ← اختر النوع Web app.
  6) Execute as: Me — Who has access: Anyone — ثم Deploy.
  7) انسخ رابط Web app URL (ينتهي بـ /exec).
  8) ضع الرابط في ملف index.html في ثابت APPS_SCRIPT_URL أعلى الملف،
     ثم ارفع index.html مرة أخرى على GitHub.
  ملاحظة: بعد أي تعديل على Code.gs أعد النشر من:
  Deploy ← Manage deployments ← ✏️ ← Version: New version ← Deploy.

الدخول:
  افتح رابط الموقع ← سجّل دخولك (المدير التجريبي admin / 1234 —
  غيّرها فورًا من ورقة «المستخدمون») ← كل يوزر يرى مناطقه فقط.
  بدون رابط exec يعمل زر «دخول تجريبي» بالبيانات المضمّنة.
