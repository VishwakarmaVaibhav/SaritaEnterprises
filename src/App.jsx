import React, { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./pages/Navbar.jsx";
import ProjectDetail from "./pages/ProjectDetail.jsx";
import PlyTransition from "./component/PlyTransition.jsx";

const AnalyticsTracker = () => {
  const location = useLocation();
  useEffect(() => {
    if (typeof window.gtag === "function") {
      window.gtag("event", "page_view", {
        page_path: location.pathname + location.search,
      });
    }
  }, [location]);
  return null;
};

const App = () => {
  return (
    <BrowserRouter>
      <AnalyticsTracker />
      <PlyTransition />
      <div className="bg-white relative">
        <Routes>
          <Route path="/" element={<Navbar />} />
          <Route path="/project/:slug" element={<ProjectDetail />} />
          <Route path="/Goyal" element={<ProjectDetail forcedSlug="goyal-residency" />} />
          <Route path="/Sundar" element={<ProjectDetail forcedSlug="sundar-bhanwar" />} />
          <Route path="/GreenValley" element={<ProjectDetail forcedSlug="sudarshan-sky-garden" />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
};

export default App;
