require('dotenv').config();
const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');

// Log file path
const logPath = path.join(__dirname, 'product_log.txt');

// Function to log messages
function log(message) {
  const timestamp = new Date().toISOString();
  const logMessage = `${timestamp}: ${message}\n`;
  
  console.log(message);
  fs.appendFileSync(logPath, logMessage);
}

// Clear log file
fs.writeFileSync(logPath, '');

// Sample products
const products = [
  {
    name: "Trek Fuel EX 8 Mountain Bike",
    description: "A versatile trail bike with 130mm of travel, featuring a lightweight aluminum frame and high-performance components for all-mountain riding.",
    price: 3499.99,
    category: "Bikes",
    imageUrl: "https://images.unsplash.com/photo-1575585269294-7d28dd912db8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    stock: 5,
    rating: 4.9,
    numReviews: 28,
    featured: true
  },
  {
    name: "Specialized Stumpjumper Comp",
    description: "The ultimate trail bike with 140mm of travel, featuring SWAT storage, asymmetrical frame design, and excellent climbing efficiency.",
    price: 4200.00,
    category: "Bikes",
    imageUrl: "https://images.unsplash.com/photo-1576435728678-68d0fbf94e91?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    stock: 3,
    rating: 4.8,
    numReviews: 32,
    featured: true
  },
  {
    name: "Shimano XT M8120 Disc Brake Set",
    description: "High-performance hydraulic disc brake set with 4-piston calipers for excellent stopping power in all conditions.",
    price: 249.99,
    category: "Brakes",
    imageUrl: "https://images.unsplash.com/photo-1605282003441-a966bb348668?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    stock: 15,
    rating: 4.8,
    numReviews: 42,
    featured: false
  }
];

log('Starting product addition script...');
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
      
      // Clear existing products
      const deleteResult = await Product.deleteMany({});
      log(`Deleted ${deleteResult.deletedCount} existing products`);
      
      // Add new products
      for (const productData of products) {
        const product = new Product(productData);
        const savedProduct = await product.save();
        log(`Added product: ${savedProduct.name} (ID: ${savedProduct._id})`);
      }
      
      // Verify products were added
      const count = await Product.countDocuments();
      log(`Total products in database: ${count}`);
      
      // Get all products
      const allProducts = await Product.find({});
      log(`Retrieved ${allProducts.length} products from database`);
      
      // Write products to file
      const productsJson = JSON.stringify(allProducts, null, 2);
      fs.writeFileSync(path.join(__dirname, 'all_products.json'), productsJson);
      log('Saved all products to all_products.json');
      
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