import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Home from './pages/Home';
import Cart from './pages/Cart';
import AdminDashboard from './pages/AdminDashboard';
import Checkout from './pages/Checkout';
import Profile from './pages/Profile';
import AdminRoute from './components/AdminRoute';

function App() {
  return (
    <CartProvider>
      <Router>
        <div className="min-h-screen bg-amber-50">
          <Navbar />
          
          {/* The Routes section decides which page to show based on the URL */}
          <main className="container mx-auto px-4">
            <Routes>
              <Route path="/" element={<Home />} />
              {/* Placeholder routes for now */}
              <Route path="/cart" element={<Cart />} />
              <Route path="/login" element={<Login/>} />
              <Route 
                path="/admin" 
                element={
                  <AdminRoute>
                    <AdminDashboard />
                  </AdminRoute>
                } 
              />
              <Route path="/profile" element={<Profile />} />
              <Route path="/checkout" element={<Checkout />} />
            </Routes>
          </main>
        </div>
      </Router>
    </CartProvider>
  );
}

export default App;