import React, { createContext, useEffect, useState } from "react";

type themeContentType = {
  theme: string;
  toggleTheme: () => void;
};
const ThemeContext = createContext<themeContentType | null>(null);

const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState("light");
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    setLoading(true);
    const storedTheme = localStorage.getItem("theme");
    if (storedTheme) {
      console.log(theme);
    }
    setLoading(false);
  }, []);

  const toggleTheme = () => {
    if (!loading) {
      setTheme((prev) => (prev === "light" ? "dark" : "light"));
    }
  };
  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export default ThemeContext;
