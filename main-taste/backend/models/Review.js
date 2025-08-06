const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
  customer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  order: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Order',
    required: true
  },
  menuItems: [{
    menuItem: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'MenuItem',
      required: true
    },
    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5
    },
    review: {
      type: String,
      maxlength: 500
    }
  }],
  overallRating: {
    type: Number,
    required: true,
    min: 1,
    max: 5
  },
  overallReview: {
    type: String,
    maxlength: 1000
  },
  aspects: {
    food: {
      rating: { type: Number, min: 1, max: 5 },
      comment: { type: String, maxlength: 200 }
    },
    service: {
      rating: { type: Number, min: 1, max: 5 },
      comment: { type: String, maxlength: 200 }
    },
    ambiance: {
      rating: { type: Number, min: 1, max: 5 },
      comment: { type: String, maxlength: 200 }
    },
    value: {
      rating: { type: Number, min: 1, max: 5 },
      comment: { type: String, maxlength: 200 }
    }
  },
  photos: [{
    url: String,
    caption: String
  }],
  sentiment: {
    score: {
      type: Number,
      default: 0,
      min: -1,
      max: 1
    },
    classification: {
      type: String,
      enum: ['positive', 'neutral', 'negative'],
      default: 'neutral'
    },
    keywords: [String]
  },
  isVerified: {
    type: Boolean,
    default: true
  },
  isPublic: {
    type: Boolean,
    default: true
  },
  isRecommended: {
    type: Boolean,
    default: false
  },
  helpfulVotes: {
    type: Number,
    default: 0
  },
  totalVotes: {
    type: Number,
    default: 0
  },
  adminResponse: {
    message: {
      type: String,
      maxlength: 500
    },
    respondedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    respondedAt: {
      type: Date
    }
  },
  tags: [String],
  reportedBy: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    reason: {
      type: String,
      enum: ['inappropriate', 'spam', 'fake', 'offensive'],
      required: true
    },
    reportedAt: {
      type: Date,
      default: Date.now
    }
  }],
  isReported: {
    type: Boolean,
    default: false
  },
  isApproved: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// Index for better query performance
reviewSchema.index({ customer: 1, createdAt: -1 });
reviewSchema.index({ order: 1 });
reviewSchema.index({ 'menuItems.menuItem': 1 });
reviewSchema.index({ overallRating: 1, isPublic: 1, isApproved: 1 });
reviewSchema.index({ 'sentiment.classification': 1 });

// Virtual for helpfulness ratio
reviewSchema.virtual('helpfulnessRatio').get(function() {
  if (this.totalVotes === 0) return 0;
  return this.helpfulVotes / this.totalVotes;
});

// Virtual for review age
reviewSchema.virtual('ageInDays').get(function() {
  const today = new Date();
  const reviewDate = new Date(this.createdAt);
  const diffTime = today - reviewDate;
  return Math.floor(diffTime / (1000 * 60 * 60 * 24));
});

module.exports = mongoose.model('Review', reviewSchema);
