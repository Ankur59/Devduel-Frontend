import LoadingScreen from "@/components/Loading";
import useAxiosPrivate from "@/hooks/useAxiosPrivate";
import { AxiosError } from "axios";
import React, { useState } from "react";
import { toast } from "react-toastify";

const ResendVerificationEmail = () => {
  const axiosPrivate = useAxiosPrivate();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      setLoading(true);
      const response = await axiosPrivate.post("/users/resend-email", {
        email,
      });
      if (response.status === 200) {
        toast.success(response.data.message || "Check your mail");
      }
    } catch (error) {
      if (error instanceof AxiosError) {
        toast.error(
          error.response?.data.message || "Error while sending Email"
        );
      }
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="w-screen h-screen items-center bg-black text-white justify-center flex">
      <LoadingScreen loading={loading} />
      <form onSubmit={handleSubmit}>
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <label htmlFor="Email">Email</label>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              id="Email"
              className="px-2 py-1 w-70 md:w-80 bg-[#151515] rounded border focus:outline-none"
              type="email"
              required
              placeholder="Enter your email"
            />
          </div>
          <button
            disabled={loading}
            type="submit"
            className="w-full py-1 bg-white text-black font-medium rounded cursor-pointer"
          >
            Get Email
          </button>
        </div>
      </form>
    </div>
  );
};

export default ResendVerificationEmail;
