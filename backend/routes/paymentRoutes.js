const express = require('express');
const router = express.Router();
const { createPayment } = require('../controllers/paymentController');
const { protect } = require('../middleware/auth');

router.post('/', protect, createPayment);

module.exports = router;
