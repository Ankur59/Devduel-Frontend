import useAuth from "./useAuth";
import { axiosPrivate } from "../api/axios";

const useLogout = () => {
  const { setAuth } = useAuth()!;

  const logout = async () => {
    try {
      console.log("running");
      await axiosPrivate.post("/users/logout");
    } catch (error) {
      console.log(error);
    } finally {
      setAuth({});
    }
  };
  return logout;
};

export default useLogout;
