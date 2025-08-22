import React, { useEffect } from "react";
import useAuth from "../hooks/useAuth";
import { Navigate, Outlet, useLocation } from "react-router-dom";

const RequireAuth = () => {
  const { auth } = useAuth()!;
  useEffect(() => {
    console.log("change in auth detected", auth);
  }, [auth]);
  const location = useLocation();

  return auth?.DATA ? (
    <Outlet />
  ) : (
    <Navigate to="/login" state={{ from: location }} replace />
  );
};

export default RequireAuth;
