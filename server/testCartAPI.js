require('dotenv').config();
const axios = require('axios');
const mongoose = require('mongoose');
const User = require('./models/User');
const jwt = require('jsonwebtoken');

async function testCartAPI() {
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
    
    console.log('Test user found:', testUser.email, testUser._id);
    
    // Generate token for test user
    const token = jwt.sign({ id: testUser._id }, process.env.JWT_SECRET, {
      expiresIn: '30d'
    });
    
    console.log('Generated token for test user:', token);
    
    // Test cart API
    const api = axios.create({
      baseURL: 'http://localhost:5000/api',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      }
    });
    
    try {
      // Get cart
      console.log('Testing GET /cart endpoint...');
      const cartResponse = await api.get('/cart');
      console.log('Cart API response:', cartResponse.data);
    } catch (apiError) {
      console.error('API Error:', apiError.message);
      if (apiError.response) {
        console.error('Response status:', apiError.response.status);
        console.error('Response data:', apiError.response.data);
      }
    }
    
    // Disconnect from MongoDB
    mongoose.disconnect();
    console.log('MongoDB disconnected');
    
  } catch (error) {
    console.error('Error:', error.message);
    try {
      mongoose.disconnect();
    } catch (disconnectError) {
      console.error('Error disconnecting from MongoDB:', disconnectError.message);
    }
    process.exit(1);
  }
}

testCartAPI();