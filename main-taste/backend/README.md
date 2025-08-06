# Main_Taste Backend API

Smart Restaurant Management System - Backend API built with Node.js, Express.js, and MongoDB.

## Features

- **Authentication & Authorization**: JWT-based secure login with role-based access
- **Menu Management**: CRUD operations for menu items with image upload
- **Order Management**: Complete order lifecycle with real-time updates
- **Reservation System**: Table booking with time slot management
- **Inventory Management**: Stock tracking with low-stock alerts
- **Review System**: Customer feedback with sentiment analysis
- **Real-time Updates**: Socket.io for live order tracking
- **Payment Integration**: Stripe payment processing (ready for implementation)
- **Analytics Dashboard**: Business insights and reporting

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens)
- **File Upload**: Multer
- **Real-time**: Socket.io
- **Validation**: Joi
- **Security**: Helmet, CORS, Rate Limiting
- **Environment**: dotenv

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/profile` - Update profile
- `POST /api/auth/change-password` - Change password

### Menu Management
- `GET /api/menu` - Get all menu items (with filters)
- `GET /api/menu/categories` - Get categories
- `GET /api/menu/trending` - Get trending items
- `GET /api/menu/:id` - Get single menu item
- `POST /api/menu` - Create menu item (Admin/Chef)
- `PUT /api/menu/:id` - Update menu item (Admin/Chef)
- `DELETE /api/menu/:id` - Delete menu item (Admin)

### Order Management
- `POST /api/orders` - Create new order
- `GET /api/orders` - Get orders
- `GET /api/orders/:id` - Get single order
- `PATCH /api/orders/:id/status` - Update order status
- `POST /api/orders/:id/review` - Add order review

### Reservations
- `POST /api/reservations` - Create reservation
- `GET /api/reservations` - Get reservations

### Inventory
- `GET /api/inventory` - Get inventory items
- `POST /api/inventory` - Add inventory item

## Installation

1. **Clone the repository**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   - Copy `.env` file and update with your values
   - Set up MongoDB connection
   - Configure JWT secret
   - Add Stripe keys (optional)

4. **Start the server**
   ```bash
   # Development
   npm run dev

   # Production
   npm start
   ```

## Environment Variables

```env
# Database
MONGODB_URI=mongodb://localhost:27017/main_taste
DB_NAME=main_taste

# JWT
JWT_SECRET=your_super_secret_jwt_key
JWT_EXPIRES_IN=7d

# Server
PORT=5000
NODE_ENV=development

# Stripe (Optional)
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key
STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key

# Email (Optional)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_email_password

# Frontend
FRONTEND_URL=http://localhost:3000
```

## User Roles

- **Customer**: Place orders, make reservations, view menu
- **Chef**: Manage assigned orders, update preparation status
- **Admin**: Full access to all features, user management
- **Staff**: Limited access to orders and inventory

## Real-time Features

The API uses Socket.io for real-time updates:
- Order status changes
- New order notifications
- Kitchen updates
- Inventory alerts

## Security Features

- JWT authentication
- Password hashing with bcrypt
- Rate limiting
- CORS protection
- Helmet security headers
- Input validation with Joi

## File Upload

- Menu item images stored in `/uploads/menu/`
- Maximum file size: 5MB
- Supported formats: Images only

## Database Models

- **User**: Customer and staff accounts
- **MenuItem**: Restaurant menu items
- **Order**: Customer orders with status tracking
- **Reservation**: Table bookings
- **Inventory**: Stock management
- **Review**: Customer feedback and ratings

## API Response Format

```json
{
  "success": true,
  "message": "Operation successful",
  "data": {
    // Response data
  }
}
```

## Error Handling

All errors follow consistent format:
```json
{
  "success": false,
  "message": "Error description",
  "error": "Detailed error (development only)"
}
```
