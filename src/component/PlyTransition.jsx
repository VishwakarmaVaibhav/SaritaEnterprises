import React, { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

const generateWoodDataUrl = () => {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 768;
  const ctx = canvas.getContext("2d");

  // Warm natural teak/birch base
  const grad = ctx.createLinearGradient(0, 0, 1024, 768);
  grad.addColorStop(0, "#cfa270");
  grad.addColorStop(0.5, "#c3925e");
  grad.addColorStop(1, "#b4824f");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 768);

  // Organic flowing wood grain fibers (no uniform stripes)
  for (let i = 0; i < 380; i++) {
    ctx.strokeStyle = i % 3 === 0 ? "#7c4e26" : "#e3be92";
    ctx.globalAlpha = 0.05 + Math.random() * 0.1;
    ctx.lineWidth = 0.8 + Math.random() * 2.2;
    ctx.beginPath();
    const y = Math.random() * 768;
    const amp = (Math.random() - 0.5) * 35;
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(320, y + amp, 680, y - amp, 1024, y + (Math.random() - 0.5) * 18);
    ctx.stroke();
  }

  return canvas.toDataURL("image/jpeg", 0.88);
};

const PlyTransition = () => {
  const location = useLocation();
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [woodBg, setWoodBg] = useState("");
  const prevPathRef = useRef(location.pathname);

  useEffect(() => {
    setWoodBg(generateWoodDataUrl());
  }, []);

  useEffect(() => {
    if (location.pathname !== prevPathRef.current) {
      prevPathRef.current = location.pathname;
      setIsTransitioning(true);
      const timer = setTimeout(() => setIsTransitioning(false), 780);
      return () => clearTimeout(timer);
    }
  }, [location.pathname]);

  return (
    <AnimatePresence>
      {isTransitioning && (
        <motion.div
          key={location.pathname}
          initial={{ x: "-105%", rotateY: 8 }}
          animate={{ x: "0%", rotateY: 0 }}
          exit={{ x: "105%", rotateY: -8 }}
          transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[90] pointer-events-none flex items-center justify-center shadow-2xl"
          style={{
            backgroundImage: woodBg ? `url(${woodBg})` : undefined,
            backgroundColor: "#c3925e",
            backgroundSize: "cover",
            backgroundPosition: "center",
            borderLeft: "16px solid #7d522b",
            borderRight: "16px solid #7d522b",
            boxShadow: "inset 0 0 90px rgba(42, 24, 8, 0.35)",
          }}
        >
          <div className="px-8 py-4 bg-white/85 backdrop-blur-sm border border-[#7d522b]/40 shadow-lg text-center">
            <p
              className="text-xl sm:text-2xl font-semibold tracking-[0.22em] text-[#141210]"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              SARITA ENTERPRISES
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default PlyTransition;
