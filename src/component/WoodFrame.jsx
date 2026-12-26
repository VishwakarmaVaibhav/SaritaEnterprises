import React from "react";

const WoodFrame = ({ children, className = "" }) => {
  return (
    <div
      className={`relative p-[10px] shadow-[0_14px_30px_rgba(32,18,6,0.28)] ${className}`}
      style={{
        background:
          "linear-gradient(135deg, #6E4320 0%, #4E2C12 45%, #7A4B26 70%, #3E210C 100%)",
        boxShadow:
          "inset 0 1px 0 rgba(255,225,185,0.28), inset 0 -2px 4px rgba(0,0,0,0.45), 0 12px 28px rgba(32,18,6,0.25)",
      }}
    >
      {/* Mitered 45° corner joint lines */}
      <span className="pointer-events-none absolute top-0 left-0 w-3 h-3 border-b border-r border-black/35 rotate-45 -translate-x-1 -translate-y-1" />
      <span className="pointer-events-none absolute top-0 right-0 w-3 h-3 border-b border-l border-black/35 -rotate-45 translate-x-1 -translate-y-1" />
      <span className="pointer-events-none absolute bottom-0 left-0 w-3 h-3 border-t border-r border-black/35 -rotate-45 -translate-x-1 translate-y-1" />
      <span className="pointer-events-none absolute bottom-0 right-0 w-3 h-3 border-t border-l border-black/35 rotate-45 translate-x-1 translate-y-1" />

      {/* Inner Carved Molding + Brass Fillet */}
      <div className="p-[3px] bg-[#3B200B] border border-[#C59B5F]/70">
        {/* Museum Matting */}
        <div className="p-2 bg-[#F8F4EC] shadow-[inset_0_2px_6px_rgba(0,0,0,0.18)]">
          {children}
        </div>
      </div>
    </div>
  );
};

export default WoodFrame;
