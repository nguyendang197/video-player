import { useReducer } from "react";
import { ThemeReducer } from "../../common/reducers/ThemeReducer";
import { THEME_REDUCER_ACTIONS } from "../../common/constants/ReducerConsts";
import { THEMES } from "../../common/constants/ThemeConsts";

const Navbar = () => {
  const [state, dispatch] = useReducer(
    ThemeReducer,
    localStorage.getItem("theme") || THEMES.LIGHT,
  );

  const changeTheme = () => {
    if (state === "light") {
      dispatch({ type: THEME_REDUCER_ACTIONS.CHANGE_THEME, payload: "dark" });
    }

    if (state === "dark") {
      dispatch({ type: THEME_REDUCER_ACTIONS.CHANGE_THEME, payload: "light" });
    }
  };

  return (
    <>
      <div className={`navbar-container --${state}`}>
        <div className="title">Video Player</div>
        <div className="actions">
          <a
            href="https://github.com/nguyendang197/video-player"
            target="_blank"
          >
            GitHub
          </a>
          <button onClick={changeTheme}>Theme</button>
        </div>
      </div>
    </>
  );
};

export default Navbar;
