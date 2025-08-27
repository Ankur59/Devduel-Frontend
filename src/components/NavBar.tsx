import React from "react";
import logo from "../assets/images.png";
import { FaBell } from "react-icons/fa";
import { Link } from "react-router-dom";
import { FaRegUserCircle } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const NavBar = () => {
  const navigate = useNavigate();
  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <div className="flex w-screen h-[10%] fixed top-0 left-0 z-50">
      {/* Space between div */}
      <div className="w-[95%] flex  h-[80%] mx-auto bg-[#282828] my-auto rounded-2xl border border-[#373737] overflow-auto justify-between">
        <div className="flex items-center h-full gap-10 px-6 ">
          <img
            src={logo}
            alt="Logo"
            height={70}
            width={50}
            onClick={() => navigate("/Dashboard")}
            className="hover:cursor-pointer"
          />

          <nav>
            <ul className="flex gap-10">
              {navLinks.map((item, idx) => (
                <li key={idx} className="relative group">
                  <Link to={item.path} className="text-white ">
                    {item.name}
                  </Link>
                  {/* underline animation */}
                  <span
                    className="
                      absolute left-0 -bottom-1 w-0 h-0.5 bg-white 
                      transition-all duration-300 group-hover:w-full
                    "
                  />
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="flex items-center max-w-max h-full gap-10 px-6 ">
          <FaBell size={20} color="white" className="hover:cursor-pointer" />

          <FaRegUserCircle size={25} />
        </div>
      </div>
    </div>
  );
};

export default NavBar;
