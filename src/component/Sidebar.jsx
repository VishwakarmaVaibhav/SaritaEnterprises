import React, { useState, useEffect } from 'react';
import { FaFacebookF, FaTwitter, FaInstagram } from 'react-icons/fa';
import { FiMenu, FiX } from 'react-icons/fi';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigation = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-gray-900 bg-opacity-90 blur shadow-lg' : 'bg-black'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex justify-between items-center py-4">
        {/* Logo */}
       
        
        {/* Desktop Navigation */}
        <ul className="hidden md:flex space-x-8 text-black text-lg">
          {['about', 'services', 'project', 'contact'].map((section) => (
            <li key={section}>
              <button
                onClick={() => handleNavigation(section)}
                className="hover:text-gray-400 transition"
              >
                {section.charAt(0).toUpperCase() + section.slice(1).replace('contact', 'Get Quote')}
              </button>
            </li>
          ))}
        </ul>
        
        {/* Social Media Links */}
        <div className="hidden md:flex gap-4">
          <a href="https://facebook.com" className="text-white text-xl hover:text-gray-400">
            <FaFacebookF />
          </a>
          <a href="https://twitter.com" className="text-white text-xl hover:text-gray-400">
            <FaTwitter />
          </a>
          <a href="https://instagram.com" className="text-white text-xl hover:text-gray-400">
            <FaInstagram />
          </a>
        </div>
        
        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white text-3xl"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-gray-900 bg-opacity-95 text-white fixed inset-0 flex flex-col items-center justify-center space-y-8 text-3xl">
          {['about', 'services', 'project', 'contact'].map((section) => (
            <button
              key={section}
              onClick={() => handleNavigation(section)}
              className="hover:text-gray-400"
            >
              {section.charAt(0).toUpperCase() + section.slice(1).replace('contact', 'Get Quote')}
            </button>
          ))}
          <div className="flex gap-6 mt-4">
            <a href="https://facebook.com" className="text-white text-3xl hover:text-gray-400">
              <FaFacebookF />
            </a>
            <a href="https://twitter.com" className="text-white text-3xl hover:text-gray-400">
              <FaTwitter />
            </a>
            <a href="https://instagram.com" className="text-white text-3xl hover:text-gray-400">
              <FaInstagram />
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;