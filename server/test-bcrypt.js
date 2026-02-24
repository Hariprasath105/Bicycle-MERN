const bcrypt = require('bcryptjs');

// Test bcrypt functionality
const testBcrypt = async () => {
  try {
    console.log('Testing bcrypt functionality...');
    
    // Generate a salt
    console.log('Generating salt...');
    const salt = await bcrypt.genSalt(10);
    console.log('Salt generated:', salt);
    
    // Hash a password
    const password = 'testpassword123';
    console.log('Hashing password...');
    const hashedPassword = await bcrypt.hash(password, salt);
    console.log('Hashed password:', hashedPassword);
    
    // Compare passwords
    console.log('Comparing passwords...');
    const isMatch = await bcrypt.compare(password, hashedPassword);
    console.log('Password match:', isMatch);
    
    console.log('Bcrypt test completed successfully');
  } catch (error) {
    console.error('Bcrypt test failed:', error);
  }
};

testBcrypt();