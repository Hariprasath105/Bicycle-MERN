import { Link } from 'react-router-dom';
import { StarIcon } from '@heroicons/react/24/outline';
import { StarIcon as StarIconSolid } from '@heroicons/react/24/solid';

const ProductCard = ({ product }) => {
  if (!product) return null;

  // Default image if imageUrl is missing or invalid
  const defaultImage = "https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80";
  
  // Function to handle image loading errors
  const handleImageError = (e) => {
    e.target.src = defaultImage;
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <Link to={`/products/${product._id}`}>
        <div className="relative h-48 overflow-hidden">
          <img 
            src={product.imageUrl || defaultImage} 
            alt={product.name} 
            className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
            onError={handleImageError}
          />
          {product.category === 'Bikes' && (
            <span className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
              New
            </span>
          )}
        </div>
        <div className="p-4">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span className="bg-primary-100 text-primary-800 text-xs px-2 py-1 rounded-full">
              {product.category}
            </span>
            {product.stock < 5 && product.stock > 0 && (
              <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded-full">
                Low Stock
              </span>
            )}
            {product.stock === 0 && (
              <span className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded-full">
                Out of Stock
              </span>
            )}
          </div>
          <h2 className="text-lg font-semibold mb-1 line-clamp-1">{product.name}</h2>
          <div className="flex items-center mb-2">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                i < Math.floor(product.rating || 0) ? (
                  <StarIconSolid key={i} className="h-4 w-4 text-yellow-400" />
                ) : (
                  <StarIcon key={i} className="h-4 w-4 text-gray-300" />
                )
              ))}
            </div>
            <span className="text-xs text-gray-500 ml-1">
              ({product.numReviews || 0})
            </span>
          </div>
          <p className="text-gray-600 mb-3 line-clamp-2">{product.description}</p>
          <div className="flex justify-between items-center">
            <p className="text-primary-600 font-bold text-lg">₹{(product.price || 0).toFixed(0)}</p>
            <span className="text-sm text-white bg-primary-600 hover:bg-primary-700 px-3 py-1 rounded-full transition-colors">
              View Details
            </span>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default ProductCard;