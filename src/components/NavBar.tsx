import logo from "../assets/images.png";
import { FaBell } from "react-icons/fa";
import { NavLink } from "react-router-dom";

import { useNavigate } from "react-router-dom";
import Hamburger from "hamburger-react";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ChartArea,
  House,
  Info,
  Moon,
  Sun,
  Swords,
  VenetianMask,
} from "lucide-react";
import useProfileQuery from "@/hooks/queries/useProfileQuery";
import useTheme from "@/hooks/useTheme";

const NavBar = () => {
  const navigate = useNavigate();
  const { theme, setTheme, saveTheme } = useTheme()!;
  const [isOpen, setOpen] = useState(false);
  const { data, isLoading } = useProfileQuery();
  const Links = [
    { name: "Home", path: "/dashboard" },
    { name: "Battle", path: "/battle" },
    { name: "About", path: "/about" },
    { name: "Statistics", path: "/stats" },
  ];
  const Links2 = [
    { name: "Home", path: "/dashboard", icon: <House size={20} /> },
    { name: "Battle", path: "/battle", icon: <Swords size={20} /> },
    { name: "About", path: "/about", icon: <Info size={20} /> },
    { name: "Profile", path: "/profile", icon: <VenetianMask size={20} /> },
    { name: "Statistics", path: "/stats", icon: <ChartArea size={20} /> },
  ];
  const handleTheme = () => {
    const html = document.querySelector("html");
    if (html) {
      const theme = html.className === "dark" ? "light" : "dark";
      html.className = theme;
      setTheme(theme);
      saveTheme(theme);
    }
  };
  return (
    <div className="fixed left-1/2 transform -translate-x-1/2 z-[999] w-full top-0 ">
      <div className="">
        <nav className="w-100% flex justify-between px-[2rem] mx-auto items-center  border border-[var(--border-dark)] bg-[var(--nav-bg)] font-medium backdrop-blur-[10px]">
          <div className="">
            <img
              src={logo}
              alt="Logo"
              width={120}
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
                    `${
                      isActive
                        ? "text-[var(--nav-active)] font-semibold"
                        : "text-[var(--nav-text)]"
                    }  text-xl`
                  }
                >
                  {item.name}
                </NavLink>
              </div>
            ))}
          </div>
          <div className="hidden md:flex items-center max-w-max h-full gap-10 px-6 ">
            <div
              onClick={() => {
                handleTheme();
              }}
              className="my-auto"
            >
              {theme === "light" ? (
                <Moon color="var(--foreground)" size={23} />
              ) : (
                <Sun color="var(--foreground)" size={25} />
              )}
            </div>
            <FaBell size={20} color="white" className="hover:cursor-pointer" />
            <div
              onClick={() => navigate("/profile")}
              className="hover:cursor-pointer"
            >
              {" "}
              {/* <FaRegUserCircle size={25} /> */}
              <div className="bg-[var(--nest-card)] rounded-full h-[35px] w-[35px]">
                <img
                  src={isLoading ? "" : data.avatar}
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
            </div>
          </div>
          <div className="flex md:hidden gap-7">
            <div
              onClick={() => {
                handleTheme();
              }}
              className="my-auto"
            >
              {theme === "light" ? (
                <Moon color="var(--foreground)" size={23} />
              ) : (
                <Sun color="var(--foreground)" size={25} />
              )}
            </div>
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
              <div className="flex md:hidden flex-col p-[16px]  gap-2 rounded-xl border-r border-l border-b border-[#26282c] bg-[var(--mobile-nav-background)] backdrop-blur-[10px] w-[calc(100%-5px)]">
                {Links2.map((item, idx) => (
                  <NavLink
                    to={item.path}
                    key={idx}
                    className={({ isActive }) =>
                      `${
                        isActive ? "text-yellow-400" : "text-[var(--mobile-nav-text)]"
                      }  text-xl`
                    }
                    onClick={() => setOpen(false)}
                  >
                    <span className="flex items-center gap-2">
                      <div>{item.icon}</div>
                      <div>{item.name}</div>
                    </span>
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
