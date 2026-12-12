import { createContext, useContext } from "react";
import { THEMES } from "../constants/ThemeConsts";

const theme: string = localStorage.getItem("theme") || THEMES.LIGHT;
const ThemeContext = createContext<string>(theme);

const useThemeContext = () => {
  return useContext(ThemeContext);
}

export { ThemeContext, useThemeContext };
