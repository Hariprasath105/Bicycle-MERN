import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

const OrderDetailPage = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const response = await axios.get(`/api/orders/${id}`);
        setOrder(response.data);
        setLoading(false);
      } catch (err) {
        setError('Failed to load order details. Please try again later.');
        setLoading(false);
      }
    };

    fetchOrder();
  }, [id]);

  const formatDate = (dateString) => {
    if (!dateString) return 'Not available';
    const options = { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' };
    return new Date(dateString).toLocaleDateString(undefined, options);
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

  if (!order) {
    return (
      <div className="container mx-auto px-4 py-8">
        <p className="text-gray-500">Order not found.</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Order Details</h1>
        <Link 
          to="/orders" 
          className="text-primary-600 hover:underline"
        >
          Back to Orders
        </Link>
      </div>
      
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <div className="flex justify-between mb-4">
          <div>
            <h2 className="text-lg font-semibold">Order ID</h2>
            <p className="text-gray-600">{order._id}</p>
          </div>
          <div>
            <h2 className="text-lg font-semibold">Order Date</h2>
            <p className="text-gray-600">{formatDate(order.createdAt)}</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <h2 className="text-lg font-semibold mb-2">Shipping Address</h2>
            <p className="text-gray-600">{order.shippingAddress.address}</p>
            <p className="text-gray-600">{order.shippingAddress.city}, {order.shippingAddress.postalCode}</p>
            <p className="text-gray-600">{order.shippingAddress.country}</p>
            <div className="mt-2">
              <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full 
                ${order.isDelivered ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}
              >
                {order.isDelivered 
                  ? `Delivered on ${formatDate(order.deliveredAt)}` 
                  : 'Not Delivered'
                }
              </span>
            </div>
          </div>
          
          <div>
            <h2 className="text-lg font-semibold mb-2">Payment Method</h2>
            <p className="text-gray-600">{order.paymentMethod}</p>
            <div className="mt-2">
              <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full 
                ${order.isPaid ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}
              >
                {order.isPaid 
                  ? `Paid on ${formatDate(order.paidAt)}` 
                  : 'Not Paid'
                }
              </span>
            </div>
          </div>
          
          <div>
            <h2 className="text-lg font-semibold mb-2">Order Status</h2>
            <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full 
              ${order.isDelivered 
                ? 'bg-green-100 text-green-800' 
                : order.isPaid 
                  ? 'bg-blue-100 text-blue-800' 
                  : 'bg-yellow-100 text-yellow-800'
              }`}
            >
              {order.isDelivered 
                ? 'Delivered' 
                : order.isPaid 
                  ? 'Paid' 
                  : 'Processing'
              }
            </span>
          </div>
        </div>
      </div>
      
      <div className="bg-white rounded-lg shadow-md overflow-hidden mb-6">
        <h2 className="text-lg font-semibold p-6 border-b">Order Items</h2>
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Product
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Price
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Quantity
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Total
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {order.orderItems.map((item) => (
              <tr key={item._id}>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="h-16 w-16 flex-shrink-0">
                      <img 
                        className="h-16 w-16 object-cover rounded" 
                        src={item.product.image} 
                        alt={item.product.name} 
                      />
                    </div>
                    <div className="ml-4">
                      <Link 
                        to={`/products/${item.product._id}`}
                        className="text-sm font-medium text-gray-900 hover:text-primary-600"
                      >
                        {item.product.name}
                      </Link>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  ${item.price.toFixed(2)}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {item.quantity}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  ${(item.price * item.quantity).toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-lg font-semibold mb-4">Order Summary</h2>
        <div className="flex justify-between mb-2">
          <span className="text-gray-600">Items</span>
          <span>${order.itemsPrice?.toFixed(2) || order.totalPrice.toFixed(2)}</span>
        </div>
        <div className="flex justify-between mb-2">
          <span className="text-gray-600">Shipping</span>
          <span>{order.shippingPrice > 0 ? `$${order.shippingPrice.toFixed(2)}` : 'Free'}</span>
        </div>
        <div className="flex justify-between mb-2">
          <span className="text-gray-600">Tax</span>
          <span>${order.taxPrice?.toFixed(2) || '0.00'}</span>
        </div>
        <hr className="my-4" />
        <div className="flex justify-between">
          <span className="font-semibold">Total</span>
          <span className="font-semibold">${order.totalPrice.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
};

export default OrderDetailPage;