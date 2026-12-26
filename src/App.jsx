import React, { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "./pages/Navbar.jsx";
import ProjectDetail from "./pages/ProjectDetail.jsx";
import { WoodTransitionProvider } from "./component/WoodWindowTransition.jsx";

gsap.registerPlugin(ScrollTrigger);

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

const SmoothScrollManager = () => {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return null;
};

const App = () => {
  return (
    <BrowserRouter>
      <WoodTransitionProvider>
        <AnalyticsTracker />
        <SmoothScrollManager />
        <div className="bg-white relative">
          <Routes>
            <Route path="/" element={<Navbar />} />
            <Route path="/project/:slug" element={<ProjectDetail />} />
            <Route path="/Goyal" element={<ProjectDetail forcedSlug="goyal-residency" />} />
            <Route path="/Sundar" element={<ProjectDetail forcedSlug="sundar-bhanwar" />} />
            <Route path="/GreenValley" element={<ProjectDetail forcedSlug="sudarshan-sky-garden" />} />
          </Routes>
        </div>
      </WoodTransitionProvider>
    </BrowserRouter>
  );
};

export default App;
