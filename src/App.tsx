import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import VerifyEmail from "./pages/VerifyEmail";
import Layout from "./components/Layout";
import RequireAuth from "./components/RequireAuth";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route path="login" element={<Login />} />
        <Route path="verify-email/:token" element={<VerifyEmail />} />

        <Route element={<RequireAuth />}>
          <Route path="register" element={<Register />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default App;

//   <Route path="/" element={<Login />} />
// <Route path="/register" element={<Register />} />
// <Route path="/verify-email/:token" element={<VerifyEmail />} />
