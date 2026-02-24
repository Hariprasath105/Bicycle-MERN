import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';
import api from '../utils/axios';
import CorsTest from '../components/CorsTest';

const RegisterPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [loading, setLoading] = useState(false);
  const [debugInfo, setDebugInfo] = useState(null);
  
  const navigate = useNavigate();
  const { register } = useAuth();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setDebugInfo(null);
    
    try {
      setLoading(true);
      const { name, email, password, confirmPassword } = formData;
      
      // Validation
      if (!name || !email || !password || !confirmPassword) {
        toast.error('Please fill in all fields');
        setLoading(false);
        return;
      }
      
      if (password !== confirmPassword) {
        toast.error('Passwords do not match');
        setLoading(false);
        return;
      }
      
      if (password.length < 6) {
        toast.error('Password must be at least 6 characters');
        setLoading(false);
        return;
      }
      
      // Debug info
      setDebugInfo({
        status: 'Attempting registration...',
        userData: { name, email, password: '***' }
      });
      
      // Register user
      try {
        const result = await register({
          name,
          email,
          password
        });
        
        setDebugInfo(prev => ({ 
          ...prev, 
          registerResult: { success: result.success, message: result.message } 
        }));
        
        if (result.success) {
          toast.success('Registration successful');
          navigate('/');
        } else {
          toast.error(result.message || 'Registration failed');
        }
      } catch (registerError) {
        setDebugInfo(prev => ({ 
          ...prev, 
          registerError: registerError.toString(),
          stack: registerError.stack
        }));
        throw registerError;
      }
    } catch (error) {
      toast.error(`Registration error: ${error.message || 'Unknown error'}`);
      console.error('Registration error:', error);
    } finally {
      setLoading(false);
    }
  };
  
  // Direct API test function
  const testDirectAPI = async () => {
    try {
      setLoading(true);
      setDebugInfo({ status: 'Testing direct API call...' });
      
      const { name, email, password } = formData;
      
      // Validation
      if (!name || !email || !password) {
        toast.error('Please fill in all fields');
        setDebugInfo(prev => ({ ...prev, error: 'Missing required fields' }));
        return;
      }
      
      // Try direct API call
      try {
        const response = await api.post('/auth/register', {
          name,
          email,
          password
        });
        
        setDebugInfo(prev => ({ 
          ...prev, 
          directApiResult: { 
            success: true,
            status: response.status,
            data: response.data
          }
        }));
        
        toast.success('Direct API call successful');
      } catch (apiError) {
        setDebugInfo(prev => ({ 
          ...prev, 
          directApiResult: { 
            success: false,
            status: apiError.response?.status,
            error: apiError.response?.data || apiError.message,
            stack: apiError.stack
          }
        }));
        
        toast.error(`Direct API error: ${apiError.response?.data?.message || apiError.message}`);
      }
    } catch (error) {
      toast.error(`Test error: ${error.message}`);
      setDebugInfo(prev => ({ ...prev, testError: error.toString() }));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
        Create an Account
      </h2>
      
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label htmlFor="name" className="form-label">
            Full Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="form-input"
            placeholder="Enter your full name"
            required
          />
        </div>
        
        <div className="mb-4">
          <label htmlFor="email" className="form-label">
            Email Address
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="form-input"
            placeholder="Enter your email"
            required
          />
        </div>
        
        <div className="mb-4">
          <label htmlFor="password" className="form-label">
            Password
          </label>
          <input
            type="password"
            id="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            className="form-input"
            placeholder="Enter your password"
            required
          />
        </div>
        
        <div className="mb-6">
          <label htmlFor="confirmPassword" className="form-label">
            Confirm Password
          </label>
          <input
            type="password"
            id="confirmPassword"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            className="form-input"
            placeholder="Confirm your password"
            required
          />
        </div>
        
        <button
          type="submit"
          className="w-full btn btn-primary py-2"
          disabled={loading}
        >
          {loading ? (
            <div className="flex items-center justify-center">
              <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-white mr-2"></div>
              <span>Registering...</span>
            </div>
          ) : (
            'Register'
          )}
        </button>
      </form>
      
      <div className="mt-4 text-center">
        <p className="text-gray-600">
          Already have an account?{' '}
          <Link to="/login" className="text-primary-600 hover:text-primary-800">
            Login here
          </Link>
        </p>
      </div>
      
      {/* Debug section */}
      <div className="mt-8 border-t pt-4">
        <button 
          type="button" 
          onClick={testDirectAPI}
          className="text-sm bg-gray-200 hover:bg-gray-300 text-gray-800 py-1 px-3 rounded"
          disabled={loading}
        >
          Test Direct API
        </button>
        
        {debugInfo && (
          <div className="mt-4 p-4 bg-gray-100 rounded text-xs overflow-auto max-h-60">
            <h4 className="font-bold mb-2">Debug Info:</h4>
            <pre>{JSON.stringify(debugInfo, null, 2)}</pre>
          </div>
        )}
        
        {/* CORS Test Component */}
        <CorsTest />
      </div>
    </div>
  );
};

export default RegisterPage;