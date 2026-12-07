/**
 * ============================================================
 *  الطبقة الثانية — منطق التطبيق (Application Tier)
 * ============================================================
 *  سيرفر صغير بـ Node.js + Express بيعمل ثلاث حاجات:
 *    ١. يستقبل طلبات HTTP من الواجهة (طبقة العرض)
 *    ٢. يطبّق قواعد العمل (validation، حساب الإجمالي، ترتيب الحالات)
 *    ٣. يقرأ ويكتب في طبقة البيانات (app/data)
 *
 *  التشغيل:
 *    cd app/application
 *    npm install
 *    npm start
 *  بعدها افتح: http://localhost:4000
 */

const path = require('path');
const express = require('express');

const ordersRoutes = require('./routes/orders.routes');
const customersRoutes = require('./routes/customers.routes');
const statsRoutes = require('./routes/stats.routes');
const { notFound, errorHandler } = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 4000;

/* ------------------------------------------------------------
 * ١) قراءة جسم الطلب بصيغة JSON
 * ---------------------------------------------------------- */
app.use(express.json());

/* ------------------------------------------------------------
 * ٢) CORS — السماح للواجهة بالاتصال بالسيرفر
 *    مهم لو نشرت الواجهة على GitHub Pages والسيرفر في مكان تاني.
 * ---------------------------------------------------------- */
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Headers', 'Content-Type');
  res.header('Access-Control-Allow-Methods', 'GET,POST,PUT,PATCH,DELETE,OPTIONS');
  if (req.method === 'OPTIONS') return res.sendStatus(204);
  return next();
});

/* ------------------------------------------------------------
 * ٣) تسجيل بسيط للطلبات في التيرمنال (مفيد وأنت بتتعلم)
 * ---------------------------------------------------------- */
app.use((req, res, next) => {
  console.log(`${new Date().toLocaleTimeString('ar-EG')}  ${req.method} ${req.originalUrl}`);
  next();
});

/* ------------------------------------------------------------
 * ٤) مسار فحص سريع: لو رجع { ok: true } يبقى السيرفر شغال
 * ---------------------------------------------------------- */
app.get('/api/health', (req, res) => {
  res.json({ ok: true, service: 'furniture-workshop-api', time: new Date().toISOString() });
});

/* ------------------------------------------------------------
 * ٥) مسارات الـ API — كل مورد (resource) في ملف لوحده
 * ---------------------------------------------------------- */
app.use('/api/orders', ordersRoutes);
app.use('/api/customers', customersRoutes);
app.use('/api/stats', statsRoutes);

/* ------------------------------------------------------------
 * ٦) طبقة العرض: نفس السيرفر بيقدّم ملفات الواجهة كملفات ثابتة
 *    (في الإنتاج ممكن الواجهة تتقدم من GitHub Pages والسيرفر لوحده)
 * ---------------------------------------------------------- */
const presentationDir = path.join(__dirname, '..', 'presentation');
app.use(express.static(presentationDir));

/* ------------------------------------------------------------
 * ٧) معالجة الأخطاء: مسار مش موجود + أي خطأ غير متوقع
 * ---------------------------------------------------------- */
app.use(notFound);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log('');
  console.log('  ✅ تطبيق ورشة الأثاث شغال');
  console.log(`  🌐 الواجهة:      http://localhost:${PORT}`);
  console.log(`  🔌 الـ API:      http://localhost:${PORT}/api/orders`);
  console.log(`  🩺 فحص سريع:     http://localhost:${PORT}/api/health`);
  console.log('');
});
