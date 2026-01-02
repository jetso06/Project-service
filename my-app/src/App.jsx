import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import U19 from "./pages/U19";
import U20 from "./pages/U20";
import U21 from "./pages/U21";
import U21B from "./pages/U21B";
import U22 from "./pages/U22";
import U23 from "./pages/U23";
import U24 from "./pages/U24";
import U25 from "./pages/U25";
import U26 from "./pages/U26";
import U27 from "./pages/U27";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/u19" element={<U19 />} />
        <Route path="/u20" element={<U20 />} />
        <Route path="/u21" element={<U21 />} />
        <Route path="/u21b" element={<U21B />} />
        <Route path="/u22" element={<U22 />} />
        <Route path="/u23" element={<U23 />} />
        <Route path="/u24" element={<U24 />} />
        <Route path="/u25" element={<U25 />} />
        <Route path="/u26" element={<U26 />} />
        <Route path="/u27" element={<U27 />} />
      </Routes>
    </Router>
  );
}
