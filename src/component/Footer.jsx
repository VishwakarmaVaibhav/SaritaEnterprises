import React from "react";

const Footer = () => {
  return (
    <footer className="relative overflow-hidden text-[#FBF7F0] border-t-4 border-[#3E2411]">
      {/* Architectural Wooden Wall Panel Studs / Fluted Slats */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          backgroundColor: "#2C190B",
          backgroundImage:
            "repeating-linear-gradient(90deg, #3D2412 0px, #4C2E18 14px, #3A2210 26px, #211207 28px, #211207 34px)",
        }}
      />
      {/* Subtle top-down architectural shadow */}
      <div
        className="absolute inset-0 pointer-events-none bg-gradient-to-b from-black/35 via-transparent to-black/45"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 py-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div className="bg-[#1B1008]/80 backdrop-blur-sm px-5 py-3.5 border border-[#7A4E2A]/50">
          <h3
            className="text-xl font-semibold tracking-[0.14em] text-[#FBF7F0]"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            SARITA ENTERPRISES
          </h3>
          <p className="text-xs text-[#D6BFA8] mt-1">
            Carpentry • Turnkey Interiors • Electric &amp; Hardware Store — Mira Road, Thane
          </p>
        </div>

        <div className="flex flex-wrap gap-8 text-xs uppercase tracking-[0.16em] bg-[#1B1008]/75 px-5 py-3 border border-[#7A4E2A]/40">
          <a href="#about" className="text-[#F6ECE0] hover:text-[#E0A96D] transition">
            About
          </a>
          <a href="#projects" className="text-[#F6ECE0] hover:text-[#E0A96D] transition">
            Projects
          </a>
          <a href="#hardware" className="text-[#F6ECE0] hover:text-[#E0A96D] transition">
            Hardware
          </a>
          <a href="#contact" className="text-[#F6ECE0] hover:text-[#E0A96D] transition">
            Contact
          </a>
        </div>

        <p className="text-xs text-[#D6BFA8] bg-[#1B1008]/75 px-4 py-2 border border-[#7A4E2A]/40">
          © {new Date().getFullYear()} Sarita Enterprises
        </p>
      </div>
    </footer>
  );
};

export default Footer;
