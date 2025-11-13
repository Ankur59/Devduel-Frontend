// This component is to check if the user is authemticated and if he is then redirect him to dashboard from the unauthenticated route

import useAuth from "../hooks/useAuth";
import { Navigate, Outlet } from "react-router-dom";

const CheckAuth = () => {
  const { auth } = useAuth()!;

  return auth?.accessToken ? (
    auth.roleCode === "300" ? (
      <Navigate to={"/admin/testing"} />
    ) : auth.roleCode === "200" ? (
      <Navigate to={"/Dashboard"} replace />
    ) : (
      <Outlet />
    )
  ) : (
    <Outlet />
  );
};

export default CheckAuth;
