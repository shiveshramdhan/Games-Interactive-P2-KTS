import { BrowserRouter, Route, Routes } from "react-router";
import Home from "./pages/HomePage";
import "./App.css";
import Lobby from "./pages/Lobby";
import NoPage from "./pages/NoPage";
import Kaartenoverzicht from "./pages/Kaartenoverzicht";
import GamePage from "./pages/GamePage";
import Speluitleg from "./pages/Speluitleg";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route index element={<Home />} />
          <Route path="/game" element={<GamePage />} />
          <Route path="/lobby" element={<Lobby />} />
          <Route path="/cards" element={<Kaartenoverzicht />} />
          <Route path="/uitleg" element={<Speluitleg />} />
          <Route path="*" element={<NoPage />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
