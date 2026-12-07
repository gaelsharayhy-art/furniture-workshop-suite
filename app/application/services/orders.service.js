/**
 * ============================================================
 *  خدمة الطلبات — قلب قواعد العمل (Business Logic)
 * ============================================================
 *  كل قواعد الشغل بتتكتب هنا، مش في الـ routes ولا في الواجهة.
 *  السبب: لو بكرة عملت تطبيق موبايل، هيستخدم نفس القواعد دي.
 *
 *  قواعد موجودة في الملف ده:
 *   - الطلب لازم يكون لعميل موجود فعلًا.
 *   - الإجمالي = الكمية × سعر الوحدة (السيرفر هو اللي بيحسبه).
 *   - الحالة بتتحرك في اتجاه واحد: جديد ← قيد التنفيذ ← جاهز ← مسلّم.
 *   - مفيش رجوع لورا، والملغي ما ينفعش يتحرك تاني.
 */

const db = require('../../data/db');
const { AppError } = require('../middleware/errorHandler');
const { requireFields, toPositiveNumber, oneOf, cleanText } = require('../middleware/validate');

/** الحالات المسموح بيها */
const STATUSES = ['new', 'in_progress', 'ready', 'delivered', 'cancelled'];

/** من أي حالة نقدر نروح لأي حالة */
const STATUS_FLOW = {
  new: ['in_progress', 'cancelled'],
  in_progress: ['ready', 'cancelled'],
  ready: ['delivered', 'cancelled'],
  delivered: [],
  cancelled: []
};

/** أقسام الورشة */
const CATEGORIES = ['موبيليا', 'تنجيد', 'ستائر', 'مراتب'];

/** نضيف اسم العميل لكل طلب عشان الواجهة ما تحتاجش تطلبه لوحدها */
function withCustomerName(order) {
  const customer = db.find('customers', order.customerId);
  return {
    ...order,
    customerName: customer ? customer.name : 'عميل محذوف',
    customerPhone: customer ? customer.phone : ''
  };
}

/** قائمة الطلبات، مع فلترة اختيارية بالحالة وبحث بالاسم/الكود */
function list({ status, q } = {}) {
  let rows = db.all('orders').map(withCustomerName);

  if (status && status !== 'all') {
    oneOf(status, STATUSES, 'الحالة');
    rows = rows.filter((order) => order.status === status);
  }

  if (q && String(q).trim()) {
    const term = String(q).trim().toLowerCase();
    rows = rows.filter((order) =>
      [order.code, order.item, order.customerName, order.category]
        .join(' ')
        .toLowerCase()
        .includes(term)
    );
  }

  // الأحدث الأول
  return rows.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

function getById(id) {
  const order = db.find('orders', id);
  if (!order) throw new AppError('الطلب مش موجود', 404);
  return withCustomerName(order);
}

/** إنشاء طلب جديد */
function create(payload = {}) {
  requireFields(payload, ['customerId', 'item', 'category', 'quantity', 'unitPrice']);

  const customer = db.find('customers', payload.customerId);
  if (!customer) throw new AppError('العميل المحدد مش موجود', 422);

  const quantity = toPositiveNumber(payload.quantity, 'الكمية');
  const unitPrice = toPositiveNumber(payload.unitPrice, 'سعر الوحدة', { allowZero: true });
  const category = oneOf(cleanText(payload.category, 20), CATEGORIES, 'القسم');

  const now = new Date().toISOString();
  const order = db.insert('orders', {
    code: '', // هيتحدد بعد ما نعرف الـ id
    customerId: Number(payload.customerId),
    item: cleanText(payload.item, 200),
    category,
    quantity,
    unitPrice,
    total: quantity * unitPrice, // الحساب هنا، مش في الواجهة
    status: 'new',
    dueDate: payload.dueDate ? cleanText(payload.dueDate, 10) : '',
    notes: cleanText(payload.notes, 500),
    createdAt: now,
    updatedAt: now
  });

  // كود الطلب بيتولد من الـ id: ORD-1001, ORD-1002...
  return db.update('orders', order.id, { code: `ORD-${1000 + order.id}` });
}

/** تعديل بيانات طلب (من غير تغيير حالته — للحالة فيه دالة لوحدها) */
function update(id, payload = {}) {
  const current = db.find('orders', id);
  if (!current) throw new AppError('الطلب مش موجود', 404);

  const changes = { updatedAt: new Date().toISOString() };

  if (payload.customerId !== undefined) {
    if (!db.find('customers', payload.customerId)) throw new AppError('العميل المحدد مش موجود', 422);
    changes.customerId = Number(payload.customerId);
  }
  if (payload.item !== undefined) changes.item = cleanText(payload.item, 200);
  if (payload.category !== undefined) changes.category = oneOf(payload.category, CATEGORIES, 'القسم');
  if (payload.quantity !== undefined) changes.quantity = toPositiveNumber(payload.quantity, 'الكمية');
  if (payload.unitPrice !== undefined) {
    changes.unitPrice = toPositiveNumber(payload.unitPrice, 'سعر الوحدة', { allowZero: true });
  }
  if (payload.dueDate !== undefined) changes.dueDate = cleanText(payload.dueDate, 10);
  if (payload.notes !== undefined) changes.notes = cleanText(payload.notes, 500);

  // لو الكمية أو السعر اتغيروا، نعيد حساب الإجمالي
  const quantity = changes.quantity ?? current.quantity;
  const unitPrice = changes.unitPrice ?? current.unitPrice;
  changes.total = quantity * unitPrice;

  return db.update('orders', id, changes);
}

/** تغيير حالة الطلب مع احترام ترتيب الحالات */
function changeStatus(id, status) {
  const current = db.find('orders', id);
  if (!current) throw new AppError('الطلب مش موجود', 404);

  oneOf(status, STATUSES, 'الحالة');

  const allowed = STATUS_FLOW[current.status] || [];
  if (!allowed.includes(status)) {
    throw new AppError(
      `مش مسموح ننقل الطلب من "${current.status}" لـ "${status}"`,
      409
    );
  }

  return db.update('orders', id, { status, updatedAt: new Date().toISOString() });
}

function remove(id) {
  const order = db.find('orders', id);
  if (!order) throw new AppError('الطلب مش موجود', 404);
  db.remove('orders', id);
  return { deleted: true, id: Number(id) };
}

module.exports = {
  STATUSES,
  STATUS_FLOW,
  CATEGORIES,
  list,
  getById,
  create,
  update,
  changeStatus,
  remove
};
