# تطبيق ورشة الأثاث — الطبقات الثلاث

تطبيق صغير لإدارة طلبات ورشة أثاث (عملاء + طلبات + حالات)، مقسّم لثلاث
طبقات كل واحدة في مجلد مستقل.

```
app/
├── presentation/     الطبقة ١ — الواجهة
│   ├── index.html
│   ├── css/styles.css
│   ├── js/config.js      إعدادات (عنوان السيرفر + وضع البيانات)
│   ├── js/api.js         كل الاتصال بالـ API (تنفيذين: سيرفر / تجريبي)
│   ├── js/demo-data.js   بيانات المعاينة
│   ├── js/app.js         العرض والأحداث
│   └── assets/           الخطوط + الأيقونة
│
├── application/      الطبقة ٢ — منطق التطبيق
│   ├── server.js         نقطة التشغيل + خدمة ملفات الواجهة
│   ├── routes/           جدول المسارات
│   ├── controllers/      استقبال الطلب وتمريره للخدمة
│   ├── services/         قواعد العمل (المكان المهم)
│   ├── middleware/       التحقق + معالجة الأخطاء
│   └── package.json
│
└── data/             الطبقة ٣ — البيانات
    ├── db.js             طبقة الوصول للبيانات (repository)
    ├── seed-data.js      البيانات التجريبية
    ├── seed.js           إعادة التهيئة
    └── store/db.json     الملف الفعلي (بيتعمل تلقائيًا، مش مرفوع)
```

## مسار الطلب داخل التطبيق

```
المستخدم يضغط «حفظ الطلب»
   ↓  (presentation/js/app.js)
api.createOrder(...)                 ← presentation/js/api.js
   ↓  POST /api/orders
orders.routes.js                     ← المسار الصح
   ↓
orders.controller.js                 ← يقرأ req.body
   ↓
orders.service.js                    ← التحقق + حساب الإجمالي + كود الطلب
   ↓
data/db.js                           ← يحفظ في store/db.json
   ↑
الرد JSON  →  الواجهة تعرض رسالة وتحدّث الجدول
```

كل خطوة في السلسلة دي لها ملف. لو حصل خطأ، تعرف بالظبط فين.

## التشغيل

```bash
cd app/application
npm install
npm start
```

- الواجهة: <http://localhost:4000>
- الـ API: <http://localhost:4000/api/orders>
- فحص سريع: <http://localhost:4000/api/health>

## أين تكتب إيه؟

| عايز تعمل إيه | الملف |
| --- | --- |
| تضيف مسار API جديد | `application/routes/` + `application/controllers/` |
| تغيّر قاعدة عمل (مثلًا: خصم ٥٪ للعملاء القدام) | `application/services/` |
| تغيّر شكل التخزين (SQLite بدل JSON) | `data/db.js` بس |
| تغيّر شكل الواجهة | `presentation/css/` |
| تضيف شاشة أو فلتر | `presentation/index.html` + `presentation/js/app.js` |

## ملاحظات تعليمية

- **ما تثقش في المتصفح:** كل التحقق بيتكرر في السيرفر حتى لو الواجهة بتمنعه.
- **الحساب في السيرفر:** الإجمالي والكود وحالة الطلب كلها من السيرفر.
- **الأخطاء موحّدة:** أي خطأ متوقع بيترمي كـ `AppError` وبيرجع JSON فيه
  `error` بالعربي، والواجهة بتعرضه زي ما هو.
- **الملف بيتكتب بأمان:** `db.js` بيكتب في ملف مؤقت ثم يستبدل الأصلي،
  عشان ما يحصلش ملف نص-نص لو العملية اتقطعت.
