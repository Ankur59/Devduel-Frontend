import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import VerifyEmail from "./pages/VerifyEmail";
import Layout from "./components/Layout";
import RequireAuth from "./components/RequireAuth.tsx";
import { ToastContainer } from "react-toastify";
import PersistLogin from "./components/PersistLogin.tsx";
import SplitLayout from "./pages/Split.tsx";
import Dashboard from "./pages/Dashboard.tsx";
import AddQuestions from "./pages/AddQuestions.tsx";
import HomePage from "./pages/Landing.tsx";
import CheckAuth from "./components/CheckAuth.tsx";
import ProfilePage from "./pages/Profile.tsx";
import EditProfile from "./pages/EditProfile.tsx";
import Lists from "./pages/Lists.tsx";
import ForgotPassword from "./pages/ForgotPassword.tsx";
import ResetPassword from "./pages/ResetPassword.tsx";


function App() {
  return (
    <>
      <Routes>
        {/*  */}
        {/* This checks if the auth has some value or not if not then ask the backend for new values with refresh token */}
        <Route element={<PersistLogin />}>
          <Route path="" element={<CheckAuth />}>
            {/* Public routes */}
            <Route path="" element={<HomePage />} />
            <Route path="/login" element={<Login />} />
            <Route path="register" element={<Register />} />
            <Route path="verify-email/:token" element={<VerifyEmail />} />
            <Route path="/login/reset-password" element={<ResetPassword />} />
            <Route path="/login/forgot-password" element={<ForgotPassword />} />
            {/* Public routes ends */}
          </Route>

          <Route element={<RequireAuth />}>
            {/* Private routes */}
            <Route path="/" element={<Layout />}>
              <Route path="Dashboard" element={<Dashboard />} />
              <Route path="profile" element={<ProfilePage />} />
              <Route path="/EditProfile" element={<EditProfile />} />
              <Route path="/lists/:id" element={<Lists />} />
            </Route>
            <Route path="AddQuestion" element={<AddQuestions />} />
            {/*Private Routes End*/}
          </Route>
        </Route>
        <Route path={"problem/:id"} element={<SplitLayout />} />
      </Routes>
      <ToastContainer position="top-right" autoClose={3000} theme="dark" />
    </>
  );
}

export default App;
