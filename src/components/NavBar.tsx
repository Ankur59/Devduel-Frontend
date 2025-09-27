import logo from "../assets/images.png";
import { FaBell } from "react-icons/fa";
import { NavLink } from "react-router-dom";
import { FaRegUserCircle } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import Hamburger from "hamburger-react";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const NavBar = () => {
  const navigate = useNavigate();
  const [isOpen, setOpen] = useState(false);
  const Links = [
    { name: "Home", path: "/dashboard" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Contact", path: "/contact" },
  ];
  const Links2 = [
    { name: "Home", path: "/dashboard" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Contact", path: "/contact" },
    { name: "Profile", path: "/profile" },
    { name: "Notification", path: "/notifications" },
  ];

  return (
    <div className="fixed left-1/2 transform -translate-x-1/2 z-[999] w-full top-0">
      <div className="pt-5">
        <nav className="w-[calc(100%-20px)] max-w-[1392px] flex p-4 justify-between mx-auto items-center self-stretch rounded-xl border border-[#26282c] bg-[#161718] backdrop-blur-[10px]">
          <div className="">
            <img
              src={logo}
              alt="Logo"
              height={70}
              width={50}
              onClick={() => navigate("/Dashboard")}
              className="hover:cursor-pointer"
            />
          </div>
          <div className="hidden md:flex md:gap-10 ">
            {Links.map((item, idx) => (
              <div key={idx}>
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    `${isActive ? "text-yellow-400" : "text-white"}`
                  }
                >
                  {item.name}
                </NavLink>
              </div>
            ))}
          </div>
          <div className="hidden md:flex items-center max-w-max h-full gap-10 px-6 ">
            <FaBell size={20} color="white" className="hover:cursor-pointer" />
            <div
              onClick={() => navigate("/profile")}
              className="hover:cursor-pointer"
            >
              {" "}
              <FaRegUserCircle size={25} />
            </div>
          </div>
          <div className="flex md:hidden">
            <Hamburger toggled={isOpen} toggle={setOpen} size={23} />
          </div>
        </nav>
        <AnimatePresence>
          {isOpen ? (
            <motion.div
              className="flex justify-center md:hidden"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              style={{ overflow: "hidden" }}
            >
              <div className="flex md:hidden flex-col p-[16px] gap-2 rounded-xl border-[#26282c] bg-[#161718] backdrop-blur-[10px] w-[calc(100%-20px)]">
                {Links2.map((item, idx) => (
                  <NavLink to={item.path} key={idx}>
                    {item.name}
                  </NavLink>
                ))}
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default NavBar;
