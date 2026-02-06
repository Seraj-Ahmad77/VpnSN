import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Love from "./pages/Love";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/love" element={<Love />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;