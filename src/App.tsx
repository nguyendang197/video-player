import { BrowserRouter, Route, Routes } from "react-router";
import { ThemeContextProvider } from "./common/contexts/theme-context";
import "./App.scss";
import Navbar from "./common/components/navbar/navbar";
import Player from "./features/player/components/player";

function App() {
  return (
    <>
      <ThemeContextProvider>
        <Navbar></Navbar>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Player />} />
          </Routes>
        </BrowserRouter>
      </ThemeContextProvider>
    </>
  );
}

export default App;
