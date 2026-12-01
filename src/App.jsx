import { BrowserRouter, Route, Routes } from "react-router";
import Home from "./pages/HomePage";
import "./App.css";
import Lobby from "./pages/Lobby";
import NoPage from "./pages/NoPage";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route index element={<Home />} />
          <Route path="/lobby" element={<Lobby />} />
          <Route path="*" element={<NoPage />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
