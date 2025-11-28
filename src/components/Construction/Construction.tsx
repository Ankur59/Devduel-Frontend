import { NavLink } from "react-router-dom";

const UnderConstruction = () => {
  return (
    <div className="min-h-screen w-screen flex flex-col items-center justify-center bg-[#1A1A1A] p-5 text-center font-sans">
      {/* Illustration / Icon */}
      <div className="mb-10 w-full max-w-[400px]">
        {/* I added a clean SVG icon here that fits the dark theme */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="mx-auto h-40 w-40 text-yellow-500 opacity-90"
        >
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
          <path d="M22 4L12 14.01l-3-3" />
          <path d="M12 2v4" />
          <path d="M12 18v4" />
          <path d="M4.93 4.93l2.83 2.83" />
          <path d="M16.24 16.24l2.83 2.83" />
          <path d="M2 12h4" />
          <path d="M18 12h4" />
          <path d="M4.93 19.07l2.83-2.83" />
          <path d="M16.24 7.76l2.83-2.83" />
        </svg>
      </div>

      {/* Text Content */}
      <h1 className="mb-4 text-4xl font-bold text-white md:text-5xl">
        Under Construction
      </h1>
      <p className="mb-8 max-w-md text-lg leading-relaxed text-gray-400">
        We're working hard to bring you something amazing. <br />
        Please check back soon!
      </p>

      {/* Optional "Back Home" Button */}
      <NavLink
        to={"/Dashboard"}
        className="rounded-md bg-blue-600 px-6 py-3 text-base font-medium text-white transition duration-300 hover:bg-blue-700 hover:shadow-lg"
      >
        Go Back Home
      </NavLink>
    </div>
  );
};

export default UnderConstruction;
