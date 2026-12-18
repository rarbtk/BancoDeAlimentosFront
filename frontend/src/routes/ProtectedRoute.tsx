import { Navigate, Outlet } from "react-router-dom";
import { AuthService } from "../services/auth.service";
import type { UserRole } from "../services/auth.service";

interface ProtectedRouteProps {
  allowedRoles?: UserRole[];
}

function ProtectedRoute({ allowedRoles }: ProtectedRouteProps) {

  const isAuthenticated = AuthService.isAuthenticated();
  const role = AuthService.getRole();

  // Si no existe una sesión, redirigimos al login
  if (!isAuthenticated || !role) {
    return <Navigate to="/Login" replace />;
  }

  // Si el usuario no tiene permisos, lo enviamos a Stock
  if (allowedRoles && !allowedRoles.includes(role)) {
    return <Navigate to="/stock" replace />;
  }

  // Permitimos el acceso a las rutas hijas
  return <Outlet />;
}

export default ProtectedRoute;