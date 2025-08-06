const express = require('express');
const Order = require('../models/Order');
const MenuItem = require('../models/MenuItem');
const User = require('../models/User');
const { auth, adminOnly, chefOrAdmin } = require('../middleware/auth');
const { validateOrder } = require('../middleware/validation');
const QRCode = require('qrcode');
const router = express.Router();

// @route   POST /api/orders
// @desc    Create new order
// @access  Private
router.post('/', auth, validateOrder, async (req, res) => {
  try {
    const { items, orderType, tableNumber, scheduledFor, specialRequests, customerNotes } = req.body;

    // Validate menu items and calculate pricing
    let subtotal = 0;
    const orderItems = [];

    for (const item of items) {
      const menuItem = await MenuItem.findById(item.menuItem);
      if (!menuItem) {
        return res.status(400).json({
          success: false,
          message: `Menu item ${item.menuItem} not found`
        });
      }

      if (!menuItem.isAvailable) {
        return res.status(400).json({
          success: false,
          message: `${menuItem.name} is currently unavailable`
        });
      }

      const itemPrice = menuItem.discountedPrice || menuItem.price;
      const customizationPrice = item.customizations?.reduce((sum, custom) => sum + (custom.additionalPrice || 0), 0) || 0;
      const totalItemPrice = (itemPrice + customizationPrice) * item.quantity;
      
      subtotal += totalItemPrice;

      orderItems.push({
        menuItem: item.menuItem,
        quantity: item.quantity,
        price: itemPrice,
        specialInstructions: item.specialInstructions,
        customizations: item.customizations || []
      });
    }

    // Calculate total with tax and fees
    const tax = subtotal * 0.1; // 10% tax
    const deliveryFee = orderType === 'takeaway' ? 2.99 : 0;
    const total = subtotal + tax + deliveryFee;

    // Create order
    const orderData = {
      customer: req.user.userId,
      items: orderItems,
      orderType,
      tableNumber,
      scheduledFor,
      specialRequests,
      customerNotes,
      pricing: {
        subtotal,
        tax,
        deliveryFee,
        discount: 0,
        total
      }
    };

    // Generate QR code for dine-in orders
    if (orderType === 'dine-in' && tableNumber) {
      const qrData = {
        tableNumber,
        restaurantId: 'main-taste',
        orderType: 'dine-in'
      };
      orderData.qrCode = await QRCode.toDataURL(JSON.stringify(qrData));
    }

    const order = new Order(orderData);
    await order.save();

    // Populate order details
    const populatedOrder = await Order.findById(order._id)
      .populate('customer', 'name email phone')
      .populate('items.menuItem', 'name price category prepTime')
      .populate('chef', 'name');

    // Update menu item order counts
    for (const item of items) {
      await MenuItem.findByIdAndUpdate(item.menuItem, {
        $inc: { orderCount: item.quantity }
      });
    }

    // Update customer total orders
    await User.findByIdAndUpdate(req.user.userId, {
      $inc: { totalOrders: 1, loyaltyPoints: Math.floor(total / 10) }
    });

    // Emit real-time update
    const io = req.app.get('io');
    io.to('admin').emit('new_order', populatedOrder);
    io.to('kitchen').emit('new_order', populatedOrder);

    res.status(201).json({
      success: true,
      message: 'Order placed successfully',
      data: { order: populatedOrder }
    });

  } catch (error) {
    console.error('Create order error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create order',
      error: error.message
    });
  }
});

// @route   GET /api/orders
// @desc    Get orders (customer gets their orders, admin gets all)
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    const {
      status,
      orderType,
      dateFrom,
      dateTo,
      page = 1,
      limit = 10
    } = req.query;

    // Build filter
    const filter = {};
    
    // Customer can only see their orders
    if (req.user.role === 'customer') {
      filter.customer = req.user.userId;
    }

    if (status) filter.status = status;
    if (orderType) filter.orderType = orderType;
    
    if (dateFrom || dateTo) {
      filter.createdAt = {};
      if (dateFrom) filter.createdAt.$gte = new Date(dateFrom);
      if (dateTo) filter.createdAt.$lte = new Date(dateTo);
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const orders = await Order.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit))
      .populate('customer', 'name email phone')
      .populate('items.menuItem', 'name price category images')
      .populate('chef', 'name');

    const total = await Order.countDocuments(filter);

    res.json({
      success: true,
      data: {
        orders,
        pagination: {
          currentPage: parseInt(page),
          totalPages: Math.ceil(total / parseInt(limit)),
          totalItems: total,
          hasNext: skip + orders.length < total,
          hasPrev: parseInt(page) > 1
        }
      }
    });

  } catch (error) {
    console.error('Get orders error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get orders',
      error: error.message
    });
  }
});

// @route   GET /api/orders/:id
// @desc    Get single order
// @access  Private
router.get('/:id', auth, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('customer', 'name email phone')
      .populate('items.menuItem', 'name price category images prepTime')
      .populate('chef', 'name avatar');

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    // Customer can only view their own orders
    if (req.user.role === 'customer' && order.customer._id.toString() !== req.user.userId) {
      return res.status(403).json({
        success: false,
        message: 'Access denied'
      });
    }

    res.json({
      success: true,
      data: { order }
    });

  } catch (error) {
    console.error('Get order error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get order',
      error: error.message
    });
  }
});

