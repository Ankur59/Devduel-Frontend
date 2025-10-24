import LoadingScreen from "@/components/Loading";
import React, { useEffect, useState, type SetStateAction } from "react";
import { useSearchParams } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { toast } from "react-toastify";
import { AxiosError } from "axios";
import { axiosPrivate } from "@/api/axios";

const ResetPassword = () => {
  const [searchParam] = useSearchParams();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [visible1, setVisible1] = useState(false);
  const [visible2, setVisible2] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const token = searchParam.get("token");

  const handleConfirmChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    setter: React.Dispatch<SetStateAction<string>>
  ) => {
    setter(e.target.value);
    // if (confirmPassword === password) {
    //   setError("");
    // } else if (confirmPassword !== password) {
    //   setError("Both password should match");
    // }
  };
  useEffect(() => {
    if (confirmPassword === password) {
      setError("");
    } else if (confirmPassword !== password) {
      setError("Both password should match");
    }
  }, [confirmPassword, password]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      setLoading(true);
      const response = await axiosPrivate.post("/password/reset-password", {
        password,
        confirmPassword,
        token,
      });
      if (response.status === 200) {
        toast.success(response.data.message);
      }
    } catch (error) {
      if (error instanceof AxiosError) {
        toast.error(error?.response?.data.message);
      }
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="w-screen h-screen items-center justify-center flex">
      <LoadingScreen loading={loading} />
      <form onSubmit={handleSubmit}>
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <label htmlFor="Password">Password</label>
            <div className="bg-red-600 relative">
              {" "}
              <input
                value={password}
                onChange={(e) => handleConfirmChange(e, setPassword)}
                id="Password"
                className="px-2 py-1 w-70 md:w-80 bg-[#151515] rounded border focus:outline-none"
                type={visible1 ? "text" : "password"}
                required
                placeholder="Enter new password"
              />
              <span
                className="absolute right-0 translate-y-1/2 -translate-x-1/2 cursor-pointer"
                onClick={() => setVisible1((prev) => !prev)}
              >
                {visible1 ? <FaEye /> : <FaEyeSlash />}
              </span>
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="ConfirmPassword">Confirm Password</label>
            <div className="relative">
              <input
                value={confirmPassword}
                onChange={(e) => handleConfirmChange(e, setConfirmPassword)}
                id="ConfirmPassword"
                className="px-2 py-1  w-70 md:w-80 bg-[#151515] rounded border focus:outline-none"
                type={visible2 ? "text" : "password"}
                required
                placeholder="Confirm your new password"
              />
              <span
                className="absolute right-0 translate-y-1/2 -translate-x-1/2 cursor-pointer"
                onClick={() => setVisible2((prev) => !prev)}
              >
                {visible2 ? <FaEye /> : <FaEyeSlash />}
              </span>
            </div>
            <span>{error && error}</span>
          </div>
          <button
            disabled={!password || !confirmPassword || !!error}
            type="submit"
            className={`w-full py-1 ${
              !password || !confirmPassword || !!error
                ? "bg-gray-600 cursor-not-allowed opacity-50"
                : "bg-white"
            }  text-black font-medium rounded `}
          >
            Reset Password
          </button>
        </div>
      </form>
    </div>
  );
};

export default ResetPassword;
