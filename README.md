# جرد ACROW — جرد المنتجات بالـ QR

ملفات المشروع: `index.html` (التطبيق) · `firebase-config.js` (إعدادات قاعدة البيانات) · `manifest.webmanifest` + `sw.js` + `icon-*.png` (تثبيته كتطبيق وعمله بدون نت) · `firestore.rules` (قواعد قاعدة البيانات).

## أولًا: رفعه على GitHub
1. فك ضغط الملف (GitHub لا يفك الـ zip). 
2. github.com ← سجّل دخول ← **New repository** ← الاسم مثلًا `acrow-inventory` ← Public ← Create.
3. اضغط **uploading an existing file** ← اسحب **كل الملفات** (مش الفولدر) ← Commit changes.
   تأكد إن `index.html` و `sw.js` ظاهرين في الصفحة الرئيسية للـ repository.
4. **Settings ← Pages ← Source: Deploy from a branch ← Branch: main / (root) ← Save.**
5. بعد دقيقة أو اتنين الرابط هيظهر: `https://USERNAME.github.io/acrow-inventory/` — ده رابط التطبيق.

## ثانيًا: قاعدة بيانات Firebase (مجانية)
6. console.firebase.google.com ← **Create a project** ← اسم المشروع ← عطّل Google Analytics ← Create.
7. من القائمة: **Build ← Firestore Database ← Create database** ← اختار أقرب موقع ← **Start in production mode** ← Enable.
8. تبويب **Rules** ← امسح الموجود والصق محتوى `firestore.rules` ← **Publish**.
9. ⚙️ **Project settings ← General ← Your apps ← أيقونة `</>`** ← سمّي التطبيق ← Register app ← انسخ `firebaseConfig`.
10. في GitHub افتح `firebase-config.js` ← ✏️ Edit ← استبدل `null` بالإعدادات بالشكل الموضح بالمثال ← Commit changes.
11. افتح رابط التطبيق: الشارة أعلى الشاشة لازم تبقى **🟢 متصل · مزامنة فورية**. أول فتح بيرفع الـ 184 منتج تلقائيًا.

## ثالثًا: تثبيته كتطبيق على الموبايل
- **Android (Chrome):** افتح الرابط ← ⋮ ← **Install app / تثبيت التطبيق** (أو Add to Home screen).
- **iPhone (Safari فقط):** افتح الرابط ← زر المشاركة ← **Add to Home Screen**.
هيظهر بأيقونة ACROW وبيفتح بدون شريط المتصفح، ويشتغل أوفلاين ويرفع الجرد لما النت يرجع.

## رابعًا: طريقة التشغيل
1. الإدارة (`120120`) ← **استيراد من Excel** لو في منتجات إضافية.
2. **طباعة QR على A4** ← اطبع الملصقات (A4 · مقياس 100% · بدون هوامش) والصقها على المنتجات.
3. العمال يفتحوا التطبيق ← امسح QR ← الكمية ← إضافة. اللوحة تعرض الإجمالي لحظيًا على كل الأجهزة.

## ملاحظات
- لو عدّلت ملفات الموقع بعد التثبيت، ارفع رقم `V` في `sw.js` (مثلًا `acrow-v2`) عشان الأجهزة تاخد النسخة الجديدة.
- كلمة مرور الإدارة داخل الكود ومناسبة للاستخدام الداخلي فقط. وقواعد Firestore الحالية تسمح لأي شخص معه الرابط بالقراءة والكتابة؛ لا تنشر الرابط خارج الفريق.
- الكاميرا تحتاج https، وGitHub Pages بيوفره تلقائيًا.
