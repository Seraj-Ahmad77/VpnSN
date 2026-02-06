import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Secret from "./pages/Secret";
import Love from "./pages/Love";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/secret" element={<Secret />} />
        <Route path="/love" element={<Love />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;