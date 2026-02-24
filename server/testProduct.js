require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => {
    console.error(`Error: ${err.message}`);
    process.exit(1);
  });

// Test product
const testProduct = {
  name: "Test Bike Helmet",
  description: "A high-quality bike helmet for safety.",
  price: 59.99,
  category: "Accessories",
  imageUrl: "https://images.unsplash.com/photo-1557687790-902ede7ab58c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  stock: 10,
  rating: 4.5,
  numReviews: 12
};

// Add test product
const addTestProduct = async () => {
  try {
    // Check if any products exist
    const existingProducts = await Product.find({});
    console.log(`Found ${existingProducts.length} existing products`);
    
    // Add test product
    const product = new Product(testProduct);
    await product.save();
    console.log('Test product added successfully');
    
    // Get all products to verify
    const allProducts = await Product.find({});
    console.log(`Total products now: ${allProducts.length}`);
    console.log('Products:', allProducts.map(p => ({ id: p._id, name: p.name })));
    
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

addTestProduct();