import useAuth from "../hooks/useAuth";
import { Navigate, Outlet, useLocation } from "react-router-dom";

interface requireAuth {
  token: string;
}
const RequireAuth = ({ token }: requireAuth) => {
  const { auth } = useAuth()!;
  const location = useLocation();

  return auth?.roleCode === token ? (
    <Outlet />
  ) : auth?.accessToken ? (
    <Navigate to="/unauthorized" replace />
  ) : (
    <Navigate to="/login" state={{ from: location }} replace />
  );
};
export default RequireAuth;
