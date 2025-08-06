const express = require('express');
const Inventory = require('../models/Inventory');
const { auth, adminOnly, chefOrAdmin } = require('../middleware/auth');
const router = express.Router();

// @route   GET /api/inventory
// @desc    Get all inventory items
// @access  Private (Staff+)
router.get('/', auth, chefOrAdmin, async (req, res) => {
  try {
    const inventory = await Inventory.find({ isActive: true })
      .sort({ category: 1, name: 1 })
      .populate('usageHistory.updatedBy', 'name');

    res.json({
      success: true,
      data: { inventory }
    });

  } catch (error) {
    console.error('Get inventory error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get inventory',
      error: error.message
    });
  }
});

// @route   POST /api/inventory
// @desc    Add new inventory item
// @access  Private (Admin)
router.post('/', auth, adminOnly, async (req, res) => {
  try {
    const inventory = new Inventory(req.body);
    await inventory.save();

    res.status(201).json({
      success: true,
      message: 'Inventory item added successfully',
      data: { inventory }
    });

  } catch (error) {
    console.error('Add inventory error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to add inventory item',
      error: error.message
    });
  }
});

module.exports = router;
