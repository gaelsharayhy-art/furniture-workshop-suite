/**
 * متحكمات العملاء — نفس الفكرة: استقبال الطلب وتمريره للـ service.
 */

const customersService = require('../services/customers.service');

/** GET /api/customers?q=... */
function list(req, res) {
  const customers = customersService.list({ q: req.query.q });
  res.json({ count: customers.length, customers });
}

/** GET /api/customers/:id — العميل مع طلباته */
function getById(req, res) {
  res.json({ customer: customersService.getById(req.params.id) });
}

/** POST /api/customers */
function create(req, res) {
  const customer = customersService.create(req.body);
  res.status(201).json({ message: 'تم إضافة العميل', customer });
}

/** PUT /api/customers/:id */
function update(req, res) {
  const customer = customersService.update(req.params.id, req.body);
  res.json({ message: 'تم تحديث بيانات العميل', customer });
}

/** DELETE /api/customers/:id */
function remove(req, res) {
  res.json(customersService.remove(req.params.id));
}

module.exports = { list, getById, create, update, remove };
