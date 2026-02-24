import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { StarIcon, ShoppingCartIcon, ArrowLeftIcon } from '@heroicons/react/24/outline';
import { StarIcon as StarIconSolid } from '@heroicons/react/24/solid';
import api from '../utils/axios';

const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [size, setSize] = useState('M');
  const [addingToCart, setAddingToCart] = useState(false);
  const [relatedProducts, setRelatedProducts] = useState([]);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await api.get(`/products/${id}`);
        console.log('Product detail:', response.data);
        setProduct(response.data);
        setLoading(false);
        
        // Fetch related products in the same category
        if (response.data.category) {
          const relatedResponse = await api.get(`/products?category=${response.data.category}`);
          // Filter out the current product and limit to 4 products
          const filtered = relatedResponse.data
            .filter(p => p._id !== id)
            .slice(0, 4);
          setRelatedProducts(filtered);
        }
      } catch (err) {
        console.error('Error fetching product details:', err);
        setError('Failed to load product details. Please try again later.');
        setLoading(false);
      }
    };

    fetchProduct();
    // Reset quantity and size when product changes
    setQuantity(1);
    setSize('M');
  }, [id]);

  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: `/products/${id}` } });
      return;
    }

    try {
      setAddingToCart(true);
      const success = await addToCart(id, quantity);
      if (success) {
        // Show success message but stay on the page
        setAddingToCart(false);
      }
    } catch (err) {
      setError('Failed to add product to cart. Please try again.');
      setAddingToCart(false);
    }
  };

  const handleBuyNow = async () => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: `/products/${id}` } });
      return;
    }

    try {
      setAddingToCart(true);
      const success = await addToCart(id, quantity);
      if (success) {
        navigate('/cart');
      } else {
        setAddingToCart(false);
      }
    } catch (err) {
      setError('Failed to process your request. Please try again.');
      setAddingToCart(false);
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

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-8">
        <p className="text-gray-500">Product not found.</p>
      </div>
    );
  }

  const inStock = product.stock > 0;

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <div className="flex items-center mb-6 text-sm">
        <Link to="/products" className="text-gray-500 hover:text-primary-600 flex items-center">
          <ArrowLeftIcon className="h-4 w-4 mr-1" />
          Back to Products
        </Link>
        <span className="mx-2 text-gray-400">/</span>
        <span className="text-gray-500">{product.category}</span>
        <span className="mx-2 text-gray-400">/</span>
        <span className="text-gray-700">{product.name}</span>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        {/* Product Image */}
        <div>
          <img 
            src={product.imageUrl} 
            alt={product.name} 
            className="w-full h-auto rounded-lg shadow-md"
          />
        </div>
        
        {/* Product Details */}
        <div>
          <div className="mb-2">
            <span className="inline-block bg-primary-100 text-primary-800 px-3 py-1 rounded-full text-sm">
              {product.category}
            </span>
          </div>
          
          <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
          
          {/* Rating */}
          <div className="flex items-center mb-4">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                i < Math.floor(product.rating) ? (
                  <StarIconSolid key={i} className="h-5 w-5 text-yellow-400" />
                ) : (
                  <StarIcon key={i} className="h-5 w-5 text-gray-300" />
                )
              ))}
            </div>
            <span className="ml-2 text-gray-600">{product.rating.toFixed(1)} ({product.numReviews} reviews)</span>
          </div>
          
          <p className="text-2xl text-primary-600 font-bold mb-4">₹{product.price.toFixed(0)}</p>
          
          <div className="mb-6">
            <p className="text-gray-700 mb-4">{product.description}</p>
            
            {/* Stock Status */}
            <div className="flex items-center mb-4">
              <span className="font-medium text-gray-700 mr-2">Availability:</span>
              {inStock ? (
                <span className="inline-block bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">
                  In Stock ({product.stock} available)
                </span>
              ) : (
                <span className="inline-block bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm">
                  Out of Stock
                </span>
              )}
            </div>
          </div>
          
          {/* Size Selector */}
          <div className="mb-6">
            <label className="block text-gray-700 mb-2 font-medium">Size</label>
            <div className="flex gap-2">
              {['S', 'M', 'L', 'XL', 'XXL'].map((s) => (
                <button
                  key={s}
                  onClick={() => setSize(s)}
                  disabled={!inStock}
                  className={`px-4 py-2 border rounded-md font-medium transition-colors ${
                    size === s
                      ? 'bg-primary-600 text-white border-primary-600'
                      : 'bg-white text-gray-700 border-gray-300 hover:border-primary-600'
                  } disabled:opacity-50 disabled:cursor-not-allowed`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
          
          {/* Quantity Selector */}
          <div className="mb-6">
            <label htmlFor="quantity" className="block text-gray-700 mb-2 font-medium">Quantity</label>
            <div className="flex items-center">
              <button 
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                disabled={!inStock}
                className="bg-gray-200 px-4 py-2 rounded-l hover:bg-gray-300 disabled:opacity-50"
              >
                -
              </button>
              <input 
                type="number" 
                id="quantity"
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, Math.min(product.stock, parseInt(e.target.value) || 1)))}
                className="border-t border-b border-gray-300 text-center w-16 py-2"
                min="1"
                max={product.stock}
                disabled={!inStock}
              />
              <button 
                onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                disabled={!inStock || quantity >= product.stock}
                className="bg-gray-200 px-4 py-2 rounded-r hover:bg-gray-300 disabled:opacity-50"
              >
                +
              </button>
            </div>
          </div>
          
          {/* Action Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
            <button 
              onClick={handleAddToCart}
              disabled={!inStock || addingToCart}
              className={`py-3 px-4 rounded-lg font-medium flex items-center justify-center ${
                inStock && !addingToCart
                  ? 'bg-primary-600 text-white hover:bg-primary-700' 
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              <ShoppingCartIcon className="h-5 w-5 mr-2" />
              {addingToCart ? 'Adding...' : 'Add to Cart'}
            </button>
            
            <button 
              onClick={handleBuyNow}
              disabled={!inStock || addingToCart}
              className={`py-3 px-4 rounded-lg font-medium ${
                inStock && !addingToCart
                  ? 'bg-gray-800 text-white hover:bg-gray-900' 
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              Buy Now
            </button>
          </div>
          
          {/* Additional Info */}
          <div className="border-t border-gray-200 pt-4">
            <div className="mb-2">
              <span className="font-medium text-gray-700">SKU:</span> {product._id.substring(product._id.length - 8)}
            </div>
            <div>
              <span className="font-medium text-gray-700">Category:</span> {product.category}
            </div>
          </div>
        </div>
      </div>
      
      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="mt-12">
          <h2 className="text-2xl font-bold mb-6">Related Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {relatedProducts.map((relatedProduct) => (
              <div key={relatedProduct._id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                <Link to={`/products/${relatedProduct._id}`}>
                  <img 
                    src={relatedProduct.imageUrl} 
                    alt={relatedProduct.name} 
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-4">
                    <h3 className="text-lg font-semibold mb-1">{relatedProduct.name}</h3>
                    <div className="flex items-center mb-2">
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <StarIcon
                            key={i}
                            className={`h-4 w-4 ${
                              i < Math.floor(relatedProduct.rating)
                                ? 'text-yellow-400 fill-current'
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-xs text-gray-500 ml-1">
                        ({relatedProduct.numReviews})
                      </span>
                    </div>
                    <p className="text-primary-600 font-bold">₹{relatedProduct.price.toFixed(0)}</p>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetailPage;