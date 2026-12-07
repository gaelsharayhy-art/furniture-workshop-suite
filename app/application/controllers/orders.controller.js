/**
 * ============================================================
 *  المتحكمات (Controllers) — طبقة رقيقة جدًا
 * ============================================================
 *  شغلتها: تقرأ البيانات من الطلب (req)، تنادي الـ service،
 *  وترجّع الرد. مفيش أي قواعد عمل هنا.
 *
 *  لو لقيت نفسك بتكتب if عن حالة طلب هنا، مكانها الـ service.
 */

const ordersService = require('../services/orders.service');

/** GET /api/orders?status=new&q=أحمد */
function list(req, res) {
  const orders = ordersService.list({ status: req.query.status, q: req.query.q });
  res.json({ count: orders.length, orders });
}

/** GET /api/orders/:id */
function getById(req, res) {
  res.json({ order: ordersService.getById(req.params.id) });
}

/** POST /api/orders */
function create(req, res) {
  const order = ordersService.create(req.body);
  res.status(201).json({ message: 'تم إنشاء الطلب', order });
}

/** PUT /api/orders/:id */
function update(req, res) {
  const order = ordersService.update(req.params.id, req.body);
  res.json({ message: 'تم تحديث الطلب', order });
}

/** PATCH /api/orders/:id/status  { "status": "in_progress" } */
function changeStatus(req, res) {
  const order = ordersService.changeStatus(req.params.id, req.body.status);
  res.json({ message: 'تم تغيير حالة الطلب', order });
}

/** DELETE /api/orders/:id */
function remove(req, res) {
  res.json(ordersService.remove(req.params.id));
}

/** GET /api/orders/meta — الاختيارات المتاحة للواجهة */
function meta(req, res) {
  res.json({
    statuses: ordersService.STATUSES,
    categories: ordersService.CATEGORIES,
    statusFlow: ordersService.STATUS_FLOW
  });
}

module.exports = { list, getById, create, update, changeStatus, remove, meta };
