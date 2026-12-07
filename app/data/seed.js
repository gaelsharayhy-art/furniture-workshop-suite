/**
 * سكربت إعادة تهيئة البيانات: npm run seed
 * يمسح كل التعديلات ويرجّع البيانات التجريبية الأصلية.
 */
const db = require('./db');

db.reset();
console.log('✅ تم ترجيع البيانات التجريبية (app/data/store/db.json)');
