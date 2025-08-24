import React from "react";
import useRefreshToken from "../hooks/useRefreshToken";
import useAxiosPrivate from "../hooks/useAxiosPrivate";
import useLogout from "../hooks/useLogout";

const Home = () => {
  const refresh = useRefreshToken();
  const logout = useLogout();
  const axiosPrivate = useAxiosPrivate();
  const handleRequest = async () => {
    const response = await axiosPrivate.get("/refresh/check", {});
    console.log(response);
  };
  return (
    <div>
      <button onClick={() => refresh()}>get refresh token</button>
      <button onClick={() => handleRequest()}>sendRequest</button>
      <button
        className="bg-red-600 text-black border border-white"
        onClick={() => logout()}
      >
        Logout
      </button>
    </div>
  );
};

export default Home;
