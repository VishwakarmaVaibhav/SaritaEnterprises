import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

const TopNavbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/";

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 25);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "About", href: isHome ? "#about" : "/#about" },
    { label: "Projects", href: isHome ? "#projects" : "/#projects" },
    { label: "Calculator", href: isHome ? "#calculator" : "/#calculator" },
    { label: "Hardware", href: isHome ? "#hardware" : "/#hardware" },
    { label: "Contact", href: isHome ? "#contact" : "/#contact" },
  ];

  return (
    <nav
      className={`fixed w-full top-0 left-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md border-b border-gray-200"
          : "bg-white/85 backdrop-blur-sm border-b border-gray-100"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between h-12">
        <Link
          to="/"
          className="text-base md:text-lg font-semibold tracking-[0.14em] text-[#141210]"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          SARITA ENTERPRISES
        </Link>

        <div
          className="relative"
          onMouseEnter={() => setMenuOpen(true)}
          onMouseLeave={() => setMenuOpen(false)}
        >
          <span
            onClick={() => setMenuOpen((o) => !o)}
            className="cursor-pointer text-xs uppercase tracking-[0.2em] font-semibold text-[#141210] hover:text-[#9A6B3A] transition select-none"
          >
            Menu
          </span>

          <AnimatePresence>
            {menuOpen && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 6 }}
                transition={{ duration: 0.18 }}
                className="absolute right-0 mt-2 w-44 bg-[#141210] text-white border border-[#2E2720] py-2.5 px-4 flex flex-col space-y-2 shadow-xl"
              >
                {navLinks.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="text-xs uppercase tracking-[0.16em] text-gray-300 hover:text-[#C89B6E] transition"
                  >
                    {item.label}
                  </a>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </nav>
  );
};

export default TopNavbar;
