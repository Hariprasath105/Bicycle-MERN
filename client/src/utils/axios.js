import axios from 'axios';

// Create an instance of axios with a base URL
// Using direct server URL instead of proxy to troubleshoot
const api = axios.create({
  baseURL: 'http://localhost:5000/api', // Direct server URL
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  }
});

// Add a request interceptor to include the auth token in requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default api;