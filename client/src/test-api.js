import api from './utils/axios';

// Test function to check if the API is configured correctly
const testAPI = async () => {
  try {
    // Test the root endpoint
    const rootResponse = await api.get('/');
    console.log('Root endpoint response:', rootResponse.data);
    
    // Test the registration endpoint with a random email
    const randomEmail = `test${Math.floor(Math.random() * 10000)}@example.com`;
    const registerResponse = await api.post('/auth/register', {
      name: 'Test User',
      email: randomEmail,
      password: 'password123'
    });
    console.log('Register endpoint response:', registerResponse.data);
    
    return { success: true, message: 'API tests passed' };
  } catch (error) {
    console.error('API test error:', error);
    return { 
      success: false, 
      message: error.response?.data?.message || error.message || 'API test failed' 
    };
  }
};

export default testAPI;