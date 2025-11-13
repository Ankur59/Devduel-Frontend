import useAuth from "./useAuth";
import axios from "../api/axios";

const useRefreshToken = () => {
  const { setAuth } = useAuth()!;

  const refresh = async () => {
    try {
      const response = await axios.get("/refresh", {
        withCredentials: true,
      });
      console.log("this is from refresh", response);
      setAuth((prev) => ({
        ...prev,
        accessToken: response.data.data.accessToken,
        roleCode: response.data.data.Code,
      }));
      return response.data.data.accessToken;
    } catch (error) {
      console.log(error);
      return null;
    }
  };
  return refresh;
};

export default useRefreshToken;
