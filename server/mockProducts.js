// Mock products for testing without MongoDB
const mockProducts = [
  // Formal Category (5 products)
  {
    _id: "1",
    name: "Classic Black Tuxedo",
    description: "Elegant black tuxedo with satin lapels, perfect for formal events and weddings. Tailored fit with premium wool blend fabric.",
    price: 599.99,
    category: "Formal",
    imageUrl: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    stock: 15,
    rating: 4.9,
    numReviews: 45,
    featured: true
  },
  {
    _id: "2",
    name: "Charcoal Grey Three-Piece Suit",
    description: "Sophisticated three-piece suit in charcoal grey. Includes jacket, vest, and trousers. Perfect for formal business occasions.",
    price: 699.99,
    category: "Formal",
    imageUrl: "https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    stock: 12,
    rating: 4.9,
    numReviews: 38,
    featured: true
  },
  {
    _id: "3",
    name: "Grey Wool Overcoat",
    description: "Elegant grey wool overcoat with notch lapels. Full-length design perfect for formal winter occasions.",
    price: 549.99,
    category: "Formal",
    imageUrl: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    stock: 14,
    rating: 4.8,
    numReviews: 36
  },
  {
    _id: "4",
    name: "Beige Linen Suit",
    description: "Lightweight linen suit in beige. Perfect for summer events and destination weddings. Breathable and comfortable.",
    price: 429.99,
    category: "Formal",
    imageUrl: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    stock: 11,
    rating: 4.7,
    numReviews: 33
  },
  {
    _id: "5",
    name: "Silk Bow Tie Set",
    description: "Premium silk bow tie with matching pocket square. Available in multiple colors. Perfect for formal events.",
    price: 49.99,
    category: "Formal",
    imageUrl: "https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    stock: 40,
    rating: 4.7,
    numReviews: 58
  },

  // Business Category (5 products)
  {
    _id: "6",
    name: "Navy Blue Business Suit",
    description: "Professional navy blue suit with modern slim fit. Made from breathable wool fabric, ideal for office and business meetings.",
    price: 449.99,
    category: "Business",
    imageUrl: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    stock: 20,
    rating: 4.8,
    numReviews: 52,
    featured: true
  },
  {
    _id: "7",
    name: "White Dress Shirt",
    description: "Classic white dress shirt with French cuffs. Essential for formal and business attire. Non-iron fabric for easy care.",
    price: 89.99,
    category: "Business",
    imageUrl: "https://images.unsplash.com/photo-1603252109303-2751441dd157?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    stock: 25,
    rating: 4.7,
    numReviews: 73
  },
  {
    _id: "8",
    name: "Striped Business Shirt",
    description: "Professional striped shirt in blue and white. Regular fit with button-down collar. Easy-care fabric.",
    price: 79.99,
    category: "Business",
    imageUrl: "https://images.unsplash.com/photo-1602810316498-ab67cf68c8e1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    stock: 28,
    rating: 4.6,
    numReviews: 64
  },
  {
    _id: "9",
    name: "Black Dress Pants",
    description: "Classic black dress pants with flat front. Tailored fit perfect for business and formal occasions.",
    price: 99.99,
    category: "Business",
    imageUrl: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    stock: 32,
    rating: 4.7,
    numReviews: 71
  },
  {
    _id: "10",
    name: "Cashmere V-Neck Sweater",
    description: "Luxurious cashmere sweater with V-neck design. Perfect layering piece for business casual and smart casual looks.",
    price: 199.99,
    category: "Business",
    imageUrl: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    stock: 18,
    rating: 4.8,
    numReviews: 47
  },

  // Casual Category (5 products)
  {
    _id: "11",
    name: "Casual Denim Shirt",
    description: "Comfortable denim shirt with button-down collar. Perfect for casual outings and weekend wear.",
    price: 79.99,
    category: "Casual",
    imageUrl: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    stock: 30,
    rating: 4.6,
    numReviews: 67,
    featured: true
  },
  {
    _id: "12",
    name: "Khaki Chinos",
    description: "Versatile khaki chinos with slim fit. Perfect for casual and smart-casual occasions. Stretch fabric for comfort.",
    price: 69.99,
    category: "Casual",
    imageUrl: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    stock: 35,
    rating: 4.5,
    numReviews: 89
  },
  {
    _id: "13",
    name: "Black Leather Jacket",
    description: "Premium leather jacket with quilted shoulders. Modern fit with multiple pockets. Perfect for casual evening wear.",
    price: 499.99,
    category: "Casual",
    imageUrl: "https://images.unsplash.com/photo-1551028719-00167b16eac5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    stock: 8,
    rating: 4.9,
    numReviews: 41
  },
  {
    _id: "14",
    name: "Polo Shirt Collection",
    description: "Classic polo shirt in premium cotton pique. Available in multiple colors. Perfect for casual and smart-casual wear.",
    price: 59.99,
    category: "Casual",
    imageUrl: "https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    stock: 45,
    rating: 4.5,
    numReviews: 92
  },
  {
    _id: "15",
    name: "Slim Fit Jeans",
    description: "Classic slim fit jeans in dark wash. Comfortable stretch denim perfect for everyday casual wear.",
    price: 89.99,
    category: "Casual",
    imageUrl: "https://images.unsplash.com/photo-1542272604-787c3835535d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    stock: 38,
    rating: 4.6,
    numReviews: 84
  },

  // Evening Category (3 products)
  {
    _id: "16",
    name: "Burgundy Velvet Blazer",
    description: "Luxurious burgundy velvet blazer for evening events. Shawl collar design with satin trim details.",
    price: 399.99,
    category: "Evening",
    imageUrl: "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    stock: 10,
    rating: 4.8,
    numReviews: 29,
    featured: true
  },
  {
    _id: "17",
    name: "Black Velvet Dinner Jacket",
    description: "Sophisticated black velvet dinner jacket with silk lapels. Perfect for upscale evening events.",
    price: 459.99,
    category: "Evening",
    imageUrl: "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    stock: 7,
    rating: 4.9,
    numReviews: 22
  },
  {
    _id: "18",
    name: "Satin Cummerbund Set",
    description: "Elegant satin cummerbund with matching bow tie. Essential accessory for formal evening wear.",
    price: 79.99,
    category: "Evening",
    imageUrl: "https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    stock: 25,
    rating: 4.6,
    numReviews: 31
  },

  // Party Category (3 products)
  {
    _id: "19",
    name: "Sequin Party Blazer",
    description: "Eye-catching sequin blazer for party and evening events. Slim fit with satin lapels. Make a statement.",
    price: 349.99,
    category: "Party",
    imageUrl: "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    stock: 7,
    rating: 4.6,
    numReviews: 24
  },
  {
    _id: "20",
    name: "Paisley Print Shirt",
    description: "Stylish paisley print shirt for party and evening occasions. Modern slim fit with unique pattern.",
    price: 119.99,
    category: "Party",
    imageUrl: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    stock: 13,
    rating: 4.4,
    numReviews: 31
  },
  {
    _id: "21",
    name: "Metallic Gold Blazer",
    description: "Bold metallic gold blazer for party events. Slim fit design with modern styling.",
    price: 379.99,
    category: "Party",
    imageUrl: "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    stock: 5,
    rating: 4.5,
    numReviews: 18
  },

  // Sports Category (3 products)
  {
    _id: "22",
    name: "Athletic Track Suit",
    description: "Comfortable track suit with moisture-wicking fabric. Perfect for sports and casual athletic wear.",
    price: 129.99,
    category: "Sports",
    imageUrl: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    stock: 22,
    rating: 4.5,
    numReviews: 56
  },
  {
    _id: "23",
    name: "Performance Running Shorts",
    description: "Lightweight running shorts with built-in compression liner. Quick-dry fabric for optimal performance.",
    price: 49.99,
    category: "Sports",
    imageUrl: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    stock: 40,
    rating: 4.6,
    numReviews: 78
  },
  {
    _id: "24",
    name: "Compression Training Shirt",
    description: "High-performance compression shirt for training and workouts. Moisture-wicking and breathable.",
    price: 59.99,
    category: "Sports",
    imageUrl: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    stock: 35,
    rating: 4.7,
    numReviews: 64
  },

  // Traditional Category (3 products)
  {
    _id: "25",
    name: "Traditional Kurta Set",
    description: "Elegant traditional kurta with matching pants. Perfect for cultural events and celebrations. Premium cotton fabric.",
    price: 159.99,
    category: "Traditional",
    imageUrl: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    stock: 16,
    rating: 4.9,
    numReviews: 39
  },
  {
    _id: "26",
    name: "Embroidered Sherwani",
    description: "Luxurious embroidered sherwani for weddings and special occasions. Intricate handwork with premium silk fabric.",
    price: 899.99,
    category: "Traditional",
    imageUrl: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    stock: 5,
    rating: 5.0,
    numReviews: 27
  },
  {
    _id: "27",
    name: "Silk Dhoti Pants",
    description: "Traditional silk dhoti pants for cultural events. Comfortable and elegant design.",
    price: 89.99,
    category: "Traditional",
    imageUrl: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    stock: 20,
    rating: 4.7,
    numReviews: 42
  }
];

module.exports = mockProducts;
