import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios, { AxiosError } from "axios";
import { BarLoader } from "react-spinners";
import broken from "../assets/Broken light bulb-pana.png";
import security from "../assets/Security On-bro.png";

const VerifyEmail = () => {
  const { token } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const verifyEmail = async () => {
      try {
        const res = await axios.post(
          `${import.meta.env.VITE_BACKEND_URL}/v1/users/verify-user/${token}`
        );

        setError("");
        setMessage(res.data.message);
        setTimeout(() => navigate("/login"), 2000);
      } catch (err) {
        if (err instanceof AxiosError) {
          setMessage("");
          if (!err.response) {
            setError("Network error: Please check your connection");
          } else {
            setError(err.response?.data?.message || "Verification failed");
          }
        }
      } finally {
        setLoading(false);
      }
    };

    verifyEmail();
  }, [token, navigate]);
  useEffect(() => {
    console.log(error);
    console.log(message);
  }, [error, message]);

  return (
    <div className="flex h-screen w-screen bg-[#fefce8] items-center">
      <div className="w-screen h-[10%] items-center justify-center flex flex-col">
        {!loading && error && <img src={broken} height="200" width="200" />}
        {!loading && message === "Email Verification Complete" && (
          <img src={security} width={200} height={200} />
        )}
        <div className="my-10">
          {loading ? (
            <BarLoader color="black" loading={loading} width={170} />
          ) : error ? (
            <div className="items-center flex content-center flex-col text-center">
              <h2 className="text-red-600 font-semibold">{error}</h2>
              <h2 className="text-black">
                Note: A token is only valid for 20 minutes
              </h2>
            </div>
          ) : (
            <h2 className="text-green-600 font-semibold">{message}</h2>
          )}
        </div>
        <h1 className="text-black font-bold text-2xl text-center">
          {loading
            ? "Email Verification in Progress"
            : error
            ? "Verification Failed"
            : "Email Verified Successfully!"}
        </h1>
        {!error && !loading && (
          <>
            <h1 className="text-black font-medium text-center">
              Redirecting you to login...
            </h1>
          </>
        )}
      </div>
    </div>
  );
};

export default VerifyEmail;
