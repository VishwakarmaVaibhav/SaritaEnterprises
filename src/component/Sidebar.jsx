import React, { useState, useEffect } from 'react';
import { FaFacebookF, FaTwitter, FaInstagram } from 'react-icons/fa';
import BlurText from './BlurText';

const Sidebar = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  useEffect(() => {
    const updateWindowWidth = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', updateWindowWidth);
    return () => {
      window.removeEventListener('resize', updateWindowWidth);
    };
  }, []);

  const handleNavigation = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
    setIsSidebarOpen(false);
  };

  return (
    <>
      {/* Desktop Sidebar */}
      {windowWidth >= 768 && (
        <div className={`w-[143px] bg-gray-800 text-white fixed h-full flex flex-col justify-between items-center transition-transform duration-500 ease-out `}>
        <button
        className={`text-white text-4xl mt-9 transition-transform duration-300 transform ${
          isSidebarOpen ? 'rotate-180' : 'rotate-0'
      }`}
         onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          aria-label="Toggle Menu"
            >   
              {isSidebarOpen ? '✖' : '☰'}
    </button>


          <div className="flex-grow flex items-center">
            <div className={`transform -rotate-90 text-lg tracking-wide`}>
              {isSidebarOpen ? 'Menu' : 'Welcome'}
            </div>
          </div>

          {/* Social Media Links */}
          <div className="mb-10 flex flex-col gap-4 items-center">
            <a href="https://facebook.com" aria-label="Facebook" className="text-white text-2xl hover:text-gray-400">
              <FaFacebookF />
            </a>
            <a href="https://twitter.com" aria-label="Twitter" className="text-white text-2xl hover:text-gray-400">
              <FaTwitter />
            </a>
            <a href="https://instagram.com" aria-label="Instagram" className="text-white text-2xl hover:text-gray-400">
              <FaInstagram />
            </a>
          </div>
        </div>
      )}

      {/* Desktop Sidebar Content */}
      {windowWidth >= 768 && isSidebarOpen && (
        <div  className={`fixed top-20 left-0 h-full text-5xl bg-gray-900 items-center text-white p-8 z-50 transition-transform duration-500 ease-out `}
        style={{ width: '50%' }}>
          <ul className="space-y-8 items-center    pt-10">
            {['about', 'services', 'project', 'contact'].map((section) => (
              <li key={section}>
                <button onClick={() => handleNavigation(section)} className="text-5xl  items-center hover:text-gray-400  underline-offset-0 hover:underline transition-transform duration-100 ease-out      ">
                  {section.charAt(0).toUpperCase() + section.slice(1).replace('contact', 'Get Quote')}
                </button>


              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Mobile Sidebar Button */}
      {windowWidth < 768 && (
        <button
          className={`fixed top-4 right-4 z-50 w-14 h-14 bg-gray-800 text-white text-3xl rounded-full shadow-lg border-2 border-white transition-transform duration-300 ${
            isSidebarOpen ? 'rotate-45' : ''
          }`}
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          aria-label="Toggle Menu"
        >
          {isSidebarOpen ? '✖' : '☰'}
        </button>
      )}

      {/* Mobile Sidebar */}
      {windowWidth < 768 && isSidebarOpen && (
        <div  className={`fixed top-16 left-0 h-full bg-gray-900 text-white p-8 z-10 ${
            isSidebarOpen ? "translate-x-0" : "translate-x-full"
          }`} style={{ width: '70%' }}>
          <ul className="space-y-10 text-4xl pt-10">
            {['about', 'services', 'project', 'contact'].map((section) => (
              <li key={section}>
                <button onClick={() => handleNavigation(section)} className="hover:text-gray-400">
                  {section.charAt(0).toUpperCase() + section.slice(1).replace('contact', 'Get Quote')}
                </button>
              </li>
            ))}
          </ul>

          {/* Social Media Links */}
          <div className="mb-10 mt-10  flex flex-row gap-4 items-center">
            <a href="https://facebook.com" aria-label="Facebook" className="text-white text-2xl hover:text-gray-400">
              <FaFacebookF />
            </a>
            <a href="https://twitter.com" aria-label="Twitter" className="text-white text-2xl hover:text-gray-400">
              <FaTwitter />
            </a>
            <a href="https://instagram.com" aria-label="Instagram" className="text-white text-2xl hover:text-gray-400">
              <FaInstagram />
            </a>
          </div>
        </div>
      )}
    </>
  );
};

export default Sidebar;
