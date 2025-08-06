const mongoose = require('mongoose');
const User = require('./models/User');
const MenuItem = require('./models/MenuItem');
const Order = require('./models/Order');
const Reservation = require('./models/Reservation');
const Inventory = require('./models/Inventory');
const Review = require('./models/Review');
require('dotenv').config();

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/main_taste');

const seedDatabase = async () => {
  try {
    console.log('🌱 Starting database seeding...\n');

    // Clear existing data (except users)
    await MenuItem.deleteMany({});
    await Order.deleteMany({});
    await Reservation.deleteMany({});
    await Inventory.deleteMany({});
    await Review.deleteMany({});
    console.log('✅ Cleared existing data\n');

    // Get existing users
    const adminUser = await User.findOne({ email: 'admin@maintaste.com' });
    const customerUser = await User.findOne({ email: 'customer@maintaste.com' });
    const chefUser = await User.findOne({ email: 'chef@maintaste.com' });

    if (!adminUser || !customerUser || !chefUser) {
      console.log('❌ Test users not found. Please run create-test-users.js first');
      process.exit(1);
    }

    // SEED MENU ITEMS
    console.log('🍽️ Creating menu items...');
    const menuItems = [
      // APPETIZERS
      {
        name: 'Buffalo Wings',
        description: 'Crispy chicken wings tossed in spicy buffalo sauce, served with celery sticks and blue cheese dip',
        price: 12.99,
        category: 'Appetizers',
        image: '/uploads/buffalo-wings.jpg',
        ingredients: ['chicken wings', 'buffalo sauce', 'celery', 'blue cheese'],
        allergens: ['dairy'],
        nutritionalInfo: { calories: 380, protein: 25, carbs: 8, fat: 28 },
        isVegetarian: false,
        isVegan: false,
        isGlutenFree: false,
        spiceLevel: 'hot',
        preparationTime: 15,
        isAvailable: true,
        popularity: 85
      },
      {
        name: 'Mozzarella Sticks',
        description: 'Golden fried mozzarella sticks served with marinara sauce',
        price: 9.99,
        category: 'Appetizers',
        image: '/uploads/mozzarella-sticks.jpg',
        ingredients: ['mozzarella cheese', 'breadcrumbs', 'marinara sauce'],
        allergens: ['dairy', 'gluten'],
        nutritionalInfo: { calories: 320, protein: 18, carbs: 24, fat: 20 },
        isVegetarian: true,
        isVegan: false,
        isGlutenFree: false,
        spiceLevel: 'mild',
        preparationTime: 10,
        isAvailable: true,
        popularity: 90
      },
      {
        name: 'Garlic Bread',
        description: 'Freshly baked bread with garlic butter and herbs',
        price: 6.99,
        category: 'Appetizers',
        image: '/uploads/garlic-bread.jpg',
        ingredients: ['bread', 'garlic', 'butter', 'herbs'],
        allergens: ['gluten', 'dairy'],
        nutritionalInfo: { calories: 180, protein: 6, carbs: 28, fat: 8 },
        isVegetarian: true,
        isVegan: false,
        isGlutenFree: false,
        spiceLevel: 'mild',
        preparationTime: 8,
        isAvailable: true,
        popularity: 75
      },

      // MAIN COURSES
      {
        name: 'Grilled Chicken Parmesan',
        description: 'Tender grilled chicken breast topped with marinara sauce and melted mozzarella, served with pasta',
        price: 18.99,
        category: 'Main Courses',
        image: '/uploads/chicken-parmesan.jpg',
        ingredients: ['chicken breast', 'marinara sauce', 'mozzarella', 'pasta', 'parmesan'],
        allergens: ['dairy', 'gluten'],
        nutritionalInfo: { calories: 650, protein: 45, carbs: 52, fat: 28 },
        isVegetarian: false,
        isVegan: false,
        isGlutenFree: false,
        spiceLevel: 'mild',
        preparationTime: 25,
        isAvailable: true,
        popularity: 92
      },
      {
        name: 'Beef Steak with Mashed Potatoes',
        description: 'Premium ribeye steak grilled to perfection, served with creamy mashed potatoes and seasonal vegetables',
        price: 28.99,
        category: 'Main Courses',
        image: '/uploads/beef-steak.jpg',
        ingredients: ['ribeye steak', 'potatoes', 'butter', 'seasonal vegetables'],
        allergens: ['dairy'],
        nutritionalInfo: { calories: 850, protein: 55, carbs: 35, fat: 52 },
        isVegetarian: false,
        isVegan: false,
        isGlutenFree: true,
        spiceLevel: 'mild',
        preparationTime: 30,
        isAvailable: true,
        popularity: 88
      },
      {
        name: 'Vegetarian Pasta Primavera',
        description: 'Fresh pasta with seasonal vegetables in a light olive oil and herb sauce',
        price: 15.99,
        category: 'Main Courses',
        image: '/uploads/pasta-primavera.jpg',
        ingredients: ['pasta', 'bell peppers', 'zucchini', 'cherry tomatoes', 'olive oil', 'herbs'],
        allergens: ['gluten'],
        nutritionalInfo: { calories: 480, protein: 18, carbs: 72, fat: 15 },
        isVegetarian: true,
        isVegan: true,
        isGlutenFree: false,
        spiceLevel: 'mild',
        preparationTime: 20,
        isAvailable: true,
        popularity: 78
      },
      {
        name: 'Grilled Salmon',
        description: 'Fresh Atlantic salmon grilled with lemon herbs, served with quinoa and asparagus',
        price: 24.99,
        category: 'Main Courses',
        image: '/uploads/grilled-salmon.jpg',
        ingredients: ['salmon fillet', 'quinoa', 'asparagus', 'lemon', 'herbs'],
        allergens: ['fish'],
        nutritionalInfo: { calories: 580, protein: 42, carbs: 38, fat: 25 },
        isVegetarian: false,
        isVegan: false,
        isGlutenFree: true,
        spiceLevel: 'mild',
        preparationTime: 22,
        isAvailable: true,
        popularity: 85
      },

      // PIZZAS
      {
        name: 'Margherita Pizza',
        description: 'Classic pizza with fresh mozzarella, tomato sauce, and basil',
        price: 16.99,
        category: 'Pizzas',
        image: '/uploads/margherita-pizza.jpg',
        ingredients: ['pizza dough', 'mozzarella', 'tomato sauce', 'basil'],
        allergens: ['gluten', 'dairy'],
        nutritionalInfo: { calories: 520, protein: 22, carbs: 65, fat: 18 },
        isVegetarian: true,
        isVegan: false,
        isGlutenFree: false,
        spiceLevel: 'mild',
        preparationTime: 18,
        isAvailable: true,
        popularity: 95
      },
      {
        name: 'Pepperoni Pizza',
        description: 'Traditional pizza with pepperoni, mozzarella cheese, and tomato sauce',
        price: 19.99,
        category: 'Pizzas',
        image: '/uploads/pepperoni-pizza.jpg',
        ingredients: ['pizza dough', 'pepperoni', 'mozzarella', 'tomato sauce'],
        allergens: ['gluten', 'dairy'],
        nutritionalInfo: { calories: 620, protein: 28, carbs: 68, fat: 25 },
        isVegetarian: false,
        isVegan: false,
        isGlutenFree: false,
        spiceLevel: 'mild',
        preparationTime: 18,
        isAvailable: true,
        popularity: 93
      },
      {
        name: 'BBQ Chicken Pizza',
        description: 'Pizza topped with BBQ chicken, red onions, cilantro, and BBQ sauce',
        price: 21.99,
        category: 'Pizzas',
        image: '/uploads/bbq-chicken-pizza.jpg',
        ingredients: ['pizza dough', 'chicken', 'BBQ sauce', 'red onions', 'cilantro', 'mozzarella'],
        allergens: ['gluten', 'dairy'],
        nutritionalInfo: { calories: 680, protein: 32, carbs: 72, fat: 28 },
        isVegetarian: false,
        isVegan: false,
        isGlutenFree: false,
        spiceLevel: 'medium',
        preparationTime: 20,
        isAvailable: true,
        popularity: 87
      },

      // DESSERTS
      {
        name: 'Chocolate Lava Cake',
        description: 'Warm chocolate cake with a molten chocolate center, served with vanilla ice cream',
        price: 8.99,
        category: 'Desserts',
        image: '/uploads/chocolate-lava-cake.jpg',
        ingredients: ['chocolate', 'flour', 'eggs', 'butter', 'vanilla ice cream'],
        allergens: ['gluten', 'dairy', 'eggs'],
        nutritionalInfo: { calories: 420, protein: 8, carbs: 52, fat: 22 },
        isVegetarian: true,
        isVegan: false,
        isGlutenFree: false,
        spiceLevel: 'mild',
        preparationTime: 12,
        isAvailable: true,
        popularity: 89
      },
      {
        name: 'Tiramisu',
        description: 'Classic Italian dessert with coffee-soaked ladyfingers and mascarpone cream',
        price: 7.99,
        category: 'Desserts',
        image: '/uploads/tiramisu.jpg',
        ingredients: ['ladyfingers', 'coffee', 'mascarpone', 'eggs', 'cocoa powder'],
        allergens: ['gluten', 'dairy', 'eggs'],
        nutritionalInfo: { calories: 380, protein: 12, carbs: 42, fat: 18 },
        isVegetarian: true,
        isVegan: false,
        isGlutenFree: false,
        spiceLevel: 'mild',
        preparationTime: 5,
        isAvailable: true,
        popularity: 82
      },

      // BEVERAGES
      {
        name: 'Fresh Orange Juice',
        description: 'Freshly squeezed orange juice',
        price: 4.99,
        category: 'Beverages',
        image: '/uploads/orange-juice.jpg',
        ingredients: ['fresh oranges'],
        allergens: [],
        nutritionalInfo: { calories: 110, protein: 2, carbs: 26, fat: 0 },
        isVegetarian: true,
        isVegan: true,
        isGlutenFree: true,
        spiceLevel: 'mild',
        preparationTime: 3,
        isAvailable: true,
        popularity: 70
      },
      {
        name: 'Craft Beer Selection',
        description: 'Local craft beer selection - ask your server for available options',
        price: 6.99,
        category: 'Beverages',
        image: '/uploads/craft-beer.jpg',
        ingredients: ['hops', 'malt', 'yeast'],
        allergens: ['gluten'],
        nutritionalInfo: { calories: 150, protein: 1, carbs: 12, fat: 0 },
        isVegetarian: true,
        isVegan: true,
        isGlutenFree: false,
        spiceLevel: 'mild',
        preparationTime: 2,
        isAvailable: true,
        popularity: 65
      },
      {
        name: 'Iced Coffee',
        description: 'Cold brew coffee served over ice with optional cream and sugar',
        price: 3.99,
        category: 'Beverages',
        image: '/uploads/iced-coffee.jpg',
        ingredients: ['coffee beans', 'ice', 'cream', 'sugar'],
        allergens: ['dairy'],
        nutritionalInfo: { calories: 80, protein: 1, carbs: 12, fat: 3 },
        isVegetarian: true,
        isVegan: false,
        isGlutenFree: true,
        spiceLevel: 'mild',
        preparationTime: 3,
        isAvailable: true,
        popularity: 75
      }
    ];

    const createdMenuItems = await MenuItem.insertMany(menuItems);
    console.log(`✅ Created ${createdMenuItems.length} menu items\n`);

    // SEED INVENTORY
    console.log('📦 Creating inventory items...');
    const inventoryItems = [
      { itemName: 'Chicken Breast', category: 'Meat', currentStock: 50, minimumStock: 10, unit: 'lbs', costPerUnit: 5.99, supplier: 'Fresh Poultry Co.' },
      { itemName: 'Ribeye Steak', category: 'Meat', currentStock: 25, minimumStock: 5, unit: 'lbs', costPerUnit: 15.99, supplier: 'Premium Beef Supply' },
      { itemName: 'Salmon Fillet', category: 'Seafood', currentStock: 30, minimumStock: 8, unit: 'lbs', costPerUnit: 12.99, supplier: 'Ocean Fresh Fish' },
      { itemName: 'Mozzarella Cheese', category: 'Dairy', currentStock: 40, minimumStock: 15, unit: 'lbs', costPerUnit: 6.50, supplier: 'Dairy Delights' },
      { itemName: 'Pizza Dough', category: 'Bakery', currentStock: 100, minimumStock: 20, unit: 'pieces', costPerUnit: 0.75, supplier: 'Artisan Bakery' },
      { itemName: 'Fresh Basil', category: 'Herbs', currentStock: 20, minimumStock: 5, unit: 'bunches', costPerUnit: 2.99, supplier: 'Green Gardens' },
      { itemName: 'Olive Oil', category: 'Oils', currentStock: 12, minimumStock: 3, unit: 'bottles', costPerUnit: 8.99, supplier: 'Mediterranean Imports' },
      { itemName: 'Flour', category: 'Dry Goods', currentStock: 80, minimumStock: 20, unit: 'lbs', costPerUnit: 1.99, supplier: 'Grain Wholesalers' },
      { itemName: 'Tomatoes', category: 'Vegetables', currentStock: 35, minimumStock: 10, unit: 'lbs', costPerUnit: 3.49, supplier: 'Fresh Produce Co.' },
      { itemName: 'Bell Peppers', category: 'Vegetables', currentStock: 25, minimumStock: 8, unit: 'lbs', costPerUnit: 4.99, supplier: 'Fresh Produce Co.' }
    ];

    const createdInventory = await Inventory.insertMany(inventoryItems);
    console.log(`✅ Created ${createdInventory.length} inventory items\n`);

    // SEED ORDERS
    console.log('📋 Creating sample orders...');
    const orders = [
      {
        user: customerUser._id,
        orderNumber: 'MT20250801001',
        items: [
          { menuItem: createdMenuItems[0]._id, quantity: 2, price: 12.99, specialInstructions: 'Extra spicy' },
          { menuItem: createdMenuItems[7]._id, quantity: 1, price: 16.99, specialInstructions: 'No onions' }
        ],
        totalAmount: 42.97,
        status: 'delivered',
        orderType: 'dine-in',
        tableNumber: 5,
        specialInstructions: 'Birthday celebration',
        paymentMethod: 'card',
        paymentStatus: 'completed',
        estimatedDeliveryTime: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
        actualDeliveryTime: new Date(Date.now() - 1.5 * 60 * 60 * 1000),
        createdAt: new Date(Date.now() - 3 * 60 * 60 * 1000)
      },
      {
        user: customerUser._id,
        orderNumber: 'MT20250801002',
        items: [
          { menuItem: createdMenuItems[3]._id, quantity: 1, price: 18.99 },
          { menuItem: createdMenuItems[9]._id, quantity: 1, price: 8.99 },
          { menuItem: createdMenuItems[12]._id, quantity: 2, price: 4.99 }
        ],
        totalAmount: 37.96,
        status: 'preparing',
        orderType: 'takeout',
        paymentMethod: 'cash',
        paymentStatus: 'completed',
        estimatedDeliveryTime: new Date(Date.now() + 20 * 60 * 1000), // 20 minutes from now
        createdAt: new Date(Date.now() - 15 * 60 * 1000)
      },
      {
        user: customerUser._id,
        orderNumber: 'MT20250801003',
        items: [
          { menuItem: createdMenuItems[4]._id, quantity: 1, price: 28.99 },
          { menuItem: createdMenuItems[11]._id, quantity: 1, price: 6.99 }
        ],
        totalAmount: 35.98,
        status: 'confirmed',
        orderType: 'delivery',
        deliveryAddress: {
          street: '123 Main Street',
          city: 'Springfield',
          state: 'IL',
          zipCode: '62701',
          coordinates: { lat: 39.7817, lng: -89.6501 }
        },
        paymentMethod: 'card',
        paymentStatus: 'completed',
        estimatedDeliveryTime: new Date(Date.now() + 45 * 60 * 1000), // 45 minutes from now
        createdAt: new Date(Date.now() - 5 * 60 * 1000)
      },
      {
        user: customerUser._id,
        orderNumber: 'MT20250801004',
        items: [
          { menuItem: createdMenuItems[1]._id, quantity: 1, price: 9.99 },
          { menuItem: createdMenuItems[8]._id, quantity: 1, price: 19.99 }
        ],
        totalAmount: 29.98,
        status: 'pending',
        orderType: 'dine-in',
        tableNumber: 12,
        paymentMethod: 'card',
        paymentStatus: 'pending',
        estimatedDeliveryTime: new Date(Date.now() + 30 * 60 * 1000),
        createdAt: new Date(Date.now() - 2 * 60 * 1000)
      }
    ];

    const createdOrders = await Order.insertMany(orders);
    console.log(`✅ Created ${createdOrders.length} sample orders\n`);

    // SEED RESERVATIONS
    console.log('🎫 Creating sample reservations...');
    const reservations = [
      {
        user: customerUser._id,
        reservationNumber: 'RES20250801001',
        date: new Date(Date.now() + 24 * 60 * 60 * 1000), // Tomorrow
        time: '19:00',
        partySize: 4,
        tableNumber: 8,
        status: 'confirmed',
        specialRequests: 'Window seat preferred, birthday celebration',
        contactPhone: '+1234567890',
        contactEmail: 'customer@maintaste.com',
        createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000)
      },
      {
        user: customerUser._id,
        reservationNumber: 'RES20250801002',
        date: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // Day after tomorrow
        time: '18:30',
        partySize: 2,
        tableNumber: 5,
        status: 'confirmed',
        specialRequests: 'Anniversary dinner',
        contactPhone: '+1234567890',
        contactEmail: 'customer@maintaste.com',
        createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000)
      },
      {
        user: customerUser._id,
        reservationNumber: 'RES20250801003',
        date: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), // 3 days from now
        time: '20:00',
        partySize: 6,
        tableNumber: 15,
        status: 'pending',
        specialRequests: 'Business dinner, quiet area preferred',
        contactPhone: '+1234567890',
        contactEmail: 'customer@maintaste.com',
        createdAt: new Date(Date.now() - 12 * 60 * 60 * 1000)
      },
      {
        user: customerUser._id,
        reservationNumber: 'RES20250801004',
        date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // Next week
        time: '19:30',
        partySize: 8,
        tableNumber: 20,
        status: 'confirmed',
        specialRequests: 'Family gathering, high chairs needed',
        contactPhone: '+1234567890',
        contactEmail: 'customer@maintaste.com',
        createdAt: new Date(Date.now() - 6 * 60 * 60 * 1000)
      }
    ];

    const createdReservations = await Reservation.insertMany(reservations);
    console.log(`✅ Created ${createdReservations.length} sample reservations\n`);

    // SEED REVIEWS
    console.log('⭐ Creating sample reviews...');
    const reviews = [
      {
        user: customerUser._id,
        menuItem: createdMenuItems[0]._id,
        rating: 5,
        comment: 'Absolutely delicious! The buffalo wings were perfectly crispy and the sauce had just the right amount of heat.',
        helpful: 12,
        createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000)
      },
      {
        user: customerUser._id,
        menuItem: createdMenuItems[3]._id,
        rating: 4,
        comment: 'Great chicken parmesan! The portion size was generous and the pasta was cooked perfectly.',
        helpful: 8,
        createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000)
      },
      {
        user: customerUser._id,
        menuItem: createdMenuItems[7]._id,
        rating: 5,
        comment: 'Best Margherita pizza in town! Fresh ingredients and perfect crust.',
        helpful: 15,
        createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000)
      },
      {
        user: customerUser._id,
        menuItem: createdMenuItems[4]._id,
        rating: 5,
        comment: 'The ribeye steak was cooked to perfection. Definitely worth the price!',
        helpful: 20,
        createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000)
      },
      {
        user: customerUser._id,
        menuItem: createdMenuItems[9]._id,
        rating: 4,
        comment: 'Decadent chocolate lava cake! Perfect way to end a meal.',
        helpful: 6,
        createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000)
      }
    ];

    const createdReviews = await Review.insertMany(reviews);
    console.log(`✅ Created ${createdReviews.length} sample reviews\n`);

    console.log('🎉 Database seeding completed successfully!\n');
    console.log('📊 SUMMARY:');
    console.log('========================');
    console.log(`🍽️  Menu Items: ${createdMenuItems.length}`);
    console.log(`📦  Inventory Items: ${createdInventory.length}`);
    console.log(`📋  Orders: ${createdOrders.length}`);
    console.log(`🎫  Reservations: ${createdReservations.length}`);
    console.log(`⭐  Reviews: ${createdReviews.length}`);
    console.log('\n✨ Your Main_Taste restaurant now has realistic sample data!');
    console.log('\n🔗 QR Code URLs for testing:');
    console.log('🍽️  Menu QR: http://localhost:3000/menu');
    console.log('🛒  Order QR: http://localhost:3000/order');
    console.log('🎫  Reservation QR: http://localhost:3000/reservations');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
