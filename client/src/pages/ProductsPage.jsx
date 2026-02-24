import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AdjustmentsHorizontalIcon, PlusIcon } from '@heroicons/react/24/outline';
import ProductCard from '../components/ProductCard';
import CategoryFilter from '../components/CategoryFilter';
import SearchBar from '../components/SearchBar';
import api from '../utils/axios';
import { useAuth } from '../context/AuthContext';

const ProductsPage = () => {
  const { isAdmin } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'All');
  const [searchTerm, setSearchTerm] = useState(searchParams.get('search') || '');
  const [sortBy, setSortBy] = useState('name');
  const [showFilters, setShowFilters] = useState(false);
  const [priceRange, setPriceRange] = useState({ min: 0, max: 2000 });

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        console.log('Fetching products from API...');
        console.log('API base URL:', api.defaults.baseURL);
        
        const response = await api.get('/products');
        console.log('API Response:', response);
        console.log('Products fetched:', response.data);
        console.log('Number of products:', response.data ? response.data.length : 0);
        
        if (!response.data || !Array.isArray(response.data) || response.data.length === 0) {
          console.warn('No products returned from API or invalid data format');
          setError('No products found. The store might be empty.');
          setProducts([]);
        } else {
          setProducts(response.data);
          
          // Extract unique categories
          const uniqueCategories = ['All', ...new Set(response.data.map(product => product.category))];
          setCategories(uniqueCategories);
        }
        
        setLoading(false);
      } catch (err) {
        console.error('Error fetching products:', err);
        console.error('Error details:', err.response || err.message);
        setError('Failed to load products. Please try again later.');
        setProducts([]);
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  useEffect(() => {
    // Apply filters and sorting
    let result = [...products];
    
    // Filter by category
    if (selectedCategory !== 'All') {
      result = result.filter(product => product.category === selectedCategory);
    }
    
    // Filter by search term
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      result = result.filter(product => 
        product.name.toLowerCase().includes(term) || 
        product.description.toLowerCase().includes(term)
      );
    }
    
    // Filter by price range
    result = result.filter(product => 
      product.price >= priceRange.min && product.price <= priceRange.max
    );
    
    // Sort products
    switch (sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      default: // name
        result.sort((a, b) => a.name.localeCompare(b.name));
    }
    
    setFilteredProducts(result);
    
    // Update URL search params
    const params = new URLSearchParams();
    if (selectedCategory !== 'All') params.set('category', selectedCategory);
    if (searchTerm) params.set('search', searchTerm);
    setSearchParams(params);
    
  }, [products, selectedCategory, searchTerm, sortBy, priceRange, setSearchParams]);

  const handleSearch = (e) => {
    e.preventDefault();
    // Search is already handled by the useEffect
  };

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    setShowFilters(false);
  };

  const handlePriceChange = (e, type) => {
    const value = parseInt(e.target.value);
    setPriceRange(prev => ({
      ...prev,
      [type]: value
    }));
  };

  const resetFilters = () => {
    setSelectedCategory('All');
    setSearchTerm('');
    setSortBy('name');
    setPriceRange({ min: 0, max: 2000 });
    setSearchParams({});
  };
  
  // Function to add a sample product (for testing)
  const addSampleProduct = async () => {
    try {
      const sampleProduct = {
        name: "Sample Mountain Bike",
        description: "This is a sample mountain bike added for testing purposes.",
        price: 999.99,
        category: "Bikes",
        imageUrl: "https://images.unsplash.com/photo-1576435728678-68d0fbf94e91?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        stock: 10,
        rating: 4.5,
        numReviews: 15,
        featured: true
      };
      
      const response = await api.post('/products', sampleProduct);
      console.log('Sample product added:', response.data);
      
      // Refresh products list
      const productsResponse = await api.get('/products');
      setProducts(productsResponse.data);
      
      alert('Sample product added successfully!');
    } catch (error) {
      console.error('Error adding sample product:', error);
      alert('Error adding sample product: ' + (error.response?.data?.message || error.message));
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[50vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          <p>{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
        <h1 className="text-3xl font-bold">Our Products</h1>
        
        <div className="mt-4 md:mt-0 w-full md:w-auto flex">
          <div className="flex-grow mr-2">
            <SearchBar 
              initialValue={searchTerm} 
              onSearch={setSearchTerm} 
            />
          </div>
          <button
            type="button"
            onClick={() => setShowFilters(!showFilters)}
            className="bg-primary-600 text-white px-4 py-2 rounded-md hover:bg-primary-700 flex items-center mr-2"
          >
            <AdjustmentsHorizontalIcon className="h-5 w-5 mr-1" />
            <span className="hidden sm:inline">Filters</span>
          </button>
          
          {isAdmin && (
            <>
              <Link
                to="/admin/products/add"
                className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 flex items-center mr-2"
              >
                <PlusIcon className="h-5 w-5 mr-1" />
                <span className="hidden sm:inline">Add Product</span>
              </Link>
              <button
                onClick={addSampleProduct}
                className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 flex items-center"
              >
                <PlusIcon className="h-5 w-5 mr-1" />
                <span className="hidden sm:inline">Add Sample</span>
              </button>
            </>
          )}
        </div>
      </div>
      
      {/* Filters Section */}
      {showFilters && (
        <div className="bg-white rounded-lg shadow-md p-4 mb-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold">Filters</h2>
            <button
              onClick={resetFilters}
              className="text-primary-600 hover:text-primary-800 text-sm"
            >
              Reset All
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Categories */}
            <div>
              <CategoryFilter 
                categories={categories}
                selectedCategory={selectedCategory}
                onCategoryChange={handleCategoryChange}
              />
            </div>
            
            {/* Price Range */}
            <div>
              <h3 className="font-medium mb-2">Price Range</h3>
              <div className="space-y-4">
                <div>
                  <label htmlFor="min-price" className="block text-sm text-gray-600">
                    Min Price: ${priceRange.min}
                  </label>
                  <input
                    type="range"
                    id="min-price"
                    min="0"
                    max="2000"
                    step="50"
                    value={priceRange.min}
                    onChange={(e) => handlePriceChange(e, 'min')}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                  />
                </div>
                <div>
                  <label htmlFor="max-price" className="block text-sm text-gray-600">
                    Max Price: ${priceRange.max}
                  </label>
                  <input
                    type="range"
                    id="max-price"
                    min="0"
                    max="2000"
                    step="50"
                    value={priceRange.max}
                    onChange={(e) => handlePriceChange(e, 'max')}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                  />
                </div>
              </div>
            </div>
            
            {/* Sort By */}
            <div>
              <h3 className="font-medium mb-2">Sort By</h3>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="name">Name (A-Z)</option>
                <option value="price-asc">Price (Low to High)</option>
                <option value="price-desc">Price (High to Low)</option>
                <option value="rating">Rating</option>
              </select>
            </div>
          </div>
        </div>
      )}
      
      {/* Results Count */}
      <div className="mb-6">
        <p className="text-gray-600">
          Showing {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}
          {selectedCategory !== 'All' && ` in ${selectedCategory}`}
          {searchTerm && ` matching "${searchTerm}"`}
        </p>
      </div>
      
      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="bg-white rounded-lg shadow-md p-8 text-center">
          <p className="text-gray-500 mb-4">No products found matching your criteria.</p>
          <button
            onClick={resetFilters}
            className="bg-primary-600 text-white px-4 py-2 rounded hover:bg-primary-700"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductsPage;