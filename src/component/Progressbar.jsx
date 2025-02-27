import React, { useState, useEffect } from "react";

const ScrollProgressBar = () => {
  const [scrollPercentage, setScrollPercentage] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.pageYOffset; // How much is scrolled
      const windowHeight = document.documentElement.scrollHeight - window.innerHeight; // Total scrollable height
      const scroll = (scrollTop / windowHeight) * 100; // Percentage scrolled
      setScrollPercentage(scroll);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="relative">
      {/* Scroll Progress Line */}
      <div
        style={{ width: `${scrollPercentage}%` }}
        className="fixed top-0 left-0 h-1 bg-blue-500 transition-all duration-100 z-50"
      ></div>
      {/* Dummy Content */}
     
    </div>
  );
};

export default ScrollProgressBar;
