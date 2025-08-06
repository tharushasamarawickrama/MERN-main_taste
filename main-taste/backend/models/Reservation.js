const mongoose = require('mongoose');

const reservationSchema = new mongoose.Schema({
  reservationNumber: {
    type: String,
    unique: true,
    required: true
  },
  customer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  customerName: {
    type: String,
    required: true,
    trim: true
  },
  customerPhone: {
    type: String,
    required: true
  },
  customerEmail: {
    type: String,
    required: true
  },
  partySize: {
    type: Number,
    required: true,
    min: 1,
    max: 20
  },
  reservationDate: {
    type: Date,
    required: true
  },
  timeSlot: {
    type: String,
    required: true,
    enum: [
      '11:00', '11:30', '12:00', '12:30', '13:00', '13:30', '14:00', '14:30',
      '15:00', '15:30', '16:00', '16:30', '17:00', '17:30', '18:00', '18:30',
      '19:00', '19:30', '20:00', '20:30', '21:00', '21:30', '22:00'
    ]
  },
  tableNumber: {
    type: Number,
    default: null
  },
  tableType: {
    type: String,
    enum: ['standard', 'window', 'private', 'outdoor', 'bar'],
    default: 'standard'
  },
  status: {
    type: String,
    enum: [
      'pending',      // Reservation requested
      'confirmed',    // Reservation confirmed
      'seated',       // Customer has been seated
      'completed',    // Meal completed
      'cancelled',    // Reservation cancelled
      'no-show'       // Customer didn't show up
    ],
    default: 'pending'
  },
  specialRequests: {
    type: String,
    maxlength: 500
  },
  occasion: {
    type: String,
    enum: ['birthday', 'anniversary', 'business', 'date', 'family', 'celebration', 'other'],
    default: 'other'
  },
  dietaryRestrictions: [{
    type: String,
    enum: ['vegetarian', 'vegan', 'gluten-free', 'dairy-free', 'nut-free', 'halal', 'kosher']
  }],
  preferredSeating: {
    type: String,
    enum: ['indoor', 'outdoor', 'window', 'quiet', 'no-preference'],
    default: 'no-preference'
  },
  estimatedDuration: {
    type: Number, // in minutes
    default: 90
  },
  actualDuration: {
    type: Number, // in minutes
    default: null
  },
  seatedAt: {
    type: Date,
    default: null
  },
  completedAt: {
    type: Date,
    default: null
  },
  preOrderItems: [{
    menuItem: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'MenuItem'
    },
    quantity: Number,
    specialInstructions: String
  }],
  depositRequired: {
    type: Boolean,
    default: false
  },
  depositAmount: {
    type: Number,
    default: 0
  },
  depositPaid: {
    type: Boolean,
    default: false
  },
  reminderSent: {
    type: Boolean,
    default: false
  },
  confirmationSent: {
    type: Boolean,
    default: false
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
  internalNotes: {
    type: String,
    maxlength: 300
  }
}, {
  timestamps: true
});

// Generate reservation number before saving
reservationSchema.pre('save', async function(next) {
  if (!this.reservationNumber) {
    const date = new Date();
    const dateStr = date.toISOString().slice(0, 10).replace(/-/g, '');
    const randomNum = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
    this.reservationNumber = `RES${dateStr}${randomNum}`;
  }
  next();
});

// Index for better query performance
reservationSchema.index({ customer: 1, reservationDate: 1 });
reservationSchema.index({ reservationDate: 1, timeSlot: 1 });
reservationSchema.index({ status: 1, reservationDate: 1 });
reservationSchema.index({ reservationNumber: 1 });

// Virtual for full datetime
reservationSchema.virtual('reservationDateTime').get(function() {
  if (this.reservationDate && this.timeSlot) {
    const [hours, minutes] = this.timeSlot.split(':');
    const dateTime = new Date(this.reservationDate);
    dateTime.setHours(parseInt(hours), parseInt(minutes), 0, 0);
    return dateTime;
  }
  return null;
});

// Check if reservation is in the past
reservationSchema.virtual('isPast').get(function() {
  return this.reservationDateTime < new Date();
});

// Check if reservation is today
reservationSchema.virtual('isToday').get(function() {
  if (!this.reservationDate) return false;
  const today = new Date();
  const resDate = new Date(this.reservationDate);
  return today.toDateString() === resDate.toDateString();
});

module.exports = mongoose.model('Reservation', reservationSchema);
