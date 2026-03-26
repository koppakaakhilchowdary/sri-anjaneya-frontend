import { useContext, useState, useEffect } from 'react';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom'; // 1. Added for redirecting after order

const Checkout = () => {
  const { cartItems, clearCart } = useContext(CartContext); // 2. Grab clearCart
  const { currentUser, dbUser } = useContext(AuthContext); 
  const navigate = useNavigate();
  
  const cartTotal = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

  const [deliveryInfo, setDeliveryInfo] = useState({
    name: '', phone: '', address: '', landmark: '', pincode: ''
  });

  // 3. New States for Payment
  const [paymentMethod, setPaymentMethod] = useState('COD');
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    if (dbUser) {
      setDeliveryInfo({
        name: dbUser.name || '',
        phone: currentUser?.phoneNumber || '',
        address: dbUser.savedAddress?.address || '',
        landmark: dbUser.savedAddress?.landmark || '',
        pincode: dbUser.savedAddress?.pincode || ''
      });
    }
  }, [dbUser, currentUser]);

  const handleChange = (e) => {
    setDeliveryInfo({ ...deliveryInfo, [e.target.name]: e.target.value });
  };

  // GPS Location Grabber
  const handleGetLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const lat = position.coords.latitude;
          const lng = position.coords.longitude;
          // Append the exact GPS coordinates to their address box
          setDeliveryInfo(prev => ({
            ...prev,
            address: prev.address + `\n[GPS Coordinates: ${lat}, ${lng}]`
          }));
          alert("Location captured successfully!");
        },
        (error) => {
          alert("Please allow location access in your browser to use this feature.");
        }
      );
    } else {
      alert("Geolocation is not supported by your browser.");
    }
  };

  // 4. The Mock Payment Sequence
  // 4. The Live Database Payment Sequence
  const handlePayment = async (e) => {
    e.preventDefault();
    setIsProcessing(true);

    if (paymentMethod === 'ONLINE') {
      alert("Simulating Razorpay Payment Gateway...\nImagine a screen asking for UPI here!");
    }

    try {
      // Format the items exactly how our Order database expects them
      const orderItems = cartItems.map(item => ({
        productId: item._id,
        name: item.name,
        price: item.price,
        quantity: item.quantity
      }));

      // Send the complete order to our Node.js server
      const response = await fetch('https://sri-anjaneya-backend.onrender.com/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: dbUser._id, // Attach this specific customer
          deliveryInfo: deliveryInfo,
          items: orderItems,
          totalAmount: cartTotal,
          paymentMethod: paymentMethod
        })
      });

      if (response.ok) {
        // UPDATE THIS ALERT
        alert(`Order Confirmed! \nTotal Paid: ₹${cartTotal}\nYour traditional sweets will be delivered soon.`);
        clearCart(); 
        navigate('/'); 
      } else {
        alert("Something went wrong placing your order. Please try again.");
      }
    } catch (error) {
      console.error("Checkout Error:", error);
      alert("Server connection failed.");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="py-10 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 px-4">
      
      {/* Left Side: Address Form (Unchanged) */}
      <div className="bg-white p-8 rounded-xl shadow-lg border border-orange-100">
        <h2 className="text-2xl font-bold text-orange-900 mb-6 border-b-2 border-orange-200 pb-2 flex justify-between items-center">
          Delivery Details
          {dbUser?.savedAddress?.address && (
            <span className="text-xs bg-green-100 text-green-800 px-3 py-1 rounded-full font-medium">Auto-filled from Profile</span>
          )}
        </h2>
        
        <form onSubmit={handlePayment} className="space-y-5" id="checkout-form">
          <div><label className="block text-gray-700 font-bold mb-2">Full Name</label><input type="text" name="name" required value={deliveryInfo.name} onChange={handleChange} className="w-full px-4 py-2 border rounded-md" /></div>
          <div><label className="block text-gray-700 font-bold mb-2">Mobile Number</label><input type="text" name="phone" required value={deliveryInfo.phone} onChange={handleChange} className="w-full px-4 py-2 border rounded-md bg-gray-50" readOnly /></div>
          <div>
            <div className="flex justify-between items-end mb-2">
              <label className="block text-gray-700 font-bold">Complete Address</label>
              <button 
                type="button" 
                onClick={handleGetLocation}
                className="text-sm bg-orange-100 text-orange-700 px-3 py-1 rounded-md hover:bg-orange-200 transition font-medium flex items-center gap-1"
              >
                📍 Detect Location
              </button>
            </div>
            <textarea name="address" required value={deliveryInfo.address} onChange={handleChange} rows="3" className="w-full px-4 py-2 border rounded-md"></textarea>
          </div>
          <div><label className="block text-gray-700 font-bold mb-2">Complete Address</label><textarea name="address" required value={deliveryInfo.address} onChange={handleChange} rows="3" className="w-full px-4 py-2 border rounded-md"></textarea></div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="block text-gray-700 font-bold mb-2">Landmark</label><input type="text" name="landmark" value={deliveryInfo.landmark} onChange={handleChange} className="w-full px-4 py-2 border rounded-md" /></div>
            <div><label className="block text-gray-700 font-bold mb-2">Pincode</label><input type="text" name="pincode" required value={deliveryInfo.pincode} onChange={handleChange} className="w-full px-4 py-2 border rounded-md" /></div>
          </div>
        </form>
      </div>

      {/* Right Side: Order Summary & Payment Selection */}
      <div className="bg-white p-8 rounded-xl shadow-lg border border-orange-100 h-max sticky top-8">
        <h2 className="text-2xl font-bold text-orange-900 mb-6 border-b-2 border-orange-200 pb-2">
          Order Summary
        </h2>
        
        <div className="space-y-4 mb-6 max-h-40 overflow-y-auto pr-2">
          {cartItems.map(item => (
            <div key={item._id} className="flex justify-between items-center text-gray-700 border-b pb-2 last:border-0">
              <div className="flex flex-col">
                <span className="font-semibold">{item.name}</span>
                <span className="text-sm text-gray-500">Qty: {item.quantity}</span>
              </div>
              <span className="font-bold">₹{item.price * item.quantity}</span>
            </div>
          ))}
        </div>
        
        <div className="border-t border-gray-200 pt-6 flex justify-between items-center mb-6">
          <span className="text-xl font-bold text-gray-800">Total to Pay:</span>
          <span className="text-3xl font-bold text-green-700">₹{cartTotal}</span>
        </div>

        {/* PAYMENT METHOD SELECTOR */}
        <div className="mb-8">
          <h3 className="font-bold text-gray-700 mb-3">Select Payment Method</h3>
          <div className="space-y-3">
            <label className={`flex items-center p-3 border rounded-lg cursor-pointer transition-colors ${paymentMethod === 'COD' ? 'bg-orange-50 border-orange-500' : 'hover:bg-gray-50'}`}>
              <input type="radio" name="payment" value="COD" checked={paymentMethod === 'COD'} onChange={() => setPaymentMethod('COD')} className="w-5 h-5 text-orange-600" />
              <span className="ml-3 font-medium text-gray-800">Cash on Delivery (COD)</span>
            </label>
            
            <label className={`flex items-center p-3 border rounded-lg cursor-pointer transition-colors ${paymentMethod === 'ONLINE' ? 'bg-orange-50 border-orange-500' : 'hover:bg-gray-50'}`}>
              <input type="radio" name="payment" value="ONLINE" checked={paymentMethod === 'ONLINE'} onChange={() => setPaymentMethod('ONLINE')} className="w-5 h-5 text-orange-600" />
              <span className="ml-3 font-medium text-gray-800">Pay Online (UPI / Card)</span>
              <span className="ml-auto text-xs bg-gray-200 text-gray-600 px-2 py-1 rounded">Test Mode</span>
            </label>
          </div>
        </div>

        <button 
          form="checkout-form"
          type="submit"
          disabled={cartItems.length === 0 || isProcessing}
          className="w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white font-bold py-4 rounded-md transition-colors text-xl shadow-md flex justify-center items-center"
        >
          {isProcessing ? 'Processing Order...' : `Place Order • ₹${cartTotal}`}
        </button>
      </div>

    </div>
  );
};

export default Checkout;