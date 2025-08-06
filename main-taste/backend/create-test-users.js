const mongoose = require('mongoose');
const User = require('./models/User');
require('dotenv').config();

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/main_taste');

const createTestUsers = async () => {
  try {
    // Delete existing test users
    await User.deleteMany({ 
      email: { 
        $in: [
          'admin@maintaste.com', 
          'chef@maintaste.com', 
          'staff@maintaste.com',
          'customer@maintaste.com'
        ] 
      } 
    });

    // Create test users for each role
    const testUsers = [
      {
        name: 'Admin User',
        email: 'admin@maintaste.com',
        password: 'admin123',
        phone: '+1234567890',
        role: 'admin'
      },
      {
        name: 'Chef Master',
        email: 'chef@maintaste.com',
        password: 'chef123',
        phone: '+1234567891',
        role: 'chef'
      },
      {
        name: 'Staff Member',
        email: 'staff@maintaste.com',
        password: 'staff123',
        phone: '+1234567892',
        role: 'staff'
      },
      {
        name: 'Customer User',
        email: 'customer@maintaste.com',
        password: 'customer123',
        phone: '+1234567893',
        role: 'customer'
      }
    ];

    for (const userData of testUsers) {
      const user = new User(userData);
      await user.save();
      console.log(`✅ Created ${userData.role}: ${userData.email}`);
    }

    console.log('\n🎉 All test users created successfully!');
    console.log('\n📋 LOGIN CREDENTIALS:');
    console.log('========================');
    
    testUsers.forEach(user => {
      console.log(`\n${user.role.toUpperCase()}:`);
      console.log(`Email: ${user.email}`);
      console.log(`Password: ${user.password}`);
      console.log(`Access: ${getRoleAccess(user.role)}`);
    });

    process.exit(0);
  } catch (error) {
    console.error('Error creating test users:', error);
    process.exit(1);
  }
};

const getRoleAccess = (role) => {
  switch(role) {
    case 'admin':
      return 'Full system access, manage menu, orders, users, analytics';
    case 'chef':
      return 'Kitchen dashboard, manage orders, update order status';
    case 'staff':
      return 'Take orders, manage reservations, customer service';
    case 'customer':
      return 'Browse menu, place orders, track orders, reviews';
    default:
      return 'Basic access';
  }
};

createTestUsers();
