const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Generate JWT token
const generateToken = (id) => {
  try {
    console.log('Generating token for user ID:', id);
    
    if (!process.env.JWT_SECRET) {
      console.error('JWT_SECRET is not defined in environment variables');
      throw new Error('JWT_SECRET is not defined');
    }
    
    const token = jwt.sign({ id }, process.env.JWT_SECRET, {
      expiresIn: '30d'
    });
    
    console.log('Token generated successfully');
    return token;
  } catch (error) {
    console.error('Error generating token:', error);
    throw error;
  }
};

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
exports.registerUser = async (req, res) => {
  console.log('Register endpoint called');
  
  try {
    // Log request body (without password)
    const requestData = { ...req.body };
    if (requestData.password) {
      requestData.password = '[REDACTED]';
    }
    console.log('Register request data:', requestData);
    
    // Check if request body is empty or missing required fields
    if (!req.body || Object.keys(req.body).length === 0) {
      console.error('Empty request body received');
      return res.status(400).json({ message: 'No data provided' });
    }
    
    const { name, email, password } = req.body;
    
    // Validate required fields
    if (!name || !email || !password) {
      console.error('Missing required fields:', { 
        hasName: !!name, 
        hasEmail: !!email, 
        hasPassword: !!password 
      });
      return res.status(400).json({ 
        message: 'Please provide name, email and password',
        missingFields: {
          name: !name,
          email: !email,
          password: !password
        }
      });
    }

    console.log('Checking if user exists with email:', email);
    // Check if user already exists
    try {
      const userExists = await User.findOne({ email });
      if (userExists) {
        console.log('User already exists with email:', email);
        return res.status(400).json({ message: 'User already exists' });
      }
    } catch (findError) {
      console.error('Error checking if user exists:', findError);
      return res.status(500).json({ 
        message: 'Error checking if user exists', 
        error: findError.message 
      });
    }

    console.log('Creating new user with email:', email);
    // Create new user with explicit error handling for each step
    try {
      // Create user object without saving
      const newUser = new User({
        name,
        email,
        password
      });
      
      // Save user to database
      console.log('Saving user to database...');
      const savedUser = await newUser.save();
      
      if (savedUser) {
        console.log('User created successfully with ID:', savedUser._id);
        
        // Generate token
        console.log('Generating token...');
        try {
          const token = generateToken(savedUser._id);
          console.log('Token generated successfully');
          
          // Send response
          return res.status(201).json({
            _id: savedUser._id,
            name: savedUser.name,
            email: savedUser.email,
            role: savedUser.role,
            token: token
          });
        } catch (tokenError) {
          console.error('Error generating token:', tokenError);
          return res.status(500).json({ 
            message: 'Error generating authentication token', 
            error: tokenError.message 
          });
        }
      } else {
        console.error('User creation returned null/undefined');
        return res.status(400).json({ message: 'Invalid user data' });
      }
    } catch (createError) {
      console.error('Error during user creation:', createError);
      
      // Check for MongoDB duplicate key error
      if (createError.code === 11000) {
        return res.status(400).json({ message: 'Email already in use' });
      }
      
      // Check for validation errors
      if (createError.name === 'ValidationError') {
        const messages = Object.values(createError.errors).map(val => val.message);
        return res.status(400).json({ 
          message: 'Validation error', 
          errors: messages 
        });
      }
      
      // Check for bcrypt errors
      if (createError.message && createError.message.includes('bcrypt')) {
        return res.status(500).json({ 
          message: 'Error hashing password', 
          error: createError.message 
        });
      }
      
      // Generic error
      return res.status(500).json({ 
        message: 'Error creating user', 
        error: createError.message 
      });
    }
  } catch (error) {
    console.error('Server error during registration:', error);
    return res.status(500).json({ 
      message: 'Server error during registration', 
      error: error.message 
    });
  }
};

// @desc    Login user & get token
// @route   POST /api/auth/login
// @access  Public
exports.loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check for user email
    const user = await User.findOne({ email });
    
    // Check if user exists and password matches
    if (user && (await user.comparePassword(password))) {
      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: generateToken(user._id)
      });
    } else {
      res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get user profile
// @route   GET /api/auth/profile
// @access  Private
exports.getUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    
    if (user) {
      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      });
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Update user profile
// @route   PUT /api/auth/profile
// @access  Private
exports.updateUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    
    if (user) {
      user.name = req.body.name || user.name;
      user.email = req.body.email || user.email;
      
      if (req.body.password) {
        user.password = req.body.password;
      }
      
      const updatedUser = await user.save();
      
      res.json({
        _id: updatedUser._id,
        name: updatedUser.name,
        email: updatedUser.email,
        role: updatedUser.role,
        token: generateToken(updatedUser._id)
      });
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};