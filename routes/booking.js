const express = require('express');
const router = express.Router();
const { createBooking, getBookings, getBookingById } = require('../controllers/bookingController');
const { protect } = require('../middleware/authMiddleware');

// @route   POST /api/bookings
// @desc    Create a new booking
// @access  Private
router.post('/', protect, createBooking);

// @route   GET /api/bookings
// @desc    Get all bookings for a user
// @access  Private
router.get('/', protect, getBookings);

// @route   GET /api/bookings/:id
// @desc    Get a single booking by ID
// @access  Private
router.get('/:id', protect, getBookingById);

module.exports = router;