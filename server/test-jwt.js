const jwt = require('jsonwebtoken');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

// Test JWT functionality
const testJWT = () => {
  try {
    console.log('Testing JWT functionality...');
    
    // Check if JWT_SECRET is defined
    if (!process.env.JWT_SECRET) {
      console.error('JWT_SECRET is not defined in environment variables');
      return;
    }
    
    console.log('JWT_SECRET is defined');
    
    // Generate a token
    const payload = { id: '123456789' };
    console.log('Generating token with payload:', payload);
    
    const token = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: '30d'
    });
    
    console.log('Token generated:', token);
    
    // Verify the token
    console.log('Verifying token...');
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    console.log('Token verified, decoded payload:', decoded);
    console.log('JWT test completed successfully');
  } catch (error) {
    console.error('JWT test failed:', error);
  }
};

testJWT();