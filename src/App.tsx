import { BrowserRouter, Route, Routes } from "react-router";
import "./App.scss";
import Navbar from "./components/navbar/Navbar";
import Player from "./pages/player/Player";
import { ThemeContext } from "./common/contexts/ThemeContext";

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
