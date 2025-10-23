import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import VerifyEmail from "./pages/VerifyEmail";
import Layout from "./components/Layout";
import RequireAuth from "./components/RequireAuth.tsx";
import { ToastContainer } from "react-toastify";

import Home from "./pages/Home.tsx";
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
        <Route element={<PersistLogin />}>
          {/*  */}
          <Route path="" element={<CheckAuth />}>
            <Route path="" element={<HomePage />} />
            <Route path="/login" element={<Login />} />
            <Route path="/login/forgot-password" element={<ForgotPassword />} />
            <Route path="/login/reset-password" element={<ResetPassword />} />
            <Route path="verify-email/:token" element={<VerifyEmail />} />
            <Route path="register" element={<Register />} />
          </Route>
          {/*  */}
          <Route element={<RequireAuth />}>
            <Route path="/" element={<Layout />}>
              <Route path="Dashboard" element={<Dashboard />} />
              <Route path="profile" element={<ProfilePage />} />
              <Route path="/EditProfile" element={<EditProfile />} />
              <Route path="home" element={<Home />} />
              <Route path="/lists/:id" element={<Lists />} />
            </Route>
            <Route path="AddQuestion" element={<AddQuestions />} />
            {/*  */}
          </Route>
        </Route>
        <Route path={"problem/:id"} element={<SplitLayout />} />
      </Routes>
      <ToastContainer position="top-right" autoClose={3000} theme="dark" />
    </>
  );
}

export default App;
