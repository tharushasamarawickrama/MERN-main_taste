const mongoose = require('mongoose');

const menuItemSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Menu item name is required'],
    trim: true,
    maxlength: [100, 'Name cannot exceed 100 characters']
  },
  description: {
    type: String,
    required: [true, 'Description is required'],
    maxlength: [500, 'Description cannot exceed 500 characters']
  },
  price: {
    type: Number,
    required: [true, 'Price is required'],
    min: [0, 'Price cannot be negative']
  },
  originalPrice: {
    type: Number,
    default: null
  },
  category: {
    type: String,
    required: [true, 'Category is required'],
    enum: [
      'appetizers', 'soups', 'salads', 'main-course', 'desserts', 
      'beverages', 'alcohol', 'sides', 'specials', 'breakfast', 
      'lunch', 'dinner', 'snacks'
    ]
  },
  subCategory: {
    type: String,
    default: null
  },
  images: [{
    url: String,
    alt: String,
    isPrimary: { type: Boolean, default: false }
  }],
  ingredients: [{
    name: String,
    isAllergen: { type: Boolean, default: false }
  }],
  nutritionalInfo: {
    calories: Number,
    protein: Number,
    carbs: Number,
    fat: Number,
    fiber: Number,
    sugar: Number
  },
  dietary: [{
    type: String,
    enum: ['vegetarian', 'vegan', 'gluten-free', 'dairy-free', 'nut-free', 'halal', 'kosher']
  }],
  spiceLevel: {
    type: String,
    enum: ['mild', 'medium', 'hot', 'extra-hot'],
    default: 'mild'
  },
  prepTime: {
    type: Number, // in minutes
    required: [true, 'Preparation time is required'],
    min: [1, 'Prep time must be at least 1 minute']
  },
  isAvailable: {
    type: Boolean,
    default: true
  },
  isSpecial: {
    type: Boolean,
    default: false
  },
  isTrending: {
    type: Boolean,
    default: false
  },
  discountPercentage: {
    type: Number,
    min: 0,
    max: 100,
    default: 0
  },
  tags: [String],
  ratings: {
    average: {
      type: Number,
      default: 0,
      min: 0,
      max: 5
    },
    count: {
      type: Number,
      default: 0
    }
  },
  orderCount: {
    type: Number,
    default: 0
  },
  inventory: {
    isTracked: { type: Boolean, default: false },
    quantity: { type: Number, default: 0 },
    unit: { type: String, default: 'pieces' },
    lowStockThreshold: { type: Number, default: 10 }
  },
  chef: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
}, {
  timestamps: true
});

// Index for better search performance
menuItemSchema.index({ name: 'text', description: 'text', tags: 'text' });
menuItemSchema.index({ category: 1, isAvailable: 1 });
menuItemSchema.index({ isTrending: 1, isSpecial: 1 });

// Calculate discounted price
menuItemSchema.virtual('discountedPrice').get(function() {
  if (this.discountPercentage > 0) {
    return this.price * (1 - this.discountPercentage / 100);
  }
  return this.price;
});

// Check if item is on sale
menuItemSchema.virtual('isOnSale').get(function() {
  return this.discountPercentage > 0 || (this.originalPrice && this.originalPrice > this.price);
});

module.exports = mongoose.model('MenuItem', menuItemSchema);
