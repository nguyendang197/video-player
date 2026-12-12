import { useContext } from "react";
import { ThemeContext } from "../../contexts/theme-context";

const Navbar = () => {
  const { theme, changeTheme } = useContext(ThemeContext);

  return (
    <>
      <div className={`navbar-container --${theme}`}>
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
