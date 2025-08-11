import React, { useState } from "react";

const LoginCard = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault(); // prevent page reload
    console.log("Name:", name);
    console.log("Password:", password);
    // Here you can call your login API
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="py-5 px-2 bg-black gap-3 items-center justify-center flex flex-col rounded-2xl"
    >
      <div className="flex flex-col items-center justify-center text-center gap-2">
        <h1 className="text-xl font-bold">Create a Account</h1>
        <p className="text-muted-foreground text-sm text-balance text-[#949494]">
          Create a account to enter CodeArena
        </p>
      </div>

      <div className="mb-3 flex flex-col gap-3">
        <div className=" flex gap-6">
          <div>
            <label className="block font-medium text-sm mb-1">
              First Name:
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="px-2 py-1 md:w-40 w-35 bg-[#151515] rounded border border-[#2F2F2F] focus:outline-none"
              required
              placeholder="First Name"
            />
          </div>
          <div>
            <label className="block font-medium text-sm mb-1">Last Name:</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="px-2 py-1 md:w-40 w-35 bg-[#151515] rounded border border-[#2F2F2F] focus:outline-none"
              required
              placeholder="Last Name"
            />
          </div>
        </div>

        <div className="font-medium md:w-80 text-sm mb-1 w-70">
          <label>Email:</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="px-2 py-1 w-76 md:w-86 bg-[#151515] rounded border border-[#2F2F2F] focus:outline-none"
            placeholder="a@gmail.com"
            required
          />
        </div>
        <div className="font-medium md:w-80 text-sm mb-1 w-70">
          <label>Password:</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="px-2 py-1 w-76 md:w-86 bg-[#151515] rounded border border-[#2F2F2F] focus:outline-none"
            placeholder="********"
            required
          />
        </div>

        <button
          type="submit"
          className="w-full py-1 bg-white text-black font-medium rounded cursor-pointer"
        >
          Submit
        </button>
        <div className="w-full  items-center justify-center flex text-sm gap-1">
          Already have a account? <p className="cursor-pointer">Login</p>
        </div>
      </div>
    </form>
  );
};

export default LoginCard;
