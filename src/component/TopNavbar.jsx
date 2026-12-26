import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";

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

  const navLinks = [
    { label: "About", id: "about" },
    { label: "Projects", id: "projects" },
    { label: "Calculator", id: "calculator" },
    { label: "Hardware", id: "hardware" },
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
          onClick={() => setMobileOpen((o) => !o)}
          aria-label="Toggle menu"
          className="md:hidden p-1.5"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-white text-[#141210] border-t border-gray-200 px-6 py-4 flex flex-col space-y-3 shadow-lg">
          {navLinks.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => handleNavClick(e, item.id)}
              className="text-xs uppercase tracking-[0.16em] font-medium hover:text-[#9A6B3A]"
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};

export default TopNavbar;
