require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');

// Sample products from addSampleProducts.js
const sampleProducts = [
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
    description: "High-performance hydraulic disc brake set with 4-piston calipers for excellent stopping power in all conditions.",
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
    imageUrl: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcT5c7MVlLAlcVGg-5OwqZ242G6cISAmhQ7Ggqrc_hluivsMPYq_nOCleK0YdfpeimpMfhitja2dDELDRNpzlPEf_MooZWyhtOdJJIZia2cSileFinW2ETsU5w",
    stock: 10,
    rating: 4.8,
    numReviews: 47,
    featured: false
  }
];

// Bike parts products from addBikePartsProducts.js
const bikePartsProducts = [
  {
    name: "Shimano Deore XT Drivetrain Group",
    description: "Complete 12-speed drivetrain group including shifters, derailleurs, cassette, and chain. Reliable performance for trail and mountain biking.",
    price: 549.99,
    category: "Drivetrain",
    imageUrl: "https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    stock: 6,
    rating: 4.9,
    numReviews: 37,
    featured: true
  },
  {
    name: "Carbon Fiber Handlebar",
    description: "Lightweight carbon fiber handlebar with 31.8mm clamp diameter. Reduces vibration and weight while maintaining strength.",
    price: 129.99,
    category: "Handlebars",
    imageUrl: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    stock: 12,
    rating: 4.7,
    numReviews: 29,
    featured: false
  },
  {
    name: "Tubeless-Ready Wheelset",
    description: "Lightweight aluminum wheelset with sealed bearings and tubeless-ready rims. Compatible with 8-12 speed cassettes.",
    price: 399.99,
    category: "Wheels",
    imageUrl: "https://images.unsplash.com/photo-1511994298241-608e28f14fde?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    stock: 8,
    rating: 4.8,
    numReviews: 24,
    featured: true
  },
  {
    name: "RockShox Pike Ultimate Fork",
    description: "Premium trail fork with 140mm travel, Charger 2.1 RC2 damper, and DebonAir spring. Unmatched performance and adjustability.",
    price: 899.99,
    category: "Suspension",
    imageUrl: "https://images.unsplash.com/photo-1505705694340-019e1e335916?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    stock: 4,
    rating: 5.0,
    numReviews: 18,
    featured: true
  },
  {
    name: "SRAM Code RSC Disc Brakes",
    description: "High-performance 4-piston hydraulic disc brakes with tool-free reach adjustment and SwingLink technology for precise modulation.",
    price: 249.99,
    category: "Brakes",
    imageUrl: "https://images.unsplash.com/photo-1605282003441-a966bb348668?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    stock: 10,
    rating: 4.9,
    numReviews: 31,
    featured: false
  },
  {
    name: "Premium Carbon Fiber Frame",
    description: "High-modulus carbon fiber frame with internal cable routing. Lightweight and responsive with modern trail geometry.",
    price: 1999.99,
    category: "Frames",
    imageUrl: "https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    stock: 3,
    rating: 4.9,
    numReviews: 15,
    featured: true
  },
  {
    name: "Ergonomic Saddle",
    description: "Anatomically designed saddle with pressure relief channel and memory foam padding. Ideal for long rides and comfort.",
    price: 89.99,
    category: "Accessories",
    imageUrl: "https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    stock: 20,
    rating: 4.6,
    numReviews: 42,
    featured: false
  },
  {
    name: "Clipless Pedal Set",
    description: "Dual-sided clipless pedals with adjustable tension and wide platform. Includes cleats and hardware.",
    price: 79.99,
    category: "Drivetrain",
    imageUrl: "https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    stock: 15,
    rating: 4.7,
    numReviews: 36,
    featured: false
  },
  {
    name: "High-Performance Tire Set",
    description: "Set of two all-terrain tires with reinforced sidewalls and aggressive tread pattern. Tubeless-ready with excellent grip in all conditions.",
    price: 119.99,
    category: "Wheels",
    imageUrl: "https://images.unsplash.com/photo-1517649763962-0c623066013b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    stock: 22,
    rating: 4.8,
    numReviews: 47,
    featured: false
  },
  {
    name: "Wireless Dropper Seatpost",
    description: "Wireless actuated dropper post with 150mm travel and remote. Quick installation with no cables to route.",
    price: 349.99,
    category: "Accessories",
    imageUrl: "https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    stock: 7,
    rating: 4.9,
    numReviews: 23,
    featured: true
  }
];

// Combine all products
const allProducts = [...sampleProducts, ...bikePartsProducts];

async function addAllProducts() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected');
    
    // Delete existing products
    await Product.deleteMany({});
    console.log('Existing products deleted');
    
    // Add all products
    const createdProducts = await Product.insertMany(allProducts);
    console.log(`${createdProducts.length} products added successfully`);
    
    // Log the products that were added
    createdProducts.forEach((product, index) => {
      console.log(`${index + 1}. ${product.name} - $${product.price}`);
    });
    
    // Disconnect from MongoDB
    mongoose.disconnect();
    console.log('MongoDB disconnected');
    
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

addAllProducts();