// This component is to check if the user is authemticated and if he is then redirect him to dashboard from the unauthenticated route

import useAuth from "../hooks/useAuth";
import { Navigate, Outlet, useLocation } from "react-router-dom";

const CheckAuth = () => {
  const { auth } = useAuth()!;
//   const location = useLocation();

  return auth?.accessToken ? (
    <Navigate to={"/Dashboard"} replace />
  ) : (
    <Outlet />
  );
};

export default CheckAuth;