// @route   PATCH /api/orders/:id/status
// @desc    Update order status
// @access  Private (Admin/Chef)
router.patch('/:id/status', auth, chefOrAdmin, async (req, res) => {
  try {
    const { status, internalNotes } = req.body;
    
    const validStatuses = ['pending', 'confirmed', 'preparing', 'ready', 'served', 'picked-up', 'completed', 'cancelled'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid status'
      });
    }

    const updateData = { status };
    if (internalNotes) updateData.internalNotes = internalNotes;

    // Track preparation times
    if (status === 'preparing' && !updateData.preparationStarted) {
      updateData.preparationStarted = new Date();
    }
    
    if ((status === 'ready' || status === 'served') && !updateData.preparationCompleted) {
      updateData.preparationCompleted = new Date();
    }

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    )
      .populate('customer', 'name email phone')
      .populate('items.menuItem', 'name price category')
      .populate('chef', 'name');

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    // Emit real-time update
    const io = req.app.get('io');
    io.to('admin').emit('order_updated', order);
    io.to(`customer_${order.customer._id}`).emit('order_status_update', {
      orderId: order._id,
      status: order.status,
      estimatedPrepTime: order.estimatedPrepTime
    });

    res.json({
      success: true,
      message: 'Order status updated successfully',
      data: { order }
    });

  } catch (error) {
    console.error('Update order status error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update order status',
      error: error.message
    });
  }
});

// @route   PATCH /api/orders/:id/assign-chef
// @desc    Assign chef to order
// @access  Private (Admin)
router.patch('/:id/assign-chef', auth, adminOnly, async (req, res) => {
  try {
    const { chefId } = req.body;

    // Verify chef exists and has chef role
    const chef = await User.findOne({ _id: chefId, role: 'chef', isActive: true });
    if (!chef) {
      return res.status(400).json({
        success: false,
        message: 'Invalid chef ID'
      });
    }

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { chef: chefId },
      { new: true }
    )
      .populate('customer', 'name')
      .populate('chef', 'name')
      .populate('items.menuItem', 'name prepTime');

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    // Emit real-time update to chef
    const io = req.app.get('io');
    io.to(`chef_${chefId}`).emit('order_assigned', order);

    res.json({
      success: true,
      message: 'Chef assigned successfully',
      data: { order }
    });

  } catch (error) {
    console.error('Assign chef error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to assign chef',
      error: error.message
    });
  }
});

// @route   POST /api/orders/:id/review
// @desc    Add review to completed order
// @access  Private (Customer only)
router.post('/:id/review', auth, async (req, res) => {
  try {
    const { rating, review } = req.body;

    if (!rating || rating < 1 || rating > 5) {
      return res.status(400).json({
        success: false,
        message: 'Rating must be between 1 and 5'
      });
    }

    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    // Verify order belongs to customer and is completed
    if (order.customer.toString() !== req.user.userId) {
      return res.status(403).json({
        success: false,
        message: 'Access denied'
      });
    }

    if (order.status !== 'completed') {
      return res.status(400).json({
        success: false,
        message: 'Can only review completed orders'
      });
    }

    if (order.rating) {
      return res.status(400).json({
        success: false,
        message: 'Order already reviewed'
      });
    }

    // Update order with review
    order.rating = rating;
    order.review = review;
    await order.save();

    // Update menu item ratings
    for (const item of order.items) {
      const menuItem = await MenuItem.findById(item.menuItem);
      if (menuItem) {
        const newCount = menuItem.ratings.count + 1;
        const newAverage = ((menuItem.ratings.average * menuItem.ratings.count) + rating) / newCount;
        
        menuItem.ratings.average = Math.round(newAverage * 10) / 10;
        menuItem.ratings.count = newCount;
        await menuItem.save();
      }
    }

    res.json({
      success: true,
      message: 'Review added successfully',
      data: { order }
    });

  } catch (error) {
    console.error('Add review error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to add review',
      error: error.message
    });
  }
});

// @route   GET /api/orders/kitchen/active
// @desc    Get active orders for kitchen (Chef dashboard)
// @access  Private (Chef/Admin)
router.get('/kitchen/active', auth, chefOrAdmin, async (req, res) => {
  try {
    const filter = {
      status: { $in: ['confirmed', 'preparing'] }
    };

    // If chef, only show orders assigned to them
    if (req.user.role === 'chef') {
      filter.chef = req.user.userId;
    }

    const orders = await Order.find(filter)
      .sort({ createdAt: 1 }) // Oldest first
      .populate('customer', 'name')
      .populate('items.menuItem', 'name category prepTime')
      .populate('chef', 'name');

    res.json({
      success: true,
      data: { orders }
    });

  } catch (error) {
    console.error('Get kitchen orders error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get kitchen orders',
      error: error.message
    });
  }
});

module.exports = router;
