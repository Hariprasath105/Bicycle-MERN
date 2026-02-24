import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { ShoppingCartIcon, UserIcon, Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();
  const { itemCount } = useCart();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleLogout = () => {
    logout();
    setIsMenuOpen(false);
  };

  return (
    <nav className="bg-primary-700 text-white">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <span className="text-xl font-bold">Dress Shop</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-4">
            <Link to="/" className="hover:text-primary-200">Home</Link>
            <Link to="/products" className="hover:text-primary-200">Products</Link>
            
            {/* Cart link for all users */}
            <Link to="/cart" className="hover:text-primary-200 relative">
              <ShoppingCartIcon className="h-6 w-6" />
              {itemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </Link>
            
            {isAuthenticated ? (
              <>
                <div className="relative group">
                  <button className="flex items-center hover:text-primary-200">
                    <UserIcon className="h-6 w-6 mr-1" />
                    <span>{user?.name?.split(' ')[0]}</span>
                  </button>
                  
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-10 hidden group-hover:block">
                    <Link 
                      to="/profile" 
                      className="block px-4 py-2 text-gray-800 hover:bg-primary-100"
                    >
                      Profile
                    </Link>
                    <Link 
                      to="/orders" 
                      className="block px-4 py-2 text-gray-800 hover:bg-primary-100"
                    >
                      My Orders
                    </Link>
                    <button 
                      onClick={handleLogout}
                      className="block w-full text-left px-4 py-2 text-gray-800 hover:bg-primary-100"
                    >
                      Logout
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <>
                <Link to="/login" className="hover:text-primary-200">Login</Link>
                <Link to="/register" className="bg-white text-primary-700 px-4 py-2 rounded-md hover:bg-primary-100">
                  Sign Up
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button onClick={toggleMenu} className="text-white">
              {isMenuOpen ? (
                <XMarkIcon className="h-6 w-6" />
              ) : (
                <Bars3Icon className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4">
            <div className="flex flex-col space-y-3">
              <Link to="/" className="hover:text-primary-200" onClick={() => setIsMenuOpen(false)}>Home</Link>
              <Link to="/products" className="hover:text-primary-200" onClick={() => setIsMenuOpen(false)}>Products</Link>
              
              {/* Cart link for all users */}
              <Link to="/cart" className="hover:text-primary-200 flex items-center" onClick={() => setIsMenuOpen(false)}>
                <ShoppingCartIcon className="h-6 w-6 mr-2" />
                <span>Cart ({itemCount})</span>
              </Link>
              
              {isAuthenticated ? (
                <>
                  <Link to="/profile" className="hover:text-primary-200" onClick={() => setIsMenuOpen(false)}>Profile</Link>
                  <Link to="/orders" className="hover:text-primary-200" onClick={() => setIsMenuOpen(false)}>My Orders</Link>
                  <button 
                    onClick={handleLogout}
                    className="text-left hover:text-primary-200"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className="hover:text-primary-200" onClick={() => setIsMenuOpen(false)}>Login</Link>
                  <Link to="/register" className="bg-white text-primary-700 px-4 py-2 rounded-md hover:bg-primary-100 inline-block" onClick={() => setIsMenuOpen(false)}>
                    Sign Up
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;