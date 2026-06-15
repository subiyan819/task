import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// wrap any page that needs login. pass adminOnly to restrict to admins
const ProtectedRoute = ({ children, adminOnly = false }) => {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (adminOnly && user.role !== 'admin') {
    return <Navigate to="/tasks" replace />;
  }

  return children;
};

export default ProtectedRoute;
