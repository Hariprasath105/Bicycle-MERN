require('dotenv').config();
const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB connected');
    
    // Define Product schema and model directly in this script
    const ProductSchema = new mongoose.Schema({
      name: {
        type: String,
        required: true,
        trim: true
      },
      description: {
        type: String,
        required: true
      },
      price: {
        type: Number,
        required: true,
        min: 0
      },
      category: {
        type: String,
        required: true,
        enum: ['Bikes', 'Frames', 'Brakes', 'Drivetrain', 'Wheels', 'Suspension', 'Handlebars', 'Accessories', 'Apparel', 'Other']
      },
      imageUrl: {
        type: String,
        required: true
      },
      stock: {
        type: Number,
        required: true,
        min: 0,
        default: 0
      },
      rating: {
        type: Number,
        min: 0,
        max: 5,
        default: 0
      },
      numReviews: {
        type: Number,
        default: 0
      },
      featured: {
        type: Boolean,
        default: false
      },
      createdAt: {
        type: Date,
        default: Date.now
      }
    });
    
    const Product = mongoose.model('Product', ProductSchema);
    
    // Sample product
    const newProduct = new Product({
      name: "Premium Carbon Road Bike",
      description: "Lightweight carbon frame road bike with electronic shifting. Perfect for racing and serious cyclists.",
      price: 4999.99,
      category: "Bikes",
      imageUrl: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      stock: 3,
      rating: 5.0,
      numReviews: 12,
      featured: true
    });
    
    // Save the product
    newProduct.save()
      .then(product => {
        console.log('Product added successfully:');
        console.log(JSON.stringify(product, null, 2));
        
        // Write the result to a file for reference
        const resultPath = path.join(__dirname, 'product_result.json');
        fs.writeFileSync(resultPath, JSON.stringify(product, null, 2));
        console.log(`Result saved to ${resultPath}`);
        
        // Disconnect from MongoDB
        mongoose.disconnect();
        console.log('MongoDB disconnected');
      })
      .catch(err => {
        console.error('Error adding product:', err);
        mongoose.disconnect();
      });
  })
  .catch(err => {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  });