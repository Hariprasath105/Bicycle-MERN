import { useState } from 'react';
import api from '../utils/axios';

const CorsTest = () => {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const testCors = async () => {
    setLoading(true);
    setError(null);
    setResult(null);
    
    try {
      const response = await api.get('/cors-test');
      setResult(response.data);
    } catch (err) {
      console.error('CORS test error:', err);
      setError(err.message || 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-4 p-4 bg-gray-100 rounded">
      <h3 className="text-lg font-semibold mb-2">CORS Test</h3>
      <button
        onClick={testCors}
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        disabled={loading}
      >
        {loading ? 'Testing...' : 'Test CORS'}
      </button>
      
      {error && (
        <div className="mt-2 p-2 bg-red-100 text-red-700 rounded">
          Error: {error}
        </div>
      )}
      
      {result && (
        <div className="mt-2 p-2 bg-green-100 text-green-700 rounded">
          <pre>{JSON.stringify(result, null, 2)}</pre>
        </div>
      )}
    </div>
  );
};

export default CorsTest;