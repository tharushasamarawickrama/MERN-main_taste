# 🍽️ Main_Taste - Smart Restaurant Management System

A complete full-stack MERN application that digitizes the entire restaurant experience with AI-augmented features, real-time order tracking, and modern web technologies.

![Main_Taste Logo](https://via.placeholder.com/800x200/667eea/ffffff?text=Main_Taste+Smart+Restaurant+Management)

## 🚀 Features

### 👥 Multi-User System
- **Customer Panel**: QR code ordering, real-time tracking, reviews
- **Admin Dashboard**: Complete restaurant management
- **Chef Dashboard**: Order management and kitchen operations
- **Staff Interface**: Order and reservation handling

### 🍽️ Core Functionality
- **QR Code Ordering**: Contactless menu access and ordering
- **Real-time Order Tracking**: Live updates via WebSocket
- **Table Reservations**: Time slot management
- **Menu Management**: Dynamic pricing, categories, dietary filters
- **Inventory Tracking**: Stock management with alerts
- **Payment Integration**: Stripe-ready payment processing
- **Review System**: Customer feedback with AI sentiment analysis

### 🧠 Smart Features
- **AI Feedback Analysis**: Sentiment analysis for reviews
- **Trending Items**: Algorithm-based popularity tracking
- **Loyalty Points**: Customer retention system
- **Analytics Dashboard**: Business insights and reporting

## 🛠️ Tech Stack

### Frontend
- **React.js 18** - Component-based UI framework
- **Material-UI (MUI)** - Modern React components
- **React Router** - Client-side routing
- **React Query** - Server state management
- **Socket.io Client** - Real-time communication
- **Framer Motion** - Smooth animations
- **Axios** - HTTP client

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **Socket.io** - Real-time bidirectional communication
- **JWT** - Authentication tokens
- **Bcrypt** - Password hashing
- **Multer** - File upload handling

### Additional Tools
- **Joi** - Data validation
- **Helmet** - Security middleware
- **CORS** - Cross-origin resource sharing
- **Rate Limiting** - API protection
- **QR Code Generation** - Table ordering
- **Stripe** - Payment processing

## 📁 Project Structure

```
main-taste/
├── backend/                    # Node.js/Express API
│   ├── models/                # Database models
│   │   ├── User.js
│   │   ├── MenuItem.js
│   │   ├── Order.js
│   │   ├── Reservation.js
│   │   ├── Inventory.js
│   │   └── Review.js
│   ├── routes/                # API routes
│   │   ├── auth.js
│   │   ├── menu.js
│   │   ├── orders.js
│   │   ├── reservations.js
│   │   ├── inventory.js
│   │   ├── payments.js
│   │   ├── analytics.js
│   │   └── reviews.js
│   ├── middleware/            # Custom middleware
│   │   ├── auth.js
│   │   └── validation.js
│   ├── uploads/               # File uploads
│   ├── server.js              # Main server file
│   ├── package.json
│   └── .env
├── frontend/                  # React.js application
│   ├── public/
│   ├── src/
│   │   ├── components/        # Reusable components
│   │   │   ├── Layout/
│   │   │   └── Common/
│   │   ├── pages/             # Page components
│   │   ├── context/           # React context providers
│   │   │   ├── AuthContext.js
│   │   │   └── CartContext.js
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   ├── package.json
│   └── README.md
└── README.md                  # This file
```

## 🚀 Getting Started

### Prerequisites
- **Node.js** (v16 or higher)
- **MongoDB** (local or cloud instance)
- **npm** or **yarn**

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd main-taste
   ```

2. **Backend Setup**
   ```bash
   cd backend
   npm install
   ```

3. **Frontend Setup**
   ```bash
   cd frontend
   npm install
   ```

### Environment Configuration

1. **Backend Environment** (`backend/.env`)
   ```env
   # Database Configuration
   MONGODB_URI=mongodb://localhost:27017/main_taste
   DB_NAME=main_taste

   # JWT Configuration
   JWT_SECRET=your_super_secret_jwt_key_here_change_in_production
   JWT_EXPIRES_IN=7d

   # Server Configuration
   PORT=5000
   NODE_ENV=development

   # Stripe Payment Configuration (Optional)
   STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key
   STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key

   # Email Configuration (Optional)
   EMAIL_HOST=smtp.gmail.com
   EMAIL_PORT=587
   EMAIL_USER=your_email@gmail.com
   EMAIL_PASS=your_email_password

   # Frontend URL
   FRONTEND_URL=http://localhost:3000

   # File Upload Configuration
   MAX_FILE_SIZE=5242880
   UPLOAD_PATH=./uploads/

   # Rate Limiting
   RATE_LIMIT_WINDOW=15
   RATE_LIMIT_MAX_REQUESTS=100
   ```

### Running the Application

1. **Start MongoDB**
   ```bash
   # If using local MongoDB
   mongod
   ```

2. **Start Backend Server**
   ```bash
   cd backend
   npm run dev
   ```
   Server will run on `http://localhost:5000`

3. **Start Frontend Development Server**
   ```bash
   cd frontend
   npm start
   ```
   React app will run on `http://localhost:3000`

## 📱 User Roles & Access

### Customer
- Browse menu and place orders
- Scan QR codes for table ordering
- Track order status in real-time
- Make table reservations
- Rate and review orders
- Manage profile and preferences

### Chef
- View assigned orders
- Update order preparation status
- Manage menu items
- Track kitchen performance
- Update inventory usage

### Admin
- Complete system oversight
- Menu and inventory management
- Order and reservation management
- User management
- Analytics and reporting
- System configuration

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/profile` - Update profile

### Menu Management
- `GET /api/menu` - Get menu items with filters
- `GET /api/menu/categories` - Get categories
- `GET /api/menu/trending` - Get trending items
- `POST /api/menu` - Create menu item (Admin/Chef)
- `PUT /api/menu/:id` - Update menu item
- `DELETE /api/menu/:id` - Delete menu item (Admin)

### Order Management
- `POST /api/orders` - Create new order
- `GET /api/orders` - Get orders
- `PATCH /api/orders/:id/status` - Update order status
- `POST /api/orders/:id/review` - Add order review

### Reservations
- `POST /api/reservations` - Create reservation
- `GET /api/reservations` - Get reservations

## 🎨 Frontend Components Structure

### Layout Components
- `Navbar` - Navigation with role-based menu
- `Footer` - Site footer with links
- `LoadingSpinner` - Loading state component

### Page Components
- `HomePage` - Landing page with features
- `MenuPage` - Browse and filter menu items
- `LoginPage` - User authentication
- `RegisterPage` - User registration
- `ProfilePage` - User profile management
- `CartPage` - Shopping cart and checkout
- `OrdersPage` - Order history and tracking
- `ReservationsPage` - Table reservation management
- `QRScannerPage` - QR code scanning for table orders

### Admin Pages
- `AdminDashboard` - Admin overview
- `AdminMenuManager` - Menu item management
- `AdminOrderManager` - Order management
- `AdminInventoryManager` - Inventory tracking

### Chef Pages
- `ChefDashboard` - Chef overview
- `ChefOrderManager` - Kitchen order management

## 🔐 Security Features

- **JWT Authentication** - Secure token-based auth
- **Password Hashing** - Bcrypt password protection
- **Rate Limiting** - API abuse prevention
- **CORS Protection** - Cross-origin security
- **Input Validation** - Joi schema validation
- **Role-based Access** - Permission-based routing
- **Secure Headers** - Helmet.js security headers

## 📊 Real-time Features

- **Order Status Updates** - Live order tracking
- **Kitchen Notifications** - Real-time order alerts
- **Inventory Alerts** - Low stock notifications
- **Customer Updates** - Order progress notifications

## 🎯 Future Enhancements

- **Mobile App** - React Native companion app
- **AI Recommendations** - Machine learning suggestions
- **Delivery Integration** - Third-party delivery services
- **Voice Ordering** - Voice-activated ordering
- **IoT Integration** - Smart kitchen appliances
- **Advanced Analytics** - Predictive analytics
- **Multi-language Support** - Internationalization
- **Progressive Web App** - Offline functionality

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **MongoDB** - For the flexible NoSQL database
- **React Team** - For the amazing frontend framework
- **Material-UI** - For the beautiful component library
- **Express.js** - For the robust backend framework
- **Socket.io** - For real-time communication

## 📞 Support

For support, email support@maintaste.com or join our Slack channel.

---

**Built with ❤️ using the MERN Stack**

🍽️ **Main_Taste** - Revolutionizing Restaurant Management, One Order at a Time!
