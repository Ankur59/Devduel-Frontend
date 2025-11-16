import login from "../../assets/login.webp";
import LoginCard from "./LoginCard";

const LoginPage = () => {
  return (
    <div className="h-screen w-screen bg-black md:grid grid-cols-1 md:grid-cols-2  items-center justify-center">
      <div className="bg-black-800 items-center w-[95%] h-full  hidden justify-self-start justify-center md:block mx-4 my-4">
        <img
          src={login}
          alt=""
          className="h-[95%] w-[95%] object-cover rounded-2xl my-3"
        />
      </div>

      <div className=" flex h-full w-full flex-col items-center justify-center">
        {" "}
        <div className="h-[95%] md:w-auto w-screen bg-blac flex items-center justify-center">
          <LoginCard />
        </div>
        <div className="">Test-email ankur.dev@gmail.com</div>
        <div className="">Test-password 12345678</div>
      </div>
    </div>
  );
};

export default LoginPage;
