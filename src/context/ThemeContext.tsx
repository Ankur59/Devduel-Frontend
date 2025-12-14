import React, {
  createContext,
  useEffect,
  useState,
  type SetStateAction,
} from "react";

type themeContentType = {
  loading: boolean;
  theme: string;
  setTheme: React.Dispatch<SetStateAction<string>>;
  saveTheme: (theme: string) => void;
};
const ThemeContext = createContext<themeContentType | null>(null);

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState("light");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    const storedTheme = localStorage.getItem("theme");
    if (storedTheme) {
      const html = document.querySelector("html");
      if (html) {
        html.className = storedTheme;
      }
      console.log("this is fetched from storage", storedTheme);
      setTheme(storedTheme);
    }
    setLoading(false);
  }, []);

  // useEffect(() => {
  //   console.log("saving theme....", theme);
  //   saveTheme(theme);
  // }, [theme]);

  const saveTheme = (theme: string) => {
    localStorage.setItem("theme", theme);
  };
  return (
    <ThemeContext.Provider value={{ setTheme, loading, theme, saveTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export default ThemeContext;
