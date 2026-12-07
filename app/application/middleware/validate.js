/**
 * أدوات تحقق صغيرة (Validation Helpers)
 * بنستخدمها في الـ services قبل ما نحفظ أي بيانات.
 *
 * القاعدة الذهبية: ما تثقش في البيانات الجاية من المتصفح أبدًا.
 * حتى لو الواجهة عندك بتمنع الإدخال الغلط، حد يقدر يبعت طلب
 * مباشرة للـ API بدون الواجهة.
 */

const { AppError } = require('./errorHandler');

/** التأكد إن الحقول المطلوبة موجودة ومش فاضية */
function requireFields(body, fields) {
  const missing = fields.filter((field) => {
    const value = body[field];
    return value === undefined || value === null || String(value).trim() === '';
  });

  if (missing.length > 0) {
    throw new AppError(`حقول مطلوبة ناقصة: ${missing.join('، ')}`, 422);
  }
}

/** تحويل قيمة لرقم موجب (مع رسالة عربية واضحة لو غلط) */
function toPositiveNumber(value, fieldLabel, { allowZero = false } = {}) {
  const num = Number(value);
  const valid = Number.isFinite(num) && (allowZero ? num >= 0 : num > 0);

  if (!valid) {
    throw new AppError(`${fieldLabel} لازم يكون رقم${allowZero ? ' صحيح' : ' أكبر من صفر'}`, 422);
  }
  return num;
}

/** التأكد إن القيمة واحدة من اختيارات محددة */
function oneOf(value, allowed, fieldLabel) {
  if (!allowed.includes(value)) {
    throw new AppError(`${fieldLabel} لازم يكون واحد من: ${allowed.join('، ')}`, 422);
  }
  return value;
}

/** تنظيف النص: شيل المسافات الزيادة */
function cleanText(value, maxLength = 300) {
  return String(value ?? '').trim().slice(0, maxLength);
}

module.exports = { requireFields, toPositiveNumber, oneOf, cleanText };
