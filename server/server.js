const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const authRoutes = require('./routes/auth');
const productRoutes = require('./routes/products');
const orderRoutes = require('./routes/orders');
const cartRoutes = require('./routes/cart');

// Load environment variables
dotenv.config();

// Create Express app
const app = express();

// Use CORS middleware
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:3000', '*'],
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true
}));

// Additional CORS headers for all responses
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  
  // Handle preflight requests
  if (req.method === 'OPTIONS') {
    return res.sendStatus(200);
  }
  
  next();
});

// Parse JSON bodies
app.use(express.json({ limit: '10mb' }));

// Serve static files from the public directory
app.use(express.static('public'));
console.log('Serving static files from:', __dirname + '/public');

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB connection error:', err));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/cart', cartRoutes);

// Test endpoint to verify mock data
app.get('/api/test-products', (req, res) => {
  const mockProducts = require('./mockProducts');
  res.json({ success: true, count: mockProducts.length, products: mockProducts });
});

// Basic routes for testing
app.get('/', (req, res) => {
  res.send('Dress Shop API is running');
});

// CORS test endpoint
app.get('/api/cors-test', (req, res) => {
  res.json({ 
    success: true, 
    message: 'CORS is working properly',
    timestamp: new Date().toISOString()
  });
});

// Products test endpoint
app.get('/api/products-test', async (req, res) => {
  try {
    const Product = require('./models/Product');
    const products = await Product.find({}).limit(10);
    
    res.json({
      success: true,
      count: products.length,
      products: products,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Error in products test endpoint:', error);
    res.status(500).json({ 
      success: false, 
      message: error.message,
      timestamp: new Date().toISOString()
    });
  }
});

// Test route for debugging
app.post('/api/test', (req, res) => {
  try {
    console.log('Test endpoint called with body:', req.body);
    res.json({ 
      success: true, 
      message: 'Test endpoint working',
      receivedData: req.body,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Error in test endpoint:', error);
    res.status(500).json({ success: false, message: error.message });
  }
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});