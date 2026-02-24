require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');

// Sample products data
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
    name: "Santa Cruz Hightower Carbon",
    description: "A versatile 29er trail bike with 145mm of VPP suspension, designed for aggressive trail riding and technical descents.",
    price: 5899.99,
    category: "Bikes",
    imageUrl: "https://images.unsplash.com/photo-1571068316344-75bc76f77890?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    stock: 2,
    rating: 4.9,
    numReviews: 45,
    featured: false
  },
  {
    name: "Shimano XT M8120 Disc Brake Set",
    description: "High-performance hydraulic disc brake set with 4-piston calipers for excellent stopping power in all conditions. Includes Ice-Tech brake pads for improved heat dissipation.",
    price: 249.99,
    category: "Brakes",
    imageUrl: "https://images.unsplash.com/photo-1605282003441-a966bb348668?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    stock: 15,
    rating: 4.8,
    numReviews: 42,
    featured: false
  },
  {
    name: "POC Ventral SPIN Helmet",
    description: "An aerodynamic road cycling helmet with SPIN technology for enhanced protection against rotational impacts.",
    price: 290.00,
    category: "Accessories",
    imageUrl: "https://images.unsplash.com/photo-1557687790-902ede7ab58c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    stock: 10,
    rating: 4.8,
    numReviews: 47,
    featured: false
  }
];

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log('MongoDB connected');
    
    try {
      // Clear existing products
      await Product.deleteMany({});
      console.log('Existing products deleted');
      
      // Add new products
      const insertedProducts = await Product.insertMany(products);
      console.log(`${insertedProducts.length} products added successfully`);
      
      // Log the first product as a sample
      console.log('Sample product:', insertedProducts[0]);
    } catch (error) {
      console.error('Error seeding products:', error);
    }
    
    // Disconnect from MongoDB
    mongoose.disconnect();
    console.log('MongoDB disconnected');
  })
  .catch(err => {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  });