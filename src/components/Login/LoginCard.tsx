import { useFormik } from "formik";
import { loginSchema } from "../../validations/Login";

const LoginCard = () => {
  // const [email, setEmail] = useState<string>("");
  // const [password, setPassword] = useState<string>("");

  // const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
  //   e.preventDefault(); // prevent page reload
  //   console.log("Name:", name);
  //   console.log("Password:", password);
  // };

  const { values, handleChange, handleSubmit, handleBlur, touched, errors } =
    useFormik({
      initialValues: {
        email: "",
        password: "",
      },
      onSubmit: (values) => {
        const trimmed = {
          email: values.email.trim(),
          password: values.password.trim(),
        };
        console.log(trimmed);
      },
      validationSchema: loginSchema,
    });
  return (
    <form
      onSubmit={handleSubmit}
      className="py-5 px-2 bg-black gap-5 items-center justify-center flex flex-col rounded-2xl"
    >
      <div className="flex flex-col items-center justify-center text-center gap-2">
        <h1 className="text-xl font-bold">Login to your account</h1>
        <p className="text-muted-foreground text-sm text-balance text-[#949494]">
          Enter your credential to access your account
        </p>
      </div>

      <div className="mb-3 flex flex-col gap-5">
        <div>
          <label className="block font-medium text-sm mb-1">Name:</label>
          <input
            id="email"
            type="email"
            value={values.email}
            onChange={handleChange("email")}
            onBlur={handleBlur("email")}
            className={`px-2 py-1 md:w-80 w-70 bg-[#151515] rounded border ${
              touched.email && errors.email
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
          <div className="font-medium md:w-80 text-sm mb-1 w-70 justify-between flex">
            <label>Password:</label>
            <label className="cursor-pointer">Forgot Password?</label>
          </div>
          <input
            id="password"
            type="password"
            value={values.password}
            onChange={handleChange("password")}
            onBlur={handleBlur}
            className={`px-2 py-1 w-70 md:w-80 bg-[#151515] rounded border focus:outline-none ${
              touched.password && errors.password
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
          className="w-full py-1 bg-white text-black font-medium rounded cursor-pointer"
        >
          Submit
        </button>
      </div>
    </form>
  );
};

export default LoginCard;
