import { THEME_REDUCER_ACTIONS } from "../constants/reducer-consts";

interface ThemeReducerAction {
  type: string;
  payload: string;
}

const ThemeReducer = (state: string, action: ThemeReducerAction) => {
  switch (action.type) {
    default:
      return state;
    case THEME_REDUCER_ACTIONS.CHANGE_THEME:
      const theme = action.payload;
      localStorage.setItem("theme", theme);
      return theme;
  }
};

export { ThemeReducer };
