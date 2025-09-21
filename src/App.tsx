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

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<Login />} />
          <Route path="verify-email/:token" element={<VerifyEmail />} />
          <Route path="register" element={<Register />} />
          <Route element={<PersistLogin />}>
            <Route element={<RequireAuth />}>
              <Route path={"problem/:id"} element={<SplitLayout />} />
              <Route path="AddQuestion" element={<AddQuestions />} />
              <Route path="Dashboard" element={<Dashboard />} />
              {/* <Route path="split" element={<SplitLayout />} /> */}
              <Route path="home" element={<Home />} />
            </Route>
          </Route>
        </Route>
      </Routes>
      <ToastContainer position="top-right" autoClose={3000} theme="dark" />
    </>
  );
}

export default App;
