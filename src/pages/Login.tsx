import { useEffect } from "react";
import LoginPage from "../components/Login/LoginPage";
import useAuth from "../hooks/useAuth";
import { Navigate, useNavigate } from "react-router-dom";

const Login = () => {
  const { auth } = useAuth();
  const navigate = useNavigate();
  useEffect(() => {
    if (auth) {
      navigate("/split");
    }
  });
  return (
    <div className="flex flex-1 h-screen">
      <LoginPage />
    </div>
  );
};

export default Login;
