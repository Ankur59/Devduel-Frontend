import { lazy, Suspense } from "react";
import LoginCard from "./LoginCard";
export const Spline = lazy(() => import("@splinetool/react-spline"));

const LoginPage = () => {
  return (
    <div className="h-screen w-screen bg-black md:grid grid-cols-1 md:grid-cols-2  items-center justify-center">
      <div className="bg-black-800 items-center w-[88%] h-[90%]  hidden justify-self-start justify-center md:block mx-4 my-4">
        <Suspense fallback={<div className="h-full w-full bg-black"></div>}>
          <Spline scene="https://prod.spline.design/PWdUqENoClewWotM/scene.splinecode" />
        </Suspense>
      </div>

      <div className=" flex h-full w-full flex-col items-center justify-center">
        {" "}
        <div className="h-[95%] md:w-auto w-screen bg-blac flex items-center justify-center">
          <LoginCard />
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
