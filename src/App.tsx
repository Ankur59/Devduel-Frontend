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
import CheckAuth from "./components/CheckAuth.tsx";
import ProfilePage from "./pages/Profile.tsx";
import EditProfile from "./pages/EditProfile.tsx";
import Lists from "./pages/Lists.tsx";
import ForgotPassword from "./pages/ForgotPassword.tsx";
import ResetPassword from "./pages/ResetPassword.tsx";
import NotFound from "./pages/NotFound.tsx";
import Test from "./pages/Admin/private/Test.tsx";
import UnAuthorized from "./pages/UnAuthorized.tsx";
import AdminLogin from "./pages/Admin/public/AdminLogin.tsx";
import { GoogleOAuthProvider } from "@react-oauth/google";
import UnderConstruction from "./components/Construction/Construction.tsx";

const roles = {
  ADMIN: "300",
  USER: "200",
};
function App() {
  return (
    <>
      <Routes>
        {/*  */}
        {/* This checks if the auth has some value or not if not then ask the backend for new values with refresh token */}
        <Route element={<PersistLogin />}>
          {/* check auth is to ensure user with a session cannot to to login or landing page */}
          <Route path="" element={<CheckAuth />}>
            {/* Public routes */}
            <Route
              path=""
              element={
                <GoogleOAuthProvider
                  clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID}
                >
                  <Login />
                </GoogleOAuthProvider>
              }
            />

            <Route
              path="/login"
              element={
                <GoogleOAuthProvider
                  clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID}
                >
                  <Login />
                </GoogleOAuthProvider>
              }
            />

            <Route path="register" element={<Register />} />

            <Route path="verify-email/:token" element={<VerifyEmail />} />
            <Route path="/login/reset-password" element={<ResetPassword />} />
            <Route path="/login/forgot-password" element={<ForgotPassword />} />
            <Route path="/admin/login" element={<AdminLogin />} />
            {/* Public routes ends */}
          </Route>

          <Route element={<RequireAuth token={roles.USER} />}>
            {/* Private routes */}
            <Route path="/" element={<Layout />}>
              <Route path="Dashboard" element={<Dashboard />} />
              <Route path="profile" element={<ProfilePage />} />
              <Route path="/EditProfile" element={<EditProfile />} />
              <Route path="/battle" element={<UnderConstruction />} />
              <Route path="/about" element={<UnderConstruction />} />
              <Route path="/stats" element={<UnderConstruction />} />
              <Route path="/lists/:id" element={<Lists />} />
            </Route>

            <Route path={"problem/:id"} element={<SplitLayout />} />
            {/*Private Routes End*/}
          </Route>

          <Route element={<RequireAuth token={roles.ADMIN} />}>
            <Route path="AddQuestion" element={<AddQuestions />} />
            <Route path="/admin/testing" element={<Test />} />
          </Route>
        </Route>

        <Route path="/unauthorized" element={<UnAuthorized />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <ToastContainer position="top-right" autoClose={3000} theme="dark" />
    </>
  );
}

export default App;
