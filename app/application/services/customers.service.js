/**
 * ============================================================
 *  خدمة العملاء
 * ============================================================
 *  قاعدة مهمة هنا: مينفعش نحذف عميل عنده طلبات،
 *  لأن ده هيخلي طلباته بلا صاحب. الحل: يا نحذف طلباته الأول،
 *  يا نحتفظ بيه.
 */

const db = require('../../data/db');
const { AppError } = require('../middleware/errorHandler');
const { requireFields, cleanText } = require('../middleware/validate');

/** قائمة العملاء + عدد طلبات كل عميل وإجمالي مشترياته */
function list({ q } = {}) {
  const orders = db.all('orders');

  let rows = db.all('customers').map((customer) => {
    const customerOrders = orders.filter((order) => order.customerId === customer.id);
    const totalSpent = customerOrders
      .filter((order) => order.status !== 'cancelled')
      .reduce((sum, order) => sum + order.total, 0);

    return {
      ...customer,
      ordersCount: customerOrders.length,
      totalSpent
    };
  });

  if (q && String(q).trim()) {
    const term = String(q).trim().toLowerCase();
    rows = rows.filter((customer) =>
      [customer.name, customer.phone, customer.city].join(' ').toLowerCase().includes(term)
    );
  }

  return rows.sort((a, b) => a.name.localeCompare(b.name, 'ar'));
}

function getById(id) {
  const customer = db.find('customers', id);
  if (!customer) throw new AppError('العميل مش موجود', 404);

  const orders = db.all('orders').filter((order) => order.customerId === customer.id);
  return { ...customer, orders };
}

function create(payload = {}) {
  requireFields(payload, ['name', 'phone']);

  const phone = cleanText(payload.phone, 20);
  const duplicate = db.all('customers').find((customer) => customer.phone === phone);
  if (duplicate) {
    throw new AppError(`في عميل مسجل بنفس الرقم: ${duplicate.name}`, 409);
  }

  return db.insert('customers', {
    name: cleanText(payload.name, 80),
    phone,
    city: cleanText(payload.city, 60),
    address: cleanText(payload.address, 200),
    notes: cleanText(payload.notes, 300),
    createdAt: new Date().toISOString()
  });
}

function update(id, payload = {}) {
  const current = db.find('customers', id);
  if (!current) throw new AppError('العميل مش موجود', 404);

  const changes = {};
  if (payload.name !== undefined) changes.name = cleanText(payload.name, 80);
  if (payload.phone !== undefined) changes.phone = cleanText(payload.phone, 20);
  if (payload.city !== undefined) changes.city = cleanText(payload.city, 60);
  if (payload.address !== undefined) changes.address = cleanText(payload.address, 200);
  if (payload.notes !== undefined) changes.notes = cleanText(payload.notes, 300);

  return db.update('customers', id, changes);
}

function remove(id) {
  const customer = db.find('customers', id);
  if (!customer) throw new AppError('العميل مش موجود', 404);

  const hasOrders = db.all('orders').some((order) => order.customerId === customer.id);
  if (hasOrders) {
    throw new AppError('مينفعش نحذف عميل عنده طلبات — احذف طلباته الأول', 409);
  }

  db.remove('customers', id);
  return { deleted: true, id: Number(id) };
}

module.exports = { list, getById, create, update, remove };
