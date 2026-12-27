import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight, Eye } from "lucide-react";

const TopNavbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === "/";

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const navLinks = [
    { label: "About", id: "about" },
    { label: "Projects", id: "projects" },
    { label: "Budget Calculator", id: "calculator" },
    { label: "Hardware Store", id: "hardware" },
    { label: "Contact", id: "contact" },
  ];

  const handleLogoClick = (e) => {
    e.preventDefault();
    setMobileOpen(false);
    if (isHome) {
      if (window.__lenis) {
        window.__lenis.scrollTo(0, { duration: 1.2 });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    } else {
      navigate("/");
    }
  };

  const handleNavClick = (e, id) => {
    e.preventDefault();
    setMobileOpen(false);
    if (isHome) {
      const el = document.getElementById(id);
      if (el) {
        if (window.__lenis) {
          window.__lenis.scrollTo(el, { offset: -56, duration: 1.2 });
        } else {
          el.scrollIntoView({ behavior: "smooth" });
        }
      }
    } else {
      navigate(`/#${id}`);
    }
  };

  const solidNav = isScrolled || !isHome;

  return (
    <>
      <nav
        className={`fixed w-full top-0 left-0 z-50 transition-all duration-300 ${
          solidNav
            ? "bg-white/95 backdrop-blur-md border-b border-gray-200 text-[#141210]"
            : "bg-gradient-to-b from-black/55 to-transparent text-white"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between h-14">
          <a
            href="/"
            onClick={handleLogoClick}
            className="text-lg font-semibold tracking-[0.14em]"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            SARITA ENTERPRISES
          </a>

          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
                className={`text-xs uppercase tracking-[0.16em] font-medium transition ${
                  solidNav
                    ? "text-gray-700 hover:text-[#9A6B3A]"
                    : "text-white/90 hover:text-[#E0B284]"
                }`}
              >
                {item.label}
              </a>
            ))}
          </div>

          <button
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            className="md:hidden p-1.5"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </nav>

      {/* Full-Screen Luxury Mobile Navigation Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: "-100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-100%" }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[100] md:hidden bg-[#141210] text-[#F6F2EB] flex flex-col justify-between px-6 py-5"
          >
            {/* Overlay Top Bar */}
            <div className="flex items-center justify-between h-10 border-b border-[#2A241E] pb-4">
              <a
                href="/"
                onClick={handleLogoClick}
                className="text-lg font-semibold tracking-[0.14em] text-[#F6F2EB]"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                SARITA ENTERPRISES
              </a>
              <button
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="p-2 rounded-full border border-[#2E2720] text-[#E0B284] hover:bg-[#241E19] transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Editorial Staggered Links */}
            <div className="flex flex-col space-y-5 my-auto py-6">
              {navLinks.map((item, idx) => (
                <motion.a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.12 + idx * 0.06, duration: 0.35 }}
                  className="group flex items-baseline justify-between border-b border-[#241E19] pb-3"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="text-xs font-mono text-[#C89B6E]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span
                      className="text-3xl font-semibold text-[#F6F2EB] group-hover:text-[#E0B284] transition"
                      style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    >
                      {item.label}
                    </span>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-[#C89B6E]" />
                </motion.a>
              ))}
            </div>

            {/* Overlay Footer */}
            <div className="border-t border-[#2A241E] pt-4 flex items-center justify-between text-xs text-[#A89B8C]">
              <span>Mira Road, Thane</span>
              <a
                href="/SARITA-ENTERPRISES-PORTFOLIO.pdf"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center gap-1.5 text-[#E0B284] uppercase tracking-[0.16em] font-semibold"
              >
                <Eye className="w-3.5 h-3.5" />
                Preview PDF
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default TopNavbar;
