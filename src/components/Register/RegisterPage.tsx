
import RegisterCard from "./RegisterCard";
import { lazy, Suspense } from "react";
const Spline = lazy(() => import("@splinetool/react-spline"));

const RegisterPage = () => {
  return (
    <div className="h-full w-full bg-black md:grid grid-cols-1 md:grid-cols-2   items-center justify-center">
      <div className="bg-black-800 items-center w-[88%] h-[90%]  hidden justify-self-start justify-center md:block mx-4 my-4">
        <Suspense fallback={<div className="h-full w-full bg-black"></div>}>
          <Spline scene="https://prod.spline.design/PWdUqENoClewWotM/scene.splinecode" />
        </Suspense>
      </div>

      <div className=" flex h-full w-full items-center justify-center">
        {" "}
        <div className="h-[95%] md:w-auto w-screen bg-blac flex items-center justify-center">
          <RegisterCard />
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
