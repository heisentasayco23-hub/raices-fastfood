import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuthStore } from '../../store/useAuthStore';

interface RutaPrivadaProps {
  soloAdmin?: boolean;
}

export default function RutaPrivada({ soloAdmin = false }: RutaPrivadaProps) {
  const { isAuthenticated, usuario } = useAuthStore();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }

  if (soloAdmin && usuario?.rol !== 'admin') {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}
