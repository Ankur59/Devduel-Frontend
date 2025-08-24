import React from "react";
import useRefreshToken from "../hooks/useRefreshToken";
import useAxiosPrivate from "../hooks/useAxiosPrivate";

const Home = () => {
  const refresh = useRefreshToken();
  const axiosPrivate = useAxiosPrivate();
  const handleRequest = async () => {
    const response = await axiosPrivate.get("/refresh/check",{

    });
    console.log(response);
  };
  return (
    <div>
      <button onClick={() => refresh()}>get refresh token</button>
      <button onClick={() => handleRequest()}>sendRequest</button>
    </div>
  );
};

export default Home;
