import { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';
import { toast } from 'react-toastify';
import api from '../utils/axios';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState({ items: [] });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const { isAuthenticated, user } = useAuth();

  // Initialize cart based on authentication status
  useEffect(() => {
    console.log('Authentication status changed, initializing cart...');
    
    if (isAuthenticated && user) {
      console.log('User is authenticated, fetching cart from API...');
      fetchCart();
    } else {
      console.log('User is not authenticated, loading cart from localStorage');
      // Load cart from localStorage for non-authenticated users
      try {
        const localCart = JSON.parse(localStorage.getItem('cart') || '{"items":[]}');
        setCart(localCart);
        console.log('Local cart loaded:', localCart);
      } catch (error) {
        console.error('Error loading cart from localStorage:', error);
        setCart({ items: [] });
      }
      setLoading(false);
    }
  }, [isAuthenticated, user]);

  // Fetch cart from API or localStorage
  const fetchCart = async () => {
    try {
      setLoading(true);
      setError(null);
      console.log('Fetching cart...');
      
      if (!isAuthenticated) {
        // For non-authenticated users, get cart from localStorage
        console.log('User not authenticated, getting cart from localStorage');
        const localCart = JSON.parse(localStorage.getItem('cart') || '{"items":[]}');
        setCart(localCart);
        console.log('Local cart loaded:', localCart);
      } else {
        // For authenticated users, get cart from API
        console.log('User authenticated, fetching cart from API...');
        
        // Check if token exists
        const token = localStorage.getItem('token');
        if (!token) {
          console.log('No token found, using empty cart');
          setCart({ items: [] });
          return;
        }
        
        try {
          const res = await api.get('/cart');
          console.log('Cart fetched successfully from API:', res.data);
          setCart(res.data);
        } catch (apiError) {
          console.error('API cart fetch error:', apiError);
          setError('Failed to load cart. Please try again later.');
          
          // Show error toast
          toast.error('Failed to load cart. Please try again later.');
          
          // Set empty cart on error
          setCart({ items: [] });
        }
      }
    } catch (error) {
      console.error('Cart fetch error:', error);
      setError('Failed to load cart. Please try again later.');
      
      // Set empty cart on error
      setCart({ items: [] });
    } finally {
      setLoading(false);
    }
  };

  // Add item to cart
  const addToCart = async (productId, quantity = 1) => {
    try {
      setLoading(true);
      
      // Check if user is authenticated
      if (!isAuthenticated) {
        // For non-authenticated users, store cart in localStorage
        const localCart = JSON.parse(localStorage.getItem('cart') || '{"items":[]}');
        
        // Check if product already exists in cart
        const existingItemIndex = localCart.items.findIndex(
          item => item.product._id === productId
        );
        
        if (existingItemIndex >= 0) {
          // Update quantity if product already in cart
          localCart.items[existingItemIndex].quantity += quantity;
        } else {
          // Fetch product details
          const productRes = await api.get(`/products/${productId}`);
          const product = productRes.data;
          
          // Add new item to cart
          localCart.items.push({
            product: {
              _id: product._id,
              name: product.name,
              price: product.price,
              imageUrl: product.imageUrl,
              stock: product.stock
            },
            quantity
          });
        }
        
        // Save updated cart to localStorage
        localStorage.setItem('cart', JSON.stringify(localCart));
        setCart(localCart);
        toast.success('Item added to cart');
        return true;
      } else {
        // For authenticated users, use the API
        const res = await api.post('/cart', { productId, quantity });
        setCart(res.data);
        toast.success('Item added to cart');
        return true;
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to add item to cart');
      console.error('Error adding to cart:', error);
      return false;
    } finally {
      setLoading(false);
    }
  };

  // Update cart item quantity
  const updateCartItem = async (productId, quantity) => {
    try {
      setLoading(true);
      
      if (!isAuthenticated) {
        // For non-authenticated users, update cart in localStorage
        const localCart = JSON.parse(localStorage.getItem('cart') || '{"items":[]}');
        
        // Find the item in the cart
        const itemIndex = localCart.items.findIndex(item => item.product._id === productId);
        
        if (itemIndex === -1) {
          toast.error('Item not found in cart');
          return false;
        }
        
        if (quantity <= 0) {
          // Remove item if quantity is 0 or less
          localCart.items.splice(itemIndex, 1);
        } else {
          // Update quantity
          localCart.items[itemIndex].quantity = quantity;
        }
        
        // Save updated cart to localStorage
        localStorage.setItem('cart', JSON.stringify(localCart));
        setCart(localCart);
        toast.success('Cart updated');
        return true;
      } else {
        // For authenticated users, use the API
        const res = await api.put(`/cart/${productId}`, { quantity });
        setCart(res.data);
        toast.success('Cart updated');
        return true;
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update cart');
      console.error('Error updating cart:', error);
      return false;
    } finally {
      setLoading(false);
    }
  };

  // Remove item from cart
  const removeFromCart = async (productId) => {
    try {
      setLoading(true);
      
      if (!isAuthenticated) {
        // For non-authenticated users, remove item from localStorage
        const localCart = JSON.parse(localStorage.getItem('cart') || '{"items":[]}');
        
        // Filter out the item to remove
        localCart.items = localCart.items.filter(item => item.product._id !== productId);
        
        // Save updated cart to localStorage
        localStorage.setItem('cart', JSON.stringify(localCart));
        setCart(localCart);
        toast.success('Item removed from cart');
        return true;
      } else {
        // For authenticated users, use the API
        const res = await api.delete(`/cart/${productId}`);
        setCart(res.data);
        toast.success('Item removed from cart');
        return true;
      }
    } catch (error) {
      toast.error('Failed to remove item from cart');
      console.error('Error removing from cart:', error);
      return false;
    } finally {
      setLoading(false);
    }
  };

  // Clear cart
  const clearCart = async () => {
    try {
      setLoading(true);
      
      if (!isAuthenticated) {
        // For non-authenticated users, clear cart in localStorage
        localStorage.setItem('cart', JSON.stringify({ items: [] }));
        setCart({ items: [] });
        toast.success('Cart cleared');
        return true;
      } else {
        // For authenticated users, use the API
        await api.delete('/cart');
        setCart({ items: [] });
        toast.success('Cart cleared');
        return true;
      }
    } catch (error) {
      toast.error('Failed to clear cart');
      console.error('Error clearing cart:', error);
      return false;
    } finally {
      setLoading(false);
    }
  };

  // Calculate cart totals
  const cartTotal = cart.items.reduce((total, item) => {
    return total + (item.product?.price || 0) * item.quantity;
  }, 0);

  const itemCount = cart.items.reduce((count, item) => count + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        loading,
        addToCart,
        updateCartItem,
        removeFromCart,
        clearCart,
        cartTotal,
        itemCount
      }}
    >
      {children}
    </CartContext.Provider>
  );
};