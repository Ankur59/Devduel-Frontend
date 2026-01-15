import { useFormik } from "formik";
import { registrationSchema } from "../../validations/Register"; 
import { useRef, useState } from "react";
import { axiosPrivate } from "../../api/axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { PuffLoader } from "react-spinners";
import { AxiosError } from "axios";
import { IoIosWarning } from "react-icons/io";
import { IoIosCheckmarkCircle } from "react-icons/io";

import { ImSpinner2 } from "react-icons/im";

const RegistrationCard = () => {
  const [loading, setLoading] = useState(false); // FOR FORM SUBMISSION ONLY
  const [isUsernameChecking, setIsUsernameChecking] = useState(false);
  const [isUnique, setIsUnique] = useState<boolean | null>(null);
  const navigate = useNavigate();
  const timerIdRef = useRef<number | null>(null);

  const debouncedFunction = (
    fn: ({ name }: { name: string }) => void,
    time: number
  ) => {
    return function (...args: Parameters<typeof fn>): void {
      if (timerIdRef.current) {
        clearTimeout(timerIdRef.current);
      }
      setIsUsernameChecking(true);
      setIsUnique(null);

      const newTimerId = window.setTimeout(() => {
        fn(...args);
      }, time);
      timerIdRef.current = newTimerId;
    };
  };

  const checkUnique = async ({ name }: { name: string }) => {
    if (!name.trim()) {
      setIsUsernameChecking(false);
      setIsUnique(null);
      return;
    }

    try {
      const response = await axiosPrivate.get("/username/isunique", {
        params: {
          userName: name,
        },
      });
      setIsUnique(response.data.isUnique);

      // if (response.data.isUnique === false) {
      //   toast.error(`username-${name} is already taken`);
      // } else if (response.data.isUnique === true) {
      //   toast.success(`${name} can be used as username`);
      // }
    } catch (err) {
      if (err instanceof AxiosError) {
        toast.error("Username check failed due to a network error.");
        setIsUnique(null);
      }
    } finally {
      // NEW/CHANGED: End the dedicated checking state
      setIsUsernameChecking(false);
      // OLD: Removed setLoading(false) which was incorrectly here
    }
  };
  const callWithDebounce = debouncedFunction(checkUnique, 2000);

  const { values, handleChange, handleSubmit, handleBlur, touched, errors } =
    useFormik({
      initialValues: {
        firstName: "",
        lastName: "",
        userName: "",
        email: "",
        password: "",
      },
      onSubmit: async (values) => {
        setLoading(true);
        try {
          const response = await axiosPrivate.post("/users/register", {
            firstName: values.firstName.trim(),
            lastName: values.lastName.trim(),
            email: values.email.trim(),
            password: values.password.trim(),
            userName: values.userName.trim(),
          });
          console.log("response", response.data.message);
          toast.success(response.data.message);
        } catch (error) {
          if (error instanceof AxiosError) {
            toast.error(error.response?.data.message);
          }
        } finally {
          setLoading(false);
        }
      },
      validationSchema: registrationSchema,
    });

  return (
    <form
      onSubmit={handleSubmit}
      className="py-5 px-2 bg-black text-white gap-3 items-center justify-center flex flex-col rounded-2xl"
    >
      <div className="flex flex-col items-center justify-center text-center gap-2">
        <h1 className="text-xl font-bold">Create an Account</h1>
        <p className="text-muted-foreground text-sm text-balance">
          Create an account to enter CodeArena
        </p>
      </div>

      <div className="mb-3 flex flex-col px-2 justify-center gap-4">
        <div className="flex gap-6">
          <div>
            <label className="block font-medium text-sm mb-1">
              First Name:
            </label>
            <input
              id="firstName"
              type="text"
              name="firstName"
              value={values.firstName}
              onChange={handleChange}
              onBlur={handleBlur("firstName")}
              className={`px-2 py-1 md:w-40 w-35 bg-[#151515] rounded border ${
                touched.firstName && errors.firstName
                  ? "border-red-500"
                  : "border-[#2F2F2F]"
              } focus:outline-none`}
              placeholder="firstname"
              required
            />
            {touched.firstName && errors.firstName && (
              <p className="text-sm text-red-600 mt-1">{errors.firstName}</p>
            )}
          </div>
          <div>
            <label className="block font-medium text-sm mb-1">Last Name:</label>
            <input
              id="lastName"
              type="text"
              value={values.lastName}
              onChange={handleChange("lastName")}
              onBlur={handleBlur("lastName")}
              className={`px-2 py-1 md:w-40 w-35 bg-[#151515] rounded border ${
                touched.lastName && errors.lastName
                  ? "border-red-500"
                  : "border-[#2F2F2F]"
              } focus:outline-none`}
              placeholder="lastname"
              required
            />
            {touched.lastName && errors.lastName && (
              <p className="text-sm text-red-600 mt-1">{errors.lastName}</p>
            )}
          </div>
        </div>

        <div className="font-medium md:w-80 text-sm mb-1 w-70">
          <label>Email:</label>
          <input
            id="email"
            type="email"
            value={values.email}
            onChange={handleChange("email")}
            onBlur={handleBlur("email")}
            className={`px-2 py-1 w-76 md:w-86 bg-[#151515] rounded border ${
              touched.email && errors.email
                ? "border-red-500"
                : "border-[#2F2F2F]"
            } focus:outline-none`}
            placeholder="a@gmail.com"
            required
          />
          {touched.email && errors.email && (
            <p className="text-sm text-red-600 mt-1">{errors.email}</p>
          )}
        </div>

        <div className="font-medium md:w-80 text-sm mb-1  min-w-fit">
          <label>Username:</label>
          <div className="font-medium md:w-80 text-sm  min-w-fit rounded relative">
            {isUnique === true && !isUsernameChecking && (
              <IoIosCheckmarkCircle
                className="absolute translate-y-1/2 right-3 -mt-px"
                color="green"
              />
            )}
            {isUnique === false && !isUsernameChecking && (
              <IoIosWarning
                className="absolute translate-y-1/2 right-3  -mt-px"
                color="red"
              />
            )}

            {isUsernameChecking && (
              <ImSpinner2
                className="absolute right-3 top-1/2 -mt-2 animate-spin text-white"
                size={16}
              />
            )}
            <input
              id="userName"
              type="text"
              name="userName"
              value={values.userName}
              onChange={(e) => {
                handleChange(e); // Formik updates the value
                callWithDebounce({ name: e.target.value });
              }}
              onBlur={handleBlur("userName")}
              // NEW/CHANGED: Fixed syntax error by ensuring the template literal closes cleanly
              className={`px-2 py-1 w-76 md:w-86 bg-[#151515] rounded border ${
                touched.userName && errors.userName
                  ? "border-red-500"
                  : "border-[#2F2F2F]"
              } focus:outline-none pr-10`}
              placeholder="username"
              required
            />
          </div>
          {touched.userName && errors.userName && (
            <p className="text-sm text-red-600 mt-1">{errors.userName}</p>
          )}
        </div>

        <div className="font-medium md:w-80 text-sm mb-1 w-70">
          <label>Password:</label>
          <input
            id="password"
            type="password"
            value={values.password}
            onChange={handleChange("password")}
            onBlur={handleBlur("password")}
            className={`px-2 py-1 w-76 md:w-86 bg-[#151515] rounded border ${
              touched.password && errors.password
                ? "border-red-500"
                : "border-[#2F2F2F]"
            } focus:outline-none`}
            placeholder="********"
            required
          />
          {touched.password && errors.password && (
            <p className="text-sm text-red-600 mt-1">{errors.password}</p>
          )}
        </div>

        <button
          // NEW/CHANGED: Disabled if Formik loading OR Username check running OR Username not confirmed unique
          disabled={loading || isUsernameChecking || isUnique !== true}
          type="submit"
          className={`w-full py-1 text-black font-medium rounded flex items-center justify-center transition-opacity duration-200
    ${
      loading || isUsernameChecking || isUnique !== true
        ? "bg-gray-600 cursor-not-allowed opacity-50" 
        : "bg-white cursor-pointer opacity-100 hover:bg-gray-200" 
    }`}
        >
         
          {loading ? <PuffLoader size={33} /> : "Submit"}
        </button>

        <div className="flex  items-center justify-around w-[100%]">
          <div className="min-w-[40%] min-h-0.5 flex bg-[#3B3B3B] rounded" />
          or
          <div className="min-w-[40%] min-h-0.5 flex bg-[#3B3B3B] rounded" />
        </div>
        <div className="w-full  items-center justify-center flex text-sm gap-1">
          Already have an account?{" "}
          <p
            className="cursor-pointer text-blue-500 font-bold"
            onClick={() => navigate("/login")}
          >
            Login
          </p>
        </div>
      </div>
    </form>
  );
};

export default RegistrationCard;
