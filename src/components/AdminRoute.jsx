import { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const AdminRoute = ({ children }) => {
  const { currentUser, dbUser } = useContext(AuthContext);

  // SECURITY CHECK: If they are NOT logged in, OR their role is NOT 'admin'...
  if (!currentUser || dbUser?.role !== 'admin') {
    // Instantly bounce them back to the Home page!
    return <Navigate to="/" replace />;
  }

  // If they pass the check, allow them to see the Admin Dashboard
  return children;
};

export default AdminRoute;