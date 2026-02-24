import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const CategoryFilter = ({ categories, selectedCategory, onCategoryChange }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [visibleCategories, setVisibleCategories] = useState([]);
  
  // Determine how many categories to show initially based on screen size
  useEffect(() => {
    const handleResize = () => {
      const isMobile = window.innerWidth < 768;
      setVisibleCategories(isMobile ? categories.slice(0, 4) : categories);
    };
    
    handleResize();
    window.addEventListener('resize', handleResize);
    
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [categories]);

  const toggleExpand = () => {
    setIsExpanded(!isExpanded);
  };

  const displayCategories = isExpanded ? categories : visibleCategories;

  return (
    <div className="mb-6">
      <h3 className="font-medium mb-3">Categories</h3>
      
      <div className="flex flex-wrap gap-2">
        {displayCategories.map((category) => (
          <button
            key={category}
            onClick={() => onCategoryChange(category)}
            className={`px-3 py-2 rounded-full text-sm font-medium transition-colors ${
              selectedCategory === category
                ? 'bg-primary-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {category}
          </button>
        ))}
        
        {categories.length > visibleCategories.length && !isExpanded && (
          <button
            onClick={toggleExpand}
            className="px-3 py-2 rounded-full text-sm font-medium bg-gray-100 text-gray-700 hover:bg-gray-200"
          >
            +{categories.length - visibleCategories.length} more
          </button>
        )}
        
        {isExpanded && (
          <button
            onClick={toggleExpand}
            className="px-3 py-2 rounded-full text-sm font-medium bg-gray-100 text-gray-700 hover:bg-gray-200"
          >
            Show less
          </button>
        )}
      </div>
    </div>
  );
};

export default CategoryFilter;