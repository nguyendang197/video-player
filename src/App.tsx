import { BrowserRouter, Route, Routes } from "react-router";
import "./App.scss";
import Navbar from "./components/navbar/Navbar";
import Player from "./pages/player/Player";

function App() {
  return (
    <>
      <Navbar></Navbar>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Player />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
