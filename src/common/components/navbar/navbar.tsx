import { useContext } from "react";
import { ThemeContext } from "../../contexts/theme-context";
import { THEME_REDUCER_ACTIONS } from "../../constants/reducer-consts";

const Navbar = () => {
  const { state, dispatch } = useContext(ThemeContext);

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
          <button
            onClick={() => {
              dispatch({ type: THEME_REDUCER_ACTIONS.CHANGE_THEME });
            }}
          >
            Theme
          </button>
        </div>
      </div>
    </>
  );
};

export default Navbar;
