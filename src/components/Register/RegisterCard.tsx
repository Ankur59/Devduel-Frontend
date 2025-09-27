import { useFormik } from "formik";
import { registrationSchema } from "../../validations/Register"; // make sure you have this schema
import { useState } from "react";
import { axiosPrivate } from "../../api/axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { PuffLoader } from "react-spinners";
import { AxiosError } from "axios";

const RegistrationCard = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { values, handleChange, handleSubmit, handleBlur, touched, errors } =
    useFormik({
      initialValues: {
        firstName: "",
        lastName: "",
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
      className="py-5 px-2 bg-black gap-3 items-center justify-center flex flex-col rounded-2xl"
    >
      <div className="flex flex-col items-center justify-center text-center gap-2">
        <h1 className="text-xl font-bold">Create an Account</h1>
        <p className="text-muted-foreground text-sm text-balance text-[#949494]">
          Create an account to enter CodeArena
        </p>
      </div>

      <div className="mb-3 flex flex-col gap-3">
        <div className="flex gap-6">
          <div>
            <label className="block font-medium text-sm mb-1">
              First Name:
            </label>
            <input
              id="firstName"
              type="text"
              value={values.firstName}
              onChange={handleChange("firstName")}
              onBlur={handleBlur("firstName")}
              className={`px-2 py-1 md:w-40 w-35 bg-[#151515] rounded border ${
                touched.firstName && errors.firstName
                  ? "border-red-500"
                  : "border-[#2F2F2F]"
              } focus:outline-none`}
              placeholder="First Name"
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
              placeholder="Last Name"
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
          disabled={loading}
          type="submit"
          className="w-full py-1 bg-white text-black font-medium rounded cursor-pointer flex items-center justify-center"
        >
          {loading ? <PuffLoader size={33} /> : "Submit"}
        </button>
        <div className="w-full items-center justify-center flex text-sm gap-1">
          Already have an account?{" "}
          <p className="cursor-pointer" onClick={() => navigate("/login")}>
            Login
          </p>
        </div>
      </div>
    </form>
  );
};

export default RegistrationCard;
