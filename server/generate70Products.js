// Generate 70 products programmatically
const categories = {
  Formal: 15,
  Business: 10,
  Casual: 15,
  Evening: 10,
  Party: 10,
  Sports: 10,
  Traditional: 10
};

const products = [];
let id = 1;

// Formal products (15)
const formalItems = ['Tuxedo', 'Three-Piece Suit', 'Overcoat', 'Linen Suit', 'Bow Tie Set', 'Formal Vest', 'Dress Shoes', 'Cufflinks Set', 'Pocket Square', 'Formal Belt', 'Suspenders', 'Wing Collar Shirt', 'Pleated Dress Pants', 'Morning Coat', 'Tailcoat'];
const formalImages = [
  'https://images.unsplash.com/photo-1507679799987-c73779587ccf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'https://i.pinimg.com/originals/7c/67/8a/7c678a3a0dec27e0be8419bf5a371ccf.jpg',
  'https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1507679799987-c73779587ccf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1533867617858-e7b97e060509?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1603252109303-2751441dd157?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1507679799987-c73779587ccf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1507679799987-c73779587ccf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
];
formalItems.forEach((item, i) => {
  products.push({
    _id: String(id++),
    name: `${item} ${i + 1}`,
    description: `Premium ${item.toLowerCase()} for formal occasions. High-quality craftsmanship and elegant design.`,
    price: 2500 + (i * 300),
    category: 'Formal',
    imageUrl: formalImages[i],
    stock: 10 + i,
    rating: 4.5 + (i % 5) * 0.1,
    numReviews: 20 + i * 3,
    featured: i < 2
  });
});

// Business products (10)
const businessItems = ['Business Suit', 'Dress Shirt', 'Striped Shirt', 'Dress Pants', 'Sweater', 'Blazer', 'Oxford Shoes', 'Leather Belt', 'Briefcase', 'Tie Collection'];
const businessImages = [
  'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1603252109303-2751441dd157?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1602810316498-ab67cf68c8e1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1533867617858-e7b97e060509?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
];
businessItems.forEach((item, i) => {
  products.push({
    _id: String(id++),
    name: `${item} ${i + 1}`,
    description: `Professional ${item.toLowerCase()} for business settings. Modern fit and premium materials.`,
    price: 2000 + (i * 250),
    category: 'Business',
    imageUrl: businessImages[i],
    stock: 15 + i,
    rating: 4.6 + (i % 4) * 0.1,
    numReviews: 30 + i * 5,
    featured: i < 2
  });
});

// Casual products (15)
const casualItems = ['Denim Shirt', 'Chinos', 'Leather Jacket', 'Polo Shirt', 'Jeans', 'T-Shirt', 'Hoodie', 'Sneakers', 'Casual Blazer', 'Henley Shirt', 'Cargo Pants', 'Bomber Jacket', 'Flannel Shirt', 'Sweatshirt', 'Canvas Shoes'];
const casualImages = [
  'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1551028719-00167b16eac5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1542272604-787c3835535d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1556821840-3a63f95609a7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1622445275463-afa2ab738c34?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1556821840-3a63f95609a7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
];
casualItems.forEach((item, i) => {
  products.push({
    _id: String(id++),
    name: `${item} ${i + 1}`,
    description: `Comfortable ${item.toLowerCase()} for casual wear. Perfect for everyday style and weekend outings.`,
    price: 1500 + (i * 200),
    category: 'Casual',
    imageUrl: casualImages[i],
    stock: 20 + i,
    rating: 4.4 + (i % 6) * 0.1,
    numReviews: 40 + i * 4,
    featured: i < 2
  });
});

// Evening products (10)
const eveningItems = ['Velvet Blazer', 'Dinner Jacket', 'Cummerbund Set', 'Patent Leather Shoes', 'Silk Scarf', 'Evening Vest', 'Dress Watch', 'Formal Gloves', 'Opera Coat', 'Satin Lapel Jacket'];
const eveningImages = [
  'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1507679799987-c73779587ccf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1533867617858-e7b97e060509?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1524592094714-0f0654e20314?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1605408499391-6368c628ef42?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
];
eveningItems.forEach((item, i) => {
  products.push({
    _id: String(id++),
    name: `${item} ${i + 1}`,
    description: `Elegant ${item.toLowerCase()} for evening events. Sophisticated design for special occasions.`,
    price: 3000 + (i * 350),
    category: 'Evening',
    imageUrl: eveningImages[i],
    stock: 8 + i,
    rating: 4.7 + (i % 4) * 0.1,
    numReviews: 25 + i * 3,
    featured: i < 2
  });
});

// Party products (10)
const partyItems = ['Sequin Blazer', 'Paisley Shirt', 'Metallic Blazer', 'Printed Shirt', 'Velvet Pants', 'Statement Jacket', 'Designer Sneakers', 'Bold Tie', 'Patterned Vest', 'Shiny Loafers'];
const partyImages = [
  'https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1602810316498-ab67cf68c8e1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1551028719-00167b16eac5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1589756823695-278bc8356c60?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1533867617858-e7b97e060509?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
];
partyItems.forEach((item, i) => {
  products.push({
    _id: String(id++),
    name: `${item} ${i + 1}`,
    description: `Eye-catching ${item.toLowerCase()} for parties. Stand out with bold style and unique design.`,
    price: 2500 + (i * 280),
    category: 'Party',
    imageUrl: partyImages[i],
    stock: 10 + i,
    rating: 4.5 + (i % 5) * 0.1,
    numReviews: 20 + i * 2,
    featured: i < 2
  });
});

// Sports products (10)
const sportsItems = ['Track Suit', 'Running Shorts', 'Training Shirt', 'Gym Pants', 'Athletic Jacket', 'Sports Shoes', 'Compression Tights', 'Tank Top', 'Windbreaker', 'Sweatpants'];
const sportsImages = [
  'https://images.unsplash.com/photo-1556821840-3a63f95609a7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1556821840-3a63f95609a7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1556821840-3a63f95609a7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1556821840-3a63f95609a7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
];
sportsItems.forEach((item, i) => {
  products.push({
    _id: String(id++),
    name: `${item} ${i + 1}`,
    description: `Performance ${item.toLowerCase()} for sports. Moisture-wicking and comfortable for active wear.`,
    price: 1500 + (i * 150),
    category: 'Sports',
    imageUrl: sportsImages[i],
    stock: 25 + i,
    rating: 4.6 + (i % 5) * 0.1,
    numReviews: 50 + i * 6,
    featured: i < 2
  });
});

// Traditional products (10)
const traditionalItems = ['Kurta Set', 'Sherwani', 'Dhoti Pants', 'Nehru Jacket', 'Pathani Suit', 'Bandhgala', 'Jodhpuri Suit', 'Angarkha', 'Achkan', 'Traditional Turban'];
const traditionalImages = [
  'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1610652492500-ded49ceeb378?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
];
traditionalItems.forEach((item, i) => {
  products.push({
    _id: String(id++),
    name: `${item} ${i + 1}`,
    description: `Traditional ${item.toLowerCase()} for cultural events. Authentic design with modern comfort.`,
    price: 2500 + (i * 400),
    category: 'Traditional',
    imageUrl: traditionalImages[i],
    stock: 12 + i,
    rating: 4.7 + (i % 4) * 0.1,
    numReviews: 30 + i * 4,
    featured: i < 2
  });
});

module.exports = products;
