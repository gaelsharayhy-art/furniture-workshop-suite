/**
 * ============================================================
 *  الطبقة الثالثة — طبقة البيانات (Data Tier)
 * ============================================================
 *  مسؤولية هذه الطبقة شيء واحد: تحفظ البيانات وترجّعها.
 *
 *  لا تعرف شيئًا عن HTTP، ولا عن Express، ولا عن شكل الواجهة.
 *  لو بكرة قررت تبدّل الملفات دي بـ SQLite أو MySQL، هتغيّر
 *  هذا الملف فقط، وباقي التطبيق يشتغل زي ما هو — وده بالظبط
 *  معنى "طبقات": كل طبقة تتكلم مع اللي جنبها بواجهة واضحة.
 *
 *  شكل التخزين: ملف JSON واحد اسمه store/db.json
 *  {
 *    counters: { customers: 8, orders: 14 },
 *    customers: [ { id, name, phone, ... } ],
 *    orders:    [ { id, code, customerId, ... } ]
 *  }
 */

const fs = require('fs');
const path = require('path');
const seed = require('./seed-data');

const STORE_DIR = path.join(__dirname, 'store');
const DB_FILE = path.join(STORE_DIR, 'db.json');

// نخلي نسخة من البيانات في الذاكرة، عشان مش نقرأ الملف مع كل طلب
let cache = null;

/** كتابة آمنة: نكتب في ملف مؤقت ثم نستبدل الأصلي (لو الكهربا قطعت في النص) */
function writeAtomic(data) {
  if (!fs.existsSync(STORE_DIR)) {
    fs.mkdirSync(STORE_DIR, { recursive: true });
  }
  const tmp = `${DB_FILE}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(data, null, 2), 'utf8');
  fs.renameSync(tmp, DB_FILE);
  cache = data;
}

/** تحميل البيانات: لو الملف مش موجود، ننشئه من البيانات التجريبية */
function load() {
  if (cache) return cache;
  if (!fs.existsSync(DB_FILE)) {
    writeAtomic(seed.build());
    return cache;
  }
  cache = JSON.parse(fs.readFileSync(DB_FILE, 'utf8'));
  return cache;
}

const db = {
  /** كل سجلات مجموعة (customers / orders) */
  all(collection) {
    return load()[collection];
  },

  /** سجل واحد بالرقم، أو null لو مش موجود */
  find(collection, id) {
    const numericId = Number(id);
    return load()[collection].find((row) => row.id === numericId) || null;
  },

  /** إضافة سجل جديد: الطبقة دي بس اللي بتحدد الـ id */
  insert(collection, record) {
    const state = load();
    state.counters[collection] = (state.counters[collection] || 0) + 1;
    const row = { id: state.counters[collection], ...record };
    state[collection].push(row);
    writeAtomic(state);
    return row;
  },

  /** تعديل سجل: نمرّر الحقول اللي عايزين نغيّرها بس */
  update(collection, id, changes) {
    const state = load();
    const row = state[collection].find((item) => item.id === Number(id));
    if (!row) return null;
    Object.assign(row, changes);
    writeAtomic(state);
    return row;
  },

  /** حذف سجل */
  remove(collection, id) {
    const state = load();
    const index = state[collection].findIndex((row) => row.id === Number(id));
    if (index === -1) return false;
    state[collection].splice(index, 1);
    writeAtomic(state);
    return true;
  },

  /** ترجيع البيانات التجريبية من الأول (npm run seed) */
  reset() {
    writeAtomic(seed.build());
    return cache;
  }
};

module.exports = db;
