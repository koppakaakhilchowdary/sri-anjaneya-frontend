import { createContext, useState, useEffect } from 'react';
import { auth } from '../firebase';
import { onAuthStateChanged, signOut } from 'firebase/auth';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null); // Firebase User
  const [dbUser, setDbUser] = useState(null); // MongoDB User Profile
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user);
      
      if (user) {
        // If they logged in, fetch their full profile from MongoDB
        try {
          const res = await fetch('https://sri-anjaneya-backend.onrender.com/api/users/sync', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ phone: user.phoneNumber })
          });
          const data = await res.json();
          setDbUser(data); // Save their profile (name, cart, address) to global state!
        } catch (error) {
          console.error("Failed to fetch MongoDB user:", error);
        }
      } else {
        setDbUser(null);
      }
      
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const logout = () => {
    signOut(auth);
  };

  return (
    // We now share dbUser with the rest of the app!
    <AuthContext.Provider value={{ currentUser, dbUser, setDbUser, logout }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};