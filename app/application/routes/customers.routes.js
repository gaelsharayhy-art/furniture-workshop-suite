/**
 * مسارات العملاء
 * GET    /api/customers
 * GET    /api/customers/:id
 * POST   /api/customers
 * PUT    /api/customers/:id
 * DELETE /api/customers/:id
 */

const express = require('express');
const controller = require('../controllers/customers.controller');

const router = express.Router();

router.get('/', controller.list);
router.get('/:id', controller.getById);
router.post('/', controller.create);
router.put('/:id', controller.update);
router.delete('/:id', controller.remove);

module.exports = router;
