import { useState, useEffect } from 'react';

const AdminDashboard = () => {
  // Product State
  const [product, setProduct] = useState({ name: '', price: '', description: '', image: '' });
  
  // Orders State
  const [orders, setOrders] = useState([]);
  const [totalRevenue, setTotalRevenue] = useState(0);

  // Fetch Orders on Load and Auto-Refresh every 10 seconds
  useEffect(() => {
    fetchOrders(); // Fetch immediately on load
    
    // Set up a background timer to fetch every 10 seconds
    const intervalId = setInterval(() => {
      fetchOrders();
    }, 10000); 

    // Cleanup the timer if they leave the admin page
    return () => clearInterval(intervalId);
  }, []);

  const fetchOrders = async () => {
    try {
      const response = await fetch('https://sri-anjaneya-backend.onrender.com/api/orders');
      const data = await response.json();
      setOrders(data);
      
      // Calculate Total Revenue from all successful orders!
      const revenue = data.reduce((sum, order) => sum + order.totalAmount, 0);
      setTotalRevenue(revenue);
    } catch (error) {
      console.error("Failed to load orders", error);
    }
  };

  const updateOrderStatus = async (orderId, newStatus) => {
    try {
      await fetch(`https://sri-anjaneya-backend.onrender.com/api/orders/${orderId}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });
      fetchOrders(); // Refresh the list
    } catch (error) {
      console.error("Failed to update status", error);
    }
  };

  const handleProductSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('https://sri-anjaneya-backend.onrender.com/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(product),
      });
      if (response.ok) {
        alert(`${product.name} saved!`);
        setProduct({ name: '', price: '', description: '', image: '' });
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="py-10 max-w-6xl mx-auto px-4">
      
      {/* Revenue Tracker */}
      <div className="bg-green-600 text-white p-6 rounded-xl shadow-md mb-10 flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold opacity-90">Total Business Revenue</h2>
          <p className="text-sm opacity-80">From all completed online & COD orders</p>
        </div>
        <div className="text-4xl font-extrabold">
          ₹{totalRevenue.toLocaleString('en-IN')}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        
        {/* Left Column: Add Product Form (Unchanged) */}
        <div className="lg:col-span-1 bg-white p-6 rounded-xl shadow-md border h-max">
          <h2 className="text-xl font-bold text-gray-800 mb-4 border-b pb-2">Add New Sweet</h2>
          <form onSubmit={handleProductSubmit} className="space-y-4">
            <input type="text" placeholder="Name" required value={product.name} onChange={e => setProduct({...product, name: e.target.value})} className="w-full px-3 py-2 border rounded" />
            <input type="number" placeholder="Price" required value={product.price} onChange={e => setProduct({...product, price: e.target.value})} className="w-full px-3 py-2 border rounded" />
            <input type="url" placeholder="Image URL" required value={product.image} onChange={e => setProduct({...product, image: e.target.value})} className="w-full px-3 py-2 border rounded" />
            <textarea placeholder="Description" required value={product.description} onChange={e => setProduct({...product, description: e.target.value})} className="w-full px-3 py-2 border rounded"></textarea>
            <button type="submit" className="w-full bg-orange-600 text-white font-bold py-2 rounded">Add Product</button>
          </form>
        </div>

        {/* Right Column: Live Orders List */}
        <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-md border">
          <h2 className="text-xl font-bold text-gray-800 mb-4 border-b pb-2">Recent Orders</h2>
          
          <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2">
            {orders.length === 0 ? <p className="text-gray-500">No orders yet.</p> : null}
            
            {orders.map(order => (
              <div key={order._id} className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="font-bold text-lg">{order.deliveryInfo.name} <span className="text-sm font-normal text-gray-500">({order.deliveryInfo.phone})</span></h3>
                    <p className="text-sm text-gray-600 mt-1 whitespace-pre-wrap">{order.deliveryInfo.address}</p>
                    <p className="text-xs text-gray-400 mt-1">{new Date(order.createdAt).toLocaleString()}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xl font-bold text-green-700">₹{order.totalAmount}</p>
                    <span className="text-xs font-bold bg-blue-100 text-blue-800 px-2 py-1 rounded mt-1 inline-block">{order.paymentMethod}</span>
                  </div>
                </div>

                <div className="border-t border-gray-200 pt-3 flex items-center justify-between">
                  <div className="text-sm text-gray-700">
                    <span className="font-bold">Items: </span> 
                    {order.items.map(i => `${i.name} (x${i.quantity})`).join(', ')}
                  </div>
                  
                  {/* Status Dropdown */}
                  <select 
                    value={order.orderStatus}
                    onChange={(e) => updateOrderStatus(order._id, e.target.value)}
                    className="ml-4 border border-gray-300 rounded px-2 py-1 text-sm font-bold bg-white cursor-pointer"
                  >
                    <option value="Pending">Pending</option>
                    <option value="Preparing">Preparing</option>
                    <option value="Out for Delivery">Out for Delivery</option>
                    <option value="Delivered">Delivered</option>
                  </select>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default AdminDashboard;