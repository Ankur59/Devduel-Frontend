import { useFormik } from "formik";
import { loginSchema } from "../../validations/Login";
import googlesvg from "../../assets/Google.svg";
import { useEffect, useState } from "react";

import useAuth from "../../hooks/useAuth";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "../../api/axios";
import { AxiosError } from "axios";
import { useGoogleLogin, type CodeResponse } from "@react-oauth/google";
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";
import { addMetaData, addProfileData } from "@/features/user/userSlice";
import { PuffLoader } from "react-spinners";

interface errorProps {
  message?: string;
  success?: boolean;
  errors?: [];
}

const LoginCard = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const [error, setError] = useState<errorProps>({});
  const { setAuth } = useAuth()!;

  const handleGoogleSuccess = async (authResult: CodeResponse) => {
    console.log(authResult);
    if (authResult["code"]) {
      try {
        setLoading(true);
        const response = await axios.post(
          "/auth/googleAuth/verify",
          {
            authCode: authResult.code,
          },
          {
            withCredentials: true,
            headers: { "Content-Type": "application/json" },
          }
        );
        const data = response.data?.data?.userInfo;
        setAuth({
          user: {
            id: data._id,
            email: data.email,
            name: data.firstName + " " + data.lastName,
          },
          accessToken: response.data?.data?.AccessToken,
          roleCode: response.data?.data?.Code,
        });
      } catch (error) {
        // -------
        if (error instanceof AxiosError) {
          toast.error(error.response?.data?.message || "Something went wrong");
        }
      } finally {
        setLoading(false);
      }
    }
  };

  const handleGoogleError = (
    error: Pick<CodeResponse, "error" | "error_description" | "error_uri">
  ) => {
    console.error("Google Login Error:", error);
    toast.error("Google login failed");
  };

  const googleLogin = useGoogleLogin({
    onSuccess: handleGoogleSuccess,
    onError: handleGoogleError,
    flow: "auth-code",
  });

  const from = location.state?.from?.pathname || "/dashboard";

  const {
    values,
    handleChange,
    handleSubmit,
    handleBlur,
    isValid,
    touched,
    errors,
  } = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    onSubmit: async (values) => {
      setError({});
      try {
        setLoading(true);
        const response = await axios.post(
          "/users/login",
          {
            email: values.email.trim(),
            password: values.password.trim(),
          },
          {
            withCredentials: true,
            headers: { "Content-Type": "application/json" },
          }
        );
        dispatch(addProfileData(response.data.data.profileData));
        dispatch(addMetaData(response.data.data.metaData));
        setAuth({
          // /
          accessToken: response.data.data.AccessToken,
          roleCode: response.data.data.Code,
        });

        navigate(from, { replace: true });
      } catch (error) {
        if (error instanceof AxiosError) {
          console.log("see this", error);
          setError(error.response?.data || { message: "Something went wrong" });
        }
      } finally {
        setLoading(false);
      }
    },
    validationSchema: loginSchema,
    validateOnMount: true,
  });
  console.log("here", error);
  useEffect(() => {
    console.log(errors, "adkjasd");
  }, [errors]);
  return (
    <div>
      <form
        onSubmit={handleSubmit}
        className="py-5 px-2 bg-black gap-5 items-center justify-center flex flex-col rounded-2xl"
      >
        <div className="flex flex-col items-center justify-center text-center gap-2">
          <h1 className="text-xl font-bold text-white">
            Login to your account
          </h1>
          <p className="text-sm text-balance text-[#949494]">
            Enter your credential to access your account
          </p>
        </div>
        {error && <p className="text-red-600">{error.message}</p>}
        <div className=" flex flex-col gap-5">
          <div>
            <label className="block font-medium text-sm mb-1 text-white">
              Email:
            </label>
            <input
              id="email"
              type="email"
              value={values.email}
              onChange={handleChange("email")}
              onBlur={handleBlur("email")}
              className={`px-2 py-1 md:w-80 w-70 bg-[#151515] text-white rounded border placeholder:text-[#949494] ${touched.email && errors.email
                  ? "border-red-500"
                  : "border-[#2F2F2F]"
                } focus:outline-none`}
              required
              placeholder="a@gmail.com"
            />
            {touched.email && errors.email && (
              <p className="text-sm text-red-600 mt-2">{errors.email}</p>
            )}
          </div>
          <div className="mb-3">
            <div className="font-medium md:w-80 text-sm mb-1 w-70 justify-between flex text-white">
              <label>Password:</label>
              <label
                className="cursor-pointer"
                onClick={() => navigate("/login/forgot-password")}
              >
                Forgot Password?
              </label>
            </div>
            <input
              id="password"
              type="password"
              value={values.password}
              onChange={handleChange("password")}
              onBlur={handleBlur}
              className={`px-2 py-1 w-70 md:w-80 text-white bg-[#151515] rounded border placeholder:text-[#949494] focus:outline-none ${touched.password && errors.password
                  ? "border-red-500"
                  : "border-[#2F2F2F]"
                } `}
              placeholder="********"
              required
            />
            {touched.password && errors.password && (
              <p className="text-sm text-red-600 mt-2">{errors.password}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={!isValid || loading}
            className={`w-full py-1 rounded font-bold transition items-center justify-center flex
            ${!isValid || loading
                ? "bg-gray-600 opacity-50 cursor-not-allowed"
                : "bg-white text-black cursor-pointer"
              }
                      `}
          >
            {loading ? <PuffLoader color="white" size={30} /> : "Submit"}
          </button>
        </div>
        <div className="flex  items-center justify-around w-[90%]">
          <div className="min-w-[40%] min-h-0.5 flex  bg-[#3B3B3B] rounded " />
          <span className="text-white"> or</span>
          <div className="min-w-[40%] min-h-0.5 flex bg-[#3B3B3B] rounded" />
        </div>
        <button
          type="button"
          disabled={loading}
          onClick={googleLogin}
          className={`flex gap-2 w-full py-1 rounded items-center justify-center transition
    ${loading
              ? "bg-gray-300 opacity-60 cursor-not-allowed"
              : "bg-white cursor-pointer"
            }
  `}
        >
          <img src={googlesvg} height={20} width={20} />
          <span className="text-black font-bold">Login with Google</span>
        </button>
        <button
          onClick={() => navigate("/register")}
          className="text-white cursor-pointer font-bold"
        >
          Register
        </button>
        <div className="flex gap-2">
          <span className="text-white">Missed Verification Mail?</span>
          <button
            onClick={() => navigate("/resendVerification")}
            className="cursor-pointer text-blue-500 font-bold"
          >
            Resend
          </button>
        </div>
      </form>
      <div className="mt-4 w-full max-w-sm rounded-xl border border-yellow-500/30 bg-yellow-500/10 backdrop-blur-sm px-4 py-3 text-center">
        <p className="text-xs text-yellow-400 font-semibold mb-1 uppercase tracking-wider">
          🔑 Test Credentials
        </p>
        <div className="flex flex-col gap-0.5 text-xs text-yellow-200/80">
          <span><span className="text-yellow-400/70 text-sm">Email:</span> ankur.dev@gmail.com</span>
          <span><span className="text-yellow-400/70 text-sm">Password:</span> 12345678</span>
        </div>
        {/* <p className="mt-2 text-[10px] text-yellow-500/60 italic">
          ⚠️ Temporary — email server is currently under verification
        </p> */}
      </div>
    </div>
  );
};

export default LoginCard;
