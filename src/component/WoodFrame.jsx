import React from "react";

const CornerRosette = ({ className = "" }) => (
  <svg
    viewBox="0 0 24 24"
    className={`pointer-events-none absolute w-4 h-4 text-[#D8B27A] opacity-90 z-10 ${className}`}
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M2 2h10c-4.5 0-8 3.5-8 8V2H2zm4 4c2.2 0 4 1.8 4 4-2.2 0-4-1.8-4-4z" />
  </svg>
);

const WoodFrame = ({ children, className = "" }) => {
  return (
    <div
      className={`relative p-[12px] rounded-[3px] overflow-hidden ${className}`}
      style={{
        background:
          "linear-gradient(145deg, #7A4B25 0%, #4A2910 38%, #6B3F1D 68%, #381D09 100%)",
        boxShadow:
          "inset 0 1px 0 rgba(255,224,182,0.32), inset 0 -2px 5px rgba(0,0,0,0.55), 0 14px 30px rgba(32,18,6,0.28)",
      }}
    >
      {/* Carved Traditional Corner Rosettes (contained neatly inside frame) */}
      <CornerRosette className="top-1 left-1" />
      <CornerRosette className="top-1 right-1 rotate-90" />
      <CornerRosette className="bottom-1 right-1 rotate-180" />
      <CornerRosette className="bottom-1 left-1 -rotate-90" />

      {/* Inner Carved Molding + Warm Brass Bead */}
      <div className="p-[3px] bg-[#361C09] border border-[#C59B5F]/75">
        {/* Museum Matting */}
        <div className="p-2 bg-[#F8F4EC] shadow-[inset_0_2px_6px_rgba(0,0,0,0.2)]">
          {children}
        </div>
      </div>
    </div>
  );
};

export default WoodFrame;
