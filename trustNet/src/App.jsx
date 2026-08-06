import "./App.css";


import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";

import Contact from "./pages/Contact";
import Home from "./pages/Home";
import Report from "./pages/Report";
import SafetyTips from "./pages/SafetyTips";
import Scanner from "./pages/Scanner";
function App() {
  return (
    <BrowserRouter>
    <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/report" element={<Report />} />
      <Route path="/safetytips" element={<SafetyTips />} />
      <Route path="/scanner" element={<Scanner />} />

      </Routes>

    </BrowserRouter>
  );
}

export default App;



/*import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Home from "./pages/Home";
import Scanner from "./pages/Scanner";
import Report from "./pages/Report";
import SafetyTips from "./pages/SafetyTips";
import Contact from "./pages/Contact";

function App() {
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/scanner" element={<Scanner />} />
        <Route path="/report" element={<Report />} />
        <Route path="/safety-tips" element={<SafetyTips />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;*/