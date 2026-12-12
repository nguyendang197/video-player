import { BrowserRouter, Route, Routes } from "react-router";
import { ThemeContext } from "./common/contexts/theme-context";
import "./App.scss";
import Navbar from "./common/components/navbar/navbar";
import Player from "./features/player/components/player";

function App() {
  return (
    <>
      <ThemeContext.Provider value="">
        <Navbar></Navbar>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Player />} />
          </Routes>
        </BrowserRouter>
      </ThemeContext.Provider>
    </>
  );
}

export default App;
