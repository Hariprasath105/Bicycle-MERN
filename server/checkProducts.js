require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');
const fs = require('fs');

async function checkProducts() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected');
    
    // Get total count of products
    const totalCount = await Product.countDocuments();
    console.log(`Total products in database: ${totalCount}`);
    
    // Get count by category
    const categories = await Product.distinct('category');
    console.log('\nProducts by category:');
    
    for (const category of categories) {
      const count = await Product.countDocuments({ category });
      console.log(`- ${category}: ${count} products`);
    }
    
    // Get featured products
    const featuredCount = await Product.countDocuments({ featured: true });
    console.log(`\nFeatured products: ${featuredCount}`);
    
    // Get sample products (first 5)
    const sampleProducts = await Product.find({}).limit(5);
    console.log('\nSample products:');
    sampleProducts.forEach((product, index) => {
      console.log(`${index + 1}. ${product.name} - $${product.price} (${product.category})`);
    });
    
    // Save all products to a JSON file for reference
    const allProducts = await Product.find({});
    fs.writeFileSync('all_products.json', JSON.stringify(allProducts, null, 2));
    console.log('\nAll products saved to all_products.json');
    
    // Disconnect from MongoDB
    mongoose.disconnect();
    console.log('MongoDB disconnected');
    
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

checkProducts();