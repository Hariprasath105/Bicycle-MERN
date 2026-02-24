require('dotenv').config();
const mongoose = require('mongoose');
const products = require('./data/productSeeds');
const Product = require('./models/Product');
const User = require('./models/User');
const Order = require('./models/Order');
const Cart = require('./models/Cart');

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => {
    console.error(`Error: ${err.message}`);
    process.exit(1);
  });

// Import data
const importData = async () => {
  try {
    // Clear existing data
    await Product.deleteMany();
    console.log('Products deleted');

    // Import products
    await Product.insertMany(products);
    console.log('Products imported');

    console.log('Data import completed');
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

// Delete all data
const destroyData = async () => {
  try {
    await Product.deleteMany();
    console.log('Products deleted');

    await User.deleteMany();
    console.log('Users deleted');

    await Order.deleteMany();
    console.log('Orders deleted');

    await Cart.deleteMany();
    console.log('Carts deleted');

    console.log('All data destroyed');
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

// Run script based on command line argument
if (process.argv[2] === '-d') {
  destroyData();
} else {
  importData();
}