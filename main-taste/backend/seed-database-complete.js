const mongoose = require('mongoose');
const User = require('./models/User');
const MenuItem = require('./models/MenuItem');
const Order = require('./models/Order');
const Reservation = require('./models/Reservation');
const Inventory = require('./models/Inventory');
const Review = require('./models/Review');
const bcrypt = require('bcryptjs');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/restaurant';

const seedDatabase = async () => {
  try {
    console.log('🌱 Starting database seeding...');
    
    // Connect to database
    await mongoose.connect(MONGODB_URI);
    
    // Clear existing data
    await User.deleteMany({});
    await MenuItem.deleteMany({});
    await Order.deleteMany({});
    await Reservation.deleteMany({});
    await Inventory.deleteMany({});
    await Review.deleteMany({});
    console.log('✅ Cleared existing data');

    // Create sample users first
    console.log('👥 Creating users...');
    const hashedPassword = await bcrypt.hash('123456', 10);
    
    const adminUser = new User({
      name: 'Admin User',
      email: 'admin@restaurant.com',
      password: hashedPassword,
      role: 'admin',
      phone: '+1234567890',
      isActive: true
    });
    
    const chefUser = new User({
      name: 'Head Chef',
      email: 'chef@restaurant.com',
      password: hashedPassword,
      role: 'chef',
      phone: '+1234567891',
      isActive: true
    });
    
    const customerUser = new User({
      name: 'John Customer',
      email: 'customer@restaurant.com',
      password: hashedPassword,
      role: 'customer',
      phone: '+1234567892',
      isActive: true
    });

    await adminUser.save();
    await chefUser.save();
    await customerUser.save();
    console.log('✅ Created users');

    const adminUserId = adminUser._id;
    const chefUserId = chefUser._id;
    const customerUserId = customerUser._id;

    // Create sample menu items
    console.log('🍽️ Creating menu items...');
    
    const menuItems = [
      // Appetizers
      {
        name: 'Buffalo Wings',
        description: 'Crispy chicken wings tossed in spicy buffalo sauce, served with ranch dressing',
        price: 12.99,
        category: 'appetizers',
        ingredients: [
          { name: 'chicken wings', isAllergen: false },
          { name: 'buffalo sauce', isAllergen: false },
          { name: 'celery', isAllergen: false }
        ],
        prepTime: 15,
        spiceLevel: 'hot',
        createdBy: adminUserId,
        chef: chefUserId,
        isAvailable: true,
        tags: ['spicy', 'chicken', 'popular']
      },
      {
        name: 'Mozzarella Sticks',
        description: 'Golden fried mozzarella cheese sticks served with marinara sauce',
        price: 8.99,
        category: 'appetizers',
        ingredients: [
          { name: 'mozzarella cheese', isAllergen: true },
          { name: 'breadcrumbs', isAllergen: false },
          { name: 'marinara sauce', isAllergen: false }
        ],
        prepTime: 10,
        dietary: ['vegetarian'],
        createdBy: adminUserId,
        chef: chefUserId,
        isAvailable: true,
        tags: ['cheese', 'fried', 'vegetarian']
      },
      
      // Main Course
      {
        name: 'Grilled Salmon',
        description: 'Fresh Atlantic salmon grilled to perfection with lemon herb butter',
        price: 24.99,
        category: 'main-course',
        ingredients: [
          { name: 'salmon fillet', isAllergen: false },
          { name: 'lemon', isAllergen: false },
          { name: 'herbs', isAllergen: false },
          { name: 'butter', isAllergen: true }
        ],
        prepTime: 20,
        dietary: ['gluten-free'],
        createdBy: adminUserId,
        chef: chefUserId,
        isAvailable: true,
        isTrending: true,
        tags: ['fish', 'healthy', 'grilled']
      },
      {
        name: 'Beef Ribeye Steak',
        description: 'Prime ribeye steak cooked to your preference with garlic mashed potatoes',
        price: 32.99,
        category: 'main-course',
        ingredients: [
          { name: 'ribeye steak', isAllergen: false },
          { name: 'garlic', isAllergen: false },
          { name: 'potatoes', isAllergen: false },
          { name: 'butter', isAllergen: true }
        ],
        prepTime: 25,
        createdBy: adminUserId,
        chef: chefUserId,
        isAvailable: true,
        isSpecial: true,
        tags: ['beef', 'premium', 'steak']
      },
      {
        name: 'Chicken Parmesan',
        description: 'Breaded chicken breast topped with marinara sauce and melted mozzarella',
        price: 18.99,
        category: 'main-course',
        ingredients: [
          { name: 'chicken breast', isAllergen: false },
          { name: 'breadcrumbs', isAllergen: false },
          { name: 'parmesan cheese', isAllergen: true },
          { name: 'marinara sauce', isAllergen: false }
        ],
        prepTime: 22,
        createdBy: adminUserId,
        chef: chefUserId,
        isAvailable: true,
        tags: ['chicken', 'italian', 'cheese']
      },
      
      // Desserts
      {
        name: 'Chocolate Lava Cake',
        description: 'Warm chocolate cake with molten chocolate center, served with vanilla ice cream',
        price: 8.99,
        category: 'desserts',
        ingredients: [
          { name: 'dark chocolate', isAllergen: false },
          { name: 'flour', isAllergen: true },
          { name: 'eggs', isAllergen: true },
          { name: 'vanilla ice cream', isAllergen: true }
        ],
        prepTime: 12,
        dietary: ['vegetarian'],
        createdBy: adminUserId,
        chef: chefUserId,
        isAvailable: true,
        tags: ['chocolate', 'dessert', 'warm']
      },
      {
        name: 'Tiramisu',
        description: 'Classic Italian dessert with coffee-soaked ladyfingers and mascarpone cream',
        price: 7.99,
        category: 'desserts',
        ingredients: [
          { name: 'ladyfingers', isAllergen: true },
          { name: 'mascarpone', isAllergen: true },
          { name: 'coffee', isAllergen: false },
          { name: 'cocoa powder', isAllergen: false }
        ],
        prepTime: 5,
        dietary: ['vegetarian'],
        createdBy: adminUserId,
        chef: chefUserId,
        isAvailable: true,
        tags: ['italian', 'coffee', 'cream']
      },
      
      // Beverages
      {
        name: 'Fresh Orange Juice',
        description: 'Freshly squeezed orange juice',
        price: 4.99,
        category: 'beverages',
        ingredients: [
          { name: 'fresh oranges', isAllergen: false }
        ],
        prepTime: 3,
        dietary: ['vegan', 'gluten-free'],
        createdBy: adminUserId,
        chef: chefUserId,
        isAvailable: true,
        tags: ['fresh', 'citrus', 'healthy']
      },
      {
        name: 'Craft Coffee',
        description: 'Premium roasted coffee beans brewed to perfection',
        price: 3.99,
        category: 'beverages',
        ingredients: [
          { name: 'coffee beans', isAllergen: false }
        ],
        prepTime: 5,
        dietary: ['vegan', 'gluten-free'],
        createdBy: adminUserId,
        chef: chefUserId,
        isAvailable: true,
        tags: ['coffee', 'hot', 'caffeine']
      },
      
      // Salads
      {
        name: 'Caesar Salad',
        description: 'Fresh romaine lettuce with croutons, parmesan cheese and caesar dressing',
        price: 11.99,
        category: 'salads',
        ingredients: [
          { name: 'romaine lettuce', isAllergen: false },
          { name: 'croutons', isAllergen: true },
          { name: 'parmesan cheese', isAllergen: true },
          { name: 'caesar dressing', isAllergen: true }
        ],
        prepTime: 8,
        dietary: ['vegetarian'],
        createdBy: adminUserId,
        chef: chefUserId,
        isAvailable: true,
        tags: ['salad', 'fresh', 'classic']
      },
      {
        name: 'Greek Salad',
        description: 'Mixed greens with tomatoes, olives, feta cheese and olive oil dressing',
        price: 10.99,
        category: 'salads',
        ingredients: [
          { name: 'mixed greens', isAllergen: false },
          { name: 'tomatoes', isAllergen: false },
          { name: 'olives', isAllergen: false },
          { name: 'feta cheese', isAllergen: true }
        ],
        prepTime: 7,
        dietary: ['vegetarian', 'gluten-free'],
        createdBy: adminUserId,
        chef: chefUserId,
        isAvailable: true,
        tags: ['mediterranean', 'healthy', 'cheese']
      },
      
      // Soups
      {
        name: 'Tomato Basil Soup',
        description: 'Creamy tomato soup with fresh basil and a hint of garlic',
        price: 6.99,
        category: 'soups',
        ingredients: [
          { name: 'tomatoes', isAllergen: false },
          { name: 'fresh basil', isAllergen: false },
          { name: 'cream', isAllergen: true },
          { name: 'garlic', isAllergen: false }
        ],
        prepTime: 10,
        dietary: ['vegetarian'],
        createdBy: adminUserId,
        chef: chefUserId,
        isAvailable: true,
        tags: ['soup', 'creamy', 'comfort']
      },
      
      // Sides
      {
        name: 'Garlic Bread',
        description: 'Toasted bread with garlic butter and herbs',
        price: 4.99,
        category: 'sides',
        ingredients: [
          { name: 'bread', isAllergen: true },
          { name: 'garlic', isAllergen: false },
          { name: 'butter', isAllergen: true },
          { name: 'herbs', isAllergen: false }
        ],
        prepTime: 5,
        dietary: ['vegetarian'],
        createdBy: adminUserId,
        chef: chefUserId,
        isAvailable: true,
        tags: ['bread', 'garlic', 'side']
      },
      {
        name: 'French Fries',
        description: 'Crispy golden french fries with sea salt',
        price: 5.99,
        category: 'sides',
        ingredients: [
          { name: 'potatoes', isAllergen: false },
          { name: 'sea salt', isAllergen: false }
        ],
        prepTime: 8,
        dietary: ['vegan', 'gluten-free'],
        createdBy: adminUserId,
        chef: chefUserId,
        isAvailable: true,
        tags: ['potatoes', 'fried', 'crispy']
      }
    ];

    const createdMenuItems = await MenuItem.insertMany(menuItems);
    console.log(`✅ Created ${createdMenuItems.length} menu items`);

    // Create sample orders
    console.log('📝 Creating orders...');
    
    const orders = [
      {
        orderNumber: `MT${new Date().toISOString().slice(0, 10).replace(/-/g, '')}001`,
        customer: customerUserId,
        items: [
          {
            menuItem: createdMenuItems[0]._id, // Buffalo Wings
            quantity: 1,
            price: createdMenuItems[0].price,
            specialInstructions: 'Extra spicy please'
          },
          {
            menuItem: createdMenuItems[2]._id, // Grilled Salmon
            quantity: 1,
            price: createdMenuItems[2].price
          }
        ],
        orderType: 'dine-in',
        status: 'confirmed',
        paymentStatus: 'paid',
        paymentMethod: 'card',
        pricing: {
          subtotal: createdMenuItems[0].price + createdMenuItems[2].price,
          tax: (createdMenuItems[0].price + createdMenuItems[2].price) * 0.08,
          deliveryFee: 0,
          discount: 0,
          total: (createdMenuItems[0].price + createdMenuItems[2].price) * 1.08
        },
        tableNumber: 5,
        specialRequests: 'Please bring extra napkins',
        estimatedPrepTime: 25
      },
      {
        orderNumber: `MT${new Date().toISOString().slice(0, 10).replace(/-/g, '')}002`,
        customer: customerUserId,
        items: [
          {
            menuItem: createdMenuItems[1]._id, // Mozzarella Sticks
            quantity: 2,
            price: createdMenuItems[1].price
          },
          {
            menuItem: createdMenuItems[5]._id, // Chocolate Lava Cake
            quantity: 1,
            price: createdMenuItems[5].price
          }
        ],
        orderType: 'takeaway',
        status: 'preparing',
        paymentStatus: 'paid',
        paymentMethod: 'online',
        pricing: {
          subtotal: (createdMenuItems[1].price * 2) + createdMenuItems[5].price,
          tax: ((createdMenuItems[1].price * 2) + createdMenuItems[5].price) * 0.08,
          deliveryFee: 0,
          discount: 0,
          total: ((createdMenuItems[1].price * 2) + createdMenuItems[5].price) * 1.08
        },
        estimatedPrepTime: 20,
        preparationStarted: new Date()
      },
      {
        orderNumber: `MT${new Date().toISOString().slice(0, 10).replace(/-/g, '')}003`,
        customer: customerUserId,
        items: [
          {
            menuItem: createdMenuItems[3]._id, // Beef Ribeye Steak
            quantity: 1,
            price: createdMenuItems[3].price,
            specialInstructions: 'Medium rare'
          }
        ],
        orderType: 'dine-in',
        status: 'completed',
        paymentStatus: 'paid',
        paymentMethod: 'cash',
        pricing: {
          subtotal: createdMenuItems[3].price,
          tax: createdMenuItems[3].price * 0.08,
          deliveryFee: 0,
          discount: createdMenuItems[3].price * 0.1, // 10% discount
          total: (createdMenuItems[3].price * 1.08) - (createdMenuItems[3].price * 0.1)
        },
        tableNumber: 3,
        estimatedPrepTime: 30,
        actualPrepTime: 28,
        preparationStarted: new Date(Date.now() - 7200000), // 2 hours ago
        preparationCompleted: new Date(Date.now() - 5520000), // 92 minutes ago
        rating: 5,
        review: 'Excellent steak, cooked perfectly!'
      }
    ];

    const createdOrders = await Order.insertMany(orders);
    console.log(`✅ Created ${createdOrders.length} orders`);

    // Create sample reservations
    console.log('🍽️ Creating reservations...');
    
    const reservations = [
      {
        reservationNumber: `RS${new Date().toISOString().slice(0, 10).replace(/-/g, '')}001`,
        customer: customerUserId,
        customerName: 'John Customer',
        customerEmail: 'customer@restaurant.com',
        customerPhone: '+1234567892',
        partySize: 4,
        reservationDate: new Date(Date.now() + 86400000), // Tomorrow
        timeSlot: '19:00',
        tableNumber: 10,
        status: 'confirmed',
        specialRequests: 'Window seat preferred'
      },
      {
        reservationNumber: `RS${new Date().toISOString().slice(0, 10).replace(/-/g, '')}002`,
        customer: customerUserId,
        customerName: 'Jane Doe',
        customerEmail: 'jane@example.com',
        customerPhone: '+1234567893',
        partySize: 2,
        reservationDate: new Date(Date.now() + 172800000), // Day after tomorrow
        timeSlot: '18:30',
        tableNumber: 5,
        status: 'pending',
        specialRequests: 'Anniversary dinner'
      },
      {
        reservationNumber: `RS${new Date().toISOString().slice(0, 10).replace(/-/g, '')}003`,
        customer: customerUserId,
        customerName: 'Bob Smith',
        customerEmail: 'bob@example.com',
        customerPhone: '+1234567894',
        partySize: 6,
        reservationDate: new Date(Date.now() + 259200000), // 3 days from now
        timeSlot: '20:00',
        tableNumber: 15,
        status: 'confirmed',
        specialRequests: 'Birthday celebration, please prepare cake'
      }
    ];

    const createdReservations = await Reservation.insertMany(reservations);
    console.log(`✅ Created ${createdReservations.length} reservations`);

    // Create sample inventory items
    console.log('📦 Creating inventory items...');
    
    const inventoryItems = [
      {
        name: 'Chicken Wings',
        category: 'meat',
        currentStock: 50,
        unit: 'kg',
        minimumStock: 10,
        maximumStock: 100,
        unitPrice: 3.50,
        supplier: {
          name: 'Fresh Poultry Co.',
          contact: {
            phone: '+1234567890',
            email: 'orders@freshpoultry.com'
          },
          leadTime: 2
        },
        isPerishable: true,
        expiryDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 1 week from now
        storageInstructions: 'Keep refrigerated at 4°C'
      },
      {
        name: 'Salmon Fillets',
        category: 'seafood',
        currentStock: 20,
        unit: 'pieces',
        minimumStock: 5,
        maximumStock: 40,
        unitPrice: 8.00,
        supplier: {
          name: 'Ocean Fresh Seafood',
          contact: {
            phone: '+1234567891',
            email: 'orders@oceanfresh.com'
          },
          leadTime: 1
        },
        isPerishable: true,
        expiryDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), // 3 days from now
        storageInstructions: 'Keep frozen until use'
      },
      {
        name: 'Mozzarella Cheese',
        category: 'dairy',
        currentStock: 15,
        unit: 'kg',
        minimumStock: 5,
        maximumStock: 30,
        unitPrice: 4.25,
        supplier: {
          name: 'Dairy Farm Fresh',
          contact: {
            phone: '+1234567892',
            email: 'orders@dairyfresh.com'
          },
          leadTime: 3
        },
        isPerishable: true,
        expiryDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000), // 2 weeks from now
        storageInstructions: 'Keep refrigerated'
      },
      {
        name: 'Tomatoes',
        category: 'vegetables',
        currentStock: 25,
        unit: 'kg',
        minimumStock: 10,
        maximumStock: 50,
        unitPrice: 2.00,
        supplier: {
          name: 'Green Valley Farms',
          contact: {
            phone: '+1234567893',
            email: 'orders@greenvalley.com'
          },
          leadTime: 2
        },
        isPerishable: true,
        expiryDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000), // 5 days from now
        storageInstructions: 'Store in cool, dry place'
      }
    ];

    const createdInventory = await Inventory.insertMany(inventoryItems);
    console.log(`✅ Created ${createdInventory.length} inventory items`);

    // Create sample reviews
    console.log('⭐ Creating reviews...');
    
    const reviews = [
      {
        customer: customerUserId,
        order: createdOrders[0]._id, // First order with Buffalo Wings and Salmon
        menuItems: [
          {
            menuItem: createdMenuItems[0]._id, // Buffalo Wings
            rating: 5,
            review: 'Amazing buffalo wings! Perfect spice level and great crispy texture.'
          },
          {
            menuItem: createdMenuItems[2]._id, // Grilled Salmon
            rating: 4,
            review: 'Delicious salmon, cooked perfectly. Would definitely order again.'
          }
        ],
        overallRating: 5,
        overallReview: 'Excellent dining experience overall!',
        aspects: {
          food: {
            rating: 5,
            comment: 'Food quality was outstanding'
          },
          service: {
            rating: 4,
            comment: 'Service was good, could be faster'
          },
          ambiance: {
            rating: 4,
            comment: 'Nice atmosphere'
          }
        },
        isVerified: true
      },
      {
        customer: customerUserId,
        order: createdOrders[2]._id, // Third order with Beef Ribeye Steak
        menuItems: [
          {
            menuItem: createdMenuItems[3]._id, // Beef Ribeye Steak
            rating: 5,
            review: 'Outstanding steak! Cooked to perfection and very tender.'
          }
        ],
        overallRating: 5,
        overallReview: 'Best steak I have ever had!',
        aspects: {
          food: {
            rating: 5,
            comment: 'Perfect steak preparation'
          },
          service: {
            rating: 5,
            comment: 'Excellent service'
          },
          ambiance: {
            rating: 4,
            comment: 'Great atmosphere for dinner'
          }
        },
        isVerified: true
      }
    ];

    const createdReviews = await Review.insertMany(reviews);
    console.log(`✅ Created ${createdReviews.length} reviews`);

    console.log(`
🎉 Database seeding completed successfully!

📊 Summary:
- 3 Users created (admin, chef, customer)
- ${createdMenuItems.length} Menu items created
- ${createdOrders.length} Orders created
- ${createdReservations.length} Reservations created  
- ${createdInventory.length} Inventory items created
- ${createdReviews.length} Reviews created

🔐 Test Login Credentials:
- Admin: admin@restaurant.com / 123456
- Chef: chef@restaurant.com / 123456  
- Customer: customer@restaurant.com / 123456
    `);

  } catch (error) {
    console.error('❌ Error seeding database:', error);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Database connection closed');
    process.exit(0);
  }
};

seedDatabase();
