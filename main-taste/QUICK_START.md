# Quick Start Guide for Main_Taste

## 🚀 Get Started in 5 Minutes

### Step 1: Prerequisites Check
```bash
# Check Node.js version (should be 16+)
node --version

# Check npm version
npm --version

# Check if MongoDB is installed (optional - can use cloud)
mongod --version
```

### Step 2: Clone and Setup
```bash
# Clone the repository
git clone <your-repo-url>
cd main-taste

# Run the setup script
# On Windows:
setup.bat

# On Mac/Linux:
chmod +x setup.sh
./setup.sh
```

### Step 3: Environment Configuration
Create `backend/.env` file with these variables:
```env
MONGODB_URI=mongodb://localhost:27017/main_taste
JWT_SECRET=your_super_secret_jwt_key_change_this
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

### Step 4: Start the Application
```bash
# Start both backend and frontend
npm run dev

# OR start separately:
# Backend: npm run backend
# Frontend: npm run frontend
```

### Step 5: Test the Application
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000/api/health

## 🎯 Default Test Accounts

After starting the app, you can register new accounts or create test data:

### Admin Account (Create via API or Database)
- Email: admin@maintaste.com
- Password: admin123
- Role: admin

### Chef Account (Create via API or Database)
- Email: chef@maintaste.com
- Password: chef123
- Role: chef

### Customer Account (Register through UI)
- Create through the registration form

## 📱 Key Features to Test

1. **Customer Flow:**
   - Register/Login
   - Browse menu
   - Add items to cart
   - Place orders
   - Track order status

2. **Admin Flow:**
   - Login with admin account
   - Access admin dashboard
   - Manage menu items
   - View orders

3. **Chef Flow:**
   - Login with chef account
   - View assigned orders
   - Update order status

## 🛠️ Development Commands

```bash
# Install all dependencies
npm run install-all

# Start development servers
npm run dev

# Start backend only
npm run backend

# Start frontend only
npm run frontend

# Build for production
npm run build

# Run tests
npm test
```

## 📁 Project Structure Overview

```
main-taste/
├── backend/           # Node.js/Express API
├── frontend/          # React.js App
├── README.md          # Full documentation
├── package.json       # Root package file
├── setup.bat          # Windows setup script
└── setup.sh           # Mac/Linux setup script
```

## 🐛 Common Issues & Solutions

### MongoDB Connection Error
- Install MongoDB locally OR use MongoDB Atlas
- Update MONGODB_URI in .env file

### Port Already in Use
- Change PORT in backend/.env
- Update proxy in frontend/package.json if needed

### Module Not Found
- Run `npm run install-all` again
- Clear node_modules and reinstall

### CORS Errors
- Check FRONTEND_URL in backend/.env
- Ensure frontend is running on correct port

## 🚀 Next Steps

1. Customize the restaurant branding
2. Add your menu items
3. Configure payment gateway (Stripe)
4. Set up email notifications
5. Deploy to production

## 📚 Full Documentation

See the main README.md file for complete documentation including:
- Detailed feature list
- API documentation
- Deployment instructions
- Contributing guidelines

---

**Happy Development! 🍽️**
