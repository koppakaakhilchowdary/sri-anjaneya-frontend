import { Link, useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext'; // IMPORT THIS

const Navbar = () => {
  const { cartItems } = useContext(CartContext);
  const { currentUser,dbUser, logout } = useContext(AuthContext); // GET THE USER
  const navigate = useNavigate(); // Add this!
  const handleLogout = () => {
    logout();       // 1. Tell Firebase to end the session
    navigate('/');  // 2. Send them straight to the Home page
  };

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <nav className="bg-orange-600 text-white p-4 shadow-md sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold tracking-wider">
          Sri Anjaneya Home Foods
        </Link>
        
        <div className="flex items-center space-x-6 font-medium">
          <Link to="/" className="hover:text-orange-200 transition">Home</Link>
          <Link to="/cart" className="hover:text-orange-200 transition">
            Cart {cartCount > 0 && <span className="bg-white text-orange-600 rounded-full px-2 py-0.5 text-xs ml-1">{cartCount}</span>}
          </Link>
          {dbUser?.role === 'admin' && (
            <Link to="/admin" className="bg-orange-800 text-orange-100 hover:text-white hover:bg-orange-900 px-3 py-1 rounded-md transition text-sm font-bold border border-orange-700 shadow-inner">
              Admin Panel
            </Link>
          )}
          
          {/* THE NEW AUTH LOGIC */}
          {currentUser ? (
            <div className="flex items-center gap-4">
              {/* For now we show their phone number. Later we will fetch their Name from MongoDB! */}
              <Link to="/profile" className="text-sm bg-orange-700 px-4 py-1.5 rounded-full border border-orange-500 hover:bg-orange-800 transition font-medium tracking-wide shadow-inner">
                {dbUser?.name ? `Hello, ${dbUser.name}` : currentUser.phoneNumber}
              </Link>
              <button onClick={handleLogout} className="text-sm text-orange-200 hover:text-white transition">
                Logout
              </button>
            </div>
          ) : (
            <Link to="/login" className="hover:text-orange-200 transition">Login</Link>
          )}

        </div>
      </div>
    </nav>
  );
};

export default Navbar;