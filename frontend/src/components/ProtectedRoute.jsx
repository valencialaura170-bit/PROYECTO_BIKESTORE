import { Navigate, Outlet } from 'react-router-dom';
import useAuth from '../hooks/useAuth';

// Rutas protegidas por rol (RF-30)
export default function ProtectedRoute({ roles }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (roles && !roles.includes(user.rol)) return <Navigate to="/" replace />;
  return <Outlet />;
}
