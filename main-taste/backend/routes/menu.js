const express = require('express');
const MenuItem = require('../models/MenuItem');
const { auth, adminOnly, chefOrAdmin } = require('../middleware/auth');
const { validateMenuItem } = require('../middleware/validation');
const multer = require('multer');
const path = require('path');
const router = express.Router();

// Configure multer for image uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/menu/');
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'menu-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage,
  limits: {
    fileSize: parseInt(process.env.MAX_FILE_SIZE) || 5 * 1024 * 1024 // 5MB
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'), false);
    }
  }
});

// @route   GET /api/menu
// @desc    Get all menu items (public with filters)
// @access  Public
router.get('/', async (req, res) => {
  try {
    const {
      category,
      dietary,
      spiceLevel,
      search,
      isAvailable = 'true',
      isSpecial,
      isTrending,
      sortBy = 'name',
      sortOrder = 'asc',
      page = 1,
      limit = 20
    } = req.query;

    // Build filter object
    const filter = {};
    
    if (isAvailable !== 'all') {
      filter.isAvailable = isAvailable === 'true';
    }
    
    if (category) filter.category = category;
    if (dietary) filter.dietary = { $in: dietary.split(',') };
    if (spiceLevel) filter.spiceLevel = spiceLevel;
    if (isSpecial !== undefined) filter.isSpecial = isSpecial === 'true';
    if (isTrending !== undefined) filter.isTrending = isTrending === 'true';
    
    // Text search
    if (search) {
      filter.$text = { $search: search };
    }

    // Sort options
    const sortOptions = {};
    sortOptions[sortBy] = sortOrder === 'desc' ? -1 : 1;

    // Pagination
    const skip = (parseInt(page) - 1) * parseInt(limit);

    const menuItems = await MenuItem.find(filter)
      .sort(sortOptions)
      .skip(skip)
      .limit(parseInt(limit))
      .populate('chef', 'name')
      .populate('createdBy', 'name');

    const total = await MenuItem.countDocuments(filter);

    res.json({
      success: true,
      data: {
        menuItems,
        pagination: {
          currentPage: parseInt(page),
          totalPages: Math.ceil(total / parseInt(limit)),
          totalItems: total,
          hasNext: skip + menuItems.length < total,
          hasPrev: parseInt(page) > 1
        }
      }
    });

  } catch (error) {
    console.error('Get menu items error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get menu items',
      error: error.message
    });
  }
});

// @route   GET /api/menu/categories
// @desc    Get all menu categories with item counts
// @access  Public
router.get('/categories', async (req, res) => {
  try {
    const categories = await MenuItem.aggregate([
      { $match: { isAvailable: true } },
      {
        $group: {
          _id: '$category',
          count: { $sum: 1 },
          avgPrice: { $avg: '$price' },
          minPrice: { $min: '$price' },
          maxPrice: { $max: '$price' }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    res.json({
      success: true,
      data: { categories }
    });

  } catch (error) {
    console.error('Get categories error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get categories',
      error: error.message
    });
  }
});

// @route   GET /api/menu/trending
// @desc    Get trending menu items
// @access  Public
router.get('/trending', async (req, res) => {
  try {
    const trendingItems = await MenuItem.find({
      isAvailable: true,
      $or: [
        { isTrending: true },
        { orderCount: { $gte: 10 } },
        { 'ratings.average': { $gte: 4.0 } }
      ]
    })
      .sort({ orderCount: -1, 'ratings.average': -1 })
      .limit(12)
      .populate('chef', 'name');

    res.json({
      success: true,
      data: { trendingItems }
    });

  } catch (error) {
    console.error('Get trending items error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get trending items',
      error: error.message
    });
  }
});

// @route   GET /api/menu/:id
// @desc    Get single menu item
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const menuItem = await MenuItem.findById(req.params.id)
      .populate('chef', 'name avatar')
      .populate('createdBy', 'name');

    if (!menuItem) {
      return res.status(404).json({
        success: false,
        message: 'Menu item not found'
      });
    }

    res.json({
      success: true,
      data: { menuItem }
    });

  } catch (error) {
    console.error('Get menu item error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get menu item',
      error: error.message
    });
  }
});

