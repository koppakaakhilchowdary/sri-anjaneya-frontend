import { useNavigate } from 'react-router-dom';
// import {auth} from '../firebase';
import {AuthContext} from '../context/AuthContext';
import { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { Link } from 'react-router-dom';


const Cart = () => {
  const { cartItems, removeFromCart, addToCart, decreaseQuantity } = useContext(CartContext);
  const navigate = useNavigate();
  const {currentUser} = useContext(AuthContext);

  const handleCheckout = () => {
  if (currentUser) {
    navigate('/checkout');
  } else {
    alert('Please log in to proceed to checkout.');
    navigate('/login');
  }
};

  // Calculate the total price
  const cartTotal = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

  if (cartItems.length === 0) {
    return (
      <div className="py-20 text-center">
        <h2 className="text-3xl font-bold text-orange-900 mb-4">Your Cart is Empty</h2>
        <p className="text-gray-600 mb-8">Looks like you haven't added any sweets yet!</p>
        <Link to="/" className="bg-orange-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-orange-700">
          Browse Sweets
        </Link>
      </div>
    );
  }

  return (
    <div className="py-10 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-orange-900 mb-8 border-b-2 border-orange-200 pb-2">Shopping Cart</h1>
      
      <div className="bg-white rounded-xl shadow-md p-6 mb-8">
        {cartItems.map((item) => (
          <div key={item._id} className="flex items-center justify-between border-b border-gray-100 py-4 last:border-0">
            <div className="flex items-center gap-4">
              <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded" />
              <div>
                <h3 className="text-lg font-bold text-gray-800">{item.name}</h3>
                
                <p className="text-gray-500 mb-2">₹{item.price}</p>
                <div className="flex items-center gap-3 bg-gray-100 w-max rounded-md px-2 py-1">
                  <button 
                    onClick={() => decreaseQuantity(item._id)}
                    className="text-orange-600 hover:text-orange-800 font-bold px-2 text-lg transition-colors"
                  >−</button>
                  <span className="font-bold w-6 text-center text-gray-800">{item.quantity}</span>
                  <button 
                    onClick={() => addToCart(item)}
                    className="text-orange-600 hover:text-orange-800 font-bold px-2 text-lg transition-colors"
                  >+</button>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-6">
              <span className="font-bold text-green-700 text-lg">₹{item.price * item.quantity}</span>
              <button 
                onClick={() => removeFromCart(item._id)}
                className="text-red-500 hover:text-red-700 font-medium"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-orange-100 rounded-xl p-6 flex justify-between items-center shadow-inner">
        <span className="text-2xl font-bold text-orange-950">Total:</span>
        <span className="text-3xl font-bold text-green-800">₹{cartTotal}</span>
      </div>

      <div className="mt-8 flex justify-end">
        <button 
          onClick={handleCheckout}
          className="w-full bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-lg font-bold text-lg shadow-md transition-colors mt-6">
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
};

export default Cart;