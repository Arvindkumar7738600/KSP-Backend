const express = require('express');
const router = express.Router();
const { processPayment, getPaymentStatus } = require('../controllers/paymentController');
const { protect } = require('../middleware/authMiddleware');

// @route   POST /api/payments
// @desc    Process a payment
// @access  Private
router.post('/', protect, processPayment);

// @route   GET /api/payments/:id
// @desc    Get payment status
// @access  Private
router.get('/:id', protect, getPaymentStatus);

module.exports = router;