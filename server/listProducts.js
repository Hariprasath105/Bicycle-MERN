require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');

async function listProducts() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected');
    
    const products = await Product.find({});
    console.log(`\nTotal products in database: ${products.length}\n`);
    
    if (products.length === 0) {
      console.log('No products found in database.');
    } else {
      products.forEach((product, index) => {
        console.log(`${index + 1}. ${product.name}`);
        console.log(`   Category: ${product.category}`);
        console.log(`   Price: $${product.price}`);
        console.log(`   Stock: ${product.stock}`);
        console.log(`   Rating: ${product.rating} (${product.numReviews} reviews)`);
        console.log('');
      });
    }
    
    mongoose.disconnect();
    console.log('MongoDB disconnected');
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

listProducts();
