import React from "react";

const Footer = () => {
  return (
    <footer className="bg-[#141210] text-[#D4C9BC] border-t border-[#2A241E]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div>
          <h3
            className="text-xl font-semibold tracking-[0.14em] text-[#F6F2EB]"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            SARITA ENTERPRISES
          </h3>
          <p className="text-xs text-[#8C7E70] mt-1">
            Carpentry • Turnkey Interiors • Electric &amp; Hardware Store — Mira Road, Thane
          </p>
        </div>

        <div className="flex flex-wrap gap-8 text-xs uppercase tracking-[0.16em]">
          <a href="#about" className="hover:text-[#C89B6E] transition">
            About
          </a>
          <a href="#projects" className="hover:text-[#C89B6E] transition">
            Projects
          </a>
          <a href="#hardware" className="hover:text-[#C89B6E] transition">
            Hardware
          </a>
          <a href="#contact" className="hover:text-[#C89B6E] transition">
            Contact
          </a>
        </div>

        <p className="text-xs text-[#8C7E70]">
          © {new Date().getFullYear()} Sarita Enterprises. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
