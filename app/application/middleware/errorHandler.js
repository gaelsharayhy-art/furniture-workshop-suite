/**
 * أخطاء التطبيق + معالج الأخطاء المركزي.
 *
 * الفكرة: أي مشكلة متوقعة (بيانات ناقصة، طلب مش موجود...)
 * بنرميها من أي مكان في الكود بالشكل ده:
 *    throw new AppError('العميل مش موجود', 404);
 * والمعالج هنا هو اللي بيحوّلها لرد JSON مفهوم للواجهة.
 */

class AppError extends Error {
  constructor(message, status = 400) {
    super(message);
    this.name = 'AppError';
    this.status = status;
  }
}

/** مسار مش موجود */
function notFound(req, res) {
  res.status(404).json({ error: 'المسار غير موجود', path: req.originalUrl });
}

/** معالج الأخطاء (لازم يكون آخر middleware) */
// eslint-disable-next-line no-unused-vars
function errorHandler(err, req, res, next) {
  const status = err.status || 500;

  if (status >= 500) {
    console.error('❌ خطأ في السيرفر:', err);
  }

  res.status(status).json({
    error: err.message || 'حصل خطأ غير متوقع',
    ...(status >= 500 ? { hint: 'راجع تيرمنال السيرفر لتفاصيل أكتر' } : {})
  });
}

module.exports = { AppError, notFound, errorHandler };
