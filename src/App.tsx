import { BrowserRouter, Route, Routes } from "react-router";
import "./App.scss";
import Navbar from "./components/navbar/Navbar";
import VideoPlayer from "./pages/video-player/VideoPlayer";

function App() {
  return (
    <>
      <Navbar></Navbar>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<VideoPlayer />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
