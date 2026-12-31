import { Navigate } from 'react-router-dom';
import { isAuthenticated } from '../../api/client';

export default function ProtectedRoute({ children }) {
  return isAuthenticated() ? children : <Navigate to="/admin/login" replace />;
}
