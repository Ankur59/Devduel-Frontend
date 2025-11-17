import login from "../../assets/login.jpg";
import RegisterCard from "./RegisterCard";

const RegisterPage = () => {
  return (
    <div className="h-full w-full bg-black md:grid grid-cols-1 md:grid-cols-2   items-center justify-center">
      <div className="bg-black-800 w-[95%] items-center  h-full hidden justify-self-start justify-center md:block mx-4 my-4">
        <img
          src={login}
          alt="Some image"
          className="h-[95%] w-[95%] object-cover rounded-2xl my-3"
        />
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
