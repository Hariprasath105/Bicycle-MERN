require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');

// Sample product
const sampleProduct = {
  name: "Verified Test Product",
  description: "This product is added to verify the database connection is working properly.",
  price: 99.99,
  category: "Accessories",
  imageUrl: "https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  stock: 10,
  rating: 4.5,
  numReviews: 5,
  featured: true
};

async function addAndVerifyProduct() {
  let connection;
  try {
    // Connect to MongoDB
    console.log('Connecting to MongoDB...');
    console.log('MongoDB URI:', process.env.MONGO_URI);
    connection = await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected successfully');
    
    // Check if products exist
    console.log('Checking for existing products...');
    const existingCount = await Product.countDocuments();
    console.log(`Found ${existingCount} existing products`);
    
    // Add sample product
    console.log('Adding sample product...');
    const product = await Product.create(sampleProduct);
    console.log('Sample product added successfully:');
    console.log(JSON.stringify(product, null, 2));
    
    // Verify product was added
    console.log('Verifying product was added...');
    const verifyProduct = await Product.findById(product._id);
    if (verifyProduct) {
      console.log('Product verification successful!');
      console.log(`Product name: ${verifyProduct.name}`);
      console.log(`Product price: $${verifyProduct.price}`);
    } else {
      console.error('Product verification failed! Product not found after adding.');
    }
    
    // Get all products
    console.log('Getting all products...');
    const allProducts = await Product.find({});
    console.log(`Total products in database: ${allProducts.length}`);
    
    // Log first 3 products
    if (allProducts.length > 0) {
      console.log('Sample of products in database:');
      allProducts.slice(0, 3).forEach((p, i) => {
        console.log(`${i+1}. ${p.name} - $${p.price} (${p.category})`);
      });
    }
    
    console.log('Operation completed successfully');
  } catch (error) {
    console.error('Error:', error);
  } finally {
    // Disconnect from MongoDB
    if (connection) {
      await mongoose.disconnect();
      console.log('MongoDB disconnected');
    }
    process.exit(0);
  }
}

// Run the function
addAndVerifyProduct();