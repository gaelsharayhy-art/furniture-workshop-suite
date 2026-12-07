/**
 * مسار الإحصائيات
 * GET /api/stats  →  أرقام لوحة التحكم
 */

const express = require('express');
const statsService = require('../services/stats.service');

const router = express.Router();

router.get('/', (req, res) => {
  res.json(statsService.summary());
});

module.exports = router;
