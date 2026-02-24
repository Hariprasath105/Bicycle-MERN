require('dotenv').config();
const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');

// Log file path
const logPath = path.join(__dirname, 'debug_log.txt');

// Function to log messages
function log(message) {
  const timestamp = new Date().toISOString();
  const logMessage = `${timestamp}: ${message}\n`;
  
  console.log(message);
  fs.appendFileSync(logPath, logMessage);
}

// Clear log file
fs.writeFileSync(logPath, '');

log('Starting debug script...');
log(`MongoDB URI: ${process.env.MONGO_URI}`);

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    log('MongoDB connected successfully');
    
    try {
      // Define Product schema
      const ProductSchema = new mongoose.Schema({
        name: { type: String, required: true, trim: true },
        description: { type: String, required: true },
        price: { type: Number, required: true, min: 0 },
        category: { 
          type: String, 
          required: true,
          enum: ['Bikes', 'Frames', 'Brakes', 'Drivetrain', 'Wheels', 'Suspension', 'Handlebars', 'Accessories', 'Apparel', 'Other']
        },
        imageUrl: { type: String, required: true },
        stock: { type: Number, required: true, min: 0, default: 0 },
        rating: { type: Number, min: 0, max: 5, default: 0 },
        numReviews: { type: Number, default: 0 },
        featured: { type: Boolean, default: false },
        createdAt: { type: Date, default: Date.now }
      });
      
      // Check if model is already registered
      let Product;
      try {
        Product = mongoose.model('Product');
        log('Using existing Product model');
      } catch (e) {
        Product = mongoose.model('Product', ProductSchema);
        log('Created new Product model');
      }
      
      // Count products
      const count = await Product.countDocuments();
      log(`Total products in database: ${count}`);
      
      if (count === 0) {
        log('No products found in the database!');
        
        // Add a test product
        const testProduct = new Product({
          name: "Test Product",
          description: "This is a test product added for debugging purposes.",
          price: 99.99,
          category: "Accessories",
          imageUrl: "https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
          stock: 10,
          rating: 4.5,
          numReviews: 5,
          featured: true
        });
        
        const savedProduct = await testProduct.save();
        log(`Added test product: ${savedProduct.name} (ID: ${savedProduct._id})`);
      } else {
        // Get all products
        const allProducts = await Product.find({});
        log(`Retrieved ${allProducts.length} products from database`);
        
        // Log first 3 products
        log('\nSample products:');
        allProducts.slice(0, 3).forEach((product, index) => {
          log(`${index + 1}. ${product.name} - $${product.price} (${product.category})`);
        });
        
        // Write products to file
        const productsJson = JSON.stringify(allProducts, null, 2);
        fs.writeFileSync(path.join(__dirname, 'debug_products.json'), productsJson);
        log('Saved all products to debug_products.json');
      }
      
    } catch (error) {
      log(`ERROR: ${error.message}`);
      log(error.stack);
    } finally {
      // Disconnect from MongoDB
      mongoose.disconnect();
      log('MongoDB disconnected');
    }
  })
  .catch(err => {
    log(`MongoDB connection error: ${err.message}`);
    log(err.stack);
  });