import { Routes, Route, useLocation } from "react-router-dom";
import { lazy, Suspense, useEffect } from "react";
import { ToastContainer } from "react-toastify";
import { GoogleOAuthProvider } from "@react-oauth/google";

/* ===== Core app components (DO NOT lazy-load) ===== */
import Layout from "./components/Layout";
import RequireAuth from "./components/RequireAuth.tsx";
import PersistLogin from "./components/PersistLogin.tsx";
import CheckAuth from "./components/CheckAuth.tsx";

/* ===== Lazy-loaded pages ===== */
const Login = lazy(() => import("./pages/Login"));
const Register = lazy(() => import("./pages/Register"));
const VerifyEmail = lazy(() => import("./pages/VerifyEmail"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const AddQuestions = lazy(() => import("./pages/AddQuestions"));
const SplitLayout = lazy(() => import("./pages/Split"));
const ProfilePage = lazy(() => import("./pages/Profile"));
const EditProfile = lazy(() => import("./pages/EditProfile"));
const Lists = lazy(() => import("./pages/Lists"));
const ForgotPassword = lazy(() => import("./pages/ForgotPassword"));
const ResetPassword = lazy(() => import("./pages/ResetPassword"));
const NotFound = lazy(() => import("./pages/NotFound"));
const UnAuthorized = lazy(() => import("./pages/UnAuthorized"));
const UnderConstruction = lazy(
  () => import("./components/Construction/Construction")
);
import ReactGA from "react-ga4";
import ResendVerificationEmail from "./pages/ResenVerificationMail.tsx";
import LoadingScreen from "./components/Loading/index.tsx";

const AdminLogin = lazy(() => import("./pages/Admin/public/AdminLogin"));
const Test = lazy(() => import("./pages/Admin/private/Test"));

const roles = {
  ADMIN: "300",
  USER: "200",
};
function App() {
  const location = useLocation();
  useEffect(() => {
    ReactGA.send({
      hitType: "pageview",
      page: location.pathname + location.search,
    });
  }, [location]);
  return (
    <>
      <Suspense fallback={<LoadingScreen loading={true} />}>
        <Routes>
          {/*  */}
          {/* This checks if the auth has some value or not if not then ask the backend for new values with refresh token this comment is not written by AI*/}
          <Route element={<PersistLogin />}>
            {/* check auth is to ensure user with a session cannot to to login or landing page this comment is not written by AI*/}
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
              <Route
                path="/login/forgot-password"
                element={<ForgotPassword />}
              />
              <Route
                path="/resendVerification"
                element={<ResendVerificationEmail />}
              />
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
      </Suspense>
      <ToastContainer position="top-right" autoClose={3000} theme="dark" />
    </>
  );
}

export default App;
