/**
 * ============================================================
 *  إعدادات الواجهة
 * ============================================================
 *  هتغيّر حاجة هنا لو حبيت تربط الواجهة بسيرفر تاني.
 */

window.APP_CONFIG = {
  /**
   * عنوان السيرفر (طبقة التطبيق).
   * - محليًا: نفس الجهاز اللي شغال عليه السيرفر
   * - بعد النشر: رابط السيرفر الحقيقي، مثال:
   *   'https://my-workshop-api.onrender.com'
   */
  API_BASE_URL: 'http://localhost:4000',

  /**
   * مصدر البيانات:
   *   'auto'   → لو الصفحة مفتوحة من GitHub Pages أو من ملف مباشر،
   *              نستخدم بيانات تجريبية محفوظة في المتصفح (عشان
   *              المعاينة تشتغل من غير سيرفر).
   *   'server' → استخدم الـ API الحقيقي دايمًا.
   *   'demo'   → بيانات تجريبية دايمًا.
   *
   *  القواعد الحقيقية (حساب الإجمالي، ترتيب الحالات) موجودة في
   *  طبقة التطبيق. الوضع التجريبي نسخة مبسطة للمعاينة بس.
   */
  MODE: 'auto'
};

/**
 * نحدد الوضع النهائي مرة واحدة قبل ما باقي الملفات تشتغل.
 */
(function resolveMode() {
  const config = window.APP_CONFIG;
  if (config.MODE !== 'auto') {
    config.RESOLVED_MODE = config.MODE;
    return;
  }

  const isStaticHost =
    location.protocol === 'file:' ||
    location.hostname.endsWith('github.io') ||
    location.hostname.endsWith('gitlab.io') ||
    location.hostname.endsWith('netlify.app') ||
    location.hostname.endsWith('vercel.app');

  config.RESOLVED_MODE = isStaticHost ? 'demo' : 'server';
})();
