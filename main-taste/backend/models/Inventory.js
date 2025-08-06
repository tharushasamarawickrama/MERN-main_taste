const mongoose = require('mongoose');

const inventorySchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Inventory item name is required'],
    trim: true,
    maxlength: [100, 'Name cannot exceed 100 characters']
  },
  category: {
    type: String,
    required: [true, 'Category is required'],
    enum: [
      'vegetables', 'fruits', 'meat', 'seafood', 'dairy', 'grains', 
      'spices', 'oils', 'beverages', 'condiments', 'frozen', 
      'canned', 'cleaning', 'packaging', 'other'
    ]
  },
  unit: {
    type: String,
    required: [true, 'Unit is required'],
    enum: ['kg', 'g', 'l', 'ml', 'pieces', 'packs', 'boxes', 'bottles', 'cans']
  },
  currentStock: {
    type: Number,
    required: [true, 'Current stock is required'],
    min: [0, 'Stock cannot be negative'],
    default: 0
  },
  minimumStock: {
    type: Number,
    required: [true, 'Minimum stock threshold is required'],
    min: [0, 'Minimum stock cannot be negative'],
    default: 10
  },
  maximumStock: {
    type: Number,
    required: [true, 'Maximum stock is required'],
    min: [0, 'Maximum stock cannot be negative']
  },
  unitPrice: {
    type: Number,
    required: [true, 'Unit price is required'],
    min: [0, 'Price cannot be negative']
  },
  supplier: {
    name: {
      type: String,
      required: true,
      trim: true
    },
    contact: {
      phone: String,
      email: String,
      address: String
    },
    leadTime: {
      type: Number, // in days
      default: 3
    }
  },
  reorderPoint: {
    type: Number,
    default: function() {
      return this.minimumStock;
    }
  },
  reorderQuantity: {
    type: Number,
    default: function() {
      return this.maximumStock - this.minimumStock;
    }
  },
  isPerishable: {
    type: Boolean,
    default: false
  },
  expiryDate: {
    type: Date,
    required: function() {
      return this.isPerishable;
    }
  },
  shelfLife: {
    type: Number, // in days
    default: null
  },
  storageInstructions: {
    type: String,
    maxlength: 200
  },
  batchNumber: {
    type: String,
    default: null
  },
  usageHistory: [{
    date: {
      type: Date,
      default: Date.now
    },
    quantityUsed: {
      type: Number,
      required: true
    },
    reason: {
      type: String,
      enum: ['order', 'waste', 'adjustment', 'theft', 'expired'],
      required: true
    },
    orderId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Order',
      default: null
    },
    notes: {
      type: String,
      maxlength: 200
    },
    updatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    }
  }],
  stockMovements: [{
    date: {
      type: Date,
      default: Date.now
    },
    type: {
      type: String,
      enum: ['in', 'out', 'adjustment'],
      required: true
    },
    quantity: {
      type: Number,
      required: true
    },
    previousStock: {
      type: Number,
      required: true
    },
    newStock: {
      type: Number,
      required: true
    },
    reason: {
      type: String,
      maxlength: 200
    },
    updatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    }
  }],
  alerts: [{
    type: {
      type: String,
      enum: ['low-stock', 'out-of-stock', 'expiring-soon', 'expired'],
      required: true
    },
    message: {
      type: String,
      required: true
    },
    isActive: {
      type: Boolean,
      default: true
    },
    createdAt: {
      type: Date,
      default: Date.now
    },
    acknowledgedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null
    },
    acknowledgedAt: {
      type: Date,
      default: null
    }
  }],
  isActive: {
    type: Boolean,
    default: true
  },
  lastUpdated: {
    type: Date,
    default: Date.now
  },
  lastOrderDate: {
    type: Date,
    default: null
  },
  averageConsumption: {
    daily: { type: Number, default: 0 },
    weekly: { type: Number, default: 0 },
    monthly: { type: Number, default: 0 }
  }
}, {
  timestamps: true
});

// Index for better query performance
inventorySchema.index({ category: 1, isActive: 1 });
inventorySchema.index({ currentStock: 1, minimumStock: 1 });
inventorySchema.index({ supplier: 1 });
inventorySchema.index({ expiryDate: 1, isPerishable: 1 });

// Virtual for stock status
inventorySchema.virtual('stockStatus').get(function() {
  if (this.currentStock <= 0) return 'out-of-stock';
  if (this.currentStock <= this.minimumStock) return 'low-stock';
  if (this.currentStock >= this.maximumStock) return 'overstock';
  return 'in-stock';
});

// Virtual for days until expiry
inventorySchema.virtual('daysUntilExpiry').get(function() {
  if (!this.isPerishable || !this.expiryDate) return null;
  const today = new Date();
  const expiry = new Date(this.expiryDate);
  const diffTime = expiry - today;
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
});

// Virtual for stock value
inventorySchema.virtual('stockValue').get(function() {
  return this.currentStock * this.unitPrice;
});

// Check if item needs reordering
inventorySchema.virtual('needsReorder').get(function() {
  return this.currentStock <= this.reorderPoint;
});

// Pre-save middleware to update lastUpdated
inventorySchema.pre('save', function(next) {
  this.lastUpdated = new Date();
  next();
});

module.exports = mongoose.model('Inventory', inventorySchema);
