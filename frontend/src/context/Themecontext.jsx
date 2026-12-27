import { createContext, useContext, useEffect, useState } from "react";

const ThemeContext = createContext();

const getInitialTheme = () => {
  const saved = localStorage.getItem("theme");
  if (saved === "light" || saved === "dark") return saved;
  return "dark";
};

export const CustomThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(getInitialTheme);
  const isDarkTheme = theme === "dark";

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", isDarkTheme);
    root.classList.toggle("light", !isDarkTheme);
    root.dataset.theme = theme;
    localStorage.setItem("theme", theme);
  }, [theme, isDarkTheme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const setDarkTheme = (value) => {
    setTheme(value ? "dark" : "light");
  };

  return (
    <ThemeContext.Provider
      value={{ theme, isDarkTheme, toggleTheme, setDarkTheme }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
