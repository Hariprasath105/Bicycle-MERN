require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');

// Garage-specific products with images and prices
const garageProducts = [
  {
    name: "Professional Bike Repair Stand",
    description: "Heavy-duty repair stand with 360-degree rotation, adjustable height, and quick-release clamp. Perfect for home mechanics and professional shops.",
    price: 199.99,
    category: "Accessories",
    imageUrl: "https://images.unsplash.com/photo-1605106702734-205df224ecce?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    stock: 12,
    rating: 4.7,
    numReviews: 34,
    featured: true
  },
  {
    name: "Comprehensive Bike Tool Kit",
    description: "Professional-grade 48-piece tool kit with everything needed for bike maintenance and repair. Includes hex keys, torque wrench, chain tools, and more.",
    price: 149.95,
    category: "Accessories",
    imageUrl: "https://images.unsplash.com/photo-1518709766631-a6a7f45921c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    stock: 8,
    rating: 4.9,
    numReviews: 42,
    featured: true
  },
  {
    name: "Digital Tire Pressure Gauge",
    description: "Accurate digital pressure gauge with backlit display, designed specifically for bicycle tires. Measures up to 150 PSI with precision.",
    price: 24.99,
    category: "Accessories",
    imageUrl: "https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    stock: 25,
    rating: 4.6,
    numReviews: 28,
    featured: false
  },
  {
    name: "Premium Chain Lubricant",
    description: "Long-lasting, all-weather chain lubricant that reduces friction and extends drivetrain life. Repels dirt and water.",
    price: 12.99,
    category: "Accessories",
    imageUrl: "https://images.unsplash.com/photo-1559348349-86f1f65817fe?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    stock: 50,
    rating: 4.8,
    numReviews: 56,
    featured: false
  },
  {
    name: "Hydraulic Brake Bleed Kit",
    description: "Complete kit for bleeding Shimano, SRAM, and other hydraulic disc brake systems. Includes all necessary tools and fluids.",
    price: 45.99,
    category: "Brakes",
    imageUrl: "https://images.unsplash.com/photo-1558981852-426c6c22a060?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    stock: 15,
    rating: 4.7,
    numReviews: 31,
    featured: false
  },
  {
    name: "Bike Cleaning Kit",
    description: "Complete cleaning kit with biodegradable degreasers, frame polish, brushes, and microfiber cloths. Keep your bike looking and performing like new.",
    price: 39.99,
    category: "Accessories",
    imageUrl: "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    stock: 20,
    rating: 4.5,
    numReviews: 38,
    featured: true
  },
  {
    name: "Torque Wrench Set",
    description: "Precision torque wrench with 2-20Nm range and bit set. Essential for carbon components and precise adjustments.",
    price: 89.99,
    category: "Accessories",
    imageUrl: "https://images.unsplash.com/photo-1580893246395-52aead8960dc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    stock: 10,
    rating: 4.9,
    numReviews: 27,
    featured: false
  },
  {
    name: "Tubeless Tire Conversion Kit",
    description: "Everything needed to convert standard wheels to tubeless: valves, rim tape, sealant, and installation tools. Reduce flats and improve performance.",
    price: 59.99,
    category: "Wheels",
    imageUrl: "https://images.unsplash.com/photo-1517649763962-0c623066013b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    stock: 18,
    rating: 4.6,
    numReviews: 33,
    featured: false
  },
  {
    name: "Bike Storage Rack",
    description: "Wall-mounted storage solution for up to 4 bikes. Space-saving design with padded hooks to protect your frames.",
    price: 79.99,
    category: "Accessories",
    imageUrl: "https://images.unsplash.com/photo-1496147539180-13d714a4483a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    stock: 7,
    rating: 4.7,
    numReviews: 22,
    featured: true
  },
  {
    name: "Suspension Fork Service Kit",
    description: "Complete service kit for maintaining and rebuilding suspension forks. Includes seals, oil, and specialized tools.",
    price: 69.99,
    category: "Suspension",
    imageUrl: "https://images.unsplash.com/photo-1505705694340-019e1e335916?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    stock: 9,
    rating: 4.8,
    numReviews: 19,
    featured: false
  }
];

async function addGarageProducts() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected');
    
    // Add garage products (without deleting existing products)
    const createdProducts = await Product.insertMany(garageProducts);
    console.log(`${createdProducts.length} garage products added successfully`);
    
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

addGarageProducts();