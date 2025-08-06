const express = require('express');
const Reservation = require('../models/Reservation');
const { auth, adminOnly } = require('../middleware/auth');
const { validateReservation } = require('../middleware/validation');
const router = express.Router();

// @route   POST /api/reservations
// @desc    Create new reservation
// @access  Private
router.post('/', auth, validateReservation, async (req, res) => {
  try {
    const reservationData = {
      ...req.body,
      customer: req.user.userId
    };

    const reservation = new Reservation(reservationData);
    await reservation.save();

    const populatedReservation = await Reservation.findById(reservation._id)
      .populate('customer', 'name email phone');

    res.status(201).json({
      success: true,
      message: 'Reservation created successfully',
      data: { reservation: populatedReservation }
    });

  } catch (error) {
    console.error('Create reservation error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create reservation',
      error: error.message
    });
  }
});

// @route   GET /api/reservations
// @desc    Get reservations
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    const filter = req.user.role === 'customer' ? { customer: req.user.userId } : {};
    
    const reservations = await Reservation.find(filter)
      .sort({ reservationDate: -1 })
      .populate('customer', 'name email phone');

    res.json({
      success: true,
      data: { reservations }
    });

  } catch (error) {
    console.error('Get reservations error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get reservations',
      error: error.message
    });
  }
});

module.exports = router;
