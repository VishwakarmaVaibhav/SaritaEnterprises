import React from "react";
import ReactDOM from "react-dom";
import Navbar from "./pages/Navbar.jsx";
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";

import Goyal from "./pages/Goyal.jsx"; 

const App = () => {
  return (
    <BrowserRouter>
      <div className="bg-black relative">
       
        <Routes>
          <Route path="/" element={<Navbar />} />
          <Route path="/Goyal" element={<Goyal />} />
          <Route path="/Sundar" element={<div>Sundar Banwar Page</div>} />
          <Route path="/GreenValley" element={<div>Green Valley Page</div>} />
        </Routes>
      </div>
    </BrowserRouter>
  );
};

export default App;
