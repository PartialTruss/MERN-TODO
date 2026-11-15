import { useEffect, useState } from "react";
import { applyTheme, getStoredTheme, isDarkMode, toggleTheme, type Theme } from "../utils/theme";

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() =>
    isDarkMode() ? "dark" : "light"
  );

  useEffect(() => {
    const stored = getStoredTheme();
    if (stored) {
      applyTheme(stored);
      setTheme(stored);
    }
  }, []);

  const toggle = () => {
    const next = toggleTheme();
    setTheme(next);
  };

  return { theme, toggle, isDark: theme === "dark" };
}
