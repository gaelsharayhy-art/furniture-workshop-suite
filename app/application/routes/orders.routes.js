/**
 * ============================================================
 *  المسارات (Routes) — جدول العناوين
 * ============================================================
 *  هنا بس نربط كل طريقة HTTP + مسار بالدالة المسؤولة.
 *
 *  ملاحظة مهمة: المسارات الثابتة (زي /meta) لازم تتكتب
 *  قبل المسارات اللي فيها :id، وإلا Express هيفهم كلمة meta
 *  إنها رقم طلب.
 */

const express = require('express');
const controller = require('../controllers/orders.controller');

const router = express.Router();

router.get('/meta', controller.meta);          // GET    /api/orders/meta
router.get('/', controller.list);              // GET    /api/orders
router.get('/:id', controller.getById);        // GET    /api/orders/3
router.post('/', controller.create);           // POST   /api/orders
router.put('/:id', controller.update);         // PUT    /api/orders/3
router.patch('/:id/status', controller.changeStatus); // PATCH /api/orders/3/status
router.delete('/:id', controller.remove);      // DELETE /api/orders/3

module.exports = router;
