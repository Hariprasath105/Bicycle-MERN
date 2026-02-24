require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');

async function updateHelmetImage() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected');
    
    // Find the POC Ventral SPIN Helmet product and update its image
    const updatedProduct = await Product.findOneAndUpdate(
      { name: "POC Ventral SPIN Helmet" },
      { 
        imageUrl: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcT5c7MVlLAlcVGg-5OwqZ242G6cISAmhQ7Ggqrc_hluivsMPYq_nOCleK0YdfpeimpMfhitja2dDELDRNpzlPEf_MooZWyhtOdJJIZia2cSileFinW2ETsU5w"
      },
      { new: true }
    );
    
    if (updatedProduct) {
      console.log('Product image updated successfully:', updatedProduct.name);
    } else {
      console.log('Product not found');
    }
    
    // Disconnect from MongoDB
    mongoose.disconnect();
    console.log('MongoDB disconnected');
    
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

updateHelmetImage();