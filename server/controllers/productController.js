const Product = require('../models/Product');
const mockProducts = require('../generate70Products');

// @desc    Get all products
// @route   GET /api/products
// @access  Public
exports.getProducts = async (req, res) => {
  try {
    console.log('GET /api/products endpoint called');
    const products = await Product.find({});
    console.log(`Found ${products.length} products`);
    
    // If no products in DB, return mock data
    if (products.length === 0) {
      console.log('No products in DB, returning mock data');
      return res.json(mockProducts);
    }
    
    res.json(products);
  } catch (error) {
    console.error('Error in getProducts:', error);
    // Return mock data on error
    res.json(mockProducts);
  }
};

// @desc    Get featured products
// @route   GET /api/products/featured
// @access  Public
exports.getFeaturedProducts = async (req, res) => {
  try {
    let featuredProducts = await Product.find({ featured: true }).limit(4);
    
    if (featuredProducts.length === 0) {
      featuredProducts = await Product.find({})
        .sort({ createdAt: -1 })
        .limit(4);
    }
    
    // If still no products, return mock featured products
    if (featuredProducts.length === 0) {
      return res.json(mockProducts.filter(p => p.featured).slice(0, 4));
    }
    
    res.json(featuredProducts);
  } catch (error) {
    console.error(error);
    res.json(mockProducts.filter(p => p.featured).slice(0, 4));
  }
};

// @desc    Get single product by ID
// @route   GET /api/products/:id
// @access  Public
exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    
    if (product) {
      res.json(product);
    } else {
      // If not found in DB, check mock products
      const mockProduct = mockProducts.find(p => p._id === req.params.id);
      if (mockProduct) {
        res.json(mockProduct);
      } else {
        res.status(404).json({ message: 'Product not found' });
      }
    }
  } catch (error) {
    console.error(error);
    // If error (invalid ObjectId), try mock products
    const mockProduct = mockProducts.find(p => p._id === req.params.id);
    if (mockProduct) {
      res.json(mockProduct);
    } else {
      res.status(500).json({ message: 'Server error' });
    }
  }
};

// @desc    Create a product
// @route   POST /api/products
// @access  Private/Admin
exports.createProduct = async (req, res) => {
  try {
    const { name, description, price, category, imageUrl, stock, featured } = req.body;
    
    const product = await Product.create({
      name,
      description,
      price,
      category,
      imageUrl,
      stock,
      featured: featured || false
    });
    
    res.status(201).json(product);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Update a product
// @route   PUT /api/products/:id
// @access  Private/Admin
exports.updateProduct = async (req, res) => {
  try {
    const { name, description, price, category, imageUrl, stock, featured } = req.body;
    
    const product = await Product.findById(req.params.id);
    
    if (product) {
      product.name = name || product.name;
      product.description = description || product.description;
      product.price = price || product.price;
      product.category = category || product.category;
      product.imageUrl = imageUrl || product.imageUrl;
      product.stock = stock !== undefined ? stock : product.stock;
      product.featured = featured !== undefined ? featured : product.featured;
      
      const updatedProduct = await product.save();
      res.json(updatedProduct);
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Delete a product
// @route   DELETE /api/products/:id
// @access  Private/Admin
exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    
    if (product) {
      await product.deleteOne();
      res.json({ message: 'Product removed' });
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};