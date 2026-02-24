const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const bcrypt = require('bcryptjs');

// Load environment variables
dotenv.config();

// Generate a random email to avoid duplicate user errors
const randomEmail = `test${Math.floor(Math.random() * 10000)}@example.com`;

console.log('Testing user registration...');
console.log('Using test email:', randomEmail);

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log('MongoDB connected successfully');
    
    try {
      // Create a test user
      const user = await User.create({
        name: 'Test User',
        email: randomEmail,
        password: 'password123'
      });
      
      console.log('User created successfully:', {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      });
      
      // Check if password was hashed
      console.log('Password was hashed:', user.password !== 'password123');
      
      // Clean up - delete the test user
      await User.deleteOne({ email: randomEmail });
      console.log('Test user deleted');
      
      process.exit(0);
    } catch (error) {
      console.error('Error during user creation test:', error);
      process.exit(1);
    }
  })
  .catch(err => {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  });