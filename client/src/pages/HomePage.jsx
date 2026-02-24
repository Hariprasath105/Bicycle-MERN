import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRightIcon } from '@heroicons/react/24/outline';
import ProductCard from '../components/ProductCard';
import api from '../utils/axios';

const HomePage = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [topRatedProducts, setTopRatedProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        // Fetch all products for categories and top rated
        const productsRes = await api.get('/products');
        console.log('Home page products:', productsRes.data);
        console.log('Products count:', productsRes.data ? productsRes.data.length : 0);

        // Check if we have valid product data
        if (!productsRes.data || !Array.isArray(productsRes.data) || productsRes.data.length === 0) {
          console.error('No products returned from API or invalid data format');
          setFeaturedProducts([]);
          setTopRatedProducts([]);
          setCategories([]);
          return;
        }

        // Get unique categories
        const uniqueCategories = [...new Set(productsRes.data.map(product => product.category))];
        setCategories(uniqueCategories);

        // Fetch featured products from dedicated endpoint
        try {
          const featuredRes = await api.get('/products/featured');
          console.log('Featured products:', featuredRes.data);

          if (featuredRes.data && featuredRes.data.length > 0) {
            setFeaturedProducts(featuredRes.data);
          } else {
            // Fallback to using newest products if featured endpoint returns empty
            const sortedByDate = [...productsRes.data].sort((a, b) => {
              const dateA = a.createdAt ? new Date(a.createdAt) : new Date(0);
              const dateB = b.createdAt ? new Date(b.createdAt) : new Date(0);
              return dateB - dateA;
            });
            setFeaturedProducts(sortedByDate.slice(0, 4));
          }
        } catch (featuredError) {
          console.error('Error fetching featured products:', featuredError);
          // Fallback to using newest products
          const sortedByDate = [...productsRes.data].sort((a, b) => {
            const dateA = a.createdAt ? new Date(a.createdAt) : new Date(0);
            const dateB = b.createdAt ? new Date(b.createdAt) : new Date(0);
            return dateB - dateA;
          });
          setFeaturedProducts(sortedByDate.slice(0, 4));
        }

        // Get top rated products
        const sortedByRating = [...productsRes.data].sort((a, b) => b.rating - a.rating);
        setTopRatedProducts(sortedByRating.slice(0, 4));
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Category images mapping
  const categoryImages = {
    'Mountain': 'https://images.unsplash.com/photo-1576435728678-68d0fbf94e91?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    'Road': 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    'Electric': 'https://images.unsplash.com/photo-1532298229144-0ee0c9e910b6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    'Accessories': 'https://images.unsplash.com/photo-1544191696-102dbdaeeaa0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    'Components': 'https://images.unsplash.com/photo-1511994298241-608e28f14f4a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    'Maintenance': 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    'Other': 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  };

  // We're using the imported ProductCard component instead of defining a local one

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-gray-900 via-primary-800 to-gray-900 text-white py-16 rounded-lg mb-12 shadow-2xl relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
        </div>
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center relative z-10">
          <div className="md:w-1/2 mb-8 md:mb-0">
            <h1 className="text-4xl md:text-5xl font-black mb-4 tracking-tighter italic">
              UPGRADE YOUR RIDE
            </h1>
            <p className="text-xl mb-6 text-primary-100">
              Premium bicycles, high-performance components, and professional maintenance for the serious rider.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/products"
                className="bg-white text-primary-900 px-8 py-4 rounded-md font-bold hover:bg-primary-100 inline-block transition-all transform hover:scale-105"
              >
                BROWSE GEAR
              </Link>
              <Link
                to="/products?category=Mountain"
                className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-md font-bold hover:bg-white hover:bg-opacity-10 inline-block transition-all"
              >
                MTB SPECIALS
              </Link>
            </div>
          </div>
          <div className="md:w-1/2 flex justify-center">
            <img
              src="https://images.unsplash.com/photo-1532298229144-0ee0c9e910b6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
              alt="Bicycle Garage Hero"
              className="rounded-lg max-h-96 object-cover shadow-2xl border-4 border-primary-500/30 transform -rotate-2 hover:rotate-0 transition-transform duration-500"
            />
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="mb-16">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold">Shop by Category</h2>
            <Link
              to="/products"
              className="text-primary-600 hover:text-primary-800 flex items-center"
            >
              View All Categories
              <ArrowRightIcon className="h-5 w-5 ml-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.slice(0, 4).map((category) => (
              <Link
                key={category}
                to={`/products?category=${category}`}
                className="relative group overflow-hidden rounded-lg shadow-md"
              >
                <div className="aspect-w-16 aspect-h-9">
                  <img
                    src={categoryImages[category] || `https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80`}
                    alt={category}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-70"></div>
                  <div className="absolute bottom-0 left-0 p-4 w-full">
                    <h3 className="text-white text-xl font-bold mb-1">{category}</h3>
                    <span className="text-white text-sm bg-primary-600 px-2 py-1 rounded inline-flex items-center group-hover:bg-primary-700 transition-colors">
                      Shop Now
                      <ArrowRightIcon className="h-3 w-3 ml-1" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="mb-16">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold">Featured Products</h2>
            <Link
              to="/products"
              className="text-primary-600 hover:text-primary-800 flex items-center"
            >
              View All Products
              <ArrowRightIcon className="h-5 w-5 ml-1" />
            </Link>
          </div>

          {loading ? (
            <div className="flex justify-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-600"></div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.length > 0 ? (
                featuredProducts.map((product) => (
                  <ProductCard key={product._id} product={product} />
                ))
              ) : (
                <p className="text-center col-span-full py-8 bg-gray-50 rounded-lg">No featured products available.</p>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Top Rated Products */}
      <section className="mb-16">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold">Top Rated Products</h2>
            <Link
              to="/products?sortBy=rating"
              className="text-primary-600 hover:text-primary-800 flex items-center"
            >
              View All Top Rated
              <ArrowRightIcon className="h-5 w-5 ml-1" />
            </Link>
          </div>

          {loading ? (
            <div className="flex justify-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-600"></div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {topRatedProducts.length > 0 ? (
                topRatedProducts.map((product) => (
                  <ProductCard key={product._id} product={product} />
                ))
              ) : (
                <p className="text-center col-span-full py-8 bg-gray-50 rounded-lg">No top rated products available.</p>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="mb-16 bg-gray-50 py-16 rounded-lg">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-12 text-center">Fuel Your Passion</h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center bg-white p-6 rounded-lg shadow-md border-b-4 border-primary-500">
              <div className="bg-primary-100 text-primary-700 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Pro Gear</h3>
              <p className="text-gray-600">We stock only the best brands tested by professional riders.</p>
            </div>

            <div className="text-center bg-white p-6 rounded-lg shadow-md border-b-4 border-primary-500">
              <div className="bg-primary-100 text-primary-700 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Expert Service</h3>
              <p className="text-gray-600">Full maintenance and custom builds by certified mechanics.</p>
            </div>

            <div className="text-center bg-white p-6 rounded-lg shadow-md border-b-4 border-primary-500">
              <div className="bg-primary-100 text-primary-700 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Fast Delivery</h3>
              <p className="text-gray-600">Secure shipping with real-time tracking for your peace of mind.</p>
            </div>

            <div className="text-center bg-white p-6 rounded-lg shadow-md border-b-4 border-primary-500">
              <div className="bg-primary-100 text-primary-700 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Ride Ready</h3>
              <p className="text-gray-600">Bicycles arrive 95% assembled and ready to hit the pavement.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="mb-16 bg-primary-700 text-white py-16 rounded-lg">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Join Our Newsletter</h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto">
            Subscribe to our newsletter to receive updates on new products, special offers, and fashion tips.
          </p>

          <form className="max-w-md mx-auto flex">
            <input
              type="email"
              placeholder="Your email address"
              className="flex-grow px-4 py-3 rounded-l-md focus:outline-none text-gray-800"
            />
            <button
              type="submit"
              className="bg-gray-800 hover:bg-gray-900 px-6 py-3 rounded-r-md font-medium"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default HomePage;