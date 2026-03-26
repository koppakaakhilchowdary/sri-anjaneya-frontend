import { createContext, useState, useEffect, useContext } from 'react';
import { AuthContext } from './AuthContext'; // We need to know who is logged in!

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const { currentUser, dbUser } = useContext(AuthContext); 
  const [isInitialized, setIsInitialized] = useState(false); // Prevents wiping the DB on first load

  // 1. LOAD CART: When the user logs in, pull their saved cart from MongoDB
  useEffect(() => {
    if (dbUser && dbUser.cart && !isInitialized) {
      // Rebuild the cart exactly how React expects it
      const savedCart = dbUser.cart
        .filter(item => item.productId) // Safety check in case a sweet was deleted
        .map(item => ({
          ...item.productId,
          quantity: item.quantity
        }));
      setCartItems(savedCart);
      setIsInitialized(true);
    } else if (!currentUser) {
      // If they log out, empty the cart
      setCartItems([]);
      setIsInitialized(false);
    }
  }, [dbUser, currentUser, isInitialized]);

  // 2. SAVE CART: Automatically send to MongoDB whenever cartItems change!
  useEffect(() => {
    // Only save if they are logged in AND the cart has finished loading
    if (currentUser && isInitialized) {
      const saveCartToDB = async () => {
        try {
          await fetch('https://sri-anjaneya-backend.onrender.com/api/users/cart', {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ 
              phone: currentUser.phoneNumber, 
              cartItems: cartItems 
            })
          });
        } catch (error) {
          console.error("Failed to save cart to DB:", error);
        }
      };
      saveCartToDB();
    }
  }, [cartItems, currentUser, isInitialized]); // This runs every time cartItems changes

  const addToCart = (product) => {
    setCartItems((prevItems) => {
      const itemExists = prevItems.find((item) => item._id === product._id);
      if (itemExists) {
        return prevItems.map((item) =>
          item._id === product._id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevItems, { ...product, quantity: 1 }];
    });
  };

  const decreaseQuantity = (productId) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find(item => item._id === productId);
      if (existingItem.quantity === 1) {
        return prevItems.filter(item => item._id !== productId);
      }
      return prevItems.map(item =>
        item._id === productId ? { ...item, quantity: item.quantity - 1 } : item
      );
    });
  };

  const removeFromCart = (productId) => {
    setCartItems((prevItems) => prevItems.filter((item) => item._id !== productId));
  };
  const clearCart = () => {
    setCartItems([]);
  };

  return (
    <CartContext.Provider value={{ cartItems, addToCart, decreaseQuantity, removeFromCart, clearCart }}>
      {children}
    </CartContext.Provider>
  );
};