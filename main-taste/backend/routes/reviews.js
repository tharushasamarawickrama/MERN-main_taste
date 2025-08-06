const express = require('express');
const Review = require('../models/Review');
const { auth } = require('../middleware/auth');
const router = express.Router();

// @route   GET /api/reviews
// @desc    Get reviews
// @access  Public
router.get('/', async (req, res) => {
  try {
    const reviews = await Review.find({ isPublic: true, isApproved: true })
      .sort({ createdAt: -1 })
      .populate('customer', 'name')
      .populate('menuItems.menuItem', 'name');

    res.json({
      success: true,
      data: { reviews }
    });

  } catch (error) {
    console.error('Get reviews error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get reviews',
      error: error.message
    });
  }
});

module.exports = router;
