/**
 * ============================================================
 *  خدمة الإحصائيات — أرقام لوحة التحكم
 * ============================================================
 *  الحساب هنا مش في الواجهة، عشان الأرقام تفضل صحيحة
 *  مهما كانت الواجهة أو التطبيق اللي بيعرضها.
 */

const db = require('../../data/db');
const { STATUSES } = require('./orders.service');

function summary() {
  const orders = db.all('orders');
  const customers = db.all('customers');

  // عدد الطلبات لكل حالة
  const byStatus = STATUSES.reduce((acc, status) => {
    acc[status] = orders.filter((order) => order.status === status).length;
    return acc;
  }, {});

  // قيمة الطلبات الشغالة (كل حاجة ما اتلغتش وما اتسلمتش)
  const activeValue = orders
    .filter((order) => ['new', 'in_progress', 'ready'].includes(order.status))
    .reduce((sum, order) => sum + order.total, 0);

  // المبيعات المحققة = الطلبات المسلّمة فقط
  const deliveredValue = orders
    .filter((order) => order.status === 'delivered')
    .reduce((sum, order) => sum + order.total, 0);

  // إجمالي قيمة الطلبات (بدون الملغي)
  const totalValue = orders
    .filter((order) => order.status !== 'cancelled')
    .reduce((sum, order) => sum + order.total, 0);

  // توزيع الطلبات على الأقسام
  const byCategory = orders.reduce((acc, order) => {
    acc[order.category] = (acc[order.category] || 0) + 1;
    return acc;
  }, {});

  return {
    ordersCount: orders.length,
    customersCount: customers.length,
    byStatus,
    byCategory,
    activeValue,
    deliveredValue,
    totalValue
  };
}

module.exports = { summary };