// @route   POST /api/menu
// @desc    Create new menu item
// @access  Private (Admin/Chef)
router.post('/', auth, chefOrAdmin, upload.array('images', 5), validateMenuItem, async (req, res) => {
  try {
    const menuItemData = {
      ...req.body,
      createdBy: req.user.userId
    };

    // Handle uploaded images
    if (req.files && req.files.length > 0) {
      menuItemData.images = req.files.map((file, index) => ({
        url: `/uploads/menu/${file.filename}`,
        alt: `${req.body.name} image ${index + 1}`,
        isPrimary: index === 0
      }));
    }

    const menuItem = new MenuItem(menuItemData);
    await menuItem.save();

    const populatedItem = await MenuItem.findById(menuItem._id)
      .populate('chef', 'name')
      .populate('createdBy', 'name');

    res.status(201).json({
      success: true,
      message: 'Menu item created successfully',
      data: { menuItem: populatedItem }
    });

  } catch (error) {
    console.error('Create menu item error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create menu item',
      error: error.message
    });
  }
});

// @route   PUT /api/menu/:id
// @desc    Update menu item
// @access  Private (Admin/Chef)
router.put('/:id', auth, chefOrAdmin, upload.array('images', 5), async (req, res) => {
  try {
    const menuItem = await MenuItem.findById(req.params.id);
    
    if (!menuItem) {
      return res.status(404).json({
        success: false,
        message: 'Menu item not found'
      });
    }

    // Update fields
    Object.keys(req.body).forEach(key => {
      if (req.body[key] !== undefined) {
        menuItem[key] = req.body[key];
      }
    });

    // Handle new uploaded images
    if (req.files && req.files.length > 0) {
      const newImages = req.files.map((file, index) => ({
        url: `/uploads/menu/${file.filename}`,
        alt: `${menuItem.name} image ${index + 1}`,
        isPrimary: menuItem.images.length === 0 && index === 0
      }));
      menuItem.images.push(...newImages);
    }

    await menuItem.save();

    const populatedItem = await MenuItem.findById(menuItem._id)
      .populate('chef', 'name')
      .populate('createdBy', 'name');

    res.json({
      success: true,
      message: 'Menu item updated successfully',
      data: { menuItem: populatedItem }
    });

  } catch (error) {
    console.error('Update menu item error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update menu item',
      error: error.message
    });
  }
});

// @route   DELETE /api/menu/:id
// @desc    Delete menu item
// @access  Private (Admin only)
router.delete('/:id', auth, adminOnly, async (req, res) => {
  try {
    const menuItem = await MenuItem.findById(req.params.id);
    
    if (!menuItem) {
      return res.status(404).json({
        success: false,
        message: 'Menu item not found'
      });
    }

    await MenuItem.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Menu item deleted successfully'
    });

  } catch (error) {
    console.error('Delete menu item error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete menu item',
      error: error.message
    });
  }
});

// @route   PATCH /api/menu/:id/availability
// @desc    Toggle menu item availability
// @access  Private (Admin/Chef)
router.patch('/:id/availability', auth, chefOrAdmin, async (req, res) => {
  try {
    const { isAvailable } = req.body;
    
    const menuItem = await MenuItem.findByIdAndUpdate(
      req.params.id,
      { isAvailable },
      { new: true }
    );

    if (!menuItem) {
      return res.status(404).json({
        success: false,
        message: 'Menu item not found'
      });
    }

    res.json({
      success: true,
      message: `Menu item ${isAvailable ? 'enabled' : 'disabled'} successfully`,
      data: { menuItem }
    });

  } catch (error) {
    console.error('Toggle availability error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update availability',
      error: error.message
    });
  }
});

module.exports = router;
