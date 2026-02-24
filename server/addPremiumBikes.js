require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');

// Premium bikes with images and prices
const premiumBikes = [
  {
    name: "Carbon Fiber Mountain Bike Pro",
    description: "Full-suspension carbon fiber mountain bike with 29\" wheels, 150mm travel, and electronic shifting. The ultimate trail and enduro machine.",
    price: 7499.99,
    category: "Bikes",
    imageUrl: "https://images.unsplash.com/photo-1571068316344-75bc76f77890?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    stock: 2,
    rating: 5.0,
    numReviews: 12,
    featured: true
  },
  {
    name: "Ultralight Carbon Road Bike",
    description: "Professional-grade carbon road bike weighing just 15 lbs. Features electronic shifting, carbon wheels, and aerodynamic frame design.",
    price: 8999.99,
    category: "Bikes",
    imageUrl: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    stock: 3,
    rating: 4.9,
    numReviews: 15,
    featured: true
  },
  {
    name: "Electric Mountain Bike",
    description: "High-performance electric mountain bike with 160mm travel, integrated battery, and powerful mid-drive motor. Extends your range and climbing ability.",
    price: 5999.99,
    category: "Bikes",
    imageUrl: "https://images.unsplash.com/photo-1575585269294-7d28dd912db8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    stock: 4,
    rating: 4.8,
    numReviews: 23,
    featured: true
  },
  {
    name: "Gravel Adventure Bike",
    description: "Versatile carbon gravel bike designed for all-day comfort on mixed terrain. Features wide tire clearance, multiple mounting points, and stable geometry.",
    price: 4299.99,
    category: "Bikes",
    imageUrl: "https://images.unsplash.com/photo-1576435728678-68d0fbf94e91?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    stock: 5,
    rating: 4.7,
    numReviews: 19,
    featured: false
  },
  {
    name: "Downhill Racing Bike",
    description: "World Cup-proven downhill bike with 200mm travel, adjustable geometry, and premium components. Built for speed on the most demanding descents.",
    price: 6499.99,
    category: "Bikes",
    imageUrl: "https://images.unsplash.com/photo-1571068316344-75bc76f77890?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    stock: 2,
    rating: 4.9,
    numReviews: 14,
    featured: false
  }
];

async function addPremiumBikes() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected');
    
    // Add premium bikes (without deleting existing products)
    const createdProducts = await Product.insertMany(premiumBikes);
    console.log(`${createdProducts.length} premium bikes added successfully`);
    
    // Log the products that were added
    createdProducts.forEach((product, index) => {
      console.log(`${index + 1}. ${product.name} - $${product.price}`);
    });
    
    // Get total count of products in database
    const totalCount = await Product.countDocuments();
    console.log(`Total products in database: ${totalCount}`);
    
    // Disconnect from MongoDB
    mongoose.disconnect();
    console.log('MongoDB disconnected');
    
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

addPremiumBikes();