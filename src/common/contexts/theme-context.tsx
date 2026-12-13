import { createContext, useReducer } from "react";
import { THEMES } from "../constants/theme-consts";
import { THEME_REDUCER_ACTIONS } from "../constants/reducer-consts";

const ThemeContext = createContext<any>({});

const themeReducer = (state: any, action: any) => {
  switch (action.type) {
    default:
      return state;
    case THEME_REDUCER_ACTIONS.CHANGE_THEME: {
      if (state === THEMES.LIGHT) {
        localStorage.setItem("theme", THEMES.DARK);
        return THEMES.DARK;
      }

      if (state === THEMES.DARK) {
        localStorage.setItem("theme", THEMES.LIGHT);
        return THEMES.LIGHT;
      }
    }
  }
};

const ThemeContextProvider = ({ children }: any) => {
  const [state, dispatch] = useReducer(
    themeReducer,
    localStorage.getItem("theme") || THEMES.LIGHT,
  );

  return (
    <ThemeContext.Provider value={{ state, dispatch }}>
      {children}
    </ThemeContext.Provider>
  );
};

export { ThemeContext, ThemeContextProvider };
