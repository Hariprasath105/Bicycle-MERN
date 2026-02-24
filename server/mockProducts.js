const mockProducts = [
  // Mountain Category
  {
    _id: "1",
    name: "Canyon Spectral 125",
    description: "A playful, short-travel trail bike that's built for fun. Engineered for agility and speed on technical terrain.",
    price: 3499.00,
    category: "Mountain",
    imageUrl: "https://images.unsplash.com/photo-1576435728678-68d0fbf94e91?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    stock: 5,
    rating: 4.8,
    numReviews: 24,
    featured: true
  },
  {
    _id: "2",
    name: "Trek Fuel EX 9.8",
    description: "Carbon trail bike that's fast on flow and fun in the rough. The perfect quiver-killer mountain bike.",
    price: 6200.00,
    category: "Mountain",
    imageUrl: "https://images.unsplash.com/photo-1532298229144-0ee0c9e910b6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    stock: 4,
    rating: 4.9,
    numReviews: 21,
    featured: true
  },
  {
    _id: "3",
    name: "Santa Cruz Hightower CC",
    description: "The ultimate long-travel trail bike. Refined suspension and top-tier carbon construction.",
    price: 8499.00,
    category: "Mountain",
    imageUrl: "https://images.unsplash.com/photo-1576435728678-68d0fbf94e91?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    stock: 3,
    rating: 4.9,
    numReviews: 15,
    featured: true
  },

  // Road Category
  {
    _id: "4",
    name: "Specialized Tarmac SL7",
    description: "The ultimate race bike. Aerodynamic, lightweight, and responsive. Built for speed on every road.",
    price: 8500.00,
    category: "Road",
    imageUrl: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    stock: 3,
    rating: 4.9,
    numReviews: 18,
    featured: true
  },
  {
    _id: "5",
    name: "Pinarello Dogma F12",
    description: "Italian masterpiece. The bike of champions, optimized for aerodynamics and stiffness.",
    price: 12000.00,
    category: "Road",
    imageUrl: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    stock: 2,
    rating: 5.0,
    numReviews: 12
  },

  // Electric Category
  {
    _id: "6",
    name: "VanMoof S5 Electric",
    description: "The smartest city e-bike. Featuring a powerful motor, integrated lights, and anti-theft tech.",
    price: 3299.00,
    category: "Electric",
    imageUrl: "https://images.unsplash.com/photo-1532298229144-0ee0c9e910b6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    stock: 8,
    rating: 4.7,
    numReviews: 32,
    featured: true
  },
  {
    _id: "7",
    name: "Specialized Turbo Levo",
    description: "Full-power electric mountain bike. Ride more trails than ever before with smooth, quiet power.",
    price: 9500.00,
    category: "Electric",
    imageUrl: "https://images.unsplash.com/photo-1532298229144-0ee0c9e910b6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    stock: 5,
    rating: 4.8,
    numReviews: 27
  },

  // Gravel Category
  {
    _id: "8",
    name: "Cervelo Aspero GRX",
    description: "Haul-ass gravel bike. Built for speed on any surface, from smooth gravel to chunky trails.",
    price: 4500.00,
    category: "Gravel",
    imageUrl: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    stock: 6,
    rating: 4.7,
    numReviews: 19
  },

  // Accessories Category
  {
    _id: "9",
    name: "Giro Manifest Spherical",
    description: "Premium trail helmet with MIPS technology and exceptional ventilation. Safety meets comfort.",
    price: 259.99,
    category: "Accessories",
    imageUrl: "https://images.unsplash.com/photo-1544191696-102dbdaeeaa0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    stock: 15,
    rating: 4.6,
    numReviews: 45
  },
  {
    _id: "10",
    name: "Oakley Jawbreaker Prizm",
    description: "The ultimate sports performance eyewear. Engineered for cyclists with a wide field of view.",
    price: 220.00,
    category: "Accessories",
    imageUrl: "https://images.unsplash.com/photo-1572116469696-31de0f17cc34?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    stock: 20,
    rating: 4.7,
    numReviews: 54
  },
  {
    _id: "11",
    name: "Garmin Edge 1040 Solar",
    description: "The ultimate solar-powered cycling computer. Navigation, performance tracking, and safety features.",
    price: 749.99,
    category: "Accessories",
    imageUrl: "https://images.unsplash.com/photo-1511994298241-608e28f14f4a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    stock: 10,
    rating: 4.9,
    numReviews: 31
  },

  // Components Category
  {
    _id: "12",
    name: "Shimano Ultegra R8100",
    description: "High-performance electronic shifting for road bikes. Precision and reliability in every gear change.",
    price: 1800.00,
    category: "Components",
    imageUrl: "https://images.unsplash.com/photo-1511994298241-608e28f14f4a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    stock: 10,
    rating: 4.9,
    numReviews: 12
  },
  {
    _id: "13",
    name: "Brooks Cambium C17",
    description: "All-weather comfort and timeless style. Flexible natural rubber for long-distance riding.",
    price: 120.00,
    category: "Components",
    imageUrl: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    stock: 18,
    rating: 4.5,
    numReviews: 67
  },
  {
    _id: "14",
    name: "RockShox ZEB Ultimate",
    description: "Professional grade enduro fork. Built for the world's toughest trails and biggest drops.",
    price: 1100.00,
    category: "Components",
    imageUrl: "https://images.unsplash.com/photo-1511994298241-608e28f14f4a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    stock: 4,
    rating: 4.8,
    numReviews: 14
  },

  // Maintenance Category
  {
    _id: "15",
    name: "Park Tool Advanced Kit",
    description: "Professional grade tools for every bicycle repair. Durable and precise instruments for your garage.",
    price: 450.00,
    category: "Maintenance",
    imageUrl: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    stock: 12,
    rating: 4.8,
    numReviews: 29
  },
  {
    _id: "16",
    name: "Finish Line Wet Lube",
    description: "Heavy-duty synthetic lubricant for extreme conditions. Keeps your chain running smooth and quiet.",
    price: 15.99,
    category: "Maintenance",
    imageUrl: "https://images.unsplash.com/photo-1571068316344-75bc76f77891?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    stock: 50,
    rating: 4.8,
    numReviews: 112
  },
  {
    _id: "17",
    name: "Muc-Off Cleaning Kit",
    description: "Comprehensive cleaning kit for your bike. Biodegradable and safe for all finishes.",
    price: 99.99,
    category: "Maintenance",
    imageUrl: "https://images.unsplash.com/photo-1571068316344-75bc76f77891?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    stock: 25,
    rating: 4.7,
    numReviews: 88
  }
];

module.exports = mockProducts;
