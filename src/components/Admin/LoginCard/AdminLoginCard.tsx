import axios from "@/api/axios";
import useAuth from "@/hooks/useAuth";
import { AxiosError } from "axios";
import { Loader } from "lucide-react";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const AdminLoginCard = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const from ="/admin/testing";
  const { setAuth } = useAuth()!;
  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      setLoading(true);
      setError("");
      const response = await axios.post(
        "/auth/admin/login",
        {
          email,
          password,
        },
        {
          withCredentials: true,
          headers: { "Content-Type": "application/json" },
        }
      );

      const data = response.data.data.userInfo;
      setAuth({
        user: {
          id: data._id,
          email: data.email,
          name: data.firstName + " " + data.lastName,
        },
        accessToken: response.data.data.AccessToken,
        roleCode: response.data.data.Code,
      });
      navigate(from, { replace: true });
    } catch (error) {
      if (error instanceof AxiosError) {
        console.log("here", error);
        setError(
          error.response?.data?.message || { message: "Something went wrong" }
        );
      }
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="px-5 py-6 bg-white  border-gray-400 rounded-xl max-w-fit max-h-fit text-black flex flex-col items-center gap-4">
      {error && <p className="text-red-600 font-bold">{error}</p>}
      <h1 className="font-bold text-xl">Admin Login</h1>
      <h3 className="text-[#5e5e5e]">
        Enter your details to login into dashboard
      </h3>
      <form onSubmit={(e) => handleLogin(e)}>
        <div className="flex flex-col gap-7">
          <input
            className="border border-[#E6E6E6] py-1  px-3 w-[25rem] rounded bg-[#FCFBFC] focus:outline-none focus:ring-0"
            value={email}
            required
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            type="email"
          />
          <input
            className="border border-[#E6E6E6] py-1  px-3 w-[25rem] rounded bg-[#FCFBFC] focus:outline-none focus:ring-0"
            placeholder="Password"
            required
            onChange={(e) => setPassword(e.target.value)}
            value={password}
            type="password"
          />
          <button
            className="bg-[#2661D9] min-h-fit text-white rounded px-2 py-1.5 flex items-center justify-center"
            disabled={loading}
            type="submit"
          >
            {loading ? <Loader className="spin-in" /> : "Login"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AdminLoginCard;
