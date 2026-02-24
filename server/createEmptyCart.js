require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const Cart = require('./models/Cart');

async function createEmptyCart() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected');
    
    // Find test user
    const testUser = await User.findOne({ email: 'test@example.com' });
    
    if (!testUser) {
      console.log('Test user not found');
      mongoose.disconnect();
      return;
    }
    
    // Check if cart already exists
    let cart = await Cart.findOne({ user: testUser._id });
    
    if (cart) {
      console.log('Cart already exists for test user');
    } else {
      // Create empty cart
      cart = await Cart.create({
        user: testUser._id,
        items: []
      });
      console.log('Empty cart created for test user');
    }
    
    // Find admin user
    const adminUser = await User.findOne({ email: 'admin@example.com' });
    
    if (!adminUser) {
      console.log('Admin user not found');
      mongoose.disconnect();
      return;
    }
    
    // Check if cart already exists for admin
    let adminCart = await Cart.findOne({ user: adminUser._id });
    
    if (adminCart) {
      console.log('Cart already exists for admin user');
    } else {
      // Create empty cart for admin
      adminCart = await Cart.create({
        user: adminUser._id,
        items: []
      });
      console.log('Empty cart created for admin user');
    }
    
    // Disconnect from MongoDB
    mongoose.disconnect();
    console.log('MongoDB disconnected');
    
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

createEmptyCart();