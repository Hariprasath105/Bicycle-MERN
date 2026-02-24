require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');

// Sample product data
const sampleProduct = {
  name: "Mountain Bike Pro 2024",
  description: "A high-performance mountain bike with advanced suspension and lightweight frame. Perfect for trail riding and downhill adventures.",
  price: 1299.99,
  category: "Bikes",
  imageUrl: "https://images.unsplash.com/photo-1576435728678-68d0fbf94e91?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  stock: 10,
  rating: 4.8,
  numReviews: 24,
  featured: true
};

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log('MongoDB connected');
    
    try {
      // Check if products exist
      const existingProducts = await Product.find({});
      console.log(`Found ${existingProducts.length} existing products`);
      
      if (existingProducts.length === 0) {
        // Add sample product
        const product = await Product.create(sampleProduct);
        console.log('Sample product added:', product);
        
        // Add more products
        const moreProducts = [
          {
            name: "Carbon Road Bike",
            description: "Lightweight carbon frame road bike with Shimano 105 groupset. Ideal for racing and long-distance rides.",
            price: 1899.99,
            category: "Bikes",
            imageUrl: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            stock: 5,
            rating: 4.9,
            numReviews: 18,
            featured: true
          },
          {
            name: "Premium Bike Helmet",
            description: "Safety-certified bike helmet with adjustable fit system and excellent ventilation.",
            price: 89.99,
            category: "Accessories",
            imageUrl: "https://images.unsplash.com/photo-1557687790-902ede7ab58c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            stock: 25,
            rating: 4.7,
            numReviews: 42,
            featured: false
          },
          {
            name: "Shimano XT Disc Brakes",
            description: "High-performance hydraulic disc brakes for mountain bikes. Excellent stopping power in all conditions.",
            price: 199.99,
            category: "Brakes",
            imageUrl: "https://images.unsplash.com/photo-1605282003441-a966bb348668?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            stock: 15,
            rating: 4.8,
            numReviews: 36,
            featured: false
          }
        ];
        
        const addedProducts = await Product.insertMany(moreProducts);
        console.log(`Added ${addedProducts.length} more products`);
      } else {
        console.log('Database already has products. No new products added.');
      }
    } catch (error) {
      console.error('Error adding products:', error);
    }
    
    // Disconnect from MongoDB
    mongoose.disconnect();
    console.log('MongoDB disconnected');
  })
  .catch(err => {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  });