const Joi = require('joi');

// Validation schemas
const registerSchema = Joi.object({
  name: Joi.string()
    .min(2)
    .max(50)
    .required()
    .messages({
      'string.empty': 'Name is required',
      'string.min': 'Name must be at least 2 characters long',
      'string.max': 'Name cannot exceed 50 characters'
    }),
  
  email: Joi.string()
    .email()
    .required()
    .messages({
      'string.empty': 'Email is required',
      'string.email': 'Please enter a valid email address'
    }),
  
  password: Joi.string()
    .min(6)
    .required()
    .messages({
      'string.empty': 'Password is required',
      'string.min': 'Password must be at least 6 characters long'
    }),
  
  phone: Joi.string()
    .pattern(/^\+?[\d\s-()]+$/)
    .required()
    .messages({
      'string.empty': 'Phone number is required',
      'string.pattern.base': 'Please enter a valid phone number'
    }),
  
  role: Joi.string()
    .valid('customer', 'admin', 'chef', 'staff')
    .default('customer')
});

const loginSchema = Joi.object({
  email: Joi.string()
    .email()
    .required()
    .messages({
      'string.empty': 'Email is required',
      'string.email': 'Please enter a valid email address'
    }),
  
  password: Joi.string()
    .required()
    .messages({
      'string.empty': 'Password is required'
    })
});

const menuItemSchema = Joi.object({
  name: Joi.string()
    .min(2)
    .max(100)
    .required()
    .messages({
      'string.empty': 'Menu item name is required',
      'string.min': 'Name must be at least 2 characters long',
      'string.max': 'Name cannot exceed 100 characters'
    }),
  
  description: Joi.string()
    .max(500)
    .required()
    .messages({
      'string.empty': 'Description is required',
      'string.max': 'Description cannot exceed 500 characters'
    }),
  
  price: Joi.number()
    .positive()
    .required()
    .messages({
      'number.base': 'Price must be a number',
      'number.positive': 'Price must be positive',
      'any.required': 'Price is required'
    }),
  
  category: Joi.string()
    .valid(
      'appetizers', 'soups', 'salads', 'main-course', 'desserts',
      'beverages', 'alcohol', 'sides', 'specials', 'breakfast',
      'lunch', 'dinner', 'snacks'
    )
    .required()
    .messages({
      'any.only': 'Please select a valid category',
      'any.required': 'Category is required'
    }),
  
  prepTime: Joi.number()
    .integer()
    .min(1)
    .required()
    .messages({
      'number.base': 'Preparation time must be a number',
      'number.integer': 'Preparation time must be a whole number',
      'number.min': 'Preparation time must be at least 1 minute',
      'any.required': 'Preparation time is required'
    }),
  
  spiceLevel: Joi.string()
    .valid('mild', 'medium', 'hot', 'extra-hot')
    .default('mild'),
  
  dietary: Joi.array()
    .items(Joi.string().valid('vegetarian', 'vegan', 'gluten-free', 'dairy-free', 'nut-free', 'halal', 'kosher'))
    .default([]),
  
  ingredients: Joi.array()
    .items(Joi.object({
      name: Joi.string().required(),
      isAllergen: Joi.boolean().default(false)
    }))
    .default([]),
  
  isAvailable: Joi.boolean().default(true),
  isSpecial: Joi.boolean().default(false),
  isTrending: Joi.boolean().default(false),
  discountPercentage: Joi.number().min(0).max(100).default(0)
});

const orderSchema = Joi.object({
  items: Joi.array()
    .items(Joi.object({
      menuItem: Joi.string().required(),
      quantity: Joi.number().integer().min(1).required(),
      specialInstructions: Joi.string().max(200).allow(''),
      customizations: Joi.array().items(Joi.object({
        name: Joi.string().required(),
        options: Joi.array().items(Joi.string()).default([]),
        additionalPrice: Joi.number().min(0).default(0)
      })).default([])
    }))
    .min(1)
    .required()
    .messages({
      'array.min': 'At least one item is required',
      'any.required': 'Order items are required'
    }),
  
  orderType: Joi.string()
    .valid('dine-in', 'takeaway', 'pre-order')
    .required()
    .messages({
      'any.only': 'Please select a valid order type',
      'any.required': 'Order type is required'
    }),
  
  tableNumber: Joi.when('orderType', {
    is: 'dine-in',
    then: Joi.number().integer().positive().required(),
    otherwise: Joi.number().optional()
  }),
  
  scheduledFor: Joi.when('orderType', {
    is: 'pre-order',
    then: Joi.date().greater('now').required(),
    otherwise: Joi.date().optional()
  }),
  
  specialRequests: Joi.string().max(500).allow(''),
  customerNotes: Joi.string().max(300).allow('')
});

