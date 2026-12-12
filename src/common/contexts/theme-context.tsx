import { createContext, useState } from "react";
import { THEMES } from "../constants/theme-consts";

const ThemeContext = createContext<any>({});

const ThemeContextProvider = ({ children }: any) => {
  const [theme, setTheme] = useState<string>(localStorage.getItem("theme") || THEMES.LIGHT);

  const changeTheme = () => {
    if (theme === THEMES.LIGHT) {
      setTheme(THEMES.DARK);
    }

    if (theme === THEMES.DARK) {
      setTheme(THEMES.LIGHT);
    }

    localStorage.setItem("theme", theme);
  }

  return (
    <ThemeContext.Provider value={{theme, changeTheme}}>
      {children}
    </ThemeContext.Provider>
  )
}

export { ThemeContext, ThemeContextProvider };
