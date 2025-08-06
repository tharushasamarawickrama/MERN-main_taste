const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  orderNumber: {
    type: String,
    unique: true,
    required: true
  },
  customer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  items: [{
    menuItem: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'MenuItem',
      required: true
    },
    quantity: {
      type: Number,
      required: true,
      min: 1
    },
    price: {
      type: Number,
      required: true
    },
    specialInstructions: {
      type: String,
      maxlength: 200
    },
    customizations: [{
      name: String,
      options: [String],
      additionalPrice: { type: Number, default: 0 }
    }]
  }],
  orderType: {
    type: String,
    enum: ['dine-in', 'takeaway', 'pre-order'],
    required: true
  },
  status: {
    type: String,
    enum: [
      'pending',           // Order placed, waiting for confirmation
      'confirmed',         // Order confirmed by restaurant
      'preparing',         // Kitchen started preparing
      'ready',            // Food is ready
      'served',           // For dine-in orders
      'picked-up',        // For takeaway orders
      'completed',        // Order completed
      'cancelled'         // Order cancelled
    ],
    default: 'pending'
  },
  paymentStatus: {
    type: String,
    enum: ['pending', 'paid', 'failed', 'refunded'],
    default: 'pending'
  },
  paymentMethod: {
    type: String,
    enum: ['cash', 'card', 'online', 'wallet'],
    default: 'online'
  },
  pricing: {
    subtotal: {
      type: Number,
      required: true,
      min: 0
    },
    tax: {
      type: Number,
      default: 0,
      min: 0
    },
    deliveryFee: {
      type: Number,
      default: 0,
      min: 0
    },
    discount: {
      type: Number,
      default: 0,
      min: 0
    },
    total: {
      type: Number,
      required: true,
      min: 0
    }
  },
  tableNumber: {
    type: Number,
    required: function() {
      return this.orderType === 'dine-in';
    }
  },
  qrCode: {
    type: String, // QR code data for table orders
    default: null
  },
  scheduledFor: {
    type: Date,
    required: function() {
      return this.orderType === 'pre-order';
    }
  },
  estimatedPrepTime: {
    type: Number, // in minutes
    default: 30
  },
  actualPrepTime: {
    type: Number, // in minutes
    default: null
  },
  chef: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null
  },
  preparationStarted: {
    type: Date,
    default: null
  },
  preparationCompleted: {
    type: Date,
    default: null
  },
  specialRequests: {
    type: String,
    maxlength: 500
  },
  customerNotes: {
    type: String,
    maxlength: 300
  },
  internalNotes: {
    type: String,
    maxlength: 300
  },
  rating: {
    type: Number,
    min: 1,
    max: 5,
    default: null
  },
  review: {
    type: String,
    maxlength: 500,
    default: null
  },
  loyaltyPointsEarned: {
    type: Number,
    default: 0
  },
  stripePaymentIntentId: {
    type: String,
    default: null
  }
}, {
  timestamps: true
});

// Generate order number before saving
orderSchema.pre('save', async function(next) {
  if (!this.orderNumber) {
    const date = new Date();
    const dateStr = date.toISOString().slice(0, 10).replace(/-/g, '');
    const randomNum = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
    this.orderNumber = `MT${dateStr}${randomNum}`;
  }
  next();
});

// Index for better query performance
orderSchema.index({ customer: 1, createdAt: -1 });
orderSchema.index({ status: 1, orderType: 1 });
orderSchema.index({ orderNumber: 1 });
orderSchema.index({ tableNumber: 1, status: 1 });

// Virtual for order duration
orderSchema.virtual('orderDuration').get(function() {
  if (this.preparationStarted && this.preparationCompleted) {
    return Math.round((this.preparationCompleted - this.preparationStarted) / (1000 * 60)); // in minutes
  }
  return null;
});

module.exports = mongoose.model('Order', orderSchema);