const reservationSchema = Joi.object({
  customerName: Joi.string()
    .min(2)
    .max(50)
    .required()
    .messages({
      'string.empty': 'Customer name is required',
      'string.min': 'Name must be at least 2 characters long',
      'string.max': 'Name cannot exceed 50 characters'
    }),
  
  customerPhone: Joi.string()
    .pattern(/^\+?[\d\s-()]+$/)
    .required()
    .messages({
      'string.empty': 'Phone number is required',
      'string.pattern.base': 'Please enter a valid phone number'
    }),
  
  customerEmail: Joi.string()
    .email()
    .required()
    .messages({
      'string.empty': 'Email is required',
      'string.email': 'Please enter a valid email address'
    }),
  
  partySize: Joi.number()
    .integer()
    .min(1)
    .max(20)
    .required()
    .messages({
      'number.base': 'Party size must be a number',
      'number.integer': 'Party size must be a whole number',
      'number.min': 'Party size must be at least 1',
      'number.max': 'Party size cannot exceed 20',
      'any.required': 'Party size is required'
    }),
  
  reservationDate: Joi.date()
    .greater('now')
    .required()
    .messages({
      'date.greater': 'Reservation date must be in the future',
      'any.required': 'Reservation date is required'
    }),
  
  timeSlot: Joi.string()
    .valid(
      '11:00', '11:30', '12:00', '12:30', '13:00', '13:30', '14:00', '14:30',
      '15:00', '15:30', '16:00', '16:30', '17:00', '17:30', '18:00', '18:30',
      '19:00', '19:30', '20:00', '20:30', '21:00', '21:30', '22:00'
    )
    .required()
    .messages({
      'any.only': 'Please select a valid time slot',
      'any.required': 'Time slot is required'
    }),
  
  specialRequests: Joi.string().max(500).allow(''),
  occasion: Joi.string().valid('birthday', 'anniversary', 'business', 'date', 'family', 'celebration', 'other').default('other'),
  dietaryRestrictions: Joi.array().items(Joi.string().valid('vegetarian', 'vegan', 'gluten-free', 'dairy-free', 'nut-free', 'halal', 'kosher')).default([]),
  preferredSeating: Joi.string().valid('indoor', 'outdoor', 'window', 'quiet', 'no-preference').default('no-preference')
});

// Validation middleware functions
const validateRegister = (req, res, next) => {
  const { error } = registerSchema.validate(req.body);
  if (error) {
    return res.status(400).json({
      success: false,
      message: 'Validation error',
      errors: error.details.map(detail => ({
        field: detail.path[0],
        message: detail.message
      }))
    });
  }
  next();
};

const validateLogin = (req, res, next) => {
  const { error } = loginSchema.validate(req.body);
  if (error) {
    return res.status(400).json({
      success: false,
      message: 'Validation error',
      errors: error.details.map(detail => ({
        field: detail.path[0],
        message: detail.message
      }))
    });
  }
  next();
};

const validateMenuItem = (req, res, next) => {
  const { error } = menuItemSchema.validate(req.body);
  if (error) {
    return res.status(400).json({
      success: false,
      message: 'Validation error',
      errors: error.details.map(detail => ({
        field: detail.path[0],
        message: detail.message
      }))
    });
  }
  next();
};

const validateOrder = (req, res, next) => {
  const { error } = orderSchema.validate(req.body);
  if (error) {
    return res.status(400).json({
      success: false,
      message: 'Validation error',
      errors: error.details.map(detail => ({
        field: detail.path[0],
        message: detail.message
      }))
    });
  }
  next();
};

const validateReservation = (req, res, next) => {
  const { error } = reservationSchema.validate(req.body);
  if (error) {
    return res.status(400).json({
      success: false,
      message: 'Validation error',
      errors: error.details.map(detail => ({
        field: detail.path[0],
        message: detail.message
      }))
    });
  }
  next();
};

module.exports = {
  validateRegister,
  validateLogin,
  validateMenuItem,
  validateOrder,
  validateReservation
};
